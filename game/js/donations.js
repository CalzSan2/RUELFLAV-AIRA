'use strict';
// P2P gifts: debit and durable outbox before sending; retry with the same ID.
const donationState=()=>profile.donations??={out:{},in:{}};
const donationSave=()=>A.save('profile',profile);
const donationLabel=d=>d.type==='hero'?(A.heroes[d.amount]?.name||'Xunk'):d.amount+' '+(d.type==='coins'?'Ouro':'Vandais');
const donationValid=d=>d&&typeof d.id==='string'&&d.id.length<100&&Number.isSafeInteger(d.amount)&&((['coins','gems'].includes(d.type)&&d.amount>0&&d.amount<=1000000000)||(d.type==='hero'&&d.amount>0&&d.amount!==A.irisId&&!A.isSecretHero(d.amount)&&!A.isRankHero901(d.amount)&&A.heroes[d.amount]?.id===d.amount));
function donationReceive(d,ch){if(d?.type==='hero'&&A.isRetiredHero(d.amount)&&!donationState().in[d.id])return;if(!donationValid(d)||d.to!==profile.accountId||!d.id.startsWith(d.from+'-'))return;const s=donationState();if(!s.in[d.id]){s.in[d.id]={id:d.id,type:d.type,amount:d.amount,from:d.from,name:cleanName(d.name),claimed:false};try{donationSave()}catch(e){delete s.in[d.id];return}badge57();toast('Nova doação recebida!')}ch.send(JSON.stringify({ack:true,donationId:d.id}));if(page==='donations'&&donationTab57!=='send')donationMenu()}
const donationBusy=new Set();
function donationSend(d){if(d.type==='hero'&&A.isRetiredHero(d.amount))return toast('Xunk retirado; doação não pode ser enviada');if(d.sent||donationBusy.has(d.id))return;if(!socialPeer?.open){toast('Rede indisponível. Tente entregar novamente depois.');return}donationBusy.add(d.id);let ch;try{ch=socialPeer.connect(socialKey(d.to),{reliable:true})}catch(e){donationBusy.delete(d.id);return}let done=false;const finish=ok=>{if(done)return;done=true;clearTimeout(timer);donationBusy.delete(d.id);if(ok){d.sent=true;try{donationSave()}catch(e){d.sent=false}}ch.close();if(page==='donations')donationMenu();toast(ok?'Doação entregue!':'Doação pendente. Tente novamente quando o destinatário estiver online.')};const timer=setTimeout(()=>finish(false),12000);ch.on('open',()=>{if(done)return;d.transmitted=true;try{donationSave()}catch(e){finish(false);return}ch.send(JSON.stringify({...d,kind:'donation',from:profile.accountId,name:profile.name}))});ch.on('data',raw=>{try{const a=JSON.parse(raw);if(a.ack&&a.donationId===d.id)finish(true)}catch{}});ch.on('error',()=>finish(false));ch.on('close',()=>finish(false))}
let rankRows57=[],rankStart57=0,term57='',rankRequest57=0
async function players57(start=0,term=''){
 const token=++rankRequest57
 rankStart57=start;term57=term
 let rows=[],msg='Ranking online • por troféus'
 if(!window.localAira&&window.airaDB){
   panel('players57','Jogadores','<h2>Consultando o ranking…</h2>')
   try{
     const result=await airaDB.rpc('aira_players57',{start_at:start,term})
     if(result.error)throw Error()
     rows=result.data||[]
   }catch{msg='Ranking indisponível • Exibindo apenas seu perfil'}
   if(token!==rankRequest57||page!=='players57')return
 }else msg='Perfil local • Entre com sua conta online para ver o ranking'
 if(!rows.length&&!start&&!term)rows=[{pid:profile.accountId,nickname:profile.name,trophies:profile.trophies,hero:profile.hero,clan:profile.clan,wins:profile.all.wins||0,played:profile.all.games||0,position_no:'—'}]
 rankRows57=rows.slice(0,50)
 const cards=rankRows57.map((r,i)=>button('player57:'+i,'<strong>#'+esc25(r.position_no)+'</strong><span>'+esc25(r.nickname)+(r.pid===profile.accountId?' • Você':'')+'<small>'+esc25(r.clan||'Sem clã')+'</small></span><b>'+icon('trophy')+Number(r.trophies).toLocaleString('pt-BR')+'</b>','player57')).join('')
 panel('players57','Jogadores','<div class="bar57"><input id="term57" placeholder="Nome ou ID" maxlength="32">'+button('rankFind57','Buscar','btn hot')+button('players57','Atualizar')+'</div><small>'+msg+'</small><div class="board57">'+(cards||'<p>Nenhum jogador encontrado.</p>')+'</div><div class="bar57">'+button('rankPage57:-1','Anterior','btn',!start)+button('rankPage57:1','Próxima','btn',rows.length<=50)+'</div>')
 el('term57').value=term
 el('term57').onkeydown=e=>{if(e.key==='Enter')players57(0,e.target.value.trim())}
 document.querySelector('.content').scrollTop=0
}
function showPlayer57(i){return profileCard610(rankRows57[i],i)}
let donationTab57='send',giftTarget57=''
function donationMenu(){
 const s=donationState(),received=Object.values(s.in).filter(d=>!d.claimed).reverse(),sent=Object.values(s.out).filter(d=>!d.sent).reverse()
 if(page!=='donations'&&!giftTarget57)donationTab57='in'
 const tabs=[['in','Entrada • '+(received.filter(d=>!d.claimed).length+(profile.presente2027?0:1))],['send','Doar'],['out','Pendentes • '+sent.length]].map(([k,n])=>button('giftTab57:'+k,n,'soft57 '+(donationTab57===k?'picked':''))).join('')
 const list=Object.entries(A.load('friendIds',{})).filter(([id])=>A.playerIdValid(id)).map(([id,n])=>'<option value="'+id+'">'+esc25(n)+'</option>').join('')
 const heroes=A.rosterHeroes().filter(h=>h.id&&!h.origin&&!h.event611&&has('hero:'+h.id))
 const form='<div class="clanNew57"><section><small>01 • DESTINATÁRIO</small><h2>Escolha um jogador</h2><select id="giftFriend57"><option value="">Usar ID do jogador</option>'+list+'</select><input id="donationTarget" maxlength="16" placeholder="AIRA-XXXXX.XXXXX"><p>Os dois jogadores precisam estar online para a entrega.</p></section><section><small>02 • PRESENTE</small><h2>O que vai enviar?</h2><select id="donationType"><option value="coins">Ouro • '+profile.coins+'</option><option value="gems">Vandais • '+profile.gems+'</option><option value="hero" '+(heroes.length?'':'disabled')+'>Xunk</option></select><input id="donationAmount" type="number" min="1" step="1" value="100"><select id="donationHero" hidden>'+heroes.map(h=>'<option value="'+h.id+'">'+esc25(h.name)+'</option>').join('')+'</select><small>Ao confirmar, o presente sai da sua conta.</small>'+button('donateNow','Revisar doação','primary57')+'</section></div>'
 const incoming=donationTab57==='in'
 const rows=(incoming?received:sent).map(d=>'<article class="friend57"><div class="initial57" style="--tone:270">'+icon(d.type==='hero'?'heroes':d.type==='coins'?'coin':'gem')+'</div><div class="who57"><small>'+esc25(incoming?d.name:d.to)+'</small><b>'+esc25(donationLabel(d))+'</b></div><div class="tools57">'+(incoming?button('donateClaim:'+esc25(d.id),d.claimed?'Recebido':d.type==='hero'&&A.isRetiredHero(d.amount)?'Arquivada':'Resgatar','primary57',d.claimed||d.type==='hero'&&A.isRetiredHero(d.amount)):d.sent?'Entregue':button('donateRetry:'+esc25(d.id),'Reenviar','primary57',donationBusy.has(d.id))+button('donateCancel:'+esc25(d.id),'Cancelar','soft57',donationBusy.has(d.id)||!!d.transmitted))+'</div></article>').join('')
 const gift=incoming&&!profile.presente2027?'<section class="present702 '+(profile.presente2027?'received':'')+'"><div class="stack702">'+shard701.repeat(3)+'</div><div><small>EQUIPE AIRA　 •　 FELIZ 2027</small><h2>Presente de Ano Novo</h2><p>6 fragmentos universais para evoluir um Xunk ou distribuir entre vários.</p></div>'+(profile.presente2027?'<div><small>✓ RECEBIDO</small>'+button('heroes','Ver Xunks','btn')+'</div>':button('claim2027','Resgatar ×6','btn hot'))+'</section>':''
 panel('donations','Caixa de entrada','<div class="social57 gifts57"><nav>'+tabs+'</nav>'+gift+(donationTab57==='send'?form:rows||'<div class="empty57">Nenhuma doação nesta aba.</div>')+'</div>')
 if(el('donationTarget')){
   el('donationTarget').value=giftTarget57;giftTarget57=''
   el('giftFriend57').onchange=e=>el('donationTarget').value=e.target.value
   el('donationType').onchange=e=>{el('donationHero').hidden=e.target.value!=='hero';el('donationAmount').hidden=e.target.value==='hero'}
 }
}
function giving57(k,v){
 if(k==='inbox702'){giftTarget57='';donationTab57='in';donationMenu();return true}
 if(k==='claim2027'){
  if(activeGame||page!=='donations'||donationTab57!=='in')return true
  if(profile.presente2027||window.airaCloud.data.profile?.presente2027){toast('Você já recebeu o presente de Ano Novo.');return true}
  const reward={...profile}
  if(!A.anoNovo702(reward))return true
  try{window.airaCloud.save('profile',reward)}catch{toast('Não foi possível salvar o presente. Tente novamente.');return true}
  profile.wild701=reward.wild701;profile.presente2027=true
  home();donationMenu();tone(520,.56,false,1450)
  toast('+6 fragmentos universais • Use em Xunks > Evolução')
  return true
 }
 if(k==='players57')players57()
 else if(k==='rankFind57')players57(0,el('term57').value.trim())
 else if(k==='rankPage57')players57(Math.max(0,rankStart57+Number(v)*50),term57)
 else if(k==='player57')showPlayer57(+v)
 else if(k==='rankFriend57'){showNetwork('friends');friendTab57='people';friendsMenu();el('roomcode').value=rankRows57[+v].pid}
 else if(k==='rankGift57'){giftTarget57=rankRows57[+v].pid;donationTab57='send';donationMenu()}
 else if(k==='giftTab57'){donationTab57=v;donationMenu()}
 else return false
 return true
}

