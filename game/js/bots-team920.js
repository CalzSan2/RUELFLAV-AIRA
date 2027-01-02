'use strict';
// Tactical coordination uses only visible rivals, public objectives and
// teammates' actual positions. No extra health, damage, aim or control inputs.
(()=>{
 const old=A.think,comeback=A.comeback803;
 A.botPressure920=(s,p)=>{
   if(!s||!p||A.survival(s.mode))return 0;
   const carrier=s.mode===20&&s.crown920?.owner!=null?s.players.find(q=>q.id===s.crown920.owner):null;
   if(carrier&&carrier.team!==p.team)return A.clamp(.42+(120-Math.max(0,s.left||0))/120*.55,0,1);
   const gap=(Number(s.score?.[1-p.team])||0)-(Number(s.score?.[p.team])||0);if(gap<=0)return 0;
   const meta=Math.max(1,A.modes[s.mode]?.goal||5),fraction=gap/meta,late=A.clamp(1-(s.left||0)/90,0,1);
   return A.clamp(.30+Math.min(.45,fraction*1.55)+late*.24,0,1);
 };
 A.comeback803=(s,p,allies,foes)=>A.botPressure920(s,p)>=.30||comeback(s,p,allies,foes);
 const live=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.flight&&!p.dedeSpecter909&&p.fantomHostBy==null;
 const visible=(s,p)=>s.players.filter(q=>live(q)&&q.team!==p.team&&A.canSee(p,q)&&!A.brothers(p,q));
 const friends=(s,p)=>s.players.filter(q=>live(q)&&q.team===p.team&&q!==p&&(!A.voidSame||A.voidSame(p,q)));
 const safe=(s,q)=>q&&Number.isFinite(q.x)&&Number.isFinite(q.z)&&Math.abs(q.x)<s.W-.75&&Math.abs(q.z)<s.H-.75&&!A.solid(s,q.x,q.z,.62)&&(!A.powerMode(s.mode)||Math.hypot(q.x,q.z)<s.radius-1.2);
 const d=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const sign=p=>p.team===0?1:-1;
 function move(s,p,base,goal){
   if(!safe(s,goal)||base.dodge)return base;
   if(d(p,goal)<.75)return {...base,x:0,z:0};
   const route=A.route(s,p,goal)||goal,dx=route.x-p.x,dz=route.z-p.z,n=Math.hypot(dx,dz);
   if(!Number.isFinite(n)||n<.08)return base;
   return {...base,x:dx/n*Math.min(1,n/.75),z:dz/n*Math.min(1,n/.75)};
 }
 // Every objective slot is allocated at most once. Human teammates occupy a
 // target only if actually nearby; bots don't assume that people obey AI.
 function allocate(s,p,objectives,score,radius){
   const team=[p,...friends(s,p)],assigned=new Map(),available=team.filter(q=>q.bot),slots=objectives.map((o,i)=>({o,i}));
   for(const h of team.filter(q=>!q.bot)){
     const match=slots.filter(a=>d(h,a.o)<radius).sort((a,b)=>d(h,a.o)-d(h,b.o))[0];if(match)slots.splice(slots.indexOf(match),1);
   }
   while(slots.length&&available.length){
     let best=null;
     for(const q of available)for(const slot of slots){const cost=score(q,slot.o);if(!best||cost<best.cost||cost===best.cost&&q.id<best.q.id)best={q,slot,cost};}
     if(!best)break;
     assigned.set(best.q.id,best.slot.o);available.splice(available.indexOf(best.q),1);slots.splice(slots.indexOf(best.slot),1);
   }
   return assigned;
 }
 const memory=new WeakMap();
 function assigned(s,p,objectives,score,radius,key){
   let row=memory.get(s);if(!row){row=new Map();memory.set(s,row);}
   const k=p.team+':'+key,signature=objectives.map(q=>[q.x.toFixed(2),q.z.toFixed(2),q.owner??'']).join(';')+'|'+[p,...friends(s,p)].map(q=>q.id).sort((a,b)=>a-b).join(',');
   let plan=row.get(k);if(!plan||plan.signature!==signature||plan.until<s.t){plan={signature,until:s.t+.65,map:allocate(s,p,objectives,score,radius)};row.set(k,plan);}
   return plan.map.get(p.id);
 }
 function approachObjective(s,p,base,foes,mates){
   let goal=null;
   const cost=(q,o)=>d(q,o)+(q.hp/q.max<.45?7:0)+(A.clear(s,q,o,.52)?0:3);
   if(s.mode===5&&s.pair?.length===2){
     goal=assigned(s,p,s.pair,cost,2.1,'circuit');
     if(!goal){const target=s.pair.slice().sort((a,b)=>foes.filter(e=>d(e,b)<6).length-foes.filter(e=>d(e,a)<6).length||d(p,a)-d(p,b))[0];if(target)goal={x:target.x-sign(p)*2.5,z:target.z+(p.id%2?2.5:-2.5)};}
   }else if(s.mode===13&&s.territory920){
     const r=s.territory920,team=[p,...mates].filter(q=>q.bot).sort((a,b)=>d(a,r)-d(b,r)||a.id-b.id),i=team.indexOf(p);
     goal={x:r.x+sign(p)*(i===2?Math.min(5,r.r*.55):i===1?-1.8:-.7),z:r.z+(i===1?3.2:i===2?-3.2:0)};
   }else if(s.mode===13&&s.forts?.length){
     // Spread to capture missing posts, maintain one defender on a held post
     // when a visible rival is contesting it. Avoid three bots on one point.
     goal=assigned(s,p,s.forts,(q,o)=>cost(q,o)+(o.owner===p.team?6:-3),2.9,'territory');
     if(!goal)goal=s.forts.slice().sort((a,b)=>cost(p,a)+(a.owner===p.team?6:0)-cost(p,b)-(b.owner===p.team?0:6))[0];
   }else if(s.mode===19&&s.reactor){
     const r=s.reactor,team=[p,...mates].filter(q=>q.bot).sort((a,b)=>d(a,r)-d(b,r)||a.id-b.id),i=team.indexOf(p);
     // At least two escorts stay on the moving objective; only the third
     // screens the forward edge, still inside its scoring radius.
     goal={x:r.x+sign(p)*(i===2?2.7:-.65),z:r.z+(i===1?2.15:i===2?-1.8:0)};
   }
   if(!goal)return base;
   if(p.hp/p.max<(.26-.06*A.botPressure920(s,p))&&foes.some(q=>d(q,p)<6)&&p.retreat)return base;
   return move(s,p,base,goal);
 }
 function regroup(s,p,base,foes,mates){
   if(!mates.length)return base;
   const mate=mates.slice().sort((a,b)=>d(a,p)-d(b,p)||a.id-b.id)[0],near=foes.filter(q=>d(q,p)<12),range=A.form(p).range;
   if(A.powerMode(s.mode)&&Math.hypot(p.x,p.z)>s.radius-4)return base;
   const waiting=s.players.some(q=>q.team===p.team&&q.dead&&q.respawnAt917>s.t);
   if(d(p,mate)>12&&(near.length>=2||waiting||p.hp/p.max<.55)){
     const a=Math.atan2(mate.z-p.z,mate.x-p.x),goal={x:mate.x-Math.cos(a)*3.2,z:mate.z-Math.sin(a)*3.2};
     if(safe(s,goal))return move(s,p,base,goal);
   }
   const wounded=mates.filter(q=>q.hp/q.max<.42&&d(q,p)<12).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
   if(wounded&&p.hp/p.max>.6&&p.fix>0&&near.length&&!p.retreat){
     const foe=near.filter(q=>d(q,wounded)<8).sort((a,b)=>d(a,wounded)-d(b,wounded))[0];
     if(foe&&d(p,foe)>range*.8){
       const a=Math.atan2(foe.z-wounded.z,foe.x-wounded.x),q={x:wounded.x+Math.cos(a)*2.5,z:wounded.z+Math.sin(a)*2.5};
       if(safe(s,q))return move(s,p,base,q);
     }
   }
   // Healthy teammates establish a real crossfire rather than following the
   // same shortest line to the target. Stable sides avoid aim oscillations.
   if(near.length&&p.hp/p.max>.57-.16*A.botPressure920(s,p)&&p.fix>0&&!p.retreat){
     const target=near.slice().sort((a,b)=>(d(p,a)*.4+a.hp/a.max*7-mates.filter(v=>d(v,a)<range+2).length*2.6-(s.mode===20&&a.captain683?6:0))-(d(p,b)*.4+b.hp/b.max*7-mates.filter(v=>d(v,b)<range+2).length*2.6-(s.mode===20&&b.captain683?6:0))||a.id-b.id)[0];
     if(target&&d(p,target)>Math.min(4.7,range*.65)){
       const a=Math.atan2(mate.z-target.z,mate.x-target.x),r=Math.max(2,Math.min(6,range*.68)),side=p.id%4<2?1:-1;
       const spots=[side*1.05,-side*1.05,side*1.7].map(x=>({x:target.x+Math.cos(a+x)*r,z:target.z+Math.sin(a+x)*r}));
       const goal=spots.filter(q=>safe(s,q)&&A.clear(s,q,target,.18)&&mates.every(v=>d(q,v)>1.8)).sort((a,b)=>d(p,a)-d(p,b))[0];
       if(goal)return move(s,p,base,goal);
     }
   }
   return base;
 }
 // Stronger siege: don't send every teammate to defend an enemy with a
 // shield. Preserve native attack and path validation for the vault.
 const vault=A.vaultPlan;
 A.vaultPlan=(s,p,foes,allies,f)=>{
   const usual=vault(s,p,foes,allies,f);if(s.mode!==18||!s.vaults||p.retreat)return usual;
   const own=s.vaults[p.team],enemy=s.vaults[1-p.team];if(!own||!enemy)return usual;
   const attackers=foes.filter(q=>d(q,own)<13&&!q.spawnShield),team=[p,...allies].filter(live);
   if(!attackers.length||own.hp<30000||team.length<2)return usual;
   const count=Math.min(team.length-1,Math.max(1,attackers.length)),defenders=team.slice().sort((a,b)=>d(a,own)+(a.hp/a.max<.4?8:0)-d(b,own)-(b.hp/b.max<.4?8:0)||a.id-b.id).slice(0,count);
   if(defenders.includes(p)||!foes.every(e=>d(e,p)>Math.min(6,f.range)))return usual;
   // A healthy flanker attacks the objective only when not actively threatened.
   const r=Math.min(6,f.range*.65),a=Math.atan2(p.z-enemy.z,p.x-enemy.x),point={x:enemy.x+Math.cos(a)*r,z:enemy.z+Math.sin(a)*r};
   if(d(p,enemy)<f.range&&A.attackClear(s,p,enemy))return {goal:{x:p.x,z:p.z},attack:enemy,fire:true};
   if(safe(s,point)&&A.clear(s,point,enemy))return {goal:point,attack:enemy,fire:false};
   return usual;
 };
 A.think=(s,p)=>{
   const base=old(s,p);
   if(s.practice||!p.bot||!live(p)||p.flight||p.rush||p.dash||p.sinalFlight||p.voidPhase||p.fantomPossession||A.fantomCanPhase(p)||A.fumActive?.(p)||p.boss||p.horde||base.dodge||![1,3,5,7,8,13,18,19,20,24].includes(s.mode))return base;
   const foes=visible(s,p),mates=friends(s,p);
   if([5,13,19].includes(s.mode))return approachObjective(s,p,base,foes,mates);
   if([3,7,8,20].includes(s.mode))return regroup(s,p,base,foes,mates);
   if(s.mode===1){
     // Solo: secure public RVM resources while no rival is close, not the
     // position of a hidden player. Stay clear of the closing fog.
     if(foes.some(q=>d(q,p)<10)||Math.hypot(p.x,p.z)>s.radius-5||p.retreat)return base;
     const cube=(s.cubes||[]).filter(q=>safe(s,q)&&d(q,p)<24).sort((a,b)=>d(a,p)-d(b,p))[0];
     if(cube)return move(s,p,base,cube);
   }
   // Duels retain native weapons, actual reaction errors, range and cover,
   // but don't waste charged ammo into walls solely because a rival is near.
   if(s.mode===24&&foes.length&&!base.special&&!p.retreat&&!base.fire&&p.fix>0){
     const e=foes.slice().sort((a,b)=>d(a,p)-d(b,p))[0],r=A.form(p).range,a=Math.atan2(p.z-e.z,p.x-e.x);
     if(d(p,e)>r*.9&&!A.clear(s,p,e)){
       const options=[-.9,.9,-1.6,1.6].map(x=>({x:e.x+Math.cos(a+x)*Math.max(2,r*.68),z:e.z+Math.sin(a+x)*Math.max(2,r*.68)}));
       const goal=options.filter(q=>safe(s,q)&&A.clear(s,q,e)).sort((a,b)=>d(a,p)-d(b,p))[0];
       if(goal)return move(s,p,base,goal);
     }
   }
   return base;
 };
})();
