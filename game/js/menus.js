'use strict'
const el=id=>document.getElementById(id)
// Controls have one unique binding per action, with a migration for old saves.
// Mouse tokens are also accepted by the synthetic mobile action events.
const controlDefaults709=Object.freeze({up:'W',left:'A',down:'S',right:'D',aimAttack:'MOUSE1',quickAttack:'MOUSE2',dodge:'SHIFT',special:'E',wake:'B',gear:'G',pass:'R',form:'Q',mood:'F'});
const controlLabels709=Object.freeze({up:'Cima',left:'Esquerda',down:'Baixo',right:'Direita',aimAttack:'Mirar / atacar (soltar)',quickAttack:'Ataque rápido',dodge:'Esquiva / sair da possessão',special:'Super',wake:'Gange',gear:'Acessório',pass:'Passe',form:'Modo de luta',mood:'Emote'});
function keyToken709(key){
 if(key===' ')return 'SPACE';
 const t=typeof key==='string'?key.toUpperCase():'';
 if(t==='SPACEBAR')return 'SPACE';
 return /^(?:[A-Z0-9]|SHIFT|SPACE|MOUSE[1-5])$/.test(t)?t:'';
}
function mouseToken709(button){return ['MOUSE1','MOUSE3','MOUSE2','MOUSE4','MOUSE5'][button]||'';}
function keyLabel709(key,long=false){
 const k=keyToken709(key);
 return ({MOUSE1:long?'Mouse esquerdo (M1)':'M1',MOUSE2:long?'Mouse direito (M2)':'M2',MOUSE3:long?'Mouse central (M3)':'M3',MOUSE4:long?'Mouse lateral (M4)':'M4',MOUSE5:long?'Mouse lateral (M5)':'M5',SHIFT:'Shift',SPACE:'Espaço'})[k]||k;
}
function normalizeKeys709(raw){
 const map={},used=new Set(),actions=Object.keys(controlDefaults709);
 // Preserve all distinct valid existing custom bindings before filling gaps.
 for(const a of actions){const k=keyToken709(raw?.[a]);if(k&&!used.has(k)){map[a]=k;used.add(k);}}
 const reserve=[...Object.values(controlDefaults709),...'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789','SHIFT','SPACE','MOUSE1','MOUSE2','MOUSE3','MOUSE4','MOUSE5'];
 for(const a of actions)if(!map[a]){const k=!used.has(controlDefaults709[a])?controlDefaults709[a]:reserve.find(k=>!used.has(k));map[a]=k;used.add(k);}
 return Object.fromEntries(actions.map(a=>[a,map[a]]));
}
function swapControl709(map,action,key){
 const k=keyToken709(key);if(!Object.hasOwn(controlDefaults709,action)||!k)return null;
 const next=normalizeKeys709(map),other=Object.keys(next).find(a=>a!==action&&next[a]===k);
 if(other)next[other]=next[action];next[action]=k;
 return {keys:next,other};
}
const defaults={music:19,sfx:52,quality:'Alta',res:1920,sensitivity:1,keys:{...controlDefaults709},lang:'pt-BR',camera902:'Aérea'};
let settings=A.load('options',defaults),local=A.roll(A.load('profile',A.profile())),profile=local,online=false,mode=2,map=0,page='',focusId=profile.hero,activeGame=null,myId=0,paused=false,toastTimer;
if(local.academy60==null)local.academy60=(local.log?.length||local.trophies||local.xp)?'done':0;
A.ensureIdentity(local);A.save('profile',local);
settings.keys=normalizeKeys709(settings.keys);
if(!['Aérea','Panorâmica','Primeira pessoa'].includes(settings.camera902))settings.camera902='Aérea';
const has=key=>profile.items.includes(key)
function toast(msg){clearTimeout(toastTimer);el('toast').textContent=msg;el('toast').className='visible';toastTimer=setTimeout(()=>el('toast').className='',3300)}
function button(action,label,cls='btn',disabled=false){return '<button data-do="'+action+'" class="'+cls+'" '+(disabled?'disabled':'')+'>'+label+'</button>'}

