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
// Result tables consume only counters actually supplied by the battle state.
// Old/partial network snapshots leave unavailable fields as em dashes.
function resultScreen611(s,me,best,loot,medal,watch){
 const format=n=>Number.isFinite(n)?Math.round(n).toLocaleString('pt-BR'):'—';
 const decimal=n=>Number.isFinite(n)?n.toLocaleString('pt-BR',{maximumFractionDigits:1}):'—';
 const value=(p,k)=>Number.isFinite(p?.matchStats920?.[k])?p.matchStats920[k]:undefined;
 const stat=(key,label,read,short=label,formatter=format)=>({key,label,short,read,formatter});
 const counted=(key,label,short=label)=>stat(key,label,p=>value(p,key),short);
 const fight=[stat('kills','Abates',p=>p.kills),stat('deaths','Quedas',p=>p.deaths),stat('damage','Dano',p=>p.damage),stat('healing','Cura',p=>p.healing)];
 const roster=s.players.filter(p=>!p.bench&&(![12,17].includes(s.mode)||p.team===0));
 const present=(key)=>roster.some(p=>Number.isFinite(value(p,key)));
 const optional=(key,label,short=label)=>present(key)?[counted(key,label,short)]:[];
 let cols;
 if(s.mode===2)cols=[counted('goals','Gols'),counted('assists','Assistências','Assist.'),...optional('saves','Defesas'),...fight];
 else if(s.mode===25)cols=[counted('goals','Gols'),counted('assists','Assistências','Assist.'),counted('shotsOn','Chutes no alvo','No alvo'),counted('shotsOff','Chutes para fora','Fora'),counted('fouls','Faltas'),counted('passesCompleted','Passes certos','Passes ✓'),fight[0],...optional('saves','Defesas'),fight[1]];
 else if(s.mode===22)cols=[stat('points','Pontos',p=>Number.isFinite(value(p,'points'))?value(p,'points'):Number.isFinite(p.objective611)?p.objective611:p.matchStats920?A.metric611(s,p)[1]:undefined),...optional('assists','Assistências','Assist.'),...fight];
 else{
   const metric=A.metric611(s,best||me||roster[0]),label=metric[0];
   const raw=p=>label==='Sobreviveu'?A.metric611(s,p)[1]:label==='Abates'?p.kills:label==='Dano'?p.damage:(Number.isFinite(p.objective611)||p.matchStats920)?A.metric611(s,p)[1]:undefined;
   const primary=stat('objective',label,raw,label,label==='Sobreviveu'?(n=>Number.isFinite(n)?n?'Sim':'Não':'—'):['Escolta (m)','Controle (s)','Coroa (s)'].includes(label)?decimal:format);
   cols=['Abates','Dano'].includes(label)?fight:[primary,...fight];
 }
 const rating=p=>{const n=A.mvpRating920?.(s,p);return Number.isFinite(n)?n:null;};
 const order=(a,b)=>{const x=rating(a),y=rating(b);return x!==null&&y!==null&&y!==x?y-x:A.starOrder611(s,a,b);};
 const sides=new Set(roster.map(p=>p.team)).size===2&&!A.survival(s.mode);
 const ranked=roster.slice().sort((a,b)=>sides?a.team-b.team||order(a,b):order(a,b));
 best=best||ranked[0]||me;
 const playerName=p=>p?.name||A.heroes[p?.hero]?.name||'Xunk';
 const heroName=p=>A.heroes[p?.hero]?.name||'Xunk';
 const teamColor=t=>palette610[t]?.hex||'#a4c5e0';
 const teamName=t=>palette610[t]?.name||'Equipe '+(t+1);
 const winner=s.winner,draw=winner===-1,won=winner===me?.team;
 const tone=watch?'neutral':draw?'draw':won?'win':'loss',outcome=s.teamPractice?'TREINO CONCLUÍDO':watch?'FIM DE PARTIDA':draw?'EMPATE':won?'VITÓRIA':'DERROTA';
 const mode=A.mode(s.mode),arena=A.maps[s.map]?.name||'Arena',time=Number.isFinite(s.t)?Math.floor(s.t):null;
 const duration=time==null?'':Math.floor(time/60)+':'+String(time%60).padStart(2,'0');
 const sideScore=sides&&Array.isArray(s.score)&&s.score.length>=2;
 const scoreVal=i=>Number.isFinite(s.score?.[i])?format(s.score[i])+(s.mode===13?'%':''):'—';
 const score=sideScore?'<div class="resultScore920"><div style="--side:#62caff"><small>AZUL</small><b>'+scoreVal(0)+'</b></div><span>×</span><div style="--side:#ff7587"><small>VERMELHO</small><b>'+scoreVal(1)+'</b></div>'+(s.penalties?.score?'<small class="pen920">Pênaltis '+s.penalties.score.map(format).join(' × ')+'</small>':'')+'</div>':'<div class="resultScore920 solo920"><div><small>'+(draw?'RESULTADO':watch?'VENCEDOR':'PLACAR FINAL')+'</small><b>'+(draw?'Empate':watch?esc25(teamName(winner)):Number.isFinite(me?.place)?me.place+'º lugar':esc25(outcome))+'</b></div></div>';
 const top='<header class="resultHero920 '+tone+'"><div class="resultMode920"><span class="modeGlyph920">'+icon(mode.icon)+'</span><div><small>PARTIDA ENCERRADA'+(duration?' • '+duration:'')+'</small><h2>'+esc25(mode.name)+'</h2><p>'+esc25(arena)+'</p></div></div>'+score+'<div class="resultOutcome920"><span>'+outcome+'</span><small>'+(sides?(draw?'Equipes empatadas':teamName(winner)+' venceu'):watch?'Espectador':s.teamPractice?'Sem recompensas':'Fim de partida')+'</small></div></header>';
 const reasonRaw=A.mvpReason920?.(s,best);
 const objective=A.metric611(s,best);
 const mvpPoints=rating(best);
 const reason=typeof reasonRaw==='string'&&reasonRaw.trim()?reasonRaw:objective[0]+': '+(objective[0]==='Sobreviveu'?(objective[1]?'Sobreviveu':'Eliminado'):decimal(objective[1]));
 // The MVP is selected by the same authoritative function passed by the
 // caller to the model turntable. All shown contributions use real counters.
 const starStats=cols.map(c=>({c,n:c.read(best)})).filter(x=>Number.isFinite(x.n)&&x.n>0&&x.c.key!=='deaths').slice(0,3);
 const ace='<aside class="resultAce920"><div class="aceHeader920"><span>★</span><b>CRAQUE DA PARTIDA</b><span>★</span></div><div class="aceName920"><h2>'+esc25(playerName(best))+'</h2><span>'+esc25(heroName(best))+'</span>'+(best?.id===me?.id&&!watch?'<small>VOCÊ</small>':'')+'</div><div class="aceStage920"><canvas id="celebrate"></canvas></div>'+(mvpPoints!==null?'<div class="aceRating920"><b>'+mvpPoints.toLocaleString('pt-BR',{maximumFractionDigits:2})+'</b><small>PONTOS DE CONTRIBUIÇÃO</small></div>':'')+'<p class="aceReason920">'+esc25(reason)+'</p>'+(starStats.length?'<div class="aceStats920">'+starStats.map(({c,n})=>'<div><b>'+c.formatter(n)+'</b><small>'+esc25(c.short)+'</small></div>').join('')+'</div>':'')+'</aside>';
 const head='<thead><tr><th scope="col">Jogador / Xunk</th>'+cols.map(c=>'<th scope="col" title="'+esc25(c.label)+'">'+esc25(c.short)+'</th>').join('')+'</tr></thead>';
 let lastTeam=null;
 const rows=ranked.map(p=>{
   const isBest=p.id===best?.id,isMe=p.id===me?.id&&!watch,accent=sides?teamColor(p.team):p.team===winner?'#ffce72':'#7894b5';
   let group='';if(sides&&p.team!==lastTeam){lastTeam=p.team;const n=ranked.filter(q=>q.team===p.team).length;group='<tr class="resultTeam920" style="--side:'+accent+'"><th colspan="'+(cols.length+1)+'" scope="rowgroup"><span>● TIME '+esc25(teamName(p.team).toUpperCase())+'</span><small>'+n+' jogadores'+(p.team===winner?' • Vencedor':'')+'</small></th></tr>';}
   const portrait=gallery610.art(p.hero,0,accent,false);
   const cells=cols.map(c=>{const raw=c.read(p),unknown=!Number.isFinite(raw);return '<td class="'+(unknown?'noData920':'')+'" '+(unknown?'title="Estatística não registrada"':'')+'>'+c.formatter(raw)+'</td>';}).join('');
   return group+'<tr class="resultRow920 '+(isBest?'resultMvpRow920 ':'')+(isMe?'resultMeRow920':'')+'" style="--side:'+accent+'" data-result-player="'+p.id+'"><th scope="row"><div class="resultPlayer920">'+portrait+'<div><b>'+esc25(playerName(p))+'</b><small>'+esc25(heroName(p))+'</small></div><span class="resultTags920">'+(isBest?'<em>★ CRAQUE</em>':'')+(isMe?'<em class="youTag920">VOCÊ</em>':'')+'</span></div></th>'+cells+'</tr>';
 }).join('');
 const table='<section class="resultTable920"><div class="tableHead920"><div><small>DESEMPENHO DA PARTIDA</small><h3>'+(s.series?'Estatísticas da última partida':'Estatísticas')+'</h3></div><span>'+ranked.length+' jogadores</span></div><div class="resultScroll920" tabindex="0" aria-label="Tabela de estatísticas da partida, role para ver todos os jogadores"><table class="resultStats920" style="--cols:'+cols.length+'">'+head+'<tbody>'+rows+'</tbody></table></div><p class="tableLegend920"><span>★ Craque</span><span>— Não registrado</span><span>Deslize para ver todas as estatísticas</span></p></section>';
 const prizes=s.teamPractice?[]:watch?[]:[
   Number.isFinite(loot.xp)?['star','XP','+'+format(loot.xp)]:null,Number.isFinite(loot.coins)?['coin','Ouro','+'+format(loot.coins)]:null,Number.isFinite(medal.mastery)?['trophy','Maestria','+'+format(medal.mastery)]:null,
   loot.trophies?['trophy','Troféus',(loot.trophies>0?'+':'')+format(loot.trophies)]:null,
   s.ranked?['trophy','Liga',(medal.delta>=0?'+':'')+format(medal.delta)]:null,
   loot.rankGems?['gem','Vandais','+'+format(loot.rankGems)]:null,
   medal.title?['crown','Título',A.titles[me.hero]]:null].filter(Boolean);
 const gain='<section class="resultGain920"><div><small>PROGRESSO</small><h3>Recompensas</h3></div><div class="resultRewards920">'+(s.teamPractice?'<p>Treino • Sem recompensas</p>':watch?'<p>Espectador</p>':prizes.map(([glyph,label,amount])=>'<div class="reward920">'+icon(glyph)+'<div><b>'+esc25(amount)+'</b><small>'+esc25(label)+'</small></div></div>').join(''))+'</div></section>';
 return '<section class="result611 result920">'+top+'<div class="resultBody920">'+ace+table+'</div>'+gain+'</section>';
}
