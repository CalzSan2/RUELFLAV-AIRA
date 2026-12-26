'use strict'
// World-space floor and cover materials. No changes to collision coordinates.
const pitch62=(()=>{
 const tiles=[0,1,2,3,4,5,6,7,8,2,2,6,6],cache=new Map()
 function paint(c,s,m){
  const i=tiles[s.map]??0,im=atelier62.terrain[i]
  if(!im?.naturalWidth)return
  c.save()
  const nx=A.large(s.mode)?16:7,ny=A.large(s.mode)?10:4
  const w=1400/nx,h=800/ny
  for(let x=0;x<nx;x++)for(let y=0;y<ny;y++){
   c.save();c.translate((x+(x%2))*w,(y+(y%2))*h);c.scale(x%2?-1:1,y%2?-1:1);c.drawImage(im,-.25,-.25,w+.5,h+.5);c.restore()
  }
  c.fillStyle=m.ground+'28';c.fillRect(0,0,1400,800)
  const g=c.createRadialGradient(550,302,110,690,390,819)
  g.addColorStop(0,'#ffecd907');g.addColorStop(.58,'#0c182626');g.addColorStop(1,'#0009188c')
  c.fillStyle=g;c.fillRect(0,0,1400,800)
  // Soft baked light occlusion behind walls, including the pillars at the edges.
  c.shadowColor='#020a13ae';c.shadowBlur=9;c.fillStyle='#04091975'
  for(const b of A.wallList(s)){
   const x=(s.W+b.x-b.w/2)*700/s.W,y=(s.H+b.z-b.h/2)*400/s.H
   c.fillRect(x+7,y+5,b.w*700/s.W,b.h*400/s.H)
  }
  c.restore()
 }
 function tile(i){
  if(cache.has(i))return cache.get(i)
  const t=new T.Texture(atelier62.terrain[i]);t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.anisotropy=4;t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true
  cache.set(i,t);return t
 }
 function wall(m,top){
  const type=({space:5,neon:1,tree:6,ruin:2,temple:6,cactus:2,castle:6,ice:4})[m.theme]??6
  const k='wall'+m.name+top
  if(cache.has(k))return cache.get(k)
  const map=tile(type),mat=new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.08,roughness:.77,metalness:[5,1].includes(type)?.31:.08,color:top?0xfff7e2:0xb8aba2,emissive:m.cap,emissiveIntensity:top?.13:.015})
  mat.userData.shared62=true;cache.set(k,mat);return mat
 }
 function details(sc,s,m){
  const groups=s.bushes||m.features||[],water=groups.filter(b=>b.type===2),bush=groups.filter(b=>b.type===3)
  let seed=s.map*41+79
  const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
  const cold=m.theme==='ice',night=['space','neon'].includes(m.theme),v=new T.Object3D()
  function batch(geom,mat,n){
   const b=new T.InstancedMesh(geom,mat,Math.max(n,1));b.count=0;b.frustumCulled=false;sc.add(b)
   return (x,y,z,w,h,d,rx,ry,rz,col)=>{
    v.position.set(x,y,z);v.rotation.set(rx,ry,rz,'YXZ');v.scale.set(w,h,d);v.updateMatrix()
    b.setMatrixAt(b.count,v.matrix);if(col)b.setColorAt(b.count,col);b.count++
   }
  }
  const n=settings.quality==='Baixa'?25:62
  const leaf=geometries.leaf62??=(()=>{
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.42,.15,.43,0,.34,.5,.42,.15,.43,0,.32,1],3))
   g.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]);g.computeVertexNormals();return g
  })()
  const foliage=batch(leaf,materials.leaf62??=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.77}),bush.length*n)
  const base=batch(geometries.foliage62??=new T.IcosahedronGeometry(.5,1),materials.base62??=new T.MeshStandardMaterial({roughness:1}),bush.length*5)
  for(const b of bush){
   const hue=cold?.47:night?.45:m.theme==='cactus'?.205:s.map===7?.8:.30
   for(let j=0;j<5;j++)base(b.x+.52*Math.cos(1.257*j),.25,b.z+.5*Math.sin(1.257*j),1.04,.91,1.04,0,j,0,new T.Color().setHSL(hue,.59,.068))
   for(let j=0;j<n;j++){
    const t=rand()*6.283,r=rand()*.8,l=.32+rand()*.35
    foliage(b.x+r*Math.sin(t),.48+.28*(1-r)+rand()*.16,b.z+r*Math.cos(t),l*.63,l,l,-.86+r*.82,t,rand()-.5,new T.Color().setHSL(hue+.047*rand(),.57,.13+.29*rand()))
   }
  }
  const rock=batch(geometries.rock62??=new T.DodecahedronGeometry(.5,0),materials.rock62??=new T.MeshStandardMaterial({roughness:.9}),water.length*24+560)
  const lake=materials.lake62??=new T.ShaderMaterial({
   uniforms:{clock:{value:0}},vertexShader:'varying vec3 world; void main(){ vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);world=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
   fragmentShader:`varying vec3 world;uniform float clock;void main(){
   vec2 p=world.xz*2.6;float t=clock*.78;
   float v=sin(p.x*1.8+t+cos(p.y*1.83-t))+sin(p.y*3.0+t*.6+sin(p.x-t))*.6+cos(3.9*p.x-1.5*p.y+t)*.19;
   vec3 a=mix(vec3(.005,.086,.19),vec3(.027,.44,.47),smoothstep(-1.9,1.8,v));
   a+=vec3(.26,.49,.54)*pow(1.-abs(sin(3.*v)),10.)*.5;
   gl_FragColor=vec4(a,1.);
   #include <colorspace_fragment>
   }`})
  const pool=batch(geometries.box,lake,water.length)
  sc.userData.water62=lake.uniforms.clock
  for(const b of water){
   pool(b.x,.032,b.z,2.01,.048,2.01,0,0,0)
   for(let d=0;d<4;d++){
    const u=Math.round(Math.cos(d*1.57)),v=Math.round(Math.sin(d*1.57))
    if(water.some(q=>Math.abs(b.x+2*u-q.x)<.32&&Math.abs(b.z+2*v-q.z)<.32))continue
    for(let j=0;j<6;j++){
     const l=.29+rand()*.27,k=(j-2.5)*.33
     rock(b.x+.96*u+k*v,.063,b.z+.96*v+k*u,l,.15+rand()*.2,l*.89,.25*rand(),j,.22*rand(),new T.Color(m.base).lerp(new T.Color('#d3e5c9'),rand()*.33))
    }
   }
  }
  for(let side of [-1,1])for(let i=0;i<124;i++){
   let x=side*(s.W+2+rand()*2),z=(rand()-.5)*2*s.H
   if(i%2){x=(rand()-.5)*2*s.W;z=side*(s.H+2+rand()*2)}
   if(Math.abs(z)<4.2&&s.mode===2)continue
   rock(x,-1.24-rand(),z,2+rand()*3,2.4+rand()*2.7,2+rand()*2,rand(),rand()*6,rand(),new T.Color(m.edge).multiplyScalar(.18+.26*rand()))
  }
 }
 return {paint,wall,details}
})()