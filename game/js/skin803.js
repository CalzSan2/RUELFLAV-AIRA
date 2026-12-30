'use strict';
// 8.0.3 — faithful tailoring. The individual Xunk's native costume rig is
// the design source. Never discard heads, jaws, hair, arms, or weapons to
// replace them with a generic shell. Existing costume shapes are retained;
// premium detailing is attached to actual visible surfaces, not fixed world
// coordinates or mid-air objects.
const skin803=(()=>{
 const materials=new Map(),geometryCache=new Map(),panelCache=new Map(),colorCache=new WeakMap();
 const TIER={'Comum':1,'Rara':2,'Super-rara':2.5,'Épica':3,'Mítica':4,'Lendária':5,'Secreta':6,'Mega Rara':7};
 const special=new Set([4,7,8,11,24,27,34,36,37,39,40]);
 const getMat=(col,lit=false)=>{let k=col+'/'+lit,m=materials.get(k);if(!m){m=lit?new T.MeshBasicMaterial({color:col}):new T.MeshStandardMaterial({color:col,roughness:.54,metalness:.22,emissive:col,emissiveIntensity:.045});materials.set(k,m);}return m;};
 function visible(n,root){for(let p=n;p&&p!==root;p=p.parent)if(!p.visible)return false;return true}
 const meshList=(root,exclude=[])=>{const all=[];root.traverse(o=>{if(o.isMesh&&visible(o,root)&&!o.userData?.toonOutline711&&!o.material?.transparent&&!exclude.some(k=>{for(let p=o;p&&p!==root;p=p.parent)if(p===k)return true;return false;}))all.push(o)});return all};
 function boxOf(root,meshes){root.updateWorldMatrix(true,true);const inverse=new T.Matrix4().copy(root.matrixWorld).invert(),b=new T.Box3().makeEmpty();for(const m of meshes){if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();const q=m.geometry.boundingBox;if(q?.isEmpty())continue;b.union(q.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,m.matrixWorld)))}return b}
 function sample(root,meshes,x,y,back=false){
  const start=new T.Vector3(x,y,back?-7:7).applyMatrix4(root.matrixWorld),end=new T.Vector3(x,y,back?7:-7).applyMatrix4(root.matrixWorld);
  const rs=new T.Raycaster(start,end.sub(start).normalize(),0,16);const hit=rs.intersectObjects(meshes,false)[0];return hit?hit.point.clone().applyMatrix4(new T.Matrix4().copy(root.matrixWorld).invert()):null;
 }
 function shapeFor(mark){
  const shape=new T.Shape();let points=[];
  function polygon(n,r=1,inner=null,phase=Math.PI/2){return Array.from({length:inner?n*2:n},(_,i)=>{let a=phase+i*Math.PI*2/(inner?n*2:n),v=inner&&i%2?inner:r;return [Math.cos(a)*v,Math.sin(a)*v]})}
  if(['star','sun','crest'].includes(mark))points=polygon(mark==='sun'?10:5,1,.48);
  else if(['hex','scale','gem','pixel','fold','measure'].includes(mark))points=polygon(mark==='hex'?6:4,1,null,mark==='pixel'?Math.PI/4:Math.PI/2);
  else if(mark==='bolt')points=[[-.17,1],[.63,1],[.06,.21],[.65,.21],[-.57,-1],[-.10,-.10],[-.7,-.10]];
  else if(mark==='wave')points=[[-1,0],[-.58,.55],[-.2,.67],[.10,.30],[.47,-.06],[.95,.27],[.60,-.55],[.18,-.58],[-.16,-.23],[-.54,.03]];
  else if(mark==='leaf'||mark==='petal'||mark==='wing'||mark==='flame'){shape.moveTo(0,-.92);shape.bezierCurveTo(-1,-.15,-.55,.53,.3,.98);shape.bezierCurveTo(.93,.4,.74,-.27,0,-.92);return shape;}
  else if(mark==='eclipse'){shape.absarc(0,0,1,Math.PI*.38,Math.PI*1.62,false);shape.quadraticCurveTo(.86,-.5,.38,.93);return shape;}
  else if(mark==='flake'){points=polygon(6,1,.29);}
  else if(mark==='note'){points=[[-.57,-.72],[-.85,-.42],[-.65,-.08],[-.05,-.08],[-.05,.83],[.85,1],[.85,.57],[.35,.45],[.35,-.5],[.05,-.88]];}
  else if(mark==='rune'){points=[[-.55,1],[.05,.26],[.68,.85],[.8,.48],[.29,-.12],[.67,-.83],[.17,-1],[-.08,-.4],[-.63,-.9],[-.8,-.54],[-.40,.06],[-.88,.77]];}
  else if(mark==='paint'){points=polygon(7,1,.63);}
  else if(mark==='stripe'){points=[[-.8,.85],[-.28,.85],[.8,-.85],[.28,-.85]];}
  else points=polygon(18);
  points.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();return shape;
 }
 function badge(root,meshes,x,y,rad,mark,c,gl,depth,back=false){
  const hit=sample(root,meshes,x,y,back);if(!hit||rad<.025)return null;
  // Only if the nearby points touch the same actual surface, to avoid a badge
  // bridging holes or sitting across an unsupported shoulder.
  const dx=sample(root,meshes,x+rad*.45,y,back),dy=sample(root,meshes,x,y+rad*.45,back);
  if(!dx||!dy||Math.abs(dx.z-hit.z)>.15||Math.abs(dy.z-hit.z)>.15)return null;
  const group=new T.Group();group.name='skin803:costume seam / '+mark;root.add(group);group.position.copy(hit);group.position.z+=back?-.006:.006;
  if(back)group.rotation.y=Math.PI;
  const make=(mark,col,scale,z,lit)=>{let k=mark+'/'+depth,geo=geometryCache.get(k);if(!geo){geo=new T.ExtrudeGeometry(shapeFor(mark),{depth:depth,bevelEnabled:true,bevelSize:.035,bevelThickness:.025,bevelSegments:2,curveSegments:9});geometryCache.set(k,geo)}const mesh=new T.Mesh(geo,getMat(col,lit));mesh.scale.set(rad*scale,rad*scale,rad*.45);mesh.position.z=z;group.add(mesh);return mesh};
  make(mark,c,1,.0,false);const top=make(mark,gl,.68,.017,false);return {group,top}
 }
 // A tailored panel is a curved patch sampled onto the original torso.
 // No generic head/body shells: every vertex touches the costume or is
 // omitted, preserving existing anatomy, equipment and the skin silhouette.
 function tailoredPanel(root,meshes,cx,cy,w,h,col,style,back=false,offset=.012){
  const keyGeo=(root.userData.skin803FitKey||'')+'/'+[cx,cy,w,h,style,back,offset].map(v=>typeof v==='number'?v.toFixed(4):v).join('/');
  let geo=panelCache.get(keyGeo); if(geo===null)return null;
  if(!geo){const n=10,m=10,verts=[],idx=[],valid=[],sign=back?-1:1;
  const edge=u=>style==='lapel'?(.76-.43*Math.abs(u)):style==='leaf'?Math.sqrt(Math.max(0,1-u*u)):style==='shield'?1-.18*Math.abs(u):.94;
  for(let i=0;i<=n;i++){const u=i/n*2-1;for(let j=0;j<=m;j++){
   const v=j/m*2-1,x=cx+w*u*.5,y=cy+h*v*.5*edge(u);
   const pt=sample(root,meshes,x,y,back);valid.push(pt);verts.push(x,y,pt?pt.z+sign*offset:0);
   if(i&&j){const a=i*(m+1)+j,b=a-(m+1);if(valid[a]&&valid[b]&&valid[a-1]&&valid[b-1]){
    const zs=[verts[a*3+2],verts[b*3+2],verts[(a-1)*3+2],verts[(b-1)*3+2]];
    if(Math.max(...zs)-Math.min(...zs)<.075)idx.push(a,b,b-1,a,b-1,a-1);
   }}
  }}
  if(idx.length<42){panelCache.set(keyGeo,null);return null;}geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals();if(panelCache.size<3500)panelCache.set(keyGeo,geo);}
  const key='panel/'+col;let mat=materials.get(key);if(!mat){mat=new T.MeshStandardMaterial({color:col,roughness:.65,metalness:.12,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});materials.set(key,mat);}
  // Cache by authored costume geometry inputs only when stable; this patch is
  // per-rig and disposed with the other per-instance atlas parts.
  const patch=new T.Mesh(geo,mat);patch.name='skin803:tailored curved '+style;if(panelCache.get(keyGeo)!==geo)patch.userData.owned88=true;patch.userData.outline711=true;root.add(patch);return patch;
 }
 function curvedTrim(root,parts,pts,col,back=false,r=.024){
  const keyGeo=(root.userData.skin803FitKey||'')+'/trim/'+JSON.stringify([pts,back,r]);let geo=panelCache.get(keyGeo);if(geo===null)return null;if(!geo){const sign=back?-1:1,p=[];for(const [x,y] of pts){const hit=sample(root,parts,x,y,back);if(!hit)return null;p.push(new T.Vector3(x,y,hit.z+sign*.023))}
  for(let i=1;i<p.length;i++)if(p[i].distanceTo(p[i-1])>.24)return null;
  geo=new T.TubeGeometry(new T.CatmullRomCurve3(p),12,r,7,false);if(panelCache.size<3500)panelCache.set(keyGeo,geo);}const mesh=new T.Mesh(geo,getMat(col));if(panelCache.get(keyGeo)!==geo)mesh.userData.owned88=true;mesh.name='skin803:stitched trim';root.add(mesh);return mesh;
 }
 function accentSecret(root,parts,spec){
  // These secret skins share a vintage base garment with the common skin.
  // Change the material of the *existing torso* to the secret's authored
  // colorway rather than adding detached diamonds over the old appearance.
  const dest=new T.Color(spec.c),accent=new T.Color(spec.a),hsl={};
  for(const m of parts){if(m.material?.vertexColors&&m.geometry?.attributes?.color){
    const g=m.geometry.clone(),attr=g.attributes.color;for(let i=0;i<attr.count;i++){const c=new T.Color(attr.getX(i),attr.getY(i),attr.getZ(i));c.getHSL(hsl);if(hsl.s>.33&&hsl.l>.20&&hsl.l<.78){const newC=(hsl.l>.47?accent:dest).clone().multiplyScalar(.65+hsl.l*.70);c.lerp(newC,.76);attr.setXYZ(i,c.r,c.g,c.b)}}attr.needsUpdate=true;m.geometry=g;m.userData.owned88=true;
   }else if(m.material?.isMeshStandardMaterial&&m.material.color){const c=m.material.color;c.getHSL(hsl);if(hsl.s>.32&&hsl.l>.18&&hsl.l<.83){m.material=m.material.clone();m.material.color.lerp(hsl.l>.47?accent:dest,.73);}}
  }
 }
 function apply(rig,id,skin,matchStyle=false,evolved=false){
  if(!skin||!rig?.a||!rig.body||special.has(id)||id===8&&skin===8||id===11&&skin===9||id===19&&skin===6)return false;
  const look=A.looks(id).find(l=>l.i===skin),tier=TIER[look?.tier]||0,spec=skin800.recipe[id]?.[skin];if(!spec||!tier)return false;
  const family=skin800.families[spec.family]||skin800.families.aurora,mark=family[4],suit=family[1],backType=family[2],moves=[];
  // The old secret attachment is a spinning group placed alongside the
  // native model; the native outfit below already contains its own theme.
  // Do not hide physical arms/heads/weapons or any other existing geometry.
  if(rig.secret&&tier>=5)rig.secret.visible=false;
  if(skin===8&&[0,3,6].includes(id))for(const n of rig.head.children)if(n.isMesh&&Math.abs(n.position.x)<.02&&n.position.y>.90&&Math.abs(n.position.z-.38)<.04&&Math.abs(n.scale.y-.79)<.05)n.visible=false;
  // Low tiers keep their original authored variation. High tiers receive
  // theme-specific inset metal/enamel detail, never a replacement head or gun.
  if(tier>=2){
   const body=rig.body;body.userData.skin803FitKey=[id,skin,!!evolved,!!matchStyle,rig.a.parent?.isGroup===true].join('/');const parts=meshList(body,[rig.head,rig.gun,...(rig.arms||[]),...(rig.legs||[]),rig.secret].filter(Boolean)),b=boxOf(body,parts);
   if(!b.isEmpty()){
    const c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3()),radius=Math.min(.19, Math.max(.065, Math.min(s.x,s.y)*(.095+.013*tier))),y=c.y+Math.min(.14,s.y*.11);
    if(skin===8&&tier>=6){accentSecret(body,parts,spec);
      // The secret recipe also colors the actual upper helmet, fur or
      // headgear. Neutral face details, pupils and catchlights stay intact.
      accentSecret(rig.head,meshList(rig.head),spec);
    }
    if(tier>=3){
     const style=['armor','tech','space','scale','utility'].includes(suit)?'shield':['kimono','robe','coat','cloak','jacket','suit'].includes(suit)?'lapel':'leaf';
     const sizeX=Math.min(.88,s.x*.55),sizeY=Math.min(.59,s.y*.53);
     if(sizeX>.18&&sizeY>.15){
      tailoredPanel(body,parts,c.x,y-.035,sizeX,sizeY,spec.d,style);
      tailoredPanel(body,parts,c.x,y-.035,sizeX*.9,sizeY*.88,spec.c,style,false,.020);
      for(const sign of [-1,1]){
       const xx=c.x+sign*sizeX*.21;
       curvedTrim(body,parts,[[xx-sign*.06,y+sizeY*.27],[xx+sign*.03,y+sizeY*.13],[xx+sign*.06,y-sizeY*.14]],spec.a,false,tier>=5?.022:.014);
      }
      if(tier>=4)tailoredPanel(body,parts,c.x,y-.09,sizeX*.48,sizeY*.30,spec.a,mark==='leaf'?'leaf':'shield',false,.026);
      if(tier>=5){
       // Distinct cloak/back armour panel fits the existing rear silhouette.
       // It stays close to the body instead of hanging in space.
       const rearStyle=['longCoat','royalCape','ribbon','sail','board'].includes(backType)?'lapel':style;
       tailoredPanel(body,parts,c.x,y-.015,sizeX*.86,sizeY*.89,spec.d,rearStyle,true);
       tailoredPanel(body,parts,c.x,y-.015,sizeX*.68,sizeY*.75,spec.c,rearStyle,true,.023);
       for(const sign of [-1,1])curvedTrim(body,parts,[[c.x+sign*sizeX*.30,y+sizeY*.25],[c.x+sign*sizeX*.22,y],[c.x+sign*sizeX*.15,y-sizeY*.25]],spec.a,true,.021);
      }
     }
    }
    const patch=badge(body,parts,c.x,y,radius,mark,spec.d,spec.a,.18);
    if(tier>=3){
     // For each shoulder, use a contact point on the real skin surface. A
     // smaller mirrored detail feels manufactured, without covering the face.
     for(const sign of [-1,1])badge(body,parts,c.x+sign*s.x*.22,y-s.y*.13,radius*.48,mark,spec.c,spec.g,.15);
    }
    if(tier>=5){badge(body,parts,c.x,y,radius*.93,mark,spec.d,spec.a,.14,true);if(patch&&tier>=6)moves.push(t=>{patch.top.scale.z=radius*.45*(1+.10*Math.sin(t*3.1));});}
   }
   // Decorate an actual mounted prop with a matching motif, without hiding it
   // or making the projectile look different from the gameplay.
   if(tier>=4&&rig.gun){const p=meshList(rig.gun),b=boxOf(rig.gun,p);if(!b.isEmpty()){const c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3());badge(rig.gun,p,c.x,c.y,Math.min(.09,s.x*.15,s.y*.15),mark,spec.d,spec.g,.13);}}
  }
  rig.skin800={id,skin,tier:look.tier,name:look.name,theme:spec.family,faithful803:true};
  rig.skinMotion800=(t)=>{for(const f of moves)f(Number.isFinite(t)?t:0);};
  return true;
 }
 return {apply};
})();