function art(id,skin=0,evolved=false){
 return '<canvas data-art="'+id+'" data-skin="'+skin+'" '+(evolved?'data-evo701':'')+'></canvas>'
}
// Render visible cards incrementally, never as a burst of WebGL calls.
// Keep the first frame free for the menu itself to appear and remain interactive.
const portraitJobs702=new Set()
let portraitFrame702=0
function schedulePortrait702(){
 if(portraitFrame702||!portraitJobs702.size||document.hidden)return
 portraitFrame702=requestAnimationFrame(()=>{
   portraitFrame702=requestAnimationFrame(drainPortrait702)
 })
}
function queuePortrait702(c){
 if(c?.isConnected&&c.hasAttribute('data-art')){
   portraitJobs702.add(c);schedulePortrait702()
 }
}
function drainPortrait702(){
 portraitFrame702=0
 if(document.hidden)return
 // Draw cache hits cheaply, but at most one new 3D model per frame.
 const started=performance.now()
 for(const c of portraitJobs702){
   portraitJobs702.delete(c)
   if(!c.isConnected||!c.hasAttribute('data-art')||!c.getClientRects().length)continue
   portraitObserver56.unobserve(c)
   const id=+c.dataset.art,skin=+c.dataset.skin,evolved=c.hasAttribute('data-evo701'),illustrated=c.hasAttribute('data-illustrated')
   const hit=illustrated?gallery610.cached(id,skin,evolved):portraitCache.has(portraitKey702(id,skin,evolved))
   ;(illustrated?gallery610.draw:portrait)(c,id,skin);c.removeAttribute('data-art')
   if(!hit||performance.now()-started>5)break
 }
 if(portraitJobs702.size)portraitFrame702=requestAnimationFrame(drainPortrait702)
}
const portraitObserver56=new IntersectionObserver(entries=>{
 for(const {target:c,isIntersecting} of entries){
   if(isIntersecting)queuePortrait702(c);else portraitJobs702.delete(c)
 }
},{rootMargin:'80px'})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedulePortrait702()})
function paint(){
 portraitObserver56.disconnect()
 for(const c of portraitJobs702)if(!c.isConnected||!c.hasAttribute('data-art'))portraitJobs702.delete(c)
 document.querySelectorAll('canvas[data-art]').forEach(c=>{
   if(c.closest('.hero')||+c.dataset.art>=27&&c.closest('.xunkOverview .preview')){turntable(c,+c.dataset.art,+c.dataset.skin);c.removeAttribute('data-art');return}
   if(+c.dataset.art===11&&+c.dataset.skin===9&&c.closest('.partyMate')){turntable(c,11,9,null,c.hasAttribute('data-evo701'));c.removeAttribute('data-art');return}
   portraitObserver56.observe(c)
 })
}
// UI selection is lobby-only. The player ID never changes.
let footballPickPending908=null,footballPickOrigin908='',footballPickBypass908=false;
function footballRoomMember908(){return room?.mode===25&&!room.watch?room.members?.find(m=>m.id===room.me):null;}
function footballPositionCurrent908(){const m=footballRoomMember908();return A.footballSlotValid908(m?.footballSlot908)?m.footballSlot908:A.footballSlotValid908(profile.footballSlot908)?profile.footballSlot908:null;}
function footballAllowed908(i){const m=footballRoomMember908();return A.footballSlotValid908(i)&&(!m||!A.footballTaken908(room.members,m.id,i));}
function footballPositionPage908(origin='lobby'){
 if(activeGame||room?.live||room?.spinning||room?.watch)return;
 if(page!=='footballPosition908'){footballPickOrigin908=origin;const sel=footballPositionCurrent908();footballPickPending908=footballAllowed908(sel)?sel:[8,5,10,7,9,0,1,2,3,4,6].find(footballAllowed908);}
 const m=footballRoomMember908(),teams=m?room.members.filter(q=>q.id<22&&q.id%2===m.id%2&&q.id!==m.id):[];
 const card=i=>{const q=A.footballPositions908[i],taken=teams.find(v=>v.footballSlot908===i),sel=footballPickPending908===i;return button('footballPositionPick908:'+i,'<b style="font-size:1.1em">'+q.code+'</b><small style="display:block;margin:.25em 0">'+q.name+'</small><small>'+(taken?'Ocupado: '+esc25(taken.name):sel?'SELECIONADO':'Livre')+'</small>','btn '+(sel?'hot':'')+(taken?' disabled':''),!!taken);};
 const row=items=>'<div style="display:grid;grid-template-columns:repeat('+items.length+',minmax(0,1fr));gap:.55rem;margin:.55rem 0">'+items.map(card).join('')+'</div>';
 panel('footballPosition908','Escolher posição · Futebol 11x11','<section style="max-width:900px;margin:0 auto"><h2 style="text-align:center">FORMAÇÃO 4–3–3</h2><p>Escolha o seu posto antes da partida. Os bots completam as outras posições; cada vaga do time é única.</p><div style="padding:1rem;background:linear-gradient(90deg,#23693f,#337d48,#23693f);border:2px solid #b9f8c6;border-radius:1rem">'+row([7,8,9])+row([4,5,6])+row([0,1,2,3])+row([10])+'</div><p style="text-align:center">Sua posição: <b>'+A.footballSlotName908(footballPickPending908)+'</b></p><div class="line">'+button('footballPositionDone908','Confirmar posição','btn hot',!footballAllowed908(footballPickPending908))+'</div></section>');
}
function footballPositionAction908(k,v){
 if(k==='footballPosition908'){footballPositionPage908(page==='room'?'room':'lobby');return true;}
 if(k==='footballPositionPick908'){if(page==='footballPosition908'&&footballAllowed908(+v)){footballPickPending908=+v;footballPositionPage908(footballPickOrigin908);}return true;}
 if(k==='footballPositionDone908'){
   if(page!=='footballPosition908'||!footballAllowed908(footballPickPending908))return true;
   const i=footballPickPending908,origin=footballPickOrigin908,m=footballRoomMember908();profile.footballSlot908=i;A.save('profile',profile);
   closePanel();home();
   if(m){if(room.host){m.footballSlot908=i;m.ready=false;publish(room);}else sendPacket(room.uplink,{type:'member',member:{...A.member(profile),footballSlot908:i}});if(origin==='room')roomDetails(room);toast('Posição escolhida: '+A.footballSlotName908(i)+'. Agora confirme Pronto.');}
   else if(origin==='play'||origin==='matchsearch'){footballPickBypass908=true;click(origin);}
   else toast('Posição escolhida: '+A.footballSlotName908(i));
   return true;
 }
 if(footballPickBypass908){footballPickBypass908=false;return false;}
 if((k==='play'||k==='ready'||k==='matchsearch')&&(room?.mode??mode)===25&&!activeGame&&!room?.watch&&!footballRoomMember908()?.ready&&!A.footballSlotValid908(profile.footballSlot908)){footballPositionPage908(k==='ready'?'room':k);return true;}
 return false;
}
function footballRoleLobbyButton908(){if((room?.mode??mode)!==25||room?.watch)return '';return button('footballPosition908','POSIÇÃO: '+A.footballSlotName908(footballPositionCurrent908()),'btn hot').replace('<button','<button style="position:absolute;left:var(--gap);bottom:16.4vh;width:22vw;height:4.5vh;font-size:clamp(10px,1.55vh,14px);z-index:3"');}

