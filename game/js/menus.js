'use strict'
const el=id=>document.getElementById(id)
const defaults={music:19,sfx:52,quality:'Alta',res:1920,sensitivity:1,keys:{up:'W',left:'A',down:'S',right:'D',special:'E',mood:'F',form:'Q'},lang:'pt-BR'}
let settings=A.load('options',defaults),local=A.roll(A.load('profile',A.profile())),profile=local,online=false,mode=2,map=0,page='',focusId=profile.hero,activeGame=null,myId=0,paused=false,toastTimer
A.ensureIdentity(local);A.save('profile',local)
if(!settings.keys.wake)settings.keys.wake=[...'BVNMLKJH'].find(v=>!Object.values(settings.keys).includes(v))
for(const [cmd,key] of [['gear','G'],['ultra','X']])if(!settings.keys[cmd])settings.keys[cmd]=[...key+'VXCGHTZY'].find(v=>!Object.values(settings.keys).includes(v))
if(!settings.keys.pass)settings.keys.pass=[...'RTYUIOPG'].find(k=>!Object.values(settings.keys).includes(k))
if(!settings.keys.form){
 const collision=Object.keys(settings.keys).find(k=>settings.keys[k]==='Q')
 if(collision)settings.keys[collision]=[...'EFRTYUIOPG'].find(k=>!Object.values(settings.keys).includes(k))
 settings.keys.form='Q'
}
const has=key=>profile.items.includes(key)
function toast(msg){clearTimeout(toastTimer);el('toast').textContent=msg;el('toast').className='visible';toastTimer=setTimeout(()=>el('toast').className='',3300)}
function button(action,label,cls='btn',disabled=false){return '<button data-do="'+action+'" class="'+cls+'" '+(disabled?'disabled':'')+'>'+label+'</button>'}

