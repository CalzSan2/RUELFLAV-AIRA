'use strict'
let bracket=false,cupLength=1,cupName='Copa de Aira'
const reasons=['Abuso no chat','Trapaça','Sabotagem']
function saveClub(){A.save('profile',profile)}
function rosterLog(s){
 const p=profile
 if(!p.clan)return
 const set=new Set(p.clanRoster||[])
 for(const m of s.members)if(m.clanId===p.clanId)set.add(cleanName(m.name))
 p.clanRoster=[...set].slice(-60);saveClub()
}
function competition57(){
 const p=profile,ranking=(p.ranking||[]).slice().sort((a,b)=>b.points-a.points||b.kills-a.kills)
 return button('cup','Criar torneio','btn hot')+'<h2>Ranking P2P</h2><small>Histórico neste dispositivo • 10 pontos por vitória, 3 por empate e 1 por abate. Jogadores atualizados são identificados pelo ID permanente.</small>'+
 (ranking.map((r,i)=>'<div class="statLine"><b>#'+(i+1)+'　'+cleanName(r.name)+'</b><span>'+cleanName(r.clan||'Sem clã')+'</span><span>'+r.wins+' vit.</span><span>'+r.kills+' abates</span><b>'+r.points+' pts</b></div>').join('')||'<p>Termine uma partida com amigos para entrar no ranking.</p>')+
 '<h2>Galeria de campeões</h2>'+((p.cups||[]).map(v=>'<div class="row">'+cleanName(v.name)+' • '+v.names.map(cleanName).join(' + ')+' • '+v.score+'</div>').join('')||'<small>As copas concluídas ficam aqui.</small>')+
 '<h2>Denúncias da sala</h2>'+((p.reports||[]).map(r=>'<div class="row">'+cleanName(r.name)+' • '+reasons[r.reason]+' • '+new Date(r.at).toLocaleDateString('pt-BR')+'</div>').join('')||'<small>Use as opções da sala para denunciar e silenciar. O anfitrião pode remover jogadores.</small>')
}
function tournament(){
 panel('cup','Torneio P2P','<div class="tabs">'+button('draw:0','Final por equipes',active(!bracket,'tab'))+button('draw:1','Eliminatórias • 4 jogadores',active(bracket,'tab'))+'</div><div class="league"><div><small>TORNEIO PERSONALIZADO</small><h2>'+cupName+'</h2></div>'+icon('trophy')+'</div><div class="line"><input id="cupName" value="'+cupName+'" maxlength="16">'+(bracket?'<b>2 semifinais + final</b>':button('rounds:3','Melhor de 3',active(cupLength===3,'tab'))+button('rounds:5','Melhor de 5',active(cupLength===5,'tab')))+'</div><small>'+(bracket?'Quatro jogadores disputam três duelos de mata-mata na arena escolhida. As vagas 1 e 2 jogam a primeira semifinal. As vagas 3 e 4 jogam a segunda. Quem aguarda assiste e continua para a próxima partida.':'Escolha o modo e a arena. Use Revanche até decidir o campeão.')+'</small><div class="tabs">'+(bracket?[3]:[0,2,3,4,5,6,9,10,13,14]).map(i=>button('cupMode:'+i,A.modes[i].name,active(mode===i,'tab'))).join('')+'</div><div class="tabs">'+A.maps.slice(0,12).map((m,i)=>button('cupMap:'+i,m.name,active(map===i,'tab'))).join('')+'</div>'+button('startCup','Criar sala do torneio','btn hot'))
}
function seriesPanel(){
 const c=room?.cup
 if(!c)return ''
 if(c.bracket){const who=i=>room.members.find(m=>m.id===i)?.name||'Vaga '+(i+1);return '<div class="line"><h3>'+cleanName(c.name)+'</h3><b>'+(c.complete?'Campeão • '+who(c.winners[2]):['Semifinal 1','Semifinal 2','Final'][c.winners.length]+' • '+cupPair(c).map(who).join(' × '))+'</b></div>'}
 return '<div class="line"><h3>'+cleanName(c.name)+'</h3><b>Azul '+c.score[0]+' × '+c.score[1]+' Vermelho</b><small>'+(c.complete?'Campeão • '+(c.score[0]>c.score[1]?'Azul':'Vermelho'):'Melhor de '+c.length)+'</small></div>'
}
function recordMatch(s,g){
 const rows=profile.ranking??=[]
 for(const m of s.members.filter(v=>v.id<A.capacity(s.mode)&&!g.players[v.id].bench)){
   const player=g.players[m.id],name=cleanName(m.name)
   let row=rows.find(r=>m.accountId?r.accountId===m.accountId:r.name===name)
   if(!row){row={name,accountId:m.accountId,kills:0,wins:0,points:0};rows.push(row)}
   const won=g.winner===player.team
   row.clan=m.clan;row.kills+=player.kills;row.wins+=+won
   row.points+=player.kills+(won?10:g.winner===-1?3:0)
 }
 const c=s.cup
 if(c&&g.winner>=0&&g.winner<2&&!c.complete){
   if(c.bracket){
     const id=g.duel[g.winner]
     c.winners.push(id);c.complete=c.winners.length===3
     if(c.complete){
       const list=profile.cups??=[]
       list.unshift({name:c.name,names:[g.players[id].name],score:'Campeão individual'})
       list.length=Math.min(25,list.length)
     }
     saveClub();return
   }
   c.score[g.winner]++
   if(c.score[g.winner]>c.length/2){
     c.complete=true
     const names=s.members.filter(v=>v.id<A.capacity(s.mode)&&g.players[v.id].team===g.winner).map(v=>v.name)
     const list=profile.cups??=[]
     list.unshift({name:c.name,names,score:c.score.join(' × ')});list.length=Math.min(25,list.length)
   }
 }
 saveClub()
}
function readCup(c){
 if(!c||![3,5].includes(c.length)||!Array.isArray(c.score)||c.score.length!==2||!c.score.every(n=>Number.isInteger(n)&&n>=0&&n<=3))return null
 if(c.bracket&&(!Array.isArray(c.winners)||c.winners.length>3||c.winners.some(i=>!Number.isInteger(i)||i<0||i>3)))return null
 return {bracket:!!c.bracket,winners:c.winners||[],name:cleanName(c.name),length:c.length,score:c.score.slice(),complete:!!c.complete}
}
function roomTools(s){
 const list=s.members.filter(m=>m.id!==s.me)
 const opt=m=>'<option value="'+m.id+'">'+m.name+'</option>'
 return '<details class="roomTools" '+(s.tools?'open':'')+'><summary>Amigos, presentes, clãs e denúncias</summary><div class="tabs"><select id="recipient">'+list.map(opt).join('')+'</select>'+button('giftPeer','Presentear')+button('joinClan','Convidar para o clã')+button('mute','Silenciar / ouvir')+(s.host?button('kick','Remover','btn red'):'')+'</div><div class="tabs"><select id="reason">'+reasons.map((r,i)=>'<option value="'+i+'">'+r+'</option>').join('')+'</select>'+button('flagPeer','Denunciar')+'</div><small>Denúncias são salvas aqui e enviadas ao anfitrião. O anfitrião também retransmite as mensagens diretas.</small></details>'
}
function peerTo(s,id,msg){
 if(id===s.me)receiveSocial(s,msg)
 else {const m=s.members.find(v=>v.id===id);if(m)sendPacket(s.channels.get(m.key),msg)}
}
function relaySocial(s,from,msg){
 if(!from||s.live)return
 const target=s.members.find(m=>m.id===msg.to)
 const info={type:'social',kind:msg.kind,from:from.id,name:from.name}
 if(msg.kind==='clan'){
   const clan=msg.clan?cleanName(msg.clan):''
   if(clan&&(!A.clanIdValid(msg.clanId)||!s.members.some(v=>v.clan===clan&&v.clanId===msg.clanId)))return
   from.clan=clan;from.clanId=clan?msg.clanId:"";publish(s)
 }else if(msg.kind==='report'&&target&&Object.hasOwn(reasons,msg.reason)&&Number.isInteger(msg.reason)){
   receiveSocial(s,{...info,name:target.name,reason:msg.reason})
 }else if(msg.kind==='direct'&&typeof msg.text==='string'){
   const text=msg.text.trim().slice(0,120)
   if(!text)return
   if(msg.to===-1&&from.clan){
     for(const m of s.members)if(m.clanId===from.clanId)peerTo(s,m.id,{...info,text,tag:'Clã'})
   }else if(target){
     peerTo(s,target.id,{...info,text,tag:'Direta'})
     peerTo(s,from.id,{...info,text,tag:'Para '+target.name})
   }
 }else if(msg.kind==='present'&&target&&target!==from&&/^[a-f0-9-]{36}$/.test(msg.token)){
   peerTo(s,target.id,{...info,token:msg.token})
 }
}
function receiveSocial(s,d){
 const name=cleanName(d.name)
 if(d.kind==='direct'){
   if(s.muted?.has(d.from))return
   s.chat.push({name:'['+cleanName(d.tag)+'] '+name,text:String(d.text).slice(0,120)})
   if(s.chat.length>35)s.chat.shift()
   paintChat(s)
 }
 if(d.kind==='report'&&s.host&&Number.isInteger(d.reason)&&reasons[d.reason]){
   logReport(name,d.reason);toast('Denúncia • '+name+' • '+reasons[d.reason])
 }
 if(d.kind==='present'&&typeof d.token==='string'&&/^[a-f0-9-]{36}$/.test(d.token)){
   const seen=profile.receipts??=[]
   if(seen.includes(d.token))return
   seen.push(d.token);profile.coins+=100;saveClub();waiting(s);toast(name+' enviou 100 moedas!')
 }
}
function logReport(name,reason){
 const r=profile.reports??=[]
 r.unshift({name,reason,at:Date.now()});r.length=Math.min(r.length,50);saveClub()
}
function tellHost(s,data){
 const packet={type:'social',...data}
 if(s.host)relaySocial(s,s.members[0],packet)
 else sendPacket(s.uplink,packet)
}
function socialAction(k,v){
 const s=room
 if(k==='cup'){
   if(map===12)map=0
   if([1,7,8,11,12,15,16].includes(mode))mode=2
   bracket=false;cupLength=3;tournament()
 }else if(['draw','rounds','cupMap','cupMode','startCup'].includes(k)){
   cupName=cleanName(el('cupName').value)
   if(k==='draw'){bracket=!!+v;if(bracket)mode=3}
   if(k==='rounds')cupLength=+v
   if(k==='cupMap')map=+v
   if(k==='cupMode')mode=+v
   ranked=false
   if(k==='startCup')openRoom(true,makeCode(),false,{bracket,winners:[],name:cupName,length:cupLength,score:[0,0]})
   else tournament()
 }else if(s&&['kick','mute','joinClan','flagPeer','giftPeer','sendPresent'].includes(k)){
   const id=Number(el('recipient')?.value),target=s.members.find(m=>m.id===id)
   if(!target||id===s.me)throw Error('Escolha alguém na sala.')
   if(k==='kick'&&s.host){const ch=s.channels.get(target.key);rejectPeer(ch,'Você foi removido da sala.')}
   if(k==='mute'||k==='flagPeer'){
     s.muted??=new Set()
     if(k==='mute'&&s.muted.has(id))s.muted.delete(id)
     else s.muted.add(id)
     if(k==='flagPeer'){
       const reason=+el('reason').value
       if(!s.host)logReport(target.name,reason)
       tellHost(s,{kind:'report',to:id,reason})
     }
     toast(k==='flagPeer'?'Denúncia registrada':s.muted.has(id)?'Silenciado':'Mensagens ativadas')
   }
   if(k==='giftPeer'){
     const b=document.querySelector('[data-do="giftPeer"]')
     b.dataset.do='sendPresent:'+target.id;b.textContent='Enviar 100 moedas a '+target.name+'?'
   }
   if(k==='sendPresent'){
     if(+v!==id||s.live)throw Error('Selecione de novo')
     if(profile.coins<100)throw Error('Saldo insuficiente')
     if(!(s.host?s.channels.get(target.key):s.uplink)?.open)throw Error('Jogador desconectado')
     profile.coins-=100;saveClub()
     tellHost(s,{kind:'present',to:id,token:crypto.randomUUID()});waiting(s);toast('Presente enviado')
   }
   if(k==='joinClan'){
     if(!A.playerIdValid(target.accountId))throw Error('ID indisponível.')
     socialAction('s25clan',target.accountId)
   }
 }else return false
 return true
}

