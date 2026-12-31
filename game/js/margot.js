'use strict';
(()=>{
 const phase=p=>p?.voidPhase||0,same=(a,b)=>phase(a)===phase(b);
 const alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.flight&&!p.footballKnock911&&!p.dedeSpecter909&&p.fantomHostBy==null;
 const active=s=>s.winner===null&&!s.goalPause&&!s.penalties&&!s.breakTime&&(s.mode!==25||!s.defFootball804||s.defFootball804.phase==='play');
 const usable=(s,p,q)=>alive(q)&&q.team!==p.team&&same(p,q)&&!q.fantomPossession&&!q.shield&&!q.spawnShield&&!(q.snGhostUntil>s.t)&&!(q.snFlightUntil>s.t)&&!A.brothers(q,p);
 const real=(s,p)=>s.players[p.id]===p&&!p.shvActor&&!p.collectorEcho;
 const current=(s,p,m=p?.margotMagnet)=>!!(m&&active(s)&&alive(p)&&p.hero===A.margotId&&p.deaths===m.death&&phase(p)===m.phase&&s.t<m.until+1e-7);
 const dropPending=(s,p)=>{s.drops=s.drops.filter(d=>!(d.margotMagnet&&d.owner===p.id&&d.shvCloneId==null&&d.collectorGen==null));};
 const clearMagnet=(s,p)=>{delete p.margotMagnet;for(const v of s.players)if(v.margotLock?.owner===p.id)delete v.margotLock;};
 const clear=(s,p)=>{clearMagnet(s,p);dropPending(s,p);delete p.margotRepulsorUntil;delete p.margotRepulsorPhase;};
 const spawn=A.spawn;A.spawn=(s,p)=>{if(s.players?.includes(p))clear(s,p);else{delete p.margotMagnet;delete p.margotRepulsorUntil;delete p.margotRepulsorPhase;}delete p.margotLock;spawn(s,p);};
 A.margotBasic=(s,p,u={},mod={})=>{
   // Preview uses a fake actor; live copies never cancel the owner's normal field.
   if(real(s,p)){clearMagnet(s,p);dropPending(s,p);}
   const point=A.landing(p,{a:Number.isFinite(p.angle)?p.angle:0,distance:u.distance},s);A.land(s,point);
   const r=(p.evolved?4.2:3.4)+(mod?.margotReach||0);
   const d={...point,id:++s.seq,owner:p.id,fromX:p.x,fromZ:p.z,life:.45,duration:.45,r,damage:320,death:p.deaths,margotMagnet:true,voidPhase:phase(p),color:p.evolved?'#bb79ff':'#91d9ff',ticket:{},...A.shvSourceFields(p)};
   s.drops.push(d);return d;
 };
 A.margotImpact=(s,p,d)=>{
   if(!p||!alive(p)||d.death!==p.deaths||d.voidPhase!==phase(p)||!active(s))return false;
   // Borrowed/cloned attacks retain a native short damage hit but cannot attach
   // immobilizers to an unrelated player proxy or keep one permanently alive.
   if(!real(s,p)||d.shvCloneId!=null||d.collectorGen!=null){for(const q of s.players)if(usable(s,p,q)&&A.dist(d,q)<=d.r&&!q.dash&&A.clear(s,d,q))A.hit(s,q,p,320,d.ticket);return false;}
   clearMagnet(s,p);
   p.margotMagnet={id:d.id,x:d.x,z:d.z,r:d.r,start:s.t,until:s.t+3,phase:phase(p),death:p.deaths,next:s.t+1,ticket:d.ticket,evolved:!!p.evolved};
   A.fx(s,p,d.color,d.r);Object.assign(s.fx.at(-1),{x:d.x,z:d.z,time:.5});return false;
 };
 A.margotSuper=(s,p)=>{
   if(!real(s,p)||!alive(p)||!active(s))return false;
   p.margotRepulsorUntil=s.t+10;p.margotRepulsorPhase=phase(p);return true;
 };
 A.margotRepulsorRadius=p=>p.evolved?2.55:2.1;
 const throwers=new Set([6,20,21,24,25]);
 // Called in continuous projectile collision loop before player hit. Native
 // arcing drops never reach it, while aimed high projectiles pass overhead.
 A.margotBlock=(s,b,owner)=>{
   if(!owner||!active(s)||b.margotMagnet||b.arc||b.lob||b.thrower||b.alt!=null&&b.alt>2.45+(b.r||0))return false;
   if(throwers.has(owner.hero)&&b.alt!=null&&b.alt>1.8)return false;
   for(const p of s.players){
     if(p.hero!==A.margotId||!alive(p)||p.team===owner.team||!same(p,owner)||p.margotRepulsorPhase!==phase(p)||!(p.margotRepulsorUntil>s.t))continue;
     if(b.voidPhase!=null&&b.voidPhase!==phase(p))continue;
     if(A.dist(p,b)<=A.margotRepulsorRadius(p)+(b.r||.19)){
       A.fx(s,p,p.evolved?'#d49bff':'#88ddff',.85);Object.assign(s.fx.at(-1),{x:b.x,z:b.z,time:.18});
       // The intercepted projectile dissipates in an outward deflection
       // streak. This is a visual repulsion only, never free reflected damage.
       const dx=b.x-p.x,dz=b.z-p.z,len=Math.hypot(dx,dz)||1;
       A.fx(s,p,p.evolved?'#d49bff':'#88ddff',.65);
       Object.assign(s.fx.at(-1),{fromX:b.x,fromZ:b.z,x:b.x+dx*1.55/len,z:b.z+dz*1.55/len,superLink:true,time:.24});
       A.audioEvent803?.(s,'impact',p,{x:b.x,z:b.z,variant:'armor'});return true;
     }
   }
   return false;
 };
 const rawMove=A.move;
 const validLock=(s,q)=>{
   const lock=q.margotLock;if(!lock)return false;
   const p=s.players[lock.owner],m=p?.margotMagnet;
   if(!current(s,p,m)||lock.id!==m.id||!usable(s,p,q)){delete q.margotLock;return false;}return true;
 };
 A.move=(s,p,dx,dz,r=.48)=>{if(validLock(s,p))return;return rawMove(s,p,dx,dz,r);};
 const control=(s,p,dt)=>{
   const m=p.margotMagnet;if(!current(s,p,m)){clearMagnet(s,p);return;}
   for(const q of s.players){
     if(!usable(s,p,q))continue;
     const held=q.margotLock?.owner===p.id&&q.margotLock.id===m.id;
     if(!held&&(q.dash||validLock(s,q)||A.dist(q,m)>m.r||!A.clear(s,m,q,.4)))continue;
     q.margotLock={owner:p.id,id:m.id,until:m.until};q.vx=q.vz=0;q.walk=false;q.dash=0;
     // Keep several targets legible and out of the same exact position.
     const a=((q.id*2.39996323+1)%(Math.PI*2)),x=m.x+Math.cos(a)*.62,z=m.z+Math.sin(a)*.62;
     const dx=x-q.x,dz=z-q.z,len=Math.hypot(dx,dz);
     if(len>.04){const ratio=Math.min(1,dt*18/len);rawMove(s,q,dx*ratio,dz*ratio,.48);}
   }
   // Three whole-second ticks, never an extra tick on creation or expiration.
   while(m.next<=s.t+1e-7&&m.next<=m.until+1e-7){
     for(const q of s.players)if(q.margotLock?.owner===p.id&&q.margotLock.id===m.id&&usable(s,p,q)&&A.dist(q,m)<=m.r&&A.clear(s,m,q,.3))A.hit(s,q,p,320,m.ticket);
     m.next+=1;
   }
   if(s.t>=m.until-1e-7)clearMagnet(s,p);
 };
 const step=A.step;A.step=(s,inputs,dt)=>{
   for(const p of s.players){
     if(p.margotMagnet&&!current(s,p))clearMagnet(s,p);
     if(p.margotRepulsorUntil&&(!active(s)||!alive(p)||p.hero!==A.margotId||p.margotRepulsorUntil<=s.t||p.margotRepulsorPhase!==phase(p))){delete p.margotRepulsorUntil;delete p.margotRepulsorPhase;}
     validLock(s,p);
   }
   const result=step(s,inputs,dt);
   for(const p of s.players){
     if(p.margotMagnet)control(s,p,dt);
     if(p.margotRepulsorUntil&&(!active(s)||!alive(p)||p.hero!==A.margotId||p.margotRepulsorUntil<=s.t+1e-7||p.margotRepulsorPhase!==phase(p))){delete p.margotRepulsorUntil;delete p.margotRepulsorPhase;}
     validLock(s,p);
   }
   return result;
 };
})();
