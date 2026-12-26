'use strict'
// Per-character body measurements, in hundredths of the full standing height.
// Neck, hip, shoulder half-width, body depth radius, lateral centre offset.
const anatomy62=[
 [26,53,14,12,1],[30,55,16,12],[32,55,13,11],[25,56,13,12,2],[28,60,15,12,4],[24,54,13,11],
 [0,78,12,11],[16,49,11,8],[16,49,12,8],[0,81,23,5,-1],[32,71,16,18],[16,49,11,8],
 [41,61,14,12],[33,61,13,11],[35,59,13,12],[31,57,13,11],[30,56,15,14],[0,70,17,14],
 [0,69,13,11],[34,56,6,6],[18,48,18,14,3],[19,48,13,9],[0,52,20,19],[39,78,21,20],
 [36,65,20,21],[18,57,11,8],[0,56,24,27],[19,47,13,10],[19,49,14,10],[17,48,13,9],
 [18,45,11,8],[15,47,17,13],[16,49,17,12],[17,46,12,9],[19,50,16,14],[17,47,12,9],
 [20,46,11,8],[16,44,11,8],[16,49,14,10],[18,49,13,10],[18,49,12,9],[16,49,18,14],
 [15,45,12,9],[17,47,13,10],[17,46,11,8],[16,47,13,9],[19,45,10,8],[16,48,19,15],
 [20,49,14,11],[15,46,12,9],[18,46,11,8],[16,46,12,9],[16,48,14,11],[16,47,13,10]
]
const atelier62=(()=>{
 const models=new Map(),surface=[],maps=[],terrain=[],ready=[]
 function preload(src){
  const im=new Image();im.src='data:image/webp;base64,'+src
  ready.push(im.decode());return im
 }
 for(const d of scans62)maps.push(preload(d[2]))
 for(const floor of floors62)terrain.push(preload(floor))
 const ease=(a,b,v)=>{const x=Math.max(0,Math.min(1,(v-a)/(b-a)));return x*x*(3-2*x)}
 // Loft independently weighted anatomical sections. Texture seams are on the sides.
 function tailor(id,small,scan,height,skin){
  const [W,source]=scan,mask=atob(source),N=small?12:32
  const [neck,hip,shoulder,depth]=anatomy62[id].map(v=>v/100)
  const pos=[],uv=[],idx=[],bones=[],weights=[],joins=[]
  const jone=id===7&&!skin,broad=[20,28,31,32,33,34,41,47,48,53].includes(id),female=[25,30,36,44,46,50].includes(id)
  const cap=(a,x,b)=>Math.min(b,Math.max(a,x)),curve=(t,a,b)=>Math.exp(-(((t-a)/b)**2))
  const rows=Array.from({length:144},(_,y)=>{
   let l=0,r=W-1
   while(l<r&&!mask.charCodeAt(y*W+l))l++
   while(r>l&&!mask.charCodeAt(y*W+r))r--
   return [(l+.5-W/2)/144,(r+.5-W/2)/144]
  })
  const span=t=>rows[cap(0,t*144|0,143)]
  const center=span(neck*.53).reduce((a,b)=>a+b)*.5
  const mid=cap(-.04,center,.04)
  const ext=(s,t)=>Math.abs(span(t)[s>0?1:0]-mid)
  function loft(a,b,steps,profile,joint,next=joint,pivot=1){
   let start=pos.length/3
   for(let j=0;j<=steps;j++){
    const f=j/steps,t=a+f*(b-a),mix=ease(pivot-.037,pivot+.037,t)
    const [cx,z,rx,rz,u=cx,v=rx,y=t,nose=0]=profile(t,f)
    for(let back=0;back<2;back++){
     const base=pos.length/3
     for(let i=0;i<=N;i++){
      let phi=(i/N-.5)*Math.PI,side=Math.sin(phi),bulge=Math.cos(phi)
      const px=mid+u+v*(side*.88+.12*(i*2/N-1))
      let relief=mask.charCodeAt(cap(0,y*144|0,143)*W+cap(0,Math.round(px*144+W/2),W-1))*.000009
      const pz=z+(back?-1:1)*bulge*(rz+relief+(back?0:nose*Math.exp(-16*side*side)))
      pos.push(height*(cx+rx*side),height*(1-t),height*pz)
      uv.push((back+cap(.005,.5+px*144/W,.995))*.5,1-y)
      bones.push(joint,next,0,0);weights.push(1-mix,mix,0,0)
      if(i&&j){
       const q=base+i,l=q-(N+1)*2
       if(back)idx.push(l-1,l,q,l-1,q,q-1)
       else idx.push(l-1,q,l,l-1,q-1,q)
      }
     }
     if(back)joins.push([base,base-N-1],[base+N,base-1])
    }
   }
  }
  const rings=n=>small?Math.ceil(n*.44):n
  const bodyR=broad?.14:female?.086:.104
  loft(neck*.76,hip+.05,rings(43),(t,f)=>{
   const r=bodyR*(.86+.26*curve(f,.33,.23)+.12*curve(f,.85,.13)),taper=Math.sqrt(Math.min(1,f*6,(1-f)*9))
   const half=Math.min(r,Math.max(.072,(ext(1,t)+ext(-1,t))*.5))
   return [0,-.014*curve(f,.94,.23),half*taper,(broad?.107:.078)*(.91+.18*curve(f,.38,.18))*taper,0,jone?Math.min(.103,r):half]
  },0)
  loft(neck*.55,neck+.07,rings(10),t=>[0,0,.044,.051,0,.039],1,0,neck)
  loft(0,neck,rings(36),(t,f)=>{
   const L=span(t),w=cap(.021,(L[1]-L[0])*.5,.125)
   const size=Math.sqrt(Math.min(1,f*5,(1-f)*5)),face=f>.32&&f<.85
   return [0,.013*ease(.47,.9,f),size*w,size*(.077+.009*curve(f,.3,.2)-.013*ease(.66,.98,f)),(L[0]+L[1])/2-mid,w,t,face?.014*curve(f,.625,.071)+.005*curve(f,.741,.035):0]
  },1)
  for(let i=0;i<2;i++){
   const sign=i?1:-1,hand=hip+.095,armStart=neck+.004
   loft(armStart,hand,rings(38),(t,f)=>{
    const scale=broad?1.28:1,outer=ext(sign,t)
    const r=scale*(.034+.015*curve(f,.17,.18)+.009*curve(f,.57,.12)-.009*curve(f,.8,.076)+.004*curve(f,.89,.065))
    const cx=bodyR+.016+.067*ease(.04,.9,f)
    const rad=Math.sqrt(Math.min(1,f*7,(1-f)*9))
    const d=cap(r,outer-r,cx+.028)
    return [sign*cx,-.041*curve(f,.52,.24)+(.087+sign*.04)*ease(.5,.99,f),r*rad,r*1.12*rad,sign*d,Math.min(r,d*.87),jone?Math.min(.556,t):t]
   },2+i,8+i,neck+.21)
   loft(hip-.043,1,rings(56),(t,f)=>{
    const foot=ease(.82,.97,f),cx=.052+(broad?.085:.069)*ease(0,1,f),ankle=curve(f,.82,.094)
    const r=(broad?1.22:1)*(.052-.019*f+.006*curve(f,.14,.14)+.007*curve(f,.61,.115)-.005*ankle+.008*foot)
    const d=Math.sqrt(Math.min(1,f*9,(1-f)*51)),edge=ext(sign,t)
    const sample=jone?.051+.079*f:cap(.047,edge-r,cx+.026)
    return [sign*cx,-.021+.047*curve(f,.5,.26)+sign*.072*ease(.09,.88,f)+foot*.05,r*d,(r*1.25+.039*foot)*d,sign*sample,r*.97]
   },4+i,6+i,hip+(1-hip)*.46)
  }
  if(jone||[37,38,39,40,42,43,44,45,49].includes(id)){
   // Open mantle, kept behind the thighs. Inside and outside share the lining seam.
   const base=pos.length/3,M=small?8:26
   for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
    const f=j/M,t=hip-.11+f*(jone?.455:.52),a=(i/N-.5)*3.9
    const rx=bodyR+.115*f,x=rx*Math.sin(a),z=-.044-.074*f-(.095+.04*f)*Math.cos(a)+.008*Math.sin(12*a)
    pos.push(x*height,(1-t)*height,z*height)
    uv.push(.75+(mid+x)*72/W,1-t);bones.push(0,0,0,0);weights.push(1,0,0,0)
    const q=base+j*(N+1)+i
    if(i&&j)idx.push(q-N-2,q-N-1,q,q-N-2,q,q-1)
   }
  }
  const geo=new T.BufferGeometry()
  for(const [k,arr,n] of [['position',pos,3],['uv',uv,2],['skinWeight',weights,4]])geo.setAttribute(k,new T.Float32BufferAttribute(arr,n))
  geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(bones,4));geo.setIndex(idx);geo.computeVertexNormals()
  const norm=geo.attributes.normal
  for(const [a,b] of joins){
    const v=new T.Vector3().fromBufferAttribute(norm,a).add(new T.Vector3().fromBufferAttribute(norm,b)).normalize()
    norm.setXYZ(a,v.x,v.y,v.z);norm.setXYZ(b,v.x,v.y,v.z)
  }
  return geo
 }
 function create(id,small,skin,name){
  const scan=garments63[name]||scans62[id]
  if(!maps[name]){
   const im=maps[name]=new Image();im.src='data:image/webp;base64,'+scan[2]
  }
  const [W,mask]=scan,grid=atob(mask),step=small?3:1,H=144/step,w=Math.ceil(W/step)
  const [neck,hip,shoulder,depth,mid=0]=anatomy62[id].map(k=>k/100)
  const n=w*H,side=w+2,D=new Float32Array(side*(H+2)),color=new Float32Array(n),lookup=new Int32Array(n).fill(-1)
  const box=[1,9,13,15,17,18].includes(id),face=[0,2,3,5,10,34,52].includes(id),rigid=[6,9,17,18,22,26].includes(id)
  const height=[1,9,16,20,22,31,32,34,41,47].includes(id)?2.95:id===26||id===23?2.4:2.72
  const humanoid=[7,8,11,20,21,25,27,28,29,30,32,33,35,36,37,38,39,40,42,43,44,45,46,48,49,50,51,53].includes(id)
  let geo
  if(humanoid)geo=tailor(id,small,scan,height,skin)
  else{
  // A two-pass Euclidean chamfer transform gives the volume a rounded perimeter.
  for(let y=0;y<H;y++)for(let x=0;x<w;x++){
   let v=0
   for(let u=0;u<step;u++)for(let k=0;k<step&&x*step+k<W;k++)v+=grid.charCodeAt((y*step+u)*W+x*step+k)
   v/=step*step;color[y*w+x]=v/255
   if(v>(small?8:0))D[(y+1)*side+x+1]=999
  }
  for(let inc of [1,-1])for(let j=0;j<n;j++){
   const i=inc===1?j:n-1-j,p=(1+Math.floor(i/w))*side+i%w+1
   if(D[p])D[p]=Math.min(D[p],1+D[p-inc],1+D[p-side*inc],1.414+D[p-side*inc-1],1.414+D[p-side*inc+1])
  }
  const pos=[],uv=[],index=[],bones=[],weights=[],seams=[]
  for(let y=0;y<H;y++)for(let x=0;x<w;x++){
   const p=y*w+x,k=(y+1)*side+x+1,t=(y+.5)/H,X=(x+.5-w*.5)/H-mid,dx=Math.abs(X),right=X>=0?1:0
   let d=(D[k]-.54)/H
   if(d<=0)continue
   const scalp=neck?1-ease(neck-.045,neck+.045,t):0
   const arm=ease(shoulder*.64,shoulder*1.22,dx)*ease((neck||.25)-.015,(neck||.25)+.115,t)*(1-ease(Math.max(.56,hip),Math.max(.69,hip+.16),t))
   const leg=ease(hip-.04,hip+.1,t)*(1-arm)
   const head=scalp*(1-arm)
   const bend=ease(hip+(1-hip)*.34,hip+(1-hip)*.6,t)
   const sideMix=ease(-.024,.024,X)
   let r=depth*(1-.35*arm-.26*leg)
   if(!rigid&&head>.4)r=face?.122:neck>.26?.17:.089
   const square=box&&(rigid||head>.6)
   let z=r*Math.sqrt(Math.max(0,1-Math.pow(1-Math.min(1,d/r),square?6:2)))
   z*=1.04+.08*ease(hip,.22,t)
   let shift=leg*(.062*ease(.87,.98,t)+.018*Math.sin(t*11))+.017*head
   if(id===0)shift-=.087*ease(.51,.69,t)*ease(.106,.163,-X)
   if(id===3)shift-=.09*ease(.15,.225,dx)
   const snout=head*(face?.052:.022)*Math.exp(-((X*X)/(face?.002:.00045)+Math.pow((t-neck*.69)/(face?.036:.022),2)))
   const relief=small?0:(color[p]-.34)*.004
   lookup[p]=pos.length/3
   for(let b=0;b<2;b++){
    pos.push(X*height,(1-t)*height,(shift+(b?-z:z+snout)+relief*(b?-1:1))*height)
    uv.push(((x+.5)/w+b)/2,1-t)
    if(leg>.001){
     const main=leg*(right?sideMix:1-sideMix),alt=leg-main
     bones.push(0,4+right,6+right,5-right)
     weights.push(1-leg,main*(1-bend),main*bend,alt)
    }else{
     bones.push(0,1,2+right,8+right)
     const elbow=ease((neck||.26)+.105,(neck||.26)+.253,t)
     weights.push(Math.max(0,1-head-arm),head,arm*(1-elbow),arm*elbow)
    }
   }
  }
  // Build two connected surfaces, including the open contours between limbs.
  function tri(a,b,c){index.push(a,b,c,a+1,c+1,b+1)}
  for(let y=0;y<H-1;y++)for(let x=0;x<w-1;x++){
   const j=y*w+x,a=lookup[j],b=lookup[j+w],c=lookup[j+w+1],d=lookup[j+1]
   if(a>=0&&c>=0){if(b>=0)tri(a,b,c);if(d>=0)tri(a,c,d)}
   else if(b>=0&&d>=0){if(a>=0)tri(a,b,d);if(c>=0)tri(b,c,d)}
  }
  const edges=new Map(),N=pos.length/3+1
  for(let i=0;i<index.length;i+=6)for(let j=0;j<3;j++){
   const a=index[i+j],b=index[i+(j+1)%3]
   if(!edges.delete(b*N+a))edges.set(a*N+b,true)
  }
  for(const edge of edges.keys()){
   const a=Math.floor(edge/N),b=edge%N
   seams.push(a,b)
  }
  // Smooth the centreline of each contour and close the model on the UV seam.
  const edgeSet=new Set(seams),around=Array.from({length:pos.length/6},()=>[])
  for(let i=0;i<index.length;i+=6)for(let j=0;j<3;j++){
   const a=index[i+j],b=index[i+(j+1)%3];around[a/2].push(b)
   if(edgeSet.has(a)&&edgeSet.has(b))around[b/2].push(a)
  }
  for(const a of edgeSet){
   const k=a*3,mid=(pos[k+2]+pos[k+5])*.5
   const near=around[a/2].filter(v=>!edgeSet.has(v))
   if(!near.length)continue
   for(let j=0;j<2;j++){
    let inward=0
    for(let b of near)inward+=pos[b*3+j]-pos[k+j]
    const v=pos[k+j]-inward/near.length*.51
    pos[k+j]=v;pos[k+3+j]=v
   }
   pos[k+2]=pos[k+5]=mid
  }
  // Round sharp facets without losing the stitching and microdetail in the texture.
  for(let pass=0;pass<(small?1:4);pass++){
   const old=pos.slice()
   for(let i=0;i<around.length;i++){
    const list=around[i],edge=edgeSet.has(i*2)
    if(!list.length)continue
    for(let b=0;b<2;b++){
     let z=0,n=0
     for(const v of list)if(!edge||edgeSet.has(v)){z+=old[(v+b)*3+2];n++}
     let k=(i*2+b)*3+2
     if(n)pos[k]=old[k]*.55+z/n*.45
    }
   }
  }
  for(let i=0;i<seams.length;i+=2){
   const a=seams[i],b=seams[i+1]
   index.push(b,a,a+1,b,a+1,b+1)
  }
  geo=new T.BufferGeometry()
  for(const [key,arr,k] of [['position',pos,3],['uv',uv,2],['skinWeight',weights,4]])geo.setAttribute(key,new T.Float32BufferAttribute(arr,k))
  geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(bones,4));geo.setIndex(index);geo.computeVertexNormals()
  const norm=geo.attributes.normal
  for(let a of edgeSet){
   const v=new T.Vector3().fromBufferAttribute(norm,a).add(new T.Vector3().fromBufferAttribute(norm,a+1)).normalize()
   norm.setXYZ(a,v.x,v.y,v.z);norm.setXYZ(a+1,v.x,v.y,v.z)
  }
  }
  let mat=surface[name]
  if(!mat){
   const map=new T.Texture(maps[name]);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
   if(maps[name].complete)map.needsUpdate=true
   else maps[name].addEventListener('load',()=>map.needsUpdate=true)
   const alloy=[1,13,15,20,21,22,24,27,28,33,40].includes(id)
   mat=surface[name]=new T.MeshStandardMaterial({side:humanoid?T.DoubleSide:T.FrontSide,map,roughness:alloy?.57:.82,metalness:alloy?.18:.025,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.28})
   mat.userData.shared62=true
  }
  return {geo,mat,height,hip,shoulder,neck,rigid}
 }
 function rig(parent,id,small,skin=0){
  const name=skin&&garments63[id+'-'+skin]?id+'-'+skin:id
  const key=name+(small?'/s':'/l')
  if(!models.has(key))models.set(key,create(id,small,skin,name))
  const {geo,mat,height:h,hip,shoulder,neck}=models.get(key)
  const a=new T.Group(),body=group(a),gun=group(body,.41,.84,.38)
  const mesh=new T.SkinnedMesh(geo,mat);mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=true;body.add(mesh)
  const bones=Array.from({length:10},()=>new T.Bone())
  for(let i=0;i<6;i++)mesh.add(bones[i])
  const head=bones[1],arms=bones.slice(2,4),legs=bones.slice(4,6),knees=bones.slice(6,8),elbows=bones.slice(8)
  head.position.set(0,h*(1-neck),0)
  for(let i=0;i<2;i++){
   const s=i?1:-1
   arms[i].position.set(s*shoulder*h,(1-(neck||.29)-.065)*h,0)
   legs[i].position.set(s*.072*h,(1-hip)*h,0)
   legs[i].add(knees[i]);knees[i].position.set(s*.035*h,-(1-hip)*.46*h,0)
   arms[i].add(elbows[i]);elbows[i].position.set(s*.033*h,-.145*h,0)
  }
  mesh.bind(new T.Skeleton(bones));mesh.normalizeSkinWeights()
  parent.add(a)
  const obj={a,body,gun,head,arms,legs,knees,elbows,mesh,id62:id}
  if(id===10)obj.wings=arms
  if(id===15)for(let sign of [-1,1]){
   const stem=shape(head,'cyl','#615b73',sign*.16,.70,0,.019,.43,.019);stem.rotation.z=-sign*.87
   shape(head,'orb','#938299',sign*.32,.837,0,.047,.047,.047)
  }
  if(id===16)obj.jaws={upper:group(head),lower:group(head)}
  if([7,8].includes(id)&&small)obj.energy=shape(gun,'orb',A.heroes[id].superColor,0,.35,-.19,.19,.19,.19,true)
  return obj
 }
 function pose(o,p,t){
  const id=o.id62,stride=o.pose?Math.sin(o.pose.stride)*o.pose.run:0
  const phase=A.clamp(1-(p.casting||0)/.48,0,1)
  const elapsed=p.cast54?t-p.cast54.at:99
  const power=elapsed>=0&&elapsed<.68?Math.sin(Math.PI*(elapsed/.68)**.74):0
  const thrust=Math.sin(Math.PI*phase**.59),pull=Math.sin(Math.PI*phase)
  const ranged=p.hero==null||(!meleeMode(p)&&(A.form(p)?.range??7)>5)
  const run=o.pose?.run||0,angle=o.pose?.stride||0
  const hand=ranged?0:(Math.round(p.fix||0)&1)
  if(!p.flight)o.head.rotation.x=o.head.rotation.x*.38-.18*power+.09*thrust
  o.body.rotation.y=.13*stride+(hand?-1:1)*(ranged?.23*thrust:.57*thrust-.21*pull)+.26*power
  o.head.rotation.y-=o.body.rotation.y*.62
  o.body.position.y+=.042*(Math.cos(angle*2)-1)*run+.065*power
  for(let i=0;i<2;i++){
   const side=i?1:-1,drive=i===hand?1:ranged?.44:.22
   const arm=o.arms[i],step=side*stride,cycle=Math.max(0,side*Math.cos(angle))*run
   if(id!==10||!p.flight){
    arm.rotation.x=-step*.55*(o.pose?.forward||.7)-.12*run-drive*thrust*(ranged?1.44:1.2)-.92*power+.035*Math.sin(t*3+id)
    arm.rotation.z=side*(.036*Math.sin(t*2+id)+pull*(id===9?.83:.24)+.79*power)
    arm.rotation.y=side*(.13*run+.22*pull)
   }
   o.elbows[i].rotation.x=-.085-.43*run-.16*step-(.73*pull-.34*thrust)*drive-.36*power
   o.knees[i].rotation.x=.8*cycle+.13*run+.15*pull
   if(p.flight&&id===10)o.legs[i].rotation.x=.98
  }
 }
 return {rig,pose,terrain,ready:Promise.all(ready)}
})()