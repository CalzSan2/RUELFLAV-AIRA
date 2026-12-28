'use strict';
let topoMode=false,topoInfo=null,topoIdle=Date.now(),topoBlocked=false;
const topoToken=()=>{let t=sessionStorage.getItem('aira-rejoin-token');if(!t){t=crypto.randomUUID();sessionStorage.setItem('aira-rejoin-token',t)}return t};
function topoOverlay(text,buttonText,fn){let e=document.getElementById('topoReconnect');if(!e){e=document.createElement('div');e.id='topoReconnect';e.style.cssText='position:fixed;inset:0;z-index:99999;background:#080e25dd;display:grid;place-content:center;text-align:center;color:white;padding:24px';document.body.append(e)}e.replaceChildren();let h=document.createElement('h2');h.textContent=text;e.append(h);if(buttonText){let b=document.createElement('button');b.className='btn hot';b.textContent=buttonText;b.onclick=fn;e.append(b)}}
function topoClear(){document.getElementById('topoReconnect')?.remove();topoBlocked=false;topoIdle=Date.now()}
function topoReconnect(){if(room?.matchActive&&room.dedicated){const s=room;if(s.peer.open){if(performance.now()-s.last<1500)return topoClear();s.peer.direct({kind:'battleResume',matchId:s.matchId});}else s.peer.reconnect();return;}if(!room?.live)return topoClear();if(!room.host){room.uplink=room.peer.connect(peerKey(room.code));bindChannel(room,room.uplink);room.last=performance.now()}topoClear()}
setInterval(()=>{if(!room?.live||room.watch||room.done||!activeGame||!el('lineup').hidden||A.freeSpectate?.(activeGame,activeGame.players.find(p=>p.id===myId))){topoClear();return}if(!topoBlocked&&Date.now()-topoIdle>=13000){topoBlocked=true;clearInput();topoOverlay('Você ficou inativo.','Reconectar',topoReconnect)}else if(!topoBlocked&&Date.now()-topoIdle>=10000){if(!document.getElementById('topoReconnect'))topoOverlay('Inatividade detectada! Reconexão em 3 segundos.','Continuar jogando',topoClear)}},250);
for(const ev of ['keydown','pointerdown','pointermove','touchstart'])window.addEventListener(ev,()=>{if(!topoBlocked){topoIdle=Date.now();document.getElementById('topoReconnect')?.remove()}},{passive:true});
// Event UI uses persisted profile names, never shortened authentication identifiers.
const topoNumber=n=>Math.max(0,Number(n)||0).toLocaleString('pt-BR');
const topoSafe=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function topoName(row,uid=null){
 const mine=row?.is_me===true||!!(uid&&row?.uid===uid);
 const name=mine?profile.name:row?.name;
 return topoSafe(String(name||'Jogador').trim().slice(0,24)||'Jogador');
}
function topoClock(ends){
 const left=Math.max(0,Date.parse(ends)-Date.now());
 if(!Number.isFinite(left))return 'Calendário indisponível';
 if(!left)return 'Evento encerrado';
 const minutes=Math.ceil(left/60000),d=Math.floor(minutes/1440),h=Math.floor(minutes%1440/60),m=minutes%60;
 return (d?d+'d ':'')+(h?h+'h ':'')+m+'min';
}
function topoTile(cls='topoModeTile'){
 return button('topo',icon('trophy')+'<span><b>DE OLHO NO TOPO</b><small>Ranking global · 7 dias</small></span>'+icon('next'),cls)
}
let topoRequest=0;
function topoPage(data=null,uid=null,error=''){
 const ready=!!data&&Number.isFinite(Date.parse(data.ends)),ended=ready&&Date.parse(data.ends)<=Date.now();
 const leaders=Array.isArray(data?.leaders)?data.leaders:[];
 const isMine=r=>r?.is_me===true||!!(uid&&r?.uid===uid);
 const me=data?.me||leaders.find(isMine);
 const rank=r=>Number(r.position)||leaders.indexOf(r)+1;
 const name=r=>topoName(r,uid);
 const lead=leaders[0],old=ready&&data.status_version!==2;
 const hero='<section class="topoHero"><div class="topoHeroCopy"><h2>DE OLHO<br>NO <strong>TOPO</strong></h2><p>Conquiste troféus e dispute o primeiro lugar no ranking global.</p></div><div class="topoEmblem">'+icon('trophy')+'</div></section>';
 const status=ready?topoClock(data.ends):error?'Ranking indisponível':'Carregando evento…';
 const footer='<footer class="topoPlayBar"><div class="topoPlayStatus"><b>DE OLHO NO TOPO</b><span data-topo-ends="'+(ready?topoSafe(data.ends):'')+'">'+status+'</span></div><div class="topoActions">'+button('topoplay',icon('play')+' JOGAR COM BOTS','btn hot topoPlayButton',ended||!ready)+button('toponet','JOGADORES ONLINE','btn topoOnlineButton',ended||!ready)+(ended?button('topoclaim',data.claimed?'Prêmio resgatado':'Resgatar prêmio','btn hot',!!data.claimed||!isMine(lead)||!(Number(lead?.points)>0)):error?button('topo','Tentar novamente','btn'):'')+'</div></footer>';
 const prizes='<section class="topoRewards" aria-label="Prêmios do campeão"><h3>Prêmios do campeão</h3><div class="topoRewardGrid"><div>'+chestArt(9)+'<b>15 baús RVM</b></div><div>'+icon('pass')+'<b>Passe premium</b></div><div>'+icon('trophy')+'<b>Troféus arrecadados</b><small>'+ (lead?topoNumber(lead.points)+' até agora':'Acumulados no evento')+'</small></div></div></section>';
 const current='<section class="topoMyRank"><div><small>Seu desempenho</small><b>'+topoSafe(profile.name)+'</b></div><div><small>Posição</small><strong>'+(me?'#'+rank(me):'—')+'</strong></div><div><small>Troféus</small><strong>'+topoNumber(me?.points)+'</strong></div></section>';
 const podium=leaders.length?'<div class="topoPodium">'+[1,0,2].filter(i=>leaders[i]).map(i=>{const r=leaders[i];return '<article class="topoPodiumCard place'+(i+1)+(isMine(r)?' isMine':'')+'"><div class="topoMedal">'+(i===0?icon('crown'):icon('trophy'))+'</div><small>'+ (i===0?(ended?'CAMPEÃO':'LÍDER'):(i+1)+'º LUGAR')+'</small><b>'+name(r)+'</b><strong>'+topoNumber(r.points)+'</strong></article>'}).join('')+'</div>':'';
 const rows=leaders.map((r,i)=>'<div class="topoRankRow '+(isMine(r)?'isMine':'')+'"><span class="topoRankNum">'+(i+1)+'º</span><span class="topoRankName">'+name(r)+(isMine(r)?'<small>Você</small>':'')+'</span><strong>'+icon('trophy')+topoNumber(r.points)+'</strong></div>').join('');
 const ranking='<section class="topoRanking"><div class="topoRankHead"><h3>Ranking global</h3>'+button('topo','Atualizar','btn topoRefresh')+'</div>'+(error?'<p class="topoNotice" role="alert">'+topoSafe(error)+'</p>':old?'<p class="topoNotice">Atualize o banco com TOPO-NOMES.sql para mostrar os nomes dos demais jogadores.</p>':'')+(ready?(leaders.length?podium+'<div class="topoRankList">'+rows+'</div>':'<p class="topoEmpty">Nenhum jogador pontuou ainda.</p>'):(error?'<p class="topoEmpty">Tente atualizar o ranking.</p>':'<p class="topoEmpty" role="status">Carregando classificação…</p>'))+'</section>';
 panel('topo','De Olho no Topo',hero+prizes+current+ranking,true,footer);
}
async function topoMenu(){
 const request=++topoRequest;
 topoInfo=null;topoPage();
 try{
   if(!window.airaDB)throw Error('Serviço de ranking indisponível.');
   const {data,error}=await airaDB.rpc('aira_topo_status');
   if(page!=='topo'||request!==topoRequest)return;
   if(error)throw error;
   if(!data||!Number.isFinite(Date.parse(data.ends)))throw Error('Evento não configurado no Supabase.');
   let uid=null;
   if(data.status_version!==2){try{const {data:session}=await airaDB.auth.getSession();uid=session?.session?.user?.id||null}catch{}}
   if(page!=='topo'||request!==topoRequest)return;
   topoInfo=data;topoPage(data,uid);
 }catch(e){if(page==='topo'&&request===topoRequest){topoInfo=null;topoPage(null,null,e.message||'Não foi possível carregar o ranking.');}}
}
setInterval(()=>{if(page!=='topo')return;const e=document.querySelector('[data-topo-ends]');if(!e?.dataset.topoEnds)return;e.textContent=topoClock(e.dataset.topoEnds);if(Date.parse(e.dataset.topoEnds)<=Date.now()&&el('modal').querySelector('[data-do="topoplay"]:enabled'))topoMenu();},1000);
async function topoOnline(){
 if(!topoInfo||Date.now()>=Date.parse(topoInfo.ends))return topoMenu();
 if(room||queueRun||activeGame||soloRankSpin)return toast('Saia da partida ou equipe primeiro.');
 topoMode=true;ranked=true;mode=2;map=0;return searchMatch();
}
async function topoClaim(){const {data,error}=await airaDB.rpc('aira_topo_claim');if(error)return toast(error.message);if(!data)return toast('Nenhum prêmio disponível.');const {data:rows,error:e}=await airaDB.from('aira_saves').select('data').eq('slot','profile').single();if(e)return toast('Prêmio registrado. Entre novamente.');Object.assign(profile,rows.data);window.airaCloud.data.profile=rows.data;home();await topoMenu();toast('Prêmio recebido!');}
async function topoScore(s,loot){if(!s.topo||s.watch)return;if(!window.airaDB)return;const {error}=await airaDB.rpc('aira_topo_score',{match_code:s.code,points:Math.max(0,Math.min(10,loot.trophies||0))});if(error)toast('Evento: '+error.message)}

let topoReplay=false;
async function topoSolo(){
 if(room||queueRun||activeGame||soloRankSpin)return toast('Saia da partida ou equipe primeiro.');
 if(!topoInfo||Date.now()>=Date.parse(topoInfo.ends))return topoMenu();
 closePanel();online=false;topoMode=false;ranked=true;soloRankSpin=true;
 const pick=rankPick();showRankSpin(null,pick.mode,pick.map,()=>{soloRankSpin=false;mode=pick.mode;map=pick.map;const game=A.configure(A.create(mode,map,[A.member(profile)]),{ranked:true});game.topo=true;game.code=makeCode();startGame(game,0)});
}
