'use strict'
// A liderança da sala organiza vagas; no Render a partida é simulada no servidor.
let room=null
function networkMenu(){return onlineHub()}
function showNetwork(tab){if(tab!=='friends')online=true;socialStart25();home();pages[tab]()}
const cleanName=n=>String(n||'').replace(/[^\p{L}\d _-]/gu,'').slice(0,16).trim()||'Jogador'
function safeMember(m){
 if(!Number.isInteger(m?.hero)||!A.heroes[m.hero])throw Error('Xunk indisponível')
 if(!A.canJoinHero(m))m={...m,hero:0,skin:0,level:1,gange:false,hasGear:false,talent:0,gadget:0};
 return {secretEntitlement:A.isSecretHero(m.hero)&&m.secretEntitlement===true,accountId:A.playerIdValid(m.accountId)?m.accountId:"",clanId:A.clanIdValid(m.clanId)?m.clanId:"",clan:m.clan?cleanName(m.clan):'',entry:[1,2,3].includes(m.entry)?m.entry:0,level:Number.isInteger(m.level)?A.clamp(m.level,1,11):1,talent:m.talent===1?1:0,gadget:m.gadget===1?1:0,name:cleanName(m.name),hero:m.hero,gange:m.gange===true,hasGear:m.hasGear===true,skin:A.looks(m.hero).some(l=>l.i===m.skin)?m.skin:0,emote:typeof m.emote==='string'&&Object.hasOwn(A.emotes,m.emote)?m.emote:'star',effect:Number.isInteger(m.effect)&&A.impacts[m.effect]?m.effect:0}
}
// Catálogo local de amizades, convites recebidos e salas salvas.
let friendTab57='people',friendQuery57='',forget57=''
const roomKey57=id=>/^AIRA-[A-Z0-9]{3}\.[A-Z0-9]{3}$/.test(id)
function badge57(){
 const gifts=Object.values(profile.donations?.in||{}).filter(d=>!d.claimed).length,gb=el('gift57')
 if(gb){gb.hidden=!gifts;gb.textContent=gifts||''}
 const n=inbox25().length,spot=el('requests57')
 const teams=inbox25().filter(d=>d.kind==='team').length,b=el('teamCount57')
 if(b){b.hidden=!teams;b.textContent=teams||''}
 if(spot){spot.hidden=!n;spot.textContent=n||''}
 const state=el('signal57')
 if(state){
   state.classList.toggle('online',!!(socialOnline&&socialPeer?.open&&navigator.onLine!==false))
   state.textContent=presenceReady57()?'Rede de amigos conectada':socialPeer&&!socialPeer.disconnected?'Conectando à rede…':'Rede de amigos indisponível'
 }
}
function friendTabs57(){
 const n=inbox25().length
 return [['people','Amigos',Object.keys(A.load('friendIds',{})).filter(A.playerIdValid).length],['requests','Convites',n],['rooms','Salas',Object.keys(A.load('contacts',{})).filter(roomKey57).length]].map(([k,label,count])=>button('friendsTab57:'+k,label+' <b>'+count+'</b>','tab57 '+(k===friendTab57?'selected':'')).replace('<button','<button aria-pressed="'+(k===friendTab57)+'"')).join('')
}
function friendRows57(){
 const query=friendQuery57.trim().toLocaleLowerCase('pt-BR'),fav=profile.favoriteIds||[]
 const accepted=A.load('friendIds',{}),pending=inbox25()
 const rooms=friendTab57==='rooms',requests=friendTab57==='requests'
 const entries=requests?pending.map((d,i)=>[d.from,d.name,d,i]).reverse():Object.entries(rooms?A.load('contacts',{}):accepted).filter(([id])=>rooms?roomKey57(id):A.playerIdValid(id)).sort(([x,a],[y,b])=>Number(fav.includes(y))-Number(fav.includes(x))||String(a).localeCompare(String(b),'pt-BR'))
 const cards=entries.filter(([id,n])=>(n+' '+id).toLocaleLowerCase('pt-BR').includes(query)).map(([id,name,d,i])=>{
   const safe=cleanName(name),star=fav.includes(id),host=room?.host&&room?.entered&&!room.live
   const hue=Array.from(String(id)).reduce((a,c)=>a*13%360+c.charCodeAt(0),0)%360
   const label=rooms?'Sala salva':requests?({friend:'Pedido de amizade',team:(d.ecos?'Ecos do Núcleo • Etapa '+(d.ecos.stage+1)+' • ':'Equipe • ')+esc25(d.code),clan:'Clã • '+esc25(d.clan)}[d.kind]||'Convite'):room?.members?.some(m=>m.accountId===id)?'Na sua equipe':star?'Favorito':'Contato'
   let actions=''
   if(requests)actions=button('s25accept:'+i,d.kind==='team'?'✓ Entrar':'✓ Aceitar','primary57 accept57')+button('s25reject:'+i,'Recusar','danger57 reject57')
   else if(forget57===id)actions='<span>Remover?</span>'+button('forget:'+id,'Sim','danger57')+button('confirm57:','Voltar','soft57')
   else{
     if(rooms)actions=button('invite:'+id,'Entrar','primary57',!!room)
     else{
       if(host&&!room.members.some(m=>m.accountId===id))actions+=button('s25team:'+id,'＋ Convidar','primary57')
       if(profile.clan&&clanData25().leader===profile.accountId&&!clanData25().members[id])actions+=button('s25clan:'+id,'Clã','soft57')
       actions+=button('fav57:'+id,star?'★':'☆','star57 '+(star?'picked':'')).replace('<button','<button aria-label="'+(star?'Desfavoritar':'Favoritar')+' '+safe+'"')
     }
     actions+=button('confirm57:'+id,'Remover','soft57 removeFriend57').replace('<button','<button aria-label="Remover '+safe+'"')
   }
   const presence=rooms||requests?'':presenceLabel57(id);
   return '<article class="friend57"><div class="initial57" style="--tone:'+hue+'">'+(rooms?icon('flag'):esc25(Array.from(safe)[0].toUpperCase()))+'</div><div class="who57"><small>'+label+'</small><b>'+esc25(safe)+'</b><code>'+esc25(id)+'</code>'+(presence?'<span class="presence57" data-presence57="'+esc25(id)+'" data-state="'+presence.state+'">'+presence.label+'</span>':'')+'</div><div class="tools57">'+actions+'</div></article>'
 }).join('')
 if(cards)return cards
 return '<div class="empty57">'+icon(requests?'news':rooms?'flag':'friends')+'<h3>'+(query?'Nenhum resultado':requests?'Nenhum convite pendente':rooms?'Nenhuma sala salva':'Quem vai jogar com você?')+'</h3><p>'+(query?'Tente outro nome ou ID.':requests?'Pedidos de amizade, equipe e clã aparecem aqui.':rooms?'Use o código AIRA-XXX.XXX para salvar uma sala.':'Compartilhe seu ID ou envie um pedido de amizade.')+'</p></div>'
}
function refreshFriends57(){
 badge57()
 if(page!=='friends'||!el('list57'))return
 el('tabs57').innerHTML=friendTabs57()
 el('list57').innerHTML=friendRows57();presenceTick57()
}
function friendsMenu(){
 if(page!=='friends'){
   friendTab57=inbox25().length?'requests':'people';friendQuery57='';forget57=''
 }
 const roomMode=friendTab57==='rooms'
 const side='<section class="personal57"><div class="pass57"><div class="own57">'+art(profile.hero,profile.skins[profile.hero])+'</div><small>SEU ID DE JOGADOR</small><h2>'+esc25(profile.name)+'</h2><code>'+esc25(profile.accountId)+'</code>'+button('copy57','Copiar ID','soft57')+'<span id="signal57"></span></div>'+
 '<div class="add57"><h3>'+(roomMode?'Salvar sala':'Adicionar amigo')+'</h3><input id="roomcode" aria-label="'+(roomMode?'Código da sala':'ID do jogador')+'" placeholder="'+(roomMode?'AIRA-XXX.XXX':'AIRA-XXXXX.XXXXX')+'" maxlength="18" autocomplete="off" spellcheck="false">'+
 (roomMode?'':button('request57','＋ Enviar pedido de amizade','primary57 addFriend57'))+'<details '+(roomMode?'open':'')+'><summary>'+(roomMode?'Apelido da sala':'Salvar contato (sem convite)')+'</summary><input id="friendname" aria-label="Apelido" placeholder="Apelido" maxlength="16">'+button('save57','Salvar','soft57')+'</details></div></section>'
 const list='<section class="people57"><nav id="tabs57">'+friendTabs57()+'</nav><input type="search" id="search57" aria-label="Buscar contato" placeholder="Buscar por nome ou código"><div id="list57">'+friendRows57()+'</div><footer><span>'+(room?.host?'Convide amigos da lista.':'Presença confirmada pela rede; convites exigem ambos conectados.')+'</span>'+button('s25room',room?'Ver equipe':'Criar equipe','soft57')+'</footer></section>'
 panel('friends','Amigos','<div class="social57 friends684">'+side+list+'</div>')
 badge57();presenceTick57()
 el('search57').value=friendQuery57
 el('search57').oninput=e=>{friendQuery57=e.target.value;el('list57').innerHTML=friendRows57();presenceTick57()}
 el('roomcode').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();click(roomMode?'save57':'request57').catch(err=>toast(err.message))}}
}
function friendsAction57(k,v){
 if(k==='friendsTab57'){
   const last=el('roomcode').value,n=el('friendname').value,same=(v==='rooms')===(friendTab57==='rooms')
   friendQuery57=forget57='';friendTab57=v;friendsMenu()
   if(same){el('roomcode').value=last;el('friendname').value=n}
 }else if(k==='copy57'){
   const copy=()=>{const input=document.createElement('textarea');input.value=profile.accountId;document.body.append(input);input.select();const ok=document.execCommand('copy');input.remove();toast(ok?'ID copiado!':'Selecione o ID e pressione Ctrl+C')}
   if(navigator.clipboard?.writeText)navigator.clipboard.writeText(profile.accountId).then(()=>toast('ID copiado!'),copy);else copy()
 }else if(k==='fav57'){
   if(!A.playerIdValid(v))return true
   const fav=new Set(profile.favoriteIds||[]);fav.has(v)?fav.delete(v):fav.add(v)
   profile.favoriteIds=[...fav];saveClub();refreshFriends57()
 }else if(k==='confirm57'){forget57=v;refreshFriends57()}
 else if(k==='request57'||k==='save57'){
   const roomMode=friendTab57==='rooms'
   let value=el('roomcode').value.trim().toUpperCase()
   if(roomMode)value=parseCode(value)
   else{
     const suffix=value.replace(/^AIRA-?/,'').replace(/[.\s-]/g,'')
     value='AIRA-'+suffix.slice(0,5)+'.'+suffix.slice(5)
     if(!A.playerIdValid(value))throw Error('Use o ID AIRA-XXXXX.XXXXX')
     if(value===profile.accountId)throw Error('Este é o seu ID.')
   }
   el('roomcode').value=value
   if(k==='request57'){
     send25(value,{kind:'friend'});toast('Enviando pedido…')
   }else{
     if(!el('friendname').value.trim())throw Error('Informe um apelido.')
     friendQuery57='';friendTab57=roomMode?'rooms':'people'
     networkAction('remember','').catch(e=>toast(e.message))
   }
 }else return false
 return true
}

