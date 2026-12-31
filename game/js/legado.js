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
 rankStyle901();
 const groups={'Sobrevivência':[1,7,8],'Esportes':[2,25,22],'Combate':[24,3,20],'Objetivos':[5,13,19,18,26,27],'Eventos':[26,27]}
 const filter=['',...Object.keys(groups)].map(g=>button('modeGroup:'+g,g||'Todos','filter54 '+(g===modeGroup?'chosen':''))).join('')
 const ids=[...new Set(groups[modeGroup]||[mode,...Object.values(groups).flat().filter(i=>i!==mode)])].filter(A.activeMode)
 const cards=ids.map(i=>{
  const m=A.mode(i),current=!ranked&&mode===i,limit=i===17?5:A.capacity(i)
  const size=({25:'11 × 11',24:'1 × 1',1:'Solo',7:'Duplas',8:'Trios',11:'Duelo',12:'Cooperativo',15:'Solo',16:'Battle Royale',17:'Cooperativo'})[i]||'3 × 3'
  const tag=i===25?'2 × 5:00 • 11 × 11':i===22?'21 PTS • 2:30':i===23?'15 PTS • 3:00':i===2?'2:00 + PRORROGAÇÃO':''
  const info=i===22?'Arremesse mirando na cesta. Use o passe para roubar de perto ou toque para um aliado. A posse dura 12 segundos.':i===23?'Use até 3 toques por equipe. Ataque de perto ou levante para um aliado. Ganhe com 2 de vantagem ou ao chegar a 21.':m.info
  return button('mode:'+i,'<span class="scene59 s'+([1,7,8,16].includes(i)?0:i%5+1)+'">'+icon(m.icon)+(tag?'<b class="sport88">'+tag+'</b>':'')+'</span><div><small>'+(current?'✓ ATUAL  •  ':'')+size+'  /  '+limit+' vagas</small><h3>'+m.name+'</h3><p>'+info+'</p></div>','tile54 '+(current?'chosen ':'')+'t'+(i%4),!!room?.party&&[1,15,16].includes(i))
 }).join('')
 panel('modes','Modos de jogo','<section class="modes59">'+button('center',icon('trophy')+'<div><small>COMPETITIVO  /  3 × 3</small><h2>Ranqueada '+(ranked?'✓':'')+'</h2>Roleta de modo e arena · 6 banimentos individuais · Primeira equipe a vencer 2 partidas</div><b>Ver ranqueada ›</b>','rank54')+
 button('editor',icon('flag')+'<div><h3>Criar arena</h3><small>Desenhar, importar e compartilhar</small></div>','rankEditor901')+'<div class="filters54">'+filter+'<input type="search" id="find59" placeholder="Buscar no grupo" aria-label="Buscar modo"></div>'+(!modeGroup||modeGroup==='Eventos'?flareTile611()+ecosTile()+ecosTile(A.ascensao702.id)+tournamentTile907()+talkTiles912():'')+'<div class="tiles54">'+cards+'</div><p id="empty59" hidden>Nenhum modo neste grupo. Tente outra busca.</p></section>')
 const norm59=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
 el('find59').oninput=ev=>{
  let found=0
  for(const card of document.querySelectorAll('.modes59 .tile54, .modes59 .flareCard611, .modes59 .topoModeTile, .modes59 .rank54, .modes59 .rankEditor901')){
   card.hidden=!norm59(card.innerText||card.textContent).includes(norm59(ev.target.value))
   if(!card.hidden)found++
  }
  el('empty59').hidden=!!found
 }
}
function legacyAction(k,v){
 if(k==='slide56'){const count=slides88().length;slide56=(slide56+Number(v)+count)%count;el('feature56').outerHTML=carousel56()}
 else if(k==='store56'){marketPage=1;shop()}

 else if(k==='train54'&&A.heroes[+v]?.origin||k==='trial56'&&A.heroes[+v]){
   playTrial651(+v,profile.skins[+v]||0,0)
 }else if(k==='ban54'){if(page==='draft54')selection54?.(+v)}
 else return false
 return true
}
let selection54=null
// Cada canal ocupa uma única vaga. O anfitrião resolve escolhas simultâneas.
let draftState611=null
function draft54(net){
 if(net&&!net.host)return
 const slots=Array.from({length:6},(_,i)=>net?net.members.find(m=>m.id===i):i===0?A.member(profile):null)
 const pool=A.heroes.filter(h=>A.banAllowed611(h.id)&&!A.ownerControls?.blocked?.includes(h.id)).map(h=>h.id)
 if(net)net.spinning=true
 const d=draftState611={net,slots,pool,bans:Array(6).fill(null),round:Date.now(),stage:'ban',until:Date.now()+25000,pending:[],timer:null}
 if(net)net.draft611=d
 clearTimeout(d.timer)
 d.timer=setTimeout(()=>advanceDraft611(d,true),25000)
 advanceDraft611(d)
}
function publishDraft611(d){
 const packet={type:'draft611',round:d.round,stage:d.stage,bans:d.bans.slice(),pending:d.pending.slice(),names:d.slots.map((m,i)=>m?m.name:'Bot '+(i+1)),heroes:d.slots.map(m=>m?.hero??null),seconds:Math.max(0,d.until-Date.now()),pool:d.pool}
 if(d.net)for(const ch of d.net.channels.values())sendPacket(ch,packet)
 draftPage611(d.net,packet)
}
function draftVote611(d,index,msg){
 if(!d||d!==draftState611||d.net&&d.net!==room||msg.round!==d.round||!Number.isInteger(index)||!d.slots[index])return
 if(d.stage==='ban'&&msg.type==='ban611'&&d.bans[index]===null&&d.pool.includes(msg.hero)&&!d.bans.includes(msg.hero))d.bans[index]=msg.hero
 else if(d.stage==='pick'&&msg.type==='repick611'&&d.pending.includes(index)&&A.canJoinHero(msg.member)&&!d.bans.includes(msg.member.hero)&&!A.teamHeroTaken(d.net?.mode??mode,d.slots,index,msg.member.hero)){
  const m=d.slots[index],p=safeMember(msg.member)
  for(const key of ['hero','skin','evolved','gange','hasGear','level','talent','gadget','secretEntitlement'])m[key]=p[key]
  d.pending=d.pending.filter(i=>i!==index)
 }else{publishDraft611(d);return}
 advanceDraft611(d)
}
function advanceDraft611(d,timeout=false){
 if(!d||d!==draftState611||d.net&&(d.net!==room||d.net.live))return
 const {net,slots,bans}=d
 if(d.stage==='ban'){
  if(!timeout&&slots.some((p,i)=>p&&bans[i]===null))return publishDraft611(d)
  clearTimeout(d.timer)
  for(let i=0;i<6;i++)if(bans[i]===null){
   const unused=d.pool.filter(id=>!bans.includes(id))
   bans[i]=unused[Math.floor(Math.random()*unused.length)]
  }
  d.pending=slots.map((p,i)=>p&&bans.includes(p.hero)?i:-1).filter(i=>i>=0)
  d.stage='pick';d.until=Date.now()+15000
  timeout=false
  if(d.pending.length)d.timer=setTimeout(()=>advanceDraft611(d,true),15000)
 }
 if(d.stage!=='pick')return
 if(d.pending.length&&!timeout)return publishDraft611(d)
 clearTimeout(d.timer)
 for(const i of d.pending)Object.assign(slots[i],A.teamLoan(slots[i],A.teamFallback(net?.mode??mode,slots,i,bans)))
 d.pending=[];d.stage='done';d.until=Date.now()+1600
 publishDraft611(d)
 d.timer=setTimeout(()=>{
  if(d!==draftState611||net&&room!==net)return
  selection54=null;draftState611=null
  if(net){net.draft611=null;for(const m of net.members){const ch=net.channels.get(m.key);if(ch)ch.slot=m.id}}
  if(net?.renderNet)return requestDedicated(net,bans)
  const g=A.configure(A.create(net?.mode??mode,net?.map??map,slots,false,A.day(),bans),{ranked:true})
  g.series={score:[0,0],bans,rankId901:A.rankId901()}
  if(net){g.code=net.code;startPeer(net,g)}else startGame(g,0)
 },1600)
}
let draftClock611
function draftPage611(net,d){
 if(!Array.isArray(d.bans)||d.bans.length!==6||!d.bans.every(id=>id===null||A.banAllowed611(id)))return
 if(net?.privateTrial)interruptPrivateTrial651(net);
 const me=net?net.me:0,pick=d.stage==='pick',done=d.stage==='done',can=!net?.watch&&!done&&(pick?d.pending.includes(me):d.bans[me]===null)
 const pool=can?(pick?A.collectionHeroes(profile).filter(h=>A.canUseHero(profile,h.id)):A.heroes.filter(h=>d.pool.includes(h.id)&&A.banAllowed611(h.id))).filter(h=>!d.bans.includes(h.id)&&(!pick||!A.teamHeroTaken(net?.mode??mode,(d.heroes||[]).map((hero,id)=>({id,hero})),me,h.id))):[]
 const row=d.bans.map((id,i)=>'<div class="'+(i%2?'red611':'')+'"><small>'+esc25(String(d.names[i]).slice(0,16))+(i===me?' • Você':'')+'</small><b>'+(id===null?'…':esc25(A.heroes[id].name))+'</b></div>').join('')
 const cards=pool.map(h=>button('ban54:'+h.id,gallery610.art(h.id,0)+'<b>'+esc25(h.name)+'</b>','choice611')).join('')
 const title=done?'Seis banimentos confirmados':!can?(net?.watch?'Acompanhando a seleção':'Aguardando os outros jogadores'):pick?'Seu Xunk foi banido. Escolha um substituto':'Escolha um Xunk para banir da série'
 const prev=document.querySelector('.picks611')?.scrollTop||0
 panel('draft54','Ranqueada • Melhor de três','<div class="draft611"><div><strong>'+esc25(A.mode(net?.mode??mode).name)+' • '+esc25(A.maps[net?.map??map].name)+'</strong><b id="clock611"></b></div><h2>'+title+'</h2><section>'+row+'</section><p>'+(pick?'A troca só vale para esta série. Ao fim do tempo, um Xunk disponível e diferente dos aliados assume as vagas sem escolha.':done?'Os Xunks acima ficam fora de todas as partidas da série.':'Um banimento por jogador. Finn fica disponível. Escolhas pendentes são automáticas.')+'</p><div class="picks611">'+cards+'</div></div>',false)
 if(can)document.querySelector('.picks611').scrollTop=prev
 clearInterval(draftClock611)
 const expires=Date.now()+Math.max(0,Math.min(25000,d.seconds))
 const tick=()=>{const elc=el('clock611');if(!elc)return clearInterval(draftClock611);elc.textContent=done?'MD3':Math.max(0,Math.ceil((expires-Date.now())/1000))+' s'}
 tick();draftClock611=setInterval(tick,250)
 selection54=!can?null:id=>{
  if(!pool.some(h=>h.id===id)||net&&room!==net)return
  selection54=null
  const msg=pick?{type:'repick611',member:A.member(profile,id),round:d.round}:{type:'ban611',hero:id,round:d.round}
  if(net&&!net.host)sendPacket(net.uplink,msg)
  else draftVote611(draftState611,me,msg)
 }
}

