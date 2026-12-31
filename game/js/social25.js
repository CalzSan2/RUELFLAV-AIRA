'use strict';
// Independent PeerJS endpoint for social invitations, without a private server.
let socialPeer=null,socialOnline=false;
const socialKey=id=>'aira-social-v25-'+id.toLowerCase().replace('.','-');
const esc25=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inbox25=()=>profile.socialInbox??=[];
// Live PeerJS presence is verified independently of the optional cloud last-seen service.
// Cache only actual observations of friends, scoped to the signed-in AIRA profile.
const presenceCache57=new Map(),presenceProbes57=new Map();
const presenceReady57=()=>!!(socialOnline&&socialPeer?.open&&navigator.onLine!==false);
const lastSeen703=new Map(),lastSeenCloud703=new Map();
let lastSeenOwner703='',lastSeenRead703=0,lastSeenBusy703=false,lastSeenHeartbeat703=0,lastSeenBeatBusy703=false,lastSeenSaved703=0,lastSeenLoginSent703=false;
function lastSeenFriends703(){return A.load('friendIds',{})}
function lastSeenStorage703(){
 const id=profile?.accountId||'';
 if(lastSeenOwner703===id)return;
 lastSeenOwner703=id;lastSeen703.clear();lastSeenCloud703.clear();
 lastSeenRead703=0;lastSeenHeartbeat703=0;lastSeenSaved703=0;lastSeenLoginSent703=false;
 try{
   const saved=JSON.parse(localStorage.getItem('aira-last-seen-703:'+id)||'{}');
   for(const [friend,at] of Object.entries(saved))if(Object.hasOwn(lastSeenFriends703(),friend)&&Number.isFinite(at)&&at>0&&at<=Date.now())lastSeen703.set(friend,at);
 }catch{}
}
function lastSeenObserve703(id){
 lastSeenStorage703();if(!Object.hasOwn(lastSeenFriends703(),id))return;
 const now=Date.now(),prior=lastSeen703.get(id)||0;
 lastSeen703.set(id,now);
 // Avoid synchronous storage writes on every probe.
 if(!prior||now-lastSeenSaved703>=45000)lastSeenPersist703();
}
function lastSeenPersist703(){
 try{
   lastSeenStorage703();
   const friends=lastSeenFriends703();
   for(const id of lastSeen703.keys())if(!Object.hasOwn(friends,id))lastSeen703.delete(id);
   localStorage.setItem('aira-last-seen-703:'+lastSeenOwner703,JSON.stringify(Object.fromEntries(lastSeen703)));lastSeenSaved703=Date.now();
 }catch{}
}
function lastSeenAge703(id){
 lastSeenStorage703();if(!Object.hasOwn(lastSeenFriends703(),id))return null;
 const now=Date.now(),local=lastSeen703.get(id),cloud=lastSeenCloud703.get(id);
 const ages=[];
 if(Number.isFinite(local)&&local>0&&local<=now)ages.push(now-local);
 if(cloud&&Number.isFinite(cloud.age)&&now>=cloud.at)ages.push(cloud.age+now-cloud.at);
 return ages.length?Math.min(...ages):null;
}
function lastSeenText703(ms){
 if(!Number.isFinite(ms)||ms<0)return '';
 const mins=Math.floor(ms/60000);
 if(mins<1)return 'agora há pouco';
 if(mins<60)return 'há '+mins+(mins===1?' minuto':' minutos');
 const hours=Math.floor(mins/60);
 if(hours<24)return 'há '+hours+(hours===1?' hora':' horas');
 const days=Math.floor(hours/24);
 if(days<30)return 'há '+days+(days===1?' dia':' dias');
 const months=Math.floor(days/30);
 if(months<12)return 'há '+months+(months===1?' mês':' meses');
 const years=Math.floor(days/365)||1;
 return 'há '+years+(years===1?' ano':' anos');
}
function lastSeenExact703(id){
 const cloud=lastSeenCloud703.get(id);
 const login=cloud?.login;
 if(!Number.isFinite(login)||login<=0)return '';
 const fmt=new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
 const parts=Object.fromEntries(fmt.formatToParts(login).map(p=>[p.type,p.value]));
 return 'Última entrada: '+parts.day+'/'+parts.month+'/'+parts.year+' às '+parts.hour+':'+parts.minute+':'+parts.second;
}
function lastSeenActivityExact703(id){
 const cloud=lastSeenCloud703.get(id),local=lastSeen703.get(id);
 const at=Number.isFinite(cloud?.seen)?cloud.seen:Number.isFinite(local)?local:0;
 if(at<=0)return '';
 return 'Última atividade: '+new Intl.DateTimeFormat('pt-BR',{timeZone:'America/Sao_Paulo',dateStyle:'short',timeStyle:'medium'}).format(at);
}
function lastSeenCloudReady703(){return !!(window.airaCloud?.authenticated&&window.airaDB&&navigator.onLine!==false)}
async function lastSeenBeat703(force=false){
 if(!lastSeenCloudReady703()||lastSeenBeatBusy703||(!force&&Date.now()-lastSeenHeartbeat703<40000))return;
 lastSeenBeatBusy703=true;lastSeenHeartbeat703=Date.now();
 try{
   const name=lastSeenLoginSent703?'aira_presence_beat703':'aira_presence_login703';
   const r=await window.airaDB.rpc(name);
   if(!r?.error)lastSeenLoginSent703=true;
 }catch{}finally{lastSeenBeatBusy703=false}
}
async function lastSeenFetch703(){
 if(!lastSeenCloudReady703()||lastSeenBusy703||page!=='friends'||friendTab57!=='people'||Date.now()-lastSeenRead703<25000)return;
 lastSeenStorage703();lastSeenBusy703=true;lastSeenRead703=Date.now();
 const owner=lastSeenOwner703,ids=Object.keys(lastSeenFriends703()).filter(A.playerIdValid);
 // Fetch in batches, never pass arbitrary player lookups to the service.
 try{
   for(let i=0;i<ids.length;i+=100){
     const batch=ids.slice(i,i+100),r=await window.airaDB.rpc('aira_presence_friends703',{p_ids:batch});
     if(r.error||owner!==lastSeenOwner703)break;
     const allowed=lastSeenFriends703();
     for(const id of batch)lastSeenCloud703.delete(id);
     for(const row of Array.isArray(r.data)?r.data:[]){
       const id=row.pid,age=Number(row.age_seconds);
       if(batch.includes(id)&&Object.hasOwn(allowed,id)&&row.age_seconds!=null&&Number.isFinite(age)&&age>=0)lastSeenCloud703.set(id,{age:age*1000,at:Date.now(),login:Date.parse(row.login_at),seen:Date.parse(row.seen_at)});
     }
   }
 }catch{}finally{lastSeenBusy703=false;presencePaint57()}
}
window.airaPresenceStart703=()=>{lastSeenStorage703();lastSeenBeat703(true);lastSeenFetch703()};
setInterval(()=>lastSeenBeat703(),45000);
window.addEventListener('online',()=>{lastSeenBeat703(true);lastSeenFetch703()});

