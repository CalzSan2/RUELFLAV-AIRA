'use strict'
// World-space floor and cover materials. No changes to collision coordinates.
const pitch62=(()=>{
 const tiles=[0,1,2,3,4,5,6,7,8,2,2,6,6,1,4,5,1,0],cache=new Map()
 function paint(c,s,m){
  if(A.sportsMode?.(s.mode)){
   c.save();c.fillStyle=s.mode===22?'#c39561':'#dfbd87';c.fillRect(0,0,1400,800);
   if(s.mode===22){for(let y=0;y<800;y+=34){c.fillStyle=y%68?'#ad794dcc':'#d6a36e99';c.fillRect(0,y,1400,32);c.fillStyle='#75523777';for(let x=(y%68?110:0);x<1400;x+=220)c.fillRect(x,y,2,32)}}
   else{for(let i=0;i<1100;i++){const x=((i*997)%1400),y=((i*463)%800);c.fillStyle=i%2?'#fce8c363':'#b88d5960';c.fillRect(x,y,2,1)}}
   c.restore();return;
  }
  // Illustrated two-tone ground. Keep map themes and all gameplay positions.
  const palette=({tree:['#65b74e','#81ce5c','#49a14a'],castle:['#94af75','#aec68a','#7f9e68'],ruin:['#619f72','#86b789','#4b8b68'],ice:['#9ad6e8','#c2ecf3','#80c0dc'],cactus:['#e6b66b','#f4cf82','#c99a52'],space:['#303d75','#43578e','#293363'],neon:['#293e70','#3b5590','#26385e'],temple:['#c9a975','#e3c58f','#ad8a61'],vulcan:['#956158','#b77c63','#7a4747']})[m.theme]||[m.ground,m.cap,m.edge];
  const [base,lit,shade]=palette;let seed=79231+s.map*217;const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  c.save();c.fillStyle=base;c.fillRect(0,0,1400,800);
  // Broad graphic patches rather than photographic grain.
  for(let i=0;i<112;i++){const x=random()*1400,y=random()*800,r=12+random()*38;c.fillStyle=i%2?lit+'75':shade+'4d';c.beginPath();c.ellipse(x,y,r*(1+random()),r*.48,random()*Math.PI,0,Math.PI*2);c.fill()}
  const grass=['tree','castle','ruin'].includes(m.theme);
  if(grass){for(let i=0;i<115;i++){const x=random()*1400,y=random()*800,k=2+random()*3;c.strokeStyle=shade+'b0';c.lineWidth=1.5;c.lineCap='round';c.beginPath();c.moveTo(x-k,y);c.quadraticCurveTo(x-k*1.1,y-k*2,x-k*1.7,y-k*2.1);c.moveTo(x,y);c.quadraticCurveTo(x,y-k*2,x+k,y-k*2.5);c.moveTo(x+k,y);c.lineTo(x+k*2,y-k*1.3);c.stroke();}}
  else if(m.theme==='space'||m.theme==='neon'){c.strokeStyle=lit+'76';c.lineWidth=1.8;for(let x=0;x<1400;x+=140){c.beginPath();c.moveTo(x,0);c.lineTo(x,800);c.stroke()}for(let y=0;y<800;y+=100){c.beginPath();c.moveTo(0,y);c.lineTo(1400,y);c.stroke()}}
  else{c.fillStyle=shade+'80';for(let i=0;i<72;i++){const x=random()*1400,y=random()*800,r=2+random()*4;c.beginPath();c.ellipse(x,y,r,r*.48,0,0,Math.PI*2);c.fill()}}
  c.restore();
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
  const v=new T.Object3D()
  function batch(geom,mat,n){
   const b=new T.InstancedMesh(geom,mat,Math.max(n,1));b.count=0;b.frustumCulled=false;sc.add(b)
   return (x,y,z,w,h,d,rx,ry,rz,col)=>{
    v.position.set(x,y,z);v.rotation.set(rx,ry,rz,'YXZ');v.scale.set(w,h,d);v.updateMatrix()
    b.setMatrixAt(b.count,v.matrix);if(col)b.setColorAt(b.count,col);b.count++
   }
  }
  meadow66.create(sc,bush,m,rand)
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