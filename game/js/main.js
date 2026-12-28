'use strict'
const keys=new Set(),pointer={x:innerWidth*.8,y:innerHeight*.5,fire:false}
let quickTap=false;
let dodgeTap=false,wakeTap=false,gearTap=false,ultraTap=false,passClick=false,selectedForm=0,clicked=false,cast=false
let previous=performance.now(),acc=0,lastSound=0,lastUlt=0
// Camera only: keep the actual dead player's authoritative position untouched.
const spectatorFree={active:false,prior:true,x:0,z:0,drag:null,
 reset(){if(this.active)aerial671=this.prior;this.active=false;this.drag=null;},
 tick(s,p,dt){
  if(!A.freeSpectate(s,p)||room?.watch){if(this.active){this.reset();clearInput();topoClear();chase3.reset(p);}return;}
  if(!this.active){this.active=true;this.prior=aerial671;aerial671=true;this.x=p.x;this.z=p.z;this.drag=null;clearInput();topoClear();if(document.pointerLockElement===el('hud'))document.exitPointerLock();}
  const k=settings.keys,dx=+(keys.has(k.right)||keys.has('ARROWRIGHT'))-(keys.has(k.left)||keys.has('ARROWLEFT')),dz=+(keys.has(k.down)||keys.has('ARROWDOWN'))-(keys.has(k.up)||keys.has('ARROWUP'));
  Object.assign(this,A.spectatePan(s,this,dx,dz,dt));
 },pose(p){return {...p,x:this.x,z:this.z}},
 begin(e){if(!this.active)return;this.drag={id:e.pointerId,x:e.clientX,y:e.clientY};try{el('hud').setPointerCapture(e.pointerId)}catch{}},
 move(e){const d=this.drag;if(!this.active||!d||d.id!==e.pointerId)return;this.x=A.clamp(this.x-(e.clientX-d.x)/Math.max(floorScale,1),-activeGame.W,activeGame.W);this.z=A.clamp(this.z-(e.clientY-d.y)/Math.max(floorScale*tilt,1),-activeGame.H,activeGame.H);d.x=e.clientX;d.y=e.clientY;},
 end(e){if(this.drag?.id===e.pointerId)this.drag=null}
};
function input(){
 if(activeGame.penalties)return penalty61.command(activeGame)
 const k=settings.keys,down=n=>keys.has(k[n])
 const actual=activeGame.players.find(p=>p.id===myId);
 if(A.freeSpectate(activeGame,actual)&&!room?.watch)return {x:0,z:0,a:actual.angle,distance:0};
 const me=room?.live&&(room.dedicated||!room.host)&&!room.watch&&motion?.local?{...actual,x:motion.local.x,z:motion.local.z}:actual;
 const basketballHolder=activeGame.mode===22&&activeGame.ball.owner===me.id;
 const groundAim=basketballHolder||[6,20,21,24,25,35,53].includes(me.hero)||(!A.sinalHero?.(me.hero)&&me.hero===28&&[31,35,53].includes(A.snPower(me).id))||((cast||down("special"))&&[13,23,24,27,28,36,37].includes(me.stolen??me.hero));
 let target=Math.atan2((pointer.y-innerHeight/2+(groundAim?0:floorScale*.32))/tilt-(me.z-viewCenter.z)*floorScale,pointer.x-innerWidth/2-(me.x-viewCenter.x)*floorScale)
 
 let distance=Math.hypot(pointer.x-innerWidth/2-(me.x-viewCenter.x)*floorScale,(pointer.y-innerHeight/2)/tilt-(me.z-viewCenter.z)*floorScale)/floorScale
 const contextPass=quickTap&&((activeGame.mode===2||activeGame.mode===22)&&activeGame.ball.owner===me.id||activeGame.mode===23&&A.volleyReach(activeGame,me))
 if(quickTap&&!contextPass&&(!A.sportsMode(activeGame.mode)||activeGame.mode===22&&!basketballHolder||activeGame.mode===23&&activeGame.ball.owner!==me.id&&!A.volleyReach(activeGame,me))){
   const candidates59=activeGame.players.filter(p=>p.team!==me.team&&!p.dead&&!p.flight&&!p.bag&&!p.bench&&A.canSee(me,p)).sort((a,b)=>A.dist(a,me)-A.dist(b,me));
   const foe=(!groundAim&&activeGame.ball.owner!==me.id&&candidates59.find(p=>!p.shield&&!p.spawnShield&&A.clear(activeGame,me,p)))||candidates59[0];
   if(foe){target=Math.atan2(foe.z-me.z,foe.x-me.x);distance=A.dist(foe,me)}
 }
 const turn=Math.atan2(Math.sin(target-me.angle),Math.cos(target-me.angle));
 const action=quickTap||pointer.fire||clicked||cast||down('special')||passClick||down('pass')
 const aimAngle=action?target:me.angle+turn*Math.min(1,settings.sensitivity*.63)
 return {jump:keys.has(" ")||performance.now()<(pointer.jumpUntil||0),dodge:dodgeTap,wake:wakeTap,gear:gearTap||down("gear"),ultra:ultraTap||down("ultra"),pass:contextPass||passClick||down('pass'),form:selectedForm,distance,x:+down('right')-down('left'),z:+down('down')-down('up'),a:Math.atan2(Math.sin(aimAngle),Math.cos(aimAngle)),aiming:pointer.fire,fire:quickTap&&!contextPass||clicked,special:cast,mood:down('mood')}
}
function clearInput(){keys.clear();view66.clear();pointer.jumpUntil=0;pointer.fire=false;quickTap=false;dodgeTap=wakeTap=gearTap=ultraTap=passClick=clicked=cast=false}
window.addEventListener('blur',()=>{clearInput();if(activeGame?.practice&&!online&&!paused)pauseGame()})
window.addEventListener('keydown',e=>{
 if(e.target.matches('input,textarea,select')&&e.key!=='Escape')return
 const key=e.key.toUpperCase()
 if(activeGame&&!page&&key==='TAB'&&el('lineup').hidden){
   if(activeGame.mode===16&&(room?.watch||activeGame.players[myId].dead)){
     e.preventDefault();ruinTarget(activeGame,true);return
   }
   if(room?.watch){e.preventDefault();myId=activeGame.duel?activeGame.duel.find(i=>i!==myId):(myId+1)%6;return}
 }
 if(!binding&&view66&&chase3.active()){
   if(key===' '){e.preventDefault();if(!e.repeat)pointer.jumpUntil=performance.now()+85}
 }
 if(binding){
   if(/^[A-Z0-9]$/.test(key)){
     const other=Object.keys(settings.keys).find(k=>settings.keys[k]===key)
     if(other)settings.keys[other]=settings.keys[binding]
     settings.keys[binding]=key;binding='';A.save('options',settings);options();toast('Controles salvos')
   }else if(key==='ESCAPE')binding=''
   return
 }
 if(key==='ESCAPE'){
   e.preventDefault()
   if(['draft54','between54'].includes(page)||e.repeat||activeGame&&!activeGame.practice&&!page)return
   if(activeGame?.winner!=null)return
   if(page==='room')return
   if(page)click('close')
   else if(activeGame?.practice)pauseGame()
   return
 }
 if(!page&&activeGame&&el('lineup').hidden&&!e.repeat&&key===settings.keys.form){
   const me=activeGame.players.find(p=>p.id===myId)
   if(A.forms[me.hero]&&!me.dead){
     selectedForm=(selectedForm+1)%A.forms[me.hero].length
     tone(495,.15,false,720+selectedForm*140)
   }
 }
 if(!page&&activeGame){keys.add(key);if(!e.repeat&&key==='SHIFT')dodgeTap=true;if(!e.repeat&&key===settings.keys.wake)wakeTap=true;if(!e.repeat&&key===settings.keys.special)cast=true;if(key===settings.keys.pass)passClick=true;if(!e.repeat&&key===settings.keys.gear){
     if(activeGame.players[myId]?.hasGear)gearTap=true
     else toast('Acessório bloqueado • Xunks → Habilidades')
   }if(key===settings.keys.ultra)ultraTap=true}
})
window.addEventListener('keyup',e=>keys.delete(e.key.toUpperCase()))
function aim(e){pointer.x=e.clientX;pointer.y=e.clientY}
el('hud').addEventListener('pointermove',e=>{if(spectatorFree.active)spectatorFree.move(e);else aim(e)})
el('hud').addEventListener('pointerdown',e=>{if(spectatorFree.active){spectatorFree.begin(e);return}aim(e);if(e.button===0)pointer.fire=true;if(e.button===2)quickTap=true})
el('hud').addEventListener('contextmenu',e=>e.preventDefault())
window.addEventListener('pointerup',e=>{if(spectatorFree.active){spectatorFree.end(e);return}if(e.button===0&&pointer.fire){aim(e);pointer.fire=false;clicked=true}})
window.addEventListener('pointercancel',clearInput)
window.addEventListener('resize',()=>{
 if(!activeGame)return
 resize()
 if(!el('lineup').hidden)previewArena(activeGame,myId)
})
function startGame(s,id){
 if(s.ecos&&!room?.watch&&!room?.bench){if(!A.ecosBegin(profile,s,s.players.find(p=>p.id===id))){if(room)return failRoom(room,'Etapa do evento incompatível.');return ecosMenu()}const pending=A.ecosState(profile).pending;if(room?.code)pending.code=room.code;else if(!online)pending.solo=true;ecosSave()}
 spectatorFree.reset();matchPresentation.reset();
 replay652.reset()
 penalty61.reset()
 topoReplay=false;netRenderScale=1;netSlowFrames=netFastFrames=netFrames=0;netStamp=performance.now();closePanel();clearInput();activeGame=s;myId=id;selectedForm=s.players.find(p=>p.id===id).form||0;paused=false;acc=0;lastSound=lastUlt=0
 document.body.classList.add('playing');el('home').hidden=true;el('game').hidden=false
 chase3.reset(s.players[id]);observedRuin=id;resetMotion();arena(s);follow(s.players[id])
 beginLineup(s,id)
 if(s.series)el('lineup').insertAdjacentHTML('beforeend','<b class="series54">RANQUEADA • '+s.series.score.join(' × ')+' • Melhor de 3</b>')
 if(s.players[id].skin===8)secretVoice(A.heroes[s.players[id].hero].name+" entrou na arena")
 tone(400,.34,false,880)
 if(!renderer)toast('WebGL indisponível. Modo Canvas simplificado ativo.')
}
function pauseGame(){
 if(activeGame?.school60)return
 if(!activeGame?.practice||activeGame.winner!==null||!el("lineup").hidden)return
 clearInput()
 paused=true
 if(activeGame.penaltyPractice)return panel('pause','Treino de pênaltis','<h2>Chute e defesa</h2><p>Segure o botão esquerdo e risque na direção desejada. O alvo acompanha o movimento. Se a mira ficar vermelha, o chute pode ir para fora. Solte para confirmar. O placar reinicia a cada cinco duplas de cobranças.</p>'+button('close','Continuar','btn hot')+button('exit','Sair do treino'))
 trialMenu651(activeGame.players[myId])
}
function resetGame(){
 spectatorFree.reset();matchPresentation.reset();
 castHands66.dispose()
 if(document.pointerLockElement===el("hud"))document.exitPointerLock()
 penalty61.reset()
 el('lineup').hidden=true;el('lineup').innerHTML='';el('game').style.transform='';activeGame=null;paused=false;clearInput();closePanel();el('game').hidden=true;el('home').hidden=false;document.body.classList.remove('playing');home()
}
async function leaveGame(){
 if(activeGame?.school60)return
 if(activeGame&&!activeGame.practice&&activeGame.winner===null)return;
 const net=online&&!activeGame.practice
 resetGame()
 if(net)disconnectRoom()
}
let netFrames=0,netStamp=performance.now(),netLabel,netSlowFrames=0,netFastFrames=0;
function loop(now){
 // Schedule independently of drawing so a transient rendering error cannot kill the loop.
 requestAnimationFrame(loop)
 netFrames++;
 if(now-netStamp>=1000){
   const fps=netFrames*1000/(now-netStamp);
   // Adaptive graphics also for offline matches and solo penalty practice.
   // Keep simulation, input and all actor positions at the original 60 Hz.
   if(activeGame&&!paused&&!document.hidden&&el('lineup').hidden&&renderer){
     netSlowFrames=fps<45?netSlowFrames+1:0;netFastFrames=fps>57?netFastFrames+1:0;
     if(netSlowFrames>=2&&netRenderScale>.56){netRenderScale=Math.max(.55,netRenderScale*.85);netSlowFrames=0;resize();}
     else if(netFastFrames>=8&&netRenderScale<1){netRenderScale=Math.min(1,netRenderScale+.05);netFastFrames=0;resize();}
   }else netSlowFrames=netFastFrames=0;
   if(online&&room?.live&&activeGame){
     if(!netLabel){netLabel=document.createElement('div');netLabel.style.cssText='position:fixed;right:8px;bottom:8px;z-index:1000;pointer-events:none;background:#101522cc;color:#fff;padding:5px 8px;border-radius:6px;font:11px monospace';document.body.append(netLabel)}
     netLabel.hidden=false;netLabel.textContent=Math.round(netFrames*1000/(now-netStamp))+' FPS | '+(room.host&&!room.dedicated?'HOST LOCAL':room.snapshotGap?Math.round(1000/room.snapshotGap)+' sync/s | '+(room.netRTT==null?'':Math.round(room.netRTT)+' ms comando | ')+Math.round(now-room.last)+' ms desde pacote':'SYNC ...')+' | '+(room.dedicated?'RENDER DEDICADO':'REDE LOCAL/P2P')+' | '+Math.round(netRenderScale*100)+'% 3D';
   }else if(netLabel)netLabel.hidden=true;
   netFrames=0;netStamp=now;
 }

 const dt=Math.min(.12,(now-previous)/1000);previous=now
 chase3.step(dt)
 if(activeGame&&!paused&&!updateLineup(activeGame,now)){
   const s=activeGame,p=s.players.find(p=>p.id===myId);spectatorFree.tick(s,p,dt);const u=s.school60?academy60.filter(s,input()):input()
   if(!online||s.practice){
     acc+=dt
     let steps=0;while(acc>=1/60&&steps++<4){quickTap=dodgeTap=wakeTap=gearTap=ultraTap=passClick=clicked=cast=false;A.step(s,[u],1/60);acc-=1/60}acc=Math.min(acc,1/60)
   }
   if(s.mode===17&&!online&&p.robotEarned>(s.robotPaid||0)){profile.trophies+=p.robotEarned-(s.robotPaid||0);s.robotPaid=p.robotEarned;A.save('profile',profile);tone(660,.18,false,990)}
   if(p.cd>lastSound)tone(430,.12,false,74)
   if(p.skin===8&&p.casts>lastUlt)secretVoice(A.heroes[p.stolen??p.hero].superName)
   if(p.casts>lastUlt)tone(188,.45,false,920)
   lastSound=p.cd;lastUlt=p.casts
   const visual=s.penalties?s:visualGame(s,p,u,dt)
   const focus=!spectatorFree.active&&s.mode===16&&(p.dead||room?.watch)?ruinTarget(s):myId
   matchPresentation.tick(s);replay652.record(visual)
   render(visual,visual.players[focus],focus===myId?u:{a:visual.players[focus].angle,distance:5})
   if(s.school60)academy60.tick(s,dt)
   if(s.winner!==null&&!s.practice&&!online&&!advance54(s,null)){
     finishScene(s,p,()=>{if(s.story!=null)storyReport(s,p);else {const loot=A.finish(profile,s,p);topoReplay=!!s.topo;if(s.topo)topoScore(s,loot).catch(e=>toast(e.message));report(s,p,loot)}})
   }
 }
}
for(let i=0;i<23;i++)el('dust').insertAdjacentHTML('beforeend','<i style="left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*13+'s;animation-duration:'+(7+Math.random()*6)+'s"></i>')
home();requestAnimationFrame(loop)

function flush63(e){
 if(!e.repeat&&online&&room?.dedicated&&room.live&&activeGame&&!paused&&!page&&!activeGame.penalties){
   if(e.type.startsWith('key')&&e.key!=='Shift'&&e.key!==' '&&!Object.values(settings.keys).includes(e.key.toUpperCase()))return
   room.flush63?.()
 }
}
for(const type of ['keydown','keyup','pointerup','pointerdown'])window.addEventListener(type,flush63)
