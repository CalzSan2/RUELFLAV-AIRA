
function lobbyMaster702(group=false){
 const score=Math.max(0,Math.floor(Number(profile.training?.[profile.hero]?.mastery)||0));
 const goals=(A.masterLevels6812||[500,1000,2000,2300,4000,6500].map(goal=>({goal}))).map(r=>r.goal);
 const step=Math.min(goals.length-1,goals.findIndex(n=>score<n)<0?goals.length-1:goals.findIndex(n=>score<n)),prev=goals[step-1]||0;
 const pct=Math.max(0,Math.min(100,(score-prev)*100/(goals[step]-prev)));
 const color=['#e4ac75','#c8e5ff','#ffe582','#7ce6ff','#d8a4ff','#ffb043'][step];
 const star='<svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><path d="M24 3 31 15 45 17 35 27 37 42 24 35 11 42 13 27 3 17 17 15Z" fill="currentColor" stroke="#fff5ca" stroke-width="1.5" stroke-linejoin="round"/><path d="M24 11 28 20 38 21 30 27 31 34 24 30 17 34 18 27 10 21 20 20Z" fill="#0c163478"/></svg>';
 return '<button data-do="journeyMasterFor6812:'+profile.hero+'" class="lobbyMaster702 '+(group?'masterAbove702':'masterLeft702')+'" aria-label="Maestria: '+score.toLocaleString('pt-BR')+' pontos. Abrir patamares." title="Ver recompensas de maestria" style="--master-color:'+color+';--master-pct:'+pct.toFixed(1)+'%"><span class="masterMedal702">'+star+'</span><b>'+score.toLocaleString('pt-BR')+' pts</b><small>MAESTRIA</small></button>';
}
function partyMarkup(){
 const s=room;
 if(!s?.party||!s.entered||s.live){
   if(s||activeGame)return '';
   return lobbyMaster702()+button('inviteLobby702','<span class="invitePlus702" aria-hidden="true">＋</span><b>Convidar</b><small>AMIGOS</small>','lobbyInvite702');
 }
 const others=s.members.filter(m=>m.id!==s.me&&m.id<A.capacity(s.mode));
 const side=(list,cls)=>'<div class="partySide '+cls+'">'+list.slice(0,2).map(m=>'<div class="partyMate">'+art(m.hero,m.skin,A.trialForm701(s.rules,m))+'<b>'+cleanName(m.name)+'</b><small>'+A.heroes[m.hero].name+'<br>'+(m.ready?'✓ Pronto':'Aguardando')+'</small></div>').join('')+'</div>';
 return side(others.filter((_,i)=>i%2===0),'partyLeft')+side(others.filter((_,i)=>i%2===1),'partyRight')+bannerParty610(s)+lobbyMaster702(true);
}
function partyHeroTaken(id){const s=room;return !!(s?.party&&s.entered&&!s.live&&A.teamHeroTaken(s.mode,s.members,s.me,id))}
function partyDuplicate(s,m){return !!m&&A.teamHeroTaken(s.mode,s.members,m.id,m.hero)}
function leaveEcosSelection(s){
 if(!s?.ecos)return true;
 if(!s.party||!s.host||s.live||s.spinning||s.resultOpen||s.matchActive||s.dedicatedPending||A.ecosState(profile,s.ecos.id)?.pending||s.members.some(m=>m.key!==0&&m.ecosPending===true)){
  toast('Aguarde todos retornarem ao lobby, sem partida pendente, para desmarcar o evento.');return false;
 }
 s.ecos=null;s.flareReplay916=false;s.topo=false;s.rules={ranked:false,rapid:false,noSuper:false,power:false};s.rankDrawn=false;
 s.members.forEach(m=>m.ready=false);return true;
}
function unselectEcosTeam(){
 const s=room;if(!s?.ecos||!leaveEcosSelection(s))return;
 ranked=false;mode=s.mode;map=s.map;publish(s);toast('Evento desmarcado. Seu progresso foi mantido.');
}
function syncPartyMember(){const s=room;if(!s?.party||!s.entered||s.live)return;const member=A.member(profile);if(s.mode===25){const prior=s.members.find(m=>m.id===s.me);if(A.footballSlotValid908(prior?.footballSlot908))member.footballSlot908=prior.footballSlot908;}if(s.host){Object.assign(s.members.find(m=>m.key===0),safeMember(member),{ready:false});publish(s)}else sendPacket(s.uplink,{type:'member',member});}
function syncPartyMode(){const s=room;if(!s?.party||!s.host||s.live||s.ecos)return;if(!A.teamMode(mode)||!A.arrange610(s,mode,ranked))return;s.rules.teamPractice=false;s.map=map;publish(s);}

let soloRankSpin=false;
const rankPool=[2,3,5,13,18,19];
function rankPick(){const mode=rankPool[Math.floor(Math.random()*rankPool.length)];return {mode,map:A.rankArena920(mode)}}
function selectRanked(value){
 const s=room;if(s?.party&&(!s.host||s.live||s.spinning))return toast('Somente o líder pode escolher o modo agora');
 if(value&&s?.party&&s.members.filter(m=>m.id<A.capacity(s.mode)).length>6)return toast('Ranqueada permite até seis jogadores');
 if(s?.ecos&&!leaveEcosSelection(s))return;
 if(s?.party)s.flareReplay916=false;ranked=value;if(value){mode=2;map=0}else{mode=A.rotationDefault916(mode,!!s?.party);map=A.sportsMap(mode,0)}if(s?.party)syncPartyMode();closePanel();home();toast(value?'Ranqueada selecionada':'Partidas casuais');
}
function spinRanked(s){
 const pick=rankPick();s.spinning=true;s.mode=pick.mode;s.map=pick.map;mode=s.mode;map=s.map;
 publish(s);for(const ch of s.channels.values())sendPacket(ch,{type:'rankSpin',mode,map});showRankSpin(s,mode,map,()=>{s.rankDrawn=true;publish(s)});
}
