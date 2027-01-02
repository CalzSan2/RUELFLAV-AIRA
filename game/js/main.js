'use strict'
const keys=new Set(),pointer={x:innerWidth*.8,y:innerHeight*.5,fire:false}
let quickTap=false,superPressTime=null,superTap=false;
let fireEpoch906=Date.now()*1000+Math.floor(Math.random()*1000),fireSeq906=0,firePending906=0,fireCount906=0;
function markAttack906(){firePending906=Math.min(3,firePending906+1);}

const superHoldMs=160;
let dribbleTap911=false;
let dodgeTap=false,wakeTap=false,gearTap=false,ultraTap=false,passClick=false,selectedForm=0,clicked=false,cast=false
let previous=performance.now(),acc=0,lastSound=0,lastUlt=0
// Duo/trio spectator camera: retain the player's true myId and follow a
// living teammate using the regular match lens. Selection is an ID only,
// sent in normal authenticated input; the server validates team and life.
const survivalWatch917={active:false,target:null,last:null,
 applies(s,p){return !!s&&[7,8].includes(s.mode)&&!!p?.dead&&!room?.watch&&!room?.bench&&!s.spectatorLocal;},
 reset(){this.active=false;this.target=null;this.last=null;},
 tick(s,p,next=false){
   if(!this.applies(s,p)){
     if(this.active){this.reset();clearInput();topoClear();if(p)chase3.reset(p);}
     return p;
   }
   const living=A.teamAlive917(s,p.team).sort((a,b)=>a.id-b.id);
   const first=!this.active;this.active=true;
   if(first){clearInput();topoClear();if(document.pointerLockElement===el('hud'))document.exitPointerLock?.();}
   // A wipe freezes the last ally camera; never switch to an opposing Xunk.
   if(!living.length){if(!this.last)this.last={...p};return this.last;}
   const old=this.target,idx=living.findIndex(v=>v.id===old);
   const select=next?living[(idx+1)%living.length]:living[idx]||living.find(v=>v.id===p.respawnAnchor917)||living[0];
   this.target=select.id;this.last={...select};
   if(first||old!==select.id)chase3.reset(select);
   return select;
 },
 view(s,p){return this.active?(A.teamAlive917(s,p.team).find(v=>v.id===this.target)||this.last||p):p;}
};
// Camera only: keep the actual dead player's authoritative position untouched.
const spectatorFree={active:false,prior:true,x:0,z:0,drag:null,
 reset(){if(this.active)aerial671=this.prior;this.active=false;this.drag=null;},
 tick(s,p,dt){
  if(!A.freeSpectate(s,p)||survivalWatch917.applies(s,p)||room?.watch||s.spectatorLocal){if(this.active){this.reset();clearInput();topoClear();chase3.reset(p);}return;}
  if(!this.active){this.active=true;this.prior=aerial671;aerial671=true;this.x=p.x;this.z=p.z;this.drag=null;clearInput();topoClear();if(document.pointerLockElement===el('hud'))document.exitPointerLock();}
  const k=settings.keys,dx=+(keys.has(k.right)||keys.has('ARROWRIGHT'))-(keys.has(k.left)||keys.has('ARROWLEFT')),dz=+(keys.has(k.down)||keys.has('ARROWDOWN'))-(keys.has(k.up)||keys.has('ARROWUP'));
  Object.assign(this,A.spectatePan(s,this,dx,dz,dt));
 },pose(p){return {...p,x:this.x,z:this.z}},
 begin(e){if(!this.active)return;this.drag={id:e.pointerId,x:e.clientX,y:e.clientY};try{el('hud').setPointerCapture(e.pointerId)}catch{}},
 move(e){const d=this.drag;if(!this.active||!d||d.id!==e.pointerId)return;this.x=A.clamp(this.x-(e.clientX-d.x)/Math.max(floorScale,1),-activeGame.W,activeGame.W);this.z=A.clamp(this.z-(e.clientY-d.y)/Math.max(floorScale*tilt,1),-activeGame.H,activeGame.H);d.x=e.clientX;d.y=e.clientY;},
 end(e){if(this.drag?.id===e.pointerId)this.drag=null}
};
function cameraMove902(x,z){
 if(!firstPerson902())return {x,z};
 const a=chase3.yaw,c=Math.cos(a),s=Math.sin(a);
 return {x:-z*c-x*s,z:-z*s+x*c};
}
function input(){
 if(activeGame.spectatorLocal||room?.watch)return {};
 if(activeGame.penalties)return penalty61.command(activeGame)
 const k=settings.keys,down=n=>keys.has(k[n])
 const actual=activeGame.players.find(p=>p.id===myId);
 if(survivalWatch917.applies(activeGame,actual)){survivalWatch917.tick(activeGame,actual);return {x:0,z:0,a:actual.angle,distance:0,spectateAlly917:survivalWatch917.target??undefined};}
 if(A.freeSpectate(activeGame,actual)&&!room?.watch)return {x:0,z:0,a:actual.angle,distance:0};
 const me=room?.live&&(room.dedicated||!room.host)&&!room.watch&&motion?.local?{...actual,x:motion.local.x,z:motion.local.z}:actual;
 const basketballHolder=activeGame.mode===22&&activeGame.ball.owner===me.id;
 const superAiming=typeof superPressTime!=='undefined'&&superPressTime!==null&&performance.now()-superPressTime>=160;
 const autoSuper=cast&&typeof superTap!=='undefined'&&superTap;
 const groundAim=basketballHolder||(cast||superAiming?A.aimGround(me,true):A.aimGround(me,false));
 let target=Math.atan2((pointer.y-innerHeight/2+(groundAim?0:floorScale*.32*(stadium907(activeGame)?Math.sqrt(1-tilt*tilt)/Math.sqrt(1-overheadTilt907*overheadTilt907):1)))/tilt-(me.z-viewCenter.z)*floorScale,pointer.x-innerWidth/2-(me.x-viewCenter.x)*floorScale)
 
 let distance=Math.hypot(pointer.x-innerWidth/2-(me.x-viewCenter.x)*floorScale,(pointer.y-innerHeight/2)/tilt-(me.z-viewCenter.z)*floorScale)/floorScale
 const fps=firstPerson902();
 if(fps){target=chase3.yaw;distance=chase3.range(groundAim);}
 const footballHolder=[2,25].includes(activeGame.mode)&&activeGame.ball.owner===me.id;
 const footballHold=footballHolder&&(pointer.fire||down('quickAttack')||down('pass'));
 const contextPass=quickTap&&(([2,22,25].includes(activeGame.mode))&&activeGame.ball.owner===me.id||activeGame.mode===23&&A.volleyReach(activeGame,me))
 if(quickTap&&!contextPass&&(!A.sportsMode(activeGame.mode)||activeGame.mode===22&&!basketballHolder||activeGame.mode===23&&activeGame.ball.owner!==me.id&&!A.volleyReach(activeGame,me))){
   const q=A.quickTarget920(activeGame,me,groundAim);
   if(q){target=Math.atan2(q.z-me.z,q.x-me.x);distance=A.dist(q,me)}
 }
 if(autoSuper){const q=A.superAutoAim(activeGame,me);target=q.a;distance=q.distance;}
 const turn=Math.atan2(Math.sin(target-me.angle),Math.cos(target-me.angle));
 const action=footballHold||quickTap||pointer.fire||clicked||cast||down('special')||passClick||down('pass')
 const aimAngle=action||fps?target:me.angle+turn*Math.min(1,settings.sensitivity*.63)
 const move=cameraMove902(+down('right')-down('left'),+down('down')-down('up'))
 // Input-local audio works for offline, host, dedicated and P2P (no bot spam).
 combatAudio803.dryAttempt(activeGame,actual,!footballHold&&!superAiming&&!cast&&!contextPass&&(quickTap||clicked||down('quickAttack')));
 const fire=!footballHold&&!superAiming&&(quickTap&&!contextPass||clicked);
 if(firePending906){if(fire&&!cast&&activeGame.ball.owner!==me.id){fireCount906=firePending906;fireSeq906+=firePending906;}else fireCount906=0;firePending906=0;}
 return {fireEpoch906,fireSeq906,fireCount906:fire?fireCount906:0,jump:false,dodge:dodgeTap,sprint:activeGame.mode===25&&(down("dodge")||keys.has("SHIFT")),dribble:activeGame.mode===25&&dribbleTap911,wake:wakeTap,gear:gearTap||down("gear"),pass:!footballHold&&(contextPass||passClick||!footballHolder&&down('pass')),footballHold,form:selectedForm,distance,x:move.x,z:move.z,a:Math.atan2(Math.sin(aimAngle),Math.cos(aimAngle)),aiming:pointer.fire&&!superAiming,superAiming,superAuto:autoSuper,fire,special:cast,mood:down('mood')}
}
let touchAim709=null,swallowBind709=false,footballPass709=null,lookTouch902=null;
function clearInput(){dribbleTap911=false;firePending906=0;fireCount906=0;lookTouch902=null;footballPass709=null;superPressTime=null;superTap=false;keys.clear();view66.clear();touchAim709=null;pointer.fire=false;quickTap=false;dodgeTap=wakeTap=gearTap=ultraTap=passClick=clicked=cast=false;}
function controlCapture709(){return !!binding&&page==='settings'&&filters58.settings===2;}
function commitBinding709(token){
 if(!controlCapture709())return false;
 const result=swapControl709(settings.keys,binding,token);
 if(!result)return false;
 clearInput();binding='';settings.keys=result.keys;A.save('options',settings);options();
 toast(result.other?'Controles trocados e salvos':'Controle salvo');return true;
}
// Abandonment: store only what the normal defeat accounting needs. The
// journal is armed at match start, so even a killed WebView can recover it.
// It is NOT a match result for anyone else; only our own profile is affected.
const abandon916={entry:null,last:0,release:null,exited:false};
const abandonLease920=12000,abandonProbePrefix920='aira-abandon-probe920:';
const abandonPrefix916=()=> 'aira-abandon916:'+encodeURIComponent(window.localAira?'local:'+profile.accountId:window.airaCloud.accountKey||'local:'+profile.accountId)+':';
const abandonId916=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
const abandonCopy916=o=>JSON.parse(JSON.stringify(o));
function abandonCandidate916(g,id){
 if(!g||g.winner!=null||g.practice||g.teamPractice||g.spectatorLocal||g.school60||g.labTraining||g.labObserve6812||g.penaltyPractice||g.story!=null||room?.watch||room?.bench||g.forfeit909)return null;
 const me=g.players.find(p=>p.id===id),winner=g.players.find(p=>p.team!==me?.team&&!p.bench)?.team;
 return me&&!me.bot&&!me.bench&&Number.isInteger(winner)?{me,winner}:null;
}
function abandonResult916(g,me,winner){
 const result={...g,winner,forfeit909:true};
 if(result.series&&result.ranked){const score=[...result.series.score];score[winner]=2;result.series={...result.series,score};}
 if(result.tournament907){result.score=[0,0];result.score[winner]=1;}
 return result;
}
function abandonSnapshot916(g,id,who){
 const base={mode:g.mode,map:g.map,day:g.day,t:g.t,winner:null,ranked:!!g.ranked,series:g.series,ecos:g.ecos,sinalMatchId:g.sinalMatchId,tournament907:g.tournament907,score:g.score,rapid:g.rapid,power:g.power,noSuper:g.noSuper,robotPaid:g.robotPaid,wave:g.wave};
 base.players=g.players.map(p=>p.id===id?Object.fromEntries(['id','hero','team','bot','bench','kills','deaths','damage','healing','casts','place','eliminatedAt','objective611','robotEarned'].map(k=>[k,p[k]])):{id:p.id,team:p.team,bot:p.bot,bench:p.bench});
 const me=base.players.find(p=>p.id===id);me.kills??=0;me.deaths??=0;
 return abandonCopy916(abandonResult916(base,me,who.winner));
}
function abandonStore916(e){try{localStorage.setItem(abandonPrefix916()+e.id,JSON.stringify(e));return true}catch{return false}}
function abandonRead920(id){try{return JSON.parse(localStorage.getItem(abandonPrefix916()+id)||'null')}catch{return null}}
// Older WebViews can lack Web Locks. Same-origin storage probes let the
// actual running match veto a recovery, without treating another open
// lobby or a minimized page as a surrender.
window.addEventListener('storage',event=>{
 if(!event.key?.startsWith(abandonProbePrefix920)||!event.newValue||!abandon916.entry)return;
 try{
   const q=JSON.parse(event.newValue);
   if(q.request===true&&q.match===abandonPrefix916()+abandon916.entry.id&&abandonCandidate916(activeGame,myId)){
     localStorage.setItem(event.key,JSON.stringify({...q,request:false,alive:true}));
     abandonCheckpoint916();
   }
 }catch{}
});
async function abandonProbe920(e){
 const key=abandonProbePrefix920+abandonId916();
 try{
   localStorage.setItem(key,JSON.stringify({request:true,match:abandonPrefix916()+e.id}));
   await new Promise(r=>setTimeout(r,1250));
   return !!JSON.parse(localStorage.getItem(key)||'null')?.alive;
 }catch{return false}finally{try{localStorage.removeItem(key)}catch{}}
}
function abandonRemove916(id){try{localStorage.removeItem(abandonPrefix916()+id)}catch{}}
function abandonRelease916(){abandon916.release?.();abandon916.release=null;abandon916.entry=null;}
function abandonClear916(){if(abandon916.entry)abandonRemove916(abandon916.entry.id);abandonRelease916()}
function abandonArm916(g,id){
 abandonClear916();
 const who=abandonCandidate916(g,id);if(!who)return;
 const e={id:abandonId916(),at:Date.now(),closed:false,player:id,result:abandonSnapshot916(g,id,who)};
 abandon916.entry=e;abandon916.last=e.at;abandonStore916(e);
 // Prevent a concurrently opened client from treating a live match as an
 // abandoned one. The OS/browser releases this lock on process termination.
 if(navigator.locks){
   const held=new Promise(resolve=>{abandon916.release=resolve;});
   navigator.locks.request(abandonPrefix916()+e.id,()=>held).catch(()=>{});
 }
}
function abandonCheckpoint916(closed=false){
 const e=abandon916.entry;if(!e)return;
 if(activeGame?.winner!=null){abandonClear916();return;}
 const who=abandonCandidate916(activeGame,myId);if(!who)return;
 e.at=Date.now();e.closed=closed;e.result=abandonSnapshot916(activeGame,myId,who);abandon916.last=e.at;abandonStore916(e);
}
function abandonJournal916(){
 const records=[];try{const prefix=abandonPrefix916();for(let i=0;i<localStorage.length;i++){
   const k=localStorage.key(i);if(!k?.startsWith(prefix))continue;
   const e=JSON.parse(localStorage.getItem(k));if(e?.id===k.slice(prefix.length)&&/^[0-9a-f]{32}$/.test(e.id)&&Number.isFinite(e.at)&&e.result?.forfeit909)records.push(e);
 }}catch{}return records.sort((a,b)=>a.at-b.at);
}
// Suppress intermediate event saves and commit match loss + rank/mastery +
// receipt together. If cloud sync fails, the journal stays until server ACK.
function abandonCommit916(e,result,me){
 if(profile.forfeitReceipts916?.includes(e.id))return null;
 const next=abandonCopy916(profile),save=A.save;let loot,medal;
 A.save=(key,p)=>{if(key!=='profile')save(key,p)};
 try{loot=A.finish(next,result,me);medal=A.award(next,result,me);}finally{A.save=save;}
 (next.forfeitReceipts916??=[]).push(e.id);
 // Do not prune unmatched pending receipts; this protects retries after an
 // interrupted network write. Old confirmed receipts can remain as compact IDs.
 Object.assign(profile,next);A.save('profile',profile);
 if(window.localAira)window.forfeitAck916?.(window.airaCloud.data.profile);
 return {loot,medal};
}
window.forfeitAck916=(saved)=>{
 const receipts=saved?.forfeitReceipts916;if(!Array.isArray(receipts))return;
 for(const e of abandonJournal916())if(receipts.includes(e.id))abandonRemove916(e.id);
};
window.recoverForfeits916=async()=>{
 let applied=0;
 for(const e of abandonJournal916()){
   const run=()=>{
     if(profile.forfeitReceipts916?.includes(e.id)){
       // Online: only delete after a fresh server profile or actual ACK.
       if(window.localAira||window.airaCloud.confirmedForfeits916?.includes(e.id))abandonRemove916(e.id);
       return;
     }
     const g=e.result,me=g.players?.find(p=>p.id===e.player);
     if(!me||me.bot||me.bench||!Number.isInteger(g.winner)||g.winner===me.team||!A.heroes[me.hero]||!A.maps[g.map]||!A.modes[g.mode])return;
     if(abandonCommit916(e,g,me))applied++;
   };
   const fallback=async()=>{
     if(await abandonProbe920(e))return;
     const latest=abandonRead920(e.id);
     if(!latest)return;
     // A positive closure checkpoint can recover immediately. An abrupt
     // process kill without a lifecycle notification needs the short lease.
     const remaining=latest.at+abandonLease920-Date.now();
     if(latest.closed||remaining<=0){e.result=latest.result;run();}
     else{
       await new Promise(r=>setTimeout(r,Math.max(1000,remaining+50)));
       if(await abandonProbe920(e))return;
       const refreshed=abandonRead920(e.id);
       if(refreshed&&(refreshed.closed||Date.now()-refreshed.at>=abandonLease920)){
         e.result=refreshed.result;run();
       }
     }
   };
   try{
     if(navigator.locks){
       let entered=false;
       try{await navigator.locks.request(abandonPrefix916()+e.id,{ifAvailable:true},lock=>{entered=true;if(lock)run();});}
       catch(error){if(entered)throw error;await fallback();}
     }else await fallback();
   }catch(error){console.warn('Falha ao recuperar abandono AIRA',error);}
 }
 if(applied){home();toast(applied===1?'Partida abandonada • derrota registrada':applied+' abandonos • derrotas registradas');}
};
// Native Alt+F4/WM_CLOSE may emit only beforeunload, not pagehide.
// Record intent synchronously, never block process exit. If navigation is
// cancelled, the held lock plus live probe/heartbeat prevents a defeat.
window.addEventListener('beforeunload',()=>abandonCheckpoint916(true),true);
window.addEventListener('pagehide',()=>{
 abandonCheckpoint916(true);
 const e=abandon916.entry,who=abandonCandidate916(activeGame,myId);
 abandon916.exited=!!e;
 // A best-effort immediate account write on normal closure; the durable
 // entry remains until the server receipt is acknowledged, so a killed
 // process, cancelled request or lost network still recovers exactly once.
 if(e&&who)try{abandonCommit916(e,e.result,e.result.players.find(p=>p.id===e.player));}catch(error){console.warn('Abandono será recuperado na próxima entrada',error);}
 abandonRelease916();
},true);
setInterval(()=>{if(abandon916.entry)abandonCheckpoint916();},3000);
window.addEventListener('pageshow',e=>{if(e.persisted&&abandon916.exited){abandon916.exited=false;if(activeGame)resetGame();window.recoverForfeits916();}});
// F5 explicitly surrenders and shows the existing results screen.
function forfeitGame909(){
 const live=activeGame,who=abandonCandidate916(live,myId);if(!who)return false;
 if(!abandon916.entry)abandonArm916(live,myId);
 abandonCheckpoint916(true);
 const e=abandon916.entry,result=abandonResult916(live,who.me,who.winner);
 if(!e)return false;live.forfeit909=true;
 clearInput();if(room){room.done=true;disconnectRoom();}
 const paid=abandonCommit916(e,result,who.me);
 abandonRelease916();
 if(paid){result.forfeitMedal916=paid.medal;report(result,who.me,paid.loot);}
 toast('Partida abandonada • derrota registrada');
 return true;
}
window.addEventListener('keydown',e=>{
 const key=String(e.key||'').toUpperCase(),closeChord=e.altKey&&key==='F4';
 if(key!=='F5'&&!closeChord)return;
 if(e.repeat){if(activeGame||page==='result')e.preventDefault();return;}
 if(forfeitGame909()){e.preventDefault();e.stopImmediatePropagation();}
},true);
// Capture at window level so remapping a key/mouse press cannot also trigger
// the lobby shortcut, open a settings row, or perform a combat action.
window.addEventListener('keydown',e=>{
 if(!controlCapture709())return;
 e.preventDefault();e.stopImmediatePropagation();
 if(e.key==='Escape'){binding='';options();toast('Alteração cancelada');return;}
 if(!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!e.isComposing&&!commitBinding709(keyToken709(e.key)))toast('Use uma letra, número, Shift, Espaço ou mouse.');
},true);
window.addEventListener('pointerdown',e=>{
 if(swallowBind709)swallowBind709=false;
 if(!controlCapture709()||e.pointerType==='touch'||e.pointerType==='pen')return;
 const token=mouseToken709(e.button);if(!token)return;
 e.preventDefault();e.stopImmediatePropagation();swallowBind709=true;commitBinding709(token);
},true);
for(const type of ['mousedown','mouseup','pointerup','click','auxclick','contextmenu'])window.addEventListener(type,e=>{
 if(swallowBind709&&(e.pointerType!=='touch'&&e.pointerType!=='pen')){e.preventDefault();e.stopImmediatePropagation();}
},true);
window.addEventListener('blur',()=>{swallowBind709=false;clearInput();if(activeGame?.practice&&!paused)pauseGame()});
function controlsActive709(){return !!(activeGame&&!page&&!paused&&activeGame.winner==null&&!activeGame.penalties&&!survivalWatch917.applies(activeGame,activeGame.players.find(p=>p.id===myId))&&el('lineup').hidden);}
function controlAction709(token){return Object.keys(settings.keys).find(a=>settings.keys[a]===token);}
// Shared dispatch for keyboard and mouse. The mobile sticks keep their own
// aim gestures but their action buttons may use these same action commands.
function triggerControl709(action){
 if(!controlsActive709()||spectatorFree.active)return false;
 if(action==='aimAttack'){pointer.fire=true;if(firstPerson902())view66.state.buttonTime=performance.now();}
 if(action==='quickAttack'||action==='pass'){
   if([2,25].includes(activeGame.mode)&&activeGame.ball.owner===myId){footballPass709=action;return true;}
   if(action==='quickAttack'){quickTap=true;markAttack906();}
 }
 if(action==='dodge')dodgeTap=true;
 if(action==='wake')wakeTap=true;
 if(action==='pass')passClick=true;
 if(action==='special'){superPressTime=performance.now();superTap=false;}
 if(action==='gear'){
   if(activeGame.players[myId]?.hasGear)gearTap=true;
   else toast('Acessório bloqueado • Xunks → Habilidades');
 }
 if(action==='form'){
   const me=activeGame.players.find(p=>p.id===myId);
   if(me&&A.forms[me.hero]&&!me.dead){selectedForm=(selectedForm+1)%A.forms[me.hero].length;tone(495,.15,false,720+selectedForm*140);}
 }
 return true;
}
function pressControl709(token,repeat=false){
 if(!controlsActive709()||!token)return false;
 const action=controlAction709(token);if(!action)return false;
 const held=keys.has(token);keys.add(token);
 if(!repeat&&!held||action==='pass')triggerControl709(action);
 return true;
}
function releaseControl709(token){
 const held=keys.delete(token),action=controlAction709(token);
 if(!held||!action)return false;
 if(footballPass709===action){footballPass709=null;if(controlsActive709()&&!spectatorFree.active&&[2,25].includes(activeGame.mode)&&activeGame.ball.owner===myId)passClick=true;return true;}
 if(action==='aimAttack'&&pointer.fire){pointer.fire=false;view66.state.buttonTime=null;if(controlsActive709()&&!spectatorFree.active&&superPressTime===null)(clicked=true,markAttack906());}
 if(action==='special'&&superPressTime!==null){superTap=performance.now()-superPressTime<superHoldMs;superPressTime=null;if(controlsActive709()&&!spectatorFree.active)cast=true;}
 return true;
}
window.addEventListener('keydown',e=>{
 if(e.target.matches?.('input,textarea,select,[contenteditable=true]')&&e.key!=='Escape')return;
 const key=e.key.toUpperCase();
 if(activeGame&&!page&&key==='TAB'&&el('lineup').hidden){
   const own=activeGame.players.find(p=>p.id===myId);
   if(survivalWatch917.applies(activeGame,own)){e.preventDefault();if(!e.repeat){survivalWatch917.tick(activeGame,own,true);room?.flush63?.();}return;}
   if(activeGame.mode===16&&(room?.watch||activeGame.players[myId].dead)){
     e.preventDefault();ruinTarget(activeGame,true);return;
   }
   if(room?.watch||activeGame.spectatorLocal){e.preventDefault();const roster=activeGame.players.filter(p=>!p.bench);myId=roster[(roster.findIndex(p=>p.id===myId)+1)%roster.length].id;return;}
 }
 if(key==='ESCAPE'){
   e.preventDefault();if(activeGame?.spectatorLocal||room?.watch&&activeGame){if(room?.watch)disconnectRoom();resetGame();return;}
   if(['draft54','between54'].includes(page)||e.repeat||activeGame&&!activeGame.practice&&!page)return;
   if(activeGame?.winner!=null)return;
   if(page==='room')return;
   if(page)click('close');else if(activeGame?.practice)pauseGame();return;
 }
 if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
 if(!page&&activeGame&&['ARROWUP','ARROWDOWN','ARROWLEFT','ARROWRIGHT'].includes(key)){keys.add(key);e.preventDefault();return;}
 if(key==='SHIFT'&&activeGame?.mode===25&&controlsActive709()){if(!keys.has('SHIFT')&&!e.repeat)dodgeTap=true;keys.add('SHIFT');e.preventDefault();return;}
 if(pressControl709(keyToken709(e.key),e.repeat))e.preventDefault();
});
window.addEventListener('keyup',e=>{const key=keyToken709(e.key)||e.key.toUpperCase();if(releaseControl709(key))e.preventDefault();});
function aim(e){pointer.x=e.clientX;pointer.y=e.clientY;}
el('hud').addEventListener('pointermove',e=>{
 if(spectatorFree.active){spectatorFree.move(e);return;}
 if(firstPerson902()&&controlsActive709()&&!room?.watch&&!activeGame.spectatorLocal){
   if(lookTouch902?.id===e.pointerId){chase3.turn(e.clientX-lookTouch902.x,e.clientY-lookTouch902.y);lookTouch902.x=e.clientX;lookTouch902.y=e.clientY;e.preventDefault();return;}
   if(e.pointerType==='mouse'){
     const locked=document.pointerLockElement===el('hud');
     const dx=locked?e.movementX:(e.movementX||e.clientX-pointer.x),dy=locked?e.movementY:(e.movementY||e.clientY-pointer.y);
     if(Number.isFinite(dx)&&Number.isFinite(dy))chase3.turn(A.clamp(dx,-90,90),A.clamp(dy,-90,90));
   }else if(touchAim709===e.pointerId)chase3.turn(e.clientX-pointer.x,e.clientY-pointer.y);
 }
 aim(e)
});
el('hud').addEventListener('pointerdown',e=>{
 if(spectatorFree.active){spectatorFree.begin(e);return;}
 if(!controlsActive709())return;aim(e);
 if(e.pointerType==='touch'||e.pointerType==='pen'){
   if(firstPerson902()&&document.body.classList.contains('aira-mobile')){
     if(lookTouch902||e.button!==0)return;lookTouch902={id:e.pointerId,x:e.clientX,y:e.clientY};try{el('hud').setPointerCapture(e.pointerId)}catch{}e.preventDefault();return;
   }
   if(touchAim709!==null||e.button!==0)return;
   touchAim709=e.pointerId;pointer.fire=true;e.preventDefault();
 }
});
// Use mouse events for desktop buttons: unlike pointerdown/up, these fire
// when a second mouse button is pressed while another is held.
el('hud').addEventListener('mousedown',e=>{
 if(spectatorFree.active||!controlsActive709())return;
 if(activeGame.mode===25&&e.button===1){dribbleTap911=true;aim(e);e.preventDefault();return;}
 if(pressControl709(mouseToken709(e.button))){
   if(firstPerson902()&&document.pointerLockElement!==el('hud'))try{el('hud').requestPointerLock?.()?.catch?.(()=>{})}catch{}
   aim(e);e.preventDefault();
 }
});
el('hud').addEventListener('contextmenu',e=>e.preventDefault());
window.addEventListener('mouseup',e=>{
 if(spectatorFree.active){releaseControl709(mouseToken709(e.button));return;}
 const token=mouseToken709(e.button);if(keys.has(token))aim(e);
 if(releaseControl709(token))e.preventDefault();
});
window.addEventListener('pointerup',e=>{
 if(spectatorFree.active){spectatorFree.end(e);return;}
 if(lookTouch902?.id===e.pointerId){lookTouch902=null;return;}
 if(touchAim709!==e.pointerId)return;touchAim709=null;aim(e);pointer.fire=false;
 if(controlsActive709()&&superPressTime===null)(clicked=true,markAttack906());
});
window.addEventListener('pointercancel',clearInput);
// Touch devices have the same Super gesture. Tap chooses the closest target;
// hold and drag from the button to aim, release to confirm.
if(typeof matchMedia==='function'&&matchMedia('(any-pointer: coarse)').matches){
 const button=document.createElement('button');button.id='touchSuper';button.type='button';button.textContent='SUPER';
 Object.assign(button.style,{position:'absolute',right:'22px',bottom:'132px',width:'66px',height:'66px',borderRadius:'50%',background:'#ffd56b',color:'#172638',fontWeight:'900',zIndex:'20',touchAction:'none',border:'3px solid #fff2b5'});
 el('game').appendChild(button);
 button.addEventListener('pointerdown',e=>{if(!activeGame||page||paused)return;e.preventDefault();e.stopPropagation();superPressTime=performance.now();superTap=false;button.setPointerCapture(e.pointerId);});
 button.addEventListener('pointermove',e=>{if(superPressTime!==null){e.preventDefault();aim(e);}});
 button.addEventListener('pointerup',e=>{if(superPressTime===null)return;e.preventDefault();e.stopPropagation();superTap=performance.now()-superPressTime<superHoldMs;if(!superTap)aim(e);superPressTime=null;cast=true;});
 button.addEventListener('pointercancel',()=>{superPressTime=null;superTap=false;cast=false;});
}
window.addEventListener('resize',()=>{
 if(!activeGame)return
 resize()
 if(!el('lineup').hidden)previewArena(activeGame,myId)
})
function startGame(s,id){
 if(s.tournament907&&!room?.watch&&!room?.bench){if(!A.tournament907.begin(profile,s,id)){if(room)return failRoom(room,'Entrada na Copa indisponível. Confira seu saldo e campanha.');return tournamentRoom907()}A.save('profile',profile);}
 if(!s.practice&&room?.privateTrial)interruptPrivateTrial651(room);
 if(s.ecos&&!room?.watch&&!room?.bench){if(!A.ecosBegin(profile,s,s.players.find(p=>p.id===id))){if(room)return failRoom(room,'Etapa do evento incompatível.');return ecosMenu('',s.ecos.id)}selectedEcos702=s.ecos.id;const pending=A.ecosState(profile,s.ecos.id)?.pending;if(pending){if(room?.code)pending.code=room.code;else if(!online)pending.solo=true;ecosSave()}}
 survivalWatch917.reset();spectatorFree.reset();matchPresentation.reset();footballView804.reset();stadiumState907.ready=false;tilt=overheadTilt907;
 replay652.reset();arenaLab6812.start(s,id)
 penalty61.reset()
 netRenderScale=1;netQuality917=AiraPerformance917.fresh();netFrames=0;netStamp=performance.now();closePanel();clearInput();activeGame=s;myId=id;selectedForm=s.players.find(p=>p.id===id).form||0;paused=false;acc=0;lastSound=lastUlt=0
 abandonArm916(s,id);document.body.classList.add('playing');el('home').hidden=true;el('game').hidden=false
 chase3.reset(s.players[id]);observedRuin=id;resetMotion();arena(s);applyCamera902();follow(s.players[id])
 beginLineup(s,id)
 if(s.series)el('lineup').insertAdjacentHTML('beforeend','<b class="series54">RANQUEADA • '+s.series.score.join(' × ')+' • Melhor de 3</b>')
 if(s.players[id].skin===8)secretVoice(A.heroes[s.players[id].hero].name+" entrou na arena")
 tone(400,.34,false,880)
 if(!renderer)toast('WebGL indisponível. Modo Canvas simplificado ativo.')
}
function pauseGame(){
 if(activeGame?.spectatorLocal||room?.watch&&activeGame){if(room?.watch)disconnectRoom();resetGame();return}
 if(activeGame?.school60)return
 if(!activeGame?.practice||activeGame.winner!==null||!el("lineup").hidden)return
 clearInput()
 paused=true
 if(activeGame.penaltyPractice)return panel('pause','Treino de pênaltis','<h2>Chute e defesa</h2><p>Segure o botão esquerdo e risque na direção desejada. O alvo acompanha o movimento. Se a mira ficar vermelha, o chute pode ir para fora. Solte para confirmar. O placar reinicia a cada cinco duplas de cobranças.</p>'+button('close','Continuar','btn hot')+button('exit','Sair do treino'))
 trialMenu651(activeGame.players[myId])
}
function resetGame(){
 abandonClear916();
 if(activeGame?.privateSoloTrial)endPrivateTrial651();
 survivalWatch917.reset();spectatorFree.reset();matchPresentation.reset();footballView804.reset();stadiumState907.ready=false;tilt=overheadTilt907;arenaLab6812.reset();
 castHands66.dispose()
 if(document.pointerLockElement===el("hud"))document.exitPointerLock()
 penalty61.reset()
 el('lineup').hidden=true;el('lineup').innerHTML='';el('game').style.transform='';activeGame=null;paused=false;clearInput();closePanel();el('game').hidden=true;el('home').hidden=false;document.body.classList.remove('playing');home()
}
async function leaveGame(){
 if(activeGame?.school60)return
 if(activeGame?.spectatorLocal){resetGame();return}
 if(activeGame&&!activeGame.practice&&activeGame.winner===null)return;
 const net=online&&!activeGame.practice
 resetGame()
 if(net)disconnectRoom()
}
let netFrames=0,netStamp=performance.now(),netLabel,netQuality917=AiraPerformance917.fresh();
function loop(now){
 // Schedule independently of drawing so a transient rendering error cannot kill the loop.
 requestAnimationFrame(loop)
 netFrames++;
 if(now-netStamp>=1000){
   const fps=netFrames*1000/(now-netStamp);
   // Keep HUD at selected sharpness; adjust only the 3D buffer after
   // sustained low FPS. Fast recovery and a high floor avoid a blurry match.
   if(activeGame&&!paused&&!document.hidden&&el('lineup').hidden&&renderer){
     netQuality917=AiraPerformance917.sample(netQuality917,fps,now-netStamp,settings.quality==='Baixa');
     if(netQuality917.scale!==netRenderScale){netRenderScale=netQuality917.scale;resize3DBuffer917();}
   }else{
     netQuality917={...netQuality917,slow:0,fast:0,cruise:0};
   }
   if(online&&room?.live&&activeGame){
     if(!netLabel){netLabel=document.createElement('div');netLabel.style.cssText='position:fixed;right:8px;bottom:8px;z-index:1000;pointer-events:none;background:#101522cc;color:#fff;padding:5px 8px;border-radius:6px;font:11px monospace';document.body.append(netLabel)}
     netLabel.hidden=false;netLabel.textContent=Math.round(netFrames*1000/(now-netStamp))+' FPS | '+(room.host&&!room.dedicated?'HOST LOCAL':room.snapshotGap?Math.round(1000/room.snapshotGap)+' sync/s | '+(room.netRTT==null?'':Math.round(room.netRTT)+' ms comando | ')+Math.round(now-room.last)+' ms desde pacote':'SYNC ...')+' | '+(room.dedicated?'RENDER DEDICADO':'REDE LOCAL/P2P')+' | '+Math.round(netRenderScale*100)+'% 3D';
   }else if(netLabel)netLabel.hidden=true;
   netFrames=0;netStamp=now;
 }

 const dt=Math.min(.12,(now-previous)/1000);previous=now
 chase3.step(dt)
 if(!activeGame&&typeof combatAudio803!=='undefined')combatAudio803.reset();
 if(abandon916.entry&&(activeGame?.winner!=null||Date.now()-abandon916.last>=4000))abandonCheckpoint916();
 if(activeGame&&!paused&&!updateLineup(activeGame,now)){
   const s=activeGame,p=s.players.find(p=>p.id===myId);survivalWatch917.tick(s,p);spectatorFree.tick(s,p,dt);const u=s.school60?academy60.filter(s,input()):input()
   if(!online||s.practice){
     acc+=dt
     let steps=0;while(acc>=1/60&&steps++<4){dribbleTap911=false;quickTap=dodgeTap=wakeTap=gearTap=ultraTap=passClick=clicked=cast=false;A.step(s,[u],1/60);acc-=1/60}acc=Math.min(acc,1/60)
   }
   if(s.winner!=null&&abandon916.entry)abandonClear916();
   if(s.mode===17&&!online&&p.robotEarned>(s.robotPaid||0)){profile.trophies+=p.robotEarned-(s.robotPaid||0);s.robotPaid=p.robotEarned;A.save('profile',profile);tone(660,.18,false,990)}
   if(typeof combatAudio803!=='undefined')combatAudio803.observe(s,p);
   else{if(p.cd>lastSound)tone(430,.12,false,74);if(p.casts>lastUlt)tone(188,.45,false,920);}
   if(p.skin===8&&p.casts>lastUlt)secretVoice(A.heroes[p.stolen??p.hero].superName)
   lastSound=p.cd;lastUlt=p.casts
   const visual=s.penalties?s:visualGame(s,p,u,dt)
   survivalWatch917.tick(s,p);
   const focus=survivalWatch917.active?(survivalWatch917.view(s,p).id):!spectatorFree.active&&s.mode===16&&(p.dead||room?.watch)?ruinTarget(s):myId
   const observed=survivalWatch917.active&&!A.teamAlive917(s,p.team).length?survivalWatch917.last:visual.players.find(v=>v.id===focus)||visual.players[myId];
   arenaLab6812.step(s,myId);matchPresentation.tick(s);replay652.record(visual)
   render(visual,observed,focus===myId&&!survivalWatch917.active?u:{a:observed.angle,distance:5})
   if(s.school60)academy60.tick(s,dt)
   if(s.winner!==null&&!s.practice&&!online&&!advance54(s,null)){
     finishScene(s,p,()=>{if(s.spectatorLocal)report(s,p,{},true);else if(s.story!=null)storyReport(s,p);else {const loot=A.finish(profile,s,p);report(s,p,loot)}})
   }
 }
}
for(let i=0;i<23;i++)el('dust').insertAdjacentHTML('beforeend','<i style="left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*13+'s;animation-duration:'+(7+Math.random()*6)+'s"></i>')
home();requestAnimationFrame(loop)

function flush63(e){
 if(!e.repeat&&online&&room?.dedicated&&room.live&&activeGame&&!paused&&!page&&!activeGame.penalties){
   if(e.type.startsWith('key')&&!Object.values(settings.keys).includes(keyToken709(e.key)))return;
   if(e.type.startsWith('mouse')&&!Object.values(settings.keys).includes(mouseToken709(e.button)))return;
   if(e.type.startsWith('pointer')&&e.pointerType!=='touch'&&e.pointerType!=='pen')return;
   room.flush63?.()
 }
}
for(const type of ['keydown','keyup','mouseup','mousedown','pointerup','pointerdown'])window.addEventListener(type,flush63)
