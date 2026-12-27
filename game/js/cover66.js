'use strict'
const cover66=(()=>{
 const cache=new Map()
 function random(seed){
   return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 }
 function makeTile(m){
   const tech=['space','neon'].includes(m.theme),tree=m.theme==='tree',ice=m.theme==='ice'
   const kind=tech?'tech':tree?'oak':ice?'ice':'block'
   const key=kind+m.base
   if(cache.has(key))return cache.get(key)
   const tex=document.createElement('canvas');tex.width=tex.height=512
   const c=tex.getContext('2d'),rand=random(142),rows=tree?9:tech?3:6,rh=512/rows
   c.fillStyle=tech?'#101628':tree?'#311d18':'#352e38';c.fillRect(0,0,512,512)
   const tint=(color,a)=>'#'+new T.Color(color).multiplyScalar(a).getHexString()
   const base=tree?'#986038':ice?'#619fcd':tech?'#38435f':m.theme==='cactus'?'#bb7751':m.theme==='ruin'?'#957169':'#857c82'
   for(let j=0;j<rows;j++){
     const n=tree?1:tech?2:3,width=512/n,offset=j%2?width/2:0
     for(let i=-1;i<n;i++){
       const x=i*width+offset,y=j*rh,unit=.73+rand()*.43
       const wash=c.createLinearGradient(x,y,x,y+rh)
       wash.addColorStop(0,tint(base,1.75*unit));wash.addColorStop(.11,tint(base,1.22*unit))
       wash.addColorStop(.83,tint(base,unit));wash.addColorStop(1,tint(base,.48*unit))
       c.fillStyle=wash;c.beginPath();c.roundRect(x+1.5,y+1.5,width-3,rh-3,tech?9:tree?3:6);c.fill()
       if(tree){
         for(let k=0;k<29;k++){
           let xx=x+rand()*width,yy=y+6+rand()*(rh-12)
           c.strokeStyle=k%3?'#35130035':'#fff6ae2d';c.lineWidth=rand()*2+.25
           c.beginPath();c.moveTo(xx,yy);c.bezierCurveTo(xx+51,yy+rand()*12-6,xx+86,yy-5,xx+145*rand(),yy);c.stroke()
         }
         const kx=x+rand()*width,ky=y+rh*.45
         for(let n=1;n<5;n++){c.beginPath();c.ellipse(kx,ky,n*7,n*2.3,-.07,0,Math.PI*2);c.strokeStyle='#3d1b0a69';c.stroke()}
       }else if(tech){
         c.lineWidth=4;c.strokeStyle='#0d122384';c.strokeRect(x+12,y+11,width-24,rh-23)
         for(let k=0;k<6;k++){
           c.fillStyle=k===5?m.cap:'#181d2a';c.fillRect(x+23+k*14,y+rh-52,7,25)
         }
         c.fillStyle='#adb8d6';c.fillRect(x+width-41,y+17,19,4)
         for(let k of [0,1]){c.fillStyle='#0e132285';c.beginPath();c.arc(x+19+k*(width-38),y+19,4,0,6.29);c.fill()}
       }else{
         for(let k=0;k<64;k++){
           c.fillStyle=k%4?'#21143310':'#ffecbf1a';c.beginPath()
           c.ellipse(x+rand()*width,y+rand()*rh,rand()*10,rand()*4,rand()*2,0,6.29);c.fill()
         }
         c.fillStyle='#fff2d337';c.fillRect(x+7,y+3,width-15,2.5)
       }
     }
   }
   const pix=c.getImageData(0,0,512,512)
   for(let j=0;j<pix.data.length;j+=4){
     const amount=(rand()-.5)*(tech?10:26)
     for(let k=0;k<3;k++)pix.data[j+k]+=amount
   }
   c.putImageData(pix,0,0)
   const map=new T.CanvasTexture(tex)
   map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;map.colorSpace=T.SRGBColorSpace
   const mat=new T.MeshStandardMaterial({map,bumpMap:settings.quality==='Baixa'?null:map,bumpScale:tech?.008:.025,roughness:tech?.45:.87,metalness:tech?.37:.025})
   mat.userData.shared62=true
   mat.onBeforeCompile=shader=>{
     shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
       #include <uv_vertex>
       vec3 extent=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
       vec2 tile=uv*vec2(abs(normal.x)>.5?extent.z:extent.x,extent.y)/vec2(3.3,3.1);
       vMapUv=tile;
       #ifdef USE_BUMPMAP
         vBumpMapUv=tile;
       #endif
     `)
   }
   cache.set(key,mat);return mat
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
   const main=layer('wall',1,makeTile(m)),top=layer('cap',1,finish(cap),settings.quality==='Baixa'?geometries.box:round61())
   const rib=layer('guards',7,finish(metal)),strap=layer('bands',4,finish(rim,tech))
   const rivet=layer('studs',16,finish(gold,tech)),post=layer('corners',8,finish(cap))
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
       strap(x,2.855,z,w+.059,.047,h+.059)
       strap(x,.31,z,w+.05,.047,h+.05)
       shadow(x-.52,.014,z+.31,w+1.12,.006,h+.77)
       for(let i of [-1,1])for(let j of [-1,1]){
         const X=x+i*(w*.5-.085),Z=z+j*(h*.5-.085)
         rib(X,1.56,Z,.25,2.94,.25)
         post(X,2.65,Z,.272,.27,.272)
         post(X,.5,Z,.272,.28,.272)
         for(let y of [.5,2.66]){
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
