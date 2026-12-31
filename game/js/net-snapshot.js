'use strict';
// Render snapshots: independently decodable changes against a periodic full snapshot.
// Lost/discarded deltas do not affect subsequent deltas.
(function(root){
 const omitted=new Set(['ticket','brain','memory','rushHits','queued','capture804']);
 const normalize=game=>JSON.parse(JSON.stringify(game,(k,v)=>omitted.has(k)?undefined:typeof v==='number'&&!Number.isInteger(v)?Math.round(v*100)/100:v));
 const equal=(a,b)=>a===b||(a&&b&&typeof a==='object'&&typeof b==='object'&&JSON.stringify(a)===JSON.stringify(b));
 const safe=k=>typeof k==='string'&&!['__proto__','constructor','prototype'].includes(k);
 function diff(base,next,skip){
   const skipped=k=>k===skip||Array.isArray(skip)&&skip.includes(k);
   const set={},del=[];
   for(const k of Object.keys(next))if(!skipped(k)&&safe(k)&&!equal(base[k],next[k]))set[k]=next[k];
   for(const k of Object.keys(base))if(!skipped(k)&&safe(k)&&!Object.hasOwn(next,k))del.push(k);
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
   const football=game.mode===25&&base.game.defFootball804&&game.defFootball804;
   return {type:'stateDelta',base:base.frame,frame,ack,changes:diff(base.game,game,football?['players','defFootball804']:'players'),players:game.players.map((p,i)=>diff(base.game.players[i],p)),...(football?{football:diff(base.game.defFootball804,game.defFootball804)}:{})};
 }
 function decode(base,packet){
   if(packet.type==='state')return packet.game;
   if(packet.type!=='stateDelta'||!base||base.frame!==packet.base)return null;
   if(!Array.isArray(packet.players)||packet.players.length!==base.game.players.length)throw Error('invalid roster delta');
   const game=patch(base.game,packet.changes);
   game.players=base.game.players.map((p,i)=>patch(p,packet.players[i]));
   if(packet.football){if(game.mode!==25||!base.game.defFootball804)throw Error('invalid football delta');game.defFootball804=patch(base.game.defFootball804,packet.football)}
   return game;
 }
 // Mode 25 never accepts a roster/score from a different stadium, and
 // replay records are presentation data, not new simulated players.
 function footballState804(g){
   if(g?.mode!==25)return true;
   const f=g.defFootball804,point=p=>!!p&&Number.isFinite(p.x)&&Number.isFinite(p.z);
   if(g.map!==22||g.W!==52.5||g.H!==34||!Array.isArray(g.players)||g.players.length!==22||
     g.players.some((p,i)=>p.id!==i||p.team!==i%2||!point(p)||!Number.isInteger(p.footballSlot804)||p.footballSlot804<0||p.footballSlot804>10||p.footballRole804!==(p.footballSlot804===10?'GK':p.footballSlot804<4?'DEF':p.footballSlot804<7?'MID':'FWD'))||[0,1].some(t=>new Set(g.players.filter(p=>p.team===t).map(p=>p.footballSlot804)).size!==11)||
     !Array.isArray(g.score)||g.score.length!==2||g.score.some(n=>!Number.isSafeInteger(n)||n<0||n>999)||
     !(g.winner===null||g.winner===0||g.winner===1||g.winner===-1)||
     !f||!Number.isInteger(f.period)||f.period<1||f.period>4||![1,-1].includes(f.side)||
     typeof f.phase!=='string'||f.phase.length>24)return false;
   const r=f.replay;
   if(r&&(!Array.isArray(r.frames)||r.frames.length>60||r.frames.some(q=>!Number.isFinite(q.t)||!point(q.ball)||!Number.isFinite(q.ball.y)||!Array.isArray(q.players)||q.players.length!==22||q.players.some((p,i)=>p.id!==i||!point(p)||!Number.isFinite(p.angle)))))return false;
   return true;
 }
 const footballId804=id=>typeof id==='string'&&/^[a-f0-9-]{36}$/i.test(id);
 function footballReceipt804(profile,game,matchId){
   if(game.mode!==25||game.winner===null||!footballId804(matchId)||!footballState804(game)||game.footballMatch804!==matchId)return false;
   const receipts=Array.isArray(profile.footballReceipts804)?profile.footballReceipts804.filter(footballId804).slice(-127):[];
   if(receipts.includes(matchId))return false;
   profile.footballReceipts804=[...receipts,matchId];return true;
 }
 root.AiraSnapshots={normalize,delta,decode,equal,footballState804,footballId804,footballReceipt804};
 if(typeof module!=='undefined')module.exports=root.AiraSnapshots;
})(globalThis);
