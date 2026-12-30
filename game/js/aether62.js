'use strict'
// Screen-space emission pass over the 3D arena. Timings use the authoritative simulation clock.
function aether62(s,me,c,X,Z,k,w,H){
 const low=settings.quality==='Baixa',t=s.t,tau=2*Math.PI
 function stamp(i,x,y,d,h,a,angle=0){
  if(!sparks62.naturalWidth||!Number.isFinite(x+y+d+h+a+angle)||a<=0)return
  const W=sparks62.naturalWidth/3,H=sparks62.naturalHeight/3
  c.save();c.translate(x,y);c.rotate(angle);c.globalAlpha=Math.min(1,a)
  c.drawImage(sparks62,i%3*W+6,Math.floor(i/3)*H+6,W-12,H-12,-.5*d,-.5*h,d,h)
  c.restore()
 }
 const visible=(x,y)=>x>-k*3&&y>-k*3&&x<w+k*3&&y<H+k*3
 const hue=(id,p)=>id===8&&p?A.form(p).color:A.heroes[id]?.superColor||'#99eaff'
 const kinds=['storm','metal','leaf','fire','void','sun','metal','venom','sun','metal','wind','fire','sun','storm','water','storm','leaf','water','void','fire','storm','metal','void','sun','storm','ice','sun','blade','void','fire','venom','leaf','fire','blade','metal','venom','wind','void','ice','void','void','storm','sun','leaf','void','fire','wind','leaf','metal','blade','storm','ice','leaf','storm']
 const element=p=>p?.hero===8?['water','metal','fire','wind'][p.form||0]:kinds[p?.hero]||'sun'
 const clamp=n=>Math.min(1,Math.max(0,n))
 const frac=n=>n-Math.floor(n)
 const noise=n=>frac(Math.sin(n*12.962+3.6)*4435.529)
 function halo(x,y,r,col,opacity){
  if(!(r>0)||!Number.isFinite(x+y+r))return
  let g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,col);g.addColorStop(.25,col+'83');g.addColorStop(1,col+'00')
  c.fillStyle=g;c.globalAlpha=opacity;c.fillRect(x-r,y-r,r*2,r*2)
 }
 function line(x,y,x1,y1,color,size,alpha){
  c.globalAlpha=alpha;c.lineWidth=size;c.strokeStyle=color;c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);c.stroke()
 }
 function star(x,y,r,col,a){
  c.globalAlpha=a;c.fillStyle=col;c.beginPath()
  for(let j=0;j<8;j++){
   const b=j*Math.PI/4,d=j%2?r*.15:r;c.lineTo(x+Math.cos(b)*d,y+Math.sin(b)*d*1.14)
  }c.closePath();c.fill()
 }
 function ring(x,y,r,col,a,wd,from=0,span=tau){
  c.globalAlpha=a;c.lineWidth=wd;c.strokeStyle=col;c.beginPath();c.ellipse(x,y,r,r*tilt,0,from,from+span);c.stroke()
 }
 function fragments(x,y,r,col,u,id,n){
  const fade=(1-u)**1.35
  for(let i=0;i<n;i++){
   const v=id*19+i*43,a=noise(v)*tau,d=r*(.32+.96*noise(v+5))*(1-(1-u)**2),l=Math.sin(a)*tilt,h=Math.cos(a)
   const Y=y+l*d-r*u*((1.2+noise(v+8))*1.1-2*u),X=x+h*d
   line(X,Y,X+h*k*.26*fade,Y+k*fade*(l+u*2-1)*.22,i%3?col:'#fff5db',Math.max(.7,k*fade*.051),fade)
   if(!low&&i%5===0)star(X,Y,k*.13*fade,'#fff',.82*fade)
  }
 }
 c.save();c.lineCap='round';c.globalCompositeOperation='lighter'
 let budget=low?24:62
 for(const b of s.shots){
  const x=X(b.x,b.z),y=Z(b.z,b.x)-.424*k
  if(!visible(x,y)||!(budget>0))continue
  budget--
  let p=s.players[b.owner],col=b.color||hue(p?.hero,p)
  if(!/^#[a-f\d]{6}$/i.test(col))col='#e5fbff'
  const style=element(p),age=t*5+(b.id||0),strong=b.power||b.superKind,physical=b.egg||b.pencil||b.remote
  const r=k*(strong?.47:.29),speed=Math.hypot(b.vx,b.vz)||1,tail=k*Math.min(2.8,speed*.105)
  c.save();c.translate(x,y);c.rotate(Math.atan2(b.vz*tilt,b.vx))
  const spray={fire:0,storm:1,ice:2,water:2,wind:2,venom:3,void:3,leaf:5,blade:8,sun:8,metal:8}[style]??8
  const width=Math.max(k*1.18,tail*1.42)
  const noiseY=1+.12*Math.sin(37*t+b.id*5)
  halo(0,k*.36,r*2.8,col,.14)
  halo(0,0,r*2.5,col,physical?.23:.36)
  if(!physical){
   stamp(spray,-width*.25,0,width,width*.67*noiseY,strong?.73:.91)
   if(style==='ice')stamp(7,0,0,r*3,r*3,.69,t*3)
  }
  const fade=c.createLinearGradient(-tail,0,0,0);fade.addColorStop(0,col+'00');fade.addColorStop(.76,col+'b9');fade.addColorStop(1,'#fffdef')
  if(!physical){
   c.fillStyle=fade;c.globalAlpha=.29;c.beginPath();c.moveTo(-tail,0);c.quadraticCurveTo(-.5*tail,-.07*r,0,-.72*r);c.lineTo(0,.72*r);c.quadraticCurveTo(-.5*tail,.07*r,-tail,0);c.fill()
   if(style!=='void')star(0,0,r*.74,'#fffcf1',.46)
  }
  if(!low){
   const flame=style==='fire',arc=style==='storm',fluid=style==='water'||style==='venom'
   for(let l of [-1,1]){
    c.strokeStyle=fade;c.lineWidth=arc?1.5:1;c.globalAlpha=.48;c.beginPath();c.moveTo(0,0)
    for(let i=1;i<=9;i++){const u=i/9
     const f=arc?(noise(i+Math.floor(t*24)+l*3)-.5)*1.63:Math.sin(10*u+age*3)*u*.59
     c.lineTo(-tail*u,r*(l*Math.sin(u*3.14)*.65+f))
    }c.stroke()
   }
   for(let j=0;j<(flame?11:5);j++){
    const u=frac(age*.81+j*.237),Y=Math.sin(j*7.8+age*2)*r*(.35+u)
    if(flame)halo(-u*tail,Y,r*(1.33-u),j%2?'#ff740f':'#ff3104',.29*(1-u))
    else if(fluid)ring(-u*tail,Y,r*(.2+.1*noise(j)),col,.9*(1-u),1)
    else line(-tail*u,Y,-tail*u-r*.23,Y+.6,j%2?col:'#fff',1.32,1-u)
   }
   if(style==='ice'||style==='sun')star(-tail*.5,r*.6,r*.65,'#ffffff',.86)
   if(style==='void')ring(0,0,r*1.41,col,.95,1.9,t*12,4.8)
  }
  c.restore()
 }
 for(const p of s.players){
  if(p.dead||p.bag||!actors?.[p.id]?.a.visible)continue
  const x=X(p.x,p.z),y=Z(p.z,p.x),col=hue(p.hero,p),style=element(p)
  if(!visible(x,y))continue
  const sin=Math.sin(p.angle),cos=Math.cos(p.angle)
  const cast=p.cast54,u63=cast?(t-cast.at)/.84:2
  if(u63>=0&&u63<1){
   const u=u63,m=cast.boost?1.36:1,r=k*m*(.59+1.91*(1-(1-u)**3)),a=(1-u)**1.3
   const glow=cast.boost?'#fb9cff':hue(cast.id,p)
   const tile=({fire:6,water:7,ice:7,storm:1,venom:3,void:3,wind:2,blade:4,leaf:5})[kinds[cast.id]]??8
   stamp(tile,x+cos*k*u,y-k*.48+sin*k*u*tilt,r*1.69,r*1.43,a*.37,p.angle+u*.6)
   ring(x,y,r,glow,a,2.8);ring(x,y,r*.95,'#ffefc9',a,1,p.angle-1.2,2.4)
   if(!low&&!signature88.designs[cast.id]){
     for(let i=0;i<8;i++){
      const theta=i*tau/8+u*2,px=x+r*Math.cos(theta),py=y+r*tilt*Math.sin(theta)
     ring(x,y,r*.79,glow,a,2,theta,.58)
     star(px,py-k*u*1.4,k*.19*a,glow,a);line(px,py,px,py-k*u*1.4,glow,1.4,a*.66)
    }
    fragments(x,y,r,glow,u,p.id+cast.id,cast.boost?26:13)
   }
  }
  if(p.burn||p.poison||p.snBlackFire)stamp(p.poison||p.snBlackFire?3:0,x,y-k*.87,k*2.15,k*1.39,.52+.12*Math.sin(t*29),1.57)
  if(p.burst>0&&!low&&!cast){
   const a=clamp(p.burst/.42),r=k*(4.8-3*a)
   stamp(style==='fire'?6:style==='ice'||style==='water'?7:8,x,y-.32*k,r,r*.89,a*.84,t*.84)
  }
  if(p.casting>0){
   const u=clamp(1-p.casting/.48),power=1-u
   const close=meleeMode(p)||A.form(p).range<=5
   const Y=y-.49*k
   if(close){
    stamp(4,x+cos*k*.52,Y+sin*k*.49,k*4.7,k*4.18,Math.sin(u*Math.PI)*.84,p.angle+u*.72-.4)
    const sweep=p.angle-1.12+2.24*Math.sin(u*1.55)
    for(let j=0;j<16;j++){
     const q=j/16,a=sweep-.145*j,r=k*(1.15+u*.97-q*.36)
     ring(x,Y,r,col,(1-q)*power,k*.26*(1-q)+.5,a,.188)
     ring(x,Y,r,'#ffffec',(1-q)*power,k*.05,a,.186)
    }
    halo(x+k*1.6*Math.cos(sweep),Y+k*tilt*1.6*Math.sin(sweep),k*.77,col,power)
   }else{
    const x1=x+k*cos*.8,y1=Y+k*sin*.8*tilt
    halo(x1,y1,k*power,col,power*.85)
    if(u<.42){star(x1,y1,k*.52*power,'#fff3c6',power);fragments(x1,y1,k*.71,col,u/.42,p.id,low?3:9)}
   }
  }
  if((p.burst>0&&!p.cast54)||p.wake>0||p.rush>0){
   const u=p.burst>0?clamp(1-p.burst/.42):.5+.14*Math.sin(t*6),radius=k*(p.burst>0?.65+2.25*(1-(1-u)**2):1.24)
   const a=1-u
   halo(x,y,radius*1.26,col,.37*a);ring(x,y,radius,col,a,k*.09)
   if(!low){
    for(let j=0;j<6;j++){
     const theta=t*2.3+j*tau/6
     ring(x,y,radius*.87,'#fff8dd',a,1.8,theta,.83)
     const X=x+radius*Math.cos(theta),Y=y+radius*tilt*Math.sin(theta)
     star(X,Y,k*.21,col,a);line(X,Y,X,Y-k*.7*a,col,k*.039,a)
    }
    if(p.burst>0)fragments(x,y,k*2.09,col,u,p.id,24)
   }
  }
 }
 for(const d of s.drops){
  const x=X(d.x,d.z),y=Z(d.z,d.x),f=clamp(1-d.life/(d.duration||.62))
  if(!visible(x,y))continue
  if(d.superKind==='snSword'){
   const sy=y-k*(.4+8*(1-f*f))*.525
   stamp(8,x,sy,k*1.55,k*2.37,.38,t*4)
   line(x,sy-k*1.73,x,sy,'#ffd49d',1.36,.82)
  }else if(['snFirewall','foster','brasa','snMeteor','snLava'].includes(d.superKind)){
   stamp(6,x,y-k*.5,k*3.25,k*3.25,.64,2*f)
  }else if(d.superKind==='snLightning')stamp(1,x,y-k*1.86,k*5.2,k*2,.91,1.57)
  else if(!d.superKind&&d.fromX!=null){
   const ix=d.fromX+(d.x-d.fromX)*Math.min(1,f/.45),iz=d.fromZ+(d.z-d.fromZ)*Math.min(1,f/.45);const px=X(ix,iz)
   const py=Z(iz,ix)-k*(.83+(1-f)*.58+Math.sin(f*Math.PI)*6)*.525
   if(!d.numeral)stamp(8,px,py,k*1.23,k*1.82,.48,f*2)
  }
 }
 let hits=low?9:24
 for(const f of s.fx){
  if(f.skinKO800!=null||f.time<=0||f.time>.36||hits<=0)continue
  const x=X(f.x,f.z),y=Z(f.z,f.x)-.45*k
  if(!visible(x,y))continue
  hits--
  const u=clamp(1-f.time/.35),r=k*Math.min(2.1,Math.max(.63,f.n||1)),col=/^#[a-f\d]{6}$/i.test(f.color)?f.color:'#ffbd66'
  stamp(f.damage?8:f.n>=2?6:7,x,y,r*(1+u*1.6),r*(1+u*1.6),.84*(1-u),f.id)
  halo(x,y,r*1.19,col,(1-u)*.42)
  fragments(x,y,r*1.25,col,u,f.id,low?6:18)
  if(u<.43){star(x,y,r*(.84-u),'#fff4de',1-u*2);line(x-r,y,x+r,y,col,1.1,1-u*2)}
  if(f.damage||f.n>1)ring(x,y+k*.32,r*(.51+.85*u),col,(1-u)**2,1.8)
 }
 c.restore()
}

