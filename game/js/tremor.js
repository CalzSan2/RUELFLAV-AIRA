'use strict';
(()=>{
 const id=A.tremorId,alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.footballKnock911&&p.fantomHostBy==null;
 const live=s=>s.winner===null&&!s.goalPause&&!s.penalties&&!s.breakTime&&(!s.defFootball804||s.defFootball804.phase==='play');
 const phase=(s,p)=>s.players[p.id]?.voidPhase||p.voidPhase||0;
 const waveSpec=(p,mod={})=>{
   const scale=(p.evolved?9.2/8.4:1)*(mod?.tremorReach||1);
   return {range:8.4*scale,pads:[
     {d:1.45*scale,r:(p.evolved?1.85:1.65),at:.10,damage:880},
     {d:4.10*scale,r:(p.evolved?1.85:1.60),at:.27,damage:1120},
     {d:6.60*scale,r:(p.evolved?2.00:1.80),at:.46,damage:1400}
   ]};
 };
 A.tremorWaveSpec=waveSpec;
 // A fissure is three *ground events*, not three bullets: the exact slab
 // origins are fixed at casting time. Map cover terminates the chain.
 A.tremorFaultLayout919=(s,p,a,spec=waveSpec(p))=>{
   const nodes=[];let reach=0;
   const far=spec.pads.at(-1).d;
   for(let r=.15;r<=far+.15;r+=.15){
     const k=Math.min(far,r),x=p.x+Math.cos(a)*k,z=p.z+Math.sin(a)*k;
     if(Math.abs(x)>s.W-.32||Math.abs(z)>s.H-.32||A.solid(s,x,z,.27,p.team))break;
     reach=k;
   }
   for(let i=0;i<spec.pads.length;i++){
     const pad=spec.pads[i];if(pad.d>reach+.005)break;
     nodes.push({i,x:p.x+Math.cos(a)*pad.d,z:p.z+Math.sin(a)*pad.d,d:pad.d,r:pad.r,at:pad.at,damage:pad.damage,fired:false});
   }
   // A wall at the miner's feet still answers the smash with a short ground
   // eruption on this side, not a silent consumed attack or damage through cover.
   if(!nodes.length&&reach>.20){
     const d=Math.min(reach,.9),pad=spec.pads[0];
     nodes.push({i:0,x:p.x+Math.cos(a)*d,z:p.z+Math.sin(a)*d,d,r:pad.r,at:pad.at,damage:pad.damage,fired:false});
   }else if(!nodes.length){
     nodes.push({i:0,x:p.x,z:p.z,d:0,r:spec.pads[0].r,at:.10,damage:880,fired:false});
   }
   return {nodes,reach};
 };
 A.tremorZonePoint=(s,p,u={})=>{
   const a=Number.isFinite(u.a)?u.a:p.angle,d=A.clamp(Number.isFinite(u.distance)?u.distance:4,0,6.2);
   let q={x:p.x,z:p.z};
   for(let r=.16;r<=d+.16;r+=.16){
     const k=Math.min(d,r),x=p.x+Math.cos(a)*k,z=p.z+Math.sin(a)*k;
     if(Math.abs(x)>s.W-.55||Math.abs(z)>s.H-.55||A.solid(s,x,z,.35,p.team))break;
     q={x,z};
   }
   return q;
 };
 A.tremorBasic=(s,p,u={},mod={})=>{
   if(!live(s)||!alive(p)||p.hero!==id||!Number.isFinite(p.angle))return false;
   const spec=waveSpec(p,mod),layout=A.tremorFaultLayout919(s,p,p.angle,spec),q={
     id:++s.seq,owner:p.id,x:p.x,z:p.z,a:p.angle,range:spec.range,reach:layout.reach,nodes:layout.nodes,start:s.t,
     until:s.t+(layout.nodes.at(-1)?.at||.10)+.70,death:p.deaths??0,voidPhase:phase(s,p),evolved:!!p.evolved,
     color:p.evolved?'#ffc65f':'#df9e3d',hits:{},ticket:{},...A.shvSourceFields(p)};
   const list=s.tremorWaves??=[];
   const same=list.filter(v=>A.attackSourceKey(v)===A.attackSourceKey(q));
   if(same.length>=3)list.splice(list.indexOf(same[0]),1);
   list.push(q);return true;
 };
 A.tremorSuper=(s,p,boost=false,u={})=>{
   if(!live(s)||!alive(p)||(p.hero!==id&&p.stolen!==id)||s.players[p.id]!==p)return false;
   const at=A.tremorZonePoint(s,p,u),count=boost?6:5;
   s.tremorZones=(s.tremorZones||[]).filter(q=>q.owner!==p.id);
   s.tremorZones.push({id:++s.seq,owner:p.id,...at,r:p.evolved?3.9:3.3,voidPhase:phase(s,p),death:p.deaths,start:s.t,next:s.t+.22,
     until:s.t+.22+(count-1)*.88+.90,pulses:count,done:0,pulseAt:null,pulseReach:0,pulseHits:{},evolved:!!p.evolved,boost,color:p.evolved?'#ffb449':'#e6a83d'});
   A.fx(s,at,'#ffbd55',1.4);if(s.fx.length)s.fx.at(-1).voidPhase=phase(s,p);
   return true;
 };
 const actor=(s,q,wave)=>wave?A.attackActor(s,q,true):s.players[q.owner];
 const valid=(s,q,p,wave)=>live(s)&&alive(p)&&phase(s,p)===q.voidPhase&&(wave?(p.hero===id&&(p.deaths??0)===q.death):p.deaths===q.death);
 const groundTargets=(s,p,q)=>A.damageTargets(s,p).filter(v=>v&&v.team!==p.team&&!v.dead&&!v.bag&&!v.flight&&!v.sinalFlight&&!v.dedeSpecter909&&!(v.snFlightUntil>s.t)&&!A.fumActive?.(v)&&(v.voidPhase||0)===q.voidPhase);
 const targetKey=(s,v)=>s.players.includes(v)?'p'+v.id:v.box?'b'+v.id:v.vault?'v'+v.team:'c'+v.id;
 const damageScale=s=>A.survival(s.mode)?.56:1;
 const nudge=(s,v,x,z,len,fallback)=>{
   if(v.dead||v.box||v.vault||v.dedeBody909||v.dedeSpecter909||v.boss)return;
   const dx=v.x-x,dz=v.z-z,a=Math.hypot(dx,dz)>.04?Math.atan2(dz,dx):fallback;
   A.push(s,v,a,len);
 };
 function waveTick(s,q){
   const p=actor(s,q,true);if(!valid(s,q,p,true))return false;
   for(const node of q.nodes){
     if(node.fired||s.t+1e-8<q.start+node.at)continue;
     node.fired=true;
     const origin={x:node.x,z:node.z,team:p.team,voidPhase:q.voidPhase};
     // The plate detonation checks the actual circle and wall cover, exactly
     // once per enemy for the full three-plate cast.
     for(const v of groundTargets(s,p,q)){
       const key=targetKey(s,v);
       if(q.hits[key]||Math.hypot(v.x-node.x,v.z-node.z)>node.r||!A.attackClear(s,origin,v,.14,p.team))continue;
       q.hits[key]=true;
       const hp=v.hp;
       A.hit(s,v,p,node.damage*damageScale(s),q.ticket);
       if(node.i===2&&v.hp<hp)nudge(s,v,node.x,node.z,q.evolved?1.15:.9,q.a);
     }
     A.fx(s,origin,node.i===2?'#ffca66':'#df9b43',node.r*.7);
     if(s.fx.length){const f=s.fx.at(-1);f.voidPhase=q.voidPhase;f.tremorImpact919=true;}
   }
   return s.t<q.until;
 }
 const pulseDamage=q=>q.done===q.pulses?(q.evolved?760:620):[330,370,420,460,480][q.done-1]||460;
 function pulseAdvance(s,q,p,reach){
   const before=q.pulseReach||0;reach=Math.min(q.r,Math.max(before,reach));
   if(reach<=before+1e-8)return;q.pulseReach=reach;
   const origin={x:q.x,z:q.z,team:p.team,voidPhase:q.voidPhase};
   for(const v of groundTargets(s,p,q)){
     const r=Math.hypot(v.x-q.x,v.z-q.z),key=targetKey(s,v);
     if(q.pulseHits[key]||r>q.r||r<before-.24||r>reach+.14||!A.attackClear(s,origin,v,.14,p.team))continue;
     q.pulseHits[key]=true;const hp=v.hp;
     A.hit(s,v,p,pulseDamage(q)*damageScale(s),{used:true});
     if(v.hp<hp&&!v.dead&&!v.box&&!v.vault){
       v.slow=Math.max(v.slow||0,q.evolved?.50:.32);
       if(q.done===q.pulses)nudge(s,v,q.x,q.z,q.evolved?1.55:1.15,0);
     }
   }
 }
 function zoneTick(s,q){
   const p=actor(s,q,false);if(!valid(s,q,p,false))return false;
   while(q.done<q.pulses&&s.t+1e-8>=q.next){
     if(q.pulseAt!=null)pulseAdvance(s,q,p,q.r);
     q.done++;q.pulseAt=q.next;q.next+=.88;q.pulseReach=0;q.pulseHits={};
     A.fx(s,q,q.done===q.pulses?'#ffe587':'#efb44d',q.r*.45);
     if(s.fx.length){const f=s.fx.at(-1);f.voidPhase=q.voidPhase;f.tremorPulse=true;}
   }
   if(q.pulseAt!=null)pulseAdvance(s,q,p,Math.max(0,s.t-q.pulseAt)/.44*q.r);
   return s.t<q.until;
 }
 A.tremorTick=(s,dt)=>{
   if(s.tremorWaves?.length)s.tremorWaves=s.tremorWaves.filter(q=>waveTick(s,q));
   if(s.tremorZones?.length)s.tremorZones=s.tremorZones.filter(q=>zoneTick(s,q));
 };
 const step=A.step;A.step=(s,inputs,dt)=>{const r=step(s,inputs,dt);A.tremorTick(s,dt);return r;};
 const spawn=A.spawn;A.spawn=(s,p)=>{
   if(s.players?.includes(p)){if(s.tremorWaves)s.tremorWaves=s.tremorWaves.filter(q=>q.owner!==p.id);if(s.tremorZones)s.tremorZones=s.tremorZones.filter(q=>q.owner!==p.id);}
   return spawn(s,p);
 };
 const priorGround=A.aimGround;A.aimGround=(p,power=false)=>power&&(p.stolen??p.hero)===id?true:priorGround(p,power);
 const priorAim=A.aimPlan;
 A.aimPlan=(s,p,u={},power=false)=>{
   if((power?(p.stolen??p.hero):p.hero)!==id)return priorAim(s,p,u,power);
   if(power){const at=A.tremorZonePoint(s,p,u);return [{kind:'circle',...at,r:p.evolved?3.9:3.3},{kind:'lob',x:p.x,z:p.z,tx:at.x,tz:at.z}];}
   const mod=p.gearReady65>s.t?A.basicGear65[id][1]:null,a=Number.isFinite(u.a)?u.a:p.angle;
   const layout=A.tremorFaultLayout919(s,p,a,waveSpec(p,mod));
   return [{kind:'curve',points:[{x:p.x,z:p.z},...layout.nodes.map(n=>({x:n.x,z:n.z}))]},
     ...layout.nodes.map(n=>({kind:'circle',x:n.x,z:n.z,r:n.r}))];
 };
 const think=A.think;A.think=(s,p)=>{
   const u=think(s,p);if(p.hero!==id||!alive(p))return u;
   const foes=s.players.filter(v=>v.team!==p.team&&alive(v)&&!v.flight&&A.canSee(p,v)&&A.attackClear(s,p,v,.14,p.team)).sort((a,b)=>A.dist(p,a)-A.dist(p,b)||a.id-b.id);
   const v=foes[0];if(!v)return {...u,fire:false,special:false};
   const d=A.dist(p,v),a=Math.atan2(v.z-p.z,v.x-p.x);
   const at=A.tremorZonePoint(s,p,{a,distance:d}),effective=A.dist(v,at)<=(p.evolved?3.9:3.3);
   const pads=A.tremorFaultLayout919(s,p,a,waveSpec(p)).nodes;
   const inPad=pads.some(n=>Math.hypot(v.x-n.x,v.z-n.z)<=n.r*.94);
   return {...u,a,distance:d,fire:!p.retreat&&inPad&&p.fix>0&&!(v.shield||v.spawnShield),special:p.ult===0&&effective&&d<10&&!p.retreat};
 };
})();
