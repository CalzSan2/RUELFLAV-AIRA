'use strict'
// A liderança da sala organiza vagas; no Render a partida é simulada no servidor.
let room=null
function networkMenu(){return onlineHub()}
function showNetwork(tab){if(tab!=='friends')online=true;socialStart25();home();pages[tab]()}
const cleanName=n=>String(n||'').replace(/[^\p{L}\d _-]/gu,'').slice(0,16).trim()||'Jogador'
function safeMember(m){
 if(!Number.isInteger(m?.hero)||!A.heroes[m.hero])throw Error('Xunk indisponível')
 return {accountId:A.playerIdValid(m.accountId)?m.accountId:"",clanId:A.clanIdValid(m.clanId)?m.clanId:"",clan:m.clan?cleanName(m.clan):'',entry:[1,2,3].includes(m.entry)?m.entry:0,level:Number.isInteger(m.level)?A.clamp(m.level,1,11):1,talent:m.talent===1?1:0,gadget:m.gadget===1?1:0,name:cleanName(m.name),hero:m.hero,gange:m.gange===true,skin:A.looks(m.hero).some(l=>l.i===m.skin)?m.skin:0,emote:typeof m.emote==='string'&&Object.hasOwn(A.emotes,m.emote)?m.emote:'star',effect:Number.isInteger(m.effect)&&A.impacts[m.effect]?m.effect:0}
}
function friendsMenu(){
 const saved=A.load('contacts',{})
 const ids=A.load('friendIds',{});const idRows=Object.entries(ids).filter(([id])=>A.playerIdValid(id)).map(([id,name])=>'<div class="row"><b>'+cleanName(name)+'</b> '+id+button('forget:'+id,'Remover','btn red')+'</div>');const rows=Object.entries(saved).filter(([code])=>/^AIRA-[A-Z0-9]{3}\.[A-Z0-9]{3}$/.test(code)).map(([code,name])=>'<div class="row"><h3>'+cleanName(name)+'</h3>'+code+button('invite:'+code,'Entrar')+button('forget:'+code,'Remover','btn red')+'</div>')
 panel('friends','Amigos','<p>Seu ID: <b>'+profile.accountId+'</b></p><p>Salve o ID permanente ou o código temporário da sala. IDs salvos não indicam presença online.</p><div class="row"><input maxlength="16" id="friendname" placeholder="Nome do amigo"><input id="roomcode" placeholder="ID ou código da sala" maxlength="16">'+button('remember','Salvar')+'</div>'+idRows.join('')+rows.join('')+button('network','Salas Online','btn hot'))
}
function news(){
 try{localStorage.setItem('aira-news-5.3','1')}catch{}
 const badge=document.querySelector('.balance-badge');if(badge)badge.remove();
 panel('news','Notícias • AIRA 5.3','<div class="bookHero"><small>ATUALIZAÇÃO 5.3</small><h2>Equilíbrio de Poder</h2><p>Confira todos os ajustes oficiais.</p></div>'+document.querySelector('#updateNotes .un-scroll').innerHTML)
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
 while(s.mode!==16&&slots.length<(s.cup?.bracket?4:s.mode===12?3:6))slots.push('<div class="slot vacant">+ Vaga livre</div>')
 const who=el('audience')?.value
 const before=el('chatbox')?.value||'',focused=document.activeElement?.id==='chatbox'
 const rulesText=s.rules.ranked?'Ranqueada':[(s.rules.power?'ULTRAFIX cheio':''),(s.rules.rapid?'FIX rápido':''),(s.rules.noSuper?'Sem Super':'')].filter(Boolean).join(' • ')||'Clássico'
 panel('room','Sala Online',seriesPanel()+'<div class="codeLine"><div><small>CÓDIGO DA SALA</small><h2 id="lobbyCode">'+s.code+'</h2></div>'+button('copy','Copiar')+'<div><h3>'+A.mode(s.mode).name+'</h3><small>'+A.maps[s.map].name+' • '+rulesText+'</small></div></div>'+
 '<div class="session"><div class="grid '+(s.mode===16?'ruinSlots':'')+'">'+slots.join('')+'</div><section class="chat"><b>Chat • '+(s.members.length-players.length)+' assistindo</b><select id="audience"><option value="all">Toda a sala</option>'+(profile.clan?'<option value="-1">Meu clã</option>':'')+s.members.filter(m=>m.id!==s.me).map(m=>'<option value="'+m.id+'">Só '+m.name+'</option>').join('')+'</select><div id="chatLog"></div><div class="line"><input maxlength="120" id="chatbox" placeholder="Mensagem">'+button('talk','Enviar')+'</div></section></div><div id="readyActions"><b>'+ready+' / '+players.length+' prontos</b>'+button('cancel','Sair','btn red')+(s.watch?'<small>Espectador</small>':([1,12,15,16].includes(s.mode)||s.cup?'':button('swap','Trocar equipe','btn',!!mine.ready))+button('ready',mine.ready?'Cancelar pronto':'Pronto','btn hot'))+'</div><small>'+s.status+' • '+(players.length<(s.cup?.bracket?4:2)?'Aguardando jogadores':'Começa quando todos estiverem prontos')+'</small>'+roomTools(s),!!s.party)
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
 if(k==='invite'||k==='join'){topoMode=false;return openRoom(false,parseCode(v||el('roomcode').value))}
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
   if(s.host)lobbyAction(s,0,k)
   else sendPacket(s.uplink,{type:k})
 }
}
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target.id==='chatbox')speak(room)
 if(e.key==='Enter'&&['network','team'].includes(page)&&e.target.id==='roomcode')click('join').catch(e=>toast(e.message))
})

