'use strict';
// Render snapshots: independently decodable changes against a periodic full snapshot.
// Lost/discarded deltas do not affect subsequent deltas.
(function(root){
 const omitted=new Set(['ticket','brain','memory','rushHits','queued']);
 const normalize=game=>JSON.parse(JSON.stringify(game,(k,v)=>omitted.has(k)?undefined:typeof v==='number'&&!Number.isInteger(v)?Math.round(v*100)/100:v));
 const equal=(a,b)=>a===b||(a&&b&&typeof a==='object'&&typeof b==='object'&&JSON.stringify(a)===JSON.stringify(b));
 const safe=k=>typeof k==='string'&&!['__proto__','constructor','prototype'].includes(k);
 function diff(base,next,skip){
   const set={},del=[];
   for(const k of Object.keys(next))if(k!==skip&&safe(k)&&!equal(base[k],next[k]))set[k]=next[k];
   for(const k of Object.keys(base))if(k!==skip&&safe(k)&&!Object.hasOwn(next,k))del.push(k);
   return [set,del];
 }
 function patch(base,changes){
   if(!Array.isArray(changes)||!changes[0]||!Array.isArray(changes[1]))throw Error('invalid delta');
   const next={...base};
   for(const k of changes[1])if(safe(k))delete next[k];
   for(const k of Object.keys(changes[0]))if(safe(k))next[k]=changes[0][k];
   return next;
 }
 function delta(base,game,frame,ack){
   if(base.game.players.length!==game.players.length)throw Error('roster changed');
   return {type:'stateDelta',base:base.frame,frame,ack,changes:diff(base.game,game,'players'),players:game.players.map((p,i)=>diff(base.game.players[i],p))};
 }
 function decode(base,packet){
   if(packet.type==='state')return packet.game;
   if(packet.type!=='stateDelta'||!base||base.frame!==packet.base)return null;
   if(!Array.isArray(packet.players)||packet.players.length!==base.game.players.length)throw Error('invalid roster delta');
   const game=patch(base.game,packet.changes);
   game.players=base.game.players.map((p,i)=>patch(p,packet.players[i]));
   return game;
 }
 root.AiraSnapshots={normalize,delta,decode,equal};
 if(typeof module!=='undefined')module.exports=root.AiraSnapshots;
})(globalThis);
