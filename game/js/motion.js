'use strict'
// Presentation state is local. Never include pose or HUD animations in peer snapshots.
let motion
function resetMotion(){
 motion={time:0,frame:performance.now(),seen:new Set(),notes:[],hp:new Map(),samples:new Map()}
}
function motionTime(s){
 const now=performance.now(),dt=Math.min(.083,(now-motion.frame)/1000)
 motion.time+=dt;motion.frame=now
 return dt
}
// Ease only remote snapshots. Skip teleports and never delay the local firing direction.
function visualGame(s,me,u,dt){
 if(!online||!room||(room.host&&!room.dedicated)||s.practice)return s
 const now=performance.now(),live=new Set(),step=Math.min(.05,Math.max(0,dt||0))
 function sample(p,key){
   live.add(key);
   let q=motion.samples.get(key);
   if(!q||p.dead||Math.hypot(q.tx-p.x,q.tz-p.z)>Math.max(2.6,Math.hypot(p.vx||0,p.vz||0)*.25+1.5)){
     q={x:p.x,z:p.z,tx:p.x,tz:p.z,t:s.t,received:now,vx:0,vz:0};
     motion.samples.set(key,q);
   }
   if(q.t!==s.t){
     const elapsed=Math.max(.016,s.t-q.t);
     const vx=(p.x-q.tx)/elapsed,vz=(p.z-q.tz)/elapsed;
     q.vx=Number.isFinite(p.vx)?p.vx:vx;q.vz=Number.isFinite(p.vz)?p.vz:vz;
     q.tx=p.x;q.tz=p.z;q.t=s.t;q.received=now;
   }
   // Short, bounded extrapolation keeps moving targets smooth between packets.
   // Long network gaps cannot make them drift indefinitely.
   const gap=Math.min(125,room.snapshotGap||60);
   const age=Math.min(.115,Math.max(0,(now-q.received)/1000)+Math.min(.035,gap/3000));
   const k=1-Math.exp(-step*(gap>80?24:31));
   q.x+=(q.tx+q.vx*age-q.x)*k;q.z+=(q.tz+q.vz*age-q.z)*k;
   return {...p,x:q.x,z:q.z};
 }
 function movePrediction(p,cmd,time){
   if(!cmd||time<=0)return;
   const len=Math.hypot(cmd.x||0,cmd.z||0);
   if(len<=.04)return;
   const h=A.heroes[p.hero];
   const speed=Math.min(p.jeyMonsterUntil>s.t?9:7.1,h.speed*(p.astralSlowUntil>s.t?.4:p.slow?.62:1)*(p.form===1&&p.hero===11?1.1:1)*(p.rush?1.38:p.haste?1.22:p.ultra?1.14:1)*(p.jeyBoost>s.t?1.15:1)*(p.jeyMonsterUntil>s.t?1.25:1))*(s.mode===17&&p.boss?.4:1);
   const sign=p.invertUntil>s.t?-1:1;
   // Substeps avoid skipping walls when replaying several delayed commands.
   for(let left=Math.min(time,.42);left>1e-6;left-=1/60){
     const n=Math.min(left,1/60)*speed/Math.max(len,.4)*sign;
     A.move(s,p,(cmd.x||0)*n,(cmd.z||0)*n);
   }
 }
 const players=s.players.map(p=>{
   if(p!==me||room.watch)return sample(p,'p'+p.id);
   const roll=room.roll63,rollAge=roll?(now-roll.at)/1000:99
   const predicting=rollAge<.18&&(p.dash||room.netAck==null||room.netAck<roll.seq)
   if(!u||p.dead||p.bench||p.stun||p.bag||p.flight||p.dash&&!predicting&&rollAge>.55||p.vault||p.down||p.box||p.snTrapUntil>s.t||topoBlocked||s.countdown>0||s.goalPause>0||s.breakTime>0||s.penalties||s.winner!==null||now-room.last>400){
     motion.local=null;return sample(p,'p'+p.id);
   }
   let q=motion.local;
   if(!q||Math.hypot(q.x-p.x,q.z-p.z)>Math.max(3.2,Math.min(5,(room.netRTT||0)*.008+2))){
     q=motion.local={x:p.x,z:p.z,t:-1,dx:0,dz:0};
   }
   const local={...p,x:q.x,z:q.z};
   if(predicting){
    const dx=14*Math.cos(roll.a),dz=14*Math.sin(roll.a)
    A.move(s,local,dx*step,dz*step)
    q.x=local.x;q.z=local.z;q.dx=q.dz=0;q.t=-1
    return {...local,walk:true,vx:dx,vz:dz,dash:.18-rollAge,dashAngle:roll.a}
   }
   movePrediction(local,u,step);
   if(q.t!==s.t&&!(rollAge<.55&&(p.dash||room.netAck<roll?.seq))){
     const target={...p};
     const history=room.netInputs||[];
     const ackIndex=history.findIndex(e=>e.seq===room.netAck);
     if(ackIndex>=0){
       // Reapply movement that has not yet been reflected in the host snapshot.
       let cursor=Math.max(now-320,history[ackIndex].time+16);
       let cmd=history[ackIndex].u;
       for(let i=ackIndex+1;i<history.length;i++){
         const entry=history[i];
         if(entry.time>cursor){movePrediction(target,cmd,(entry.time-cursor)/1000);cursor=entry.time;}
         cmd=entry.u;
       }
       movePrediction(target,cmd,Math.max(0,now-cursor)/1000);
     }else{
       const age=Math.min(.12,(room.snapshotGap||80)/2000);
       A.move(s,target,(p.vx||0)*age,(p.vz||0)*age);
     }
     q.t=s.t;q.dx=target.x-local.x;q.dz=target.z-local.z;
   }
   const len=Math.hypot(u.x||0,u.z||0),k=1-Math.exp(-step*(len?11:17));
   const x=local.x,z=local.z;
   A.move(s,local,q.dx*k,q.dz*k);
   q.dx*=1-k;q.dz*=1-k;
   q.lastX=q.x;q.lastZ=q.z;q.x=local.x;q.z=local.z;
   const fired=room.fire63==null?99:(now-room.fire63)/1000
   return {...local,casting:fired<.48?Math.max(.001,.48-fired):p.casting,angle:Number.isFinite(u.a)?u.a:p.angle,vx:step?(x-(q.lastX??x))/step:p.vx,vz:step?(z-(q.lastZ??z))/step:p.vz,walk:len>.04};
 });
 if(motion.local){motion.local.lastX=motion.local.x;motion.local.lastZ=motion.local.z;}
 const shots=s.shots.map(b=>sample(b,'b'+b.id));
 const ball=s.ball.owner<0?sample(s.ball,'ball'):s.ball;
 for(const key of motion.samples.keys())if(!live.has(key))motion.samples.delete(key);
 return {...s,players,shots,ball};
}
function animateXunk(o,p,s,object,dt,aiming=false){
 const a=o.pose??={x:p.x,z:p.z,yaw:p.angle,stride:0,run:0,forward:0,side:0,born:motion.time,fly:0,feet:o.legs.map(l=>l.position.y)}
 const dx=p.x-a.x,dz=p.z-a.z,dist=Math.hypot(dx,dz),blend=1-Math.exp(-18*dt)
 const speed=Math.hypot(p.vx,p.vz),walking=p.walk&&speed>.25&&!p.flight
 const face=walking&&!aiming&&!(p.casting>.08)&&!p.dash?Math.atan2(p.vz,p.vx):p.angle;
 const arc=face-a.yaw;
 a.yaw+=Math.atan2(Math.sin(arc),Math.cos(arc))*(p.casting>.39?1:1-Math.exp(-18*dt));
 const cos=Math.cos(a.yaw),sin=Math.sin(a.yaw)
 o.a.rotation.y=Math.PI/2-a.yaw
 if(o.mesh){
  const sideAngle=Math.sin(o.a.rotation.y)
  o.a.rotation.y-=sideAngle*.51
  o.a.scale.z*=1.18
  o.a.scale.x*=1.10
  o.a.rotation.x=-.19
 }
 a.run+=((walking?Math.min(1.15,speed/5):0)-a.run)*blend
 a.forward+=((walking?(p.vx*cos+p.vz*sin)/speed:0)-a.forward)*blend
 a.side+=((walking?(p.vx*sin-p.vz*cos)/speed:0)-a.side)*blend
 const prev=a.stride
 if(walking&&dist<1.5)a.stride+=dist*(p.hero===9?2.78:3.36)
 a.x=p.x;a.z=p.z
 const step=Math.sin(a.stride)*a.run,bob=Math.abs(step),age=motion.time-a.born
 const breath=Math.sin(motion.time*3.8+p.id*2)*(1-Math.min(1,a.run))
 const recoil=Math.max(0,(p.casting-.29)/.19),hit=Math.min(1,p.flash/.12)
 if(p.flight)a.fly=motion.time
 const land=a.fly?Math.max(0,1-(motion.time-a.fly)*4.5):0
 const landing=!p.flight?Math.sin(Math.PI*land):0
 const spawn=age<.36?Math.sin(age/.36*Math.PI)*(1-age/.36):0
 const squash=landing*.23+hit*.095
 o.a.scale.y*=1+breath*.014+spawn*.23-squash
 o.a.scale.x*=1+breath*.012-spawn*.14+squash*.53
 o.a.scale.z*=1+squash*.53
 o.a.rotation.x=(o.mesh?-.26:0)+.125*a.run*a.forward-.19*recoil-.14*hit
 o.a.rotation.z=-.17*a.side*a.run+.052*step+.07*hit
 o.body.position.y+=bob*.147+breath*.045
 o.head.rotation.x+=.055*bob-.11*recoil
 o.head.rotation.y=.085*step+.18*Math.sin(arc)
 for(const [i,l] of o.legs.entries()){
   const swing=(i%2?-1:1)*step
   l.rotation.x=swing*(.83*a.forward+.11)
   l.rotation.z=-swing*.59*a.side
   l.position.y=a.feet[i]+Math.max(0,Math.cos(a.stride+i*Math.PI))*a.run*.156
 }
 if(p.hero<6){o.gun.position.z=.4-.32*recoil;o.gun.rotation.x=-.24*recoil}
 if(s.ball.owner===p.id){
   o.a.rotation.y+=Math.sin(a.stride)*a.run*.12
   a.hadBall=true
 }else if(a.hadBall){
   a.hadBall=false;a.kick=motion.time
 }
 if(a.kick!=null&&motion.time-a.kick<.28){
   const kick=Math.sin(Math.PI*(motion.time-a.kick)/.28)
   if(o.legs[0])o.legs[0].rotation.x=-1.36*kick
   o.a.rotation.x-=.21*kick
 }
 if(settings.quality==='Baixa')return
 if(Math.floor(prev/Math.PI)!==Math.floor(a.stride/Math.PI)){
   a.foot={x:p.x+Math.sign(step)*sin*.3,z:p.z-Math.sign(step)*cos*.3,t:motion.time}
 }
 if(a.foot&&motion.time-a.foot.t<.22){
   const f=(motion.time-a.foot.t)/.22
   const puff=object('dust'+p.id,'orb','#ffefcb',a.foot.x,.05+.21*f,a.foot.z,.24*(1-f),true)
   puff.scale.y*=.52
 }
 if(recoil>.36&&p.hero!==6&&p.hero!==25&&!meleeMode(p)){
   const color=p.skin?A.skinColors[p.skin]:A.form(p).color
   const flare=object('spark'+p.id+color,'gem',color,p.x+cos*1.03,.85,p.z+sin*1.03,.55*recoil,true)
   flare.rotation.y=Math.PI/2-p.angle;flare.scale.z*=1.9
 }
}
function animateImpact(f,object){
 if(f.superLink){const dx=f.x-f.fromX,dz=f.z-f.fromZ;for(let j=0;j<7;j++){const a=j/7,b=(j+1)/7,off=i=>i===0||i===7?0:Math.sin(i*8+f.id)*.28;const x=f.fromX+dx*a+off(j),z=f.fromZ+dz*a,x2=f.fromX+dx*b+off(j+1),z2=f.fromZ+dz*b;const q=object('arcLink'+f.id+'-'+j,'box',j%2?'#efffff':f.color,(x+x2)/2,1,(z+z2)/2,1,true);q.scale.set(Math.hypot(x2-x,z2-z),.09,.1);q.rotation.y=-Math.atan2(z2-z,x2-x);}return;}

 if(f.dcPhase!=null){const t=A.clamp(1-f.time/.65,0,1),n=settings.quality==='Baixa'?12:36,arc=f.dcPhase===0||f.dcPhase===3?Math.PI*2:2.16;for(let i=0;i<n;i++){const a=(f.angle||0)-arc/2+i*arc/n,r=f.n*(f.dcPhase===2?1-t:t);const o=object(f.id+'wave'+i,'gem',i%3?f.color:'#fff4bc',f.x+Math.cos(a)*r,.2+Math.sin(t*Math.PI)*.7,f.z+Math.sin(a)*r,.3*(1-t)+.12,true);o.scale.y*=2; o.rotation.y=a; }return;}
 const t=1-f.time/.35,style=f.style||0,count=settings.quality==='Baixa'?2:f.damage?4:6
 // Collection impacts use pooled meshes; they alter only appearance, never damage.
 if(style>=6&&style<=11&&A.impacts[style]){
   const ftime=A.clamp(t,0,1),left=Math.max(.025,1-ftime),spread=(1-left*left)*f.n;
   const accent=A.impacts[style].accent,low=settings.quality==='Baixa';
   const particle=(i,k,col,x,y,z,r)=>object('style'+style+'-'+f.id+'-'+i,k,col,x,y,z,r,true);
   const n=low?4:style===7?12:8;
   for(let i=0;i<n;i++){
     const a=i*Math.PI*2/n,cos=Math.cos(a),sin=Math.sin(a);
     let q;
     if(style===6){ // Aurora: alternating ribbons spiral upward.
       const az=a+ftime*3.2,rr=spread*(.7+i%2*.3);
       q=particle(i,'gem',i%2?accent:f.color,f.x+Math.cos(az)*rr,.35+ftime*1.7,f.z+Math.sin(az)*rr,.28*left);
       q.scale.set(.12*left,.9*left,.35*left);q.rotation.set(ftime*1.5,az,Math.PI/3);
     }else if(style===7){ // Maré: two concentric expanding water ripples.
       const rr=spread*(i%2?.63:1.1),az=a+ftime*.38;
       q=particle(i,'orb',i%2?accent:f.color,f.x+Math.cos(az)*rr,.13+left*.32,f.z+Math.sin(az)*rr,.44*left);
       q.scale.set(.56*left,.10*left,.23*left);q.rotation.set(0,-az,0);
     }else if(style===8){ // Florada: individual rose petals bloom above emerald leaves.
       q=particle(i,'orb',i%3===0?accent:f.color,f.x+cos*spread,.38+Math.sin(ftime*Math.PI)*.65,f.z+sin*spread,.4*left);
       q.scale.set(.3*left,.08*left,.61*left);q.rotation.set(.8*ftime,a,ftime*2);
     }else if(style===9){ // Fire: rising golden centres and angular orange tongues.
       q=particle(i,'cone',i%3===0?accent:f.color,f.x+cos*spread*.67,.25+ftime*2.35+i%2*.32,f.z+sin*spread*.67,.3*left);
       q.scale.set(.40*left,.94*left,.4*left);q.rotation.set(.23*cos,a,.23*sin);
     }else if(style===10){ // Comet: directional luminous streak with a trailing nucleus.
       const a0=f.id*1.94,dr=spread*.38+(i/n)*spread*1.55;
       q=particle(i,i===0?'gem':'box',i===0||i%2?accent:f.color,f.x+Math.cos(a0)*dr,.5+ftime*.95+i*.04,f.z+Math.sin(a0)*dr,.4*left);
       q.scale.set(.11*left,.15*left,(i===0?.6:1.05)*left);q.rotation.set(0,Math.PI/2-a0,.18);
     }else{ // Prism: rotating geometric rainbow shards.
       const colors=['#ff65a2','#9d96ff','#7dfbe5','#ffdc89'];
       q=particle(i,'gem',colors[i%4],f.x+cos*spread*.93,.38+Math.sin(ftime*Math.PI)*1.3,f.z+sin*spread*.93,.32*left);
       q.scale.set(.28*left,.92*left,.28*left);q.rotation.set(ftime*6,a+ftime*4,ftime*3);
     }
   }
   return;
 }
 const shape=['gem','box','cone','orb','gem','box'][style]||'gem'
 for(let i=0;i<count;i++){
   const a=i*2.4+(style===5?t*3:0),r=(1-(1-t)**2)*f.n
   const y=.48+Math.sin(t*Math.PI)*(.7+i%3*.31)
   const q=object(f.id+'-'+i,shape,i%4?f.color:'#fff',f.x+Math.cos(a)*r,y,f.z+Math.sin(a)*r,.17*(1-t),true)
   q.rotation.set(t*5,a,t*6)
   if(style===1||style===5)q.scale.set(.1*(1-t),.12*(1-t),.69*(1-t))
   if(style===4)q.scale.y*=1.8
 }
}
function meleeMode(p){return p.hero===9||p.hero===16||(p.hero===7||p.hero===11)&&!p.form}
function drawGuide(s,me,u,c,X,Z,k){
 if(!u.aiming||me.dead||me.stun||me.flight||me.bag||s.breakTime||room?.watch)return
 const f=A.form(me),ball=s.ball.owner===me.id,ready=ball||me.fix&&me.cd<=0
 const color=ball?'#ffe15c':!ready?'#b1c9ef':A.forms[me.hero]?f.color:'#eaffff'
 const a=u.a,base={x:me.x,z:me.z},lift=ball?0:k*.32,pi=Math.PI
 const foes=s.players.filter(p=>p.team!==me.team&&!p.flight&&!p.bag&&!p.dead&&A.canSee(me,p))
 const locks=new Set()
 function path(angle,range,radius){
   const x=Math.cos(angle),z=Math.sin(angle)
   let end=0
   for(let i=1;i<=Math.ceil(range/.15);i++){
     const d=Math.min(i*.15,range),xx=base.x+x*d,zz=base.z+z*d
     if(Math.abs(xx)>s.W||Math.abs(zz)>s.H||A.solid(s,xx,zz,radius))break
     end=d
   }
   if(!ball&&!meleeMode(me)){
     let target=null
     for(const p of foes){
       const dx=p.x-base.x,dz=p.z-base.z,d=dx*x+dz*z,lateral=dx*z-dz*x
       const reach=(p.boss?1:.56)+.19
       if(Math.abs(lateral)>reach||d<0)continue
       const entry=d-Math.sqrt(reach*reach-lateral*lateral)
       if(entry<end){target=p;end=Math.max(.6,entry)}
     }
     if(target)locks.add(target)
   }
   return {x:base.x+end*x,z:base.z+end*z}
 }
 function stroke(q,col,width=2,dashed=false,y=lift){
   c.beginPath();c.moveTo(X(base.x,base.z),Z(base.z,base.x)-y);c.lineTo(X(q.x,q.z),Z(q.z,q.x)-y)
   c.setLineDash(dashed?[8,6]:[]);c.lineDashOffset=-motion.time*27
   c.strokeStyle=col;c.lineWidth=width;c.stroke();c.setLineDash([])
 }
 function cross(q,r,col,y=0){
   const x=X(q.x,q.z),z=Z(q.z,q.x)-y
   c.strokeStyle=col;c.lineWidth=2.4
   for(let i=0;i<4;i++){
     c.beginPath();c.arc(x,z,r,i*pi/2+.24,(i+1)*pi/2-.24);c.stroke()
   }
   c.fillStyle=col;c.beginPath();c.arc(x,z,2,0,pi*2);c.fill()
 }
 c.save();c.lineCap='round';c.globalAlpha=ready?.93:.53
 if(!ball&&me.hero===26&&me.gearReady65>s.t){
   const d=A.orbitDistance65(u.distance),x=Math.cos(a),z=Math.sin(a)
   for(let side=-1;side<=1;side++){
    c.beginPath()
    for(let i=0;i<=28;i++){
     const t=i/56,r=d*Math.sin(Math.PI*t),q=side*d*.23*Math.sin(2*Math.PI*t)
     c.lineTo(X(base.x+x*r-z*q,base.z+z*r+x*q),Z(base.z+z*r+x*q,base.x+x*r-z*q)-lift)
    }
    c.lineWidth=2;c.strokeStyle='#ffdc77';c.stroke()
   }
   cross({x:base.x+x*d,z:base.z+z*d},12,'#fff6bb',lift)
 }else if(!ball&&me.hero===23){
   const radius=me.fix>=3?8:me.fix===2?6:4.5,half=me.fix<=1?Math.PI:Math.acos(.47);
   c.beginPath();c.moveTo(X(base.x,base.z),Z(base.z,base.x));for(let i=-24;i<=24;i++){const q=path(a+i*half/24,radius,.1);c.lineTo(X(q.x,q.z),Z(q.z,q.x));}c.closePath();c.fillStyle=color+'24';c.fill();c.strokeStyle=color+'ba';c.stroke();
 }else if(!ball&&(me.hero===6||(me.hero===20||me.hero===21||me.hero===24||me.hero===25))){
   const q=A.landing(me,u,s)
   stroke(q,color,1.7,true,0)
   c.beginPath();c.ellipse(X(q.x,q.z),Z(q.z,q.x),k*1.68,k*1.68*tilt,0,0,pi*2)
   c.fillStyle='#ffcc3730';c.fill();c.strokeStyle='#fff27a';c.stroke()
   cross(q,10,'#fff5bd')
   for(const p of foes)if(A.dist(q,p)<=1.68)locks.add(p)
 }else if(!ball&&meleeMode(me)){
   if(me.hero===11){
     A.push(s,base,a,1.3)
     stroke(me,color,3)
   }
   const half=Math.acos(.47)
   c.beginPath();c.moveTo(X(base.x,base.z),Z(base.z,base.x))
   for(let i=-16;i<=16;i++){
     const q=path(a+i*half/16,f.range,.1)
     c.lineTo(X(q.x,q.z),Z(q.z,q.x))
   }
   c.closePath();c.fillStyle=color+'24';c.fill();c.strokeStyle=color+'ba';c.lineWidth=1.7;c.stroke()
   locks.clear()
   for(const p of foes)if(A.dist(p,base)<=f.range&&Math.cos(Math.atan2(p.z-base.z,p.x-base.x)-a)>=.47&&A.clear(s,base,p))locks.add(p)
 }else{
   const n=ball?1:f.count||1
   if(ball){
     const mate=A.passTarget(s,me,a)
     if(mate){
       const point=A.passPoint(s,me,mate)
       const line=A.clear(s,me,point,.26)?'#70ffb9cc':'#ff9a7c99'
       stroke(point,line,2.3,true)
       if(A.dist(point,mate)>.7)cross(point,8,line)
     }
   }
   for(let i=0;i<n;i++){
     const q=path(a+(i-(n-1)/2)*(me.hero===5?.072:.17),ball?26/1.26:f.range*(me.skin===8&&!s.ranked?1.05:1),ball?.25:.124)
     stroke(q,'#0d244949',n===1?5:3)
     stroke(q,color,n===1?2.2:1.45,true)
     cross(q,n===1?7.5:4.5,color,lift)
   }
 }
 for(const p of locks)cross(p,k*.81,p.shield?'#93e7ff':'#ffdb52',k*.34)
 c.restore()
}
function drawFeedback(s,me,c,X,Z,k,label){
 const now=motion.time
 const current=new Set()
 for(const f of s.fx){
   if(!f.damage)continue
   current.add(f.id)
   if(motion.seen.has(f.id)||f.source!==me.id&&f.target!==me.id)continue
   const victim=s.players.find(v=>v.id===f.target)
   if(!victim||!A.canSee(me,victim))continue
   const outgoing=f.source===me.id
   const col=outgoing?'#ffeb76':'#ff8788'
   const stack=motion.notes.find(n=>n.id===victim.id&&!n.heal&&now-n.start<.18)
   if(stack){stack.amount+=f.damage;stack.start=now}
   else motion.notes.push({id:victim.id,x:f.x,z:f.z,amount:f.damage,col,start:now,side:outgoing?1:-1})
   if(outgoing){
     motion.confirm=now
     if(!room?.watch)tone(victim.dead?780:670,.068,false,victim.dead?1370:455)
   }else{
     motion.hurt=now
     const src=s.players.find(v=>v.id===f.source)
     motion.from=src?Math.atan2(src.z-me.z,src.x-me.x):null
   }
 }
 motion.seen=current
 for(const p of s.players){
   const prior=motion.hp.get(p.id)
   if(prior&&prior.hp>0&&p.hp-prior.hp>=50&&!p.dead&&p.team===me.team)
     motion.notes.push({id:p.id,x:p.x,z:p.z,heal:true,amount:Math.round(p.hp-prior.hp),start:now,col:'#8dff91',side:1})
   if(prior&&prior.hp>0&&p.dead&&!prior.hidden){
     motion.notes.push({x:p.x,z:p.z,ko:true,start:now,col:p.team===me.team?'#79dfff':'#ff667c'})
   }
   motion.hp.set(p.id,{hp:p.hp,hidden:!A.canSee(me,p)})
 }
 c.save()
 motion.notes=motion.notes.filter(n=>now-n.start<.72)
 for(const n of motion.notes){
   if(renderer&&!view66.visible(s,me,n))continue
   const t=(now-n.start)/.72
   c.globalAlpha=Math.min(1,(1-t)*3)
   if(n.ko){
     c.strokeStyle=n.col;c.lineWidth=5*(1-t);c.beginPath()
     c.ellipse(X(n.x,n.z),Z(n.z,n.x),k*(.5+2*t),k*(.5+2*t)*tilt,0,0,2*Math.PI);c.stroke()
     for(let i=0;i<6;i++){
       const a=i*Math.PI/3+t
       c.beginPath();c.moveTo(X(n.x,n.z),Z(n.z,n.x)-k*t*2)
       c.lineTo(X(n.x+Math.cos(a)*t,n.z),Z(n.z,n.x)-k*t*(2.6+Math.sin(a)));c.stroke()
     }
   }else{
     const size=Math.min(23,k*.6)*(1+Math.sin(Math.min(1,t*4)*Math.PI)*.35)
     label((n.heal?'+':'−')+n.amount,X(n.x,n.z)+n.side*k*(1.15+.45*t),Math.max(42,Z(n.z,n.x)-k*(1.16+1.68*t)),size,n.col)
   }
 }
 if(renderer&&!room?.watch&&motion.from!=null&&now-motion.hurt<.65){
   const age=(now-motion.hurt)/.65,r=Math.min(92,innerHeight*.14)+age*10
   c.save();c.translate(innerWidth*.5,innerHeight*.5)
   c.rotate(motion.from-(aerial671?0:chase3.yaw+Math.PI/2))
   c.globalAlpha=Math.min(.93,2*(1-age))
   c.beginPath();c.arc(0,0,r,-.37,.37);c.lineTo(r-10,0);c.closePath()
   c.strokeStyle='#420b16';c.lineWidth=2;c.stroke();c.fillStyle='#ff394c';c.fill()
   c.beginPath();c.moveTo(r+9,0);c.lineTo(r+2,-5);c.lineTo(r+2,5);c.fillStyle='#ffe4d3';c.fill()
   c.restore()
 }
 if(now-motion.hurt<.24){
   c.globalAlpha=.46*(1-(now-motion.hurt)/.24)
   c.strokeStyle='#ff3858';c.lineWidth=12;c.strokeRect(0,0,innerWidth,innerHeight)
 }
 if(now-motion.confirm<.18&&!room?.watch){
   c.globalAlpha=1-(now-motion.confirm)/.18;c.strokeStyle='#fff';c.lineWidth=3
   for(const x of [-1,1])for(const y of [-1,1]){
     c.beginPath();const cx=renderer&&!aerial671?innerWidth/2:pointer.x,cy=renderer&&!aerial671?innerHeight/2:pointer.y;c.moveTo(cx+7*x,cy+7*y);c.lineTo(cx+14*x,cy+14*y);c.stroke()
   }
 }
 c.restore()
}

