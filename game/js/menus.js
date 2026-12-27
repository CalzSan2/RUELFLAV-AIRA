'use strict'
const el=id=>document.getElementById(id)
const defaults={music:19,sfx:52,quality:'Alta',res:1920,sensitivity:1,keys:{up:'W',left:'A',down:'S',right:'D',special:'E',mood:'F',form:'Q'},lang:'pt-BR'}
let settings=A.load('options',defaults),local=A.roll(A.load('profile',A.profile())),profile=local,online=false,mode=2,map=0,page='',focusId=profile.hero,activeGame=null,myId=0,paused=false,toastTimer
// Profiles that already played before 6.0 can revisit the school from Help.
if(local.academy60==null)local.academy60=(local.log?.length||local.trophies||local.xp)?'done':0
A.ensureIdentity(local);A.save('profile',local)
if(!settings.keys.wake)settings.keys.wake=[...'BVNMLKJH'].find(v=>!Object.values(settings.keys).includes(v))
for(const [cmd,key] of [['gear','G'],['ultra','X']])if(!settings.keys[cmd])settings.keys[cmd]=[...key+'VXCGHTZY'].find(v=>!Object.values(settings.keys).includes(v))
if(!settings.keys.pass)settings.keys.pass=[...'RTYUIOPG'].find(k=>!Object.values(settings.keys).includes(k))
if(!settings.keys.form){
 const collision=Object.keys(settings.keys).find(k=>settings.keys[k]==='Q')
 if(collision)settings.keys[collision]=[...'EFRTYUIOPG'].find(k=>!Object.values(settings.keys).includes(k))
 settings.keys.form='Q'
}
// Reserve T even for older custom key maps.
for(const action of Object.keys(settings.keys))if(settings.keys[action]==='T'){
 settings.keys[action]=[...'RYUIOPLKNM1234567890'].find(k=>!Object.values(settings.keys).includes(k))||'0'
}
const has=key=>profile.items.includes(key)
function toast(msg){clearTimeout(toastTimer);el('toast').textContent=msg;el('toast').className='visible';toastTimer=setTimeout(()=>el('toast').className='',3300)}
function button(action,label,cls='btn',disabled=false){return '<button data-do="'+action+'" class="'+cls+'" '+(disabled?'disabled':'')+'>'+label+'</button>'}

