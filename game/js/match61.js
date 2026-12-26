'use strict'
// Stylised relief maps are built from the same obstacle coordinates as the match.
function relief61(id){
 const m=A.maps[id],el=document.createElement('canvas'),w=760,h=398
 el.width=w;el.height=h;const c=el.getContext('2d')
 const shade=c.createLinearGradient(0,0,260,h);shade.addColorStop(0,m.ground);shade.addColorStop(1,m.edge)
 c.fillStyle=shade;c.fillRect(0,0,w,h)
 const r=id===12?3.2:10.4
 c.translate(w/2,h/2);c.scale(r,r*.87)
 c.strokeStyle='#ffffff28';c.lineWidth=.09
 for(let i=-100;i<=100;i+=4){c.beginPath();c.moveTo(i,-65);c.lineTo(i,65);c.moveTo(-100,i);c.lineTo(100,i);c.stroke()}
 c.lineWidth=.31;c.strokeStyle='#ffffff91';c.beginPath();c.arc(0,0,5.8,0,Math.PI*2);c.stroke()
 c.beginPath();c.moveTo(0,-65);c.lineTo(0,65);c.stroke()
 for(const a of m.features||[]){
  if(a.type===3){
   for(let i=-1;i<=1;i++){c.fillStyle=i?'#125c4c':'#65b353';c.beginPath();c.arc(a.x+i*.5,a.z-.55,.73,0,Math.PI*2);c.fill()}
  }else if(a.type===2){c.fillStyle='#248abc';c.fillRect(a.x-1,a.z-1,2,2);c.fillStyle='#7bf3ff';c.fillRect(a.x-.6,a.z-.5,1,.18)}
 }
 for(const {x,z,w,h} of m.blocks){
  for(const [shift,col] of [[.75,'#11183948'],[.25,m.base],[-.47,m.cap]]){
   c.fillStyle=col;c.beginPath();c.roundRect(x-w/2,z-h/2+shift,w,h,.19);c.fill()
  }
  c.fillStyle='#fff7';c.fillRect(x-w/2+.06,z-h/2-.47,w-.12,.14)
 }
 c.setTransform(1,0,0,1,0,0)
 const v=c.createRadialGradient(380,160,105,380,175,414);v.addColorStop(0,'transparent');v.addColorStop(1,'#020e2abc');c.fillStyle=v;c.fillRect(0,0,w,h)
 return el
}
function showRankSpin(s,chosenMode,chosenMap,done){
 if(!A.modes[chosenMode]||!A.maps[chosenMap])return
 if(s)s.spinning=true
 closePanel();el('rankSpin26')?.remove()
 const rankedSpin=!!(s?s.rules.ranked:ranked),overlay=document.createElement('section')
 overlay.id='rankSpin26';overlay.className='draw61'
 const fixed=chosenMode===16
 overlay.innerHTML='<header><small>R U E L F L A V 　/　 A I R A</small><h1>'+(fixed?'EVENTO ESPECIAL':'SORTEIO DE ARENA')+'</h1><div class="pickMode61"></div></header><div class="strip61"><div class="reel61"></div></div><footer><b></b><p></p><div><i></i></div></footer>'
 document.body.append(overlay)
 const get=x=>overlay.querySelector(x),track=get('.reel61'),tag=get('.pickMode61'),status=get('footer b'),desc=get('footer p'),bar=get('footer i')
 const simple=matchMedia('(prefers-reduced-motion: reduce)').matches||fixed
 const stop=simple?0:14,cache=new Map()
 for(let i=0;i<=(simple?0:stop+2);i++){
  const id=i===stop?chosenMap:((chosenMap+i-stop+27)%9),m=A.maps[id]
  if(!cache.has(id))cache.set(id,relief61(id))
  const card=document.createElement('article'),canvas=document.createElement('canvas')
  canvas.width=760;canvas.height=398;canvas.getContext('2d').drawImage(cache.get(id),0,0)
  card.append(canvas);const name=document.createElement('h2');name.textContent=m.name;card.append(name)
  card.style.setProperty('--accent',m.cap);track.append(card)
 }
 const valid=()=>overlay.isConnected&&(!s||room===s)
 let active=-1,lastMode=-1,locked=false
 const start=performance.now()
 function roll(now){
  if(!valid()){overlay.remove();return}
  const t=Math.max(0,now-start),u=Math.min(1,t/3370),v=stop*(1-(1-u)**2.65),i=Math.round(v)
  if(lastMode<0||rankedSpin&&t<2300||lastMode!==chosenMode){
   const mi=rankedSpin&&t<2300?rankPool[Math.floor(t/132)%rankPool.length]:chosenMode
   if(mi!==lastMode){tag.innerHTML=icon(A.modes[mi].icon)+' '+esc25(A.modes[mi].name);lastMode=mi}
  }
  const unit=track.firstChild.getBoundingClientRect().width
  track.style.transform='translate3d('+(-unit*(v+.5))+'px,0,0)'
  if(active!==i){
   track.children[active]?.classList.remove('hot61');track.children[i].classList.add('hot61')
   if(!simple)tone(280+i*17,.047,false,408+i*14);active=i
  }
  bar.style.width=Math.min(100,t/48)+'%'
  if(!locked&&(t>=3370||simple)){
   overlay.classList.add('locked61');locked=true
   status.textContent='ARENA CONFIRMADA';desc.textContent=A.mode(chosenMode).info;tone(520,.24,false,960)
  }else if(!locked){status.textContent=rankedSpin&&t<2300?'SORTEANDO MODO E ARENA':'SELECIONANDO ARENA'}
  if(t<4800)requestAnimationFrame(roll)
 }
 roll(start)
 setTimeout(()=>{const ok=valid();overlay.remove();if(s)s.spinning=false;if(ok)done?.()},4800)
}

