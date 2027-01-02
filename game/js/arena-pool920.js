'use strict';
// Fifteen new arenas, indexed after the existing map registry.
// The new subsets never leak into incompatible rules; the previously
// available arenas and the independent 11v11 stadium remain intact.
(()=>{
 const standard=[0,1,2,3,4,5,6,7,8],common=[...standard,13,14,15,16,17,18,19];
 const newModes={1:[23,24],7:[25,26],8:[27,28],2:[36],22:[37],24:[34,35],
   3:[29,30,31,32,33],5:[29,30,31,32,33],13:[29,30,31,32,33],18:[29,30,31,32,33],19:[29,30,31,32,33],20:[29,30,31,32,33]};
 const base=mode=>[1,7,8].includes(mode)?standard:mode===13?[...standard,13,18,19]:mode===19?[...standard,13,16,17]:mode===20?[18]:mode===21?[19]:mode===22?[20]:mode===23?[21]:mode===25?[22]:mode===16?[12]:common;
 A.newArenaPool920=mode=>(newModes[mode]||[]).filter(id=>!!A.maps[id]);
 A.arenaPool920=(mode,ranked=false)=>ranked?(A.activeRankedMode(mode)?[...standard,...A.newArenaPool920(mode)]:[]):[...base(mode),...A.newArenaPool920(mode)];
 A.arenaAllowed920=(mode,id)=>!Number.isInteger(id)||id<0?false:id>=23&&id<=37?(newModes[mode]||[]).includes(id):id===22?mode===25:mode!==25;
 A.rankArenaAllowed920=(mode,id)=>A.arenaPool920(mode,true).includes(id);
 const oldArena=A.sinalArena,oldSport=A.sportsMap,oldBounds=A.bounds;
 const recent={};
 const draw=(mode,ranked=false,random=Math.random)=>{
   const all=A.arenaPool920(mode,ranked).filter(id=>!!A.maps[id]);
   if(!all.length)return oldArena(mode);
   const previous=recent[(ranked?'rank':'casual')+mode],fresh=all.filter(id=>id!==previous),choices=fresh.length?fresh:all;
   const newest=choices.filter(id=>id>=23&&id<=37),older=choices.filter(id=>id<23),bucket=newest.length&&older.length?(random()<.5?newest:older):choices;
   const id=bucket[Math.min(bucket.length-1,Math.floor(random()*bucket.length))];recent[(ranked?'rank':'casual')+mode]=id;return id;
 };
 A.sinalArena=mode=>Object.hasOwn(newModes,mode)||mode===25||mode===16?draw(mode):oldArena(mode);
 A.rankArena920=mode=>draw(mode,true);
 A.sportsMap=(mode,map)=>mode===22&&[20,37].includes(map)?map:oldSport(mode,map);
 A.bounds=(mode,map)=>mode===24&&[34,35].includes(map)&&A.maps[map]?.arena920Bounds?{...A.maps[map].arena920Bounds}:oldBounds(mode);
})();
