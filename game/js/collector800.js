'use strict';
// Hand-authored collector costumes. The common Relicário intentionally keeps
// its modest original appearance; the upper tiers transform garment, helmet,
// equipment and silhouette. Every attachment follows a moving 3D joint.
const collector800=(()=>{
 const sphere=(g,c,x,y,z,w,h=w,d=w,flat=false)=>shape(g,'orb',c,x,y,z,w,h,d,flat);
 const box=(g,c,x,y,z,w,h,d,flat=false)=>{const m=shape(g,'box',c,x,y,z,w,h,d,flat);m.geometry=round61();return m};
 const cyl=(g,c,x,y,z,w,h,d=w,flat=false)=>shape(g,'cyl',c,x,y,z,w,h,d,flat);
 const gem=(g,c,x,y,z,w,h=w,d=w,flat=false)=>shape(g,'gem',c,x,y,z,w,h,d,flat);
 const rod=(g,c,a,b,w)=>{const d=new T.Vector3(...b).sub(new T.Vector3(...a)),m=cyl(g,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,d.length(),w);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m;};
 const torus=(g,c,x,y,z,r,t,flat=false)=>{const key='collector800/ring/'+r+'/'+t;const m=shape(g,'orb',c,x,y,z,1,1,1,flat);m.geometry=geometries[key]??=new T.TorusGeometry(r,t,8,30);return m};
 const shell=(g,c,key,points,depth=.12)=>{let geo=geometries[key];if(!geo){const s=new T.Shape();s.moveTo(...points[0]);for(let i=1;i<points.length;i++)s.lineTo(...points[i]);s.closePath();geo=new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSegments:2,bevelSize:.036,bevelThickness:.025,curveSegments:4});geometries[key]=geo;}const m=shape(g,'box',c,0,0,-depth/2,1,1,1);m.geometry=geo;return m;};
 function clean(rig){const keep=new Set([rig.head,rig.gun,...(rig.arms||[])]);const holds=o=>[...keep].some(k=>{for(let v=k;v;v=v.parent)if(v===o)return true;return false;});for(const o of [...rig.body.children])if(!holds(o))o.visible=false;for(const o of [...rig.head.children])if(o.isMesh&&o.position.y>.36&&o.position.z<.45)o.visible=false;for(const o of [...rig.gun.children])o.visible=false;}
 function curvedFin(g,c,side,kind){const key='col800/curvedFin/'+side+'/'+kind;let geo=geometries[key];if(!geo){const z=new T.Shape();z.moveTo(0,-.24);z.bezierCurveTo(side*.11,-.20,side*.30,-.13,side*.45,.19);z.bezierCurveTo(side*.52,.31,side*.48,.43,side*.38,.38);z.bezierCurveTo(side*.20,.30,side*.10,.24,0,.20);z.closePath();geo=new T.ExtrudeGeometry(z,{depth:.15,bevelEnabled:true,bevelSize:.065,bevelThickness:.035,bevelSegments:3,curveSegments:13});geometries[key]=geo;}const n=shape(g,'box',c,0,0,-.08,1,1,1);n.geometry=geo;return n;}
 function replaceHead(rig){for(const n of [...rig.head.children])n.visible=false;}
 function replaceLimbs(rig){for(const limb of [...(rig.arms||[]),...(rig.legs||[])])if(limb?.children)for(const n of [...limb.children]){if(n.name?.startsWith('motion800:'))continue;if(n.isMesh)n.visible=false;}}
 function beastMask(g,c,edge,face,eye,kind){
  // Expressive organic alternate face, with shallow inset eyes and soft cheek
  // volumes, not a blank black helmet. Helm/costume separate from facial skin.
  const aquatic=kind==='abyss',skin=aquatic?'#61c9bb':'#d1a7cd',shade=aquatic?'#3c9290':'#9b729d',light=aquatic?'#a4f0d4':'#f0cade',iris=aquatic?'#136b82':'#8246a2',ink='#251e31',white='#fff8ec';
  sphere(g,shade,0,.02,-.025,1.36,1.08,1.05);sphere(g,skin,0,.045,.035,1.34,1.08,1.06);
  // Cheek contours form part of the skin; no isolated bulging eyeballs.
  sphere(g,skin,0,-.235,.25,.98,.40,.84);sphere(g,skin,0,-.035,.49,.59,.52,.36);
  sphere(g,shade,0,-.02,.65,.28,.20,.16);sphere(g,light,-.045,.018,.71,.12,.07,.045);sphere(g,ink,.05,-.05,.735,.05,.04,.03);
  for(const side of [-1,1]){
   const ear=group(g,side*.58,.10,-.03);ear.rotation.z=-side*.2;curvedFin(ear,skin,side,kind);const inner=sphere(ear,aquatic?'#52a7b4':'#bd82b2',side*.20,.13,.085,.23,.17,.08);inner.rotation.z=side*.28;
   sphere(g,skin,side*.35,-.08,.39,.43,.34,.33);sphere(g,light,side*.405,-.04,.525,.19,.11,.063);
   const sock=sphere(g,shade,side*.29,.20,.495,.405,.34,.094);sock.rotation.z=-side*.10;
   const eyeShell=sphere(g,white,side*.29,.205,.535,.348,.290,.052);eyeShell.rotation.z=-side*.10;
   sphere(g,iris,side*.29+.019,.21,.562,.185,.233,.037);sphere(g,ink,side*.29+.025,.208,.586,.090,.166,.026);sphere(g,white,side*.29-.023,.257,.60,.057,.061,.019,true);
   const brow=sphere(g,shade,side*.29,.388,.48,.40,.105,.11);brow.rotation.z=-side*.20;
   const fang=shape(g,'cone',white,side*.20,-.245,.596,.105,.225,.13);fang.rotation.z=-side*.21;
   if(aquatic){for(let i=0;i<3;i++){const line=sphere(g,'#2e8b8a',side*.42,-.015-i*.064,.50,.12,.032,.035);line.rotation.z=-side*.27;}}
  }
  sphere(g,ink,0,-.287,.56,.49,.131,.08);sphere(g,skin,0,-.344,.563,.40,.077,.07);sphere(g,'#f2b7a3',0,-.30,.605,.15,.052,.035);
  if(!aquatic){const ring=torus(g,edge,-.28,.21,.61,.22,.027);ring.scale.y=.88;rod(g,edge,[-.46,.09,.60],[-.50,-.17,.51],.025);}
  return g;
 }
 function sentinela(rig){
  clean(rig);replaceHead(rig);replaceLimbs(rig);const {body,head,gun,arms,legs}=rig,navy='#182e45',teal='#176b80',bright='#39b8bb',shellCol='#a4f2e2',metal='#e0c081',ink='#0a253b',electric='#6dfcfa';
  // Diver's armor; overlapping plate segments and shaped fins, not an old recolor.
  sphere(body,navy,0,.79,0,1.21,1.21,.95);sphere(body,teal,0,.93,.03,1.22,.91,.98);
  for(let i=0;i<3;i++){const q=box(body,i===0?bright:teal,0,.73+i*.18,.48,1.03-i*.07,.18,.135);q.rotation.x=.11;}
  torus(body,metal,0,1.02,.58,.23,.048);sphere(body,electric,0,1.02,.61,.36,.36,.12,true);
  box(body,navy,0,.43,.03,1.16,.19,.94);box(body,metal,0,.43,.49,.27,.23,.12);
  for(const side of [-1,1]){
    const armor=group(body,side*.60,1.15,.02);armor.rotation.z=-side*.2;sphere(armor,navy,0,0,0,.65,.44,.65);sphere(armor,bright,0,.06,.06,.62,.33,.60);gem(armor,shellCol,side*.09,.10,.20,.25,.25,.15);
    const arm=arms[side===-1?0:1];if(arm){box(arm,navy,side*.16,-.30,.03,.39,.35,.43);box(arm,bright,side*.17,-.29,.235,.35,.24,.12);sphere(arm,electric,side*.17,-.29,.31,.15,.15,.06,true);}
    const leg=legs?.[side===-1?0:1];if(leg){box(leg,teal,0,-.18,.02,.44,.32,.49);box(leg,navy,0,-.31,.15,.55,.22,.74);box(leg,bright,0,-.34,.47,.56,.12,.58);for(let i=-1;i<=1;i++)box(leg,shellCol,i*.15,-.285,.58,.08,.07,.25);}
    // A finned helmet with face open so the tusks and ears still identify Coletor.
    const fin=group(head,side*.48,.32,-.38);fin.rotation.y=side*.25;curvedFin(fin,teal,side,'helmet');rod(fin,bright,[.02,-.10,.10],[side*.24,.18,.10],.065);
    const pack=group(body,side*.35,.91,-.49);cyl(pack,navy,0,0,0,.41,1.04,.41);cyl(pack,bright,0,0,.01,.37,.86,.37);cyl(pack,metal,0,.41,0,.42,.11,.42);torus(pack,navy,0,.19,.16,.14,.035);
    rod(body,metal,[side*.35,1.38,-.44],[side*.51,1.40,.08],.105);rod(body,teal,[side*.51,1.40,.08],[side*.62,1.17,.26],.10);
  }
  beastMask(head,teal,metal,ink,electric,'abyss');
  sphere(head,navy,0,.39,-.28,1.20,.59,.86);sphere(head,teal,0,.431,-.28,1.14,.52,.81);for(const side of [-1,1]){const visor=group(head,side*.26,.48,.41);visor.rotation.z=side*.14;torus(visor,metal,0,0,0,.18,.047);sphere(visor,bright,0,0,.03,.31,.31,.075);sphere(visor,'#b7fff2',-.035,.055,.076,.095,.09,.019,true);}
  const dorsal=group(head,0,.48,-.30);for(let i=0;i<4;i++){const n=group(dorsal,0,i*.022,-i*.115);const fin=sphere(n,i%2?'#7ae5dd':bright,0,.12,-.025,.24,.45-i*.05,.23);fin.rotation.x=-.42-i*.09;}
  const stalk=group(head,.11,.48,.12);rod(stalk,bright,[0,0,0],[.03,.22,.06],.10);sphere(stalk,'#c3ffed',.05,.24,.085,.19,.19,.18,true);
  for(const side of [-1,1]){const arm=arms[side===-1?0:1];if(arm){sphere(arm,navy,side*.12,-.22,.05,.42,.52,.43);sphere(arm,bright,side*.20,-.43,.16,.47,.35,.48);for(let i=0;i<3;i++){const claw=shape(arm,'cone',metal,side*.20+(i-1)*.11,-.54,.34,.10,.20,.13);claw.rotation.x=-.45;}}}

  // Pressure vessel holds a luminous animated jellyfish; the cage is part of the hand-held weapon.
  const vessel=group(gun,.12,.02,.40);vessel.rotation.z=-.11;cyl(vessel,navy,0,-.25,0,.77,.23,.77);cyl(vessel,metal,0,-.12,0,.70,.11,.70);torus(vessel,metal,0,.28,0,.33,.065).rotation.x=Math.PI/2;
  for(let i=0;i<4;i++){const a=i*Math.PI/2;rod(vessel,bright,[Math.cos(a)*.33,-.10,Math.sin(a)*.33],[Math.cos(a)*.34,.33,Math.sin(a)*.34],.08);}
  sphere(vessel,electric,0,.10,0,.59,.65,.59,true).material= (materials.collector800Glass??=new T.MeshStandardMaterial({color:electric,transparent:true,opacity:.19,depthWrite:false,emissive:electric,emissiveIntensity:.25,roughness:.25}));
  const jelly=group(vessel,0,.12,0);sphere(jelly,electric,0,.10,0,.41,.25,.41,true);sphere(jelly,'#e0ffff',-.07,.16,.12,.12,.08,.06,true);for(let i=0;i<5;i++){const a=i*Math.PI*2/5;const t=group(jelly,Math.cos(a)*.13,.015,Math.sin(a)*.13);rod(t,'#50e6e7',[0,0,0],[.055,-.19,.035],.047);sphere(t,electric,.055,-.19,.035,.08,.091,.08,true);}
  box(vessel,navy,0,.44,0,.56,.16,.59);torus(vessel,metal,0,.58,0,.15,.04);rig.skinMotion800=(t,p)=>{stalk.rotation.z=.14*Math.sin(t*2.5);dorsal.rotation.x=.1*Math.sin(t*3);jelly.position.y=.12+Math.sin(t*3)*.065;jelly.rotation.y=t*.7;for(let i=2;i<jelly.children.length;i++)jelly.children[i].rotation.z=Math.sin(t*4+i)*.22;};rig.skinDesign800='Sentinela Abissal • cápsula de medusa';
 }
 function arquivista(rig){
  clean(rig);replaceHead(rig);replaceLimbs(rig);const {body,head,gun,arms,legs}=rig,ink='#26163e',purple='#48276f',velvet='#8138ac',gold='#ffd15f',paper='#fff0bf',spirit='#8afcf0',shadow='#311847';
  // A supernatural librarian-king: folded floor-length robe with gold front
  // lapels, crown of open scrolls, and a levitating book secured in a relic clasp.
  sphere(body,ink,0,.78,-.02,1.34,1.28,1.02);sphere(body,purple,0,.93,.04,1.18,.97,1.00);const skirts=group(body,0,.58,.02);for(let i=0;i<9;i++){let a=i*Math.PI*2/9,pan=group(skirts,Math.cos(a)*.46,-.13,Math.sin(a)*.34);pan.rotation.y=-a+Math.PI/2;sphere(pan,i%2?velvet:purple,0,-.12,0,.36,.64,.25);sphere(pan,gold,0,-.35,.04,.35,.065,.23);}
  const cape=group(body,0,1.30,-.32);for(const side of [-1,1]){
    const panel=group(cape,side*.20,0,0);panel.rotation.y=side*.12;const v=shell(panel,velvet,'archive800/cape'+side,[[0,0],[side*.43,-.04],[side*.65,-.54],[side*.78,-1.05],[side*.52,-1.14],[side*.36,-.83],[side*.19,-1.07],[0,-.93]],.11);rod(panel,gold,[side*.43,-.04,.08],[side*.76,-1.04,.08],.062);panel.name='archive-cape-'+side;
    const lapel=group(body,side*.34,1.22,.40);lapel.rotation.z=side*.38;box(lapel,shadow,0,-.23,0,.32,.64,.14);box(lapel,gold,side*.10,-.22,.09,.065,.60,.07);gem(lapel,spirit,0,.04,.12,.19,.21,.12,true);
    const cuff=arms[side===-1?0:1];if(cuff){box(cuff,purple,side*.14,-.24,0,.44,.46,.45);torus(cuff,gold,side*.19,-.38,.12,.22,.045).rotation.x=Math.PI/2;gem(cuff,spirit,side*.23,-.20,.25,.20,.28,.10,true);}
    const boot=legs?.[side===-1?0:1];if(boot){sphere(boot,ink,0,-.23,.09,.59,.43,.69);box(boot,gold,0,-.31,.27,.56,.10,.42);gem(boot,spirit,0,-.12,.39,.12,.14,.08,true);}
  }
  const belt=box(body,ink,0,.47,.05,1.26,.23,.95);torus(body,gold,0,.49,.55,.19,.05);gem(body,spirit,0,.49,.59,.25,.27,.14,true);
  const collar=group(body,0,1.39,-.04);sphere(collar,ink,0,.045,-.05,1.32,.26,.89);sphere(collar,gold,0,.09,.01,1.34,.13,.90);
  // Spectral page spirit, no exposed original face: hood wraps a new stylized mask.
  beastMask(head,purple,gold,ink,spirit,'archive');
  const hood=group(head,0,.10,-.02);
  sphere(hood,velvet,0,.16,-.33,1.47,1.27,.97);
  const hoodShape=(inner=false)=>{const q=inner?new T.Path():new T.Shape();if(inner){q.moveTo(0,.54);q.bezierCurveTo(.39,.50,.67,.26,.68,-.05);q.bezierCurveTo(.68,-.40,.40,-.55,0,-.54);q.bezierCurveTo(-.40,-.55,-.68,-.40,-.68,-.05);q.bezierCurveTo(-.67,.26,-.39,.50,0,.54);}else{q.moveTo(-.11,.95);q.bezierCurveTo(.04,1.02,.30,.79,.58,.64);q.bezierCurveTo(.86,.47,.83,.14,.80,-.10);q.bezierCurveTo(.78,-.52,.44,-.65,0,-.66);q.bezierCurveTo(-.46,-.65,-.82,-.52,-.80,-.10);q.bezierCurveTo(-.78,.39,-.55,.64,-.30,.82);q.bezierCurveTo(-.26,.92,-.18,.95,-.11,.95);}q.closePath();return q;};
  let hgeo=geometries.archive800hood;if(!hgeo){const q=hoodShape();q.holes.push(hoodShape(true));hgeo=new T.ExtrudeGeometry(q,{depth:.25,bevelEnabled:true,bevelSize:.045,bevelThickness:.045,bevelSegments:3,curveSegments:16});geometries.archive800hood=hgeo;}
  const hm=shape(hood,'box',purple,0,.015,.16,1,1,1);hm.geometry=hgeo;
  let rim=geometries.archive800rim;if(!rim){const pts=hoodShape(true).getPoints(56).map(p=>new T.Vector3(p.x,p.y,.42));rim=new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),56,.035,8,true);geometries.archive800rim=rim;}
  const hem=shape(hood,'box',gold,0,.015,.16,1,1,1);hem.geometry=rim;
  const peak=group(hood,-.11,.84,.13);gem(peak,spirit,0,.03,.25,.20,.26,.15,true);

  for(const side of [-1,1]){const arm=arms[side===-1?0:1];if(arm){sphere(arm,purple,side*.14,-.20,.02,.47,.64,.50);sphere(arm,gold,side*.21,-.39,.12,.46,.22,.45);sphere(arm,ink,side*.23,-.49,.20,.43,.36,.45);for(let i=0;i<3;i++)gem(arm,spirit,side*.23+(i-1)*.105,-.52,.38,.095,.165,.11,true);}}
  // Angular scholar mask wraps cheeks but leaves the recognisable nose/tusks.
  for(const side of [-1,1]){const g=group(head,side*.48,.16,.52);g.rotation.y=side*.32;sphere(g,gold,side*.08,.24,-.02,.15,.39,.13).rotation.z=side*.28;gem(g,spirit,side*.12,.20,.045,.08,.14,.05,true);}
  // Gold filigree on the fabric and lapels, turquoise embroidered stars.
  for(const side of [-1,1]){
   for(let j=0;j<3;j++){const q=gem(body,j===1?spirit:gold,side*(.36+j*.033),1.02-j*.13,.53,.10,.15,.055,j===1);q.rotation.z=side*.32;}
   const hemline=group(hood,side*.46,.50,.28);for(let j=0;j<3;j++){const q=gem(hemline,j===1?spirit:gold,side*j*.075,-j*.098,.14+(j*.012),.105,.16,.045,j===1);q.rotation.z=side*.36;}
   const scroll=group(cape,side*.57,-.40,-.08);scroll.rotation.z=side*.35;cyl(scroll,paper,0,0,0,.21,.45,.21);cyl(scroll,gold,0,.235,0,.25,.085,.25);cyl(scroll,gold,0,-.235,0,.25,.085,.25);box(scroll,velvet,0,0,.10,.16,.10,.04);
  }
  const crown=group(hood,0,.46,-.38);sphere(crown,purple,0,.02,-.02,.85,.17,.61);torus(crown,gold,0,.12,.09,.17,.038);gem(crown,spirit,0,.12,.11,.14,.18,.10,true);

  // Unique two-panel arcane book lantern, with luminous spine and turning pages.
  const reliquary=group(gun,.12,-.03,.40);reliquary.rotation.z=-.18;
  box(reliquary,shadow,0,-.27,0,.82,.17,.62);box(reliquary,gold,0,-.18,0,.76,.13,.59);box(reliquary,ink,0,.02,-.06,.71,.48,.19);rod(reliquary,gold,[-.36,-.14,.23],[-.36,.42,.23],.065);rod(reliquary,gold,[.36,-.14,.23],[.36,.42,.23],.065);
  const book=group(reliquary,0,.20,.16);book.rotation.x=.16;const pages=[];
  for(const side of [-1,1]){const leaf=group(book,0,0,0);leaf.rotation.y=side*.35;box(leaf,gold,side*.20,0,0,.40,.52,.09);box(leaf,paper,side*.19,0,.06,.34,.46,.05);for(let j=0;j<4;j++)box(leaf,velvet,side*.19,.15-j*.09,.10,.24,.026,.03);pages.push(leaf);}
  const pagesGlow=group(book,0,.29,.13);const letters=[];for(let j=0;j<4;j++){const letter=group(pagesGlow,0,0,0);const a=j*Math.PI/2;torus(letter,j%2?gold:spirit,0,0,0,.066,.012,true);gem(letter,spirit,0,0,.018,.055,.092,.033,true);letters.push(letter);}const rune=group(book,0,.30,.08);torus(rune,spirit,0,.02,0,.17,.031,true);gem(rune,spirit,0,.02,.022,.18,.24,.10,true);const hinge=torus(reliquary,gold,0,.46,.0,.16,.05);rig.skinMotion800=(t,p)=>{peak.rotation.y=.12*Math.sin(t*2);crown.rotation.z=.05*Math.sin(t*2.4);letters.forEach((q,i)=>{const a=t*1.7+i*Math.PI/2;q.position.set(Math.cos(a)*.27,.20+.08*Math.sin(a*2),Math.sin(a)*.14);q.rotation.y=-a;});rune.rotation.y=t*1.3;rune.position.y=.31+.055*Math.sin(t*2.5);pages.forEach((x,i)=>x.rotation.y=(i?1:-1)*(.35+.13*Math.sin(t*3+i)));cape.children.filter(x=>x.name.startsWith('archive-cape')).forEach((x,i)=>x.rotation.x=.05+.12*Math.sin(t*2+i)+(p?.walk?.19:0));};rig.skinDesign800='Arquivista Supremo • grimório vivo e manto real';
 }
 function apply(rig,id,skin){if(id!==37||!skin||skin===1)return rig;if(skin===2)sentinela(rig);else if(skin===3)arquivista(rig);return rig;}
 return {apply};
})();