function cupPair(c){
 return c.winners.length===0?[0,1]:c.winners.length===1?[2,3]:c.winners.slice(0,2)
}
function prepareDuel(g,c){
 g.duel=cupPair(c)
 for(const p of g.players){
   p.team=g.duel.indexOf(p.id)
   p.bench=p.team<0
   if(p.bench){p.dead=99;p.hp=0}
   else A.spawn(g,p)
 }
}


let clubTab57='roster',confirmClan57='',crest57=0
const crests57=['crown','bolt','flag','skull','trophy','star']
function crestChoices57(n){
 return '<div class="crests57">'+crests57.map((k,i)=>button('s25crest:'+i,icon(k),'soft57 '+(n===i?'picked':'')).replace('<button','<button aria-label="Emblema '+(i+1)+'"')).join('')+'</div>'
}
function log57(c){return c.messages.map(m=>'<p><b>'+esc25(m.name)+'</b> '+esc25(m.text)+'</p>').join('')||'<p>Comece uma conversa com o clã.</p>'}
function club(){
 const p=profile,uid=p.accountId,hasClan=!!p.clan
 if(page!=='club'){clubTab57='roster';confirmClan57=''}
 const c=hasClan?clanData25():null,leader=c?.leader===uid
 if(c)c.members[uid]=p.name
 const keys=c?Object.keys(c.members).filter(A.playerIdValid).sort((a,b)=>Number(b===c.leader)-Number(a===c.leader)||Number(!!c.captains?.[b])-Number(!!c.captains?.[a])):[]
 const role=id=>id===c.leader?'Líder':c.captains?.[id]?'Capitão':'Membro'
 const banner='<div class="clanTop57"><div class="crest57">'+icon(crests57[c?.crest||0]||'crown')+'</div><div><small>'+(hasClan?role(uid)+' • '+keys.length+' / 50':'COMUNIDADE AIRA')+'</small><h2>'+esc25(p.clan||'Forme seu clã')+'</h2><code>'+esc25(p.clanId||'Equipe, chat e torneios')+'</code></div>'+(c&&p.items.includes('emblem:sinal')?'<b>📡 Sinal Aberto</b>':'')+(c?button('s25copy','Copiar ID','soft57'):'')+'</div>'
 const tabs=(hasClan?[['roster','Membros'],['chat','Chat'],['tower','Torre de Transmissão'],['manage','Gestão']]:[['roster','Meu clã']]).concat([['cups','Competições']])
 let view=''
 if(clubTab57==='cups')view=competition57()
 else if(!c){
   view='<div class="clanNew57"><section><small>FUNDAR CLÃ</small><h2>Escolha um emblema</h2>'+crestChoices57(crest57)+'<input id="clanName" placeholder="Nome do clã" maxlength="16">'+button('s25make','Criar clã','primary57')+'</section><section><small>ENTRAR POR CONVITE</small><h2>Junte-se aos amigos</h2><p>Envie seu ID de jogador ao líder. Quando ele enviar o convite, aceite na aba Amigos.</p><code>'+esc25(uid)+'</code><div>'+button('copy57','Copiar ID','soft57')+button('s25inbox','Convites • '+inbox25().filter(x=>x.kind==='clan').length,'soft57')+'</div></section></div>'
 }else if(clubTab57==='tower'){
   view=sinalTowerPanel57(p);
 }else if(clubTab57==='chat'){
   view='<div class="social25log">'+log57(c)+'</div><div class="bar57"><input id="clanText25" maxlength="240" placeholder="Mensagem ao clã">'+button('s25message','Enviar','primary57')+'</div>'
 }else if(clubTab57==='manage'){
   const end=leader?'Encerrar clã':'Sair do clã'
   view=(leader?'<h3>Identidade do clã</h3>'+crestChoices57(c.crest||0)+'<textarea id="clanDesc25" maxlength="300" placeholder="Descrição e regras">'+esc25(c.description)+'</textarea>'+button('s25desc','Salvar descrição','primary57'):'<p>'+esc25(c.description||'Sem descrição.')+'</p>')+
   (leader||c.captains?.[uid]?'<h3>Aviso do clã</h3><div class="bar57"><input id="notice57" maxlength="120" placeholder="Aviso fixado" value="'+esc25(c.notice||'')+'">'+button('s25pin','Fixar','soft57')+'</div>':'')+
   '<div class="bar57">'+(confirmClan57==='leave'?'<b>Confirmar? '+(leader?'O clã será encerrado.':'Você sairá do clã.')+'</b>'+button('s25leave','Confirmar','danger57')+button('s25confirm:','Cancelar','soft57'):button('s25confirm:leave',end,'danger57'))+'</div>'
 }else{
   view='<div class="bar57"><p>'+esc25(c.description||'O líder pode definir a descrição em Gestão.')+'</p>'+(leader?button('friends','Convidar amigos','primary57'):button('s25refresh','Sincronizar','soft57'))+'</div>'+
   (leader?'<div class="bar57"><input id="clanPlayer57" maxlength="16" placeholder="AIRA-XXXXX.XXXXX">'+button('s25invite','Convidar por ID','soft57')+'</div>':'')+
   keys.map(id=>'<article class="friend57"><div class="initial57" style="--tone:'+(id===c.leader?37:c.captains?.[id]?276:205)+'">'+icon(id===c.leader?'crown':c.captains?.[id]?'star':'friends')+'</div><div class="who57"><small>'+role(id)+'</small><b>'+esc25(c.members[id])+(id===uid?' • Você':'')+'</b><code>'+id+'</code></div><div class="tools57">'+(id!==uid&&room?.host&&!room.live?button('s25team:'+id,'Equipe','soft57'):'')+(leader&&id!==uid?(confirmClan57===id?button('s25kick:'+id,'Confirmar remoção','danger57')+button('s25confirm:','Cancelar','soft57'):button('s25role:'+id,c.captains?.[id]?'Rebaixar':'Promover','soft57')+button('s25confirm:'+id,'Remover','soft57')):'')+'</div></article>').join('')
 }
 panel('club','Comunidade','<div class="social57 clan57">'+banner+'<nav>'+tabs.map(([k,n])=>button('s25tab:'+k,n,'soft57 '+(clubTab57===k?'picked':''))).join('')+'</nav>'+(c?.notice?'<p class="notice57">★ '+esc25(c.notice)+'</p>':'')+'<section class="clanView57">'+view+'</section></div>')
 if(el('clanText25'))refreshClan28()
}

