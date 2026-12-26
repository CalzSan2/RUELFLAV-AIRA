'use strict'
// A câmera ortográfica, o HUD e o mouse compartilham o mesmo centro em metros.
const viewCenter={x:0,z:0}
function follow(p,s=activeGame){
 const limitX=Math.max(0,s.W-innerWidth/(2*floorScale)+1.1)
 const limitZ=Math.max(0,s.H-innerHeight/(2*floorScale*tilt)+1.25)
 // Aproxima-se dos limites progressivamente, deixando mais espaço à frente.
 const track=(v,limit,max)=>v*.8*limit/max+.2*v+Math.sin(v/max*Math.PI)*Math.min(2.6,limit*.33)
 viewCenter.x=track(p.x,limitX,s.W)
 viewCenter.z=track(p.z,limitZ,s.H)
 camera.position.set(viewCenter.x,34,21+viewCenter.z)
}
function radar(s,me,c,w){
 const scale=Math.min(3.15,w/460,innerHeight/280)*33/s.W
 const cx=w-s.W*scale-84,cy=25+s.H*scale
 c.save();c.translate(cx,cy);c.scale(scale,scale)
 c.beginPath();c.roundRect(-s.W,-s.H,s.W*2,s.H*2,2.7)
 c.fillStyle='#10191de9';c.fill();c.lineWidth=1.6/scale;c.strokeStyle='#e6c17cdd';c.stroke();c.clip()
 c.fillStyle='#a6967d'
 for(const b of [...A.wallList(s),...s.doors])c.fillRect(b.x-b.w/2,b.z-b.h/2,b.w,b.h)
 const mark=(p,color,r=1.1)=>{
   c.beginPath();c.arc(p.x,p.z,s.mode===16?r*2.5:r,0,Math.PI*2);c.fillStyle=color;c.fill();c.strokeStyle='#091331';c.stroke()
 }
 c.strokeStyle='#fff7';c.lineWidth=1/scale
 const dx=w/2/floorScale,dz=innerHeight/2/floorScale/tilt
 c.strokeRect(viewCenter.x-dx,viewCenter.z-dz,dx*2,dz*2)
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
   if(p.team!==me.team&&!room?.watch&&(!A.canSee(me,p)||!s.players.some(q=>q.team===me.team&&!q.dead&&A.dist(q,p)<15)))continue
   mark(p,friendly(p),p.boss?2:1.27)
 }
 if(s.mode===2){
   for(const d of [-1,1]){c.fillStyle=d===-1?'#289bff':'#fb4a65';c.fillRect(d*(s.W-1)-1,-3,2,6)}
   mark(s.ball,'#ffdb35',1.75)
 }
 if([0,6,9].includes(s.mode))mark(s.target,'#ffdf5e',2)
 if(s.mode===0)for(const q of s.bases)mark(q,'#bafaff',1.7)
 if(s.mode===5)for(const q of s.pair)mark(q,'#ffe86b',2)
 for(const q of s.forts||[])mark(q,q.owner===-1?'white':q.owner===me.team?'#5ae6ff':'#ff687a',2.5)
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
   const mine=p.id===localPlayer,role=mine?'VOCÊ':p.boss?'CHEFE':p.horde?'FERA':p.bot?'BOT':'ONLINE'
   const color=mine?'#ffe057':event?'#ff6466':lineupColor(p)
   return '<article class="playerTicket '+(mine?'mine':'')+'" data-player="'+p.id+'" style="--team:'+color+'"><em>'+(++n)+'</em><div>'+xunkPortrait(p.hero,p.skin)+'</div><section><strong>'+cleanName(p.name)+'</strong><small>'+A.heroes[p.hero].name+' • Nv. '+p.level+'</small></section><b>'+role+'</b></article>'
 }).join('')+'</div>').join('')
 board.className=event?'royale':'classic'
 board.innerHTML='<header><div><small>'+A.maps[s.map].name+'　•　'+roster.length+' JOGADORES</small><h1>'+m.name+(event?' • Battle Royale':'')+'</h1></div><aside><small>COMEÇA EM</small><b id="seconds">5</b></aside><i id="countBar"></i></header>'+decks+'<footer><span>OBJETIVO</span>'+m.info.replace(String(A.modes[s.mode].goal),s.meta||m.goal)+'</footer>'
 paint()
 board.hidden=false
 previewArena(s,id)
 s.countdown??=5
 lineupUntil=performance.now()+s.countdown*1000
}
function previewArena(s,id){
 render({...s,t:1},s.players[id],null,true)
 const board=el('lineup')
 for(const pin of board.querySelectorAll('.spawnPin'))pin.remove()
 for(const card of board.querySelectorAll('.playerTicket')){
   const p=s.players[+card.dataset.player],pin=document.createElement('span')
   pin.className='spawnPin'+(card.classList.contains('mine')?' mine':'')
   pin.style.setProperty('--team',card.style.getPropertyValue('--team'))
   pin.style.left=innerWidth/2+p.x*floorScale+'px'
   pin.style.top=innerHeight/2+p.z*tilt*floorScale+'px'
   const compact=s.mode===16||s.players.some(q=>!q.bench&&q!==p&&Math.abs(q.x-p.x)*floorScale<innerWidth*.105&&Math.abs(q.z-p.z)*tilt*floorScale<innerHeight*.068)
   if(compact)pin.classList.add('compact')
   if(compact&&s.mode!==16&&s.mode!==7)pin.classList.add(p.x<0?'rightPin':'leftPin')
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

