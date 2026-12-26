'use strict';
(()=>{
 const $=id=>document.getElementById(id), msg=$('accountMessage');
 async function loadGame(local){
   for(const src of window.airaScripts){
     const file=local&&src.startsWith('js/realtime.js')?'vendor/peerjs.min.js':src
     await new Promise((ok,fail)=>{const script=document.createElement('script');script.onload=ok;script.onerror=()=>fail(Error('Falha ao carregar '+file));script.src=file;document.body.appendChild(script)})
   }
   $('accountGate').hidden=true;$('accountStatus').hidden=false
 }
 let localStarting=false
 $('localPlay').onclick=async()=>{
   if(localStarting||window.onlineStarting)return
   localStarting=true;window.localAira=true
   try{
     window.airaCloud={data:new Proxy({},{get:(_,key)=>JSON.parse(localStorage.getItem('aira-'+key)||'null')}),save:(key,value)=>localStorage.setItem('aira-'+key,JSON.stringify(value))}
     $('accountLogout').onclick=()=>location.reload()
     $('cloudStatus').textContent='Neste PC'
     await loadGame(true)
   }catch(err){msg.textContent=err.message}
 }
 if(!window.supabase){msg.textContent='Não foi possível carregar o serviço de contas. Recarregue a página.';return;}
 const db=supabase.createClient('https://gcmzeaeaznnvjwjwirag.supabase.co','sb_publishable_9dVrvY6liN2d8B0rYI9Sfg_q6mpxW8O');
 window.airaDB=db;
 let signup=false, starting=false, user, pending={}, running=false, failed=false;
 const cloud=window.airaCloud={data:{},save(key,value){const copy=JSON.parse(JSON.stringify(value));cloud.data[key]=copy;pending[key]=copy;flush();}};
 async function flush(){if(running||!user)return;running=true;failed=false;$('cloudStatus').textContent='Salvando…';try{while(Object.keys(pending).length){const batch=pending;pending={};const {error}=await db.from('aira_saves').upsert(Object.entries(batch).map(([slot,data])=>({user_id:user.id,slot,data})),{onConflict:'user_id,slot'});if(error){pending={...batch,...pending};throw error;}}$('cloudStatus').textContent='Progresso salvo';}catch(e){failed=true;$('cloudStatus').textContent='Falha ao salvar: '+e.message;}finally{running=false;}}
 setInterval(()=>{if(Object.keys(pending).length)flush()},5000);
 window.addEventListener('beforeunload',e=>{if(running||Object.keys(pending).length){e.preventDefault();e.returnValue='';}});
 async function start(session){if(localStarting||starting||!session)return;window.onlineStarting=starting=true;try{user=session.user;const {data,error}=await db.from('aira_saves').select('slot,data').eq('user_id',user.id);if(error)throw error;cloud.data=Object.fromEntries(data.map(r=>[r.slot,r.data]));if(!cloud.data.profile){try{const old=JSON.parse(localStorage.getItem('aira-owner-profile')||'null');if(old?.items&&confirm('Importar progresso local antigo para esta conta?')){for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('aira-owner-')){try{cloud.save(k.slice(11),JSON.parse(localStorage.getItem(k)))}catch{}}}}}catch{}}if(!cloud.data.profile)cloud.data.profile={name:user.user_metadata?.name||'Jogador'};await loadGame(false);cloud.save('profile',typeof profile!=='undefined'?profile:cloud.data.profile);if(typeof socialStart25==='function'&&!academy60.required())socialStart25();$('accountGate').hidden=true;$('accountStatus').hidden=false;}catch(e){msg.textContent='Não foi possível iniciar: '+e.message+' — confira a configuração e recarregue.';window.onlineStarting=starting=false;}}
 $('accountToggle').onclick=()=>{signup=!signup;$('accountName').hidden=!signup;$('accountName').required=signup;$('accountSubmit').textContent=signup?'Cadastrar':'Entrar';$('accountToggle').textContent=signup?'Já tenho conta':'Criar conta';};
 $('accountForm').onsubmit=async e=>{e.preventDefault();$('accountSubmit').disabled=true;msg.textContent='Conectando…';try{const email=$('accountEmail').value.trim(),password=$('accountPassword').value;const {data,error}=signup?await db.auth.signUp({email,password,options:{data:{name:$('accountName').value.trim()},emailRedirectTo:location.href.split('#')[0]}}):await db.auth.signInWithPassword({email,password});if(error)throw error;if(data.session)await start(data.session);else msg.textContent='Confirme o cadastro pelo e-mail e depois entre na conta.';}catch(e){msg.textContent=e.message;}finally{$('accountSubmit').disabled=false;}};
 $('accountLogout').onclick=async()=>{if(running||Object.keys(pending).length){await flush();if(running||failed||Object.keys(pending).length){alert('Aguarde o salvamento antes de sair.');return;}}const {error}=await db.auth.signOut();if(error){alert(error.message);return;}location.reload();};
 db.auth.getSession().then(({data,error})=>{if(error)msg.textContent=error.message;else if(data.session)start(data.session);});
})();