function advance54(g,net){
 if(!g.series||!g.ranked)return false
 const {score,bans}=g.series
 if(g.winner===0||g.winner===1)score[g.winner]++
 if(Math.max(...score)>=2)return false
 if(net){net.done=true;net.live=false;net.spinning=true;clearInterval(net.tick)}
 finishScene(g,g.players[net?.me??0]||g.players[0],()=>{
 resetGame()
 panel('between54','Ranqueada  /  Melhor de três','<div class="mid54"><small>'+(g.winner===-1?'EMPATE • REPETIR PARTIDA':'PLACAR DA SÉRIE')+'</small><h1>'+score.join(' × ')+'</h1><h2>'+A.mode(g.mode).name+'  /  '+A.maps[g.map].name+'</h2>Próxima partida em instantes…</div>',false)
 if(!net||net.host&&!net.dedicated)setTimeout(()=>{
   if(page!=='between54'||net&&room!==net)return
   const botSeats=g.players.filter(p=>net?!net.members.some(m=>m.id===p.id):p.bot).map(p=>p.id)
   const next=A.configure(A.create(g.mode,g.map,g.players,false,g.day,bans,{botSeats}),{ranked:true})
   next.players.forEach((p,i)=>p.bot=g.players[i].bot||!!net&&!net.members.some(m=>m.id===i))
   next.series=g.series
   if(net){next.code=net.code;startPeer(net,next)}else startGame(next,0)
 },2600)
 })
 return true
}

