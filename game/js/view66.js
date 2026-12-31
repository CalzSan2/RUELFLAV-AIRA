'use strict'
// World units in metres. Same X/Z collision boxes for sight, ball, client and arena.
const view66=(()=>{
 const height=3.3
 let third=false
 try{third=localStorage.getItem('aira.camera66')==='ombro'}catch{}
 const state={third,near:false,scope:0,buttonTime:null,hold:false,release:false,wallZoom:1,flight:0,walk:0,clock:0,dt:0,twist:0}
 function clear(){
   state.buttonTime=null;state.release=false;state.hold=false
 }
 function reset(){
   clear()
   Object.assign(state,{scope:0,near:false,wallZoom:1,flight:0,walk:0,clock:0,dt:0,twist:0})
   castHands66.dispose()
 }
 function toggle(){
   state.third=!state.third;state.wallZoom=1;state.near=false
   try{localStorage.setItem('aira.camera66',state.third?'ombro':'olhos')}catch{}
   toast(state.third?'3ª pessoa • Câmera no ombro':'1ª pessoa • Visão do Xunk')
 }
 function first(){return !state.third||state.near}
 // Segment against an expanded wall. Parallel rays do not divide by zero.
 function hit(s,x,y,z,dx,dy,dz,pad=0){
   let first=1
   for(const list of [A.wallList(s),s.doors||[]]){
     const roof=(list===s.doors?3.05:height)+pad
     for(const b of list){
       const X=b.x-x,Z=b.z-z,a=b.w*.5+pad,c=b.h*.5+pad
       if(Math.abs(X)>a+Math.abs(dx)*first||Math.abs(Z)>c+Math.abs(dz)*first)continue
       let enter=0,exit=first
       if(Math.abs(dx)>1e-8){
         const t=X/dx,l=a/Math.abs(dx);enter=Math.max(enter,t-l);exit=Math.min(exit,t+l)
       }else if(Math.abs(X)>a)continue
       if(Math.abs(dz)>1e-8){
         const t=Z/dz,l=c/Math.abs(dz);enter=Math.max(enter,t-l);exit=Math.min(exit,t+l)
       }else if(Math.abs(Z)>c)continue
       if(dy<0)enter=Math.max(enter,(roof-y)/dy)
       else if(dy>0)exit=Math.min(exit,(roof-y)/dy)
       else if(y>roof)continue
       if(enter<=exit)first=enter
     }
   }
   return first
 }
 function visible(s,p,q,h){
   const py=p.boss?2.45:1.58
   const y=py+A.lift(s,p)+(p.flight||p.snFlightUntil>s.t?2.45:0)
   const top=h??A.lift(s,q)+(q.flight||q.snFlightUntil>s.t?4.05:q.boss?3.52:1.64)
   return hit(s,p.x,y,p.z,q.x-p.x,top-y,q.z-p.z)>=.9999
 }
 function ground(p){
   return [6,20,21,24,25,35,53].includes(p.hero)||(p.hero===28&&!A.sinalHero(p.hero))&&[31,35,53].includes(A.snPower(p).id)
 }
 function step(dt){
   state.dt=dt
   const scope=state.buttonTime!==null&&performance.now()-state.buttonTime>135
   state.scope+=((scope?1:0)-state.scope)*(1-Math.exp(-dt*18))
   chase3.focus=state.scope
 }
 function track(p,s){
   const rig=chase3
   if(rig.id!==p.id)rig.reset(p)
   const cam=rig.lens??=new T.PerspectiveCamera(76,1,.06,390)
   const dt=state.dt,scope=state.scope
   const fly=p.flight||p.snFlightUntil>s.t
   state.flight+=((fly?2.45:0)-state.flight)*(1-Math.exp(-dt*13))
   const walking=p.walk&&!p.dead&&!fly&&!p.dash
   state.walk+=((walking?1:0)-state.walk)*(1-Math.exp(-dt*12))
   state.clock+=dt*(p.haste?14:10)
   const bob=(s.school60?0:.019)*Math.sin(state.clock*2)*state.walk*(1-scope)
   const eye=rig.height=(p.boss?2.45:1.58)+state.flight+bob+A.lift(s,p)
   const cx=Math.cos(rig.yaw),cz=Math.sin(rig.yaw),pitch=rig.pitch
   const cp=Math.cos(pitch),sp=Math.sin(pitch)
   cam.position.set(p.x,eye,p.z)
   let convergence=11
   state.near=false
   if(state.third){
     const dist=(p.boss?5.45:3.85)-1.39*scope,shoulder=(p.boss?1.37:1.02)-.31*scope
     const dx=-cx*dist*cp-cz*shoulder,dz=-cz*dist*cp+cx*shoulder,dy=Math.max(.44-eye,.64+dist*sp-.23*scope)
     let limit=hit(s,p.x,eye,p.z,dx,dy,dz,.215)
     if(limit<1)limit=Math.max(0,limit-.027)
     state.wallZoom=Math.min(limit,state.wallZoom+(limit-state.wallZoom)*(1-Math.exp(-dt*11)))
     const k=state.wallZoom
     state.near=k*dist<.94
     if(!state.near){
       cam.position.set(p.x+dx*k,eye+dy*k,p.z+dz*k)
       if(ground(p))convergence=Math.min(rig.range(true),A.heroes[p.hero].range)
       else{
         // Converge the shoulder view on the character's line of fire.
         for(const q of s.players){
           if(q.team===p.team||q.dead||q.bag||q.bench||!A.canSee(p,q))continue
           const x=q.x-p.x,z=q.z-p.z,d=x*cx+z*cz
           if(d>.4&&d<convergence&&Math.abs(x*cz-z*cx)<.72&&visible(s,p,q))convergence=d
         }
       }
     }
   }
   cam.lookAt(p.x+cx*convergence,eye-Math.tan(pitch)*convergence,p.z+cz*convergence)
   state.twist+=((p.dash?4:0)-state.twist)*(1-Math.exp(-dt*19))
   const aspect=innerWidth/innerHeight,fov=rig.fov*(1-.26*scope)+state.twist
   if(cam.aspect!==aspect||cam.near!==.052||Math.abs(cam.fov-fov)>.001){cam.aspect=aspect;cam.near=.052;cam.fov=fov;cam.updateProjectionMatrix()}
   cam.updateMatrixWorld(true)
   viewCenter.x=rig.x=p.x;viewCenter.z=rig.z=p.z
 }
 function quick(s,p){
   let best=null,score=Infinity
   for(const q of s.players){
     if(q.team===p.team||q.dead||q.bag||q.bench||q.flight||q.snFlightUntil>s.t||!A.canSee(p,q))continue
     const d=A.dist(p,q),cos=Math.cos(Math.atan2(q.z-p.z,q.x-p.x)-chase3.yaw)
     if(cos<.78||!visible(s,p,q)||!A.clear(s,p,q,.12))continue
     const value=(1-cos)*55+d*.15+(q.shield||q.spawnShield?35:0)
     if(value<score){best=q;score=value}
   }
   return best
 }
 function reticle(c,s,p,u,w,h){
   if(p.dead||room?.watch)return
   const cx=w/2,cy=h/2,ball=(s.mode===2||s.mode===25)&&s.ball.owner===p.id,arc=ground(p)&&!ball
   const r=ball?20:(A.form(p)?.range||A.heroes[p.hero].range||10),a=chase3.yaw
   const dx=Math.cos(a),dz=Math.sin(a)
   const obstruction=hit(s,p.x,1,p.z,dx*r,0,dz*r,.12)
   let to=obstruction*r,target=null
   for(const q of s.players){
     if(q.team===p.team||q.dead||q.bag||q.bench||q.flight||!A.canSee(p,q))continue
     const x=q.x-p.x,z=q.z-p.z,d=x*dx+z*dz
     if(d<=0||d>to||Math.abs(x*dz-z*dx)>(q.boss?1.1:.71)||!visible(s,p,q))continue
     const py=chase3.height-Math.tan(chase3.pitch)*d
     if(!A.shotAtHeight(s,{alt:py,r:.19},q))continue
     target=q;to=d
   }
   c.save();c.lineCap='round';c.textAlign='center';c.textBaseline='middle'
   if(arc){
     const q=A.landing(p,{a,distance:chase3.range(true)},s)
     const v=chase3.project(q.x,q.z,.04)
     if(v.x>=0){
       chase3.ring(c,q,1.5,'#4fffe82b',1,true);chase3.ring(c,q,1.5,'#9bffe4')
       c.fillStyle='#e5fff6';c.beginPath();c.arc(v.x,v.y,3,0,6.284);c.fill()
       if(pointer.fire||state.scope>.1){
         c.beginPath();c.setLineDash([5,6]);c.strokeStyle='#ffefb9';c.lineWidth=2
         for(let j=1;j<=32;j++){
           const k=j/32,pt=chase3.project(p.x+(q.x-p.x)*k,p.z+(q.z-p.z)*k,(1.38+A.lift(s,p))*(1-k)+Math.sin(k*Math.PI)*4.4)
           if(pt.x!==-9000)c.lineTo(pt.x,pt.y)
         }
         c.stroke();c.setLineDash([])
       }
     }
   }
   const kick=Math.min(1,(p.cd||0)/Math.max(.1,A.heroes[p.hero].delay||.5))
   const gap=5+4*kick-1.7*state.scope,ink=target?(target.shield||target.spawnShield?'#6edbff':'#ff685a'):ball?'#ffda62':'#fffbe7'
   for(const [color,width] of [['#0b111fc9',4.5],[ink,2]]){
     c.strokeStyle=color;c.lineWidth=width;c.beginPath()
     for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]]){
       c.moveTo(cx+x*gap,cy+y*gap);c.lineTo(cx+x*(gap+7),cy+y*(gap+7))
     }
     c.stroke()
   }
   c.fillStyle=ink;c.beginPath();c.arc(cx,cy,2,0,6.29);c.fill()
   if(state.scope>.12||arc&&pointer.fire){
     const message=arc?Math.round(A.dist(p,A.landing(p,u,s)))+' m':target?Math.round(to)+' m':obstruction<1?'COBERTURA':''
     if(message){c.font='bold 11px Arial';c.fillStyle='#091323cb';c.beginPath();c.roundRect(cx-44,cy+29,88,20,7);c.fill();c.fillStyle=ink;c.fillText(message,cx,cy+39)}
   }
   c.restore()
 }
 function ballArrow(s,p,w,h){
   const carrier=s.players.find(v=>v.id===s.ball.owner)
   const at=carrier||s.ball,dx=at.x-p.x,dz=at.z-p.z,range=Math.hypot(dx,dz)
   if(typeof aerial671!=='undefined'&&aerial671){
     const x=w/2+(at.x-viewCenter.x)*floorScale,y=h/2+(at.z-viewCenter.z)*floorScale*tilt
     const inside=x>62&&x<w-62&&y>144&&y<h-108
     return {x:A.clamp(x,58,w-58),y:A.clamp(y-(carrier?112:32),105,h-132),rot:inside?Math.PI/2:Math.atan2(dz*tilt,dx),distance:range}
   }
   const facing=Math.atan2(dz,dx)-chase3.yaw
   const fwd=Math.cos(facing),side=Math.sin(facing)
   const screen=chase3.project(at.x,at.z,carrier?2.9:.58)
   const top=Math.min(h*.31,Math.max(92,h*.155)),bottom=h*.78,edge=Math.min(87,w*.144)
   const inside=fwd>0&&screen.x>edge&&screen.x<w-edge&&screen.y>top+25&&screen.y<bottom+30&&visible(s,p,at,carrier?1.45:.55)
   if(inside){
     let y=screen.y-(carrier?45:31)
     const overPlayer=!first()&&screen.x>w*.32&&screen.x<w*.56&&y>h*.28
     if(overPlayer||Math.abs(screen.x-w/2)<72&&Math.abs(y-h/2)<105)y=Math.min(y,h/2-Math.min(122,h*.22))
     return {x:screen.x,y:Math.max(top,y),rot:Math.PI/2,distance:range}
   }
   const cx=w/2,cy=h*.49
   const d=Math.min((cx-edge)/Math.max(.001,Math.abs(side)),(fwd>0?cy-top:bottom-cy)/Math.max(.001,Math.abs(fwd)))
   return {x:cx+side*d,y:cy-fwd*d,rot:Math.atan2(-fwd,side),distance:range}
 }
 function football(c,s,p,w,h){
   if(![2,25].includes(s.mode)||s.goalPause>0||s.penalties||p.bag||s.mode===25&&s.defFootball804?.phase==='replay')return
   const mine=s.ball.owner===p.id
   const tint=mine?'#8fffe4':'#ffdd71'
   c.save();c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
   c.font='bold 12px "Segoe UI",Arial'
   if(mine){
     c.translate(w*.5,aerial671?h*.72:h*.5+49)
     c.fillStyle='#091728e8';c.strokeStyle=tint;c.lineWidth=1.5
     c.beginPath();c.roundRect(-67,-13,134,26,13);c.fill();c.stroke()
     c.fillStyle=tint;c.fillText(p.footballCharge803>0?'CHUTE ALTO '+Math.round(p.footballCharge803*100)+'%':'BOLA COM VOCÊ',0,0)
   }else{
     const {x,y,rot,distance}=ballArrow(s,p,w,h)
     c.translate(x,y);c.save();c.rotate(rot)
     c.beginPath();c.moveTo(19,0);c.lineTo(-5,-11);c.lineTo(0,0);c.lineTo(-5,11);c.closePath()
     c.strokeStyle='#14202c';c.lineWidth=5;c.stroke();c.fillStyle=tint;c.fill();c.restore()
     const below=Math.sin(rot)<0
     c.translate(0,below?21:-21)
     c.fillStyle='#08172cec';c.lineWidth=1.5;c.strokeStyle=tint
     c.beginPath();c.roundRect(-43,-10,86,21,9);c.fill();c.stroke()
     c.fillStyle=tint;c.fillText('BOLA  '+Math.round(distance)+' m',0,.5)
   }
   c.restore()
 }
 return {state,height,clear,reset,toggle,first,hit,visible,ground,step,track,quick,reticle,football,ballArrow}
})()
