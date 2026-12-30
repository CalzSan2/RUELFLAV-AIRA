'use strict';
// Independent badges on the existing lobby buttons; authenticated social packets
// and the existing inbox remain the source of truth. No new notification center.
(()=>{
 const NEWS='aira-800-melhor-versao';
 const state=p=>p.notifications702??={clans:{},accepted:{}};
 const clanRecord=(p,id)=>{
  const s=state(p);s.clans??={};
  return s.clans[id]??={seen:[],notice:''};
 };
 const ownMessage=(p,m)=>m.from===p.accountId||String(m.id).startsWith(p.accountId+'-');
 const unreadClan=(p,c)=>{
  if(!p.clanId||!c)return 0;
  const r=clanRecord(p,p.clanId),seen=new Set(r.seen||[]);
  const messages=(c.messages||[]).filter(m=>m.id&&!ownMessage(p,m)&&!seen.has(m.id)).length;
  return messages+Number(Boolean(c.notice)&&String(c.notice)!==String(r.notice||''));
 };
 function readClan(p,c,chat=true){
  if(!p.clanId||!c)return false;
  const r=clanRecord(p,p.clanId),seen=chat?(c.messages||[]).map(m=>m.id).filter(Boolean).slice(-200):(r.seen||[]);
  const notice=String(c.notice||'');
  const changed=notice!==String(r.notice||'')||JSON.stringify(seen)!==JSON.stringify(r.seen||[]);
  if(changed){r.seen=seen;r.notice=notice}return changed;
 }
 const inbox=p=>Array.isArray(p.socialInbox)?p.socialInbox:[];
 function counts(p,c){
  const s=state(p);s.accepted??={};
  const pending=inbox(p);
  return {friends:pending.filter(d=>d.kind==='friend').length+Object.values(s.accepted).filter(v=>v===true).length,
    team:pending.filter(d=>d.kind==='team').length,club:pending.filter(d=>d.kind==='clan').length+unreadClan(p,c),
    news:s.news!==NEWS?1:0,shop:Number(s.shop!==p.day?.period)+Number(p.giftDay!==p.day?.period)};
 }
 function read(p,area,c,chat){
  const s=state(p);
  if(area==='club')return readClan(p,c,chat);
  if(area==='friends'){
   let changed=false;s.accepted??={};
   for(const id of Object.keys(s.accepted))if(s.accepted[id]===true){s.accepted[id]=false;changed=true}
   return changed;
  }
  if(area==='news'&&s.news!==NEWS){s.news=NEWS;return true}
  if(area==='shop'&&s.shop!==p.day?.period){s.shop=p.day?.period;return true}
  return false;
 }
 A.notifications702={state,counts,read,readClan,ownMessage};
 const currentClan=()=>profile.clan&&profile.clanId?clanData25():null;
 const saveRead=()=>{try{saveClub()}catch{}};
 const visible=()=>!document.hidden&&!el('modal')?.hidden;
 function markArea(id){
  if(!visible())return;
  const chat=id==='club'&&!!el('clanText25');
  if(read(profile,id,currentClan(),chat))saveRead();
 }
 A.balanceUnread=()=>state(profile).news!==NEWS;
 function setNumber(node,n,label){
  if(!node)return;
  const text=n>99?'99+':String(n||'');
  if(node.hidden===Boolean(n))node.hidden=!n;
  if(node.textContent!==text)node.textContent=text;
  if(n)node.setAttribute('aria-label',String(n)+' '+label);
  else node.removeAttribute('aria-label');
 }
 function extraBadge(q,n,cls,label){
  for(const b of document.querySelectorAll(q)){
   let small=b.querySelector('.'+cls);
   if(!small&&n){small=document.createElement('span');small.className='notify702 '+cls;b.append(small)}
   b.classList.toggle('notifyHost702',Boolean(n));
   setNumber(small,n,label);
  }
 }
 const priorBadge=badge57;
 badge57=function(){
  priorBadge();
  const n=counts(profile,currentClan());
  setNumber(el('requests57'),n.friends,'novidades de amigos');
  setNumber(el('teamCount57'),n.team,'convites de equipe');
  extraBadge('#home [data-do="club"]',n.club,'clanBadge702','novidades da comunidade');
  for(const b of document.querySelectorAll('#home .nav [data-do="shop"]')){
   let small=b.querySelector('.badge');
   if(!small&&n.shop){small=document.createElement('span');small.className='badge';b.append(small)}
   setNumber(small,n.shop,'novidades da loja');
  }
  // news is rendered from per-profile state, also update without repainting home.
  for(const b of document.querySelectorAll('#home .social [data-do="news"]')){
   let small=b.querySelector('.balance-badge');
   if(!small&&n.news){small=document.createElement('span');small.className='balance-badge';b.append(small)}
   if(small){small.hidden=!n.news;if(n.news&&small.textContent!=='NOVO')small.textContent='NOVO'}
  }
 };
 function inviteRows(kind){
  return inbox(profile).map((d,i)=>({d,i})).filter(({d})=>d.kind===kind).map(({d,i})=>
   '<article class="inviteRow702"><div><strong>'+esc25(d.name)+'</strong><small>'+esc25(kind==='clan'?d.clan:d.code)+'</small></div>'+
   button('s25accept:'+i,kind==='clan'?'Aceitar':'Entrar','btn hot',Boolean(activeGame||room||kind==='clan'&&profile.clan))+
   button('s25reject:'+i,'Recusar','btn')+'</article>').join('');
 }
 function updateInvitePanel(){
  const kind=page==='club'?'clan':['team','room'].includes(page)?'team':'';
  if(!kind)return;
  const content=el('modal')?.querySelector('.content');if(!content)return;
  const rows=inviteRows(kind),existing=content.querySelector('.invitePanel702');
  const html=rows?'<section class="invitePanel702"><h3>Convites de '+(kind==='clan'?'clã':'equipe')+'</h3>'+rows+'</section>':'';
  if(existing){if(html)existing.outerHTML=html;else existing.remove()}
  else if(html)content.insertAdjacentHTML('afterbegin',html);
 }
 const priorPanel=panel;
 panel=function(id,...args){
  const result=priorPanel(id,...args);
  if(id==='friends'){
   const accepted=Object.entries(state(profile).accepted||{}).filter(([,v])=>v===true);
   const names=A.load('friendIds',{});
   if(accepted.length)el('modal')?.querySelector('.content')?.insertAdjacentHTML('afterbegin','<section class="invitePanel702"><h3>Novas amizades</h3><p>'+accepted.map(([uid])=>esc25(names[uid]||uid)+' aceitou sua amizade.').join('<br>')+'</p></section>');
  }
  markArea(id);
  updateInvitePanel();
  badge57();
  return result;
 };
 const priorClick=click;
 click=async function(cmd){
  // Invites now live in the existing Equipe screen instead of redirecting
  // the player to a generic friends panel when trying to join a team.
  try{
   if(cmd==='team'&&inbox(profile).some(d=>d.kind==='team'))return teamMenu();
   return await priorClick(cmd);
  }finally{badge57();updateInvitePanel()}
 };
 const priorStore=storeMessage25;
 storeMessage25=function(d,batch=false){
  const c=currentClan();
  if(!c)return priorStore(d,batch);
  const id=String(d.id).slice(0,80),had=c.messages.some(m=>m.id===id);
  // Delay the original save until sender metadata has been recorded.
  if(had)return;
  const result=priorStore({...d,id},true);
  {
   const m=c.messages.find(m=>m.id===id);
   if(m&&A.playerIdValid(d.from))m.from=d.from;
   if(!batch){if(page==='club'&&visible()&&el('clanText25'))markArea('club');saveRead();badge57()}
  }
  return result;
 };
 const priorPacket=clanPacket57;
 clanPacket57=function(d){
  const result=priorPacket(d);
  if(result){if(page==='club')markArea('club');badge57();updateInvitePanel()}
  return result;
 };
 function matchInvite(a,b){
  return a.kind===b.kind&&a.from===b.from&&String(a.code||'')===String(b.code||'')&&String(a.clanId||'')===String(b.clanId||'')&&
   String(a.ecos?.id||'')===String(b.ecos?.id||'')&&String(a.ecos?.stage??'')===String(b.ecos?.stage??'');
 }
 const priorReceive=receive57;
 receive57=function(ch,raw){
  let d=null;try{if(typeof raw==='string'&&raw.length<=60000)d=JSON.parse(raw)}catch{}
  const valid=d&&A.playerIdValid(d.from)&&ch.peer===socialKey(d.from)&&d.from!==profile.accountId;
  if(valid&&['profile610','presence57','donation'].includes(d.kind))return priorReceive(ch,raw);
  if(valid&&['friend','team','clan'].includes(d.kind)&&inbox(profile).some(a=>matchInvite(a,d))){
   ch.send(JSON.stringify({ack:true}));return;
  }
  if(valid&&d.kind==='accepted'){
   const s=state(profile);s.accepted??={};
   const known=Object.hasOwn(A.load('friendIds',{}),d.from);
   if(known&&Object.hasOwn(s.accepted,d.from)){ch.send(JSON.stringify({ack:true}));return}
   s.accepted[d.from]=true;
  }
  const result=priorReceive(ch,raw);
  if(valid&&d.kind==='accepted'){
   if(page==='friends')markArea('friends');
   saveRead();
  }
  badge57();updateInvitePanel();return result;
 };
 // A tab in the background does not mark anything read until it is visible.
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){markArea(page);badge57()}});
 const style=document.createElement('style');
 style.textContent=`
 #home .notifyHost702{position:relative}
 #home .notify702{position:absolute;right:-.14rem;top:-.40rem;min-width:1.35rem;min-height:1.35rem;padding:.06rem .23rem;background:#ff244c;border-radius:1rem;border:2px solid #5b112e;box-shadow:0 2px #220a2c;display:grid;place-items:center;color:#fff;font:900 .78rem Nunito;z-index:5}
 #home .notify702[hidden],#home .badge[hidden],#home .balance-badge[hidden]{display:none!important}
 .invitePanel702{padding:.75rem;margin:0 0 .9rem;border:1px solid #6d93d8;border-radius:14px;background:#172b4a;text-align:left}
 .invitePanel702 h3{margin:0 0 .4rem}.inviteRow702{display:flex;gap:.4rem;align-items:center;padding:.3rem 0}
 .inviteRow702>div{flex:1;min-width:0;overflow-wrap:anywhere}.inviteRow702 small{display:block;color:#b9d4ff}
 `;
 document.head.append(style);
 badge57();
})();
