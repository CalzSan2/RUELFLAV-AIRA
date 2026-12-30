'use strict';
(()=>{
 let seen='',last=0;
 window.addEventListener('keydown',e=>{
   if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||
      /^(INPUT|TEXTAREA|SELECT)$/i.test(e.target?.tagName||'')||e.target?.isContentEditable)return;
   if(typeof profile==='undefined'||!profile||typeof activeGame==='undefined'||activeGame||typeof page==='undefined'||page||
      typeof el==='undefined'||!el('home')||el('home').hidden||el('home').inert){seen='';return;}
   const now=performance.now();if(now-last>2500)seen='';last=now;
   if(!/^\d$/.test(e.key)){seen='';return;}
   seen=(seen+e.key).slice(-9);
   if(seen!=='0'.repeat(9))return;
   seen='';if(A.level(profile)<=170)return;
   if(typeof donationState!=='function'||typeof donationSave!=='function')return;
   const inbox=donationState().in,uid='gift-'+Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(16)).join('-');
   inbox[uid]={id:uid,type:'gems',amount:5000,from:'AIRA',name:'Equipe AIRA',claimed:false};
   try{donationSave();}catch{delete inbox[uid];return;}
   if(typeof badge57==='function')badge57();
   if(typeof toast==='function')toast('Novo presente na caixa de entrada!');
 },true);
})();