function art(id,skin=0){
 return '<canvas data-art="'+id+'" data-skin="'+skin+'"></canvas>'
}
const portraitObserver56=new IntersectionObserver(entries=>{
 for(const {target:c,isIntersecting} of entries)if(isIntersecting&&c.isConnected&&c.hasAttribute('data-art')){
   portraitObserver56.unobserve(c);portrait(c,+c.dataset.art,+c.dataset.skin);c.removeAttribute('data-art')
 }
},{rootMargin:'110px'})
function paint(){
 portraitObserver56.disconnect()
 document.querySelectorAll('canvas[data-art]').forEach(c=>{
   if(c.closest('.hero')||+c.dataset.art>=27&&c.closest('.xunkOverview .preview')){turntable(c,+c.dataset.art,+c.dataset.skin);c.removeAttribute('data-art');return}
   if(c.closest('.owned56 .lineup,.shelves,.sortepPackGrid,.roster57,.looks57'))return portraitObserver56.observe(c)
   if(+c.dataset.art===11&&+c.dataset.skin===9&&c.closest('.hero,.partyMate'))turntable(c,11,9);else portrait(c,+c.dataset.art,+c.dataset.skin)
   c.removeAttribute('data-art')
 })
}
function home(){
 A.roll(profile)
 const p=profile,h=A.heroes[p.hero],m=A.mode(mode)
 const avatar=p.avatar==='fox'?'':icon(p.avatar)
 const countPass=passReady57(p),ready=A.tasks(p.hero,p.day.period).filter(t=>p[t.scope][t.key]>=t.goal&&!p[t.scope].claims.includes(t.id)).length
 function amount(id,n){return button('shop',sigil62(id)+'<span>'+n.toLocaleString('pt-BR')+'</span><b>+</b>','money rim '+(id==='gem'?'vandais':''))}
 el('home').innerHTML=button('profile','<span class="avatar '+p.avatar+'">'+avatar+'</span><span class="rank">'+A.level(p)+'</span><div><span class="thick">'+p.name+'</span><small>'+icon('trophy')+p.trophies+' <span class="badgeTitle">'+profileBadge(p)+'</span></small></div>','profile rim banner'+p.banner+' frame'+p.frame)+
 '<div class="title">Ruelflav<b>AIRA</b></div><div class="wallet">'+amount('coin',p.coins)+amount('gem',p.gems)+'<button class="tvLaunch" data-do="airaTV">▶ AIRA TV</button><button aria-label="Configurações" class="square" data-do="settings">'+sigil62('gear')+'</button></div>'+
 '<div class="nav">'+[['heroes','Xunks'],['pass','Passe Aira'],['missions','Missões'],['wardrobe','Vestiário'],['shop','Loja']].map(([id,label])=>button(id,sigil62(id)+label+(id==='pass'&&countPass?'<span class="badge">'+countPass+'</span>':id==='missions'&&ready?'<span class="badge">'+ready+'</span>':id==='shop'&&p.giftDay!==p.day.period?'<span class="badge">1</span>':''),'tile')).join('')+'</div>'+
 button('heroes','<canvas id="spinLobby57" title="Arraste para girar • Clique para ver os Xunks" aria-label="'+h.name+'" data-art="'+p.hero+'" data-skin="'+(p.skins[p.hero]||0)+'"></canvas><span class="spinHint57">↔ Arraste para girar</span>','hero')+partyMarkup()+
 '<div class="social">'+button('news','<span class="square">'+sigil62('news')+'</span>Notícias'+(A.balanceUnread()?'<span class="balance-badge">NOVO</span>':''),'small')+button('friends','<span class="square">'+sigil62('friends')+'</span>Amigos<span id="requests57" hidden></span>','small')+button('team','<span class="square">'+sigil62('team')+'</span>Equipe<span id="teamCount57" hidden></span>','small')+button('donations','<span class="square">'+sigil62('gift')+'</span>Doações<span id="gift57" class="giftNum57" hidden></span>','small')+'</div>'+
 '<div class="pick"><button aria-label="Anterior" data-do="cycle:-1" class="arrow prev">'+sigil62('next')+'</button>'+button('heroes',h.name+'<span style="color:'+A.colors[h.rarity]+'">'+A.rarities[h.rarity]+'</span>',(h.name.length>9)?'name long':'name')+'<button aria-label="Próximo" data-do="cycle:1" class="arrow">'+sigil62('next')+'</button></div>'+
 button('modes',icon(ranked?'trophy':m.icon)+'<div>'+(ranked?'Ranqueada':m.name)+'<small>'+(ranked?'Modo e arena por sorteio':'Arena aleatória')+'</small></div>'+sigil62('next'),'mode')+
 '<div class="connection">'+button('offline','Offline',online?'':'on')+button('network','Online',online?'on':'')+'</div>'+
 carousel56()+button('play',sigil62('play')+(room?.party&&room.entered?(room.members.find(m=>m.id===room.me)?.ready?'Cancelar pronto':'Pronto'):(ranked?'Ranqueada':'Jogar')),'play'+(ranked?' competitive':''))
 el('home').classList.toggle('group56',!!(room?.party&&room.entered&&!room.live));paint();badge57()
}
function panel(id,title,html,close=true,footer=""){
 if(page!==id)el('toast').className=''
 let y=page===id?document.querySelector('.content')?.scrollTop||0:0
 page=id;el('modal').hidden=false
 el('modal').innerHTML='<div role="dialog" aria-label="'+title+'" class="panel rim"><header><h1>'+title+'</h1><div class="funds">'+(activeGame?'':icon('coin')+profile.coins+icon('gem')+profile.gems)+'</div>'+(close?button('close','×','close rim'):'')+'</header><div class="content">'+html+'</div>'+footer+'</div>'
 document.querySelector('.content').scrollTop=y;paint()
 if(id==='chest'||id==='ruinVault'){
   try{vault63(!!document.querySelector('.vault .prize'))}catch(err){console.warn(err);document.querySelector('.vault .bigChest').innerHTML=chestArt(+document.querySelector('.vault').dataset.level,!!document.querySelector('.vault .prize'))}
 }
}
function closePanel(){el('toast').className='';page='';el('modal').hidden=true;el('modal').innerHTML=''}
const grid=a=>'<div class="grid">'+a.join('')+'</div>'
const active=(ok,c='card')=>c+(ok?' active':'')
const progress=(n,max)=>'<progress value="'+(n||0)+'" max="'+max+'"></progress>'
function xunkPortrait(id,skin){
 return art(id,skin)
}
let xunkClass="",infoMode57=false;
function gearCard651(id){
 const [title,description]=A.gear56[id],owned=has('gear:'+id),missing=A.powerPrice-profile.coins
 const price=A.powerPrice.toLocaleString('pt-BR')
 const label=owned?'✓ Acessório adquirido':'Comprar acessório • '+price+' moedas'
 return '<div class="gear56 gear651"><b>'+settings.keys.gear+' • '+title+' / 16 s</b><p>'+description+'</p>'+
 button('buy:gear:'+id,label,owned?'btn':'btn hot',owned||!has('hero:'+id)||missing>0)+
 (!owned?'<small>'+(missing>0?'Faltam '+missing.toLocaleString('pt-BR')+' moedas. ':'')+'Uso grátis no treino.</small>':'')+'</div>'
}
function heroes(){
 const visible=A.collectionHeroes(profile);
 if(!has('hero:'+focusId))focusId=profile.hero;
 if(xunkClass&&A.heroes[focusId].role!==xunkClass){const next=visible.find(c=>c.role===xunkClass);if(next)focusId=next.id;else xunkClass='';}
 const h=A.heroes[focusId],p=profile,skin=p.skins[h.id]||0
 const own=has('hero:'+h.id),equipped=p.hero===h.id
 const total=A.heroes.length,collected=visible.length
 const classFilters='<div class="xunkClassFilters">'+button('xunkClass:','Todos',active(!xunkClass,'classFilter'))+[...new Set(visible.map(c=>c.role))].map(c=>button('xunkClass:'+c,c,active(xunkClass===c,'classFilter'))).join('')+'</div>'
 const lineup=visible.map(h=>h.id).filter(id=>!xunkClass||A.heroes[id].role===xunkClass).map(id=>{
   const c=A.heroes[id],unlocked=has('hero:'+id)
   return button('focus:'+id,'<div class="face">'+xunkPortrait(id,p.skins[id])+'</div><h3>'+c.name+'</h3><small style="color:'+A.colors[c.rarity]+'">'+A.rarities[c.rarity]+'</small>'+(p.hero===id?'<span class="wearing">✓</span>':''),active(id===h.id,'xunkCard')+(c.rarity>=6?' heroicFrame':''))
 }).join('')
 const forms=A.forms[h.id]
 const specs='<div class="move"><h3>'+h.attack+'</h3><p>'+A.basicInfo[h.id]+'</p>'+(forms?'<b>'+settings.keys.form+' • Alternar modo</b>'+forms.map(f=>'<p><strong style="color:'+f.color+'">'+f.name+' ('+f.damage+')</strong> '+f.info+'</p>').join(''):'<small>Dano '+h.count+' × '+h.damage+' • Alcance '+h.range+' m</small>')+'</div>'+
 '<div class="move signature"><h3>Super • '+h.superName+'</h3><p>'+A.superInfo[h.id]+'</p><small>'+settings.keys.special+' • 7 ataques básicos certeiros</small></div><div class="move"><b>'+settings.keys.wake+' • Gange • '+A.wakes[h.id][0]+'</b><p>12 acertos • '+A.wakes[h.id][1]+'</p>'+button('buy:gange:'+h.id,has('gange:'+h.id)?'Gange adquirida':'Comprar Gange • 6.000 ouro','btn hot',!own||has('gange:'+h.id)||p.coins<6000)+'</div>'
 const actions='<div class="actions">'+button('try','Treino livre')+button('select:'+h.id,equipped?'Em uso':'Selecionar','btn hot',equipped)+'</div>'
 const gear=gearCard651(h.id)
 const tabs='<div class="label57">'+button('collection57','Coleção • '+collected+' / '+total,'soft57 '+(!infoMode57?'picked':''))+button('bio57','Habilidades','soft57 '+(infoMode57?'picked':''))+'</div>'
 const content=infoMode57?'<div class="bio57"><div class="move"><h3>'+h.name+'</h3><p>'+h.bio+'</p><b>♥ '+h.hp+' PV base • '+h.speed+' m/s</b></div>'+gear+specs+'</div>':classFilters+'<div class="roster57">'+lineup+'</div>'+button('store56','Conhecer Xunks na loja  ›','btn')
 studio57('heroes',h.id,skin,tabs+content,actions)
}
let modeGroup="";
function modes(){return modes54()}
let filters58={settings:0,profile:0,missions:0}
function tabs58(id,labels){
 return '<nav class="tabs58">'+labels.map((label,i)=>button('filter58:'+id+':'+i,label,filters58[id]===i?'selected':'')).join('')+'</nav>'
}
function banner58(tag,title,sub,extra='',image='espaco-ai'){
 return '<div class="banner58" style="--bg58:url(assets/sortep/'+image+'.png)"><div><small>'+tag+'</small><h2>'+title+'</h2>'+sub+'</div>'+extra+'</div>'
}
function rewardSet58(p){
 const ids=[]
 for(let i=0;i<A.tier(p);i++)for(const j of [0,1])if((!j||p.premium)&&!p.passClaims.includes(2*i+j))ids.push(i*2+j)
 return ids
}
function ready58(t){return !profile[t.scope].claims.includes(t.id)&&(profile[t.scope][t.key]||0)>=t.goal}
function missions(){
 const p=A.roll(profile),tasks=A.tasks(p.hero,p.day.period),ready=tasks.filter(ready58),f=filters58.missions
 const done=t=>p[t.scope].claims.includes(t.id)
 const shown=tasks.filter(t=>!f||[false,t.scope==='day',t.scope==='week',t.scope==='season'||t.scope==='all',ready58(t)][f])
 const cards=shown.sort((a,b)=>Number(ready58(b))-Number(ready58(a))||Number(done(a))-Number(done(b))).map(t=>{
   const n=Math.min(t.goal,p[t.scope][t.key]||0)
   return '<article class="quest58 '+(done(t)?'done':ready58(t)?'available':'')+'"><small>'+t.type+' • '+n+' / '+t.goal+'</small><h3>'+t.name+'</h3>'+progress(n,t.goal)+'<footer><span>'+icon('coin')+t.coins+' • 50 XP</span>'+button('claim:'+t.id,done(t)?'✓ Recebido':ready58(t)?'Resgatar':'Em curso','btn hot',!ready58(t))+'</footer></article>'
 }).join('')
 panel('missions','Missões','<section class="page58">'+banner58('MISSÕES DIÁRIAS • RENOVAM À 0H DE BRASÍLIA',tasks.filter(t=>t.scope==='day'&&(done(t)||ready58(t))).length+' de 5 concluídas',ready.length+' recompensas disponíveis',button('claimAll58','Resgatar tudo','btn hot',!ready.length),'ruinas-ai')+tabs58('missions',['Todas','Diárias','Semanais','Outras','Prontas'])+'<div class="cards58">'+(cards||'<p>Você já recolheu os prêmios disponíveis.</p>')+'</div></section>')
}
function account(){
 const p=profile,a=p.all,tab=filters58.profile
 const head=banner58('NÍVEL '+A.level(p)+' • '+esc25(profileBadge(p)),esc25(p.name),'<code>'+p.accountId+'</code> '+button('copy57','Copiar ID','btn')+progress(p.xp%300,300),'<canvas id="profile58"></canvas>','castelo-ai')
 const stats=[['Troféus',p.trophies],['Partidas',a.games],['Vitórias',a.wins],['Abates',a.kills],['Aproveitamento',Math.round(100*(a.wins||0)/Math.max(1,a.games||0))+'%'],['Xunks',A.collectionHeroes(p).length+' / '+A.heroes.length]]
 let content=''
 if(!tab)content=progressLink65()+'<div class="cards58">'+stats.map(([title,n])=>'<article class="quest58"><small>'+title+'</small><h2>'+(n||0)+'</h2></article>').join('')+'</div><div class="bar57"><b>'+esc25(A.heroes[p.hero].name)+' • '+esc25(p.clan||'Sem clã')+'</b>'+button('players57','Ranking de jogadores','btn hot')+'</div>'
 if(tab===1)content='<div class="bar57"><input id="nickname" maxlength="16" value="'+esc25(p.name)+'">'+button('rename','Salvar nome','btn hot')+button('identity','Títulos e visual')+'</div><div class="tabs">'+[...new Set([...p.items,'effect:0'])].filter(k=>/^(effect|emote|avatar):/.test(k)).map(k=>{
 const [type,n]=k.split(':');return button('equip:'+k,icon(A.labels[n]?n:'bolt')+(k==='effect:0'?'Impacto padrão':A.item(k)),active(String(p[type])===n,'btn'))
 }).join('')+'</div>'
 if(tab===2)content='<div class="cards58">'+A.medals.map(([name,key,goal])=>'<article class="quest58 '+(a[key]>=goal?'available':'')+'"><h3>'+name+'</h3><small>'+Math.min(a[key]||0,goal)+' / '+goal+'</small>'+progress(a[key]||0,goal)+'</article>').join('')+'</div>'
 if(tab===3)content=p.log.map(r=>'<div class="row"><h3>'+esc25(r.result)+'</h3>'+esc25(r.mode)+' • '+esc25(r.map)+' • '+(A.heroes[r.hero]?.name||'Xunk')+' • '+Number(r.kills)+' abates</div>').join('')||'<p>Conclua sua primeira partida.</p>'
 panel('profile','Perfil','<section class="page58">'+head+tabs58('profile',['Resumo','Personalizar','Conquistas','Histórico'])+content+'</section>')
 turntable(el('profile58'),p.hero,p.skins[p.hero]||0)
}

