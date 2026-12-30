'use strict';
// AIRA 8.0.3. Fifteen native-rig costumes for CD, Zíper, SHV.
// This module only refines the existing skins and attaches real apparel.
// It never replaces skeleton, body, hitboxes, powers, prices or portrait files.
const skin803Tech=(()=>{
 const ids=new Set([24,27,34]),ink='#141625',cream='#fff2dc',tau=2*Math.PI,cache=new Map();
 const O=(g,c,x,y,z,w,h=w,d=w,glow=false)=>{let m=shape(g,'orb',c,x,y,z,w,h,d,glow);m.geometry=geometries.skin803Smooth??=new T.SphereGeometry(.5,24,16);return m;};
 const B=(g,c,x,y,z,w,h,d,glow=false)=>{const m=shape(g,'box',c,x,y,z,w,h,d,glow);m.geometry=round61();return m;};
 const G=(g,c,x,y,z,w,h=w,d=w,glow=false)=>shape(g,'gem',c,x,y,z,w,h,d,glow);
 const geo=(key,fn)=>{if(!cache.has(key))cache.set(key,fn());return cache.get(key);};
 function mesh(g,key,make,c,x=0,y=0,z=0,w=1,h=1,d=1,glow=false){const m=shape(g,'orb',c,x,y,z,w,h,d,glow);m.geometry=geo(key,make);m.userData.skin803TechPart=true;return m;}
 function line(g,c,key,pts,r=.025,glow=false){return mesh(g,'line/'+key,()=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),Math.max(10,pts.length*3),r,8,false),c,0,0,0,1,1,1,glow);}
 function ellipse(g,c,key,rx,ry,z,r=.025,glow=false,start=0,end=tau,y=0){return line(g,c,key,Array.from({length:33},(_,i)=>{const a=start+(end-start)*i/32;return [Math.cos(a)*rx,y+Math.sin(a)*ry,z];}),r,glow);}
 function plate(g,c,key,pts,x=0,y=0,z=0,depth=.08,bevel=.025,glow=false){return mesh(g,'plate/'+key,()=>{const s=new T.Shape();s.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)s.lineTo(...pts[i]);s.closePath();const q=new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2,curveSegments:8});q.translate(0,0,-depth/2);return q},c,x,y,z,1,1,1,glow);}
 function star(g,c,key,x,y,z,r=.09,glow=false,n=4){const pts=Array.from({length:n*2},(_,j)=>{const a=Math.PI*j/n+Math.PI/2,k=j%2?.38:1;return [Math.cos(a)*r*k,Math.sin(a)*r*k];});return plate(g,c,'star/'+key,pts,x,y,z,.012,.004,glow);}
 function hideRange(h,from,to){const list=h.children.slice();for(let i=from;i<=to;i++)if(list[i]?.isMesh)list[i].visible=false;}
 const S=(x,p)=>Math.sign(x)*Math.pow(Math.abs(x),p);
 // Rounded real housing, rounded CRT corner profile (not a plane or generic
 // cube). Front reaches the original screen bezel; back tapers into casing.
 function roundedCRT(){
  const v=[],ix=[],N=40,rows=[[-.51,.10],[-.48,.42],[-.41,.73],[-.31,.92],[-.12,1],[.18,1],[.34,.96],[.45,.84],[.49,.66],[.50,.10]];
  for(const [z,k] of rows)for(let i=0;i<=N;i++){const a=i*tau/N;v.push(.5*k*S(Math.cos(a),.52),.5*k*S(Math.sin(a),.52),z);}
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<N;i++){const n=j*(N+1)+i,q=n+N+1;ix.push(n,n+1,q,n+1,q+1,q);}
  const m=new T.BufferGeometry();m.setAttribute('position',new T.Float32BufferAttribute(v,3));m.setIndex(ix);m.computeVertexNormals();m.computeBoundingBox();return m;
 }
 function discVolume(){
  const p=[],ix=[],N=48,rows=[[-.50,.01],[-.48,.48],[-.38,.76],[-.24,.91],[-.07,1],[.10,.99],[.27,.94],[.40,.79],[.48,.52],[.50,.01]];
  for(const [z,k] of rows)for(let j=0;j<=N;j++){const t=j*tau/N;p.push(.5*k*Math.cos(t),.5*k*Math.sin(t),z);}
  for(let i=0;i<rows.length-1;i++)for(let j=0;j<N;j++){const n=i*(N+1)+j,q=n+N+1;ix.push(n,n+1,q,n+1,q+1,q);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g;
 }
 // Curved textile crown around actual head; open center allows ears/face,
 // never geometry shaped as a cylinder resting on a second head.
 function clothShell(name,g,c,rows,rx,ry,rz,y=0,z=0){
  return mesh(g,'cloth/'+name,()=>{const p=[],ix=[],N=32,rowsN=rows.length;
   for(let layer=0;layer<2;layer++)for(const [h,r,open,shift=0] of rows)for(let j=0;j<=N;j++){const a=open+(tau-2*open)*j/N,k=layer?Math.max(.01,r-.055):r;p.push(Math.sin(a)*k,h,Math.cos(a)*k+shift);}
   const stride=N+1,block=rowsN*stride;
   for(let l=0;l<2;l++)for(let i=0;i<rowsN-1;i++)for(let j=0;j<N;j++){const a=l*block+i*stride+j,b=a+stride;if(l)ix.push(a,b,a+1,b,b+1,a+1);else ix.push(a,a+1,b,a+1,b+1,b);}
   for(let i=0;i<rowsN-1;i++)for(const j of [0,N]){const a=i*stride+j,b=a+stride;ix.push(a,b,a+block,b,b+block,a+block);}
   for(const r of [0,rowsN-1])for(let j=0;j<N;j++){const a=r*stride+j;ix.push(a,a+1,a+block,a+1,a+1+block,a+block);}
   const m=new T.BufferGeometry();m.setAttribute('position',new T.Float32BufferAttribute(p,3));m.setIndex(ix);m.computeVertexNormals();return m;},c,0,y,z,rx,ry,rz);
 }
 const inks=new Map();
 function paint(o,c){if(!o?.isMesh||!o.material?.color)return;const isGlow=!!o.material.isMeshBasicMaterial,key=c+'/'+isGlow;if(!inks.has(key))inks.set(key,isGlow?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.62}));o.material=inks.get(key);}
 function cdSuit(r,skin){
  const b=r.body,skinpal=[null,['#254532','#68a54a','#cefa66','#294238'],['#4e286d','#a84d9b','#ffd585','#2c2448'],['#233c69','#426fa8','#8debfa','#16283e'],['#352353','#6350ba','#ffd897','#30244f'],['#b79062','#d6b98b','#fff0ca','#6d503c']][skin];
  const [body,arm,palm,boot]=skinpal;
  // These are the native articulated arms/boots, not additional limbs.
  for(const g of r.arms||[])g.traverse(q=>{if(q.isMesh&&q.visible&&q.material?.color){const c=q.material.color.getHexString();if(c==='367bd1'||c==='5b4934')paint(q,arm);else if(c==='ffdf72'||c==='fff1cc')paint(q,palm);}});
  for(const g of r.legs||[])g.traverse(q=>{if(q.isMesh&&q.visible&&q.material?.color)paint(q,boot);});
  const torso=b.children.find(q=>q.isMesh&&q.position.y===.57&&Math.abs(q.position.x)<.001);
  if(torso)paint(torso,body);
  // One coherent chest shell, mounted flush onto the native rounded torso.
  if(skin===1){
   O(b,'#172c28',0,.66,.34,.68,.65,.16);
   for(const s of [-1,1]){line(b,'#9bff66','cd1-suit-board'+s,[[s*.26,.89,.40],[s*.15,.80,.445],[s*.15,.63,.455],[s*.26,.53,.40]],.020,true);O(b,'#d9ff87',s*.26,.53,.425,.07,.07,.032,true);}
   O(b,'#9dff51',0,.66,.435,.26,.25,.079,true);O(b,'#456e3a',0,.66,.488,.14,.13,.026);
  }else if(skin===2){
   O(b,'#c65a9b',0,.65,.34,.73,.64,.176);O(b,'#522b75',0,.64,.424,.65,.55,.105);
   // D-pad and paired buttons on actual gamepad-like chest.
   B(b,'#201d37',-.18,.64,.485,.22,.075,.055);B(b,'#201d37',-.18,.64,.486,.075,.22,.055);
   for(const [j,c] of ['#ffd665','#55e8ed','#ff7eaa','#9df0a0'].entries()){const t=j*Math.PI/2;O(b,c,.16+.105*Math.cos(t),.64+.105*Math.sin(t),.491,.095,.095,.057,true);}
   B(b,'#ffe1a7',0,.47,.455,.16,.048,.046);
  }else if(skin===3){
   plate(b,'#416b9f','cd3-chest-armor',[[-.31,.18],[-.21,.29],[.21,.29],[.31,.18],[.26,-.18],[0,-.31],[-.26,-.18]],0,.65,.355,.085,.040);
   O(b,'#12293d',0,.65,.437,.37,.34,.09);O(b,'#6eeaff',0,.65,.486,.24,.23,.069,true);
   for(const s of [-1,1])for(let j=0;j<2;j++)B(b,'#b6f2fa',s*.24,.79-j*.10,.443,.11,.055,.045,true);
  }else if(skin===4){
   O(b,'#281d48',0,.65,.34,.69,.68,.17);
   star(b,'#ffe59b','cd4-heart-star',0,.68,.441,.13,true,5);
   for(const s of [-1,1]){
    const coords=[[s*.09,.85,.43],[s*.25,.76,.43],[s*.22,.56,.435]];
    line(b,'#b7a0ff','cd4-constellation'+s,coords,.014,true);
    for(let j=0;j<coords.length;j++)O(b,'#e1d2ff',...coords[j],.055,.055,.036,true);
   }
  }else{
   // Folded cardstock jacket, visible ink fold lines and torn paper corners.
   const pp=[[-.32,.20],[-.20,.30],[.20,.30],[.32,.20],[.28,-.22],[0,-.31],[-.28,-.22]];
   plate(b,'#eedbb1','cd5-folded-jacket',pp,0,.65,.35,.06,.018);
   plate(b,'#d1ad78','cd5-lapel',[[0,.28],[-.22,.18],[-.10,-.05],[0,-.27]],0,.65,.415,.022,.008);
   line(b,'#8b694c','cd5-paper-crease',[[0,.90,.445],[.10,.77,.442],[0,.58,.444],[-.10,.46,.42]],.015);
   for(const s of [-1,1])for(let j=0;j<3;j++)line(b,'#ab8358','cd5-paper-scratch'+s+j,[[s*.18,.66-j*.10,.43],[s*.25,.69-j*.10,.423]],.010);
   star(b,'#624734','cd5-paper-stamp',0,.58,.452,.095,false,4);
  }
 }
 function cd(r,skin,evo){
  const h=r.head,b=r.body,part=h.children.slice();
  // Tailor60 added a second pair of static orange fists; the actual blue
  // articulated arms already own gold palms. Retire only that baked overlay.
  for(const q of b.children)if(q.isMesh&&q.geometry?.type==='BufferGeometry'&&q.material?.vertexColors&&q.position.lengthSq()<1e-9)q.visible=false;
  for(const q of part)if(q.isMesh&&q.geometry?.type==='BufferGeometry'&&q.material?.vertexColors&&q.position.lengthSq()<1e-9)q.visible=false;
  if(part[0]?.isMesh)part[0].visible=false; // retire the rectangular rear slab
  if(part[1]?.isMesh)part[1].geometry=geo('CD-disc-volume',discVolume);
  if(part[15]?.isMesh)part[15].visible=false; // unrelated little top knob
  if(skin<=2)hideRange(h,21,26);else if(skin<=4)hideRange(h,21,28);
  const palette=[null,['#438c3f','#bcff65','#182d37','#60fff1'],['#922b80','#ff89d4','#2d245b','#ffdc83'],['#235b9c','#8eefff','#1c2d4d','#abffff'],['#4c43aa','#beadff','#281b55','#ffdd93'],['#96714b','#e8d3a5','#4f3a31','#fff1cc']][skin];
  const [shade,light,dark,accent]=palette;cdSuit(r,skin);
  // Continuous rim bonded to the rounded disk, actual low-relief face.
  ellipse(h,shade,'cd-edge-'+skin,.90,.72,.065,.057);
  ellipse(h,light,'cd-front-'+skin,.82,.64,.315,.032,skin===3);
  const back=group(h,0,0,-.391);O(back,shade,0,0,-.02,1.08,.87,.11);ellipse(back,dark,'cd-back-outer-'+skin,.61,.49,-.012,.027);
  ellipse(back,light,'cd-back-media-'+skin,.48,.39,-.07,.024,skin===4);
  O(back,dark,0,0,-.077,.24,.20,.073);O(back,accent,0,0,-.12,.13,.12,.031,skin===4);
  if(skin===1){
   // Glitch circuit traces wrap the edge of head and chest, with lively pixels.
   for(const s of [-1,1]){line(h,light,'cd1-trace-'+s,[[s*.66,.48,.30],[s*.73,.33,.40],[s*.84,.20,.32],[s*.87,-.04,.24]],.025,true);B(h,accent,s*.69,.35,.405,.12,.065,.035,true);line(b,light,'cd1-chest-'+s,[[s*.13,.90,.31],[s*.24,.76,.38],[s*.29,.52,.37]],.022,true);}
  }else if(skin===2){
   // Arcade cartridge badge and round molded button wells; no second television.
   for(const s of [-1,1]){O(h,dark,s*.85,0,.19,.22,.24,.16);O(h,accent,s*.86,.02,.278,.125,.132,.058);O(b,shade,s*.24,.62,.35,.20,.20,.10);}
   for(let j=0;j<3;j++)O(b,[light,accent,'#6fe6ef'][j],-.15+j*.15,.79,.416,.10,.10,.053,true);
  }else if(skin===3){
   // Cybernetic framing and integrated vents follow the existing disk casing.
   for(const s of [-1,1]){for(let j=0;j<3;j++)line(h,light,'cd3-vent-'+s+j,[[s*.81,.18-j*.14,-.13],[s*.86,.18-j*.14,.02],[s*.84,.18-j*.14,.18]],.019,true);O(b,shade,s*.27,.84,.35,.27,.24,.13);}
   ellipse(back,light,'cd3-data-ring',.34,.28,-.105,.022,true);
  }else if(skin===4){
   // Cosmic reflective disc, stars engraved on frame and back, no detached
   // ring of crystals or unrelated cylinder on head.
   for(const s of [-1,1]){
    for(let j=0;j<3;j++){const q=(j+.6)*Math.PI/7;star(h,j%2?accent:light,'cd4-rim-'+s+j,s*Math.cos(q)*.87,Math.sin(q)*.69,.355,j===1?.066:.048,true);}
    line(b,light,'cd4-orbit-'+s,[[s*.12,.88,.37],[s*.31,.76,.39],[s*.34,.52,.35],[s*.21,.44,.31]],.025,true);
   }
   star(back,accent,'cd4-back',0,0,-.141,.24,true,5);star(b,light,'cd4-chest',0,.72,.454,.14,true);
   line(h,accent,'cd4-upper-orbit',[[-.36,.60,.351],[-.17,.66,.358],[0,.68,.358],[.17,.66,.358],[.36,.60,.351]],.017,true);
  }else if(skin===5){
   // Card-stock cutout: broad curved paper disc, layered edge and actual
   // creases. Native paper thickness / limb skeleton remain untouched.
   if(part[1]?.isMesh){part[1].geometry=geo('cd-paper-cut',()=>{const pts=Array.from({length:48},(_,j)=>{const a=j*tau/48,r=.50+.003*Math.sin(j*2.4);return [Math.cos(a)*r,Math.sin(a)*r]});const sh=new T.Shape(pts.map(q=>new T.Vector2(...q)));const x=new T.ExtrudeGeometry(sh,{depth:.30,bevelEnabled:true,bevelSize:.017,bevelThickness:.035,bevelSegments:2,steps:1,curveSegments:10});x.center();return x;});}
   // Warm printed lines, paper fold marks and hand-cut tabs bonded to body.
   for(const s of [-1,1]){
    line(h,shade,'cd5-fold-'+s,[[s*.55,.58,.31],[s*.68,.45,.33],[s*.78,.29,.34]],.020);
    line(back,shade,'cd5-backfold-'+s,[[s*.52,-.28,-.10],[0,0,-.14],[s*.44,.31,-.10]],.014);
    line(b,cream,'cd5-bodyfold-'+s,[[s*.15,.91,.37],[s*.30,.72,.33],[s*.32,.50,.28]],.025);
   }
   const fold=plate(back,light,'cd5-kraft-flap',[[0,.32],[.27,.08],[.07,-.13],[-.12,.08]],0,0,-.10,.025,.009);fold.rotation.z=.24;
   star(b,shade,'cd5-symbol',0,.72,.43,.12,false,5);
  }
 }
 function zip(r,skin,evo){
  const h=r.head,b=r.body,gun=r.gun;
  // First 28 direct parts are recognizable native ears, muzzle, eyes, cheek
  // and fringe. Only variant head accessories after them are retired.
  const last=[0,34,34,36,35,34][skin];hideRange(h,28,last);
  const palette=[null,['#23364c','#59e9e9','#e5fffb'],['#5a4784','#8af9e9','#f5dcff'],['#74243b','#ffd571','#fff1bd'],['#a86e47','#f7dba2','#f48e78'],['#25233d','#efc376','#e7e3e2']][skin];
  const [deep,accent,ivory]=palette;
  if(skin===1){
   // Two open luminous lens frames following the native eye pads.
   for(const s of [-1,1]){const g=group(h,s*.27,.14,.57);g.rotation.y=s*.22;
    ellipse(g,deep,'zip-neon-gasket'+s,.25,.29,.022,.048);
    ellipse(g,accent,'zip-neon-frame'+s,.247,.288,.060,.021,true);
    line(h,accent,'zip-neon-temple'+s,[[s*.49,.29,.59],[s*.57,.34,.44],[s*.65,.34,.12]],.032,true);
    line(b,accent,'zip-neon-side'+s,[[s*.36,.95,.35],[s*.39,.71,.39],[s*.33,.50,.30]],.021,true);
   }
   line(h,deep,'zip-neon-bridge',[[-.05,.19,.66],[0,.23,.67],[.05,.19,.66]],.037);
  }else if(skin===2){
   // Aurora embroidery and a continuous ear-open cloth shawl following the
   // back of the rabbit head. No orbiting stones through the ears.
   clothShell('zip-aurora',h,deep,[[-.57,1.00,1.17],[-.24,1.05,1.05],[.22,1.04,1.18],[.64,.84,1.17],[.83,.57,1.36]],.66,.65,.60,.09,-.06);
   for(const s of [-1,1]){line(h,accent,'zip-aurora-rim'+s,[[s*.58,-.23,.21],[s*.64,.03,.26],[s*.64,.28,.25],[s*.54,.49,.23]],.022,true);star(b,ivory,'zip-aurora-chest'+s,s*.28,.76,.46,.09,true);}
   star(b,accent,'zip-aurora-back',0,.48,-.615,.20,true,5);
  }else if(skin===3){
   // Slim engraved coronet at the forehead, genuine solid curved ornament
   // seated between the ears. The rabbit ears remain completely legible.
   const band=[[-.49,-.08],[-.45,.12],[-.35,.21],[-.23,.07],[0,.31],[.23,.07],[.35,.21],[.45,.12],[.49,-.08]].map(([x,y])=>[x*.75,y*.73]);
   plate(h,accent,'zip-imperial-tiara',band,0,.48,.43,.065,.025);
   G(h,'#f44e76',0,.60,.505,.19,.23,.11);
   for(const s of [-1,1])line(h,accent,'zip-imperial-band'+s,[[s*.36,.50,.44],[s*.47,.47,.34],[s*.57,.41,.18]],.028);
   star(b,accent,'zip-imperial-insignia',0,.87,.54,.11,false,5);
  }else if(skin===4){
   // Tailored cloth bonnet wraps cheek sides/back, no straw disk balanced
   // atop another sphere. Open at ears and front face.
   const rows=[[-.49,.98,1.07],[-.23,1.05,1.00],[.23,1.04,1.16],[.67,.81,1.27],[.87,.48,1.55]];
   clothShell('zip-bonnet',h,accent,rows,.68,.65,.64,.08,-.08);
   for(const s of [-1,1]){
     line(h,deep,'zip-bonnet-seam'+s,[[s*.57,-.22,.24],[s*.66,.05,.28],[s*.65,.27,.25],[s*.51,.48,.22]],.023);
     O(b,deep,s*.23,.80,.43,.075,.13,.055);
   }
   const flower=group(h,.47,.47,.36);for(let j=0;j<5;j++){let t=j*tau/5;O(flower,ivory,Math.cos(t)*.09,Math.sin(t)*.09,.025,.15,.13,.10);}O(flower,accent,0,0,.085,.13,.13,.08);
   for(let j=0;j<4;j++)line(b,deep,'zip-bonnet-stitch'+j,[[-.24+j*.14,.55,.55],[-.19+j*.14,.58,.55]],.015);
  }else{
   // Corsária: fitted head scarf, ears over the scarf; stitched eye strap is
   // an intentionally opaque pirate patch, not a mask replacing both eyes.
   clothShell('zip-corsair',h,deep,[[-.39,.94,1.09],[-.07,1.01,1.13],[.34,1.04,1.16],[.72,.89,1.27],[.89,.54,1.47]],.68,.65,.62,.12,-.06);
   const brimPts=[[-.36,0],[-.35,.17],[-.14,.10],[0,.30],[.14,.10],[.35,.17],[.36,0],[0,-.09]];
   plate(h,deep,'zip-corsair-folded-brim',brimPts,0,.51,.39,.10,.025);
   line(h,accent,'zip-corsair-brim-edge',[[-.34,.54,.45],[-.31,.67,.45],[-.13,.60,.45],[0,.79,.46],[.13,.60,.45],[.31,.67,.45],[.34,.54,.45]],.022);
   O(h,deep,-.27,.16,.72,.32,.31,.092);line(h,accent,'zip-corsair-strap',[[-.58,.33,.49],[-.27,.16,.77],[0,.16,.685],[.50,.02,.45]],.022);
   G(h,accent,0,.64,.47,.095,.15,.07);star(b,accent,'zip-corsair-compass',0,.83,.54,.12,false);
  }
 }
 function shv(r,skin,evo){
  const h=r.head,b=r.body,gun=r.gun,old=h.children.slice(),antenna=r.shvAntenna;
  const cols=[null,['#68458b','#ff99dc','#fce59a','#292148'],['#9bc5db','#cff8ff','#f8ffff','#385b7c'],['#713c35','#eabd60','#fff0c9','#281d36'],['#283f34','#a9fc64','#ff91d6','#17312b'],['#643148','#ffd279','#ffac70','#352137']][skin];
  const [caseColor,trim,light,dark]=cols;
  if(old[0]?.isMesh){old[0].geometry=geo('SHV-soft-CRT',roundedCRT);old[0].scale.set(1.55,1.23,1.16);}
  // Native CRT frame, RGB eyes, screen, jaw and antenna pivot all stay intact.
  const count=[0,22,27,24,27,24][skin];hideRange(h,18,count);
  // A shell seam wraps the case to read correctly from both rear and profile.
  for(const s of [-1,1])line(h,trim,'shv-shell-seam-'+skin+s,[[s*.66,.57,.08],[s*.76,.32,-.16],[s*.73,-.08,-.31],[s*.51,-.36,-.41]],.022);
  O(h,caseColor,0,.13,-.576,1.04,.75,.17);
  for(let j=0;j<4;j++)B(h,dark,0,.36-j*.135,-.669,.57,.053,.035);
  if(skin===1){
   // Vaporwave arched headphones, soft pads and genuine cassette controls.
   const q=group(h,0,.12,-.04);
   line(q,dark,'shv1-phoneband',Array.from({length:17},(_,j)=>{const t=j*Math.PI/16;return [Math.cos(t)*.72,.69*Math.sin(t),0];}),.056);
   for(const s of [-1,1]){O(h,dark,s*.78,.14,.00,.30,.57,.57);O(h,trim,s*.86,.14,.02,.22,.46,.46);O(h,light,s*.93,.16,.08,.14,.31,.31);}
   for(let j=0;j<4;j++) B(b,j%2?trim:light,-.20+j*.13,.89,.56,.08,.14+.04*j,.045,true);
  }else if(skin===2){
   // Polar thermal hood with a truly open glass-screen aperture, fuzzy seams.
   clothShell('shv-polar',h,caseColor,[[-.70,1.01,1.13],[-.45,1.08,.94],[.1,1.04,.99],[.60,.98,1.0],[.91,.70,.75],[1.12,.18,.15]],.78,.57,.62,.18,-.05);
   for(const s of [-1,1]){line(h,light,'shv2-thermal-edge'+s,[[s*.68,-.19,.34],[s*.73,.16,.39],[s*.70,.45,.41],[s*.45,.67,.37]],.045);G(b,trim,s*.30,.72,.50,.20,.25,.09);}
   for(const s of [-1,1]) line(h,trim,'shv2-snowflake'+s,[[s*.25,.17,-.66],[0,.17,-.68],[s*.14,.33,-.66]],.021);
  }else if(skin===3){
   // Corsair folded leather tricorn set into top contour. Native CRT is not
   // replaced with a second box. One eye patch only, real eye remains.
   clothShell('shv-corsair-cap',h,dark,[[.34,.98,.10],[.55,1.01,.09],[.79,.78,.05],[.94,.47,.0],[1.00,.08,0]],.78,.61,.62,.19,-.04);
   plate(h,dark,'shv3-tricorn',[[-.70,0],[-.58,.28],[-.24,.19],[0,.45],[.24,.19],[.58,.28],[.70,0],[0,-.09]],0,.60,.33,.09,.035);
   line(h,trim,'shv3-hat-gold',[[-.63,.63,.42],[-.55,.86,.42],[-.23,.78,.42],[0,1.02,.44],[.23,.78,.42],[.55,.86,.42],[.63,.63,.42]],.026);
   O(h,dark,.255,.20,.762,.32,.34,.085);line(h,trim,'shv3-patch-strap',[[-.57,.36,.62],[.255,.20,.80],[.62,.08,.57]],.023);
   star(b,trim,'shv3-compass',0,.88,.57,.14,false,4);
  }else if(skin===4){
   // Arcade's joystick is a single proper lever on the existing antenna
   // mount, not a cylinder on top of a generic helmet.
   if(antenna){for(const n of antenna.children)n.visible=false;
    O(antenna,dark,0,.014,0,.34,.17,.35);line(antenna,trim,'shv4-stick',[[0,.06,0],[.01,.18,.02],[.07,.32,.02]],.045);O(antenna,light,.07,.34,.02,.23,.23,.23,true);}
   for(let j=0;j<5;j++)B(h,j%2?trim:light,(j-2)*.11,-.25,.686,.08,.055,.023,true);
   for(const s of [-1,1]){O(b,dark,s*.21,.76,.563,.20,.18,.084);O(b,s<0?trim:light,s*.21,.78,.614,.13,.12,.058,true);}
  }else{
   // Emperor cap is an engraved royal face coronet, following curved
   // forehead instead of pot-lid disk. Antennas remain behind it.
   const pts=[[-.63,-.08],[-.59,.13],[-.46,.29],[-.26,.14],[0,.39],[.26,.14],[.46,.29],[.59,.13],[.63,-.08]];
   plate(h,trim,'shv5-coronet',pts,0,.54,.43,.075,.032);G(h,light,0,.72,.515,.21,.28,.13,true);
   for(const s of [-1,1])line(h,trim,'shv5-rim'+s,[[s*.60,.59,.42],[s*.69,.55,.24],[s*.68,.52,-.18]],.041);
   star(b,light,'shv5-crest',0,.91,.59,.14,true,5);
  }
 }
 function apply(rig,id,skin,matchStyle=false,evolved=false){
  id=Number(id);skin=Number(skin);
  if(!ids.has(id)||skin<1||skin>5||!rig?.head||!rig.body)return false;
  if(rig.skin803Tech)return true;
  // The legacy atelier's matrix-locked ornament is independent of the native
  // face and movement. Retire this baked accessory, *not* the evolution parts.
  for(const q of rig.head.children)if(q.isGroup&&!q.matrixAutoUpdate&&q.children.every(m=>m.isMesh&&m.material?.vertexColors))q.visible=false;
  if(id===24)cd(rig,skin,evolved);else if(id===27)zip(rig,skin,evolved);else shv(rig,skin,evolved);
  const look=A.looks(id).find(x=>x.i===skin);
  rig.skin803Tech={id,skin,name:look?.name};
  rig.skin800={id,skin,tier:look?.tier,name:look?.name,theme:'native-tech803'};
  // Existing native hand / antenna animation remains in original renderer.
  const prior=rig.skinMotion800;
  rig.skinMotion800=(t,p)=>{prior?.(t,p);};
  return true;
 }
 return {apply};
})();