pages.donations=donationMenu;
const donationOldAction=socialAction;socialAction=function(k,v){if(!['donateNow','donateClaim','donateRetry','donateCancel'].includes(k))return donationOldAction(k,v);const s=donationState();if(k==='donateCancel'){const d=s.out[v];if(!d||d.sent||d.transmitted||donationBusy.has(v))return true;const old=JSON.stringify(profile);try{if(d.type==='hero'){if(!has('hero:'+d.amount))profile.items.push('hero:'+d.amount)}else profile[d.type]+=d.amount;delete s.out[v];donationSave()}catch(e){Object.assign(profile,JSON.parse(old));throw Error('Falha ao salvar')}home();donationMenu();toast('Doação cancelada. Recurso devolvido!');return true}if(k==='donateRetry'){if(s.out[v])donationSend(s.out[v]);return true}if(k==='donateClaim'){const d=s.in[v];if(!d||d.claimed)return true;if(d.type==='hero'&&(A.isRetiredHero(d.amount)||A.isSecretHero(d.amount)||A.isRankHero901(d.amount)))throw Error('Xunk indisponível; doação arquivada');if(d.type==='hero'&&has('hero:'+d.amount))throw Error('Você já possui este Xunk. O presente permanece na caixa.');const old=JSON.stringify(profile);try{if(d.type==='hero')profile.items.push('hero:'+d.amount);else profile[d.type]+=d.amount;d.claimed=true;donationSave()}catch(e){Object.assign(profile,JSON.parse(old));throw Error('Falha ao salvar')}home();donationMenu();return true}const to=el('donationTarget').value.trim().toUpperCase(),type=el('donationType').value,amount=Number(el(type==='hero'?'donationHero':'donationAmount').value),id=profile.accountId+'-'+Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16)).join('-'),d={id,to,type,amount,sent:false};if(!A.playerIdValid(to)||to===profile.accountId||!donationValid(d))throw Error('ID ou doação inválida');if(type==='hero'&&(A.isRetiredHero(amount)||A.isSecretHero(amount)||A.isRankHero901(amount)))throw Error('Xunk retirado do jogo');if(type==='hero'&&A.heroes[amount]?.origin)throw Error('Xunk exclusivo de pacote não pode ser doado');if(type==='hero'?!has('hero:'+amount):profile[type]<amount)throw Error('Saldo ou Xunk insuficiente');if(!socialPeer?.open){socialStart25();toast('Rede ainda conectando. A doação ficará pendente até tentar novamente.');}if(!confirm('Doar '+donationLabel(d)+' para '+to+'? O item será descontado imediatamente.'))return true;const old=JSON.stringify(profile);try{if(type==='hero'){profile.items=profile.items.filter(x=>x!=='hero:'+amount);if(profile.hero===amount)profile.hero=0}else profile[type]-=amount;s.out[id]=d;donationSave()}catch(e){Object.assign(profile,JSON.parse(old));throw Error('Falha ao salvar')}donationTab57="out";syncPartyMember();home();donationMenu();donationSend(d);return true};

