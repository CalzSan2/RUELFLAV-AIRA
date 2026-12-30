'use strict';
// Retratos 710: esculturas volumétricas das dez identidades 10–19.
// As articulações originais, ataque/super, formas evoluídas e skins permanecem.
const portrait800B=(()=>{
 const gold='#ffc32d',ink='#19172b',cream='#fff1c9',white='#fffdf6',cyan='#35e8ff',purple='#7134bd';
 const S=(p,k,c,x,y,z,w,h,d,glow=false)=>shape(p,k,c,x,y,z,w,h,d,glow);
 const O=(p,c,x,y,z,w,h=w,d=w,glow=false)=>S(p,'orb',c,x,y,z,w,h,d,glow);
 const B=(p,c,x,y,z,w,h,d,r=0)=>{const m=S(p,'box',c,x,y,z,w,h,d);m.geometry=round61();m.rotation.z=r;return m;};
 const cyl=(p,c,x,y,z,w,h,d=w)=>S(p,'cyl',c,x,y,z,w,h,d);
 const gem=(p,c,x,y,z,w,h=w,d=w)=>S(p,'gem',c,x,y,z,w,h,d);
 const tubeCache=new Map(),extrudeCache=new Map(),headCache=new Map();
 const headPaint=new T.MeshStandardMaterial({vertexColors:true,roughness:.64});
 const headGlow=new T.MeshBasicMaterial({vertexColors:true});
 // Batch only rigid sculpt pieces. Keep flame/props separately attached to
 // their existing animation pivots and don't batch geometry across characters.
 function batchHead(h,id){
  const staticParts=h.children.filter(o=>!o.userData.portraitMotionB);
  let list=headCache.get(id);
  if(!list){
   const buckets=[[],[],[]],position=new T.Vector3(),normal=new T.Vector3(),nmat=new T.Matrix3();
   for(const object of staticParts)object.traverse(o=>{
    if(!o.isMesh||!o.visible||!o.geometry?.attributes?.normal||!o.material?.color)return;
    const matrix=new T.Matrix4(),chain=[];for(let q=o;q&&q!==h;q=q.parent)chain.unshift(q);
    for(const q of chain){q.updateMatrix();matrix.multiply(q.matrix);}
    const dim=o.geometry.boundingBox||(o.geometry.computeBoundingBox(),o.geometry.boundingBox);
    const volume=dim.getSize(new T.Vector3()).multiply(o.scale);
    const slot=o.material.isMeshBasicMaterial?2:Math.min(volume.x,volume.y,volume.z)>.11?0:1;
    buckets[slot].push({o,matrix});
   });
   list=buckets.flatMap((entries,i)=>{
    if(!entries.length)return [];
    const pos=[],nor=[],rgb=[],indices=[];
    for(const {o,matrix} of entries){
     const geo=o.geometry,at=geo.attributes,c=o.material.color,base=pos.length/3;
     nmat.getNormalMatrix(matrix);
     for(let j=0;j<at.position.count;j++){
      position.fromBufferAttribute(at.position,j).applyMatrix4(matrix);normal.fromBufferAttribute(at.normal,j).applyMatrix3(nmat).normalize();
      pos.push(position.x,position.y,position.z);nor.push(normal.x,normal.y,normal.z);rgb.push(c.r,c.g,c.b);
     }
     if(geo.index)for(const n of geo.index.array)indices.push(base+n);
     else for(let j=0;j<at.position.count;j++)indices.push(base+j);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.setIndex(indices);geo.computeBoundingSphere();
    return [[geo,i===2?headGlow:headPaint]];
   });headCache.set(id,list);
  }
  for(const object of staticParts)h.remove(object);for(const [geo,mat] of list)h.add(new T.Mesh(geo,mat));
 }
 function tube(p,c,r,pts){const key=JSON.stringify([r,pts]);let g=tubeCache.get(key);if(!g){g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(x=>new T.Vector3(...x))),Math.max(8,pts.length*4),r,8,false);tubeCache.set(key,g);}const m=S(p,'box',c,0,0,0,1,1,1);m.geometry=g;return m;}
 function extrude(p,c,points,x,y,z,w,h,d){const key=JSON.stringify(points);let geo=extrudeCache.get(key);if(!geo){const q=new T.Shape();q.moveTo(...points[0]);for(let j=1;j<points.length;j++)q.lineTo(...points[j]);q.closePath();geo=new T.ExtrudeGeometry(q,{depth:1,bevelEnabled:true,bevelSize:.034,bevelThickness:.03,bevelSegments:2,curveSegments:6});extrudeCache.set(key,geo);}const m=S(p,'box',c,x,y,z,w,h,d);m.geometry=geo;return m;}
 function eye(p,x,y,z,w,h,iris,tilt=0){
  const q=group(p,x,y,z-.017);q.rotation.z=tilt;q.rotation.y=x<0?-.18:.18;q.scale.z=.48;
  O(q,ink,0,0,0,w*1.10,h*1.06,.143);O(q,white,0,0,.067,w*.91,h*.93,.125);
  O(q,iris,-.013,-.007,.127,w*.49,h*.67,.087);O(q,ink,-.013,-.009,.165,w*.28,h*.46,.052);
  O(q,white,-w*.12,h*.18,.194,w*.18,w*.18,.03,true);O(q,white,w*.08,-h*.10,.19,w*.075,w*.075,.025,true);
  return q;
 }
 function smile(p,x,y,z,w,h,slant=0){
  const q=group(p,x,y,z-.012);q.rotation.z=slant;q.scale.z=.65;O(q,ink,0,0,0,w,h,.09);
  O(q,white,0,h*.19,.045,w*.70,h*.30,.038);
  O(q,'#f97b79',.025,-h*.21,.04,w*.45,h*.22,.038);
 }
 // Closed gable below the two roof slopes; the side profile is a real
 // carton, not two panels suspended from an open seam.
 function cartonGable(h,c,y,W,D,H){
  const q=extrude(h,c,[[-.5,0],[.5,0],[0,1]],-W*.49,y,0,D,H,W*.98);q.rotation.y=Math.PI/2;
 }
 // Tapered, curved volumetric flames, visible at every angle.
 function flameLobe(p,c,x,y,z,w,h,d,bend=0){
  const key='portraitB_flameVolume';let geo=geometries[key];
  if(!geo){
   const pos=[],index=[],n=14,rows=12;
   for(let j=0;j<=rows;j++){const t=j/rows,r=Math.max(.002,Math.sin(Math.PI*(.13+.87*t))*(1-.35*t));
    for(let k=0;k<n;k++){const a=k*2*Math.PI/n;pos.push(.5*r*Math.cos(a)+.19*t*t,t,.5*r*Math.sin(a));}
   }
   for(let j=0;j<rows;j++)for(let k=0;k<n;k++){const a=j*n+k,b=j*n+(k+1)%n;index.push(a,a+n,b,b,a+n,b+n);}
   for(let k=1;k<n-1;k++){index.push(0,k,k+1);index.push(rows*n,rows*n+k+1,rows*n+k);}
   geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(index);geo.computeVertexNormals();geometries[key]=geo;
  }
  const l=S(p,'box',c,x,y,z,w,h,d);l.geometry=geo;l.rotation.z=bend;return l;
 }
 function fists(r,skin='#b96c44'){
  if(!r.elbows)return;for(let i=0;i<r.elbows.length;i++){const q=r.elbows[i],s=i?1:-1;
   O(q,skin,0,-.42,.014,.247,.263,.278);
   for(let j=0;j<4;j++)O(q,skin,-s*.028,-.458+.018*(j-1.5)**2,.105-.065*j,.236,.125,.086);
   O(q,'#cc814f',-s*.107,-.393,.046,.137,.17,.163);
  }
 }
 function apply(r,id,skin,matchStyle,evolved){
  if(skin!==0||evolved||id<10||id>19||r.portrait800B)return r;
  const h=r.head,b=r.body,g=r.gun,side=[-1,1];if(!h||!b||!g)return r;
  // Keep the old jaw hinges and leaf body for Dentão; all other sculpted
  // faces are replaced at the same neck pivot. Native animators keep references.
  if(id!==16)h.clear();
  if(id===10){
   const yellow='#ffcc27',orange='#f47a18',teal='#168eae';h.position.y=1.53;
   O(h,yellow,0,.06,0,1.47,1.37,1.25);
   for(const s of side){
    O(h,cream,s*.28,.006,.385,.79,.93,.52);
    eye(h,s*.266,.105,.594,.347,.48,'#137c72',s*.03);
    O(h,'#ff8253',s*.44,-.145,.581,.195,.106,.067);
    for(let j=0;j<3;j++)O(h,yellow,s*(.62+j*.062),.03+j*.145,-.10,.24,.47,.25).rotation.z=-s*(.6+j*.2);
    O(h,'#285775',s*.68,.26,.05,.26,.40,.44);O(h,teal,s*.757,.26,.098,.17,.35,.34);
   }
   O(h,ink,0,-.17,.676,.41,.246,.35);O(h,orange,0,-.193,.733,.365,.172,.32);O(h,'#ffa824',0,-.09,.744,.49,.25,.48);
   for(let j=0;j<3;j++)O(h,j===1?orange:yellow,(j-1)*.20,.65-.035*j,-.02,.235,.66-j*.10,.29).rotation.z=.49-j*.25;
   // Egg, speckled teal as in the actual fixed artwork, not a floating ornament.
   g.clear();O(g,cream,0,.015,.18,.43,.56,.43);
   for(const [x,y,z] of [[-.12,.10,.31],[.1,-.14,.34],[.14,.17,.28],[-.16,-.12,.28],[0,.24,.23]])O(g,teal,x,y,z,.13,.105,.061);
   for(const wing of r.wings||[]){const feather=wing.children.filter(child=>child.isMesh)[1];if(feather)feather.material=materials['#ffcc27false']??=new T.MeshStandardMaterial({color:yellow});}
  }else if(id===11){
   const tan='#b96d43',dark='#19151d';h.position.y=2.27;
   O(h,tan,0,.015,0,1.23,1.21,1.06);
   O(h,tan,0,-.21,.17,.92,.72,.84);
   for(const s of side){O(h,tan,s*.58,-.035,.01,.23,.305,.30);O(h,'#8d452f',s*.62,-.04,.103,.12,.20,.09);O(h,gold,s*.64,-.155,.105,.083,.089,.08);}
   // Dense, individual tightly curled afro coils with irregular crown.
   O(h,dark,0,.41,-.07,1.345,.88,1.16);
   for(let j=0;j<4;j++){const rr=[.58,.53,.40,.20][j],n=[16,16,13,7][j];for(let k=0;k<n;k++){const a=k*2*Math.PI/n+j*.32;O(h,k%4===0?'#302733':dark,Math.sin(a)*rr,.34+j*.145+.017*Math.sin(k*3),Math.cos(a)*rr-.04,.277,.281,.279);}}
   O(h,'#251d28',0,.78,-.03,.24,.24,.25);
   for(const s of side){
    eye(h,s*.245,.018,.484,.351,.318,'#733b20',s*.12);
    // Thick black square glasses, actual frame four rounded bars.
    const f=group(h,s*.269,.015,.590);f.rotation.z=s*.075;
    B(f,ink,0,.206,0,.53,.065,.078);B(f,ink,0,-.206,0,.53,.065,.078);
    B(f,ink,-.243,0,0,.063,.46,.078);B(f,ink,.243,0,0,.063,.46,.078);
    tube(h,ink,.039,[[s*.50,.15,.59],[s*.61,.13,.40],[s*.62,.08,.04]]);
    B(h,dark,s*.25,.254,.551,.37,.086,.078,s*.24);
   }
   B(h,ink,0,.086,.595,.12,.068,.082);O(h,tan,0,-.113,.565,.19,.20,.17);
   smile(h,0,-.272,.561,.39,.19,.13);fists(r,tan);
  }else if(id===12){
   const blue='#1757af',deep='#143271',red='#eb3c20';
   const face=(c,z,w,d)=>{const m=cyl(h,c,0,.015,z,w,d,w);m.rotation.x=Math.PI/2;return m;};
   face('#cc7b0c',-.039,1.67,.31);O(h,'#d48d13',0,.015,-.175,1.43,1.43,.23);face(gold,.12,1.61,.18);face(cream,.22,1.34,.12);O(h,'#a86a10',0,.015,-.287,.28,.28,.077);
   for(let n=0;n<12;n++){const a=n*Math.PI/6;B(h,ink,.56*Math.sin(a),.015+.56*Math.cos(a),.294,.067,n%3===0?.16:.115,.042,-a);}
   for(const s of side){eye(h,s*.236,.09,.315,.333,.365,'#3e557e');B(h,ink,s*.247,.294,.413,.46,.081,.05,s*.4);O(h,deep,s*.545,.676,-.02,.64,.42,.62).rotation.z=-s*.45;O(h,blue,s*.553,.709,.045,.59,.315,.50).rotation.z=-s*.45;O(h,gold,s*.675,.91,.03,.16,.19,.16);for(let j=0;j<4;j++){const a=s*(.25+j*.7);O(h,'#b8780d',.753*Math.sin(a),.015+.753*Math.cos(a),.221,.10,.10,.09);}}
   B(h,red,0,.257,.355,.057,.52,.076);B(h,red,.148,-.084,.355,.34,.065,.071,-.55);O(h,gold,0,.015,.405,.173,.159,.083);O(h,gold,0,.91,.03,.40,.22,.23);
   g.clear();O(g,deep,0,0,.05,.49,.48,.41);O(g,blue,0,0,.16,.48,.45,.38);
   const nozzle=S(g,'cone',gold,0,0,.34,.43,.37,.43);nozzle.rotation.x=Math.PI/2;
   const tip=S(g,'cone',red,0,0,.52,.33,.48,.33);tip.rotation.x=Math.PI/2;
  }else if(id===13){
   const yellow='#ffd026',deep='#21134e',blue='#098fca';
   B(h,yellow,0,.01,0,1.42,1.08,1.03);B(h,'#a87a1a',0,.02,.52,1.24,.86,.141);B(h,ink,0,.02,.607,1.16,.77,.121);
   for(const s of side){
    B(h,'#a87522',s*.325,.78,-.08,.32,.75,.39);B(h,cream,s*.325,.81,.01,.259,.71,.33);B(h,'#827f82',s*.325,.96,.188,.078,.148,.025);
    B(h,cyan,s*.26,.06,.681,.173,.40,.067,s*.075);O(h,'#bfffff',s*.26-.033,.124,.728,.069,.126,.027,true);
    O(h,deep,s*.718,0,-.03,.27,.55,.55);O(h,blue,s*.81,0,.025,.22,.47,.47);O(h,cyan,s*.89,.03,.061,.112,.35,.30);
   }
   // Replace twin miniature gun forks with oversized cyan mains plug.
   g.clear();O(g,deep,0,0,-.02,.47,.48,.48);B(g,blue,0,.01,.25,.58,.62,.46);B(g,cyan,0,.01,.47,.43,.54,.23);
   for(const s of side){B(g,'#f4a71d',0,s*.16,.64,.24,.14,.44);B(g,gold,0,s*.16,.76,.23,.10,.40);}
   const bolt=[[ -.22,.23],[.09,.23],[-.004,.015],[.18,.015],[-.18,-.29],[-.08,-.045],[-.24,-.045]];
   extrude(b,gold,bolt,0,.82,.44,.9,.9,.08);
  }else if(id===14){
   const teal='#18bed7',dark='#1487ac',deep='#7537bb';
   O(h,dark,0,.035,0,1.52,1.44,1.39);O(h,teal,0,.10,.043,1.46,1.38,1.39);
   for(const s of side){eye(h,s*.254,.025,.654,.396,.43,'#23828b',s*.055);B(h,ink,s*.25,.263,.704,.45,.092,.070,s*.40);O(h,'#ff80b2',s*.42,-.193,.603,.229,.114,.085);}
   O(h,cream,-.39,.61,-.10,.36,.39,.42);O(h,cream,.28,.69,-.12,.42,.44,.45);O(h,cream,.51,.49,-.14,.28,.31,.36);
   O(h,cyan,-.058,.67,.25,.47,.40,.44);O(h,'#83e6e9',-.39,.40,.45,.42,.172,.15);
   g.clear();O(g,teal,0,-.07,.08,.40,.42,.41);B(g,gold,0,.11,.21,.11,.47,.13);
   // Real toroidal gold bubble wand with open center.
   const wand=S(g,'box',gold,0,.34,.29,1,1,1);wand.geometry=geometries.portraitB_wand??=new T.TorusGeometry(.235,.067,10,32);
  }else if(id===15){
   const violet='#9050d9',deep='#252049',red='#ee373b';
   B(h,deep,0,.055,-.035,1.68,1.24,1.14);B(h,violet,0,.066,.49,1.61,1.105,.205);B(h,'#503185',-.10,.084,.60,1.28,.88,.13);B(h,'#091525',-.10,.084,.684,1.14,.76,.098);
   for(const s of side){B(h,cyan,-.105+s*.235,.162,.745,.153,.304,.048,s*.235);O(h,violet,s*.81,.056,.009,.29,.49,.51);O(h,'#c077ed',s*.90,.055,.094,.15,.34,.32);
    tube(h,ink,.035,[[s*.18,.63,-.16],[s*.40,.96,-.16],[s*.62,1.20,-.16]]);O(h,red,s*.62,1.20,-.16,.159);}
   B(h,cyan,-.10,-.147,.754,.247,.059,.046);O(h,gold,.657,.27,.73,.16,.16,.10);O(h,cyan,.657,-.048,.73,.14,.14,.09);
   g.clear();B(g,deep,0,.02,.17,.42,.212,.66);B(g,'#5d3e93',0,.115,.17,.33,.102,.59);
   O(g,red,0,.179,.30,.177,.105,.174);O(g,cyan,.10,.175,.04,.10,.07,.09);
  }else if(id===16){
   // Existing botanical jaw silhouette is already close; keep animated hinge
   // and replace the rigid weapon with portrait's curled living tendril.
   g.clear();const green='#4d992c',light='#89d045';
   tube(g,green,.093,[[0,0,0],[.20,.12,.17],[.38,.20,.37],[.49,.39,.47],[.38,.51,.47],[.29,.42,.46],[.39,.35,.47]]);
   O(g,light,.28,.21,.31,.23,.36,.13).rotation.z=-.63;
   O(g,light,.46,.37,.48,.20,.35,.12).rotation.z=.55;
   for(const s of side){O(r.jaws.upper,'#ec4a8f',s*.47,.065,1.042,.33,.16,.13);O(r.jaws.upper,'#fc9bc9',s*.30,.104,1.106,.24,.076,.055);}
  }else if(id===17){
   const berry='#ef4a8a',brown='#82401f',mint='#68d5a0';
   B(h,brown,0,-.60,0,1.30,.48,.95);B(h,cream,0,-.12,0,1.30,.58,.96);B(h,berry,0,.45,0,1.31,.65,.96);cartonGable(h,berry,.71,1.29,.88,.43);
   for(const s of side){B(h,cream,0,.91,s*.221,1.32,.10,.65,s*.0).rotation.x=s*.73;B(h,'#b12958',s*.47,.045,.49,.16,.24,.055);
    eye(h,s*.29,.275,.505,.306,.326,'#dfa429');O(h,'#ff94b1',s*.412,.09,.52,.137,.20,.065);}
   B(h,cream,0,1.18,0,1.31,.13,.113);smile(h,0,-.028,.525,.375,.22);
   // Bent striped straw and cherry with sculpted leaf.
   for(let j=0;j<4;j++)B(h,j%2?berry:cream,-.395,1.20+j*.112,-.10,.143,.12,.14);
   B(h,berry,-.56,1.55,-.10,.41,.142,.14,.32);B(h,cream,-.727,1.61,-.10,.083,.143,.14,.32);
   O(h,'#d12643',.37,.90,.328,.31,.30,.27);O(h,'#f95c66',.32,.95,.43,.10,.105,.055);
   tube(h,'#6a4a25',.025,[[.37,.99,.35],[.41,1.10,.35],[.50,1.15,.35]]);O(h,'#649e28',.50,1.10,.35,.29,.14,.11).rotation.z=.43;
   for(let j=0;j<3;j++)O(h,[berry,mint,'#a32a4b'][j],(j-1)*.20,-.51,.505,.239);
   g.clear();O(g,brown,0,0,.05,.42,.42,.42);const cup=cyl(g,brown,0,.12,.18,.41,.47);cup.rotation.x=Math.PI/2;
   for(let j=0;j<3;j++)O(g,[mint,berry,'#e8b55f'][j],(j-1)*.124,.12,.385,.17);
   const spl=group(g,0,.12,.48);
   for(let j=0;j<4;j++){const q=O(spl,j===1?cream:j===2?brown:berry,(j-1.5)*.075,.06+j*.086,.12+j*.055,.18,.40-j*.045,.17);q.rotation.z=-(j-1.2)*.69;q.rotation.x=.5;}
   const prev=r.detailMotion800;r.detailMotion800=(t,p)=>{prev?.(t,p);spl.scale.setScalar(.93+.06*Math.sin(t*6));spl.rotation.z=.06*Math.sin(t*5);};
  }else if(id===18){
   const dark='#1d182c',violet='#993ced',deep='#6925ae';
   B(h,cream,0,-.12,0,1.32,1.50,.96);cartonGable(h,cream,.56,1.29,.88,.37);B(h,dark,0,-.62,.006,1.34,.49,.97);B(h,violet,0,.48,.01,1.37,.28,.98);
   for(const s of side){
    B(h,cream,0,.71,s*.23,1.32,.10,.65).rotation.x=s*.76;
    B(h,dark,s*.29,.235,.51,.44,.31,.087,s*.20);B(h,violet,s*.29,.235,.565,.255,.19,.05,s*.20);O(h,'#f5d8ff',s*.29-.035,.27,.602,.085,.076,.026,true);B(h,dark,s*.29,.419,.59,.44,.085,.08,s*.19);
    O(h,dark,s*.698,.458,0,.32,.65,.62);O(h,deep,s*.80,.458,.025,.27,.57,.55);O(h,violet,s*.91,.458,.064,.16,.45,.45);
   }
   B(h,cream,0,.96,0,1.32,.13,.12);B(h,'#cea2ff',0,.48,.508,1.33,.05,.064);
   tube(h,dark,.097,Array.from({length:15},(_,j)=>{let t=j*Math.PI/14;return [.75*Math.cos(t),.43+.77*Math.sin(t),-.045];}));
   tube(h,'#51465e',.033,Array.from({length:15},(_,j)=>{let t=j*Math.PI/14;return [.75*Math.cos(t),.43+.78*Math.sin(t),.033];}));
   B(h,violet,-.39,1.18,-.18,.51,.134,.14,-.37);
   const grin=O(h,dark,.016,-.047,.535,.39,.137,.061);grin.rotation.z=.12;O(h,cream,.016,-.011,.572,.28,.061,.025);
   gem(h,violet,0,-.55,.54,.365,.365,.125);
   g.clear();O(g,deep,0,-.045,.08,.44,.45,.45);const cloud=group(g,0,.11,.33);
   O(cloud,deep,0,0,0,.40);O(cloud,violet,-.12,.03,.01,.29);O(cloud,'#c684ff',.045,.085,.14,.29);O(cloud,violet,.11,-.12,.07,.29);O(cloud,'#cc83ff',.14,.15,.02,.22);
   for(let j=0;j<3;j++)O(cloud,j%2?violet:deep,-.15+j*.14,.22+j*.06,-.02,.11+.02*j,.138,.12);
   const prev=r.detailMotion800;r.detailMotion800=(t,p)=>{prev?.(t,p);cloud.position.y=.11+.028*Math.sin(t*5);cloud.rotation.z=.12*Math.sin(t*4);cloud.scale.setScalar(1+.045*Math.sin(t*7));};
  }else if(id===19){
   const scarlet='#df4219',red='#fa4a1c',dark='#422017',orange='#f59b28';
   O(h,dark,0,-.045,0,1.11,1.14,.94);O(h,'#74371f',0,.01,-.025,1.06,1.08,.88);
   const flame=group(h,0,.24,-.11);flame.userData.portraitMotionB=true;
   O(flame,red,0,.14,-.02,1.02,.56,.90);
   flameLobe(flame,orange,-.35,.025,-.04,.59,.83,.65,.43);
   flameLobe(flame,red,-.20,.025,.04,.69,1.05,.74,.18);
   flameLobe(flame,orange,.055,.04,-.19,.70,1.20,.78,-.20);
   flameLobe(flame,red,.29,.01,-.035,.65,.86,.68,-.34);
   flameLobe(flame,orange,.44,.02,.02,.44,.56,.48,-.50);
   flameLobe(flame,'#f56b24',-.03,.035,.25,.72,.88,.45,-.17);
   for(const s of side){eye(h,s*.245,.035,.42,.335,.38,'#5e327d',s*.04);B(h,ink,s*.246,.257,.531,.43,.10,.071,s*.40);gem(h,gold,s*.422,-.131,.433,.112,.066,.046);O(h,gold,s*.438,.473,.164,.18,.21,.16);}
   smile(h,0,-.266,.471,.382,.225,-.08);
   // Matchstick actually held by the hand pivot, with layered animated flame.
   g.clear();O(g,dark,0,0,.02,.405,.41,.44);
   const stick=group(g,0,.03,.13);stick.rotation.z=-.53;
   cyl(stick,'#c77f42',0,.23,0,.14,.73,.14);O(stick,'#b93b23',0,.58,0,.225,.29,.23);
   const torch=group(stick,0,.68,0);
   O(torch,red,0,.08,0,.47,.29,.43);
   flameLobe(torch,red,-.09,.02,0,.43,.67,.45,.22);
   flameLobe(torch,orange,.1,.035,0,.38,.57,.41,-.32);
   flameLobe(torch,'#ffd25a',-.02,.04,.14,.29,.47,.27,-.15);
   const prev=r.detailMotion800;r.detailMotion800=(t,p)=>{prev?.(t,p);flame.rotation.x=.07*Math.sin(t*6);flame.rotation.z=.045*Math.sin(t*8);torch.scale.set(1+.06*Math.sin(t*12),1+.10*Math.sin(t*11),1);torch.rotation.z=.10*Math.sin(t*8);};
  }
  if(id!==16)batchHead(h,id);r.portrait800B=id;return r;
 }
 return {apply};
})();
