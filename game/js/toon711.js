'use strict'
// AIRA Ilustrado: categorical light bands retain the actual 3D geometry, skins,
// animated joints and effects. Shared materials and bounded outline draws keep
// the arena practical on mobile and low-end PCs. The selected portraits are
// separate image assets and are deliberately not changed here.
const toon711=(()=>{
 const cache=new WeakMap();
 const bands=new T.DataTexture(new Uint8Array([78,78,78,105,105,105,111,147,163,163,165,221,244,244,255,255]),16,1,T.RedFormat);
 bands.minFilter=T.LinearFilter;bands.magFilter=T.LinearFilter;bands.generateMipmaps=false;bands.needsUpdate=true;
 const ink=new T.ShaderMaterial({side:T.BackSide,uniforms:{width:{value:.028},color:{value:new T.Color('#100e18')}},vertexShader:`uniform float width;void main(){vec4 p=modelViewMatrix*vec4(position,1.0);vec3 n=normalize(normalMatrix*normal);p.xyz+=n*width;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform vec3 color;void main(){gl_FragColor=vec4(color,1.0);\n#include <colorspace_fragment>\n}`,depthTest:true,depthWrite:true});
 function material(mat){
  if(!mat?.isMeshStandardMaterial||mat.transparent||mat.wireframe||mat.userData?.toonPreserve711)return mat;
  let out=cache.get(mat);if(out)return out;
  const glow=mat.emissive?.clone()||new T.Color(0);
  out=new T.MeshToonMaterial({color:mat.color.clone(),gradientMap:bands,vertexColors:!!mat.vertexColors,side:mat.side,opacity:mat.opacity,emissive:glow,emissiveIntensity:mat.emissiveIntensity??1,map:mat.map||null,alphaMap:mat.alphaMap||null,alphaTest:mat.alphaTest||0,depthTest:mat.depthTest,depthWrite:mat.depthWrite,fog:mat.fog,normalMap:mat.normalMap||null});
  // Matte illustrated surfaces, while emissive magic remains vivid.
  out.name=mat.name;out.userData={...mat.userData,toon711:true};
  out.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`float cap711=max(dot(normal,normalize(vec3(-0.43,0.67,0.73))),0.0);float shine711=smoothstep(0.92,0.975,cap711);outgoingLight+=shine711*(diffuseColor.rgb*0.135+vec3(0.08));\n#include <opaque_fragment>`);};
  out.customProgramCacheKey=()=>'aira-toon-band-shine711';
  cache.set(mat,out);return out;
 }
 function finish(root,combat=false,rig=null){
  if(!root)return;root.updateMatrixWorld(true);const candidates=[];
  // Preserve garment/arm separation even when a large helmet would otherwise
  // consume the entire outline budget. The animation joints provide exact
  // part groups; no geometry, skin color or hitbox is changed.
  const zones=[];const add=(node,key)=>{if(node?.isObject3D&&!zones.some(z=>z.node===node))zones.push({node,key});};
  (rig?.arms||[]).forEach((node,i)=>add(node,'arm'+i));
  if(rig&&typeof motion800!=='undefined')motion800.state(rig)?.carriers?.forEach((q,i)=>add(q.carrier,'arm'+i));
  (rig?.legs||[]).forEach((node,i)=>add(node,'leg'+i));
  add(rig?.gun,'gun');add(rig?.head,'head');add(rig?.body,'body');
  const role=o=>{for(const z of zones)for(let p=o;p&&p!==root;p=p.parent)if(p===z.node)return z.key;return 'other';};
  root.traverse(o=>{if(!o.isMesh||o.userData.toonOutline711)return;const original=o.material;if(Array.isArray(original)){o.material=original.map(material);return;}o.material=material(original);if(!o.material?.isMeshToonMaterial||o.material.transparent||o.isSkinnedMesh||o.isInstancedMesh||o.geometry?.type==='RingGeometry'||!o.geometry?.attributes?.normal||o.userData.outline711)return;
   for(let q=o;q&&q!==root;q=q.parent)if(!q.visible)return;
   const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const dims=g.boundingBox.getSize(new T.Vector3()).multiply(o.getWorldScale(new T.Vector3()));const volume=dims.x*dims.y*dims.z;
   // Avoid over-inking tiny eyes, straps or minuscule details.
   if(Math.min(dims.x,dims.y,dims.z)<.10||volume<.018)return;
   if(o.material.vertexColors&&volume<.08)return;
   candidates.push({o,volume,role:role(o)});
  });
  const low=typeof settings!=='undefined'&&settings.quality==='Baixa',budget=combat?(low?11:24):42;
  const ranked=candidates.sort((a,b)=>b.volume-a.volume),selected=[],used=new Set();
  const take=(q)=>{if(q&&!used.has(q.o)&&selected.length<budget){used.add(q.o);selected.push(q)}};
  const keys=[...new Set(zones.map(z=>z.key))];
  // First give every shoulder/arm, foot, face and held prop its own contour.
  for(const k of keys){const group=ranked.filter(q=>q.role===k);take(group[0]);}
  // Mid-sized sleeve, cuff, boot, collar and lapel pieces get additional
  // definition before bulk geometry. Low settings still retain key lines.
  if(!low||!combat)for(const k of keys){const list=ranked.filter(q=>q.role===k);for(const q of list.slice(1,k.startsWith('arm')?3:k==='body'?4:2))take(q);}
  for(const q of ranked)take(q);
  for(const {o} of selected){
   const edge=new T.Mesh(o.geometry,ink);edge.userData.toonOutline711=true;edge.frustumCulled=false;edge.renderOrder=o.renderOrder;edge.name='AIRA ink contour';o.userData.outline711=true;o.add(edge);
  }
 }
 function terrain(root){root.traverse(o=>{if(!o.isMesh||o.userData.toonOutline711)return;if(Array.isArray(o.material))o.material=o.material.map(material);else o.material=material(o.material);});}
 return {finish,terrain,material,bands};
})();
