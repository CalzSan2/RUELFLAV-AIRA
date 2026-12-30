'use strict';
// Portrait-directed base-model refinements. Each mesh stays on its original
// moving joint; no geometry mutation, new hitbox or gameplay parameter.
const portrait800D=(()=>{
 const ids=new Set([30,31,32,33,34,37,38,39]),ink='#142035',ivory='#fff8ed';
 const O=(g,c,x,y,z,w,h=w,d=w,e=false)=>{const m=shape(g,'orb',c,x,y,z,w,h,d,e);m.geometry=geometries.portrait800DSphere??=new T.SphereGeometry(.5,24,18);return m};
 const B=(g,c,x,y,z,w,h,d,e=false)=>{const m=shape(g,'box',c,x,y,z,w,h,d,e);m.geometry=round61();return m};
 const C=(g,c,x,y,z,w,h,d=w)=>shape(g,'cyl',c,x,y,z,w,h,d);
 const J=(g,c,x,y,z,w,h=w,d=w,e=false)=>shape(g,'gem',c,x,y,z,w,h,d,e);
 const cone=(g,c,x,y,z,w,h,d=w)=>shape(g,'cone',c,x,y,z,w,h,d);
 const Ring=(g,c,x,y,z,r,t,e=false)=>{const m=shape(g,'orb',c,x,y,z,1,1,1,e);m.geometry=geometries['portraitD/ring/'+r+'/'+t]??=new T.TorusGeometry(r,t,10,36);return m};
 const rod=(g,c,a,b,w)=>{const v=new T.Vector3(...b).sub(new T.Vector3(...a)),m=C(g,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,v.length(),w);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m};
 const trace=(g,c,key,points,r=.025)=>{let geo=geometries['portraitD/trace/'+key];if(!geo){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));geo=new T.TubeGeometry(curve,Math.max(12,points.length*4),r,8,false);geometries['portraitD/trace/'+key]=geo;}const m=shape(g,'orb',c,0,0,0,1,1,1);m.geometry=geo;return m;};
 const clean=g=>{for(const n of g.children.slice())n.visible=false};
 function pupil(h,id,c,shapeX=.34,shapeY=.46,y=.15){
  const old=h.children.filter(n=>n.name==='eyeSeat800');
  // Re-use each eye's existing fitted location. Preserve orientation and the
  // original head geometry (including ears, cap, cheek and deform pivots).
  if(old.length!==2)return;
  old.forEach((src,i)=>{
   src.visible=false;
   const s=src.position.x<0?-1:1,e=group(h);e.position.copy(src.position);e.quaternion.copy(src.quaternion);e.name='portrait800D-eye';
   O(e,ink,0,0,.009,shapeX*1.16,shapeY*1.09,.074);
   O(e,ivory,-s*.006,.004,.041,shapeX,.94*shapeY,.052);
   O(e,c,.025,-.015,.069,.65*shapeX,.78*shapeY,.026,true);
   O(e,'#101629',.045,.003,.087,.42*shapeX,.69*shapeY,.021);
   O(e,'#fffef9',-.028,.10,.100,.091,.104,.016,true);
   O(e,'#bdf9ff',.093,-.115,.101,.045,.056,.012,true);
  });
 }
 function plate(g,c,x,y,z,w,h,d){return O(g,c,x,y,z,w,h,d)}
 function tatui(o){
  const h=o.head,b=o.body;
  pupil(h,30,'#6acbff',.37,.47);
  for(const s of [-1,1]){
   B(h,'#663b2a',s*.28,.405,.555,.31,.095,.10).rotation.z=s*.22;
   // Proper gold-violet band wrapping each temple beside the domed ears.
   for(let j=0;j<3;j++){const f=O(h,j===1?'#e9a03f':'#6433b4',s*(.59+j*.034),.42-j*.19,.035,.27,.38,.28);f.rotation.z=s*(.73-j*.28)}
   O(h,'#ffbd89',s*.425,.555,.072,.18,.24,.11);
   const arm=o.arms?.[s===-1?0:1];if(arm){for(let j=0;j<3;j++)O(arm,j===1?'#8b4ece':'#6238a9',s*(.105+j*.045),-.12-.10*j,.21,.32,.19,.14).rotation.z=s*.22}
   O(b,'#e7a843',s*.51,1.09,.20,.12,.20,.10);
  }
  J(h,'#ffcf54',0,.515,.595,.27,.35,.15);
  // Raised round shield with inset engraved central diamond and violet rim.
  const shield=group(o.gun,0,0,.2);O(shield,'#472467',0,0,.18,.85,.97,.13);
  Ring(shield,'#fbc64c',0,0,.248,.39,.038).scale.y=1.12;
  Ring(shield,'#8c53d5',0,0,.261,.32,.024).scale.y=1.14;
  J(shield,'#ffcf4c',0,0,.278,.32,.42,.11);
  trace(h,'#693324','30-mouth',[[-.13,-.255,.784],[0,-.305,.811],[.13,-.255,.784]],.022);
  h.scale.multiplyScalar(1.035);
 }
 function lumina(o){
  const h=o.head,b=o.body;
  pupil(h,31,'#ffe149',.39,.49);
  // Rounded violet fringe and small cream hair flowers, reference-specific.
  for(let j=0;j<5;j++){const x=-.36+j*.18;O(h,j%2?'#6d37ab':'#4d2a87',x,.435+.025*Math.sin(j),.47,.22,.28,.19).rotation.z=-.20}
  for(let j=0;j<4;j++){const q=j*Math.PI/2;O(h,'#fff0bd',-.51+.074*Math.cos(q),.40+.069*Math.sin(q),.39,.11,.11,.095);}
  O(h,'#ffd450',-.51,.40,.453,.082,.082,.052,true);
  // Real cupped lantern cap with gold rims and inset bright warm glass.
  const lamp=o.pulsoLamp;if(lamp){
   C(lamp,'#34253c',0,-.245,0,.56,.12,.56);C(lamp,'#ffd36a',0,-.21,0,.52,.08,.52);
   C(lamp,'#ffbd45',0,.29,0,.56,.09,.56);O(lamp,'#fff2b8',0,.035,.015,.40,.40,.37,true);
   for(let j=0;j<4;j++){const q=j*Math.PI/2;rod(lamp,'#a95a23',[Math.cos(q)*.247,-.20,Math.sin(q)*.247],[Math.cos(q)*.247,.28,Math.sin(q)*.247],.048);}
   Ring(lamp,'#ffcd6b',0,.44,.015,.16,.036);
  }
  // Collar points, plump glove fingertips, and wing eye spots.
  J(b,'#eee4ff',0,1.185,.475,.23,.26,.12);for(let i=0;i<2;i++){
    const w=o.pulsoWings?.[i],s=i?1:-1;if(w){Ring(w,'#f7c94d',s*.68,.485,.236,.143,.02).scale.y=1.25;O(w,'#513388',s*.68,.48,.248,.18,.23,.035)}
    const a=o.arms?.[i];if(a){for(let f=0;f<3;f++)O(a,'#ffe9b4',s*.21+(f-1)*.076,-.435,.28,.085,.14,.085)}
  }
  trace(h,'#502745','31-mouth',[[-.11,-.195,.618],[0,-.246,.647],[.11,-.19,.618]],.022);
  h.scale.multiplyScalar(1.035);
 }
 function coral(o){
  const h=o.head,b=o.body;
  pupil(h,32,'#43ddd7',.375,.475);
  for(const s of [-1,1]){
   // Thick dark cartilage brows and layered coral ear shell with vein branches.
   B(h,'#713645',s*.275,.42,.53,.32,.10,.12).rotation.z=s*.20;
   O(h,'#ee7673',s*.65,.04,.12,.34,.48,.26).rotation.z=s*.18;
   O(h,'#b93f59',s*.683,.04,.253,.20,.33,.095).rotation.z=s*.18;
   trace(h,'#ffc65e','32-coral-'+s,[[s*.57,-.03,.36],[s*.63,.16,.36],[s*.69,.31,.31]],.025);
   for(let j=0;j<2;j++)O(h,'#ffc65e',s*(.63+j*.035),.15+j*.09,.34,.13,.085,.065).rotation.z=s*.44;
   const arm=o.arms?.[s===-1?0:1];if(arm){O(arm,'#128697',s*.12,-.19,.14,.41,.39,.31);O(arm,'#265365',s*.17,-.34,.21,.40,.17,.34);O(arm,'#f28180',s*.22,-.43,.28,.35,.33,.29);}
  }
  // Cream forehead blossom, gold nose and bright pearl shell prop.
  for(let j=0;j<5;j++){const q=(j-2)*.5;O(h,'#ffe09a',-.31+.15*Math.sin(q),.62+.12*Math.cos(q),.47,.13,.29,.12).rotation.z=-q}
  O(h,'#ffca72',0,-.043,.650,.21,.14,.12);
  trace(h,'#743f4b','32-mouth',[[-.12,-.18,.60],[.015,-.23,.651],[.13,-.18,.606]],.024);
  const g=o.gun;O(g,'#19505c',0,.27,.42,.62,.59,.12);O(g,'#42d5c6',0,.27,.48,.54,.54,.12);O(g,'#f8d18a',0,.27,.55,.42,.42,.14);
  O(g,'#fff3ca',-.09,.36,.616,.15,.10,.035,true);
  O(b,'#f8d18a',0,.81,.455,.68,.55,.13);h.scale.multiplyScalar(1.035);
 }
 function prisma(o){
  const h=o.head,b=o.body;pupil(h,33,'#92eaf7',.36,.48);
  // Taller faceted crown crystals with staggered cut planes and mint seams.
  for(let j=0;j<5;j++){const a=(j-2)*.33,m=J(h,j%2?'#62e7e0':'#a886ee',(j-2)*.185,.72+.14*(1-Math.abs(j-2)/2),-.005,.285,.58-.06*Math.abs(j-2),.29);m.rotation.z=-a;}
  O(h,'#62419f',0,.49,.32,.86,.23,.23);O(h,'#7347ab',0,.49,.459,.72,.17,.14);
  O(h,'#ffd36c',0,.51,.59,.20,.20,.09);O(h,'#45d9dc',0,.51,.64,.137,.137,.065,true);
  for(let s of [-1,1]){
   O(h,'#f6cfda',s*.39,-.14,.51,.16,.09,.067);
   O(b,'#a98cea',s*.43,1.12,.16,.39,.29,.42);
   const arm=o.arms?.[s===-1?0:1];if(arm){O(arm,'#3f2d7d',s*.11,-.19,.13,.39,.41,.34);J(arm,'#9c79ef',s*.16,-.24,.30,.258,.30,.11);}
  }
  trace(h,'#34254b','33-mouth',[[-.12,-.18,.55],[0,-.23,.60],[.13,-.18,.56]],.023);
  // The reference projects from a triangular-cut, violet-ringed crystal.
  const g=o.gun;O(g,'#3d286b',0,.015,.55,.75,.75,.18);Ring(g,'#ad85f5',0,.015,.65,.31,.045);
  let geo=geometries.portraitDPrism;if(!geo){const s=new T.Shape();s.moveTo(0,.23);s.lineTo(-.23,-.17);s.lineTo(.23,-.17);s.closePath();geo=new T.ExtrudeGeometry(s,{depth:.11,bevelEnabled:true,bevelSize:.025,bevelThickness:.02,bevelSegments:2});geometries.portraitDPrism=geo}
  const prism=shape(g,'gem','#58e5e7',0,.015,.70,1,1,1,true);prism.geometry=geo;
  trace(g,'#b7fff3','prism-bevel',[[0,.21,.83],[-.19,-.135,.83],[.18,-.135,.83],[0,.21,.83]],.018);
  h.scale.multiplyScalar(1.035);
 }
 function shv(o){
  const h=o.head,b=o.body,g=o.gun;h.scale.set(1.08,1.04,1.04);
  // Enlarged cyan glass pupils on a deep flat tube; highlights embedded as
  // physical shallow screen layers, not floating sprites.
  B(h,'#14253c',0,.13,.67,1.075,.74,.040);
  for(let j=0;j<5;j++)B(h,'#3b6580',0,-.105+j*.11,.697,.80,.014,.017,true);
  for(const s of [-1,1]){
   B(h,'#27dcf2',s*.26,.18,.725,.255,.32,.030,true);
   O(h,'#fffdf3',s*.26-.043,.245,.753,.077,.10,.02,true);
   B(h,'#ffc451',s*.37,-.045,.727,.11,.047,.022,true);
   O(h,'#a7d747',s*.75,.14,.04,.19,.28,.24);
   const a=o.arms?.[s===-1?0:1];if(a){B(a,'#3e628c',s*.16,-.20,.18,.36,.25,.32);B(a,'#22344e',s*.20,-.395,.20,.39,.30,.37);}
  }
  B(h,'#22d9f0',0,-.08,.73,.30,.052,.024,true);
  clean(g);B(g,'#213551',.10,0,.27,.58,.50,.83);C(g,'#496b9a',.10,0,.72,.56,.25,.56).rotation.x=Math.PI/2;
  C(g,'#192940',.10,0,.87,.47,.15,.47).rotation.x=Math.PI/2;C(g,'#49e4f8',.10,0,.96,.34,.085,.34).rotation.x=Math.PI/2;
  Ring(g,'#66d2f1',.10,0,1.017,.174,.023,true);
  B(b,'#263f60',0,.65,.43,.65,.45,.16);B(b,'#101d32',0,.65,.526,.46,.29,.05);
 }
 function coletor(o){
  const h=o.head,b=o.body; pupil(h,37,'#b0e767',.37,.43);
  // Preserve organic goblin and tusks. Red-brown traveler cap has a broad
  // soft folded lip, ochre cord and characteristic round gold earring.
  O(h,'#5c3031',-.075,.55,.025,1.31,.33,.88);O(h,'#8a4036',-.13,.58,-.06,1.18,.27,.78);
  trace(h,'#f2a746','37-cap',[[-.56,.45,.18],[-.34,.53,.48],[-.08,.55,.55],[.20,.47,.48],[.46,.43,.26]],.035);
  Ring(h,'#e9ac40',-.68,-.12,.35,.105,.028);O(h,'#ffe0a0',.31,.705,.07,.16,.16,.13);
  // Leather satchel, cape lapels, chunky buckle, fingers and gold trim.
  O(b,'#a35429',-.53,.94,-.36,.65,.77,.47);
  for(const s of [-1,1]){
   const lap=O(b,'#713333',s*.37,1.15,.39,.63,.30,.19);lap.rotation.z=s*.42;
   const a=o.arms?.[s===-1?0:1];if(a){O(a,'#466e37',s*.22,-.40,.30,.36,.24,.26);for(let j=0;j<3;j++)O(a,'#87b65b',s*.22+(j-1)*.102,-.456,.40,.105,.14,.105);}
  }
  B(b,'#e5a845',0,.75,.52,.29,.25,.10);B(b,'#403333',0,.75,.59,.155,.14,.05);
  const g=o.gun;Ring(g,'#e9a840',0,.07,.36,.25,.034).rotation.x=.06;
 }
 function iris(o){
  const h=o.head,b=o.body;
  // Puffy cream collar and larger round goggles with hidden original inner
  // rings retained as an under-layer; reference has azure glass and black pupils.
  const y=.10;
  for(const s of [-1,1]){
   const e=group(h,s*.29,y,.56);O(e,'#3b2d4d',0,0,.025,.55,.57,.13);Ring(e,'#f6bb40',0,0,.113,.245,.042);
   O(e,'#15263b',0,0,.091,.45,.47,.09);O(e,'#38bde0',.018,-.027,.143,.31,.36,.035,true);
   O(e,'#13223a',.032,-.006,.164,.205,.30,.027);O(e,'#fffef4',-.047,.082,.183,.105,.114,.021,true);
   O(b,'#fff0c9',s*.34,1.15,.41,.52,.29,.29).rotation.z=s*.28;
   const a=o.arms?.[s===-1?0:1];if(a){O(a,'#19375e',s*.13,-.21,.10,.42,.47,.39);O(a,'#f5dfb8',s*.22,-.43,.23,.28,.26,.25);}
  }
  J(h,'#ffd16b',0,.45,.49,.19,.25,.14);J(b,'#52e2dd',0,1.10,.55,.26,.29,.16);
  O(h,'#7c3943',0,-.208,.597,.16,.17,.085);O(h,'#f39c9d',0,-.249,.644,.078,.055,.04);
  h.scale.multiplyScalar(1.065);
  const g=o.gun;Ring(g,'#e9b645',0,.03,.53,.245,.045);J(g,'#52ccdf',0,.03,.58,.30,.38,.13,true);
 }
 function protein(o){
  const h=o.head,b=o.body,g=o.gun;
  // Stronger arched brows, puffy blush and smile on the curving cream jar.
  for(const s of [-1,1]){
   const brow=B(h,'#19203b',s*.27,.337,.685,.35,.109,.11);brow.rotation.z=s*.30;
   O(h,'#f9a5a2',s*.45,-.025,.59,.14,.076,.035);
   const a=o.arms?.[s===-1?0:1];if(a){O(a,'#192543',s*.18,-.39,.18,.51,.42,.5);for(let j=0;j<3;j++)O(a,'#fff0d7',s*.18+(j-1)*.108,-.44,.39,.112,.16,.095);}
  }
  trace(h,'#292338','39-mouth',[[-.14,-.04,.686],[-.07,-.115,.69],[.025,-.135,.693],[.15,-.08,.686]],.024);
  // Raised embossed green label graphic plus ribbed dark screw lid.
  for(let s of [-1,1])for(let j=0;j<2;j++){const z=.665-.025*j,m=B(h,'#20d8a5',s*(.29+j*.10),-.54,z,.057,.21,.043);m.rotation.z=-s*.26;}
  const lid=h.children.find(m=>m.isGroup&&m.children.some(k=>k.isMesh&&k.geometry?.getAttribute('position')));if(lid)for(let j=0;j<12;j++){const q=j*Math.PI/6;O(lid,j%3?'#344260':'#35dba2',Math.sin(q)*.704,.815,Math.cos(q)*.676,.061,.21,.063);}
  // Distinct green measuring spoon mould, broad bowl and cream powder mound.
  clean(g);const scoop=group(g);rod(scoop,'#1caf8a',[0,-.24,.061],[.29,.638,.081],.125);
  O(scoop,'#13755f',.29,.647,.08,.49,.30,.45);C(scoop,'#46d3a4',.29,.742,.08,.50,.11,.50);O(scoop,'#fff4d7',.29,.824,.08,.44,.20,.44);
 }
 const edits={30:tatui,31:lumina,32:coral,33:prisma,34:shv,37:coletor,38:iris,39:protein};
 function apply(rig,id,skin=0,matchStyle=false,evolved=false){
  if(skin!==0||evolved||!ids.has(id)||!rig?.head||!rig?.gun||rig.portrait800D)return rig;
  edits[id](rig);rig.portrait800D=id;return rig;
 }
 return {apply};
})();
