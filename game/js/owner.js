'use strict';
// Local owner tools; online matches use original gameplay configuration.
(()=>{
 const fields={coins:'Ouro',gems:'Gemas',trophies:'Troféus',xp:'XP',passXP:'XP do passe',ladder:'Pontos ranqueados',ruinChests:'Baús de Ruínas'};
 const stats={hp:'Vida',damage:'Dano',speed:'Velocidade',range:'Alcance',delay:'Intervalo de ataque (s)',count:'Projéteis'};
 const baseline=A.heroes.map(h=>Object.fromEntries(Object.keys(stats).map(k=>[k,h[k]])));
 const config=A.load('controls',{stats:{},blocked:[]});
 config.stats??={};config.blocked??=[];config.prices??={};config.match??={};config.kitaa??={};
 const originalOffers=A.offers.map(o=>o.slice()), originalHeroPrices=A.heroes.map(h=>h.price), originalLooks=A.looksAll.map(l=>l.price), originalPremium=A.premiumPrice;
 function applyLocal(enabled){
 A.ownerControls=enabled?config:null;
 A.heroes.forEach((h,i)=>{Object.assign(h,baseline[i]);h.price=originalHeroPrices[i];if(enabled&&config.stats[i])Object.assign(h,config.stats[i]);});
 A.offers.forEach((o,i)=>{o[1]=enabled?(config.prices[o[0]]??originalOffers[i][1]):originalOffers[i][1];});
 A.heroes.forEach(h=>{if(enabled&&config.prices['hero:'+h.id]!=null)h.price=config.prices['hero:'+h.id]});
 A.looksAll.forEach((l,i)=>l.price=enabled?(config.prices[l.key]??originalLooks[i]):originalLooks[i]);
 A.premiumPrice=enabled?(config.premium??originalPremium):originalPremium;
 }
 const localSession=()=>window.localAira===true;
 const localOwnerCode='KTRAKCALZSAN';
 applyLocal(localSession()&&!online); const persist=()=>A.save('controls',config); let code='',selected=0,section=0;
 const safeLobby=()=>!activeGame&&!room&&!el('home').inert&&!el('home').hidden&&el('accountGate').hidden;
 const allowed=()=>localSession()&&safeLobby();
 const normalizeOwner=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,'').toUpperCase();
 const num=(id,min,max,integer=false)=>{const v=Number(el(id).value);if(!Number.isFinite(v)||v<min||v>max||(integer&&!Number.isInteger(v)))throw Error('Valor inválido: '+id);return v};
 function show(){if(!allowed())return;if(!A.botHero(selected))selected=0;const h=A.heroes[selected],t=A.train(profile,selected);panel('owner','OWNER • KTRAKCALZSAN',`<div class="ownerbox"><p>Painel local • altera apenas o perfil deste dispositivo. Regras personalizadas somente offline.</p><p>ID atual: <b id="ownerId"></b></p><h2>Identidade local</h2><div class="ownergrid"><label>ID da conta<input id="ow_id" maxlength="16"></label><label>Nome<input id="ow_name" maxlength="16"></label><label>ID do clube<input id="ow_clan"></label></div><button id="ow_identity">Salvar identidade</button><button id="ow_newid">Gerar novo ID</button><h2>Controle de bots</h2><p>Desmarque os Xunks proibidos para bots. Pelo menos um deve ficar permitido.</p><div class="ownergrid">${A.rosterHeroes().map(x=>`<label><input type="checkbox" id="ow_bot_${x.id}" ${A.isMaintenanceHero(x.id)?'disabled':config.blocked.includes(x.id)?'':'checked'}>${x.name}${A.isMaintenanceHero(x.id)?' • Em manutenção':''}</label>`).join('')}</div><button id="ow_bots">Salvar lista de bots</button><h2>Recursos</h2><div class="ownergrid">${Object.entries(fields).map(([k,n])=>`<label>${n}<input id="ow_${k}" type="number" min="0" value="${Number(profile[k]||0)}"></label>`).join('')}</div><button id="ow_save">Salvar recursos</button><button id="ow_all">Liberar todos os Xunks</button><button id="ow_pass">Ativar passe premium</button><h2>Editor de Xunks</h2><select id="ow_hero">${A.heroes.filter(x=>A.botHero(x.id)).map(x=>`<option value="${x.id}" ${x.id===selected?'selected':''}>${x.name}</option>`).join('')}</select><div class="ownergrid">${Object.entries(stats).map(([k,n])=>`<label>${n}<input id="ow_${k}" type="number" step="any" value="${h[k]}"></label>`).join('')}<label>Nível<input id="ow_level" type="number" value="${t.level}"></label><label>Maestria<input id="ow_mastery" type="number" value="${t.mastery||0}"></label></div><button id="ow_stats">Aplicar Xunk</button><button id="ow_reset">Restaurar atributos originais</button><button id="ow_unlock">Desbloquear Xunk selecionado</button><button id="ow_lock">Bloquear Xunk selecionado</button><button id="ow_skin">Liberar skins do Xunk</button><button id="ow_nopass">Desativar passe premium</button><p>Alterações de atributos básicos ficam salvas neste navegador. Habilidades especiais com valores fixos não são alteradas.</p><h2>Loja e preços</h2><label>Produto<select id="ow_offer">${A.offers.map((o,i)=>`<option value="${i}">${A.item(o[0])||o[0]} (${o[2]||'coins'})</option>`).join('')}</select></label><label>Preço<input id="ow_price" type="number" min="0"></label><button id="ow_price_save">Salvar preço</button><label>Preço passe premium<input id="ow_premium" type="number" value="${A.premiumPrice}"></label><button id="ow_premium_save">Salvar preço do passe</button><button id="ow_price_reset">Restaurar loja</button><h2>Regras offline</h2><div class="ownergrid"><label>Modo<select id="ow_mode">${A.modes.map((m,i)=>i===16?'':`<option value="${i}">${m.name}</option>`).join('')}</select></label><label>Duração (segundos, 0 = padrão)<input id="ow_time" type="number"></label><label>Meta (0 = padrão)<input id="ow_goal" type="number"></label><label><input id="ow_rapid" type="checkbox">Recarga rápida</label><label><input id="ow_nosuper" type="checkbox">Sem Super</label><label><input id="ow_power" type="checkbox">Hiperpoder</label></div><button id="ow_rules">Salvar regras</button><h2>Super e ataque KITAA</h2><div class="ownergrid">${Object.entries({remote:1800,hp:6500,range:7,damage:950,interval:1.5}).map(([k,v])=>`<label>${({remote:'Detonação',hp:'Vida do canhão',range:'Alcance do canhão',damage:'Dano da bomba',interval:'Intervalo da bomba'})[k]}<input id="ow_k_${k}" type="number" step="any" value="${config.kitaa[k]??v}"></label>`).join('')}</div><button id="ow_k_save">Salvar KITAA</button><button id="ow_reset_extra">Restaurar regras e KITAA</button><button id="ow_backup">Exportar perfil JSON</button></div>`);el('ownerId').textContent=profile.accountId; el('ow_id').value=profile.accountId;el('ow_name').value=profile.name;el('ow_clan').value=profile.clanId||'';
 document.querySelector('.ownerbox').insertAdjacentHTML('beforeend',`<h2>Inventário e manutenção</h2><div class="ownergrid"><label>Item desbloqueado<select id="ow_item"></select></label><button id="ow_remove">Remover item</button><button id="ow_skins">Desbloquear skins</button><button id="ow_reconnect">Reconectar rede social</button><button id="ow_restore">Restaurar regras e preços</button></div>`);
 const box=document.querySelector('.ownerbox');
 box.insertAdjacentHTML('beforeend',`<h2>Progressão inteligente</h2><p>Simulação de partidas normais: +10 por vitória, −3 por derrota, 95/50 XP e +10 XP por eliminação. Não representa histórico real.</p><div class="ownergrid"><label>Troféus desejados<input id="ow_target" type="number" min="0" max="100000000" value="${profile.trophies}"></label><label>Taxa de vitória (%)<input id="ow_rate" type="number" min="24" max="100" value="65"></label><label>Eliminações por partida<input id="ow_kpg" type="number" min="0" max="100" value="2"></label></div><div id="ow_preview" class="owmetrics"></div><button id="ow_smart">Aplicar progressão simulada</button><h2>Editor visual do lobby</h2><p>Selecione um botão, segure e arraste até a posição desejada. As posições são salvas neste navegador.</p><button id="ow_layout">Editar posições</button><button id="ow_layout_reset">Restaurar posições</button>`);
 const estimate=()=>{const target=num('ow_target',0,100000000,true),rate=num('ow_rate',24,100)/100,kpg=num('ow_kpg',0,100);const losses=Math.round(target*(1-rate)/(13*rate-3));const wins=Math.ceil((target+3*losses)/10),games=wins+losses,kills=Math.round(games*kpg);return {target,wins,losses,games,kills,xp:wins*95+losses*50+kills*10,coins:wins*55+losses*25+kills*4}};
 const preview=()=>{try{const v=estimate();el('ow_preview').innerHTML=Object.entries({Vitórias:v.wins,Derrotas:v.losses,Partidas:v.games,Eliminações:v.kills,XP:v.xp,'XP do passe':v.xp,'Ouro estimado':v.coins}).map(([k,n])=>`<div><small>${k}</small><strong>${n.toLocaleString('pt-BR')}</strong></div>`).join('')}catch(e){el('ow_preview').textContent=e.message}};
 for(const id of ['ow_target','ow_rate','ow_kpg'])el(id).oninput=preview;preview();
 el('ow_smart').onclick=()=>{if(!allowed())return;try{const v=estimate();if(!confirm('Substituir totais locais por uma simulação? Não altera histórico de partidas nem missões diárias.'))return;Object.assign(profile,{trophies:v.target,xp:v.xp,passXP:v.xp});Object.assign(profile.all,{wins:v.wins,games:v.games,kills:v.kills});save()}catch(e){toast(e.message)}};
 el('ow_layout').onclick=()=>{if(allowed()){closePanel();layoutEditor()}};
 el('ow_layout_reset').onclick=()=>{if(allowed()){config.layout={};persist();home();show()}};
 const tabs=document.createElement('nav');tabs.className='owtabs';const groups=[];let group=document.createElement('section');group.className='owsection';groups.push(group);for(const child of [...box.children]){if(child.tagName==='H2'){group=document.createElement('section');group.className='owsection';groups.push(group)}group.append(child)}box.append(tabs,...groups);const activate=i=>{section=i;groups.forEach((g,j)=>g.hidden=j!==i);[...tabs.children].forEach((b,j)=>b.classList.toggle('chosen',i===j))};groups.forEach((g,i)=>{const b=document.createElement('button');b.textContent=g.querySelector('h2')?.textContent||'Visão geral';b.onclick=()=>activate(i);tabs.append(b)});activate(Math.min(section,groups.length-1));
 const itemSelect=el('ow_item');for(const item of profile.items.filter(k=>!A.isRetiredItem?.(k))){const o=document.createElement('option');o.value=item;o.textContent=item;itemSelect.append(o)}
 const bind=(id,fn)=>el(id).onclick=()=>{if(!allowed())return;try{fn()}catch(e){toast(e.message)}};
 const save=()=>{A.save('profile',profile);home();show();toast('Alteração aplicada')};
 el('ow_hero').onchange=e=>{selected=Number(e.target.value);show()};
 bind('ow_identity',()=>{const id=el('ow_id').value.trim().toUpperCase(),clan=el('ow_clan').value.trim().toUpperCase();if(!A.playerIdValid(id))throw Error('Formato: AIRA-ABCDE.12345');if(clan&&!A.clanIdValid(clan))throw Error('Formato do clube: AIRA-C-ABCDEFG');profile.accountId=id;profile.name=cleanName(el('ow_name').value);profile.clanId=clan;save();socialRestart25()}); bind('ow_newid',()=>{profile.accountId=A.identityCode();save();socialRestart25()});bind('ow_bots',()=>{const blocked=A.rosterHeroes().filter(x=>!el('ow_bot_'+x.id).checked).map(x=>x.id);if(!A.heroes.some(x=>A.playableHero(x.id)&&!blocked.includes(x.id)))throw Error('Permita pelo menos um Xunk');config.blocked=blocked;persist();save()});bind('ow_lock',()=>{if(selected===0)throw Error('Finn é o personagem inicial');profile.items=profile.items.filter(x=>x!=='hero:'+selected);if(profile.hero===selected)profile.hero=0;save()});bind('ow_nopass',()=>{profile.premium=false;save()});bind('ow_skin',()=>{if(!A.botHero(selected))throw Error('Xunk indisponível');for(const look of A.looks(selected))if(look.i&&!has(look.key))profile.items.push(look.key);save()});bind('ow_save',()=>{const values=Object.fromEntries(Object.keys(fields).map(k=>[k,num('ow_'+k,0,1e9,true)]));Object.assign(profile,values);save()});
 bind('ow_remove',()=>{const key=el('ow_item').value;if(A.isRetiredItem?.(key))throw Error('Item arquivado');if(['hero:0','avatar:fox','emote:star'].includes(key))throw Error('Item básico protegido');profile.items=profile.items.filter(x=>x!==key);if(key==='hero:'+profile.hero)profile.hero=0;save()});
 bind('ow_skins',()=>{for(const l of A.looksAll)if(l.i&&A.playableHero(l.id)&&!has(l.key))profile.items.push(l.key);save()});
 bind('ow_reconnect',()=>{socialRestart25();toast('Reconectando rede social')});
 bind('ow_restore',()=>{if(!confirm('Restaurar regras, preços e atributos?'))return;Object.assign(config,{stats:{},blocked:[],prices:{},match:{},kitaa:{}});delete config.premium;persist();applyLocal(localSession()&&!online);save()});
 bind('ow_all',()=>{for(const x of A.heroes)if(A.botHero(x.id)&&!has('hero:'+x.id))profile.items.push('hero:'+x.id);save()});
 bind('ow_pass',()=>{profile.premium=true;save()});
 bind('ow_unlock',()=>{if(!A.botHero(selected))throw Error('Xunk indisponível');if(!has('hero:'+selected))profile.items.push('hero:'+selected);save()});
 bind('ow_stats',()=>{const v={hp:num('ow_hp',1,1e6),damage:num('ow_damage',0,1e6),speed:num('ow_speed',.1,100),range:num('ow_range',.1,100),delay:num('ow_delay',.05,60),count:num('ow_count',1,50,true)};const level=num('ow_level',1,11,true),mastery=num('ow_mastery',0,1e9,true);Object.assign(h,v);config.stats[selected]=v;persist();Object.assign(t,{level,mastery});save()});
 bind('ow_reset',()=>{Object.assign(h,baseline[selected]);delete config.stats[selected];persist();show();toast('Atributos restaurados')});
 const loadOffer=()=>{el('ow_price').value=A.offers[+el('ow_offer').value][1]};el('ow_offer').onchange=loadOffer;loadOffer();
 bind('ow_price_save',()=>{config.prices[A.offers[+el('ow_offer').value][0]]=num('ow_price',0,1e9,true);persist();applyLocal(localSession()&&!online);save()});
 bind('ow_premium_save',()=>{config.premium=num('ow_premium',0,1e9,true);persist();applyLocal(localSession()&&!online);save()});
 bind('ow_price_reset',()=>{config.prices={};delete config.premium;persist();applyLocal(localSession()&&!online);save()});
 const loadRules=()=>{const r=config.match[el('ow_mode').value]||{};el('ow_time').value=r.time||0;el('ow_goal').value=r.goal||0;for(const k of ['rapid','nosuper','power'])el('ow_'+k).checked=!!r[k]};el('ow_mode').onchange=loadRules;loadRules();
 bind('ow_rules',()=>{config.match[el('ow_mode').value]={time:num('ow_time',0,3600,true),goal:num('ow_goal',0,10000,true),rapid:el('ow_rapid').checked,nosuper:el('ow_nosuper').checked,power:el('ow_power').checked};persist();toast('Regras salvas')});
 bind('ow_k_save',()=>{config.kitaa={remote:num('ow_k_remote',0,1e6),hp:num('ow_k_hp',1,1e6),range:num('ow_k_range',.1,100),damage:num('ow_k_damage',0,1e6),interval:num('ow_k_interval',.1,60)};persist();toast('KITAA salvo')});
 bind('ow_reset_extra',()=>{config.match={};config.kitaa={};persist();show()});
 bind('ow_backup',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({profile,controls:config},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='aira-owner-profile.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
 }
 // Accept the historical code with or without spaces and case differences.
 // The shortcut never authorizes remote profile changes.
 document.addEventListener('keydown',e=>{
   if(!safeLobby()||binding||(!localSession()&&!window.airaCloud?.authenticated)||el('modal').hidden===false&&!['network','settings'].includes(page)||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||e.target.closest?.('input,textarea,select,[contenteditable=true]')){code='';return}
   if(e.repeat)return;
   if(e.key==='Escape'||e.key==='Tab'){code='';return}
   if(e.key.length!==1)return;
   const key=normalizeOwner(e.key);
   if(!key){if(code&&localOwnerCode.startsWith(code)){e.preventDefault();e.stopImmediatePropagation()}return}
   code=(code+key).slice(-localOwnerCode.length);
   if(code!==localOwnerCode)return;
   code='';e.preventDefault();e.stopImmediatePropagation();
   if(allowed())show();else ownerLocalSwitchNotice()
 },true);
 window.addEventListener('blur',()=>{code=''});
 const layoutNodes=()=>[...el('home').querySelectorAll('button[data-do]')].map((node,i,all)=>({node,key:node.dataset.do+':'+all.slice(0,i).filter(n=>n.dataset.do===node.dataset.do).length}));
 function applyLayout(){const root=el('home'),r=root.getBoundingClientRect();for(const {node,key} of layoutNodes()){const v=config.layout?.[key];if(!v)continue;const b=node.getBoundingClientRect();node.style.position='fixed';node.style.left=Math.max(0,Math.min(r.width-b.width,v.x*r.width))+'px';node.style.top=Math.max(0,Math.min(r.height-b.height,v.y*r.height))+'px';node.style.right='auto';node.style.bottom='auto';node.style.margin='0';node.style.translate='none';node.style.transform='none';node.style.zIndex='12'}}
 function layoutEditor(){const root=el('home');const bar=document.createElement('div');bar.className='oweditbar';bar.innerHTML='<b>EDITOR VISUAL • arraste um botão</b><button>Salvar e sair</button><button>Cancelar</button>';document.body.append(bar);const snapshot=JSON.stringify(config.layout||{});let drag=null;const entries=layoutNodes();for(const {node} of entries)node.classList.add('owdraggable');const down=e=>{const item=entries.find(x=>x.node===e.target.closest('button'));if(!item)return;e.preventDefault();e.stopImmediatePropagation();const b=item.node.getBoundingClientRect();drag={...item,dx:e.clientX-b.left,dy:e.clientY-b.top};};const move=e=>{if(!drag)return;const r=root.getBoundingClientRect(),b=drag.node.getBoundingClientRect();config.layout??={};config.layout[drag.key]={x:Math.max(0,Math.min(r.width-b.width,e.clientX-drag.dx))/r.width,y:Math.max(0,Math.min(r.height-b.height,e.clientY-drag.dy))/r.height};applyLayout()};const up=()=>drag=null;const block=e=>{e.preventDefault();e.stopImmediatePropagation()};root.addEventListener('pointerdown',down,true);root.addEventListener('click',block,true);window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);const finish=cancel=>{if(cancel)config.layout=JSON.parse(snapshot);else persist();root.removeEventListener('pointerdown',down,true);root.removeEventListener('click',block,true);window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);bar.remove();home();show()};bar.querySelectorAll('button')[0].onclick=()=>finish(false);bar.querySelectorAll('button')[1].onclick=()=>finish(true)}
 // O Owner voltou ao painel local original. A senha/atalho deste
 // dispositivo nunca autentica administração no Supabase.
 function localOwnerLogin(){
   if(!allowed()){toast('Abra o perfil local em Jogar neste PC e permaneça no lobby sem equipe/partida.');return}
   panel('ownerLocalLogin','OWNER','<div class="ownerbox"><h2>Painel Owner local</h2><p>Digite a mesma senha antiga do jogo. As mudanças ficam no perfil deste dispositivo.</p><form id="owLocalForm"><label>Senha<input id="owLocalPassword" type="password" autocomplete="off" required></label><button type="submit" class="btn hot">Entrar</button></form><p id="owLocalStatus" role="status"></p></div>');
   el('owLocalForm').onsubmit=e=>{
     e.preventDefault();if(!allowed())return;
     const input=el('owLocalPassword'),valid=normalizeOwner(input.value)===localOwnerCode;input.value='';
     if(valid)show();else{el('owLocalStatus').textContent='Senha incorreta.';input.focus()}
   };
   el('owLocalPassword').focus()
 }
 function requestLocalSwitch(){
   if(activeGame||room){toast('Saia da partida/equipe primeiro.');return}
   if(confirm('Sair da conta online e voltar à tela de entrada? Depois escolha Jogar neste PC.'))el('accountLogout').click()
 }
 function ownerLocalSwitchNotice(){
   if(!safeLobby()||localSession()||!window.airaCloud?.authenticated)return;
   panel('ownerLocalSwitchNotice','OWNER LOCAL','<div class="ownerbox"><h2>Atalho reconhecido</h2><p>O Owner antigo funciona no perfil deste dispositivo, separado da sua conta online. Nenhuma mudança foi feita na sua conta ou no Supabase.</p><button type="button" id="ownerLocalSwitch" class="btn hot">Sair da conta e voltar à entrada</button><p>Na entrada, escolha Jogar neste PC e digite o atalho novamente.</p></div>');
   el('ownerLocalSwitch').onclick=requestLocalSwitch
 }
 const ownerOriginalOptions=options;
 options=function(...args){
   const result=ownerOriginalOptions.apply(this,args),box=document.querySelector('#modal .page58');
   if(box){
     const wrap=document.createElement('div');wrap.className='ownerbox';
     if(localSession()){
       wrap.innerHTML='<h3>Owner local</h3><p>Use a senha antiga ou o atalho de teclado no lobby. As edições são apenas neste dispositivo.</p><button type="button" id="ownerLocalOpen" class="btn hot">Abrir Owner</button>';
       box.append(wrap);el('ownerLocalOpen').onclick=localOwnerLogin
     }else if(window.airaCloud?.authenticated===true){
       wrap.innerHTML='<h3>Owner local</h3><p>O painel Owner não usa Supabase. Para abrir o painel antigo, saia da conta online e escolha Jogar neste PC na tela inicial. A sua conta online continuará disponível ao entrar novamente.</p><button type="button" id="ownerLocalSwitch" class="btn">Sair da conta e voltar à entrada</button>';
       box.append(wrap);el('ownerLocalSwitch').onclick=requestLocalSwitch
     }
   }
   return result
 };pages.settings=options;
 const originalHome=home;home=function(...args){applyLocal(localSession()&&!online);const result=originalHome.apply(this,args);applyLayout();return result};applyLayout();
 const originalMember=A.member;A.member=(p,...args)=>{const m=originalMember(p,...args);if(online){m.level=1;m.talent=0;m.gadget=0;}return m};
 const originalNetwork=showNetwork;showNetwork=function(...args){applyLocal(false);return originalNetwork.apply(this,args)};
 const originalRoom=openRoom;openRoom=function(...args){applyLocal(false);return originalRoom.apply(this,args)};
 const originalConfigure=A.configure;A.configure=(game,r={})=>{const custom=localSession()&&!online&&!r.ranked&&!game.practice&&config.match[game.mode];if(!custom)return originalConfigure(game,r);originalConfigure(game,{...r,rapid:custom.rapid,noSuper:custom.nosuper,power:custom.power});if(custom.time&&game.mode!==17)game.left=custom.time;if(custom.goal)game.meta=custom.goal;return game};
})();