// Physical projectile cores reuse the same shader and buffer geometry across volleys.
function core62(o,color,kind){
 let key='fx62/'+kind+color
 if(!materials[key]){
  const metal=kind==='blade'||kind==='metal'
  const pearl=kind==='egg'||kind==='water'
  const m=materials[key]=new T.MeshStandardMaterial({color,metalness:metal?.59:.095,roughness:pearl?.24:metal?.26:.4,emissive:color,emissiveIntensity:metal?.27:pearl?.17:.63})
  if(kind==='fire'||kind==='void'){
   m.onBeforeCompile=shader=>{
    shader.uniforms.phase62=clock62
    shader.vertexShader='uniform float phase62; varying vec3 vFlame62;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
      vFlame62=position;
      vec3 transformed=position*(1.+.09*sin(position.x*15.+phase62*18.)*cos(position.z*13.+phase62*9.));`)
    shader.fragmentShader='uniform float phase62; varying vec3 vFlame62;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
      vec3 a=vFlame62*12.;
      float fire=sin(a.x*2.+cos(a.y+phase62*11.)*3.)*cos(a.z*2.+sin(a.x+phase62*8.));
      float edge=pow(1.-max(dot(normalize(vViewPosition),normal),0.),2.);
      totalEmissiveRadiance*=.6+1.7*edge+fire*.55;
      totalEmissiveRadiance+=vec3(1.,.8,.45)*smoothstep(.3,.95,fire)*.64;`)
   }
  }
 }
 o.material=materials[key]
}
const clock62={value:0}
const sparks62=new Image()
sparks62.src='assets/real62/impacts.png'
