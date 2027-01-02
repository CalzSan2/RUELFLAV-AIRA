'use strict';
// AIRA 9.2.0 • two purpose-built sports arenas. Only their surfaces and
// non-collidable surroundings change; scoring/physics/positions stay native.
(()=>{
 const football=36,basket=37;
 A.maps[football]={name:'Estádio Farol Dourado',ground:'#277f69',edge:'#173c45',base:'#193f52',cap:'#e6b550',theme:'castle',blocks:[],features:[],sports920:'football',exclusiveMode920:2};
 A.maps[basket]={name:'Quadra Pulso Dourado',ground:'#bd8752',edge:'#172c4a',base:'#283951',cap:'#f1b460',theme:'neon',blocks:[],features:[],sports920:'basket',exclusiveMode920:22};
 const active=(s,m)=>m?.sports920==='football'&&s?.mode===2||m?.sports920==='basket'&&s?.mode===22;
 function paint(ctx,s,m){
   const W=1400,H=800,X=x=>W*(.5+x/(s.W*2)),Z=z=>H*(.5+z/(s.H*2));
   const rng=seed=>()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
   const random=rng(920+s.map);
   const path=points=>{ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));};
   const ellipse=(x,z,r,style,lw=3)=>{ctx.strokeStyle=style;ctx.lineWidth=lw;ctx.beginPath();ctx.ellipse(X(x),Z(z),r*W/(s.W*2),r*H/(s.H*2),0,0,Math.PI*2);ctx.stroke();};
   const text=(value,x,y,size,color,align='center')=>{ctx.fillStyle=color;ctx.font='900 '+size+'px system-ui,sans-serif';ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(value,x,y);};
   const crest=(cx,cy,r,color)=>{
     ctx.save();ctx.translate(cx,cy);ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=4;
     path([[0,-r],[r*.74,-r*.46],[r*.61,r*.38],[0,r],[-r*.61,r*.38],[-r*.74,-r*.46],[0,-r]]);ctx.stroke();
     path([[-r*.44,r*.22],[0,-r*.45],[r*.44,r*.22],[r*.25,r*.22],[0,-r*.16],[-r*.25,r*.22],[-r*.44,r*.22]]);ctx.fill();
     ctx.restore();
   };
   ctx.save();
   if(m.sports920==='football'){
     // Freshly mown ocean-green turf; stripes run along the long direction.
     ctx.fillStyle='#237963';ctx.fillRect(0,0,W,H);
     for(let i=0;i<12;i++){ctx.fillStyle=i%2?'#2d9470':'#35856c';ctx.fillRect(i*W/12,0,W/12+.5,H);}
     for(let i=0;i<850;i++){
       const x=random()*W,y=random()*H;ctx.fillStyle=i%3?'#d3fbaa19':'#103c3821';ctx.fillRect(x,y,1+random()*2,1+random()*2);
     }
     // Markings are intentionally unobtrusive; the original goal/keeper
     // markings get drawn over this by the renderer at authoritative bounds.
     ctx.strokeStyle='#f0edca';ctx.lineWidth=4;ctx.strokeRect(10,11,W-20,H-22);
     for(let side of [-1,1]){
       const bx=X(side*(s.W-1.4));ctx.beginPath();ctx.arc(bx,Z(0),14,0,Math.PI*2);ctx.stroke();
       const g=ctx.createLinearGradient(side<0?0:W,0,side<0?170:W-170,0);g.addColorStop(0,side<0?'#12376945':'#702d3545');g.addColorStop(1,'#00000000');
       ctx.fillStyle=g;ctx.fillRect(side<0?0:W-170,0,170,H);
     }
     for(let i=0;i<2;i++){const y=i?H-25:25;ctx.fillStyle='#edcb804f';ctx.fillRect(120,y-1,W-240,2);}
     crest(W/2,H/2,65,'#e4e5b15a');
     text('FAROL DOURADO',W/2,48,17,'#ecf5dfbd');
     text('A I R A   •   E S T Á D I O',W/2,H-48,17,'#ecf5dfbd');
   }else{
     // Warm varnished wood, hand-laid diagonal chevrons and navy baseline.
     ctx.fillStyle='#ae7c4c';ctx.fillRect(0,0,W,H);
     for(let row=0;row<32;row++){
       const y=row*25;for(let x=-(row%3)*92;x<W;x+=276){ctx.fillStyle=['#d5a36b','#c5915a','#d9aa77','#bc874f'][Math.floor(random()*4)];ctx.fillRect(x,y,274,23.8);ctx.fillStyle='#f0c99430';ctx.fillRect(x+2,y+3,270,1.8);}
     }
     const apron=ctx.createLinearGradient(0,0,W,H);apron.addColorStop(0,'#14263d');apron.addColorStop(.5,'#254762');apron.addColorStop(1,'#132440');
     ctx.fillStyle=apron;ctx.fillRect(0,0,W,47);ctx.fillRect(0,H-47,W,47);ctx.fillRect(0,0,30,H);ctx.fillRect(W-30,0,30,H);
     ctx.strokeStyle='#f9efc9';ctx.lineWidth=4;ctx.strokeRect(32,49,W-64,H-98);
     for(let side of [-1,1]){
       const hoop=side*(s.W-4.4),edge=side*(s.W-.5),free=side*(s.W-11),left=Math.min(X(edge),X(free)),right=Math.max(X(edge),X(free));
       const tone=side<0?'#1a5773':'#8a4853';
       ctx.fillStyle=tone+'cd';ctx.fillRect(left,Z(-4.75),right-left,Z(4.75)-Z(-4.75));
       ctx.strokeStyle='#fff2d3';ctx.lineWidth=3;ctx.strokeRect(left,Z(-4.75),right-left,Z(4.75)-Z(-4.75));
       ellipse(free,0,4.75,'#f9efd9c0',3);
       // The 3-point arc follows the existing simulation's exact 13 m threshold
       // measured from the hoop, rather than a decorative generic radius.
       ctx.save();ctx.beginPath();ctx.rect(33,50,W-66,H-100);ctx.clip();
       ellipse(hoop,0,13,'#fff5dc',3.5);ctx.restore();
       ellipse(hoop,0,2,'#fff2d599',2.5);
       for(let j=-1;j<=1;j++){ctx.fillStyle='#eac680';ctx.fillRect(X(free+side*j*2)-2,Z(-4.75)-10,4,9);ctx.fillRect(X(free+side*j*2)-2,Z(4.75)+1,4,9);}
     }
     crest(W/2,H/2,60,'#1c536c9b');
     text('P U L S O   D O U R A D O',W/2,24,23,'#f6d38d');
     text('AIRA  •  BASQUETE',W/2,H-23,22,'#f6d38d');
   }
   ctx.restore();
 }
 // All surrounding architecture uses two batched materials; no arena walls,
 // no obstacles, no altered bounds. Stadium seating is outside the playable
 // sidelines and away from the original goals and basketball baskets.
 function surroundings(sc,s,m){
   const soccer=m.sports920==='football',normal=[],lights=[];
   const mk=(c,x,y,z,w,h,d,glow=false,r=0)=>(glow?lights:normal).push({c,x,y,z,w,h,d,r});
   const navy=soccer?'#153847':'#182b47',slate=soccer?'#36666b':'#35516a',gold=soccer?'#e4bb72':'#f0b96e';
   const crowd=['#476d83','#d6bc76','#68b9b8','#b8d0cc','#9a5f65','#42577a','#f1d79b'];
   // Long gallery rows, stair aisles, matching colour-block seats.
   for(const side of [-1,1]){
     mk(navy,0,.32,side*(s.H+2),s.W*2+2,.65,2.4);
     mk(gold,0,.70,side*(s.H+1.15),s.W*2+1,.10,.15,true);
     const rows=soccer?5:4;
     for(let row=0;row<rows;row++){
       const z=side*(s.H+3.2+row*.95),y=.50+row*.55;
       mk(row%2?slate:navy,0,y*.5,z,s.W*2+1,y,1.04);
       mk(gold,0,y,z,s.W*2+1,.07,.94,true);
       const seats=70;
       for(let i=0;i<seats;i++){
         if(i%17===0||i%17===1)continue;
         const x=(i-(seats-1)/2)*((s.W*2)/seats),c=crowd[(i*3+row*5+(side===1?2:0))%crowd.length];
         mk(c,x,y+.25,z,.62,.42,.55);
         if((i*13+row*7)%4!==0)mk(crowd[(i+row+3)%crowd.length],x,y+.64,z,.32,.33,.32);
       }
     }
     const back=side*(s.H+3.2+rows*.95);
     mk(navy,0,2.4,back,s.W*2+4,4.8,.7);
     mk(gold,0,4.85,back,s.W*2+4,.14,.72,true);
     // Repeated banners and scoreboard-like accent architecture (no fake score).
     for(const x of [-s.W*.69,-s.W*.23,s.W*.23,s.W*.69]){
       mk(slate,x,3.55,back-side*.41,6,1.30,.12);
       mk(gold,x,4.10,back-side*.49,5.7,.10,.08,true);
       mk(gold,x-2.75,3.52,back-side*.49,.11,1.12,.08,true);
       mk(gold,x+2.75,3.52,back-side*.49,.11,1.12,.08,true);
       for(let k=0;k<3;k++)mk(k===1?gold:'#71b8cd',x+(k-1)*.50,3.5,back-side*.55,.18,.67,.08,true,k===1?0:.3);
     }
   }
   for(const side of [-1,1])for(const zside of [-1,1]){
     // Floodlights at safe corners beyond the original goalmouth/baselines.
     const x=side*(s.W+3.2),z=zside*(s.H+4.4);
     mk(navy,x,4.5,z,.38,9,.38);mk(slate,x,8.8,z,4,1.72,.45);
     mk(gold,x,9.69,z,4.15,.12,.53,true);
     for(let j=0;j<5;j++)for(let k=0;k<2;k++)mk('#fff4cb',x+(j-2)*.71,8.45+k*.56,z-zside*.29,.52,.43,.19,true);
   }
   // Short exterior corner panels without obstructing either goal.
   for(let side of [-1,1])for(let zside of [-1,1]){
     const x=side*(s.W+1.5),z=zside*(s.H*.73);
     mk(navy,x,.7,z,.7,1.4,s.H*.36);mk(gold,x,1.42,z,.74,.10,s.H*.36,true);
   }
   const box=geometries.box??=new T.BoxGeometry(),dummy=new T.Object3D();
   for(const [list,glow] of [[normal,false],[lights,true]]){
     const mat=materials[glow?'arenaSports920Glow':'arenaSports920Mat']??=(glow?new T.MeshBasicMaterial():new T.MeshStandardMaterial({roughness:.78}));
     const inst=new T.InstancedMesh(box,mat,list.length);inst.name='Sports 920 • '+m.name;inst.frustumCulled=false;
     list.forEach((q,i)=>{dummy.position.set(q.x,q.y,q.z);dummy.rotation.set(0,q.r,0);dummy.scale.set(q.w,q.h,q.d);dummy.updateMatrix();inst.setMatrixAt(i,dummy.matrix);inst.setColorAt(i,new T.Color(q.c));});
     sc.add(inst);
   }
 }
 A.installSportsArenaVisual920=()=>{
   if(typeof pitch62==='undefined'||typeof cover66==='undefined'||typeof T==='undefined'||A.sportsArenaVisual920)return false;
   const oldPaint=pitch62.paint,oldDetails=pitch62.details,oldSet=cover66.set;
   pitch62.paint=(ctx,s,m)=>active(s,m)?paint(ctx,s,m):oldPaint(ctx,s,m);
   // Custom arena architecture replaces the legacy horizon instead of stacking
   // it. Keep all original terrain/cover rendering for every other map.
   cover66.set=(sc,s,m)=>active(s,m)?surroundings(sc,s,m):oldSet(sc,s,m);
   pitch62.details=(sc,s,m)=>active(s,m)?undefined:oldDetails(sc,s,m);
   A.sportsArenaVisual920=true;return true;
 };
 if(typeof window!=='undefined'){
   if(!A.installSportsArenaVisual920()){
     // The legacy loader emits MenusReady before pitch62/cover66; retry
     // until both rendering modules exist, then stop automatically.
     const later=()=>{if(!A.installSportsArenaVisual920())setTimeout(later,90);};
     setTimeout(later,90);
   }
 }
})();
