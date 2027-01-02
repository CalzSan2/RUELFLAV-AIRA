'use strict';
(()=>{
 const id=A.britoId,phase=p=>p?.voidPhase||0;
 const live=s=>s.winner===null&&!s.goalPause&&!s.penalties&&!s.breakTime&&(!s.defFootball804||s.defFootball804.phase==='play');
 const alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.footballKnock911&&p.fantomHostBy==null;
 const target=(s,p,u={},power=false)=>{
  const a=Number.isFinite(u.a)?u.a:p.angle||0,range=power?9:A.heroes[id].range;
  const d=A.clamp(Number.isFinite(u.distance)?u.distance:range,0,range);let q={x:p.x,z:p.z};
  // Ground placement stops at solid cover, and never inside a wall.
  for(let r=.12;r<=d+.12;r+=.12){const k=Math.min(r,d),x=p.x+Math.cos(a)*k,z=p.z+Math.sin(a)*k;if(Math.abs(x)>s.W-.55||Math.abs(z)>s.H-.55||A.solid(s,x,z,.48,p.team))break;q={x,z};}
  return q;
 };
 const radius=(p,power,mod)=>power?(p.evolved?5.2:4.6):(p.evolved?2.7:2.3)*(mod?.britoField||1);
 const valid=(s,p,q)=>live(s)&&alive(p)&&(p.hero===id||p.stolen===id)&&p.deaths===q.death&&phase(p)===q.voidPhase;
 const targets=(s,p,q,at,r)=>A.damageTargets(s,p).filter(v=>v&&v.team!==p.team&&!v.dead&&!v.bag&&!v.flight&&!v.sinalFlight&&!v.dedeSpecter909&&!(v.snFlightUntil>s.t)&&!A.fumActive?.(v)&&phase(v)===q.voidPhase&&Math.hypot(v.x-at.x,v.z-at.z)<=r+.001&&A.attackClear(s,{...at,team:p.team},v,.14,p.team));
 const scale=(s,p)=>(p.boss?1.5:1)*(A.survival(s.mode)?.56:1);
 const create=(s,p,u,power,boost,mod)=>{
  if(!live(s)||!alive(p))return false;
  const pos=target(s,p,u,power),r=radius(p,power,mod),start=s.t;
  const q={...pos,id:++s.seq,owner:p.id,death:p.deaths,voidPhase:phase(p),start,r,kind:power?'storm':'field',color:p.evolved?'#ffce63':'#33ebff',evolved:!!p.evolved,ticket:{},...A.shvSourceFields(p)};
  if(!power){q.hitAt=start+.65;q.until=q.hitAt+.40;q.damage=(p.evolved?1500:1250)*scale(s,p);q.captured={};}
  else{
   const count=(p.evolved?10:8)+(boost?2:0),sr=1.65;q.damage=(p.evolved?720:620)*scale(s,p);q.strikes=[];
   for(let i=0;i<count;i++){
    const a=i*2.39996323+(p.angle||0),dist=i===0?0:r-sr;
    let x=pos.x+Math.cos(a)*dist,z=pos.z+Math.sin(a)*dist;
    // Keep each impact inside the arena and not inside solid cover.
    if(Math.abs(x)>s.W-.5||Math.abs(z)>s.H-.5||A.solid(s,x,z,.45,p.team)){x=pos.x;z=pos.z;}
    q.strikes.push({x,z,r:sr,at:start+.48+i*.45,fired:false});
   }
   q.until=q.strikes.at(-1).at+.42;
  }
  const list=s.britoZones??=[];
  if(power){for(let i=list.length-1;i>=0;i--)if(list[i].kind==='storm'&&A.attackSourceKey(list[i])===A.attackSourceKey(q))list.splice(i,1);}
  list.push(q);return q;
 };
 A.britoBasic=(s,p,u={},mod)=>create(s,p,u,false,false,mod);
 A.britoSuper=(s,p,boost,u={})=>create(s,p,u,true,boost);
 A.britoAim=(s,p,u={},power=false)=>{const at=target(s,p,u,power),mod=!power&&p.gearReady65>s.t?A.basicGear65[id][1]:null;return [{kind:'circle',...at,r:radius(p,power,mod)},{kind:'lob',x:p.x,z:p.z,tx:at.x,tz:at.z}];};
 A.britoTick=(s,dt=1/60)=>{
  if(!s.britoZones?.length)return;
  s.britoZones=s.britoZones.filter(q=>{
   const p=A.attackActor(s,q,true);if(!valid(s,p,q))return false;
   if(q.kind==='field'){
    if(!q.fired&&s.t<q.hitAt){
     for(const v of targets(s,p,q,q,q.r)){
      if(!s.players.includes(v)||v.boss||v.shield||v.spawnShield||v.dash||v.dodge||v.britoHoldImmune>s.t&&q.captured[v.id]!==v.deaths+1)continue;
      if(q.captured[v.id]!==v.deaths+1){q.captured[v.id]=v.deaths+1;v.britoHoldImmune=q.hitAt+.36;}
      const dx=q.x-v.x,dz=q.z-v.z,d=Math.hypot(dx,dz),n=Math.min(Math.max(0,d-.16),12*dt);
      if(d>.16)A.move(s,v,dx/d*n,dz/d*n);
      v.stun=Math.max(v.stun||0,.055);v.vx=v.vz=0;
     }
    }
    if(!q.fired&&s.t+1e-8>=q.hitAt){q.fired=true;for(const v of targets(s,p,q,q,q.r))A.hit(s,v,p,q.damage,q.ticket);A.fx(s,q,q.color,1.5);}
   }else for(const strike of q.strikes)if(!strike.fired&&s.t+1e-8>=strike.at){
     strike.fired=true;for(const v of targets(s,p,q,strike,strike.r))A.hit(s,v,p,q.damage,{used:true});A.fx(s,strike,q.color,1.1);
   }
   return s.t<q.until;
  });
 };
 const step=A.step;A.step=(s,inputs,dt)=>{const result=step(s,inputs,dt);A.britoTick(s,dt);return result;};
 const spawn=A.spawn;A.spawn=(s,p)=>{delete p.britoHoldImmune;if(s.players?.includes(p)&&s.britoZones)s.britoZones=s.britoZones.filter(q=>q.owner!==p.id);return spawn(s,p);};
 const ground=A.aimGround;A.aimGround=(p,power=false)=>(power?(p.stolen??p.hero):p.hero)===id||ground(p,power);
})();
