'use strict';
(()=>{
 const amount=n=>typeof n==='number'&&Number.isSafeInteger(n)&&n>=0?n:typeof n==='string'&&/^\d{1,15}$/.test(n)?Number(n):null;
 const valid=id=>A.playerIdValid(id);
 A.clanTrophySummary700=(ids,rows)=>{
   let total=0n,known=0;const list=[...new Set(ids.filter(valid))];
   for(const id of list){const n=amount(rows[id]?.trophies);if(n!==null){total+=BigInt(n);known++}}
   return {total:total.toString(),known,count:list.length,complete:known===list.length};
 };
 A.clanCreatePrice916=500;
 A.cleanClanName916=raw=>{
   const name=String(raw??'').normalize('NFKC').trim().replace(/\s+/g,' ');
   if(!name||Array.from(name).length>16||!/[\p{L}\d]/u.test(name)||!/^[\p{L}\d _-]+$/u.test(name))throw Error('Nome do clã: use até 16 letras, números, espaços, _ ou -.');
   return name;
 };
 A.clanNameKey916=raw=>A.cleanClanName916(raw).toLocaleLowerCase('pt-BR');
 // Local play is deliberately separate from the online directory. Save the
 // creation receipt and currency deduction in one local profile transaction.
 A.createLocalClan916=(p,raw,crest=0,id=A.identityCode(true))=>{
   const name=A.cleanClanName916(raw),key=A.clanNameKey916(name),cost=A.clanCreatePrice916;
   if(p.clan||p.clanId)throw Error('Você já pertence a um clã.');
   if(!A.playerIdValid(p.accountId)||!A.clanIdValid(id))throw Error('Identidade inválida.');
   const directory=p.localClanDirectory916||{};
   if(Object.values(directory).some(c=>c?.active===true&&c.key===key))throw Error('Já existe um clã local com esse nome.');
   if(!Number.isSafeInteger(p.gems)||p.gems<cost)throw Error('São necessários 500 Vandais.');
   p.gems-=cost;p.clan=name;p.clanId=id;p.clanRoster=[];
   const c={description:'',notice:'',messages:[],members:{[p.accountId]:p.name},leader:p.accountId,captains:{},crest:Number.isInteger(crest)&&crest>=0&&crest<6?crest:0};
   (p.clanData??={})[id]=c;directory[id]={id,name,key,active:true,leader:p.accountId};p.localClanDirectory916=directory;
   return {id,name,cost};
 };
 if(typeof window==='undefined'||typeof pages==='undefined')return;
 const fmt=n=>{try{return BigInt(n).toLocaleString('pt-BR')}catch{return '—'}};
 const esc=esc25;
 const badge=type=>icon(type);
 const cache=new Map();let loadToken=0,openedClanId='',openedTab='',clanMemberQuery700='',clanMemberOrder700='role';
 let clanDirectoryTab916='search',clanSearchQuery916='',clanNameDraft916='',clanSearchRows916=[],clanSearchState916='',clanSearchBusy916=false,clanMutationBusy916=false,clanSearchToken916=0,clanOperation916=null,clanDirectorySyncAt916=0,clanDirectorySyncBusy916=false;
 const cloudClan916=()=>!!(!window.localAira&&window.airaCloud?.authenticated===true);
 const bridge916=method=>cloudClan916()&&typeof window.airaCloud?.[method]==='function';
 const requestId916=()=>{if(typeof crypto.randomUUID==='function')return crypto.randomUUID();const b=crypto.getRandomValues(new Uint8Array(16));b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;const h=[...b].map(n=>n.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20)};
 const operation916=(kind,key)=>{if(!clanOperation916||clanOperation916.kind!==kind||clanOperation916.key!==key)clanOperation916={kind,key,id:requestId916()};return clanOperation916.id};
 function directoryRows916(rows){
   const seen=new Set();return (Array.isArray(rows)?rows:[]).slice(0,50).flatMap(r=>{
     const id=r?.id??r?.clan_id,name=r?.name,memberCount=Number(r?.memberCount??r?.member_count),crest=Number(r?.crest);
     if(!A.clanIdValid(id)||seen.has(id)||typeof name!=='string'||!name.trim()||name.length>32||!Number.isInteger(memberCount)||memberCount<1||memberCount>50)return [];
     seen.add(id);return [{id,name:name.slice(0,32),memberCount,crest:Number.isInteger(crest)&&crest>=0&&crest<6?crest:0,description:String(r.description||'').slice(0,300)}]
   });
 }
 function renderDirectory916(){
   if(page!=='club'||profile.clan||!el('clanSearchResults916'))return;
   const host=el('clanSearchResults916'),status=el('clanSearchStatus916');
   if(status)status.textContent=clanSearchBusy916?'Buscando clãs…':clanSearchState916||(!bridge916('searchClans916')?'Entre em uma conta online para pesquisar clãs reais.':'Digite um nome para encontrar uma equipe.');
   host.innerHTML=clanSearchRows916.map(r=>'<article class="clanDirectoryRow916"><span class="clanDirectoryBadge916">'+badge(crests57[r.crest]||'crown')+'</span><div><h3>'+esc(r.name)+'</h3><small>'+esc(r.id)+' · '+r.memberCount+'/50 membros</small>'+(r.description?'<p>'+esc(r.description)+'</p>':'')+'</div>'+button('clanJoin916:'+r.id,r.memberCount>=50?'Lotado':'Entrar grátis','btn hot',r.memberCount>=50||clanMutationBusy916||!bridge916('joinClan916'))+'</article>').join('');
   const b=el('clanSearchButton916');if(b)b.disabled=clanSearchBusy916||!bridge916('searchClans916');
 }
 async function searchDirectory916(){
   if(page!=='club'||profile.clan||!bridge916('searchClans916'))return;
   const term=(el('clanSearch916')?.value??clanSearchQuery916).normalize('NFKC').trim().slice(0,16);
   clanSearchQuery916=term;clanSearchRows916=[];clanSearchState916='';
   const token=++clanSearchToken916,owner=profile.accountId;
   if(!term){clanSearchBusy916=false;renderDirectory916();return}
   clanSearchBusy916=true;renderDirectory916();
   try{const result=await window.airaCloud.searchClans916(term);if(token!==clanSearchToken916||profile.accountId!==owner||profile.clan)return;clanSearchRows916=directoryRows916(result?.rows??result?.clans??result?.data??result);clanSearchState916=clanSearchRows916.length?clanSearchRows916.length+' '+(clanSearchRows916.length===1?'clã encontrado':'clãs encontrados'):'Nenhum clã encontrado com esse nome.';}
   catch(e){if(token!==clanSearchToken916||profile.accountId!==owner)return;clanSearchState916=e?.message||'Não foi possível pesquisar clãs. Tente novamente.';}
   finally{if(token===clanSearchToken916){clanSearchBusy916=false;renderDirectory916()}}
 }
 function clanSignature916(){const c=profile.clan?clanData25():null;return JSON.stringify([profile.clan,profile.clanId,c?.members,c?.captains,c?.leader,c?.crest,c?.notice,c?.description])}
 async function syncDirectory916(force=false){
   if(!bridge916('getClan916')||activeGame||clanMutationBusy916||clanDirectorySyncBusy916||(!force&&Date.now()-clanDirectorySyncAt916<15000))return;
   const before=clanSignature916(),owner=profile.accountId;clanDirectorySyncAt916=Date.now();clanDirectorySyncBusy916=true;
   try{await window.airaCloud.getClan916();if(profile.accountId===owner&&before!==clanSignature916()&&page==='club'){home();club();if(profile.clan)refreshTrophies(true)}}
   catch{return false}finally{clanDirectorySyncBusy916=false}
   return true;
 }
 const mutationError916=e=>toast(e?.message||'Não foi possível concluir; confira a conexão antes de tentar de novo.');
 async function createClanUI916(){
   if(page!=='club'||profile.clan||activeGame||room||clanMutationBusy916)return;
   let name;try{name=A.cleanClanName916(el('clanName')?.value??clanNameDraft916)}catch(e){return mutationError916(e)}
   if(profile.gems<A.clanCreatePrice916)return toast('São necessários 500 Vandais.');
   if(!window.localAira&&!bridge916('createClan916'))return toast('Serviço de clãs indisponível. Nenhum Vandal foi debitado.');
   clanNameDraft916=name;clanMutationBusy916=true;club();
   try{
     if(window.localAira){const next=structuredClone(profile);A.createLocalClan916(next,name,crest57);A.passBonusSync910?.(next);window.airaCloud.save('profile',next);Object.assign(profile,next);}
     else{await window.airaCloud.createClan916({name,crest:crest57,requestId:operation916('create',A.clanNameKey916(name))});if(!A.clanIdValid(profile.clanId)||A.clanNameKey916(profile.clan)!==A.clanNameKey916(name))throw Error('Não foi possível confirmar a criação.');}
     clanOperation916=null;clanNameDraft916='';clanDirectoryTab916='search';clanSearchRows916=[];++clanSearchToken916;syncPartyMember();home();club();toast('Clã criado por 500 Vandais.');
   }catch(e){mutationError916(e)}
   finally{clanMutationBusy916=false;if(page==='club')club()}
 }
 async function joinClanUI916(id,invite=null){
   if(profile.clan||activeGame||room||clanMutationBusy916||!A.clanIdValid(id))return toast('Saia da equipe ou clã atual antes de entrar.');
   if(!bridge916('joinClan916'))return toast('Entre em uma conta online para ingressar em um clã.');
   clanMutationBusy916=true;renderDirectory916();
   try{
     await window.airaCloud.joinClan916({id,requestId:operation916('join',id)});
     if(profile.clanId!==id||!profile.clan)throw Error('Não foi possível confirmar sua entrada.');
     if(invite){profile.socialInbox=inbox25().filter(x=>!(x.kind==='clan'&&x.clanId===id));saveClub();}
     clanOperation916=null;clanSearchRows916=[];++clanSearchToken916;syncPartyMember();home();club();toast('Você entrou no clã!');
   }catch(e){mutationError916(e)}
   finally{clanMutationBusy916=false;if(page==='club')club();else badge57()}
 }
 async function leaveClanUI916(){
   if(page!=='club'||confirmClan57!=='leave'||!profile.clan||activeGame||clanMutationBusy916)return;
   const id=profile.clanId,name=profile.clan;
   if(!bridge916('leaveClan916'))return toast('Serviço de clãs indisponível.');
   clanMutationBusy916=true;
   try{await window.airaCloud.leaveClan916({id,requestId:operation916('leave',id)});if(profile.clan||profile.clanId)throw Error('Saída não confirmada.');clanOperation916=null;confirmClan57='';syncPartyMember();home();club();toast('Você saiu de '+name+'.')}
   catch(e){mutationError916(e)}finally{clanMutationBusy916=false;if(page==='club')club()}
 }
 async function kickClanUI916(pid){
   if(page!=='club'||confirmClan57!==pid||!profile.clan||activeGame||clanMutationBusy916||!valid(pid)||pid===profile.accountId)return;
   const c=clanData25(),id=profile.clanId;if(c.leader!==profile.accountId||!Object.hasOwn(c.members,pid)||!bridge916('kickClan916'))return toast('Só o líder pode remover integrantes.');
   clanMutationBusy916=true;
   try{await window.airaCloud.kickClan916({id,playerId:pid,requestId:operation916('kick',id+':'+pid)});clanOperation916=null;confirmClan57='';toast('Remoção concluída.');}
   catch(e){mutationError916(e)}finally{clanMutationBusy916=false;await syncDirectory916(true);if(page==='club')club()}
 }
 async function updateClanUI916(cmd){
   if(!profile.clan||activeGame||clanMutationBusy916||!bridge916('updateClan916'))return toast('Serviço de clãs indisponível.');
   const c=clanData25(),id=profile.clanId,leader=c.leader===profile.accountId,[kind,param]=cmd.split(':');
   let action,value,playerId;
   if(kind==='s25crest'&&leader){action='crest';value=+param;if(!Number.isInteger(value)||value<0||value>=crests57.length)return}
   else if(kind==='s25desc'&&leader){action='description';value=el('clanDesc25')?.value.trim().slice(0,300)||'';}
   else if(kind==='s25pin'&&(leader||c.captains?.[profile.accountId])){action='notice';value=el('notice57')?.value.trim().slice(0,120)||'';}
   else if(kind==='s25role'&&leader&&valid(param)&&param!==profile.accountId&&Object.hasOwn(c.members,param)){action='captain';playerId=param;value=!c.captains?.[param];}
   else return toast('Você não tem permissão para essa alteração.');
   clanMutationBusy916=true;
   try{const payload={id,action,value,requestId:operation916('update',JSON.stringify([id,action,value,playerId]))};if(playerId)payload.playerId=playerId;await window.airaCloud.updateClan916(payload);clanOperation916=null;toast('Clã atualizado.');}
   catch(e){mutationError916(e)}
   finally{clanMutationBusy916=false;await syncDirectory916(true);if(page==='club')club()}
 }
 const priorHandleClan916=handleRequest57;
 handleRequest57=function(i,accept){const invite=inbox25()[i];if(accept&&invite?.kind==='clan'&&!window.localAira){void joinClanUI916(invite.clanId,invite);return}return priorHandleClan916(i,accept)};
 setInterval(()=>{if(page==='club'&&cloudClan916())void syncDirectory916()},15000);

 function roster(){const c=clanData25();c.members??={};c.messages??=[];c.members[profile.accountId]=profile.name;
   return Object.keys(c.members).filter(valid).sort((a,b)=>Number(b===c.leader)-Number(a===c.leader)||Number(!!c.captains?.[b])-Number(!!c.captains?.[a])||String(c.members[a]).localeCompare(String(c.members[b]),'pt-BR')).slice(0,50)}
 function viewState(){
   let d=cache.get(profile.clanId);
   if(!d){d={rows:Object.create(null),ids:[],time:0,loading:false,source:'',bulk:false};cache.set(profile.clanId,d);while(cache.size>6)cache.delete(cache.keys().next().value)}
   return d;
 }
 function localKnown(d){
   const uid=profile.accountId,n=amount(profile.trophies);
   d.rows[uid]={trophies:n,name:profile.name,source:'Agora',role:'',at:Date.now()};
 }
 function idsFor(d){
   const local=roster();const ids=d.bulk&&clanData25().leader!==profile.accountId?d.ids:local;
   return ids.slice(0,50);
 }
 function role(id,d){const c=clanData25();return id===c.leader?'Líder':c.captains?.[id]?'Capitão':d.rows[id]?.role||'Membro'}
 function liveNetwork700(){return !!(socialOnline&&socialPeer?.open&&navigator.onLine!==false)}
 function chatLog(c){
   let day='';
   return c.messages.length?c.messages.map(m=>{
     const from=valid(m.from)?m.from:valid(String(m.id||'').split('-').slice(0,2).join('-'))?String(m.id).split('-').slice(0,2).join('-'):'';
     const mine=from===profile.accountId||typeof m.id==='string'&&m.id.startsWith(profile.accountId+'-');
     const at=Number(m.at),date=Number.isFinite(at)&&at>0?new Date(at):null,time=date?date.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}):'';
     const dateKey=date?date.toLocaleDateString('pt-BR'):'';
     const dateSeparator=dateKey&&dateKey!==day?'<div class="clanDay700"><span>'+esc(dateKey===new Date().toLocaleDateString('pt-BR')?'Hoje':dateKey)+'</span></div>':'';
     if(dateKey)day=dateKey;
     const who=from===c.leader?'Líder':c.captains?.[from]?'Capitão':'';
     const label=String(m.name||'Membro').trim().slice(0,2).toUpperCase();
     return dateSeparator+'<article class="clanMsg700 '+(mine?'mine':'')+'"><span class="clanMsgIcon700 '+(who==='Líder'?'chief':'')+'">'+(who==='Líder'?badge('crown'):esc(label))+'</span><div><header><b>'+esc(m.name)+(mine?' <em>Você</em>':who?' <em>'+who+'</em>':'')+'</b><small>'+esc(time)+'</small></header><p>'+esc(m.text)+'</p></div></article>'
   }).join(''):'<div class="clanEmpty700"><b>'+badge('friends')+'</b><h3>Comece uma conversa</h3><p>Seu clã ainda não tem mensagens neste perfil.</p><small>Envie uma mensagem para reunir a equipe.</small></div>';
 }
 log57=chatLog;
 function chatCounter700(){const field=el('clanText25'),counter=el('clanChar700');if(field&&counter)counter.textContent=field.value.length+'/240'}
 const previousRefreshClan700=refreshClan28;
 refreshClan28=function(){previousRefreshClan700();chatCounter700()};
 const priorReceive=receive57;
 receive57=function(ch,raw){
   if(typeof raw==='string'&&raw.length<=1000){
     let d;try{d=JSON.parse(raw)}catch{}
     if(d?.kind==='clanTrophy700'){
       if(!profile.clan||d.clanId!==profile.clanId||d.from===profile.accountId||!valid(d.from)||ch.peer!==socialKey(d.from)||!Object.hasOwn(clanData25().members,d.from))return;
       ch.send(JSON.stringify({kind:'clanTrophy700',pid:profile.accountId,clanId:profile.clanId,trophies:amount(profile.trophies)}));return;
     }
   }
   return priorReceive(ch,raw)
 };
 function peerTrophy(id,cid){
   return new Promise(resolve=>{
     if(!socialPeer?.open||!valid(id))return resolve(null);let ch,settled=false;
     const finish=r=>{if(settled)return;settled=true;clearTimeout(timer);try{ch?.close()}catch{}resolve(r)};
     const timer=setTimeout(()=>finish(null),3500);
     try{
       ch=socialPeer.connect(socialKey(id),{reliable:true});
       ch.on('open',()=>ch.send(JSON.stringify({kind:'clanTrophy700',from:profile.accountId,clanId:cid})));
       ch.on('data',raw=>{try{const r=JSON.parse(raw);if(ch.peer!==socialKey(id)||r.kind!=='clanTrophy700'||r.pid!==id||r.clanId!==cid||amount(r.trophies)===null)return finish(null);finish({trophies:amount(r.trophies),source:'Agora • P2P',at:Date.now()})}catch{finish(null)}});
       ch.on('error',()=>finish(null));ch.on('close',()=>finish(null))
     }catch{finish(null)}
   })
 }
 async function rpc(name,args){try{return await Promise.race([window.airaDB.rpc(name,args),new Promise(resolve=>setTimeout(()=>resolve({error:true}),5500))])}catch{return {error:true}}}
 function cloud(){return !window.localAira&&window.airaCloud?.authenticated===true&&window.airaDB}
 async function legacySaved(id,clan){
   if(!cloud())return null;
   const r=await rpc('aira_players57',{start_at:0,term:id});
   if(r.error||!Array.isArray(r.data))return null;
   const row=r.data.find(x=>x.pid===id&&x.clan===clan);
   return row&&amount(row.trophies)!==null?{trophies:amount(row.trophies),source:'Último salvo',at:Date.now()}:null;
 }
 async function refreshTrophies(force=false){
   if(!profile.clan)return;
   const cid=profile.clanId,clan=profile.clan,uid=profile.accountId,d=viewState();
   localKnown(d);if(!force&&(d.loading||Date.now()-d.time<30000)){paintTrophies();return}
   const token=++loadToken;d.loading=true;d.bulk=false;d.ids=[];d.source='';paintTrophies();
   const same=()=>token===loadToken&&profile.clanId===cid&&profile.accountId===uid;
   const local=roster(),rows=Object.create(null);
   if(cloud()){
     const r=await rpc('aira_clan_trophies_v1',{clan_id:cid});
     if(!same()){if(token===loadToken)d.loading=false;return}
     if(!r.error&&Array.isArray(r.data)&&r.data.length&&r.data.length<=50&&r.data.some(x=>x.pid===uid)){
       d.bulk=true;d.source='Lista salva do líder';
       for(const r0 of r.data)if(valid(r0.pid)&&!Object.hasOwn(rows,r0.pid)){
         d.ids.push(r0.pid);rows[r0.pid]={name:String(r0.nickname||'Membro').slice(0,16),trophies:amount(r0.trophies),source:amount(r0.trophies)===null?'Sem perfil confirmado':'Último salvo',role:['Líder','Capitão','Membro'].includes(r0.member_role)?r0.member_role:'Membro',at:Date.now()}
       }
     }
   }
   // Consulta concorrente limitada, nunca presume que um membro ausente tem zero troféus.
   const todo=idsFor(d).filter(id=>id!==uid).slice(0,49);
   let cursor=0;
   await Promise.all(Array.from({length:Math.min(5,todo.length)},async()=>{
     while(cursor<todo.length){
       const id=todo[cursor++];if(!same())return;
       // Quando o roster salvo não confirma o ID, só resposta do próprio membro no clã confirma.
       let old=rows[id];
       if(!d.bulk){const saved=await legacySaved(id,clan);if(saved)old={...old,...saved}}
       if((!old||old.trophies===null)&&local.includes(id)){
         const live=await peerTrophy(id,cid);if(live)old={...old,...live}
       }
       if(old)rows[id]=old;else if(d.rows[id]?.trophies!=null&&!d.bulk)rows[id]={...d.rows[id],source:'Último valor conhecido'};
       if(!same())return;d.rows={...d.rows,...rows};localKnown(d);paintTrophies()
     }
   }));
   if(!same()){if(token===loadToken)d.loading=false;return}
   d.rows=rows;localKnown(d);d.time=Date.now();d.loading=false;paintTrophies()
 }
 function names(id,d){return clanData25().members[id]||d.rows[id]?.name||'Membro'}
 function clanPresence700(id){
   if(id===profile.accountId)return {state:'self',label:liveNetwork700()?'Você · conectado':'Você · local',detail:''};
   // Only use the existing confirmed mutual-friend presence when known.
   // No new probes or assumptions about arbitrary clan IDs.
   const known=Object.hasOwn(A.load('friendIds',{}),id),q=known&&typeof presenceLabel57==='function'?presenceLabel57(id):null;
   if(q?.state==='online')return {state:'online',label:'Online',detail:q.label};
   if(q?.state==='playing')return {state:'playing',label:'Em partida',detail:q.label};
   if(q?.state==='offline')return {state:'offline',label:'Offline',detail:q.label};
   return {state:'unknown',label:'Não confirmada',detail:q?.label||'Presença não consultada'};
 }
 function memberRow(id,d,full){
   const uid=profile.accountId,c=clanData25(),n=amount(d.rows[id]?.trophies),who=role(id,d),self=id===uid,local=Object.hasOwn(c.members,id),label=String(names(id,d)).slice(0,2).toUpperCase(),rank=who==='Líder'?'chief':who==='Capitão'?'captain':'',pr=clanPresence700(id);
   return '<article class="clanMember700 '+(full?'full700':'presence700')+' '+(self?'self700':'')+'" data-clan-member700="'+esc(id)+'" data-member-name700="'+esc(names(id,d)+' '+id)+'"><span class="clanMemberBadge700 '+rank+'">'+(who==='Membro'?esc(label):badge(who==='Líder'?'crown':'star'))+'</span><div class="clanMemberName700"><b>'+esc(names(id,d))+(self?' <small>Você</small>':'')+'</b><span><em class="clanRole700 '+rank+'">'+who+'</em>'+(local?'':' • Sincronização pendente')+'</span>'+(full?'<code>'+esc(id)+'</code>':'<span class="clanPresence700 '+pr.state+'" title="'+esc(pr.detail)+'"><i></i>'+esc(pr.label)+'</span>')+'</div>'+(full?'<div class="clanMemberCups700"><b>'+badge('trophy')+(n===null?'—':fmt(n))+'</b><small>'+esc(d.rows[id]?.source||'Não consultado')+'</small></div>':'')+(full&&local&&!self?'<div class="clanMemberTools700">'+(room?.host&&!room.live?button('s25team:'+id,'Equipe','soft57'):'')+(c.leader===uid?(confirmClan57===id?button('s25kick:'+id,'Confirmar remoção','danger57')+button('s25confirm:','Cancelar','soft57'):button('s25role:'+id,c.captains?.[id]?'Rebaixar':'Promover','soft57')+button('s25confirm:'+id,'Remover','soft57')):'')+'</div>':'')+'</article>';
 }
 setInterval(()=>{if(page!=='club'||clubTab57!=='chat')return;
   for(const row of document.querySelectorAll('.guildPresencePane700 [data-clan-member700]')){const slot=row.querySelector('.clanPresence700'),id=row.dataset.clanMember700;if(!slot||!valid(id))continue;const q=clanPresence700(id);slot.className='clanPresence700 '+q.state;slot.title=q.detail;slot.innerHTML='<i></i>'+esc(q.label)}
 },5000);
 const clanNorm700=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
 function memberCards700(ids,d,full){
   let shown=ids.slice();
   if(full&&clanMemberOrder700==='cups')shown.sort((a,b)=>{const av=amount(d.rows[a]?.trophies),bv=amount(d.rows[b]?.trophies);if(av===null)return bv===null?0:1;if(bv===null)return -1;return bv-av});
   if(full&&clanMemberQuery700){const q=clanNorm700(clanMemberQuery700);shown=shown.filter(id=>clanNorm700(names(id,d)+' '+id).includes(q))}
   return shown.map(id=>memberRow(id,d,full)).join('')||'<p class="clanEmptyRoster700">Nenhum integrante encontrado.</p>';
 }
 function paintTrophies(){
   if(page!=='club'||!profile.clan||!el('clanTotal700'))return;
   const d=viewState();localKnown(d);const ids=idsFor(d),s=A.clanTrophySummary700(ids,d.rows);
   const leader=clanData25().leader===profile.accountId;
   const exact=s.complete&&(leader||d.bulk);
   const stale=ids.some(id=>d.rows[id]?.source==='Último valor conhecido');
   el('clanTotal700').textContent=fmt(s.total);el('clanTotalLabel700').textContent=exact&&!stale?'TROFÉUS DO CLÃ':s.complete?'TOTAL CONHECIDO':'SUBTOTAL CONHECIDO';
   const scope=(d.bulk?'Lista salva do líder':leader?'Lista de membros do líder':'Lista local; sincronize com o líder')+(stale?' • há valores não atualizados':'');
   el('clanCoverage700').textContent=(d.loading?'Consultando · ':'')+s.known+'/'+s.count+' confirmados';el('clanCoverage700').title=scope;
   if(el('clanCount700'))el('clanCount700').textContent=ids.length+' / 50';
   if(el('clanCapacity700'))el('clanCapacity700').value=ids.length;
   if(el('clanMiniCount700'))el('clanMiniCount700').textContent=ids.length+' integrantes';
   const root=el('clanRoster700');if(root){const full=clubTab57==='roster';root.innerHTML=memberCards700(ids,d,full)}
   const refresh=document.querySelector('[data-do="clanRefresh700"]');if(refresh){refresh.disabled=d.loading;refresh.textContent=d.loading?'Consultando…':'Atualizar troféus'}
 }
 function tabs(hasClan){
   const opts=hasClan?[['chat','friends','Chat'],['roster','heroes','Membros'],['cups','trophy','Competições'],['manage','gear','Configurações']]:[['roster','crown','Meu clã'],['cups','trophy','Competições']];
   return '<nav class="clanTabs700 clanVerticalNav700" aria-label="Áreas da comunidade">'+opts.map(([k,i,n])=>button('s25tab:'+k,badge(i)+'<span>'+n+'</span><i aria-hidden="true">›</i>','soft57 '+(clubTab57===k||k==='cups'&&clubTab57==='missions'?'picked':''))).join('')+'</nav>';
 }
 function competitionTabs700(){
   return '<nav class="clanCompTabs700" aria-label="Competições">'+button('s25tab:cups','Torneios e histórico','soft57 '+(clubTab57==='cups'?'picked':''))+button(profile.clan?'s25tab:missions':'journeyClan6812','Missões semanais','soft57 '+(clubTab57==='missions'?'picked':''))+button('journeyRank6812','Rankings','soft57')+'</nav>';
 }
 function heading(title,sub){return '<header class="clanSectionHead700"><div><small>COMUNIDADE AIRA</small><h2>'+esc(title)+'</h2><p>'+esc(sub)+'</p></div></header>'}
 function noClan(){
   const pending=inbox25().filter(x=>x.kind==='clan').length,creating=clanDirectoryTab916==='create';
   const top='<div class="clanDirectoryTop916"><div><h3>Encontre sua equipe</h3><p>Entrar é gratuito. Fundar um clã custa 500 Vandais.</p></div>'+button('s25inbox','Convites · '+pending,'btn')+'</div><nav class="clanCompTabs700">'+button('clanDirectoryTab916:search','Pesquisar clãs','soft57 '+(!creating?'picked':''))+button('clanDirectoryTab916:create','Criar clã · 500 Vandais','soft57 '+(creating?'picked':''))+'</nav>';
   if(creating)return '<section class="clanDirectory916">'+top+'<section class="clanCreate916"><div class="clanCreateHero916">'+badge('crown')+'<div><h3>Fundar um clã</h3><p>Escolha um nome exclusivo de até 16 caracteres e o emblema.</p></div></div>'+crestChoices57(crest57)+'<label>Nome do clã<input id="clanName" maxlength="16" placeholder="Ex.: Guardiões AIRA" autocomplete="off" value="'+esc(clanNameDraft916)+'"></label><small class="clanDirectoryHint916">'+(window.localAira?'Criação somente neste dispositivo; o nome não é registrado no diretório online.':'O nome é único no diretório online, sem distinção entre maiúsculas e minúsculas.')+'</small><div class="clanCreatePrice916"><div><small>CUSTO ÚNICO</small><b>'+badge('gem')+' 500 Vandais</b></div><span>Seu saldo: '+fmt(profile.gems)+'</span></div>'+button('s25make',clanMutationBusy916?'Criando…':profile.gems<500?'Faltam '+fmt(500-profile.gems)+' Vandais':'Criar por 500 Vandais','btn hot',clanMutationBusy916||profile.gems<500||!window.localAira&&!bridge916('createClan916'))+'</section></section>';
   return '<section class="clanDirectory916">'+top+'<section class="clanSearchBox916"><label for="clanSearch916">Nome do clã</label><div><input id="clanSearch916" maxlength="16" type="search" placeholder="Digite o nome do clã…" aria-label="Nome do clã para pesquisar" value="'+esc(clanSearchQuery916)+'" autocomplete="off" '+(!bridge916('searchClans916')?'disabled':'')+'><button id="clanSearchButton916" data-do="clanSearch916" class="btn hot" '+(!bridge916('searchClans916')||clanSearchBusy916?'disabled':'')+'>Buscar</button></div><small>Encontre clãs existentes e entre sem gastar Vandais.</small></section><p id="clanSearchStatus916" class="clanSearchStatus916"></p><div class="clanSearchResults916" id="clanSearchResults916"></div><div class="clanInvitationCompact916"><div><small>CONVITE DE UM LÍDER</small><code>'+esc(profile.accountId)+'</code></div>'+button('copy57','Copiar meu ID','btn')+'</div></section>';
 }
 function missions700(d){
   if(!d||!Array.isArray(A.clanMissions6812))return heading('Missões do clã','Contribuições ainda indisponíveis.')+button('journeyClan6812','Abrir missão coletiva','btn');
   const claims=profile.progression6812?.clanClaims||{},xp=d.total.xp%1000,readyCount=A.clanMissions6812.filter((m,i)=>d.total[m.key]>=m.goal&&d.self[m.key]>=m.personal&&!claims[d.self.week+':'+i]).length;
   const stat=(i,label,n)=>'<article><div>'+badge(i)+'</div><span><small>'+label+'</small><b>'+fmt(n)+'</b></span></article>';
   const metric=(title,n,goal)=>'<div class="clanMissionMetric700"><span>'+title+'<b>'+fmt(n)+' / '+fmt(goal)+'</b></span><progress value="'+Math.min(n,goal)+'" max="'+goal+'"></progress></div>';
   const cards=A.clanMissions6812.map((m,i)=>{
     const n=d.total[m.key],personal=d.self[m.key],done=!!claims[d.self.week+':'+i],ready=n>=m.goal&&personal>=m.personal;
     const prize=[m.coins&&badge('coin')+' '+fmt(m.coins)+' ouro',m.chests&&badge('chest')+' '+fmt(m.chests)+' Baú RVM',m.xp&&badge('star')+' '+fmt(m.xp)+' XP'].filter(Boolean).map(v=>'<span>'+v+'</span>').join('');
     return '<article class="clanMission700 '+(done?'claimed700':ready?'ready700':'')+'"><header><span class="clanMissionIcon700">'+badge(['flag','trophy','swords'][i])+'</span><div><small>MISSÃO '+String(i+1).padStart(2,'0')+'</small><h3>'+esc(m.name)+'</h3></div></header><div class="clanMissionStatus700">'+(done?'✓ RECEBIDO':ready?'PRONTO PARA RESGATE':'EM ANDAMENTO')+'</div>'+metric('META DO CLÃ',n,m.goal)+metric('SUA CONTRIBUIÇÃO',personal,m.personal)+'<footer><div class="clanMissionLoot700">'+prize+'</div>'+button('clanClaim700:'+i,done?'✓ Recebido':ready?'Resgatar recompensa':'Em curso','btn '+(ready&&!done?'hot':''),done||!ready)+'</footer></article>';
   }).join('');
   return '<section class="clanMissions700"><div class="clanMissionIntro700"><div><small>JORNADA DO CLÃ · SEMANA ATUAL</small><h3>Nível '+fmt(d.level)+' <em>· '+fmt(d.total.xp)+' XP coletivo conhecido</em></h3><progress value="'+xp+'" max="1000"></progress><p>'+fmt(xp)+' / 1.000 XP neste nível • '+fmt(d.synced)+' contribuições conhecidas</p></div><div class="clanMissionSync700"><b>'+readyCount+' / '+A.clanMissions6812.length+'</b><small>recompensas disponíveis</small>'+button('clanMissionSync700','↻ Sincronizar membros','btn',!liveNetwork700())+'</div></div><div class="clanMissionStats700">'+stat('flag','PARTIDAS',d.total.games)+stat('trophy','VITÓRIAS',d.total.wins)+stat('swords','ABATES',d.total.kills)+'</div><div class="clanMissionGrid700">'+cards+'</div><p class="clanMissionFoot700">Renova na segunda-feira às 0h de Brasília. Um resgate por conta e objetivo semanal; contribuições conhecidas pelo histórico sincronizado P2P, não ranking global.</p></section>';
 }
 club=function(){
   const uid=profile.accountId,hasClan=!!profile.clan&&A.clanIdValid(profile.clanId),c=hasClan?clanData25():null,leader=c?.leader===uid;
   const draft=page==='club'?el('clanText25')?.value||'':'';
   const oldClan=openedClanId,oldTab=openedTab;
   if(page!=='club'||clubTab57==='tower'||hasClan&&openedClanId!==profile.clanId){clubTab57=hasClan?'chat':'roster';confirmClan57=''}
   openedClanId=hasClan?profile.clanId:'';openedTab=clubTab57;
   if(oldClan!==openedClanId){clanMemberQuery700='';clanMemberOrder700='role'}
   if(c){roster();if(!['chat','roster','missions','manage','cups'].includes(clubTab57))clubTab57='chat'}
   const journey=c?A.clanSummary6812?.(profile):null;
   let contents='';
   if(clubTab57==='cups')contents=competitionTabs700()+'<section class="clanCompetition700">'+competition57()+'</section>';
   else if(!c)contents=noClan();
   else if(clubTab57==='chat'){
     const connected=liveNetwork700();
     contents='<div class="clanDashboard700 guildChatDashboard700"><section class="clanChat700"><header><div class="clanChatTitle700"><span>#</span><div><small>CANAL</small><h3>Geral</h3></div></div><span class="clanConnection700 '+(connected?'connected700':'')+'"><i></i>'+ (connected?'P2P conectado':'Local · sem conexão')+'</span></header><div class="social25log" role="log" aria-label="Histórico conhecido do clã">'+chatLog(c)+'</div><div class="clanCompose700"><input id="clanText25" aria-label="Mensagem ao clã" maxlength="240" placeholder="Mensagem para o clã…">'+button('s25message','Enviar ⟶','btn hot')+'</div><div class="clanChatFoot700"><small>Histórico conhecido salvo no perfil · entrega a membros conectados</small><small id="clanChar700">0/240</small></div></section><aside class="clanMembersPane700 guildPresencePane700"><header><div><small>ESQUADRÃO</small><h3>Presença</h3></div><span id="clanCount700">…</span></header><div id="clanRoster700"></div><small class="clanPresenceNote700">Presença confirmada apenas para contatos verificados.</small></aside></div>';
   }else if(clubTab57==='roster'){
     contents='<div class="guildRosterTop700"><div><small>INTEGRANTES</small><h3 id="clanCount700">…</h3></div>'+button('clanRefresh700','Atualizar troféus','btn')+'</div><div class="clanRosterActions700">'+(leader?'<input id="clanPlayer57" maxlength="16" placeholder="AIRA-XXXXX.XXXXX" aria-label="ID do jogador">'+button('s25invite','Convidar por ID','btn hot')+button('friends','Convidar amigos','btn'):button('s25refresh','Sincronizar com líder','btn'))+'</div><div class="clanRosterFilter700"><label>⌕ <input id="clanMemberFind700" placeholder="Buscar membro" aria-label="Buscar membro" value="'+esc(clanMemberQuery700)+'"></label><select id="clanMemberSort700" aria-label="Ordenar membros"><option value="role"'+(clanMemberOrder700==='role'?' selected':'')+'>Por cargo</option><option value="cups"'+(clanMemberOrder700==='cups'?' selected':'')+'>Mais troféus conhecidos</option></select></div><div class="clanMemberList700" id="clanRoster700"></div>';
   }else if(clubTab57==='missions'){
     contents=competitionTabs700()+missions700(journey);
   }else{
     const end=leader?'Encerrar clã':'Sair do clã';
     contents='<div class="guildSettingsIdentity700"><div><small>ID DO CLÃ</small><code>'+esc(profile.clanId)+'</code></div>'+button('s25copy','Copiar ID','btn')+'</div><div class="clanManage700">'+(leader?'<section><h3>Identidade e emblema</h3>'+crestChoices57(c.crest||0)+'<textarea id="clanDesc25" maxlength="300" placeholder="Descrição e regras">'+esc(c.description)+'</textarea>'+button('s25desc','Salvar descrição','btn hot')+'</section>':'<section><h3>Regras do clã</h3><p>'+esc(c.description||'Sem descrição.')+'</p></section>')+(leader||c.captains?.[uid]?'<section><h3>Aviso fixado</h3><input id="notice57" maxlength="120" placeholder="Aviso fixado" value="'+esc(c.notice||'')+'">'+button('s25pin','Fixar','btn hot')+'</section>':'')+'<section class="clanDanger700"><h3>'+end+'</h3>'+(confirmClan57==='leave'?'<p>Confirmar? '+(leader?'O clã será encerrado.':'Você sairá do clã.')+'</p>'+button('s25leave','Confirmar','danger57')+button('s25confirm:','Cancelar','btn'):button('s25confirm:leave',end,'danger57'))+'</section></div>';
   }
   const level=journey?.level||1,xp=journey?.total.xp||0;
   const hero=c?'<div class="clanHero700 guildIdentity700"><div class="guildBannerNotch700"><span>•</span> AIRA <span>•</span></div><div class="clanShield700" aria-label="Emblema do clã"><div>'+badge(crests57[c.crest||0]||'crown')+'</div><span class="clanLevelTag700">NÍVEL '+fmt(level)+'</span></div><div class="clanTitle700"><h2>'+esc(profile.clan)+'</h2><div class="clanLevelBar700"><progress value="'+xp%1000+'" max="1000"></progress><small>'+fmt(xp%1000)+' / 1.000 XP</small></div></div><div class="clanStats700"><article class="clanCups700"><small id="clanTotalLabel700">TROFÉUS CONHECIDOS</small><b>'+badge('trophy')+'<span id="clanTotal700">…</span></b><small id="clanCoverage700">Calculando…</small></article></div></div>':'<div class="clanIntro700 guildIdentity700"><div class="clanIntroBadge700">'+badge('crown')+'</div><div><small>QUARTEL-GENERAL</small><h2>Comunidade AIRA</h2><p>Crie ou entre em um clã.</p></div></div>';
   const key=clubTab57==='missions'?'cups':clubTab57;
   const [label,i]=!c&&key==='roster'?['Meu clã','crown']:({chat:['Chat','friends'],roster:['Membros','heroes'],cups:['Competições','trophy'],manage:['Configurações','gear']}[key]||['Meu clã','crown']);
   const pin=c?.notice&&key==='chat'?'<div class="clanNotice700">'+badge('star')+' <b>Aviso fixado</b> '+esc(c.notice)+'</div>':'';
   panel('club','Comunidade','<div class="clan700 guildHall700"><aside class="guildSidebar700">'+hero+tabs(hasClan)+'</aside><main class="guildMain700"><div class="guildMainHeader700"><div class="guildMainTitle700">'+badge(i)+'<h2>'+label+'</h2></div>'+(c?'<span class="guildRole700">'+(leader?'Líder':c.captains?.[uid]?'Capitão':'Membro')+'</span>':'')+'</div>'+pin+'<section class="clanView700 '+(key==='chat'?'guildViewChat700':'')+'">'+contents+'</section></main></div>');
   if(oldClan!==openedClanId||oldTab!==openedTab){const body=document.querySelector('#modal .content');if(body)body.scrollTop=0}
   if(!c){const search=el('clanSearch916'),name=el('clanName');if(search){search.oninput=e=>{clanSearchQuery916=e.target.value;++clanSearchToken916;clanSearchBusy916=false;clanSearchRows916=[];clanSearchState916='';renderDirectory916()};search.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();void searchDirectory916()}}}if(name)name.oninput=e=>{clanNameDraft916=e.target.value};renderDirectory916()}
   if(cloudClan916())void syncDirectory916();
   if(c){if(el('clanText25')){el('clanText25').value=draft;el('clanText25').oninput=chatCounter700;refreshClan28()}if(el('clanMemberFind700'))el('clanMemberFind700').oninput=e=>{clanMemberQuery700=e.target.value;paintTrophies()};if(el('clanMemberSort700'))el('clanMemberSort700').onchange=e=>{clanMemberOrder700=e.target.value;paintTrophies()};paintTrophies();refreshTrophies()}
 };
 pages.club=club;
 const originalPacket=clanPacket57;
 clanPacket57=function(d){
   if(cloudClan916()&&['clanSync','clanJoin','clanLeave','clanRemove','clanAsk','clanNotice'].includes(d?.kind)){
     if(!profile.clan||d.clanId!==profile.clanId)return false;
     const c=clanData25();
     if(d.kind==='clanSync'){if(d.from!==c.leader||!Object.hasOwn(c.members,d.from))return false;for(const m of (Array.isArray(d.messages)?d.messages:[]).slice(-30))storeMessage25(m,true);saveClub();if(el('clanText25'))refreshClan28();void syncDirectory916(true);return true}
     if(d.kind==='clanAsk'){if(c.leader!==profile.accountId||!Object.hasOwn(c.members,d.from))return false;syncClan28();return true}
     void syncDirectory916(true);return false;
   }
   const ok=originalPacket(d);
   if(ok&&page==='club'&&['clanSync','clanJoin','clanLeave','clanRemove'].includes(d.kind)){
     club();if(profile.clan)refreshTrophies(true);
   }else if(ok&&page==='club'&&clubTab57==='missions'&&['journeyClan','journeyClanAsk'].includes(d.kind)){club()}return ok
 };
 const priorClick=click;
 click=async function(cmd){
   if(cmd.startsWith('clanDirectoryTab916:')){const key=cmd.split(':')[1];if(page==='club'&&!profile.clan&&['search','create'].includes(key)){clanDirectoryTab916=key;club()}return}
   if(cmd==='clanSearch916'){await searchDirectory916();return}
   if(cmd.startsWith('clanJoin916:')){const id=cmd.split(':')[1];if(page==='club'&&clanSearchRows916.some(r=>r.id===id&&r.memberCount<50))await joinClanUI916(id);return}
   if(cmd==='s25make'){await createClanUI916();return}
   if(cmd==='s25leave'&&!window.localAira){await leaveClanUI916();return}
   if(cmd.startsWith('s25kick:')&&!window.localAira){await kickClanUI916(cmd.split(':')[1]);return}
   if(profile.clan&&!window.localAira&&['s25crest','s25desc','s25pin','s25role'].includes(cmd.split(':')[0])){await updateClanUI916(cmd);return}
   if(cmd==='s25refresh'&&cloudClan916()){const ok=await syncDirectory916(true);if(ok)toast('Dados do clã atualizados.');else toast('Não foi possível sincronizar.');if(page==='club')club();return}
   if(cmd.startsWith('clanClaim700:')){if(page==='club'&&clubTab57==='missions'&&profile.clan&&!activeGame){const index=Number(cmd.split(':')[1]);if(A.claimClan6812(profile,index)){saveClub();home();toast('Recompensa do clã recebida!')}club()}return}
   if(cmd==='clanMissionSync700'){if(page==='club'&&clubTab57==='missions'&&profile.clan){if(!liveNetwork700())return toast('Rede social indisponível.');const d=A.clanSummary6812(profile);if(d){const ids=Object.keys(d.roster).filter(id=>valid(id)&&id!==profile.accountId);for(const id of ids)notifyMember57(id,{kind:'journeyClanAsk',progress:{...d.self}});toast(ids.length?'Solicitação enviada aos membros conectados.':'Você é o único membro.')}}return}
   if(cmd==='clanRefresh700'){if(profile.clan){if(cloudClan916())await syncDirectory916(true);else if(clanData25().leader===profile.accountId)syncClan28();else if(socialPeer?.open)notifyMember57(clanData25().leader,{kind:'clanAsk'});await refreshTrophies(true)}return}
   const localEnd=cmd==='s25leave'&&window.localAira&&profile.clan&&confirmClan57==='leave'&&clanData25().leader===profile.accountId?profile.clanId:null;
   const result=await priorClick(cmd);
   if(localEnd&&!profile.clan&&profile.localClanDirectory916?.[localEnd]){profile.localClanDirectory916[localEnd].active=false;saveClub()}
   if(cmd.startsWith('s25crest:')&&page==='club'&&profile.clan){const target=document.querySelector('.clanShield700>div');if(target)target.innerHTML=badge(crests57[clanData25().crest||0]||'crown')}
   return result
 };
})();
