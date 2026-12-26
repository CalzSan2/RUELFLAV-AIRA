'use strict'
function weyRig(a,body,head,skin){
 const palettes=[['#ff5991','#fff4cc','#80442b'],['#9b68eb','#fff4ed','#952e74'],null,null,['#ef5444','#ffe691','#46755a'],['#3481e8','#72ffff','#172952'],['#82e98e','#fcca62','#5b3879'],['#f5c340','#fff4b3','#9d3860']]
 const [berry,cream,choco]=palettes[skin]||palettes[0],ink='#312038'
 const legs=[],gun=group(body,.66,.85,.38)
 const box=(g,c,x,y,z,w,b,d)=>shape(g,'box',c,x,y,z,w,b,d)
 const orb=(g,c,x,y,z,r)=>shape(g,'orb',c,x,y,z,r,r,r)
 head.position.y=1.4
 // Papel dobrado, três camadas, carinha e um canudo com cotovelo.
 box(head,choco,0,-.61,0,1.3,.47,.95)
 box(head,cream,0,-.13,0,1.31,.55,.96)
 box(head,berry,0,.45,0,1.31,.64,.96)
 for(const side of [-1,1]){
   box(head,side<0?berry:cream,0,.91,side*.22,1.31,.094,.65).rotation.x=side*.76
   box(head,choco,side*.44,.05,.49,.1,.19,.04)
   orb(head,ink,side*.305,.28,.485,.207)
   orb(head,'white',side*.305-.027,.323,.578,.077)
   const blush=orb(head,'#ff93a6',side*.432,.109,.486,.132);blush.scale.y=.52
   const leg=group(a,.316*side,.43,0);legs.push(leg)
   box(leg,ink,0,-.065,0,.19,.37,.19)
   box(leg,cream,0,-.223,.094,.48,.265,.615)
   box(leg,berry,0,-.324,.1,.52,.104,.64)
   orb(body,choco,side*.68,1.14,.03,.34)
   if(side<0)orb(body,cream,-.77,1,.29,.38)
 }
 box(head,cream,0,1.17,0,1.31,.17,.117)
 box(head,ink,0,.018,.497,.246,.074,.042)
 box(head,ink,.119,.06,.496,.06,.1,.042)
 for(let i=0;i<3;i++)orb(head,A.flavors[i],(i-1)*.21,-.5,.49,.225)
 for(let i=0;i<6;i++)box(head,i%2?'#fff':berry,-.395,1.175+i*.091,-.12,.132,.099,.132)
 box(head,berry,-.568,1.644,-.12,.486,.128,.13).rotation.z=-.38
 shape(gun,'cyl',choco,0,.17,.14,.4,.72,.4).rotation.x=Math.PI/2
 for(let i=0;i<3;i++)orb(gun,A.flavors[i],(i-1)*.107,.17,.526,.125)
 if(skin===1)orb(head,'#e71b40',.33,1.27,0,.39)
 if(skin===4){box(head,cream,0,.72,.47,1.5,.082,.42);box(body,'#87512f',-.74,1,-.4,.46,.91,.55)}
 if(skin===5){box(head,ink,0,.33,.526,1.43,.36,.18);box(head,cream,0,.33,.633,1.1,.1,.04)}
 if(skin===6)shape(head,'cone',choco,.22,1.42,0,.93,.98,.83)
 if(skin===7)for(let i=0;i<4;i++)shape(head,'cone','#ffcb20',i*.25-.14,1.2,.26,.38,.64,.3)
 return {a,body,head,legs,gun}
}
function model(parent,id,skin){
 if(id===11&&skin===9)return eclipseRig(parent)
 const rig=baseModel(parent,id,skin===8&&id!==18&&id!==4?1:skin)
 if(skin===8){
   const gems=group(rig.body,0,1.6,-.6)
   rig.secret=gems
   const style=id%5
   if(style===0)for(const sign of [-1,1])for(let i=0;i<4;i++){
     const x=sign*(.7+.18*i)
     shape(gems,i%2?'gem':'cone',i%2?'#57ffee':'#6a45fa',x,.45-i*.27,0,.44,1.3,.31,true).rotation.z=-sign*(.46+.19*i)
   }
   if(style===1){
     for(let i=0;i<8;i++){
       const t=Math.PI*i/4
       shape(gems,'cone',i%2?'#27fff0':'#ffd42c',Math.cos(t)*.73,1.02,Math.sin(t)*.73+.5,.32,.89,.32,true)
     }
     shape(rig.body,'box','#078874',0,.96,-.47,1.38,1.57,.18).rotation.x=.33
   }
   if(style===2)for(let i=0;i<12;i++){
     const t=i*Math.PI/6
     shape(gems,'gem',i%2?'#ff2964':'#ffb256',Math.cos(t)*1.3,.1+Math.sin(t)*1.3,0,.43,.63,.26,true).rotation.z=t
   }
   if(style===3)for(const sign of [-1,1])for(let i=0;i<3;i++){
     const m=shape(gems,'box',i%2?'#fe36da':'#5fffff',sign*(1.06+.24*(i%2)),.68-.47*i,0,.24,.71,.23,true)
     m.rotation.z=sign*(i%2?-.71:.71)
   }
   if(style===4)for(let i=0;i<7;i++){
     const t=2*Math.PI*i/7
     shape(gems,'gem',i%2?'#7adcff':'#cdfffd',Math.cos(t)*1.15,Math.sin(t*2)*.55,Math.sin(t)*1.15+.5,.35,1.07,.35,true)
   }
   shape(rig.head,'gem',['#6cfff2','#ffe432','#ff3349','#f17bff','#bdf9ff'][style],0,.97,.38,.5,.79,.5,true)
 }
 return rig
}
function newPose(o,p,s,object){
 const t=motion.time,col=A.heroes[p.hero].superColor
 if(o.eclipse)animateEclipse(o,t)
 if(o.secret){o.secret.rotation.y=p.hero%5===4?t*2:.44*Math.sin(5*t);o.secret.position.y=1.6+.11*Math.sin(t*6)}
 if(p.dash){
   o.a.rotation.x=.77;o.a.rotation.z=.46
   for(let i=1;i<5;i++)object('dash'+p.id+'_'+i,'gem','#b0fff7',p.x-p.vx*i*.023,.67,p.z-p.vz*i*.023,.47-.075*i,true)
 }
 if(p.armed||p.wake){
   o.a.scale.multiplyScalar(1.17)
   const count=3+p.hero%5
   for(let i=0;i<count;i++){
     const a=t*(2.8+p.hero%3)+i*Math.PI*2/count
     const mark=object('wake'+p.id+'_'+i,['gem','cone','box'][p.hero%3],i%2?'#fff':col,p.x+Math.cos(a)*1.24,1.15+Math.sin(t*4+i)*.73,p.z+Math.sin(a)*1.24,.34,true)
     mark.rotation.y=a;mark.rotation.z=t*3;mark.scale.y*=1.6
   }
 }
 if(s.t<.74&&p.entry){
   const q=1-s.t/.74
   if(p.entry===1)o.a.position.y=4*q*q
   if(p.entry===2)o.a.rotation.y+=q*Math.PI*4
   if(p.entry===3){o.a.scale.multiplyScalar(1-.84*q);o.a.position.y=q*1.5}
 }
}
function expansionHUD(s,me,c,X,Z,k,label,rect,w,H){
 if(s.floor)for(const q of s.floor){
   const d=q.fall-s.t
   if(d>4)continue
   const x=X(q.x)-k*A.W/7,y=Z(q.z)-k*A.H/5*tilt
   c.fillStyle=d<=0?'#140d27ec':'rgba(255,65,26,'+(.32+.18*Math.sin(9*s.t))+')'
   c.fillRect(x,y,k*2*A.W/7,k*2*A.H/5*tilt)
   if(d>0)label(Math.ceil(d),X(q.x),Z(q.z),16,'#ffcd72')
 }
 for(const q of s.forts||[]){
   const col=q.owner===-1?'#fff':me.team===q.owner?'#54eaff':'#ff6379'
   c.beginPath();c.ellipse(X(q.x),Z(q.z),3*k,3*k*tilt,0,0,Math.PI*2)
   c.fillStyle=col+'33';c.fill();c.strokeStyle=col;c.lineWidth=3;c.stroke()
   label('⚑ '+Math.round(Math.abs(q.control)*100)+'%',X(q.x),Z(q.z),17,col)
 }
 if(room?.watch)return
 const charge=me.armed?1:me.energy/12
 rect(w/2-149,H-87,298,26,'#10182eee')
 rect(w/2-146,H-84,292*charge,20,me.armed?'#bb43fe':'#7337ba')
 const state=!me.gange?'NÃO ADQUIRIDA':s.noSuper?'DESATIVADA':me.armed?'ATIVA • USE '+settings.keys.special:me.energy+' / 12'
 label(settings.keys.wake+'  GANGE  '+state+'     SHIFT  '+(me.dodge?me.dodge.toFixed(1)+'s':'✓'),w/2,H-74,13,charge===1?'#ffed92':'#f7edff')
 const trail=s.ribbons.find(q=>q.owner===me.id)
 if(trail)label('Trilha • '+Math.ceil(trail.until-s.t)+' s',w/2,H-102,16,'#ffbfdc')
 if(me.combo>1&&me.chain>s.t)label('COMBO ×'+me.combo,80,43,19,'#ffe15c')
 if(me.streak>=2&&!me.dead)label(me.streak+' SEGUIDOS',80,69,15,'#ffa56d')
 if(s.mode===10)for(const v of s.players)if(!v.dead&&A.canSee(me,v))label('◆ '+v.bounty,X(v.x),Z(v.z)+k*1.03,14,'#ffd845')
 if(s.mode===12&&s.nextWave)label('Próxima onda • '+(s.wave+1),w/2,H*.4,32,'#ffdb56')
}
function secretVoice(text){
 if(!settings.sfx)return
 tone(172,.24,false,462);tone(344,.3,false,210)
 if(window.speechSynthesis&&window.SpeechSynthesisUtterance){
   const line=new SpeechSynthesisUtterance(text)
   line.lang='pt-BR';line.pitch=.56;line.rate=1.09;line.volume=settings.sfx/100
   speechSynthesis.cancel();speechSynthesis.speak(line)
 }
}
function finishScene(s,p,done){
 if(!s.lastKO||s.t-s.lastKO.t>.42||matchMedia('(prefers-reduced-motion: reduce)').matches)return done()
 paused=true;clearInput()
 const start=performance.now(),q=s.lastKO
 let previous=start
 function frame(now){
   if(activeGame!==s)return
   const dt=Math.min(.1,(now-previous)/1000)*.23;previous=now
   s.t+=dt
   for(const f of s.fx)f.time=Math.max(.001,f.time-dt)
   for(const b of s.shots){b.x+=b.vx*dt;b.z+=b.vz*dt}
   render(s,p,{a:p.angle})
   const life=Math.min(1,(now-start)/870)
   const elGame=el('game')
   elGame.style.transformOrigin=(50+(q.x-viewCenter.x)*floorScale*100/innerWidth)+'% '+(50+(q.z-viewCenter.z)*floorScale*tilt*100/innerHeight)+'%'
   elGame.style.transform='scale('+(1+.22*Math.sin(life*Math.PI))+')'
   if(life<1)requestAnimationFrame(frame)
   else{elGame.style.transform='';done()}
 }
 requestAnimationFrame(frame)
}