function animateBall(s,object,dt){
 const owner=s.players.find(p=>p.id===s.ball.owner)
 const carried=!!owner,b=carried?{x:owner.x,z:owner.z,vx:owner.vx,vz:owner.vz}:s.ball
 if(owner)A.move(s,b,Math.cos(owner.angle)*1.02,Math.sin(owner.angle)*1.02,.26)
 const v=Math.hypot(b.vx,b.vz)
 const state=motion.roll??={x:0,z:0}
 state.x+=b.vz*dt*2;state.z-=b.vx*dt*2
 const h=carried?.56+.17*Math.abs(Math.sin(motion.time*9)):.51+Math.min(.31,v*.017)*Math.abs(Math.sin(motion.time*16))
 const shell=object('ball','orb','#ffac0c',b.x,h,b.z,1.04)
 shell.rotation.set(state.x,0,state.z)
 const stripe=object('stripe','orb','#fff8ad',b.x,h,b.z,1.078,true)
 stripe.scale.y=.28;stripe.rotation.copy(shell.rotation)
 const shadow=object('ballBase','orb','#795340',b.x,.043,b.z,.81)
 shadow.scale.y=.042
 if(!carried&&v>3){
   for(let i=1;i<=3;i++){
     const dot=object('fireball'+i,'gem',i===1?'#fffcea':'#ffc934',b.x-b.vx*.02*i,h,b.z-b.vz*.02*i,.49-i*.1,true)
     dot.rotation.y=Math.atan2(b.vx,b.vz);dot.scale.z*=1.86
   }
 }
}

