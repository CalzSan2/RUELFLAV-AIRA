'use strict';
(()=>{
 const $=id=>document.getElementById(id), msg=$('accountMessage');
 // Separate local and authenticated receipts: the local profile never claims
 // the account's online coupon. Never award online based on a browser flag.
 const cloudPromo='_airaPromo123321Receipt';
 const promoReward=p=>{
   const gems=Number(p.gems??0),wild=Number(p.wild701??0);
   if(!Number.isSafeInteger(gems)||gems<0||!Number.isSafeInteger(wild)||wild<0||
      !Number.isSafeInteger(gems+4000)||!Number.isSafeInteger(wild+6))throw Error('Saldo inválido. Contate o suporte.');
   p.gems=gems+4000;p.wild701=wild+6;
 };
 // Compatibility entry point for older wrappers. The promotion is closed.
 async function retiredPromo(){throw Error('Este código promocional foi encerrado.');}
 async function loadGame(local){
   const files=window.airaScripts.map(src=>src.startsWith('js/realtime.js')?'vendor/peerjs.min.js':src)
   // Fetch ahead without allowing a later script to execute out of order.
   if(location.protocol!=='file:')for(const file of files){
     const hint=document.createElement('link');hint.rel='preload';hint.as='script';hint.href=file;document.head.append(hint)
   }
   for(const file of files){
     await new Promise((ok,fail)=>{const script=document.createElement('script');script.onload=ok;script.onerror=()=>fail(Error('Falha ao carregar '+file));script.src=file;document.body.appendChild(script)})
   }
   await window.recoverForfeits916?.();
   $('accountGate').hidden=true;$('accountStatus').hidden=false
 }
 if(!window.supabase){msg.textContent='Não foi possível carregar o serviço de contas. Recarregue a página.';return;}
 const db=supabase.createClient('https://gcmzeaeaznnvjwjwirag.supabase.co','sb_publishable_9dVrvY6liN2d8B0rYI9Sfg_q6mpxW8O');
 window.airaDB=db;
 let signup=false, starting=false, user, pending={}, running=false, failed=false,ownerSyncBusy=false,ownerSyncMissing=false;
 // Owner operations are stamped by the database trigger. Never replace the
 // active profile with a possibly stale full snapshot: merge only controlled
 // resource deltas, newly granted Xunks and the server revision.
 const ownerFields=['coins','gems','trophies'];
 const asRevision=p=>{const n=Number(p?._airaOwnerRev||0);return Number.isSafeInteger(n)&&n>=0?n:0};
 const liveProfile=()=>{try{return typeof profile!=='undefined'?profile:null}catch{return null}};
 const replicas=()=>[...new Set([liveProfile(),cloud.data.profile,pending.profile].filter(p=>p&&typeof p==='object'))];
 function addOwnerDelta(p,field,delta){
   if(!ownerFields.includes(field)||!Number.isSafeInteger(delta))return;
   const prior=Number(p[field]||0);p[field]=Math.max(0,(Number.isFinite(prior)?prior:0)+delta)
 }
 function addOwnerItem(p,item){
   if(!/^hero:([0-9]|[12][0-9]|3[0-5])$/.test(String(item)))return;
   if(!Array.isArray(p.items))p.items=[];
   if(!p.items.includes(item))p.items.push(item)
 }
 function ownerRefresh(){
   try{if(typeof home==='function'&&!activeGame&&!el('home').hidden&&!el('home').inert)home();
      if(typeof toast==='function')toast('Atualização de recursos recebida da administração');
   }catch{}
 }
 function mergeOwnerSaved(sent,stored){
   const before=asRevision(sent),after=asRevision(stored);
   if(after<=before)return false;
   const adds=Array.isArray(stored.items)?stored.items.filter(k=>!sent.items?.includes(k)):[];
   const deltas=Object.fromEntries(ownerFields.map(field=>[field,Number(stored[field]||0)-Number(sent[field]||0)]));
   let changed=false;
   for(const p of replicas()){
     if(asRevision(p)!==before)continue;
     for(const field of ownerFields)addOwnerDelta(p,field,deltas[field]);
     for(const item of adds)addOwnerItem(p,item);
     p._airaOwnerRev=after;changed=true;
   }
   return changed
 }
 function applyOwnerOps(ops){
   let changed=false;
   for(const p of replicas())for(const op of ops){
     const rev=Number(op.rev);
     if(!Number.isSafeInteger(rev)||rev<=asRevision(p))continue;
     if(op.field)addOwnerDelta(p,op.field,Number(op.delta));
     else if(op.item)addOwnerItem(p,op.item);
     p._airaOwnerRev=rev;changed=true
   }
   return changed
 }
 const cloud=window.airaCloud={data:{},authenticated:false,save(key,value){
   const copy=JSON.parse(JSON.stringify(value));cloud.data[key]=copy;pending[key]=copy;flush();
 },syncOwner,claimLobbyPromo:retiredPromo};
 let clanBusy916=false;
 const clanRev916=p=>Number.isSafeInteger(Number(p?._airaClan916Rev))&&Number(p._airaClan916Rev)>=0?Number(p._airaClan916Rev):0;
 function mergeClan916(r,extra=[],charge=false){
   if(!r||typeof r!=='object'||!Number.isSafeInteger(Number(r.revision)))throw Error('Resposta do cadastro de clãs inválida.');
   const c=r.clan,rev=Number(r.revision),live=liveProfile();
   for(const p of new Set([...replicas(),...extra].filter(Boolean))){
     const prior=clanRev916(p);if(prior>rev)continue;
     if(r.legacy&&!c){p._airaClan916Rev=rev;continue;}
     if(c&&(!/^AIRA-C-[A-Z0-9]{7}$/.test(c.id)||typeof c.name!=='string'||typeof c.members!=='object'))throw Error('Clã inválido.');
     if(rev>prior){
       if(charge&&r.charged===500&&Number.isSafeInteger(Number(p.gems))){p.gems=Math.max(0,Number(p.gems)-500)}
       else if(!p.clanId&&c&&Number.isSafeInteger(Number(r.serverGems)))p.gems=Number(r.serverGems);
       p.clanRoster=[];
     }
     p._airaClan916Rev=rev;
     if(c){
       p.clan=c.name;p.clanId=c.id;p.clanData??={};
       const old=p.clanData[c.id]||{};
       p.clanData[c.id]={...old,leader:c.leader,crest:c.crest,description:c.description,notice:c.notice,members:c.members||{},captains:c.captains||{},messages:Array.isArray(old.messages)?old.messages:[]};
     }else{p.clan='';p.clanId='';p.clanRoster=[]}
   }
   return r;
 }
 async function clanRpc916(n,args={}){
   if(!user||!cloud.authenticated||!navigator.onLine)throw Error('Entre online para acessar a busca de clãs.');
   const {data,error}=await db.rpc(n,args);
   if(error){if(['PGRST202','42883','42P01'].includes(error.code))throw Error('Cadastro de clãs ainda indisponível.');throw Error(error.message||'Falha no cadastro de clãs.')}
   return data;
 }
 cloud.searchClans916=async(term='')=>{const r=await clanRpc916('aira_clan_search916',{p_term:String(term).slice(0,16)});return Array.isArray(r)?r:[]};
 cloud.getClan916=async()=>{if(clanBusy916)return null;const r=await clanRpc916('aira_clan_get916');return mergeClan916(r)};
 async function clanMutation916(action,o={}){
   if(clanBusy916)throw Error('Aguarde a operação anterior.');
   clanBusy916=true;
   try{
     // Finish all previous profile writes before the authoritative debit.
     for(let i=0;i<120&&(running||ownerSyncBusy||Object.keys(pending).length);i++){
       if(!running&&!ownerSyncBusy&&Object.keys(pending).length)await flush();
       if(failed)throw Error('Salve seu progresso antes de alterar o clã.');
       if(running||ownerSyncBusy||Object.keys(pending).length)await new Promise(r=>setTimeout(r,100));
     }
     if(running||ownerSyncBusy||Object.keys(pending).length)throw Error('Aguarde o salvamento do perfil.');
     ownerSyncBusy=true;
     const req=String(o.requestId||crypto.randomUUID());
     const r=await clanRpc916('aira_clan_mutate916',{p_action:action,p_request:req,p_id:action==='create'?(o.id||A.identityCode(true)):(o.id||null),p_name:o.name??null,p_crest:Number(action==='crest'?o.value:o.crest)||0,p_player:o.playerId||null,p_value:o.value==null?null:String(o.value)});
     return mergeClan916(r,[],action==='create');
   }finally{ownerSyncBusy=false;clanBusy916=false;if(Object.keys(pending).length)flush()}
 }
 cloud.createClan916=o=>clanMutation916('create',o);
 cloud.joinClan916=o=>clanMutation916('join',o);
 cloud.leaveClan916=o=>clanMutation916('leave',o);
 cloud.kickClan916=o=>clanMutation916('kick',o);
 cloud.updateClan916=o=>clanMutation916(o.action,o);
 async function promoStatus(){
   const {data,error}=await db.rpc('aira_promo123321_status_v1');
   if(error||!data?.claimed||typeof data.receipt!=='string'||!data.receipt)
     throw Error('Cupom: sincronização pendente. Recarregue o jogo.');
   return data;
 }
 function mergePromo(result,extra=[]){
   if(!result?.claimed||typeof result.receipt!=='string'||!result.receipt)throw Error('Recibo de resgate inválido.');
   for(const p of new Set([...replicas(),...extra].filter(Boolean))){
     if(p[cloudPromo]===result.receipt)continue;
     // If the current profile was restored/deleted, the ledger still prevents
     // another grant. Recover its receipt without granting a second reward.
     if(result.credited)promoReward(p);
     p[cloudPromo]=result.receipt;
   }
 }
 async function flush(){
   if(running||ownerSyncBusy||!user)return;
   running=true;failed=false;$('cloudStatus').textContent='Salvando…';let changed=false,inFlight=null;
   try{
     while(Object.keys(pending).length){
       const batch=inFlight=pending;pending={};
       let {data,error}=await db.from('aira_saves').upsert(Object.entries(batch).map(([slot,data])=>({user_id:user.id,slot,data})),{onConflict:'user_id,slot'}).select('slot,data');
       if(error?.code==='P0001'&&error.message?.includes('AIRA_PROMO123321_STALE')&&batch.profile){
         mergePromo(await promoStatus(),[batch.profile]);
         ({data,error}=await db.from('aira_saves').upsert(Object.entries(batch).map(([slot,data])=>({user_id:user.id,slot,data})),{onConflict:'user_id,slot'}).select('slot,data'));
         changed=true;
       }
       if(error?.code==='P0001'&&error.message?.includes('AIRA_CLAN916_STALE')&&batch.profile){
         mergeClan916(await clanRpc916('aira_clan_get916'),[batch.profile]);
         ({data,error}=await db.from('aira_saves').upsert(Object.entries(batch).map(([slot,data])=>({user_id:user.id,slot,data})),{onConflict:'user_id,slot'}).select('slot,data'));
         changed=true;
       }
       if(error)throw error;inFlight=null;
       if(batch.profile&&Array.isArray(data)){
         const stored=data.find(r=>r.slot==='profile')?.data;
         if(stored){changed=mergeOwnerSaved(batch.profile,stored)||changed;cloud.confirmedForfeits916=stored.forfeitReceipts916||[];window.forfeitAck916?.(stored);}
       }
     }
     $('cloudStatus').textContent='Progresso salvo'
   }catch(e){if(inFlight)pending={...inFlight,...pending};failed=true;$('cloudStatus').textContent='Falha ao salvar: '+e.message}
   finally{running=false;if(changed)ownerRefresh()}
 }
 async function syncOwner(force=false){
   // Serialize with profile writes. A new save during this request is queued
   // and rebased over these changes before it is sent.
   if(!user||!cloud.authenticated||running||ownerSyncBusy||(!force&&ownerSyncMissing))return;
   ownerSyncBusy=true;let changed=false;
   try{
     for(let i=0;i<100;i++){
       const list=replicas();if(!list.length)break;
       const known=Math.min(...list.map(asRevision));
       const {data,error}=await db.rpc('aira_owner_sync_v1',{p_known_rev:known});
       if(error){
         if(['PGRST202','42883'].includes(error.code)||/could not find.*function/i.test(error.message||''))ownerSyncMissing=true;
         break
       }
       ownerSyncMissing=false;if(!data?.ok||!Array.isArray(data.ops))break;
       changed=applyOwnerOps(data.ops)||changed;if(!data.more||!data.ops.length)break;
     }
   }catch{}finally{ownerSyncBusy=false;if(changed)ownerRefresh();if(Object.keys(pending).length)flush()}
 }
 setInterval(()=>{if(Object.keys(pending).length)flush();else syncOwner()},7000);
 window.addEventListener('beforeunload',e=>{if(running||Object.keys(pending).length){e.preventDefault();e.returnValue='';}});
 async function start(session){if(starting||!session)return;window.onlineStarting=starting=true;try{user=session.user;cloud.accountKey='user:'+user.id;const {data,error}=await db.from('aira_saves').select('slot,data').eq('user_id',user.id);if(error)throw error;cloud.data=Object.fromEntries(data.map(r=>[r.slot,r.data]));cloud.confirmedForfeits916=cloud.data.profile?.forfeitReceipts916||[];if(!cloud.data.profile){try{const old=JSON.parse(localStorage.getItem('aira-owner-profile')||'null');if(old?.items&&confirm('Importar progresso local antigo para esta conta?')){for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('aira-owner-')){try{cloud.save(k.slice(11),JSON.parse(localStorage.getItem(k)))}catch{}}}}}catch{}}if(!cloud.data.profile)cloud.data.profile={name:user.user_metadata?.name||'Jogador'};await loadGame(false);cloud.authenticated=true;cloud.save('profile',typeof profile!=='undefined'?profile:cloud.data.profile);window.airaPresenceStart703?.();if(typeof socialStart25==='function'&&!academy60.required())socialStart25();$('accountGate').hidden=true;$('accountStatus').hidden=false;}catch(e){msg.textContent='Não foi possível iniciar: '+e.message+' — confira a configuração e recarregue.';window.onlineStarting=starting=false;}}
 $('accountToggle').onclick=()=>{signup=!signup;$('accountName').hidden=!signup;$('accountName').required=signup;$('accountSubmit').textContent=signup?'Cadastrar':'Entrar';$('accountToggle').textContent=signup?'Já tenho conta':'Criar conta';$('accountTogglePrompt').textContent=signup?'Já possui uma conta?':'Ainda não tem uma conta?';$('accountForm').querySelector('header h1').textContent=signup?'Crie sua conta':'Bem-vindo ao AIRA';$('accountForm').querySelector('header p').textContent=signup?'Comece sua jornada e salve seu progresso.':'Entre na sua conta para continuar.';$('accountPassword').autocomplete=signup?'new-password':'current-password';};
 $('accountForm').onsubmit=async e=>{e.preventDefault();$('accountSubmit').disabled=true;msg.textContent='Conectando…';try{const email=$('accountEmail').value.trim(),password=$('accountPassword').value;const {data,error}=signup?await db.auth.signUp({email,password,options:{data:{name:$('accountName').value.trim()},emailRedirectTo:location.href.split('#')[0]}}):await db.auth.signInWithPassword({email,password});if(error)throw error;if(data.session)await start(data.session);else msg.textContent='Confirme o cadastro pelo e-mail e depois entre na conta.';}catch(e){msg.textContent=e.message;}finally{$('accountSubmit').disabled=false;}};
 $('accountLogout').onclick=async()=>{if(running||ownerSyncBusy||Object.keys(pending).length){await flush();if(running||ownerSyncBusy||failed||Object.keys(pending).length){alert('Aguarde o salvamento antes de sair.');return;}}const {error}=await db.auth.signOut();if(error){alert(error.message);return;}location.reload();};
 db.auth.getSession().then(({data,error})=>{if(error)msg.textContent=error.message;else if(data.session)start(data.session);});
})();