function eclipseRig(parent){
 const a=group(parent),body=group(a),head=group(body,0,1.55,0),legs=[],gun=group(body,.67,.83,.38)
 const black='#101018',silver='#dce6f8',violet='#8b46ff',tan='#b96b48'
 const q=shape
 q(body,'orb',black,0,.81,0,1.04,1.08,.79)
 q(head,'orb',tan,0,.05,0,1.25,1.23,1.08)
 q(head,'orb',silver,0,.298,-.179,1.313,1.123,1.115)
 for(let j=0;j<3;j++)for(let k=0;k<12;k++){
   const r=.521-.165*j,t=k*.524+j*.216
   q(head,'orb',k%3?'#ffffff':'#dce6f8',Math.sin(t)*r,.48+.112*j+.036*Math.cos(k*4),Math.cos(t)*r-.069,.285,.272,.262)
 }
 for(const side of [-1,1]){
 q(head,'orb',tan,side*.6,.02,0,.19,.28,.24)
 q(head,'orb','#fffaff',side*.24,.07,.51,.32,.32,.14)
 q(head,'orb',violet,side*.23,.07,.59,.15,.23,.08,true)
 q(head,'box',black,side*.24,.25,.59,.35,.065,.06).rotation.z=side*.3
 const l=group(a,side*.27,.49,0);legs.push(l)
 q(l,'orb',black,0,-.09,0,.45,.69,.45);q(l,'orb','#252535',0,-.32,.09,.55,.36,.74)
 q(body,'orb',black,side*.52,.94,0,.47,.59,.49).rotation.z=side*.35
 q(body,'orb',tan,side*.58,.76,.27,.36,.37,.4)
 q(body,'box','#343044',side*.23,.91,.39,.075,.65,.07).rotation.z=-side*.28
 }
 for(const side of [-1,1]){q(head,'box','#080810',side*.25,.08,.65,.47,.30,.09);q(head,'box','#38304f',side*.25,.08,.71,.38,.22,.035);q(head,'box','#11111b',side*.52,.10,.34,.07,.07,.65)}
 q(head,'box','#080810',0,.12,.67,.16,.065,.08)
 q(head,'box',black,0,-.19,.53,.21,.04,.05)
 const cape=group(body,0,1.13,-.35)
 for(let i=-2;i<=2;i++)q(cape,'box',i%2?'#171722':black,i*.24,-.55,-.08, .31,1.24,.12).rotation.z=i*.10
 q(body,'orb',black,0,1.17,-.18,1.25,.38,.76)
 q(body,'gem',violet,0,.91,.45,.19,.23,.10,true)
 const aura=group(gun,0,0,.30),core=q(aura,'orb','#e8d8ff',0,0,0,.29,.29,.29,true),sparks=[]
 for(let i=0;i<9;i++)sparks.push(q(aura,'gem',i%2?violet:'#f5eaff',0,0,0,.12,.25,.12,true))
 const rig={a,body,head,gun,legs,eclipse:{cape,aura,core,sparks}}
 animateEclipse(rig,0);return rig
}
function animateEclipse(o,t){
 const {cape,aura,core,sparks}=o.eclipse
 cape.rotation.x=.13+.13*Math.sin(t*4);cape.rotation.z=.06*Math.sin(t*3)
 core.scale.setScalar(.29+.07*Math.sin(t*8));aura.rotation.z=t*2
 sparks.forEach((m,i)=>{const a=t*4+i*6.283/sparks.length,r=.28+.07*Math.sin(t*5+i);m.position.set(Math.cos(a)*r,Math.sin(a)*r,.13*Math.sin(a*2));m.rotation.z=a;m.rotation.y=t*3})
}

