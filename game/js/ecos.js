'use strict';
// Each challenge has an independent calendar, attempt, reward and receipt history.
A.ecosConfig=Object.freeze({id:'ecos-nucleo-20261228',name:'Ecos do Núcleo',start:Date.parse('2026-12-28T12:00:00Z'),end:Date.parse('2027-01-04T12:00:00Z'),modes:Object.freeze([2,5,13,19]),winsPer:3,maxLosses:3,retry:500});
A.ascensao702=Object.freeze({id:'ascensao-xunks-20261229',name:'Ascensão dos Xunks',start:Date.parse('2026-12-29T03:40:00Z'),end:Date.parse('2027-01-05T03:40:00Z'),modes:Object.freeze([2,5,13,19]),winsPer:3,maxLosses:3,retry:null});
A.ecosConfigFor=(d=A.ecosConfig.id)=>{const id=typeof d==='object'?d?.id:d;return id===A.ecosConfig.id?A.ecosConfig:id===A.ascensao702.id?A.ascensao702:null};
A.ecosMode=d=>A.ecosConfigFor(d)?.modes[d?.stage];
A.ecosName=d=>A.ecosConfigFor(d)?.name||'Evento';
A.ecosOpen=(now=Date.now(),id=A.ecosConfig.id)=>{const c=A.ecosConfigFor(id);return !!c&&now>=c.start&&now<c.end};
A.ecosState=(p,id=A.ecosConfig.id)=>{const c=A.ecosConfigFor(id);if(!c)return null;const e=c===A.ecosConfig?p.ecosEvent:p.ascensaoEvent702;return e?.id===c.id?e:null};
A.ecosStage=e=>e?e.wins.findIndex(n=>n<(A.ecosConfigFor(e)?.winsPer||3)):0;
A.ecosDesc=(p,now=Date.now(),id=A.ecosConfig.id)=>{const c=A.ecosConfigFor(id),e=A.ecosState(p,id),stage=A.ecosStage(e);return c&&A.ecosOpen(now,id)&&e?.status==='active'&&stage>=0?{id:c.id,stage}:null};
A.ecosValid=(d,mode,now=Date.now())=>{const c=A.ecosConfigFor(d);return !!(d&&c&&A.ecosOpen(now,c.id)&&Number.isInteger(d.stage)&&d.stage>=0&&d.stage<c.modes.length&&c.modes[d.stage]===mode)};
A.ecosSame=(a,b)=>!a&&!b||!!a&&!!b&&a.id===b.id&&a.stage===b.stage;
// Replay is a per-account eligibility capability, never a match-level reward flag.
A.ecosCompleted=(p,id=A.ecosConfig.id)=>A.ecosState(p,id)?.status==='complete'||id===A.ecosConfig.id&&p.items?.includes('hero:36');
A.ecosCanJoin=(d,eligible)=>!!d&&!!eligible&&d.id===eligible.id&&(eligible.replay===true||d.stage===eligible.stage);
A.ecosReplayDesc=(p,stage,now=Date.now(),id=A.ecosConfig.id)=>{const d={id,stage};return A.ecosCompleted(p,id)&&A.ecosValid(d,A.ecosMode(d),now)?d:null};
A.ecosInviteCompatible=(p,d,code,now=Date.now())=>{const e=A.ecosEligible(p,code,now,d?.id);return A.ecosValid(d,A.ecosMode(d),now)&&!!e&&e.id===d.id&&(A.ecosCanJoin(d,e)||d.helperInvite===true)};
A.ecosStart=(p,now=Date.now(),id=A.ecosConfig.id)=>{const c=A.ecosConfigFor(id);if(!c||!A.ecosOpen(now,id)||A.ecosState(p,id)||c===A.ecosConfig&&p.items?.includes('hero:36'))return false;const e={id:c.id,attempt:1,wins:[0,0,0,0],losses:0,status:'active',seen:[],pending:null};if(c===A.ecosConfig)p.ecosEvent=e;else p.ascensaoEvent702=e;return true};
A.ecosRetry=(p,now=Date.now(),id=A.ecosConfig.id)=>{const c=A.ecosConfigFor(id),e=A.ecosState(p,id);if(!c||c.retry===null||!A.ecosOpen(now,id)||e?.status!=='eliminated'||!Number.isFinite(p.gems)||p.gems<c.retry)return false;p.gems-=c.retry;e.attempt++;e.wins=[0,0,0,0];e.losses=0;e.status='active';e.pending=null;return true};
function ecosLoss(e){const c=A.ecosConfigFor(e);e.losses=Math.min(c.maxLosses,e.losses+1);if(e.losses>=c.maxLosses)e.status='eliminated'}
A.ecosAbandon=(p,now=Date.now(),id=A.ecosConfig.id)=>{const e=A.ecosState(p,id);if(A.ecosCompleted(p,id)||!A.ecosOpen(now,id)||e?.status!=='active'||!e.pending)return false;const match=e.pending.match;e.pending=null;if(!e.seen.includes(match)){e.seen.push(match);ecosLoss(e)}return true};
A.ecosTag=(s,d,now=Date.now())=>{if(!A.ecosValid(d,s.mode,now)||s.teamPractice||s.practice||s.ranked||s.rapid||s.power||s.noSuper||typeof s.sinalMatchId!=='string')return false;s.ecos={id:d.id,stage:d.stage,match:s.sinalMatchId};return true};
A.ecosGameValid=(s,d)=>!!s&&(!d&&!s.ecos||!!d&&!!s.ecos&&A.ecosSame(d,s.ecos)&&s.ecos.match===s.sinalMatchId&&A.ecosMode(d)===s.mode&&!s.teamPractice&&!s.practice&&!s.ranked&&!s.rapid&&!s.power&&!s.noSuper);
A.ecosBegin=(p,s,v,now=Date.now())=>{
 const id=s.ecos?.id,e=A.ecosState(p,id),d=A.ecosDesc(p,now,id);
 if(!v||s.players?.[v.id]!==v||v.bench||v.bot)return false;
 if(A.ecosCompleted(p,id))return !!s.ecos&&A.ecosValid(s.ecos,s.mode,now)&&A.ecosGameValid(s,s.ecos);
 if(!A.ecosGameValid(s,d)||!d||e.seen.includes(s.ecos.match))return false;
 if(e.pending?.match===s.ecos.match)return true;
 if(e.pending||e.status!=='active')return false;
 e.pending={match:s.ecos.match,stage:d.stage,attempt:e.attempt};return true
};
A.eventFragments702=p=>Math.min(6,Math.max(0,Math.floor(Number(p.eventFragments702)||0)));
A.useEventFragment702=(p,id)=>{if(A.eventFragments702(p)<1)throw Error('Sem fragmentos do evento.');const part=A.addFragment(p,id);p.eventFragments702=A.eventFragments702(p)-1;return part};
A.ecosAward=(p,id=A.ecosConfig.id)=>{
 const c=A.ecosConfigFor(id),e=A.ecosState(p,id);
 if(!c||e?.status!=='complete'||!Array.isArray(e.wins)||e.wins.length!==c.modes.length||!e.wins.every(n=>n===c.winsPer))return false;
 if(c===A.ecosConfig)return typeof A.grantFelix==='function'&&A.grantFelix(p);
 if(e.rewarded)return false;e.rewarded=true;p.eventFragments702=A.eventFragments702(p)+6;return true;
};
A.ecosRecord=(p,s,v,now=Date.now())=>{
 const id=s.ecos?.id,c=A.ecosConfigFor(id),e=A.ecosState(p,id);if(!s.ecos||!c||A.ecosCompleted(p,id)||!A.ecosOpen(now,id)||!e||e.status!=='active'||!e.pending||!v||s.players?.[v.id]!==v||v.bench||v.bot||s.practice||s.ranked||s.winner==null||![-1,0,1].includes(s.winner))return null;
 const d=A.ecosDesc(p,now,id);if(!A.ecosGameValid(s,d)||!d||e.pending.match!==s.ecos.match||e.pending.attempt!==e.attempt||e.pending.stage!==d.stage||e.seen.includes(s.ecos.match))return null;
 e.seen.push(s.ecos.match);e.pending=null;
 const result=s.winner===v.team?'win':s.winner===-1?'draw':'loss';
 if(result==='win'){e.wins[d.stage]=Math.min(c.winsPer,e.wins[d.stage]+1);if(e.wins.every(n=>n===c.winsPer)){e.status='complete';A.ecosAward(p,id)}}else if(result==='loss')ecosLoss(e);
 return {id,result,wins:e.wins.reduce((a,b)=>a+b,0),losses:e.losses,status:e.status,stage:d.stage}
};
const ecosFinish=A.finish;
A.finish=(p,s,v)=>{const loot=ecosFinish(p,s,v);const result=A.ecosRecord(p,s,v);if(result){loot.ecos=result;if(typeof window!=='undefined')A.save('profile',p)}return loot};

