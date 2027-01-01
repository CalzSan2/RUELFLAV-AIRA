'use strict';
(()=>{
 // Authoritative schedule in epoch milliseconds; all four slots have separate
 // three-hour windows. A new slot turns over every 45 minutes globally.
 const duration=10800000,step=2700000,anchor=Date.UTC(2027,0,1,3);
 const categories=[
  {key:'survival',name:'Sobrevivência',ids:[1,7,8]},
  {key:'sport',name:'Esportes',ids:[2,22,25]},
  {key:'combat',name:'Combate',ids:[3,20,24]},
  {key:'objective',name:'Objetivos',ids:[5,13,18,19]}
 ];
 const mod=(n,k)=>(n%k+k)%k;
 function shuffle(ids,slot,cycle){
  const a=ids.slice();let seed=(Math.imul(cycle+194273,2654435761)^Math.imul(slot+17,2246822519))>>>0;
  for(let i=a.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;
 }
 function pick(slot,index){
  const ids=categories[slot].ids,n=ids.length,cycle=Math.floor(index/n),i=mod(index,n);
  const a=shuffle(ids,slot,cycle),previous=shuffle(ids,slot,cycle-1);
  // Each cycle includes every mode once and never repeats at cycle boundaries.
  if(previous.at(-1)===a[0])[a[0],a[1]]=[a[1],a[0]];
  return a[i];
 }
 A.rotation916=Object.freeze({duration,step,anchor,categories:Object.freeze(categories.map(x=>Object.freeze({...x,ids:Object.freeze(x.ids.slice())})))});
 A.rotationSlots916=(now=Date.now())=>categories.map((cat,slot)=>{
  const offset=slot*step,cycle=Math.floor((now-anchor-offset)/duration),start=anchor+offset+cycle*duration,end=start+duration;
  return {slot,key:cat.key,category:cat.name,id:pick(slot,cycle),next:pick(slot,cycle+1),start,end,cycle};
 });
 A.rotationSlot916=(id,now=Date.now())=>A.rotationSlots916(now).find(x=>x.id===id)||null;
 A.rotationOpen916=(id,now=Date.now())=>!!A.rotationSlot916(id,now);
 A.rotationAllowed916=(id,now=Date.now(),grace=0)=>A.rotationOpen916(id,now)||(grace>0&&A.rotationOpen916(id,now-grace));
 A.rotationDefault916=(old,team=false,now=Date.now())=>{
   const group=categories.findIndex(x=>x.ids.includes(old)),all=A.rotationSlots916(now),same=all[group];
   const fits=x=>!team||A.teamMode(x.id);
   return all.find(x=>x.id===old&&fits(x))?.id||(same&&fits(same)?same.id:all.find(fits)?.id)||all[0].id;
 };
 A.rotationCountdown916=(end,now=Date.now())=>{const s=Math.max(0,Math.ceil((end-now)/1000));return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':');};
})();
