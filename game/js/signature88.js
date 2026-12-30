'use strict'
// Local, cosmetic layer. Reads the shared cast record, never the user's roster or cooldowns.
const signature88=(()=>{
 const PI=Math.PI,TAU=2*PI,{sin,cos,pow}=Math
 // Trajectory, count, secondary colour, badge path in a 32 x 32 square.
 const designs=[
 ['jet',7,'#fff1ae','M2 12L16 17 30 12 25 21 16 24 7 21Z M9 10L16 5 23 10 16 13Z'],
 ['dome',5,'#86ffff','M16 3L27 7 25 20 16 29 7 20 5 7Z M10 15L15 20 22 11'],
 ['bloom',6,'#ffb1cc','M16 5V27M5 16H27 M12 12Q4 1 16 5Q28 1 20 12Q31 4 27 16Q31 28 20 20Q28 31 16 27Q4 31 12 20Q1 28 5 16Q1 4 12 12Z'],
 ['rift',3,'#ffc348','M18 2Q17 12 25 14Q31 24 17 29Q1 29 7 13L12 17Z M18 18Q12 25 17 27'],
 ['inward',5,'#9340ff','M28 12A12 12 0 1 0 24 25 M22 16A6 6 0 1 1 16 10 M3 25L29 7'],
 ['sun',9,'#ff8221','M22 16A6 6 0 1 1 10 16A6 6 0 0 1 22 16M16 2V6M16 26V30M2 16H6M26 16H30M6 6L9 9M26 6L23 9M6 26L9 23M26 26L23 23'],
 ['fan',3,'#fbf2cf','M4 28L6 21 22 4 28 10 11 26Z M18 8L24 14 M6 21L11 26'],
 ['strike',3,'#85ff8c','M16 3L21 15 16 29 11 15Z M7 9L4 15 7 21 M25 9L28 15 25 21'],
 ['vortex',4,'#58dbff','M16 3L29 16 16 29 3 16Z M16 4V28 M4 16H28'],
 ['gate',3,'#efbb72','M6 28V5H26V28H6 M10 28V9H22V28 M17 18H19'],
 ['wing',6,'#fdfbff','M5 26Q8 4 29 5L26 11 18 14 24 16Q17 26 5 26Z M3 29L16 17'],
 ['dash',5,'#ffe155','M4 5L14 16 4 27 M15 5L25 16 15 27'],
 ['clock',6,'#86dbff','M5 12A12 12 0 1 1 7 25 M4 4V13H13 M16 9V17L21 21'],
 ['lightning',4,'#ffdb53','M19 2L5 18H14L12 30 27 13H17Z'],
 ['bubble',5,'#7ea2ff','M23 18A9 9 0 1 1 5 18A9 9 0 0 1 23 18M9 17L12 14 M28 6A3 3 0 1 1 22 6A3 3 0 0 1 28 6'],
 ['echo',4,'#62eaff','M3 7H29V25H3Z M12 12L21 16 12 21Z M6 28H25'],
 ['bite',8,'#ffffb5','M3 9L9 17 13 10 17 17 22 10 25 17 29 9 M4 21Q16 31 28 21'],
 ['stream',3,'#fff3ba','M8 10H25L22 27H11Z M17 11L21 4H27 M9 19Q13 13 17 19T24 19'],
 ['claw',5,'#f676df','M5 26L12 5 11 20Z M13 27L20 4 18 21Z M21 27L27 7 26 21Z'],
 ['burn',3,'#ffd858','M7 4L18 15 13 16 25 28 M25 4L14 15 19 16 7 28 M16 4L19 8 16 11 13 8Z'],
 ['gravity',6,'#c7fbff','M23 6Q6 3 8 20A8 8 0 1 0 9 17 M3 10L3 19 M29 10V19'],
 ['seal',7,'#ffdf85','M7 7H25L14 28 M10 16H21 M3 11V3H11 M21 29H29V21'],
 ['cannon',4,'#ffaae5','M25 16A9 9 0 1 1 7 16A9 9 0 1 1 25 16 M16 2V10 M16 22V30 M2 16H10M22 16H30'],
 ['crush',4,'#ffe294','M3 4L12 13 M4 13H12V5 M29 4L20 13 M28 13H20V5 M3 28L12 19H4 M12 19V27 M29 28L20 19H28 M20 19V27'],
 ['disc',3,'#ffd26a','M28 16A12 12 0 1 1 4 16A12 12 0 1 1 28 16 M19 16A3 3 0 1 1 13 16A3 3 0 1 1 19 16 M21 10L24 7 M8 24L11 21'],
 ['wave',5,'#b9ffff','M3 24Q9 22 12 12T29 11Q20 7 20 16Q20 24 28 24 M5 28H27'],
 ['bounce',6,'#ff9638','M5 18Q15 12 15 4L23 11 27 25 20 24 17 15 8 23Z'],
 ['zip',2,'#60f5e4','M4 4H12V9H20V14H12V19H20V24H12V29H5 M23 4H28 M23 16H28 M23 28H28'],
 ['beat',3,'#ffba52','M11 22V8L26 4V20M10 22A4 3 0 1 1 3 22A4 3 0 0 1 10 22M26 20A4 3 0 1 1 19 20A4 3 0 0 1 26 20 M11 13L26 9'],
 ['wind',4,'#d6ffff','M3 10H16A4 4 0 1 0 12 6 M6 16H25A4 4 0 1 0 21 12 M3 22H15A4 4 0 1 1 11 26'],
 ['roll',4,'#ffd75f','M28 16A12 12 0 1 0 16 28A8 8 0 1 0 10 15Q12 23 19 16'],
 ['light',6,'#fff6e1','M16 2L19 12 29 16 19 19 16 30 13 19 3 16 13 12Z'],
 ['tide',6,'#ff9889','M16 29V5 M16 20Q5 20 5 10 M16 14Q24 14 24 4 M16 25Q27 25 28 17 M5 14L10 9'],
 ['prism',7,'#e285ff','M16 3L28 13 16 29 4 13Z M4 13H28 M16 3L12 13 16 29 20 13Z'],
 ['mirror',4,'#88deff','M3 6H12V26H3Z M20 6H29V26H20Z M16 4V28'],
 null,
 ['stars',5,'#c6beff','M16 3L20 12 29 13 22 20 24 29 16 24 8 29 10 20 3 13 12 12Z'],
 ['vortex',6,'#adff9a','M16 2L23 9 18 15 25 20 16 30 7 20 14 15 9 9Z M16 7V12 M5 16L11 18 M27 16L21 18'],
 ['wing',7,'#ffe478','M16 16Q6 0 2 6L4 16L12 20L6 26L12 28L16 19L20 28L26 26L20 20L28 16L30 6Q26 0 16 16Z'],
 ['pulse',6,'#70ffde','M2 14V18M6 9V23M10 6V26M10 16H22M22 6V26M26 9V23M30 14V18'],
 ['spectral',7,'#b9e7ff','M5 3H27M16 3V9M6 3L8 19M26 3L24 19M8 22Q8 11 16 11Q24 11 24 22L24 28 20 25 16 29 12 25 8 28Z M13 17V19 M19 17V19'],
 ['crush',5,'#fff5b9','M6 5Q6 3 10 3Q14 3 14 8V22Q14 26 10 26Q6 26 6 22Z M18 5Q18 3 22 3Q26 3 26 8V22Q26 26 22 26Q18 26 18 22Z M3 29H29']
 ]
 const stampCache=new Map(),bands=new Map(),geos=new Map()
 function stamp(id){
  if(stampCache.has(id))return stampCache.get(id)
  const c=document.createElement('canvas');c.width=c.height=128
  const g=c.getContext('2d');g.translate(64,64)
  const halo=g.createRadialGradient(0,0,2,0,0,64),col=A.heroes[id].superColor
  halo.addColorStop(0,col+'d0');halo.addColorStop(.49,col+'79');halo.addColorStop(1,col+'00')
  g.fillStyle=halo;g.fillRect(-64,-64,128,128);g.scale(2.7,2.7);g.translate(-16,-16)
  const path=new Path2D(designs[id][3]);g.lineJoin=g.lineCap='round'
  g.strokeStyle='#19102e';g.lineWidth=4;g.stroke(path)
  g.strokeStyle='#fffdf6';g.shadowColor=col;g.shadowBlur=9;g.lineWidth=2.1;g.stroke(path)
  const tx=new T.CanvasTexture(c)
  const mat=new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false})
  stampCache.set(id,mat);return mat
 }
 // One indexed surface for all strokes. Static topology and shared materials.
 const N=27
 function create(parent,id,low,boost=false){
  const [kind,amount,alt]=designs[id],count=low?Math.min(3,amount):amount
  const key=id+':'+count+':'+!!boost
  const node=group(parent),geom=new T.BufferGeometry(),attr=new T.BufferAttribute(new Float32Array(count*(N+1)*9),3)
  attr.setUsage(T.DynamicDrawUsage);geom.setAttribute('position',attr)
  if(!geos.has(key)){
   const idx=[],colors=[],primary=new T.Color(A.heroes[id].superColor),second=new T.Color(boost?'#ff96f0':alt),rainbow=['#fa719b','#fff2c4','#ae6849','#6cebff','#ab78ff','#6cf2cf','#ffc365']
   for(let j=0;j<count;j++){
    const col=[8,17,33].includes(id)?new T.Color(rainbow[j%7]):j%2?second:primary
    for(let i=0;i<=N;i++){
     const q=3*((N+1)*j+i),glint=.32+.64*i/N
     colors.push(col.r*.24,col.g*.24,col.b*.24,col.r+glint,col.g+glint,col.b+glint,col.r,col.g,col.b)
     if(i<N)for(let k=q;k<=q+1;k++)idx.push(k,k+1,k+3,k+1,k+4,k+3)
    }
   }
   geos.set(key,{idx,colors})
  }
  const data=geos.get(key);geom.setIndex(data.idx);geom.setAttribute('color',new T.Float32BufferAttribute(data.colors,3))
  if(!bands.has(low))bands.set(low,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:low?.76:.94,side:T.DoubleSide,depthWrite:false}))
  const mesh=new T.Mesh(geom,bands.get(low));mesh.userData.owned88=true;mesh.frustumCulled=false;mesh.renderOrder=3;node.add(mesh)
  const icons=[]
  for(let i=0;i<(low?1:Math.min(count,id===0||id===33?4:3));i++){
   const s=new T.Sprite(stamp(id));s.renderOrder=4;node.add(s);icons.push(s)
  }
  node.userData.cast88={count,amount,attr,kind,icons,boost,id}
  return node
 }
 function pulse(node,u,preview=false){
  const {count,attr,kind,icons,boost,id}=node.userData.cast88
  const amp=(boost?1.22:1)*(preview?.68:1),fade=Math.max(0,sin(PI*u))**.63
  let index=0
  for(let j=0;j<count;j++){
   const step=j/count,a=TAU*step,q=count===1?0:2*j/(count-1)-1,sign=j%2?1:-1
   for(let i=0;i<=N;i++){
    const k=i/N,v=Math.max(0,u-(1-k)*.37),ease=1-(1-v)**3,wind=a+v*6.3,r=.48+ease*1.92
    let x=0,y=0,z=0,side=a+v*5.2
    switch(kind){
     case 'jet':case 'fan':case 'strike':case 'cannon':
      x=q*ease*(id===7?.43:id===22?1.58:2.8);z=.38+ease*(id===7?4.8:3.93)-q*q*.85
      y=.98+sin(v*PI)*(.33+Math.abs(q)*.67)
      if(id===22){x=cos(wind)*(.67-v*.55);y=1.12+sin(wind)*(.67-v*.55)}
      break
     case 'dome':case 'bubble':
      x=cos(a+v*2.7)*(1.02+.81*sin(PI*v));z=sin(a+v*2.7)*(1.02+.81*sin(PI*v))
      y=.2+v*2.92+(id===14?.46*sin(wind*2):0);break
     case 'bloom':case 'sun':case 'light':case 'stars':
      x=cos(a+.48*ease)*r;z=sin(a+.48*ease)*r;y=.15+.4*ease+(id===31?v*3.5:sin(PI*v)*(1.32+Math.abs(q)*.87))
      if(id===5){x*=1.26;z*=1.26;y=1.3+.8*sin(PI*v)}
      break
     case 'rift':case 'burn':case 'gate':case 'zip':
      x=q*(id===27?.62:1.72)*ease+(id===3?.19*sin(v*25+j):0)
      z=1.1+v*(id===9?.92:3.11)
      y=.14+(id===9?2.6*ease:id===27?.9+sin(v*19+j)*.32:Math.abs(sin(v*10+j))*(id===19?1.57:.69))
      break
     case 'inward':case 'crush':case 'gravity':
      x=cos(wind)*(2.66-2*v);z=sin(wind)*(2.66-2*v)
      y=id===20?3.6*(1-v)**2+.21:(id===23?1.51:.66)+.55*sin(PI*v*2+a);break
     case 'wing':case 'claw':case 'bite':
      x=sign*(.4+1.95*sin(v*PI*.9));y=id===10?.16+v*(2.99-1.51*step):id===16?1.2+q*(1.2-.9*ease):.32+2.22*(1-v)
      z=id===16?3.21*ease:1.56*q-.68+v*1.1;break
     case 'dash':case 'wind':case 'stream':case 'roll':
      z=.9-v*4.27;x=id===30?q*1.21:id===17?q*.61:cos(wind)*1.22
      y=id===30?1.4+sin(v*10)*1.23:id===17?.33+.21*sin(v*12+j):1.41+sin(wind)*.98
      if(id===30)z=cos(v*10)*1.38
      break
     case 'lightning':
      x=cos(a)*r+.22*sin(37*v+j);z=sin(a)*r+.135*sin(52*v);y=3.61-3.31*v
      break
     case 'mirror':case 'echo':
      x=sign*(.51+1.32*ease)+.39*cos(v*9);z=.75*sin(wind)+q*.58;y=.23+v*2.57+(id===15?.14*sin(32*v+j):0);break
     case 'seal':case 'prism':case 'bounce':
      x=cos(a)*r*1.2;z=sin(a)*r*1.2;y=id===21?.1+ease*.8:id===26?.23+1.48*Math.abs(sin(v*6.28)):1.05+sin(a)*.95*v;break
     case 'wave':case 'tide':
      x=q*r;z=id===25?v*3.91:sin(a+v*3.1)*r;y=.26+Math.abs(sin(5.8*v+j*.24))*1.55
      if(id===32)x=cos(a+v*3.1)*r
      break
     case 'spectral':
      x=cos(a+v*.42)*(.35+5.6*ease);z=sin(a+v*.42)*(.35+5.6*ease);y=.3+sin(PI*v)*(.8+.45*sin(4*a));break
     case 'beat':case 'disc':case 'clock':case 'vortex':
      side=a+(id===12?-1:1)*v*(id===28?10.5:7.1)
      x=cos(side)*r;z=sin(side)*r;y=.57+step*1.51+.38*sin(side*2);break
    }
    const width=(.033+.129*sin(PI*k))*fade*amp*Math.min(1,v*10)
    const dx=width*cos(side),dy=width*(.55+.63*sin(a+.4)),dz=width*sin(side)
    x*=amp;z*=amp;y*=preview?.95:1
    for(let row=-1;row<=1;row++)attr.setXYZ(index++,x+dx*row,y+dy*row,z+dz*row)
    const badge=Math.round(j*(icons.length-1)/(count-1))
    if(i===N&&j===(icons.length===1?Math.floor(count/2):Math.round(badge*(count-1)/(icons.length-1)))){
     const s=icons[badge],size=fade*(boost?1.19:1)*(preview?.97:.94)
     s.scale.setScalar(size);s.position.set(x,y+.12,z)
    }
   }
  }
  attr.needsUpdate=true
 }
 function pose(o,id,u){
  const leap=sin(PI*u),wind=sin(PI*Math.min(1,u*4)),release=sin(PI*Math.max(0,(u-.245)/.755)),twist=sin(TAU*u)*leap
  const lift=[5,10,29,31].includes(id),power=[3,9,16,20,28,30].includes(id),swirl=[4,8,12,21,24,30,33].includes(id)
  o.a.position.y+=release*(lift?.45:power?.07:.18)
  o.a.rotation.x+=(power?.33:.2)*release-.22*wind
  o.a.rotation.y+=swirl?TAU*(u*u*(3-2*u)):twist*(id%2?-.42:.42)
  o.a.rotation.z+=(id%2?-1:1)*.15*twist
  o.a.scale.y*=1-.101*wind+.055*release
  o.head.rotation.x-=leap*.155
 }
 function fight(o,p,s,scene,seen,objects,low){
  const cast=p.cast54
  if(!cast||!designs[cast.id]||!o.a.visible||p.dead||p.bag)return
  const u=(s.t-cast.at)/(cast.boost?1.12:.94)
  if(!(u>=0&&u<1))return
  const key='signed88-'+p.id+'-'+cast.id+'-'+cast.at
  seen.add(key)
  const node=objects[key]??=create(scene,cast.id,low,cast.boost)
  if(node.userData.direction==null)node.userData.direction=p.angle
  node.rotation.y=PI*.5-node.userData.direction
  node.position.copy(o.a.position)
  pose(o,cast.id,u);pulse(node,u)
 }
 function studio(sc,cam,o,id,canvas){
  const root=o.a,neutral={gun:o.gun.rotation.clone(),head:o.head.rotation.clone(),zoom:cam.zoom,scale:root.scale.clone()}
  let t0=-10,fx=null
  const btn=canvas.closest('.stage57')?.querySelector('.superDemo88')
  if(btn)btn.onclick=()=>{
   t0=performance.now()*.001
   fx??=create(sc,id,false)
   btn.textContent=A.heroes[id].superName
   tone(230,.23,false,870)
  }
  return t=>{
   const u=(t-t0)/1.85,active=u>=0&&u<1
   root.position.y=0;root.rotation.x=0;root.rotation.z=0;root.scale.copy(neutral.scale)
   o.gun.rotation.copy(neutral.gun);o.head.rotation.copy(neutral.head)
   const z=active?sin(u*PI):0
   if(!active){
    const phase=t*(2.1+id%5*.18)+id
    o.head.rotation.y+=.087*sin(phase*.51)
    o.head.rotation.z+=.039*sin(phase*.76)
    o.gun.rotation.x+=.054*sin(phase)
    root.rotation.z=.02*sin(phase*.5)
   }
   if(!fx)return
   if(!active&&!fx.visible)return
   cam.zoom=neutral.zoom*(1-z*.24);cam.updateProjectionMatrix()
   fx.visible=active
   if(active){
    fx.rotation.y=root.rotation.y+sin(u*PI)*.38
    root.rotation.y=fx.rotation.y
    o.gun.rotation.x-=.64*z
    pose(o,id,u);pulse(fx,u,true)
    // Frame the 3D effect in the current wardrobe viewport, even while turning.
    const {attr,icons}=fx.userData.cast88,c=cos(fx.rotation.y),s=sin(fx.rotation.y)
    let width=0
    for(let i=0;i<attr.count;i++)width=Math.max(width,Math.abs(attr.getX(i)*c+attr.getZ(i)*s))
    const space=Math.max(.75,cam.right/cam.zoom-.55*z)
    const fit=Math.min(1,space/Math.max(.01,width))
    fx.scale.set(fit,1,fit)
    for(const mark of icons){
     mark.scale.set(.77*z/fit,.77*z,.77*z/fit)
     mark.position.y=Math.min(mark.position.y,1.15+cam.top/cam.zoom-.53*z)
    }
   }else btn.textContent='▶ Ver Super'
  }
 }
 return {fight,studio,designs}
})()
