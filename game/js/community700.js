'use strict';
(()=>{
 const amount=n=>typeof n==='number'&&Number.isSafeInteger(n)&&n>=0?n:typeof n==='string'&&/^\d{1,15}$/.test(n)?Number(n):null;
 const valid=id=>A.playerIdValid(id);
 A.clanTrophySummary700=(ids,rows)=>{
   let total=0n,known=0;const list=[...new Set(ids.filter(valid))];
   for(const id of list){const n=amount(rows[id]?.trophies);if(n!==null){total+=BigInt(n);known++}}
   return {total:total.toString(),known,count:list.length,complete:known===list.length};
 };
 if(typeof window==='undefined'||typeof pages==='undefined')return;
 const fmt=n=>{try{return BigInt(n).toLocaleString('pt-BR')}catch{return '—'}};
 const esc=esc25;
 const badge=type=>icon(type);
 const cache=new Map();let loadToken=0,openedClanId='',openedTab='';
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
 function chatLog(c){
   return c.messages.length?c.messages.map(m=>{
     const mine=typeof m.id==='string'&&m.id.startsWith(profile.accountId+'-');
     const at=Number(m.at),time=Number.isFinite(at)&&at>0?new Date(at).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}):'';
     return '<article class="clanMsg700 '+(mine?'mine':'')+'"><span class="clanMsgIcon700">'+badge(mine?'star':'friends')+'</span><div><header><b>'+esc(m.name)+'</b><small>'+esc(time)+'</small></header><p>'+esc(m.text)+'</p></div></article>'
   }).join(''):'<div class="clanEmpty700"><b>'+badge('friends')+'</b><h3>Este é o ponto de encontro do seu clã.</h3><p>Envie a primeira mensagem e reúna sua equipe.</p></div>';
 }
 log57=chatLog;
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
 function memberRow(id,d,full){
   const uid=profile.accountId,c=clanData25(),n=amount(d.rows[id]?.trophies),who=role(id,d),self=id===uid,local=Object.hasOwn(c.members,id);
   return '<article class="clanMember700"><span class="clanMemberBadge700 '+(who==='Líder'?'chief':'')+'">'+badge(who==='Líder'?'crown':who==='Capitão'?'star':'friends')+'</span><div class="clanMemberName700"><b>'+esc(names(id,d))+(self?' <small>Você</small>':'')+'</b><span>'+who+(local?'':' • Sincronização pendente')+'</span>'+(full?'<code>'+esc(id)+'</code>':'')+'</div><div class="clanMemberCups700"><b>'+badge('trophy')+(n===null?'—':fmt(n))+'</b><small>'+esc(d.rows[id]?.source||'Não consultado')+'</small></div>'+(full&&local&&!self?'<div class="clanMemberTools700">'+(room?.host&&!room.live?button('s25team:'+id,'Equipe','soft57'):'')+(c.leader===uid?(confirmClan57===id?button('s25kick:'+id,'Confirmar remoção','danger57')+button('s25confirm:','Cancelar','soft57'):button('s25role:'+id,c.captains?.[id]?'Rebaixar':'Promover','soft57')+button('s25confirm:'+id,'Remover','soft57')):'')+'</div>':'')+'</article>';
 }
 function paintTrophies(){
   if(page!=='club'||!profile.clan||!el('clanTotal700'))return;
   const d=viewState();localKnown(d);const ids=idsFor(d),s=A.clanTrophySummary700(ids,d.rows);
   const leader=clanData25().leader===profile.accountId;
   const exact=s.complete&&(leader||d.bulk);
   const stale=ids.some(id=>d.rows[id]?.source==='Último valor conhecido');
   el('clanTotal700').textContent=fmt(s.total);el('clanTotalLabel700').textContent=exact&&!stale?'TROFÉUS DO CLÃ':s.complete?'TOTAL CONHECIDO':'SUBTOTAL CONHECIDO';
   el('clanCoverage700').textContent=(d.loading?'Atualizando • ':'')+s.known+'/'+s.count+' membros com valor'+(d.bulk?' • lista salva do líder':leader?' • lista de membros do líder':' • lista local; sincronize com o líder')+(stale?' • há valores não atualizados':'');
   el('clanCount700').textContent=ids.length+' / 50';
   const root=el('clanRoster700');if(root){const full=clubTab57==='roster';root.innerHTML=ids.map(id=>memberRow(id,d,full)).join('')}
   if(el('clanRefresh700')){el('clanRefresh700').disabled=d.loading;el('clanRefresh700').textContent=d.loading?'Consultando…':'Atualizar troféus'}
 }
 function tabs(hasClan){
   return '<nav class="clanTabs700">'+(hasClan?[['chat','Chat'],['roster','Membros'],['manage','Gestão'],['cups','Competições']]:[['roster','Meu clã'],['cups','Competições']]).map(([k,n])=>button('s25tab:'+k,n,'soft57 '+(clubTab57===k?'picked':''))).join('')+(hasClan?button('journeyClan6812','Nível e missões','soft57'):'')+button('journeyRank6812','Rankings','soft57')+'</nav>';
 }
 function heading(title,sub){return '<header class="clanSectionHead700"><div><small>COMUNIDADE AIRA</small><h2>'+esc(title)+'</h2><p>'+esc(sub)+'</p></div></header>'}
 function noClan(){
   return '<div class="clanJoin700"><section>'+badge('crown')+'<small>FUNDAR UMA BANDEIRA</small><h2>Crie seu clã</h2><p>Escolha o emblema que vai representar a sua equipe.</p>'+crestChoices57(crest57)+'<label>Nome do clã<input id="clanName" maxlength="16" placeholder="Ex.: Guardiões AIRA"></label>'+button('s25make','Fundar clã','btn hot')+'</section><section>'+badge('friends')+'<small>ENCONTRE SEU GRUPO</small><h2>Entre por convite</h2><p>Compartilhe o ID com o líder e aceite o convite na aba Amigos.</p><code>'+esc(profile.accountId)+'</code><div>'+button('copy57','Copiar meu ID','btn')+button('s25inbox','Convites • '+inbox25().filter(x=>x.kind==='clan').length,'btn hot')+'</div></section></div>';
 }
 club=function(){
   const uid=profile.accountId,hasClan=!!profile.clan&&A.clanIdValid(profile.clanId),c=hasClan?clanData25():null,leader=c?.leader===uid;
   const draft=page==='club'?el('clanText25')?.value||'':'';
   const oldClan=openedClanId,oldTab=openedTab;
   if(page!=='club'||clubTab57==='tower'||hasClan&&openedClanId!==profile.clanId){clubTab57=hasClan?'chat':'roster';confirmClan57=''}
   openedClanId=hasClan?profile.clanId:'';openedTab=clubTab57;
   if(c){roster();if(!['chat','roster','manage','cups'].includes(clubTab57))clubTab57='chat'}
   let contents='';
   if(clubTab57==='cups')contents=competition57();
   else if(!c)contents=noClan();
   else if(clubTab57==='chat'){
     contents='<div class="clanDashboard700"><section class="clanChat700"><header><div><small>CANAL DO CLÃ</small><h3>'+badge('friends')+' Chat geral</h3></div><span>Mensagens P2P</span></header><div class="social25log">'+chatLog(c)+'</div><div class="clanCompose700"><input id="clanText25" aria-label="Mensagem ao clã" maxlength="240" placeholder="Converse com o clã…">'+button('s25message','Enviar','btn hot')+'</div><small>Entrega em tempo real para membros conectados; o histórico conhecido permanece salvo.</small></section><aside class="clanMembersPane700"><h3>Integrantes</h3><div id="clanRoster700"></div>'+button('s25tab:roster','Ver todos os membros','btn')+'</aside></div>';
   }else if(clubTab57==='roster'){
     contents=heading('Membros do clã','Troféus individuais, cargos e convites.')+'<div class="clanRosterActions700">'+(leader?'<input id="clanPlayer57" maxlength="16" placeholder="AIRA-XXXXX.XXXXX" aria-label="ID do jogador">'+button('s25invite','Convidar por ID','btn hot')+button('friends','Convidar amigos','btn'):button('s25refresh','Sincronizar com líder','btn'))+'</div><div class="clanMemberList700" id="clanRoster700"></div>';
   }else{
     const end=leader?'Encerrar clã':'Sair do clã';
     contents=heading('Administração','Identidade, regras, aviso e membros.')+'<div class="clanManage700">'+(leader?'<section><h3>Identidade e emblema</h3>'+crestChoices57(c.crest||0)+'<textarea id="clanDesc25" maxlength="300" placeholder="Descrição e regras">'+esc(c.description)+'</textarea>'+button('s25desc','Salvar descrição','btn hot')+'</section>':'<section><h3>Regras do clã</h3><p>'+esc(c.description||'Sem descrição.')+'</p></section>')+(leader||c.captains?.[uid]?'<section><h3>Aviso fixado</h3><input id="notice57" maxlength="120" placeholder="Aviso fixado" value="'+esc(c.notice||'')+'">'+button('s25pin','Fixar','btn hot')+'</section>':'')+'<section class="clanDanger700"><h3>'+end+'</h3>'+(confirmClan57==='leave'?'<p>Confirmar? '+(leader?'O clã será encerrado.':'Você sairá do clã.')+'</p>'+button('s25leave','Confirmar','danger57')+button('s25confirm:','Cancelar','btn'):button('s25confirm:leave',end,'danger57'))+'</section></div>';
   }
   const level=c?A.clanSummary6812?.(profile)?.level||1:0;
   const hero=c?'<div class="clanHero700"><div class="clanShield700"><div>'+badge(crests57[c.crest||0]||'crown')+'</div></div><div class="clanTitle700"><small>QUARTEL-GENERAL • CLÃ AIRA</small><h2>'+esc(profile.clan)+'</h2><p>'+esc(c.description||'Juntos por uma bandeira.')+'</p><code>'+esc(profile.clanId)+'</code> '+button('s25copy','Copiar ID','btn')+'</div><div class="clanStats700"><article><small id="clanTotalLabel700">TROFÉUS CONHECIDOS</small><b>'+badge('trophy')+'<span id="clanTotal700">…</span></b><small id="clanCoverage700">Calculando…</small></article><article><small>MEMBROS</small><b>'+badge('friends')+'<span id="clanCount700">…</span></b><small>Nível '+level+'</small></article><button id="clanRefresh700" data-do="clanRefresh700" class="btn">Atualizar troféus</button></div></div>':'<div class="clanIntro700">'+badge('crown')+'<div><small>COMUNIDADE AIRA</small><h2>Sua bandeira começa aqui.</h2><p>Forme um clã, converse, reúna a equipe e conquiste troféus juntos.</p></div></div>';
   panel('club','Comunidade','<div class="clan700">'+hero+tabs(hasClan)+(c?.notice?'<div class="clanNotice700">'+badge('star')+' <b>Aviso fixado</b> '+esc(c.notice)+'</div>':'')+'<section class="clanView700">'+contents+'</section></div>');
   if(oldClan!==openedClanId||oldTab!==openedTab){const body=document.querySelector('#modal .content');if(body)body.scrollTop=0}
   if(c){if(el('clanText25')){el('clanText25').value=draft;refreshClan28()}paintTrophies();refreshTrophies()}
 };
 pages.club=club;
 const originalPacket=clanPacket57;
 clanPacket57=function(d){
   const ok=originalPacket(d);
   if(ok&&page==='club'&&['clanSync','clanJoin','clanLeave','clanRemove'].includes(d.kind)){
     club();if(profile.clan)refreshTrophies(true);
   }return ok
 };
 const priorClick=click;
 click=async function(cmd){
   if(cmd==='clanRefresh700'){if(profile.clan){if(clanData25().leader===profile.accountId)syncClan28();else if(socialPeer?.open)notifyMember57(clanData25().leader,{kind:'clanAsk'});await refreshTrophies(true)}return}
   return priorClick(cmd)
 };
})();
