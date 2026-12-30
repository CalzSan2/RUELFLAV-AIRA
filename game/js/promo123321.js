'use strict';
// Public lobby code. Rewards are saved locally only for the local profile,
// or confirmed by an authenticated, idempotent database RPC for online accounts.
(()=>{
 const CODE='123321',TIMEOUT=5000;
 let sequence='',lastAt=0,busy=false;
 const reset=()=>{sequence='';lastAt=0};
 const typing=node=>!!node?.closest?.('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]')||node?.isContentEditable;
 const lobby=()=>!activeGame&&!page&&!binding&&!document.hidden&&el('home')&&!el('home').hidden&&!el('home').inert&&el('game').hidden&&el('modal').hidden&&el('accountGate').hidden&&el('intro').hidden&&el('updateNotes').hidden&&!document.querySelector('.oweditbar')&&(!room||(!room.live&&!room.watch));
 async function redeem(){
   if(busy)return;
   busy=true;
   try{
     const result=await window.airaCloud.claimLobbyPromo(CODE,profile);
     if(lobby())home();
     toast(result.applied?'+6 fragmentos universais • +4.000 Vandais!':'Código já resgatado nesta conta.');
   }catch(e){
     toast(e?.message||'Não foi possível resgatar. Tente novamente.');
   }finally{busy=false;reset()}
 }
 window.addEventListener('keydown',e=>{
   if(!lobby()||typing(e.target)||typing(document.activeElement)||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||e.isComposing){reset();return}
   if(e.repeat)return;
   if(!/^[0-9]$/.test(e.key)){reset();return}
   const now=Date.now();if(now-lastAt>TIMEOUT)sequence='';
   lastAt=now;
   sequence=(sequence+e.key).slice(-CODE.length);
   if(sequence!==CODE)return;
   reset();e.preventDefault();e.stopImmediatePropagation();
   void redeem()
 },true);
 for(const name of ['blur','pointerdown','focusin'])window.addEventListener(name,reset,true);
 document.addEventListener('visibilitychange',reset);
 if(typeof MutationObserver==='function'){
   const observer=new MutationObserver(reset);
   for(const id of ['home','modal','game','accountGate','intro','updateNotes'])
     observer.observe(el(id),{attributes:true,attributeFilter:['hidden','inert']});
 }
})();
