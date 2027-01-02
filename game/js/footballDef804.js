'use strict';
// Separate 11v11 football mode. Authority owns every decision; no new client
// power, score, foul, position or replay inputs. Bola Explosiva is untouched.
(()=>{
 const M=25,MAP=22,W=52.5,H=34,MOUTH=3.9,BAR=3.25;
 const clamp=A.clamp,mode=s=>s?.mode===M,alive=p=>p&&!A.fumActive?.(p)&&!p.footballKnock911&&!p.dedeSpecter909&&!p.dead&&!p.bench&&!p.bag&&!p.flight&&!p.sinalFlight&&p.fantomHostBy==null;
 A.defFootballMode804=M;A.defFootballMap804=MAP;A.footballGoal804=Object.freeze({halfWidth:MOUTH,height:BAR});
 A.maps[MAP]={name:'Campo Definitivo',ground:'#3b9a50',edge:'#367e43',base:'#438b48',cap:'#e9f3dc',theme:'football804',blocks:[],features:[]};
 A.modes[M]={name:'Futebol 11 contra 11',icon:'ball',goal:999,info:'11 × 11 • 4-3-3. Dois tempos de 5 minutos; prorrogação 2 × 2:30 e pênaltis. Tiro de meta, arremesso lateral, escanteio e impedimento por participação. A posse só termina por chute, passe ou eliminação. Nocaute fora das áreas: atordoamento de 2 s na posição; pênalti por nocaute na área adversária. Chutes altos permitem cabeçadas. +200 / −200 troféus.'};
 const oldActive=A.activeMode,oldCapacity=A.capacity,oldBounds=A.bounds,oldArena=A.sinalArena,oldMap=A.sportsMap;
 A.activeMode=id=>id===M||oldActive(id);A.capacity=id=>id===M?22:oldCapacity(id);A.bounds=id=>id===M?{W,H}:oldBounds(id);A.sinalArena=id=>id===M?MAP:oldArena(id);A.sportsMap=(id,map)=>id===M?MAP:oldMap(id,map);
 const slots=[[-34,-22],[-36,-8],[-36,8],[-34,22],[-15,-16],[-13,0],[-15,16],[-5,-24],[-3,0],[-5,24],[-49,0]];
 // Separate tactical formation slots from immutable input/network player IDs.
 const labels908=Object.freeze(['Lateral esquerdo','Zagueiro esquerdo','Zagueiro direito','Lateral direito','Meia esquerdo','Meio-campista central','Meia direito','Ponta esquerda','Centroavante','Ponta direita','Goleiro']);
 const codes908=Object.freeze(['LE','ZAG E','ZAG D','LD','ME','MC','MD','PE','CA','PD','GK']);
 A.footballPositions908=labels908.map((name,slot)=>Object.freeze({name,slot,code:codes908[slot],role:slot===10?'GK':slot<4?'DEF':slot<7?'MID':'FWD'}));
 A.footballSlotValid908=n=>Number.isInteger(n)&&n>=0&&n<11;
 A.footballSlotName908=n=>A.footballSlotValid908(n)?labels908[n]:'Escolher posição';
 A.footballTaken908=(rows,id,slot)=>A.footballSlotValid908(slot)&&rows.some(m=>m&&m.id>=0&&m.id<22&&m.id!==id&&m.id%2===id%2&&m.footballSlot908===slot);
 A.footballFreeSlot908=(rows,id,wanted)=>A.footballSlotValid908(wanted)&&!A.footballTaken908(rows,id,wanted)?wanted:!A.footballTaken908(rows,id,id>>1)?id>>1:Array.from({length:11},(_,i)=>i).find(i=>!A.footballTaken908(rows,id,i));
 A.footballResolveMembers908=rows=>{
   for(const team of [0,1]){
    const members=rows.filter(m=>m&&Number.isInteger(m.id)&&m.id>=0&&m.id<22&&m.id%2===team).sort((a,b)=>a.id-b.id),used=new Set(),pending=[];
    for(const m of members){if(A.footballSlotValid908(m.footballSlot908)&&!used.has(m.footballSlot908)){used.add(m.footballSlot908);}else pending.push(m);}
    for(const m of pending){const before=m.footballSlot908,preferred=m.id>>1,v=used.has(preferred)?Array.from({length:11},(_,i)=>i).find(i=>!used.has(i)):preferred;m.footballSlot908=v;used.add(v);if(A.footballSlotValid908(before)&&before!==v)m.ready=false;}
   }return rows;
 };
 A.footballAssignSlots908=(s,humans=[])=>{
   for(const team of [0,1]){
     const players=s.players.filter(p=>p.team===team),people=players.filter(p=>!p.bot).map(p=>({id:p.id,footballSlot908:humans?.[p.id]?.footballSlot908}));
     A.footballResolveMembers908(people);const used=new Set(people.map(m=>m.footballSlot908));for(const m of people)s.players.find(p=>p.id===m.id).footballSlot804=m.footballSlot908;
     const bots=players.filter(p=>p.bot);for(const p of bots){const wanted=p.id>>1;if(!used.has(wanted)){p.footballSlot804=wanted;used.add(wanted);}else p.footballSlot804=null;}
     for(const p of bots)if(!A.footballSlotValid908(p.footballSlot804)){p.footballSlot804=Array.from({length:11},(_,i)=>i).find(i=>!used.has(i));used.add(p.footballSlot804);}
   }
 };
 const idx=p=>A.footballSlotValid908(p.footballSlot804)?p.footballSlot804:p.id>>1,sign=(s,team)=>(team?-1:1)*(s.defFootball804?.side||1),role=p=>idx(p)===10?'GK':idx(p)<4?'DEF':idx(p)<7?'MID':'FWD';
 const basePos=(s,p)=>{const row=slots[idx(p)]||slots[5],d=sign(s,p.team);return{x:row[0]*d,z:row[1]*d,angle:d===1?0:Math.PI};};
 A.footballPosition804=basePos;A.footballDirection804=sign;A.footballRole804=role;
 const statePrivate=new WeakMap(),privateFor=s=>{let q=statePrivate.get(s);if(!q){q={frames:[],lastFrame:-99,steals:new Map(),offside:null,attackSerial:0,attackTickets:new WeakMap(),actions:new WeakMap()};statePrivate.set(s,q);}return q;};
 const clearBall=(s,x=0,z=0)=>{A.matchFootballReset920?.(s);Object.assign(s.ball,{owner:-1,sender:-1,meyPassReceiver:null,lastTouch804:-1,throws804:null,x,z,y:.51,vx:0,vz:0,vy:0,air803:false,lock:0});const q=privateFor(s);q.steals.clear();q.offside=null;};
 const clearCombat=s=>{for(const p of s.players){if(p.dedeSpecter909)A.dedeReturn909(s,p);if(p.footballKnock911)A.footballRecover911(s,p);}for(const name of ['shots','drops','doors','storms','clones','ribbons','evoZones','traps701'])s[name]=[];A.fantomSync?.(s);};
 const oldSpawn=A.spawn;A.spawn=(s,p)=>{const respawn=mode(s)&&s.defFootball804&&(p.dead!==0||p.hp<=0);oldSpawn(s,p);if(mode(s)){Object.assign(p,basePos(s,p),{footballRole804:role(p),footballCharge803:0,spawnShield:respawn?1.25:0});}};
 const oldCreate=A.create;A.create=(id,map,humans,practice,...args)=>{
  if(id!==M)return oldCreate(id,map,humans,practice,...args);
  const s=oldCreate(id,MAP,humans,practice,...args);A.footballAssignSlots908(s,humans);s.defFootball804={period:1,side:1,phase:'play',clock:0,restart:null,replay:null,serial:0,penaltiesConceded908:[0,0]};s.left=300;s.footballPhase='regular';s.walls=[];s.bushes=[];s.players.forEach(p=>Object.assign(p,basePos(s,p),{footballRole804:role(p),spawnShield:0}));clearBall(s);A.footballRestart804(s,'kickoff',0,0,0,1.0);return s;
 };
 function keeper(s,team){return s.players.find(p=>p.team===team&&p.footballRole804==='GK'&&alive(p))||s.players.find(p=>p.team===team&&alive(p));}
 function offsideLine(s,team){const d=sign(s,team),rows=s.players.filter(v=>v.team!==team&&!v.bench&&!v.dead).map(v=>d*v.x).sort((a,b)=>b-a);return rows[1]??W;}
 function offsideAt(s,p,v){const d=sign(s,p.team);return v.team===p.team&&v!==p&&d*v.x>Math.max(0,d*s.ball.x,offsideLine(s,p.team))+.12;}
 function markOffside(s,p,exempt=false){const q=privateFor(s);q.offside=exempt?null:{team:p.team,ids:s.players.filter(v=>alive(v)&&offsideAt(s,p,v)).map(v=>v.id)};}
 function rejectOffside(s,p){const q=privateFor(s);if(!q.offside||q.offside.team!==p.team||!q.offside.ids.includes(p.id))return false;A.footballRestart804(s,'offside',1-p.team,p.x,p.z,.75);return true;}
 A.meyFootballPass804=(s,q,p,a,speed)=>{if(!mode(s)||s.defFootball804.phase!=='play'||s.ball.owner!==-1)return false;markOffside(s,q);privateFor(s).steals.clear();Object.assign(s.ball,{owner:-1,sender:p.id,meyPassReceiver:p.id,lastTouch804:p.id,x:q.x,z:q.z,y:.51,vx:Math.cos(a)*speed,vz:Math.sin(a)*speed,vy:0,air803:false,lock:.035});A.audioEvent803?.(s,'kick',p,{x:q.x,z:q.z,variant:'pass'});return true;};
 function touch(s,p){delete s.ball.meyPassReceiver;s.ball.lastTouch804=p.id;s.ball.sender=p.id;privateFor(s).steals.clear();}
 function possess(s,p){A.matchFootballTouch920?.(s,p,p.footballRole804==='GK');const b=s.ball,prior=s.players.find(v=>v.id===b.sender&&v!==p&&v.team===p.team);if(prior){p.footballLastPasser805=prior.id;p.footballReceived805=s.t;}Object.assign(b,{owner:p.id,x:p.x,z:p.z,y:.51,vx:0,vz:0,vy:0,air803:false,lock:0});touch(s,p);p.footballCharge803=0;}
 function nearest(s,team,q,skipGK=false){return s.players.filter(p=>p.team===team&&alive(p)&&(!skipGK||p.footballRole804!=='GK')).sort((a,b)=>A.dist(a,q)-A.dist(b,q)||a.id-b.id)[0];}
 function placePlayers(s,team,x,z,taker,type){
  const d=sign(s,team),q={x,z};
  // Restore formation only on kickoff. Other stoppages keep actual locations,
  // moving the opposing team just outside the legal wall/set-piece distance.
  if(type==='kickoff')for(const p of s.players)Object.assign(p,basePos(s,p),{walk:false,vx:0,vz:0});
  if(type==='penalty'){const designated=s.players.find(p=>p.team===1-team&&p.footballRole804==='GK');if(designated?.dead)A.spawn(s,designated);const k=keeper(s,1-team);if(k)Object.assign(k,{x:d*(W-.55),z:0,angle:d===1?Math.PI:0});}
  for(const p of s.players){p.footballCharge803=0;p.passBlock=false;p.queued=null;p.walk=false;p.vx=p.vz=0;if(p===taker)continue;
   if(type==='penalty'&&p!==keeper(s,1-team)&&d*p.x>W-18){p.x=d*(W-19);p.z=clamp(p.z,-H+1,H-1);}
   if(p.team!==team&&!(type==='penalty'&&p===keeper(s,1-team))&&A.dist(p,q)<9.15){const a=Math.atan2(p.z-z,p.x-x)||Math.PI;const nx=clamp(x+Math.cos(a)*9.4,-W+.7,W-.7),nz=clamp(z+Math.sin(a)*9.4,-H+.7,H-.7);Object.assign(p,{x:nx,z:nz});}
  }
 }
 A.footballRestart804=(s,type,team,x,z,delay=.8)=>{
  const f=s.defFootball804;if(!f||s.winner!==null)return false;
  for(const v of s.players)if(v.fantomPossession)A.fantomRelease(s,v);clearCombat(s);clearBall(s,x,z);let p=type==='goalKick'?keeper(s,team):nearest(s,team,{x,z},true)||nearest(s,team,{x,z});if(!p){p=s.players.find(v=>v.team===team&&!v.bench);if(!p)return false;A.spawn(s,p);}
  if(type==='penalty'){const eligible=s.players.find(v=>v.id===f.foulTaker900&&v.team===team&&v.footballRole804!=='GK'&&alive(v));if(eligible)p=eligible;}
  if(type==='kickoff')p=s.players.find(v=>v.team===team&&idx(v)===8&&alive(v))||p;
  placePlayers(s,team,x,z,p,type);Object.assign(p,{x:clamp(x,-W+.52,W-.52),z:clamp(z,-H+.52,H-.52),angle:sign(s,team)>0?0:Math.PI,stun:0,shield:0,passBlock:false,cd:0});
  f.phase='restart';f.restart={type,team,x,z,taker:p.id,until:s.t+delay,id:++f.serial};f.notice=type;f.noticeUntil=s.t+2.5;A.audioEvent803?.(s,'whistle',p,{x,z,variant:type});
  return true;
 };

  A.footballHeader911=(s,p,u)=>{
  const b=s.ball,f=s.defFootball804;
  if(!mode(s)||f.phase!=='play'||!alive(p)||p.stun||p.dash||!u.fire||b.owner>=0||!b.air803||b.y<1.15||b.y>3.05||A.dist(p,b)>1.45||p.headerUntil911>s.t||b.sender===p.id&&b.lock>-.13)return false;
  if(rejectOffside(s,p))return true;markOffside(s,p);
  const a=Number.isFinite(u.a)?u.a:p.angle,speed=30;
  p.jumpAt=s.t;p.footballHeaderAt911=s.t;p.headerUntil911=s.t+.75;p.casting=.35;p.cd=Math.max(p.cd||0,.28);
  Object.assign(b,{owner:-1,sender:p.id,lastTouch804:p.id,vx:speed*Math.cos(a),vz:speed*Math.sin(a),vy:clamp((b.vy||0)*.20,-3.5,1),air803:true,lock:.20});
  A.matchFootballRelease920?.(s,p,'header');privateFor(s).steals.clear();A.fx(s,p,'#ffe699',1.45);A.audioEvent803?.(s,'kick',p,{variant:'header'});return true;
 };
 const oldSportsAct=A.sportsAct;A.sportsAct=(s,p,u,dt)=>{
  if(!mode(s))return oldSportsAct(s,p,u,dt);
  const f=s.defFootball804,b=s.ball,q=privateFor(s);if(f.phase!=='play')return true;if(A.footballHeader911(s,p,u))return true;if(b.owner!==p.id)return false;
  // Charge measured in authority time. Existing PC/mobile footballHold command
  // is reused for high shots/crosses. No client-controlled power value.
  if(u.footballHold){p.footballCharge803=Math.min(1,(p.footballCharge803||0)+dt/.85);return true;}
  if(!u.fire&&!u.pass){p.footballCharge803=0;return true;}
  const planned=u.pass&&p.bot?s.players.find(v=>v.id===p.footballPassTarget805&&v.team===p.team&&v!==p&&alive(v)&&A.dist(p,v)<31):null;const mate=u.pass?(planned||A.passTarget(s,p,p.angle)):null;p.footballPassTarget805=null;if(u.pass&&!mate){p.footballCharge803=0;return true;}
  const lead911=mate&&p.bot&&p.footballThrough911?.id===mate.id?p.footballThrough911.point:null;p.footballThrough911=null;
  const restart=f.setPiece?.taker===p.id?f.setPiece.type:null;
  const point=mate&&(lead911||A.passPoint(s,p,mate)),a=point?Math.atan2(point.z-p.z,point.x-p.x):p.angle,charge=p.footballCharge803||0,high=charge>=.38||restart==='throwIn'||restart==='corner';
  const crossDistance=mate?A.dist(p,point||mate):0;
  const speed=restart==='throwIn'?clamp((mate?crossDistance:8)*1.35+7,13,26):high?(mate?clamp(crossDistance*1.5+12,20,42):34+12*charge):point?clamp(16+A.dist(p,mate)*1.12,20,44):36;
  // Aim the apex close to the receiver's header window; short passes remain
  // low crosses and long crosses rise/fall under exactly the same gravity.
  const dx=Math.cos(a),dz=Math.sin(a),goalX=sign(s,p.team)*W,goalDist=(goalX-p.x)/dx;
  const aimGoal=!mate&&high&&goalDist>6&&goalDist<39&&Math.abs(p.z+dz*goalDist)<MOUTH;
  const targetDist=mate?crossDistance:aimGoal?goalDist:0;
  const travel=targetDist?-Math.log(Math.max(.07,1-.45*targetDist/speed))/.45:0;
  const crossVy=targetDist?clamp(((mate?1.60:1.30)+9*travel*travel)/Math.max(.2,travel),4.5,14):9+4*charge;
  markOffside(s,p,['throwIn','corner','goalKick'].includes(restart));q.steals.clear();f.setPiece=null;b.throws804=null;
  Object.assign(b,{owner:-1,sender:p.id,meyPassReceiver:null,lastTouch804:p.id,x:p.x,z:p.z,vx:Math.cos(a)*speed,vz:Math.sin(a)*speed,y:.51,vy:high?crossVy:0,air803:high,lock:.15});if(restart==='throwIn'){b.y=1.8;p.casting=.48;p.footballThrowAt911=s.t;}A.matchFootballRelease920?.(s,p,mate?'pass':'shot',mate);p.footballCharge803=0;p.cd=.32;p.passBlock=true;A.audioEvent803?.(s,'kick',p,{variant:high?'cross':mate?'pass':'shot'});A.fx(s,p,mate?'#3affbd':'#ffdc46');return true;
 };
 // Only a genuine attack animation/dispatch creates a tackle token. Each
 // emitted projectile/drop shares that token, even if it has a fresh ticket.
 // Passive status ticks, terrain, trap pulses and untagged zone damage cannot
 // generate another tackle merely by waiting or repeatedly applying HP loss.
 function beginAttack(s,p){const m=privateFor(s),prev=m.actions.get(p);if(prev)return null;const action={serial:++m.attackSerial,shot:p.shotIndex||0,cast:p.casts||0,seq:s.seq};m.actions.set(p,action);return action;}
 function endAttack(s,p,action){if(!action)return;const m=privateFor(s);if((p.shotIndex||0)!==action.shot||(p.casts||0)!==action.cast){for(const list of [s.shots,s.drops])for(const obj of list)if(obj.owner===p.id&&obj.id>action.seq&&obj.ticket&&typeof obj.ticket==='object')m.attackTickets.set(obj.ticket,action.serial);}m.actions.delete(p);}
 A.footballBeginAction804=(s,p)=>mode(s)?beginAttack(s,p):null;
 A.footballEndAction804=(s,p,q)=>{if(mode(s))endAttack(s,p,q);};
 const oldFire=A.fireBasic;A.fireBasic=(s,p,u)=>{if(!mode(s))return oldFire(s,p,u);const q=beginAttack(s,p);try{return oldFire(s,p,u);}finally{endAttack(s,p,q);}};
 // Called from raw hit AFTER resistance/shields/armor, BEFORE HP/KO changes.
 // Return false to suppress a lethal tackle and award a legal free kick.
 A.footballRecover911=(s,v)=>{
  if(!v.footballKnock911)return false;
  delete v.footballKnock911;v.hp=v.max;v.stun=0;v.spawnShield=0;v.rest=0;v.walk=false;return true;
 };
 A.footballKnock911=(s,v,k)=>{
  if(v.footballKnock911)return false;
  const hp=v.hp;
  if(v.dedeSpecter909)A.dedeReturn909(s,v);
  if(v.fantomPossession)A.fantomRelease(s,v);
  v.footballKnock911={until:s.t+2,x:v.x,z:v.z};
  // Keep the same actor, position, role, ammo and stats: no respawn.
  Object.assign(v,{hp:1,stun:2,spawnShield:2,shield:0,rest:2.1,dash:0,rush:0,flight:0,sinalFlight:null,jumpAt:null,vx:0,vz:0,walk:false,poison:0,burn:0,guard:0,casting:0,footballDribble911:null,queued:null,footballCharge803:0,carrying:false});
  A.footballDropOnKO804(s,v);
  if(k&&k.team!==v.team){k.damage+=hp;k.kills++;v.deaths++;A.onDamage(s,v,k,hp);A.onKO(s,v,k);}
  A.fx(s,v,'#ffd676',2);return false;
 };
 A.footballDamage804=(s,v,k,damage,ticket)=>{
  if(!mode(s))return true;const f=s.defFootball804;if(!f||f.phase!=='play')return false;
  if(!s.players.includes(v)||!Number.isFinite(damage)||damage<=0)return true;
  if(v.footballKnock911)return false;
  const attacker=k&&s.players.find(p=>p.id===k.id&&p.team!==v.team);
  if(damage>=v.hp){
   // Only the two painted penalty areas protect a player from lethal damage.
   // Everywhere else, the native KO path handles death, stats and 3s respawn.
   const inside=Math.abs(v.x)>=W-16.5&&Math.abs(v.z)<=20.16;
   if(!inside||!attacker)return A.footballKnock911(s,v,attacker);
   // The victim's attacking direction identifies the offender's own box.
   // An attacking foul in the opposite box awards a defensive free kick.
   const d=sign(s,v.team),pen=v.x*d>=W-16.5;
   if(!pen)return A.footballKnock911(s,v,attacker);
   if(attacker){A.matchFootballFoul920?.(s,attacker);f.foulTaker900=v.id;A.footballRestart804(s,'penalty',v.team,d*(W-11),0,1.3);f.foul={by:attacker.id,victim:v.id,at:s.t,penalty:true};}
   // Avoid another immediate stoppage on the identical near-zero HP victim.
   // Clear the lethal status and protect the recovery after play resumes.
   v.hp=Math.max(v.hp,Math.ceil(v.max*.60));v.poison=0;v.burn=0;v.burnDps=0;v.poisoner=null;v.burner=null;v.snBlackFire=false;v.rest=0;v.spawnShield=Math.max(v.spawnShield||0,1.8);
   return false;
  }

  return true;
 };
 // Fantom can keep his visual/power identity but cannot bypass 3-hit ball steals.
 const oldValid=A.fantomValidTarget;A.fantomValidTarget=(s,p,v)=>!(mode(s)&&s.ball.owner===v?.id)&&oldValid(s,p,v);
 const oldRelease=A.fantomRelease;A.fantomRelease=(s,p,...args)=>{const carrying=mode(s)&&s.ball.owner===p.id&&!p.dead;const value=oldRelease(s,p,...args);if(carrying&&!p.dead)Object.assign(s.ball,{owner:p.id,x:p.x,z:p.z,y:.51,vx:0,vz:0,vy:0,air803:false,lock:0});return value;};
 A.footballDropOnKO804=(s,p)=>{const b=s.ball;if(!mode(s)||b.owner!==p.id)return;A.matchFootballReset920?.(s);Object.assign(b,{owner:-1,sender:p.id,lastTouch804:p.id,x:p.x,z:p.z,y:.51,vx:0,vz:0,vy:0,air803:false,lock:.10,throws804:null});const mem=privateFor(s);mem.steals.clear();mem.offside=null;};
 function capture(s,force=false){const mem=privateFor(s);if(!force&&s.t-mem.lastFrame<1/12)return;mem.lastFrame=s.t;const n=v=>Math.round((Number(v)||0)*100)/100;
  mem.frames.push({t:n(s.t),ball:{x:n(s.ball.x),y:n(s.ball.y||.51),z:n(s.ball.z)},players:s.players.map(p=>({id:p.id,x:n(p.x),z:n(p.z),angle:n(p.angle),walk:!!p.walk,jumpAt:p.jumpAt==null?null:n(p.jumpAt),hero:p.hero,skin:p.skin,dead:p.dead||0,bag:p.bag||0}))});
  while(mem.frames.length>38||mem.frames.length>1&&s.t-mem.frames[0].t>3.1)mem.frames.shift();
 }
 function goal(s,team,side){const f=s.defFootball804;capture(s,true);const mem=privateFor(s);const last=s.players.find(p=>p.id===s.ball.lastTouch804);A.matchFootballGoal920?.(s,last,team);s.score[team]++;if(last?.team===team)A.credit611(last);f.replay={id:++f.serial,team,side,startedAt:s.t+1,until:s.t+4.5,frames:mem.frames.slice()};f.phase='replay';f.until=s.t+4.5;f.notice='goal';f.noticeUntil=f.until;f.kickoff=1-team;clearCombat(s);A.audioEvent803?.(s,'goal',last||keeper(s,team),{x:s.ball.x,z:s.ball.z});}
 function stepBall(s,dt){const f=s.defFootball804,b=s.ball,q=privateFor(s);let owner=s.players.find(p=>p.id===b.owner&&!p.footballKnock911&&!p.dedeSpecter909&&!p.dead&&!p.bench);
  if(owner){Object.assign(b,{x:owner.x,z:owner.z,y:.51,vy:0,vx:0,vz:0,air803:false});return;}
  if(b.owner!==-1){b.owner=-1;q.steals.clear();}b.lock=(b.lock||0)-dt;
  const from={x:b.x,z:b.z,y:b.y||.51};b.x+=b.vx*dt;b.z+=b.vz*dt;
  if(b.air803){b.y=(b.y||.51)+(b.vy||0)*dt;b.vy=(b.vy||0)-18*dt;if(b.y<=.51){b.y=.51;b.vy=0;b.air803=false;}}
  const drag=b.air803?.45:1.03;b.vx*=Math.max(0,1-dt*drag);b.vz*=Math.max(0,1-dt*drag);
  // The actual keeper may intercept the airborne ball if in reach, using
  // the same jump timing as a normal Xunk (never a scripted guaranteed save).
  if(b.lock<=0){const candidates=s.players.filter(p=>!p.voidPhase&&alive(p)&&!(p.id===b.sender&&b.meyPassReceiver!==p.id&&b.lock>-.30)&&A.dist(p,b)<(p.footballRole804==='GK'?1.25:1.08)&&b.y<=(p.footballRole804==='GK'?1.30:1.0)+A.lift(s,p)*1.25).sort((a,c)=>A.dist(a,b)-A.dist(c,b)||a.id-c.id);
   const p=candidates[0];if(p){
   if(rejectOffside(s,p))return;
   const gk=p.footballRole804==='GK',dir=sign(s,p.team),incoming=Math.hypot(b.vx,b.vz),edge=A.dist(p,b),rival=s.players.find(v=>v.id===b.lastTouch804&&v.team!==p.team);
   if(gk&&rival&&dir*b.vx<0&&incoming>25&&edge>.78&&Math.abs(p.x)>W-8){
    // A difficult, fast shot on the edge of reach may be parried rather than caught.
    A.matchFootballTouch920?.(s,p,true);const side=-dir,wing=Math.sign(b.z-p.z)||Math.sign(b.z)||1;Object.assign(b,{owner:-1,sender:p.id,lastTouch804:p.id,vx:side*Math.max(12,incoming*.53),vz:wing*Math.max(12,incoming*.68),vy:Math.max(2,b.vy||0),air803:true,lock:.23});f.keeperSave={id:p.id,at:s.t,jump:A.lift(s,p)>0.1,parry:true};A.fx(s,p,'#b3f6ff',1.2);return;
   }
   q.offside=null;b.throws804=null;possess(s,p);if(gk)f.keeperSave={id:p.id,at:s.t,jump:A.lift(s,p)>0.1};return;}}
  const crossX=Math.abs(b.x)>W+.1,crossZ=Math.abs(b.z)>H+.1,tx=crossX?Math.abs((Math.sign(b.x)*W-from.x)/(b.x-from.x||1)):Infinity,tz=crossZ?Math.abs((Math.sign(b.z)*H-from.z)/(b.z-from.z||1)):Infinity;if(crossX&&tx<=tz){const side=Math.sign(b.x)||1,frac=clamp((side*W-from.x)/(b.x-from.x||1),0,1),z=from.z+(b.z-from.z)*frac,y=from.y+(b.y-from.y)*frac,scoring=sign(s,0)===side?0:1;
   if(Math.abs(z)+.22<MOUTH&&y+.22<BAR){goal(s,scoring,side);return;}A.matchFootballOff920?.(s,side);
   if(Math.abs(Math.abs(z)-MOUTH)<.22&&y<=BAR+.22||Math.abs(y-BAR)<.22&&Math.abs(z)<=MOUTH+.22){b.x=side*(W-.25);b.vx*=-.68;b.vz*=.8;b.vy*=.65;return;}
   const last=s.players.find(p=>p.id===b.lastTouch804),defending=1-scoring;
   if(last?.team===defending)A.footballRestart804(s,'corner',scoring,side*(W-.55),Math.sign(z||1)*(H-.55),.85);
   else A.footballRestart804(s,'goalKick',defending,side*(W-5.5),clamp(z,-8,8),.85);return;}
  if(Math.abs(b.z)>H+.1){A.matchFootballOff920?.(s);const side=Math.sign(b.z)||1,frac=clamp((side*H-from.z)/(b.z-from.z||1),0,1),x=from.x+(b.x-from.x)*frac,last=s.players.find(p=>p.id===b.lastTouch804);A.footballRestart804(s,'throwIn',last?1-last.team:0,clamp(x,-W+.6,W-.6),side*(H-.55),.75);return;}
 }
 function nextPeriod(s){const f=s.defFootball804;if(f.period===2&&s.score[0]!==s.score[1]||f.period===4&&s.score[0]!==s.score[1]){s.winner=+(s.score[1]>s.score[0]);return;}
  if(f.period===4){f.phase='penalties';f.side=1;clearCombat(s);A.startPenalties(s);return;}
  f.phase='interval';f.until=s.t+3;f.notice='interval';f.noticeUntil=f.until;f.period++;f.side*=-1;s.left=f.period<=2?300:150;s.footballPhase=f.period>2?'extra':'regular';clearCombat(s);clearBall(s);}
 const oldGoals=A.newGoals;A.newGoals=(s,dt)=>{if(!mode(s))return oldGoals(s,dt);const f=s.defFootball804;if(f.phase!=='play')return;capture(s);stepBall(s,dt);if(f.phase==='play'&&s.left<=1e-7&&!s.practice)nextPeriod(s);};
 const oldStep=A.step;A.step=(s,inputs,dt)=>{
  if(!mode(s)||s.penalties||s.winner!==null)return oldStep(s,inputs,dt);
  const f=s.defFootball804;if(!f)return oldStep(s,inputs,dt);
  if(f.phase==='replay'||f.phase==='interval'||f.phase==='restart'){
   s.t+=dt;s.fx=s.fx.filter(q=>(q.time-=dt)>0);if(s.audio803?.length)s.audio803=s.audio803.filter(q=>s.t-q.t<.85);
   if(f.phase==='replay'&&s.t>=f.until){f.replay=null;privateFor(s).frames=[];if(s.left<=1e-7&&!s.practice)nextPeriod(s);else A.footballRestart804(s,'kickoff',f.kickoff,0,0);}
   else if(f.phase==='interval'&&s.t>=f.until)A.footballRestart804(s,'kickoff',(f.period-1)%2,0,0);
   else if(f.phase==='restart'&&s.t>=f.restart.until){clearCombat(s);if(f.restart.type==='penalty'){A.footballSinglePenalty900(s,f.restart);return;}const p=s.players.find(p=>p.id===f.restart.taker);f.phase='play';f.setPiece=f.restart;f.restart=null;if(p)possess(s,p);}
   return;
  }
  if(!s.practice){s.left=Math.max(0,s.left-dt);f.clock+=dt;}
  for(const p of s.players)if(p.footballKnock911){
   const q=p.footballKnock911;if(s.t+dt>=q.until-1e-8)A.footballRecover911(s,p);
   else Object.assign(p,{x:q.x,z:q.z,stun:Math.max(p.stun,q.until-s.t),spawnShield:Math.max(p.spawnShield,q.until-s.t),walk:false,vx:0,vz:0});
  }
  const result=oldStep(s,inputs,dt);if(s.practice&&f.phase==='play'){capture(s);stepBall(s,dt);}return result;
 };
 // A defensive lethal foul enters the actual existing 3D manual penalty
 // challenge for exactly one kick, preserving the ordinary match clock.
 const singlePenalty900=new WeakMap();
 A.footballSinglePenalty900=(s,restart)=>{
  const f=s.defFootball804,team=restart.team;
  singlePenalty900.set(s,{rows:s.players.map(p=>({id:p.id,x:p.x,z:p.z,angle:p.angle}))});
  f.phase='penalties';f.restart=null;f.setPiece=null;f.notice='penalty';f.noticeUntil=s.t+2.5;
  s.penalties={single804:true,side804:sign(s,team),taker804:restart.taker,score:[0,0],taken:[0,0],team,turn:f.penaltyTurn804||0,history:[[],[]]};A.setupPenalty(s);
 };
 A.footballPenaltyScore900=(s,q)=>{if(!mode(s)||!q.single804||q.scored900)return;q.scored900=true;if(q.goal804){s.score[q.team]++;const c=s.defFootball804.penaltiesConceded908??=[0,0];c[1-q.team]++;const p=s.players[q.shooter];A.audioEvent803?.(s,'goal',p,{x:s.ball.x,z:s.ball.z});}};
 A.footballPenaltyResume900=(s,q)=>{
  if(!mode(s)||!q.single804)return;const f=s.defFootball804,prior=singlePenalty900.get(s);singlePenalty900.delete(s);s.penalties=null;f.foulTaker900=null;f.phase='play';
  for(const row of prior?.rows||[]){const p=s.players[row.id];if(p)Object.assign(p,row,{walk:false,vx:0,vz:0});}
  privateFor(s).frames=[];clearCombat(s);clearBall(s);
  if(q.goal804){A.footballRestart804(s,'kickoff',1-q.team,0,0,.8);return;}
  // A save or wide shot gives the defending keeper a normal live ball. No
  // shootout tally, extra period or extra whistle is created by this penalty.
  const k=s.players[q.keeper]||keeper(s,1-q.team);if(k){if(k.dead)A.spawn(s,k);Object.assign(k,basePos(s,k),{z:0,shield:0});possess(s,k);}f.notice='play';f.noticeUntil=s.t;
 };

 // Role-based 4-3-3, coordinated support and pressing. The motor's existing
 // movement, damage, ball physics, off-screen visibility and foul rules stay untouched.
 const oldThink=A.think;A.think=(s,p)=>{
  if(!mode(s))return oldThink(s,p);
  const f=s.defFootball804,b=s.ball,d=sign(s,p.team),team=s.players.filter(v=>v.team===p.team&&alive(v)),foes=s.players.filter(v=>v.team!==p.team&&alive(v)&&A.canSee(p,v)),owner=s.players.find(v=>v.id===b.owner&&alive(v)),own=owner?.team===p.team,enemy=owner&&owner.team!==p.team,base=basePos(s,p),r=role(p);
  if(f.phase!=='play')return {};
  const point=(x,z)=>({x:clamp(x,-W+.65,W-.65),z:clamp(z,-H+.65,H-.65)}),threat=q=>Math.min(30,...foes.map(v=>A.dist(v,q))),toward=(g,a,extra={})=>{const dx=g.x-p.x,dz=g.z-p.z,len=Math.hypot(dx,dz);return {x:len>.65?dx/len:0,z:len>.65?dz/len:0,a,...extra};};
  // Two forwards make staggered runs through separate lanes during transitions.
  const counter=own&&owner&&d*owner.x<8;
  const runners=counter?team.filter(v=>v!==owner&&role(v)==='FWD'&&d*v.x<W-8).sort((a,c)=>d*(c.x-a.x)||a.id-c.id).slice(0,2):[];
  const runPoint=v=>{const lane=idx(v)===8?0:Math.sign(basePos(s,v).z||1)*8;const z=clamp(v.z*.45+lane*.55,-18,18);return point(v.x+d*clamp((W-4-d*v.x)*.5,6,14),z);};
  const deficit=s.score[1-p.team]-s.score[p.team],urgent=deficit>0&&(s.left<115||f.period>=3||deficit>=2),closing=deficit>=0&&s.left<40,pressCount=urgent?3:2;
  // Predict only from ball velocity that is already visible, never from hidden controls.
  const speed=Math.hypot(b.vx||0,b.vz||0),flight=b.air803?clamp(Math.max(0,((b.vy||0)+Math.sqrt(Math.max(0,(b.vy||0)**2+36*Math.max(0,(b.y||.51)-.51))))/18),0,1.5):0;
  const lead=!owner&&speed>2?clamp(flight||.42,.20,1.15):0,intercept=point(b.x+(b.vx||0)*lead*(1-.19*lead),b.z+(b.vz||0)*lead*(1-.19*lead));
  const pressTarget=owner?{x:owner.x,z:owner.z}:intercept;
  const rush=team.filter(v=>role(v)!=='GK').sort((a,c)=>A.dist(a,pressTarget)-A.dist(c,pressTarget)||a.id-c.id),rank=rush.indexOf(p);
  const segment=(from,q,v)=>{const dx=q.x-from.x,dz=q.z-from.z,l=dx*dx+dz*dz||1,t=clamp(((v.x-from.x)*dx+(v.z-from.z)*dz)/l,0,1);return Math.hypot(v.x-from.x-dx*t,v.z-from.z-dz*t);};
  const gap=(from,q)=>Math.min(10,...foes.map(v=>segment(from,q,v)));
  if(owner===p){
   if(f.setPiece?.type==='throwIn'&&f.setPiece.taker===p.id){const mate=team.filter(v=>v!==p&&A.dist(v,p)<22).sort((a,b)=>A.dist(a,p)-A.dist(b,p))[0];if(mate){p.footballPassTarget805=mate.id;return toward(p,Math.atan2(mate.z-p.z,mate.x-p.x),{pass:true});}return toward(p,Math.atan2(-p.z,0),{fire:true});}
   const goal={x:d*(W+.25),z:0},distance=A.dist(p,goal),pressure=threat(p),def=pressure<4.1;
   const shotAt=from=>{const spots=[-.81*MOUTH,-.52*MOUTH,-.20*MOUTH,.20*MOUTH,.52*MOUTH,.81*MOUTH].map(z=>({x:goal.x,z})),chosen=spots.sort((a,c)=>gap(from,c)-gap(from,a)||Math.abs(a.z)-Math.abs(c.z))[0],range=A.dist(from,chosen),opening=gap(from,chosen);return {chosen,distance:range,opening,value:clamp((32-range)*.60,-12,17)+clamp(opening,0,6)*1.85-Math.abs(from.z)*.14};};
   const ownShot=shotAt(p),shoot=r!=='GK'&&ownShot.distance<31&&Math.abs(p.z)<21&&(ownShot.opening>(ownShot.distance>24?2.0:ownShot.distance>17?1.35:.78)||ownShot.distance<7),strong=shoot&&ownShot.opening>1.6&&ownShot.distance<18&&pressure>1.8;
   if(counter&&pressure>1.5){
    const options=runners.filter(v=>!offsideAt(s,p,v)).map(v=>{const q=runPoint(v),distance=A.dist(p,v),lead=point(v.x+d*Math.min(6,Math.max(2,d*(q.x-v.x))),v.z+(q.z-v.z)*.35);return {v,lead,distance,lane:gap(p,lead),space:threat(lead)};}).filter(o=>o.distance>7&&o.distance<29&&d*(o.v.x-p.x)>6&&o.lane>1.2&&o.space>2.1).sort((a,c)=>c.space+c.lane-a.space-a.lane);
    const best=options[0];if(best){p.footballPassTarget805=best.v.id;p.footballThrough911={id:best.v.id,point:best.lead};p.footballBotShot911=null;p.footballBotCross804=null;p.footballCharge803=0;return toward(p,Math.atan2(best.lead.z-p.z,best.lead.x-p.x),{pass:true});}
   }
   const candidates=team.filter(v=>v!==p&&(f.setPiece?.taker===p.id||!offsideAt(s,p,v))&&A.dist(v,p)>2.5&&A.dist(v,p)<30.5&&threat(v)>1.9);
   const wide=Math.abs(p.z)>13&&d*p.x>8;
   const ranked=candidates.map(v=>{const advance=(v.x-p.x)*d,space=threat(v),lane=gap(p,v),next=shotAt(v),gain=next.value-ownShot.value,dist=A.dist(p,v),back=v.id===p.footballLastPasser805&&s.t-(p.footballReceived805||0)<3.0,central=Math.abs(p.z)-Math.abs(v.z);
    // A wing cross has time to land towards the centre while a short chip
    // would overshoot. Ground passes use truly open lanes.
    const air=dist>=14&&dist<=30.5&&((wide&&central>6&&d*v.x>14&&advance>-4)||r==='GK'&&dist>13);
    const score=advance*.54+(space-pressure)*.87+clamp(gain,-10,15)*.79+Math.min(lane,5)*.45-dist*.10+(air?Math.max(0,central)*.12+1.55:0)-(back?7:0)-(role(v)==='GK'&&r!=='GK'?5:0)+(v.bot?0:.7);
    return {v,advance,space,lane,gain,dist,central,air,score};}).filter(o=>(o.lane>.80||o.air&&o.space>3.5)&&o.advance>-9).sort((a,c)=>c.score-a.score||a.v.id-c.v.id);
   const option=ranked[0],mate=option?.v;
   if(p.footballBotShot911){
     const a=p.footballBotShot911.a;
     if(pressure>2.0&&(p.footballCharge803||0)<.70)return toward(p,a,{footballHold:true});
     p.footballBotShot911=null;return toward(p,a,{fire:true});
   }
   const shootCommand=(a)=>{if(ownShot.distance>=16&&ownShot.distance<=31&&ownShot.opening>1.35&&pressure>2.7){p.footballBotShot911={a};return toward(p,a,{footballHold:true});}return toward(p,a,{fire:true});};
   if(p.footballBotCross804){const target=candidates.find(v=>v.id===p.footballBotCross804.target&&A.dist(p,v)>12&&threat(v)>1.7);if(target){const a=Math.atan2(target.z-p.z,target.x-p.x);p.footballPassTarget805=target.id;if((p.footballCharge803||0)<.46&&!def)return toward(p,a,{footballHold:true});if((p.footballCharge803||0)>=.38){p.footballBotCross804=null;return toward(p,a,{pass:true});}}p.footballBotCross804=null;p.footballCharge803=0;}
   const pass=mate&&(r==='GK'||(!strong&&(option.score>1.0&&(option.advance>1.3||option.gain>1.0||option.space-pressure>1.8||option.air)||def&&option.score>-.8))||(strong&&option.gain>5.5&&option.space>4.5&&option.lane>1.5));
   // A genuinely open long shot is valuable in a comeback or a clear lane:
   // do not circulate the ball forever instead of actually attempting a goal.
   const preferShot=shoot&&(!pass||strong&&option.gain<5.5||ownShot.distance>21&&ownShot.opening>2.7&&(!option||option.gain<3.2)&&(urgent||closing||pressure<4)||ownShot.distance<10&&ownShot.opening>1.3&&(!option||option.gain<5));
   if(preferShot){p.footballPassTarget805=null;const miss=Math.random()<.12?(Math.random()-.5)*4.5:(Math.random()-.5)*.65;return shootCommand(Math.atan2(ownShot.chosen.z+miss-p.z,goal.x-p.x));}
   if(pass){const a=Math.atan2(mate.z-p.z,mate.x-p.x);p.footballPassTarget805=mate.id;if(option.air&&!def){p.footballBotCross804={target:mate.id};return toward(p,a,{footballHold:true});}return toward(p,a,{pass:true});}
   p.footballPassTarget805=null;
   if(shoot){const miss=(Math.random()-.5)*(ownShot.distance>22?1.15:.7);return shootCommand(Math.atan2(ownShot.chosen.z+miss-p.z,goal.x-p.x));}
   const wing=(idx(p)===7||idx(p)===9),idealZ=wing&&d*p.x<24?Math.sign(p.z||base.z)*20:p.z*.70,step=urgent?9:7.5,choices=[idealZ,p.z,p.z-5,p.z+5,p.z*.5].map(z=>point(p.x+d*step,z));
   const merit=q=>threat(q)*.87+gap(p,q)*.53-Math.abs(q.z-idealZ)*.14+(d*q.x)*.28+(shotAt(q).value*.32);
   const g=choices.sort((a,c)=>merit(c)-merit(a))[0];return toward(g,Math.atan2(g.z-p.z,g.x-p.x));}

  p.footballBotCross804=null;p.footballBotShot911=null;p.footballThrough911=null;
  // Keeper movement and real airborne interception are unchanged.
  if(r==='GK'){const gx=-d*(W-1.3),z=clamp(b.z*.35,-3.1,3.1),g=point(gx,z),dist=A.dist(p,b),coming=b.owner<0&&d*b.vx<0&&Math.abs(b.x-gx)<14;
   if(coming){const time=clamp((gx-b.x)/(b.vx||1),0,.5);g.z=clamp(b.z+b.vz*time,-3.4,3.4);}
   const jump=coming&&dist<7&&b.y+Math.max(0,b.vy)*.16>1.2;return toward(g,Math.atan2(b.z-p.z,b.x-p.x),{jump});}
  let g=point(base.x+clamp(b.x*.38,-20,20)+(own?d*(urgent?8:5):urgent?d*3:0),base.z*.89+clamp(b.z*.14,-5,5));
  if(own&&owner&&runners.includes(p)){
   const q=runPoint(p);q.x=d*Math.min(d*q.x,Math.max(d*p.x,offsideLine(s,p.team)-.5));return toward(q,Math.atan2(q.z-p.z,q.x-p.x),{sprint:true});
  }
  if(own&&owner){
   // Two or three short outlets, with each player's assigned lane retained.
   // Others move in the 4-3-3 structure, keeping defenders behind the ball.
   const supporters=team.filter(v=>v!==owner&&role(v)!=='GK'&&role(v)!=='DEF').sort((a,c)=>A.dist(a,owner)-A.dist(c,owner)||a.id-c.id),srank=supporters.indexOf(p),wideRole=idx(p)===7||idx(p)===9;
   if(srank>=0&&srank<(urgent?4:3)){const side=base.z===0?(p.id%4===0?-1:1):Math.sign(base.z),step=srank===2?3:8+srank*3,z=owner.z+side*(srank===2?9:6+srank*4);g=point(owner.x+d*(step+(urgent?3:0)),wideRole?clamp(z,-29,29):z);}
   else if(r==='FWD'){g=point(Math.max(-W+.65,Math.min(W-.65,d*Math.max(d*g.x,d*owner.x+10))),g.z);}
   if(r==='DEF'&&d*g.x>d*owner.x-7)g.x=clamp(owner.x-d*7,-W+.65,W-.65);
   // Move a short distance to make the receiving lane visibly free.
   const options=[g,point(g.x,g.z-4),point(g.x,g.z+4),point(g.x+d*3,g.z)];
   const merit=q=>Math.min(threat(q),9)*.65+Math.min(gap(owner,q),5)*.8-A.dist(g,q)*.24;g=options.sort((a,c)=>merit(c)-merit(a))[0];
  }else if(rank>=0&&rank<pressCount){g=point(pressTarget.x+(rank?d*(rank===1?-1.8:2):0),pressTarget.z+(rank?(rank===1?-1:1)*2.2:0));}
  else if(enemy&&r==='DEF'){
   // Cut the dangerous passing lane before the goalkeeper. Keep different
   // defenders in different zones instead of sending the entire team at the ball.
   const goalX=-d*(W-3),x=clamp(owner.x-d*9,-W+3,W-3),w=Math.sign(base.z||1);g=point(d*Math.min(d*x,d*g.x+4),clamp(owner.z*.32+base.z*.68,-27,27));if(d*g.x<d*goalX)g.x=goalX;
  }
  const target=enemy&&A.canSee(p,owner)&&rank<pressCount?owner:!own&&foes.filter(v=>A.dist(v,p)<Math.min(A.heroes[p.hero].range,6)&&A.dist(v,b)<8&&A.clear(s,p,v)).sort((a,c)=>A.dist(a,p)-A.dist(c,p)||a.id-c.id)[0];
  const dist=target?A.dist(p,target):Infinity,h=A.heroes[p.hero],inside=target&&Math.abs(target.x)>=W-16.5&&Math.abs(target.z)<=20.16;
  // Previous bots refused the finishing blow everywhere; only the painted
  // areas protect players from a lethal blow in the actual rules.
  const cautious=(f.penaltiesConceded908?.[p.team]||0)>0,risk=target&&Math.abs(target.x)>=W-18&&Math.abs(target.z)<=22;
  if(cautious&&risk&&enemy&&target===owner&&rank>=0&&rank<pressCount){g=point(target.x-d*(rank?2.2:1.4),target.z+(rank?2.0:0));}
  const fire=!!target&&dist<h.range-.25&&A.clear(s,p,target)&&!own&&(!inside||target.hp>Math.max(100,h.damage||0))&&!(cautious&&risk);
  return toward(g,target?Math.atan2(target.z-p.z,target.x-p.x):Math.atan2(b.z-p.z,b.x-p.x),{fire,botAimTarget:fire?target.id:null,distance:dist<50?dist:8,sprint:r!=='GK'&&(!own&&rank>=0&&rank<pressCount||own&&A.dist(p,g)>5),special:false});
 };
})();
