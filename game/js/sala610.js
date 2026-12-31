'use strict'
const palette610=[['Azul','#67caff'],['Vermelho','#ff7483'],['Verde','#59e7b4'],['Ouro','#ffcd68'],['Violeta','#bf99ff']].map(([name,hex])=>({name,hex}))
function glyph610(k){
 const paths={people:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 3a4 4 0 0 1 0 8M17 14a6 6 0 0 1 5 6',copy:'M16 8H8v13h13V8zM15 5V2H3v13h2',shield:'M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 11l3 3 5-5',chat:'M4 4h16q2 0 2 2v10q0 2-2 2h-9l-6 4v-4H4q-2 0-2-2V6q0-2 2-2M7 9h10M7 13h6',send:'M2 3l20 9-20 9 4-9zM6 12h16',go:'M9 5l7 7-7 7',flag:'M5 22V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0'}
 return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
}
function bannerParty610(s){
 const list=s.members.filter(m=>m.id<A.capacity(s.mode)),n=list.filter(m=>m.ready).length,team=palette610[list.find(m=>m.id===s.me)?.color610??A.team(s.mode,s.me)%5]
 return '<div class="partyStatus dock610" style="--side:'+team.hex+'"><i>'+glyph610('people')+'</i><div><b>'+(s.ecos?ecosPartyLabel(s):'Equipe • '+list.length)+'</b><small>'+n+(n===1?' pronto':' prontos')+'</small></div><span id="partyCode610">'+esc25(s.code)+'</span>'+button('network','Gerenciar '+glyph610('go'),'manage610')+'</div>'
}
function roomPanel610(s,mine,players,ready,rulesText){
 const slots=A.roomSlots610(s),teams=A.roomTeams610(s),current=teams.length?A.team(s.mode,s.me):mine?.color610??0
 const name=t=>palette610[t]?.name,hex=t=>palette610[t]?.hex
 const code='<div class="key610"><div><small>Código da sala</small><b id="lobbyCode">'+esc25(s.code)+'</b></div>'+button('copy',glyph610('copy')+' Copiar','copy610')+'</div>'
 const head='<div class="head610">'+code+'<div class="arena610"><b>'+esc25(A.mode(s.mode).name)+'</b><span>'+esc25(A.maps[s.map].name)+' • '+esc25(rulesText)+'</span></div></div>'
 const card=(id,t)=>{
  const m=players.find(m=>m.id===id)
  if(!m)return '<div class="seat610 vacant610"><span>＋</span> '+(s.mode===25?'Vaga livre • Bot':'Vaga livre')+'</div>'
  const mineCard=m===mine,col=hex(m.color610??t)
  return '<div class="seat610 '+(mineCard?'mine610':'')+'" style="--side:'+col+'" title="'+esc25([m.name,m.accountId,m.clan].filter(Boolean).join(' • '))+'">'+gallery610.art(m.hero,m.skin,col,A.trialForm701(s.rules,m))+'<div><b>'+esc25(m.name)+(mineCard?' <em>Você</em>':'')+'</b><small>'+esc25(A.heroes[m.hero].name)+(m.clan?' · '+esc25(m.clan):'')+(s.mode===25?' · '+esc25(A.footballSlotName908(m.footballSlot908)):'')+'</small><span class="'+(m.ready?'ok610':'')+'">'+(partyDuplicate(s,m)?'Xunk repetido • trocar':m.ready?'✓ Pronto':m.wants610!=null?'⇆ Quer '+name(m.wants610):'• Aguardando')+'</span></div></div>'
 }
 const pool=t=>slots.filter(i=>!teams.length||A.team(s.mode,i)===t)
 const blocks=(teams.length?teams:[0]).map(t=>{
  const ids=pool(t)
  return '<div class="squad610" style="--side:'+hex(t)+'"><h4>'+glyph610('shield')+(teams.length?'Time '+name(t):'Jogadores')+'<span>'+players.filter(m=>ids.includes(m.id)).length+' / '+ids.length+'</span></h4><div>'+ids.map(id=>card(id,t)).join('')+'</div></div>'
 }).join('')
 const choice=s.watch?'':(teams.length?teams:[0,1,2,3,4]).map(t=>{
  const sel=t===current
  return '<button type="button" data-do="color610:'+t+'" aria-pressed="'+sel+'" title="'+(teams.length?'Time ':'Cor do anel • ')+name(t)+'" style="--side:'+hex(t)+'"><i></i>'+(sel?'✓ ':'')+name(t)+'</button>'
 }).join('')
 const request=mine?.wants610
 const teamBar=s.watch?'':'<div class="side610"><strong>'+glyph610('flag')+(teams.length?'Trocar equipe':'Cor do anel')+'</strong>'+choice+'</div>'
 const chat='<section class="talk610"><h4>'+glyph610('chat')+' Chat <span>'+(s.members.length-players.length)+' assistindo</span></h4><select id="audience" aria-label="Destinatário"><option value="all">Toda a sala</option>'+(profile.clan?'<option value="-1">Meu clã</option>':'')+s.members.filter(m=>m.id!==s.me).map(m=>'<option data-pid="'+esc25(m.accountId||m.name)+'" value="'+m.id+'">Só '+esc25(m.name)+'</option>').join('')+'</select><div id="chatLog" aria-live="polite"></div><div><input maxlength="120" id="chatbox" aria-label="Mensagem" placeholder="Mensagem…">'+button('talk',glyph610('send')+'<span>Enviar</span>','send610')+'</div></section>'
 const main='<section class="match610"><div class="teams610 '+(!teams.length?'single610':'')+' '+(s.mode===25?'footballRoom804':'')+'" '+(s.mode===25?'style="max-height:58vh;overflow:auto;align-content:start"':'')+'>'+blocks+'</div>'+teamBar+'</section>'
 const other=teams.length&&players.find(q=>q!==mine&&q.wants610===current)
 const hint=request!=null?'Time '+name(request)+' cheio. Aguardando troca. Escolha sua cor para cancelar.':other?esc25(other.name)+' quer trocar. Selecione '+name(A.team(s.mode,other.id))+' para aceitar.':players.length<(s.cup?.bracket?4:2)?'Aguardando mais jogadores':s.watch?'Você está assistindo':s.mode===25?'11 × 11 • Bot nas vagas livres':teams.length?'Começa quando todos estiverem prontos':'A cor do anel não altera os aliados'
 const controls=(s.mode===25&&!s.watch?button('footballPosition908','Posição: '+A.footballSlotName908(mine?.footballSlot908),'btn'):'')+button('cancel','Sair','leave610')+button('friends','Convidar','invite610')+(s.watch?'<b>Espectador</b>':button('ready',partyDuplicate(s,mine)?'Xunk repetido':mine?.ready?'Cancelar pronto':s.ecos&&!ecosPartyCanReady(s)?'Etapa incompatível':'✓ Pronto','launch610',partyDuplicate(s,mine)||!!s.ecos&&!ecosPartyCanReady(s)))
 const footer='<div id="readyActions" class="go610"><div><b>'+ready+' / '+players.length+' prontos</b><small>'+hint+'</small></div>'+controls+'</div>'
 const event=s.ecos?'<div>'+ecosPartyLabel(s)+' • '+(players.every(m=>A.ecosSame(s.ecos,m.ecosEligible))?'Todos na mesma etapa.':'Aguardando aliados na mesma etapa.')+' '+button('ecosRoomMenu','Ver desafio','btn')+(s.host?button('ecosUnselect','Desmarcar evento (manter equipe)','btn'):'')+'</div>':''
 const prior=document.querySelector('.teams610'),scroll=prior?.scrollTop||0,open=document.querySelector('.roomTools')?.open
 panel('room',s.ecos?'Sala • '+A.ecosName(s.ecos):s.rules.teamPractice?'Sala • Treino em equipe':'Sala Online',seriesPanel()+'<div class="room610">'+head+'<div class="space610">'+main+chat+'</div>'+event+'<div class="tools610"><small>'+esc25(s.status||'Sala aberta')+'</small>'+roomTools(s)+'</div></div>',!!s.party,footer)
 const view=document.querySelector('.teams610')
 view.scrollTop=scroll
 const seat=view.querySelector('.mine610')
 if(seat&&(!prior||prior.dataset.slot!==String(s.me))){const rect=seat.getBoundingClientRect(),box=view.getBoundingClientRect();if(rect.top<box.top||rect.bottom>box.bottom)view.scrollTop+=rect.top-box.top-34}
 view.dataset.slot=s.me
 if(open)document.querySelector('.roomTools').open=true
}

function victory610(s,p,result,done){
 const state=matchPresentation
 state.reset()
 const quiet=document.createElement('div')
 quiet.className='quiet611';state.node=quiet;document.body.append(quiet)
 state.timer=setTimeout(()=>{
  if(state.node!==quiet)return
  quiet.remove();state.node=null;state.timer=null
  showWinners611(s,p,result,done)
 },2000)
}
function showWinners611(s,p,result,done){
 const state=matchPresentation
 const winners=s.players.filter(q=>!q.bench&&q.team===s.winner)
 const draw=s.winner===-1
 const solo=winners.length===1,team=palette610[s.winner]
 const champions=winners.slice(0,5)
 const label=draw?'Empate':solo?'Vitória individual':winners.length>5?'Fim de partida':team?'Time '+team.name+' venceu':'Equipe vencedora'
 const node=document.createElement('div')
 node.className='victory610';node.setAttribute('role','status');node.setAttribute('aria-live','polite')
 state.node=node
 const names=champions.map(q=>'<div><canvas></canvas><b>'+esc25(q.name)+'</b><small>'+esc25(A.heroes[q.hero]?.name||'')+'</small></div>').join('')
 node.innerHTML='<div class="stage610"><header><small>'+esc25(A.mode(s.mode).name)+'　/　'+esc25(A.maps[s.map].name)+'</small><h1>'+label+'</h1></header><div class="winners610" style="--n:'+Math.max(1,champions.length)+'">'+(names||'<strong>◆</strong>')+'</div><footer>'+result+'</footer></div>'
 document.body.append(node)
 node.querySelectorAll('canvas').forEach((c,i)=>{const q=champions[i];turntable(c,q.hero,q.skin||0,true,!!q.evolved)})
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const dur=reduced?130:535
 const reveal=()=>{
  if(state.node!==node)return
  state.node=null;state.timer=null
  try{done()}finally{
   const panel=document.querySelector('#modal:not([hidden]) .panel')
   const opts={duration:dur,easing:'cubic-bezier(.32,.01,.25,1)',fill:'backwards'}
   const move=(d)=>reduced?{opacity:0}:{transform:'translateX('+d+'vw)'}
   panel?.animate?.([move(100),{transform:'translateX(0)',opacity:1}],opts)
   node.animate?.([{transform:'translateX(0)',opacity:1},move(-100)],opts)
   setTimeout(()=>node.remove(),dur)
  }
 }
 state.timer=setTimeout(reveal,2000)
}
function resultScreen611(s,me,best,loot,medal,watch){
 const fmt=n=>Math.round(Number(n)||0).toLocaleString('pt-BR')
 const stat=(v)=>{const [label,n]=A.metric611(s,v);return label==='Sobreviveu'?(n?'Sim':'—'):['Escolta (m)','Controle (s)'].includes(label)?n.toFixed(1):fmt(n)}
 const label=A.metric611(s,best)[0]
 const ranking=s.players.filter(p=>!p.bench&&(![12,17].includes(s.mode)||p.team===0))
 const sides=new Set(ranking.map(p=>p.team)).size===2
 ranking.sort((a,b)=>sides?a.team-b.team||A.starOrder611(s,a,b):A.starOrder611(s,a,b))
 const rows=ranking.map(p=>{
  const accent=sides?palette610[p.team]?.hex:p.team===s.winner?'#ffce72':'#7797b5'
  return '<div class="stat611 '+(p===best?'ace611 ':'')+(p===me&&!watch?'me611':'')+'" style="--side:'+accent+'"><div><b>'+(p===best?'★ ':'')+esc25(p.name)+(p===me&&!watch?' • Você':'')+'</b><small>'+esc25(A.heroes[p.hero].name)+'</small></div><strong>'+stat(p)+'</strong><span>'+(label==='Abates'?fmt(p.deaths):fmt(p.kills)+' / '+fmt(p.deaths))+'</span><span>'+fmt(p.damage)+'</span><span>'+fmt(p.healing)+'</span></div>'
 }).join('')
 const score=sides?'<b class="score611">'+s.score.map(n=>fmt(n)).join(' × ')+(s.penalties?' • Pên. '+s.penalties.score.join(' × '):'')+'</b>':''
 const top='<div class="scoretop611">'+icon(A.mode(s.mode).icon)+'<b>'+esc25(A.mode(s.mode).name)+'</b><small>'+esc25(A.maps[s.map].name)+'</small>'+score+'</div>'
 const star='<aside><b>★　CRAQUE　★</b><canvas id="celebrate"></canvas><h2>'+esc25(best.name)+'</h2><span>'+esc25(A.heroes[best.hero].name)+'</span><strong>'+label+'　'+stat(best)+'</strong></aside>'
 const head='<div class="stat611 statHead611"><span>Jogador</span><span>'+label+'</span><span>'+(label==='Abates'?'Quedas':'A / Q')+'</span><span>Dano</span><span>Cura</span></div>'
 const prizes=s.teamPractice?'Treino • Sem recompensas':watch?'Espectador':['+'+loot.xp+' XP','+'+loot.coins+' ouro','+'+medal.mastery+' maestria',loot.trophies?(loot.trophies>0?'+':'')+loot.trophies+' troféus':'',s.ranked?'Liga '+(medal.delta>=0?'+':'')+medal.delta:'',loot.rankGems?'+'+loot.rankGems+' Vandais':'',medal.title?A.titles[me.hero]:''].filter(Boolean).map(x=>'<b>'+x+'</b>').join('')
 return '<section class="result611">'+top+'<div class="pod611">'+star+'<div class="rank611">'+head+rows+'</div></div><div class="gain611">'+prizes+'</div></section>'
}
