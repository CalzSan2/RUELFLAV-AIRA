'use strict';
// Local presentation policy: never alter simulation or the selected quality.
(function(root){
 const fresh=()=>({scale:1,slow:0,fast:0,cruise:0,cooldown:0});
 const round=x=>Math.round(x*100)/100;
 function sample(s,fps,elapsedMs=1000,low=false){
   if(!s||!Number.isFinite(fps)||elapsedMs<800||elapsedMs>2200){return {...(s||fresh()),slow:0,fast:0,cruise:0}}
   const next={...s,cooldown:Math.max(0,s.cooldown-1)};
   // Only sustained poor rendering can trigger a resize. A single spike,
   // hidden tab, loading frame or CPU stall must not tank visual fidelity.
   next.slow=fps<36?s.slow+1:0;
   next.fast=fps>=50?s.fast+1:0;
   next.cruise=fps>=44?s.cruise+1:0;
   const floor=low?.80:.85;
   if(next.cooldown===0&&next.slow>=4&&s.scale>floor){
     next.scale=round(Math.max(floor,s.scale-.05));next.slow=next.fast=next.cruise=0;next.cooldown=3;
   }else if(next.cooldown===0&&s.scale<1&&(next.fast>=2||next.cruise>=5)){
     next.scale=round(Math.min(1,s.scale+.05));next.slow=next.fast=next.cruise=0;next.cooldown=2;
   }
   return next;
 }
 root.AiraPerformance917={fresh,sample};
 if(typeof module!=='undefined'&&module.exports)module.exports=root.AiraPerformance917;
})(globalThis);
