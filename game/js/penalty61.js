'use strict'
// Penalty shootout presentation and private pointer state. Only send the endpoint after both locks.
const penalty61=(()=>{
 let turn=0,stroke=null,choice=null,stage=null,lastPhase='',lastTime=0,flight=0
 const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v))
 const role=q=>room?.watch||room?.bench||activeGame?.spectatorLocal?-1:q.shooter===myId?0:q.keeper===myId?1:-1
 function sync(q){
  if(turn===q.turn)return
  turn=q.turn;choice=stroke=null;flight=0;lastPhase='';clearInput()
 }
 function reset(){
  if(stage){
   if(renderer){renderer.shadowMap.enabled=false;stage.sun?.shadow.map?.dispose()}
   for(const rig of stage.rigs.values())rig.mesh?.skeleton?.dispose()
   // Classic models may own individual rings and damage/ghost materials.
   for(const rig of stage.rigs.values())disposeTransientRenderObject(rig.a)
   for(const item of stage.resources)item.dispose()
   stage=null
  }
  turn=0;stroke=choice=null;lastTime=flight=0;lastPhase=''
 }
 // In-match penalties can occur repeatedly, unlike a final shootout.
 // Dispose the special stage and erase private input before the normal arena
 // resumes, even if the next single penalty starts with the same turn index.
 function leave(){
  if(!stage&&!turn&&!stroke&&!choice)return;
  reset();clearInput();
 }
 function command(s){
  const q=s.penalties;sync(q)
  if(role(q)<0||!choice)return {}
  if(q.phase==='pick')return {pen61:{turn}}
  if(q.phase==='reveal')return {pen61:{turn,x:choice.x,y:choice.y}}
  return {}
 }
 function control(e){
  const q=activeGame?.penalties
  if(!q||paused||page||!el('lineup').hidden)return
  sync(q)
  e.stopImmediatePropagation();e.preventDefault()
  if(q.phase!=='pick'||choice||role(q)<0)return
  if(e.type==='pointerdown'){
   if(stroke||e.button!==0)return
   const start={x:e.clientX,y:e.clientY}
   stroke={id:e.pointerId,start,pts:[start],x:0,y:0}
   e.currentTarget.setPointerCapture(e.pointerId)
  }else if(stroke&&e.pointerId===stroke.id){
   if(e.type==='pointercancel'||e.type==='lostpointercapture'){stroke=null;return}
   const dx=e.clientX-stroke.start.x,dy=stroke.start.y-e.clientY
   Object.assign(stroke,A.penaltyAim(dx/Math.min(innerWidth*.21,innerHeight*.36),dy/(innerHeight*.175),role(q)===1))
   stroke.pts.push({x:e.clientX,y:e.clientY});if(stroke.pts.length>48)stroke.pts.shift()
   if(e.type==='pointerup'){
    if(Math.hypot(dx,dy)>=6){choice={x:stroke.x,y:stroke.y};tone(700,.12,false,980)}
    stroke=null
   }
  }
 }
 for(const event of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'])el('hud').addEventListener(event,control,{capture:true,passive:false})
 window.addEventListener('blur',()=>{stroke=null})
 function practice(){
  if(activeGame||room?.party||room?.live)return toast('Saia da equipe antes de treinar.')
  const s=A.create(2,0,[A.member(profile)],false,A.day(),[],{practiceMatch:true})
  s.practice=true;s.penaltyPractice=true
  A.startPenalties(s)
  // Use the same lifecycle as every other match (input, camera, replay, scale).
  startGame(s,0)
 }
 function stadium(definitive=false){
  const sc=scene3(),cam=new T.PerspectiveCamera(48,1,.08,110)
  const sun=sc.children.find(o=>o.isDirectionalLight&&o.intensity>1)
  if(renderer&&settings.quality==='Alta'&&sun){
   renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
   sun.castShadow=true;sun.position.set(-6,12,10);sun.target.position.set(0,0,6);sc.add(sun.target)
   Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,near:1,far:35})
   sun.shadow.camera.updateProjectionMatrix()
   sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.018;sun.shadow.bias=-.00035
  }
  const resources=[],own=x=>(resources.push(x),x)
  const box=(color,x,y,z,w,h,d,lit=false)=>shape(sc,'box',color,x,y,z,w,h,d,lit)
  sc.background=new T.Color(definitive?'#7ecdf1':'#172848');sc.fog=definitive?null:new T.FogExp2('#203764',.022)
  const lamp=new T.DirectionalLight(0x99e8ff,2.45);lamp.position.set(5,7,-7);sc.add(lamp)
  function surface(w,h,material,x,y,z,rx=0,ry=0){
   const m=new T.Mesh(own(new T.PlaneGeometry(w,h)),own(material))
   m.position.set(x,y,z);m.rotation.set(rx,ry,0);sc.add(m);return m
  }
  function texture(w,h,draw){
   const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h)
   const t=own(new T.CanvasTexture(c));t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
  }
  const grass=texture(1536,1536,(c,w,h)=>{
   for(let i=0;i<16;i++){c.fillStyle=definitive?(i%2?'#36a64b':'#4fba5a'):(i%2?'#14674f':'#1a795c');c.fillRect(0,i*96,w,96)}
   for(let i=0,n=definitive?1800:settings.quality==='Baixa'?18000:settings.quality==='Alta'?60000:36000;i<n;i++){c.fillStyle=i%3?'#72d79039':'#0b29372b';c.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,4)}
   c.translate(w*.5,12*48);c.scale(48,48);c.lineWidth=.082;c.strokeStyle='#e3fff4dc'
   c.strokeRect(-7.5,0,15,10.4);c.strokeRect(-4.68,0,9.36,3.53)
   c.beginPath();c.arc(0,8,4.15,.62,Math.PI-.62);c.stroke()
   c.beginPath();c.arc(0,definitive?11:8,.175,0,Math.PI*2);c.fillStyle='#fff';c.fill()
   c.fillRect(-15,-.035,30,.07)
  })
  surface(32,32,new T.MeshStandardMaterial({map:grass,roughness:.96,color:'#c9dbd0'}),0,0,4,-Math.PI/2).receiveShadow=true
  if(!definitive){
  const stands=texture(2048,768,(c,w,h)=>{
   const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#071433');sky.addColorStop(.44,'#3b568b');sky.addColorStop(.47,'#16274b');sky.addColorStop(1,'#06152f')
   c.fillStyle=sky;c.fillRect(0,0,w,h)
   for(let i=0;i<450;i++){c.fillStyle='#cdecff77';c.fillRect(Math.random()*w,Math.random()*290,2,2)}
   for(let i=0;i<24;i++){
    const y=381+i*14
    c.fillStyle='#071935';c.fillRect(0,y,w,3)
    for(let j=0;j<152;j++){
     if(j%23<2)continue
     const x=j*13.6+Math.random()*4
     c.fillStyle=['#0c2854','#2c588e','#5792be','#ffc777','#e45f7b','#b1e8ff','#4971b3'][Math.random()*7|0]
     c.fillRect(x,y-6,8,9);c.fillRect(x+1,y-11,5,5)
    }
   }
   for(const y of [352,535,702]){
    c.fillStyle='#071630';c.fillRect(0,y,w,20);c.fillStyle='#70d7fc';c.fillRect(0,y,w,3)
   }
   for(const x of [280,615,1433,1768]){
    c.fillStyle='#1b3467';c.fillRect(x-8,205,16,147)
    const g=c.createRadialGradient(x,185,18,x,185,222);g.addColorStop(0,'#e8ffff');g.addColorStop(.29,'#69cbffad');g.addColorStop(1,'#89dbff00')
    c.fillStyle=g;c.fillRect(x-222,0,444,407)
    c.fillStyle='white'
    for(let j=-5;j<=5;j++)for(let k=-1;k<=1;k++)c.fillRect(x+13*j,182+12*k,10,9)
   }
   c.fillStyle='#0d2349';c.fillRect(0,717,w,51)
   c.font='29px Lucky,Arial';c.textAlign='center'
   for(let i=0;i<10;i++){c.fillStyle=i%2?'#6effeb':'#ffd771';c.fillText(i%2?'AIRA':'BOLA',105+i*204,755)}
  })
  for(const [x,z,rot] of [[0,-9,0],[0,19,Math.PI],[-15,5,Math.PI/2],[15,5,-Math.PI/2]]){
   surface(30,11.25,new T.MeshBasicMaterial({map:stands}),x,5.6,z,0,rot)
  }
  }else {const ground=new T.Mesh(own(new T.PlaneGeometry(100,70)),own(new T.MeshStandardMaterial({color:'#329847',roughness:1})));ground.rotation.x=-Math.PI/2;ground.position.y=-.04;sc.add(ground);}
  const net=new T.Group();sc.add(net)
  const lines=[]
  for(let j=-12;j<=12;j++){
   const x=j*3.14/12;lines.push(x,0,-1.6,x,3.17,-1.6,x,3.17,-1.6,x,3.17,0)
  }
  for(let j=0;j<=12;j++){
   const y=j*3.17/12;lines.push(-3.14,y,-1.6,3.14,y,-1.6)
   for(const x of [-3.14,3.14])lines.push(x,y,-1.6,x,y,0)
  }
  for(let j=1;j<6;j++){
   const z=-1.6*j/6;lines.push(-3.14,3.17,z,3.14,3.17,z)
   for(const x of [-3.14,3.14])lines.push(x,0,z,x,3.17,z)
  }
  const geom=own(new T.BufferGeometry());geom.setAttribute('position',new T.Float32BufferAttribute(lines,3))
  net.add(new T.LineSegments(geom,own(new T.LineBasicMaterial({color:0xc6f3ff,opacity:.45,transparent:true}))))
  for(const x of [-3.14,3.14]){
   box('#f3ffff',x,1.59,0,.136,3.18,.136,true);box('#44b4ff',x,.22,0,.15,.44,.15,true)
   shape(net,'box','#a4c4c7',x,1.59,-1.6,.065,3.18,.065)
  }
  box('#ffffff',0,3.18,0,6.415,.135,.135,true)
  const ball=group(sc)
  shape(ball,'orb','#faf7e4',0,0,0,.46,.46,.46)
  for(let i=0;i<12;i++){
   const y=1-2*(i+.5)/12,t=i*2.4,r=Math.sqrt(1-y*y)
   const p=shape(ball,'cyl','#132345',.222*r*Math.sin(t),.222*y,.222*r*Math.cos(t),.139,.016,.139)
   p.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),p.position.clone().normalize())
  }
  const shade=texture(128,128,(c)=>{
   const g=c.createRadialGradient(64,64,2,64,64,64);g.addColorStop(0,'#051128bb');g.addColorStop(1,'#00123100');c.fillStyle=g;c.fillRect(0,0,128,128)
  })
  const shadows=[1.74,1.74,.74,1.74,1.74].map(r=>surface(r,r,new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false}),0,.01,0,-Math.PI/2))
  return {sc,cam,resources,net,ball,shadows,sun,rigs:new Map()}
 }
 function penaltyRig671(o){
  const pair=(parts,parent)=>{
   const list=Array.isArray(parts)?parts.slice():[]
   for(let i=0;i<2;i++)if(!list[i]?.rotation)list[i]=group(parent)
   return list
  }
  o.legs=pair(o.legs,o.a)
  o.arms=pair(o.arms,o.body)
  o.knees=pair(o.knees,o.a)
  o.elbows=pair(o.elbows,o.body)
  return o
 }
 function draw(s){
  const q=s.penalties;sync(q)
  const seat=role(q),keeper=seat===1,now=performance.now(),dt=Math.min(.1,(now-lastTime)/1000)
  lastTime=now
  if(q.phase!==lastPhase){
   if(q.phase==='flight')tone(185,.21,false,55)
   if(q.phase==='result')tone(q.result==='GOL!'?625:290,.33,false,q.result==='GOL!'?1160:145)
   lastPhase=q.phase
  }
  const w=innerWidth,h=innerHeight
  const canvas=el('hud'),ctx=canvas.getContext('2d')
  ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);ctx.clearRect(0,0,w,h)
  if(!stage)stage=stadium(s.mode===25)
  const {sc,cam,net,ball,shadows,rigs}=stage
  const single=!!q.single804,definitive=s.mode===25,spot=definitive?11:8,offset=spot-8;
  const shooter=s.players.find(p=>p.id===q.shooter),goalie=s.players.find(p=>p.id===q.keeper)
  if(!shooter||!goalie)return; // guard against partial spectator snapshots
  for(const rig of rigs.values())rig.a.visible=false
  function actor(p){
   let o=rigs.get(p.id)
   if(!o){
    // The 6.7.1 classic rigs have rigid bodies, not the old humanoid skeleton.
    // Use the exact match-style model, and harmless pivots for missing joints.
    // Existing articulated rigs retain their own arms, knees and elbows.
    o=penaltyRig671(model(sc,p.hero,p.skin,true,p.evolved));rigs.set(p.id,o)
    const bounds=new T.Box3().setFromObject(o.a)
    o.a.scale.setScalar(1.94/Math.max(1.9,bounds.max.y))
    if(o.gun)o.gun.visible=false
   }
   o.a.visible=true;return o
  }
  const kick=actor(shooter),save=actor(goalie)
  // A player may switch between keeper, shooter and spectator in the same shootout.
  for(const o of rigs.values()){
   for(const l of [...o.arms,...o.legs,...o.knees,...o.elbows,o.body,o.head])l.rotation.set(0,0,0)
   o.body.position.y=0
  }
  const pick=q.phase==='pick'||q.phase==='reveal'
  if(pick)flight=0
  else flight=Math.max(q.flight,Math.min(q.flight+.055,flight+dt))
  const step=clamp(flight/.62),t=clamp((flight-.62)/.67),after=q.phase==='result'?2.1-q.delay:0
  const end=q.result==='TEMPO ESGOTADO'
  const dive=q.dive||{x:0,y:0},shot=q.shot||{x:0,y:0}
  const leap=1-(1-clamp((t-.045)*1.16))**1.35,dx=2.8*dive.x,reach=clamp((Math.abs(dx)-.18)/1.9)
  const mates=definitive?[]:s.players.filter(v=>v.team===q.team&&v.id!==q.shooter&&!v.bench).slice(0,2)
  shadows[3].visible=!!mates[0];shadows[4].visible=!!mates[1];
  for(let i=0;i<mates.length;i++){
   const o=actor(mates[i]),x=i?2.96:-2.65
   const cheer=q.result==='GOL!'?Math.abs(Math.sin(after*6))*.34:0
   o.a.position.set(x,cheer,10.67+offset);o.a.rotation.set(.015,Math.PI+(i?.27:-.27),.021*Math.sin(i+s.t*2.7))
   o.body.position.y=.026*Math.sin(s.t*3+i*2);o.head.rotation.y=(i?.12:-.12)+.087*Math.sin(s.t*1.5)
   shadows[i+3].position.set(x,.012,10.67+offset)
  }
  kick.a.position.set(-.62+.36*step,.008,9.54+offset-step*1.18)
  kick.a.rotation.set(-.13*step,Math.PI-.06,.04)
  for(let i=0;i<kick.legs.length;i++)kick.legs[i].rotation.x=(i%2?-1:1)*Math.sin(step*6.28)*.58+(i===0?-1.22*Math.sin(Math.PI*clamp((flight-.49)/.34)):0)
  kick.body.position.y=.019*Math.sin(s.t*3)+Math.sin(step*Math.PI)*.064
  const boot=Math.sin(Math.PI*clamp((flight-.45)/.43))
  for(let i=0;i<2;i++){
    const sign=i?1:-1
    kick.arms[i].rotation.set(sign*(.6*Math.sin(step*6.28)-.48*boot),0,sign*(.12+.74*boot))
    kick.elbows[i].rotation.x=-.31-.35*boot
    kick.knees[i].rotation.x=i?.26*boot:.9*Math.sin(Math.PI*clamp((flight-.25)/.36))
  }
  kick.body.rotation.y=-.46*boot
  const dy=(1.57+1.29*dive.y),roll=1.32*reach*Math.sign(dx)*leap
  const base=Math.max(0,dy-.99*Math.cos(roll))
  save.a.position.set((dx-.89*Math.sin(roll))*leap,Math.max(.014,base*leap+.24*Math.sin(Math.PI*leap)-after*after*4),.41+.13*leap)
  save.a.rotation.set(.09*(1-leap),0,-roll)
  const impact=q.result==='DEFESA!'?Math.sin(Math.PI*clamp(after/.34)):0
  const rest=clamp((after-.25)/.76),launch=Math.sin(Math.PI*leap),stretch=leap*(1-rest)
  const brace=(.6+.4*Math.sin(6*s.t))*(1-leap)+.71*Math.sin(step*Math.PI)
  save.a.rotation.z*=1-rest
  save.a.position.y=Math.max(save.a.position.y,.23*Math.abs(Math.sin(roll))*(1-rest))
  save.body.position.y=-.084*brace-.055*impact
  save.body.rotation.x=.12*brace-.13*impact
  save.head.rotation.y=stretch*dx*.115
  for(let i=0;i<2;i++){
   const sign=i?1:-1,lead=sign*dx>=0
   const lift=clamp(.48+.5*dive.y+.23*reach)
   save.legs[i].rotation.set((lead?-.35:.26)*launch,0,sign*(.17+.23*stretch))
   save.knees[i].rotation.x=.38*brace+(lead?.24:.72)*stretch
   save.arms[i].rotation.set(-.26-.18*brace-stretch*(.41+lift*.96)-impact*.22,0,sign*(.46+.1*brace+stretch*((lead?1.6:.84)+.53*lift)))
   save.elbows[i].rotation.x=-.47*(1-stretch)-.33*impact
  }
  // Anticipation, contact, follow-through, landing and reactions stay local.
  // No animation reads either private choice before the shared flight.
  const ease65=n=>clamp(n)**2*(3-2*clamp(n))
  const swing65=(n,start,duration)=>Math.sin(Math.PI*clamp((n-start)/duration))
  const clock=now*.001,idle=1-ease65(flight/.28),breath=Math.sin(clock*3.9),sway=Math.sin(clock*4.8)
  const run=Math.sin(step*Math.PI),stride=Math.sin(step*Math.PI*3.5)*run
  const plant=swing65(flight,.31,.32),strike=swing65(flight,.535,.38)
  const recover=swing65(flight,.76,.44),hit65=ease65(after/.43),goal=q.result==='GOL!'
  const deflect=q.result==='DEFESA!'
  const wave65=goal?hit65:0
  const direction=shot.x||0
  kick.a.position.x+=.058*sway*idle+.055*stride-.09*plant
  kick.a.position.y+=.065*Math.abs(stride)+wave65*.105*Math.abs(Math.sin(after*6.5))
  kick.a.rotation.y+=.13*plant-.24*strike-direction*t*.24
  kick.body.rotation.x=.065+.037*breath*idle+.18*plant+.11*strike+.08*recover+.18*hit65*(goal?-1:1)
  kick.body.rotation.z=.05*stride-.14*strike+.03*sway*idle
  kick.head.rotation.x=.095+.12*plant-.17*t+.32*hit65*(goal?-.45:1)
  kick.head.rotation.y=.07*sway*idle-.42*direction*t-kick.body.rotation.y*.49
  kick.legs[0].rotation.x=.39*stride+.51*plant-1.22*strike+.31*recover
  kick.legs[1].rotation.x=-.51*stride-.22*plant+.21*strike
  for(let i=0;i<2;i++){
   const sign=i?1:-1,phase=clock*3+i*2
   kick.knees[i].rotation.x+=.13*idle+.45*Math.max(0,sign*stride)+.33*recover
   kick.arms[i].rotation.x+=sign*(.09*sway*idle-.43*stride)+.05*breath-.34*wave65
   kick.arms[i].rotation.z+=sign*(.08+.035*Math.sin(phase)+wave65*(1.82+.23*Math.sin(after*7)))
   kick.elbows[i].rotation.x-=.16*run+.24*wave65
  }
  const weight=(1-leap)*sway,load=swing65(flight,.36,.37),land=swing65(after,.015,.41)
  const spring=1-ease65(after/1.12),up=ease65((after-.37)/.77)
  save.a.position.x+=.21*weight-.25*dx*up
  save.a.position.z+=.13*load+.21*launch
  save.a.rotation.z=-roll*(1-up)+.065*weight+.15*land*Math.sign(dx)
  save.a.position.y=Math.max(.01,save.a.position.y+.13*launch+.045*Math.abs(weight)-.21*load)
  save.body.rotation.x+=.16*(1-leap)+.14*load+.25*land+.22*swing65(after,.37,.69)
  save.head.rotation.x=-.21*(1-leap)-.32*leap*dive.y-.14*deflect*hit65
  save.head.rotation.y-=.13*weight+.26*t*direction
  save.body.rotation.y=.13*weight-.18*dx*launch
  for(let i=0;i<2;i++){
    const side=i?1:-1,foot=Math.max(0,side*weight),lead=side*dx>=0
    save.legs[i].rotation.x-=.19*brace+.32*load+.23*foot+.47*land
    save.knees[i].rotation.x+=.34*foot+.65*load+.56*land+.6*swing65(after,.33,.8)
    save.arms[i].rotation.x+=.12*weight-.29*load-.35*land-.29*impact
    save.arms[i].rotation.z+=side*(.11*breath*(1-leap)+.33*load+.23*launch-.47*land+(deflect?.44:0)*up)
    save.elbows[i].rotation.x-=.22*foot+.36*load+(lead?.28:.5)*land+.14*spring
  }
  mates.forEach((mate,i)=>{
    const o=rigs.get(mate.id),phase=clock*3.8+i*1.85,cheer=goal?ease65((after-.08*i)/.29):0
    o.body.rotation.x=.065+.085*run+(goal?-.12:.22)*hit65
    o.body.rotation.y=.08*Math.cos(phase)
    o.head.rotation.x=.044*Math.sin(phase)+.26*hit65*(goal?-1:1)
    o.head.rotation.y+=.22*direction*t
    for(let j=0;j<2;j++){
     const side=j?1:-1
     o.arms[j].rotation.set(-.21+.13*Math.sin(phase+j)-.74*run,0,side*(.1+.07*Math.cos(phase)+cheer*(2.11+.31*Math.sin(phase*2))))
     o.elbows[j].rotation.x=-.26-.44*run-.38*cheer
     o.knees[j].rotation.x=.06+.22*cheer*Math.abs(Math.cos(after*6))
    }
  })
  ball.position.set(shot.x*2.8*t+(deflect?after*1.34:0),Math.max(.229,.229+(1.338+shot.y*1.29)*t+.63*Math.sin(t*Math.PI)-after*after*4),spot-(spot-.14)*t+(end?0:deflect?Math.min(4,after*4):-Math.min(1.35,after*5)))
  ball.rotation.set(-t*22,t*11,0)
  ball.children[0].castShadow=true
  for(const [i,o] of [kick.a,save.a,ball].entries())shadows[i].position.set(o.position.x,.012,o.position.z)
  net.visible=!keeper
  cam.aspect=w/h;cam.fov=keeper?Math.max(51,2*Math.atan(3.88/(4.8*cam.aspect))*180/Math.PI):Math.max(42,2*Math.atan(4.65/(6.22*cam.aspect))*180/Math.PI)
  if(keeper){cam.position.set(-.68,2.37,-4.8);cam.lookAt(.16,1.08,4.8)}
  else{cam.position.set(.86,3.18,16.95+offset-1.85*t);cam.lookAt(.13,.29,2.8-t*.8+offset*.28)}
  cam.updateProjectionMatrix();cam.updateMatrixWorld()
  const project=(x,y,z)=>{const p=new T.Vector3(x,y,z).project(cam);return [(p.x+1)*w/2,(1-p.y)*h/2]}
  if(renderer)renderer.render(sc,cam)
  else{
   ctx.fillStyle=definitive?'#7ecdf1':'#132849';ctx.fillRect(0,0,w,h);ctx.fillStyle=definitive?'#3eaf51':'#257351';ctx.fillRect(0,h*.42,w,h)
   ctx.strokeStyle='white';ctx.lineWidth=5;ctx.beginPath()
   for(const [x,y] of [[-3.14,0],[-3.14,3.18],[3.14,3.18],[3.14,0]])ctx.lineTo(...project(x,y,0))
   ctx.stroke()
   for(const [idx,mesh] of [save.a,kick.a,ball].entries()){
    const p=mesh.position;ctx.beginPath();ctx.arc(...project(p.x,p.y+(idx===2?0:.84),p.z),idx===2?9:22,0,Math.PI*2)
    ctx.fillStyle=['#ff8548','#42c7ff','white'][idx];ctx.fill()
   }
  }
  drawUI(ctx,w,h,q,shooter,goalie,seat,project,mates,s.score,offset)
 }

 function drawUI(c,w,h,q,p,k,seat,project,mates,matchScore,offset=0){
  const mx=w/2,scale=Math.max(.57,Math.min(1.14,w/1080,h/685)),dark='#07162bed',gold='#ffda63',mint='#69ffdf'
  const viewer=seat<0,select=q.phase==='pick',ready=q.ready[seat]||choice,def=seat===1,single=!!q.single804
  const name=v=>String(v.name||'Xunk').slice(0,17)
  function tab(x,y,W,H,r,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,W,H,r);c.fill()}
  function text(str,x,y,px,color='#fff',width=550,title=false){
   c.font=px+'px '+(title?'Lucky':'Nunito')+', Arial';c.fillStyle=color;c.fillText(str,x,y,width)
  }
  c.save();c.textAlign='center';c.textBaseline='middle'
  const edge=c.createLinearGradient(0,0,0,h);edge.addColorStop(0,'#02102e99');edge.addColorStop(.25,'#06163000');edge.addColorStop(.7,'#06163000');edge.addColorStop(1,'#020c23c9')
  c.fillStyle=edge;c.fillRect(0,0,w,h)
  c.save();c.translate(mx,14*scale);c.scale(scale,scale)
  tab(-253,0,506,84,18,dark)
  for(const i of [0,1]){
   const player=i===q.team?p:k,x=i?156:-156,col=i?'#ff8192':'#61d7ff'
   text(name(player),x,24,18,col,168)
   if(single){text(i===q.team?'COBRADOR':'GOLEIRO',x,54,12,'#d7e8fb',168);continue;}
   const past=q.history[i],offset=Math.max(0,Math.floor(Math.min(...q.taken)/5)*5)
   for(let j=0;j<5;j++){
    const done=past[offset+j],px=x+(j-2)*24
    tab(px-7,47,14,14,7,done===undefined?'#415276':done?mint:'#f7657b')
    if(done===false)text('×',px,54,14,'#351328')
    if(done===undefined&&i===q.team&&q.taken[i]===offset+j&&select)tab(px-3,51,6,6,3,gold)
   }
  }
  text(single?'PÊNALTI NA PARTIDA':'PÊNALTIS',0,19,single?12:14,gold,130,true)
  text((single?matchScore:q.score).join('  ×  '),0,49,30,'white',122,true)
  if(select)tab(-222,78,444*clamp(1-q.elapsed/q.limit),4,2,q.elapsed>9?'#ff6888':mint)
  c.restore()
  if(!def&&select)mates.forEach((mate,i)=>{
   const [x,y]=project(i?2.96:-2.65,2.18,10.67+offset)
   c.save();c.translate(x,y);c.scale(scale,scale)
   tab(-75,-14,150,28,12,dark);text(name(mate),0,0,14,q.team?'#ffa5ab':'#97eaff',132);c.restore()
  })
  if(!viewer&&select){
   const a=choice||stroke||{x:0,y:0},offTarget=!def&&!A.penaltyOnTarget(a),col=offTarget?'#ff5868':ready?mint:gold
   const [x,y]=project(a.x*2.8*(def?-1:1),1.57+a.y*1.29,0)
   c.save();c.translate(x,y);c.scale(scale,scale)
   c.beginPath();c.arc(0,0,18,0,Math.PI*2);c.fillStyle='#030e2c97';c.fill()
   c.strokeStyle=col;c.lineWidth=2.6;c.stroke()
   for(let i=0;i<4;i++){tab(-1.4,12,2.8,13,1,col);c.rotate(Math.PI/2)}
   if(ready)text(offTarget?'×':'✓',0,0,17,col);else tab(-3,-3,6,6,3,col)
   if(offTarget)text('FORA DO ALVO',0,-31,12,col,124,true)
   c.restore()
   if(stroke){
    c.beginPath();c.moveTo(stroke.start.x,stroke.start.y)
    for(const z of stroke.pts)c.lineTo(z.x,z.y)
    c.lineCap='round';c.lineJoin='round';c.strokeStyle='#021431b0';c.lineWidth=10;c.stroke()
    c.strokeStyle=col;c.lineWidth=4;c.stroke()
   }
  }
  c.save();c.translate(mx,h-20*scale);c.scale(scale,scale)
  const result=q.phase==='result',caption=result?q.result:viewer?'ASSISTINDO':def?'VOCÊ DEFENDE':'VOCÊ CHUTA'
  const sub=result?(q.result==='GOL!'?'Gol de '+name(p):q.result==='DEFESA!'?'Defesa de '+name(k):q.result==='FORA!'?'Chute para fora • ajuste a direção e a força da mira.':'A cobrança não foi feita'):viewer?name(p)+'  ×  '+name(k):!select?(single?'Cobrança em andamento':''):ready?'Escolha confirmada  •  Aguarde o lance':def?'Mire a defesa e solte o mouse.':'Arraste com precisão. A mira vermelha indica chute para fora.'
  if(sub){
   tab(-332,-81,664,81,19,dark)
   text(caption,0,-55,23,result?gold:def?mint:gold,394,true)
   text(sub,0,-23,16,'#fff',617)
   if(select)text(Math.max(0,Math.ceil(q.limit-q.elapsed))+' s',278,-55,19,q.elapsed>9?'#ff8799':'#bcf2ff')
  }
  c.restore();c.restore()
 }
 return {command,practice,reset,leave,draw}
})()
