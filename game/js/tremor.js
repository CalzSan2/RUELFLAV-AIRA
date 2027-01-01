'use strict';
(()=>{
 const id=A.tremorId,alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.footballKnock911&&p.fantomHostBy==null;
 const live=s=>s.winner===null&&!s.goalPause&&!s.penalties&&!s.breakTime&&(!s.defFootball804||s.defFootball804.phase==='play');
 const phase=(s,p)=>s.players[p.id]?.voidPhase||p.voidPhase||0;
 const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
 const waveSpec=(p,mod={})=>({range:(p.evolved?9.2:8.4)*(mod?.tremorReach||1),half:p.evolved?.62:.49,speed:15.2});
 const waveDamage=(r,range)=>r<range/3?880:r<range*2/3?1120:1350;
 A.tremorWaveSpec=waveSpec;
 A.tremorZonePoint=(s,p,u={})=>{
   const a=Number.isFinite(u.a)?u.a:p.angle,d=A.clamp(Number.isFinite(u.distance)?u.distance:4,0,6.2);
   let q={x:p.x,z:p.z};
   // The drill lands at the last legal ground point, never across a wall.
   for(let r=.16;r<=d+.16;r+=.16){
     const k=Math.min(d,r),x=p.x+Math.cos(a)*k,z=p.z+Math.sin(a)*k;
     if(Math.abs(x)>s.W-.55||Math.abs(z)>s.H-.55||A.solid(s,x,z,.35,p.team))break;
     q={x,z};
   }
   return q;
 };
 A.tremorBasic=(s,p,u={},mod={})=>{
   if(!live(s)||!alive(p)||p.hero!==id||!Number.isFinite(p.angle))return false;
   const spec=waveSpec(p,mod),q={id:++s.seq,owner:p.id,x:p.x,z:p.z,a:p.angle,...spec,reach:0,start:s.t,death:p.deaths??0,voidPhase:phase(s,p),evolved:!!p.evolved,
     color:p.evolved?'#ffc65f':'#df9e3d',hits:{},ticket:{},...A.shvSourceFields(p)};
   // Static ray limits keep the visible fault front behind the same cover.
   q.rays=Array.from({length:21},(_,i)=>{const a=q.a+(i-10)/10*q.half;let last=0;for(let r=.18;r<=q.range+.18;r+=.18){const d=Math.min(r,q.range),x=q.x+Math.cos(a)*d,z=q.z+Math.sin(a)*d;if(Math.abs(x)>s.W||Math.abs(z)>s.H||A.solid(s,x,z,.14,p.team))break;last=d;}return +last.toFixed(2);});
   const list=s.tremorWaves??=[];
   // At most 3 live waves per real/copy actor, even under unusual cooldowns.
   const same=list.filter(v=>A.attackSourceKey(v)===A.attackSourceKey(q));
   if(same.length>=3)list.splice(list.indexOf(same[0]),1);
   list.push(q);return true;
 };
 A.tremorSuper=(s,p,boost=false,u={})=>{
   if(!live(s)||!alive(p)||(p.hero!==id&&p.stolen!==id)||s.players[p.id]!==p)return false;
   const at=A.tremorZonePoint(s,p,u),count=boost?6:5;
   s.tremorZones=(s.tremorZones||[]).filter(q=>q.owner!==p.id);
   s.tremorZones.push({id:++s.seq,owner:p.id,...at,r:p.evolved?3.9:3.3,voidPhase:phase(s,p),death:p.deaths,start:s.t,next:s.t+.25,until:s.t+.25+(count-1)*.9+.50,pulses:count,done:0,evolved:!!p.evolved,boost,color:p.evolved?'#ffb449':'#e6a83d'});
   A.fx(s,at,'#ffbd55',1.4);if(s.fx.length)s.fx.at(-1).voidPhase=phase(s,p);
   return true;
 };
 const actor=(s,q,wave)=>wave?A.attackActor(s,q,true):s.players[q.owner];
 const valid=(s,q,p,wave)=>live(s)&&alive(p)&&phase(s,p)===q.voidPhase&&
   (wave?(p.hero===id&&(p.deaths??0)===q.death):p.deaths===q.death);
 const groundTargets=(s,p,q)=>A.damageTargets(s,p).filter(v=>v&&v.team!==p.team&&!v.dead&&!v.bag&&!v.flight&&!v.sinalFlight&&!v.dedeSpecter909&&!(v.snFlightUntil>s.t)&&!A.fumActive?.(v)&&(v.voidPhase||0)===q.voidPhase);
 const targetKey=(s,v)=>s.players.includes(v)?'p'+v.id:v.box?'b'+v.id:v.vault?'v'+v.team:'c'+v.id;
 function waveTick(s,q,dt){
   const p=actor(s,q,true);if(!valid(s,q,p,true))return false;
   const before=q.reach,reach=q.reach=Math.min(q.range,Math.max(before,(s.t-q.start)*q.speed));
   if(reach<=before+1e-8)return true;
   const origin={x:q.x,z:q.z,team:p.team,voidPhase:q.voidPhase};
   for(const v of groundTargets(s,p,q)){
     const dx=v.x-q.x,dz=v.z-q.z,r=Math.hypot(dx,dz),key=targetKey(s,v);
     if(q.hits[key]||r>q.range||r<before-.38||r>reach+.20||Math.abs(wrap(Math.atan2(dz,dx)-q.a))>q.half||!A.attackClear(s,origin,v,.14,p.team))continue;
     q.hits[key]=true;
     A.hit(s,v,p,waveDamage(r,q.range)*(A.survival(s.mode)?.56:1),q.ticket);
   }
   return reach<q.range-1e-8;
 }
 function zoneTick(s,q){
   const p=actor(s,q,false);if(!valid(s,q,p,false))return false;
   const origin={x:q.x,z:q.z,team:p.team,voidPhase:q.voidPhase};
   while(q.done<q.pulses&&s.t+1e-8>=q.next){
     q.done++;q.pulseAt=q.next;q.next+=.9;
     for(const v of groundTargets(s,p,q)){
       if(Math.hypot(v.x-q.x,v.z-q.z)>q.r||!A.attackClear(s,origin,v,.14,p.team))continue;
       const hp=v.hp;A.hit(s,v,p,(q.evolved&&q.done===q.pulses?550:420)*(A.survival(s.mode)?.56:1),{used:true});
       if(!v.dead&&!v.box&&!v.vault&&v.hp<hp)v.slow=Math.max(v.slow||0,q.evolved?.55:.38);
     }
     A.fx(s,q,'#efb44d',q.r);if(s.fx.length){const f=s.fx.at(-1);f.voidPhase=q.voidPhase;f.tremorPulse=true;}
   }
   return s.t<q.until;
 }
 A.tremorTick=(s,dt)=>{
   if(s.tremorWaves?.length)s.tremorWaves=s.tremorWaves.filter(q=>waveTick(s,q,dt));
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
   const mod=p.gearReady65>s.t?A.basicGear65[id][1]:null,spec=waveSpec(p,mod),a=Number.isFinite(u.a)?u.a:p.angle;
   const shapes=[{kind:'sector',x:p.x,z:p.z,a,r:spec.range,half:spec.half}];
   // The two visible internal arcs delimit the exact damage bands. Clip
   // individually against the same walls as the actual ground wave.
   for(const r of [spec.range/3,spec.range*2/3]){
     let arc=[];
     for(let i=0;i<=28;i++){
       const ang=a-spec.half+spec.half*2*i/28,q={x:p.x+Math.cos(ang)*r,z:p.z+Math.sin(ang)*r};
       if(Math.abs(q.x)<=s.W&&Math.abs(q.z)<=s.H&&A.attackClear(s,p,q,.14,p.team))arc.push(q);
       else{if(arc.length>1)shapes.push({kind:'curve',points:arc});arc=[];}
     }
     if(arc.length>1)shapes.push({kind:'curve',points:arc});
   }
   return shapes;
 };
 const think=A.think;A.think=(s,p)=>{
   const u=think(s,p);if(p.hero!==id||!alive(p))return u;
   const foes=s.players.filter(v=>v.team!==p.team&&alive(v)&&!v.flight&&A.canSee(p,v)&&A.attackClear(s,p,v,.14,p.team)).sort((a,b)=>A.dist(p,a)-A.dist(p,b)||a.id-b.id);
   const v=foes[0];if(!v)return {...u,fire:false,special:false};
   const d=A.dist(p,v),a=Math.atan2(v.z-p.z,v.x-p.x);
   const at=A.tremorZonePoint(s,p,{a,distance:d});
   const effective=A.dist(v,at)<=(p.evolved?3.9:3.3);
   return {...u,a,distance:d,fire:!p.retreat&&d<=waveSpec(p).range&&p.fix>0&&!(v.shield||v.spawnShield),
     special:p.ult===0&&effective&&d<10&&!p.retreat};
 };
})();