let chestIndex=0,chestBusy=false
function chestArt(stage,open=false){
 return '<img class="rvm thumb64" draggable="false" alt="Baú RVM · '+(open?'Aberto':'Estágio '+stage)+'" src="assets/real62/vault'+(open?'Open':'')+'64.webp">'
}
function chest(){
 const c=profile.chests[chestIndex]||{stage:1}
 panel('chest','Baú RVM',vaultPage64(c))
}
function passReady57(p,range=-1){
 const owned=new Set(p.passClaims),start=range<0?0:range*10,end=Math.min(A.tier(p),range<0?90:start+10)
 let sum=0
 for(let i=start;i<end;i++){
   if(!owned.has(i*2))sum++
   if(p.premium&&!owned.has(i*2+1))sum++
   if(!p.chests[i]?.reward)sum++
 }
 return sum
}
let passPage=0
function pass(){
 const p=A.roll(profile),tier=A.tier(p),n=p.season.period
 const rows=A.pass.slice(passPage*10,passPage*10+10).map((row,index)=>{
   const i=passPage*10+index,c=p.chests[i],locked=tier<=i
   return '<div class="row rewards"><h2>'+(i+1)+'</h2>'+row.map((k,j)=>{
     const id=i*2+j,claimed=p.passClaims.includes(id)
     return '<div class="card"><small>'+(j?'Premium':'Grátis')+'</small>'+A.item(k)+button('passReward:'+id,claimed?'Recebido':locked?'Bloqueado':j&&!p.premium?'Premium':'Resgatar','btn'+(j?' hot':''),claimed||locked||!!j&&!p.premium)+'</div>'
   }).join('')+button('chest:'+i,chestArt(c?.stage||1,!!c?.reward)+'<h3>'+(locked?'Bloqueado':c?.reward?'Aberto':c?'Estágio '+c.stage:'Baú RVM')+'</h3>','card passChest',locked)+'</div>'
 }).join('')
 const pages=Array.from({length:9},(_,i)=>button('patamares:'+i,(i*10+1)+'–'+(i*10+10)+(passReady57(p,i)?'<i class="drop57">'+passReady57(p,i)+'</i>':''),active(i===passPage,'tab'))).join('')
 const rewards=rewardSet58(p)
 const hero=banner58('TEMPORADA '+n+' • <span id="seasonClock">'+clockText()+'</span>',n===1?'Primeiras impressões':'Céus de Aira','Patamar '+tier+' / 90 • '+(tier===90?'Completo':p.passXP%900+' / 900 XP')+progress(tier===90?900:p.passXP%900,900),button('premium',p.premium?'Premium ativo':icon('gem')+' Premium • 5.900 Vandais','btn hot',p.premium),'dojo-ai')
 panel('pass','Passe Aira','<section class="page58">'+hero+ruinChestButton()+'<div class="bar57"><small>Os baús RVM são abertos individualmente.</small>'+button('passAll58','Resgatar recompensas • '+rewards.length,'btn hot',!rewards.length)+'</div><div class="ranges">'+pages+'</div><div class="track58">'+rows+'</div></section>')
}

