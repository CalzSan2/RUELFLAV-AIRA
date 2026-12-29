'use strict';
// Independent PeerJS endpoint for social invitations, without a private server.
let socialPeer=null,socialOnline=false;
const socialKey=id=>'aira-social-v25-'+id.toLowerCase().replace('.','-');
const esc25=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inbox25=()=>profile.socialInbox??=[];
// A live presence result is temporary, authenticated to the existing PeerJS friend
// endpoint and never stored on the account or exposed to unknown players.
const presenceCache57=new Map(),presenceProbes57=new Map();
const presenceReady57=()=>!!(socialOnline&&socialPeer?.open&&navigator.onLine!==false);
function presenceLabel57(id){
 if(!presenceReady57())return {state:'unknown',label:'Sem conexão'};
 const q=presenceCache57.get(id);
 if(q&&Date.now()-q.at<24000&&q.state==='online')return {state:'online',label:'Online'};
 if(q&&Date.now()-q.at<24000&&q.state==='offline')return {state:'offline',label:'Offline'};
 return {state:'unknown',label:presenceProbes57.has(id)?'Consultando…':'Sem confirmação'};
}
function presencePaint57(){
 if(page!=='friends')return;
 for(const badge of document.querySelectorAll('[data-presence57]')){
   const q=presenceLabel57(badge.dataset.presence57);
   badge.dataset.state=q.state;badge.textContent=q.label;
 }
}
function presenceReply57(ch,d){
 // No response to unknown/nonmutual IDs. Include only the nonce and ID; never
 // disclose the contact's profile, location, match, account or last-seen time.
 if(!presenceReady57()||typeof d.nonce!=='string'||!/^[a-f0-9]{24}$/.test(d.nonce))return;
 const friends=A.load('friendIds',{});
 if(!Object.hasOwn(friends,d.from))return;
 ch.send(JSON.stringify({kind:'presence57-pong',from:profile.accountId,nonce:d.nonce}));
}
function presenceProbe57(id){
 if(!presenceReady57()||presenceProbes57.has(id)||!A.playerIdValid(id)||id===profile.accountId)return;
 if(!Object.hasOwn(A.load('friendIds',{}),id))return;
 const peer=socialKey(id),nonce=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('');
 let ch;try{ch=socialPeer.connect(peer,{reliable:true});}catch{return;}
 let done=false,timer;const finish=state=>{
   if(done)return;done=true;clearTimeout(timer);presenceProbes57.delete(id);
   if(presenceReady57()&&Object.hasOwn(A.load('friendIds',{}),id))presenceCache57.set(id,{state,at:Date.now()});
   try{ch.close()}catch{}
   presencePaint57()
 };
 presenceProbes57.set(id,{peer,finish});
 timer=setTimeout(()=>finish('unknown'),6500);
 ch.on('open',()=>{try{ch.send(JSON.stringify({kind:'presence57',from:profile.accountId,nonce}))}catch{finish('unknown')}});
 ch.on('data',raw=>{try{
   const q=typeof raw==='string'&&raw.length<512?JSON.parse(raw):null;
   if(ch.peer===peer&&q?.kind==='presence57-pong'&&q.from===id&&q.nonce===nonce)finish('online')
 }catch{}});
 ch.on('error',()=>finish('unknown'));ch.on('close',()=>finish('unknown'));
}
function presencePeerError57(error){
 // PeerJS emits this explicit signalling response for a nonconnected peer.
 // A timeout or transport error is NOT proof that a friend is offline.
 if(error?.type!=='peer-unavailable'||!presenceReady57())return;
 for(const q of presenceProbes57.values())if(error.message==='Could not connect to peer '+q.peer){q.finish('offline');break}
}
function presenceClear57(){
 presenceCache57.clear();for(const q of [...presenceProbes57.values()])q.finish('unknown');
 presenceCache57.clear();presencePaint57()
}
function presenceTick57(){
 if(page!=='friends'||friendTab57!=='people'||!presenceReady57()){presencePaint57();return;}
 // Bound simultaneous WebRTC connections; prioritize currently displayed rows.
 const ids=[...document.querySelectorAll('[data-presence57]')].map(el=>el.dataset.presence57)
   .filter(id=>!presenceProbes57.has(id)&&(!presenceCache57.has(id)||Date.now()-presenceCache57.get(id).at>=12000))
   .sort((a,b)=>(presenceCache57.get(a)?.at||0)-(presenceCache57.get(b)?.at||0));
 for(const id of ids.slice(0,Math.max(0,5-presenceProbes57.size)))presenceProbe57(id);
 presencePaint57()
}
setInterval(presenceTick57,7000);
window.addEventListener('offline',presenceClear57);
window.addEventListener('online',presenceTick57);
const clanData25=()=> (profile.clanData??={})[profile.clanId]??={description:'',messages:[],members:{},leader:profile.accountId};
function requestList57(){
 socialStart25();friendsMenu();friendTab57='requests';friendQuery57='';friendsMenu()
}
let inviteTimer57
function alert57(d){
 badge57()
 if(activeGame||room?.spinning||page==='draft54'||page==='between54'||d.kind!=='team'){toast('Novo convite de '+d.name);return}
 let slot=el('invite57')
 if(!slot){slot=document.createElement('aside');slot.id='invite57';slot.setAttribute('role','status');document.body.append(slot)}
 slot.innerHTML='<div><small>'+(d.ecos?'CONVITE • ECOS DO NÚCLEO':'CONVITE DE EQUIPE')+'</small><h3>'+esc25(d.name)+'</h3><code>'+esc25(d.code)+'</code></div>'+button('s25quick:'+d.at,room?'Ver':'Entrar','btn hot')+button('s25dismiss','Depois','btn')
 tone(610,.18,false,915);clearTimeout(inviteTimer57);inviteTimer57=setTimeout(()=>slot.remove(),12000)
}
function clearClan57(){
 profile.clan='';profile.clanId='';profile.clanRoster=[];saveClub();if(!activeGame)syncPartyMember();clubTab57='roster';confirmClan57=''
}
function notifyMember57(id,data){
 try{send25(id,{...data,clanId:profile.clanId},true)}catch{}
}
function syncClan28(){
 const c=clanData25();if(c.leader!==profile.accountId)return
 for(const id of Object.keys(c.members))if(id!==c.leader&&A.playerIdValid(id))notifyMember57(id,{kind:'clanSync',members:c.members,description:c.description,crest:c.crest,captains:c.captains,notice:c.notice,messages:c.messages.slice(-30)})
}
function clanPacket57(d){
 if(!profile.clan||d.clanId!==profile.clanId)return false
 const c=clanData25(),leader=c.leader===profile.accountId
 if(d.kind==='sinalEnergy')return false;
 else if(d.kind==='clanJoin'){
   if(!leader||!c.invited?.[d.from]||Object.keys(c.members).length>=50)return false
   c.members[d.from]=cleanName(d.name);delete c.invited[d.from];saveClub();syncClan28()
 }else if(d.kind==='clanAsk'){
   if(!leader)return false
   if(c.members[d.from]){saveClub();syncClan28();}else notifyMember57(d.from,{kind:'clanRemove'})
 }else if(d.kind==='clanSync'){
   if(d.from!==c.leader||!d.members?.[profile.accountId])return false
   c.members={};c.captains={}
   for(const [id,n] of Object.entries(d.members).slice(0,50))if(A.playerIdValid(id)){c.members[id]=cleanName(n);if(d.captains?.[id]===true)c.captains[id]=true}
   c.crest=crests57[d.crest]?Number(d.crest):0;c.description=String(d.description||'').slice(0,300);c.notice=String(d.notice||'').slice(0,120)
   for(const m of (Array.isArray(d.messages)?d.messages:[]).slice(-30))storeMessage25(m,true)
   saveClub()
 }else if(d.kind==='clanRemove'){
   if(d.from!==c.leader)return false
   clearClan57();toast('Você não faz mais parte deste clã.')
 }else if(d.kind==='clanLeave'){
   if(!leader||!c.members[d.from])return false
   delete c.members[d.from];if(c.captains)delete c.captains[d.from];saveClub();syncClan28()
 }else if(d.kind==='clanNotice'){
   if(!leader||!c.members[d.from]||!c.captains?.[d.from])return false
   c.notice=String(d.notice||'').slice(0,120);saveClub();syncClan28()
 }else if(d.kind==='message'){
   if(!c.members[d.from])return false
   storeMessage25({...d,name:c.members[d.from]})
 }else return false
 if(page==='club'){if(el('clanText25')&&profile.clan)refreshClan28();else if(clubTab57!=='manage'||!profile.clan)club()}
 return true
}
function receive57(ch,raw){
 if(typeof raw!=='string'||raw.length>60000)return
 const d=JSON.parse(raw)
 if(!A.playerIdValid(d.from)||ch.peer!==socialKey(d.from)||d.from===profile.accountId)return
 if(d.kind==='profile610')return ch.send(JSON.stringify({kind:'profile610',stats:A.stats610(profile)}))
 if(d.kind==='presence57')return presenceReply57(ch,d)
 if(d.kind==='donation')return donationReceive(d,ch)
 if(d.kind==='accepted'){
   const f=A.load('friendIds',{});f[d.from]=cleanName(d.name);A.save('friendIds',f);toast(cleanName(d.name)+' aceitou a amizade.')
 }else if(['team','friend','clan'].includes(d.kind)){
   if(d.kind==='team'&&!roomKey57(d.code)||d.kind==='clan'&&!A.clanIdValid(d.clanId))return
   const item={kind:d.kind,from:d.from,name:cleanName(d.name),code:String(d.code||'').slice(0,16),ecos:d.kind==='team'&&A.ecosValid(d.ecos,A.ecosMode(d.ecos))?{id:d.ecos.id,stage:d.ecos.stage}:null,clanId:String(d.clanId||''),clan:cleanName(d.clan),at:Date.now()}
   profile.socialInbox=inbox25().filter(x=>x.kind!==d.kind||x.from!==d.from).slice(-49);profile.socialInbox.push(item);saveClub();alert57(item)
 }else if(!clanPacket57(d))return
 ch.send(JSON.stringify({ack:true}));refreshFriends57()
}
function socialStart25(){
 if(socialPeer||!window.Peer)return
 try{
   socialPeer=new Peer(socialKey(profile.accountId),{secure:true,debug:0})
   socialPeer.on('open',()=>{socialOnline=true;badge57();presenceTick57()
     if(profile.clan&&clanData25().leader!==profile.accountId)notifyMember57(clanData25().leader,{kind:'clanAsk'})
   })
   socialPeer.on('disconnected',()=>{socialOnline=false;presenceClear57();badge57();try{socialPeer.reconnect()}catch{}})
   socialPeer.on('error',error=>{socialOnline=!!socialPeer.open;if(!socialOnline)presenceClear57();else presencePeerError57(error);badge57()})
   socialPeer.on('connection',ch=>ch.on('data',raw=>{try{receive57(ch,raw)}catch{}}))
 }catch{socialOnline=false}
}
function send25(id,data,quiet=false,onDelivered=null){if(!A.playerIdValid(id)||id===profile.accountId)throw Error('ID inválido');if(!socialPeer?.open)throw Error('Rede social Online indisponível. Reabra o jogo.');const ch=socialPeer.connect(socialKey(id),{reliable:true});let done=false;const finish=ok=>{if(done)return;done=true;clearTimeout(timer);ch.close();if(ok)onDelivered?.();if(!quiet)toast(ok?'Entregue!':'Amigo indisponível ou sem conexão.')};const timer=setTimeout(()=>finish(false),10000);ch.on('open',()=>ch.send(JSON.stringify({...data,from:profile.accountId,name:profile.name})));ch.on('data',raw=>{try{if(JSON.parse(raw).ack)finish(true)}catch{}});ch.on('error',()=>finish(false))}
function storeMessage25(d,batch=false){const c=clanData25();if(c.messages.some(m=>m.id===d.id))return;c.messages.push({id:String(d.id).slice(0,80),name:cleanName(d.name),text:String(d.text).slice(0,240),at:Date.now()});c.messages=c.messages.slice(-200);if(!batch)saveClub()}
function refreshClan28(){
 const log=document.querySelector('.social25log')
 if(log){log.innerHTML=log57(clanData25());log.scrollTop=log.scrollHeight}
}
function handleRequest57(index,accept){
 const d=inbox25()[index];if(!d)return
 const discard=()=>{
   profile.socialInbox=inbox25().filter(x=>x!==d);saveClub();refreshFriends57();el('invite57')?.remove()
   if(page==='club')club()
 }
 if(!accept)return discard()
 if(d.kind==='team'){
   if(room||activeGame)throw Error('Saia da sala atual antes de entrar.')
   const code=parseCode(d.code);
   if(d.ecos&&!A.ecosSame(d.ecos,A.ecosEligible(profile,code,Date.now(),d.ecos.id)))throw Error('Você precisa estar na mesma etapa do evento.');
   discard();online=true;topoMode=false;openRoom(false,code)
 }else if(d.kind==='friend'){
   send25(d.from,{kind:'accepted'},false,()=>{const f=A.load('friendIds',{});f[d.from]=d.name;A.save('friendIds',f);discard()})
 }else if(d.kind==='clan'){
   if(profile.clan||!A.clanIdValid(d.clanId))throw Error('Verifique o clã ou saia do seu primeiro.')
   if(room||activeGame)throw Error('Saia da sala para aceitar o convite.')
   send25(d.from,{kind:'clanJoin',clanId:d.clanId},false,()=>{
     if(profile.clan)return
     profile.clan=d.clan;profile.clanId=d.clanId
     const c=clanData25();c.leader=d.from;c.members={[d.from]:d.name,[profile.accountId]:profile.name}
     discard();notifyMember57(c.leader,{kind:'clanAsk'})
     if(!activeGame&&page==='friends')club()
   })
 }
}
const oldSocial25=socialAction
socialAction=function(k,v){
 if(!k.startsWith('s25'))return oldSocial25(k,v)
 const uid=profile.accountId,c=profile.clan?clanData25():null,leader=c&&c.leader===uid
 if(k==='s25room'){teamMenu();return true}
 if(k==='s25dismiss'){el('invite57')?.remove();return true}
 if(k==='s25quick'){
   el('invite57')?.remove();if(activeGame||room?.spinning)return true
   if(room)requestList57();else handleRequest57(inbox25().findIndex(d=>d.kind==='team'&&d.at===+v),true)
   return true
 }
 if(k==='s25inbox'){requestList57();return true}
 if(k==='s25accept'||k==='s25reject'){handleRequest57(+v,k==='s25accept');return true}
 if(k==='s25team'){
   if(!room?.host||room.live)throw Error('Crie uma equipe para convidar.')
   send25(v,{kind:'team',code:room.code,ecos:room.ecos||null});
   // Record the recipient on this host's live room only; ordinary code joins stay unchanged.
   const invited=room.invitedTeam702??=new Set();invited.delete(v);invited.add(v);if(invited.size>100)invited.delete(invited.values().next().value);
   toast('Enviando convite…');return true
 }
 if(k==='s25tab'){clubTab57=v==='tower'?'roster':v;confirmClan57='';club();return true}
 if(k==='s25crest'&&crests57[+v]){
   if(!c)crest57=+v;else if(leader){c.crest=+v;saveClub();syncClan28()}
   document.querySelectorAll('.crests57 button').forEach((b,i)=>b.classList.toggle('picked',i===+v));return true
 }
 if(k==='s25make'&&!c){
   const name=el('clanName').value.trim()
   if(!/[\p{L}\d]/u.test(name))throw Error('Digite um nome para o clã.')
   profile.clan=cleanName(name);profile.clanId=A.identityCode(true);profile.clanRoster=[]
   const group=clanData25();group.crest=crest57;group.members[uid]=profile.name
   saveClub();syncPartyMember();club();return true
 }
 if(!c)throw Error('Crie ou entre em um clã primeiro.')
 if(['s25towerSync','s25towerClaim','s25towerPlay'].includes(k)){toast('Evento encerrado.');return true}
 if(k==='s25copy'){navigator.clipboard?.writeText(profile.clanId).then(()=>toast('ID do clã copiado!'),()=>toast(profile.clanId));return true}
 if(k==='s25confirm'){confirmClan57=v;club();return true}
 if(k==='s25refresh'){send25(c.leader,{kind:'clanAsk',clanId:profile.clanId});return true}
 if(k==='s25leave'&&confirmClan57==='leave'){
   if(leader)for(const id of Object.keys(c.members))if(id!==uid)notifyMember57(id,{kind:'clanRemove'})
   if(!leader)notifyMember57(c.leader,{kind:'clanLeave'})
   clearClan57();club();return true
 }
 if(k==='s25message'){
   const text=el('clanText25').value.trim().slice(0,240);if(!text)return true
   const d={kind:'message',id:uid+'-'+Date.now(),name:profile.name,text}
   storeMessage25(d);for(const id of Object.keys(c.members))if(id!==uid)notifyMember57(id,d)
   el('clanText25').value='';refreshClan28();return true
 }
 if(k==='s25pin'&&!leader&&c.captains?.[uid]){send25(c.leader,{kind:'clanNotice',notice:el('notice57').value,clanId:profile.clanId});return true}
 if(!leader)throw Error('Apenas o líder pode fazer isso.')
 if(k==='s25clan'||k==='s25invite'){
   const id=k==='s25invite'?el('clanPlayer57').value.trim().toUpperCase():v
   if(!A.playerIdValid(id)||c.members[id]||Object.keys(c.members).length>=50)throw Error('Confira o ID e as vagas do clã.')
   send25(id,{kind:'clan',clanId:profile.clanId,clan:profile.clan})
   ;(c.invited??={})[id]=true;saveClub();toast('Enviando convite…');return true
 }
 if(k==='s25role'&&c.members[v]&&v!==uid){c.captains??={};c.captains[v]=!c.captains[v]}
 if(k==='s25kick'&&confirmClan57===v&&v!==uid&&c.members[v]){delete c.members[v];if(c.captains)delete c.captains[v];notifyMember57(v,{kind:'clanRemove'});confirmClan57=''}
 if(k==='s25desc')c.description=el('clanDesc25').value.trim().slice(0,300)
 if(k==='s25pin')c.notice=el('notice57').value.trim().slice(0,120)
 saveClub();syncClan28();club();return true
}
window.addEventListener('pagehide',()=>socialPeer?.destroy())
pages.friends=friendsMenu;pages.club=club
const oldReceive25=receiveSocial;receiveSocial=function(s,d){oldReceive25(s,d);if(d.kind==='direct'&&d.tag==='Clã'&&profile.clan&&d.from!==s.me){const m=s.members.find(m=>m.id===d.from);if(m?.clanId===profile.clanId){if(!clanData25().members[m.accountId])return;storeMessage25({id:Date.now()+'-'+d.from,name:d.name,text:d.text});if(page==='club')refreshClan28()}}};
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='clanText25'){e.preventDefault();e.stopPropagation();try{socialAction('s25message','')}catch(err){toast(err.message)}}},true);

// Legacy call retained for older saved clients; the retired event cannot synchronize.
function syncSinalClan57(){}