function sinalTowerPanel57(p){
 const d=A.sinalClanState(p);if(!d)return '<p>Entre em um clã para participar.</p>';const total=A.sinalClanTotal(p);
 return '<div class="league"><div><small>EVENTO SEMANAL • SINAL ABERTO</small><h2>📡 Torre de Transmissão</h2><p>Suba os três andares da torre em sete dias, utilizando os modos já disponíveis no jogo.</p>'+progress(total,50)+'<b>'+total+' / 50 energias</b><p>Suas entregas nesta semana: '+d.c.personal+'</p></div>'+icon('bolt')+'</div>'+
 '<div class="statLine"><b>01 • Entrega de Baterias</b><span>Correio do céu • 10 energias</span></div><div class="statLine"><b>02 • Sinal em Movimento</b><span>Circuito duplo • vença protegendo os terminais</span></div><div class="statLine"><b>03 • Guardião</b><span>Rei da arena • derrote o gigante como caçador</span></div>'+ A.sinalClanRewards.map((r,i)=>{const got=d.e.claimed.includes(i)||(r.emblem&&p.items.includes('emblem:sinal')),ok=!got&&total>=r.goal&&d.c.personal>0;return '<div class="statLine"><b>⚡ '+r.goal+' energias</b><span>'+r.label+'</span>'+button('s25towerClaim:'+i,got?'Resgatado':ok?'Resgatar':'Bloqueado','btn '+(ok?'hot':''),!ok)+'</div>'}).join('')+
 '<p>Somente partidas concluídas, sem treino. Entregas pessoais são salvas mesmo offline. O progresso conjunto sincroniza quando o líder do clã e os integrantes estão online; não existe validação centralizada neste evento.</p><div class="line">'+button('s25towerPlay',total<10?'Jogar Entrega de Baterias':total<25?'Jogar Sinal em Movimento':total<50?'Enfrentar Guardião':'Torre concluída','btn hot',total>=50)+button('s25towerSync','Sincronizar clã','btn')+'</div>';
}
