'use strict'
const supply67=(()=>{
 const badges=[],models=[]
 let ring,base
 const icons=[
  [[-1,-.32],[-.32,-.32],[-.32,-1],[.32,-1],[.32,-.32],[1,-.32],[1,.32],[.32,.32],[.32,1],[-.32,1],[-.32,.32],[-1,.32]],
  [[-.85,.77],[0,1.06],[.85,.77],[.78,-.22],[.59,-.64],[0,-1.1],[-.59,-.64],[-.78,-.22]],
  [[.08,1.14],[-.83,-.18],[-.15,-.16],[-.39,-1.12],[.85,.21],[.15,.21],[.62,1.14]]
 ]
 function shape67(kind){
  if(models[kind])return models[kind]
  const xyz=[],rgb=[],norm=[],col=new T.Color(A.lootTypes67[kind].color)
  function add(g,color){
   const b=g.index?g.toNonIndexed():g,c=new T.Color(color)
   xyz.push(...b.attributes.position.array);norm.push(...b.attributes.normal.array)
   for(let j=0;j<b.attributes.position.count;j++)rgb.push(c.r,c.g,c.b)
  }
  function disc(r,z,depth,color){
   const g=new T.CylinderGeometry(r,r*.97,depth,6);g.rotateX(Math.PI/2);g.translate(0,0,z);add(g,color)
  }
  disc(.411,0,.135,0x172733)
  disc(.39,.068,.05,col);disc(.352,.092,.032,0x42596b);disc(.331,.109,.017,0x0d1827)
  const icon=new T.Shape(icons[kind].map(v=>new T.Vector2(.202*v[0],.202*v[1])))
  add(new T.ExtrudeGeometry(icon,{depth:.035,bevelThickness:.009,bevelSize:.01,bevelSegments:2}).translate(0,0,.12),col.clone().multiplyScalar(1.62))
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3
   add(new T.BoxGeometry(.095,.026,.084).translate(0,.352,.105).rotateZ(a),0xffecca)
  }
  const g=new T.BufferGeometry()
  for(const [name,array] of [['position',xyz],['color',rgb],['normal',norm]])g.setAttribute(name,new T.Float32BufferAttribute(array,3))
  return models[kind]=g
 }
 function build(sc){
  const make=(geo,mat)=>{
   const o=new T.InstancedMesh(geo,mat,64)
   o.count=0;o.frustumCulled=false;sc.add(o);return o
  }
  base??=new T.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.24})
  ring??=new T.RingGeometry(.48,.535,36).rotateX(-Math.PI/2)
  const discs=A.lootTypes67.map((_,i)=>make(shape67(i),base))
  const rings=make(ring,materials.lootRing67??=new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,opacity:.74,depthWrite:false}))
  const tx=new T.Object3D(),tint=new T.Color()
  sc.userData.loot67=(s,p,view)=>{
   for(const o of discs)o.count=0
   rings.count=0
   for(const q of s.loot67||[]){
    if(s.t<q.ready||s.school60||q.expire<=s.t)continue
    if(view&&((q.x-p.x)**2+(q.z-p.z)**2>34*34||A.solid(s,q.x,q.z,.06)))continue
    const o=discs[q.kind],pulse=Math.sin(s.t*2.35+q.id*1.457)
    const f=q.expire?Math.min(1,Math.max(.02,(q.expire-s.t)*1.7)):1
    tx.scale.setScalar(f)
    tx.position.set(q.x,.066,q.z);tx.rotation.set(0,0,0);tx.updateMatrix()
    rings.setColorAt(rings.count,tint.set(A.lootTypes67[q.kind].color));rings.setMatrixAt(rings.count++,tx.matrix)
    tx.position.y=.76+.078*pulse
    const eye=view?chase3.lens.position:p
    tx.rotation.set(view?-.08:-1,Math.atan2(eye.x-q.x,eye.z-q.z)+pulse*.21,0,'YXZ');tx.updateMatrix()
    o.setMatrixAt(o.count++,tx.matrix)
   }
   for(const o of discs)o.instanceMatrix.needsUpdate=true
   rings.instanceMatrix.needsUpdate=true
   if(rings.instanceColor)rings.instanceColor.needsUpdate=true
  }
 }
 function world(sc,s,me,playing){
  if(!sc.userData.loot67)build(sc)
  sc.userData.loot67(s,me,playing)
 }
 // Keep the middle clear. The vignette is drawn under the match HUD.
 function vignette(c,s,p,w,h){
  if(p.dead||p.bench||room?.watch||room?.bench||s.goalPause>0||s.winner!=null){
   motion.red67=0;return
  }
  const target=A.clamp((.43-p.hp/p.max)/.43,0,1)
  const frame=motion.time,dt=Math.min(.1,Math.max(0,frame-(motion.redTime67??frame-.02)))
  motion.redTime67=frame
  const a=motion.red67=(motion.red67||0)+(target-(motion.red67||0))*(1-Math.exp(-dt*11))
  if(a<.006)return
  const pulse=motion.still67??=window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const beat=pulse?0:Math.pow(.5+.5*Math.cos(frame*7.65),4)
  c.save()
  c.translate(w/2,h/2);c.scale(w*.5,h*.5)
  const min=.81-.59*a-.035*a*beat
  const g=c.createRadialGradient(0,0,min,0,0,1.37)
  g.addColorStop(0,'rgba(100,0,0,0)')
  g.addColorStop(.26,'rgba(95,0,0,.14)')
  g.addColorStop(.53,'rgba(159,0,8,.66)')
  g.addColorStop(.74,'rgba(92,0,4,.93)')
  g.addColorStop(1,'#120002')
  c.globalAlpha=Math.min(1,a**.69*(1+.13*beat));c.fillStyle=g;c.fillRect(-1,-1,2,2)
  c.restore()
 }
 function hud(c,s,p,w,h,perspective){
  if(p.dead||room?.watch||room?.bench||s.school60||s.goalPause>0)return
  c.save();c.textBaseline='middle';c.textAlign='center'
  function pill(x,y,msg,color,size=12){
   c.font='bold '+size+'px "Segoe UI",Arial'
   const wid=Math.min(w*.43,Math.ceil(c.measureText(msg).width)+26)
   c.fillStyle='#08131cee';c.strokeStyle=color;c.lineWidth=1.25
   c.beginPath();c.roundRect(x-wid/2,y-12,wid,24,8);c.fill();c.stroke()
   c.fillStyle=color;c.fillText(msg,x,y,wid-14)
  }
  if(perspective){
   let candidate,d=7.6
   for(const q of s.loot67||[]){
    if(s.t<q.ready||q.expire<=s.t||A.dist(p,q)>=d||!view66.visible(s,p,q,.76))continue
    const v=chase3.project(q.x,q.z,1.35)
    if(v.x<80||v.x>w-80||v.y<h*.18||v.y>h*.74)continue
    d=A.dist(p,q);candidate={q,v}
   }
   if(candidate){
    const {q,v}=candidate,k=A.lootTypes67[q.kind]
    const label=A.wantsLoot67(p,q.kind,s.t)?k.title+' • '+Math.round(d)+' m':q.kind===0?(p.poison?'Envenenado':'Vida cheia'):'Já ativo'
    const center=Math.abs(v.x-w/2)<90
    pill(v.x,center?Math.min(v.y,h/2-72):v.y,label,k.color,11)
   }
  }
  const scale=Math.min(1.11,w/1140,h/615)
  const x=Math.max(90,w/2-scale*418),y=h-86*scale-32
  let row=0
  if(p.hp/p.max<.28)pill(x,y-29*row++,'VIDA CRÍTICA   '+Math.ceil(p.hp/p.max*100)+'%','#ff958a')
  if(p.armor67>0)pill(x,y-29*row++,'ARMADURA   '+Math.ceil(p.armor67)+'   ·   '+Math.ceil(p.armorUntil-s.t)+' s','#86d8ff',11)
  if(p.frenzyUntil>s.t)pill(x,y-29*row++,'ÍMPETO   +25%   ·   '+Math.ceil(p.frenzyUntil-s.t)+' s','#ffce79',11)
  const last=p.pickup67
  if(last&&s.t-last.at<1.72){
   const k=A.lootTypes67[last.kind]
   c.globalAlpha=Math.min(1,Math.max(0,(last.at+1.72-s.t)*3))
   pill(x,y-29*row,k.title.toUpperCase()+' COLETAD'+(last.kind===2?'O':'A'),k.color)
  }
  c.restore()
 }
 return {world,vignette,hud}
})()