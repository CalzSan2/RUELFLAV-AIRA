'use strict'
// Cache de navegação por mapa. O campo de custo é compartilhado quando aliados têm o mesmo destino.
const graphs=new Map()
A.resetRoutes=map=>graphs.delete(map)
A.clear=(s,a,b,r=.14)=>{
 const d=A.dist(a,b)
 if(!Number.isFinite(d))return false;
 for(let t=.28;t<d;t+=.35)if(A.solid(s,a.x+(b.x-a.x)*t/d,a.z+(b.z-a.z)*t/d,r))return false
 return true
}
A.attackClear=(s,a,b,r=.14,team=a?.team)=>{const d=A.dist(a,b);if(!Number.isFinite(d))return false;for(let t=.28;t<d;t+=.35)if(A.solid(s,a.x+(b.x-a.x)*t/d,a.z+(b.z-a.z)*t/d,r,team))return false;return true};
function graph(map){
 if(graphs.has(map))return graphs.get(map)
 const {W:halfW,H:halfH}=A.bounds(map===12?16:[34,35].includes(map)?24:0,map)
 const W=2*halfW-1,N=W*(2*halfH-1)
 const at=p=>A.clamp(Math.round(p.z)+halfH-1,0,2*halfH-2)*W+A.clamp(Math.round(p.x)+halfW-1,0,W-1)
 const grid=Array.from({length:N},(_,i)=>{
   const x=i%W-halfW+1,z=Math.floor(i/W)-halfH+1
   return {i,x,z,open:!A.blocked(map,x,z,.52),edges:[]}
 })
 for(let v of grid)if(v.open)for(let k of [-1,1,-W,W]){
   const n=grid[v.i+k]
   if(n?.open&&Math.abs(v.x-n.x)<=1)v.edges.push(n)
 }
 function closest(p){
   let v=grid[at(p)]
   if(v.open)return v
   let d=Infinity
   for(const n of grid)if(n.open){const dd=(p.x-n.x)**2+(p.z-n.z)**2;if(dd<d){d=dd;v=n}}
   return v
 }
 const fields=new Map()
 function next(p,g){
   const goal=closest(map===12?{x:Math.round(g.x/5)*5,z:Math.round(g.z/5)*5}:g),v=closest(p)
   let path=fields.get(goal.i)
   if(!path){
     path=new Int16Array(N).fill(-1)
     const queue=[goal];path[goal.i]=goal.i
     for(let i=0;i<queue.length;i++){
       
       const u=queue[i]
       for(const n of u.edges)if(path[n.i]===-1){path[n.i]=u.i;queue.push(n)}
     }
     if(map===12&&fields.size>=48)fields.delete(fields.keys().next().value);fields.set(goal.i,path)
   }
   let step=grid[path[v.i]]||v
   if(step===v)return A.blocked(map,g.x,g.z,.48)?goal:g
   if(!A.clear({map},p,step,.49))return v
   for(let j=0;j<3;j++){
     const farther=grid[path[step.i]]
     if(!farther||!A.clear({map},p,farther,.53))break
     step=farther
   }
   return step
 }
 graphs.set(map,next)
 return next
}
A.route=(s,p,g)=>{if(A.fantomCanPhase(p))return g;if(A.dist(p,g)<18&&A.clear(s,p,g,.5))return g;if(A.large(s.mode)){const a=Math.atan2(g.z-p.z,g.x-p.x);for(const off of [0,.45,-.45,.9,-.9,1.5,-1.5,2.2,-2.2,3.14]){const q={x:p.x+Math.cos(a+off)*3,z:p.z+Math.sin(a+off)*3};if(Math.abs(q.x)<s.W-.6&&Math.abs(q.z)<s.H-.6&&A.clear(s,p,q,.55))return q}return p}return graph(s.map)(p,g)}
// Independent human-like decisions: a bot makes ONE reaction decision for an
// incoming attack volley and ONE aim decision when a basic attack really fires.
// The cache stays private to the authoritative simulation, not network snapshots.
const botMemory=new WeakMap();
const botState=p=>{let state=botMemory.get(p);if(!state||state.death!==p.deaths){state={death:p.deaths,threats:new Map(),dir:null,until:0};botMemory.set(p,state);}return state;};
A.botThreatDecision=(s,p,b,random=Math.random)=>{
 const mem=botState(p),key=b.aiVolley||('shot:'+b.owner+':'+b.id);
 for(const [k,q] of mem.threats)if(q.until<s.t)mem.threats.delete(k);
 const old=mem.threats.get(key),until=Math.max(b.aiVolleyUntil||0,s.t+Math.max(.50,(b.life||0)+.45));
 if(old){old.until=Math.max(old.until,until);return old;}
 // Never evict a live decision just to re-roll the same volley.
 if(mem.threats.size>=128)return {react:false,handled:true,until};
 const entry={react:random()<.50,handled:false,until};mem.threats.set(key,entry);return entry;
};
A.botStampVolley=(s,p,seq)=>{
 const key='cast:'+p.id+':'+seq,created=[];
 for(const list of [s.shots,s.drops])for(const b of list)if(b.owner===p.id&&b.id>seq&&!b.aiVolley)created.push(b);
 const until=s.t+Math.max(.5,...created.map(b=>(b.life||0)+(b.pulsoDelay||0)))+.65;
 for(const b of created){b.aiVolley=key;b.aiVolleyUntil=until;}
};
A.botAimShot=(s,p,u,random=Math.random)=>{
 if(!p.bot||!Number.isInteger(u.botAimTarget))return u;
 const target=A.targets(s,p).find(v=>v.id===u.botAimTarget&&!v.dead&&v.team!==p.team);
 if(!target||target.vault||!A.canSee(p,target))return u; // objective and supporting fire remain tactical
 const h=A.heroes[p.hero],f=p.hero===A.blobId?A.form(p):A.forms[p.hero]?.[p.form]||h,d=A.dist(p,target);
 const lob=[6,20,21,24,25,A.tolId,A.margotId,A.fumId].includes(p.hero),melee=f.range<=5.1;
 const lead=lob?.55:Math.min(.64,d/(f.speed&&p.hero>=7?f.speed:p.hero===4?23:16));
 let aim={x:target.x+(target.vx||0)*lead*.84,z:target.z+(target.vz||0)*lead*.84};
 if(!lob&&(!A.clear(s,p,aim)||A.solid(s,aim.x,aim.z,.2)))aim=target;
 let a=Math.atan2(aim.z-p.z,aim.x-p.x),dist=A.dist(p,aim);
 const precise=random()<.50,side=random()<.5?-1:1;
 if(precise){a+=(random()-.5)*.035;}else if(melee){
   // A hurried melee swing points too far to one side; collision is still real.
   a+=side*(.95+random()*.52);
 }else{
   // Miss by a plausible world-space margin; wider fans/lobs require more spread.
   const spread=lob?([24,25].includes(p.hero)?2.8:2.25):Math.max(.94,(h.count-1)*.085*dist+.78);
   const offset=spread+.35+random()*.95;
   a+=side*Math.min(.90,Math.atan2(offset,Math.max(.8,dist)));
   if(lob)dist=Math.hypot(dist,offset)+(random()-.5)*.65;
 }
 return {...u,a,distance:dist,botPrecise:precise};
};
function avoid(s,p,vx,vz){
 const mem=botState(p);
 if(mem.dir&&mem.until>s.t)return {...mem.dir,danger:true};
 const threats=[];
 for(let b of s.shots){
   if(b.pulsoDelay>0||A.dist(p,b)>12||!A.clear(s,p,b,.08))continue;
   const owner=s.players.find(v=>v.id===b.owner),speedSq=b.vx*b.vx+b.vz*b.vz;
   if(!owner||owner.team===p.team||!Number.isFinite(speedSq)||speedSq<.01)continue;
   const t=((p.x-b.x)*b.vx+(p.z-b.z)*b.vz)/speedSq;
   if(t<.055||t>Math.min(.42,b.life))continue;
   const x=b.x+t*b.vx,z=b.z+t*b.vz;
   if(Math.hypot(x-p.x,z-p.z)<1.7)threats.push({x,z,t,r:b.r+.77,vx:b.vx,vz:b.vz,source:b});
 }
 for(const b of s.drops)if(b.life<=.8&&A.clear(s,p,b,.08)&&A.dist(b,p)<Math.max(2.5,(b.r||0)+1)&&s.players.some(v=>v.id===b.owner&&v.team!==p.team))threats.push({...b,t:b.life,vx:0,vz:0,source:b});
 if(!threats.length||p.shield>0||p.dodgeUntil>s.t)return {x:vx,z:vz,danger:false};
 const accepted=threats.filter(q=>{const entry=A.botThreatDecision(s,p,q.source);return entry.react&&!entry.handled;});
 if(!accepted.length)return {x:vx,z:vz,danger:false};
 for(const q of accepted)A.botThreatDecision(s,p,q.source).handled=true;
 p.dodgeUntil=s.t+.28;
 let best=-Infinity,dir={x:vx,z:vz};
 const angle=Math.atan2(vz,vx);
 for(let i=0;i<12;i++){
   const a=angle+i*Math.PI/6,x=Math.cos(a),z=Math.sin(a);let cost=Math.cos(a-angle)*.92;
   for(const b of accepted){
     const stride=Math.min(2.4,b.t*A.heroes[p.hero].speed),X=p.x+x*stride,Z=p.z+z*stride;
     if(A.solid(s,X,Z,.54)||Math.abs(X)>s.W-.48||Math.abs(Z)>s.H-.48){cost-=6;continue;}
     if(A.survival(s.mode)&&Math.hypot(X,Z)>s.radius)cost-=4;
     const dx=X-b.x,dz=Z-b.z,separation=b.vx||b.vz?Math.abs(dx*b.vz-dz*b.vx)/Math.hypot(b.vx,b.vz):Math.hypot(dx,dz);
     cost+=Math.min(1.45,separation/b.r)*3;
   }
   if(cost>best){best=cost;dir={x,z};}
 }
 mem.dir=dir;mem.until=s.t+.28;
 return {...dir,danger:true};
}
// Planner v705. Team memory is simulation-local: it learns from actual ball
// possession, direction of travel, score and turnovers, not future enemy inputs.
const footballMemory705=new WeakMap();
function footballState705(s){
 let state=footballMemory705.get(s);
 if(!state){state={at:-1,owner:-1,score:[...s.score],teams:[0,1].map(()=>({fail:[0,0,0],actionFail:{shot:0,pass:0,dribble:0},lane:null,attack:null,planned:null,at:s.t,nextPick:0}))};footballMemory705.set(s,state)}
 return state;
}
function footballObserve705(s){
 const state=footballState705(s);if(state.at===s.t)return state;
 const elapsed=state.at>=0?Math.min(2,Math.max(0,s.t-state.at)):0;state.at=s.t;
 for(const t of state.teams){t.fail=t.fail.map(n=>Math.max(0,n-elapsed*.018));for(const key of Object.keys(t.actionFail))t.actionFail[key]=Math.max(0,t.actionFail[key]-elapsed*.018);}
 const b=s.ball,owner=s.players.find(q=>q.id===b.owner&&!q.dead),old=s.players.find(q=>q.id===state.owner);
 for(let team=0;team<2;team++){
   const t=state.teams[team],sign=team?-1:1;
   const fail=kind=>{
     if(t.lane!==null)t.fail[t.lane]=Math.min(8,t.fail[t.lane]+1.8);
     const action=kind||t.attack?.kind;
     if(action)t.actionFail[action]=Math.min(6,t.actionFail[action]+1.6);
     t.lane=null;t.planned=null;t.nextPick=0;t.attack=null;
   };
   // Store actual releases; no penalty merely because a shot was considered.
   if(t.attack&&old?.team===team&&old.bot&&b.sender===old.id&&state.owner!==b.owner&&(t.planned==='pass'||t.planned==='shot'))t.attack.kind=t.planned;
   if(s.score[team]!==state.score[team]){t.fail=t.fail.map(n=>n*.45);for(const key of Object.keys(t.actionFail))t.actionFail[key]*=.45;t.lane=null;t.planned=null;t.attack=null;t.nextPick=0;continue}
   if(owner?.team===team){
     if(!t.attack)t.attack={at:s.t,best:b.x*sign,last:s.t,kind:'dribble'};
     else if(b.x*sign>t.attack.best+.8){t.attack.best=b.x*sign;t.attack.last=s.t;}
     // A blocked dribble is an observed failed route, even without a steal.
     if(t.lane!==null&&s.t-t.attack.last>2.8&&owner.bot){fail('dribble');t.attack={at:s.t,best:b.x*sign,last:s.t,kind:'dribble'};}
   }else if(t.attack&&(owner&&owner.team!==team||(!owner&&old?.team===team&&old.dead&&b.sender!==old.id)||s.t-t.attack.last>5.5)){
     fail();
   }
 }
 state.owner=owner?.id??-1;state.score=[...s.score];return state;
}
function laneZ705(s,l){return (l-1)*Math.min(7,s.H*.52)}
function segmentGap705(a,b,v){
 const dx=b.x-a.x,dz=b.z-a.z,len=dx*dx+dz*dz,t=len?A.clamp(((v.x-a.x)*dx+(v.z-a.z)*dz)/len,0,1):0;
 return Math.hypot(v.x-a.x-t*dx,v.z-a.z-t*dz);
}
// football905Outfield: objective-first decisions using live visible players and public ball.
// Tournament only: all decisions are from public ball and visible actors.
// Formation, pressing and faster thinking do not change speed, ammunition,
// damage, goalkeeper reach, wall geometry, or football rules.
function footballTournamentPlan907(s,p,foes,active,urgent){
 const b=s.ball,sign=p.team?-1:1,visible=v=>v===p||A.canSee(p,v);
 foes=foes.filter(visible);active=active.filter(v=>visible(v)&&!A.keeper904(v)&&v!==p);
 const raw=s.players.find(v=>v.id===b.owner&&!v.dead&&!v.flight&&!v.bag),o=raw&&visible(raw)?raw:null;
 const trailing=s.score[p.team]<s.score[1-p.team],leading=s.score[p.team]>s.score[1-p.team],push=urgent||trailing||s.left<45&&!leading;
 const point=(x,z)=>({x:A.clamp(x,-s.W+.95,s.W-.95),z:A.clamp(z,-s.H+.95,s.H-.95)});
 const pressure=q=>Math.min(20,...foes.map(v=>A.dist(q,v))),gap=(a,c,ignore=null)=>Math.min(20,...foes.filter(v=>v!==ignore).map(v=>segmentGap705(a,c,v)));
 const clear=(a,c)=>A.clear(s,a,c,.25),open=(a,c)=>clear(a,c)&&gap(a,c)>.85;
 const safe=q=>!A.solid(s,q.x,q.z,.55);
 const choose=(points,merit)=>points.filter(safe).sort((a,c)=>merit(c)-merit(a))[0]||points.find(safe)||point(p.x,p.z);
 const goal={x:sign*(s.W+.16),z:0},d=A.dist(p,goal),goalHalf=A.footballGoal904?.scoreHalfWidth||3.05;
 let g=point(b.x,b.z),kick=false,pass=false,footballHold=false,angle=null,plan='press',press=false;
 p.footballPassTarget905=null;
 if(o===p){
  const keeper=foes.find(A.keeper904),crowd=foes.filter(v=>v!==keeper),at=pressure(p),fromDistance=A.dist(p,goal),lane=(idx=>[-1,0,1][idx])((p.id>>1)%3);
  const shotOptions=[-.89,-.61,-.26,0,.26,.61,.89].map(f=>({x:goal.x,z:f*(goalHalf-.16)})).filter(q=>A.clear(s,p,q,.16)&&gap(p,q,keeper)>.68).map(q=>{const kg=keeper?segmentGap705(p,q,{x:keeper.x+(keeper.vx||0)*.12,z:keeper.z+(keeper.vz||0)*.12}):5;return{q,kg,len:A.dist(p,q),value:Math.min(kg,5)*2.15+Math.min(4,gap(p,q,keeper))*.6-Math.abs(q.z)*.02};}).sort((a,c)=>c.value-a.value);
  const shot=shotOptions[0],range=push?19.6:18.2;
  const shooting=shot&&shot.len<range&&(shot.kg>1.05||shot.len<5.5||at<3.4&&shot.len<12);
  const strong=shooting&&shot.kg>1.85&&shot.len<12.8;
  const wide=Math.abs(p.z)>s.H*.34;
  const mates=active.filter(v=>A.dist(p,v)>2.25&&A.dist(p,v)<23.5).map(v=>{
   const q=A.passPoint(s,p,v),advance=(q.x-p.x)*sign,space=pressure(q),dest=A.dist(q,goal),dist=A.dist(v,p),laneGap=gap(p,q);
   const last=b.sender===v.id;
   const cross=dist>=12&&dist<=23.5&&space>2.9&&advance>-3.2&&((wide&&Math.abs(p.z)-Math.abs(q.z)>4.1&&sign*p.x>0)||sign*p.x< -s.W*.34&&advance>7&&!clear(p,q));
   return {v,q,advance,space,dest,dist,cross,ground:open(p,q),score:advance*.57+(fromDistance-dest)*.28+(space-at)*.68+space*.41+Math.min(laneGap,5)*.46+(cross?3:0)+(!v.bot?.65:0)-(last?6:0)};
  }).filter(m=>m.space>1.8&&(m.ground||m.cross)).sort((a,c)=>c.score-a.score||a.v.id-c.v.id);
  const best=mates[0],goodPass=best&&(best.advance>-4.2&&best.score>(push?1.7:2.4)||at<3.8&&best.ground&&best.space>at+.8);
  if(p.footballBotCross803){const target=mates.find(m=>m.v.id===p.footballBotCross803.target&&m.space>1.8);if(target&&at>2.1){angle=Math.atan2(target.q.z-p.z,target.q.x-p.x);p.footballPassTarget905=target.v.id;if((p.footballCharge803||0)<.44){footballHold=true;g=point(p.x,p.z);}else{pass=true;p.footballBotCross803=null;}plan='cross';}
   else{p.footballBotCross803=null;p.footballCharge803=0;}
  }
  if(!pass&&!footballHold){
   if(shooting&&(!goodPass||strong&&best.dest>d-4||shot.len<8||shot.kg>2.2&&shot.len>13&&best.dest>d-6)){
    kick=true;angle=Math.atan2(shot.q.z-p.z,shot.q.x-p.x);plan='shot';g=point(p.x,p.z);
   }else if(goodPass){angle=Math.atan2(best.q.z-p.z,best.q.x-p.x);p.footballPassTarget905=best.v.id;g=point(p.x,p.z);
    if(best.cross&&at>4&&(best.space>=4.0||!best.ground)){p.footballBotCross803={target:best.v.id,a:angle,at:s.t};footballHold=true;plan='cross';}
    else if(best.ground){pass=true;plan='pass';}
   }
   if(!kick&&!pass&&!footballHold&&shooting){kick=true;angle=Math.atan2(shot.q.z-p.z,shot.q.x-p.x);g=point(p.x,p.z);plan='shot';}
   if(!kick&&!pass&&!footballHold){const ideals=[p.z,p.z*.50,lane*Math.min(s.H*.58,10),p.z-5.0,p.z+5.0];const step=at<3.5?4.5:push?7:6;
    const choices=ideals.map(z=>point(p.x+sign*step,z)).concat([point(p.x+sign*2.5,p.z+5),point(p.x+sign*2.5,p.z-5)]);
    const merit=q=>pressure(q)*.92+gap(p,q)*.55+(fromDistance-A.dist(q,goal))*.82-(clear(p,q)?0:2.4)-Math.abs(q.z)*.09;
    g=choose(choices,merit);plan='dribble';}
  }
 }else if(o?.team===p.team){
  p.footballBotCross803=null;
  const rank=[p,...active].filter(v=>v!==o).sort((a,c)=>A.dist(a,o)-A.dist(c,o)||a.id-c.id),r=rank.indexOf(p);
  const side=o.z>=0?-1:1,wide=side*Math.min(s.H*.65,10.5),ahead=r===0?(push?10:8):leading?-3:push?4:2,baseZ=r===0?wide:-wide*.75;
  const target=point(o.x+sign*ahead,baseZ),alternatives=[target,point(target.x,target.z+3.5),point(target.x,target.z-3.5),point(target.x-sign*4,target.z*.80),point(o.x+sign*(r===0?6:0),r===0?side*5:-side*7)];
  const merit=q=>Math.min(pressure(q),10)*.78+Math.min(gap(o,q),5)*1.45+(clear(o,q)?2.5:-2.0)-A.dist(q,target)*.25-A.dist(p,q)*.07;
  g=choose(alternatives,merit);plan='support';
 }else{
  p.footballBotCross803=null;
  // Chase an already travelling ball, not the player's unseen input.
  const free=b.owner<0,vx=b.vx||0,vz=b.vz||0,speed=Math.hypot(vx,vz),flight=b.air803?Math.max(0,((b.vy||0)+Math.sqrt(Math.max(0,(b.vy||0)**2+36*Math.max(0,(b.y||.51)-.51))))/18):0;
  const time=free&&speed>1?A.clamp(flight||.36,.18,1.05):0,track=point(b.x+vx*time*(1-.22*time),b.z+vz*time*(1-.22*time));
  const rank=[p,...active].sort((a,c)=>A.dist(a,track)-A.dist(c,track)||a.id-c.id),r=rank.indexOf(p);
  if(r===0){g=track;press=true;}
  else if(r===1&&o&&o.team!==p.team){g=point(track.x-sign*(push?1.2:2.7),track.z+(p.z>=track.z?1:-1)*2.5);press=true;}
  else if(r===1&&free){g=point(track.x-sign*2.7,track.z+(p.z>=track.z?1:-1)*3.8);}
  else g=point(track.x-sign*(push?5.5:8.8),track.z*.42);
  g=choose([g,point(g.x,g.z+2.5),point(g.x,g.z-2.5)],q=>-A.dist(q,g)+Math.min(pressure(q),5)*.15);
 }
 return {goal:g,kick,pass,footballHold,angle,lane:null,plan,press};
}

