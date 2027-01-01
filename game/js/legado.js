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
// Four independent mode cards. Events remain in the same selector until their own end.
let rotationTimer916=null,rotationSignature916='';
function rotationClock916(){const now=Date.now();for(const node of document.querySelectorAll('[data-rotation-end]'))node.textContent=A.rotationCountdown916(+node.dataset.rotationEnd,now);for(const node of document.querySelectorAll('[data-event-end]'))node.textContent=eventCountdown916(+node.dataset.eventEnd,now);}
function rotationCasual916(){return !ranked&&!room?.ecos&&!room?.cup&&!room?.rules?.teamPractice&&!room?.flareReplay916;}
function rotationLobbyMode916(){
 if(activeGame||room||queueRun||soloRankSpin||!rotationCasual916())return;
 if(!A.rotationOpen916(mode)){mode=A.rotationDefault916(mode);map=A.sportsMap(mode,0);}
}
function rotationLobbyLabel916(){
 const slot=A.rotationSlot916(mode);if(!rotationCasual916()||!slot)return '';
 return ' • <span class="rotationLobbyTimer916" data-rotation-end="'+slot.end+'">'+A.rotationCountdown916(slot.end)+'</span>';
}
function modeCard916(slot){
 const i=slot.id,m=A.mode(i),current=!ranked&&mode===i,limit=A.capacity(i),party=room?.party;
 const size=({25:'11 × 11',24:'1 × 1',1:'Solo',7:'Duplas',8:'Trios'})[i]||'3 × 3';
 const disabled=!!party&&(!A.teamMode(i)||room.members.filter(m=>m.id<A.capacity(room.mode)).length>A.roomSlots610({...room,ecos:null,mode:i,rules:{ranked:false}}).length);
 const artClass=slot.slot===0?'s0':slot.slot===1?'s1':slot.slot===2?'s3':'s4';
 const countdown=A.rotationCountdown916(slot.end),colorClass='rotSlot'+slot.slot;
 return button('mode:'+i,'<span class="rot916-time"><span>● '+slot.category.toUpperCase()+'</span><b>Troca em <i data-rotation-end="'+slot.end+'">'+countdown+'</i></b></span><span class="rot916-banner">'+icon(m.icon)+'<span><strong>'+m.name+'</strong><small>'+size+' • '+limit+' vagas</small></span>'+(current?'<em>✓</em>':'')+'</span><span class="rot916-art '+artClass+'">'+icon(m.icon)+'<span class="rot916-select">'+(disabled?'Equipe incompatível':current?'SELECIONADO':'JOGAR ESTE MODO')+'</span></span><span class="rot916-info">'+m.info+'</span>', 'rotation916-card '+colorClass+(current?' selected':'')+(disabled?' unavailable':''),disabled);
}
function eventCountdown916(end,now=Date.now()){
 const seconds=Math.max(0,Math.ceil((end-now)/1000)),days=Math.floor(seconds/86400),hours=Math.floor(seconds/3600)%24,mins=Math.floor(seconds/60)%60;
 return seconds<=0?'Encerrado':days?days+'d '+hours+'h':hours?hours+'h '+mins+'min':mins?mins+'min':seconds+'s';
}
function rotationEventRibbon916(cmd,theme,title,subtitle,status,progress,total,end,art,emblem){
 const artMarkup=art?'<img class="eventRibbonPortrait916" src="assets/retratos710/'+art+'.webp" alt="">':'';
 const time=end?'<span class="eventRibbonUntil916">TERMINA EM <b data-event-end="'+end+'"></b></span>':'<span class="eventRibbonUntil916">EVENTO ESPECIAL</span>';
 const meter=Number.isFinite(progress)&&total>0?'<span class="eventRibbonMeter916"><span><i style="width:'+Math.min(100,Math.max(0,100*progress/total))+'%"></i></span><b>'+progress+'/'+total+'</b></span>':'';
 return button(cmd,'<span class="eventRibbonArt916" aria-hidden="true">'+artMarkup+'<span class="eventRibbonIcon916">'+icon(emblem)+'</span></span><span class="eventRibbonCopy916"><span class="eventRibbonTag916">✦ '+status+'</span><strong>'+title+'</strong><small>'+subtitle+'</small>'+meter+'</span><span class="eventRibbonRight916">'+time+'<span class="eventRibbonGo916">ABRIR EVENTO '+icon('next')+'</span></span>','eventRibbon916 eventTheme916-'+theme);
}
function rotationEvents916(){
 const now=Date.now(),out=[];
 if(flareVisible611())out.push(rotationEventRibbon916('flare611','light','Guardiões da Luz','Coleção de 7 recompensas • Desbloqueie Íris',A.ready611(profile)?'RESGATE DISPONÍVEL':A.open611(now)?'EVENTO ATIVO':'RESGATE FINAL',Math.min(7,A.next611(profile)),7,A.open611(now)?A.light611.end:null,38,'star'));
 for(const [c,cmd,theme,art] of [[A.ecosConfig,'ecosMenu','nucleus',36],[A.ascensao702,'ascensao702','rise',40]])if(A.ecosOpen(now,c.id)){
   const state=A.ecosState(profile,c.id),wins=A.ecosCompleted(profile,c.id)?12:state?.wins?.reduce((a,b)=>a+b,0)||0;
   out.push(rotationEventRibbon916(cmd,theme,c.name,ecosLobbyLine(c.id),state?.status==='complete'?'CONCLUÍDO':state?.status==='eliminated'?'TENTATIVA ENCERRADA':'DESAFIO ATIVO',Math.min(12,wins),12,c.end,art,'crystal'));
 }
 const run=A.tournament907.validRun(profile.tournament907Run),q=run&&A.tournament907.derive(run);
 out.push(rotationEventRibbon916('tournament907','cup','Torneio AIRA • Copa 3v3',q?.status==='active'?q.label:'32 equipes • 10 baús + 500 troféus','COMPETIÇÃO',q?.status==='active'?Math.min(7,run.results.length):null,7,null,null,'trophy'));
 return out.join('');
}
function modes54(){
 rankStyle901();clearInterval(rotationTimer916);
 const slots=A.rotationSlots916(),cards=slots.map(modeCard916).join(''),events=rotationEvents916();
 rotationSignature916=slots.map(x=>x.id+':'+x.end).join('|');
 panel('modes','Selecionar modo','<section class="modes59 rotation916"><div class="rotation916-heading"><span class="rotation916-live">● AO VIVO</span><h2>Modos de jogo</h2><p>Quatro modos • cada cartão dura 3 horas, com trocas independentes.</p></div><div class="rotation916-grid">'+cards+'</div><div class="rotation916-section"><h3>EVENTOS ATIVOS</h3><span>Disponíveis enquanto durar o evento</span></div><div id="rotation916Events" class="rotation916-events">'+events+'</div><div class="rotation916-section"><h3>COMPETITIVO E CRIAÇÃO</h3><span>Fora da rotação casual</span></div>'+button('center',icon('trophy')+'<div><small>COMPETITIVO / 3 × 3</small><h2>Ranqueada '+(ranked?'✓':'')+'</h2>Roleta de modo e arena · banimentos · melhor de 3</div><b>Ver ranqueada ›</b>','rank54')+button('editor',icon('flag')+'<div><h3>Criar arena</h3><small>Desenhar, importar e compartilhar</small></div>','rankEditor901')+'</section>');
 rotationClock916();rotationTimer916=setInterval(()=>{if(page!=='modes'||!document.querySelector('.rotation916')){clearInterval(rotationTimer916);return;}const following=A.rotationSlots916(),ev=rotationEvents916(),signature=following.map(x=>x.id+':'+x.end).join('|');if(signature!==rotationSignature916){rotationSignature916=signature;const grid=document.querySelector('.rotation916-grid');if(grid)grid.innerHTML=following.map(modeCard916).join('');}const eventEl=el('rotation916Events');if(eventEl&&eventEl.dataset.content916!==ev){eventEl.dataset.content916=ev;eventEl.innerHTML=ev;}rotationClock916();},1000);
}
if(typeof window!=='undefined')setInterval(()=>{if(typeof page==='undefined'||typeof mode==='undefined')return;rotationClock916();if(page||activeGame||room||queueRun||soloRankSpin)return;const old=mode;rotationLobbyMode916();if(old!==mode){home();toast('A rotação mudou • '+A.mode(mode).name+' disponível.');}},1000);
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