function jeyRig(a,body,head,skin){
 const palettes={0:['#a855f7','#20152f','#fff5e8'],1:['#f0e8ff','#101225','#34304b'],4:['#e6a34b','#49301c','#c8b48a'],5:['#00ffff','#101b38','#405b83'],6:['#72fca2','#38204f','#b39be0'],7:['#ffd34e','#711b32','#fff1a1'],8:['#ff315e','#13091e','#49304e']};
 const [violet,dark,cream]=palettes[skin]||palettes[0],legs=[],gun=group(body,.76,.85,.38);
 const box=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'box',c,x,y,z,w,h,d,flat);
 head.position.y=1.35;
 box(head,cream,0,-.12,0,1.32,1.48,.94);
 box(head,dark,0,-.62,0,1.34,.49,.96);
 box(head,violet,0,.48,0,1.34,.29,.96);
 for(const d of [-1,1]){
   box(head,cream,0,.72,d*.23,1.32,.09,.65).rotation.x=d*.76;
   box(head,dark,d*.29,.25,.49,.34,.23,.06).rotation.z=d*.24;
   box(head,violet,d*.29,.25,.53,.22,.09,.04,true);
   const l=group(a,d*.32,.43,0);legs.push(l);box(l,dark,0,-.12,0,.24,.42,.24);box(l,violet,0,-.3,.12,.48,.2,.58);
   shape(body,'orb',dark,d*.75,.94,0,.39,.75,.4);shape(body,'orb',violet,d*.83,.72,.18,.38,.38,.38,true);
 }
 box(head,cream,0,.96,0,1.32,.13,.12);box(head,dark,-.37,1.04,-.13,.15,.35,.15);box(head,violet,-.48,1.22,-.13,.38,.13,.15).rotation.z=-.35;
 box(head,dark,0,-.06,.49,.35,.09,.05);shape(head,'gem',violet,0,-.57,.51,.36,.36,.08,true);
 shape(gun,'orb',violet,0,.12,.3,.45,.45,.45,true);
 // Each costume has its own silhouette and accessories.
 if(skin===1){box(body,dark,0,.98,-.58,1.55,1.65,.16).rotation.x=.2;shape(head,'gem',violet,0,1.12,.25,.48,.62,.32,true);}
 if(skin===4){box(body,dark,0,1,-.68,1.05,1.1,.48);box(head,dark,0,.55,0,1.7,.15,1.25);box(head,violet,0,.78,0,1.05,.42,.88);}
 if(skin===5){box(head,dark,0,.25,.57,1.4,.39,.19);box(head,violet,0,.25,.68,1.17,.13,.06,true);for(const d of [-1,1]){box(body,violet,d*.77,1.1,0,.3,.6,.48,true);box(head,violet,d*.69,.25,0,.12,.5,.65,true);}}
 if(skin===6){shape(head,'cone',dark,0,1.25,0,1.25,1.05,1.1);shape(head,'cyl',dark,0,.76,0,1.8,.12,1.6);shape(gun,'gem',violet,0,.65,.25,.45,.72,.45,true);}
 if(skin===7){for(let i=0;i<5;i++)shape(head,'cone',violet,(i-2)*.26,1.12,0,.28,.6,.3,true);box(body,'#a7193b',0,1,-.6,1.6,1.7,.15);}
 if(skin===8){for(const d of [-1,1])for(let i=0;i<3;i++)shape(body,'cone',violet,d*(.8+i*.22),1.65-i*.32,-.55,.35,1.05,.28,true).rotation.z=-d*.75;shape(head,'gem',violet,0,1.05,.4,.5,.7,.3,true);}
 const monster=group(body);monster.visible=false;
 for(const d of [-1,1]){
   shape(monster,'cone',dark,d*.48,2.45,0,.38,.83,.4).rotation.z=-d*.35;
   box(monster,'#ff263d',d*.29,1.60,.57,.29,.14,.08,true).rotation.z=d*.24;
   shape(monster,'orb',dark,d*.92,.88,.1,.66,.72,.65);
   for(let i=0;i<3;i++)shape(monster,'cone','#e8c7ff',d*(.75+i*.17),.64,.46,.16,.55,.17).rotation.x=1.1;
   for(let i=0;i<3;i++)box(monster,violet,d*(.12+i*.13),.86+i*.18,.51,.07,.35,.05,true).rotation.z=d*.55;
 }
 for(let i=0;i<5;i++)shape(monster,'cone',dark,(i-2)*.25,1.65,-.48,.28,.75,.35).rotation.x=-.65;
 return {a,body,head,legs,gun,monster};
}