function art(id,skin=0){
 if(!skin&&id===8)return '<img class="jone" draggable="false" src="assets/characters/ktrak.png" alt="Ktrak Calzsan">'
 if(!skin&&A.heroes[id]?.origin)return '<img class="snOriginal" draggable="false" src="assets/convidados/'+A.snImages[id-27]+'.png" alt="'+A.heroes[id].name+'">'
 if(id===11&&!skin)return '<img class="jone" draggable="false" src="assets/characters/laranja.png" alt="Laranja Player">'
 if(id===7&&!skin)return '<img class="jone" draggable="false" src="assets/characters/jone.png" alt="Jone Pikes">'
 return id===0&&!skin?'<img draggable="false" src="assets/characters/finn.png" alt="Finn">':'<canvas data-art="'+id+'" data-skin="'+skin+'"></canvas>'
}
const portraitObserver56=new IntersectionObserver(entries=>{
 for(const {target:c,isIntersecting} of entries)if(isIntersecting&&c.isConnected&&c.hasAttribute('data-art')){
   portraitObserver56.unobserve(c);portrait(c,+c.dataset.art,+c.dataset.skin);c.removeAttribute('data-art')
 }
},{rootMargin:'110px'})
function paint(){
 portraitObserver56.disconnect()
 document.querySelectorAll('canvas[data-art]').forEach(c=>{
   if(c.closest('.owned56 .lineup,.shelves,.sortepPackGrid'))return portraitObserver56.observe(c)
   if(+c.dataset.art===11&&+c.dataset.skin===9&&c.closest('.hero,.partyMate'))turntable(c,11,9);else portrait(c,+c.dataset.art,+c.dataset.skin)
   c.removeAttribute('data-art')
 })
}
function home(){
 A.roll(profile)
 const p=profile,h=A.heroes[p.hero],m=A.mode(mode)
 const avatar=p.avatar==='fox'?'':icon(p.avatar)
 const ready=A.tasks(p.hero,p.day.period).filter(t=>p[t.scope][t.key]>=t.goal&&!p[t.scope].claims.includes(t.id)).length
 function amount(id,n){return button('shop',icon(id)+'<span>'+n.toLocaleString('pt-BR')+'</span><b>+</b>','money rim '+(id==='gem'?'vandais':''))}
 el('home').innerHTML=button('profile','<span class="avatar '+p.avatar+'">'+avatar+'</span><span class="rank">'+A.level(p)+'</span><div><span class="thick">'+p.name+'</span><small>'+icon('trophy')+p.trophies+' <span class="badgeTitle">'+profileBadge(p)+'</span></small></div>','profile rim banner'+p.banner+' frame'+p.frame)+
 '<div class="title">Ruelflav<b>Aira</b></div><div class="wallet">'+amount('coin',p.coins)+amount('gem',p.gems)+'<button aria-label="Configurações" class="square" data-do="settings">'+icon('gear')+'</button></div>'+
 '<div class="nav">'+[['heroes','Xunks'],['pass','Passe Aira'],['missions','Missões'],['wardrobe','Vestiário'],['shop','Loja']].map(([id,label])=>button(id,icon(id)+label+(id==='missions'&&ready?'<span class="badge">'+ready+'</span>':id==='shop'&&p.giftDay!==p.day.period?'<span class="badge">1</span>':''),'tile')).join('')+'</div>'+
 button('heroes',art(p.hero,p.skins[p.hero]),'hero')+partyMarkup()+
 '<div class="social">'+button('news','<span class="square">'+icon('news')+'</span>Notícias'+(A.balanceUnread()?'<span class="balance-badge">NOVO</span>':''),'small')+button('friends','<span class="square">'+icon('friends')+'</span>Amigos','small')+button('team','<span class="square">+</span>Equipe','small')+button('donations','<span class="square">🎁</span>Doações','small')+'</div>'+
 '<div class="pick"><button aria-label="Anterior" data-do="cycle:-1" class="arrow prev">'+icon('next')+'</button>'+button('heroes',h.name+'<span style="color:'+A.colors[h.rarity]+'">'+A.rarities[h.rarity]+'</span>',(h.name.length>9)?'name long':'name')+'<button aria-label="Próximo" data-do="cycle:1" class="arrow">'+icon('next')+'</button></div>'+
 button('modes',icon(ranked?'trophy':m.icon)+'<div>'+(ranked?'Ranqueada':m.name)+'<small>'+(ranked?'Modo e arena por sorteio':'Arena aleatória')+'</small></div>'+icon('next'),'mode')+
 '<div class="connection">'+button('offline','Offline',online?'':'on')+button('network','Online',online?'on':'')+'</div>'+
 carousel56()+button('play',icon('play')+(room?.party&&room.entered?(room.members.find(m=>m.id===room.me)?.ready?'Cancelar pronto':'Pronto'):(ranked?'Ranqueada':'Jogar')),'play'+(ranked?' competitive':''))
 el('home').classList.toggle('group56',!!(room?.party&&room.entered&&!room.live));paint()
}
function panel(id,title,html,close=true,footer=""){
 if(page!==id)el('toast').className=''
 let y=page===id?document.querySelector('.content')?.scrollTop||0:0
 page=id;el('modal').hidden=false
 el('modal').innerHTML='<div role="dialog" aria-label="'+title+'" class="panel rim"><header><h1>'+title+'</h1><div class="funds">'+(activeGame?'':icon('coin')+profile.coins+icon('gem')+profile.gems)+'</div>'+(close?button('close','×','close rim'):'')+'</header><div class="content">'+html+'</div>'+footer+'</div>'
 document.querySelector('.content').scrollTop=y;paint()
}
function closePanel(){el('toast').className='';page='';el('modal').hidden=true;el('modal').innerHTML=''}
const grid=a=>'<div class="grid">'+a.join('')+'</div>'
const active=(ok,c='card')=>c+(ok?' active':'')
const progress=(n,max)=>'<progress value="'+(n||0)+'" max="'+max+'"></progress>'
function xunkPortrait(id,skin){
 if(!skin&&id===8)return '<img class="reference" src="assets/characters/ktrak.png" alt="'+A.heroes[id].name+'">'
 return art(id,skin)
}
let xunkClass="";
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
 const display='<div class="xunkOverview"><div class="preview">'+xunkPortrait(h.id,skin)+'</div><div><small style="color:'+A.colors[h.rarity]+'">'+A.rarities[h.rarity]+' • '+h.role+'</small><h2>'+h.name+'</h2>'+(h.origin?'<span class="sortepBadge large">PERSONAGEM DE SORTEP NIAK</span>':'')+'<p class="xunkClassHint">'+A.classes[h.role]+'</p><p>'+h.bio+'</p><small>♥ '+h.hp+' PV • '+h.speed+' m/s</small></div></div>'
 const forms=A.forms[h.id]
 const specs='<div class="move"><h3>'+h.attack+'</h3><p>'+A.basicInfo[h.id]+'</p>'+(forms?'<b>'+settings.keys.form+' • Alternar modo</b>'+forms.map(f=>'<p><strong style="color:'+f.color+'">'+f.name+' ('+f.damage+')</strong> '+f.info+'</p>').join(''):'<small>Dano '+h.count+' × '+h.damage+' • Alcance '+h.range+' m</small>')+'</div>'+
 '<div class="move signature"><h3>Super • '+h.superName+'</h3><p>'+A.superInfo[h.id]+'</p><small>'+settings.keys.special+' • 7 ataques básicos certeiros</small></div><div class="move"><b>'+settings.keys.wake+' • Gange • '+A.wakes[h.id][0]+'</b><p>12 acertos • '+A.wakes[h.id][1]+'</p>'+button('buy:gange:'+h.id,has('gange:'+h.id)?'Gange adquirida':'Comprar Gange • 6.000 ouro','btn hot',!own||has('gange:'+h.id)||p.coins<6000)+'</div>'
 const actions='<div class="actions">'+button('try','Treinar')+button('select:'+h.id,equipped?'Em uso':'Selecionar','btn hot',equipped)+'</div>'
 const skins=button('wardrobe:'+h.id,icon('wardrobe')+' Ver skins','btn seeLooks')
 const left=document.querySelector('.owned56 .lineup')?.scrollTop||0
 panel('heroes','Meus Xunks  •  '+collected+' / '+total,'<div class="xunks owned56"><div class="shelf56">'+classFilters+'<div class="lineup">'+lineup+'</div>'+button('store56','Conhecer Xunks na loja  ›','btn')+'</div><div class="xunkInfo"><div class="quick56">'+actions+'<div class="picks">'+skins+button('build:'+h.id,'Evolução • Nv. '+A.train(profile,h.id).level,'btn')+'</div></div><div class="info56">'+display+'<div class="gear56"><b>'+settings.keys.gear+' • '+A.gear56[h.id][0]+'  /  16 s</b><p>'+A.gear56[h.id][1]+'</p></div>'+specs+'</div></div></div>')
 const list=document.querySelector('.owned56 .lineup')
 list.scrollTop=left
 const sel=list.querySelector('.active')
 if(sel){const b=sel.getBoundingClientRect(),l=list.getBoundingClientRect();if(b.bottom>l.bottom||b.top<l.top)sel.scrollIntoView({block:'nearest'})}
}
let modeGroup="";
function modes(){return modes54()}
function missions(){
 A.roll(profile)
 panel('missions','Missões','<h3>5 missões diárias • Renovação à meia-noite de Brasília</h3>'+A.tasks(profile.hero,profile.day.period).map(t=>{
   let scope=profile[t.scope],n=scope[t.key]||0,done=scope.claims.includes(t.id)
   return '<div class="row"><div><small>'+t.type+'  •  '+t.coins+' moedas + 50 XP'+'</small><h3>'+t.name+'</h3>'+progress(n,t.goal)+'</div>'+Math.min(n,t.goal)+' / '+t.goal+button('claim:'+t.id,done?'Recebido':'Resgatar','btn hot',done||n<t.goal)+'</div>'
 }).join(''))
}
let chestIndex=0,chestBusy=false
function chestArt(stage,open=false){
 const c=['#2699eb','#147afb','#26cebc','#2ec575','#884cff','#b645fc','#ff4984','#ff7426','#ffbc20','#ffee66'][stage-1]
 return '<svg class="rvm '+(open?'unlocked':'')+'" viewBox="0 0 240 192" fill="'+c+'" stroke="#0b1336" stroke-width="6" stroke-linejoin="round" aria-label="Baú RVM">'+
 '<ellipse fill="#06112c" opacity=".45" stroke="none" cx="120" cy="171" rx="102" ry="14"/>'+
 '<g class="lid"><path d="M20 93V66Q20 33 52 33H188Q220 33 220 66V93Z"/><path fill="#fff" opacity=".35" stroke="none" d="M24 62Q32 36 53 36H187Q204 36 210 53H48Z"/><path fill="url(#gold)" d="M39 87V56Q39 42 49 32H74Q61 45 61 63V87ZM179 87V63Q179 45 166 32H191Q201 42 201 56V87Z"/></g>'+
 '<path d="M23 88H217L212 153Q210 167 194 167H46Q30 167 28 153Z"/><path fill="#141353" opacity=".33" stroke="none" d="M31 103H210L208 144H35Z"/>'+
 '<path fill="url(#gold)" d="M15 80H225V102H206V144H215V158L204 168H178V144H184V102H56V144H62V168H36L25 158V144H34V102H15Z"/>'+
 '<path fill="#ffea75" d="M84 75H156L162 82V124L151 135H89L78 124V82Z"/><rect x="86" y="84" width="68" height="40" rx="6" fill="#201950" stroke="#dc7c16" stroke-width="3"/>'+
 '<text x="120" y="117" text-anchor="middle" style="font:28px Lucky" fill="#ffe550" stroke="none">RVM</text></svg>'
}
function chest(){
 const c=profile.chests[chestIndex]||{stage:1},done=!!c.reward
 const reward=c.reward||A.chestReward(c.stage)
 const meter=Array.from({length:10},(_,i)=>'<i class="'+(i<c.stage?'lit':'')+'"></i>').join('')
 panel('chest','Baú RVM • Patamar '+(chestIndex+1),'<div class="vault"><h2>'+(done?'Recompensa recebida!':'Estágio '+c.stage+' de 10')+'</h2><div class="stages">'+meter+'</div>'+
 button('roll:'+chestIndex,chestArt(c.stage,done),'bigChest',done)+
 '<div class="prize">'+icon('coin')+reward.coins+' moedas '+icon('gem')+reward.gems+' Vandais • '+reward.xp+' XP</div>'+skinPrize(reward.skin)+
 (done?button('pass','Voltar ao passe','btn hot'):'<p>'+(c.stage===10?'O prêmio máximo é seu. Clique para abrir!':'Clique no baú • 78% de chance de melhorar, 22% de abrir agora. Pode vir uma skin!')+'</p>'+button('roll:'+chestIndex,c.stage===10?'Abrir baú':'Tentar a sorte','btn hot'))+'</div>')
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
 const pages=Array.from({length:9},(_,i)=>button('patamares:'+i,(i*10+1)+'–'+(i*10+10),active(i===passPage,'tab'))).join('')
 panel('pass','Passe Aira',ruinChestButton()+'<div class="row seasonBanner"><div><small>TEMPORADA '+n+' • Restam <span id="seasonClock">'+clockText()+'</span></small><div class="seasonEnds">Fim em '+new Date(A.calendar().end).toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'})+' às 00h de Brasília • Ciclo de 30 dias</div><h2>'+(n===1?'Primeiras impressões':'Céus de Aira')+'</h2>Patamar '+tier+' / 90 • '+(tier===90?'Completo':p.passXP%900+' / 900 XP')+progress(tier===90?900:p.passXP%900,900)+'</div>'+button('premium',p.premium?'Premium ativo':icon('gem')+' Premium • 5.900 Vandais','btn hot',p.premium)+'</div><small>Ganhe um baú RVM a cada 900 XP. Os baús dão XP, moedas, Vandais e uma chance de skin. O Premium vale por esta temporada.</small><div class="ranges">'+pages+'</div>'+rows)
}
function account(){
 const p=profile,a=p.all
 panel('profile','Perfil','<div class="row"><b>ID permanente: '+p.accountId+'</b></div>'+button('identity','Títulos e personalização')+'<div class="row"><input id="nickname" maxlength="16" value="'+p.name+'">'+button('rename','Salvar nome')+'<div>Nível '+A.level(p)+' • '+p.xp+' XP'+progress(p.xp%300,300)+'</div></div>'+
 '<div class="row">'+[p.trophies+' troféus',(a.games||0)+' partidas',(a.wins||0)+' vitórias',(a.kills||0)+' eliminações'].join(' • ')+'</div><h2>Coleção</h2><div class="tabs">'+[...p.items,'effect:0'].filter(k=>/^(effect|emote|avatar):/.test(k)).map(k=>{
 const [type,n]=k.split(':');return button('equip:'+k,icon(A.labels[n]?n:'bolt')+(k==='effect:0'?'Impacto padrão':A.item(k)),active(String(p[type])===n,'btn'))
 }).join('')+'</div><h2>Conquistas • '+A.medals.filter(([,key,n])=>a[key]>=n).length+' / '+A.medals.length+'</h2>'+grid(A.medals.map(([name,key,goal])=>'<div class="card">'+icon('trophy')+(a[key]>=goal?'✓ ':'')+name+' • '+Math.min(a[key]||0,goal)+' / '+goal+progress(a[key]||0,goal)+'</div>'))+'<h2>Histórico recente</h2>'+(p.log.map(r=>'<div class="row"><h3>'+r.result+'</h3>'+r.mode+' • '+r.map+' • '+(A.heroes[r.hero]?.name||'Xunk da versão 2.0')+' • '+r.kills+' abates</div>').join('')||'<small>Conclua sua primeira partida.</small>'))
}
function options(){
 function range(key,label,max=100,min=0,step=1){return '<label class="line">'+label+' <input data-set="'+key+'" type="range" min="'+min+'" step="'+step+'" max="'+max+'" value="'+settings[key]+'"><output>'+settings[key]+'</output></label>'}
 function select(key,label,opts){return '<label>'+label+' <select data-set="'+key+'">'+opts.map(v=>'<option '+(v===settings[key]?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'}
 panel('settings','Configurações','<div class="row">'+range('music','Música')+range('sfx','Efeitos')+'</div><div class="row">'+select('res','Resolução máxima (px)',[960,1280,1920,2560,3840])+select('quality','Qualidade',['Alta','Baixa'])+button('full',(window.nativeFull||document.fullscreenElement)?'Sair da tela cheia':'Tela cheia')+'</div><div class="row">'+range('sensitivity','Sensibilidade da mira',2,.3,.1)+select('lang','Idioma',['pt-BR'])+'</div><h2>Controles</h2><p>Segure o botão esquerdo para mirar e solte para atacar. Botão direito: ataque rápido no inimigo visível mais próximo. Use '+settings.keys.pass+' para passar. Shift esquiva. Use '+settings.keys.wake+' após 12 ataques certeiros para melhorar o próximo Super. Cada ataque básico que causar dano soma um acerto. O Super carrega com 7. Durante a partida, use o botão Ⅱ para abrir o menu. Clique abaixo e pressione a nova tecla.</p><div class="tabs">'+Object.entries(settings.keys).map(([k,v],i)=>button('key:'+k,['Cima','Esquerda','Baixo','Direita','Super','Emote','Modo de luta','Passe','Acessório','ULTRAFIX','Gange'][i]+' • '+v)).join('')+'</div>'+button('models56',settings.models56?'Crossovers • Modelos 3D':'Crossovers • Artes originais')+button('jukebox','Rádio Aira')+button('credits','Créditos • SORTEP NIAK'))
}

const pages={story:storyMenu,club,extras,center,identity,editor,jukebox,chest,profile:account,settings:options,heroes,modes,missions,shop,news,wardrobe,pass,network:networkMenu,friends:friendsMenu}
let binding=''
document.addEventListener('input',e=>{
 const key=e.target.dataset.set
 if(!key)return
 settings[key]=['quality','lang'].includes(key)?e.target.value:+e.target.value
 if(e.target.type==='range')e.target.nextElementSibling.value=settings[key]
 A.save('options',settings)
})
async function change(action,v){
 A.change(profile,action,v);A.save('profile',profile);syncPartyMember()
 home()
 if(action==='select')closePanel()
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
 if(legacyAction(k,v))return
 if(Object.hasOwn(pages,k)&&k!=='chest'){
   if(k==='wardrobe')return pickXunk(v===''?profile.hero:+v)
   if(k==='pass'&&page!=='chest')passPage=Math.min(8,Math.floor(Math.max(0,A.tier(profile)-1)/10))
   if(k==='heroes'){focusId=profile.hero;xunkClass=''}
   if(k==='shop')marketPage=0
   if(k==='story')storyChapter=Math.min(5,Math.floor((profile.chapter||0)/5))
   if(k==='friends'||k==='network')return showNetwork(k)
   return pages[k]()
 }
 switch(k){
 case 'team':return teamMenu();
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
 case 'roll':
   if(chestBusy||page!=='chest'||chestIndex!==+v)return
   chestBusy=true
   try{
     await change('chest',+v)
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
 case 'focus':if(!has('hero:'+v))return previewShop56(+v);focusId=+v;if(xunkClass&&A.heroes[focusId].role!==xunkClass)xunkClass='';heroes();break
 case 'cycle':{
   let list=A.heroes.filter(h=>has('hero:'+h.id)),i=list.findIndex(h=>h.id===profile.hero)
   if(list.length===1){focusId=0;return heroes()}
   return change('select',list[(i+Number(v)+list.length)%list.length].id)
 }
 case 'ruins':ruinMenu();break
 case 'eventSelect':if(room?.party)return toast('Escolha o modo pelo menu da equipe');mode=16;map=12;ranked=false;closePanel();home();if(v==='net')return showNetwork('network');online=false;return launchOffline()
 case 'ruinVault':return ruinVault()
 case 'ruinRoll':
   if(page!=='ruinVault'||chestBusy)return
   chestBusy=true
   try{A.openRuinChest(profile);A.save('profile',profile);home();ruinVault(true);tone(330,.2,false,profile.ruinChest.reward?1200:570)}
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
 case 'try':if(!A.canSeeXunk(profile,focusId))return toast('Desbloqueie o Xunk primeiro');if(room?.party)return toast('Saia da equipe para treinar');startGame(A.create(3,map,[A.member(profile,focusId)],true),0);break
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
