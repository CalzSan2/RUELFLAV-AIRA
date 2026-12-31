'use strict';
(()=>{
 const alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.flight&&!p.footballKnock911&&p.fantomHostBy==null;
 const same=(p,q)=>!A.voidSame||A.voidSame(p,q);
 const base=A.heroes[A.meyId],scale=p=>p.meySplit?.scale||1;
 A.meyScale=scale;
 const orig=A.spawn;A.spawn=(s,p)=>{if(p.meySplit)A.meyEnd(s,p,true);orig(s,p);if(p.hero===A.meyId){p.fix=1;p.reload=0;}delete p.meyOrbit;delete p.meyReadyAt;};
 const targets=A.targets;A.targets=(s,p)=>[...targets(s,p),...(s.clones||[]).filter(q=>q.meyClone&&q.hp>0&&q.life>0&&p.team!==q.team&&same(p,q))];
 const hit=A.hit;A.hit=(s,p,k,damage,ticket,...rest)=>{
   if(p.meyClone){if(!k||k.team===p.team||!same(k,p)||p.life<=0||p.hp<=0)return;const n=Math.min(p.hp,Math.max(0,damage*(1+.035*((k.level||1)-1))*(1+.1*(k.cubes||0))));p.hp-=n;if(n&&k.level!=null){k.damage=(k.damage||0)+n;A.credit(s,k,ticket);}if(p.hp<=0){p.hp=0;p.life=0;A.fx(s,p,'#7ae6dc',1.4);}return;}
   const r=hit(s,p,k,damage,ticket,...rest);if(p.meySplit&&(p.dead||p.footballKnock911))A.meyEnd(s,p,!!p.dead);return r;
 };
 A.meyOrbPoint=(p,t)=>{const a=(t-p.meyOrbit.start)*3.6+p.meyOrbit.angle;return {x:p.x+Math.cos(a)*1.95,z:p.z+Math.sin(a)*1.95,y:1.38,angle:a};};
 A.meyBlock=(s,b,owner)=>{
   if(b.alt!=null&&Math.abs(b.alt-1.38)>.82+(b.r||0))return false;
   for(const p of s.players){if(p.hero!==A.meyId||!alive(p)||!p.meyOrbit||p.meyOrbit.until<=s.t||p.team===owner.team||!same(p,owner))continue;
     const q=A.meyOrbPoint(p,s.t);if(Math.hypot(b.x-q.x,b.z-q.z)<=.66+(b.r||.19)){
       A.fx(s,q,p.evolved?'#c383ff':'#8af5ec',.9);A.audioEvent803?.(s,'impact',p,{x:q.x,z:q.z,variant:'armor'});return true;
     }
   }return false;
 };
 function fire(s,p,actor,a,mult=1,mod={}){
   const v=21*(mod?.meySpeed||1);s.shots.push({id:++s.seq,owner:p.id,x:actor.x,z:actor.z,vx:Math.cos(a)*v,vz:Math.sin(a)*v,r:.32,life:base.range/v,damage:base.damage*mult*(A.survival(s.mode)?.56:1),color:p.evolved?'#c07aff':'#6edcda',ticket:actor===p?{}:{used:true},meyStar:true,meyCloneShot:actor!==p,voidPhase:p.voidPhase||0});
 }
 A.meyBasic=(s,p,mod={})=>{
   if(!p.meyOrbit&&!(p.meyReadyAt>s.t)&&!p.shvActor&&!p.collectorEcho){p.meyOrbit={start:s.t,until:s.t+5,angle:p.angle};p.meyReadyAt=s.t+8;A.fx(s,p,p.evolved?'#bd75ff':'#68f4df',1.85);return;}
   fire(s,p,p,p.angle,scale(p),mod);
 };
 A.meyEnd=(s,p,dead=false)=>{
   if(!p.meySplit)return;const ratio=p.max>0?Math.max(0,Math.min(1,p.hp/p.max)):0,original=p.meySplit.max;
   s.clones=(s.clones||[]).filter(q=>!(q.meyClone&&q.owner===p.id));p.max=original;p.hp=dead?0:Math.round(original*ratio);delete p.meySplit;
 };
 A.meySuper=(s,p)=>{
   if(!alive(p)||p.meySplit||p.shvActor||p.collectorEcho)return false;
   const full=!!p.evolved, mult=full?1:.5, duration=full?15:12, prior=p.max,ratio=p.hp/p.max;
   p.meySplit={max:prior,scale:mult,until:s.t+duration,death:p.deaths};p.max=Math.max(1,Math.round(prior*mult));p.hp=Math.max(1,Math.round(p.max*ratio));
   for(const side of [-1,1]){const a=p.angle+side*Math.PI/2,q={meyClone:true,id:2000000+(++s.seq),owner:p.id,hero:p.hero,skin:p.skin,evolved:p.evolved,team:p.team,x:p.x+Math.cos(a)*1.6,z:p.z+Math.sin(a)*1.6,angle:p.angle,hp:p.hp,max:p.max,scale:mult,until:s.t+duration,life:duration,death:p.deaths,cd:.25,passCD:0,speed:base.speed,bot:true,side,voidPhase:p.voidPhase||0,hidden:false,walk:false};A.land(s,q);s.clones.push(q);A.fx(s,q,full?'#c686ff':'#7ae6dc',1.3);}
   return true;
 };
 function move(s,q,target,dt){const g=A.route(s,q,target)||target,dx=g.x-q.x,dz=g.z-q.z,len=Math.hypot(dx,dz)||1,step=Math.min(q.speed*dt,len);if(len>.15){A.move(s,q,step*dx/len,step*dz/len,.42);q.walk=true;}else q.walk=false;}
 A.meyCloneTick=(s,q,dt)=>{
   const p=s.players[q.owner];if(!alive(p)||!p.meySplit||p.deaths!==q.death||!same(p,q)||q.hp<=0||s.t>=q.until)return false;
   q.hidden=(s.bushes||A.maps[s.map].features||[]).some(b=>b.type===3&&Math.hypot(b.x-q.x,b.z-q.z)<1.35);q.life=q.until-s.t;q.cd=Math.max(0,q.cd-dt);q.passCD=Math.max(0,q.passCD-dt);
   const b=s.ball,soccer=(s.mode===2||s.mode===25)&&!p.voidPhase&&!s.goalPause&&!s.penalties&&(!s.defFootball804||s.defFootball804.phase==='play');
   if(soccer&&b.owner<0&&(b.y||.51)<1.1&&A.dist(q,b)<9){
     if(A.dist(q,b)<1.04&&b.lock<=0&&q.passCD<=0&&A.dist(q,p)>1.0){
       const a=Math.atan2(p.z-q.z,p.x-q.x),speed=Math.min(34,Math.max(13,14+A.dist(q,p)*1.05));q.angle=a;q.passCD=1.15;q.casting=.35;
       if(s.mode===25)A.meyFootballPass804?.(s,q,p,a,speed);else{Object.assign(b,{owner:-1,sender:p.id,meyPassReceiver:p.id,x:q.x,z:q.z,y:.51,vx:Math.cos(a)*speed,vz:Math.sin(a)*speed,vy:0,air803:false,lock:.035});A.audioEvent803?.(s,'kick',p,{x:q.x,z:q.z,variant:'pass'});}
       A.fx(s,q,'#5ff4c6',.75);return true;
     }
     move(s,q,b,dt);return true;
   }
   const foe=A.targets(s,q).filter(v=>alive(v)&&!v.meyClone&&!v.box&&!v.vault&&v.team!==p.team&&A.canSee(q,v)).sort((a,b)=>A.dist(q,a)-A.dist(q,b))[0];
   if(foe&&A.dist(q,foe)<base.range+5){q.angle=Math.atan2(foe.z-q.z,foe.x-q.x);if(q.cd<=0&&A.dist(q,foe)<=base.range&&A.attackClear(s,q,foe)){fire(s,p,q,q.angle,q.scale);q.cd=1;q.casting=.35;}if(A.dist(q,foe)>base.range*.65)move(s,q,foe,dt);else q.walk=false;}
   else{const a=p.angle+q.side*Math.PI*.55;move(s,q,{x:p.x+Math.cos(a)*3.2,z:p.z+Math.sin(a)*3.2},dt);q.angle=p.angle;}
   q.casting=Math.max(0,(q.casting||0)-dt);return true;
 };
 const fantom=A.fantomValidTarget;A.fantomValidTarget=(s,p,v)=>!v?.meySplit&&fantom(s,p,v);
 const step=A.step;A.step=(s,inputs,dt)=>{
   for(const p of s.players){if(p.meySplit&&(!alive(p)||p.hero!==A.meyId||p.meySplit.until<=s.t||s.goalPause||s.penalties||s.breakTime||s.winner!==null||s.defFootball804&&s.defFootball804.phase!=='play'))A.meyEnd(s,p,!!p.dead);if(p.meyOrbit&&(p.hero!==A.meyId||!alive(p)||p.meyOrbit.until<=s.t))delete p.meyOrbit;}
   const result=step(s,inputs,dt);if(s.ball?.owner>=0||s.goalPause||s.penalties||s.defFootball804&&s.defFootball804.phase!=='play')delete s.ball.meyPassReceiver;
   if(s.winner===null&&!s.goalPause&&!s.penalties&&!s.breakTime)s.clones=s.clones.filter(q=>!q.meyClone||A.meyCloneTick(s,q,dt));
   for(const p of s.players){if(p.meySplit&&(!alive(p)||p.meySplit.until<=s.t||s.goalPause||s.penalties||s.breakTime||s.winner!==null||s.defFootball804&&s.defFootball804.phase!=='play'))A.meyEnd(s,p,!!p.dead);if(p.hero===A.meyId){p.fix=Math.min(1,p.fix);if(p.fix===1)p.reload=0;}}
   return result;
 };
})();