function home(){
 rotationLobbyMode916();
 A.roll(profile)
 const p=profile,h=A.heroes[p.hero],m=A.mode(mode)
 const avatar=p.avatar==='fox'?'':icon(p.avatar)
 const countPass=passReady57(p),ready=A.tasks(p.hero,p.day.period).filter(t=>p[t.scope][t.key]>=t.goal&&!p[t.scope].claims.includes(t.id)).length
 function amount(id,n){return button('shop',sigil62(id)+'<span>'+n.toLocaleString('pt-BR')+'</span><b>+</b>','money rim '+(id==='gem'?'vandais':''))}
 // Keep the animated character when only lobby counters, cards or party status change.
 const previousLobby=el('spinLobby57'),rigKey=turntableKey702(p.hero,p.skins[p.hero]||0,A.evolved(p,p.hero))
 el('home').innerHTML=button('profile','<span class="avatar '+p.avatar+'">'+avatar+'</span><span class="rank">'+A.level(p)+'</span><div><span class="thick">'+p.name+'</span><small>'+icon('trophy')+p.trophies+' <span class="badgeTitle">'+profileBadge(p)+'</span></small></div>','profile rim banner'+p.banner+' frame'+p.frame)+
 '<div class="title">Ruelflav<b>AIRA</b></div><div class="wallet">'+amount('coin',p.coins)+amount('gem',p.gems)+ '<button aria-label="Configurações" class="square" data-do="settings">'+sigil62('gear')+'</button></div>'+
 '<div class="nav">'+[['heroes','Xunks'],['pass','Passe Aira'],['missions','Missões'],['wardrobe','Vestiário'],['shop','Loja']].map(([id,label])=>button(id,sigil62(id)+label+(id==='pass'&&countPass?'<span class="badge">'+countPass+'</span>':id==='missions'&&ready?'<span class="badge">'+ready+'</span>':id==='shop'&&p.giftDay!==p.day.period?'<span class="badge">1</span>':''),'tile')).join('')+'</div>'+
 button('heroes','<canvas id="spinLobby57" title="Arraste para girar • Clique para ver os Xunks" aria-label="'+h.name+'" data-art="'+p.hero+'" data-skin="'+(p.skins[p.hero]||0)+'"></canvas><span class="spinHint57">↔ Arraste para girar</span>','hero')+partyMarkup()+fragmentChestButton702()+
 '<div class="social">'+button('news','<span class="square">'+sigil62('news')+'</span>Notícias'+(A.balanceUnread()?'<span class="balance-badge">NOVO</span>':''),'small')+button('friends','<span class="square">'+sigil62('friends')+'</span>Amigos<span id="requests57" hidden></span>','small')+button('team','<span class="square">'+sigil62('team')+'</span>Equipe<span id="teamCount57" hidden></span>','small')+button('inbox702','<span class="square">'+sigil62('gift')+'</span>Entrada<span id="gift57" class="giftNum57" hidden></span>','small')+'</div>'+
 '<div class="pick"><button aria-label="Anterior" data-do="cycle:-1" class="arrow prev">'+sigil62('next')+'</button>'+button('heroes',h.name+'<span style="color:'+A.colors[h.rarity]+'">'+A.rarities[h.rarity]+'</span>',(h.name.length>9)?'name long':'name')+'<button aria-label="Próximo" data-do="cycle:1" class="arrow">'+sigil62('next')+'</button></div>'+
 button('modes',icon(ranked?'trophy':m.icon)+'<div>'+(room?.ecos?ecosPartyLabel(room):ranked?'Ranqueada':m.name)+'<small>'+(room?.ecos?m.name+' • Arena aleatória':ranked?'Modo e arena por sorteio':mode===16||A.sportsMode(mode)?A.maps[A.sportsMap(mode,12)].name:'Arena aleatória')+rotationLobbyLabel916()+'</small></div>'+sigil62('next'),'mode')+
 footballRoleLobbyButton908()+'<div class="connection">'+button('offline','Offline',online?'':'on')+button('network','Online',online?'on':'')+'</div>'+
 carousel56()+dailyBar701()+button('play',sigil62('play')+(room?.ecos&&!ecosPartyCanReady(room)?'Conferir etapa':room?.party&&room.entered?(room.members.find(m=>m.id===room.me)?.ready?'Cancelar pronto':'Pronto'):(ranked?'Ranqueada':'Jogar')),'play'+(ranked?' competitive':''))
 if(previousLobby?.dataset.rigkey702===rigKey)el('spinLobby57')?.replaceWith(previousLobby)
 el('home').classList.toggle('group56',!!(room?.party&&room.entered&&!room.live));paint();badge57()
}
function panel(id,title,html,close=true,footer=""){
 if(page!==id)el('toast').className=''
 let y=page===id?document.querySelector('.content')?.scrollTop||0:0
 page=id;el('modal').hidden=false
 el('modal').innerHTML='<div role="dialog" aria-label="'+title+'" class="panel rim"><header><h1>'+title+'</h1><div class="funds">'+(activeGame?'':icon('coin')+profile.coins+icon('gem')+profile.gems)+'</div>'+(close?button('close','×','close rim'):'')+'</header><div class="content">'+html+'</div>'+footer+'</div>'
 document.querySelector('.content').scrollTop=y;paint()
 if(id==='chest'||id==='ruinVault'||id==='daily701'){
   try{vault63(!!document.querySelector('.vault .prize'))}catch(err){console.warn(err);document.querySelector('.vault .bigChest').innerHTML=chestArt(+document.querySelector('.vault').dataset.level,!!document.querySelector('.vault .prize'))}
 }
}
function closePanel(){binding='';el('toast').className='';page='';el('modal').hidden=true;el('modal').innerHTML=''}
const grid=a=>'<div class="grid">'+a.join('')+'</div>'
const active=(ok,c='card')=>c+(ok?' active':'')
const progress=(n,max)=>'<progress value="'+(n||0)+'" max="'+max+'"></progress>'
function xunkPortrait(id,skin,evolved=false){
 return gallery610.art(id,skin,null,evolved)
}
let xunkClass="",infoMode57=false;
const xunkSortOptions710=Object.freeze({original:'Ordem original',trophies:'Mais troféus',rarity:'Maior raridade',level:'Maior nível de poder',evolution:'Evoluções primeiro'});
const xunkSortKey710='aira-xunk-sort-710';
function loadXunkSort710(){try{const key=localStorage.getItem(xunkSortKey710);return Object.hasOwn(xunkSortOptions710,key)?key:'original'}catch{return 'original'}}
let xunkSort710=loadXunkSort710();
function saveXunkSort710(key){if(!Object.hasOwn(xunkSortOptions710,key))return false;xunkSort710=key;try{localStorage.setItem(xunkSortKey710,key)}catch{}return true}
const xunkLevel710=(p,id)=>Math.min(11,Math.max(1,Math.floor(Number(p?.training?.[id]?.level)||1)));
const xunkTrophies710=(p,id)=>A.masterClass704(p,id).trophies;
const xunkEvolution710=(p,id)=>A.evolved(p,id)?2:(A.evoEligible(p,id)&&A.evoCount(p,id)===6?1:0);
A.orderXunks710=(heroes,p,sort='original')=>{
 const values={trophies:h=>xunkTrophies710(p,h.id),rarity:h=>h.rarity,level:h=>xunkLevel710(p,h.id),evolution:h=>xunkEvolution710(p,h.id)};
 const value=Object.hasOwn(values,sort)?values[sort]:()=>0;
 return heroes.map((h,i)=>({h,i,value:value(h)})).sort((a,b)=>b.value-a.value||a.i-b.i).map(({h})=>h);
};
function gearCard651(id){
 const [title,description]=A.gear56[id],owned=has('gear:'+id),missing=A.gearPrice-profile.coins
 const price=A.gearPrice.toLocaleString('pt-BR')
 const label=owned?'✓ Acessório adquirido':'Comprar acessório • '+price+' moedas'
 return '<div class="gear56 gear651"><b>'+keyLabel709(settings.keys.gear)+' • '+title+' / 16 s</b><p>'+description+'</p>'+
 button('buy:gear:'+id,label,owned?'btn':'btn hot',owned||!has('hero:'+id)||missing>0)+
 (!owned?'<small>'+(missing>0?'Faltam '+missing.toLocaleString('pt-BR')+' moedas. ':'')+'Uso grátis no treino.</small>':'')+'</div>'
}
let xunkCollectionFilter916='owned',xunkSearch916='',xunkDetailId916=null,xunkPreviewEvolution916=null,xunkPreviewSkin916=null,xunkBack916='heroes';
const xunkFormat916=n=>(Number(n)||0).toLocaleString('pt-BR');
const xunkCanSee916=id=>Number.isInteger(id)&&A.canSeeXunk(profile,id)&&(!A.isSecretHero(id)||A.ownsSecretHero(profile));
const xunkOwned916=id=>has('hero:'+id)&&A.canUseHero(profile,id);
function heroes(){
 const p=profile,all=A.rosterHeroes(p).filter(h=>xunkCanSee916(h.id)),owned=all.filter(h=>has('hero:'+h.id)),total=all.length;
 if(xunkClass&&!all.some(c=>c.role===xunkClass))xunkClass='';
 const filtered=all.filter(c=>(xunkCollectionFilter916==='all'||(xunkCollectionFilter916==='owned'&&has('hero:'+c.id))||(xunkCollectionFilter916==='locked'&&!has('hero:'+c.id)))&&(!xunkClass||c.role===xunkClass));
 const lineup=A.orderXunks710(filtered,p,xunkSort710).map(c=>{
   const id=c.id,unlocked=has('hero:'+id),maintenance=A.isMaintenanceHero(id),n=A.evoCount(p,id),name=esc25(c.name),level=xunkLevel710(p,id);
   return '<button type="button" data-do="focus:'+id+'" data-xunk-search916="'+esc25(c.name+' '+A.rarities[c.rarity]+' '+c.role)+'" class="xunkTile916 '+(!unlocked?'locked916 ':'')+(p.hero===id?'selected916':'')+'" style="--rarity916:'+A.colors[c.rarity]+'" aria-label="'+name+' • '+A.rarities[c.rarity]+' • '+(unlocked?'Poder '+level:'Bloqueado')+'"><div class="xunkTileTop916"><span>'+esc25(A.rarities[c.rarity])+'</span><b>'+(maintenance?'EM MANUTENÇÃO':unlocked?(p.hero===id?'EM USO ✓':'PODER '+level):'🔒 BLOQUEADO')+'</b></div><div class="xunkTileArt916"><img loading="lazy" decoding="async" src="assets/retratos710/'+id+'.webp" alt="" onerror="this.style.visibility=\'hidden\'"></div><div class="xunkTileBottom916"><strong>'+name+'</strong><span>'+esc25(c.role)+'</span><div class="xunkTileStats916">'+(unlocked?'<span>'+icon('trophy')+xunkFormat916(xunkTrophies710(p,id))+'</span><span>'+shard701+n+'/6</span>':'<span>Ver detalhes →</span>')+'</div></div></button>';
 }).join('');
 const unit='<div class="xunkRosterHeader916"><div><small>COLEÇÃO AIRA</small><h2>Encontre seu Xunk</h2><p>Clique em qualquer personagem para abrir sua ficha completa.</p></div><div class="xunkCount916"><strong>'+owned.length+' <small>/ '+total+'</small></strong><span>DESBLOQUEADOS</span>'+progress(owned.length,Math.max(1,total))+'</div></div>';
 const filterLabels={owned:'Meus Xunks',all:'Todos',locked:'Bloqueados'};
 const controls='<div class="xunkRosterControls916"><div class="xunkOwnedTabs916">'+Object.entries(filterLabels).map(([k,l])=>button('collectionFilter916:'+k,l,'xunkPill916'+(xunkCollectionFilter916===k?' isOn916':''))).join('')+'</div><label class="xunkSearch916"><span>⌕</span><input id="xunkFind916" type="search" aria-label="Buscar Xunk" autocomplete="off" placeholder="Buscar nome, classe…" value="'+esc25(xunkSearch916)+'"></label><label class="xunkSort916">Ordenar <select id="xunkSort710" aria-label="Ordenar Xunks">'+Object.entries(xunkSortOptions710).map(([k,l])=>'<option value="'+k+'"'+(xunkSort710===k?' selected':'')+'>'+l+'</option>').join('')+'</select></label>'+button('trios','Trios','xunkPill916')+'</div>';
 const classes='<div class="xunkClassFilters">'+button('xunkClass:','Todas as classes',active(!xunkClass,'classFilter'))+[...new Set(all.map(c=>c.role))].map(c=>button('xunkClass:'+c,c,active(xunkClass===c,'classFilter'))).join('')+'</div>';
 panel('heroes','Meus Xunks','<section class="xunkCollection916">'+unit+controls+classes+'<div class="xunkGrid916">'+lineup+'</div><p id="xunkNone916" hidden>Nenhum Xunk com esses filtros.</p><div class="xunkRosterFooter916">'+button('store56','Conhecer Xunks na loja ›','btn')+'</div></section>');
 const search=el('xunkFind916'),norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 const apply=()=>{xunkSearch916=search.value;const query=norm(xunkSearch916),items=[...document.querySelectorAll('[data-xunk-search916]')];for(const x of items)x.hidden=!norm(x.dataset.xunkSearch916).includes(query);el('xunkNone916').hidden=items.some(x=>!x.hidden)};
 search.oninput=apply;apply();
 el('xunkSort710').onchange=e=>{if(saveXunkSort710(e.target.value)){heroes();el('xunkSort710')?.focus()}};
}
function openXunk916(id,back=page==='store56'||page==='shop'?'store56':'heroes',evo=null){
 if(!xunkCanSee916(id))return toast('Xunk indisponível.');
 focusId=id;xunkDetailId916=id;xunkBack916=back;xunkPreviewEvolution916=evo??A.evolved(profile,id);xunkPreviewSkin916=profile.skins[id]||0;
 xunkDetail916();
}
function xunkDetail916(){
 const id=xunkDetailId916;if(!xunkCanSee916(id)){return heroes();}
 const p=profile,h=A.heroes[id],own=has('hero:'+id),use=xunkOwned916(id),maintenance=A.isMaintenanceHero(id),equipped=p.hero===id;
 const lv=xunkLevel710(p,id),levelNext=lv<11?lv+1:lv,max=lv===11,cost=A.cost(lv),stats=p.training?.[id]||{talent:0,mastery:0},bonus=(3.5*(lv-1)).toLocaleString('pt-BR',{maximumFractionDigits:1}),value=(n,l)=>Math.round(n*(1+.035*(l-1)));
 const evo=A.evoForms[id],eligible=A.evoEligible(p,id),frags=A.evoCount(p,id),evolved=A.evolved(p,id),showEvolution=!!evo&&!!xunkPreviewEvolution916;
 const lookList=A.looks(id),look=lookList.find(l=>l.i===xunkPreviewSkin916)||lookList.find(l=>l.i===0)||lookList[0],skin=look?.i||0,skinOwned=!look?.i||has(look?.key),skinCurrent=(p.skins[id]||0)===skin;
 const heroName=esc25(h.name),title=showEvolution?esc25(evo[0]):'Forma normal',rarity=A.rarities[h.rarity],tint=A.colors[h.rarity],formTint=showEvolution?evo[2]:tint;
 let unlock=maintenance?button('close','Em manutenção','btn',true):A.isRankHero901(id)?button('center','Desbloquear na Ranqueada','btn hot'):h.event611?button('flare611','Ver evento de desbloqueio','btn hot'):h.story?button('story','História • Fase '+h.story,'btn hot'):'';
 if(!own&&!unlock){const offer=A.offers.find(q=>q[0]==='hero:'+id);if(offer){const curr=offer[2]||'coins';unlock=button('buy:hero:'+id,'Desbloquear • '+icon(curr==='gems'?'gem':'coin')+' '+xunkFormat916(offer[1]),'btn hot',(curr==='gems'?p.gems:p.coins)<offer[1])}else unlock=button('store56','Ver na loja','btn hot');}
 const select=use?button('xdSelect916',equipped?'✓ Selecionado':'Selecionar Xunk','btn',equipped):!own?unlock:button('close','Indisponível','btn',true);
 const trial=button('xdTrial916','Treino livre','btn',!canTrial902(id)||!!room&&!privateTrialAllowed651(room));
 const header='<div class="xdHeader916"><div>'+button('xdBack916','‹ Coleção','xunkPill916')+'<small>'+heroName+' · FICHA DO XUNK</small></div><nav class="xdJump916">'+button('xdJump916:power','⚡ Poder','xunkPill916')+button('xdJump916:evolution',shard701+' Evolução','xunkPill916')+button('xdJump916:equipment','◈ Equipamento','xunkPill916')+button('xdJump916:skills','★ Habilidades','xunkPill916')+'</nav><span style="color:'+tint+'">'+esc25(rarity)+' · '+esc25(h.role)+'</span></div>';
 const stage='<aside class="xdStage916 stage57" style="--tone57:'+formTint+'"><div class="xdHeroTop916"><span>'+esc25(rarity)+'</span><b>⚡ PODER '+lv+'</b></div><div class="xdHeroName916"><small>'+esc25(h.role)+'</small><h2>'+heroName+'</h2><strong>'+title+'</strong></div><div class="xdOrbit916"><div class="xdAura916"></div><canvas id="stage57" title="Arraste para girar" aria-label="Modelo 3D de '+heroName+'"></canvas><div class="xdSkinName916" aria-live="polite">'+(skin===0?'Original':esc25(look.name))+(skin&&!skinOwned?' 🔒':'')+'</div><button type="button" data-do="xdSkinStep916:-1" title="Skin anterior" aria-label="Skin anterior" class="xdSkinArrow916 xdSkinPrevious916"'+(lookList.length<2?' disabled':'')+'>‹</button><button type="button" data-do="xdSkinStep916:1" title="Próxima skin" aria-label="Próxima skin" class="xdSkinArrow916 xdSkinNext916"'+(lookList.length<2?' disabled':'')+'>›</button></div><div class="xdFormTabs916">'+button('xdPreview916:normal','Normal','xunkPill916'+(!showEvolution?' isOn916':''))+button('xdPreview916:evolved',shard701+' Evoluído','xunkPill916'+(showEvolution?' isOn916':''),!evo)+'</div><div class="xdFormStatus916">'+(showEvolution?(evolved?'✓ Evolução equipada':frags===6?'Evolução desbloqueada':'PRÉVIA • '+frags+'/6 fragmentos'):(evolved?'Prévia da forma clássica':'Forma equipada'))+'</div><div class="xdActions916">'+trial+select+'</div><div class="xdSkinBar916"><label>Aparência <select id="xdSkin916" aria-label="Skin para visualizar">'+lookList.map(l=>'<option value="'+l.i+'"'+(l.i===skin?' selected':'')+'>'+esc25(l.name)+(l.i&&!has(l.key)?' 🔒':'')+'</option>').join('')+'</select></label>'+button('wardrobe:'+id,'Vestiário','xunkPill916',!own)+'</div><div class="xdSkinAction916">'+(own&&use&&skinOwned?button('equip:'+look.key,skinCurrent?'Skin equipada ✓':'Equipar skin','xunkPill916',skinCurrent):own&&use&&A.skinPurchasable800(look)?button('market:5','Ver Loja de Roupas','xunkPill916'):own&&look?.i?'<small>Skin exclusiva; confira o Vestiário.</small>':'')+'</div></aside>';
 const stat=(name,n,iconText)=>'<div class="xdStat916"><span>'+iconText+' '+name+'</span><b>'+xunkFormat916(value(n,lv))+(max?'':' <em>→ '+xunkFormat916(value(n,levelNext))+'</em>')+'</b></div>';
 const headPower='<section class="xdCard916 xdPower916"><header><div><small>PROGRESSÃO</small><h3>Nível de poder '+lv+' <em>/ 11</em></h3></div><strong>+'+bonus+'%</strong></header><div class="xdLevel916">'+Array.from({length:11},(_,i)=>'<i class="'+(i<lv?'on916':'')+'">'+(i+1)+'</i>').join('')+'</div><div class="xdStats916">'+stat('Vida',h.hp,'♥')+stat('Dano base',h.damage,'⚔')+'<div class="xdStat916"><span>↔ Alcance</span><b>'+h.range+' m</b></div></div>'+button('xdUpgrade916',max?'✓ Nível máximo':!use?'Desbloqueie primeiro':p.coins<cost?'Faltam '+xunkFormat916(cost-p.coins)+' moedas':icon('coin')+' Melhorar para poder '+levelNext+' · '+xunkFormat916(cost),'btn hot',!use||max||p.coins<cost)+'</section>';
 let forge='<section class="xdCard916 xdEvolution916"><header><div><small>'+shard701+' EVOLUÇÃO</small><h3>'+esc25(evo?.[0]||'Sem evolução disponível')+'</h3></div><strong>'+frags+'/6</strong></header>';
 if(evo){const desc=A.traits701[id]?.[1]||'',b=A.evoBasics[evo[3]],s=A.evoSupers[evo[4]];
 forge+='<div class="xdSlots916">'+Array.from({length:6},(_,i)=>'<span class="'+(i<frags?'on916':'')+'">'+shard701+'</span>').join('')+'</div><p>'+esc25(desc)+'</p>'+(b?'<p><b>Ataque evoluído:</b> '+esc25(b)+'</p>':'')+(s?'<p><b>Super evoluído:</b> '+esc25(s)+'</p>':'');
 if(eligible){forge+=frags===6?button('xdSwitch916',evolved?'Usar forma normal':'Ativar evolução','btn hot'):('<div class="xdFragments916"><span>'+shard701+' Universais na conta: <b>'+xunkFormat916(p.wild701)+'</b></span><div>'+button('xdWildUse916','Aplicar +1','btn',!(p.wild701>0))+button('xdWildBuy916',icon('gem')+' Comprar +1 · '+xunkFormat916(A.evoPrice),'btn',p.gems<A.evoPrice||!A.evoPool(p).length)+'</div></div>');}
 else forge+='<p class="xdHint916">Desbloqueie o Xunk para aplicar fragmentos.</p>';
 }
 forge+='</section>';
 const gear=A.gear56[id],wake=A.wakes[id],hasGear=has('gear:'+id),hasGange=has('gange:'+id);
 const powerBox=(titleTag,heading,desc,sub,cmd,owned,price)=>'<article class="xdAbility916"><small>'+titleTag+'</small><h4>'+esc25(heading)+'</h4><p>'+esc25(desc)+'</p><small class="xdHint916">'+sub+'</small>'+button(cmd,owned?'✓ Adquirido':icon('coin')+' Comprar · '+xunkFormat916(price),'btn',!use||owned||p.coins<price)+'</article>';
 const equips='<section class="xdCard916 xdPowers916"><header><div><small>EQUIPAMENTO</small><h3>Melhorias de combate</h3></div><strong>'+(Number(hasGear)+Number(hasGange))+'/2</strong></header><div class="xdAbilityGrid916">'+(gear?powerBox('◈ ACESSÓRIO',gear[0],gear[1],keyLabel709(settings.keys.gear)+' • 16 s · Grátis no treino','buy:gear:'+id,hasGear,A.gearPrice):'')+(wake?powerBox('ϟ GANGE',wake[0],wake[1],keyLabel709(settings.keys.wake)+' • 12 acertos','buy:gange:'+id,hasGange,A.powerPrice):'')+'</div><h4>Passiva equipada</h4><div class="xdTalent916">'+button('xdTalent916:0','<b>Recarga</b><small>+12% de FIX</small>','trait57'+(!stats.talent?' active':''),!use)+button('xdTalent916:1','<b>Fúria</b><small>+18% de dano abaixo de 50% PV</small>','trait57'+(stats.talent?' active':''),!use)+'</div></section>';
 const ability='<section class="xdCard916 xdSkills916"><header><div><small>HABILIDADES</small><h3>Como joga '+heroName+'</h3></div></header><div class="xdAbility916"><small>⚔ ATAQUE PRINCIPAL</small><h4>'+esc25(h.attack)+'</h4><p>'+esc25(A.basicInfo[id])+'</p>'+((A.forms[id]||[]).map(f=>'<p><b style="color:'+f.color+'">'+esc25(f.name)+'</b> · '+esc25(f.info)+'</p>').join(''))+'<small class="xdHint916">Dano base · '+h.count+' × '+xunkFormat916(value(h.damage,lv))+'</small></div><div class="xdAbility916"><small>★ SUPER</small><h4>'+esc25(h.superName)+'</h4><p>'+esc25(id===1&&evolved?A.traits701[1][1]:A.superInfo[id])+'</p><small class="xdHint916">'+keyLabel709(settings.keys.special)+' • 7 acertos básicos certeiros</small></div></section>';
 const goal=A.masterLevels6812?.at(-1)?.goal||6500,mastery=stats.mastery||0;
 const masteryCard='<section class="xdCard916 xdMastery916"><header><div><small>MAESTRIA</small><h3>'+xunkFormat916(mastery)+' / '+xunkFormat916(goal)+'</h3></div><strong>'+icon('trophy')+' '+xunkFormat916(xunkTrophies710(p,id))+'</strong></header>'+progress(Math.min(mastery,goal),goal)+'<p>'+esc25(A.titles[id]||'')+' · '+esc25(A.trioOf(id)?.name||'Trio a definir')+'</p><p>'+esc25(h.bio)+'</p></section>';
 const prior=page==='xunkDetail916'?(document.querySelector('.xdRight916')?.scrollTop||0):0;
 panel('xunkDetail916','Meus Xunks / '+heroName,'<section class="xunkDetail916">'+header+'<div class="xdSplit916">'+stage+'<section class="xdRight916">'+headPower+forge+equips+ability+masteryCard+'</section></div></section>');
 el('xdSkin916').onchange=e=>{xunkPreviewSkin916=+e.target.value;xunkDetail916()};
 turntable(el('stage57'),id,skin,null,showEvolution);
 document.querySelector('.xdRight916').scrollTop=prior;
}
async function xunkDetailsAction916(k,v){
 if(k==='xdPlay916')return true;
 if(k==='collectionFilter916'){if(!['owned','all','locked'].includes(v))return true;xunkCollectionFilter916=v;heroes();return true}
 if(!['xdBack916','xdJump916','xdPreview916','xdUpgrade916','xdTalent916','xdWildUse916','xdWildBuy916','xdSwitch916','xdTrial916','xdSelect916','xdSkinStep916'].includes(k))return false;
 if(activeGame||page!=='xunkDetail916'||!xunkCanSee916(xunkDetailId916))return true;
 const id=xunkDetailId916,p=profile,use=xunkOwned916(id);
 if(k==='xdJump916'){const target={power:'.xdPower916',evolution:'.xdEvolution916',equipment:'.xdPowers916',skills:'.xdSkills916'}[v];if(target)document.querySelector(target)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return true}
 if(k==='xdBack916'){if(xunkBack916==='store56'){marketPage=1;shop()}else heroes();return true}
 if(k==='xdPreview916'){if(v==='evolved'&&!A.evoForms[id])return true;xunkPreviewEvolution916=v==='evolved';xunkDetail916();return true}
 if(k==='xdSkinStep916'){if(v!=='-1'&&v!=='1')return true;const looks=A.looks(id);if(looks.length<2)return true;const i=Math.max(0,looks.findIndex(l=>l.i===xunkPreviewSkin916));xunkPreviewSkin916=looks[(i+Number(v)+looks.length)%looks.length].i;xunkDetail916();return true}
 if(k==='xdTrial916'){if(canTrial902(id)){const look=A.looks(id).find(l=>l.i===xunkPreviewSkin916);const loan={...trialLoan902(id),skin:look?.i||0,evolved:!!xunkPreviewEvolution916};if(!room||privateTrialAllowed651(room))trialMenu651(loan,map);else toast('Aguarde a partida ou conexão terminar antes de testar.')}return true}
 if(!use)return true;
 if(k==='xdSelect916'){await change('select',id);return true}
 if(k==='xdUpgrade916'){A.upgrade(p,id);A.save('profile',p);if(p.hero===id)syncPartyMember();home();xunkDetail916();toast('Poder '+A.train(p,id).level+'!');return true}
 if(k==='xdTalent916'){if(!['0','1'].includes(v))return true;A.train(p,id).talent=+v;A.save('profile',p);if(p.hero===id)syncPartyMember();home();xunkDetail916();return true}
 if(k==='xdSwitch916'){if(A.evoEligible(p,id)&&A.evoCount(p,id)===6){A.chooseEvolution(p,id,!A.evolved(p,id));xunkPreviewEvolution916=A.evolved(p,id);A.save('profile',p);syncPartyMember();home();xunkDetail916()}return true}
 if((k==='xdWildUse916'||k==='xdWildBuy916')&&A.evoEligible(p,id)&&A.evoCount(p,id)<6){confirmWild701(k==='xdWildUse916',id);return true}
 return true;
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
 const stats=[['Troféus',p.trophies],['Partidas',a.games],['Vitórias',a.wins],['Abates',a.kills],['Aproveitamento',Math.round(100*(a.wins||0)/Math.max(1,a.games||0))+'%'],['Xunks',A.collectionHeroes(p).length+' / '+A.rosterHeroes(p).length]]
 let content=''
 if(!tab)content=progressLink65()+'<div class="cards58">'+stats.map(([title,n])=>'<article class="quest58"><small>'+title+'</small><h2>'+(n||0)+'</h2></article>').join('')+'</div><div class="bar57"><b>'+esc25(A.heroes[p.hero].name)+' • '+esc25(p.clan||'Sem clã')+'</b>'+button('players57','Ranking de jogadores','btn hot')+'</div>'
 if(tab===1)content='<div class="bar57"><input id="nickname" maxlength="16" value="'+esc25(p.name)+'">'+button('rename','Salvar nome','btn hot')+button('identity','Títulos e visual')+'</div><div class="tabs">'+[...new Set([...p.items,'effect:0'])].filter(k=>/^(effect|emote|avatar):/.test(k)).map(k=>{
 const [type,n]=k.split(':');return button('equip:'+k,icon(type==='effect'?(A.impacts[n]?.icon||'bolt'):A.labels[n]?n:'bolt')+(k==='effect:0'?'Impacto padrão':A.item(k)),active(String(p[type])===n,'btn'))
 }).join('')+'</div>'
 if(tab===2)content='<div class="cards58">'+A.medals.map(([name,key,goal])=>'<article class="quest58 '+(a[key]>=goal?'available':'')+'"><h3>'+name+'</h3><small>'+Math.min(a[key]||0,goal)+' / '+goal+'</small>'+progress(a[key]||0,goal)+'</article>').join('')+'</div>'
 if(tab===3)content=button('arenaLabReplays','▶ Replays e melhores momentos','btn hot')+(p.log.map(r=>'<div class="row"><h3>'+esc25(r.result)+'</h3>'+esc25(r.mode)+' • '+esc25(r.map)+' • '+(A.heroes[r.hero]?.name||'Xunk')+' • '+Number(r.kills)+' abates</div>').join('')||'<p>Conclua sua primeira partida.</p>')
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
 const p=A.roll(profile),tier=A.tier(p),n=p.season.period;
 const rows=A.passForProfile702(p).slice(passPage*10,passPage*10+10).map((row,index)=>{
   const i=passPage*10+index,c=p.chests[i],locked=tier<=i,activeLevel=i===tier-1;
   const cards=row.map((k,j)=>{
     const id=i*2+j,claimed=p.passClaims.includes(id),premiumBlocked=!!j&&!p.premium;
     const status=claimed?'Recebido':locked?'Bloqueado':premiumBlocked?'Ative Premium':'Resgatar';
     return '<div class="passReward684 '+(j?'premium684':'free684')+(claimed?' got684':'')+'"><div class="rewardInfo684"><small>'+(j?'Premium':'Grátis')+'</small><b>'+A.item(claimed?k:A.passReward702(p,id))+'</b>'+(j&&A.looksAll.some(l=>l.key===k)&&!claimed&&p.items.includes(k)?'<small>Skin já adquirida • compensação</small>':'')+'</div>'+button('passReward:'+id,status,'btn'+(!claimed&&!locked&&!premiumBlocked?' hot':' muted684'),claimed||locked||premiumBlocked)+'</div>'
   }).join('');
   const chestStatus=locked?'Bloqueado':c?.reward?'Aberto':c?'Estágio '+c.stage:'Abrir baú';
   return '<article class="passRow684 '+(locked?'locked684':'unlocked684')+(activeLevel?' current684':'')+'"><div class="tier684"><small>PATAMAR</small><b>'+(i+1)+'</b><span>'+(locked?'🔒':'✓')+'</span></div>'+cards+button('chest:'+i,chestArt(c?.stage||1,!!c?.reward)+'<span><small>Baú RVM</small><b>'+chestStatus+'</b></span>','passChest684 '+(!locked&&!c?.reward?'ready684':''),locked)+'</article>'
 }).join('')
 const pages=Array.from({length:9},(_,i)=>button('patamares:'+i,(i*10+1)+'–'+(i*10+10)+(passReady57(p,i)?'<i class="drop57">'+passReady57(p,i)+'</i>':''),active(i===passPage,'tab'))).join('')
 const rewards=rewardSet58(p),bonus=A.passBonusState910(p),earned=tier===90?bonus.progress:p.passXP%900
 const hero='<header class="passHero684"><div><small>TEMPORADA '+n+' • <span id="seasonClock">'+clockText()+'</span></small><h2>'+A.seasonName702(n)+'</h2><span>Patamar <strong>'+tier+'</strong> de 90 • '+(tier===90?'Completo • '+bonus.progress+' / 900 XP para 1 Baú RVM':earned+' / 900 XP para o próximo')+'</span>'+progress(earned,900)+'</div><div class="passActions684"><b>'+rewards.length+' recompensa'+(rewards.length===1?'':'s')+' disponível'+(rewards.length===1?'':'is')+'</b>'+button('passAll58','Resgatar tudo','btn hot',!rewards.length)+button('premium',p.premium?'Premium ativo':icon('gem')+' Premium • 5.900 Vandais','btn',p.premium)+'</div></header>'
 panel('pass','Passe Aira','<section class="page58 pass684">'+hero+(tier===90?'<section class="passHero684" style="margin:12px 0"><div><small>PÓS-PASSE • BÔNUS ILIMITADO</small><h2>'+bonus.earned+' Baú(s) RVM extra(s)</h2><span>Faltam '+bonus.remaining+' XP para o próximo baú.</span>'+progress(bonus.progress,900)+'</div><div class="passActions684"><b>1 baú a cada 900 XP</b><small>Crédito automático até a próxima temporada.</small></div></section>':'')+ruinChestButton()+'<nav class="ranges passRanges684" aria-label="Escolher patamares">'+pages+'</nav><div class="passLegend684"><span>Patamar</span><span>Trilha grátis</span><span>Trilha premium</span><span>Baú RVM</span></div><div class="track684">'+rows+'</div><small class="passHint684">Baús RVM abrem individualmente. O resgate em lote não abre os baús.</small></section>')
}

