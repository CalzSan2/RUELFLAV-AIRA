'use strict'
// A liderança da sala organiza vagas; no Render a partida é simulada no servidor.
let room=null
function networkMenu(){return onlineHub()}
function showNetwork(tab){if(tab!=='friends')online=true;socialStart25();home();pages[tab]()}
const cleanName=n=>String(n||'').replace(/[^\p{L}\d _-]/gu,'').slice(0,16).trim()||'Jogador'
function safeMember(m){
 if(!Number.isInteger(m?.hero)||!A.heroes[m.hero])throw Error('Xunk indisponível')
 if(!A.canJoinHero(m))m={...m,hero:0,skin:0,level:1,evolved:false,trial701:null,gange:false,hasGear:false,talent:0,gadget:0};
 return {footballSlot908:A.footballSlotValid908(m.footballSlot908)?m.footballSlot908:null,rankEntitlement901:A.isRankHero901(m.hero)&&m.rankEntitlement901===true,secretEntitlement:A.isSecretHero(m.hero)&&m.secretEntitlement===true,accountId:A.playerIdValid(m.accountId)?m.accountId:"",clanId:A.clanIdValid(m.clanId)?m.clanId:"",clan:m.clan?cleanName(m.clan):'',entry:[1,2,3].includes(m.entry)?m.entry:0,level:Number.isInteger(m.level)?A.clamp(m.level,1,11):1,talent:m.talent===1?1:0,gadget:m.gadget===1?1:0,name:cleanName(m.name),hero:m.hero,trial701:typeof m.trial701==='boolean'?m.trial701:null,evolved:m.evolved===true&&!!A.evoForms[m.hero],gange:m.gange===true,hasGear:m.hasGear===true,skin:A.looks(m.hero).some(l=>l.i===m.skin)?m.skin:0,emote:typeof m.emote==='string'&&Object.hasOwn(A.emotes,m.emote)?m.emote:'star',effect:Number.isInteger(m.effect)&&A.impacts[m.effect]?m.effect:0}
}
// Catálogo local de amizades, convites recebidos e salas salvas.
let friendTab57='people',friendQuery57='',forget57=''
const roomKey57=id=>/^AIRA-[A-Z0-9]{3}\.[A-Z0-9]{3}$/.test(id)
function badge57(){
 const gifts=(profile.presente2027?0:1)+Object.values(profile.donations?.in||{}).filter(d=>!d.claimed).length,gb=el('gift57')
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
       actions+='<span class="presenceAction904" data-friend-action904="'+esc25(id)+'">'+presenceAction904(id)+'</span>'
       actions+=button('profile610:'+id,'Perfil','soft57')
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
 const list='<section class="people57"><nav id="tabs57">'+friendTabs57()+'</nav><input type="search" id="search57" aria-label="Buscar contato" placeholder="Buscar por nome ou código"><div id="list57">'+friendRows57()+'</div><footer><span>'+(room?.host?'Convide amigos da lista.':'Veja quem está em partida e assista a amigos online; convide quando estiverem livres.')+'</span>'+button('s25room',room?'Ver equipe':'Criar equipe','soft57')+'</footer></section>'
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

function news916Card(tag,title,body,art,cmd,label,theme='blue'){
 return '<article class="newsCard916 newsTheme916-'+theme+'"><div class="newsArt916">'+art+'<span class="newsTag916">'+tag+'</span></div><div class="newsBody916"><h3>'+title+'</h3><p>'+body+'</p>'+button(cmd,label+' '+icon('next'),'newsCta916')+'</div></article>';
}
function news916Open(){
 const title=document.querySelector('#updateTitle')?.textContent||'RUELFLAV AIRA';
 const version=title.match(/\d+\.\d+\.\d+/)?.[0]||'9.2.0';
 try{localStorage.setItem('aira-news-'+version,'1')}catch{}
 const badge=document.querySelector('.balance-badge');if(badge)badge.remove();
 const image=(path,alt)=>'<img src="assets/'+path+'" alt="'+alt+'" loading="eager">';
 const notes=Array.from(document.querySelectorAll('#updateNotes .un-feature')).map(v=>({title:v.querySelector('h2')?.textContent||'',body:v.querySelector('p')?.textContent||''}));
 const detail=notes.length?'<details class="newsNotes916"><summary>Notas completas da atualização</summary>'+notes.map(v=>'<article><h4>'+esc25(v.title)+'</h4><p>'+esc25(v.body)+'</p></article>').join('')+'</details>':'';
 const rotation=news916Card('NOVA ROTAÇÃO','Modos que mudam a cada 3h','Quatro modos, quatro relógios. A cada 45 minutos um cartão troca, sem interromper os demais nem a partida.',image('news916/rotation.webp','Tela real da rotação de modos'),'modes','Ver modos','blue');
 const events=news916Card('EVENTOS','Sua próxima conquista começa aqui','Acompanhe eventos ativos, recompensas, progresso e os prazos de cada desafio.',image('news916/events.webp','Tela de eventos do AIRA'),'modes','Ver eventos','purple');
 const xunks=news916Card('15 ARENAS','Novas rotas, novos desafios','Seis arenas de sobrevivência, cinco de equipe, duas de duelo e duas esportivas.',image('news916/arena920-combat.webp','Pátio da Forja')+image('news916/arena920-survival.webp','Sobrevivência'),'modes','Ver modos','gold');
 const looks=news916Card('COMBATE TÁTICO','Objetivos e equipes renovados','Caça à Coroa, Guerra Territorial, pressão tática dos bots e cabeçadas em Bola Explosiva.',image('news916/arena920-territory.webp','Guerra Territorial')+image('news916/arena920-sport.webp','Estádio Farol Dourado'),'modes','Ver modos','mint');
 panel('news','Notícias • AIRA '+version,'<section class="news916"><header class="newsHero916"><div class="newsHero916Text"><span>✦ AIRA NEWS</span><h2>As novidades<br>da arena</h2><p>Descubra as novas atualizações, modos e eventos do AIRA.</p><div><b class="newsLive916">● ATUALIZAÇÃO</b><span>Versão '+version+'</span></div></div><div class="newsHero916Art">'+image('news916/arena920-combat.webp','Pátio da Forja')+image('news916/arena920-sport.webp','Estádio Farol Dourado')+'</div></header><div class="newsSection916"><h3>EM DESTAQUE</h3><span>Últimas novidades</span></div><div class="newsGrid916">'+rotation+events+xunks+looks+'</div>'+detail+'</section>');
}

function news(){return news916Open();}
function waiting(s){
 if(s.party&&!s.watch&&!s.cup){if(s!==room||s.live||s.resultOpen)return;rosterLog(s);mode=s.mode;map=s.map;ranked=!!s.rules.ranked;if(s.privateTrial)return;if(!s.entered){s.entered=true;closePanel();home();if(s.eventInviteOnOpen){s.eventInviteOnOpen=false;friendsMenu()}return}home();if(page==='room')return roomDetails(s);return}
 return roomDetails(s)
}
function roomDetails(s){
 if(s!==room||s.live||s.resultOpen)return
 rosterLog(s)
 const mine=s.members.find(v=>v.id===s.me),players=s.members.filter(m=>m.id<A.capacity(s.mode))
 const ready=players.filter(v=>v.ready).length

 const who=el('audience')?.value,recipient=el('audience')?.selectedOptions[0]?.dataset.pid
 const before=el('chatbox')?.value||'',focused=document.activeElement?.id==='chatbox'
 const rulesText=s.rules.teamPractice?'Treino em equipe • Sem recompensas':s.ecos?'Ecos do Núcleo • Etapa '+(s.ecos.stage+1):s.rules.ranked?'Ranqueada':[(s.rules.rapid?'Disparos acelerados':''),(s.rules.noSuper?'Sem Super':'')].filter(Boolean).join(' • ')||'Clássico'
 roomPanel610(s,mine,players,ready,rulesText)
 const dest=[...el('audience').options].find(o=>recipient?o.dataset.pid===recipient:o.value===who)
 if(dest)el('audience').value=dest.value
 el('chatbox').value=recipient&&!dest?'':before;if(focused)el('chatbox').focus()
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
   if(s.cup?.complete){const cup=s.cup?.tournament907;disconnectRoom();if(cup)return tournamentRoom907();club();return}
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
   if(k==='ready'&&!s.members.find(m=>m.id===s.me)?.ready&&!s.automatic&&!s.ecos&&!s.cup&&!s.rules.ranked&&!s.rules.teamPractice&&!(s.flareReplay916&&A.open611())&&!A.rotationOpen916(s.mode)){if(s.host)modes();return toast('O modo saiu da rotação. O líder precisa escolher outro.');}
   if(s.privateTrial)return toast('Saia do treino individual antes de marcar pronto.');
   if(k==='ready'&&partyDuplicate(s,s.members.find(m=>m.id===s.me)))return toast('Escolha um Xunk diferente do aliado.');
   if(k==='ready'&&s.ecos&&!s.members.find(m=>m.id===s.me)?.ready&&!ecosPartyCommit(s))return toast('Confira sua etapa do evento.');
   if(s.host)lobbyAction(s,0,k)
   else sendPacket(s.uplink,{type:k})
 }
}
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target.id==='chatbox')speak(room)
 if(e.key==='Enter'&&['network','team'].includes(page)&&e.target.id==='roomcode')click('join').catch(e=>toast(e.message))
})

