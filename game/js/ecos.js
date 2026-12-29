'use strict';
// Public deployment calendar; never shifts on log-in and never reveals a Xunk.
// Offline/P2P saves use the existing local/cloud profile trust model.
A.ecosConfig=Object.freeze({id:'ecos-nucleo-20261228',start:Date.parse('2026-12-28T12:00:00Z'),end:Date.parse('2027-01-04T12:00:00Z'),modes:Object.freeze([2,5,13,19]),winsPer:3,maxLosses:3,retry:500});
A.ecosOpen=(now=Date.now())=>now>=A.ecosConfig.start&&now<A.ecosConfig.end;
A.ecosState=p=>p.ecosEvent?.id===A.ecosConfig.id?p.ecosEvent:null;
A.ecosStage=e=>e?e.wins.findIndex(n=>n<A.ecosConfig.winsPer):0;
A.ecosDesc=(p,now=Date.now())=>{const e=A.ecosState(p),stage=A.ecosStage(e);return A.ecosOpen(now)&&e?.status==='active'&&stage>=0?{id:A.ecosConfig.id,stage}:null};
A.ecosValid=(d,mode,now=Date.now())=>!!(A.ecosOpen(now)&&d&&d.id===A.ecosConfig.id&&Number.isInteger(d.stage)&&d.stage>=0&&d.stage<A.ecosConfig.modes.length&&A.ecosConfig.modes[d.stage]===mode);
A.ecosSame=(a,b)=>!a&&!b||!!a&&!!b&&a.id===b.id&&a.stage===b.stage;
A.ecosStart=(p,now=Date.now())=>{if(!A.ecosOpen(now)||A.ecosState(p)||p.items?.includes('hero:36'))return false;p.ecosEvent={id:A.ecosConfig.id,attempt:1,wins:[0,0,0,0],losses:0,status:'active',seen:[],pending:null};return true};
A.ecosRetry=(p,now=Date.now())=>{const e=A.ecosState(p);if(!A.ecosOpen(now)||e?.status!=='eliminated'||!Number.isFinite(p.gems)||p.gems<A.ecosConfig.retry)return false;p.gems-=A.ecosConfig.retry;e.attempt++;e.wins=[0,0,0,0];e.losses=0;e.status='active';e.pending=null;return true};
function ecosLoss(e){e.losses=Math.min(A.ecosConfig.maxLosses,e.losses+1);if(e.losses>=A.ecosConfig.maxLosses)e.status='eliminated'}
A.ecosAbandon=(p,now=Date.now())=>{const e=A.ecosState(p);if(!A.ecosOpen(now)||e?.status!=='active'||!e.pending)return false;const id=e.pending.match;e.pending=null;if(!e.seen.includes(id)){e.seen.push(id);ecosLoss(e)}return true};
A.ecosTag=(s,d,now=Date.now())=>{if(!A.ecosValid(d,s.mode,now)||s.teamPractice||s.practice||s.ranked||s.rapid||s.power||s.noSuper||typeof s.sinalMatchId!=='string')return false;s.ecos={id:d.id,stage:d.stage,match:s.sinalMatchId};return true};
A.ecosGameValid=(s,d)=>!!s&&(!d&&!s.ecos||!!d&&!!s.ecos&&A.ecosSame(d,s.ecos)&&s.ecos.match===s.sinalMatchId&&A.ecosConfig.modes[d.stage]===s.mode&&!s.teamPractice&&!s.practice&&!s.ranked&&!s.rapid&&!s.power&&!s.noSuper);
A.ecosBegin=(p,s,v,now=Date.now())=>{
 const e=A.ecosState(p),d=A.ecosDesc(p,now);if(!v||s.players?.[v.id]!==v||v.bench||!A.ecosGameValid(s,d)||!d||e.seen.includes(s.ecos.match))return false;
 if(e.pending?.match===s.ecos.match)return true;
 if(e.pending)return false; // Only the explicit confirmation can forfeit another match.
 if(e.status!=='active')return false;
 e.pending={match:s.ecos.match,stage:d.stage,attempt:e.attempt};return true
};
A.ecosAward=(p)=>{const e=A.ecosState(p);if(e?.status==='complete'&&Array.isArray(e.wins)&&e.wins.length===A.ecosConfig.modes.length&&e.wins.every(n=>n===A.ecosConfig.winsPer)&&typeof A.grantFelix==='function')return A.grantFelix(p);return false};
A.ecosRecord=(p,s,v,now=Date.now())=>{
 const e=A.ecosState(p);if(!A.ecosOpen(now)||!e||e.status!=='active'||!e.pending||!v||s.players?.[v.id]!==v||v.bench||s.practice||s.ranked||s.winner==null||![-1,0,1].includes(s.winner))return null;
 const d=A.ecosDesc(p,now);if(!A.ecosGameValid(s,d)||!d||e.pending.match!==s.ecos.match||e.pending.attempt!==e.attempt||e.pending.stage!==d.stage||e.seen.includes(s.ecos.match))return null;
 e.seen.push(s.ecos.match);e.pending=null;
 const result=s.winner===v.team?'win':s.winner===-1?'draw':'loss';
 if(result==='win'){e.wins[d.stage]=Math.min(A.ecosConfig.winsPer,e.wins[d.stage]+1);if(e.wins.every(n=>n===A.ecosConfig.winsPer)){e.status='complete';A.ecosAward(p)}}
 else if(result==='loss')ecosLoss(e);
 return {result,wins:e.wins.reduce((a,b)=>a+b,0),losses:e.losses,status:e.status,stage:d.stage}
};
const ecosFinish=A.finish;
A.finish=(p,s,v)=>{const loot=ecosFinish(p,s,v);const result=A.ecosRecord(p,s,v);if(result){loot.ecos=result;if(typeof window!=='undefined')A.save('profile',p)}return loot};