function options(){
 function range(key,label,max=100,min=0,step=1){return '<label class="line">'+label+' <input data-set="'+key+'" type="range" min="'+min+'" step="'+step+'" max="'+max+'" value="'+settings[key]+'"><output>'+settings[key]+'</output></label>'}
 function select(key,label,opts){return '<label>'+label+' <select data-set="'+key+'">'+opts.map(v=>'<option '+(v===settings[key]?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'}
 const tab=filters58.settings,labels={up:'Cima',left:'Esquerda',down:'Baixo',right:'Direita',special:'Super',mood:'Emote',form:'Modo de luta',pass:'Passe',gear:'Acessório',ultra:'Sobrecarga',wake:'Gange'}
 const groups=[
 '<div class="prefs58">'+select('res','Resolução máxima (px)',[960,1280,1920,2560,3840])+select('quality','Qualidade',['Alta','Baixa'])+select('lang','Idioma',['pt-BR'])+button('full',(window.nativeFull||document.fullscreenElement)?'Sair da tela cheia':'Tela cheia','btn hot')+'</div>',
 '<div class="prefs58">'+range('music','Música')+range('sfx','Efeitos')+button('jukebox','Abrir Rádio Aira','btn hot')+'</div>',
 range('sensitivity','Sensibilidade da mira',2,.3,.1)+'<div class="keys58">'+Object.entries(settings.keys).map(([k,v])=>button('key:'+k,esc25(labels[k]||k)+'<kbd>'+esc25(v)+'</kbd>','')).join('')+'</div><p>T alterna a câmera. Espaço pula. Shift ativa a esquiva.</p>',
 '<div class="quest58"><h3>Como jogar</h3>Segure M1 para mirar e solte para atacar. M2 usa o ataque rápido. As barras de FIX voltam sozinhas. Espaço pula. Acerte 7 ataques para carregar o Super e 12 para a Gange. Durante a partida, use Ⅱ para abrir o menu.</div>'+button('academy','Repetir tutorial','btn hot')+button('credits','Créditos')]
 panel('settings','Configurações','<section class="page58">'+banner58('PREFERÊNCIAS • AIRA 6.8.3 SINAL DIRETO',['Imagem e tela','Áudio','Controles','Ajuda'][tab],'As alterações são salvas automaticamente.')+tabs58('settings',['Vídeo','Som','Controles','Ajuda'])+groups[tab]+'</section>')
}

const pages={airaTV:tvLobby,story:storyMenu,club,extras,center,identity,editor,jukebox,chest,profile:account,settings:options,heroes,modes,missions,shop,news,wardrobe,pass,network:networkMenu,friends:friendsMenu}
let binding=''
document.addEventListener('input',e=>{
 const key=e.target.dataset.set
 if(!key)return
 settings[key]=['quality','lang','visualXunk'].includes(key)?e.target.value:+e.target.value
 if(e.target.type==='range')e.target.nextElementSibling.value=settings[key]
 A.save('options',settings)
 if(key==='visualXunk'){
  portraitCache.clear()
  if(!activeGame)home()
  toast('Visual dos Xunks • '+settings.visualXunk+(activeGame?' • A partir da próxima partida':''))
 }
})
async function change(action,v){
 A.change(profile,action,v);A.save('profile',profile);syncPartyMember()
 home()
 if(action==='select')closePanel()
 else if(page==='training')training()
 else pages[page]?.()
 if(['kit','sortepPack','deal','gift'].includes(action))toast(action==='gift'?'Presente diário resgatado!':(action==='kit'||action==='sortepPack')?'Pacote adquirido!':'Skin adquirida!')
 // Somente compras possuem uma chave de item textual. O passe usa um índice numérico.
 if(action==='buy')toast('Adquirido • '+A.item(v))
 else if(action==='claim'||action==='pass')toast('Recompensa recebida!')
 else if(action==='premium')toast('Passe premium ativado!')
 else if(action==='name')toast('Nome salvo!')
}
async function click(cmd){
 const [k,...args]=cmd.split(':'),v=args.join(':')
 if(k==='replay652')return replay652.open()
 if(k==='test651')return swapTrial651()
 if(k==='progress65')return progress65()
 if(k==='penPractice')return penalty61.practice()
 if(k==='academy')return academy60.start(true)
 if(k==='filter58'){
   const [name,i]=args
   if(page===name&&Object.hasOwn(filters58,name)){filters58[name]=+i;pages[name]();document.querySelector('.content').scrollTop=0}return
 }
 if(k==='passAll58'||k==='claimAll58'){
   const passMode=k==='passAll58'
   A.roll(profile)
   const ids=passMode?rewardSet58(profile):A.tasks(profile.hero,profile.day.period).filter(ready58).map(t=>t.id)
   for(const id of ids)A.change(profile,passMode?'pass':'claim',id)
   A.save('profile',profile);home();pages[page]();toast(ids.length+' recompensas recebidas!');return
 }
 if(giving57(k,v)||friendsAction57(k,v)||legacyAction(k,v))return
 if(Object.hasOwn(pages,k)&&k!=='chest'){
   if(k==='wardrobe')return pickXunk(v===''?profile.hero:+v)
   if(k==='pass'&&page!=='chest'){const first=Array.from({length:9},(_,i)=>i).find(i=>passReady57(profile,i)>0);passPage=first??Math.min(8,Math.floor(Math.max(0,A.tier(profile)-1)/10))}
   if(k==='heroes'){infoMode57=false;focusId=v!==''&&has('hero:'+Number(v))?Number(v):profile.hero;xunkClass=''}
   if(k==='shop')marketPage=0
   if(k==='story')storyChapter=Math.min(5,Math.floor((profile.chapter||0)/5))
   if(k==='friends'||k==='network')return showNetwork(k)
   return pages[k]()
 }
 switch(k){
 case 'team':if(!room&&inbox25().some(d=>d.kind==='team'))return requestList57();return teamMenu();
 case 'topo':return topoMenu();
 case 'topoplay':return topoSolo();
 case 'toponet':return topoOnline();
 case 'topoclaim':return topoClaim();
 case 'matchsearch':topoMode=false;return searchMatch();
 case 'matchcancel':return cancelMatchSearch();
 case 'chapter':storyChapter=+v;storyMenu();break
 case 'scene':cutscene(+v);break
 case 'reply':cutscene(+v,1);break
 case 'ending':cutscene(29,2);break
 case 'battle':
   if(room?.party)return toast('Saia da equipe para jogar a história');
   if(+v>(profile.chapter||0)||!A.story[+v])return
   online=false;startGame(A.storyGame(profile,+v),0);break
 case 'market':marketPage=+v;shop();document.querySelector('.content').scrollTop=0;break
 case 'gift':case 'kit':case 'sortepPack':case 'deal':return change(k,['kit','sortepPack'].includes(k)?+v:v)
 case 'chest':chestIndex=+v;chest();break
 case 'seal64':case 'roll':
   if(chestBusy||page!=='chest'||chestIndex!==+v)return
   chestBusy=true
   try{
     await change(k==='seal64'?'seal64':'chest',+v)
     const c=profile.chests[+v]
     tone(295,.32,false,c.reward?1280:410+c.stage*43)
   }finally{chestBusy=false}
   break
 case 'credits':openCredits();break
 case 'close':
   if(page==='result'&&room){if(room.party&&!room.lobbyLost){room.resultOpen=false;room.done=false;room.entered=true}else disconnectRoom()}
   if(page==='chest'){pass();document.querySelectorAll('.rewards')[chestIndex%10]?.scrollIntoView({block:'nearest'});return}
   binding=''
   if(activeGame){paused=false;closePanel();return}
   closePanel();home();break
 case 'offline':if(room?.party){toast('Saia da equipe primeiro');break}online=false;profile=local;home();break
 case 'xunkClass':if(v&&!Object.hasOwn(A.classes,v))return;xunkClass=v;heroes();break
 case 'collection57':infoMode57=false;return heroes()
 case 'bio57':infoMode57=true;return heroes()
 case 'focus':if(!has('hero:'+v))return previewShop56(+v);focusId=+v;if(xunkClass&&A.heroes[focusId].role!==xunkClass)xunkClass='';heroes();break
 case 'cycle':{
   let list=A.heroes.filter(h=>has('hero:'+h.id)),i=list.findIndex(h=>h.id===profile.hero)
   if(list.length===1){focusId=0;return heroes()}
   return change('select',list[(i+Number(v)+list.length)%list.length].id)
 }
 case 'ruins':ruinMenu();break
 case 'eventSelect':if(room?.party)return toast('Escolha o modo pelo menu da equipe');mode=16;map=12;ranked=false;closePanel();home();if(v==='net')return showNetwork('network');online=false;return launchOffline()
 case 'ruinVault':return ruinVault()
 case 'ruinSeal64':case 'ruinRoll':
   if(page!=='ruinVault'||chestBusy)return
   chestBusy=true
   try{A.openRuinChest(profile,k==='ruinSeal64');A.save('profile',profile);home();ruinVault(true);tone(330,.2,false,profile.ruinChest.reward?1200:570)}
   finally{chestBusy=false}
   break
 case 'modeGroup':modeGroup=v;return modes();
 case 'rankMode':return selectRanked(true);
 case 'mode':if(room?.party&&!room.host)return toast('Somente o líder escolhe o modo');if(room?.party&&room.members.length>(+v===17?5:A.capacity(+v)))return toast('Modo sem vagas suficientes');ranked=false;mode=+v;map=mode===16?12:0;syncPartyMode();closePanel();home();break
 case 'map':return toast('Arena escolhida exclusivamente pela roleta');
 case 'won':{
   const item=A.looksAll.find(l=>l.key===v)
   closetId=item.id;lookId=item.i;wardrobe();break
 }
 case 'look':lookId=+v;wardrobe();break
 case 'patamares':passPage=+v;pass();document.querySelector('.content').scrollTop=0;break
 case 'play':if(room?.party&&room.entered&&!room.live)return networkAction('ready');if(online)return searchMatch();launchOffline();break
 case 'try':return playTrial651(focusId,profile.skins[focusId]||0,map)
 case 'pause':if(activeGame?.winner===null)pauseGame();break
 case 'exit':return leaveGame()
 case 'again':if(page==='result'&&topoReplay)return topoSolo();closePanel();return click('play')
 case 'rename':return change('name',el('nickname').value)
 case 'key':binding=v;toast('Pressione uma letra ou número');break
 case 'full':if(window.chrome?.webview){window.chrome.webview.postMessage('fullscreen');return}if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();options();break
 case 'passReward':return change('pass',+v)
 case 'select':return change(k,+v)
 case 'buy':case 'claim':case 'premium':case 'equip':return change(k,v)
 default:if(expansionAction(k,v))return;return extraAction(k,v)
 }
}
document.addEventListener('click',ev=>{
 const cmd=ev.target.closest('[data-do]')?.dataset.do
 if(!cmd)return
 tone(550,.089,false,800)
 click(cmd).catch(e=>toast(e.message))
})

window.dispatchEvent(new Event('airaMenusReady'))

const showsTV=[
 ['AIRA TOON','A Oficina que Acordou','T1 • EP 03','AIRA-TOON-T01E03','AIRA-TOON-T01E03-Capa'],
 ['AIRA TOON','A Última Ilha','T1 • EP 02','AIRA-TOON-T01E02-A-Ultima-Ilha','AIRA-TOON-T01E02-Capa'],
 ['AIRA TOON','O Dia em que o Gol Fugiu','T1 • EP 01','AIRA-TOON-T01E01-5-VOZES','AIRA-TOON-T01E01-Capa'],
 ['AIRA TALK','Sinal Direto','EP 02','AIRA-TALK-02','AIRA-TALK-02-Capa'],
 ['AIRA TALK','Sinal Aberto','EP 01','AIRA-Talk-01-Sinal-Aberto','AIRA-Talk-01-Capa']
]
function tvLobby(){
 panel('airaTV','AIRA TV','<section id="tvBox"><div class="tvScreen"><video controls playsinline preload="none" aria-label="Reprodutor AIRA TV"></video><button class="tvGo"></button><p class="tvErr" hidden>Vídeo indisponível. Extraia a pasta completa do jogo e confira a pasta game/tv.</p></div><aside>'+['AIRA TOON','AIRA TALK'].map(channel=>'<h3>'+channel+'</h3>'+showsTV.map(([type,title,ep,file,cover],i)=>type===channel?'<button data-tv="'+i+'"><img src="tv/'+cover+'.jpg" alt=""><span><small>'+ep+'</small>'+title+'</span></button>':'').join('')).join('')+'</aside></section>')
 const box=el('tvBox'),v=box.querySelector('video'),go=box.querySelector('.tvGo'),err=box.querySelector('.tvErr')
 const key='aira-tv:'+ (profile.accountId||profile.playerId||profile.name)
 let id=-1,seek=0,prev=0
 function save(){if(id<0||!v.currentTime)return
  try{localStorage.setItem(key+':'+id,v.ended||v.duration-v.currentTime<3?'0':String(v.currentTime))}catch{}}
 function choose(i){
  if(i===id)return
  save();v.pause();id=i;seek=0;prev=0
  const [type,title,ep,file,cover]=showsTV[i]
  v.poster='tv/'+cover+'.jpg';v.src=(window.AIRA_MEDIA_URL||'tv/')+file+'.mp4';v.setAttribute('aria-label',type+' • '+title)
  try{seek=Number(localStorage.getItem(key+':'+i))||0}catch{}
  v.load();go.hidden=false;err.hidden=true
  go.textContent=seek>3?'▶ Continuar em '+Math.floor(seek/60)+':'+String(Math.floor(seek%60)).padStart(2,'0'):'▶ Assistir'
  box.querySelectorAll('[data-tv]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.tv===i)))
 }
 v.onloadedmetadata=()=>{if(seek>3&&seek<v.duration-3)v.currentTime=seek;seek=0}
 v.onplaying=()=>{go.hidden=true;err.hidden=true}
 v.onended=()=>{save();go.textContent='▶ Rever';go.hidden=false}
 v.ontimeupdate=()=>{if(Math.abs(v.currentTime-prev)>3){save();prev=v.currentTime}}
 v.onerror=()=>{err.hidden=false;go.hidden=true}
 go.onclick=()=>v.play().catch(e=>{if(e.name!=='AbortError')err.hidden=false})
 box.querySelectorAll('[data-tv]').forEach(b=>b.onclick=()=>choose(+b.dataset.tv))
 choose(0)
 const cleanup=new MutationObserver(()=>{if(!box.isConnected||el('modal').hidden){cleanup.disconnect();save();v.pause();v.removeAttribute('src');v.load()}})
 cleanup.observe(el('modal'),{childList:true,attributes:true,attributeFilter:['hidden']})
}