function footballPlanner705(s,p,foes,active,urgent){
 if(s.mode===2&&s.tournament907)return footballTournamentPlan907(s,p,foes,active,urgent);
 const state=footballObserve705(s),t=state.teams[p.team],b=s.ball,sign=p.team?-1:1;
 const visible=v=>v===p||A.canSee(p,v);
 foes=foes.filter(visible);active=active.filter(v=>visible(v)&&!A.keeper904(v)&&v!==p);
 const raw=s.players.find(v=>v.id===b.owner&&!v.dead),o=raw&&visible(raw)?raw:null;
 const leading=s.score[p.team]>s.score[1-p.team],trailing=s.score[p.team]<s.score[1-p.team],push=urgent||trailing;
 const point=(x,z)=>({x:A.clamp(x,-s.W+1,s.W-1),z:A.clamp(z,-s.H+1,s.H-1)});
 const pressure=q=>Math.min(16,...foes.map(v=>A.dist(q,v)));
 const gap=(a,c,ignore=null)=>Math.min(16,...foes.filter(v=>v!==ignore).map(v=>segmentGap705(a,c,v)));
 const open=(a,c)=>A.clear(s,a,c,.32)&&gap(a,c)>1.0;
 const place=(q,alternatives=[])=>[q,...alternatives].find(v=>!A.solid(s,v.x,v.z,.55))||q;
 const goal={x:sign*(s.W+.16),z:0},d=A.dist(p,goal),gv=A.footballGoal904?.halfWidth||3.2;
 let g=point(b.x,b.z),kick=false,pass=false,angle=null,footballHold=false;
 p.footballPassTarget905=null;
 if(o===p){
   if(t.lane===null||s.t>=t.nextPick){
     const rated=[0,1,2].map(l=>{const q=point(p.x+sign*5,laneZ705(s,l));return {l,score:pressure(q)*.64+gap(p,q)*.28-A.dist(p,q)*.12-(A.clear(s,p,q,.45)?0:2.5)-t.fail[l]*1.8+(t.lane===l?.65:0)};}).sort((a,c)=>c.score-a.score||a.l-c.l);t.lane=rated[0].l;t.nextPick=s.t+.75;
   }
   const lane=t.lane;
   g=place(point(p.x+sign*5.8,laneZ705(s,lane)),[point(p.x+sign*3,p.z),point(p.x+sign*2,-p.z*.5)]);
   const keeper=foes.find(A.keeper904);
   const shots=[0,-.48,.48,-.83,.83].map(k=>({x:goal.x,z:k*(gv-.35)})).filter(q=>A.clear(s,p,q,.25)&&gap(p,q,keeper)>.85).map(q=>({q,score:Math.min(4,gap(p,q,keeper))*.7+(keeper?Math.min(5,A.dist(q,keeper))*.8:0)-Math.abs(q.z)*.08})).sort((a,c)=>c.score-a.score);
   const shot=shots[0],shotRange=push?22:18;
   const mates=active.filter(v=>A.dist(p,v)>2&&A.dist(p,v)<23).map(v=>{
     const q=A.passPoint(s,p,v),advance=(q.x-p.x)*sign,dest=A.dist(q,goal),space=pressure(q),laneGap=gap(p,q);
     return {v,q,advance,score:advance*.44+(d-dest)*.30+space*.44+(space-pressure(p))*.50+(!v.bot?1.4:0)+Math.abs(q.z-p.z)*.07-t.actionFail.pass*.55,clear:open(p,q),space,laneGap};
   }).sort((a,c)=>c.score-a.score||a.v.id-c.v.id);
   const mate=mates.find(m=>m.clear&&m.space>2.0&&m.advance>-3&&m.score>(push?2.6:3.2));
   const goodShot=shot&&d<shotRange&&(d<9||!keeper||A.dist(shot.q,keeper)>2.4||pressure(p)<4||push&&d<14);
   if(p.footballBotCross803){
     const target=active.find(v=>v.id===p.footballBotCross803.target);
     if(target&&pressure(target)>2){const q=A.passPoint(s,p,target);angle=Math.atan2(q.z-p.z,q.x-p.x);p.footballPassTarget905=target.id;}
     else angle=p.footballBotCross803.a;
     if((p.footballCharge803||0)<.7){footballHold=true;g=point(p.x,p.z);}
     else {pass=!!target;kick=!target;p.footballBotCross803=null;t.planned='pass';}
   }else if(goodShot&&(!mate||d<9||mate.advance<3||mate.score<7)){
     kick=true;angle=Math.atan2(shot.q.z-p.z,goal.x-p.x);t.planned='shot';
   }else if(mate&&(mate.advance>2||pressure(p)<5||!mate.v.bot||t.actionFail.dribble>1||push)){
     pass=true;p.footballPassTarget905=mate.v.id;angle=Math.atan2(mate.q.z-p.z,mate.q.x-p.x);t.planned='pass';
   }else if(shot&&d<shotRange&&pressure(p)<4.8){
     kick=true;angle=Math.atan2(shot.q.z-p.z,goal.x-p.x);t.planned='shot';
   }else if(pressure(p)<4.2&&(p.x*sign<-s.W*.25||Math.abs(p.z)>s.H*.44)){
     const target=mates.find(m=>m.advance>3&&m.space>3&&A.dist(p,m.v)>7);
     const dest=target?.q||point(p.x+sign*21,p.z*.45);
     angle=Math.atan2(dest.z-p.z,dest.x-p.x);p.footballBotCross803={a:angle,target:target?.v.id,at:s.t};footballHold=true;g=point(p.x,p.z);t.planned='pass';
   }else t.planned='dribble';
 }else if(o?.team===p.team){
   p.footballBotCross803=null;
   const rank=[p,...active].filter(v=>v!==o).sort((a,c)=>A.dist(a,o)-A.dist(c,o)||a.id-c.id),r=rank.indexOf(p);
   const flank=o.z>=0?-1:1,wide=flank*Math.min(s.H*.64,9),opp=-wide;
   const advance=r===0?(push?8:6):leading?0:push?4:2;
   const ideal=point(o.x+sign*advance,r===0?wide:opp);
   g=place(ideal,[point(o.x+sign*(advance-2),r===0?wide*.65:opp*.65),point(o.x+sign*2,r===0?wide:opp)]);
 }else{
   p.footballBotCross803=null;
   const free=b.owner<0,tracking=free?point(b.x+(b.vx||0)*.23,b.z+(b.vz||0)*.23):point(b.x,b.z);
   const rank=[p,...active].sort((a,c)=>A.dist(a,tracking)-A.dist(c,tracking)||a.id-c.id),r=rank.indexOf(p);
   if(r===0)g=tracking;
   else if(r===1)g=point(tracking.x-sign*(push?2.5:4.5),tracking.z*.42+(tracking.z>=0?-1:1)*2.4);
   else g=point(tracking.x-sign*(push?5.5:8.5),-tracking.z*.55);
   g=place(g,[point(g.x,g.z+2),point(g.x,g.z-2)]);
 }
 return {goal:g,kick,pass,footballHold,angle,lane:t.lane,plan:t.planned,press:b.owner!==p.id&&(!o||o.team!==p.team)&&A.dist(g,{x:b.x,z:b.z})<4};
}
const passTarget905Base=A.passTarget;
A.passTarget=(s,p,a)=>{
 if(s.mode!==2||!p.bot||p.footballPassTarget905==null)return passTarget905Base(s,p,a);
 const q=s.players.find(v=>v.id===p.footballPassTarget905&&v!==p&&v.team===p.team&&!v.dedeSpecter909&&!v.dead&&!v.bench&&!v.flight&&!v.bag&&!(v.snFlightUntil>s.t)&&A.canSee(p,v));p.footballPassTarget905=null;
 return q||null;
};
A.footballTactics705=footballPlanner705;
// A second-stage position scorer balances range, line of fire, local pressure,
// friendly spacing, true wall positions and the currently visible gas boundary.
function combatPosition705(s,p,e,foes,active,f,urgent,clear){
 const d=A.dist(p,e),low=p.hp<p.max*.38,empty=p.fix===0,waiting=empty||p.cd>.43;
 const lob=[6,20,21,24,25,A.tolId,A.margotId,A.fumId].includes(p.hero)||p.hero===A.fantomId;
 const melee=f.range<=5.1;
 const desired=melee?Math.min(f.range-.45,f.range*.72):Math.max(3.5,Math.min(11,f.range*.72));
 const gas=A.gasInfo704?.(s),retreat=(low||empty)&&!urgent;
 const candidates=[{x:p.x,z:p.z}];
 for(const len of [2.6,4.8])for(let i=0;i<12;i++){const a=i*Math.PI/6;candidates.push({x:p.x+Math.cos(a)*len,z:p.z+Math.sin(a)*len});}
 const safe=q=>Math.abs(q.x)<s.W-.65&&Math.abs(q.z)<s.H-.65&&!A.solid(s,q.x,q.z,.55)&&(!gas?.visible||Math.hypot(q.x,q.z)<gas.radius-.8);
 const valid=candidates.filter(q=>safe(q)&&A.clear(s,p,q,.52));
 let best=null,value=-Infinity;
 for(const q of valid){
   const distance=A.dist(q,e),line=lob||A.clear(s,q,e,.2),pressure=foes.reduce((v,a)=>Math.min(v,A.dist(q,a)),18),space=active.reduce((v,a)=>Math.min(v,A.dist(q,a)),5);
   const covered=foes.filter(a=>A.dist(q,a)<13&&!A.clear(s,a,q,.18)).length;
   const crowd=foes.filter(a=>a!==e&&A.dist(q,a)<5.5).length;
   let score=-Math.abs(distance-desired)*(melee?1.1:.55)+Math.min(space,3.2)*.45-crowd*1.7-A.dist(p,q)*.13;
   if(retreat||waiting&&!urgent)score+=pressure*.85+covered*2+(line?-1.25:1.25);
   else score+=(line?3.4:-3.4)+(distance<f.range-.2?2:0)+Math.min(pressure,7)*.18;
   if(score>value){best=q;value=score;}
 }
 return best;
}
A.combatPosition705=combatPosition705;
// 8.0.3: score, known positions and actual objective state drive risk decisions.
// No hidden enemy or input access, no additional damage, speed or reaction rolls.
// Bounded inter-match learning. Only coarse outcomes (passes retained, goals,
// objective progress) are retained. No commands, identities, coordinates or
// opponent data are saved. In a dedicated engine this stays process-local;
// browser offline play stores only the local profile's numeric aggregates.
const tacticMatches803=new WeakMap(),tacticBanks803=new Map();
function tacticBank803(){let key='server',store=null;try{if(typeof window!=='undefined'&&typeof profile!=='undefined'&&profile?.accountId&&typeof localStorage!=='undefined'){key='aira.tactics803.'+profile.accountId;store=localStorage;}}catch{}
 let bank=tacticBanks803.get(key);if(bank){const today=Math.floor(Date.now()/86400000),age=Math.min(30,Math.max(0,today-bank.day));if(age){for(const v of Object.values(bank.modes)){v.pace*=Math.pow(.97,age);v.pass*=Math.pow(.97,age);}bank.day=today;}return bank;}
 let raw=null;try{raw=store&&JSON.parse(store.getItem(key));}catch{}
 const modes={};for(const [id,v] of Object.entries(raw?.modes||{}))if(/^\d{1,2}$/.test(id))modes[id]={pace:A.clamp(Number(v.pace)||0,-1,1),pass:A.clamp(Number(v.pass)||0,-1,1),matches:A.clamp(Number(v.matches)||0,0,500)};
 const day=Math.floor(Date.now()/86400000),age=Math.min(30,Math.max(0,day-(Number(raw?.day)||day)));for(const v of Object.values(modes)){v.pace*=Math.pow(.97,age);v.pass*=Math.pow(.97,age);}
 bank={key,store,day,modes};tacticBanks803.set(key,bank);return bank;
}
A.tacticWeights803=(mode)=>{const v=tacticBank803().modes[mode];return v?{...v}:{pace:0,pass:0,matches:0};};
A.tacticObserve803=s=>{
 if(!s||s.practice||s.school60||s.story!=null||!Array.isArray(s.players))return;
 let q=tacticMatches803.get(s);if(!q){q={score:[...(s.score||[0,0])],owner:s.ball?.owner??-1,last:-1,passGood:0,passBad:0,paceGood:0,paceBad:0,done:false,pending:null,targets:null};tacticMatches803.set(s,q);}
 if(q.done)return;
 if(s.t-q.last>=.10||s.winner!==null){q.last=s.t;const football=s.mode===2||s.mode===22,owner=s.players.find(p=>p.id===s.ball?.owner),old=s.players.find(p=>p.id===q.owner),humans=s.players.filter(p=>!p.bot&&!p.dead&&!p.bench);
  if(football&&old&&!old.bot&&owner!==old){q.pending={team:old.team,from:old.id,until:s.t+3};}
  if(q.pending&&owner){if(owner.team===q.pending.team&&owner.id!==q.pending.from)q.passGood++;else q.passBad++;q.pending=null;}
  else if(q.pending&&s.t>q.pending.until){q.passBad++;q.pending=null;}
  for(let team=0;team<2;team++){const gain=(s.score[team]||0)-(q.score[team]||0);if(gain<.005||!humans.some(p=>p.team===team))continue;
   const publicTargets=s.mode===5?(q.targets||s.pair):s.mode===13?(s.territory920?[s.territory920]:s.forts):s.mode===19?[s.reactor]:s.mode===18?[s.vaults?.[1-team]]:null;
   const contributing=publicTargets?.some(t=>t&&humans.some(p=>p.team===team&&!p.hidden&&A.dist(p,t)<(s.mode===18?12:5.5)))||football||s.mode===3||s.mode===20||s.mode===24;
   if(contributing)q.paceGood+=Math.min(1,gain);else q.paceBad+=Math.min(1,gain);
  }
  if(A.survival(s.mode)&&humans.some(v=>v.cubes>0))q.paceGood=Math.min(5,q.paceGood+.025);
  q.owner=owner?.id??-1;q.score=[...(s.score||[0,0])];if(s.mode===5&&s.pair)q.targets=s.pair.map(v=>({x:v.x,z:v.z}));
 }
 if(s.winner===null||s.t<8)return;q.done=true;
 if(!s.players.some(p=>!p.bot))return;
 const bank=tacticBank803(),v=bank.modes[s.mode]||{pace:0,pass:0,matches:0};
 const revise=(old,good,bad)=>good+bad>0?A.clamp(old*.78+(good-bad)/(good+bad+1)*.22,-1,1):old;
 bank.modes[s.mode]={pace:revise(v.pace,q.paceGood,q.paceBad),pass:revise(v.pass,q.passGood,q.passBad),matches:Math.min(500,v.matches+1)};
 try{bank.store?.setItem(bank.key,JSON.stringify({day:bank.day,modes:bank.modes}));}catch{}
};
A.comeback803=(s,p,allies=[],foes=[])=>{
 if(A.survival(s.mode))return false;const gap=(s.score[1-p.team]||0)-(s.score[p.team]||0);
 const goal=s.meta||A.modes[s.mode]?.goal||10,learn=A.tacticWeights803(s.mode);
 const late=50+learn.pace*9;
 if(s.mode===3)return gap>0&&s.left<45||foes.length>allies.length+1&&s.left<32;
 if(s.mode===18)return gap>0&&(s.left<70||gap>11000)||s.vaults?.[p.team]?.hp<28000;
 if(s.mode===19)return gap>0&&(s.left<65||gap>40)||!!s.reactor?.sudden;
 return gap>0&&(s.left<late||gap>=Math.max(1,goal*.23));
};
A.teamCombatGoal803=(s,p,e,foes,allies,f,goal,urgent)=>{
 if(p.flight||p.boss||p.horde||p.bench||p.retreat||![1,3,7,8,24].includes(s.mode))return null;
 const safe=q=>q&&Math.abs(q.x)<s.W-1&&Math.abs(q.z)<s.H-1&&!A.solid(s,q.x,q.z,.52)&&(!A.gasInfo704?.(s)?.visible||Math.hypot(q.x,q.z)<A.gasInfo704(s).radius-1);
 if(!e){
   if(A.survival(s.mode)&&(Math.hypot(goal.x,goal.z)>.1||Math.hypot(p.x,p.z)>s.radius-2))return null;
   // Search distinct lanes rather than standing in the same centre bush.
   // On survival, stick near a living partner and stay inside the safe circle.
   const mate=allies.slice().sort((a,b)=>A.dist(p,a)-A.dist(p,b)||a.id-b.id)[0];
   if(mate&&A.survival(s.mode)&&A.dist(p,mate)>8){const a=Math.atan2(mate.z-p.z,mate.x-p.x),q={x:mate.x-Math.cos(a)*4,z:mate.z-Math.sin(a)*4};if(safe(q))return q;}
   if(A.survival(s.mode)&&s.cubes?.some(q=>A.dist(p,q)<20))return null;
   const r=Math.max(1.5,Math.min(10,(A.gasInfo704?.(s)?.radius||s.H)-2,s.H*.48)),a=(Math.floor(s.t/7)+p.id*2)%8*Math.PI/4,q={x:Math.cos(a)*r,z:Math.sin(a)*r};return safe(q)?q:null;
 }
 if(allies.length&&A.dist(p,e)>f.range*.9){
   const wounded=allies.filter(v=>v.hp/v.max<.42&&foes.some(a=>A.dist(a,v)<6)).sort((a,b)=>A.dist(p,a)-A.dist(p,b))[0];
   if(wounded&&A.dist(p,wounded)<10&&p.hp>p.max*.55&&p.fix>0){const enemy=foes.filter(a=>A.dist(a,wounded)<7).sort((a,b)=>A.dist(a,wounded)-A.dist(b,wounded))[0];const a=Math.atan2(enemy.z-wounded.z,enemy.x-wounded.x),q={x:wounded.x+Math.cos(a)*3,z:wounded.z+Math.sin(a)*3};if(safe(q))return q;}
 }
 // An advantaged team holds crossfire; while behind attack together, not one-by-one.
 if(urgent&&allies.length&&A.dist(p,e)>f.range){const ready=allies.filter(a=>a.hp>a.max*.42&&a.fix>0&&!a.retreat).sort((a,b)=>A.dist(a,e)-A.dist(b,e));if(ready.length&&A.dist(p,ready[0])>10&&A.dist(ready[0],e)>f.range*.8){const ally=ready[0],a=Math.atan2(e.z-ally.z,e.x-ally.x),q={x:ally.x-Math.cos(a)*2.5,z:ally.z-Math.sin(a)*2.5};if(safe(q))return q;}}
 return null;
};
A.think=(s,p)=>{
 if(s.mode===2&&A.keeper904(p)){
   const q=A.keeperBounds904(s,p),b=s.ball,goal=A.footballGoal904,owner=s.players.find(v=>v.id===b.owner&&!v.dead),inArea=v=>q.sign*v.x>=q.min&&Math.abs(v.z)<=q.z;
   const mates=s.players.filter(v=>v.team===p.team&&!A.keeper904(v)&&!v.dead&&!v.bag&&!v.flight&&v.fantomHostBy==null&&A.canSee(p,v));
   if(owner===p){const foe=s.players.filter(v=>v.team!==p.team&&!v.dead&&!v.bag),pressure=v=>Math.min(12,...foe.map(r=>A.dist(v,r)));
     const mate=mates.filter(v=>A.clear(s,p,v,.25)).sort((a,c)=>(pressure(c)*1.15-A.dist(p,c)*.14)-(pressure(a)*1.15-A.dist(p,a)*.14)||a.id-c.id)[0];
     return {x:0,z:0,a:mate?Math.atan2(mate.z-p.z,mate.x-p.x):p.team?Math.PI:0,pass:!!mate,fire:!mate};}
   const t=owner||b,shot=!owner&&b.vx*q.sign>2.0&&q.sign*b.x<s.W+.1,close=inArea(t),line=s.W-1.35;
   // Guard the bisector instead of following the attacker all the way to a wing.
   let tx=line,tz=A.clamp(t.z*.24,-goal.scoreHalfWidth*.68,goal.scoreHalfWidth*.68),eta=Infinity,threat=false;
   if(!shot)p.keeperShot910=null;
   if(shot){
     const marker=p.keeperShot910;if(!marker||marker.sender!==b.sender||b.lock>.035&&marker.lock<=.035)p.keeperShot910={sender:b.sender,at:s.t,lock:b.lock};else marker.lock=b.lock;
     // Delay the response to a released shot, preserving reach and goalie attributes.
     if(s.t-p.keeperShot910.at<.11)return {x:0,z:0,a:Math.atan2(t.z-p.z,t.x-p.x)};
     // Extrapolate only the already-released ball, with drag; no command prediction.
     const drag=b.air803?.48:1.26,forward=b.vx*q.sign,delta=Math.max(0,line-q.sign*b.x);
     const time=delta*drag<forward?(-Math.log(Math.max(.06,1-delta*drag/forward))/drag):Infinity;
     const intercept=b.z+(b.vz/(b.vx||1))*q.sign*delta;
     const crossing=b.z+(b.vz/(b.vx||1))*(q.sign*s.W-b.x);
     if(Number.isFinite(time)&&Math.abs(crossing)<goal.halfWidth+1.1){
       threat=true;eta=time;tz=A.clamp(intercept,-goal.halfWidth+.34,goal.halfWidth-.34);
       // Step forward only for an already reachable loose ball, then back to line.
       if(close&&A.dist(p,b)<2.1&&q.sign*b.x<line)tx=A.clamp(q.sign*b.x,q.min,line);
     }
   }else if(close&&!owner&&Math.hypot(b.vx,b.vz)<5.5){tx=A.clamp(q.sign*b.x,q.min,line);tz=A.clamp(b.z,-q.z,q.z);}
   else if(close&&owner?.team!==p.team){tx=A.clamp(q.sign*t.x+1.25,q.min,line);tz=A.clamp(t.z,-goal.halfWidth,goal.halfWidth);}
   const dx=q.sign*tx-p.x,dz=tz-p.z,len=Math.hypot(dx,dz),a=Math.atan2(t.z-p.z,t.x-p.x);
   const dive=threat&&eta<.42&&eta>.035&&len>1.28&&p.dodge<=0&&p.dash<=0;
   return {x:len>.18?dx/Math.max(.65,len):0,z:len>.18?dz/Math.max(.65,len):0,a,fire:!!owner&&owner.team!==p.team&&A.canSee(p,owner)&&close&&A.dist(p,owner)<Math.min(4.5,A.heroes[p.hero].range)&&A.clear(s,p,owner,.18),dodge:dive,jump:threat&&b.air803&&eta<.32&&b.y>1.05};
 }
 // A phasing bot obeys the same four-second suffocation limit as humans.
 if(A.fantomCanPhase(p)&&!p.dead&&!p.bench&&Number.isFinite(p.fantomWallSince)&&s.t-p.fantomWallSince>=1.7&&A.solid(s,p.x,p.z,.24)){
  let exit=null;
  for(let r=.6;r<=14&&!exit;r+=.6)for(let j=0;j<16;j++){
   const angle=j*Math.PI/8,q={x:p.x+r*Math.cos(angle),z:p.z+r*Math.sin(angle)};
   if(Math.abs(q.x)<s.W-.65&&Math.abs(q.z)<s.H-.65&&!A.solid(s,q.x,q.z,.65)){exit=q;break;}
  }
  if(exit){const a=Math.atan2(exit.z-p.z,exit.x-p.x);return{x:Math.cos(a),z:Math.sin(a),a,distance:A.dist(p,exit),fire:false,special:false,dodge:false};}
 }
 if(s.mode!==2&&A.fantomCanPhase(p)&&s.ball.owner!==p.id&&!p.dead&&!p.bag&&!p.bench){
   const targets=s.players.filter(v=>A.fantomValidTarget?.(s,p,v)&&A.canSee(p,v)).sort((a,b)=>A.dist(p,a)-A.dist(p,b)||a.id-b.id);
   const v=targets[0],r=p.hero===A.collectorId?1.1:A.fantomRange?.(p)||1.1,d=v?A.dist(p,v):Infinity;
   if(v&&d<16){
     const angle=Math.atan2(v.z-p.z,v.x-p.x),fog=A.gasInfo704?.(s);
     const unsafe=fog?.visible&&Math.hypot(p.x,p.z)>fog.radius-.5;
     if(!unsafe){return {x:d>r*.65?Math.cos(angle):0,z:d>r*.65?Math.sin(angle):0,a:angle,distance:d,fire:(d<=r||d<A.heroes[p.hero].range&&A.clear(s,p,v))&&p.cd<=0&&p.fix>0,special:p.ult===0&&d>r&&d<6&&A.clear(s,p,v),dodge:false,gear:false};}
   }
 }
 const near=arr=>arr.slice().sort((a,b)=>A.dist(p,a)-A.dist(p,b))[0]
 const foes=[...s.players,...(s.clones||[]).filter(q=>(q.pulsoFarol||q.shvClone||q.dedeBody909)&&q.life>0&&q.hp>0&&A.dist(p,q)<12)].filter(o=>!o.dedeSpecter909&&!o.dead&&!o.flight&&!o.bag&&!o.bench&&A.canSee(p,o)&&o.team!==p.team&&!A.brothers(p,o))
 const allies=s.players.filter(o=>o.team===p.team&&o.id!==p.id)
 const active=allies.filter(o=>!o.dead&&!o.flight&&!o.bag&&!o.down&&!o.bench&&(s.mode!==2||A.canSee(p,o)))
 const trailing=(s.score[1-p.team]||0)>(s.score[p.team]||0);
 const urgent=A.comeback803(s,p,active,foes)||(s.mode===2&&!!s.tournament907&&trailing);
 const support=e=>active.filter(a=>A.dist(a,e)<9&&a.hp>a.max*.25).length
 const threatened=active.filter(a=>a.hp<a.max*.45&&foes.some(e=>A.dist(a,e)<6))
 const centre={x:0,z:0},low=p.hp<p.max*.38
 const rate=e=>A.dist(p,e)*.65+e.hp/e.max*16-support(e)*2.8+foes.filter(f=>f!==e&&!f.pulsoFarol&&!f.shvClone&&A.dist(f,e)<6.5).length*2.6-(threatened.some(a=>A.dist(a,e)<6)?4:0)+((e.shield>0||e.spawnShield>0||e.dash)?16:0)+(e.cd>.42||e.fix===0?-3:0)-(e.carrying?3:0)-(s.ball.owner===e.id?7:0)-(s.mode===2&&s.tournament907&&s.ball.owner===e.id&&A.dist(p,e)<A.heroes[p.hero].range+3?10:0)-(s.mode===20&&e.captain683?12:0)-(s.mode===19&&s.reactor&&A.dist(e,s.reactor)<s.reactor.r?7:0)-(s.mode===5&&s.pair?.some(q=>A.dist(q,e)<3)?8:0)+((p.hero===6||(p.hero===20||p.hero===21||p.hero===24||p.hero===25))||A.dist(p,e)>15||A.clear(s,p,e)?0:5)
 let e,best=Infinity;
 // Free-for-all: strictly evaluate nearby combat opportunities, identically for
 // human and AI. Don't march across the arena towards a weak remote target
 // while another rival is within weapon range. Never read rival commands.
 const solo=s.mode===1,mem=botState(p),realRange=A.form(p).range;
 const local=solo?foes.filter(q=>A.dist(p,q)<=Math.max(15,realRange+5)):foes;
 const soloRate=q=>{const distance=A.dist(p,q),open=A.attackClear(s,p,q,.17)||[6,20,21,24,25,A.tolId,A.fantomId,A.margotId,A.fumId].includes(p.hero);const reach=distance<=realRange+.8;return distance*1.6+(reach?-9:0)+(open?0:5)+(q.hp/q.max)*5+((q.shield>0||q.spawnShield>0||q.dash)?12:0)-(q.id===mem.target803&&s.t<(mem.targetUntil803||0)?2:0)+(q.cubes||0)*.5;};
 for(const enemy of local){const score=solo?soloRate(enemy):rate(enemy);if(score<best){e=enemy;best=score}}
 if(solo&&e&&e.id!==mem.target803){mem.target803=e.id;mem.targetUntil803=s.t+.95;}

 const d=e?A.dist(p,e):100,h=A.heroes[p.hero],weak=e&&(e.hp/e.max<.36||e.cd>.42)
 let form=p.form
 if(p.hero===30&&!A.pulsoHero(p.hero))form=p.snAbsorbReady||d<7?0:1;
 const snLob=p.hero===A.fumId||p.hero===A.margotId||p.hero===A.tolId||!A.pulsoHero(p.hero)&&[31,35,53].includes((p.hero===28&&!A.sinalHero(p.hero))?A.snPower(p).id:p.hero);
 if(p.hero===11)form=d<4.8?0:1
 if(p.hero===7)form=d<3.68?0:1
 if(p.hero===8)form=low&&d<9?1:d<4&&!weak?3:e&&!e.slow&&d>7?0:d<12?2:3
 const f=(p.hero===28&&!A.sinalHero(p.hero))?{...h,range:A.snPower(p).range}:p.hero===A.blobId?A.form(p):A.forms[p.hero]?.[form]||h
 const lead=(snLob||p.hero===6||(p.hero===20||p.hero===21||p.hero===24||p.hero===25))?.55:Math.min(.64,d/(f.speed&&p.hero>=7?f.speed:p.hero===4?23:16))
 let aim=e?{x:e.x+(e.vx||0)*lead*.84,z:e.z+(e.vz||0)*lead*.84}:centre
 if(e&&p.hero!==6&&p.hero!==24&&p.hero!==25&&(!A.clear(s,p,aim)||A.solid(s,aim.x,aim.z,.2)))aim=e
 const clear=!!e&&((snLob||p.hero===6||(p.hero===20||p.hero===21||p.hero===24||p.hero===25))||A.attackClear(s,p,aim))
 let angle=Math.atan2(aim.z-p.z,aim.x-p.x)
 let g=e||centre,kick=false,pass=false,droneFire=false,footballHold=false,footballPress905=false
 if(e&&!p.boss){
   const flank=Math.sin(p.id*3+s.t*2)>=0?1:-1
   const desired=p.hero===7&&!low?2.25:weak?2.5:Math.min(s.mode===3||s.mode===6?4.6:6.4,f.range*.59)
   if(clear&&d<f.range-.4){
     const step=low||p.cd>.43?-3:A.clamp(d-desired,-2,urgent?4:2.8)
     g={x:p.x+Math.cos(angle)*step-Math.sin(angle)*flank*1.85,z:p.z+Math.sin(angle)*step+Math.cos(angle)*flank*1.85}
   }
   if((low&&!weak||p.cd>.43&&!weak)&&d<10){
     let cover,cost=Infinity
     for(const b of A.maps[s.map].blocks){
       const a=Math.atan2(b.z-e.z,b.x-e.x)
       const point={x:b.x+Math.cos(a)*(b.w/2+1.25),z:b.z+Math.sin(a)*(b.h/2+1.25)}
       const c=A.dist(p,point)-.18*A.dist(e,point)
       if(c<cost&&!A.solid(s,point.x,point.z,.55)&&!A.clear(s,e,point)){cover=point;cost=c}
     }
     if(cover)g=cover
   }
 }
 if(e&&[3,6].includes(s.mode)&&!low&&d>6&&!clear){
   const side=p.id%4<2?1:-1
   const flank={x:e.x+Math.sin(angle)*side*3.6,z:e.z-Math.cos(angle)*side*3.6}
   if(A.clear(s,flank,e)&&!A.solid(s,flank.x,flank.z,.6))g=flank
 }
 // Coordinate crossfire and protect vulnerable teammates without abandoning objectives.
 if(e&&!low&&!p.boss&&[1,3,7,8].includes(s.mode)){
   const mate=near(active.filter(a=>A.dist(a,e)<10));
   if(mate){const side=Math.atan2(mate.z-e.z,mate.x-e.x)+(p.id%2?1:-1)*1.25;
     const q={x:e.x+Math.cos(side)*Math.min(f.range*.65,6),z:e.z+Math.sin(side)*Math.min(f.range*.65,6)};
     if(Math.abs(q.x)<s.W-1&&Math.abs(q.z)<s.H-1&&!A.solid(s,q.x,q.z,.55)&&A.clear(s,q,e)&&d>2)g=q;
   }
 }
 if(e&&!p.flight&&!p.boss&&!p.horde&&!p.carrying&&[1,3,7,8,16,20,24].includes(s.mode)&&d<Math.min(18,f.range+5)){
   const q=combatPosition705(s,p,e,foes,active,f,urgent,clear);
   if(q)g=q;
 }
 if(s.mode===0)g=p.carrying?s.target:s.bases[p.team]
 if(s.mode===4){
   let cost=Infinity
   for(const cell of s.tiles){
     const c=A.dist(p,cell)+Math.abs(cell.z-[0,-7,7][p.id>>1])*.38
     if(cell.owner!==p.team&&c<cost){g=cell;cost=c}
   }
 }
 if(s.mode===19&&s.reactor){const r=s.reactor;g={x:r.x+(p.team?1:-1)*.8,z:r.z+((p.id>>1)-1)*1.5};}
 if(s.mode===5)g=p.id<4?s.pair[p.id>>1]:near(s.pair)
 if(s.mode===6&&(s.nextPulse-s.t<5||A.dist(s.target,p)>3))g=s.target
 if(s.mode===9){
   const dist=A.dist(s.target,p)
   if(dist>f.range-.25||p.hero!==6&&p.hero!==25&&!A.clear(s,p,s.target))g=s.target
   else if(!s.droneWait){
     aim=s.target;angle=Math.atan2(aim.z-p.z,aim.x-p.x);droneFire=true
     if(dist>f.range*.66)g=aim
   }
 }
 if(A.survival(s.mode)){
   // Team survival no longer requires visiting a KO marker.
   if(Math.hypot(p.x,p.z)>s.radius-1.4||Math.hypot(g.x,g.z)>s.radius)g=centre
 }
 if(s.mode===2){
   const plan=footballPlanner705(s,p,foes,active.filter(v=>!A.keeper904(v)),urgent);g=plan.goal;kick=plan.kick;pass=plan.pass;footballHold=plan.footballHold;footballPress905=plan.press;
   if(Number.isFinite(plan.angle))angle=plan.angle;
   if(s.ball.owner===p.id){const w=A.route(s,p,g),m=avoid(s,p,w.x-p.x,w.z-p.z);return {x:m.x,z:m.z,a:angle,form,fire:kick,pass,footballHold,special:false,gear:false,dodge:false};}
 }
 if(p.flight&&e&&!A.survival(s.mode)||p.flight&&e&&Math.hypot(e.x,e.z)<s.radius-1)g=e
 if(s.mode===13&&s.territory920)g=s.territory920
 else if(s.mode===13&&s.forts?.[p.id>>1])g=s.forts[p.id>>1].owner===p.team?near(s.forts.filter(q=>q.owner!==p.team))||g:s.forts[p.id>>1]
 if(s.mode===15&&(A.gone(s,p,5)||A.gone(s,g,4)))g=centre
 if(s.mode===12&&p.horde&&e)g=e
 if(s.mode===16&&Math.hypot(p.x,p.z)>s.radius-4)g=centre
 // Retreat overrides objectives until health recovers.
 if(p.hp<p.max*(urgent?.27:.38))p.retreat=true;
 if(p.hp>p.max*(urgent?.55:.72))p.retreat=false;
 if(p.retreat&&!p.boss&&!p.horde&&!p.flight&&s.ball.owner!==p.id&&!(s.mode===2&&footballPress905&&p.hp>p.max*.18)){
   if(!p.retreatGoal||s.t>(p.retreatUntil||0)){
     const candidates=[...(s.bushes||A.maps[s.map].features||[]).filter(q=>q.type===3&&A.dist(p,q)<15)];
     for(let i=0;i<12;i++){const a=i*Math.PI/6;candidates.push({x:p.x+Math.cos(a)*6,z:p.z+Math.sin(a)*6})}
     if(p.inBush)candidates.push({x:p.x,z:p.z,type:3});
     const score=q=>foes.filter(v=>A.dist(q,v)<25).reduce((n,v)=>Math.min(n,A.dist(q,v)+(A.clear(s,v,q)?0:6)),25)-A.dist(p,q)*.45+(q.type===3?4:0)+Math.min(4,...active.map(a=>A.dist(a.retreatGoal||a,q)))*.5-(A.clear(s,p,q,.52)?0:1.8);
     p.retreatGoal=candidates.filter(q=>Math.abs(q.x)<s.W-1&&Math.abs(q.z)<s.H-1&&!A.solid(s,q.x,q.z,.55)&&(!A.gasInfo704?.(s)?.visible||Math.hypot(q.x,q.z)<A.gasInfo704(s).radius-1)).sort((a,b)=>score(b)-score(a))[0];p.retreatUntil=s.t+1.2;
   }
   if(p.retreatGoal)g=p.retreatGoal;
   if(urgent&&weak&&clear&&d<f.range*.75&&p.hp>p.max*.20)g={x:p.x,z:p.z};
 }
 if(s.mode===18){const plan=A.vaultPlan(s,p,foes,active,f);if(plan){g=plan.goal;if(plan.attack){aim=plan.attack;angle=Math.atan2(aim.z-p.z,aim.x-p.x);droneFire=plan.fire;}p.vaultAttack=!!plan.attack;p.vaultSiege=!!plan.attack?.vault;}else p.vaultAttack=p.vaultSiege=false;}
 if(s.cubes&&d>f.range&&Math.hypot(p.x,p.z)<s.radius-5){const cube=near(s.cubes.filter(q=>Math.hypot(q.x,q.z)<s.radius-2));const box=near(s.boxes.filter(q=>!q.dead&&Math.hypot(q.x,q.z)<s.radius-2));if(cube&&A.dist(p,cube)<20)g=cube;else if(box){g=box;if(A.dist(p,box)<f.range&&A.attackClear(s,p,box)){aim=box;angle=Math.atan2(box.z-p.z,box.x-p.x);droneFire=true;}}}

 const gas=A.gasInfo704?.(s);if(gas?.visible&&!gas.survival&&(Math.hypot(p.x,p.z)>gas.radius-1.8||Math.hypot(g.x,g.z)>gas.radius-1))g=A.gasSafeGoal704(s,p,gas)||g;
 const teamGoal=A.teamCombatGoal803(s,p,e,foes,active,f,g,urgent);if(teamGoal)g=teamGoal;
 const w=p.flight?g:A.route(s,p,g),move=avoid(s,p,w.x-p.x,w.z-p.z)
 let special=[clear&&d<9,(move.danger||low)&&d<9,[p,...allies].some(a=>!a.dead&&!a.poison&&a.hp<a.max*.67&&A.dist(p,a)<6),d<4.9,clear&&d<12,d<7,clear&&d<11,d<5.35,d<7,d>3.9&&d<8&&(low||move.danger||p.cd>.43),d<7||low,d<6,low,d<7,d<4.8,d<11,d<4.5&&clear,d<8,d<4.5][p.stolen??p.hero]
 const superId=p.stolen??p.hero;
 if(superId===1)special=A.bitaHealingSide!=='enemies'&&[p,...allies].some(v=>!v.dead&&v.hp<v.max*.7&&A.dist(p,v)<7);
 else if(superId===13)special=!!e&&d<9;
 else if(superId===A.collectorId)special=!!e&&d<10&&clear;
 else if(superId===A.secretHeroId)special=!!e&&d<10&&clear;
 else if(superId===A.tolId)special=!!e&&d<11.5;
 else if(superId===A.shvId)special=A.shvCopyOK(p.shvLast?.hero)&&!!e&&d<11;
 else if(superId===29&&A.pulsoHero(superId))special=!!e&&d<9&&d>3&&clear;
 else if(superId===30&&A.pulsoHero(superId))special=!!e&&d<7.8&&clear;
 else if(superId===31&&A.pulsoHero(superId)){
   const wounded=[p,...active].filter(v=>!v.poison&&v.hp<v.max*.8&&A.dist(p,v)<9&&A.clear(s,p,v)).sort((a,b)=>a.hp/a.max-b.hp/b.max);
   special=wounded.length>0||!!e&&d<6&&active.length>0;
   if(wounded.length&&p.ult===0){aim=wounded[0]===p?{x:p.x+Math.cos(p.angle),z:p.z+Math.sin(p.angle)}:wounded[0];angle=Math.atan2(aim.z-p.z,aim.x-p.x);}
 }
 else if(superId===28&&A.sinalHero(superId))special=!!e&&d<4.7&&clear;
 else if(superId===41)special=!!e&&d<9&&clear;
 else if(superId>=27){const r=(superId===28&&!A.sinalHero(superId))?A.snPower(p).superRange:A.snById[superId]?.superRange||12;special=!!e&&d<r-.7&&([27,31,35,37,40,46,47,48,53].includes((superId===28&&!A.sinalHero(superId))?A.snPower(p).id:superId)||clear);}
 if([3,7,13,14,19,23,24].includes(superId)){
   const limits={3:7.5,7:10,13:8.5,14:8,19:7,23:6.5,24:9.5};
   special=!!e&&d<limits[superId]&&([13,23,24].includes(superId)||A.attackClear(s,p,e));
 }
 // When no immediate enemy is threatening Jone, actively aim at wounded allies.
 if(p.hero===7&&!kick&&!pass&&!p.vaultAttack&&!p.retreat&&p.id!==s.ball.owner&&(!e||d>6)){
   const ally=active.filter(v=>A.joneHealAble(s,p,v)&&v.hp<v.max-200&&A.dist(v,p)<16.7&&A.clear(s,p,v)).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
   if(ally){const distance=A.dist(p,ally);aim=ally;angle=Math.atan2(aim.z-p.z,aim.x-p.x);form=distance<3.55?0:1;droneFire=true;special=distance<10.8&&ally.hp<ally.max-700;}
 }
 if(p.hero===31&&A.pulsoHero(p.hero)&&p.ult!==0&&(!e||d>6)){
   const ally=active.filter(v=>!v.poison&&v.hp<v.max-420&&A.dist(v,p)<h.range&&A.clear(s,p,v)).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
   if(ally){aim=ally;angle=Math.atan2(aim.z-p.z,aim.x-p.x);droneFire=true;}
 }
 return {botAimTarget:!kick&&!pass?(p.vaultAttack&&!p.vaultSiege&&foes.includes(aim)?aim.id:!droneFire&&!p.vaultAttack&&e?e.id:null):null,wake:p.gange&&p.energy===12&&d<10,dodge:!p.horde&&!p.boss&&!p.flight&&!p.dodge&&s.ball.owner!==p.id&&!!move.danger,gear:low||p.cd>.43,pass,footballHold,x:move.x,z:move.z,form,distance:A.dist(p,aim),a:angle+(kick?0:(Math.random()-.5)*.054),
   fire:kick||droneFire||(!p.vaultAttack&&(p.id!==s.ball.owner&&(!p.retreat||s.mode===2&&footballPress905&&p.hp>p.max*.18||d<2.5||(weak&&d<f.range*.8))&&clear&&d<f.range+.15&&Math.max(e.shield||0,e.spawnShield||0,e.dash||0)<lead+.05)),special:!!(p.vaultSiege?droneFire&&[0,3,4,5,6,7,8,19,20,21,22,23,25,26].includes(p.hero):(special??(clear&&d<Math.min(f.range,8))))&&p.ult===0}
}