let railLight611=false,slide56=0,railEcos88=false,railAsc702=false
function slides88(){
 railEcos88=A.ecosOpen();railAsc702=A.ecosOpen(Date.now(),A.ascensao702.id);railLight611=flareVisible611()
 return [
 ...(flareVisible611()?[['flare611','Especial • 7 dias','Guardiões da Luz',flareCaption611(),'vulcao-ai']]:[]),
 ...(railAsc702?[['ascensao702','Especial • 7 dias','Ascensão dos Xunks',ecosLobbyLine(A.ascensao702.id),'espaco-ai']]:[]),
 ...(railEcos88?[['ecosMenu','Evento especial','Ecos do Núcleo',ecosLobbyLine(),'espaco-ai']]:[]),
 ['story','História','A origem de Aira',(profile.chapter||0)+' de 30 fases','dojo-ai'],
 ]
}
function carousel56(){
 const deck=slides88();slide56%=deck.length
 const [cmd,tag,title,desc,bg]=deck[slide56]
 return '<aside class="rail56" id="feature56"><div class="feature56" style="--scene:url(assets/sortep/'+bg+'.png)">'+button('slide56:-1','‹','prev56')+button(cmd,'<small>'+tag+'</small><strong>'+title+'</strong><span>'+desc+'</span><i>'+deck.map((_,i)=>i===slide56?'●':'○').join(' ')+'</i>','event56')+button('slide56:1','›','next56')+'</div>'+button('club',icon('crown')+' Comunidade','btn')+button('center',icon('trophy')+' Ranqueada','btn')+'</aside>'
}
function previewShop56(id){
 const h=A.heroes[id]
 if(!h||h.origin||A.isRetiredHero(id))return
 panel('store56','Loja  /  '+h.name,'<div class="xunkOverview"><div class="preview">'+xunkPortrait(id,0)+'</div><div><small>'+h.role+' • '+A.rarities[h.rarity]+'</small><h2>'+h.name+'</h2>'+h.bio+'</div></div><div class="move"><b>'+h.attack+'</b><p>'+A.basicInfo[id]+'</p></div><div class="move"><b>Super • '+h.superName+'</b><p>'+A.superInfo[id]+'</p></div><div class="gear56"><b>'+A.gear56[id][0]+'</b><p>'+A.gear56[id][1]+'</p></div><div class="line">'+button('store56','Voltar à loja')+button('trial56:'+id,A.isMaintenanceHero(id)?'Em manutenção':'Treinar','btn',A.isMaintenanceHero(id))+(h.story?button('story','Fase '+h.story,'btn hot'):button('buy:hero:'+id,A.isMaintenanceHero(id)?'Em manutenção':'Comprar • '+xunkPrice(h),'btn hot',A.isMaintenanceHero(id)))+'</div>')
}
pages.store56=()=>{marketPage=1;shop()}