// Friend-only activity discovery. Room codes are transient, sent on the
// same nonce-verified mutual-friend presence channel; never saved or broadcast.
function friendMatchPresence904(){
 const game=typeof activeGame==='undefined'?null:activeGame,s=typeof room==='undefined'?null:room;
 const live=!!(s&&!s.watch&&!s.resultOpen&&(s.matchActive||s.live)&&!s.ecos);
 const playing=!!(game&&!game.practice&&!game.penaltyPractice&&!game.labTraining&&game.winner==null&&!s?.watch)||(live&&!!s.matchActive);
 const code=playing&&live&&roomKey57(s.code)?s.code:null;
 return {playing,code};
}
function friendWatchCode904(id){
 if(!A.playerIdValid(id)||!Object.hasOwn(A.load('friendIds',{}),id)||!presenceReady57())return null;
 const q=presenceCache57.get(id);return q?.state==='playing'&&q.owner===profile.accountId&&Date.now()-q.at<24000&&roomKey57(q.code)?q.code:null;
}
function presenceAction904(id){
 const q=presenceLabel57(id),host=room?.host&&room?.entered&&!room.live&&!room.matchActive&&!room.resultOpen;
 if(q.state==='playing')return button('s25watch:'+id,'Assistir','primary57',!friendWatchCode904(id));
 if(!host||room.members.some(m=>m.accountId===id))return '';
 if(q.state!=='online')return button('s25team:'+id,q.state==='offline'?'Offline':'Consultando presença','soft57',true);
 return button('s25team:'+id,'＋ Convidar','primary57');
}
function presenceLabel57(id){
 const age=lastSeenAge703(id),seen=lastSeenText703(age),exact=[lastSeenActivityExact703(id),lastSeenExact703(id)].filter(Boolean).join(' · ');
 const details=(text)=>exact?text+' · '+exact:text;
 if(!presenceReady57())return {state:'unknown',label:details(seen?'Visto '+seen:'Sem conexão')};
 const q=presenceCache57.get(id);
 if(q&&q.owner===profile.accountId&&Date.now()-q.at<24000&&q.state==='playing')return {state:'playing',label:q.code?'Em partida':'Em partida · sem transmissão'};
 if(q&&q.owner===profile.accountId&&Date.now()-q.at<24000&&q.state==='online')return {state:'online',label:lastSeenExact703(id)?'Online · '+lastSeenExact703(id):'Online'};
 if(q&&q.owner===profile.accountId&&Date.now()-q.at<24000&&q.state==='offline')return {state:'offline',label:details(seen?'Online '+seen:'Offline · sem registro')};
 return {state:'unknown',label:details(seen?'Visto '+seen:presenceProbes57.has(id)?'Consultando…':'Sem confirmação')};
}
function presencePaint57(){
 if(page!=='friends')return;
 for(const badge of document.querySelectorAll('[data-presence57]')){
   const q=presenceLabel57(badge.dataset.presence57);
   badge.dataset.state=q.state;badge.textContent=q.label;
 }
 for(const slot of document.querySelectorAll('[data-friend-action904]')){
   const html=presenceAction904(slot.dataset.friendAction904);
   if(slot.dataset.html904!==html){slot.dataset.html904=html;slot.innerHTML=html;}
 }
}
function presenceReply57(ch,d){
 // No response to unknown/nonmutual IDs; the caller verified the peer ID.
 if(!presenceReady57()||typeof d.nonce!=='string'||!/^[a-f0-9]{24}$/.test(d.nonce))return;
 const friends=A.load('friendIds',{});
 if(!Object.hasOwn(friends,d.from))return;
 lastSeenObserve703(d.from);
 const info=friendMatchPresence904();
 ch.send(JSON.stringify({kind:'presence57-pong',from:profile.accountId,nonce:d.nonce,...(info.playing?{playing:true,...(info.code?{watchCode:info.code}:{})}:{})}));
}
function presenceProbe57(id){
 if(!presenceReady57()||presenceProbes57.has(id)||!A.playerIdValid(id)||id===profile.accountId)return;
 if(!Object.hasOwn(A.load('friendIds',{}),id))return;
 const peer=socialKey(id),nonce=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('');
 let ch;try{ch=socialPeer.connect(peer,{reliable:true});}catch{return;}
 let done=false,timer;const owner=profile.accountId,finish=(state,code=null)=>{
   if(done)return;done=true;clearTimeout(timer);presenceProbes57.delete(id);
   if(profile.accountId===owner&&presenceReady57()&&Object.hasOwn(A.load('friendIds',{}),id)){presenceCache57.set(id,{state,at:Date.now(),owner,code});if(state==='online'||state==='playing')lastSeenObserve703(id);}
   try{ch.close()}catch{}
   presencePaint57()
 };
 presenceProbes57.set(id,{peer,finish});
 timer=setTimeout(()=>finish('unknown'),6500);
 ch.on('open',()=>{try{ch.send(JSON.stringify({kind:'presence57',from:profile.accountId,nonce}))}catch{finish('unknown')}});
 ch.on('data',raw=>{try{
   const q=typeof raw==='string'&&raw.length<512?JSON.parse(raw):null;
   if(ch.peer===peer&&q?.kind==='presence57-pong'&&q.from===id&&q.nonce===nonce)finish(q.playing===true?'playing':'online',q.playing===true&&typeof q.watchCode==='string'&&roomKey57(q.watchCode)?q.watchCode:null)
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
 lastSeenFetch703();
 if(page!=='friends'||friendTab57!=='people'||!presenceReady57()){presencePaint57();return;}
 // Bound simultaneous WebRTC connections; prioritize currently displayed rows.
 const ids=[...document.querySelectorAll('[data-presence57]')].map(el=>el.dataset.presence57)
   .filter(id=>!presenceProbes57.has(id)&&(!presenceCache57.has(id)||presenceCache57.get(id).owner!==profile.accountId||Date.now()-presenceCache57.get(id).at>=12000))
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
   const item={kind:d.kind,from:d.from,name:cleanName(d.name),code:String(d.code||'').slice(0,16),ecos:d.kind==='team'&&A.ecosValid(d.ecos,A.ecosMode(d.ecos))?{id:d.ecos.id,stage:d.ecos.stage,...(d.ecos.helperInvite===true?{helperInvite:true}:{})}:null,clanId:String(d.clanId||''),clan:cleanName(d.clan),at:Date.now()}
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
   if(d.ecos&&!A.ecosInviteCompatible(profile,d.ecos,code,Date.now()))throw Error('Você precisa estar na mesma etapa do evento.');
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
 if(k==='s25watch'){
   if(room||activeGame||typeof queueRun!=='undefined'&&queueRun){toast('Saia da equipe ou busca atual antes de assistir.');return true;}
   const code=friendWatchCode904(v);if(!code){toast('A transmissão não está disponível. Consulte novamente.');presenceProbe57(v);return true;}
   online=true;topoMode=false;openRoom(false,code,true,null,false,null,v);return true;
 }
 if(k==='s25team'){
   if(presenceLabel57(v).state==='playing'){toast('Seu amigo está em partida. Use Assistir.');presencePaint57();return true;}
   if(!room?.host||room.live)throw Error('Crie uma equipe para convidar.')
   send25(v,{kind:'team',code:room.code,ecos:room.ecos?{...room.ecos,helperInvite:ecosOnlyHelpers710(room)}:null});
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
window.addEventListener('pagehide',()=>{lastSeenPersist703();socialPeer?.destroy()})
pages.friends=friendsMenu;pages.club=club
const oldReceive25=receiveSocial;receiveSocial=function(s,d){oldReceive25(s,d);if(d.kind==='direct'&&d.tag==='Clã'&&profile.clan&&d.from!==s.me){const m=s.members.find(m=>m.id===d.from);if(m?.clanId===profile.clanId){if(!clanData25().members[m.accountId])return;storeMessage25({id:Date.now()+'-'+d.from,name:d.name,text:d.text});if(page==='club')refreshClan28()}}};
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='clanText25'){e.preventDefault();e.stopPropagation();try{socialAction('s25message','')}catch(err){toast(err.message)}}},true);

// Legacy call retained for older saved clients; the retired event cannot synchronize.
function syncSinalClan57(){}
