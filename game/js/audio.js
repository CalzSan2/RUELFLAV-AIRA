'use strict'
let ac,mixer,beat=0,songIndex=27,nextNote=0,playing=true,shuffle=false
// Nome, andamento, tônica MIDI, motivo A, motivo B, baixos, sintetizador, bateria.
const songs=[
 ['Tema de Aira',128,57,'0479a97403764074','9753475204731242','0654',0,1],
 ['Na pista',154,52,'0.407.90a.907.43','7.77a.b.a.974.21','0654',1,3],
 ['Bússola solar',103,60,'2.4.7.67..4.2.1.','9.87..4.36.4.02.','0354',0,0],
 ['Ponteiros',115,55,'0.20.40.60.74.21','4.64.74.90.41.20','0324',2,2],
 ['Choque duplo',145,50,'070.307.040.776.','909.7.454.790.70','0543',3,3],
 ['Mar de sabão',96,58,'7..42.3.6..42.1.','9..76.46a..74..2','0435',0,0],
 ['Sinal perdido',122,53,'4.432.00..3.407.','4.021.66..547.6.','0513',2,2],
 ['Estufa noturna',110,49,'1..0.34.1..6.74.','5..4.24.3.0..20.','0623',1,0],
 ['Chuva de grafite',134,60,'4.3.20.24.67.9.7','247.7.99a.9.6.43','0453',0,2],
 ['Cabine vermelha',121,51,'0.34..5.7.65.30.','67.97.537..3.41.','0154',3,1],
 ['Rota das penas',140,62,'024.7.94..6.74.2','147.8.74..237.9.','0364',0,3],
 ['Órbita violeta',100,55,'0...3.5.47..3.2.','a..79.45.64.3.1.','0536',2,0],
 ['Quatro ventos',132,57,'112.4.314.7.6.3.','2.24.68.7.5.4.2.','0415',1,1],
 ['Nuvens de cobre',117,54,'3..40.1..2.4.76.','5..43.2..7.6.34.','0345',3,2],
 ['Primeiras impressões',125,60,'0.147..66.42.10.','4.479..874..7.4.','0523',0,1],
 ['Motor celeste',148,47,'007.06.0407.09.0','33a.39.373a.37.3','0635',2,3],
 ['Cristal de gelo',89,61,'4...7..29...4.6.','b...a..69...7..4','0425',0,0],
 ['Nocaute',160,48,'07.0.41.07.0.64.','27.2.64.57.9.74.','0624',1,3],
 ['Jardim lunar',108,56,'2..4.6.1.3..6..4','3..5.7.4.6..4.20','0315',0,2],
 ['Coroa de ouro',126,59,'4.7.99744.3.220.','67a.9.7.64.34.7.','0423',3,1],
 ['Último voo',142,55,'047.4.039.74.6.3','79b.9.74a.97.4.0','0546',0,3]
]
songs.push(
 ['Solstício',118,55,'04a9.6.74.212457','c.a97.7a6.420..7','0254',0,2],
 ['Astrônomo',92,48,'7.9.5.a.42.0.2.3','4.7.0.2..05.79..','0432',3,0],
 ['Oceano de luz',126,57,'012.57.98.754.21','9.7.43.201.579a.','0534',0,1],
 ['Forja de Brasa',158,46,'0010.0305653.120','7a87.7543230.050','0634',2,3],
 ['Pulso de Bita',144,51,'4.607.09a.7.420.','a7.976.3420.7.02','0235',1,2],
 ['Ruído de VHS',169,45,'07.27.a40.17.9.5','c0.a40.74.1a70.9','0652',2,3])
