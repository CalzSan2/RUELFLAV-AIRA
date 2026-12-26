'use strict'
window.chrome?.webview?.addEventListener('message',e=>{
 window.nativeFull=e.data==='full'
 if(page==='settings')options()
})
document.addEventListener('fullscreenchange',()=>{
 if(document.fullscreenElement)navigator.keyboard?.lock?.(['Escape']).catch(()=>{})
})
function clock54(){
 const sec=86399-Math.floor((Date.now()/1000-10800)%86400)
 return 'Renova em '+[Math.floor(sec/3600),Math.floor(sec/60)%60,sec%60].map(x=>String(x).padStart(2,'0')).join(':')
}
function modes54(){
 const groups={'Sobrevivência':[1,7,8,15],'Robozão':[17,12],'Futebol':[2],'Combate':[3,10,11,14],'Objetivos':[0,4,5,6,9,13,18],'Eventos':[16]}
 const filter=['',...Object.keys(groups)].map(g=>button('modeGroup:'+g,g||'Todos','filter54 '+(g===modeGroup?'chosen':''))).join('')
 const ids=groups[modeGroup]||[mode,...Object.values(groups).flat().filter(i=>i!==mode)]
 const cards=ids.map(i=>{
  const m=A.mode(i),current=!ranked&&mode===i,limit=i===17?5:A.capacity(i)
  const size=({1:'Solo',7:'Duplas',8:'Trios',11:'Duelo',12:'Cooperativo',15:'Solo',16:'Battle Royale',17:'Cooperativo'})[i]||'3 × 3'
  return button('mode:'+i,icon(m.icon)+'<div><small>'+(current?'✓ ATUAL  •  ':'')+size+'  /  '+limit+' vagas</small><h3>'+m.name+'</h3><p>'+m.info+'</p></div>','tile54 '+(current?'chosen ':'')+'t'+(i%4))
 }).join('')
 panel('modes','Escolha o modo',button('rankMode',icon('trophy')+'<div><small>COMPETITIVO  /  3 × 3</small><h2>Ranqueada '+(ranked?'✓':'')+'</h2>Roleta de modo e arena · 2 banimentos · Primeira equipe a vencer 2 partidas</div><b>Jogar MD3 ›</b>','rank54')+
 '<div class="filters54">'+filter+'</div>'+(modeGroup==='Eventos'?topoTile():'')+'<div class="tiles54">'+cards+'</div>')
}
function gallery54(id){
 const h=A.heroes[id]
 if(!h?.origin)return
 const group=A.snImages.map((n,i)=>button('galeria:'+(i+27),art(i+27)+'<span>'+A.heroes[i+27].name+'</span>','mini54 '+(id===i+27?'chosen':''))).join('')
 panel('galeria','SORTEP NIAK  /  27 Xunks','<div class="archive54"><section class="gallery54">'+group+'</section><section class="stage54"><small>ORIGINAL   /   MODELO DE ARENA</small><div class="pair54">'+art(id)+'<canvas id="preview54"></canvas></div><small>'+h.role+'   •   Arraste o modelo para girar</small><h2>'+h.name+'</h2><p><strong>'+h.attack+'</strong>  ·  '+A.basicInfo[id]+'</p><p><strong>Super  /  '+h.superName+'</strong>  ·  '+A.superInfo[id]+'</p><div class="line">'+button('train54:'+id,'Treinar','btn hot')+button('heroes','Coleção')+button('shop','Loja')+'</div></section></div>')
 turntable(el('preview54'),id,0)
}
function legacyAction(k,v){
 if(k==='galeria')gallery54(+v)
 else if(k==='train54'&&A.heroes[+v]?.origin){
   if(room)return toast('Saia da sala para treinar')||true
   online=false;startGame(A.create(3,0,[A.member(profile,+v)],true),0)
 }else if(k==='ban54'){if(page==='draft54')selection54?.(+v)}
 else return false
 return true
}
let selection54=null
function draft54(net){
 const captain=!net||net.host,roster=[]
 if(net){
   net.spinning=true
   for(const m of net.members)if(m.id<A.capacity(net.mode))roster[m.id]=m
   if(captain)for(const ch of net.channels.values())sendPacket(ch,{type:'draft54'})
 }else roster[0]=A.member(profile)
 const protectedIds=new Set(roster.filter(Boolean).map(m=>m.hero))
 const pool=A.heroes.filter(h=>!protectedIds.has(h.id)&&!A.ownerControls?.blocked?.includes(h.id))
 const opp=pool[Math.floor(Math.random()*pool.length)]
 const heading='<div class="rankInfo54">'+A.mode(mode).name+'   /   '+A.maps[map].name+'   •   MELHOR DE 3</div>'
 const choices=pool.filter(h=>h!==opp)
 const row=choices.map(h=>button('ban54:'+h.id,(h.origin?art(h.id):'<b>'+h.name.slice(0,2)+'</b>')+'<span>'+h.name+'</span>','ban54')).join('')
 panel('draft54','Ranqueada  /  Banimentos',heading+(captain?'<h2>Banimento rival · '+opp.name+'</h2><p>Escolha um Xunk para tirar da série. As escolhas da equipe estão protegidas.</p><div class="bans54">'+row+'</div>':'<h2>O líder está escolhendo o banimento…</h2>'),false)
 if(!captain)return
 let timer
 selection54=id=>{
   if(!choices.some(h=>h.id===id)||page!=='draft54'||net&&room!==net)return
   clearTimeout(timer);selection54=null
   const bans=[id,opp.id]
   const g=A.configure(A.create(mode,map,roster,false,A.day(),bans),{ranked:true})
   g.series={score:[0,0],bans}
   if(net){
     g.code=net.code
     for(const m of net.members){const ch=net.channels.get(m.key);if(ch)ch.slot=m.id}
     startPeer(net,g)
   }else startGame(g,0)
 }
 if(net){const pick=selection54;timer=setTimeout(()=>{if(selection54===pick)pick(choices[0].id)},30000)}
}
function advance54(g,net){
 if(!g.series||!g.ranked)return false
 const {score,bans}=g.series
 if(g.winner===0||g.winner===1)score[g.winner]++
 if(Math.max(...score)>=2)return false
 if(net){net.done=true;net.live=false;net.spinning=true;clearInterval(net.tick)}
 resetGame()
 panel('between54','Ranqueada  /  Melhor de três','<div class="mid54"><small>'+(g.winner===-1?'EMPATE • REPETIR PARTIDA':'PLACAR DA SÉRIE')+'</small><h1>'+score.join(' × ')+'</h1><h2>'+A.mode(g.mode).name+'  /  '+A.maps[g.map].name+'</h2>Próxima partida em instantes…</div>',false)
 if(!net||net.host)setTimeout(()=>{
   if(page!=='between54'||net&&room!==net)return
   const next=A.configure(A.create(g.mode,g.map,g.players,false,g.day,bans),{ranked:true})
   next.players.forEach((p,i)=>p.bot=g.players[i].bot||!!net&&!net.members.some(m=>m.id===i))
   next.series=g.series
   if(net){next.code=net.code;startPeer(net,next)}else startGame(next,0)
 },3000)
 return true
}
