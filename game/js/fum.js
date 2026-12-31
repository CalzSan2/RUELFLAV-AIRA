'use strict';
(()=>{
 const id=A.fumId,alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.footballKnock911&&p.fantomHostBy==null;
 const live=s=>s.winner===null&&!s.goalPause&&!s.penalties&&!s.breakTime&&(s.mode!==25||!s.defFootball804||s.defFootball804.phase==='play');
 const phase=p=>p?.voidPhase||0;
 A.fumActive=p=>p?.hero===id&&!!p.fumVapor;
 const oldTargets=A.targets;A.targets=(s,p)=>oldTargets(s,p).filter(q=>!A.fumActive(q));
 const oldHit=A.hit;A.hit=(s,p,k,d,ticket,...rest)=>{if(k&&A.fumActive(p))return;return oldHit(s,p,k,d,ticket,...rest);};
 const priorMove=A.move;A.move=(s,p,dx,dz,r=.48)=>{if(!A.fumActive(p))return priorMove(s,p,dx,dz,r);if(!alive(p))return;p.x=A.clamp(p.x+dx,-s.W+r,s.W-r);p.z=A.clamp(p.z+dz,-s.H+r,s.H-r);A.keeperConfine904?.(s,p);};
 const clearClouds=(s,p)=>{s.storms=s.storms.filter(q=>!q.fumCloud||q.owner!==p.id);s.drops=s.drops.filter(q=>!q.fumDrop||q.owner!==p.id);delete p.fumCloudNext;};
 const end=(s,p)=>{if(!p.fumVapor)return;delete p.fumVapor;delete p.fumVaporNext;if(alive(p)){A.land(s,p);A.fx(s,p,'#a9a5ca',1.5);}};
 const spawn=A.spawn;A.spawn=(s,p)=>{if(s.players?.includes(p)){clearClouds(s,p);end(s,p);}else{delete p.fumVapor;delete p.fumVaporNext;delete p.fumCloudNext;}spawn(s,p);};
 A.fumBasic=(s,p,u={},mod={})=>{
  if(A.fumActive(p))return;
  const point=A.landing(p,{a:p.angle,distance:u.distance},s);A.land(s,point);
  s.drops.push({...point,id:++s.seq,owner:p.id,fromX:p.x,fromZ:p.z,life:.45,duration:.45,r:(p.evolved?3.4:2.8)+(mod?.fumRadius||0),damage:360,death:p.deaths,voidPhase:phase(p),fumDrop:true,color:'#a9a2c2',ticket:{},...A.shvSourceFields(p)});
 };
 A.fumImpact=(s,p,d)=>{
  if(!alive(p)||!live(s)||phase(p)!==d.voidPhase||p.deaths!==d.death||p.hero!==id)return false;
  if(s.players[p.id]!==p||d.shvCloneId!=null||d.collectorGen!=null){for(const v of A.damageTargets(s,p))if(v.team!==p.team&&!v.dead&&A.dist(v,d)<=d.r&&A.attackClear(s,d,v,.05,p.team))A.hit(s,v,p,360,d.ticket);return false;}
  const old=s.storms.filter(q=>q.fumCloud&&q.owner===p.id).sort((a,b)=>a.id-b.id);
  while(old.length>=3){const q=old.shift();s.storms=s.storms.filter(v=>v!==q);}
  s.storms.push({fumCloud:true,id:d.id,x:d.x,z:d.z,r:d.r,owner:p.id,life:999999,duration:999999,voidPhase:d.voidPhase,death:p.deaths,color:'#8c89ac',ticket:d.ticket});
  p.fumCloudNext??=s.t+.5;A.fx(s,d,'#a7a1b9',d.r);return false;
 };
 A.fumCloudTick=(s,q)=>{const p=s.players[q.owner];return live(s)&&alive(p)&&p.hero===id&&p.deaths===q.death&&phase(p)===q.voidPhase;};
 A.fumSuper=(s,p,boost=false)=>{
  if(!alive(p)||!live(s)||p.hero!==id||A.fumActive(p)||s.players[p.id]!==p)return false;
  p.fumVapor={until:s.t+(p.evolved?10:8)+(boost?2:0),phase:phase(p),death:p.deaths,start:s.t};p.fumVaporNext=s.t+.5;p.stun=p.slow=p.dash=0;p.queued=null;
  if(s.ball.owner===p.id)Object.assign(s.ball,{owner:-1,sender:p.id,x:p.x,z:p.z,vx:0,vz:0,vy:0,y:.51,air803:false,lock:.3});
  A.fx(s,p,'#d2c2f4',2.4);return true;
 };
 const step=A.step;
 const validVapor=(s,p)=>alive(p)&&live(s)&&p.hero===id&&p.fumVapor.death===p.deaths&&p.fumVapor.phase===phase(p);
 const tick=(s,p,dt)=>{
   if(!alive(p)||!live(s)||p.hero!==id){if(p.fumVapor)end(s,p);if(p.fumCloudNext!=null)clearClouds(s,p);return;}
   const targets=()=>A.damageTargets(s,p).filter(v=>v.team!==p.team&&!v.dead&&!v.bag&&!v.flight&&!A.fumActive(v)&&(!A.voidSame||A.voidSame(p,v)));
   const clouds=s.storms.filter(q=>q.fumCloud&&q.owner===p.id&&q.voidPhase===phase(p));
   if(!clouds.length)delete p.fumCloudNext;
   else{p.fumCloudNext??=s.t+.5;while(p.fumCloudNext<=s.t+1e-8){p.fumCloudNext+=.5;for(const v of targets()){const q=clouds.find(q=>A.dist(v,q)<=q.r&&A.attackClear(s,q,v,.05,p.team));if(q)A.hit(s,v,p,180,q.ticket);}}}
   if(p.fumVapor){if(!validVapor(s,p)){end(s,p);return;}while(p.fumVaporNext<=Math.min(s.t,p.fumVapor.until)+1e-8){p.fumVaporNext+=.5;for(const q of targets())if(A.dist(p,q)<1.4&&A.attackClear(s,p,q,.05,p.team))A.hit(s,q,p,250,{used:true});}if(s.t>=p.fumVapor.until-1e-8)end(s,p);}
 };
 A.step=(s,inputs,dt)=>{
  for(const p of s.players)if(p.fumVapor&&(!validVapor(s,p)||p.fumVapor.until<=s.t))end(s,p);
  const result=step(s,inputs,dt);for(const p of s.players)if(p.hero===id||p.fumVapor||p.fumCloudNext!=null)tick(s,p,dt);
  return result;
 };
 const bot=A.think;A.think=(s,p)=>{const u=bot(s,p);if(!A.fumActive(p))return u;const e=A.targets(s,p).filter(e=>alive(e)&&e.team!==p.team).sort((a,b)=>A.dist(a,p)-A.dist(b,p))[0];if(!e)return {...u,fire:false,special:false};const a=Math.atan2(e.z-p.z,e.x-p.x),d=A.dist(p,e);return {...u,x:d>.45?Math.cos(a):0,z:d>.45?Math.sin(a):0,a,fire:false,special:false,dodge:false};};
 const possess=A.fantomValidTarget;A.fantomValidTarget=(s,p,v)=>!A.fumActive(v)&&possess(s,p,v);
})();
