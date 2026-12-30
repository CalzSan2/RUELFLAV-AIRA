'use strict';
// Fixed portrait alignment: Six, Seven, KITAA, DC, CD, Valdete,
// Gente Boa, Zíper, Batuque and Nimbus. New geometry follows the real
// body/head/hand/gun joints; no texture sprites, stats, or profile changes.
const portrait800C=(()=>{
 const cache=new Map(),ink='#171626',white='#fff8e9',gold='#ffca42';
 const G=(p,x=0,y=0,z=0)=>{const g=group(p,x,y,z);g.name='portrait800C';return g;};
 const O=(p,c,x,y,z,w,h=w,d=w,lit=false)=>{const m=shape(p,'orb',c,x,y,z,w,h,d,lit);m.geometry=geometries.portrait800CSphere??=new T.SphereGeometry(.5,24,16);return m};
 const B=(p,c,x,y,z,w,h,d,lit=false)=>shape(p,'box',c,x,y,z,w,h,d,lit);
 const C=(p,c,x,y,z,w,h,d=w,lit=false)=>shape(p,'cyl',c,x,y,z,w,h,d,lit);
 const J=(p,c,x,y,z,w,h=w,d=w,lit=false)=>shape(p,'gem',c,x,y,z,w,h,d,lit);
 const R=(p,c,x,y,z,w,h=w,d=w,lit=false)=>{const m=shape(p,'orb',c,x,y,z,w,h,d,lit);m.geometry=geometries.portrait800CRing??=new T.TorusGeometry(.46,.055,9,36);return m};
 const line=(p,c,a,b,w,lit=false)=>{const u=new T.Vector3(...a),v=new T.Vector3(...b),n=v.clone().sub(u);const m=C(p,c,...u.add(v).multiplyScalar(.5).toArray(),w,n.length(),w,lit);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),n.normalize());return m};
 const curve=(p,key,c,pts,w,lit=false)=>{let geo=cache.get(key);if(!geo){const path=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q)));geo=new T.TubeGeometry(path,32,w,8,false);cache.set(key,geo);}const m=shape(p,'box',c,0,0,0,1,1,1,lit);m.geometry=geo;return m};
 const extrusion=(p,key,c,points,x,y,z,w=1,h=1,d=1,hole=null,lit=false)=>{let geom=cache.get(key);if(!geom){const path=new T.Shape();for(let i=0;i<points.length;i++)i?path.lineTo(...points[i]):path.moveTo(...points[i]);path.closePath();if(hole){const q=new T.Path();for(let i=0;i<hole.length;i++)i?q.lineTo(...hole[i]):q.moveTo(...hole[i]);q.closePath();path.holes.push(q);}geom=new T.ExtrudeGeometry(path,{depth:.045,bevelEnabled:true,bevelSize:.018,bevelThickness:.016,bevelSegments:2,curveSegments:10});cache.set(key,geom);}const m=shape(p,'box',c,x,y,z,w,h,d,lit);m.geometry=geom;return m};
 const side=fn=>[-1,1].forEach(fn),near=(a,b,t=.035)=>Math.abs(a-b)<t;
 const hide=(p,fn)=>{for(const n of p.children)if(fn(n))n.visible=false};
 const smile=(p,k,x,y,z,w=.78,h=1,teeth=true)=>{
  const pts=[[-.38,.10],[-.20,.035],[0,.025],[.20,.035],[.38,.10],[.31,-.075],[.20,-.21],[0,-.28],[-.20,-.21],[-.31,-.075]];
  extrusion(p,'mouth-'+k,'#4b1727',pts,x,y,z,w,h,.65);
  O(p,'#ef6677',x,y-.186*h,z+.049,.29*w,.12*h,.05);
  if(teeth)extrusion(p,'teeth-'+k,white,[[-.31,.071],[-.15,.033],[0,.027],[.15,.033],[.31,.07],[.22,-.038],[0,-.068],[-.22,-.038]],x,y,z+.04,w,h,.45);
 };
 // Painted details follow the THREE-dimensional surface of the original
 // head. For each unique face, ray-sample a grid once and cache the curved
 // geometry. The whites, irises, pupils, smile and blush never stand out as
 // stacked lenses in profile; their depth is under two centimetres.
 const pigmentMats=new Map();
 function faceProjector801(h){
  h.updateWorldMatrix(true,true);const broad=h.children.filter(n=>n.isMesh&&n.visible&&!n.geometry?.attributes?.color&&!n.name?.startsWith('portrait801:')&&n.scale.x>=.65&&n.scale.y>=.52&&n.scale.z>=.24),ray=new T.Raycaster(),dir=new T.Vector3(0,0,-1).transformDirection(h.matrixWorld);
  return (x,y,fallback)=>{ray.set(h.localToWorld(new T.Vector3(x,y,3.5)),dir);const hit=ray.intersectObjects(broad,false)[0];return hit?h.worldToLocal(hit.point.clone()).z:fallback;};
 }
 function pigment801(h,id,key,col,project,x,y,w,hh,offset=.012,upper=null,lower=null){
  const cacheKey='coat801/'+id+'/'+key;let geo=cache.get(cacheKey);
  if(!geo){
   const pos=[],tri=[],N=28,M=7;
   for(let i=0;i<=N;i++){
    const u=(i/N)*2-1,xx=x+u*w/2,span=Math.sqrt(Math.max(0,1-u*u))*hh/2;
    const high=upper?y+upper(u)*hh:y+span,low=lower?y+lower(u)*hh:y-span;
    for(let j=0;j<=M;j++){const yy=low+(high-low)*j/M;pos.push(xx,yy,project(xx,yy,.55)+.028+offset*.50);
     if(i&&j){const a=i*(M+1)+j,b=a-(M+1);tri.push(a,b,b-1,a,b-1,a-1);}}
   }
   geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(tri);geo.computeVertexNormals();geo.computeBoundingBox();cache.set(cacheKey,geo);
  }
  if(!pigmentMats.has(col))pigmentMats.set(col,new T.MeshBasicMaterial({color:col,side:T.DoubleSide,depthTest:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4}));
  const m=new T.Mesh(geo,pigmentMats.get(col));m.name='portrait801:paint:'+key;m.renderOrder=15+Math.round(offset*1000);m.userData.outline711=true;h.add(m);return m;
 }
 // Eyes are one curved pigment surface each. The pupil and catchlight
 // share a single texture, so there is no layered geometry or z-fighting.
 const eyeTex801=new Map();
 function eyePaint801(h,id,i,project,x,y,w,hh,iris){
  const k='eye801/'+iris;let mat=eyeTex801.get(k);
  if(!mat){
   const N=96,data=new Uint8Array(N*N*4),rgb=v=>[1,3,5].map(j=>parseInt(v.slice(j,j+2),16)),pal=['#2c1a31','#fff6e8',iris,'#171528','#ffffff'].map(rgb);
   const ellipse=(x,y,cx,cy,rx,ry)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1;
   for(let row=0;row<N;row++)for(let col=0;col<N;col++){const px=(col+.5)/N*2-1,py=(row+.5)/N*2-1,z=(row*N+col)*4;if(!ellipse(px,py,0,0,.99,.99))continue;
    let c=0;if(ellipse(px,py,0,0,.86,.88))c=1;if(ellipse(px,py,-.065,-.075,.49,.65))c=2;if(ellipse(px,py,-.09,-.06,.30,.48))c=3;if(ellipse(px,py,-.25,.32,.18,.22))c=4;
    data.set([...pal[c],255],z);
   }
   const tex=new T.DataTexture(data,N,N,T.RGBAFormat);tex.minFilter=T.LinearFilter;tex.magFilter=T.LinearFilter;tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;
   mat=new T.MeshBasicMaterial({map:tex,transparent:true,alphaTest:.08,side:T.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});eyeTex801.set(k,mat);
  }
  const key='eyePaint801/'+id+'/'+i;let geo=cache.get(key);
  if(!geo){
   const pos=[],uv=[],tri=[],N=24;for(let a=0;a<=N;a++)for(let b=0;b<=N;b++){
    const u=a/N,v=b/N,xx=x+(u-.5)*w,yy=y+(v-.5)*hh;pos.push(xx,yy,project(xx,yy,.52)+.024);uv.push(u,v);
    if(a&&b){const q=a*(N+1)+b,r=q-(N+1);tri.push(q,r,r-1,q,r-1,q-1);}
   }
   geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(tri);geo.computeVertexNormals();geo.computeBoundingBox();cache.set(key,geo);
  }
  const m=new T.Mesh(geo,mat);m.name='portrait801:single-eye:'+i;m.renderOrder=20;m.userData.outline711=true;h.add(m);
 }
 function flatFace801(h,id,opts){
  const positions=opts.positions||[[-.255,.15],[.255,.15]];
  for(const n of [...h.children]){
   if(n.isGroup&&n.name==='eyeSeat800'){n.visible=false;continue;}
   // atelier88 may bake both old eyes into a single vertex-colored strip.
   // Remove that strip (not the head), otherwise projection hits a previous
   // iris mesh and resurrects the duplicate eye in profile.
   if(n.isMesh&&n.geometry?.attributes?.color&&n.visible){
    const g=n.geometry;if(!g.boundingBox)g.computeBoundingBox();
    const box=g.boundingBox,midY=(box.min.y+box.max.y)/2;
    if(box.max.x-box.min.x>.45&&box.max.y-box.min.y<.39&&box.min.z>.34&&Math.abs(midY-positions[0][1])<.24)n.visible=false;
   }
  }
  const project=faceProjector801(h);
  positions.forEach(([x,y],i)=>{
   const w=opts.eyeW||.36,hh=opts.eyeH||.40,iris=opts.iris||'#39bedc';
   eyePaint801(h,id,i,project,x,y,w,hh,iris);
  });
  if(opts.mouth){
   const mouthProject=opts.mouthProject||project;
   const [y,w,hh]=opts.mouth,mouthTop=u=>.11+.14*u*u,mouthBottom=u=>-.57*Math.sqrt(Math.max(0,1-u*u))+.13*u*u;
   pigment801(h,id,'mouth','#481e2a',mouthProject,0,y,w,hh,.034,mouthTop,mouthBottom);
   if(opts.teeth!==false)pigment801(h,id,'teeth','#fff5df',mouthProject,0,y+.035,w*.76,hh*.40,.039,u=>.10+.12*u*u,u=>-.21*Math.sqrt(Math.max(0,1-u*u))+.12*u*u);
   pigment801(h,id,'tongue','#ff939a',mouthProject,0,y-hh*.37,w*.44,hh*.18,.039);
  }
  if(opts.cheeks)for(const s of [-1,1]){const [x,y]=opts.cheeks;pigment801(h,id,'cheek'+s,'#f68982',project,s*x,y,.17,.095,.014);}
 }
 const digit6=[[-.30,.47],[.31,.47],[.31,.34],[-.16,.34],[-.16,.08],[.30,.08],[.30,-.47],[-.30,-.47]];
 const digit7=[[-.30,.47],[.33,.47],[.33,.31],[.02,-.47],[-.15,-.47],[.15,.33],[-.30,.33]];
 const sixHole=[[-.16,-.06],[-.16,-.33],[.16,-.33],[.16,-.06]];
 function number(p,n,c,z){const old=p.children.find(q=>q.isGroup&&q.children.length>=6&&near(q.position.y,n===6?1.15:1.13,.045)&&q.position.z>.4);if(old)old.visible=false;const h=G(p,0,n===6?1.14:1.13,z);const d=n===6?digit6:digit7;extrusion(h,'num'+n+'edge',ink,d,0,0,0,n===6?.72:.88,n===6?.70:.88,.7,n===6?sixHole:null);extrusion(h,'num'+n+'face',c,d,.005,.005,.045,n===6?.63:.76,n===6?.61:.76,.5,n===6?sixHole:null,true);}
 function apply(rig,id,skin=0,matchStyle=false,evolved=false){
  if(id<20||id>29||skin||evolved||!rig?.head||!rig.body||rig.portrait800C)return rig;
  const h=rig.head,b=rig.body,g=rig.gun;rig.portrait800C=true;
  if(id===20){
   // Oval black visor follows the original blue steel shell. Continuous
   // numeral embossed on the chest and luminous, stepped cannon muzzle.
   O(h,'#061b36',0,.015,.22,1.14,.65,.65);O(h,'#647694',0,.015,.32,1.09,.58,.48);O(h,'#0a0e19',0,.015,.39,.99,.48,.44);
   side(s=>{B(h,'#0ee6f7',s*.225,.045,.605,.31,.13,.020,true).rotation.z=-s*.13;O(h,'#f8ffff',s*.225,.06,.622,.075,.082,.012,true);O(h,'#d6f9ff',s*.28,.31,.359,.14,.055,.035,true).rotation.z=s*.26;});
   number(b,6,'#05e5ff',.67);
   if(g){for(let j=0;j<2;j++){C(g,j?'#1a3a63':'#b6f2ff',0,0,.65+j*.07,.61-j*.058,.06,.61-j*.058).rotation.x=Math.PI/2;}R(g,'#51fbff',0,0,.81,.46,.46,.30,true);O(g,'#e0ffff',0,0,.83,.25,.25,.055,true);}
  }else if(id===21){
   // Faceted knight helm, single cyan pupil on the yellow visor, gold 7
   // set directly onto the angular red breastplate (not a digital 7).
   hide(h,n=>n.isMesh&&n.position.z>.4&&Math.abs(n.position.y)<.15);
   const crown=[[-.52,-.15],[-.61,.08],[0,.79],[.61,.08],[.52,-.15]];
   // The pointed helmet is a deep closed piece anchored over the existing
   // head, instead of a thin vertical slab hanging in front of the face.
   let helmet=cache.get('seven-crown-volume801');if(!helmet){
    const q=new T.Shape();crown.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));q.closePath();
    helmet=new T.ExtrudeGeometry(q,{depth:.47,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:3,curveSegments:9});
    const a=helmet.attributes.position;for(let i=0;i<a.count;i++){const z=a.getZ(i),f=Math.max(0,Math.min(1,(z+.035)/.54));a.setXYZ(i,a.getX(i)*(.65+.35*f),-.12+(a.getY(i)+.12)*(.28+.72*f),z)}a.needsUpdate=true;helmet.computeVertexNormals();cache.set('seven-crown-volume801',helmet);
   }
   const crownBody=shape(h,'box','#a84d23',0,.10,-.19,1,1,1);crownBody.geometry=helmet;
   O(h,'#a54824',0,.06,-.175,.93,.72,.65);side(s=>{J(h,'#a34b26',s*.35,.10,-.02,.39,.72,.60);});
   extrusion(h,'seven-crown801','#c44b20',crown,0,.125,.30,.91,.9,.6);
   O(h,'#4b1515',0,.49,.47,.30,.30,.14);O(h,'#efab3d',0,.49,.55,.25,.25,.08);O(h,'#ff5d27',0,.49,.61,.17,.17,.07);O(h,'#fff7ca',-.038,.54,.65,.057,.06,.025,true);
   const v=G(h,0,.015,.40);B(v,'#768198',0,0,0,1.03,.39,.20);B(v,'#0c1020',0,0,.085,.97,.32,.07);B(v,'#ffc538',0,.012,.131,.79,.15,.018,true);O(v,ink,.04,.015,.145,.17,.19,.025);O(v,'#2ce9ff',.04,.018,.159,.129,.145,.014,true);O(v,ink,.04,.018,.169,.077,.097,.010);O(v,white,.018,.063,.177,.04,.047,.007,true);
   hide(b,n=>n.isMesh&&Math.abs(n.position.x)<.05&&n.position.y>.90&&n.position.z>.27&&n.scale.x>.60);
   const chest=[[-.47,-.43],[-.50,.07],[-.31,.47],[.31,.47],[.50,.07],[.47,-.43]];
   extrusion(b,'seven-chest801','#9c371a',chest,0,1.10,.19,.94,.95,5.1);
   extrusion(b,'seven-chest-front801','#e06e22',chest,0,1.13,.42,.82,.86,.9);
   number(b,7,'#ffc83d',.49);
   side(s=>{J(b,'#9ca5bd',s*.54,1.39,.065,.47,.36,.42).rotation.z=s*.30;});
   if(g){J(g,'#e99920',0,1.035,0,.57,.76,.46);J(g,'#ffdc63',-.015,1.10,.15,.30,.45,.15,true);}
  }else if(id===22){
   // KITAA large turquoise mechanical iris and exactly three broad magenta
   // radiator bars depicted on the purple chest plate. Preserve cannon pivot.
   hide(b,n=>n.isMesh&&n.position.z>.70&&n.position.y>.87&&n.position.y<1.24&&n.scale.x<.17);
   hide(b,n=>n.isMesh&&n.position.y>.85&&n.position.y<1.27&&n.position.z>.54&&n.scale.x>.48&&n.scale.y>.45);
   const a=G(b,0,1.06,.56);B(a,'#28203f',0,0,0,.80,.61,.22);B(a,'#6f549d',0,0,.095,.72,.55,.08);
   for(let j=-1;j<=1;j++)B(a,'#ed42ed',j*.19,0,.144,.102,.37,.018,true).rotation.z=-.06;
   side(s=>{O(h,'#cad7ed',s*.26,.46,.37,.16,.061,.044,true).rotation.z=s*.25;});
   if(g){R(g,'#ef76ff',0,0,.87,.34,.34,.28,true);O(g,'#ffe5ff',0,0,.91,.23,.23,.08,true);O(g,white,-.05,.04,.958,.08,.08,.028,true);}
  }else if(id===23){
   // Keep the original tall, articulated arms and green bow. No added hands.
   for(const n of h.children)if(n.isGroup&&Math.abs(n.position.x)<.22&&n.position.y>.8)n.scale.multiplyScalar(.85);
   hide(h,n=>n.isMesh&&n.position.z>.62&&((Math.abs(n.position.x)>.30&&n.position.y>.15&&n.position.y<.31)||(Math.abs(n.position.x)<.16&&n.position.y>-.22&&n.position.y<.26)));
   flatFace801(h,id,{positions:[[-.34,.437],[.34,.437]],eyeW:.38,eyeH:.34,iris:'#9f5ed6',mouth:[.14,.68,.32],teeth:false,cheeks:[.49,.23]});
  }else if(id===24){
   // CD retains the smiling LED display, with the round gold earpieces,
   // circular yellow chest panel and a real peace-sign articulated hand.
   hide(h,n=>n.isMesh&&n.geometry?.type==='BoxGeometry'&&n.scale.x>1.3&&n.position.z<.2);
   side(s=>{const e=G(h,s*.93,.015,.05);O(e,'#d5911b',s*.045,0,0,.40,.68,.52);O(e,'#ffce32',s*.16,0,.015,.28,.55,.43);O(e,'#ffe577',s*.228,.04,.035,.18,.40,.33);});
   O(b,'#b96a20',0,.69,.424,.39,.37,.13);O(b,'#ffd234',0,.69,.50,.327,.31,.08);O(b,'#ffeb87',-.045,.77,.548,.10,.067,.023,true);
   // The new hand is at the legacy hand coordinate, so motion800's limb
   // extraction receives the entire gesture as one group.
   hide(b,n=>n.isMesh&&(n.geometry?.attributes?.color&&Math.abs(n.position.x)<.01&&Math.abs(n.position.y)<.01||near(n.position.x,.96)&&near(n.position.y,1.1)));
   const hand=G(b,.96,1.1,0); O(hand,'#efaa21',0,0,.02,.36,.34,.35);
   for(const [x,y,rot] of [[.08,.23,-.35],[.24,.12,-.90]])O(hand,'#ffd63e',x,y,.06,.15,.36,.15).rotation.z=rot;
   O(hand,'#ffc538',-.11,.02,.16,.13,.25,.14).rotation.z=.15;O(hand,'#d8931c',.10,-.09,.18,.17,.13,.07);
  }else if(id===25){
   // Valdete's illustrated brown curls, aqua crown, open joyful face and
   // wave-shaped scepter. Remove the old slit lip and tiny gem earrings.
   hide(h,n=>n.isMesh&&Math.abs(n.position.x)<.20&&n.position.y<-.14&&n.position.z>.52&&n.scale.x<.40);
   hide(h,n=>n.isMesh&&Math.abs(n.position.x)<.25&&n.position.y<-.12&&n.position.y>-.36&&n.position.z>.46&&n.scale.x<.7);
   flatFace801(h,id,{eyeW:.40,eyeH:.45,iris:'#5bdaf4',mouth:[-.205,.53,.32],cheeks:[.37,-.08]});
   side(s=>{O(h,'#ffd151',s*.59,-.18,.22,.22,.24,.12);O(h,'#37d8e7',s*.59,-.18,.30,.15,.17,.068);O(h,white,s*.59-.026,-.121,.337,.057,.048,.016,true);});
   hide(h,n=>n.isMesh&&n.position.y>.62&&n.position.z>.1&&Math.abs(n.position.x)<.6);
   const crown=[[-.47,0],[-.50,.27],[-.36,.18],[-.22,.43],[-.07,.22],[.10,.47],[.25,.20],[.38,.36],[.51,.15],[.44,0]];
   const band=R(h,'#36b4cb',0,.67,.02,1.05,1.05,.88);band.rotation.x=Math.PI/2;
   for(let j=0;j<5;j++){const a=(j-2)*.48,x=Math.sin(a)*.43,z=Math.cos(a)*.36;
    const p=G(h,x,.77,z);p.rotation.y=a;
    J(p,'#16738c',0,.02,0,.20,.32+(j===2?.09:0),.17);
    J(p,'#75eff9',0,.035,.055,.16,.28+(j===2?.09:0),.12);
   }
   for(const arm of rig.arms||[]){const q=arm.position.x<0?-1:1;for(const n of arm.children)if(n.isMesh&&n.position.y<-.38){n.material=materials['#fff8e9false']??new T.MeshStandardMaterial({color:'#fff8e9',roughness:.52});}O(arm,'#fff8e9',q*.21,-.43,.20,.33,.29,.29);for(let j=-1;j<=1;j++)O(arm,'#ede7dd',q*.21+j*.078,-.50,.29,.081,.10,.065);}
   if(g){hide(g,n=>n.isMesh&&n.position.y>.0);const q=G(g,0,.21,.18);O(q,'#1f7db2',0,0,0,.69,.69,.30);R(q,'#ebffff',0,0,.12,.70,.70,.46);O(q,'#329ee2',0,0,.16,.51,.51,.10);
    curve(q,'valwave','#85f8ff',[[-.21,-.14,.22],[-.03,-.22,.22],[.20,-.11,.22],[.15,.10,.22],[.015,.14,.22],[-.07,.02,.22],[.025,-.015,.22]],.055,true);
    O(q,white,-.12,.12,.24,.10,.065,.032,true);}
  }else if(id===26){
   // Match the portrait's yellow gloves, dark-blue cap with a gold star,
   // warm cheeks and actual smooth two-tone boomerang.
   hide(h,n=>n.isMesh&&n.position.z>.58&&Math.abs(n.position.x)<.21&&n.position.y<-.15&&n.position.y>-.47);
   flatFace801(h,id,{positions:[[-.27,.16],[.27,.16]],eyeW:.44,eyeH:.46,iris:'#644087',mouth:[-.215,.73,.38],cheeks:[.43,-.13]});
   for(const arm of rig.arms||[]){for(const n of arm.children)if(n.isMesh&&n.position.y<-.47&&n.scale.x<.42){n.material=materials['#ffd744false']??new T.MeshStandardMaterial({color:'#ffd744',roughness:.52});}}
   hide(h,n=>n.isMesh&&n.position.y>.60&&n.position.z<.40);
   const cap=G(h,-.13,.67,-.045);cap.rotation.z=.12;
   O(cap,'#192c50',0,.045,0,.75,.24,.71);O(cap,'#294e80',0,.17,-.055,.68,.32,.62);
   O(cap,'#172741',0,.045,.18,.75,.10,.68);
   extrusion(cap,'gente-star',gold,[[0,.14],[.042,.045],[.14,.035],[.063,-.022],[.09,-.125],[0,-.06],[-.09,-.125],[-.063,-.022],[-.14,.035],[-.042,.045]],0,.19,.28,.87,.87,.55,null,true);
   if(g){hide(g,n=>n.isMesh||n.isGroup);const q=G(g,0,.02,.20);curve(q,'bumerangue-gold','#ffcc2e',[[-.25,-.07,.14],[.03,.13,.22],[.35,.16,.28],[.43,-.17,.34]],.073);O(q,'#263e72',-.25,-.07,.14,.15,.14,.15);O(q,'#263e72',.43,-.17,.34,.15,.15,.15);}
  }else if(id===27){
   // Zíper: cheerful bunny open mouth and paired rosy whisker stripes,
   // sculpted gold needle eye and actual curved sewn turquoise ribbon.
   hide(h,n=>n.isMesh&&Math.abs(n.position.x)<.16&&n.position.y<-.16&&n.position.z>.67&&n.scale.x<.20);
   flatFace801(h,id,{eyeW:.36,eyeH:.41,iris:'#35b9b9',mouth:[-.22,.46,.29],cheeks:[.36,-.12]});
   side(s=>{for(let j=0;j<2;j++)O(h,'#e883a6',s*.36,-.145-j*.10,.716,.23,.057,.052).rotation.z=s*.17;});
   const zip=G(b,0,1.02,.47);B(zip,'#c08522',0,0,0,.23,.29,.105);B(zip,'#ffca3a',0,0,.062,.186,.24,.06);O(zip,'#2b2936',0,.025,.105,.069,.08,.023);B(zip,'#2b2936',0,-.028,.119,.048,.085,.025);
   if(g){const q=G(g,0,.03,.05);R(q,'#ffcf4c',0,.09,.13,.23,.40,.40).rotation.x=.26;curve(q,'zip-thread','#22cabd',[[0,.08,.16],[.17,.38,.20],[.47,.44,.35],[.68,.24,.52],[.63,-.05,.65],[.30,-.22,.77]],.044);for(let j=0;j<5;j++)O(q,'#a6fff1',.16+j*.095,.36+.08*Math.sin(j*.6),.22+j*.088,.044,.075,.035,true).rotation.z=-.7;}
  }else if(id===28){
   // Batuque has the large round hand drum and pink-headed drum mallet.
   // Real held equipment keeps body / wrist motion and no airborne notes.
   const chest=G(b,0,.87,.59);R(chest,'#f6b22f',0,0,.10,1.02,1.02,.58);O(chest,'#b02b75',0,0,.13,.82,.82,.12);O(chest,'#d3478d',-.12,.15,.20,.40,.33,.07);for(let j=0;j<9;j++){const t=j*Math.PI*2/9;O(chest,'#ffd257',.47*Math.sin(t),.47*Math.cos(t),.155,.083,.083,.08);}
   if(g){const mal=G(g,0,.02,.07);line(mal,'#b56829',[0,-.14,0],[.18,.52,.12],.14);line(mal,'#ffe09b',[.02,-.06,.065],[.18,.49,.18],.06);O(mal,'#bd2266',.20,.55,.13,.30,.30,.30);O(mal,'#fa4697',.19,.59,.18,.25,.24,.23);O(mal,'#ffb1d4',.13,.65,.28,.091,.065,.033,true);}
  }else if(id===29){
   // Nimbus aviator's open smiling cloud face, true gold framed glasses
   // with bright blue lens, matching turbine and white cotton curls.
   hide(h,n=>n.isMesh&&Math.abs(n.position.x)<.16&&n.position.y<-.13&&n.position.z>.59&&n.scale.x<.30);
   flatFace801(h,id,{eyeW:.36,eyeH:.40,iris:'#35bfea',mouth:[-.18,.49,.29],mouthProject:(x,y)=>.49+.11*Math.sqrt(Math.max(0,1-(x/.48)**2-((y+.19)/.23)**2))+.025,teeth:false,cheeks:[.39,-.13]});
   hide(h,n=>n.isMesh&&n.position.y>.24&&n.position.y<.55&&n.position.z>.50&&Math.abs(n.position.x)<.46&&n.scale.x<.62);
   const fit=faceProjector801(h);
   side(s=>{const x=s*.26,y=.40;
    pigment801(h,id,'goggle-frame'+s,'#1c335b',fit,x,y,.45,.30,.014);
    pigment801(h,id,'goggle-gold'+s,'#ffcb3f',fit,x,y,.40,.26,.019);
    pigment801(h,id,'goggle-lens'+s,'#2382c1',fit,x,y,.32,.19,.025);
    pigment801(h,id,'goggle-reflect'+s,'#adfaff',fit,x-.057,y+.04,.13,.057,.029);
   });
   if(g){R(g,'#ffcf26',0,0,.53,.72,.72,.37);R(g,'#74e8ff',0,0,.57,.63,.63,.35,true);}
  }
  return rig;
 }
 return {apply};
})();
