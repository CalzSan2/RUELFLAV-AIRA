'use strict';
(() => {
 const H=A.talkHero, M=id=>A.talkModes.includes(id), alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.flight, point=(s,p,a,d)=>({x:A.clamp(p.x+Math.cos(a)*d,-s.W+.8,s.W-.8),z:A.clamp(p.z+Math.sin(a)*d,-s.H+.8,s.H-.8)});
 const list=(s,p)=>s.players.filter(q=>alive(q)&&q.team!==p.team&&!q.dedeSpecter909);
 const clear=(s,p,q)=>A.attackClear(s,p,q,.14,p.team);
 const hit=(s,p,v,d,ticket)=>{const hp=v.hp;A.hit(s,v,p,d,ticket);return v.hp<hp};
 const color=p=>A.looks(p.hero)[p.skin]?.color||A.heroes[p.hero].color;
 const fx=(s,p,c,r)=>A.fx(s,p,c,r);
 const line=(s,p,q,c)=>{fx(s,q,c,.6);Object.assign(s.fx.at(-1),{superLink:true,fromX:p.x,fromZ:p.z,time:.4})};
 const world=s=>s.talk912??={echo:[],cables:[],beacons:[],seeds:[],orchards:[],last:0};
 const shot=(s,p,o,a,d,range,extra={})=>s.shots.push({id:++s.seq,owner:p.id,x:o.x,z:o.z,vx:Math.cos(a)*22,vz:Math.sin(a)*22,r:.34,life:range/22,damage:d,color:color(p),ticket:{},...extra});
 const disk=(s,p,o,a,d,echo=false)=>shot(s,p,o,a,d,12,{talkDisk:true,ox:o.x,oz:o.z,angle:a,age:0,distance:0,returning:false,death:p.deaths,hits:{},echo,life:2});
 A.talkCast=(s,p,power,u={})=>{
  const w=world(s),a=p.angle,c=color(p),boost=p.evolved,scale=A.survival(s.mode)?.56:1;
  if(p.hero===42){if(!power){disk(s,p,p,a,680*scale);(p.talkRecord??=[]).push({t:s.t,x:p.x,z:p.z,a,attack:true});return}
   const rec=(p.talkRecord||[]).filter(q=>q.t>=s.t-3).slice(-45),start=rec[0]?.t??s.t;
   w.echo=w.echo.filter(q=>q.owner!==p.id);w.echo.push({id:++s.seq,owner:p.id,death:p.deaths,x:rec[0]?.x??p.x,z:rec[0]?.z??p.z,angle:a,start:s.t,until:s.t+3,frames:rec.map(q=>({...q,t:q.t-start})),cursor:0,color:c});return;}
  if(p.hero===43){if(!power){shot(s,p,p,a,780*scale,10,{talkClaw:true});return}
   const q=point(s,p,a,13);if(A.solid(s,q.x,q.z,.6))A.land(s,q);w.cables=w.cables.filter(q=>q.owner!==p.id);
   w.cables.push({id:++s.seq,owner:p.id,team:p.team,x:p.x,z:p.z,ex:q.x,ez:q.z,until:s.t+(boost?8:7),skin:p.skin});line(s,p,q,p.skin?'#fff4df':'#50f5eb');return;}
  if(p.hero===44){if(power){p.talkGuard={until:s.t+(boost?1.8:1.5),angle:a};fx(s,p,'#ffca55',1.4);return}
   const charge=p.bot?A.clamp((u.distance||4)/12,0,1):A.clamp(p.talkCharge||0,0,1),range=3.3+charge*8.7;
   const q=point(s,p,a,range);line(s,p,q,'#ff665b');shot(s,p,p,a,1280*scale,range,{r:.48,talkPunch:true});p.talkCharge=0;return;}
  if(p.hero===45){if(!power){const ticket={};for(const v of list(s,p)){if(A.dist(p,v)>13||Math.cos(Math.atan2(v.z-p.z,v.x-p.x)-a)<.90||!clear(s,p,v))continue;
     if(hit(s,p,v,760*scale,ticket)){const marks=v.talkMark??={};marks[p.id]=(marks[p.id]||0)+1;if(marks[p.id]>=2){marks[p.id]=0;(v.talkReveal??={})[p.team]=s.t+3;}}}
   line(s,p,point(s,p,a,13),'#ffe868');return;}
   const q=point(s,p,a,Math.min(9,Math.max(2,u.distance||5)));A.land(s,q);
   w.beacons=w.beacons.filter(q=>q.owner!==p.id);w.beacons.push({id:++s.seq,owner:p.id,team:p.team,...q,angle:a,until:s.t+(boost?10:8)});return;}
  if(p.hero===46){if(!power){shot(s,p,p,a,820*scale,12,{bounce:true,iris611:1,talkNut:true,r:.38});return}
   const q=point(s,p,a,Math.min(9,Math.max(1,u.distance||4)));A.land(s,q);
   w.orchards=w.orchards.filter(q=>q.owner!==p.id);w.orchards.push({id:++s.seq,owner:p.id,team:p.team,...q,until:s.t+6,next:s.t,r:boost?5.8:5});}
 };
 A.talkShotContact=(s,b,owner,v)=>{
  if(v.talkGuard?.until>s.t&&v!==owner&&v.team!==owner.team&&!v.dead&&Math.cos(Math.atan2(-b.vz,-b.vx)-v.talkGuard.angle)>.55&&!b.talkReflected){
   const a=Math.atan2(-b.vz,-b.vx);(s.talkReflections??=[]).push({id:++s.seq,owner:v.id,x:v.x+Math.cos(a)*.9,z:v.z+Math.sin(a)*.9,vx:Math.cos(a)*22,vz:Math.sin(a)*22,r:.32,life:.65,damage:b.damage,color:'#ffe67b',talkReflected:true,ticket:{}});fx(s,v,'#ffde59',1);return true;}
  if(b.talkClaw){if(hit(s,owner,v,b.damage,b.ticket)&&!v.dead&&!v.box&&!v.vault){const q=v.talkClaw??={};if(q[owner.id]>s.t){delete q[owner.id];A.push(s,v,Math.atan2(owner.z-v.z,owner.x-v.x),2.2)}else q[owner.id]=s.t+4;}return true;}
  if(b.talkNut){const bounced=b.iris611===0;if(hit(s,owner,v,b.damage,b.ticket)&&bounced&&!v.box&&!v.vault){const w=world(s);w.seeds.push({id:++s.seq,owner:owner.id,team:owner.team,x:v.x,z:v.z,until:s.t+5,ready:s.t+.35});}return true;}
  return false;
 };
 A.talkDiskTick=(s,b,dt)=>{const p=s.players[b.owner];if(!alive(p)||p.deaths!==b.death)return false;const step=22*dt;
  let dx,dz;if(!b.returning){dx=Math.cos(b.angle)*step;dz=Math.sin(b.angle)*step;if(b.distance+step>=12||Math.abs(b.x+dx)>s.W||Math.abs(b.z+dz)>s.H||A.solid(s,b.x+dx,b.z+dz,.22,p.team))b.returning=true;}
  if(b.returning){const a=Math.atan2(p.z-b.z,p.x-b.x);dx=Math.cos(a)*step;dz=Math.sin(a)*step;if(A.dist(b,p)<step+.5)return false;}
  b.x+=dx;b.z+=dz;b.vx=dx/dt;b.vz=dz/dt;b.distance+=step;b.life-=dt;if(b.life<=0)return false;
  if(!A.solid(s,b.x,b.z,.22,p.team))for(const v of [...list(s,p),...(s.boxes||[]).filter(v=>!v.dead)]){const key=v.id+':'+Number(b.returning);if(!b.hits[key]&&A.dist(b,v)<.92){b.hits[key]=true;A.hit(s,v,p,b.damage,b.echo?undefined:b.ticket);}}
  return true;
 };
 const prevSpawn=A.spawn;A.spawn=(s,p)=>{prevSpawn(s,p);p.talkRecord=[];p.talkCharge=0;p.talkGuard=null;p.talkMark={};p.talkReveal={};p.talkClaw={};p.talkRide=null;p.talkPassHeld=false;};
 A.talkMapValid=(m,map)=>m===26?[23,24,25].includes(map):m===27?map===26:![23,24,25,26].includes(map);
 const oldCreate=A.create;A.create=(...args)=>{if(M(args[0])&&!(args[0]===26?[23,24,25].includes(args[1]):args[1]===26))args[1]=A.sinalArena(args[0]);const s=oldCreate(...args);
  if(M(s.mode)){s.talkObjective={carrier:-1,x:0,z:0,lock:0,active:0,next:12,checkpoint:[0,0],passes:[0,0],antenna:[0,0],gates:[{x:-17,z:0},{x:0,z:0},{x:17,z:0}],antennas:[{x:0,z:-12},{x:0,z:12}]};s.left=180;s.talkMatchId=s.sinalMatchId||String(Date.now())+Math.random();}
  return s;};
 // The market is a pair of docks. Closing the central bridge forces the lower route.
 const oldMove=A.move;A.move=(s,p,dx,dz,r=.48)=>{if(s.map!==26||p.flight||p.talkRide)return oldMove(s,p,dx,dz,r);
  const bridgeOpen=s.t%10<6||s.players.some(q=>alive(q)&&Math.abs(q.x)<6.6&&Math.abs(q.z)<=5.3);const safe=(x,z)=>Math.abs(x)>=6.6||Math.abs(z)<=5.3&&bridgeOpen||z>=10.4&&z<=15.8;
  if(safe(p.x+dx,p.z))oldMove(s,p,dx,0,r);
  if(safe(p.x,p.z+dz))oldMove(s,p,0,dz,r);
 };
 const oldRoute=A.route;A.route=(s,p,target)=>{if(s.map===26&&Math.sign(p.x)!==Math.sign(target.x)&&s.t%10>=6){
  if(p.z<10.9&&Math.abs(p.x)>6.7)return {x:p.x,z:13};
  if(Math.abs(p.x)>6.8||p.z>=10.4)return {x:Math.sign(target.x||1)*9,z:13};
 }return oldRoute(s,p,target);};
 const oldSpeed=A.walkSpeed610;A.walkSpeed610=(s,p)=>oldSpeed(s,p)*(s.mode===27&&s.talkObjective?.carrier===p.id?.76:1);
 const oldCan=A.canSee;A.canSee=(p,v)=>oldCan(p,v)||!!(p&&v&&v.talkReveal?.[p.team]>(v.talkTime||0));
 const oldGoals=A.newGoals;A.newGoals=(s,dt)=>{
  if(!M(s.mode))return oldGoals(s,dt);const q=s.talkObjective;if(!q||s.practice)return;
  if(s.mode===26&&s.t>=q.next){q.active=1-q.active;q.next=s.t+12;}
  let p=s.players[q.carrier];
  if(!alive(p)){if(p){q.x=p.x;q.z=p.z;q.lock=s.t+.4;}q.carrier=-1;p=null;}
  if(!p&&s.t>=q.lock){p=s.players.filter(alive).sort((a,b)=>A.dist(q,a)-A.dist(q,b))[0];if(p&&A.dist(p,q)<1.05){q.carrier=p.id;fx(s,p,'#ffe367',1);}else p=null;}
  if(p){q.x=p.x;q.z=p.z;
   if(s.mode===26&&A.dist(p,q.antennas[q.active])<2){s.score[p.team]++;q.antenna[p.team]|=1<<q.active;A.credit611(p,2);fx(s,p,'#ffe267',3);Object.assign(q,{x:0,z:0,carrier:-1,lock:s.t+1.3});if(s.score[p.team]>=3)s.winner=p.team;}
   if(s.mode===27){const i=q.checkpoint[p.team],g=q.gates[p.team?2-i:i];if(A.dist(p,g)<2.3){q.checkpoint[p.team]=(i+1)%3;A.credit611(p);fx(s,g,'#ffe267',2);if(i===2){s.score[p.team]++;Object.assign(q,{x:0,z:0,carrier:-1,lock:s.t+.85});if(s.score[p.team]>=2)s.winner=p.team;}}}
  }
  s.left=Math.max(0,s.left-dt);if(s.left===0&&s.winner==null){const scores=s.score.map((v,i)=>v*3+(s.mode===27?q.checkpoint[i]:0));s.winner=scores[0]===scores[1]?-1:+(scores[1]>scores[0]);}
 };
 const oldThink=A.think;A.think=(s,p)=>{const cmd=oldThink(s,p),q=s.talkObjective;if(!M(s.mode)||!q||!alive(p))return cmd;
  const c=s.players[q.carrier],g=s.mode===26?q.antennas[q.active]:q.gates[p.team?2-q.checkpoint[p.team]:q.checkpoint[p.team]];
  const target=c===p?g:!c||c.team!==p.team?q:{x:g.x+(p.id%3-1)*3,z:g.z+(p.id%2?4:-4)};
  const route=A.route(s,p,target)||target,d=Math.hypot(route.x-p.x,route.z-p.z)||1;
  return {...cmd,x:(route.x-p.x)/d,z:(route.z-p.z)/d,pass:c===p&&s.players.some(v=>v.team===p.team&&v.id!==p.id&&alive(v)&&A.dist(p,v)<13&&A.dist(v,g)+3<A.dist(p,g)&&clear(s,p,v))};};
 A.talkInput=(s,p,u,dt)=>{
  if(!alive(p))return u;
  if(p.talkRide?.until>s.t){const ride=p.talkRide,f=A.clamp(1-(ride.until-s.t)/ride.duration,0,1);p.x=ride.sx+(ride.ex-ride.sx)*f;p.z=ride.sz+(ride.ez-ride.sz)*f;p.vx=0;p.vz=0;return {...u,x:0,z:0,pass:false,fire:false,special:false,dodge:false,fireClicks906:0};}
  if(p.talkRide){const ride=p.talkRide;p.x=ride.ex;p.z=ride.ez;A.land(s,p);p.talkRide=null;}
  const w=s.talk912,q=s.talkObjective;
  if(p.hero===44&&u.aiming&&!u.special)p.talkCharge=Math.min(1,(p.talkCharge||0)+dt/.9);
  if(s.practice&&p.talkInstantSuper&&!s.teamPractice)p.ult=0;
  if(!u.pass){p.talkPassHeld=false;return u;}
  if(p.talkPassHeld)return u;p.talkPassHeld=true;
  for(const c of w?.cables||[]){if(c.team!==p.team||c.until<=s.t)continue;const a={x:c.x,z:c.z},b={x:c.ex,z:c.ez};const from=A.dist(p,a)<1.7?a:A.dist(p,b)<1.7?b:null;if(from){const end=from===a?b:a;p.talkRide={sx:p.x,sz:p.z,ex:end.x,ez:end.z,duration:.75,until:s.t+.75};p.talkRides=(p.talkRides||0)+1;fx(s,p,'#50f5eb',1);return {...u,x:0,z:0,pass:false,fire:false,fireClicks906:0};}}
  if(q?.carrier===p.id&&(q.passReady||0)<=s.t){const allies=s.players.filter(v=>v.id!==p.id&&v.team===p.team&&alive(v)&&A.dist(p,v)<=13&&clear(s,p,v));const aim=Number.isFinite(u.a)?u.a:p.angle;const v=allies.sort((a,b)=>Math.cos(Math.atan2(b.z-p.z,b.x-p.x)-aim)-Math.cos(Math.atan2(a.z-p.z,a.x-p.x)-aim))[0];
   if(v){q.carrier=v.id;q.passReady=s.t+.45;q.x=v.x;q.z=v.z;q.passes[p.team]++;p.talkPasses=(p.talkPasses||0)+1;line(s,p,v,'#ffe267');return {...u,pass:false,fire:false,fireClicks906:0};}}
  return u;
 };
 const oldStep=A.step;A.step=(s,inputs,dt)=>{
  if(s.winner!=null)return oldStep(s,inputs,dt);
  if(!M(s.mode)&&!s.talk912&&!s.players.some(p=>H(p.hero)))return oldStep(s,inputs,dt);
  const w=world(s);
  for(const p of s.players){p.talkTime=s.t+dt;if(p.hero===42&&alive(p)&&s.t>=(p.talkSample||0)){p.talkSample=s.t+.10;(p.talkRecord??=[]).push({t:s.t,x:p.x,z:p.z,a:p.angle});p.talkRecord=p.talkRecord.filter(q=>q.t>=s.t-3).slice(-48);}}
  for(const q of w.echo){const p=s.players[q.owner];if(!alive(p)||p.deaths!==q.death){q.until=0;continue;}
   while(q.cursor<q.frames.length&&q.frames[q.cursor].t<=s.t-q.start){const f=q.frames[q.cursor++];q.x=f.x;q.z=f.z;q.angle=f.a;if(f.attack)disk(s,p,q,f.a,(p.evolved?408:340)*(A.survival(s.mode)?.56:1),true);}}
  for(const q of w.beacons){q.angle+=dt*1.8;for(const v of s.players)if(v.team!==q.team&&alive(v)&&A.dist(v,q)<12&&Math.cos(Math.atan2(v.z-q.z,v.x-q.x)-q.angle)>.88&&A.clear(s,q,v)){(v.talkReveal??={})[q.team]=s.t+2;}}
  for(const q of w.seeds){if(s.t<q.ready)continue;const v=s.players.find(p=>alive(p)&&A.dist(p,q)<.85);if(v){if(v.team===q.team)A.heal(v,520,s.players[q.owner]);q.until=0;}}
  for(const q of w.orchards){if(q.next>s.t)continue;q.next=s.t+.75;for(const v of s.players)if(v.team===q.team&&alive(v)&&A.dist(v,q)<q.r)A.heal(v,380,s.players[q.owner]);}
  for(const k of ['echo','cables','beacons','seeds','orchards'])w[k]=w[k].filter(q=>q.until>s.t);
  if([23,25,26].includes(s.map)){const cycle=s.t%10,closed=cycle>=6;const candidates=s.map===23?[{x:-8,z:0,w:6,h:1.7},{x:8,z:0,w:6,h:1.7}]:s.map===25?[{x:-12,z:0,w:1.7,h:10},{x:12,z:0,w:1.7,h:10}]:[{x:0,z:0,w:3,h:11}];
   const walls=A.wallList(s);s.walls=walls.filter(v=>!v.talkDynamic);s.talkWallWarning=cycle>=4.5&&cycle<6;
   if(closed)for(const [i,b] of candidates.entries())if(!s.players.some(p=>alive(p)&&Math.abs(p.x-b.x)<b.w/2+.65&&Math.abs(p.z-b.z)<b.h/2+.65))s.walls.push({...b,id:91200+i,talkDynamic:true});
  }
  if(s.map===24){for(const p of s.players)if(alive(p)&&Math.abs(p.z)>6)A.move(s,p,(p.z<0?1:-1)*dt*1.45,0);const q=s.talkObjective;if(q&&q.carrier<0){q.x-=q.x*dt*.7;q.z-=q.z*dt*.7;}}
  const result=oldStep(s,inputs,dt);
  if(s.talkReflections?.length){s.shots.push(...s.talkReflections);s.talkReflections=[];}
  return result;
 };
 const oldFinish=A.finish;
 A.talkEvents=[{id:'radio',name:'Madrugada no Ar',mode:26,unit:'selos de rádio',rewards:[[2,'1 Baú RVM'],[4,'100 Vandais'],[7,'DJ Meia-Noite']]},{id:'mare',name:'Desafio Maré Alta',mode:27,unit:'peças',rewards:[[3,'1 Baú RVM'],[5,'Emote Boia'],[7,'Grampo Salva-Vidas']]}];
 A.talkEventState=(p,id)=>{p.talkEvents912??={};return p.talkEvents912[id]??={day:Math.floor((Date.UTC(2026,11,31,3)-10800000)/86400000),marks:[],claimed:[],matches:[]};};
 A.talkEventResult=(p,s,v)=>{if(!M(s.mode)||s.practice||s.teamPractice||s.forfeit909||s.winner==null)return;const id=s.mode===26?'radio':'mare',e=A.talkEventState(p,id),day=A.day()-e.day;
  if(day<0||day>6||e.matches.includes(s.talkMatchId))return;e.matches.push(s.talkMatchId);e.matches=e.matches.slice(-100);const q=s.talkObjective,eligible=s.mode===26?[(v.talkPasses||0)>0,q.antenna[v.team]===3,(v.talkRides||0)>0]:[s.winner===v.team,(v.talkPasses||0)>0,(v.objective611||0)>=1];
  if(!eligible.some(Boolean))return;for(let i=0;i<=day;i++)if(!e.marks.includes(i)&&eligible[i%3]){e.marks.push(i);break;}for(const [goal] of A.talkEvents.find(x=>x.id===id).rewards){if(e.marks.length<goal||e.claimed.includes(goal))continue;e.claimed.push(goal);if(goal===7)A.give(p,'talkEvent:'+(id==='radio'?42:43));else if(id==='radio'&&goal===4)p.gems+=100;else if(id==='mare'&&goal===5)A.give(p,'emote:talkBoia');else p.ruinChests=(p.ruinChests||0)+1;}
 };
 A.finish=(p,s,v)=>{const result=oldFinish(p,s,v);A.talkEventResult(p,s,v);return result};
 A.emotes.talkBoia='◉';A.labels.talkBoia='Boia da Maré';
})();
