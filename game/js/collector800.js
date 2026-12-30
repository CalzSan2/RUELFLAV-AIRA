'use strict';
// Hand-authored collector costumes. The common Relicário intentionally keeps
// its modest original appearance; the upper tiers transform garment, helmet,
// equipment and silhouette. Every attachment follows a moving 3D joint.
const collector800=(()=>{
 const made=new WeakSet(),buffers=new Map(),renderMats=new Map();
 const part=(g,k,c,x,y,z,w,h,d,flat=false)=>{const mesh=shape(g,k,c,x,y,z,w,h,d,flat);made.add(mesh);return mesh};
 const sphere=(g,c,x,y,z,w,h=w,d=w,flat=false)=>{const m=part(g,'orb',c,x,y,z,w,h,d,flat);m.geometry=geometries.collector811Smooth??=new T.SphereGeometry(.5,20,14);return m};
 const box=(g,c,x,y,z,w,h,d,flat=false)=>{const m=part(g,'box',c,x,y,z,w,h,d,flat);m.geometry=round61();return m};
 const cyl=(g,c,x,y,z,w,h,d=w,flat=false)=>part(g,'cyl',c,x,y,z,w,h,d,flat);
 const gem=(g,c,x,y,z,w,h=w,d=w,flat=false)=>part(g,'gem',c,x,y,z,w,h,d,flat);
 const rod=(g,c,a,b,w)=>{const d=new T.Vector3(...b).sub(new T.Vector3(...a)),m=cyl(g,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,d.length(),w);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m;};
 const torus=(g,c,x,y,z,r,t,flat=false)=>{const key='collector800/ring/'+r+'/'+t;const m=part(g,'orb',c,x,y,z,1,1,1,flat);m.geometry=geometries[key]??=new T.TorusGeometry(r,t,8,30);return m};
 const shell=(g,c,key,points,depth=.12)=>{let geo=geometries[key];if(!geo){const s=new T.Shape();s.moveTo(...points[0]);for(let i=1;i<points.length;i++)s.lineTo(...points[i]);s.closePath();geo=new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSegments:2,bevelSize:.036,bevelThickness:.025,curveSegments:4});geometries[key]=geo;}const m=part(g,'box',c,0,0,-depth/2,1,1,1);m.geometry=geo;return m;};
 function clean(rig){const keep=new Set([rig.head,rig.gun,...(rig.arms||[])]);const holds=o=>[...keep].some(k=>{for(let v=k;v;v=v.parent)if(v===o)return true;return false;});for(const o of [...rig.body.children])if(!holds(o))o.visible=false;for(const o of [...rig.head.children])if(o.isMesh&&o.position.y>.36&&o.position.z<.45)o.visible=false;for(const o of [...rig.gun.children])o.visible=false;}
 function curvedFin(g,c,side,kind){const key='col800/curvedFin/'+side+'/'+kind;let geo=geometries[key];if(!geo){const z=new T.Shape();z.moveTo(0,-.24);z.bezierCurveTo(side*.11,-.20,side*.30,-.13,side*.45,.19);z.bezierCurveTo(side*.52,.31,side*.48,.43,side*.38,.38);z.bezierCurveTo(side*.20,.30,side*.10,.24,0,.20);z.closePath();geo=new T.ExtrudeGeometry(z,{depth:.15,bevelEnabled:true,bevelSize:.065,bevelThickness:.035,bevelSegments:3,curveSegments:13});geometries[key]=geo;}const n=part(g,'box',c,0,0,-.08,1,1,1);n.geometry=geo;return n;}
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
   const ear=group(g,side*.52,.015,.065);ear.rotation.z=-side*.24;ear.scale.setScalar(aquatic?.54:.34);curvedFin(ear,skin,side,kind);const inner=sphere(ear,aquatic?'#52a7b4':'#bd82b2',side*.20,.13,.085,.23,.17,.08);inner.rotation.z=side*.28;
   sphere(g,skin,side*.35,-.08,.39,.43,.34,.33);sphere(g,light,side*.405,-.04,.525,.19,.11,.063);
   const sock=sphere(g,shade,side*.29,.20,.495,.405,.34,.094);sock.rotation.z=-side*.10;
   const eyeShell=sphere(g,white,side*.29,.205,.535,.348,.290,.052);eyeShell.rotation.z=-side*.10;
   sphere(g,iris,side*.29+.019,.21,.562,.185,.233,.037);sphere(g,ink,side*.29+.025,.208,.586,.090,.166,.026);sphere(g,white,side*.29-.023,.257,.60,.057,.061,.019,true);
   const brow=sphere(g,shade,side*.29,.388,.48,.40,.105,.11);brow.rotation.z=-side*.20;
   const fang=part(g,'cone',white,side*.20,-.245,.596,.105,.225,.13);fang.rotation.z=-side*.21;
   if(aquatic){for(let i=0;i<3;i++){const line=sphere(g,'#2e8b8a',side*.42,-.015-i*.064,.50,.12,.032,.035);line.rotation.z=-side*.27;}}
  }
  sphere(g,ink,0,-.287,.56,.49,.131,.08);sphere(g,skin,0,-.344,.563,.40,.077,.07);sphere(g,'#f2b7a3',0,-.30,.605,.15,.052,.035);
  if(!aquatic){const ring=torus(g,edge,-.28,.21,.64,.22,.021);ring.scale.y=.88;}
  return g;
 }
 // Open-face, genuinely volumetric hood/helmet. A sequence of closed cross
 // sections runs from the face aperture around the entire skull and down
 // into the nape. No extruded face-ring or disconnected sphere/lid.
 function headWrap(parent,kind,evolved=false){
  const archive=kind==='archive',key='collector811/wrap/'+kind+'/'+Number(evolved);
  let geo=geometries[key],hem=geometries[key+'/hem'];
  const rows=archive?[
   [.658,.72,-.57,.56,.10],[.727,.90,-.63,.43,.13],[.807,1.02,-.68,.19,.14],
   [.855,1.00,-.76,-.09,.10],[.838,.86,-.82,-.36,.02],[.709,.69,-.82,-.58,-.09],
   [.478,.43,-.67,-.73,-.14],[.205,.05,-.49,-.81,-.16],[.008,-.15,-.165,-.85,-.16]
  ]:[
   [.646,.53,-.48,.54,.035],[.724,.61,-.54,.43,.025],[.765,.68,-.59,.22,.010],
   [.786,.69,-.61,-.04,-.015],[.756,.60,-.60,-.28,-.025],[.60,.46,-.48,-.48,-.025],
   [.40,.28,-.34,-.61,-.035],[.14,.05,-.17,-.68,-.045],[.008,-.045,-.06,-.71,-.05]
  ];
  const colorA=new T.Color(archive?(evolved?'#693194':'#49246f'):(evolved?'#227888':'#1a637a')),colorB=new T.Color(archive?(evolved?'#b267c9':'#8b4bb1'):(evolved?'#74e2d4':'#4dc7c0')),shadeCol=new T.Color(archive?'#2d1947':'#143146');
  const N=48,point=(r,i)=>{const [rx,top,bottom,z,lean]=rows[r],a=i/N*Math.PI*2,q=Math.cos(a),x=Math.sin(a),v=q>=0?Math.pow(q,archive?1.65:.94):q;
   // Sculpted pleats repeat gently below cheek height and deepen into the
   // back. The point at the hood's crown leans off-center like real cloth.
   const pleat=archive?(r===0?0:.018*Math.sin(a*9+r*.8)*(1-q*.45)*Math.sin(Math.PI*r/(rows.length-1))):0;
   const y=(top+bottom)/2+v*(top-bottom)/2+pleat;
   const topTaper=archive?1-.29*Math.max(0,q):1,frontCurve=(archive?Math.max(0,1-r/3):0)*(q>=0?.11*q:-.20*(1-Math.abs(x)));
   return new T.Vector3(x*(rx+pleat)*topTaper+lean*Math.max(0,q)*Math.min(1,rx/.50),y,z+frontCurve-(q<-.15?.040*(1-Math.abs(x))*Math.max(0,1-r/(rows.length-1)):0)+pleat*.65);
  };
  if(!geo){const xyz=[],colors=[],indices=[];
   for(let r=0;r<rows.length;r++)for(let i=0;i<N;i++){const v=point(r,i),a=i/N*Math.PI*2,fade=Math.min(1,(rows.length-1-r)/3),lit=.32+fade*(.19*Math.max(0,Math.cos(a))+(archive?.11*Math.cos(a*7+r*.63):0)),c=colorA.clone().lerp(colorB,Math.max(.05,lit)).lerp(shadeCol,.12*fade*Math.max(0,-Math.cos(a)));xyz.push(...v.toArray());colors.push(c.r,c.g,c.b);
    if(r){const b=r*N+i,n=r*N+(i+1)%N;indices.push(n,b,b-N,n,b-N,n-N);}
   }
   // The rear pole is fully watertight; periodic angular indexing avoids a
   // duplicate-normal seam and a visible radial pinch in the back.
   const end=rows[rows.length-1],cap=xyz.length/3,c=colorA.clone().lerp(colorB,.32);xyz.push(0,(end[1]+end[2])/2,end[3]-.018);colors.push(c.r,c.g,c.b);for(let i=0;i<N;i++)indices.push((rows.length-1)*N+i,(rows.length-1)*N+(i+1)%N,cap);
   geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(indices);geo.computeVertexNormals();geometries[key]=geo;
   // Archive trim follows only the sides and peak, ending at the neckline;
   // it is not a circular helmet opening or a solid plate under the chin.
   const front=archive?Array.from({length:35},(_,i)=>point(0,(i-17)*.93)):Array.from({length:N},(_,i)=>point(0,i));hem=new T.TubeGeometry(new T.CatmullRomCurve3(front,!archive),70,archive?.021:.035,8,!archive);geometries[key+'/hem']=hem;
  }
  let mat=renderMats.get('fabric/'+kind);if(!mat){mat=new T.MeshStandardMaterial({vertexColors:true,roughness:archive?.87:.48,metalness:archive?.02:.25,side:T.DoubleSide});renderMats.set('fabric/'+kind,mat)}
  const m=new T.Mesh(geo,mat);m.name=archive?'collector:continuous hood':'collector:continuous diving hood';parent.add(m);
  const h=new T.Mesh(hem,materials['#e7c77bfalse']??=new T.MeshStandardMaterial({color:'#e7c77b',roughness:.65,metalness:.18}));h.name='collector:sewn opening edge';parent.add(h);return m;
 }
 function clothBody(parent,key,rows,palette){
  let geo=geometries[key];if(!geo){const N=48,pos=[],col=[],idx=[],base=new T.Color(palette[0]),high=new T.Color(palette[1]),dark=new T.Color(palette[2]);
   for(let j=0;j<rows.length;j++)for(let i=0;i<=N;i++){const [y,rx,rz,z]=rows[j],a=i/N*Math.PI*2,flute=1+.047*Math.sin(a*10+j*.6),rag=j===0?.055*Math.sin(a*6):0;pos.push(Math.sin(a)*rx*flute,y+rag,z+Math.cos(a)*rz*flute);const c=base.clone().lerp(high,.22+.20*Math.sin(a*10+j*.6)).lerp(dark,.17+.12*Math.max(0,-Math.cos(a)));col.push(c.r,c.g,c.b);if(j&&i){const b=j*(N+1)+i;idx.push(b,b-1,b-N-1,b-1,b-N-2,b-N-1);}}
   geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(idx);geo.computeVertexNormals();geometries[key]=geo;
  }
  let mat=renderMats.get('robe');if(!mat){mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.90,side:T.DoubleSide});renderMats.set('robe',mat)}const m=new T.Mesh(geo,mat);m.name='collector woven robe';parent.add(m);return m;
 }
 function cord(parent,key,col,points,r=.025){let geo=geometries[key];if(!geo){geo=new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q))),24,r,8,false);geometries[key]=geo;}const m=part(parent,'box',col,0,0,0,1,1,1);m.geometry=geo;return m;}
 // Per joint only: cache vertex-colored static costume parts; custom moving
 // book leaves and fins remain separate groups. Transparency stays independent.
 function batch(rig,key){const parents=[];rig.a.traverse(n=>{if(n.isGroup&&n.visible)parents.push(n)});const pos=new T.Vector3(),normal=new T.Vector3(),nm=new T.Matrix3();
  parents.forEach((p,i)=>{const sets=new Map();for(const m of p.children){if(!made.has(m)||!m.visible||m.material.transparent||m.geometry.attributes.color||m.userData.collectorMoving||!m.geometry.attributes.normal)continue;const k=m.material.isMeshBasicMaterial?'lit':'solid';if(!sets.has(k))sets.set(k,[]);sets.get(k).push(m);}
   for(const [k,list] of sets){if(list.length<2)continue;const id=key+'/'+i+'/'+k;let geo=buffers.get(id);if(!geo){const xyz=[],nr=[],rgb=[];for(const m of list){m.updateMatrix();nm.getNormalMatrix(m.matrix);const a=m.geometry.attributes.position,b=m.geometry.attributes.normal,index=m.geometry.index,c=m.material.color,count=index?index.count:a.count;for(let j=0;j<count;j++){const v=index?index.getX(j):j;pos.fromBufferAttribute(a,v).applyMatrix4(m.matrix);normal.fromBufferAttribute(b,v).applyMatrix3(nm).normalize();xyz.push(...pos.toArray());nr.push(...normal.toArray());rgb.push(c.r,c.g,c.b);}}geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('normal',new T.Float32BufferAttribute(nr,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeBoundingSphere();buffers.set(id,geo);}
    let mat=renderMats.get('batch/'+k);if(!mat){mat=k==='lit'?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshStandardMaterial({vertexColors:true,roughness:.65,metalness:.11});renderMats.set('batch/'+k,mat)}
    const m=new T.Mesh(geo,mat);m.name='collector static costume';for(const o of list)p.remove(o);p.add(m);
   }
  });
 }
 function sentinela(rig,evolved=false){
  clean(rig);replaceHead(rig);replaceLimbs(rig);const {body,head,gun,arms,legs}=rig,navy='#182e45',teal='#176b80',bright=evolved?'#69d9d0':'#39b8bb',shellCol=evolved?'#d3fff0':'#a4f2e2',metal='#e0c081',ink='#0a253b',electric=evolved?'#b8fff7':'#6dfcfa';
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
    const fin=group(head,side*.58,.12,-.22);fin.rotation.y=side*.42;fin.rotation.z=-side*.16;fin.scale.setScalar(.72);curvedFin(fin,teal,side,'helmet');rod(fin,bright,[0,-.13,.10],[side*.23,.18,.10],.056);
    const pack=group(body,side*.35,.91,-.49);cyl(pack,navy,0,0,0,.41,1.04,.41);cyl(pack,bright,0,0,.01,.37,.86,.37);cyl(pack,metal,0,.41,0,.42,.11,.42);torus(pack,navy,0,.19,.16,.14,.035);
    rod(body,metal,[side*.35,1.38,-.44],[side*.51,1.40,.08],.105);rod(body,teal,[side*.51,1.40,.08],[side*.62,1.17,.26],.10);
  }
  beastMask(head,teal,metal,ink,electric,'abyss');
  const casque=group(head);headWrap(casque,'diver',evolved);for(const side of [-1,1]){const visor=group(head,side*.29,.46,.44);visor.rotation.z=side*.14;torus(visor,metal,0,0,0,.13,.037);sphere(visor,bright,0,0,.023,.23,.23,.072);sphere(visor,'#b7fff2',-.035,.048,.067,.073,.062,.019,true);}
  const dorsal=group(head,0,.55,-.12);for(let i=0;i<3;i++){const n=group(dorsal,0,-i*.030,-i*.19);const fin=sphere(n,i%2?'#7ae5dd':bright,0,.13,-.03,.20,.30-i*.055,.21);fin.rotation.x=-.54-i*.11;}
  const stalk=group(head,.11,.57,.10);rod(stalk,bright,[0,0,0],[.03,.22,.06],.10);sphere(stalk,'#c3ffed',.05,.24,.085,.19,.19,.18,true);
  for(const side of [-1,1]){const arm=arms[side===-1?0:1];if(arm){sphere(arm,navy,side*.12,-.22,.05,.42,.52,.43);sphere(arm,bright,side*.20,-.43,.16,.47,.35,.48);for(let i=0;i<3;i++){const claw=shape(arm,'cone',metal,side*.20+(i-1)*.11,-.54,.34,.10,.20,.13);claw.rotation.x=-.45;}}}

  // Pressure vessel holds a luminous animated jellyfish; the cage is part of the hand-held weapon.
  const vessel=group(gun,.12,.02,.40);vessel.rotation.z=-.11;cyl(vessel,navy,0,-.25,0,.77,.23,.77);cyl(vessel,metal,0,-.12,0,.70,.11,.70);torus(vessel,metal,0,.28,0,.33,.065).rotation.x=Math.PI/2;
  for(let i=0;i<4;i++){const a=i*Math.PI/2;rod(vessel,bright,[Math.cos(a)*.33,-.10,Math.sin(a)*.33],[Math.cos(a)*.34,.33,Math.sin(a)*.34],.08);}
  sphere(vessel,electric,0,.10,0,.59,.65,.59,true).material= (materials.collector800Glass??=new T.MeshStandardMaterial({color:electric,transparent:true,opacity:.19,depthWrite:false,emissive:electric,emissiveIntensity:.25,roughness:.25}));
  const jelly=group(vessel,0,.12,0),tentacles=[];sphere(jelly,electric,0,.10,0,.41,.25,.41,true);sphere(jelly,'#e0ffff',-.07,.16,.12,.12,.08,.06,true);for(let i=0;i<5;i++){const a=i*Math.PI*2/5;const t=group(jelly,Math.cos(a)*.13,.015,Math.sin(a)*.13);tentacles.push(t);rod(t,'#50e6e7',[0,0,0],[.055,-.19,.035],.047);sphere(t,electric,.055,-.19,.035,.08,.091,.08,true);}
  box(vessel,navy,0,.44,0,.56,.16,.59);torus(vessel,metal,0,.58,0,.15,.04);rig.skinMotion800=(t,p)=>{stalk.rotation.z=.14*Math.sin(t*2.5);dorsal.rotation.x=.1*Math.sin(t*3);jelly.position.y=.12+Math.sin(t*3)*.065;jelly.rotation.y=t*.7;tentacles.forEach((n,i)=>n.rotation.z=Math.sin(t*4+i)*.22);};rig.skinDesign800='Sentinela Abissal • cápsula de medusa';
 }
 function arquivista(rig,evolved=false){
  clean(rig);replaceHead(rig);replaceLimbs(rig);
  const {body,head,gun,arms,legs}=rig,ink='#241630',purple=evolved?'#60328c':'#482766',velvet=evolved?'#a35db6':'#79509e',gold='#dcb55f',paper='#fff2cd',spirit=evolved?'#b2fff6':'#80e7cf',shadow='#342044';
  // The scholar wears a real robe, continuous around the body. The dress
  // sculpts the broad shoulder line and folds taper down into a woven hem.
  const torso=group(body);sphere(torso,ink,0,.80,-.03,1.29,1.27,1.01);clothBody(torso,'collector811/robe/'+Number(evolved),[[.22,.59,.48,-.025],[.39,.67,.51,-.025],[.61,.61,.49,-.015],[.92,.56,.44,.00],[1.15,.55,.43,-.01],[1.29,.44,.37,-.03]],[purple,velvet,shadow]);
  const neck=group(body,0,1.21,-.015);
  // Fitted mantle caps the shoulders; it is a rounded cloth garment rather
  // than a disconnected cape or set of floating plates.
  clothBody(neck,'collector811/mantle/'+Number(evolved),[[-.27,.655,.48,-.02],[-.16,.71,.50,-.03],[-.04,.69,.48,-.035],[.105,.57,.42,-.04],[.20,.40,.31,-.04]],[velvet,purple,ink]);
  // Continuous gold stitching follows the garment rim and belt.
  const hem=group(torso,0,.24,-.025);let hemGeo=geometries.collector811RobeHem;if(!hemGeo){const pts=[];for(let j=0;j<48;j++){const a=j*Math.PI/24,f=1+.047*Math.sin(a*10);pts.push(new T.Vector3(Math.sin(a)*.595*f,.045*Math.sin(a*6),Math.cos(a)*.481*f));}hemGeo=new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),64,.018,8,true);geometries.collector811RobeHem=hemGeo;}const trim=part(hem,'box',gold,0,0,0,1,1,1);trim.geometry=hemGeo;
  const strap=group(body,0,.58,.03);sphere(strap,ink,0,0,0,1.26,.19,.96);box(strap,gold,0,0,.51,.27,.20,.12);box(strap,shadow,0,0,.582,.17,.125,.045);gem(strap,spirit,0,.006,.61,.105,.125,.075,true);
  for(const side of [-1,1]){
   const seam=group(body,side*.28,1.22,.39);seam.rotation.z=side*.25;
   cord(seam,'collector811/trim/'+side,gold,[[side*.10,.03,.05],[side*.09,-.22,.08],[side*.025,-.45,.11],[-side*.03,-.68,.11],[-side*.045,-.90,.08]],.028);
   cord(seam,'collector811/stitch/'+side,velvet,[[side*.04,-.05,.05],[side*.025,-.23,.10],[-side*.02,-.46,.10],[-side*.08,-.73,.09]],.053);
   for(let i=0;i<3;i++)gem(seam,i===1?spirit:gold,-side*.05,-.14-i*.17,.135,.09,.125,.06,i===1);
   // Existing arm pivot remains; old skin surface no longer intersects cuffs.
   const arm=arms?.[side===-1?0:1];
   if(arm){sphere(arm,purple,side*.07,-.125,0,.44,.49,.46);sphere(arm,velvet,side*.16,-.27,.065,.43,.40,.46).rotation.z=side*.19;
    sphere(arm,shadow,side*.21,-.39,.10,.46,.22,.47);sphere(arm,gold,side*.21,-.405,.125,.45,.085,.46);sphere(arm,'#bfa0c6',side*.24,-.47,.21,.44,.34,.44);
    for(let j=-1;j<=1;j++)sphere(arm,'#f1deed',side*.24+j*.11,-.48,.39,.10,.13,.105);
   }
   const foot=legs?.[side===-1?0:1];if(foot){sphere(foot,shadow,0,-.06,0,.39,.53,.43);sphere(foot,ink,0,-.28,.10,.57,.29,.65);sphere(foot,gold,0,-.36,.13,.55,.08,.68);sphere(foot,velvet,0,-.21,.27,.43,.15,.29);}
   const clasp=group(body,side*.42,.83,.43);sphere(clasp,shadow,0,0,0,.16,.20,.12);sphere(clasp,gold,0,0,.06,.12,.13,.06);gem(clasp,spirit,0,0,.10,.065,.07,.035,true);
  }
  // A scholar's attached leather folio and rolled parchment sit at the side
  // of the belt; straps visible in side view. No decorative orbiting objects.
  const p=group(body,-.49,.74,-.28);p.rotation.z=-.18;
  box(p,shadow,0,0,0,.37,.50,.27);box(p,gold,0,.205,.015,.36,.085,.29);box(p,purple,0,.09,-.144,.31,.25,.035);box(p,gold,0,.08,-.17,.11,.12,.028);
  const scroll=group(body,.40,.87,-.38);scroll.rotation.z=.28;cyl(scroll,shadow,0,0,0,.25,.59,.25);cyl(scroll,paper,0,0,0,.20,.52,.20);cyl(scroll,gold,0,.25,0,.25,.08,.25);cyl(scroll,gold,0,-.25,0,.25,.08,.25);box(scroll,ink,0,-.02,.10,.23,.12,.13);
  // The hood is attached to head and drapes around its entire volume. Its
  // lower side/back overlaps the shoulder mantle naturally. Organic face is
  // uncovered and recognisable, with tusks, eyelids, cheeks, nose and mouth.
  beastMask(head,purple,gold,ink,spirit,'archive');const hood=group(head,0,.025,-.015);headWrap(hood,'archive',evolved);
  for(const side of [-1,1]){const stitch=group(hood,side*.54,.25,.48);for(let j=0;j<4;j++){gem(stitch,j===1?spirit:gold,side*(.04- j*.012),-.08*j,0,.045,.066,.025,j===1);}}
  // One tiny gold cloth clasp above the brow, seated directly on the hem.
  const seal=group(hood,.075,.61,.55);sphere(seal,gold,0,0,0,.16,.17,.075);gem(seal,spirit,0,0,.048,.083,.102,.045,true);
  // A functional handheld grimoire. Spine, covers and stacked pages have
  // real thickness and are legible from the back and profile too.
  const hand=group(gun,.09,-.095,.04);rod(hand,shadow,[0,-.075,-.015],[.04,.08,.29],.16);rod(hand,gold,[0,-.04,.015],[.04,.055,.27],.075);
  const book=group(gun,.12,.08,.39);book.rotation.x=-.09;book.rotation.z=-.12;
  box(book,shadow,0,0,-.02,.14,.61,.30);box(book,gold,0,0,.035,.105,.55,.20);const leaves=[];
  for(const side of [-1,1]){
    const leaf=group(book,0,0,0);leaf.rotation.y=side*.34;
    box(leaf,ink,side*.23,0,-.08,.46,.63,.14);
    box(leaf,velvet,side*.23,0,-.163,.43,.58,.06);
    box(leaf,gold,side*.23,0,-.204,.11,.45,.036);
    const j=gem(leaf,spirit,side*.23,0,-.229,.18,.22,.035,evolved);j.rotation.y=Math.PI;
    box(leaf,'#be9e69',side*.23,0,.01,.425,.585,.16);
    box(leaf,paper,side*.23,0,.101,.402,.54,.045);
    for(let k=0;k<5;k++){box(leaf,k===0?purple:'#a68a67',side*.23,.18-k*.085,.138,k===0?.28:(k===4?.19:.31),k===0?.023:.014,.018);}
    for(const y of [-.26,.26])box(leaf,gold,side*.408,y,-.102,.065,.065,.18);
    leaves.push(leaf);
  }
  const turn=group(book,0,0,.13);turn.rotation.y=-.08;box(turn,paper,.17,0,0,.34,.53,.028);for(let j=0;j<4;j++)box(turn,'#b49b79',.17,.15-j*.08,.024,.245,.014,.012);
  // The spell seal is embedded in the page, not a detached floating rune.
  const glyph=group(book,.18,-.15,.17);torus(glyph,spirit,0,0,0,.077,.012,true);gem(glyph,spirit,0,0,.018,.065,.087,.03,true);
  rig.skinMotion800=(t,p)=>{const cast=Math.max(0,Math.min(1,p?.casting||0));const angle=.34+.05*Math.sin(t*2.0)+cast*.12;leaves.forEach((x,i)=>x.rotation.y=(i?1:-1)*angle);turn.rotation.y=.20+.55*Math.sin(t*1.4)+cast*.40;};
  rig.skinDesign800='Arquivista Supremo • capuz integral, manta de tecido e grimório encadernado';
 }
 function apply(rig,id,skin,matchStyle=false,evolved=false){if(id!==37||!skin||skin===1||rig.collector811)return rig;if(skin===2)sentinela(rig,evolved);else if(skin===3)arquivista(rig,evolved);else return rig;rig.collector811=true;batch(rig,skin+'/'+Number(evolved)+'/'+Number(!!matchStyle||rig.a.parent?.isGroup));return rig;}
 return {apply};
})();
