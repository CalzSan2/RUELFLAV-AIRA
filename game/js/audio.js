'use strict';
// Rádio AIRA • catálogo exclusivo. Todos os arquivos são composições próprias
// da atualização; a aba não usa mais a antiga síntese procedural de músicas.
let ac,songIndex=0,playing=true,shuffle=false
const songs=Object.freeze([
 Object.freeze({name:'Aurora das Ilhas',file:'ilha',genre:'Aventura orquestral',bpm:108,scene:'Lobby',color:'#e9b86c'}),
 Object.freeze({name:'Segredos do Núcleo',file:'farol',genre:'Cinemática misteriosa',bpm:94,scene:'Lobby',color:'#7ca4ee'}),
 Object.freeze({name:'Além do Horizonte',file:'horizonte',genre:'Exploração luminosa',bpm:114,scene:'Lobby',color:'#69c7c9'}),
 Object.freeze({name:'Motor de Estrelas',file:'neon',genre:'Electrofunk futurista',bpm:124,scene:'Combate',color:'#d38df1'}),
 Object.freeze({name:'Ritmo dos Xunks',file:'pulso',genre:'Fusão percussiva',bpm:148,scene:'Combate',color:'#f4b04d'}),
 Object.freeze({name:'Arena em Chamas',file:'chamas',genre:'Batalha épica',bpm:140,scene:'Combate',color:'#fa827b'}),
 Object.freeze({name:'Ilha do Amanhã',file:'ilha',legacy:true,genre:'Trilha original Protein',bpm:120,scene:'Lobby',color:'#8ddcf0'}),
 Object.freeze({name:'Pulso da Fronteira',file:'pulso',legacy:true,genre:'Trilha original Protein',bpm:140,scene:'Combate',color:'#ffb387'}),
 Object.freeze({name:'Cidade Neon',file:'neon',legacy:true,genre:'Trilha original Protein',bpm:128,scene:'Combate',color:'#ce91ff'}),
 Object.freeze({name:'Farol dos Ventos',file:'farol',legacy:true,genre:'Trilha original Protein',bpm:100,scene:'Lobby',color:'#81e7c6'}),
 Object.freeze({name:'Rota dos Céus',file:'rota-dos-ceus',genre:'Aventura aérea',bpm:112,scene:'Lobby',color:'#7ccfff'}),
 Object.freeze({name:'Última Investida',file:'ultima-investida',genre:'Batalha eletrônica',bpm:142,scene:'Combate',color:'#ff795b'}),
 Object.freeze({name:'Ecos de Vidro',file:'ecos-de-vidro',genre:'Fantasia atmosférica',bpm:96,scene:'Lobby',color:'#79e0ca'}),
 Object.freeze({name:'Giro das Engrenagens',file:'giro-das-engrenagens',genre:'Electrofunk mecânico',bpm:126,scene:'Combate',color:'#eabb65'})
])
let player702,loaded702=-1,blocked702=false,oldScene702=null,serial702=0,pending702=false,error703=false
const pair702=[[6,0,9,1,2,10,12],[7,3,8,4,5,11,13]],slot702=[0,0]
function radioReady703(){
 try{return typeof settings==='object'&&typeof activeGame!=='undefined'}catch{return false}
}
function songUnlocked(i){return Number.isInteger(i)&&i>=0&&i<songs.length}
function setupScore703(){
 if(!radioReady703())return false
 if(settings.radio703!==1){
   // Translate the previous numbered selection, not the retired tracks.
   // The user's saved volume, mode, and purchased inventory stay untouched.
   const previous=Number(settings.song)
   const oldMap={27:6,28:7,29:8,30:9}
   settings.song=Object.prototype.hasOwnProperty.call(oldMap,previous)?oldMap[previous]:Number.isInteger(previous)&&previous>=0?previous%songs.length:0
   settings.radio703=1;A.save('options',settings)
 }
 if(settings.score702===false&&loaded702===-1){
   songIndex=songUnlocked(Number(settings.song))?Number(settings.song):0
 }
 if(loaded702===-1)shuffle=!!settings.radioShuffle703
 return true
}
function syncScore702(){
 if(!radioReady703()||settings.score702===false)return
 const scene=Number(!!activeGame)
 if(oldScene702!==null&&oldScene702!==scene)slot702[oldScene702]=(slot702[oldScene702]+1)%pair702[oldScene702].length
 oldScene702=scene
 songIndex=pair702[scene][slot702[scene]]
}
function stepScore702(muted){
 const m=player702
 if(!m||!radioReady703())return
 if(muted){m.pause();m.volume=0;return}
 if(loaded702!==songIndex){
  if(m.volume>.025&&!m.paused){m.volume*=.68;return}
  m.pause();m.volume=0;loaded702=songIndex;blocked702=false;error703=false;pending702=false;++serial702
  m.src='assets/'+(songs[songIndex].legacy?'trilha702':'trilha703')+'/'+songs[songIndex].file+'.mp3?v=radio703'
 }
 if(m.paused&&!pending702&&!blocked702){
   const serial=serial702;pending702=true
   Promise.resolve(m.play()).then(()=>{
     if(serial!==serial702)return
     pending702=false;blocked702=false
   }).catch(()=>{
     if(serial!==serial702)return
     pending702=false;blocked702=true
   })
 }
 const target=Math.max(0,Math.min(1,Number(settings.music||0)*.008))
 m.volume+=.18*(target-m.volume)
}
function tone(f,d=.1,music=false,end=f){
 if(!ac||ac.state!=='running'||!radioReady703()||!settings.sfx)return
 // Original non-musical game effects are kept independent of the radio volume.
 const t=ac.currentTime,o=ac.createOscillator(),g=ac.createGain()
 o.type='sine';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(settings.sfx*.0026,t+Math.min(.012,d*.2));g.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.02)
}
const radioMuted703=()=>!playing||!settings.music||document.hidden||!!document.querySelector('#tvBox')
function randomSong703(previous){
 const remaining=songs.map((_,i)=>i).filter(i=>i!==previous)
 return remaining[Math.floor(Math.random()*remaining.length)]
}
function chooseSong(n,restart=true){
 if(!setupScore703()||!Number.isFinite(n))return
 const next=((Math.trunc(n)%songs.length)+songs.length)%songs.length
 settings.score702=false;songIndex=next;settings.song=songIndex;A.save('options',settings)
 if(restart){playing=true;blocked702=false;if(loaded702===next&&player702)player702.currentTime=0}
 stepScore702(radioMuted703())
 if(page==='jukebox')jukebox()
}
function startScore702(){
 if(!setupScore703())return
 if(!player702){
   player702=new Audio();player702.volume=0;player702.preload='metadata'
   player702.onended=()=>{
     if(settings.score702!==false){
       const scene=Number(!!activeGame)
       oldScene702=scene;slot702[scene]=(slot702[scene]+1)%pair702[scene].length
       syncScore702();stepScore702(radioMuted703())
       if(page==='jukebox')jukebox()
     }else chooseSong(shuffle?randomSong703(songIndex):songIndex+1)
   }
   player702.onerror=()=>{blocked702=true;pending702=false;error703=true;updateRadio703()}
   const AudioCtor=window.AudioContext||window.webkitAudioContext
   if(AudioCtor){try{ac=new AudioCtor()}catch{}}
   setInterval(()=>{
     if(!radioReady703())return
     const before=songIndex
     syncScore702();stepScore702(radioMuted703())
     if(before!==songIndex&&page==='jukebox')jukebox()
     updateRadio703()
   },65)
 }
 if(ac?.state==='suspended')ac.resume().catch(()=>{})
 if(!error703)blocked702=false
 syncScore702();stepScore702(radioMuted703())
}
document.addEventListener('pointerdown',startScore702,{passive:true})
document.addEventListener('keydown',e=>{if(!e.repeat)startScore702()})
document.addEventListener('visibilitychange',()=>{if(document.hidden)player702?.pause();else if(!error703)blocked702=false})
function clockRadio703(s){const n=Math.floor(Number.isFinite(s)?Math.max(0,s):0);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function updateRadio703(){
 const stamp=document.getElementById('radioTime703'),bar=document.getElementById('radioProgress703'),status=document.getElementById('radioState703')
 if(!stamp||!bar||!status)return
 const current=loaded702===songIndex?player702:null
 const duration=Number.isFinite(current?.duration)?current.duration:0
 stamp.textContent=clockRadio703(current?.currentTime)+' / '+clockRadio703(duration)
 bar.max=duration||1;bar.value=Math.min(bar.max,current?.currentTime||0)
 status.textContent=error703?'Não foi possível carregar a faixa. Escolha outra.':!playing?'EM PAUSA':!settings.music?'SEM SOM':current?.paused?'AGUARDANDO ÁUDIO':'TOCANDO'
}
function jukebox(){
 if(!setupScore703())return
 syncScore702()
 const auto=settings.score702!==false
 const track=songs[songIndex]
 const list=songs.map((s,i)=>button('track:'+i,'<span style="color:'+s.color+'">'+String(i+1).padStart(2,'0')+'</span><div><b>'+s.name+'</b><small style="display:block;color:#b5c4eb;font-size:.72rem">'+s.scene+' • '+s.genre+'</small></div>',active(songIndex===i,'tab')))
 panel('jukebox','Rádio Aira','<div class="playerBar"><div><small><span id="radioState703">'+(playing?'TOCANDO':'EM PAUSA')+'</span> • '+(auto?'AUTOMÁTICO':'MANUAL')+'</small><h2>'+track.name+'</h2><small>'+track.genre+' • '+track.bpm+' BPM</small></div>'+button('skip:-1','◀')+button('musicPause',playing?'Pausa':'Ouvir','btn hot')+button('skip:1','▶')+button('shuffle',shuffle?'Aleatório ✓':'Aleatório')+'</div><div class="line" style="align-items:center"><progress id="radioProgress703" value="0" max="1" style="min-width:6rem;flex:1;height:.55rem"></progress><small id="radioTime703">0:00 / 0:00</small></div><div class="line">Música <input type="range" data-set="music" value="'+settings.music+'"><output>'+settings.music+'</output>'+button('score702',auto?'✓ Trilha automática':'Trilha automática',active(auto,'tab'))+'</div><small>TRILHA ORIGINAL AIRA　•　6 músicas completas e inéditas • Todas disponíveis</small><div class="listMusic score702">'+list.join('')+'</div>')
 updateRadio703()
}
