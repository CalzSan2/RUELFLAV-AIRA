'use strict';
// 9.2.0 competitive layouts, in final world metres. These are authored
// plans rather than recolours or random obstacle generators. The shared
// objective and ordinary spawn coordinates remain valid in every plan.
(()=>{
 const modes=[3,5,13,18,19,20];
 const rect=([x,z,w,h])=>({x,z,w,h});
 const mirrored=rows=>rows.flatMap(([x,z,w,h])=>[[x,z,w,h],[-x,-z,w,h]]).map(rect);
 const quadrants=rows=>rows.flatMap(([x,z,w,h])=>[-1,1].flatMap(a=>[-1,1].map(b=>rect([x*a,z*b,w,h]))));
 const bushCells={
   line:[[-2.0,0],[0,0],[2.0,0]],
   vertical:[[0,-2.0],[0,0],[0,2.0]],
   square:[[-1,-1],[1,-1],[-1,1],[1,1]],
   ell:[[-2,0],[0,0],[2,0],[2,2]],
   hook:[[-2,0],[0,0],[2,0],[-2,-2]]
 };
 // Reserve both sides of all Circuito Duplo / Guerra Territorial objectives,
 // base tunnel, ordinary spawns and cofre. Bushes are real native type-3 tiles.
 const reserved=()=>{
   const X=A.scaleX||33/19,Z=A.scaleZ||19/11,out=[];
   for(const [x,z] of [[0,0],[-6,6],[7,-6],[0,8.5],[-8,-5],[8,5],[0,-8.5],[-9,0],[9,0]])for(const sign of [-1,1])out.push({x:x*X*sign,z:z*Z*sign,r:1.8});
   for(const d of [-1,1])for(const z of [0,-5.8*1.34*Z,5.8*1.34*Z])out.push({x:d*12.4*1.36*X,z,r:1.35});
   out.push({x:-29.5,z:0,r:2},{x:29.5,z:0,r:2});return out;
 };
 const bushes=(rows,blocks,W,H,duel)=>{
   const out=[],keep=duel?[{x:-10,z:0,r:1.6},{x:10,z:0,r:1.6},{x:-3.5,z:0,r:1.4},{x:3.5,z:0,r:1.4}]:reserved();
   for(const [x,z,type='line'] of rows)for(const [a,b] of bushCells[type]||bushCells.line){
    const q={type:3,x:x+a,z:z+b};
    if(Math.abs(q.x)>W-1.35||Math.abs(q.z)>H-1.35)continue;
    const valid=(x,z)=>!blocks.some(v=>Math.abs(x-v.x)<v.w/2+1.16&&Math.abs(z-v.z)<v.h/2+1.16)&&!keep.some(v=>Math.hypot(x-v.x,z-v.z)<v.r)&&!out.some(v=>Math.hypot(x-v.x,z-v.z)<1.76);
    if(!valid(q.x,q.z)||!valid(-q.x,-q.z)||Math.hypot(q.x,q.z)<.90)continue;
    out.push(q,{type:3,x:-q.x,z:-q.z});
   }
   return out;
 };
 const add=(id,name,theme,ground,edge,base,cap,layout,blocks,rows,duel=null)=>{
   const W=duel?.W||33,H=duel?.H||19;
   A.maps[id]={name,theme,ground,edge,base,cap,blocks,features:bushes(rows,blocks,W,H,!!duel),
     arena920:true,arena920Category:duel?'duel':'combat',arena920Modes:duel?[24]:modes.slice(),arena920Layout:layout};
   if(duel)A.maps[id].arena920Bounds={...duel};
 };
 // 29 — Forja: offset islands, long firing lanes, and bypass around the
 // copper anvils. Open flank and middle lanes support every team objective.
 add(29,'Pátio da Forja','ruin','#bd8a72','#664958','#774c57','#ffc184','Ilhas desencontradas e caminhos largos entre fornalhas',
   mirrored([[5,5.9,5,1.4],[19,6,1.6,5],[11,15.7,5.5,1.2],[25,10.1,3.5,1.4],[25,-7.2,2.6,6.5],[4,-11.2,1.4,4.8],[20,-15.6,5.8,1.4]]),
   [[9.5,-4.7,'line'],[17,12.8,'square'],[24.5,15.3,'line'],[22,2.8,'vertical'],[5,14.9,'line'],[27.3,-3.5,'vertical']]);
 // 30 — Lanternas: fourfold garden hedgerows define predictable oblique
 // entrances and symmetric alcoves. No wall blocks the objective corridor.
 add(30,'Jardim das Lanternas','tree','#80bf98','#3c776e','#5d8c6e','#f6d1ef','Jardim de corredores paralelos e alcovas nas quatro extremidades',
   [...mirrored([[0,5.6,5,1.5]]),...quadrants([[18,10.8,6,1.4],[6.5,13,1.45,3.0],[25,5.5,5,1.3],[25,15.8,4,1.5],[9,4.7,1.4,2.4]])],
   [[3.8,8.6,'vertical'],[11.3,15.8,'line'],[22,8.5,'square'],[29.7,7.4,'vertical'],[19.5,4.9,'line'],[12.4,-13.8,'line']]);
 // 31 — Terminal: zigzag container rows; longer vertical cover alternates
 // with horizontal docks. Centre remains a clear launch lane.
 add(31,'Terminal Âmbar','neon','#637d91','#263e61','#47546e','#ffbf65','Docas em zigue-zague entre plataformas de carga',
   mirrored([[5.1,7.8,1.4,5.4],[13,4.7,6,1.5],[19.8,-5.8,1.5,5],[21,13.7,6,2],[28,7.2,1.5,3],[9,-15.5,4.7,1],[25,-14.8,2.4,3]]),
   [[2.5,8.7,'vertical'],[16,13.5,'hook'],[23.7,4.6,'line'],[28.5,-9.4,'vertical'],[17,-12.2,'square'],[5,-6,'line']]);
 // 32 — Cânion: scattered dense rock islands with broad exterior paths.
 // Narrow island gaps remain wide enough for every Xunk.
 add(32,'Cânion Rubi','cactus','#edaa82','#a0525c','#b87b62','#ffe19a','Ilhas rochosas robustas e flancos amplos',
   mirrored([[6,6.3,3.2,2.5],[19,10,3.8,3.6],[10,-15.5,4.8,2.2],[24,-9.6,5.5,2.6],[26,14.8,2.4,2.4],[2,-9.7,2.5,2.7],[19.5,-4.4,2,1.6]]),
   [[10.2,6.7,'line'],[5.8,14.2,'line'],[24,4.0,'square'],[15.6,15.2,'line'],[27.5,-4.3,'vertical'],[7.8,-10.1,'square']]);
 // 33 — Observatório: alternating radial baffles frame a wide optical axis;
 // a deliberate choice between the side arcs and the open central bridge.
 add(33,'Observatório Boreal','ice','#a6dcea','#477caa','#709cc8','#e9ffff','Baffles de gelo, meias-luas de cobertura e ponte central',
   mirrored([[5,6.2,4,1.6],[7.2,-11.4,1.45,5.2],[17.7,6.7,1.4,4.5],[24.8,-4.8,6.8,1.5],[24.8,11.6,1.65,5.6],[16.6,-15.5,6.4,1.5],[5,16.2,3,1.4]]),
   [[9.8,5.9,'line'],[12.5,15.8,'square'],[20.0,12.5,'vertical'],[28.2,5.4,'line'],[4.1,-8.0,'vertical'],[26.8,-12.5,'hook']]);
 // 34 — compact Duelo. Central pillar breaks spawn-to-spawn sight; choose
 // the upper or lower flank. Four matching side barricades and soft bushes.
 add(34,'Dojô do Relâmpago','castle','#bba9d2','#544d83','#70658d','#ffd885','Pilar central com duas rotas de duelo e espaço de esquiva',
   [rect([0,0,1.8,4.4]),...quadrants([[6,4.8,4.4,1.4],[14,7.7,2,4.6]]),...mirrored([[16.8,0,1.5,4]])],
   [[3.0,8.0,'vertical'],[10.8,10.7,'line'],[12.8,4.6,'line'],[18.6,5.3,'vertical'],[4.3,-8.3,'line']],{W:22,H:14});
 // 35 — compact Duelo. Twin diagonal prism walls form a serpentine instead
 // of the Dojo's fixed pillar; players can advance through either side.
 add(35,'Fenda Prismática','neon','#688eb0','#323861','#505583','#adf3ed','Zigue-zague de prismas com desvios diagonais',
   mirrored([[2.0,3.8,2,4.4],[7,-5.5,5.2,1.4],[11,7.6,2,4.8],[15,-5.2,1.6,5.5],[16,8.8,3.8,1.4]]),
   [[5.0,7.8,'line'],[8.5,2.9,'square'],[16.6,-9.8,'line'],[14.9,1.7,'vertical'],[1.2,-8.1,'line']],{W:20,H:13});
})();
// Illustrated, non-interactive scenery. Existing themes/cover rendering are
// reused on the playfield; unique landmarks sit outside collision bounds.
// All scenery is instanced by geometry/material, not individual draw calls.
(()=>{
 const active=(s,m)=>m?.arena920Category==='combat'||m?.arena920Category==='duel';
 function floorDetails(ctx,s,m){
  const W=ctx.canvas.width,H=ctx.canvas.height,X=x=>(x+s.W)/(2*s.W)*W,Z=z=>(z+s.H)/(2*s.H)*H;
  ctx.save();
  // Purpose-built floor colours and textures, rather than the old generic
  // grass for the forge / dojo. The game adds actual objective markings later.
  const color={29:'#bb8d78',30:'#78b88d',31:'#58779b',32:'#e3a67d',33:'#99d1e8',34:'#a99bc4',35:'#637cb1'}[s.map]||m.ground;
  ctx.fillStyle=color;ctx.fillRect(0,0,W,H);
  let seed=11321+s.map*725;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  if(s.map===30||s.map===32){
   for(let i=0;i<105;i++){const x=rand()*W,y=rand()*H,r=8+rand()*35;ctx.fillStyle=i%2?m.cap+'28':m.edge+'19';ctx.beginPath();ctx.ellipse(x,y,r*1.7,r*.45,rand()*Math.PI,0,Math.PI*2);ctx.fill()}
  }else{
   const tile=s.map===34?64:s.map===29?96:112;
   for(let y=0,row=0;y<H;y+=tile,row++){for(let x=-(row%2)*tile*.5;x<W;x+=tile){ctx.strokeStyle=m.edge+'21';ctx.lineWidth=2;ctx.strokeRect(x,y,tile,tile);if(rand()<.22){ctx.fillStyle=m.cap+'16';ctx.fillRect(x+3,y+3,tile-6,tile-6);}}}
   if(s.map===31||s.map===35){ctx.strokeStyle=m.cap+'2c';ctx.lineWidth=3;for(let x=0;x<W;x+=tile*3){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}}
  }
  ctx.strokeStyle=m.cap+'70';ctx.lineWidth=2;
  ctx.strokeRect(11,11,W-22,H-22);ctx.strokeStyle=m.edge+'72';ctx.lineWidth=7;ctx.strokeRect(22,22,W-44,H-44);
  // Mirrored visual motifs are subtle and carry no gameplay significance.
  for(const d of [-1,1])for(const x of [-s.W*.72,0,s.W*.72]){
   const u=X(x),v=Z(d*(s.H-2.1)),r=20;
   ctx.save();ctx.translate(u,v);ctx.scale(d,d);ctx.lineWidth=2.2;ctx.strokeStyle=m.cap+'70';ctx.fillStyle=m.edge+'42';
   if(s.map===29){ctx.fillRect(-r,-r,r*2,r*2);ctx.beginPath();ctx.moveTo(-r*.9,-r*.6);ctx.lineTo(0,r*.5);ctx.lineTo(r*.9,-r*.6);ctx.stroke();}
   else if(s.map===30){for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.beginPath();ctx.ellipse(0,-r*.6,r*.35,r*.6,0,0,Math.PI*2);ctx.stroke();}}
   else if(s.map===31){ctx.strokeRect(-r,-r*.52,2*r,r*1.04);for(let i=-2;i<3;i++){ctx.beginPath();ctx.moveTo(r*i*.34,-r*.5);ctx.lineTo(r*i*.34,r*.5);ctx.stroke();}}
   else if(s.map===32){ctx.beginPath();ctx.moveTo(-r,r*.4);ctx.lineTo(-r*.45,-r*.5);ctx.lineTo(.12*r,r*.22);ctx.lineTo(.65*r,-r*.38);ctx.lineTo(r,r*.4);ctx.stroke();}
   else {ctx.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.closePath();ctx.stroke();ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(r,0);ctx.moveTo(0,-r*.86);ctx.lineTo(0,r*.86);ctx.stroke();}
   ctx.restore();
  }
  ctx.restore();
 }
 function architecture(sc,s,m){
  const list=new Map(),low=typeof settings!=='undefined'&&settings.quality==='Baixa';
  const mk=(key,c,x,y,z,w,h,d,ry=0,rz=0,glow=false)=>{
   const k=key+'|'+(glow?1:0);if(!list.has(k))list.set(k,[]);list.get(k).push({key,c,x,y,z,w,h,d,ry,rz,glow});
  };
  const B=(...args)=>mk('box',...args),C=(...args)=>mk('cyl',...args),G=(...args)=>mk('gem',...args),O=(...args)=>mk('orb',...args),K=(...args)=>mk('cone',...args);
  const rail=m.edge,accent=m.cap,outer=s.H+3.7;
  for(const side of [-1,1]){
   const z=side*outer;
   B(rail,0,-.38,z,s.W*2+5,.78,5.5);B(accent,0,.04,side*(s.H+1.2),s.W*2+3,.16,.21,0,0,true);
   const positions=[-s.W*.76,-s.W*.27,s.W*.27,s.W*.76];
   for(const [i,x] of positions.entries()){
    if(s.map===29){
     // Furnace stacks, glowing mouths and copper roof caps.
     B('#5c424b',x,1.15,z,5.0,2.3,3.5);B('#d08354',x,2.4,z,5.25,.25,3.65);
     B('#292a39',x,1.10,z-side*1.79,2.50,1.30,.10);B('#ffb751',x,.96,z-side*1.90,1.95,.65,.12,0,0,true);
     C('#715365',x-1.25,3.82,z+.3,1.05,2.9,1.05);C('#bc8069',x-1.25,5.22,z+.3,1.34,.31,1.34);
     B('#604853',x+1.2,3.23,z,1.1,1.35,1.1);B('#e5a675',x+1.2,3.92,z,1.35,.13,1.35);
    }else if(s.map===30){
     // Jade pavilions and brass paper lanterns; no obstacles inside arena.
     B('#345d5c',x,.34,z,4.9,.68,3.7);C('#6a4a4c',x,1.86,z,.37,3.0,.37);
     B('#6d4f65',x,3.36,z,3.9,.30,1.4);K('#bd7eab',x,3.92,z,4.6,.94,2.1);
     for(let j of [-1,1]){O('#ffd18b',x+j*1.15,2.71,z,1.06,1.06,1.06,0,0,true);B('#ad6e71',x+j*1.15,2.14,z,.84,.15,.84);G('#9add82',x+j*1.82,.73,z,1.15,1.25,1.15);}
    }else if(s.map===31){
     // Cargo stacks, interlocked rails, and crane booms.
     const c=i%2?'#b87d53':'#526b89';B(c,x,.78,z,5.1,1.56,3.2);B('#38475f',x,1.66,z,5.3,.16,3.3);
     B(i%2?'#89668d':'#a98362',x+.62,2.44,z,3.8,1.42,3.1);
     for(let j=-2;j<=2;j++)B('#e8bd86',x+j*.86,2.45,z-side*1.59,.07,1.0,.07);
     B('#485f79',x-2.25,3.76,z,.36,4.3,.38);B('#ffb76d',x-.76,5.65,z,3.3,.24,.33,0,.13,true);
     B('#33455d',x+.72,4.38,z,.10,2.18,.11);G(accent,x+.72,3.14,z,.34,.40,.34);
    }else if(s.map===32){
     // Sandstone stratified mesas with cactus silhouettes.
     G('#9d5c5b',x,1.12,z,4.6,2.6,3.5,.23);G('#d68d6b',x+.22,2.45,z,3.5,2.1,2.8,.48);
     G('#f1b48a',x+.45,3.51,z,2.1,1.65,2.0,.60);
     const cx=x+2.55;C('#507e69',cx,1.21,z,.54,2.42,.54);C('#609983',cx+.54,1.68,z,.34,1.35,.34,0,-.30);B('#609983',cx+.27,1.12,z,.55,.28,.31);
     G('#ffd69a',cx,2.35,z,.38,.34,.37);
    }else if(s.map===33){
     // Frozen observatory pods and inclined telescopes.
     C('#5c85a4',x,.53,z,4.8,1.05,4.8);O('#e0f5ef',x,1.42,z,4.05,2.55,3.8);
     B('#426d93',x,1.24,z-side*1.84,1.90,.85,.29);C('#86bdd0',x,2.92,z,.52,1.6,.52,0,.27);
     B('#4c7eaa',x+.46,3.65,z,1.9,.65,.77,0,.42);B('#a4feee',x+1.28,3.96,z,.35,.63,.76,0,.42,true);
     G('#8ee4f4',x-2.4,1.42,z,.74,2.10,.74,.65);G('#d2fff3',x+2.45,1.1,z,.66,1.48,.66,.2);
    }else if(s.map===34){
     // Traditional stylised gate and ceremonial roof lanterns.
     for(const d of [-1,1]){B('#704957',x+d*1.65,1.6,z,.38,3.20,.52);O('#ffe5a3',x+d*1.34,2.64,z-side*.48,.64,.75,.64,0,0,true);}
     B('#8b5268',x,3.17,z,4.4,.34,1.12);B('#c88f91',x,3.52,z,4.8,.32,1.20);B('#f0c58a',x,3.72,z,4.9,.11,1.22,0,0,true);
     B('#5e536f',x,.32,z,4.1,.65,2.6);
    }else {
     // Prism obelisks lit by pastel segments, separate from game hazards.
     B('#3c4b70',x,.43,z,3.45,.86,2.8);G(i%2?'#c793e3':'#6fdddb',x,2.23,z,1.55,3.65,1.65,.20);
     G('#eef7ff',x,3.82,z,.65,1.24,.73,.20,0,true);
     for(const d of [-1,1])G(d>0?'#c3eaff':'#f2b6e5',x+d*1.06,1.28,z,.70,1.8,.76,d*.18);
     B('#7ce3f1',x,.88,z-side*1.42,2.95,.10,.08,0,0,true);
    }
   }
   // Side landmarks define arena silhouette without touching native spawn,
   // cofre or target; low mode still retains landmarks but has fewer trim props.
   for(const xsign of [-1,1]){
    const x=xsign*(s.W+4.2);B(rail,x,-.10,0,4.5,.4,s.H*2+5);B(accent,xsign*(s.W+1.4),.1,0,.18,.20,s.H*2+2,0,0,true);
    for(const z of low?[-s.H*.72,s.H*.72]:[-s.H*.76,0,s.H*.76]){
     if(m.theme==='cactus'){G('#bf8069',x,1.45,z,3.1,3.2,3.4,.3);C('#527d6d',x+xsign*1.6,1.1,z,.55,2.2,.55);}
     else if(s.map===30){C('#725759',x,1.5,z,.35,3,.35);O('#f7d68e',x,3.08,z,.86,.86,.86,0,0,true);}
     else if(s.map===33){G('#a4dced',x,1.65,z,1.7,3.3,1.65,.4);G('#e6ffff',x,3.1,z,.68,.98,.68);}
     else if(s.map===35){G('#b6b4ff',x,1.67,z,1.05,2.95,1.10,.25);B('#68f1dc',x,3.13,z,.7,.08,.70,0,0,true);}
     else {B(rail,x,1.02,z,1.5,2.04,1.5);B(accent,x,2.12,z,1.7,.18,1.7,0,0,true);}
    }
   }
  }
  const dummy=new T.Object3D();
  const geos={box:geometries.box??=new T.BoxGeometry(),orb:geometries.orb??=new T.SphereGeometry(.5,16,12),gem:geometries.gem??=new T.OctahedronGeometry(.6),cyl:geometries.cyl??=new T.CylinderGeometry(.5,.5,1,16),cone:geometries.cone??=new T.ConeGeometry(.5,1,8)};
  for(const [k,items] of list){const first=items[0],mat=materials[first.glow?'arenaCombat920Glow':'arenaCombat920Mat']??=(first.glow?new T.MeshBasicMaterial():new T.MeshStandardMaterial({roughness:.77}));
   const batch=new T.InstancedMesh(geos[first.key],mat,items.length);batch.name='Combat 920 • '+m.name;batch.frustumCulled=false;
   items.forEach((p,i)=>{dummy.position.set(p.x,p.y,p.z);dummy.scale.set(p.w,p.h,p.d);dummy.rotation.set(0,p.ry,p.rz);dummy.updateMatrix();batch.setMatrixAt(i,dummy.matrix);batch.setColorAt(i,new T.Color(p.c));});sc.add(batch);
  }
 }
 A.installCombatArenaVisual920=()=>{
  if(typeof pitch62==='undefined'||typeof cover66==='undefined'||typeof T==='undefined'||A.combatArenaVisual920)return false;
  const oldPaint=pitch62.paint,oldSet=cover66.set,oldDetails=pitch62.details;
  pitch62.paint=(ctx,s,m)=>active(s,m)?floorDetails(ctx,s,m):oldPaint(ctx,s,m);
  cover66.set=(sc,s,m)=>active(s,m)?architecture(sc,s,m):oldSet(sc,s,m);
  // Keep native meadow66 details: real bushes must remain visible, never just shadows.
  pitch62.details=(sc,s,m)=>oldDetails(sc,s,m);
  A.combatArenaVisual920=true;return true;
 };
 if(typeof window!=='undefined'&&!A.installCombatArenaVisual920()){
  const later=()=>{if(!A.installCombatArenaVisual920())setTimeout(later,90)};setTimeout(later,90);
 }
})();
