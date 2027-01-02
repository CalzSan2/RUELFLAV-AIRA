'use strict'
let aerial671=true
// Keep the legacy world-space 2D projection for both overhead views.
function cameraPreference902(){return ['Aérea','Panorâmica','Primeira pessoa'].includes(settings.camera902)?settings.camera902:'Aérea';}
function firstPerson902(){return !!renderer&&!aerial671;}
function panoramic902(){return cameraPreference902()==='Panorâmica';}
function applyCamera902(){
 if(typeof renderer==='undefined'&&!activeGame)return;
 const forceAerial=typeof spectatorFree!=='undefined'&&spectatorFree.active;
 const next=!renderer||forceAerial||cameraPreference902()!=='Primeira pessoa';
 const changed=aerial671!==next;aerial671=next;
 if(typeof view66!=='undefined')view66.state.third=false;
 if(changed&&typeof clearInput==='function')clearInput();
 if(changed&&aerial671&&document.pointerLockElement===el('hud'))document.exitPointerLock?.();
 if(!activeGame||!camera)return;
 const own=activeGame.players.find(v=>v.id===myId);if(!own)return;const p=typeof survivalWatch917!=='undefined'&&survivalWatch917.active?survivalWatch917.view(activeGame,own):own;
 if(changed)chase3.reset(p);
 if(!activeGame.penalties&&el('lineup').hidden){setArenaLens(false,activeGame);follow(p,activeGame);}
}
const viewCenter={x:0,z:0}