function publicPlayer610(id){
 return new Promise(resolve=>{
  if(!socialPeer?.open||!A.playerIdValid(id))return resolve(null)
  let ch,settled=false
  function end(data=null){
   if(settled)return
   settled=true;clearTimeout(timer);resolve(data)
   try{ch?.close()}catch{}
  }
  const timer=setTimeout(end,4300)
  try{
   ch=socialPeer.connect(socialKey(id),{reliable:true})
   ch.on('error',()=>end());ch.on('close',()=>end())
   ch.on('open',()=>{try{ch.send(JSON.stringify({kind:'profile610',from:profile.accountId}))}catch{end()}})
   ch.on('data',raw=>{
    if(ch.peer!==socialKey(id)||typeof raw!=='string'||raw.length>2400)return end()
    try{const d=JSON.parse(raw);end(d.kind==='profile610'&&d.stats?.pid===id?d.stats:null)}catch{end()}
   })
  }catch{end()}
 })
}
async function savedStats610(id){
 if(window.localAira||!window.airaDB||!A.playerIdValid(id))return null
 try{
  const result=await Promise.race([airaDB.rpc('aira_profile610',{player_id:id}),new Promise(r=>setTimeout(r,6000))])
  return result?.data?.pid===id?result.data:null
 }catch{return null}
}
// Only the explicitly public identity is fetched; a missing migration falls back
// to the existing public stats RPC. No complete profile or private save is read.
async function savedIdentity710(id){
 if(window.localAira||!window.airaDB||!A.playerIdValid(id))return null
 try{
  const result=await Promise.race([airaDB.rpc('aira_profile_identity710',{player_id:id}),new Promise(r=>setTimeout(r,6000))])
  return result?.data?.pid===id?result.data:null
 }catch{return null}
}
// Retrieve only the public count of awarded Copa titles, never the private campaign ledger.
async function savedCupWins917(id){
 if(window.localAira||!window.airaDB||!A.playerIdValid(id))return null
 try{
  const result=await Promise.race([airaDB.rpc('aira_profile_cups917',{player_id:id}),new Promise(r=>setTimeout(r,6000))])
  const d=result?.data
  const n=publicInt710(d?.cupWins)
  return !result?.error&&d?.pid===id&&n!==null?{cupWins:n}:null
 }catch{return null}
}
const publicInt710=(v,min=0)=>((typeof v==='number'||(typeof v==='string'&&/^-?\d+$/.test(v)))&&Number.isSafeInteger(Number(v))&&Number(v)>=min)?Number(v):null
function publicIdentity710(d){
 const allowed=id=>!!A.heroes[id]&&!A.isRetiredHero(id)&&(!A.isSecretHero(id)||A.ownsSecretHero(profile))
 const hero=publicInt710(d.hero),h=hero!==null&&allowed(hero)?A.heroes[hero]:null
 const av=typeof d.avatar==='string'&&/^[a-zA-Z0-9]+$/.test(d.avatar)&&Object.hasOwn(A.labels,d.avatar)&&(!/^masterAvatar\d+$/.test(d.avatar)||allowed(Number(d.avatar.slice(12))))?d.avatar:null
 const title=publicInt710(d.title,-1),level=publicInt710(d.level,1)
 const skin=publicInt710(d.skin),look=h&&skin!==null?A.looks(hero).find(l=>l.i===skin):null
 const evolved=typeof d.evolved==='boolean'?d.evolved:null
 return {h,av,title:title===-1?'Sem título':title!==null&&allowed(title)&&A.titles[title]?A.titles[title]:'—',level,look,evolved}
}
function mergePublic710(r,saved,identity,live){
 const d={...r,...saved,...identity,...live}
 // A different equipped Xunk cannot inherit a skin/evolution from an older
 // snapshot. Live data only replaces those fields it actually transmits.
 for(const k of ['skin','evolved']){
  const source=[live,identity,saved,r].find(q=>q&&Object.hasOwn(q,k))
  if(!source||publicInt710(source.hero)!==publicInt710(d.hero))delete d[k]
 }
 return d
}
let cardRequest610=0
async function profileCard610(r,i){
 if(!r)return
 const token=++cardRequest610,own=r.pid===profile.accountId
 const link=i==null?button('friends','Voltar aos amigos'):button('rankPage57:0','Voltar')+(!own&&A.playerIdValid(r.pid)?button('rankFriend57:'+i,'Adicionar amigo','btn hot')+button('rankGift57:'+i,'Doar'):'')
 const stats=[['trophies','Troféus','trophy','#f9ce6f'],['cupWins','Títulos da Copa AIRA','trophy','#ffd66d'],['played','Partidas','swords','#70bfff'],['wins','Vitórias','crown','#7ce9b1'],['kills','Abates','skull','#f5a18c'],['xunks','Xunks','friends','#8be2ee'],['skins','Skins','star','#bfb0ff'],['gear','Acessórios','gear','#9ec4f2'],['ganges','Ganges','bolt','#f9ce6f']]
 function renderCard(data,source){
  const {h,av,title,level,look,evolved}=publicIdentity710(data),ready=!!(h&&look&&evolved!==null)
  const tiles=stats.map(([k,label,glyph,tone])=>{
   const n=publicInt710(data[k])
   return '<article style="--stat-tone:'+tone+'"><span class="profileStatIcon704">'+icon(glyph)+'</span><div><small>'+esc25(label)+'</small><strong>'+(n===null?'—':n.toLocaleString('pt-BR'))+'</strong></div></article>'
  }).join('')
  const avatar='<div class="profileAvatar704 avatar '+(av?esc25(av):'neutral710')+'">'+(av==='fox'?'':icon(av||'friends'))+'<b>'+(level===null?'—':level)+'</b></div>'
  const header='<div class="profileHero704"><div class="profileHeroCopy704"><div class="profileKicker704">◆ PERFIL DE JOGADOR</div><div class="profileWho704">'+avatar+'<div><small>NÍVEL '+(level??'—')+' • '+esc25(title)+'</small><h2>'+esc25(String(data.nickname||r.nickname||r.pid).slice(0,22))+'</h2><div class="profileID704"><code>'+esc25(r.pid)+'</code></div><p>'+icon('friends')+' '+esc25(String(typeof data.clan==='string'?(data.clan||'Sem clã'):'—').slice(0,25))+'</p></div></div></div><div class="profileShowcase704"><div class="profileHalo704"></div>'+(ready?'<canvas id="publicProfile710" aria-label="Visual de '+esc25(h.name)+'"></canvas>':'<div class="publicMissing710">Visual não disponível</div>')+'<div class="profileXunk704"><small>XUNK EQUIPADO</small><b>'+esc25(h?.name||'—')+'</b><span>'+esc25(look?.name||'—')+(evolved===true?' • Evoluído':'')+'</span></div></div></div>'
  const info='<div class="profile704 profile610">'+header+'<div class="profileTitle704"><div><small>DESEMPENHO</small><h3>Estatísticas do jogador</h3></div></div><div class="profileStats704">'+tiles+'</div><small role="status">'+esc25(source)+'</small></div>'
  panel('player57','Perfil de jogador',info+'<div class="bar57">'+link+'</div>')
  if(ready)turntable(el('publicProfile710'),h.id,look.i,null,evolved)
 }
 if(own)return renderCard(A.stats610(profile),'Seu perfil')
 renderCard(r,'Consultando perfil…')
 let live=null,saved=null,identity=null,cups=null
 const refresh=()=>{
  if(token!==cardRequest610||page!=='player57')return
  const merged=mergePublic710(r,saved,identity,live)
  // The confirmed saved record wins over a stale peer snapshot; on older
  // deployments the peer count may still be shown rather than inventing zero.
  if(cups)merged.cupWins=cups.cupWins
  renderCard(merged,live?'Perfil online':(saved||identity)?'Último perfil salvo':'Dados parciais. Os valores indisponíveis aparecem com um traço.')
 }
 await Promise.all([
  publicPlayer610(r.pid).then(q=>{if(q){live=q;refresh()}}),
  savedStats610(r.pid).then(q=>{if(q){saved=q;refresh()}}),
  savedIdentity710(r.pid).then(q=>{if(q){identity=q;refresh()}}),
  savedCupWins917(r.pid).then(q=>{if(q){cups=q;refresh()}})
 ])
 if(!live&&!saved&&!identity&&!cups)refresh()
}
