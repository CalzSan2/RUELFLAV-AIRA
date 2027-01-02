'use strict';
// Six hand-authored survival arenas. Geometry is deterministic and uses the
// native large-map collision format. All original maps continue through the
// existing layout function, including the Ruínas temple.
(()=>{
 const oldLayout=A.largeLayout800;
 const rows=[
   {id:23,mode:1,name:'Abismo das Dunas',theme:'cactus',ground:'#e3b568',edge:'#a36941',base:'#a16b41',cap:'#f9d28a',design:'Fendas em espiral'},
   {id:24,mode:1,name:'Arquipélago de Cristal',theme:'ice',ground:'#9bd6e8',edge:'#568da9',base:'#4d91ae',cap:'#d8f3f6',design:'Ilhotas de cristal'},
   {id:25,mode:7,name:'Pátios do Sol Duplo',theme:'castle',ground:'#9eb17b',edge:'#65754f',base:'#a19068',cap:'#f3dca1',design:'Dois pátios conectados'},
   {id:26,mode:7,name:'Trilhos de Neon',theme:'neon',ground:'#536cae',edge:'#27365e',base:'#2e4774',cap:'#51e7ee',design:'Trilhos e travessias'},
   {id:27,mode:8,name:'Bastiões de Brasa',theme:'vulcan',ground:'#a8785e',edge:'#57434a',base:'#774638',cap:'#ffbf72',design:'Três avenidas fortificadas'},
   {id:28,mode:8,name:'Constelação Tripla',theme:'space',ground:'#566199',edge:'#323652',base:'#40476e',cap:'#c3abff',design:'Ramos estelares'},
 ];
 const modes=Object.freeze(Object.fromEntries(rows.map(r=>[r.id,r.mode])));
 A.survivalArenaModes920=modes;
 A.survivalArenaMode920=map=>modes[map]??null;
 A.survivalArenaIds920=mode=>rows.filter(r=>r.mode===Number(mode)).map(r=>r.id);
 A.survivalArenaAllowed920=(map,mode)=>modes[map]==null||modes[map]===Number(mode);
 const copy=plan=>({walls:plan.walls.map(w=>({...w})),bushes:plan.bushes.map(b=>({...b}))});
 function builder(mode){
   const walls=[],bushes=[],seats=A.survivalSeats800(mode);
   const inBounds=(x,z,w,h)=>Math.abs(x)+w/2<88&&Math.abs(z)+h/2<60.5;
   const reserved=(x,z,w,h,margin)=>seats.some(p=>Math.abs(p.x-x)<w/2+margin&&Math.abs(p.z-z)<h/2+margin);
   const center=(x,z,w,h)=>Math.hypot(x,z)>8.5+Math.hypot(w,h)/2;
   const wall=(x,z,w,h)=>{
     if(!inBounds(x,z,w,h)||reserved(x,z,w,h,6)||!center(x,z,w,h)||
        walls.some(b=>Math.abs(b.x-x)<(b.w+w)/2+1.2&&Math.abs(b.z-z)<(b.h+h)/2+1.2))return false;
     walls.push({x,z,w,h,id:walls.length});return true;
   };
   const mirror=(x,z,w,h)=>{for(const sx of [-1,1])for(const sz of [-1,1])wall(x*sx,z*sz,w,h)};
   const bush=(x,z)=>{
     if(bushes.length>=144||!inBounds(x,z,1.55,1.55)||reserved(x,z,1.55,1.55,5.7)||
        Math.hypot(x,z)<8.3||walls.some(w=>Math.abs(w.x-x)<w.w/2+1.05&&Math.abs(w.z-z)<w.h/2+1.05)||
        bushes.some(b=>Math.hypot(x-b.x,z-b.z)<1.75))return false;
     bushes.push({type:3,x:+x.toFixed(2),z:+z.toFixed(2)});return true;
   };
   const patch=(x,z,nx=3,nz=2,shape='full')=>{
     for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){
       if(shape==='cross'&&i!==Math.floor(nx/2)&&j!==Math.floor(nz/2))continue;
       if(shape==='crescent'&&i===Math.floor(nx/2)&&j===0)continue;
       bush(x+(i-(nx-1)/2)*1.83,z+(j-(nz-1)/2)*1.83);
     }
   };
   const mirrorPatch=(x,z,nx,nz,shape)=>{for(const sx of [-1,1])for(const sz of [-1,1])patch(x*sx,z*sz,nx,nz,shape)};
   return {walls,bushes,wall,mirror,patch,mirrorPatch};
 }
 // Abismo das Dunas — nested, broken sandstone ridges and a long spiral
 // route. Wide gaps deliberately offset the inner and outer entrances.
 function dunes(mode){
   const b=builder(mode),{wall,mirror,mirrorPatch}=b;
   // Three discontinuous rectangular rings; every ring has four wide gaps.
   for(const [x,z,w,h] of [
     [13,15,10,2.2],[18,5.7,2.2,8.4],[28,25,14,2.2],[37,12,2.2,13],
     [49,41,16,2.2],[64,21,2.2,15],[71,44,11,2.2],[83,28,2.2,8]
   ])mirror(x,z,w,h);
   // Alternating hooked ridges, never closed corridors.
   for(const [x,z,flip] of [[-54,-12,1],[-54,12,-1],[54,12,-1],[54,-12,1],[-12,-39,-1],[12,39,1],[-12,39,1],[12,-39,-1]]){
     wall(x,z,10,2.0);wall(x+flip*6.6,z+flip*5.3,2,7.6);
   }
   for(const [x,z] of [[25,8],[44,21],[72,9],[8,30],[28,44],[55,52]])mirrorPatch(x,z,3,2,'crescent');
   return b;
 }
 // Arquipélago de Cristal — separated crystalline islands and generous
 // diagonal sightlines. Small islands create solo-sized cover choices;
 // no labyrinth/ring grammar is used here.
 function crystal(mode){
   const b=builder(mode),{wall,patch,mirrorPatch}=b;
   const anchors=[
     [-70,-38],[-43,-45],[-18,-35],[12,-44],[40,-34],[66,-43],
     [-76,-15],[-53,-20],[-29,-10],[27,-13],[49,-19],[76,-9],
     [-68,11],[-43,18],[-21,9],[22,17],[55,9],[73,27],
     [-73,43],[-48,39],[-23,45],[12,34],[40,46],[63,38]
   ];
   anchors.forEach(([x,z],i)=>{
     const k=i%4;
     if(k===0){wall(x,z,5.7,5.7);wall(x+6.4,z+3.5,3.0,3.0);}
     else if(k===1){wall(x,z,8.1,2.9);wall(x-3.2,z-5.5,2.5,3.6);}
     else if(k===2){wall(x,z,3.4,7.2);wall(x+5.8,z-3.6,3.0,3.0);}
     else {wall(x-2.9,z,2.9,2.9);wall(x+3.0,z+2.8,3.2,3.2);wall(x,z-5.6,2.8,2.5);}
     patch(x+(i%2?5.8:-5.8),z+(i%3===0?4.9:-4.9),2,3,'full');
   });
   mirrorPatch(8,23,3,2,'cross');return b;
 }
 // Pátios do Sol Duplo — broad two-person courtyards. Every pair of rooms
 // has an open central crossing and a distinct covered outer approach.
 function courts(mode){
   const b=builder(mode),{wall,mirror,mirrorPatch}=b;
   const courts=[[-57,-32],[-57,32],[57,-32],[57,32],[-21,-34],[21,-34],[-21,34],[21,34],[-57,0],[57,0]];
   courts.forEach(([x,z],i)=>{
     const flip=x<0?-1:1;
     wall(x-6,z-7.2,9,2);wall(x+6,z-7.2,9,2);
     wall(x-6,z+7.2,9,2);wall(x+6,z+7.2,9,2);
     wall(x+flip*11.8,z+3.8,2,6.7);
     if(i%2)wall(x-3.2,z,2,5);
     else wall(x+3.2,z,2,5);
   });
   // Twin gate pillars frame the grand open crossing.
   mirror(22,9,3.4,3.4);mirror(36,14,3.4,3.4);
   for(const [x,z] of [[45,18],[69,16],[34,44],[8,23],[36,53],[74,36]])mirrorPatch(x,z,3,2,'full');
   return b;
 }
 // Trilhos de Neon — offset vertical rail fragments and intermittent
 // bridges. Long channels alternate between open sprinting and short cover.
 function rails(mode){
   const b=builder(mode),{wall,mirror,patch,mirrorPatch}=b;
   for(const [i,x] of [-66,-43,-21,21,43,66].entries()){
     const shift=i%2?4:-4;
     for(const z of [-46,-21,5,30,52])wall(x,z+shift,2.2,13.8);
     for(const z of [-34,17,43])patch(x+(i%2?4.5:-4.5),z+shift,2,4,'full');
   }
   // Broad intersections are left clear at every alternating row.
   for(const [x,z] of [[34,10],[56,36],[32,46],[12,26],[76,16],[56,9]])mirror(x,z,9.6,2.1);
   for(const [x,z] of [[10,15],[32,4],[55,51]])mirrorPatch(x,z,3,2,'cross');
   return b;
 }
 // Bastiões de Brasa — three huge traversal avenues with broken battlements
 // and team-sized fighting pockets. Open ends are arranged for three-person
 // flanks, while the central zone remains free for the last surviving teams.
 function bastions(mode){
   const b=builder(mode),{wall,mirror,mirrorPatch}=b;
   for(const z of [-34,-12,12,34]){
     const shift=z>0?3:-3;
     for(const x of [-70,-44,-18,18,44,70]){
       wall(x+shift,z,15.0,2.4);
       if(Math.abs(z)>20)wall(x+shift+(x<0?-6:6),z+(z<0?-5.8:5.8),2.4,7.0);
     }
   }
   for(const [x,z] of [[82,44],[59,49],[83,8],[35,48],[24,21]]){
     mirror(x,z,2.4,8.6);
     mirror(x-5.5,z+(z>20?-4.5:4.5),7.7,2.4);
   }
   for(const [x,z] of [[14,24],[37,22],[64,23],[24,46],[77,35],[48,3]])mirrorPatch(x,z,3,3,'cross');
   return b;
 }
 // Constelação Tripla — three crooked stellar arms with satellites in the
 // gaps between them. Each arm is an angular/stepped chain, not a tile grid.
 function stars(mode){
   const b=builder(mode),{wall,patch}=b;
   const arms=[Math.PI/2,Math.PI/2+Math.PI*2/3,Math.PI/2+Math.PI*4/3];
   for(const [armIndex,a] of arms.entries()){
     const dx=Math.cos(a),dz=Math.sin(a),nx=-dz,nz=dx;
     for(const [j,r] of [16,31,47,62,76].entries()){
       const sign=j%2?1:-1;
       const x=dx*r+nx*sign*5,z=dz*r+nz*sign*5;
       const horizontal=Math.abs(dx)<.5?j%2===0:Math.abs(dx)>.86?j%2!==0:j%2===0;
       wall(x,z,horizontal?9:2.0,horizontal?2.0:9);
       wall(x+nx*sign*7,z+nz*sign*7,3.5,3.5);
       patch(x-nx*sign*5,z-nz*sign*5,3,3,'cross');
     }
     // Forked satellite orbits in the negative space between neighboring arms.
     const a2=a+Math.PI/3,ex=Math.cos(a2),ez=Math.sin(a2);
     for(const [j,r] of [25,43,58,78].entries()){
       const x=ex*r,z=ez*r;wall(x,z,4.6,4.6);
       wall(x+Math.cos(a2+Math.PI/2)*6,z+Math.sin(a2+Math.PI/2)*6,j%2?2.6:6.2,j%2?6.2:2.6);
       patch(x+Math.cos(a2-Math.PI/2)*6,z+Math.sin(a2-Math.PI/2)*6,2,3,'full');
     }
   }
   // Satellite gates on the wide east/west outer lanes.
   for(const [x,z] of [[-78,-34],[78,34],[-63,44],[63,-44],[42,52],[-42,-52]]){wall(x,z,7.0,2.2);patch(x,z+(z>0?-4:4),3,2,'crescent');}
   return b;
 }
 const authors=[dunes,crystal,courts,rails,bastions,stars],plans=new Map();
 for(const [i,r] of rows.entries()){
   const authored=authors[i](r.mode),walls=authored.walls;
   // Some authored islands interleave planting and construction. Recheck
   // after all structures are placed, so a later wall never swallows grass.
   const bushes=authored.bushes.filter(b=>!walls.some(w=>Math.abs(w.x-b.x)<w.w/2+1.05&&Math.abs(w.z-b.z)<w.h/2+1.05));
   const plan={walls,bushes};
   plans.set(r.id,plan);
   // Real geometry is exposed to the mode picker/arena preview as well as
   // the engine; runtime receives fresh copies (destructible walls stay local).
   A.maps[r.id]={...r,arena920:true,arena920Category:'survival',arena920Layout:r.design,arena920Modes:[r.mode],arena920Bounds:{W:95,H:66},mode920:r.mode,survivalOnly920:true,blocks:copy(plan).walls,features:copy(plan).bushes};
 }
 A.largeLayout800=(map,mode)=>{
   if(!plans.has(map)||modes[map]!==Number(mode))return oldLayout(map,mode);
   return copy(plans.get(map));
 };
})();
