
function partyMarkup(){
 const s=room;if(!s?.party||!s.entered||s.live)return '';
 const others=s.members.filter(m=>m.id!==s.me&&m.id<A.capacity(s.mode));
 const side=(list,cls)=>'<div class="partySide '+cls+'">'+list.slice(0,2).map(m=>'<div class="partyMate">'+art(m.hero,m.skin)+'<b>'+cleanName(m.name)+'</b><small>'+A.heroes[m.hero].name+' · '+(m.ready?'✓ Pronto':'Aguardando')+'</small></div>').join('')+'</div>';
 return side(others.filter((_,i)=>i%2===0),'partyLeft')+side(others.filter((_,i)=>i%2===1),'partyRight')+'<div class="partyStatus">Equipe '+s.members.length+' · '+s.code+' '+button('heroes','Trocar Xunk')+' '+button('network','Gerenciar')+'</div>';
}
function syncPartyMember(){const s=room;if(!s?.party||!s.entered||s.live)return;const member=A.member(profile);if(s.host){Object.assign(s.members.find(m=>m.key===0),safeMember(member),{ready:false});publish(s)}else sendPacket(s.uplink,{type:'member',member});}
function syncPartyMode(){const s=room;if(!s?.party||!s.host||s.live)return;if(s.members.length>A.capacity(mode))return; s.mode=mode;s.map=map;s.rules.ranked=ranked;s.members.forEach((m,i)=>{m.id=s.rules.ranked?i*2:i;m.ready=false});publish(s);}

let soloRankSpin=false;
const rankPool=[0,2,3,4,5,6,9,10,13,14,18];
function rankPick(){return {mode:rankPool[Math.floor(Math.random()*rankPool.length)],map:Math.floor(Math.random()*9)}}
function selectRanked(value){
 const s=room;if(s?.party&&(!s.host||s.live||s.spinning))return toast('Somente o líder pode escolher o modo agora');
 if(value&&s?.party&&s.members.length>3)return toast('Ranqueada permite até 3 aliados');
 ranked=value;if(value){mode=2;map=0}if(s?.party)syncPartyMode();closePanel();home();toast(value?'Ranqueada selecionada':'Partidas casuais');
}
function showRankSpin(s,chosenMode,chosenMap,done){
 if(!A.modes[chosenMode]||!A.maps[chosenMap])return;
 if(s)s.spinning=true;closePanel();document.getElementById('rankSpin26')?.remove();
 const overlay=document.createElement('div');overlay.id='rankSpin26';overlay.className='rankSpin27';
 overlay.innerHTML='<div class="rsHead">◆ AIRA ◆<h1>SORTEIO DE ARENA</h1><p>Preparando a próxima batalha</p></div><div class="rsReels"><section><small>MODO DE JOGO</small><div class="rsWindow"><div class="rsTrack"></div></div></section><section><small>ARENA</small><div class="rsWindow"><div class="rsTrack"></div></div></section></div><div class="rsStatus">SORTEANDO...</div><div class="rsProgress"><i></i></div>';document.body.append(overlay);
 const tracks=overlay.querySelectorAll('.rsTrack');
 const build=(track,pool,chosen,get)=>{const values=Array.from({length:28},(_,i)=>pool[i%pool.length]);values.push(chosen);for(const v of values){const item=document.createElement('div');item.className='rsItem';item.textContent=get(v);track.append(item)};};
 build(tracks[0],(s?s.rules.ranked:ranked)?rankPool:[chosenMode],chosenMode,v=>A.modes[v].name);build(tracks[1],[0,1,2,3,4,5,6,7,8],chosenMap,v=>A.maps[v].name);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{tracks[0].style.transform='translateY(-'+28*88+'px)';tracks[1].style.transform='translateY(-'+28*88+'px)';overlay.classList.add('rolling')}));
 const valid=()=>overlay.isConnected&&(!s||room===s);
 setTimeout(()=>{if(valid()){overlay.querySelectorAll('section')[0].classList.add('locked');tone(480,.12,false,740)}},2600);
 setTimeout(()=>{if(valid()){overlay.querySelectorAll('section')[1].classList.add('locked');overlay.querySelector('.rsStatus').textContent='◆ SORTEIO CONCLUÍDO ◆';tone(520,.25,false,980)}},3500);
 setTimeout(()=>{const ok=valid();overlay.remove();if(s)s.spinning=false;if(ok)done?.()},4800);
}
function spinRanked(s){
 const pick=rankPick();s.spinning=true;s.mode=pick.mode;s.map=pick.map;mode=s.mode;map=s.map;
 publish(s);for(const ch of s.channels.values())sendPacket(ch,{type:'rankSpin',mode,map});showRankSpin(s,mode,map,()=>{s.rankDrawn=true;publish(s)});
}