function options(){
 function range(key,label,max=100,min=0,step=1){return '<label class="line">'+label+' <input data-set="'+key+'" type="range" min="'+min+'" step="'+step+'" max="'+max+'" value="'+settings[key]+'"><output>'+settings[key]+'</output></label>'}
 function select(key,label,opts){return '<label>'+label+' <select data-set="'+key+'">'+opts.map(v=>'<option '+(v===settings[key]?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'}
 const tab=filters58.settings;
 if(tab!==2)binding='';
 const named=k=>esc25(keyLabel709(settings.keys[k],true));
 const groups=[
 '<div class="prefs58">'+select('res','Resolução máxima (px)',[960,1280,1920,2560,3840])+select('quality','Qualidade',['Alta','Baixa'])+select('lang','Idioma',['pt-BR'])+select('camera902','Câmera da partida',['Aérea','Panorâmica','Primeira pessoa'])+'<p class="cameraHelp902">Aérea: visão clássica. Panorâmica: mais campo de visão. Primeira pessoa: mire com o mouse ou arraste o campo; use as setas para virar e o movimento acompanha a câmera.</p>'+button('full',(window.nativeFull||document.fullscreenElement)?'Sair da tela cheia':'Tela cheia','btn hot')+'</div>',
 '<div class="prefs58">'+range('music','Música')+range('sfx','Efeitos')+button('jukebox','Abrir Rádio Aira','btn hot')+'</div>',
 range('sensitivity','Sensibilidade da mira',2,.3,.1)+'<p role="status" aria-live="polite">'+(binding?'Alterando <strong>'+esc25(controlLabels709[binding])+'</strong>: pressione a tecla ou o botão do mouse desejado. Esc cancela.':'Selecione um controle para remapear pelo teclado ou mouse. Se já estiver em uso, os dois controles trocam de lugar.')+'</p><div class="keys58">'+Object.entries(settings.keys).map(([k,v])=>button('key:'+k,esc25(controlLabels709[k])+'<kbd>'+(binding===k?'Aguardando…':esc25(keyLabel709(v,true)))+'</kbd>',binding===k?'selected':'')).join('')+'</div>'+button('resetKeys709','Restaurar controles padrão','btn'),
 '<div class="quest58"><h3>Como jogar</h3>Segure '+named('aimAttack')+' para mirar e solte para atacar. '+named('quickAttack')+' usa o ataque rápido. '+named('dodge')+' ativa a esquiva e permite que Fantom saia de uma possessão. As barras de FIX voltam sozinhas. Acerte 7 ataques para carregar o Super e 12 para a Gange. Durante a partida, use Ⅱ para abrir o menu.</div>'+button('credits','Créditos')]
 panel('settings','Configurações','<section class="page58">'+banner58('PREFERÊNCIAS • AIRA 9.1.8',['Imagem e tela','Áudio','Controles','Ajuda'][tab],'As alterações são salvas automaticamente.')+tabs58('settings',['Vídeo','Som','Controles','Ajuda'])+groups[tab]+'</section>')
}

const pages={story:storyMenu,club,extras,center,identity,editor,jukebox,chest,profile:account,settings:options,heroes,xunkDetail916,modes,missions,shop,news,wardrobe,pass,network:networkMenu,friends:friendsMenu,trios:triosMenu}
let binding=''
document.addEventListener('input',e=>{
 const key=e.target.dataset.set
 if(!key)return
 settings[key]=['quality','lang','visualXunk','camera902'].includes(key)?e.target.value:+e.target.value
 if(e.target.type==='range')e.target.nextElementSibling.value=settings[key]
 A.save('options',settings)
 if(key==='camera902'){applyCamera902();}
 if(key==='visualXunk'){
  portraitCache.clear();gallery610.clear()
  if(!activeGame)home()
  toast('Visual dos Xunks • '+settings.visualXunk+(activeGame?' • A partir da próxima partida':''))
 }
})
async function change(action,v){
 if((action==='select'&&partyHeroTaken(Number(v))||action==='equip'&&partyHeroTaken(A.looksAll.find(l=>l.key===v)?.id)))return toast('Esse Xunk já está no seu time. Escolha outro.');
 if(action==='gift'&&document.getElementById('shopRewardReveal'))return;
 A.change(profile,action,v);A.save('profile',profile);syncPartyMember()
 home()
 if(action==='select')closePanel()
 else if(page==='training')training()
 else pages[page]?.()
 if(action==='gift')showShopReward('gift',profile.giftReceipt);

 else if(['kit','sortepPack','deal'].includes(action))toast((action==='kit'||action==='sortepPack')?'Pacote adquirido!':'Skin adquirida!')
 // Somente compras possuem uma chave de item textual. O passe usa um índice numérico.
 if(action==='buy')toast('Adquirido • '+A.item(v))
 else if(action==='claim'||action==='pass')toast('Recompensa recebida!')
 else if(action==='premium')toast('Passe premium ativado!')
 else if(action==='name')toast('Nome salvo!')
}
async function click(cmd){
 const [k,...args]=cmd.split(':'),v=args.join(':')
 if(typeof tournamentAction907==='function'&&tournamentAction907(k,v))return;
 if(footballPositionAction908(k,v))return;
 if(k.startsWith('arenaLab'))return arenaLab6812.action(k,v)
 if(fragmentAction702(k,v))return
 if(actions701(k,v))return
 if(await xunkDetailsAction916(k,v))return
 if(k==='color610'&&room&&!room.live&&!room.watch)return room.host?lobbyAction(room,0,'swap',+v):sendPacket(room.uplink,{type:'swap',target:+v})
 if(k==='profile610'&&A.playerIdValid(v))return profileCard610({pid:v,nickname:A.load('friendIds',{})[v]||v})
 if(closetAction610(k,v))return
 if(k==='reset610'){closetFilter610='Todas';closetOwned610=false;return wardrobe()}
 if(k==='ecosUnselect')return unselectEcosTeam();
 if(ecosAction(k,v))return
 if(k==='replay652')return replay652.open()
 if(k==='test651')return swapTrial651()
 if(k==='progress65')return progress65()
 if(k==='penPractice')return toast('Os pênaltis continuam no desempate da Bola Explosiva.');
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
   if(k==='heroes'){infoMode57=false;if(v!==''&&xunkCanSee916(Number(v)))return openXunk916(Number(v),'heroes');focusId=profile.hero;xunkClass='';xunkCollectionFilter916='owned';xunkSearch916=''}
   if(k==='shop')marketPage=0
   if(k==='story')storyChapter=Math.min(5,Math.floor((profile.chapter||0)/5))
   if(k==='friends'||k==='network')return showNetwork(k)
   return pages[k]()
 }
 switch(k){
 case 'team':if(!room&&inbox25().some(d=>d.kind==='team'))return requestList57();return teamMenu();
 case 'flare611':return flarePage611()
 case 'flareReplay710':return flareReplayMenu710(false)
 case 'flareInvite710':return flareReplayMenu710(true)
 case 'flareReplayMode710':return flareReplayPlay710(Number(v),false)
 case 'flareInviteMode710':return flareReplayPlay710(Number(v),true)
 case 'claim611':return claim611(+v)
 case 'show611':return flarePage611(+v)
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
 case 'order611':return confirm611(v)
 case 'market':marketPage=+v;shop();document.querySelector('.content').scrollTop=0;break
 case 'giftReceipt':if(page==='shop'&&profile.giftReceipt?.day===profile.day.period)return showShopReward('gift',profile.giftReceipt,false);return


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
   if(page==='result'&&room){if(room.party&&!room.lobbyLost){room.resultOpen=false;room.done=false;room.entered=true;if(room.ecos){ecosPartyStatus(room);if(room.host)publish(room)}}else disconnectRoom()}
   if(page==='chest'){pass();document.querySelectorAll('.rewards')[chestIndex%10]?.scrollIntoView({block:'nearest'});return}
   binding=''
   if(activeGame){paused=false;closePanel();return}
   closePanel();home();break
 case 'offline':if(room?.party){toast('Saia da equipe primeiro');break}online=false;profile=local;home();break
 case 'xunkClass':if(v&&!Object.hasOwn(A.classes,v))return;xunkClass=v;heroes();break
 case 'collection57':infoMode57=false;return heroes()
 case 'bio57':return openXunk916(focusId,'heroes')
 case 'focus':return openXunk916(+v)
 case 'cycle':{
   let list=A.heroes.filter(h=>A.playableHero(h.id)&&has('hero:'+h.id)),i=list.findIndex(h=>h.id===profile.hero)
   if(list.length===1){focusId=0;return heroes()}
   return change('select',list[(i+Number(v)+list.length)%list.length].id)
 }

 case 'ruinVault':return ruinVault()
 case 'ruinSeal64':case 'ruinRoll':
   if(page!=='ruinVault'||chestBusy)return
   chestBusy=true
   try{A.openRuinChest(profile,k==='ruinSeal64');if(profile.ruinChest.reward?.fragment?.count===6)syncPartyMember();A.save('profile',profile);home();ruinVault(true);tone(330,.2,false,profile.ruinChest.reward?1200:570)}
   finally{chestBusy=false}
   break
 case 'modeGroup':modeGroup=v;return modes();
 case 'rankMode':return selectRanked(true);
 case 'mode':if(!A.rotationOpen916(+v))return toast('Este modo saiu da rotação. Escolha outro cartão.');if(!A.activeMode(+v))return toast('Modo indisponível.');if(room?.party&&!A.teamMode(+v))return toast('Este modo é solo. Escolha Duplas, Trios ou outro modo de equipe.');if(+v===16||!A.modes[+v])return;if(room?.party&&!room.host)return toast('Somente o líder escolhe o modo');if(room?.party&&room.members.filter(m=>m.id<A.capacity(room.mode)).length>A.roomSlots610({...room,ecos:null,mode:+v,rules:{ranked:false}}).length)return toast('Modo sem vagas suficientes');if(room?.ecos&&!leaveEcosSelection(room))return;if(room?.party)room.flareReplay916=false;ranked=false;mode=+v;map=A.sportsMap(mode,mode===16?12:0);syncPartyMode();closePanel();home();if(mode===25)return footballPositionPage908('mode');break
 case 'map':return toast('Arena escolhida exclusivamente pela roleta');
 case 'won':{
   const item=A.looksAll.find(l=>l.key===v)
   closetId=item.id;lookId=item.i;wardrobe();break
 }
 case 'look':lookId=+v;wardrobe();break
 case 'patamares':passPage=+v;pass();document.querySelector('.content').scrollTop=0;break
 case 'play':if(!room&&!ranked&&!A.rotationOpen916(mode)){rotationLobbyMode916();home();modes();return toast('A rotação mudou. Escolha seu modo.');}if(room?.party&&partyDuplicate(room,room.members.find(m=>m.id===room.me)))return toast('Escolha um Xunk diferente do aliado.');if(room?.ecos&&!ecosPartyCanReady(room))return ecosMenu('',room.ecos.id);if(room?.party&&room.entered&&!room.live)return networkAction('ready');if(online)return searchMatch();launchOffline();break
 case 'try':return playTrial651(focusId,profile.skins[focusId]||0,map)
 case 'pause':if(activeGame?.winner===null)pauseGame();break
 case 'exit':return leaveGame()
 case 'again':closePanel();return click('play')
 case 'rename':return change('name',el('nickname').value)
 case 'key':if(page==='settings'&&filters58.settings===2&&Object.hasOwn(controlDefaults709,v)){clearInput();binding=v;options()}break
 case 'resetKeys709':if(page==='settings'){clearInput();binding='';settings.keys={...controlDefaults709};A.save('options',settings);options();toast('Controles padrão restaurados')}break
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
