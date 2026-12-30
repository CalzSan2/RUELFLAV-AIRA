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
function graph(map){
 if(graphs.has(map))return graphs.get(map)
 const {W:halfW,H:halfH}=A.bounds(map===12?16:0)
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
A.route=(s,p,g)=>{if(A.dist(p,g)<18&&A.clear(s,p,g,.5))return g;if(A.large(s.mode)){const a=Math.atan2(g.z-p.z,g.x-p.x);for(const off of [0,.45,-.45,.9,-.9,1.5,-1.5,2.2,-2.2,3.14]){const q={x:p.x+Math.cos(a+off)*3,z:p.z+Math.sin(a+off)*3};if(Math.abs(q.x)<s.W-.6&&Math.abs(q.z)<s.H-.6&&A.clear(s,p,q,.55))return q}return p}return graph(s.map)(p,g)}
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
 if(!target||target.vault)return u; // objective and supporting fire remain tactical
 const h=A.heroes[p.hero],f=A.forms[p.hero]?.[p.form]||h,d=A.dist(p,target);
 const lob=[6,20,21,24,25,A.tolId].includes(p.hero),melee=f.range<=5.1;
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
   if(b.pulsoDelay>0)continue;
   const owner=s.players.find(v=>v.id===b.owner),speedSq=b.vx*b.vx+b.vz*b.vz;
   if(!owner||owner.team===p.team||!Number.isFinite(speedSq)||speedSq<.01)continue;
   const t=((p.x-b.x)*b.vx+(p.z-b.z)*b.vz)/speedSq;
   if(t<.055||t>Math.min(.42,b.life))continue;
   const x=b.x+t*b.vx,z=b.z+t*b.vz;
   if(Math.hypot(x-p.x,z-p.z)<1.7)threats.push({x,z,t,r:b.r+.77,vx:b.vx,vz:b.vz,source:b});
 }
 for(const b of s.drops)if(b.life<=.8&&A.dist(b,p)<Math.max(2.5,(b.r||0)+1)&&s.players.some(v=>v.id===b.owner&&v.team!==p.team))threats.push({...b,t:b.life,vx:0,vz:0,source:b});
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
A.think=(s,p)=>{
 const near=arr=>arr.slice().sort((a,b)=>A.dist(p,a)-A.dist(p,b))[0]
 const foes=[...s.players,...(s.clones||[]).filter(q=>(q.pulsoFarol||q.shvClone)&&q.life>0&&q.hp>0&&A.dist(p,q)<9)].filter(o=>!o.dead&&!o.flight&&!o.bag&&A.canSee(p,o)&&o.team!==p.team&&!A.brothers(p,o))
 const allies=s.players.filter(o=>o.team===p.team&&o.id!==p.id)
 const active=allies.filter(o=>!o.dead&&!o.flight&&!o.bag&&!o.down&&!o.bench)
 const trailing=(s.score[1-p.team]||0)>(s.score[p.team]||0)
 const urgent=trailing&&(s.mode===18?s.vaults[p.team].hp<90000:s.left<35)
 const support=e=>active.filter(a=>A.dist(a,e)<9&&a.hp>a.max*.25).length
 const threatened=active.filter(a=>a.hp<a.max*.45&&foes.some(e=>A.dist(a,e)<6))
 const centre={x:0,z:0},low=p.hp<p.max*.38
 const rate=e=>A.dist(p,e)*.65+e.hp/e.max*16-support(e)*2.8+foes.filter(f=>f!==e&&!f.pulsoFarol&&!f.shvClone&&A.dist(f,e)<6.5).length*2.6-(threatened.some(a=>A.dist(a,e)<6)?4:0)+(e.shield>0?9:0)+(e.cd>.42?-3:0)-(e.carrying?3:0)-(s.ball.owner===e.id?7:0)+((p.hero===6||(p.hero===20||p.hero===21||p.hero===24||p.hero===25))||A.dist(p,e)>15||A.clear(s,p,e)?0:5)
 let e,best=Infinity
 for(let enemy of foes){let score=rate(enemy);if(score<best){e=enemy;best=score}}
 const d=e?A.dist(p,e):100,h=A.heroes[p.hero],weak=e&&(e.hp/e.max<.36||e.cd>.42)
 let form=p.form
 if(p.hero===30&&!A.pulsoHero(p.hero))form=p.snAbsorbReady||d<7?0:1;
 const snLob=p.hero===A.tolId||!A.pulsoHero(p.hero)&&[31,35,53].includes((p.hero===28&&!A.sinalHero(p.hero))?A.snPower(p).id:p.hero);
 if(p.hero===11)form=d<4.8?0:1
 if(p.hero===7)form=d<3.68?0:1
 if(p.hero===8)form=low&&d<9?1:d<4&&!weak?3:e&&!e.slow&&d>7?0:d<12?2:3
 const f=(p.hero===28&&!A.sinalHero(p.hero))?{...h,range:A.snPower(p).range}:A.forms[p.hero]?.[form]||h
 const lead=(snLob||p.hero===6||(p.hero===20||p.hero===21||p.hero===24||p.hero===25))?.55:Math.min(.64,d/(f.speed&&p.hero>=7?f.speed:p.hero===4?23:16))
 let aim=e?{x:e.x+(e.vx||0)*lead*.84,z:e.z+(e.vz||0)*lead*.84}:centre
 if(e&&p.hero!==6&&p.hero!==24&&p.hero!==25&&(!A.clear(s,p,aim)||A.solid(s,aim.x,aim.z,.2)))aim=e
 const clear=!!e&&((snLob||p.hero===6||(p.hero===20||p.hero===21||p.hero===24||p.hero===25))||A.clear(s,p,aim))
 let angle=Math.atan2(aim.z-p.z,aim.x-p.x)
 let g=e||centre,kick=false,pass=false,droneFire=false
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
   const ally=near(allies.filter(v=>v.down>2&&Math.hypot(v.x,v.z)<s.radius-.6))
   if(ally&&A.dist(p,ally)<11&&(!weak||d>4))g=ally
   if(Math.hypot(p.x,p.z)>s.radius-1.4||Math.hypot(g.x,g.z)>s.radius)g=centre
 }
 if(s.mode===2){
   const owner=s.players.find(o=>o.id===s.ball.owner),sign=p.team?-1:1
   const pressure=q=>foes.reduce((n,v)=>Math.min(n,A.dist(q,v)),30)
   if(owner===p){
     const goal={x:sign*(s.W+1),z:0};
     kick=A.dist(p,goal)<15&&A.clear(s,p,goal,.3)&&foes.every(v=>A.dist(v,p)>1.5|| (v.x-p.x)*sign<0);
     angle=Math.atan2(-p.z,goal.x-p.x);
     const mate=allies.filter(v=>!v.dead&&!v.flight&&!v.bag&&A.dist(v,p)<19&&A.dist(v,p)>2&&A.clear(s,p,v,.3)&&pressure(v)>2).sort((a,b)=>(b.x-a.x)*sign+pressure(b)-pressure(a))[0];
     if(!kick&&mate&&(pressure(p)<5||low||(mate.x-p.x)*sign>5)){pass=true;angle=Math.atan2(mate.z-p.z,mate.x-p.x)}
     g=[-6,-3,0,3,6].map(z=>({x:A.clamp(p.x+sign*5,-s.W+1,s.W-1),z:A.clamp(p.z+z,-s.H+1,s.H-1)})).filter(q=>!A.solid(s,q.x,q.z,.55)).sort((a,b)=>pressure(b)-pressure(a)+.15*(Math.abs(a.z)-Math.abs(b.z)))[0]||goal;
   }else if(!owner||owner.team!==p.team){
     const closest=[p,...active].sort((a,b)=>A.dist(a,s.ball)-A.dist(b,s.ball)||a.id-b.id)[0];
     const defenders=[p,...active].filter(a=>a!==closest).sort((a,b)=>a.x*sign-b.x*sign||a.id-b.id);
     const guard=defenders[0]===p;
     g=closest===p?s.ball:guard?{x:A.clamp(s.ball.x-sign*(urgent?5:10),-s.W+2,s.W-2),z:A.clamp(s.ball.z*.45,-s.H+2,s.H-2)}:{x:A.clamp(s.ball.x-sign*3,-s.W+1,s.W-1),z:A.clamp(s.ball.z+(p.id%4<2?6:-6),-s.H+1,s.H-1)};
   }else g={x:A.clamp(owner.x+sign*6,-s.W+1,s.W-1),z:A.clamp(owner.z+(p.id%4<2?6:-6),-s.H+1,s.H-1)};
 }
 if(p.flight&&e&&!A.survival(s.mode)||p.flight&&e&&Math.hypot(e.x,e.z)<s.radius-1)g=e
 if(s.mode===13)g=s.forts[p.id>>1].owner===p.team?near(s.forts.filter(q=>q.owner!==p.team))||g:s.forts[p.id>>1]
 if(s.mode===15&&(A.gone(s,p,5)||A.gone(s,g,4)))g=centre
 if(s.mode===12&&p.horde&&e)g=e
 if(s.mode===16&&Math.hypot(p.x,p.z)>s.radius-4)g=centre
 // Retreat overrides objectives until health recovers.
 if(p.hp<p.max*(urgent?.27:.38))p.retreat=true;
 if(p.hp>p.max*(urgent?.55:.72))p.retreat=false;
 if(p.retreat&&!p.boss&&!p.horde&&!p.flight&&s.ball.owner!==p.id){
   if(!p.retreatGoal||s.t>(p.retreatUntil||0)){
     const candidates=[...(s.bushes||A.maps[s.map].features||[]).filter(q=>q.type===3&&A.dist(p,q)<15)];
     for(let i=0;i<12;i++){const a=i*Math.PI/6;candidates.push({x:p.x+Math.cos(a)*6,z:p.z+Math.sin(a)*6})}
     if(p.inBush)candidates.push({x:p.x,z:p.z,type:3});
     const score=q=>foes.filter(v=>A.dist(q,v)<25).reduce((n,v)=>Math.min(n,A.dist(q,v)+(A.clear(s,v,q)?0:6)),25)-A.dist(p,q)*.45+(q.type===3?4:0);
     p.retreatGoal=candidates.filter(q=>Math.abs(q.x)<s.W-1&&Math.abs(q.z)<s.H-1&&!A.solid(s,q.x,q.z,.55)&&(!A.survival(s.mode)||Math.hypot(q.x,q.z)<s.radius-1)).sort((a,b)=>score(b)-score(a))[0];p.retreatUntil=s.t+1.2;
   }
   if(p.retreatGoal)g=p.retreatGoal;
   if(urgent&&weak&&clear&&d<f.range*.75&&p.hp>p.max*.20)g={x:p.x,z:p.z};
 }
 if(s.mode===18){const plan=A.vaultPlan(s,p,foes,active,f);if(plan){g=plan.goal;if(plan.attack){aim=plan.attack;angle=Math.atan2(aim.z-p.z,aim.x-p.x);droneFire=plan.fire;}p.vaultAttack=!!plan.attack;p.vaultSiege=!!plan.attack?.vault;}else p.vaultAttack=p.vaultSiege=false;}
 if(s.cubes&&d>f.range&&Math.hypot(p.x,p.z)<s.radius-5){const cube=near(s.cubes.filter(q=>Math.hypot(q.x,q.z)<s.radius-2));const box=near(s.boxes.filter(q=>!q.dead&&Math.hypot(q.x,q.z)<s.radius-2));if(cube&&A.dist(p,cube)<20)g=cube;else if(box){g=box;if(A.dist(p,box)<f.range&&A.clear(s,p,box)){aim=box;angle=Math.atan2(box.z-p.z,box.x-p.x);droneFire=true;}}}
 if(!p.boss&&!p.horde&&!p.flight&&!p.carrying&&s.ball.owner!==p.id&&(low||!urgent&&d>6)){
   const pick=near((s.loot67||[]).filter(q=>q.ready<=s.t&&A.wantsLoot67(p,q.kind,s.t)&&(!low||q.kind!==2)&&A.dist(q,p)<(low?7:4)&&(!A.survival(s.mode)||Math.hypot(q.x,q.z)<s.radius-1)&&A.clear(s,p,q,.42)))
   if(pick)g=pick
 }
 const gas=A.gasInfo704?.(s);if(gas?.visible&&!gas.survival&&(Math.hypot(p.x,p.z)>gas.radius-1.8||Math.hypot(g.x,g.z)>gas.radius-1))g=A.gasSafeGoal704(s,p,gas)||g;
 const w=p.flight?g:A.route(s,p,g),move=avoid(s,p,w.x-p.x,w.z-p.z)
 let special=[clear&&d<9,(move.danger||low)&&d<9,[p,...allies].some(a=>!a.dead&&!a.poison&&a.hp<a.max*.67&&A.dist(p,a)<6),d<4.9,clear&&d<12,d<7,clear&&d<11,d<5.35,d<7,d>3.9&&d<8&&(low||move.danger||p.cd>.43),d<7||low,d<6,low,d<7,d<4.8,d<11,d<4.5&&clear,d<8,d<4.5][p.stolen??p.hero]
 const superId=p.stolen??p.hero;
 if(superId===1)special=A.bitaHealingSide!=='enemies'&&[p,...allies].some(v=>!v.dead&&v.hp<v.max*.7&&A.dist(p,v)<7);
 else if(superId===13)special=!!e&&d<9;
 else if(superId===A.collectorId)special=!!e&&d<10&&clear;
 else if(superId===A.secretHeroId)special=!!e&&d<10&&clear;
 else if(superId===A.tolId)special=!!e&&d<11.5;
 else if(superId===A.shvId)special=A.playableHero(p.shvLast?.hero)&&!!e&&d<11;
 else if(superId===29&&A.pulsoHero(superId))special=!!e&&d<9&&d>3&&clear;
 else if(superId===30&&A.pulsoHero(superId))special=!!e&&d<7.8&&clear;
 else if(superId===31&&A.pulsoHero(superId)){
   const wounded=[p,...active].filter(v=>!v.poison&&v.hp<v.max*.8&&A.dist(p,v)<9&&A.clear(s,p,v)).sort((a,b)=>a.hp/a.max-b.hp/b.max);
   special=wounded.length>0||!!e&&d<6&&active.length>0;
   if(wounded.length&&p.ult===0){aim=wounded[0]===p?{x:p.x+Math.cos(p.angle),z:p.z+Math.sin(p.angle)}:wounded[0];angle=Math.atan2(aim.z-p.z,aim.x-p.x);}
 }
 else if(superId===28&&A.sinalHero(superId))special=!!e&&d<4.7&&clear;
 else if(superId>=27){const r=(superId===28&&!A.sinalHero(superId))?A.snPower(p).superRange:A.snById[superId]?.superRange||12;special=!!e&&d<r-.7&&([27,31,35,37,40,46,47,48,53].includes((superId===28&&!A.sinalHero(superId))?A.snPower(p).id:superId)||clear);}
 if([3,7,13,14,19,23,24].includes(superId)){
   const limits={3:7.5,7:10,13:8.5,14:8,19:7,23:6.5,24:9.5};
   special=!!e&&d<limits[superId]&&([13,23,24].includes(superId)||A.clear(s,p,e));
 }
 if(p.hero===31&&A.pulsoHero(p.hero)&&p.ult!==0&&(!e||d>6)){
   const ally=active.filter(v=>!v.poison&&v.hp<v.max-420&&A.dist(v,p)<h.range&&A.clear(s,p,v)).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0];
   if(ally){aim=ally;angle=Math.atan2(aim.z-p.z,aim.x-p.x);droneFire=true;}
 }
 return {botAimTarget:!kick&&!pass?(p.vaultAttack&&!p.vaultSiege&&foes.includes(aim)?aim.id:!droneFire&&!p.vaultAttack&&e?e.id:null):null,wake:p.gange&&p.energy===12&&d<10,dodge:!p.horde&&!p.boss&&!p.flight&&!p.dodge&&s.ball.owner!==p.id&&!!move.danger,gear:low||p.cd>.43,ultra:p.charge>=100&&d<10,pass,x:move.x,z:move.z,form,distance:A.dist(p,aim),a:angle+(kick?0:(Math.random()-.5)*.054),
   fire:kick||droneFire||(!p.vaultAttack&&(p.id!==s.ball.owner&&(!p.retreat||d<2.5||(weak&&d<f.range*.8))&&clear&&d<f.range+.15&&e.shield<lead+.05)),special:!!(p.vaultSiege?droneFire&&[0,3,4,5,6,7,8,19,20,21,22,23,25,26].includes(p.hero):(special??(clear&&d<Math.min(f.range,8))))&&p.ult===0}
}