const score702=['ilha','pulso','neon','farol']
songs.push(['Ilha do Amanhã',120],['Pulso da Fronteira',140],['Cidade Neon',128],['Farol dos Ventos',100])
let player702,loaded702=-1,blocked702=false,oldScene702=null
const pair702=[[27,30],[28,29]],slot702=[0,0]
function syncScore702(){
 if(settings.score702===false)return
 const scene=Number(!!activeGame)
 if(oldScene702!==null&&oldScene702!==scene)slot702[oldScene702]^=1
 oldScene702=scene
 songIndex=pair702[scene][slot702[scene]]
}
function stepScore702(muted){
 const m=player702
 if(!m)return
 if(muted){m.pause();m.volume=0;return}
 if(loaded702!==songIndex){
  if(m.volume>.025&&!m.paused){m.volume*=.71;return}
  m.pause();m.volume=0;loaded702=songIndex;blocked702=false
  if(songIndex<27)return
  m.src='assets/trilha702/'+score702[songIndex-27]+'.mp3'
 }
 if(songIndex<27)return
 if(m.paused&&!blocked702){
  blocked702=true
  m.play().then(()=>{blocked702=false}).catch(()=>{})
 }
 const target=Math.min(1,settings.music*.008)
 m.volume+=.18*(target-m.volume)
}
function voice(t,hz,len,volume,wave,end=hz,output=mixer){
 if(!ac||!output||!volume)return
 const o=ac.createOscillator(),g=ac.createGain()
 o.type=wave;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+len)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+Math.min(.012,len*.2));g.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(g).connect(output);o.start(t);o.stop(t+len+.02)
}
function tone(f,d=.1,music=false,end=f){
 if(ac)voice(ac.currentTime,f,d,settings.sfx*.0026,'sine',end,ac.destination)
}
function playStep(t){
 const [,bpm,root,a,b,bass,timbre,drums]=songs[songIndex],len=15/bpm
 const i=beat%16,bar=Math.floor(beat/16),part=Math.floor(bar/4)%4
 const scale=[1,2].includes(timbre)?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11]
 const hz=n=>440*2**((root+scale[n%7]+12*Math.floor(n/7)-69)/12)
 const base=+bass[bar%4]
 const melody=(part===2||bar%4===3?b:a)[i]
 if(songIndex===0){
   const n=[0,7,12,16,14,12,7,4,-3,4,9,12,11,7,4,0,-5,2,7,11,14,11,7,2,-7,0,5,9,12,9,7,5][beat/2%32]
   if(beat%2===0)voice(t,220*2**(n/12),.37,.22,'triangle')
   if(beat%8===0)voice(t,110*2**([0,-3,-5,-7][(beat/8)%4]/12),.82,.23,'triangle')
 }else{
   if(melody&&melody!=='.'){
     const f=hz(parseInt(melody,16)+(part===3?2:0))
     voice(t,f,len*(drums===0?5:2.8),[.28,.095,.09,.22][timbre],['triangle','square','sawtooth','sine'][timbre])
     voice(t+len*1.51,f*2,len*2,.046,'sine')
   }
   if(i===0||i===8)for(const n of [base,base+2,base+4])voice(t,hz(n)/2,len*10,.071,'triangle')
   if(['080e','0468ac','0368be','02468acd'][drums].includes(i.toString(16)))voice(t,hz(base+(i===6?4:0))/4,len*3,.35,'triangle')
   if((drums<2?i%8===0:i%4===0)||i===14&&part===3)voice(t,148,.22,.47,'sine',39)
   if(i%8===4)voice(t,281,.13,.078,'sawtooth',101)
   if(i%2||i===14)voice(t,6440,.044,.023,'square',3510)
 }
 beat++
 if(beat>=256){beat=0;chooseSong(shuffle?1+Math.floor(Math.random()*(songs.length-1)):(songIndex+1)%songs.length,false)}
 return len
}
function chooseSong(n,restart=true){
 let next=(n+songs.length)%songs.length
 while(!songUnlocked(next))next=(next+(n<songIndex?-1:1)+songs.length)%songs.length
 settings.score702=false
 songIndex=next;settings.song=songIndex;A.save('options',settings)
 if(restart){beat=0;nextNote=ac?.currentTime||0;playing=true;if(loaded702===next&&next>=27)player702.currentTime=0}
 if(page==='jukebox')jukebox()
}
function startScore702(){
 if(!player702){
   player702=new Audio();player702.volume=0
   if(settings.score702===false&&songs[settings.song]&&songUnlocked(settings.song))songIndex=+settings.song
   player702.onended=()=>{
    if(settings.score702!==false){
     slot702[oldScene702]^=1;syncScore702()
     if(page==='jukebox')jukebox()
    }else chooseSong(shuffle?Math.floor(Math.random()*songs.length):songIndex+1)
   }
   player702.onerror=()=>{blocked702=true}
   if(window.AudioContext){ac=new AudioContext();mixer=ac.createGain();mixer.connect(ac.destination)}
   setInterval(()=>{
     const muted=!!document.querySelector('#tvBox')||document.hidden||!playing||!settings.music
     syncScore702();stepScore702(muted)
     if(!ac)return
     mixer.gain.setTargetAtTime(muted||songIndex>=27?0:settings.music*.009,ac.currentTime,.04)
     if(muted||ac.state!=='running'||songIndex>=27||!player702.paused)return
     nextNote=Math.max(ac.currentTime,nextNote)
     while(nextNote<ac.currentTime+.12&&songIndex<27)nextNote+=playStep(nextNote)
   },45)
 }
 if(ac?.state==='suspended')ac.resume()
 blocked702=false;syncScore702();stepScore702(!playing||!settings.music||document.hidden||!!document.querySelector('#tvBox'))
}
document.addEventListener('pointerdown',startScore702,{passive:true})
document.addEventListener('keydown',e=>{if(!e.repeat&&!player702)startScore702()})
document.addEventListener('visibilitychange',()=>{if(document.hidden)player702?.pause();else blocked702=false})
function jukebox(){
 const auto=settings.score702!==false
 const list=songs.map(([name],i)=>button(songUnlocked(i)?'track:'+i:'extras','<span>'+String(i+1).padStart(2,'0')+'</span> '+name+(songUnlocked(i)?'':' • Loja'),active(songIndex===i,'tab')))
 panel('jukebox','Rádio Aira','<div class="playerBar"><div><small>'+(playing?'TOCANDO':'PAUSA')+' • '+(auto?'AUTOMÁTICO':songIndex>=27?'TRILHA ORIGINAL':'RETRÔ')+'</small><h2>'+songs[songIndex][0]+'</h2></div>'+button('skip:-1','◀')+button('musicPause',playing?'Pausa':'Ouvir','btn hot')+button('skip:1','▶')+button('shuffle',shuffle?'Aleatório ✓':'Aleatório')+'</div><div class="line">Música <input type="range" data-set="music" value="'+settings.music+'"><output>'+settings.music+'</output>'+button('score702',auto?'✓ Trilha automática':'Trilha automática',active(auto,'tab'))+'</div><small>TRILHA ORIGINAL　 •　 Alterna entre lobby e combate</small><div class="listMusic score702">'+list.slice(27).join('')+'</div><small>COLEÇÃO RETRÔ</small><div class="listMusic">'+list.slice(0,27).join('')+'</div>')
}

