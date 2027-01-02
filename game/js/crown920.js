'use strict';
// Caça à Coroa: one authoritative object, one countdown from first pickup.
(()=>{
 const MODE=20,DURATION=120;
 A.modes[MODE]={name:'Caça à Coroa',icon:'trophy',goal:1,info:'3 contra 3 • Pegue a coroa no centro. O relógio de 2 min começa na primeira coleta. Elimine o portador para herdá-la. A equipe que tiver a coroa no final vence.'};
 const live=p=>p&&!p.dead&&!p.bench&&p.hp>0;
 const eligible=p=>live(p)&&!p.bag&&!p.flight&&!p.sinalFlight&&!p.dedeSpecter909&&p.fantomHostBy==null&&!p.voidPhase;
 const holder=s=>s.players.find(p=>p.id===s.crown920?.owner&&live(p));
 const safe=(s,q)=>Number.isFinite(q.x)&&Number.isFinite(q.z)&&Math.abs(q.x)<s.W-.7&&Math.abs(q.z)<s.H-.7&&!A.solid(s,q.x,q.z,.7);
 function ground(s,x,z){
   const q={x:A.clamp(x,-s.W+1,s.W-1),z:A.clamp(z,-s.H+1,s.H-1)};
   if(safe(s,q))return q;
   for(let r=.5;r<Math.max(s.W,s.H)*2;r+=.5)for(let i=0;i<24;i++){const angle=i*Math.PI/12,v={x:q.x+r*Math.cos(angle),z:q.z+r*Math.sin(angle)};if(safe(s,v))return v;}
   return {x:0,z:0};
 }
 const oldCreate=A.create;
 A.create=(...args)=>{
   const s=oldCreate(...args);
   if(s.mode===MODE){
     // If a central wall crosses the spawn point, choose the closest legal point.
     const q=ground(s,0,0);
     s.crown920={x:q.x,z:q.z,owner:null,startedAt:null,deadline:null,changes:0,dropAt:null,dropFrom:null};
     s.left=DURATION;s.score=[0,0];
     for(const p of s.players)delete p.captain683;
   }
   return s;
 };
 function transfer(s,p,kill=false){
   const c=s.crown920;
   if(!c||!(kill?live(p):eligible(p))||s.winner!=null)return;
   if(c.deadline==null){c.startedAt=s.t;c.deadline=s.t+DURATION;}
   c.owner=p.id;c.x=p.x;c.z=p.z;c.dropFrom=null;c.dropAt=null;c.changes++;
   A.credit611(p,1);A.fx(s,p,'#ffdc67',1.7);
 }
 function drop(s,p){
   const c=s.crown920,q=ground(s,p?.x??c.x,p?.z??c.z);
   Object.assign(c,q,{owner:null,dropAt:s.t,dropFrom:p?.id??null,changes:c.changes+1});
 }
 const oldKO=A.onKO;
 A.onKO=(s,v,k)=>{
   oldKO(s,v,k);
   if(s.mode!==MODE||s.winner!=null||s.crown920?.owner!==v.id)return;
   const killer=s.players.includes(k)?k:s.players.find(p=>p.id===k?.owner);
   if(live(killer)&&killer.team!==v.team)transfer(s,killer,true);else drop(s,v);
 };
 const oldGoals=A.newGoals;
 A.newGoals=(s,dt)=>{
   if(s.mode!==MODE)return oldGoals(s,dt);
   if(s.winner!=null)return;
   const c=s.crown920;
   if(!c)return;
   let p=holder(s);
   if(!p&&c.owner!=null)drop(s,s.players.find(q=>q.id===c.owner));
   if(p){c.x=p.x;c.z=p.z;if(c.deadline!=null&&dt>0)p.crownHold920=(p.crownHold920||0)+Math.max(0,Math.min(dt,c.deadline-(s.t-dt)));}
   else{
     const next=s.players.filter(q=>eligible(q)&&(c.dropFrom!==q.id||s.t-(c.dropAt??s.t)>.6)&&A.dist(q,c)<=1.2&&A.clear(s,q,c,.12)).sort((a,b)=>A.dist(a,c)-A.dist(b,c)||a.id-b.id)[0];
     if(next){transfer(s,next);p=next;}
   }
   s.left=c.deadline==null?DURATION:Math.max(0,c.deadline-s.t);
   // A dropped crown never settles a draw. At zero, the next pickup wins.
   if(c.deadline!=null&&s.left<=1e-7&&p){s.score=[0,0];s.score[p.team]=1;s.left=0;s.winner=p.team;}
 };
 A.crownHud920=(s,me)=>{
   const c=s.crown920,p=holder(s),t=Math.max(0,Math.ceil(s.left)),clock=c?.deadline==null?'2:00':Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
   const name=p?.name||A.heroes[p?.hero]?.name||'Xunk';
   return {title:'CAÇA À COROA'+(c?.deadline!=null&&t===0&&!p?' • COLETA DECISIVA':''),clock,score:p?(p.team===0?['👑','—']:['—','👑']):['—','—'],
     msg:!p?(c?.deadline==null?'PEGUE A COROA • o cronômetro começa na coleta':t===0?'COROA LIVRE • próxima coleta vence':'COROA NO CHÃO • recupere-a!'):p.id===me?.id?'VOCÊ TEM A COROA • sobreviva!':p.team===me?.team?'PROTEJA '+name.toUpperCase()+' • sua equipe está com a coroa':'ELIMINE '+name.toUpperCase()+' • conquiste a coroa'};
 };
 const oldRender=A.sinalRender;
 A.sinalRender=(s,sc)=>{
   oldRender?.(s,sc);if(!sc||s.mode!==MODE||!s.crown920)return;
   let cache=sc.userData.crown920;
   if(!cache){
     const g=group(sc),disc=group(sc);
     shape(g,'cyl','#f6ab24',0,0,0,1.05,.23,1.05,true);
     shape(g,'cyl','#ffdc76',0,.15,0,.95,.13,.95,true);
     for(let i=0;i<6;i++){const a=i*Math.PI/3;shape(g,'gem','#ffe885',Math.cos(a)*.39,.33,Math.sin(a)*.39,.29,.67,.29,true);}
     shape(g,'gem','#fff7cd',0,.42,0,.36,.39,.36,true);
     ring(disc,1.2,'#ffe97b',.9,.2);
     cache=sc.userData.crown920={g,disc};
   }
   const c=s.crown920,p=holder(s),{g,disc}=cache;
   g.visible=!p||!p.hidden;disc.visible=!p;
   g.position.set(c.x,(p?3.35:.85)+.12*Math.sin(s.t*4),c.z);g.rotation.y=s.t*1.7;
   disc.position.set(c.x,.065,c.z);disc.scale.setScalar(1+.07*Math.sin(s.t*4));
 };
 // Objective layer after the regular combat/retreat and team planners:
 // preserve reactions and fire controls, route only toward public or visible
 // targets, never read hidden opposing movement.
 const oldThink=A.think;
 A.think=(s,p)=>{
   const base=oldThink(s,p);
   if(s.mode!==MODE||!s.crown920||!eligible(p)||!p.bot||base?.dodge||p.rush||p.dash||p.retreat)return base;
   const c=s.crown920,h=holder(s),mates=s.players.filter(q=>q!==p&&q.team===p.team&&eligible(q)),foes=s.players.filter(q=>q.team!==p.team&&eligible(q)&&A.canSee(p,q)&&!A.brothers(p,q));
   let goal=null;const a=(x,z)=>({x,z});
   if(!h){
     const order=[p,...mates].sort((a,b)=>A.dist(a,c)-A.dist(b,c)||a.id-b.id);
     if(order[0]===p||!mates.length)goal=c;
     else{const side=order.indexOf(p)%2?1:-1;goal=a(c.x+(p.team===0?-2:2),c.z+side*3);}
   }else if(h===p){
     const danger=foes.slice().sort((a,b)=>A.dist(p,a)-A.dist(p,b))[0],ally=mates.slice().sort((a,b)=>A.dist(p,a)-A.dist(p,b))[0];
     if(danger&&A.dist(p,danger)<8){const angle=Math.atan2(p.z-danger.z,p.x-danger.x);goal=a(p.x+Math.cos(angle)*5,p.z+Math.sin(angle)*5);}
     if(ally&&A.dist(p,ally)>8)goal=ally;
   }else if(h.team===p.team){
     const threat=foes.slice().sort((a,b)=>A.dist(a,h)-A.dist(b,h))[0],angle=threat?Math.atan2(threat.z-h.z,threat.x-h.x):p.team===0?0:Math.PI;
     const order=mates.filter(q=>q!==h).concat(p).sort((a,b)=>a.id-b.id),side=order.indexOf(p)%2?1:-1;
     goal=a(h.x+Math.cos(angle+side*.55)*3.4,h.z+Math.sin(angle+side*.55)*3.4);
   }else if(foes.includes(h)){
     const range=A.form(p).range,r=Math.max(1.5,Math.min(range*.65,6)),ang=Math.atan2(p.z-h.z,p.x-h.x);
     goal=a(h.x+Math.cos(ang)*r,h.z+Math.sin(ang)*r);
     // Aim via the regular bot aim function (including its reaction/error model).
     if(A.dist(p,h)<=range&&A.attackClear(s,p,h))Object.assign(base,{fire:true,a:Math.atan2(h.z-p.z,h.x-p.x),distance:A.dist(p,h),botAimTarget:h.id});
   }
   if(!goal)return base;goal=ground(s,goal.x,goal.z);
   const route=A.route(s,p,goal)||goal,dx=route.x-p.x,dz=route.z-p.z,n=Math.hypot(dx,dz);
   if(n<.6)return h===p?base:{...base,x:0,z:0};
   return {...base,x:dx/n,z:dz/n};
 };
})();