// Duo/trio survival team behavior: don't throw away the last surviving Xunk
// during the automatic return countdown. Reuse real view/visibility, pathing,
// projectile avoidance and existing attack decisions; no omniscient aim.
(()=>{
 const previous=A.think;
 function teamGoal(s,p,mates,foes,waiting){
   const mem=botState(p),d=q=>Math.hypot(q.x-p.x,q.z-p.z),nearest=foes[0],nearDist=nearest?d(nearest):Infinity;
   const safe=q=>q&&Math.abs(q.x)<s.W-.7&&Math.abs(q.z)<s.H-.7&&Math.hypot(q.x,q.z)<Math.max(.45,s.radius-1.1)&&!A.solid(s,q.x,q.z,.56);
   const threatened=nearDist<11,edge=Math.hypot(p.x,p.z)>s.radius-2.8,alone=!mates.length&&waiting>0;
   const mate=mates.slice().sort((a,b)=>d(a)-d(b)||a.id-b.id)[0];
   if(!alone){
     if(!mate)return null;
     // Keep breathing room and regroup rather than rush a rival unsupported.
     const regroup=d(mate)>9&&(waiting>0||nearDist>5||foes.filter(q=>d(q)<10).length>1);
     if(!regroup&&!edge)return null;
     const a=Math.atan2(mate.z-p.z,mate.x-p.x),q={x:mate.x-Math.cos(a)*3.5,z:mate.z-Math.sin(a)*3.5};
     return safe(q)?q:A.gasSafeGoal704?.(s,p,{visible:true,radius:s.radius})||null;
   }
   // Last alive: seek interior cover, break line of sight and maximize
   // space from visible foes. Cache a short route instead of replanning every
   // simulation tick on low-end machines.
   if(mem.survivalGoal917&&mem.survivalUntil917>s.t&&safe(mem.survivalGoal917)&&!edge&&
      (!nearest||Math.hypot(nearest.x-mem.survivalGoal917.x,nearest.z-mem.survivalGoal917.z)>3.6))return mem.survivalGoal917;
   const rows=[{x:p.x,z:p.z}];
   for(const r of [3.5,6.8])for(let i=0;i<8;i++){const a=i*Math.PI/4;rows.push({x:p.x+Math.cos(a)*r,z:p.z+Math.sin(a)*r});}
   const bushes=(s.bushes||A.maps[s.map].features||[]).filter(q=>q.type===3&&d(q)<12).sort((a,b)=>d(a)-d(b)).slice(0,4);
   rows.push(...bushes);
   let goal=null,best=-Infinity;
   for(const q of rows){
     if(!safe(q))continue;
     let pressure=14;
     for(const e of foes.slice(0,4)){
       const dist=Math.hypot(e.x-q.x,e.z-q.z);
       pressure=Math.min(pressure,dist+(dist<14&&!A.clear(s,e,q,.18)?3.2:0));
     }
     const interior=Math.max(0,Math.min(4,s.radius-Math.hypot(q.x,q.z)-1)),
       path=A.clear(s,p,q,.48)?0:1.8;
     const value=pressure*(threatened?2.4:1.1)+interior*1.8+(q.type===3?3:0)-d(q)*.37-path;
     if(value>best){goal=q;best=value;}
   }
   goal=goal||A.gasSafeGoal704?.(s,p,{visible:true,radius:s.radius})||{x:0,z:0};
   mem.survivalGoal917={x:goal.x,z:goal.z};mem.survivalUntil917=s.t+.85;return goal;
 }
 A.think=(s,p)=>{
   const base=previous(s,p);
   if(![7,8].includes(s.mode)||p.dead||p.bench||p.bag||p.flight||p.sinalFlight||p.voidPhase||p.fantomPossession||p.fantomHostBy!=null)return base;
   const mates=s.players.filter(q=>q!==p&&q.team===p.team&&!q.dead&&!q.bench&&!q.bag&&!q.flight&&q.hp>0&&(!A.voidSame||A.voidSame(p,q)));
   const waiting=s.players.filter(q=>q.team===p.team&&q.dead&&q.respawnAt917>s.t).length;
   const foes=s.players.filter(q=>q.team!==p.team&&!q.dead&&!q.bench&&!q.bag&&!q.flight&&A.canSee(p,q)).sort((a,b)=>A.dist(p,a)-A.dist(p,b)||a.id-b.id);
   const goal=teamGoal(s,p,mates,foes,waiting);if(!goal)return base;
   if(base.dodge&&Math.hypot(p.x+(base.x||0),p.z+(base.z||0))<s.radius-.3)return base;
   const route=A.route(s,p,goal)||goal,move=avoid(s,p,route.x-p.x,route.z-p.z),alone=!mates.length&&waiting>0,d=foes[0]?A.dist(p,foes[0]):Infinity;
   return {...base,x:move.x,z:move.z,dodge:!!move.danger&&!p.dodge,
     fire:alone?!!base.fire&&d<Math.min(8,A.form(p).range+.25):base.fire,
     special:alone?!!base.special&&d<5.5:base.special};
 };
})();