function news(){
 try{localStorage.setItem('aira-news-6.8.9','1')}catch{}
 const badge=document.querySelector('.balance-badge');if(badge)badge.remove();
 panel('news','Notícias • AIRA 6.8.9','<div class="bookHero"><small>NOVA ATUALIZAÇÃO</small><h2>Coletor de Essências</h2><p>Veja as mudanças disponíveis nesta versão.</p></div>'+document.querySelector('#updateNotes .un-scroll').innerHTML)
}

function waiting(s){
 if(s.party&&!s.watch&&!s.cup){if(s!==room||s.live||s.resultOpen)return;rosterLog(s);mode=s.mode;map=s.map;ranked=!!s.rules.ranked;if(!s.entered){s.entered=true;closePanel();home();return}home();if(page==='room')return roomDetails(s);return}
 return roomDetails(s)
}
function roomDetails(s){
 if(s!==room||s.live||s.resultOpen)return
 rosterLog(s)
 const mine=s.members.find(v=>v.id===s.me),players=s.members.filter(m=>m.id<A.capacity(s.mode))
 const ready=players.filter(v=>v.ready).length
 const slots=players.map(m=>'<div class="slot '+(m.ready?'isReady':'')+'"><canvas data-art="'+m.hero+'" data-skin="'+m.skin+'"></canvas><div><h3>'+m.name+(m===mine?' • Você':'')+'</h3><small>'+A.heroes[m.hero].name+' • '+(m.accountId?m.accountId+' • ':'')+(m.clan?m.clan+' • ':'')+(s.cup?.bracket?'Vaga '+(m.id+1):[1,15,16].includes(s.mode)?'Solo':['Azul','Vermelho','Verde'][A.team(s.mode,m.id)])+'</small><b>'+(m.ready?'✓ Pronto':'Aguardando')+'</b></div></div>')
 if(s.mode===16&&players.length<30)slots.push('<div class="slot vacant">+ '+(30-players.length)+' vagas • bots completam</div>')
 while(s.mode!==16&&slots.length<(s.ecos?3:s.cup?.bracket?4:s.mode===12?3:6))slots.push('<div class="slot vacant">+ Vaga livre</div>')
 const who=el('audience')?.value
 const before=el('chatbox')?.value||'',focused=document.activeElement?.id==='chatbox'
 const rulesText=s.ecos?'Ecos do Núcleo • Etapa '+(s.ecos.stage+1):s.rules.ranked?'Ranqueada':[(s.rules.power?'Sobrecarga cheia':''),(s.rules.rapid?'Disparos acelerados':''),(s.rules.noSuper?'Sem Super':'')].filter(Boolean).join(' • ')||'Clássico'
 panel('room',s.ecos?'Sala • Ecos do Núcleo':'Sala Online',seriesPanel()+'<div class="codeLine"><div><small>CÓDIGO DA SALA</small><h2 id="lobbyCode">'+s.code+'</h2></div>'+button('copy','Copiar')+'<div><h3>'+A.mode(s.mode).name+'</h3><small>'+A.maps[s.map].name+' • '+rulesText+'</small></div></div>'+
 '<div class="session"><div class="grid '+(s.mode===16?'ruinSlots':'')+'">'+slots.join('')+'</div><section class="chat"><b>Chat • '+(s.members.length-players.length)+' assistindo</b><select id="audience"><option value="all">Toda a sala</option>'+(profile.clan?'<option value="-1">Meu clã</option>':'')+s.members.filter(m=>m.id!==s.me).map(m=>'<option value="'+m.id+'">Só '+m.name+'</option>').join('')+'</select><div id="chatLog"></div><div class="line"><input maxlength="120" id="chatbox" placeholder="Mensagem">'+button('talk','Enviar')+'</div></section></div><div id="readyActions"><b>'+ready+' / '+players.length+' prontos</b>'+button('cancel','Sair','btn red')+(s.watch?'<small>Espectador</small>':([1,12,15,16].includes(s.mode)||s.cup||s.ecos?'':button('swap','Trocar equipe','btn',!!mine.ready))+button('ready',mine.ready?'Cancelar pronto':s.ecos&&!ecosPartyCanReady(s)?'Etapa incompatível':'Pronto','btn hot',!!s.ecos&&!ecosPartyCanReady(s)))+'</div><small>'+s.status+' • '+(players.length<(s.cup?.bracket?4:2)?'Aguardando jogadores':'Começa quando todos estiverem prontos')+'</small>'+(s.ecos?'<p>'+ecosPartyLabel(s)+' • '+(players.every(m=>A.ecosSame(s.ecos,m.ecosEligible))?'Todos na mesma etapa.':'Aguardando aliados na mesma etapa.')+'</p>'+button('ecosMenu','Ver desafio','btn'):'')+button('friends','Convidar amigos','btn')+roomTools(s),!!s.party)
 if(who&&[...el('audience').options].some(o=>o.value===who))el('audience').value=who
 el('chatbox').value=before;if(focused)el('chatbox').focus()
 paintChat(s)
}
function paintChat(s){
 const log=el('chatLog')
 if(!log)return
 log.replaceChildren()
 for(const line of s.chat){
   const row=document.createElement('p'),name=document.createElement('b')
   name.textContent=line.name+'  ';row.append(name,document.createTextNode(line.text));log.append(row)
 }
 log.scrollTop=log.scrollHeight
}
function addChat(s,m,value){
 const line={type:'chat',name:cleanName(m.name),text:String(value).trim().slice(0,120)}
 if(!line.text)return
 line.id=m.id
 if(!s.muted?.has(line.id))s.chat.push(line);if(s.chat.length>35)s.chat.shift()
 if(s.host)for(const c of s.channels.values())sendPacket(c,line)
 paintChat(s)
}
function speak(s){
 const box=el('chatbox')
 if(!box||!s||!box.value.trim())return
 const channel=el('audience').value
 if(channel!=='all')tellHost(s,{kind:'direct',to:+channel,text:box.value})
 else if(s.host)addChat(s,s.members[0],box.value)
 else sendPacket(s.uplink,{type:'chat',text:box.value})
 box.value='';box.focus()
}
function parseCode(value){
 let id=String(value||'').replace(/[\s.-]/g,'').toUpperCase()
 if(id.length===10&&id.startsWith('AIRA'))id=id.slice(4)
 if(!/^[A-Z0-9]{6}$/.test(id))throw Error('Digite um código no formato AIRA-XXX.XXX')
 return 'AIRA-'+id.slice(0,3)+'.'+id.slice(3)
}
function makeCode(){
 const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
 return parseCode(Array.from(crypto.getRandomValues(new Uint8Array(6)),v=>alphabet[v%32]).join(''))
}
async function networkAction(k,v){
 const s=room
 if(k==='remember'||k==='forget'){
   const saved=A.load('contacts',{}),ids=A.load('friendIds',{}),value=k==='remember'?el('roomcode').value.trim().toUpperCase():v
   if(A.playerIdValid(value)){if(k==='forget')delete ids[value];else {if(value===profile.accountId)throw Error('Este é seu próprio ID');ids[value]=cleanName(el('friendname').value)} A.save('friendIds',ids);return friendsMenu()}
   if(k==='forget')delete saved[v]
   else saved[parseCode(el('roomcode').value)]=cleanName(el('friendname').value)
   A.save('contacts',saved);return friendsMenu()
 }
 if(k==='watch')return openRoom(false,parseCode(el('roomcode').value),true)
 if(k==='peer'){topoMode=false;return openRoom(true,makeCode())}
 if(k==='invite'||k==='join'){if(room)throw Error('Saia da equipe atual primeiro');online=true;topoMode=false;return openRoom(false,parseCode(v||el('roomcode').value))}
 if(!s)return
 if(k==='talk')return speak(s)
 if(k==='rematch'){
   if(s.lobbyLost){disconnectRoom();home();return onlineHub();}
   if(s.cup?.complete){disconnectRoom();club();return}
   s.resultOpen=false;waiting(s)
   if(!s.watch){
     if(s.host){if(!s.members[0].ready)lobbyAction(s,0,'ready')}
     else sendPacket(s.uplink,{type:'rematch'})
   }
   return
 }
 if(k==='cancel'){disconnectRoom();return networkMenu()}
 if(k==='copy'){
   try{await navigator.clipboard.writeText(s.code);toast('Código copiado!')}
   catch{const r=document.createRange();r.selectNodeContents(el('lobbyCode'));getSelection().removeAllRanges();getSelection().addRange(r);toast('Pressione Ctrl+C para copiar')}
 }
 if(k==='ready'||k==='swap'){
   if(k==='ready'&&s.ecos&&!s.members.find(m=>m.id===s.me)?.ready&&!ecosPartyCommit(s))return toast('Confira sua etapa do evento.');
   if(s.host)lobbyAction(s,0,k)
   else sendPacket(s.uplink,{type:k})
 }
}
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target.id==='chatbox')speak(room)
 if(e.key==='Enter'&&['network','team'].includes(page)&&e.target.id==='roomcode')click('join').catch(e=>toast(e.message))
})