// Shared geometry and materials. No per-frame texture allocations.
const profile61=new WeakMap()
function round61(){
 if(geometries.round61)return geometries.round61
 const g=new T.BoxGeometry(1,1,1,6,6,6),p=g.attributes.position,n=g.attributes.normal,a=new T.Vector3(),b=new T.Vector3()
 for(let i=0;i<p.count;i++){
  a.fromBufferAttribute(p,i);b.copy(a).clampScalar(-.424,.424);a.sub(b).normalize()
  n.setXYZ(i,a.x,a.y,a.z);b.addScaledVector(a,.076);p.setXYZ(i,b.x,b.y,b.z)
 }
 return geometries.round61=g
}
function stock61(mat,kind){
 let bank=profile61.get(mat)
 if(!bank)profile61.set(mat,bank={})
 if(bank[kind])return bank[kind]
 const m=bank[kind]=mat.clone()
 m.roughness=kind==='metal'?.34:kind==='fur'?.82:.59
 m.metalness=kind==='metal'?.32:.044
 m.customProgramCacheKey=()=>kind+'61'
 m.onBeforeCompile=program=>{
  program.vertexShader='varying vec3 pos61;\n'+program.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n pos61=position;')
  program.fragmentShader='varying vec3 pos61;\n'+program.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec2 uv61=pos61.xy+pos61.z*vec2(.67,-.29);
  float freq61=${kind==='fur'?'136.':'103.'};
  vec2 tile61=uv61*freq61;
  float noise61=fract(sin(dot(floor(tile61),vec2(41.23,65.821)))*13101.98);
  float fine61=1.-smoothstep(.6,2.1,length(fwidth(tile61)));
  float thread61=sin(tile61.x*3.1416)*sin(tile61.y*3.1416);
  diffuseColor.rgb*=.963+fine61*((noise61-.5)*.143+.043*thread61);
  `).replace('#include <opaque_fragment>',`
    float edge61=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);
    outgoingLight+=edge61*vec3(.062,.092,.138);
    #include <opaque_fragment>`)
 }
 return m
}
function realism61(rig,id,skin,small){
 const organic=[0,2,3,5,10,34,52].includes(id),machine=[1,12,13,15,20,21,22,24,28,31,32,33,41].includes(id)
 const human=[7,8,11,25].includes(id),guest=id>=27
 if(human||guest){
  const stretch=human?1.13:1.085
  for(const l of rig.legs){l.position.y*=stretch;l.scale.y*=stretch;l.scale.x*=.94}
  const base=rig.body.parent
  if(base!==rig.a)base.position.y+=human?.118:.08
  rig.body.scale.x*=human?.948:.973
  if(human||rig.style60?.open){rig.head.scale.x*=.92;rig.head.scale.y*=1.044}
 }
 if(!small){
  const join=(node,part,fn)=>cast60(node,'finish61-'+id+'-'+skin+'-'+part,fn)
  if(organic)join(rig.head,'coat',({link,oval})=>{
   const fur=guest?rig.style60.hair:colorsFor(id,skin>=8?1:skin)[0]
   const bird=id===10
   for(const s of [-1,1])for(let j=0;j<32;j++){
    const f=j/32,t=j*2.39996,x=s*(.49+.057*Math.sin(t)),y=.275-.47*f,z=.187+.115*Math.cos(t)
    link(tone60(fur,.73+.29*Math.cos(2*t)+.29*(1-f)),.032,[x,y,z],[x+s*.133,y-.079-f*.075,z-.075])
   }
   if(id===0||id===2||id===5){
    for(const s of [-1,1]){
     for(let j=0;j<3;j++)oval('#633c36',s*(.172+.064*j),-.025+.032*(j%2),.543,.024)
     for(let i=0;i<18;i++){let t=i/18*Math.PI*2;oval('#feecca',.246*s+.065*Math.sin(t),.206+.06*Math.cos(t),.565,.006)}
    }
   }
  })
  if(human||guest){
   const trim=rig.style60?.trim||([7,8,11].includes(id)?['#8b54c6','#e56321','#bd1c27'][[7,8,11].indexOf(id)]:'#bdeafb')
   const cloth=rig.style60?.main||(id===8?'#9c1029':id===25?'#6bafc6':'#292534')
   const width=guest?(rig.style60.big?.39:.31):.389
   join(rig.body,'back',({seam,link,oval})=>{
    for(const s of [-1,1]){
     const z=guest?-.28:-.337
     for(let k=0;k<3;k++){
      const dy=k*.105
      seam(tone60(cloth,1.42),.022,[s*width,.78+dy,-.1],[s*width*.63,.704+dy,z*.82],[0,.674+dy,z-.025])
     }
     seam(trim,.013,[0,.98,z-.02],[s*.126,1.05,z],[s*width,1.157,z*.59])
     if(!guest){
      for(let i=0;i<9;i++)oval('#e8bc7b',s*(.124+i*.019),.794+i*.04,.362-.009*i,.016,.025,.016)
      for(let i=0;i<4;i++)link(tone60(cloth,1.38),.023,[s*.407,.715+i*.076,.102],[s*.335,.665+i*.082,.225])
     }
    }
   })
  }
 }
 rig.a.traverse(m=>{
  if(!m.isMesh||!m.material?.isMeshStandardMaterial)return
  if(!small){
   if(m.geometry===geometries.box)m.geometry=round61()
   if(m.geometry===geometries.orb&&m.scale.x>.52)m.geometry=geometries.fine61??=new T.SphereGeometry(.5,36,24)
   const col=m.material.color
   const polished=machine||col.r>.63&&col.g>.29&&col.b<.16
   m.material=stock61(m.material,polished?'metal':organic?'fur':'cloth')
   m.castShadow=true;m.receiveShadow=true
  }
 })
 return rig
}
function grass61(ctx,s,m){
 const green=['tree','castle','ruin'].includes(m.theme),sand=m.theme==='cactus'
 let seed=311+s.map*71
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 if(s.mode===2){
  for(let i=0;i<16;i++){
   ctx.fillStyle=i%2?'#f5ffea0c':'#0924470e';ctx.fillRect(87.5*i,0,87.6,800)
  }
  ctx.strokeStyle='#fffcd799';ctx.lineWidth=3
  for(const side of [-1,1]){
   ctx.save();ctx.translate(side>0?1400:0,400);ctx.scale(-side,1)
   ctx.strokeRect(1,-158,217,316);ctx.strokeRect(1,-92,97,184)
   ctx.beginPath();ctx.arc(171,0,72,-.88,.88);ctx.stroke()
   ctx.fillStyle='#ffffffbf';ctx.beginPath();ctx.arc(171,0,6,0,6.284);ctx.fill();ctx.restore()
  }
 }
 for(let i=0;i<1100;i++){
  const x=random()*1400,y=random()*800
  ctx.fillStyle=i%2?'#0a193715':'#fffde51f'
  if(green&&i%3===0){
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-2,y-4-random()*4);ctx.lineTo(x+2,y);ctx.fill()
  }else ctx.fillRect(x,y,sand?3:1.6,1.3)
 }
 for(const q of s.bushes||m.features||[]){
  if(q.type!==3&&q.type!==2)continue
  const x=700+q.x*700/s.W,y=400+q.z*400/s.H,r=1220/s.W
  const shadow=ctx.createRadialGradient(x,y,1,x,y,r)
  shadow.addColorStop(0,q.type===3?'#0c3639a0':'#1c6e9694');shadow.addColorStop(1,'#0e3b3c00')
  ctx.fillStyle=shadow;ctx.fillRect(x-r,y-r,r*2,r*2)
 }
}
function walls61(sc,s,m){
 const a=A.wallList(s),batch=[],dummy=new T.Object3D(),wood=m.theme==='tree',frost=m.theme==='ice'
 function layer(c,count,flat=false,geo=geometries.box){
  const mat=materials['wall61'+c+flat]??=(flat?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.67}))
  const mesh=new T.InstancedMesh(geo,mat,Math.max(1,a.length*count))
  mesh.frustumCulled=false;mesh.count=0;batch.push(mesh);sc.add(mesh)
  return (x,y,z,w,h,d,ang=0)=>{
   dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.y=ang;dummy.updateMatrix()
   mesh.setMatrixAt(mesh.count++,dummy.matrix)
  }
 }
 const lower=layer(m.base,1),top=layer(m.cap,1,false,settings.quality==='Baixa'?geometries.box:round61())
 batch[0].material=pitch62.wall(m,false);batch[1].material=pitch62.wall(m,true)
 const trim=layer(tone60(m.base,1.41),4),detail=layer(tone60(m.cap,1.26),4),stone=layer(tone60(m.cap,.72),1)
 const accent=layer(wood?'#ffe0a1':frost?'#e8feff':m.theme==='neon'?'#53fcff':m.cap,4,true)
 let prior=-1
 sc.userData.updateWalls61=g=>{
  const walls=A.wallList(g)
  if(prior===walls.length)return
  prior=walls.length
  for(const b of batch)b.count=0
  for(const {x,z,w,h} of walls){
   lower(x,.53,z,w,1.06,h)
   stone(x,.114,z,w+.075,.158,h+.075)
   top(x,1.106,z,w+.068,.225,h+.068)
   const along=w>h,len=Math.max(w,h),short=Math.min(w,h)
   for(const k of [-1,1]){
    const X=x+k*Math.max(0,w*.5-.17),Z=z+k*Math.max(0,h*.5-.17)
    trim(X,.548,z+h/2,.131,.93,.052)
    detail(x,1.222,Z,Math.max(.12,w-.28),.019,.039)
    for(const side of [-1,1])accent(X,1.235,z+side*Math.max(0,h*.5-.165),.093,.035,.093)
   }
   const lines=Math.min(2,Math.floor(len/1.16))
   for(let j=1;j<=lines;j++){
    const t=len*(j/(lines+1)-.5)
    trim(x+(along?t:0),1.221,z+(along?0:t),along?.035:short-.105,.021,along?short-.105:.035)
   }
   if(wood||m.theme==='ruin'){
    const span=Math.min(w,h)*.65
    for(const d of [-1,1])detail(x,1.24,z,span,.045,.081,d*.785)
   }
  }
  for(const b of batch)b.instanceMatrix.needsUpdate=true
 }
 sc.userData.updateWalls61(s)
}
