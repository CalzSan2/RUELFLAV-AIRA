'use strict'
const cover66=(()=>{
 const cache=new Map()
 function random(seed){
   return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 }
 // Shared, deterministic procedural masonry. Actual mortar/height texture,
 // individual stone shading, chipped surfaces and gently beveled wall meshes.
 // Only wall rendering changes; the ground, collision boxes and map layouts do not.
 function makeTile(m,capFace=false){
   const tech=['space','neon'].includes(m.theme),wood=m.theme==='tree',ice=m.theme==='ice',low=settings.quality==='Baixa'
   const kind=tech?'tech':wood?'oak':ice?'ice':'stone',key=[kind,m.base,m.cap,capFace,low].join('|')
   if(cache.has(key))return cache.get(key)
   const tex=document.createElement('canvas'),height=document.createElement('canvas')
   tex.width=tex.height=height.width=height.height=capFace?384:512
   const size=tex.width,c=tex.getContext('2d'),b=height.getContext('2d'),rand=random(capFace?884:142)
   const tint=(color,a)=>'#'+new T.Color(color).multiplyScalar(a).getHexString()
   const base=wood?'#98683e':ice?'#82afc3':tech?'#46566d':m.theme==='cactus'?'#aa7854':m.theme==='ruin'?'#917c6b':m.theme==='castle'?'#858789':'#8a8281'
   const stoneColor=capFace?tint(base,1.22):base
   c.fillStyle=tech?'#111b29':wood?'#36241e':'#4b4444';c.fillRect(0,0,size,size)
   b.fillStyle='#292929';b.fillRect(0,0,size,size)
   const rows=capFace?(wood?5:tech?2:3):wood?8:tech?3:6,rh=size/rows,cols=wood?1:tech?2:capFace?2:3,bw=size/cols
   for(let row=0;row<rows;row++){
     const offset=wood||tech?0:row%2?bw*.5:0
     for(let col=-1;col<=cols;col++){
       const x=col*bw+offset,y=row*rh,unit=.77+rand()*.45,margin=tech?4:wood?2:3,r=tech?7:wood?3:5+rand()*3
       const fill=(ctx,color,xx,yy,ww,hh,rr)=>{ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(xx,yy,ww,hh,rr);ctx.fill()}
       // Recessed mortar outline, then the lighter bevel and broad rough face.
       fill(c,tint(stoneColor,unit*.56),x+margin,y+margin,bw-2*margin,rh-2*margin,r)
       fill(b,'#707070',x+margin,y+margin,bw-2*margin,rh-2*margin,r)
       const face=c.createLinearGradient(x,y,x+bw*.13,y+rh)
       face.addColorStop(0,tint(stoneColor,unit*1.62));face.addColorStop(.11,tint(stoneColor,unit*1.28))
       face.addColorStop(.72,tint(stoneColor,unit));face.addColorStop(1,tint(stoneColor,unit*.66))
       fill(c,face,x+margin+3,y+margin+2,bw-2*margin-6,rh-2*margin-5,r*.78)
       const relief=b.createLinearGradient(x,y,x,y+rh);relief.addColorStop(0,'#c3c3c3');relief.addColorStop(.12,'#eeeeee');relief.addColorStop(.82,'#d6d6d6');relief.addColorStop(1,'#969696')
       fill(b,relief,x+margin+3,y+margin+2,bw-2*margin-6,rh-2*margin-5,r*.78)
       c.fillStyle=tech?'#d4e7ff38':wood?'#ffe3b334':'#ffe9be55';c.fillRect(x+margin+7,y+margin+2,bw-2*margin-14,2)
       if(tech){
         c.lineWidth=3;c.strokeStyle='#0c1b2eaa';c.strokeRect(x+12,y+10,bw-24,rh-20)
         c.fillStyle='#121c2c';c.fillRect(x+16,y+rh-28,bw*.24,12)
         for(let k=0;k<5;k++){c.fillStyle=k===4?m.cap:'#415368';c.fillRect(x+18+k*9,y+rh-26,5,8)}
         for(const sx of [0,1]){c.fillStyle='#17222f';c.beginPath();c.arc(x+18+sx*(bw-36),y+16,3,0,Math.PI*2);c.fill()}
       }else if(wood){
         for(let k=0;k<25;k++){const xx=x+rand()*bw,yy=y+5+rand()*(rh-10);c.strokeStyle=k%3?'#2a170f2e':'#ffebab34';c.lineWidth=.45+rand()*1.8;c.beginPath();c.moveTo(xx,yy);c.bezierCurveTo(xx+25,yy-3,xx+65,yy+3,xx+100,yy+rand()*5-2);c.stroke()}
       }else{
         // Pits, mineral streaks and subtle chiseled cracks, all texture only.
         for(let k=0,n=capFace?130:74;k<n;k++){
           const px=x+8+rand()*(bw-16),py=y+8+rand()*(rh-16),rx=.5+rand()*4.7,ry=.3+rand()*2.3;
           c.fillStyle=k%4?'#30263118':'#ffeec729';c.beginPath();c.ellipse(px,py,rx,ry,rand()*3,0,Math.PI*2);c.fill()
           if(k%8===0){b.fillStyle='#77777758';b.beginPath();b.ellipse(px,py,rx*.6,ry*.6,0,0,Math.PI*2);b.fill()}
         }
         if(rand()<.38){const px=x+bw*(.2+rand()*.6),py=y+margin+5;
           c.strokeStyle='#291f2638';c.lineWidth=1.1;c.beginPath();c.moveTo(px,py);c.lineTo(px+4,py+rh*.16);c.lineTo(px-3,py+rh*.24);c.lineTo(px+6,py+rh*.37);c.stroke()
         }
       }
     }
   }
   const pixels=c.getImageData(0,0,size,size)
   for(let i=0;i<pixels.data.length;i+=4){const n=(rand()-.5)*(tech?8:22);for(let j=0;j<3;j++)pixels.data[i+j]+=n}
   c.putImageData(pixels,0,0)
   const map=new T.CanvasTexture(tex),bump=new T.CanvasTexture(height)
   for(const t of [map,bump]){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4}map.colorSpace=T.SRGBColorSpace
   const mat=new T.MeshStandardMaterial({map,bumpMap:low?null:bump,bumpScale:tech?.011:ice?.038:.065,roughness:tech?.46:ice?.64:.9,metalness:tech?.25:.01})
   mat.userData.shared62=true;mat.userData.wallDetail684=true
   mat.customProgramCacheKey=()=>capFace?'wallCap684':'wallFace684'
   mat.onBeforeCompile=shader=>{
     shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
       #include <uv_vertex>
       vec3 extent=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
       vec2 tile=uv*vec2(abs(normal.x)>.5?extent.z:extent.x,abs(normal.y)>.65?extent.z:extent.y)/vec2(3.3,3.1);
       vec2 variation=vec2(instanceMatrix[3].x*.076+instanceMatrix[3].z*.029,instanceMatrix[3].z*.055);
       vMapUv=tile+variation;
       #ifdef USE_BUMPMAP
         vBumpMapUv=tile+variation;
       #endif
     `)
   }
   cache.set(key,mat);return mat
 }
 function wallBevel684(){
   if(geometries.wallBevel684)return geometries.wallBevel684
   const g=new T.BoxGeometry(1,1,1,4,4,4),p=g.attributes.position,n=g.attributes.normal,a=new T.Vector3(),b=new T.Vector3(),r=.023
   for(let i=0;i<p.count;i++){a.fromBufferAttribute(p,i);b.copy(a).clampScalar(-.5+r,.5-r);a.sub(b).normalize();n.setXYZ(i,a.x,a.y,a.z);b.addScaledVector(a,r);p.setXYZ(i,b.x,b.y,b.z)}
   g.computeBoundingBox();g.computeBoundingSphere();return geometries.wallBevel684=g
 }
 function walls(sc,s,m){
   const wood=m.theme==='tree',tech=['neon','space'].includes(m.theme),frost=m.theme==='ice'
   const cap=wood?'#684328':tech?'#252945':frost?'#b1dffa':'#544957'
   const metal=wood?'#323b40':tech?'#1c2541':frost?'#41789d':'#483a3e'
   const rim=wood?'#ce8951':tech?m.cap:frost?'#d1fcff':m.cap
   const gold=wood?'#e6aa5d':tech?m.cap:frost?'#92eaff':'#ba824b'
   const maxWall=Math.max(1,A.wallList(s).length+24),batch=[],dummy=new T.Object3D()
   function layer(name,count,material,g=geometries.box){
     const mesh=new T.InstancedMesh(g,material,maxWall*count)
     mesh.name='Cover '+name;mesh.frustumCulled=false;mesh.count=0;batch.push(mesh);sc.add(mesh)
     return (x,y,z,w,h,d,rot=0)=>{
       dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(0,rot,0);dummy.updateMatrix()
       mesh.setMatrixAt(mesh.count++,dummy.matrix)
     }
   }
   function finish(color,glow=false){
     const id='cover-'+color+glow
     return materials[id]??=glow?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,metalness:tech?.38:.17,roughness:.62})
   }
   const detailGeo=settings.quality==='Baixa'?geometries.box:wallBevel684();
   const main=layer('wall',1,makeTile(m),detailGeo),top=layer('cap',1,makeTile(m,true),detailGeo)
   const rib=layer('guards',7,finish(metal),detailGeo),strap=layer('bands',4,finish(rim,tech),detailGeo)
   const rivet=layer('studs',16,finish(gold,tech)),post=layer('corners',8,finish(cap),detailGeo)
   const shadowMat=materials.groundShadow66??=new T.MeshBasicMaterial({color:'#141125',transparent:true,opacity:.32,depthWrite:false})
   const shadow=layer('shadow',1,shadowMat)
   let last='',current=null
   sc.userData.updateWalls61=g=>{
     const list=A.wallList(g)
     if(list===current&&list.length===batch[0].count)return
     current=list
     const signature=list.map(q=>q.id+':'+q.x+','+q.z+','+q.w+','+q.h).join('|')
     if(signature===last)return
     last=signature
     for(const b of batch)b.count=0
     for(const {x,z,w,h} of list){
       main(x,1.55,z,w,3.10,h)
       top(x,3.18,z,w+.112,.24,h+.112)
       rib(x,.14,z,w+.092,.275,h+.092)
       rib(x,2.97,z,w+.084,.16,h+.084)
       // Narrow structural joints; brighter metal strips only on industrial/wooden covers.
       if(tech||wood){strap(x,2.855,z,w+.059,.047,h+.059);strap(x,.31,z,w+.05,.047,h+.05)}
       shadow(x-.52,.014,z+.31,w+1.12,.006,h+.77)
       for(let i of [-1,1])for(let j of [-1,1]){
         const X=x+i*(w*.5-.085),Z=z+j*(h*.5-.085)
         rib(X,1.56,Z,tech||wood?.25:.16,2.94,tech||wood?.25:.16)
         post(X,2.65,Z,.272,.27,.272)
         post(X,.5,Z,.272,.28,.272)
         if(tech||wood)for(let y of [.5,2.66]){
           rivet(X,y,Z+j*.14,.088,.088,.019)
           rivet(X+i*.14,y,Z,.019,.088,.088)
         }
       }
     }
     for(const b of batch)b.instanceMatrix.needsUpdate=true
   }
   sc.userData.updateWalls61(s)
 }
 function ground(floor,m,scene){
   floor.material.map.anisotropy=8
   const night=m.theme==='neon'||m.theme==='space',sand=m.theme==='cactus',wood=m.theme==='tree'
   const tint=night?'#5c5c94':sand?'#f9c89b':m.theme==='ice'?'#c0e9fc':'#bbd5dc'
   scene.userData.fog66=new T.FogExp2(tint,night?.0145:.0108)
   const tex=document.createElement('canvas');tex.width=tex.height=256
   const c=tex.getContext('2d'),rand=random(448)
   c.fillStyle='#888';c.fillRect(0,0,256,256)
   for(let i=0;i<5100;i++){
     const x=rand()*256,y=rand()*256
     c.strokeStyle=i%2?'#f7f7e883':'#19231f6e'
     c.lineWidth=.4+rand()*1.2
     c.beginPath();c.moveTo(x,y);c.lineTo(x+rand()*4-2,y-(wood?rand()*5:rand()*1.9));c.stroke()
   }
   const detail=new T.CanvasTexture(tex);detail.wrapS=detail.wrapT=T.RepeatWrapping;detail.anisotropy=4
   floor.material.userData.grain66=detail
   floor.material.onBeforeCompile=shader=>{
     shader.uniforms.fine66={value:detail}
     shader.vertexShader='varying vec2 pos66;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npos66=position.xy;')
     shader.fragmentShader='varying vec2 pos66;uniform sampler2D fine66;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
       #include <map_fragment>
       float grain=texture2D(fine66,pos66*.29).r-.53;
       diffuseColor.rgb*=1.03+grain*.85;
     `)
   }
 }
 function set(sc,s,m){
   const night=m.theme==='space'||m.theme==='neon',sand=m.theme==='cactus',snow=m.theme==='ice',festival=s.mode===2
   const rand=random(721+s.map),groups=new Map(),work=new T.Object3D()
   function add(g,c,x,y,z,w,h,d,ang=0){
     if(!groups.has(g))groups.set(g,[])
     groups.get(g).push({c,x,y,z,w,h,d,ang})
   }
   const box=(...params)=>add('box',...params)
   const boulder=geometries.cliff66??=new T.DodecahedronGeometry(.54,0)
   const cone=geometries.fir66??=new T.ConeGeometry(.52,1,8)
   const n=settings.quality==='Baixa'?12:25
   for(let sign of [-1,1]){
     for(let j=0;j<2*n;j++){
       const side=j<n
       const x=side?sign*(s.W+9+19*rand()):(rand()*2-1)*(s.W+15)
       const z=side?(rand()*2-1)*(s.H+15):sign*(s.H+11+15*rand())
       const H=5+rand()*11
       if(night){
         box('#202543',x,H/2-2,z,4.8,H,5)
         box(m.cap,x,H-2,z,4.84,.14,5.05)
         for(let i=0;i<3;i++)box(i===2?'#9279d9':'#339bb7',x,H-3-i*.85,z,4.86,.12,5.08)
       }else{
         add('cliff66',sand?'#b77054':snow?'#7095bd':'#596374',x,-2,z,11,H,10,rand()*3)
         if(sand)continue
         const h=2+4*rand()
         box('#543331',x,2,z,.68,8,.64)
         for(let i=0;i<3;i++)add('fir66',snow&&i===2?'#e7f9ff':['#19404a','#245856','#357369'][i],x,H*.23+h*(.44+i*.29),z,(.87-i*.14)*h,h*.87,(.87-i*.14)*h,rand())
       }
     }
     if(festival){
       const length=s.W*2+1
       for(let row=0;row<6;row++){
         const z=sign*(s.H+4+row*.95),h=.84+row*.74
         box(row%2?'#323d58':'#36486b',0,h/2,z,length,h,1)
         box('#e0bf82',0,h,z,length,.08,1)
         for(let j=0;j<82;j++){
           const x=(j-40.5)*length/82
           box(rand()>.82?'#f9d79a':x<0?'#4092d3':'#e65851',x,h+.22,z,.57,.49,.5)
         }
       }
       for(let d of [-1,1]){
         const x=d*(s.W-3),z=sign*(s.H+6)
         box('#283043',x,5.7,z,.32,12,.32);box('#222639',x,11.4,z,5,2,.4)
         for(let i=0;i<6;i++)for(let j=0;j<2;j++)add('lamps', '#fff7d8',x+(i-2.5)*.79,11.01+j*.82,z-sign*.23,.68,.63,.24)
       }
     }
   }
   for(const [key,items] of groups){
     const mat=key==='lamps'?(materials.lights66??=new T.MeshBasicMaterial()):(materials.outer66??=new T.MeshStandardMaterial({roughness:.89}))
     const b=new T.InstancedMesh(geometries[key==='lamps'?'box':key],mat,items.length)
     b.name='Horizon '+key
     items.forEach(({x,y,z,w,h,d,ang,c},i)=>{
       work.position.set(x,y,z);work.scale.set(w,h,d);work.rotation.y=ang;work.updateMatrix()
       b.setMatrixAt(i,work.matrix);b.setColorAt(i,new T.Color(c))
     })
     sc.add(b)
   }
 }
 return {walls,ground,set}
})()
