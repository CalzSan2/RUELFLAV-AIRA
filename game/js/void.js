'use strict';
(()=>{
 const phase=p=>p?.voidPhase||0,same=(a,b)=>phase(a)===phase(b),alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.flight&&p.fantomHostBy==null&&!p.dedeSpecter909;
 A.voidPhase=phase;A.voidSame=same;
 const actor=o=>!!o&&(Number.isInteger(o.hero)||o.voidShadow||o.dedeBody909||o.pulsoFarol||o.shvClone||o.bitaCannon||o.vault||o.box||o.voidWorld);
 const distance=A.dist;A.dist=(a,b)=>actor(a)&&actor(b)&&!same(a,b)?Infinity:distance(a,b);
 const see=A.canSee;A.canSee=(p,v)=>!!v&&(!p||p.dead||p.bench||same(p,v))&&see(p,v);
 const clear=A.clear;A.clear=(s,a,b,...rest)=>actor(a)&&actor(b)&&!same(a,b)?false:clear(s,a,b,...rest);
 const targets=A.targets;A.targets=(s,p)=>[...targets(s,p),...(s.clones||[]).filter(q=>q.voidShadow&&q.hp>0&&q.life>0&&q.team!==p.team)].filter(q=>same(p,q));
 const heal=A.heal;A.heal=(p,n,k=p)=>same(p,k)?heal(p,n,k):undefined;
 const hit=A.hit;A.hit=(s,p,k,damage,ticket,...rest)=>{
  if(k&&!same(p,k)||phase(p)&&!k)return;
  if(p.voidShadow){if(k&&p.team!==k.team&&p.life>0&&p.hp>0){const n=Math.min(p.hp,Math.max(0,damage));p.hp-=n;if(p.hp<=0){p.hp=0;p.life=0;A.fx(s,p,'#6658ac',1);}if(n>0&&k.level!=null){k.damage=(k.damage||0)+n;A.credit(s,k,ticket)}}return;}
  return hit(s,p,k,damage,ticket,...rest);
 };
 const effect=A.fx;A.fx=(s,p,...rest)=>{effect(s,p,...rest);if(s.fx.length)s.fx.at(-1).voidPhase=phase(p);};
 const spawn=A.spawn;A.spawn=(s,p)=>{spawn(s,p);p.voidPhase=0;p.voidUntil=0;};
 const fantom=A.fantomValidTarget;A.fantomValidTarget=(s,p,v)=>same(p,v)&&fantom(s,p,v);
 // An astral session changes only the layer, not the position. Do not carry
 // projectiles, summoned objects, or objectives across the dimensional boundary.
 const markWorld=s=>{for(const x of [s.ball,s.target,s.reactor,...(s.spots||[]),...(s.pair||[]),...(s.forts||[]),...(s.boxes||[]),...(s.cubes||[]),...(s.vaults||[]),...(s.loot67||[])])if(x)x.voidWorld=true;};
 const discard=(s,ids)=>{for(const k of ['shots','drops','storms','doors','clones','ribbons','evoZones','traps701'])if(Array.isArray(s[k]))s[k]=s[k].filter(q=>!ids.has(q.owner));};
 A.voidBasic=(s,p,mod={})=>{
  let active=s.clones.filter(q=>q.voidShadow&&q.owner===p.id&&q.hp>0&&q.life>0);
  if(active.length>=6){const first=active.sort((a,b)=>a.id-b.id)[0];s.clones=s.clones.filter(q=>q!==first);}
  const angle=p.angle+((p.shotIndex||0)%2?1:-1)*Math.PI*.55;
  const q={id:++s.seq,owner:p.id,voidShadow:true,hero:A.voidId,team:p.team,voidPhase:phase(p),x:p.x+Math.cos(angle)*1.1,z:p.z+Math.sin(angle)*1.1,angle:p.angle,hp:400,max:400,life:8,cd:0,fix:0,death:p.deaths,speed:6.4*(p.evolved?1.2:1)*(mod?.voidSpeed||1),skin:0,hidden:false};
  A.land(s,q);s.clones.push(q);A.fx(s,q,'#7662c8',1);return q;
 };
 A.voidShadowTick=(s,q,dt)=>{
  const p=s.players[q.owner];if(!alive(p)||p.deaths!==q.death||!same(p,q)||q.hp<=0||(q.life-=dt)<=0)return false;
  q.cd=Math.max(0,q.cd-dt);
  const enemies=A.targets(s,q).filter(v=>v!==q&&alive(v)&&v.team!==q.team&&!v.voidShadow&&!v.vault&&!v.box&&A.canSee(q,v)).sort((a,b)=>A.dist(q,a)-A.dist(q,b)||a.id-b.id);
  const v=enemies[0];if(!v)return true;
  q.angle=Math.atan2(v.z-q.z,v.x-q.x);
  if(A.dist(q,v)<1.25&&A.attackClear(s,q,v)){
   if(q.cd<=0){q.cd=.85;const before=v.hp;A.hit(s,v,p,600,q.ticket??={});if(v.hp<before){A.fx(s,v,'#7863bd',.85);q.attackUntil=s.t+.22;}}
  }else{
   const goal=A.route(s,q,v)||v,dx=goal.x-q.x,dz=goal.z-q.z,d=Math.hypot(dx,dz)||1;
   A.move(s,q,dx/d*Math.min(d,dt*q.speed),dz/d*Math.min(d,dt*q.speed),.37);
  }
  return q.hp>0;
 };
 A.voidSuper=(s,p,boost=false)=>{
  if(phase(p)||!alive(p))return false;
  const radius=p.evolved||boost?7:5.5,ids=new Set();
  for(const v of s.players)if(alive(v)&&!phase(v)&&!v.fantomPossession&&!(v.snFlightUntil>s.t)&&!v.sinalFlight&&!v.footballKnock911&&distance(v,p)<=radius)ids.add(v.id);
  if(!ids.has(p.id))return false;
  markWorld(s);const cast=++s.seq,until=s.t+10,region={id:cast,x:p.x,z:p.z,until,r:radius,owner:p.id};
  (s.voidDomains??=[]).push(region);
  discard(s,ids);
  for(const v of s.players)if(ids.has(v.id)){
   if(s.ball?.owner===v.id)Object.assign(s.ball,{owner:-1,x:v.x,z:v.z,y:.51,vx:0,vz:0,vy:0,air803:false,lock:.6,sender:v.id});
   v.voidPhase=cast;v.voidUntil=until;v.carrying=false;v.brain=null;v.think=0;v.queued=null;v.request54=0;v.footballCharge803=0;A.fx(s,v,'#7463c4',2.1);
  }
  return true;
 };
 A.voidExit=(s,region)=>{
  const members=s.players.filter(p=>phase(p)===region.id);discard(s,new Set(members.map(p=>p.id)));
  for(const p of members){p.voidPhase=0;p.voidUntil=0;p.brain=null;p.think=0;A.land(s,p);A.fx(s,p,'#7463c4',1.7);}
 };
 const bot=A.think;A.think=(s,p)=>{
  if(!phase(p))return bot(s,p);
  const v=s.players.filter(v=>alive(v)&&same(p,v)&&v.team!==p.team&&A.canSee(p,v)).sort((a,b)=>A.dist(a,p)-A.dist(b,p))[0];
  if(!v)return {x:0,z:0,a:p.angle};
  const a=Math.atan2(v.z-p.z,v.x-p.x),range=A.form(p).range,dist=A.dist(p,v),goal=A.route(s,p,v),dx=goal.x-p.x,dz=goal.z-p.z,len=Math.hypot(dx,dz)||1;
  return {a,distance:dist,x:dist>Math.min(range*.65,7)?dx/len:0,z:dist>Math.min(range*.65,7)?dz/len:0,fire:dist<=range&&p.fix>0,special:p.hero!==A.voidId&&p.ult<=0&&dist<7};
 };
 const step=A.step;A.step=(s,inputs,dt)=>{
  if(s.voidDomains?.length){
   const active=s.voidDomains;
   for(const q of active)if(q.until<=s.t+1e-7||s.winner!=null||s.penalties||s.goalPause||s.breakTime)A.voidExit(s,q);
   s.voidDomains=active.filter(q=>q.until>s.t+1e-7&&s.winner==null&&!s.penalties&&!s.goalPause&&!s.breakTime);
   // Objectives are physical-world objects only: transfer participants cannot
   // pick up a ball, capture points, push the reactor or loot crates.
   markWorld(s);
  }
  const result=step(s,inputs,dt);
  if(s.voidDomains?.length)for(const q of s.voidDomains)if(q.until<=s.t+1e-7)A.voidExit(s,q);
  if(s.voidDomains)s.voidDomains=s.voidDomains.filter(q=>q.until>s.t+1e-7);
  return result;
 };
 // Local render projection is read-only, preserving the indexed player roster.
 A.voidVisualState=(s,me,overview=false)=>{if(!s.voidDomains?.length&&!s.players.some(p=>phase(p)))return s;if(overview||s.spectatorLocal)return s;const layer=phase(me),copy={...s};
 for(const k of ['shots','drops','storms','doors','clones','ribbons','evoZones','traps701','fx'])if(Array.isArray(s[k]))copy[k]=s[k].filter(q=>('voidPhase'in q?phase(q):phase(s.players[q.owner]))===layer);
 if(layer){copy.boxes=[];copy.cubes=[];copy.loot67=[];copy.ball={...s.ball,x:10000,z:10000,owner:-1};}
 return copy;};
})();