const chase3={
 yaw:0, pitch:.085, orbit:null, id:null, lens:null,
 reset(p){
   this.id=p.id; this.yaw=Number.isFinite(p.angle)?p.angle:(p.team?Math.PI:0)
   this.pitch=.065;this.fov=76;this.focus=0;view66.reset()
 },
 turn(dx,dy){
   const gain=Math.min(3,Math.max(.25,Number(settings.sensitivity)||1))*(1-.33*this.focus)
   this.yaw+=dx*.003*gain
   this.pitch=Math.max(-.73,Math.min(1.17,this.pitch+dy*.0023*gain))
 },
 active(){return !!(renderer&&activeGame&&!activeGame.penalties&&activeGame.winner==null&&!paused&&!page&&el('lineup').hidden)},
 step(dt){
   if(document.pointerLockElement===el('hud')&&!this.active())document.exitPointerLock()
   if(!this.active())return
   if(aerial671)return
   view66.step(dt)
   this.turn((+keys.has('ARROWRIGHT')-keys.has('ARROWLEFT'))*dt*740,(+keys.has('ARROWDOWN')-keys.has('ARROWUP'))*dt*400)
 },
 project(x,z,h=0){
   const v=this.tmp??=new T.Vector3()
   v.set(x,h,z).project(this.lens)
   return v.z>1||v.z< -1?{x:-9000,y:-9000}:{x:(1+v.x)*innerWidth*.5,y:(1-v.y)*innerHeight*.5}
 },
 range(ground){
   return Math.max(.55,Math.min(50,((this.height||1.58)-(ground?0:.8))/Math.max(.001,Math.tan(this.pitch))))
 },
 ring(c,q,r,col,ratio=1,fill=false){
   c.save();c.beginPath();let pen=false,cut=false
   const steps=r>10?100:32
   for(let i=0;i<=steps;i++){
     const a=2*Math.PI*ratio*i/steps-Math.PI/2
     const v=this.project(q.x+r*Math.cos(a),q.z+r*Math.sin(a),.06)
     if(v.x===-9000){pen=false;cut=true;continue}
     if(pen)c.lineTo(v.x,v.y);else c.moveTo(v.x,v.y)
     pen=true
   }
   if(fill&&!cut){c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=2;c.stroke()}
   c.restore()
 },
}
// Broadcast-style football camera. X remains horizontal; depth compression and
// the projection scale are shared with mouse targeting, HUD and visibility.
const stadiumState907={ready:false,x:0,z:0,scale:0,id:null,side:0,stamp:0};
function stadium907(s){return s?.mode===25&&activeGame?.mode===25&&!firstPerson902();}
function stadiumPlan907(s,p,w,h,wide=false){
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),b=s.ball||p;
 const side=A.footballDirection804(s,p.team),dx=clamp(b.x-p.x,-26,26),dz=clamp(b.z-p.z,-24,24);
 const goal=side*s.W,goalDist=Math.abs(goal-p.x);
 const span=(wide?58:49.5)+Math.min(9,Math.abs(dx)*.27);
 const scale=Math.min(w/span,h/(wide?29.5:25.5)),halfX=w/(2*scale),halfZ=h/(2*scale*stadiumTilt907);
 let x=p.x+dx*.40+side*3.8;
 if(goalDist<40)x=side>0?Math.max(x,goal-halfX+4):Math.min(x,goal+halfX-4);
 let z=p.z+dz*.37;
 const limitX=Math.max(0,s.W-halfX+5),limitZ=Math.max(0,s.H-halfZ+4);
 x=clamp(x,-limitX,limitX);z=clamp(z,-limitZ,limitZ);
 return {x,z,scale,side,halfX,halfZ};
}
function stadiumFollow907(s,p){
 const q=stadiumPlan907(s,p,innerWidth,innerHeight,panoramic902()),c=stadiumState907,now=performance.now();
 const snap=!c.ready||c.id!==p.id||c.side!==q.side||Math.hypot(q.x-c.x,q.z-c.z)>28;
 const a=snap?1:1-Math.exp(-Math.max(1,Math.min(120,now-c.stamp))/115);
 c.x+=(q.x-c.x)*a;c.z+=(q.z-c.z)*a;c.scale+=(q.scale-c.scale)*a;
 Object.assign(c,{ready:true,id:p.id,side:q.side,stamp:now});
 tilt=stadiumTilt907;floorScale=c.scale;viewCenter.x=c.x;viewCenter.z=c.z;
 camera.right=innerWidth/(2*c.scale);camera.left=-camera.right;
 camera.top=innerHeight/(2*c.scale);camera.bottom=-camera.top;camera.updateProjectionMatrix();
 camera.position.set(c.x,22,30+c.z);camera.lookAt(c.x,0,c.z);camera.updateMatrixWorld(true);
}
function follow(p,s=activeGame){
 if(firstPerson902()){
   if((room?.watch||s.spectatorLocal||(typeof survivalWatch917!=='undefined'&&survivalWatch917.active))&&Number.isFinite(p.angle)){if(chase3.id!==p.id)chase3.reset(p);chase3.yaw=p.angle;}
   view66.track(p,s);return
 }

 if(stadium907(s)){stadiumFollow907(s,p);return;}
 if(stadiumState907.ready||tilt!==overheadTilt907)setArenaLens(false,s);
 stadiumState907.ready=false;tilt=overheadTilt907;
 const limitX=Math.max(0,s.W-innerWidth/(2*floorScale)+1.1)
 const limitZ=Math.max(0,s.H-innerHeight/(2*floorScale*tilt)+1.25)
 // Aproxima-se dos limites progressivamente, deixando mais espaço à frente.
 const track=(v,limit,max)=>v*.8*limit/max+.2*v+Math.sin(v/max*Math.PI)*Math.min(2.6,limit*.33)
 viewCenter.x=panoramic902()?Math.max(-limitX,Math.min(limitX,p.x*.76)):track(p.x,limitX,s.W)
 viewCenter.z=panoramic902()?Math.max(-limitZ,Math.min(limitZ,p.z*.76)):track(p.z,limitZ,s.H)
 camera.position.set(viewCenter.x,34,21+viewCenter.z);camera.lookAt(viewCenter.x,0,viewCenter.z);camera.updateMatrixWorld(true)
}
function radar(s,me,c,w){
 if(s.mode===25)return footballView804.radar(s,me,c,w);
 const scale=Math.min(2.35,w/500,innerHeight/320)*33/s.W
 const cx=w-s.W*scale-66,cy=13+s.H*scale
 c.save();c.translate(cx,cy);c.scale(scale,scale)
 c.beginPath();c.roundRect(-s.W,-s.H,s.W*2,s.H*2,2.7)
 c.fillStyle='#10191de9';c.fill();c.lineWidth=1.6/scale;c.strokeStyle='#e6c17cdd';c.stroke();c.clip()
 c.fillStyle='#487c46'
 for(const q of s.bushes||A.maps[s.map].features||[])if(q.type===3)c.fillRect(q.x-1.18,q.z-1.18,2.36,2.36)
 c.fillStyle='#a6967d'
 for(const b of [...A.wallList(s),...s.doors])c.fillRect(b.x-b.w/2,b.z-b.h/2,b.w,b.h)
 const mark=(p,color,r=1.1)=>{
   c.beginPath();c.arc(p.x,p.z,s.mode===16?r*2.5:r,0,Math.PI*2);c.fillStyle=color;c.fill();c.strokeStyle='#091331';c.stroke()
 }
 c.strokeStyle='#fff7';c.lineWidth=1/scale
 const dx=w/2/floorScale,dz=innerHeight/2/floorScale/tilt
 if(renderer&&!aerial671){
   c.save();c.translate(me.x,me.z);c.rotate(chase3.yaw);c.beginPath()
   c.moveTo(0,0);c.lineTo(9,-5);c.lineTo(9,5);c.closePath();c.fillStyle='#ffffff44';c.fill();c.stroke();c.restore()
 }else c.strokeRect(viewCenter.x-dx,viewCenter.z-dz,dx*2,dz*2)
 if(A.survival(s.mode)&&s.mode!==15){
   if(s.mode===16){
     c.beginPath();c.rect(-s.W,-s.H,2*s.W,2*s.H);c.arc(0,0,s.radius,0,Math.PI*2)
     c.fillStyle='#cc286b88';c.fill('evenodd')
   }
   c.beginPath();c.arc(0,0,s.radius,0,Math.PI*2);c.strokeStyle='#ff6688';c.stroke()
 }
 if(s.floor)for(const q of s.floor)if(q.fall<=s.t){c.fillStyle='#951f4e';c.fillRect(q.x-s.W/7,q.z-s.H/5,s.W*2/7,s.H*2/5)}
 const friendly=p=>p.team===me.team?'#48dfff':'#ff556e'
 for(const p of s.players){
   if(p.dead||p.bag||p.id===me.id)continue
   if(!room?.watch&&!s.spectatorLocal&&!me.dead&&(!A.canSee(me,p)||p.team!==me.team&&!s.players.some(q=>q.team===me.team&&!q.dead&&A.dist(q,p)<15&&(!renderer||view66.visible(s,q,p)))))continue
   mark(p,friendly(p),p.boss?2:1.27)
 }
 if(s.mode===2){
   for(const d of [-1,1]){c.fillStyle=d===-1?'#289bff':'#fb4a65';c.fillRect(d*(s.W-1)-1,-3,2,6)}
   mark(s.ball,'#ffdb35',1.75)
 }
 if(s.mode===19&&s.reactor)mark(s.reactor,'#b4fbff',2.5);
 if([0,6,9].includes(s.mode))mark(s.target,'#ffdf5e',2)
 if(s.mode===0)for(const q of s.bases)mark(q,'#bafaff',1.7)
 if(s.mode===5)for(const q of s.pair)mark(q,'#ffe86b',2)
 for(const q of s.forts||[])mark(q,q.owner===-1?'white':q.owner===me.team?'#5ae6ff':'#ff687a',2.5)
 if(s.territory920)mark(s.territory920,'#ffe2a0',s.territory920.r);
 if(s.crown920){const p=s.players.find(v=>v.id===s.crown920.owner);if(!p||A.canSee(me,p))mark(s.crown920,'#ffd75a',1.35);}
 if(s.fragment&&!s.fragment.found)mark(s.fragment,'#58ffdd',1.4)
 if(!me.dead)mark(me,'#95ff59',1.84)
 c.restore()
}
// Uma única camada de tinta sobre o piso, atrás dos personagens e obstáculos.
function paintJuice(s,c){
 c.save()
 c.lineJoin='round';c.lineCap='round'
 for(const q of s.ribbons){
   const r=q.boost?1.34:.8
   const cells=q.points
   const last=cells.at(-1)
   let previous
   c.beginPath()
   for(const p of cells){
     if(!previous||A.dist(p,previous)>1.35){
       c.moveTo(p.x,p.z);c.lineTo(p.x+.005,p.z)
     }else c.lineTo(p.x,p.z)
     previous=p
   }
   for(const [width,color] of [[2.06,'#7c3542'],[1.78,'#ff538e'],[1.07,'#ffe5a0'],[.52,'#a14e32']]){
     c.strokeStyle=color;c.lineWidth=width*r;c.stroke()
   }
   for(let i=0;i<cells.length;i+=4){
     const p=cells[i],off=Math.sin(i*2)*r*.86
     c.beginPath();c.fillStyle='#fffada';c.arc(p.x+off,p.z+Math.cos(i)*.29,.091,0,Math.PI*2);c.fill()
   }
   c.beginPath();c.fillStyle='#ffb6bc';c.arc(last.x,last.z,r*.38,0,Math.PI*2);c.fill()
 }
 c.restore()
}
function juiceMesh(s){
 if(!s.ribbons.length){
   if(motion.paint)motion.paint.visible=false
   return
 }
 if(!motion.paint){
   const canvas=document.createElement('canvas')
   const density=s.mode===16?12:40
   canvas.width=s.W*density;canvas.height=s.H*density
   const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter
   const mesh=new T.Mesh(new T.PlaneGeometry(s.W*2,s.H*2),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
   mesh.position.y=.028;mesh.rotation.x=-Math.PI/2;scene.add(mesh);motion.paint=mesh
 }
 const mesh=motion.paint
 mesh.visible=true
 const stamp=s.ribbons.map(q=>q.id+'-'+q.points.length).join('/')
 if(stamp===motion.stamp)return
 motion.stamp=stamp
 const tex=mesh.material.map,canvas=tex.image,c=canvas.getContext('2d')
 const density=canvas.width/(2*s.W)
 c.setTransform(density,0,0,density,canvas.width/2,canvas.height/2)
 c.clearRect(-s.W,-s.H,s.W*2,s.H*2);paintJuice(s,c);tex.needsUpdate=true
}
function juiceFloor(s,c,X,Z,k){
 if(renderer||!s.ribbons.length)return
 c.save();c.translate(X(0),Z(0));c.scale(k,k*tilt);c.globalAlpha=.6;paintJuice(s,c);c.restore()
}
let lineupUntil=0
function lineupColor(p){
 return ['#46d9ff','#ff657b','#8af76d','#ffba54','#b78aff','#fc79db'][p.team]||'#fff'
}
// Immutable selection artwork is used in team introductions as well;
// cosmetics/evolution remain visible in the actual match model.
function lineupPortrait712(id,skin,evolved){
 const h=A.heroes[id];
 if(!Number.isInteger(id)||!h||!((id>=0&&id<=41&&id!==35)||(id>=47&&id<=57)))return xunkPortrait(id,skin,evolved);
 return '<img class="lineupArt712" src="assets/retratos710/'+id+'.webp'+(id>=54&&id<=57?'?v=91900':'')+'" alt="'+esc25(h.name)+'" width="384" height="384" decoding="async" loading="eager" fetchpriority="high">';
}
function beginLineup(s,id){
 const board=el('lineup')
 board.hidden=true;board.innerHTML=''
 if(s.practice||s.t>0||s.countdown===0)return
 const roster=s.players.filter(p=>!p.bench),localPlayer=room?.watch||room?.bench?-1:id
 const event=s.mode===16,m=A.mode(s.mode,s.day)
 const sides=[[],[]]
 // Na batalha real, os números seguem a ordem das colunas do mapa.
 roster.sort((a,b)=>a.x-b.x||a.z-b.z)
 roster.forEach((p,i)=>sides[+(i>=Math.ceil(roster.length/2))].push(p))
 if(!event&&new Set(roster.map(p=>p.team)).size===2){
   sides[0]=roster.filter(p=>p.team===0);sides[1]=roster.filter(p=>p.team!==0)
 }
 for(const side of sides)side.sort((a,b)=>a.z-b.z||a.x-b.x)
 let n=0
 const versus62=!event&&new Set(roster.map(p=>p.team)).size===2
 const decks=sides.map((side,i)=>'<div class="deck side'+i+' count'+side.length+(side.length>3?' dense62':'')+'">'+(versus62&&side.length?'<label style="--accent:'+lineupColor(side[0])+'">'+(side.some(q=>q.id===localPlayer)?'SEU TIME':localPlayer<0?(i?'TIME VERMELHO':'TIME AZUL'):'ADVERSÁRIOS')+'</label>':'')+side.map(p=>{
   const mine=p.id===localPlayer,role=s.mode===25?(mine?'VOCÊ • ':'')+footballView804.role(p):mine?'VOCÊ':p.goalkeeper904?'GOLEIRO':p.boss?'CHEFE':p.horde?'FERA':p.bot?'BOT':'ONLINE'
   const color=mine?'#ffe057':event?'#ff6466':lineupColor(p)
   return '<article class="playerTicket '+(mine?'mine':'')+'" data-player="'+p.id+'" style="--team:'+color+'"><em>'+(++n)+'</em><div>'+lineupPortrait712(p.hero,p.skin,p.evolved)+'</div><section><strong>'+cleanName(p.name)+'</strong><small>'+A.heroes[p.hero].name+' • Nv. '+p.level+'</small></section><b>'+role+'</b></article>'
 }).join('')+'</div>').join('')
 board.className=event?'royale':s.mode===25?'classic football804':'classic'
 board.innerHTML='<header><div><small>'+A.maps[s.map].name+'　•　'+roster.length+' JOGADORES</small><h1>'+m.name+(event?' • Battle Royale':'')+'</h1></div><aside><small>COMEÇA EM</small><b id="seconds">5</b></aside><i id="countBar"></i></header>'+decks+'<footer><span>OBJETIVO</span>'+(s.mode===25?m.info:m.info.replace(String(A.modes[s.mode].goal),s.meta||m.goal))+'</footer>'
 paint()
 board.hidden=false
 s.countdown??=5
 lineupUntil=performance.now()+s.countdown*1000
 if(s.mode===25)footballIntro907.reset();
 previewArena(s,id)
}
function previewArena(s,id){
 if(s.mode===25&&footballIntro907.tick(s,id,el('lineup'),true))return;
 render({...s,t:1},s.players[id],null,true)
 const board=el('lineup')
 for(const pin of board.querySelectorAll('.spawnPin'))pin.remove()
 for(const card of board.querySelectorAll('.playerTicket')){
   const p=s.players[+card.dataset.player],pin=document.createElement('span')
   pin.className='spawnPin'+(card.classList.contains('mine')?' mine':'')
   pin.style.setProperty('--team',card.style.getPropertyValue('--team'))
   pin.style.left=innerWidth/2+p.x*floorScale+'px'
   pin.style.top=innerHeight/2+p.z*tilt*floorScale+'px'
   const compact=s.mode===25||s.mode===16||s.players.some(q=>!q.bench&&q!==p&&Math.abs(q.x-p.x)*floorScale<innerWidth*.105&&Math.abs(q.z-p.z)*tilt*floorScale<innerHeight*.068)
   if(compact)pin.classList.add('compact')
   if(compact&&s.mode!==25&&s.mode!==16&&s.mode!==7)pin.classList.add(p.x<0?'rightPin':'leftPin')
   pin.innerHTML='<b>'+card.querySelector('em').textContent+'</b>'+(compact?'':'<small>'+(p.id===id&&card.classList.contains('mine')?'VOCÊ':cleanName(p.name))+'</small>')
   board.append(pin)
 }
}
function updateLineup(s,now){
 const board=el('lineup')
 if(board.hidden)return false
 if(!online||room?.host&&!room.dedicated)s.countdown=Math.max(0,(lineupUntil-now)/1000)
 if(s.countdown>0){
   el('seconds').textContent=Math.min(5,Math.ceil(s.countdown))
   el('countBar').style.transform='scaleX('+Math.min(1,s.countdown/5)+')'
   if(s.mode===25)footballIntro907.tick(s,myId,board);
   return true
 }
 setArenaLens(false);follow(s.players[myId])
 board.hidden=true;board.innerHTML='';clearInput();tone(630,.19,false,920);motion.frame=performance.now()
 return false
}

function liquidShot(b,object,t){
 const a=Math.atan2(b.vx,b.vz)
 for(let i=0;i<4;i++){
   const size=[.56,.39,.24,.135][i]
   const shape=object('juice'+b.id+'_'+i,'orb',i===3?'#fff':b.color,b.x-b.vx*.021*i,.78+.075*Math.sin(t*21+i),b.z-b.vz*.021*i,size,i>0)
   shape.rotation.y=a;shape.scale.z*=1.56
 }
 object('glint'+b.id,'orb','#fff',b.x-.061,.988,b.z,.156,true)
}


function arenaSkyFPS(world,cam){
 let sky=world.userData.fpsSky
 if(!sky){
   const mat=new T.ShaderMaterial({
     side:T.BackSide,depthWrite:false,uniforms:{night66:{value:['neon','space'].includes(A.maps[activeGame.map].theme)?1:0}},
     vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
     fragmentShader:`
     varying vec3 dir;
     uniform float night66;
     void main(){
       vec3 v=normalize(dir);
       float y=v.y;
       float a=atan(v.z,v.x);
       vec3 c=mix(vec3(.99,.81,.58),vec3(.34,.69,.90),smoothstep(-.06,.23,y));
       c=mix(c,vec3(.055,.18,.42),smoothstep(.18,.83,y));
       float sun=max(0.,dot(v,normalize(vec3(.82,.31,-.41))));
       c+=vec3(1.,.76,.47)*(.27*pow(sun,16.)+.7*pow(sun,480.)+.6*smoothstep(.998,.999,sun));
       float cloud=sin(13.*a+3.*y)+.42*sin(31.*a-22.*y)+.32*cos(62.*y+sin(a*12.));
       c=mix(c,vec3(1.,.94,.86),.36*smoothstep(.62,1.6,cloud)*smoothstep(.07,.3,y)*(1.-smoothstep(.34,.56,y)));
       float ridge=.085+.047*sin(7.*a)+.03*cos(15.*a)+.022*sin(33.*a)+.008*sin(73.*a);
       c=mix(c,vec3(.38,.52,.65),1.-smoothstep(ridge-.003,ridge,y));
       float hill=.023+.026*cos(9.*a)+.017*sin(23.*a)+.012*sin(66.*a);
       c=mix(c,vec3(.20,.34,.45),1.-smoothstep(hill-.003,hill,y));
       if(night66>.5){
          c=c*vec3(.27,.27,.47)+vec3(.06,.019,.084);
          float star=fract(sin(dot(floor(vec2(a,y)*320.),vec2(13.51,61.73)))*14796.);
          c+=step(.998,star)*smoothstep(.07,.34,y)*.54;
       }
       gl_FragColor=vec4(c,1.);
     }`
   })
   sky=world.userData.fpsSky=new T.Mesh(new T.SphereGeometry(240,48,24),mat)
   sky.renderOrder=-100;world.add(sky)
 }
 sky.position.copy(cam.position);sky.visible=true
}
