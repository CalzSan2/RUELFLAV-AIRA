'use strict';
// Base rig 360° refinement, retaining authentic 7.1.1 geometry wherever it
// matches the portrait. Original joints, props and their animation survive;
// replaced props are one continuous sculpt, never laminated front panels.
const portrait800D=(()=>{
 const ids=new Set([30,31,32,33,34,37,38,39]),ink='#142035',ivory='#fff8ed';
 const O=(g,c,x,y,z,w,h=w,d=w,e=false)=>{const m=shape(g,'orb',c,x,y,z,w,h,d,e);m.geometry=geometries.portrait801DSphere??=new T.SphereGeometry(.5,24,18);return m};
 const B=(g,c,x,y,z,w,h,d,e=false)=>{const m=shape(g,'box',c,x,y,z,w,h,d,e);m.geometry=round61();return m};
 const C=(g,c,x,y,z,w,h,d=w)=>shape(g,'cyl',c,x,y,z,w,h,d);
 const J=(g,c,x,y,z,w,h=w,d=w,e=false)=>shape(g,'gem',c,x,y,z,w,h,d,e);
 const Ring=(g,c,x,y,z,r,t,e=false)=>{const m=shape(g,'orb',c,x,y,z,1,1,1,e);m.geometry=geometries['portrait801D/ring/'+r+'/'+t]??=new T.TorusGeometry(r,t,10,32);return m};
 const rod=(g,c,a,b,w)=>{const v=new T.Vector3(...b).sub(new T.Vector3(...a)),m=C(g,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,v.length(),w);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m};
 const trace=(g,c,key,points,r=.025)=>{let geo=geometries['portrait801D/trace/'+key];if(!geo){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));geo=new T.TubeGeometry(curve,Math.max(12,points.length*4),r,8,false);geometries['portrait801D/trace/'+key]=geo;}const m=shape(g,'orb',c,0,0,0,1,1,1);m.geometry=geo;return m;};
 const clean=g=>{for(const n of g.children.slice())n.visible=false};
 function pupil(h,c,w=.34,t=.43){
  const old=h.children.filter(n=>n.name==='eyeSeat800');if(old.length!==2)return;
  for(const src of old){
   src.visible=false;const e=group(h);e.position.copy(src.position);e.quaternion.copy(src.quaternion);
   // Embed the entire shallow eye pad into the original head surface,
   // reducing profile projection; every pigment layer overlaps its backing.
   e.translateZ(-.026);e.name='portrait801D-eye';
   O(e,ink,0,0,-.018,w*1.13,t*1.09,.12);
   O(e,ivory,0,.004,.012,w,t,.072);
   O(e,c,.015,-.012,.041,.62*w,.78*t,.035,true);
   O(e,'#101629',.024,.004,.053,.39*w,.66*t,.028);
   O(e,'#fffef9',-.034,.08,.066,.082,.091,.018,true);
  }
 }
 function tatui(o){
  const h=o.head,b=o.body;pupil(h,'#71caff',.35,.445);
  for(const s of [-1,1]){
   // Original shield, muzzle, engraved gold diamond and segmented shell were
   // already stronger than the 8.0 overlays. Deepen only joint armour.
   const a=o.arms?.[s===-1?0:1];
   if(a){const m=O(a,'#7140b0',s*.10,-.16,.095,.36,.34,.32);m.rotation.z=s*.25;O(a,'#a36ee4',s*.13,-.21,.19,.30,.11,.17);}
   O(b,'#e7a843',s*.51,1.10,.18,.10,.15,.10);
   // Leather straps connect the front armour to the shell's lateral rim.
   trace(b,'#4c2c74','30-strap-'+s,[[s*.45,1.18,.20],[s*.61,1.08,-.13],[s*.61,.87,-.46]],.065);
  }
 }
 function lumina(o){
  const h=o.head,b=o.body;pupil(h,'#ffcf55',.365,.455);
  // Purple hair wraps the rear and sides of the head as genuine round locks,
  // avoiding the pale bald patch visible from behind in both earlier rigs.
  O(h,'#442576',0,.28,-.27,1.15,.76,.67);
  for(const s of [-1,1])for(let j=0;j<3;j++){
    const m=O(h,j%2?'#6741a1':'#56338a',s*(.43+.025*j),.39-j*.17,-.25-j*.055,.34,.40,.38);
    m.rotation.z=s*.26;
  }
  for(let j=0;j<5;j++){const x=(j-2)*.19,m=O(h,j%2?'#6741a1':'#583393',x,.12-.025*Math.abs(j-2),-.54,.25,.42,.21);m.rotation.z=(j-2)*.10}
  // Rear wing pigmentation is a shallow curved layer on the actual wing mesh.
  for(let i=0;i<2;i++){
   const s=i?1:-1,w=o.pulsoWings?.[i];if(!w)continue;
   O(w,'#6854ba',s*.44,.26,-.129,.82,1.13,.10).rotation.z=-s*.55;
   O(w,'#b8a0ee',s*.54,.37,-.18,.55,.68,.08).rotation.z=-s*.56;
   O(w,'#e5b64d',s*.67,.47,-.22,.26,.34,.06);O(w,'#3f266f',s*.67,.47,-.25,.16,.22,.04);
   O(w,'#7356b2',s*.37,-.32,-.104,.57,.67,.10).rotation.z=s*.59;
   O(w,'#d6bbf5',s*.45,-.34,-.156,.30,.39,.065).rotation.z=s*.59;
  }
  // Use the original fully caged lantern; add a single crystal faceting
  // inside, not another exterior housing.
  if(o.pulsoLamp){J(o.pulsoLamp,'#fff6c9',0,.03,.005,.27,.36,.27,true);}
 }
 function coral(o){
  const h=o.head,b=o.body;pupil(h,'#43ddd7',.35,.445);
  // Only a real sea-flower crown and integrated branching ear veins; no
  // second ear plates, no stacked brooch over the original belly.
  for(const s of [-1,1]){
   trace(h,'#f3bd68','32-ear'+s,[[s*.54,-.015,.18],[s*.63,.13,.17],[s*.68,.31,.10]],.028);
   for(let j=0;j<2;j++)rod(h,'#f3bd68',[s*(.60+j*.055),.12+j*.10,.184],[s*(.71+j*.02),.19+j*.10,.15],.045);
   const band=O(b,'#2f9aa5',s*.46,.87,-.25,.37,.57,.28);band.rotation.z=s*.27;
   trace(h,'#b84759','32-back-'+s,[[s*.21,.56,-.22],[s*.41,.41,-.40],[s*.43,.15,-.49],[s*.28,-.18,-.46]],.026);
  }
  const g=o.gun;clean(g);
  // A continuous pearl wand: grip stem, teal shell socket and a single pearl.
  rod(g,'#b75762',[0,-.40,.04],[0,.23,.18],.135);
  O(g,'#b34d5b',0,.25,.18,.59,.61,.35);
  O(g,'#247d87',0,.25,.31,.56,.56,.23);
  O(g,'#6af0df',0,.25,.39,.51,.51,.13);
  O(g,'#ffdf9c',0,.25,.48,.40,.40,.24);
  O(g,'#fff2bf',-.07,.31,.582,.14,.10,.035,true);
  for(let j=-2;j<=2;j++){const q=j*.57;const m=O(g,'#f18b82',Math.sin(q)*.25,.25+Math.cos(q)*.25,.17,.17,.24,.16);m.rotation.z=-q;}
 }
 function prisma(o){
  const h=o.head,b=o.body;pupil(h,'#78e1f7',.33,.44);
  // The old faceted full crystal crown and head remain; frame the shoulders
  // with crystal plates which also continue through to the back.
  for(const s of [-1,1]){
   const m=J(b,'#9b7fe0',s*.43,1.12,-.25,.35,.40,.31);m.rotation.z=-s*.30;
   J(b,'#63d8d5',s*.32,.83,-.36,.20,.32,.18);
  }
  const g=o.gun;clean(g);rod(g,'#3b286b',[0,0,-.07],[0,0,.31],.28);
  O(g,'#4b2c80',0,0,.36,.69,.69,.42);O(g,'#ac82e6',0,0,.50,.62,.62,.22);
  let geo=geometries.portrait801DPrism;if(!geo){const s=new T.Shape();s.moveTo(0,.24);s.lineTo(-.22,-.18);s.lineTo(.22,-.18);s.closePath();geo=new T.ExtrudeGeometry(s,{depth:.21,bevelEnabled:true,bevelSize:.035,bevelThickness:.04,bevelSegments:2});geometries.portrait801DPrism=geo}
  const prism=shape(g,'gem','#58dce2',0,0,.55,1,1,1,true);prism.geometry=geo;
  trace(g,'#96fff3','33-prism-bevel',[[0,.205,.796],[-.18,-.143,.796],[.17,-.143,.796]],.015);
 }
 function shv(o){
  const h=o.head,b=o.body,g=o.gun;
  // Original CRT glass assembly stays as one sculpt. Add actual vents and
  // fasteners on the rear and two side panels, not a second front screen.
  B(h,'#253955',0,.16,-.593,1.10,.77,.09);
  B(h,'#263f60',0,.16,-.655,.99,.66,.045);
  for(let j=0;j<5;j++)B(h,'#14253a',0,-.04+j*.105,-.684,.72,.048,.028);
  for(const x of [-.49,.49])for(const y of [-.17,.47])O(h,'#657c97',x,y,-.681,.07,.07,.045);
  for(const s of [-1,1]){
   B(h,'#385272',s*.735,-.08,-.15,.08,.32,.38);
   B(b,'#324b6b',s*.34,.78,-.39,.34,.54,.16).rotation.z=s*.12;
   O(b,'#53d7eb',s*.34,.78,-.48,.12,.12,.035,true);
  }
  // Cylindrical blaster large enough to match the portrait, connected at its
  // base. Every cylinder overlaps the previous one; no floating cyan disc.
  clean(g);B(g,'#213551',0,0,.19,.50,.48,.60);
  const barrel=(c,z,r,depth)=>{const m=C(g,c,0,0,z,r,depth,r);m.rotation.x=Math.PI/2;return m};
  barrel('#3b5d88',.48,.56,.44);barrel('#243952',.70,.51,.17);barrel('#50d8eb',.782,.40,.10);
  O(g,'#87f4f9',0,0,.832,.33,.33,.08,true);
 }
 function coletor(o){
  const h=o.head,b=o.body;
  // Keep the expressive organic 7.1.1 goblin face, cheeks, nose and claws.
  // Single cap ribbon following the brim, gold ring fitted to the visible ear.
  trace(h,'#e6a143','37-cap',[[-.53,.43,.13],[-.34,.52,.40],[-.08,.55,.49],[.20,.48,.42],[.46,.41,.22]],.031);
  Ring(h,'#e2a840',-.62,-.075,.21,.105,.028);
  for(const s of [-1,1]){
   const lap=O(b,'#723832',s*.34,1.13,.22,.55,.30,.44);lap.rotation.z=s*.34;
   const side=O(b,'#995b34',s*.47,.79,-.15,.23,.62,.31);side.rotation.z=-s*.22;
   trace(b,'#e6ad62','37-stitch'+s,[[s*.42,.6,-.40],[s*.50,.81,-.40],[s*.43,1.04,-.36]],.022);
  }
 }
 function iris(o){
  const h=o.head,b=o.body;
  // Remove old goggles only. Rebuild two physically fitted brass housings;
  // each dark convex socket touches the head and holds the ring/glass.
  for(const n of h.children.slice()){
   if(!n.isMesh)continue;
   const p=n.position;if(Math.abs(p.x)>.12&&Math.abs(p.x)<.48&&p.y>-.105&&p.y<.25&&p.z>.40)n.visible=false;
  }
  for(const s of [-1,1]){
   const e=seatEye800(h,s*.318,.065,.49);e.translateZ(-.044);e.name='portrait801D-goggle';
   O(e,'#183761',0,0,-.018,.54,.56,.24);
   O(e,'#cb7e2e',0,0,.064,.52,.54,.13);
   O(e,'#ffd16b',0,0,.091,.49,.51,.10);
   O(e,'#162439',0,0,.127,.405,.425,.085);
   O(e,'#42c8df',.018,-.015,.164,.29,.33,.047,true);
   O(e,'#17283a',.032,.004,.182,.18,.267,.034);
   O(e,'#fffef4',-.047,.074,.201,.094,.105,.022,true);
   // Strap bends around sides of the round head, visibly secures the goggles.
   trace(h,'#1e3159','38-strap'+s,[[s*.48,.08,.26],[s*.67,.08,.06],[s*.56,.08,-.34],[s*.31,.08,-.50]],.068);
  }
  // The wings already have correct pivots. Mirror their cut-glass rear
  // shapes by local back-facing inserts which follow the flap animation.
  for(const w of b.children){
   if(!w.isGroup)continue;
   for(const part of w.children){
    if(!part.isGroup||part.children.filter(x=>x.isMesh).length<6)continue;
    const upper=part.position.y>.1;
    const ww=upper?.83:.70,hh=upper?1.66:1.16,yy=upper?.31:-.15;
    O(part,'#246eab',0,0,-.09,ww*.85,hh*.9,.09);
    O(part,upper?'#158c9c':'#244976',0,0,-.14,ww*.72,hh*.79,.06);
    O(part,'#4acbd1',0,yy,-.177,.36,.44,.05);
    J(part,'#2a689e',0,yy,-.21,.18,.28,.045);
   }
  }
  const g=o.gun;clean(g);rod(g,'#233b60',[0,0,-.07],[0,0,.29],.25);
  O(g,'#244d70',0,0,.29,.52,.52,.30);
  O(g,'#d99e44',0,0,.40,.51,.51,.20);
  O(g,'#19466c',0,0,.47,.41,.41,.14);
  J(g,'#61e1df',0,0,.55,.31,.35,.22,true);
 }
 function protein(o){
  const h=o.head;
  // Original jar face, animated screw lid, fists and single measuring scoop
  // already match the reference much better without duplicate hand layers.
  // Continue the real label graphic around the cylinder with small molded
  // rear nutrition marks, preserving the solid creamy vessel and cap.
  for(let j=-4;j<=4;j++){
   const q=Math.PI+j*.19,r=.728,k=.658;
   const detail=B(h,j%3?'#3bd9a2':'#fff1dc',Math.sin(q)*r,-.53,Math.cos(q)*k,.046,.19-(j%2)*.035,.022);
   detail.rotation.y=q;
  }
  for(const s of [-1,1]){
   const q=s*1.52;
   for(let j=0;j<3;j++){const detail=B(h,'#25ba93',Math.sin(q+j*s*.13)*.732,-.58+j*.04,Math.cos(q+j*s*.13)*.662,.037,.17,.023);detail.rotation.y=q+j*s*.13}
  }
 }
 const edits={30:tatui,31:lumina,32:coral,33:prisma,34:shv,37:coletor,38:iris,39:protein};
 function apply(rig,id,skin=0,matchStyle=false,evolved=false){
  if(skin!==0||evolved||!ids.has(id)||!rig?.head||!rig?.gun||rig.portrait800D)return rig;
  edits[id](rig);rig.portrait800D=id;return rig;
 }
 return {apply};
})();
