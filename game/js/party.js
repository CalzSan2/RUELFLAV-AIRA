
function partyMarkup(){
 const s=room;if(!s?.party||!s.entered||s.live)return '';
 const others=s.members.filter(m=>m.id!==s.me&&m.id<A.capacity(s.mode));
 const side=(list,cls)=>'<div class="partySide '+cls+'">'+list.slice(0,2).map(m=>'<div class="partyMate">'+art(m.hero,m.skin)+'<b>'+cleanName(m.name)+'</b><small>'+A.heroes[m.hero].name+'<br>'+(m.ready?'✓ Pronto':'Aguardando')+'</small></div>').join('')+'</div>';
 return side(others.filter((_,i)=>i%2===0),'partyLeft')+side(others.filter((_,i)=>i%2===1),'partyRight')+'<div class="partyStatus">'+(s.ecos?ecosPartyLabel(s)+' · ':'')+'Equipe '+s.members.length+' · '+s.code+' '+button('network','Gerenciar')+'</div>';
}
function syncPartyMember(){const s=room;if(!s?.party||!s.entered||s.live)return;const member=A.member(profile);if(s.host){Object.assign(s.members.find(m=>m.key===0),safeMember(member),{ready:false});publish(s)}else sendPacket(s.uplink,{type:'member',member});}
function syncPartyMode(){const s=room;if(!s?.party||!s.host||s.live||s.ecos)return;if(s.members.length>A.capacity(mode))return; s.mode=mode;s.map=map;s.rules.ranked=ranked;s.members.forEach((m,i)=>{m.id=s.rules.ranked?i*2:i;m.ready=false});publish(s);}

let soloRankSpin=false;
const rankPool=[0,2,3,4,5,6,9,10,13,14,18];
function rankPick(){return {mode:rankPool[Math.floor(Math.random()*rankPool.length)],map:Math.floor(Math.random()*9)}}
function selectRanked(value){
 const s=room;if(s?.party&&(!s.host||s.live||s.spinning))return toast('Somente o líder pode escolher o modo agora');
 if(s?.ecos)return toast('A etapa do evento é fixa.');
 if(value&&s?.party&&s.members.length>3)return toast('Ranqueada permite até 3 aliados');
 ranked=value;if(value){mode=2;map=0}if(s?.party)syncPartyMode();closePanel();home();toast(value?'Ranqueada selecionada':'Partidas casuais');
}
function spinRanked(s){
 const pick=rankPick();s.spinning=true;s.mode=pick.mode;s.map=pick.map;mode=s.mode;map=s.map;
 publish(s);for(const ch of s.channels.values())sendPacket(ch,{type:'rankSpin',mode,map});showRankSpin(s,mode,map,()=>{s.rankDrawn=true;publish(s)});
}
