'use strict';
// Basquete and Vôlei: shared authoritative simulation. Rendering uses local
// THREE primitives only when the existing arena renderer calls the hook.
if(!A.sportsMode){
const BASKET=22,VOLLEY=23,BASKET_COURT=20,VOLLEY_COURT=21,GRAV=15;
A.sportsMode=id=>id===BASKET||id===VOLLEY;
A.freeSpectate=(s,p)=>!!(s&&p&&p.dead&&s.winner===null&&!s.penalties);
A.spectatePan=(s,pose,dx,dz,dt)=>{const n=Math.max(1,Math.hypot(dx,dz));return {x:A.clamp(pose.x+dx/n*20*dt,-s.W,s.W),z:A.clamp(pose.z+dz/n*20*dt,-s.H,s.H)}};
A.modes[BASKET]={name:'Basquete',icon:'basket88',goal:21,info:'3 × 3 • Combata com seu Xunk para conquistar a bola. Sem posse, use seus ataques; com posse, mire e arremesse ou passe. Use o comando de passe para roubar de perto. Cestas de 2/3 pontos.'};
A.modes[VOLLEY]={name:'Vôlei',icon:'volley88',goal:15,info:'3 × 3 • Combata com seus poderes quando a bola estiver longe. Clique para sacar, receber e atacar a bola; passe para levantar a um aliado. Até três toques por equipe. Primeiro a 15 com dois de vantagem.'};
A.maps[BASKET_COURT]={name:'Quadra Aurora',ground:'#b97b4b',edge:'#253449',base:'#6c5247',cap:'#ffe6a4',theme:'castle',blocks:[],features:[]};
A.maps[VOLLEY_COURT]={name:'Arena Praia Celeste',ground:'#d8b37c',edge:'#326e8b',base:'#c99c63',cap:'#d4f2fc',theme:'ice',blocks:[],features:[]};
const clamp=A.clamp,oldCreate=A.create,oldArena=A.sinalArena,oldMove=A.move,oldThink=A.think,oldGoals=A.newGoals,oldRender=A.sinalRender,oldSpawn=A.spawn,oldHit=A.hit;
A.sinalArena=mode=>mode===BASKET?BASKET_COURT:mode===VOLLEY?VOLLEY_COURT:oldArena(mode);
A.sportsMap=(mode,map)=>mode===BASKET?BASKET_COURT:mode===VOLLEY?VOLLEY_COURT:map;
A.spawn=(s,p)=>{oldSpawn(s,p);if(A.sportsMode(s.mode)){const side=p.team?1:-1;p.x=side*(s.mode===VOLLEY?11+(p.id>>1)*3:13);p.z=((p.id>>1)-1)*7;p.angle=side===1?Math.PI:0;p.sportCD=0;p.basketDamage=0;}};
A.create=(...args)=>{if(A.sportsMode(args[0]))args[1]=A.sportsMap(args[0],args[1]);const s=oldCreate(...args);if(!A.sportsMode(s.mode))return s;
 s.left=s.mode===BASKET?150:180;s.walls=[];s.sports={lastTeam:-1,touches:0,serveTeam:0,serveUntil:0,pointUntil:0,heldAt:0,shot:false,overtime:false,pointText:''};Object.assign(s.ball,{x:0,z:0,y:.48,vy:0,owner:-1,lock:0,sender:-1});
 if(s.mode===VOLLEY)A.sportServe(s,0);return s};
A.move=(s,p,dx,dz,r=.48)=>{if(s.mode!==VOLLEY||p.box||p.vault)return oldMove(s,p,dx,dz,r);const side=p.team?1:-1,x=clamp(p.x+dx,side<0?-s.W+r:1.05,side<0?-1.05:s.W-r);return oldMove(s,p,x-p.x,dz,r)};
const hoop=(s,team)=>({x:(team===0?1:-1)*(s.W-4.4),z:0,y:3.15});
const isAlive=p=>!p.dedeSpecter909&&!p.dead&&!p.bag&&!p.bench&&!p.flight&&!p.sinalFlight&&!p.tolFall;
const courtHalf=x=>x>=0?1:0;
function basketDrop(s,p,reason='loose'){
 const b=s.ball,sp=s.sports;Object.assign(b,{owner:-1,x:p.x,z:p.z,y:1.35,vx:0,vz:0,vy:0,sender:-1,lock:.15,kind:'loose',noPickup:p.id,noPickupUntil:s.t+.95});
 sp.heldAt=0;sp.shot=false;p.basketDamage=0;if(reason!=='death')A.fx(s,p,'#f6bc6c',1);
}
function basketOwn(s,p){const b=s.ball;const prev=b.kind==='pass'?b.sender:-1;b.owner=p.id;s.sports.heldAt=s.t;if(prev>=0&&prev!==p.id&&s.players[prev]?.team===p.team){p.basketLastPasser=prev;p.basketReceivedAt=s.t;s.sports.passCompleted=(s.sports.passCompleted||0)+1;}p.basketDamage=0;p.basketDamageAt=s.t;b.vx=b.vz=b.vy=0;b.kind='held';}
A.hit=(s,p,k,damage,ticket)=>{const carrier=s.mode===BASKET&&s.sports&&s.ball.owner===p.id,server=s.mode===VOLLEY&&s.sports&&s.ball.owner===p.id,prior=p.hp;oldHit(s,p,k,damage,ticket);
 if(server&&p.dead){volleyReassign(s,p.team);return}
 if(!carrier)return;
 if(p.dead){basketDrop(s,p,'death');return}
 if(!k||k.team===p.team||!(p.hp<prior))return;
 // Sustained damage dislodges the ball, but chip hits do not instantly steal.
 if(s.t-(p.basketDamageAt??0)>.8)p.basketDamage=0;
 p.basketDamage=(p.basketDamage||0)+prior-p.hp;p.basketDamageAt=s.t;
 if(p.basketDamage>=Math.max(700,p.max*.20))basketDrop(s,p,'hit');
};
A.basketPreview=(s,p,u={})=>{const a=Number.isFinite(u.a)?u.a:p.angle,d=clamp(Number.isFinite(u.distance)?u.distance:12,2,30),x=p.x+Math.cos(a)*d,z=p.z+Math.sin(a)*d,h=hoop(s,p.team);return {x,z,on:Math.hypot(x-h.x,z-h.z)<.72,points:A.dist(p,h)>13?3:2};};

function launch(s,p,tx,tz,y,duration,kind){
 const b=s.ball,t=Math.max(.24,duration);Object.assign(b,{owner:-1,x:p.x,z:p.z,y:Math.max(.8,b.y||1.2),vx:(tx-p.x)/t,vz:(tz-p.z)/t,vy:(y-Math.max(.8,b.y||1.2)+GRAV*t*t/2)/t,sender:p.id,lock:.2,kind});
 s.sports.lastTeam=p.team;s.sports.shot=kind==='basket';s.sports.heldAt=0;p.sportCD=s.t+.45;
}
function volleyReassign(s,team){const b=s.ball,sp=s.sports;Object.assign(b,{owner:-1,vx:0,vz:0,vy:0,y:.48,kind:'serve-wait',sender:-1});sp.serveUntil=0;sp.servePending=team;sp.serveRetryAt=s.t+.35;}
A.sportServe=(s,team,reassign=false)=>{const b=s.ball,sp=s.sports,server=s.players.filter(p=>p.team===team&&isAlive(p)).sort((a,b)=>a.id-b.id)[0];if(!server){volleyReassign(s,team);return false;}
 const side=team?1:-1;if(!reassign){server.x=side*17;server.z=0;}delete sp.servePending;Object.assign(b,{owner:server.id,x:server.x,z:server.z,y:1.6,vx:0,vz:0,vy:0,lock:0,sender:-1,kind:'serve'});sp.serveTeam=team;sp.serveUntil=s.t+4;sp.lastTeam=-1;sp.touches=0;sp.heldAt=s.t;sp.shot=false;return true;
};
A.volleyReach=(s,p)=>s.mode===VOLLEY&&!p.tolFall&&s.sports.servePending==null&&s.sports.pointUntil<=s.t&&s.ball.owner<0&&s.ball.lock<=0&&A.dist(p,s.ball)<2.1&&s.ball.y<4.25&&s.ball.y>.12;
function point(s,team,n=1){const sp=s.sports;s.score[team]+=n;const finisher=s.players[s.ball.sender];sp.scorer=finisher&&finisher.team===team?finisher.id:-1;if(sp.scorer>=0)A.credit611(finisher,n);
 sp.pointText=(team?'VERMELHO':'AZUL')+' +'+n+(sp.scorer>=0?' • '+(finisher.name||A.heroes[finisher.hero].name):'');sp.pointUntil=s.t+1.5;sp.shot=false;A.fx(s,s.ball,'#ffe69a',3);Object.assign(s.ball,{owner:-1,vx:0,vz:0,vy:0,y:.48});if(s.mode===VOLLEY)sp.nextServe=team;else Object.assign(s.ball,{x:team===0?11:-11,z:0,lock:.2,sender:-1,kind:'reset',noPickup:-1,noPickupUntil:0});
 if(s.mode===BASKET&&(s.score[team]>=21||sp.overtime))s.winner=team;
 if(s.mode===VOLLEY&&((s.score[team]>=15&&s.score[team]-s.score[1-team]>=2)||s.score[team]>=21||sp.overtime))s.winner=team;
}
function basketShoot(s,p,u){
 const q=A.basketPreview(s,p,u),d=Math.hypot(q.x-p.x,q.z-p.z);
 // Physical ballistic arc: the clicked ground point, not the nearest hoop,
 // determines the descending intersection at rim height.
 const time=clamp(d/13,.78,2.2);s.sports.shotPoints=q.points;
 s.ball.y=1.55;launch(s,p,q.x,q.z,3.15,time,'basket');
}
function volleyHit(s,p,u,serve=false){const b=s.ball,sp=s.sports;if(!serve&&sp.lastTeam===p.team&&sp.touches>=3){point(s,1-p.team);return}
 const side=p.team?-1:1;
 let tx,tz,kind='volley';
 if(!serve&&u.pass){const ally=s.players.filter(q=>q.team===p.team&&q.id!==p.id&&isAlive(q)).sort((a,b)=>A.dist(a,p)-A.dist(b,p))[0];if(ally){tx=ally.x;tz=ally.z;kind='set';}}
 if(tx==null){const angle=Number.isFinite(u.a)?u.a:p.angle;tx=side*clamp(9+Math.max(0,Math.cos(angle)*side)*12,6,25);tz=clamp(p.z+Math.sin(angle)*13,-s.H+2,s.H-2);}
 if(sp.lastTeam===p.team)sp.touches++;else sp.touches=1;
 const origin={...p,x:serve?p.x:b.x,z:serve?p.z:b.z},time=clamp(Math.hypot(tx-origin.x,tz-origin.z)/18,kind==='set'?.7:1.35,2.6);
 launch(s,origin,tx,tz,kind==='set'?1.3:.35,time,kind);p.sportCD=s.t+.55;sp.serveUntil=0;
}
A.sportsAct=(s,p,u)=>{if(!A.sportsMode(s.mode))return false;const b=s.ball,sp=s.sports;
 if(s.mode===BASKET){
   // A carrier uses the sports controls, but everyone else still executes the
   // original combat path (including supers, gear, specials, and normal damage).
   if(b.owner===p.id){if(p.sportCD>s.t)return true;if(u.pass){const planned=p.bot?s.players.find(q=>q.id===p.basketPassTarget&&q.team===p.team&&q.id!==p.id&&isAlive(q)&&A.dist(q,p)<20):null;const mate=planned||A.passTarget(s,p,p.angle);if(mate&&isAlive(mate)){const dur=clamp(A.dist(p,mate)/18,.31,1.1),tx=clamp(mate.x+(mate.vx||0)*dur*.82,-s.W+.5,s.W-.5),tz=clamp(mate.z+(mate.vz||0)*dur*.82,-s.H+.5,s.H-.5);s.sports.passAttempts=(s.sports.passAttempts||0)+1;launch(s,p,tx,tz,1.2,dur,'pass');}}
     else if(u.fire)basketShoot(s,p,u);return true;}
   if(u.pass&&b.owner>=0&&p.sportCD<=s.t){const owner=s.players[b.owner];if(owner&&owner.team!==p.team&&isAlive(owner)&&A.dist(owner,p)<1.5&&s.t-sp.heldAt>.7&&!owner.spawnShield&&!owner.shield){basketOwn(s,p);p.sportCD=s.t+.85;owner.sportCD=s.t+1.05;A.fx(s,p,'#aaf5ff',1.1);return true;}}
   return false;
 }
 if(b.owner===p.id){if(p.sportCD<=s.t&&(u.fire||u.pass))volleyHit(s,p,u,true);return true;}
 // A normal attack only becomes a volleyball touch when the ball is actually
 // reachable; otherwise it is the original Xunk combat action.
 if(p.sportCD<=s.t&&!u.special&&A.volleyReach(s,p)&&(u.fire||u.pass||u.jump)){volleyHit(s,p,u);return true;}
 return false;
};
A.sportsGoal=(s,dt)=>{const b=s.ball,sp=s.sports;if(!sp)return;
 if(s.winner!==null)return;
 s.left=Math.max(0,s.left-dt);
 // A shot already in the air at the horn resolves before choosing a winner.
 const flight=s.mode===BASKET&&b.kind==='basket'&&b.owner<0&&sp.shot&&(b.vy>0||b.y>=3.15)
 sp.buzzer=s.left<=1e-7&&flight
 if(s.left<=1e-7&&!flight&&!sp.overtime){if(s.score[0]!==s.score[1]){s.winner=s.score[0]>s.score[1]?0:1;return}sp.overtime=true;s.left=30;}
 else if(s.left<=1e-7&&!flight&&sp.overtime){s.winner=s.score[0]===s.score[1]?-1:s.score[0]>s.score[1]?0:1;return}
 if(s.mode===VOLLEY&&sp.pointUntil>s.t)return;
 if(s.mode===VOLLEY&&sp.servePending!=null){if(s.t>=sp.serveRetryAt)A.sportServe(s,sp.servePending,true);return;}
 if(s.mode===VOLLEY&&sp.serveUntil&&b.owner<0){volleyReassign(s,sp.serveTeam);return;}
 if(sp.nextServe!=null){const next=sp.nextServe;delete sp.nextServe;if(s.mode===VOLLEY)A.sportServe(s,next);else{const q=s.players.filter(p=>p.team===next).sort((a,b)=>a.id-b.id)[0];Object.assign(b,{x:0,z:0,y:.48,vx:0,vz:0,vy:0,owner:-1,lock:0,sender:-1,kind:'reset'});if(q){b.x=next?11:-11;b.z=0}}}
 b.lock=Math.max(0,(b.lock||0)-dt);
 if(b.owner>=0){const p=s.players[b.owner];if(!p||!isAlive(p)){if(s.mode===BASKET&&p)basketDrop(s,p,'death');else if(s.mode===VOLLEY)volleyReassign(s,sp.serveTeam);else{b.owner=-1;b.vy=0;b.lock=.15;}return}
   b.x=p.x;b.z=p.z;b.y=s.mode===BASKET?1.55:1.6;b.vx=b.vz=b.vy=0;
   if(s.mode===BASKET&&s.t-sp.heldAt>=12)basketDrop(s,p,'timer');
   if(s.mode===VOLLEY&&sp.serveUntil&&sp.serveUntil<=s.t)volleyHit(s,p,{a:p.team?Math.PI:0},true);return;
 }
 const old={x:b.x,z:b.z,y:b.y};b.x+=b.vx*dt;b.z+=b.vz*dt;b.y+=b.vy*dt-GRAV*dt*dt/2;b.vy-=GRAV*dt;
 if(s.mode===BASKET){
   if(b.kind==='basket'&&b.vy<0&&old.y>=3.15&&b.y<=3.15){const t=(old.y-3.15)/(old.y-b.y||1),x=old.x+(b.x-old.x)*t,z=old.z+(b.z-old.z)*t,h=hoop(s,sp.lastTeam);if(Math.hypot(x-h.x,z-h.z)<.72){point(s,sp.lastTeam,sp.shotPoints||2);return}}
   if(Math.abs(b.x)>s.W-.45){b.x=clamp(b.x,-s.W+.45,s.W-.45);b.vx*=-.58}if(Math.abs(b.z)>s.H-.45){b.z=clamp(b.z,-s.H+.45,s.H-.45);b.vz*=-.58}
   if(b.y<=.42){b.y=.42;b.vy=Math.abs(b.vy)>.9?-b.vy*.48:0;b.vx*=.82;b.vz*=.82;b.kind='loose';}
   if(!b.lock&&b.y<=(b.kind==='pass'?2.5:1.7)){const p=s.players.filter(isAlive).filter(p=>!p.voidPhase&&A.dist(p,b)<(b.kind==='pass'?1.65:1.22)&&!(b.noPickup===p.id&&b.noPickupUntil>s.t)).sort((a,b)=>A.dist(a,s.ball)-A.dist(b,s.ball))[0];if(p)basketOwn(s,p);}
 }else{
   if(old.x<0&&b.x>=0||old.x>0&&b.x<=0){
     // Evaluate the arc at the net, even if a tick lands exactly on x = 0.
     const t=dt*old.x/(old.x-b.x)
     if(Math.abs(old.z+b.vz*t)<s.H&&old.y+(b.vy+GRAV*dt)*t-.5*GRAV*t*t<2.4){point(s,1-sp.lastTeam);return}
   }
   if(Math.abs(b.x)>s.W||Math.abs(b.z)>s.H){point(s,1-sp.lastTeam);return}
   if(b.y<=.35){point(s,1-courtHalf(b.x));return}
 }
};
A.newGoals=(s,dt)=>A.sportsMode(s.mode)?A.sportsGoal(s,dt):oldGoals(s,dt);
// Coordinated role allocation runs after the original combat planner. Keep its
// target, fire/super decisions, dodge calibration and retreat state intact.
A.objectiveRole=(s,p)=>{
 const team=s.players.filter(q=>q.team===p.team&&isAlive(q)).sort((a,b)=>a.id-b.id),role=team.indexOf(p),side=p.team?-1:1;
 if(role<0)return null;
 const rank=(q)=>team.slice().sort((a,b)=>A.dist(a,q)-A.dist(b,q)||a.id-b.id);
 const coord=(x,z)=>({x:clamp(x,-s.W+1,s.W-1),z:clamp(z,-s.H+1,s.H-1)});
 const foes=s.players.filter(q=>q.team!==p.team&&isAlive(q)&&A.canSee(p,q));
 const urgent=A.comeback803(s,p,team.filter(q=>q!==p),foes);
 const assignment=(points)=>{const used=new Set();for(const v of team){const sorted=points.slice().sort((a,b)=>A.dist(v,a)-A.dist(v,b));const best=sorted.find(q=>!used.has(q))||sorted[0];used.add(best);if(v===p)return best}return null};
 if(s.mode===0&&s.target){if(p.carrying)return s.target;const carrier=team.find(v=>v.carrying);if(carrier&&role===team.length-1)return coord(carrier.x+side*2,carrier.z+3);return s.bases[p.team];}
 if(s.mode===2){const b=s.ball,owner=s.players[b.owner];if(owner===p)return null;const order=rank(b),r=order.indexOf(p);if(owner?.team===p.team)return coord(owner.x+side*(r===0?4:6),owner.z+(r===0?-5:5));if(r===0)return b;return coord(b.x-side*(r===1?6:10),b.z+(r===1?-4:4));}
 if(s.mode===4){const choices=s.tiles.filter(q=>q.owner!==p.team);return assignment(choices.length?choices:s.tiles);}
 if(s.mode===5&&s.pair){
  if(team.length<2)return s.pair.slice().sort((a,b)=>A.dist(p,a)-A.dist(p,b))[0];
  // Two distinct anchors, minimized travel, third denies the more threatened point.
  let best=null,cost=Infinity;for(const a of team)for(const b of team)if(a!==b){const weight=(v,q)=>A.dist(v,q)+(v.retreat?9:0)+(v.hp/v.max<.28?6:0)-(A.dist(v,q)<2.1?5:0);const n=weight(a,s.pair[0])+weight(b,s.pair[1]);if(n<cost){cost=n;best=[a,b];}}
  if(p===best[0])return s.pair[0];if(p===best[1])return s.pair[1];
  const pressure=q=>foes.filter(v=>A.dist(v,q)<8).length+foes.filter(v=>A.dist(v,q)<3).length;const i=pressure(s.pair[0])>=pressure(s.pair[1])?0:1,q=s.pair[i];return coord(q.x-side*2.3,q.z+(i?2.5:-2.5));
 }
 if(s.mode===6&&s.target)return coord(s.target.x+(role===0?0:side*1.6),s.target.z+(role===0?0:role===1?-1.8:1.8));
 if(s.mode===9&&s.target){if(rank(s.target)[0]===p)return s.target;return coord(s.target.x-side*(role===0?4:2),s.target.z+(role===0?-4:4));}
 if(s.mode===13&&s.forts?.length){
  // Split captures and cover already-earned points. No enemy locations from fog.
  const sign=p.team?1:-1,owned=s.forts.filter(q=>q.owner===p.team).length,lead=(s.score[p.team]||0)>(s.score[1-p.team]||0);
  const used=new Set(),cost=(v,q)=>A.dist(v,q)*.64+(q.owner===p.team?(lead&&owned>=2?1:9):0)+(q.owner===1-p.team?-.8:0)+foes.filter(e=>A.dist(e,q)<5).length*(urgent?.5:2)-(q.control||0)*sign*2-(A.dist(v,q)<2.8?2.5:0);
  const sorted=team.slice().sort((a,b)=>Math.min(...s.forts.map(q=>cost(a,q)))-Math.min(...s.forts.map(q=>cost(b,q)))||a.id-b.id);
  for(const v of sorted){const choices=s.forts.filter(q=>!used.has(q));const q=(choices.length?choices:s.forts).slice().sort((a,b)=>cost(v,a)-cost(v,b))[0];used.add(q);if(v===p)return q;}return null;
 }
 if(s.mode===19&&s.reactor){const r=s.reactor,order=rank(r),i=order.indexOf(p),n=foes.filter(v=>A.dist(v,r)<r.r+2).length;
  // Closest is a guaranteed pusher; others occupy legal edges for crossfire.
  // A trailing/disputed team sends its support into the push radius.
  const dx=urgent||n>0?1.4:2.5,z=i===0?0:(i===1?-1:1)*Math.min(r.r*.64,2.8);return coord(r.x-side*(i===0?.35:dx),r.z+z);}

 if(s.mode===18&&s.vaults){const own=s.vaults[p.team],enemy=s.vaults[1-p.team];if(foes.some(v=>A.dist(v,own)<8)&&rank(own)[0]===p)return coord(own.x+side*3,own.z);if(!p.vaultAttack&&foes.every(v=>A.dist(v,p)>10))return coord(enemy.x-side*5,enemy.z+(role===0?-3:role===1?0:3));return null;}
 if(s.mode===20){const crown=foes.find(v=>v.captain683),own=team.find(v=>v.captain683);
  if(p.captain683){if(own&&foes.some(v=>A.dist(v,p)<8)&&p.hp<p.max*.60){const guard=team.filter(v=>v!==p&&!v.retreat).sort((a,b)=>A.dist(a,p)-A.dist(b,p))[0];if(guard)return coord(guard.x-side*3,guard.z);}return null;}
  const guards=team.filter(v=>v!==own).sort((a,b)=>A.dist(a,own||p)-A.dist(b,own||p)||a.id-b.id),guard=guards[0]===p;
  if(own&&guard&&(foes.some(v=>A.dist(v,own)<10)||own.hp<own.max*.60)&&(!urgent||own.hp<own.max*.35))return coord(own.x+side*2,own.z+(p.id%2?2:-2));
  if(crown)return coord(crown.x-side*Math.min(4,A.heroes[p.hero].range*.6),crown.z+(role===0?-2:role===1?0:2));
 }
 if(s.mode===21&&p.revenge683!=null){const target=foes.find(v=>v.id===p.revenge683);if(target&&A.dist(p,target)>7)return target;}
 if([11,12,17].includes(s.mode)&&!p.boss&&!p.horde){const boss=foes.find(q=>q.boss);if(boss&&A.dist(p,boss)>12)return coord(boss.x-side*5,boss.z+(role===0?-3:role===1?0:3));}
 // Survival/revive/zone and other combat modes retain the established
 // retreat, cover, flank and teamwork planner rather than overriding it.
 return null;
};
A.objectiveBot=(s,p,base)=>{
 if(s.mode===2||!base||base.dodge||p.flight||p.boss||p.horde||p.bench)return base;
 const urgent=A.comeback803(s,p),critical=[5,13,19].includes(s.mode)&&urgent&&p.hp>p.max*.29;
 if(p.retreat&&!critical)return base;const goal=A.objectiveRole(s,p);if(!goal||!Number.isFinite(goal.x)||!Number.isFinite(goal.z))return base;
 const gas=A.gasInfo704?.(s);if(gas?.visible&&(Math.hypot(goal.x,goal.z)>gas.radius-1||Math.hypot(p.x,p.z)>gas.radius-1.5))return base;
 const distance=A.dist(p,goal),hold=[5,13,19].includes(s.mode);
 if(distance<1.25){if(!hold)return base;return {...base,x:(base.x||0)*.10,z:(base.z||0)*.10};}
 const step=A.route(s,p,goal),dx=step.x-p.x,dz=step.z-p.z,len=Math.hypot(dx,dz)||1;
 // Keep objective occupancy; fights may strafe but cannot abandon the circle.
 const learned=A.tacticWeights803(s.mode).pace;const amount=hold?(critical?.97:A.clamp(.84+learned*.07,.75,.94)):(base.fire||base.special ? .55 : .91);
 const nx=(base.x||0)*(1-amount)+dx/len*amount,nz=(base.z||0)*(1-amount)+dz/len*amount;
 return {...base,x:A.clamp(nx,-1,1),z:A.clamp(nz,-1,1)};
};
A.think=(s,p)=>{
 if(!A.sportsMode(s.mode))return A.objectiveBot(s,p,oldThink(s,p));
 const b=s.ball,sp=s.sports,side=p.team?1:-1,h=hoop(s,p.team);
 let x=b.x,z=b.z,fire=false,pass=false,jump=false,a=Math.atan2(h.z-p.z,h.x-p.x),distance=18,base=null;
 if(s.mode===BASKET){
  base=oldThink(s,p);const ally=s.players.filter(q=>q.team===p.team&&q.id!==p.id&&isAlive(q)),foes=s.players.filter(q=>q.team!==p.team&&isAlive(q)&&A.canSee(p,q)),owner=s.players[b.owner],pressure=q=>Math.min(30,...foes.map(v=>A.dist(v,q)));
  const urgent=A.comeback803(s,p,ally,foes),learn=A.tacticWeights803(s.mode);
  const rank=ally.concat(p).sort((a,b)=>A.dist(a,s.ball)-A.dist(b,s.ball)||a.id-b.id),role=rank.indexOf(p);
  if(owner===p){
   x=h.x+side*9;z=clamp(((p.id>>1)-1)*4,-8,8);
   a=Math.atan2(h.z-p.z,h.x-p.x);distance=A.dist(p,h);
   const ready=p.sportCD<=s.t,near=pressure(p),held=s.t-sp.heldAt;
   const candidates=ally.filter(q=>A.dist(p,q)>2.3&&A.dist(p,q)<19&&!(q.id===p.basketLastPasser&&s.t-(p.basketReceivedAt||0)<3.4));
   const merit=q=>(distance-A.dist(q,h))*.85+(pressure(q)-near)*.75+(pressure(q)>3?1.5:0)-A.dist(p,q)*.045;
   const mate=candidates.sort((a,b)=>merit(b)-merit(a))[0];
   if(ready&&held>.30&&mate&&pressure(mate)>1.8&&(merit(mate)>(urgent?1.0:2.0)-learn.pass*.80&&(distance>9||near<4)||held>3.4&&merit(mate)>.3)){pass=true;p.basketPassTarget=mate.id;a=Math.atan2(mate.z-p.z,mate.x-p.x);distance=A.dist(p,mate);}
   else if(ready&&distance<(urgent?20:19)&&(near>(urgent?2.5:3.1)||distance<8||held>(urgent?4.0:5.5))&&held>.3){fire=true;
    // Same 50% aim calibration philosophy: imperfect distance/angle can miss.
    if(Math.random()<.5){a+=(Math.random()<.5?-1:1)*(.035+Math.random()*.06);distance+=Math.random()*2-1;}
   }
  }else if(owner?.team===p.team){
   if(role===1){x=clamp(owner.x-side*(urgent?8:6),-s.W+2,s.W-2);z=clamp(owner.z+((p.id>>1)-1)*6,-s.H+2,s.H-2);}
   else{x=clamp(owner.x-side*(urgent?5:3),-s.W+2,s.W-2);z=clamp(owner.z+(role===0?-6:6),-s.H+2,s.H-2);}
  }else if(owner){
   if(role===0){x=owner.x;z=owner.z;pass=A.dist(p,owner)<1.4&&s.t-sp.heldAt>.7;}
   else{x=clamp(owner.x+side*(role===1?5:9),-s.W+1,s.W-1);z=clamp(owner.z+(role===1?4:-4),-s.H+1,s.H-1);}
  }else if(role===0){x=b.x+b.vx*.15;z=b.z+b.vz*.15;}
  else{x=clamp(b.x-side*6,-s.W+1,s.W-1);z=clamp(b.z+(role===1?-5:5),-s.H+1,s.H-1);}
  if(owner!==p){fire=base.fire;a=base.a;distance=base.distance;if(p.retreat&&role!==0&&!pass&&(!urgent||p.hp<p.max*.3))return base;}
 }else{
  base=oldThink(s,p);a=(p.team?Math.PI:0)+Math.sin(s.t*.7+p.id*2.1)*.72;
  const t=b.owner>=0?0:Math.max(0,Math.min(1.65,(b.vy+Math.sqrt(Math.max(0,b.vy*b.vy+2*GRAV*Math.max(0,b.y-1.3))))/GRAV));
  x=clamp(b.x+b.vx*t,side<0?-s.W+1:1.3,side<0?-1.3:s.W-1);z=clamp(b.z+b.vz*t,-s.H+1,s.H-1);
  if(b.owner===p.id){fire=true;base={...base,special:false,botAimTarget:null};}
  else if(A.volleyReach(s,p)&&p.sportCD<=s.t){fire=true;jump=b.y>1.8;base={...base,special:false,botAimTarget:null};}
  else{
   fire=base.fire;a=base.a;distance=base.distance;
   const landing={x,z},receivers=s.players.filter(q=>q.team===p.team&&isAlive(q)).sort((a,b)=>A.dist(a,landing)-A.dist(b,landing)||a.id-b.id),r=receivers.indexOf(p);
   const incoming=b.owner<0&&sp.servePending==null&&sp.pointUntil<=s.t&&(Math.sign(b.x)===side||Math.sign(b.x+b.vx*t)===side);
   if(!incoming||r!==0){
    // One receiver tracks the landing; the rest defend, fight and keep spacing.
    if(base.fire||base.special||base.dodge||p.retreat)return {...base,pass:false};
    x=clamp(x-side*(r===0?1:r===1?4:-3),side<0?-s.W+1:1.3,side<0?-1.3:s.W-1);
    z=clamp(z+(r===0?0:r===1?-5:5),-s.H+1,s.H-1);
   }
  }
 }
 const dx=x-p.x,dz=z-p.z,len=Math.hypot(dx,dz)||1;return {...base,x:len>.6?dx/len:0,z:len>.6?dz/len:0,a,distance,fire,pass,jump};
};
A.sinalRender=(s,sc)=>{oldRender?.(s,sc);if(!A.sportsMode(s.mode)||!sc)return;
 let cache=sc.userData.sports;if(!cache){const root=group(sc),mk=(c,x,y,z,w,h,d)=>shape(root,'box',c,x,y,z,w,h,d);cache=sc.userData.sports={root};
   const line=(x,z,w,d,c='#fff4d1')=>mk(c,x,.044,z,w,.045,d);
   line(0,0,.1,s.H*2);for(const side of [-1,1]){line(0,side*(s.H-.5),s.W*2-.5,.1);line(side*(s.W-.5),0,.1,s.H*2);line(side*(s.W-11),0,.1,9.5);}
   if(s.mode===BASKET){for(const side of [-1,1]){const x=side*(s.W-4.4);mk('#304253',side*(s.W-1.2),1.9,0,.34,3.8,.34);mk('#e6f6ff',x+side*.9,3.7,0,.18,1.45,2.9);mk('#f5a04a',x+side*.77,3.37,0,.12,.08,1.2);
     const rim=ring(root,.83,'#ff8c36',1,.10);rim.position.set(x,3.15,0);for(let j=0;j<10;j++){const a=j*Math.PI*.2;mk('#f0f2f5',x+Math.cos(a)*.61,2.8,Math.sin(a)*.61,.055,.55,.055);}
     line(x-4*side,0,8,.09);for(const z of [-4.7,4.7])line(x-4*side,z,8,.1);
   }}else{for(const side of [-1,1]){mk('#4b6882',0,1.42,side*(s.H-.4),.25,2.85,.25);line(side*9,0,.1,s.H*2,'#e7faff');}
     for(let z=-s.H+.6;z<s.H;z+=.8)mk('#edf8fb',0,1.85,z,.035,1.05,.035);for(let y=1.35;y<=2.4;y+=.26)mk('#edf8fb',0,y,0,.035,.035,2*s.H-.5);mk('#fff5d5',0,2.45,0,.12,.16,2*s.H-.35);
   }
   const ball=cache.ball=group(root);shape(ball,'orb',s.mode===BASKET?'#df7928':'#f8e9ab',0,0,0,.92,.92,.92);for(const r of [0,Math.PI/2]){const band=ring(ball,.47,s.mode===BASKET?'#45231e':'#4c96c6',1,.045);band.rotation.set(r,0,Math.PI/2)}
 }
 const b=s.ball,carrier=s.mode===BASKET&&s.players[b.owner];
 if(carrier&&!carrier.dead){
   // Authoritative ball position stays at the player's center. For rendering,
   // use the existing hand/weapon joint if available; fallback is a hand-height
   // offset rotated with the Xunk (not a ball bobbing under their feet).
   const rig=typeof actors!=='undefined'?actors[carrier.id]:null,hand=rig?.gun;
   if(hand?.getWorldPosition){const pos=cache.handPoint??=new T.Vector3();hand.getWorldPosition(pos);cache.ball.position.copy(pos);cache.ball.position.y+=.16;cache.ball.visible=rig.a.visible;}
   else{cache.ball.position.set(carrier.x+Math.cos(carrier.angle)*.52-Math.sin(carrier.angle)*.33,1.55,carrier.z+Math.sin(carrier.angle)*.52+Math.cos(carrier.angle)*.33);cache.ball.visible=true;}
   cache.ball.rotation.z=0;
 }else{cache.ball.visible=true;cache.ball.position.set(b.x,Math.max(.48,b.y||.48),b.z);cache.ball.rotation.z=s.t*2;}

};
}

// Observe after the normal authoritative simulation step; no new controls.
const tacticalStep803=A.step;A.step=(s,...args)=>{const result=tacticalStep803(s,...args);A.tacticObserve803(s);return result;};