// SORTEP NIAK — volumetric reinterpretation of the creator's original 2D characters.
// All silhouettes use the exact roster's colors, recognizable source shapes and individual equipment.
// Geometries and materials are shared; no camera-facing sprites, textures or per-frame allocations.
const sn3Geometry=new Map();
function sortepRig(a,body,head,id,skin){
 const h=A.heroes[id],look=A.looks(id).find(l=>l.i===skin),u=.0235;
 const colors=['#e63946','#ff3030','#3b82f6','#ff1744','#9b8b78','#ff7a18','#00e5ff','#f59e0b','#a3e635','#22d3ee','#72f06a','#4cc9f0','#64748b','#7c3aed','#22d3ee','#a78bfa','#8b5cf6','#b86bff','#ff5a1f','#65a30d','#7c5a2e','#ff9f1c','#b91c1c','#39ff88','#f43f5e','#35e08a','#60a5fa'];
 const main=colors[id-27],alt=skin>0&&look?.color,ink='#1b1e2e',flesh='#e8b98f',white='#f8fafc';
 const tint=c=>alt?('#'+new T.Color(c).lerp(new T.Color(alt),.48).getHexString()):c;
 const dark=c=>'#'+new T.Color(c).multiplyScalar(.48).getHexString();
 const legs=[],gun=group(body,27*u,45*u,.38),left=group(body,-27*u,45*u,.035);
 head.position.y=78*u;
 const origin=g=>g===head?[0,78,0]:g===gun?[27,45,.38/u]:g===left?[-27,45,.035/u]:[0,0,0];
 const mesh=(g,key,geo,c,x,y,z,w=1,hh=1,d=1,lit=false)=>{
   const color=c,mat=materials['sn3'+color+lit]??=lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.53,metalness:.08});
   let geometry=sn3Geometry.get(key);if(!geometry){geometry=geo();sn3Geometry.set(key,geometry)}
   const o=new T.Mesh(geometry,mat),[ox,oy,oz]=origin(g);o.position.set((x-ox)*u,(y-oy)*u,(z-oz)*u);o.scale.set(w,hh,d);g.add(o);return o;
 };
 const B=(g,c,x,y,z,w,hh,d,lit=false)=>mesh(g,'roundbox',()=>{
   const q=new T.Shape(),r=.08;q.moveTo(-.5+r,-.5);q.lineTo(.5-r,-.5);q.quadraticCurveTo(.5,-.5,.5,-.5+r);q.lineTo(.5,.5-r);q.quadraticCurveTo(.5,.5,.5-r,.5);q.lineTo(-.5+r,.5);q.quadraticCurveTo(-.5,.5,-.5,.5-r);q.lineTo(-.5,-.5+r);q.quadraticCurveTo(-.5,-.5,-.5+r,-.5);
   const geo=new T.ExtrudeGeometry(q,{depth:.90,bevelEnabled:true,bevelSize:.025,bevelThickness:.05,bevelSegments:1,curveSegments:3});geo.translate(0,0,-.45);return geo;
 },c,x,y,z,w*u,hh*u,d*u,lit);
 const E=(g,c,x,y,z,w,hh=w,d=w,lit=false)=>mesh(g,'sphere',()=>new T.SphereGeometry(.5,20,14),c,x,y,z,w*u,hh*u,d*u,lit);
 const C=(g,c,x,y,z,w,hh,d=w,lit=false)=>mesh(g,'cylinder',()=>new T.CylinderGeometry(.5,.5,1,20),c,x,y,z,w*u,hh*u,d*u,lit);
 const D=(g,c,x,y,z,w,hh=w,depth=2,lit=false)=>{const o=C(g,c,x,y,z,w,depth,hh,lit);o.rotation.x=Math.PI/2;return o};
 const H=(g,c,x,y,z,w,hh,d=w)=>mesh(g,'hemisphere',()=>new T.SphereGeometry(.5,24,12,0,Math.PI*2,0,Math.PI/2),c,x,y,z,w*u,hh*2*u,d*u);
 const P=(g,c,points,z,depth=3,lit=false)=>{
   const [ox,oy,oz]=origin(g),key='poly:'+JSON.stringify(points)+':'+depth;
   const o=mesh(g,key,()=>{const q=new T.Shape();points.forEach(([x,y],i)=>i?q.lineTo(x*u,y*u):q.moveTo(x*u,y*u));q.closePath();const geo=new T.ExtrudeGeometry(q,{depth:depth*u,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:1,steps:1});geo.translate(0,0,-depth*u/2);return geo;},c,ox,oy,z,1,1,1,lit);o.position.x=-ox*u;o.position.y=-oy*u;return o;
 };
 const rod=(g,c,a0,b0,width,lit=false)=>{
   const [x,y,z]=a0,[xx,yy,zz]=b0;const v=new T.Vector3(xx-x,yy-y,zz-z);
   const o=C(g,c,(x+xx)/2,(y+yy)/2,(z+zz)/2,width,v.length(),width,lit);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;
 };
 const halo=(g,c,x,y,z,r,t=1.7)=>mesh(g,'torus:'+r+':'+t,()=>new T.TorusGeometry(r*u,t*u,8,36),c,x,y,z,1,1,1,true);
 const foot=(side,col=ink,boot=col,w=14)=>{
   const f=group(a,side*12*u,27*u,0);legs.push(f);
   B(f,col,0,-12,0,w,24,15);B(f,boot,0,-23,3,w+2,7,21);return f;
 };
 const feet=(col,boot=col,w=14)=>{for(const s of [-1,1])foot(s,col,boot,w)};
 const arms=(col,cuff=col,style='human')=>{
   for(const [s,g] of [[-1,left],[1,gun]]){
     if(style==='bar'){
       B(g,col,s*29,45,1,23,9,12);B(g,cuff,s*39,45,2,8,9,13);
     }else{
       E(g,col,s*23,52,0,12,12,15);
       rod(g,col,[s*25,50,1],[s*34,43,8],10);
       B(g,cuff,s*35,42,9,12,11,13);
     }
   }
 };
 const torso=(col,belt=true,w=40)=>{
   B(body,dark(col),0,44,0,w+2,35,23);
   B(body,col,0,46,1,w,30,25);
   B(body,tint(col),0,57,1,w-6,5,26);
   // rear yoke and side seams make the shape read in a full rotation
   B(body,dark(col),0,49,-13,w-8,5,2);
   if(belt){B(body,'#0c0e1a',0,31,0,w+1,6,26);B(body,'#3a3f5a',0,31,14,8,5,2.4)}
 };
 const eyes=(col='#111827',glint=null,y=74)=>{
   for(const s of [-1,1]){B(head,col,s*8,y,15.3,6,5,2.1,true);if(glint)B(head,glint,s*8,y+.8,16.6,4,1.7,1,true);}
 };
 const human=(hair=main,eye='#121826',glint=null)=>{
   B(head,flesh,0,72,0,29,22,27);
   H(head,tint(hair),0,79,0,44,24,35);
   B(head,tint(hair),0,79,1,43,4,36);
   // lower side locks, visible from both profiles
   for(const s of [-1,1]){P(head,tint(hair),[[s*16,79],[s*22,80],[s*19,70]],0,16);B(head,dark(hair),s*17,75,-7,6,12,17);}
   eyes(eye,glint);
   B(head,'#986548',0,67.8,14.2,7,1.4,1.2);
 };
 const helmet=(shell,visor,eye,eye2=eye,w=46)=>{
   E(head,tint(shell),0,78,0,w,w*.95,w*.82);
   B(head,visor,0,81,18,w*.79,10,7);
   B(head,eye,-8,81,22,8,4.3,1.8,true);
   B(head,eye2,8,81,22,8,4.3,1.8,true);
   // shell seam wraps both sides/back instead of appearing painted on a card
   for(const s of [-1,1])E(head,dark(shell),s*w*.45,77,-1,5,11,12);
 };
 const sword=(g,col,metal,from,to,w=5)=>{
   const vx=to[0]-from[0],vy=to[1]-from[1],z=from[2];const l=Math.hypot(vx,vy),nx=-vy/l,ny=vx/l;
   const pt=(base,off)=>[base[0]+nx*off,base[1]+ny*off];
   P(g,metal,[pt(from,-w/2),pt(from,w/2),pt([to[0]-vx*.15,to[1]-vy*.15],w/2),[to[0],to[1]],pt([to[0]-vx*.15,to[1]-vy*.15],-w/2)],z,2.8,true);
   rod(g,col,[from[0]-vx*.15,from[1]-vy*.15,z],from,5);
   rod(g,col,[from[0]-nx*6,from[1]-ny*6,z],[from[0]+nx*6,from[1]+ny*6,z],2.7);
 };
 const robe=(col,trim)=>{
   P(body,col,[[-18,46],[18,46],[30,3],[-30,3]],0,25);
   P(body,trim,[[-29,3],[29,3],[27,8],[-27,8]],13,2);
   B(body,trim,0,42,14,29,4,2);
 };
 let aura=null,core=null;
 // Paletas e silhuetas baseadas nos trajes originais de SORTEP NIAK.
 const suits=[
 '2b1823 c40926 ffb190 hood','131c31 42546e 45baff crown','133796 512819 f9c351 silver',
 '24192d 372342 ff47be pony','80654a 645343 9cea86 stone','352f36 ff5915 f93b33 mech',
 '141d27 70313d 22efdf helm','64251f 693820 d1a578 bear','42462a 161b18 c4f415 gas',
 '51719c f2f4ff 82ccff pony','361e49 885baf d2a2ff alien','d4ecff 34416e 54caff silver',
 '23192e 321d40 c84cff spirit','181924 464758 eae3cd moon','182e40 465776 09edff giant',
 '163c46 251c1d f2b167 mage','213e23 26462d 98ee58 forest','281735 332045 c263ff witch',
 '4c1d15 c8400a ffad18 flame','475920 644a22 cbfd43 pony','42372a 504b2b 8dad38 moss',
 '463229 875433 ec902b heavy','210f19 9c958a f92337 vampire','182434 ab145b 1cf7ed joker',
 '22202d e7e3e3 a7e6ff mime','413728 617138 e9ab5a frog','1e1c21 342019 ffd232 boxer'
 ];
 const [cloth,second,glow,form]=suits[id-27].split(' '),coat=tint('#'+cloth),trim=tint('#'+second),spark='#'+glow;
 const is=(...names)=>names.includes(form),large=is('stone','bear','giant','heavy','moss','mech'),mask=is('hood','crown','helm','gas','spirit','moon','giant','forest'),cape=mask||is('silver','mage','witch','vampire','flame','joker'),wide=large?46:34;
 const face=is('alien','stone','bear','moss','frog','boxer')||id===29?trim:is('mime','joker','vampire')?'#f4e7e4':is('heavy','mech')?'#ad6948':flesh;
 feet(coat,id===27?trim:dark(coat),large?19:14);torso(coat,true,wide);arms(is('heavy','mech','boxer')?face:coat,trim);
 if(cape){
   P(body,dark(id===27?trim:coat),[[-16,59],[16,59],[36,10],[17,16],[12,7],[0,21],[-20,8],[-17,17],[-36,13]],-17,4);
   for(const s of [-1,1])P(body,trim,[[s*14,52],[s*18,46],[s*26,7],[s*13,19]],-7,8);
 }
 for(const [s,g] of [[-1,left],[1,gun]]){
   const x=s*(large?26:21);
   E(g,large?trim:coat,x,55,0,large?25:17,large?24:15,large?28:18);
   if(mask||large||id===29)P(g,trim,[[x-10*s,58],[x+s*4,65],[x+s*13,52],[x+s,54],[x-5*s,48]],9,6);
   if(is('giant','mech','boxer','heavy','stone','moss','bear')){B(g,trim,s*36,42,11,20,20,21);for(let i=0;i<3;i++)B(g,is('bear')?'#f9d7af':spark,s*(30+i*6),43,22,3,is('bear')?15:6,3,true)}
   P(body,large?trim:dark(trim),[[0,51],[s*16,59],[s*16,49],[0,43]],14,3);
   rod(body,spark,[s*15,56,16],[0,48,16],1.4,true);
   B(legs[(s+1)/2],id===27?trim:coat,0,-13,8,12,12,4);B(legs[(s+1)/2],spark,0,-16,10,10,1.6,1,true);
 }
 core=D(body,spark,0,49,17,9,9,3,true);D(body,ink,0,49,19,5,5,1);
 if(mask){
   E(head,trim,0,78,-1,47,48,43);
   P(head,trim,[[-23,76],[-17,95],[0,105],[18,95],[23,76],[19,61],[-19,61]],9,14);
   P(head,'#0c0b16',[[-18,80],[0,93],[18,80],[14,64],[0,59],[-14,64]],18,7);
   for(const s of [-1,1]){
     P(head,id===27?'#ff213c':spark,[[s*3,74],[s*14,81],[s*11,74],[s*5,72]],22,2,true);
     rod(head,id===27?'#af5961':coat,[0,94,19],[s*18,81,19],3);
     if(!is('hood','gas','forest','spirit'))P(head,coat,[[s*12,87],[s*29,108],[s*23,79]],2,13)
   }
   if(is('gas')){D(head,ink,0,67,23,16,17,5);for(const s of [-1,1])D(head,spark,s*10,68,25,6,6,3,true)}
   if(is('hood')){
     C(body,trim,0,60,0,43,8,37);
     P(body,trim,[[-12,58],[-37,63],[-61,49],[-55,57],[-70,56],[-47,71],[-14,65]],-20,3);
     for(const [s,g] of [[-1,left],[1,gun]]){
       rod(g,'#562535',[s*28,31,15],[s*43,54,15],5);
       rod(g,'#c4a499',[s*32,57,17],[s*49,46,17],4);
       P(g,'#f1092f',[[s*36,55],[s*45,50],[s*56,77],[s*53,94],[s*43,73]],17,5,true);
       P(g,'#ffb59f',[[s*44,52],[s*56,77],[s*53,94],[s*51,76]],20,1,true);
       P(g,'#8a142e',[[s*38,56],[s*44,56],[s*52,84]],20,1)
     }
   }
   if(is('crown','giant'))for(let j=-2;j<=2;j++)P(head,coat,[[j*8-5,90],[j*11,111-Math.abs(j)*4],[j*8+5,90]],8,12);
   if(is('crown','moon')){aura=halo(body,spark,0,49,20,9);D(body,'#04040c',0,49,20,16,16,4)}
   if(is('moon')){D(head,white,0,94,22,15);D(head,ink,4,97,24,14)}
 }else{
   E(head,face,0,76,0,large?46:39,40,36);
   if(is('bear','frog','stone','moss')){
     E(head,face,0,69,14,30,17,20);E(head,ink,0,72,23,is('bear')?12:6,5,4);
     for(const s of [-1,1]){E(head,face,15*s,90,3,15);D(head,is('frog')?spark:dark(face),s*15,90,11,9)}
   }else{
     const hair=is('silver')?'#e2e6fe':is('mime','witch','joker','mech','boxer')?'#16111e':trim;
     H(head,hair,0,81,0,43,19,39);
     for(let j=-2;j<=2;j++)P(head,hair,[[j*7-5,89],[j*7+(id===29?6:-4),is('silver','flame','alien')?106-Math.abs(j)*3:80+Math.abs(j)],[j*7+6,89]],15,8);
     if(is('pony','witch','alien','vampire','silver')){E(head,hair,-9,76,-13,28,47,20);if(is('pony')){E(head,hair,-15,98,-10,18);E(head,hair,-29,89,-14,17,33,18).rotation.z=-.55}}
   }
   for(const s of [-1,1]){E(head,ink,s*8,76,16,6,8,4);E(head,spark,s*8,77,18,3,3,2,true)}
   if(is('joker','witch'))for(const s of [-1,1]){P(head,s===1?trim:spark,[[s*2,92],[s*22,111],[s*32,86],[s*20,96],[s*15,85]],0,12);E(head,spark,s*32,86,1,6)}
   if(is('mime')){B(body,trim,9,45,17,15,23,2);for(let i=0;i<4;i++)D(body,ink,6,38+i*5,19,3);E(head,ink,0,68,17,9,4,2)}
 }
 if(is('mage','forest')){rod(gun,'#875523',[18,13,17],[52,83,17],4);aura=halo(gun,spark,52,83,17,8)}
 if(is('mage','flame','forest','joker','spirit','silver','witch','pony','mech','giant','alien')){
   const palette=id===42?['#ef5123','#63ceff','#c1ffa5','#edba68']:[spark];
   for(const [s,g] of [[-1,left],[1,gun]]){
     if(id===36||id===29)continue;
     aura=halo(g,spark,s*37,44,16,is('mech','giant')?16:11,1.3);
     for(let i=0;i<4;i++)E(g,palette[i%palette.length],s*(40+10*Math.cos(i*1.57)),52+14*Math.sin(i*1.57),17,6,8,6,true)
   }
 }
 if(is('heavy')){rod(body,ink,[-34,72,-16],[29,18,-16],5);B(body,trim,-28,68,-16,26,20,21)}
 if(is('witch','vampire'))sword(gun,coat,spark,[35,44,19],[56,14,19],8);
 if(is('moss','stone'))for(let i=-2;i<=2;i++)E(head,trim,i*8,93-Math.abs(i)*2,-2,15,17,23);
 if(skin>0){
   // Additional skins have a coherent accent on the back AND a metal badge, without changing identity.
   const c=look.color;B(body,c,0,49,-15,17,17,3,true);B(body,'#e9e7ee',0,49,-17,8,8,2);
   for(const s of [-1,1])B(body,c,s*19,57,-7,4,8,12,true);
 }
 a.userData.sortep3D=id;
 return {a,body,head,legs,gun,snLeft:left,snCore:core,snAura:aura,snModelId:id};
}
function animateSortep3D(o,p,t){
 if(o?.snModelId==null)return;
 const cast=Math.sin(Math.PI*Math.max(0,Math.min(1,(p.casting||0)/.48))),step=p.walk?Math.sin(t*10):0;
 o.gun.rotation.x=-.30*step-.85*cast;o.gun.rotation.z=-.15*cast;
 if(o.snLeft){o.snLeft.rotation.x=.22*step-.2*cast;o.snLeft.rotation.z=.1*cast}
 if(o.snCore)o.snCore.scale.x=o.snCore.scale.y=(9+Math.sin(t*4)*.7+cast*3)*.0235;
 if(o.snModelId===27){o.gun.rotation.z=.08+.5*cast;o.snLeft.rotation.z=-.08-.5*cast;o.snLeft.rotation.x=-.7*cast+.23*step}
 if(o.snAura)o.snAura.rotation.z=t*.35;
}
