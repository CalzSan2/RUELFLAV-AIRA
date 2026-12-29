
function partyMarkup(){
 const s=room;if(!s?.party||!s.entered||s.live)return '';
 const others=s.members.filter(m=>m.id!==s.me&&m.id<A.capacity(s.mode));
 const side=(list,cls)=>'<div class="partySide '+cls+'">'+list.slice(0,2).map(m=>'<div class="partyMate">'+art(m.hero,m.skin)+'<b>'+cleanName(m.name)+'</b><small>'+A.heroes[m.hero].name+'<br>'+(m.ready?'✓ Pronto':'Aguardando')+'</small></div>').join('')+'</div>';
 return side(others.filter((_,i)=>i%2===0),'partyLeft')+side(others.filter((_,i)=>i%2===1),'partyRight')+bannerParty610(s);
}
function partyHeroTaken(id){const s=room;return !!(s?.party&&s.entered&&!s.live&&A.teamHeroTaken(s.mode,s.members,s.me,id))}
function partyDuplicate(s,m){return !!m&&A.teamHeroTaken(s.mode,s.members,m.id,m.hero)}
function leaveEcosSelection(s){
 if(!s?.ecos)return true;
 if(!s.party||!s.host||s.live||s.spinning||s.resultOpen||s.matchActive||s.dedicatedPending||A.ecosState(profile)?.pending||s.members.some(m=>m.key!==0&&m.ecosPending===true)){
  toast('Aguarde todos retornarem ao lobby, sem partida pendente, para desmarcar o evento.');return false;
 }
 s.ecos=null;s.topo=false;s.rules={ranked:false,rapid:false,noSuper:false,power:false};s.rankDrawn=false;
 s.members.forEach(m=>m.ready=false);return true;
}
function unselectEcosTeam(){
 const s=room;if(!s?.ecos||!leaveEcosSelection(s))return;
 ranked=false;mode=s.mode;map=s.map;publish(s);toast('Evento desmarcado. Seu progresso foi mantido.');
}
function selectTeamPractice(){
 const s=room;if(!s?.party||!s.host||s.live||s.spinning||s.resultOpen)return toast('Somente o líder de uma equipe livre pode selecionar treino.');
 if(!leaveEcosSelection(s))return;
 const chosen=!A.teamMode(s.mode)||A.capacity(s.mode)<s.members.length?3:s.mode;
 if(!A.arrange610(s,chosen,false))return toast('Modo sem vagas para todos.');
 s.rules={ranked:false,rapid:false,noSuper:false,power:false,teamPractice:true};mode=s.mode;map=s.map=A.sportsMap(mode,0);ranked=false;
 s.members.forEach(m=>m.ready=false);closePanel();publish(s);toast('Treino em equipe selecionado • sem recompensas');
}
function syncPartyMember(){const s=room;if(!s?.party||!s.entered||s.live)return;const member=A.member(profile);if(s.host){Object.assign(s.members.find(m=>m.key===0),safeMember(member),{ready:false});publish(s)}else sendPacket(s.uplink,{type:'member',member});}
function syncPartyMode(){const s=room;if(!s?.party||!s.host||s.live||s.ecos)return;if(!A.teamMode(mode)||!A.arrange610(s,mode,ranked))return;s.rules.teamPractice=false;s.map=map;publish(s);}

let soloRankSpin=false;
const rankPool=[2,3,5,13,18,19];
function rankPick(){return {mode:rankPool[Math.floor(Math.random()*rankPool.length)],map:Math.floor(Math.random()*9)}}
function selectRanked(value){
 const s=room;if(s?.party&&(!s.host||s.live||s.spinning))return toast('Somente o líder pode escolher o modo agora');
 if(value&&s?.party&&s.members.filter(m=>m.id<A.capacity(s.mode)).length>6)return toast('Ranqueada permite até seis jogadores');
 if(s?.ecos&&!leaveEcosSelection(s))return;
 ranked=value;if(value){mode=2;map=0}if(s?.party)syncPartyMode();closePanel();home();toast(value?'Ranqueada selecionada':'Partidas casuais');
}
function spinRanked(s){
 const pick=rankPick();s.spinning=true;s.mode=pick.mode;s.map=pick.map;mode=s.mode;map=s.map;
 publish(s);for(const ch of s.channels.values())sendPacket(ch,{type:'rankSpin',mode,map});showRankSpin(s,mode,map,()=>{s.rankDrawn=true;publish(s)});
}