// Browser UI, installed only when the normal menu/runtime is available.
function ecosTile(){
 if(!A.ecosOpen())return '';
 return button('ecosMenu',icon('crystal')+'<span><b>ECOS DO NÚCLEO</b><small>'+ecosLobbyLine()+'</small></span>'+icon('next'),'topoModeTile ecoTile88')
}
function ecosLobbyLine(){
 const e=A.ecosState(profile)
 if(e?.status==='complete'||A.ownsSecretHero(profile))return 'Concluído • Prêmio liberado'
 if(e?.status==='eliminated')return 'Tentativa encerrada'
 if(e?.pending)return 'Partida pendente'
 if(!e)return '12 vitórias • Entrada grátis'
 return e.wins.reduce((t,x)=>t+x,0)+'/12 vitórias • '+e.losses+'/3 derrotas'
}
function ecosSave(){
 A.save('profile',profile)
 if(typeof document!=='undefined'){
  const desc=document.querySelector('#feature56 [data-do="ecosMenu"] span')
  if(desc)desc.textContent=ecosLobbyLine()
 }
}
function ecosClock(){
 const t=Math.max(0,Math.ceil((A.ecosConfig.end-Date.now())/1000)),pad=x=>String(x).padStart(2,'0')
 return (t>=86400?Math.floor(t/86400)+'d ':'')+[Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map(pad).join(':')
}
function ecosResult(r){
 const i=A.ecosStage(A.ecosState(profile)),done=r.status==='complete'
 const next=done?'Prêmio desbloqueado':r.status==='eliminated'?'Tentativa encerrada':r.result==='draw'?'Empate • Sem penalidade':i>r.stage?'Etapa concluída • A seguir, '+A.modes[A.ecosConfig.modes[i]].name:r.losses===2?'Última chance':'Ecos do Núcleo'
 return '<div class="ecoResult88"><b>'+next+'</b><span>'+r.wins+'/12 vitórias　'+r.losses+'/3 derrotas</span></div>'
}
let ecosConfirm88=null
function ecosMenu(ask=''){
 ecosConfirm88=null
 if(!A.ecosOpen()){modeGroup='Eventos';modes();return toast('Este evento não está disponível.')}
 const c=A.ecosConfig,e=A.ecosState(profile),stage=A.ecosStage(e)
 if(e?.status==='complete'&&A.ecosAward(profile))ecosSave()
 const own=A.ownsSecretHero(profile),wins=e?.wins||c.modes.map(()=>0),total=wins.reduce((a,b)=>a+b,0),loss=e?.losses||0
 const done=own||e?.status==='complete',out=e?.status==='eliminated',pending=e?.pending,limit=c.maxLosses
 const label=done?'Concluído':out?'Tentativa encerrada':pending?'Partida pendente':loss===limit-1?'Última chance':!e?'Evento especial':'Tentativa '+e.attempt+'　/　Etapa '+(stage+1)
 const head='<div class="ecoHero88"><div class="ecoCore88" aria-hidden="true"><i></i></div><div class="ecoFront88"><small>'+label+'</small><h2>'+(done?'Prêmio liberado':out?'Fim da tentativa':A.modes[c.modes[stage]].name)+'</h2><div><strong>'+total+' / 12</strong> vitórias <span>·</span> <b>'+loss+' / '+limit+'</b> derrotas</div></div><div class="ecoTime88"><small>Tempo restante</small><b data-ecos-clock>'+ecosClock()+'</b></div></div>'
 const stages=c.modes.map((m,i)=>{
  const cleared=wins[i]===c.winsPer,current=i===stage&&!out&&!done
  return '<li class="'+(cleared?'cleared':current?'current':'')+'" '+(current?'aria-current="step"':'')+'><small>0'+(i+1)+'　'+(cleared?'Concluída':current?'Atual':wins[i]+' / '+c.winsPer)+'</small>'+icon(A.modes[m].icon)+'<b>'+A.modes[m].name+'</b><div aria-label="'+wins[i]+' de '+c.winsPer+' vitórias">'+Array.from({length:c.winsPer},(_,n)=>'<i class="'+(n<wins[i]?'won':'')+'"></i>').join('')+'</div></li>'
 }).join('')
 const btn=(id,t,cls='',disabled=false)=>button('ecos'+id,t,'btn '+cls,disabled)
 const code='<input id="ecosCode" placeholder="AIRA-XXX.XXX" aria-label="Código da equipe" maxlength="14" autocomplete="off" spellcheck="false">'
 let controls,info='Vença 3 vezes em cada modo. A terceira derrota elimina. Empates não contam. Uma nova tentativa custa '+c.retry+' Vandais.'
 if(done){info='Desafio concluído. A recompensa é sua mesmo depois que o evento acabar.';controls=btn('Roster','Ver meus Xunks','hot')}
 else if(ask==='retry'&&out||ask==='abandon'&&pending){
  const retry=ask==='retry'
  ecosConfirm88={ask,attempt:e.attempt,match:pending?.match}
  info=retry?'Gastar '+c.retry+' Vandais e zerar o placar desta tentativa? Saldo após a compra de uma nova tentativa — '+(profile.gems-c.retry)+' Vandais.':'Registrar uma derrota por abandono? '+(loss===limit-1?'Isso encerra sua tentativa.':'Você perderá a chance de reconectar.')
  controls='<div class="ecoActions88">'+btn('Menu','Voltar')+btn('Confirm',retry?'Confirmar • '+c.retry+' Vandais':'Confirmar abandono','red')+'</div>'
 }else if(!e)controls=btn('Start','Começar de graça','hot')
 else if(out){
  info='Você atingiu o limite de derrotas. Recomeçar zera o placar.'+(profile.gems<c.retry?' Faltam '+(c.retry-profile.gems)+' Vandais.':'')
  controls=btn('Retry','Recomeçar • '+c.retry+' Vandais','hot',profile.gems<c.retry)
 }else if(pending){
  info=pending.solo?'Partida local interrompida. Registre o abandono para continuar.':'Uma partida ficou sem resultado. Use o código da equipe para voltar ou registre uma derrota por abandono.'
  controls='<div class="ecoActions88">'+(pending.solo?'':code+btn('Resume','Reconectar','hot'))+btn('Abandon','Abandonar partida','red')+'</div>'
 }else{
  const localOnly=typeof window!=='undefined'&&window.localAira
  info=A.modes[c.modes[stage]].info
  controls=room?.party?'<div class="ecoActions88">'+(room.host?btn('SelectTeam','Selecionar evento na equipe','hot'):btn('Team','Voltar à equipe','hot'))+'</div><p>Todos os aliados devem estar na mesma etapa.</p>':'<div class="ecoActions88">'+btn('Solo','Jogar com bots','hot')+(localOnly?'':btn('Online','Buscar online'))+btn('Host','Criar equipe')+'</div><div class="ecoActions88">'+code+btn('Join','Entrar com código')+'</div>'
 }
 panel('ecosMenu','Ecos do Núcleo','<section class="eco88">'+head+'<ol>'+stages+'</ol><section class="ecoFoot88"><p>'+info+'</p>'+controls+'</section><div class="ecoRules88">'+(done?'12 vitórias • 4 etapas':'Prêmio secreto permanente　/　3 derrotas eliminam　/　Empate não conta')+'</div></section>')
 if(typeof document!=='undefined'){
  const codeField=document.getElementById('ecosCode')
  if(codeField&&pending?.code)codeField.value=pending.code
  if(codeField)codeField.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();codeField.nextElementSibling.click()}}
  if(ask)document.querySelector('.ecoFoot88 [data-do="ecosMenu"]')?.focus()
 }
}
// A free first attempt can be joined from an ordinary invitation. Joining alone
// never charges, abandons a match or consumes a paid retry.
A.ecosEligible=(p,code='',now=Date.now())=>{
 if(!A.ecosOpen(now)||p.items?.includes('hero:36'))return null;
 const e=A.ecosState(p);
 if(!e)return {id:A.ecosConfig.id,stage:0};
 if(e.pending&&(!code||e.pending.code!==code))return null;
 return A.ecosDesc(p,now);
};
function ecosPartyEligible(s){return A.ecosEligible(profile,s.code)}
function ecosPartyLabel(s){return 'Ecos do Núcleo • Etapa '+(s.ecos.stage+1)+'/4'}
function ecosPartyCanReady(s){return !s.ecos||A.ecosValid(s.ecos,s.mode)&&A.ecosSame(s.ecos,ecosPartyEligible(s))&&!A.ecosState(profile)?.pending}
function ecosPartyCommit(s){
 if(!ecosPartyCanReady(s))return false;
 if(s.ecos&&!A.ecosState(profile)){if(!A.ecosStart(profile))return false;ecosSave()}
 return true;
}
function ecosSelectTeam(){
 const s=room,d=A.ecosEligible(profile);
 if(!s?.party||!s.entered||!s.host||s.live||s.spinning||s.resultOpen)return toast('Somente o líder de uma equipe livre pode selecionar o evento.');
 if(!d||!A.ecosValid(d,A.ecosConfig.modes[d.stage]))return toast('Regularize a tentativa do evento primeiro.');
 if(s.members.length>3)return toast('O evento permite até três aliados. Reduza a equipe.');
 const incompatible=s.members.filter(m=>m.key!==0&&!A.ecosSame(d,m.ecosEligible));
 if(incompatible.length)return toast('Etapa incompatível: '+incompatible.map(m=>cleanName(m.name)).join(', ')+'. Todos precisam estar na mesma etapa.');
 if(!A.ecosState(profile)){A.ecosStart(profile);ecosSave()}
 s.ecos=d;s.topo=false;s.rules={ranked:false,rapid:false,power:false,noSuper:false};
 s.mode=mode=A.ecosConfig.modes[d.stage];s.map=map=0;ranked=false;topoMode=false;s.rankDrawn=false;
 s.members.forEach((m,i)=>{m.id=i*2;m.ready=false;const ch=s.channels.get(m.key);if(ch)ch.slot=m.id});
 s.members[0].ecosEligible=d;
 closePanel();publish(s);
}
function ecosPartyStatus(s){
 if(!s?.party||s.live)return;
 const d=ecosPartyEligible(s);
 if(s.host){const m=s.members.find(m=>m.key===0);if(m){m.ecosEligible=d;m.ecosPending=!!A.ecosState(profile)?.pending;}}
 else sendPacket(s.uplink,{type:'ecosStatus',eligible:d,pending:!!A.ecosState(profile)?.pending});
}
function ecosPrepare(){if(!A.ecosOpen())return toast('Evento encerrado.');if(room||queueRun||activeGame||soloRankSpin)return toast('Saia da partida ou equipe antes de continuar.');const desc=A.ecosDesc(profile);if(!desc||A.ecosState(profile).pending)return toast('Inicie ou regularize sua tentativa.');topoMode=false;ranked=false;mode=A.ecosConfig.modes[desc.stage];map=0;return desc}
function ecosPlaySolo(){const desc=ecosPrepare();if(!desc)return;online=false;soloRankSpin=true;const chosen=A.sinalArena(mode);showRankSpin(null,mode,chosen,()=>{soloRankSpin=false;if(!A.ecosSame(A.ecosDesc(profile),desc))return ecosMenu();map=chosen;const g=A.configure(A.create(mode,map,[A.member(profile)]),{});if(!A.ecosTag(g,desc))return ecosMenu();startGame(g,0)})}
function ecosPlayOnline(){const desc=ecosPrepare();if(desc){if(window.localAira){toast('Busca automática requer o jogo online. Use Criar equipe ou Jogar com bots.');return ecosMenu()}return searchMatch(desc)}}
function ecosPlayTeam(host){const code=host?makeCode():parseCode(el('ecosCode').value);const desc=ecosPrepare();if(!desc)return;online=true;return openRoom(host,code,false,null,false,desc)}
function ecosResume(){const e=A.ecosState(profile),desc=A.ecosDesc(profile);if(!desc||!e?.pending||room||queueRun||activeGame)return toast('Não há partida pendente disponível.');const code=parseCode(el('ecosCode').value);if(e.pending.code&&code!==e.pending.code)return toast('Use o código da partida pendente.');mode=A.ecosConfig.modes[desc.stage];map=0;online=true;ranked=false;topoMode=false;return openRoom(false,code,false,null,false,desc)}
function ecosContinue(){
 const s=room;
 if(s?.party&&s.ecos&&!s.live&&!s.lobbyLost&&A.ecosOpen()&&A.ecosEligible(profile)){
  s.resultOpen=false;s.done=false;s.entered=true;ecosPartyStatus(s);
  if(s.host)publish(s);
  ecosMenu();return;
 }
 if(s&&!s.live)disconnectRoom(s);ecosMenu()
}
function ecosAction(k){
 if(k==='ecosMenu'){ecosMenu();return true}
 if(k==='ecosContinue'){ecosContinue();return true}
 if(k==='ecosStart'){if(A.ecosStart(profile))ecosSave();ecosMenu();return true}
 if(k==='ecosRoster'&&A.ownsSecretHero(profile)){focusId=A.secretHeroId;xunkClass='';heroes();return true}
 if(k==='ecosRetry'){ecosMenu('retry');return true}
 if(k==='ecosConfirm'){
  const intent=ecosConfirm88,e=A.ecosState(profile)
  ecosConfirm88=null
  if(!intent||!e||intent.attempt!==e.attempt||intent.match!==e.pending?.match)return true
  if(intent.ask==='retry'?A.ecosRetry(profile):A.ecosAbandon(profile))ecosSave()
  else toast('Confira o saldo e o prazo do desafio.')
  ecosMenu();return true
 }
 if(k==='ecosSelectTeam'){ecosSelectTeam();return true}
 if(k==='ecosTeam'){closePanel();home();roomDetails(room);return true}
 if(k==='ecosResume'){ecosResume();return true}
 if(k==='ecosAbandon'){ecosMenu('abandon');return true}
 if(k==='ecosSolo'){ecosPlaySolo();return true}
 if(k==='ecosOnline'){ecosPlayOnline();return true}
 if(k==='ecosHost'||k==='ecosJoin'){ecosPlayTeam(k==='ecosHost');return true}
 return false;
}
if(typeof window!=='undefined')setInterval(()=>{if(typeof page==='undefined'||typeof slide56==='undefined')return;if(!page&&!activeGame&&document.querySelector('#feature56')&&railEcos88!==A.ecosOpen()){slide56=0;el('feature56').outerHTML=carousel56()}if(page==='ecosMenu'){if(!A.ecosOpen()){modeGroup='Eventos';modes();return}const clock=document.querySelector('[data-ecos-clock]');if(clock)clock.textContent=ecosClock()}else if(page==='modes'&&typeof modeGroup!=='undefined'&&(modeGroup==='Eventos'||!modeGroup)){const card=document.querySelector('.modes59 [data-do="ecosMenu"]');if(!!card!==A.ecosOpen())modes()}},1000);
