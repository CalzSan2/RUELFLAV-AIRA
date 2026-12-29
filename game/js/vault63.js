'use strict'
let vaultRenderer63
function vaultPage64(c,ruins=false,daily=-1){
 const day=daily>=0?A.dailyVault(profile):null
 const key=day?day.day+':'+daily:''
 const nextDaily=day?.boxes.findIndex((b,i)=>!b.reward&&A.dailyUnlocked702(profile,i,day))
 const r=c.reward,i=c.stage,max=i===10
 const accent=['#8ce6ff','#65facb','#ce99ff','#ffaf67','#ffdc8e'][Math.floor((i-1)/2)]
 const action=day?'dailyRoll701:'+key:ruins?'ruinRoll':'roll:'+chestIndex
 const seal=day?'dailySeal701:'+key:ruins?'ruinSeal64':'seal64:'+chestIndex
 const meter=Array.from({length:10},(_,j)=>'<i class="'+(j<i?'lit':'')+'">'+(j+1)+'</i>').join('')
 const heading=r?'Tesouro revelado':max?'Estágio máximo':'Estágio '+i+' de 10'
 const status=max?'Abertura garantida':c.sealed?'Selo utilizado':'1 selo disponível'
 const next=day?(nextDaily>=0?button('daily701:'+nextDaily,'Próximo baú','btn hot'):button('close','Voltar ao lobby','btn hot')):ruins?(profile.ruinChests?button('ruinVault','Próximo baú','btn hot'):button('pass','Voltar ao passe','btn hot')):button('pass','Voltar ao passe','btn hot')
 const reward=r?'<div class="loot64"><div class="prize">'+[['coin',r.coins,'Moedas'],['gem',r.gems,'Vandais'],['star',r.xp,'XP']].map(([k,n,t],j)=>'<span style="--j:'+j+'">'+icon(k)+'<b>'+n+'</b>'+t+'</span>').join('')+'</div>'+skinPrize(r.skin)+fragmentPrize701(r.fragment)+'</div>'+next:''
 return '<div class="vault" data-level="'+i+'" style="--a:'+accent+'"><small>'+(day?'RVM DIÁRIO · BAÚ '+(daily+1)+' DE 5':ruins?'BAÚS RVM · '+profile.ruinChests+' RESTANTES':'PASSE AIRA · PATAMAR '+(chestIndex+1))+'</small><h2>'+heading+'</h2><div class="steps64">'+meter+'</div>'+
 button(action,'<span>Baú RVM</span>','bigChest',!!r)+
 (r?reward:'<div class="odds64"><b>'+status+'</b> · '+(max?'Toque para revelar seu tesouro.':'78% de avanço · 22% de abertura')+'<span class="rate701">'+(A.evoPool(profile).length?'10% de chance de fragmento ao abrir':'Evoluções disponíveis completas')+'</span></div><div class="actions64">'+(!c.sealed&&!max?button(seal,'Usar selo · +1 garantido','btn'):'')+button(action,max?'Abrir baú':'Tentar a sorte','btn hot')+'</div>')+'</div>'
}
function vault63(done){
 const root=document.querySelector('.vault'),btn=root?.querySelector('.bigChest')
 if(!btn||typeof T==='undefined')return
 const r=vaultRenderer63??=new T.WebGLRenderer({antialias:true,alpha:true})
 const level=+root.dataset.level,col=root.style.getPropertyValue('--a')
 r.setSize(1040,620,false);r.outputColorSpace=T.SRGBColorSpace
 btn.replaceChildren(r.domElement);btn.setAttribute('aria-label',done?'Baú aberto':'Baú RVM · '+(level===10?'Abrir':'Tentar a sorte'))
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1040/620,.1,40)
 cam.position.set(2.9,2.12,6.24);cam.lookAt(0,.36,0)
 const base=new T.Group(),lid=new T.Group()
 scene.add(base);base.add(lid);lid.position.set(0,.16,-1)
 function texture(w,h,draw){
  const cv=document.createElement('canvas');cv.width=w;cv.height=h
  draw(cv.getContext('2d'),w,h)
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;return map
 }
 const wood=texture(768,160,(c,w,h)=>{
  c.fillStyle='#4a2112';c.fillRect(0,0,w,h)
  let seed=31;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  for(let i=0;i<1900;i++){
   let x=rand()*w,y=rand()*h,l=rand()*300
   c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+l*.37,y+4,x+l*.5,y-6,x+l,y+rand()*4)
   c.lineWidth=rand()*2;c.strokeStyle=i%3?'#ffc58823':'#130a0ad4';c.stroke()
  }
 })
 const env=texture(512,256,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h)
  ;['#577db2','#faf5e5','#839ab5','#273046','#080c17','#f5b260','#172639'].forEach((v,i)=>g.addColorStop(i/6,v))
  c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#fff';for(const x of [40,149,302,331,468])c.fillRect(x,15,16,123)
 })
 env.mapping=T.EquirectangularReflectionMapping
 const metal=(color,m=.72,roughness=.27)=>new T.MeshStandardMaterial({color,metalness:m,roughness,envMap:env,envMapIntensity:1.18})
 const brass=metal(0xf9b84e),rim=metal(0xffdf85,.65,.22),steel=metal(0x273752),dark=metal(0x100f18,.25),timber=new T.MeshStandardMaterial({map:wood,bumpMap:wood,bumpScale:.028,roughness:.58})
 const crystal=new T.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.42,metalness:.28,roughness:.2})
 function part(parent,mat,x,y,z,geo){
   const m=new T.Mesh(geo,mat);parent.add(m);m.position.set(x,y,z);return m
 }
 const box=(p,m,x,y,z,w,h,d)=>part(p,m,x,y,z,new T.BoxGeometry(w,h,d))
 const rivet=new T.SphereGeometry(.047,12,9)
 // Hollow casket, front and rear rails, recessed boards and gilt corner caps.
 box(base,dark,0,-1.03,0,3.9,.13,2)
 for(const side of [-1,1]){
  for(let i=0;i<4;i++){
   box(base,timber,0,-.91+i*.29,side*.94,3.96,.281,.12)
   box(base,timber,side*1.92,-.91+i*.29,0,.12,.281,1.9)
  }
  for(let y of [-1.04,.11]){
   box(base,brass,0,y,side,4.1,.12,.13);box(base,brass,side*1.99,y,0,.14,.12,2.04)
   box(base,rim,0,y+.056,side*1.073,4.12,.025,.03)
  }
  box(base,steel,side*1.32,-.47,0,.32,1.13,2.08)
  box(base,steel,side*1.91,-.47,0,.24,1.15,2.09)
  for(let x of [1.17,1.47,1.81,2])box(base,brass,side*x,-.47,1.059,.042,1.13,.043)
  for(let x of [1.32,1.91])for(let y of [-.87,-.48,-.08])part(base,rim,side*x,y,1.071,rivet)
  box(base,brass,side*1.78,-1.13,0,.49,.18,2.19)
  const handle=part(base,brass,side*2.08,-.51,0,new T.TorusGeometry(.217,.049,10,26));handle.rotation.y=Math.PI*.5
  box(base,rim,side*2.04,-.31,0,.15,.11,.39)
  for(let j=0;j<5;j++){
   const gem=part(base,j<Math.ceil(level/2)?crystal:steel,side*(.53+j*.125),-.39,1.022,new T.OctahedronGeometry(.077))
   gem.scale.y=1.45
  }
 }
 // Curved lid, all fittings rotate about its rear hinge.
 function arch(mat,x,w,r){
  const shape=new T.Shape();shape.moveTo(-1,0);shape.lineTo(-1,.16)
  for(let j=0;j<=28;j++){const a=j*Math.PI/28;shape.lineTo(-Math.cos(a),.16+r*Math.sin(a))}
  shape.lineTo(1,0);shape.closePath()
  const m=part(lid,mat,x-w*.5,0,1,new T.ExtrudeGeometry(shape,{depth:w,bevelSegments:3,bevelSize:.023,bevelThickness:.024,steps:1}))
  m.rotation.y=Math.PI*.5
 }
 arch(steel,0,3.98,.72)
 for(let x of [-1.91,-1.32,1.32,1.91]){
  arch(brass,x,.192,.787)
  arch(rim,x-.094,.026,.817);arch(rim,x+.094,.026,.817)
  for(let i=1;i<9;i++){const a=i*.325;part(lid,rim,x,.16+.789*Math.sin(a),1+Math.cos(a),rivet)}
 }
 for(let j=1;j<=8;j++){const a=j*Math.PI/9;box(lid,brass,0,.16+.724*Math.sin(a),1+Math.cos(a),2.42,.027,.027)}
 box(lid,brass,0,.028,1,4.13,.127,2.15)
 box(lid,crystal,0,-.031,2.079,3.96,.027,.028)
 const lock=new T.Group();lid.add(lock);lock.position.set(0,-.105,2.12)
 for(let [radius,material,z] of [[.57,brass,0],[.495,steel,.066],[.435,rim,.115],[.405,dark,.134]]){
  const m=part(lock,material,0,0,z,new T.CylinderGeometry(radius,radius,.095,8))
  m.rotation.x=Math.PI*.5;m.scale.x=1.31
 }
 const plate=texture(512,212,(c,w,h)=>{
  c.fillStyle='#ffe4a1';c.font='bold 155px Georgia';c.textAlign='center';c.fillText('RVM',w/2,159)
 })
 part(lock,new T.MeshBasicMaterial({map:plate,transparent:true}),0,.039,.191,new T.PlaneGeometry(.99,.41))
 part(lock,crystal,0,-.217,.187,new T.OctahedronGeometry(.098))
 const light=new T.PointLight(col,0,5);light.position.set(0,.71,.37);scene.add(light,new T.HemisphereLight(0xfff7e2,0x7287a9,1.26))
 for(const i of [-1,1]){let l=new T.DirectionalLight(i<0?0xffdfad:0xbfeaff,2.05);l.position.set(4*i,6,i<0?5:-3);scene.add(l)}
 const coins=Array.from({length:34},(_,i)=>part(base,i%4?rim:crystal,0,0,0,i%4?new T.CylinderGeometry(.126,.126,.038,24):new T.OctahedronGeometry(.132)))
 const glow=texture(128,128,c=>{const g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'white');g.addColorStop(.38,col+'88');g.addColorStop(1,col+'00');c.fillStyle=g;c.fillRect(0,0,128,128)})
 const shine=new T.Sprite(new T.SpriteMaterial({map:glow,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));shine.position.set(0,.58,.44);scene.add(shine)
 const begin=performance.now(),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 let prev=-100
 function frame(now){
  if(!btn.isConnected){
   const resources=new Set([env,wood,glow,plate])
   scene.traverse(m=>{if(m.isMesh)resources.add(m.geometry);if(m.material)resources.add(m.material)})
   resources.forEach(v=>v.dispose());return
  }
  requestAnimationFrame(frame)
  if(document.hidden||now-prev<(done&&now-begin<1800?16:33))return
  prev=now
  const t=reduce?2:(now-begin)/1000,u=done?A.clamp((t-.21)/.65,0,1):0
  const pulse=Math.max(0,1-t*2.8)
  base.rotation.y=.095*Math.sin(t*1.6)+.08;base.rotation.z=.04*Math.sin(t*42)*pulse
  lid.rotation.x=-1.51*(1-(1-u)**3);lock.position.y=-.105+.1*Math.min(1,t*6)*(done?1:0)
  light.intensity=u*(6+Math.sin(t*6));shine.scale.set(5.5,3.5,1);shine.material.opacity=u*(.52+.12*Math.sin(t*4))
  crystal.emissiveIntensity=.38+.16*Math.sin(t*4)+pulse
  coins.forEach((m,i)=>{const a=(t-.41-i*.019)/1.04;m.visible=done&&a>0&&a<1
    m.position.set(Math.sin(i*23)*(.42+a*2.63),.24+4*a*(1-a)*(1.15+(i%7)*.15),.22+a*1.69);m.rotation.set(a*8,i,a*12)})
  r.render(scene,cam)
 }
 frame(begin)
}