// Browser UI, installed only when the normal menu/runtime is available.
let selectedEcos702
function selectedChallenge702(){return selectedEcos702||A.ecosConfig.id}
function ecosTile(id=A.ecosConfig.id){
 if(!A.ecosOpen(Date.now(),id))return '';
 const c=A.ecosConfigFor(id),cmd=c===A.ecosConfig?'ecosMenu':'ascensao702'
 return button(cmd,icon('crystal')+'<span><b>'+c.name.toUpperCase()+'</b><small>'+ecosLobbyLine(id)+'</small></span>'+icon('next'),'topoModeTile ecoTile88')
}
function ecosLobbyLine(id=A.ecosConfig.id){
 const e=A.ecosState(profile,id)
 if(e?.status==='complete'||id===A.ecosConfig.id&&A.ownsSecretHero(profile))return 'Concluído • Prêmio liberado'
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
 const t=Math.max(0,Math.ceil((A.ecosConfigFor(selectedChallenge702()).end-Date.now())/1000)),pad=x=>String(x).padStart(2,'0')
 return (t>=86400?Math.floor(t/86400)+'d ':'')+[Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map(pad).join(':')
}
function ecosResult(r){
 const c=A.ecosConfigFor(r.id||A.ecosConfig.id),i=A.ecosStage(A.ecosState(profile,c.id)),done=r.status==='complete'
 const next=done?'Prêmio desbloqueado':r.status==='eliminated'?'Tentativa encerrada':r.result==='draw'?'Empate • Sem penalidade':i>r.stage?'Etapa concluída • A seguir, '+A.modes[c.modes[i]].name:r.losses===2?'Última chance':c.name
 return '<div class="ecoResult88"><b>'+next+'</b><span>'+r.wins+'/12 vitórias　'+r.losses+'/3 derrotas</span></div>'
}
let ecosConfirm88=null
function ecosMenu(ask='',id=selectedChallenge702()){
 selectedEcos702=id;ecosConfirm88=null
 if(!A.ecosOpen(Date.now(),id)){modeGroup='Eventos';modes();return toast('Este evento não está disponível.')}
 const c=A.ecosConfigFor(id),e=A.ecosState(profile,id),stage=A.ecosStage(e),isAsc=c===A.ascensao702
 if(e?.status==='complete'&&A.ecosAward(profile,id))ecosSave()
 const own=!isAsc&&A.ownsSecretHero(profile),wins=own&&!e?c.modes.map(()=>c.winsPer):e?.wins||c.modes.map(()=>0),total=wins.reduce((a,b)=>a+b,0),loss=e?.losses||0
 const done=own||e?.status==='complete',out=e?.status==='eliminated',pending=e?.pending,limit=c.maxLosses
 const label=done?'Concluído':out?'Tentativa encerrada':pending?'Partida pendente':loss===limit-1?'Última chance':!e?'Evento especial':'Tentativa '+e.attempt+'　/　Etapa '+(stage+1)
 const head='<div class="ecoHero88"><div class="ecoCore88" aria-hidden="true"><i></i></div><div class="ecoFront88"><small>'+label+'</small><h2>'+(done?'Prêmio liberado':out?'Fim da tentativa':A.modes[c.modes[stage]].name)+'</h2><div><strong>'+total+' / 12</strong> vitórias <span>·</span> <b>'+loss+' / '+limit+'</b> derrotas</div></div><div class="ecoTime88"><small>Tempo restante</small><b data-ecos-clock>'+ecosClock()+'</b></div></div>'
 const stages=c.modes.map((m,i)=>{
  const cleared=wins[i]===c.winsPer,current=i===stage&&!out&&!done
  return '<li class="'+(cleared?'cleared':current?'current':'')+'" '+(current?'aria-current="step"':'')+'><small>0'+(i+1)+'　'+(cleared?'Concluída':current?'Atual':wins[i]+' / '+c.winsPer)+'</small>'+icon(A.modes[m].icon)+'<b>'+A.modes[m].name+'</b><div aria-label="'+wins[i]+' de '+c.winsPer+' vitórias">'+Array.from({length:c.winsPer},(_,n)=>'<i class="'+(n<wins[i]?'won':'')+'"></i>').join('')+'</div></li>'
 }).join('')
 const btn=(id,t,cls='',disabled=false)=>button('ecos'+id,t,'btn '+cls,disabled)
 const code='<input id="ecosCode" placeholder="AIRA-XXX.XXX" aria-label="Código da equipe" maxlength="14" autocomplete="off" spellcheck="false">'
 let controls,info='Vença 3 vezes em cada modo. A terceira derrota elimina. Empates não contam. '+(c.retry!==null?'Uma nova tentativa custa '+c.retry+' Vandais.':'Tentativa única.')
 if(done){info='Desafio concluído. Jogue novamente ou ajude amigos sem alterar seu resultado nem receber outra recompensa do evento.';
  controls='<div class="ecoActions88">'+btn('Replay','Jogar novamente','hot')+btn('InviteReplay','Convidar amigo')+'</div>'+ (isAsc?button('fragmentChest702','Distribuir fragmentos','btn',!A.eventFragments702(profile)):btn('Roster','Ver meus Xunks'))}
 else if(ask==='retry'&&out&&c.retry!==null||ask==='abandon'&&pending){
  const retry=ask==='retry'
  ecosConfirm88={ask,attempt:e.attempt,match:pending?.match}
  info=retry?'Gastar '+c.retry+' Vandais e zerar o placar desta tentativa? Saldo após a compra de uma nova tentativa — '+(profile.gems-c.retry)+' Vandais.':'Registrar uma derrota por abandono? '+(loss===limit-1?'Isso encerra sua tentativa.':'Você perderá a chance de reconectar.')
  controls='<div class="ecoActions88">'+button('ecosBack702','Voltar')+btn('Confirm',retry?'Confirmar • '+c.retry+' Vandais':'Confirmar abandono','red')+'</div>'
 }else if(!e)controls=btn('Start','Começar de graça','hot')
 else if(out){
  info='Você atingiu o limite de derrotas. Recomeçar zera o placar.'+(profile.gems<c.retry?' Faltam '+(c.retry-profile.gems)+' Vandais.':'')
  controls=btn('Retry','Recomeçar • '+c.retry+' Vandais','hot',profile.gems<c.retry)
 }else if(pending){
  info=pending.solo?'Partida local interrompida. Registre o abandono para continuar.':'Uma partida ficou sem resultado. Use o código da equipe para voltar ou registre uma derrota por abandono.'
  controls='<div class="ecoActions88">'+(pending.solo?'':code+btn('Resume','Reconectar','hot'))+btn('Abandon','Abandonar partida','red')+'</div>'
 }else{
  const localOnly=typeof window!=='undefined'&&window.localAira
  info=A.modes[c.modes[stage]].info+(isAsc?' • Recompensa: 6 fragmentos para os Xunks que você escolher.':'')
  controls=room?.party?'<div class="ecoActions88">'+(room.host?btn('SelectTeam','Selecionar evento na equipe','hot'):btn('Team','Voltar à equipe','hot'))+'</div><p>Aliados em progresso precisam estar na mesma etapa; quem já concluiu pode ajudar em qualquer etapa.</p>':'<div class="ecoActions88">'+btn('Solo',isAsc?'Jogar solo':'Jogar com bots','hot')+(isAsc||localOnly?'':btn('Online','Buscar online'))+btn('Host',isAsc?'Jogar em equipe':'Criar equipe')+'</div><div class="ecoActions88">'+code+btn('Join','Entrar com código')+'</div>'
 }
 panel('ecosMenu',c.name,'<section class="eco88">'+head+'<ol>'+stages+'</ol><section class="ecoFoot88"><p>'+info+'</p>'+controls+'</section><div class="ecoRules88">'+(done?'12 vitórias • 4 etapas':(isAsc?'6 fragmentos à sua escolha':'Prêmio secreto permanente')+'　/　3 derrotas eliminam　/　Empate não conta')+'</div></section>')
 if(typeof document!=='undefined'){
  const codeField=document.getElementById('ecosCode')
  if(codeField&&pending?.code)codeField.value=pending.code
  if(codeField)codeField.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();codeField.nextElementSibling.click()}}
  if(ask)document.querySelector('.ecoFoot88 [data-do="ecosMenu"]')?.focus()
 }
}
// A free first attempt can be joined from an ordinary invitation. Joining alone
// never charges, abandons a match or consumes a paid retry.
A.ecosEligible=(p,code='',now=Date.now(),id=A.ecosConfig.id)=>{
 const c=A.ecosConfigFor(id);if(!c||!A.ecosOpen(now,id))return null;
 if(A.ecosCompleted(p,id))return {id:c.id,stage:0,replay:true};
 const e=A.ecosState(p,id);
 if(!e)return {id:c.id,stage:0};
 if(e.pending&&(!code||e.pending.code!==code))return null;
 return A.ecosDesc(p,now,id);
};
function ecosOptions702(s){return [A.ecosConfig.id,A.ascensao702.id].map(id=>A.ecosEligible(profile,s?.code||'',Date.now(),id)).filter(Boolean)}
function cleanEcosOptions702(list){return Array.isArray(list)?list.slice(0,2).filter(q=>A.ecosValid(q,A.ecosMode(q))).map(q=>({id:q.id,stage:q.stage,...(q.replay===true?{replay:true}:{})})):[]}
function memberEcos702(m,d){const q=m?.ecosOptions?.find(q=>q.id===d?.id)||m?.ecosEligible||null;return q?.id===d?.id&&q.replay===true?{id:d.id,stage:d.stage,replay:true}:q}
function ecosOnlyHelpers710(s){return !!(s?.ecos&&s.members.length&&s.members.every(m=>memberEcos702(m,s.ecos)?.replay===true))}
function ecosAlign710(s,d){
 if(!s?.ecos||!A.ecosValid(d,A.ecosMode(d))||s.ecos.id!==d.id||s.live||s.spinning||s.resultOpen||s.matchActive||s.dedicatedPending)return false;
 s.ecos={id:d.id,stage:d.stage};s.mode=A.ecosMode(d);s.map=0;s.rankDrawn=false;
 for(const m of s.members){m.ready=false;m.ecosEligible=memberEcos702(m,s.ecos)}
 return true;
}
function ecosSyncHelperStage710(s){
 if(!s?.ecos)return;
 const active=s.members.map(m=>memberEcos702(m,s.ecos)).filter(q=>q?.id===s.ecos.id&&!q.replay);
 if(active.length&&active.every(q=>q.stage===active[0].stage)&&active[0].stage!==s.ecos.stage&&s.members.every(m=>A.ecosCanJoin(active[0],memberEcos702(m,s.ecos))))ecosAlign710(s,active[0]);
}
function ecosPartyEligible(s){const q=A.ecosEligible(profile,s.code,Date.now(),s.ecos?.id||selectedChallenge702());return q?.replay&&s.ecos?{...q,stage:s.ecos.stage}:q}
function ecosPartyLabel(s){return A.ecosName(s.ecos)+' • Etapa '+(s.ecos.stage+1)+'/4'}
function ecosPartyCanReady(s){return !s.ecos||A.ecosValid(s.ecos,s.mode)&&A.ecosCanJoin(s.ecos,ecosPartyEligible(s))&&!A.ecosState(profile,s.ecos.id)?.pending}
function ecosPartyCommit(s){
 if(!ecosPartyCanReady(s))return false;
 if(s.ecos&&!A.ecosCompleted(profile,s.ecos.id)&&!A.ecosState(profile,s.ecos.id)){if(!A.ecosStart(profile,Date.now(),s.ecos.id))return false;ecosSave()}
 return true;
}
function ecosSelectTeam(){
 const s=room,id=selectedChallenge702();let d=A.ecosEligible(profile,'',Date.now(),id);
 if(!s?.party||!s.entered||!s.host||s.live||s.spinning||s.resultOpen)return toast('Somente o líder de uma equipe livre pode selecionar o evento.');
 if(!d||!A.ecosValid(d,A.ecosMode(d)))return toast('Regularize a tentativa do evento primeiro.');
 if(s.members.length>3)return toast('O evento permite até três aliados. Reduza a equipe.');
 if(d.replay){const active=s.members.filter(m=>m.key!==0).map(m=>memberEcos702(m,d)).filter(q=>q?.id===id&&!q.replay);d={id,stage:active[0]?.stage??s.ecos?.stage??0};}
 const incompatible=s.members.filter(m=>m.key!==0&&!A.ecosCanJoin(d,memberEcos702(m,d)));
 if(incompatible.length)return toast('Etapa incompatível: '+incompatible.map(m=>cleanName(m.name)).join(', ')+'. Todos precisam estar na mesma etapa.');
 if(!A.ecosCompleted(profile,id)&&!A.ecosState(profile,id)){A.ecosStart(profile,Date.now(),id);ecosSave()}
 s.ecos=d;s.topo=false;s.rules={ranked:false,rapid:false,power:false,noSuper:false};
 s.mode=mode=A.ecosMode(d);s.map=map=0;ranked=false;topoMode=false;s.rankDrawn=false;
 s.members.forEach((m,i)=>{m.id=i*2;m.ready=false;const ch=s.channels.get(m.key);if(ch)ch.slot=m.id});
 s.members.forEach(m=>m.ecosEligible=m.key===0?ecosPartyEligible(s):memberEcos702(m,d));
 closePanel();publish(s);
}
function ecosPartyStatus(s){
 if(!s?.party||s.live)return;
 const d=ecosPartyEligible(s);
 if(s.host){const m=s.members.find(m=>m.key===0);if(m){m.ecosEligible=d;m.ecosPending=!!A.ecosState(profile,s.ecos?.id||selectedChallenge702())?.pending;m.ecosOptions=ecosOptions702(s);}}
 else sendPacket(s.uplink,{type:'ecosStatus',eligible:d,options:ecosOptions702(s),pending:!!A.ecosState(profile,s.ecos?.id||selectedChallenge702())?.pending});
}
function ecosPrepare(){const id=selectedChallenge702();if(!A.ecosOpen(Date.now(),id))return toast('Evento encerrado.');if(room||queueRun||activeGame||soloRankSpin)return toast('Saia da partida ou equipe antes de continuar.');const desc=A.ecosDesc(profile,Date.now(),id);if(!desc||A.ecosState(profile,id).pending)return toast('Inicie ou regularize sua tentativa.');topoMode=false;ranked=false;mode=A.ecosMode(desc);map=0;return desc}
function ecosPlaySolo(){const desc=ecosPrepare();if(!desc)return;online=false;soloRankSpin=true;const chosen=A.sinalArena(mode);showRankSpin(null,mode,chosen,()=>{soloRankSpin=false;if(!A.ecosSame(A.ecosDesc(profile,Date.now(),desc.id),desc))return ecosMenu();map=chosen;const g=A.configure(A.create(mode,map,[A.member(profile)]),{});if(!A.ecosTag(g,desc))return ecosMenu();startGame(g,0)})}
function ecosPlayOnline(){const desc=ecosPrepare();if(desc){if(window.localAira){toast('Busca automática requer o jogo online. Use Criar equipe ou Jogar com bots.');return ecosMenu()}return searchMatch(desc)}}
function ecosPlayTeam(host){const code=host?makeCode():parseCode(el('ecosCode').value);const desc=ecosPrepare();if(!desc)return;online=true;return openRoom(host,code,false,null,false,desc)}
function ecosResume(){const id=selectedChallenge702(),e=A.ecosState(profile,id),desc=A.ecosDesc(profile,Date.now(),id);if(!desc||!e?.pending||room||queueRun||activeGame)return toast('Não há partida pendente disponível.');const code=parseCode(el('ecosCode').value);if(e.pending.code&&code!==e.pending.code)return toast('Use o código da partida pendente.');mode=A.ecosMode(desc);map=0;online=true;ranked=false;topoMode=false;return openRoom(false,code,false,null,false,desc)}
function ecosContinue(){
 const s=room;if(s?.ecos)selectedEcos702=s.ecos.id;
 if(s?.party&&s.ecos&&!s.live&&!s.lobbyLost&&A.ecosOpen(Date.now(),s.ecos.id)&&A.ecosEligible(profile,'',Date.now(),s.ecos.id)){
  s.resultOpen=false;s.done=false;s.entered=true;ecosPartyStatus(s);
  if(s.host)publish(s);
  ecosMenu();return;
 }
 if(s&&!s.live)disconnectRoom(s);ecosMenu()
}
function ecosReplayMenu710(invite=false){
 const id=selectedChallenge702(),c=A.ecosConfigFor(id);
 if(!c||!A.ecosOpen(Date.now(),id)||!A.ecosCompleted(profile,id))return ecosMenu();
 if(invite&&room?.party&&room.host&&!room.live){ecosSelectTeam();if(room.ecos?.id===id&&typeof friendsMenu==='function')friendsMenu();return}
 panel('ecosMenu',invite?'Convidar amigo • '+c.name:'Jogar novamente • '+c.name,'<section class="eco88"><p>Escolha o modo. Suas recompensas e resultado não mudam.'+(invite?' Se o amigo estiver em outra etapa, a equipe acompanha a dele.':'')+'</p><div class="ecoActions88">'+c.modes.map((m,i)=>button((invite?'ecosReplayInvite':'ecosReplaySolo')+':'+i,A.modes[m].name,'btn hot')).join('')+'</div>'+button('ecosBack702','Voltar')+'</section>');
}
function ecosReplayPlay710(stage,invite){
 const d=A.ecosReplayDesc(profile,stage,Date.now(),selectedChallenge702());
 if(!d)return toast('Evento indisponível.');
 if(room||queueRun||activeGame||soloRankSpin)return toast('Saia da partida ou equipe antes de jogar novamente.');
 topoMode=false;ranked=false;mode=A.ecosMode(d);map=0;
 if(invite){if(window.localAira)return toast('Entre na conta online para convidar amigos.');online=true;openRoom(true,makeCode(),false,null,false,d);if(room)room.eventInviteOnOpen=true;return}
 online=false;soloRankSpin=true;const chosen=A.sinalArena(mode);showRankSpin(null,mode,chosen,()=>{soloRankSpin=false;if(!A.ecosReplayDesc(profile,stage,Date.now(),d.id))return ecosMenu('',d.id);map=chosen;const g=A.configure(A.create(mode,map,[A.member(profile)]),{});if(!A.ecosTag(g,d))return ecosMenu('',d.id);startGame(g,0)});
}
function ecosAction(k,v){
 if(k==='ecosReplay'){ecosReplayMenu710();return true}
 if(k==='ecosInviteReplay'){ecosReplayMenu710(true);return true}
 if(k==='ecosReplaySolo'||k==='ecosReplayInvite'){ecosReplayPlay710(Number(v),k==='ecosReplayInvite');return true}
 if(k==='ascensao702'){ecosMenu('',A.ascensao702.id);return true}
 if(k==='ecosRoomMenu'){ecosMenu('',room?.ecos?.id||selectedChallenge702());return true}
 if(k==='ecosMenu'){ecosMenu('',A.ecosConfig.id);return true}
 if(k==='ecosBack702'){ecosMenu();return true}
 if(k==='ecosContinue'){ecosContinue();return true}
 if(k==='ecosStart'){if(A.ecosStart(profile,Date.now(),selectedChallenge702()))ecosSave();ecosMenu();return true}
 if(k==='ecosRoster'&&A.ownsSecretHero(profile)){focusId=A.secretHeroId;xunkClass='';heroes();return true}
 if(k==='ecosRetry'){ecosMenu('retry');return true}
 if(k==='ecosConfirm'){
  const intent=ecosConfirm88,e=A.ecosState(profile,selectedChallenge702())
  ecosConfirm88=null
  if(!intent||!e||intent.attempt!==e.attempt||intent.match!==e.pending?.match)return true
  if(intent.ask==='retry'?A.ecosRetry(profile,Date.now(),selectedChallenge702()):A.ecosAbandon(profile,Date.now(),selectedChallenge702()))ecosSave()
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
if(typeof window!=='undefined')setInterval(()=>{if(typeof page==='undefined'||typeof slide56==='undefined')return;const asc=A.ecosOpen(Date.now(),A.ascensao702.id);if(!page&&!activeGame&&document.querySelector('#feature56')&&(railEcos88!==A.ecosOpen()||railAsc702!==asc)){slide56=0;el('feature56').outerHTML=carousel56()}if(page==='ecosMenu'){if(!A.ecosOpen(Date.now(),selectedChallenge702())){modeGroup='Eventos';modes();return}const clock=document.querySelector('[data-ecos-clock]');if(clock)clock.textContent=ecosClock()}else if(page==='modes'&&typeof modeGroup!=='undefined'&&(modeGroup==='Eventos'||!modeGroup)){const card=document.querySelector('.modes59 [data-do="ecosMenu"]'),extra=document.querySelector('.modes59 [data-do="ascensao702"]');if(!!card!==A.ecosOpen()||!!extra!==asc)modes()}},1000);
