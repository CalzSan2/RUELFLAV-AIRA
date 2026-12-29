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
function model(parent,id,skin=0,matchStyle=false,evolved=false){
 const low=!!(matchStyle||parent===scene||parent.isGroup)
 const o=id===A.proteinId?proteinRig702(parent,skin,low):A.trioLivre702.includes(id)?heroico702(parent,id,skin,low,evolved):classicModel701(parent,id,skin,matchStyle)
 return evolved&&A.evoForms[id]?ascensao702(o,id,skin,low):o
}
function classicModel701(parent,id,skin,matchStyle){
 const rig=rawModel60(parent,id,skin)
 const compact=matchStyle||parent===scene||parent.isGroup
 if(id===A.irisId||id===A.collectorId||id===A.secretHeroId||id===5||id===16||id===25||id===26||id===A.tolId||id===A.shvId||A.sinalHero?.(id)||A.pulsoHero?.(id))return atelier88(rig,id,skin,compact)
 return atelier88(realism61(tailor60(rig,id,skin,compact),id,skin,compact),id,skin,compact)
}
function rawModel60(parent,id,skin){
 if(id===11&&skin===9)return eclipseRig(parent)
 const rig=baseModel(parent,id,skin===8&&id!==18&&id!==4&&id!==16&&id!==5?1:skin)
 if(skin===8&&id!==16&&id!==5){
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
   if(renderer&&!aerial671){chase3.ring(c,q,Math.min(A.W,A.H)/6,d<=0?"#231229":"#ff481c");if(d>0)label(Math.ceil(d),X(q.x,q.z),Z(q.z,q.x),16,"#ffcd72");continue}
   const x=X(q.x,q.z)-k*A.W/7,y=Z(q.z,q.x)-k*A.H/5*tilt
   c.fillStyle=d<=0?'#140d27ec':'rgba(255,65,26,'+(.32+.18*Math.sin(9*s.t))+')'
   c.fillRect(x,y,k*2*A.W/7,k*2*A.H/5*tilt)
   if(d>0)label(Math.ceil(d),X(q.x,q.z),Z(q.z,q.x),16,'#ffcd72')
 }
 for(const q of s.forts||[]){
   const col=q.owner===-1?'#fff':me.team===q.owner?'#54eaff':'#ff6379'
   if(renderer&&!aerial671){chase3.ring(c,q,3,col);label("⚑ "+Math.round(Math.abs(q.control)*100)+"%",X(q.x,q.z),Z(q.z,q.x),17,col);continue}
   c.beginPath();c.ellipse(X(q.x,q.z),Z(q.z,q.x),3*k,3*k*tilt,0,0,Math.PI*2)
   c.fillStyle=col+'33';c.fill();c.strokeStyle=col;c.lineWidth=3;c.stroke()
   label('⚑ '+Math.round(Math.abs(q.control)*100)+'%',X(q.x,q.z),Z(q.z,q.x),17,col)
 }
 if(room?.watch)return
 const trail=s.ribbons.find(q=>q.owner===me.id)
 if(trail)label('Trilha • '+Math.ceil(trail.until-s.t)+' s',w/2,H-102,16,'#ffbfdc')
 if(me.combo>1&&me.chain>s.t)label('COMBO ×'+me.combo,80,43,19,'#ffe15c')
 if(me.streak>=2&&!me.dead)label(me.streak+' SEGUIDOS',80,69,15,'#ffa56d')
 if(s.mode===10)for(const v of s.players)if(!v.dead&&A.canSee(me,v)&&(!renderer||view66.visible(s,me,v)))label('◆ '+v.bounty,X(v.x,v.z),Z(v.z,v.x)+k*1.03,14,'#ffd845')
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
// Local presentation: no authoritative time/HP/ball/score mutations and no
// delayed peer acknowledgements. A guarded callback reveals the existing report.
const matchPresentation={
 overtimeSeen:false,node:null,timer:null,finished:new WeakSet(),
 reset(){if(this.timer)clearTimeout(this.timer);this.timer=null;this.node?.remove();this.node=null;this.overtimeSeen=false;},
 show(title,sub,{full=false,result='',duration=1250}={},done){
  if(this.timer)clearTimeout(this.timer);this.node?.remove();
  const node=document.createElement('div');this.node=node;node.setAttribute('role','status');node.setAttribute('aria-live','polite');
  node.style.cssText='position:fixed;inset:'+(full?'0':'0 0 auto')+';height:'+(full?'100%':'28%')+';z-index:9999;display:grid;place-items:center;pointer-events:none;background:'+(full?'radial-gradient(ellipse at center,#172c60f7 0%,#090d29fb 60%,#050719ff 100%)':'linear-gradient(180deg,#091430f2,#132244dd 65%,transparent)')+';overflow:hidden;text-align:center;color:#ffe7a0;font-family:Nunito,Arial,sans-serif';
  const card=document.createElement('div');card.style.cssText='position:relative;padding:18px 32px;text-shadow:0 4px 0 #101735,0 0 25px #ffd47966;font-weight:1000;letter-spacing:.04em';
  const brand=document.createElement('small');brand.textContent=full?'RUELFLAV':'BOLA EXPLOSIVA';brand.style.cssText='display:block;color:#a5e7ff;letter-spacing:.35em;font-size:clamp(12px,2vw,25px);font-weight:900';
  const h=document.createElement('div');h.textContent=title;h.style.cssText='font-size:clamp(30px,7vw,86px);line-height:1;transform:skew(-5deg);color:#ffdd79';
  const info=document.createElement('div');info.textContent=sub;info.style.cssText='font-size:clamp(12px,2vw,22px);margin-top:16px;color:white;letter-spacing:.14em';
  const badge=document.createElement('div');badge.textContent=result;badge.style.cssText='margin-top:24px;font-size:clamp(18px,3vw,38px);font-weight:1000;color:#aaf1ff;letter-spacing:.13em';
  card.append(brand,h,info,badge);node.append(card);document.body.append(node);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,ms=reduced?Math.min(duration,420):duration;
  if(!reduced&&card.animate)card.animate([{transform:'translateY(20px) scale(.84)',opacity:0},{transform:'translateY(0) scale(1.025)',opacity:1,offset:.24},{transform:'scale(1)',opacity:1,offset:.8},{opacity:0,transform:'scale(1.04)'}],{duration:ms,easing:'ease-out',fill:'both'});
  this.timer=setTimeout(()=>{if(this.node!==node)return;node.remove();this.node=null;this.timer=null;done?.();},ms);
 },
 tick(s){if(A.overtimeTransition(this,s))this.show('PRORROGAÇÃO','GOL DECISIVO • MAIS 1 MINUTO',{duration:1750})}
};
function finishScene(s,p,done){
 if(matchPresentation.finished.has(s))return;
 matchPresentation.finished.add(s);paused=true;clearInput();
 const result=s.winner===-1?'EMPATE':(room?.watch||room?.bench)?'FIM DE PARTIDA':s.winner===p.team?'VITÓRIA':'DERROTA';
 if(typeof victory610==='function')return victory610(s,p,result,done)
 matchPresentation.show('AIRA','FIM DE PARTIDA',{full:true,result,duration:1450},done);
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

// SORTEP NIAK • Esculturas do elenco para Three.js.
// Agrupa as peças rígidas por articulação e reutiliza as malhas entre telas e partidas.
const sortepCache57=new Map(),parts57=new Map()
function sortepRig(a,body,head,id,skin=0){
 const U=.0226,key=id+'_'+skin
 const legs=[group(a,-11*U,31*U,0),group(a,11*U,31*U,0)]
 const gun=group(body,21*U,56*U,.38),left=group(body,-21*U,56*U,.38),tail=group(body,0,55*U,-11*U)
 head.position.y=81*U
 const nodes=[body,head,...legs,left,gun,tail],cached=sortepCache57.get(key)
 const rig={a,body,head,legs,gun,snLeft:left,snTail:tail,snModelId:id}
 if(cached){rig.style60=cached.style60;cached.forEach(([i,geo,mat])=>nodes[i].add(new T.Mesh(geo,mat)));return rig}
 const chunks=[]
 const basic=materials.guestGlow??=new T.MeshBasicMaterial({vertexColors:true})
 const satin=materials.guestSurface??=new T.MeshStandardMaterial({vertexColors:true,roughness:.54,metalness:.09})
 function batch(g,lit){
   const parts=g.children.filter(m=>m.isMesh&&m.material===lit)
   if(!parts.length)return
   const pos=[],normal=[],color=[],indices=[],p=new T.Vector3(),n=new T.Vector3(),mat=new T.Matrix3()
   for(const o of parts){
     const geo=o.geometry,base=pos.length/3,c=o.userData.tint
     o.updateMatrix();mat.getNormalMatrix(o.matrix)
     for(let i=0;i<geo.attributes.position.count;i++){
       p.fromBufferAttribute(geo.attributes.position,i).applyMatrix4(o.matrix)
       n.fromBufferAttribute(geo.attributes.normal,i).applyMatrix3(mat).normalize()
       pos.push(p.x,p.y,p.z);normal.push(n.x,n.y,n.z);color.push(c.r,c.g,c.b)
     }
     if(geo.index)for(const i of geo.index.array)indices.push(base+i)
     else for(let i=0;i<geo.attributes.position.count;i++)indices.push(base+i)
     g.remove(o)
   }
   const geo=new T.BufferGeometry()
   for(const [k,v] of [['position',pos],['normal',normal],['color',color]])geo.setAttribute(k,new T.Float32BufferAttribute(v,3))
   geo.setIndex(indices);chunks.push([nodes.indexOf(g),geo,lit])
 }
 function add(g,kind,c,x,y,z,w,h=w,d=w,lit=false){
   let geo=parts57.get(kind)
   if(!geo){
     if(kind==='ball')geo=new T.SphereGeometry(.5,14,10)
     else if(kind==='stone')geo=new T.DodecahedronGeometry(.56)
     else if(kind==='gem')geo=new T.OctahedronGeometry(.62)
     else if(kind==='box')geo=new T.BoxGeometry()
     else if(kind==='rim')geo=new T.TorusGeometry(.46,.04,6,24)
     else if(kind==='band')geo=new T.CylinderGeometry(.5,.5,1,16)
     else if(kind==='coat')geo=new T.CylinderGeometry(.36,.5,1,12)
     else if(kind==='cone')geo=new T.CylinderGeometry(.005,.5,1,8)
     else geo=new T.CylinderGeometry(.49,.34,1,12)
     parts57.set(kind,geo)
   }
   const o=new T.Mesh(geo,lit?basic:satin)
   o.userData.tint=new T.Color(c);o.position.set(x*U-g.position.x,y*U-g.position.y,z*U-g.position.z)
   o.scale.set(U*w,U*h,U*d);g.add(o);return o
 }
 const E=(g,c,...args)=>add(g,'ball',c,...args),B=(g,c,...args)=>add(g,'box',c,...args)
 const jewel=(g,c,...args)=>add(g,'gem',c,...args)
 const rim=(g,c,x,y,z,d,lit=false)=>add(g,'rim',c,x,y,z,d,d,d,lit)
 function line(g,c,v,w,r,tip=false,lit=false,depth=r){
   const dir=new T.Vector3(w[0]-v[0],w[1]-v[1],w[2]-v[2])
   const o=add(g,tip?'cone':'band',c,(w[0]+v[0])/2,(w[1]+v[1])/2,(w[2]+v[2])/2,r,dir.length(),depth,lit)
   o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return o
 }
 const spike=(g,c,v,w,r,lit=false,depth=r)=>line(g,c,v,w,r,true,lit,depth)
 function arc(g,c,pts,w,lit=false){
   for(let i=1;i<pts.length;i++)line(g,c,pts[i-1],pts[i],w,i===pts.length-1,lit)
 }
 const palette=[
 '281d2c b0122c ff243a 9d2637','162033 374669 51aeff 121726','143697 eaa63a 65c6ff e1e8f5',
 '251931 612360 ff36b4 241632','82624d b39b70 87f295 60472e','443641 f36b1b ff323b 242032',
 '191e30 972439 1bf1dc 171727','82401f 6a202a f5c080 69341b','3e4838 1e2631 bbfb28 484c30',
 '476592 e2edf5 74d8ff 2a1920','563881 9671c4 e1b7ff 976ecd','e7efff 425f92 53caff cdddf5',
 '281930 513154 db60ff 21152a','1a1b26 5c5860 f3e6c7 181820','163247 455775 12e7ff 122237',
 '173944 c08046 5cddff 231922','1b432c 708439 bdfe56 4b2a21','281531 723d82 d57bff 231629',
 '442122 d63a10 ffab19 e64414','526522 9cb034 d7ff6d 483119','463527 4e5926 a4ce44 302820',
 '423339 835234 ff9c2e 201a1b','251629 98152d ff3049 d8cbd2','0c324b b61761 21f8ff 141a2a',
 '201c2a ede5e4 d8f7ff 191724','313032 896138 ffc24d 667537','1e1d27 f5bb24 ffe566 20191b'
 ]
 const colors=palette[id-27].split(' ').map(c=>'#'+c)
 const skinColor=skin&&A.looks(id).find(l=>l.i===skin)?.color
 const tint=(c,f)=>skinColor?'#'+new T.Color(c).lerp(new T.Color(skinColor),f).getHexString():c
 const main=tint(colors[0],.23),trim=tint(colors[1],.72),glow=tint(colors[2],.7),hair=colors[3]
 const ink='#100f1d',steel='#7a8094',ivory='#fff1d4',gold='#edaa42',brown='#543126',red='#bc1831'
 const one=(...ids)=>ids.includes(id),big=one(31,32,34,41,47,48),slim=one(30,36,38,42,43,44,46,50,51),rock=one(31,41,47)
 const face=id===29?'#69371f':one(32,48,53)?'#9c5638':id===37?'#9e77c5':id===51?'#f7f2ed':id===49?'#efdbd6':one(34,52)?hair:'#ffbb89'
 const size=big?46:slim?29:35
 const both=f=>{for(const s of [-1,1])f(s,s<0?left:gun,legs[s<0?0:1])}
 function belt(y,w,c){add(body,'band',c,0,y,0,w,5,27);B(body,gold,0,y,14,9,5,2);B(body,ink,0,y,15,5,3,2)}
 function cloak(c,length,width,rag=false){
   for(let i=-2;i<=2;i++){
     const x=i*width/5,b=length-(rag?Math.abs(i%2)*10:Math.abs(i)*1.6)
     const o=add(tail,'coat',i%2?c:'#'+new T.Color(c).multiplyScalar(.68).getHexString(),x*.76,55-b*.5,-17,width/3,b,6)
     o.rotation.z=i*.105;o.rotation.x=.17
     if(rag)spike(tail,c,[x,22,-20],[x*1.4,47-b,-25],width/4,false,5)
   }
 }
 function scarf(c){
   E(body,c,0,61,1,43,12,33)
   both(s=>{
    const y=s<0?55:37
    arc(tail,c,[[0,60,-5],[18*s,56,-17],[37*s,y+5,-19],[54*s,y-5,-14]],8)
    spike(tail,c,[29*s,y+5,-20],[48*s,y-14,-24],7)
   })
 }
 function flame(g,x,y,z,c,light){
   E(g,c,x,y,z,15,18,15,true)
   for(let j=-1;j<=1;j++)spike(g,j?c:light,[x+j*5,y+3,z],[x+j*9+3,y+(j?17:24),z-5],8,true)
   E(g,light,x,y,z+6,8,12,6,true)
 }
 function openFace(){
   rig.style60.open=true
   if(!one(32,37,51))return
   E(head,face,0,80,0,41,39,36)
   E(head,face,0,73,3,35,24,31)
   both(s=>{
     E(head,face,s*19,76,0,7,10,7)
     E(head,ivory,s*8,78,16,10,10,4)
     E(head,ink,s*7.5,78,18,6.6,9,3)
     E(head,one(37,49,51)?glow:'#6b3831',s*7.5,76,19.3,4,3,1.3,true)
     E(head,'#ffffff',s*7-1,80,19.6,2.5,2.5,1.1,true)
     E(head,one(29,38,49)?'#574657':ink,s*8.4,83,18,13,3.1,2).rotation.z=s*.29
   })
   E(head,one(44,49,50)?'#9b203b':brown,0,69.5,18.2,6,.95,1)
   if(one(32,48,53))E(head,hair,0,67,11,27,12,14)
 }
 function mane(style){
   const c=hair
   E(head,c,0,89,-3,46,29,38)
   E(head,c,0,80,-10,43,37,26)
   if(style==='long'||style==='tail'){
     E(head,c,0,68,-14,42,54,17)
     for(let i=-2;i<=2;i++)spike(head,c,[i*7,77,-13],[i*11-5,38+Math.abs(i)*3,-21],14)
   }
   if(style==='tail'){
     E(head,trim,-14,98,-10,14)
     E(head,c,-24,104,-14,24,20,19)
     arc(head,c,[[-25,105,-14],[-36,96,-15],[-41,78,-16],[-53,73,-15]],14)
   }
   if(style==='crop')return
   if(id===44||id===49||id===38){
     both(s=>arc(head,c,[[s*7,99,11],[s*16,92,16],[s*19,81,14],[s*16,60,16]],7))
   }
   for(let i=-3;i<=3;i++){
     const x=i*5.7,z=18-Math.abs(i)*1.7
     if(style==='up'){
       const high=i%2?110:105
       spike(head,c,[x,92,z-6],[x*1.25+7,high,-6],14)
     }else{
       E(head,c,x,92,z-4,13,14,11)
       spike(head,c,[x,93,z-2],[x+8,80+Math.abs(i)*1.7,z+3],12,false,7)
     }
   }
   if(style!=='up')both(s=>spike(head,c,[18*s,89,7],[19*s,style==='long'?59:73,10],10))
 }
 function hood(c){
   E(head,c,0,82,-3,51,52,45)
   spike(head,c,[0,94,-1],[-4,114,-11],43,false,36)
   E(head,ink,0,79,9,42,41,23)
   both(s=>{
     arc(head,c,[[0,101,15],[14*s,91,20],[20*s,79,17],[17*s,59,13]],7)
     arc(head,c,[[0,102,13],[0,103,-1],[s*8,100,-15],[13*s,88,-21]],6)
   })
 }
 function maskEyes(c){
   both(s=>{
     E(head,ink,s*9,79,18,16,8,6).rotation.z=s*.32
     E(head,c,9*s,79,21,11,3.5,2,true).rotation.z=s*.32
     E(head,ivory,7*s,78.4,22,4,1.7,1,true).rotation.z=s*.32
   })
 }
 function pauldrons(c,d,spikes){
   both((s,g)=>{
     E(g,c,24*s,57,0,22,18,26)
     E(g,d,25*s,57,1,23,6,27)
     E(g,c,24*s,60,0,21,11,25)
     if(spikes)for(let i=-1;i<2;i++)spike(g,c,[s*27,61,i*7],[s*(39-3*i),74-Math.abs(i)*6,i*10],11)
   })
 }
 function orb(g,c,x,y,z,r){
   E(g,c,x,y,z,r,r,r,true);rim(g,c,x,y,z,r*1.45,true).rotation.y=.35
   E(g,ivory,x-1,y+2,z+r*.43,r*.32,r*.3,2,true)
 }
 rig.style60=chunks.style60={main,trim,glow,hair,face,big,slim,rock,open:false}
 // Botas, pernas e tronco com volumes próprios por classe.
 both((s,g,l)=>{
   const pants=one(29,36,38,50,51)&&s===1?trim:one(32,45,46,48,52)?'#332c37':main
   line(l,pants,[10*s,32,0],[13*s,15,1],big?20:slim?12:15)
   E(l,pants,11*s,24,0,big?22:slim?13:16,20,15)
   const boot=one(27,29,30,36,50,51)?trim:one(34,52)?face:main
   add(l,'band',boot,s*13,12,1,big?19:14,15,big?21:16)
   E(l,boot,13*s,6,5,big?24:16,12,big?28:23)
   E(l,ink,13*s,2.7,5,big?24:16,5,big?29:24)
   if(!rock&&!one(34,52)){
     E(l,one(29,42,49,53)?gold:trim,13*s,16,1,big?21:15,5,18)
     jewel(l,one(27,28,33,40)?steel:boot,13*s,16,9,11,13,5)
   }
 })
 add(body,'vest',one(32,48,52,53)?face:main,0,45,0,size,32,26)
 E(body,main,0,31,-1,size*.9,18,24)
 E(body,face,0,60,0,17,16,16)
 if(!rock)belt(34,size*.88,one(27,34,45)?trim:ink)
 both((s,g)=>{
   const bare=one(29,32,36,48,52,53)
   const sleeve=bare?face:main
   const x=big?34:29
   E(g,sleeve,s*(size/2+2),55,0,big?24:16,18,18)
   line(g,sleeve,[s*(size/2+2),54,1],[s*x,42,6],big?19:slim?10:14)
   E(g,sleeve,x*s,43,6,big?18:12,14,13)
   line(g,one(29,32,36,38,42,48,50,53)?trim:main,[s*x,44,6],[s*x,39,16],big?20:14)
   E(g,one(42,43,44,45,46,51,52)?face:one(29,32,36,53)?trim:main,x*s,39,16,big?19:13,15,15)
 })
 const plate=(c,edge)=>{
   both(s=>{
     E(body,c,s*9,53,9,21,17,14).rotation.z=s*.25
     line(body,edge,[s*17,57,14],[0,48,17],2)
     for(let i=0;i<2;i++)E(body,c,s*6,41+i*5,11,14,8,7)
   })
 }
 const jacket=(c,edge,open=false)=>{
   both(s=>{
     const x=open?9:4
     line(body,c,[s*15,59,8],[s*x,35,12],10)
     line(body,edge,[s*13,61,14],[s*(x-2),37,17],1.9)
     spike(body,c,[s*12,53,8],[s*20,69,-3],14)
   })
 }
 switch(id){
 case 27: // Rojo
   hood(trim);maskEyes(glow);plate(main,'#ae545a');pauldrons(main,trim,false)
   E(head,'#281927',0,71,15,28,18,11)
   jewel(head,'#451c28',0,72,21,9,14,3)
   both((s,g)=>{
     line(head,'#6f192b',[0,101,19],[s*16,89,22],2)
     for(let j=0;j<3;j++)spike(g,'#472232',[23*s,58-j*4,5],[(39-j*2)*s,59-j*6,4],10,false,16)
     line(body,brown,[s*15,59,13],[-s*13,37,16],3)
     E(g,trim,29*s,42,11,16,5,16)
     line(g,ink,[s*22,30,19],[s*40,54,24],5)
     line(g,steel,[s*30,54,25],[s*45,44,25],4)
     spike(g,'#7f1023',[s*36,49,24],[s*51,78,27],13,false,6)
     spike(g,glow,[s*38,49,27],[s*52,79,28],8,true,3)
     line(g,'#ffbfa9',[s*41,48,27.7],[s*52,79,28],1.7,true,true)
     jewel(g,glow,36*s,49,28,6,8,3,true)
     spike(tail,trim,[13*s,35,-1],[s*38,6,-16],14,false,6)
     spike(tail,trim,[6*s,35,-10],[16*s,2,-19],13,false,6)
   })
   rim(body,steel,0,48,19,9);jewel(body,red,0,48,19,6,7,4);scarf(trim)
   break
 case 28: // ZTAAA
   cloak(main,49,52,true);pauldrons(main,trim,true);plate(main,'#4983ba')
   E(head,main,0,81,0,42,45,38)
   for(let j=-2;j<=2;j++)spike(head,j%2?trim:main,[j*7,87,4],[j*12,114-Math.abs(j)*4,-2],12)
   both(s=>{
     spike(head,trim,[s*14,83,12],[s*24,103,19],9)
     line(head,trim,[s*15,86,13],[0,70,18],4)
     arc(body,glow,[[s*17,37,9],[s*14,44,15],[0,52,17]],1.3,true)
   })
   maskEyes(glow);rim(body,glow,3,51,18,20,true);rim(body,'#356dbc',3,51,18,25)
   E(body,'#030410',3,51,19,16,16,6,true)
   for(let j=0;j<7;j++)jewel(tail,glow,Math.sin(j*2.3)*25,14+j*5,-20,3,5,3,true)
   break
 case 29: // Knunka
   openFace();mane('up');plate(main,trim);jacket(main,gold)
   E(head,'#d3c8c6',0,64,12,17,6,8)
   spike(head,ivory,[0,64,13],[0,59,13],8)
   both(s=>E(head,ivory,s*15,71,11,5,13,6).rotation.z=-s*.53)
   both((s,g,l)=>{
     E(g,trim,s*29,41,12,17,18,15)
     line(g,ivory,[s*23,46,15],[s*31,36,21],2)
     spike(body,main,[s*12,35,-4],[s*28,9,-9],16,false,8)
     line(l,gold,[s*17,22,7],[s*14,6,11],3)
   })
   rim(body,gold,0,35,16,10);jewel(body,glow,0,35,17,6,7,3,true)
   break
 case 30: // 985
   openFace();mane('tail');E(body,face,0,42,0,25,13,22)
   E(body,main,0,54,0,33,16,27)
   both((s,g,l)=>{
     E(g,main,s*20,56,2,15,16,19)
     for(let j=0;j<3;j++){
       B(g,glow,s*28,42+j*3,14,8,1.2,3,true).rotation.z=.39*s
       B(l,glow,s*14,8+j*4,10,7,1.3,2,true).rotation.z=s*.52
     }
     arc(body,glow,[[s*12,59,11],[s*9,52,14],[0,49,14]],1.5,true)
     spike(tail,trim,[s*10,34,-4],[s*21,6,-17],8)
   })
   break
 case 31: case 41: case 47: { // UIYE, Grogh, Verry
   const moss=id===47,mecha=id===41
   add(head,'stone',main,0,moss?74:78,moss?6:0,40,40,37)
   both((s,g,l)=>{
     for(let j=0;j<3;j++){
       add(g,'stone',j===2?main:trim,s*(25+6*j),59-j*10,3+j*6,27,27,29)
       add(body,'stone',main,s*(9+j*2),40+j*8,10,24,17,17)
       add(l,'stone',main,13*s,8+j*8,2,22,18,21)
       add(g,'stone',main,s*(30+j*7),35,23,9,13,11)
     }
     E(head,glow,s*8,77,21,11,4,3,true).rotation.z=s*.19
     if(moss){
       for(let j=0;j<5;j++){
         const x=s*(9+j*6)
         add(head,'stone',trim,x,91-j*6,0,20,20,22)
         arc(head,trim,[[x,94-j*6,7],[x+5,80-j*6,14],[x,59-j*5,14]],3)
         spike(body,trim,[s*(3+j*3),41,14],[s*(4+j*3),5+j*3,14],7)
       }
     }else if(mecha){
       for(let j=0;j<3;j++)spike(g,trim,[s*28,64,j*7-7],[s*(40+j),82-j*4,j*10-10],10)
       arc(g,glow,[[s*20,66,12],[s*34,57,16],[s*30,44,21],[s*44,34,27]],3,true)
       arc(l,glow,[[s*10,27,8],[s*17,17,13],[s*12,4,14]],2.6,true)
       spike(head,trim,[s*13,92,0],[s*18,106,-5],12)
       rim(g,glow,s*37,40,24,25,true)
     }else{
       B(g,trim,35*s,46,15,25,6,24)
       rim(g,'#735236',35*s,46,28,10)
       line(body,brown,[s*18,57,17],[0,50,20],5)
     }
   })
   if(!moss){rim(body,mecha?glow:gold,0,52,21,18,mecha);jewel(body,glow,0,52,21,12,18,10,true)}
   if(mecha)maskEyes(glow)
   break
 }
 case 32: // Rtess
   openFace();mane('crop');jacket(trim,steel,true)
   E(head,steel,0,78,16,39,13,10);E(head,ink,0,79,19,35,10,8)
   both((s,g)=>{
     E(head,glow,8*s,79,23,12,4,3,true)
     add(g,'band',ink,34*s,42,14,26,21,26)
     B(g,'#6e3737',34*s,42,19,24,22,22)
     for(let j=0;j<4;j++)E(g,red,s*(25+6*j),45,30,6,12,8)
     rim(g,glow,s*34,42,29,32,true);rim(g,'#fa7747',s*34,42,28,27,true)
     E(g,steel,s*23,57,2,23,14,22)
   })
   break
 case 33: // Atizz
   plate(main,red);E(head,main,0,81,0,45,43,40)
   both((s,g)=>{
     spike(head,trim,[s*8,90,11],[s*21,104,-8],12)
     arc(head,red,[[0,67,17],[s*14,75,17],[s*17,91,10],[s*9,98,-4]],2.5)
     line(head,trim,[s*8,80,19],[0,95,13],3)
     spike(g,trim,[s*20,56,0],[s*37,63,-5],12)
   })
   maskEyes(glow)
   for(let i=0;i<7;i++)B(left,i%2?red:glow,-32-i%3*4,21+i*6,19,5+i%3*3,2,3,true)
   spike(left,glow,[-30,42,16],[-48,8,10],6,true)
   break
 case 34: // Grizz
   E(head,hair,0,79,0,52,47,44);E(head,'#c78c51',0,72,18,29,22,24)
   E(head,ink,0,77,29,17,11,8);E(head,'#3e1419',0,65,26,17,8,6)
   both((s,g,l)=>{
     E(head,hair,s*18,96,0,16,16,13);E(head,'#441f1a',s*18,96,6,10,10,5)
     E(head,ink,10*s,82,19,8,6,4);E(head,'#ffca65',s*10,82,21,3,3,2,true)
     E(head,brown,s*11,86,18,15,5,6).rotation.z=s*.31
     spike(head,ivory,[s*6,68,28],[s*5,61,29],4)
     E(g,hair,35*s,40,15,25,23,22)
     for(let j=0;j<4;j++){
       spike(g,ivory,[s*(26+6*j),39,22],[s*(26+6*j),28,29],5)
       spike(l,ivory,[s*(6+j*5),5,14],[s*(6+j*5),2,22],4)
     }
     spike(body,trim,[s*10,35,7],[s*10,11,7],15)
   })
   E(gun,steel,25,57,0,29,22,32);line(body,brown,[-16,37,15],[22,64,15],8)
   rim(body,gold,6,51,20,11)
   break
 case 35: // OUIP
   hood(main);jacket(main,trim);E(head,trim,0,75,17,35,29,17)
   both((s,g,l)=>{
     E(head,'#536572',s*9,84,22,15,11,6)
     E(head,ink,9*s,84,24,11,8,4)
     E(head,glow,s*9,84,26,7,4,2,true)
     add(head,'band',trim,s*15,71,20,11,12,11).rotation.x=Math.PI/2
     rim(head,glow,s*15,71,26,10,true)
     add(tail,'band',glow,s*18,50,-6,10,29,10,true)
     E(tail,trim,s*18,65,-6,11,8,11)
     B(body,trim,14*s,36,12,9,12,8)
   })
   E(head,ink,0,71,24,17,17,13);rim(head,glow,0,71,30,12,true)
   for(let j=-1;j<=1;j++)B(head,steel,j*3,71,31,1,7,2)
   break
 case 36: // Jetde
   openFace();mane('tail')
   E(body,face,0,43,0,24,14,23);E(body,trim,0,53,0,33,16,28)
   both((s,g,l)=>{
     E(g,trim,s*28,41,14,12,19,15).rotation.z=-s*.2
     B(g,steel,30*s,42,21,9,10,3)
     jewel(l,trim,13*s,19,9,14,19,7)
     line(body,steel,[s*13,59,10],[s*9,47,12],3)
   })
   jewel(body,glow,0,55,15,8,11,3,true)
   break
 case 37: // Xillen
   openFace();mane('up');plate(main,trim)
   both((s,g)=>{
     for(let j=0;j<4;j++)arc(head,trim,[[s*(7+j*3),95-j*3,10],[s*24,89-j*3,-4],[s*(33-j),73-j*6,-23]],7)
     spike(head,face,[s*16,78,1],[s*30,88,-5],10)
     spike(g,trim,[s*28,42,6],[s*40,58,-5],8)
     E(head,ink,8*s,78,19,13,8,4).rotation.z=s*.32
     E(head,glow,s*8,78,21,8,3,2,true).rotation.z=s*.32
   })
   jewel(head,main,0,89,17,8,13,7)
   break
 case 38: // Thuvaa
   openFace();mane('long');cloak('#c6dbfa',51,60);jacket(main,trim)
   both((s,g)=>{
     for(let j=0;j<6;j++)E(body,'#fffaff',s*(4+j*3),56+j,14-j,8)
     spike(body,main,[s*11,38,4],[s*24,4,0],15,false,9)
     for(let j=0;j<3;j++)spike(g,glow,[s*(23+j*6),42,16],[s*(20+j*9),j===1?69:59,14],6,true)
     orb(g,'#aef8ff',30*s,43,19,11)
   })
   break
 case 39: // Ytiri
   cloak(main,40,42,true);E(head,ink,0,81,0,40,42,37);maskEyes(glow)
   for(let i=0;i<8;i++){
     const t=i*.78,x=Math.sin(t)*17,z=Math.cos(t)*15
     arc(head,i%2?trim:main,[[x,83,z],[x+6,95,z],[x,105,z-4],[x+10,110,z-7]],9)
   }
   both((s,g)=>{
     for(let j=0;j<4;j++)line(body,j%2?trim:main,[s*16,61-j*6,12],[-s*14,48-j*6,13],4)
     for(let j=0;j<3;j++)arc(g,trim,[[s*30,38,14],[s*(36+5*j),47,18],[s*(34+5*j),55+j*3,13]],4)
     orb(g,'#9c40cc',s*32,46,17,8)
     spike(tail,trim,[s*7,35,-4],[s*48,18,-13],7)
   })
   break
 case 40: // Lkugh
   hood(main);cloak(main,39,43,true);pauldrons(trim,main,false)
   for(const [g,y,z,r] of [[head,98,21,19],[body,51,15,12]]){
     E(g,ivory,0,y,z,r,r,4,true);E(g,ink,4,y+3,z+2,r*.87,r*.87,4,true)
   }
   both((s,g)=>{
     for(let j=0;j<3;j++)line(g,steel,[s*24,42+j*3,13],[s*33,37+j*3,15],2)
     line(head,trim,[0,67,20],[s*13,72,19],2)
     spike(body,trim,[s*10,35,10],[s*14,10,7],14,false,4)
   })
   break
 case 42: // Dart
   openFace();mane('swept');jacket(main,trim);cloak(main,42,52)
   line(gun,brown,[-35,21,20],[43,60,22],4)
   rim(gun,gold,41,60,22,17);orb(gun,glow,41,60,22,8)
   for(const [x,y,c] of [[-34,75,'#fb7214'],[-42,48,'#319aff'],[36,82,'#afffd1'],[44,36,'#d79853']])orb(body,c,x,y,3,12)
   break
 case 43: // Trefoh
   openFace();E(head,main,0,86,-7,52,55,40);cloak(main,53,60,true);jacket(main,trim)
   spike(head,main,[0,101,-5],[0,105,-39],26)
   both(s=>{
     arc(head,main,[[0,103,10],[s*17,94,16],[s*23,80,8],[s*19,58,9]],12)
     line(head,trim,[0,103,18],[s*16,94,22],2)
     spike(head,hair,[s*15,83,10],[s*11,53,14],9)
     for(let j=0;j<3;j++)spike(body,trim,[s*17,54,4],[s*(33+j*3),62-j*6,5],9)
     for(let j=0;j<4;j++)E(body,j%2?main:trim,s*(5+j*3),26,3,11,35-j*5,9).rotation.z=s*(.2+j*.13)
   })
   for(let i=0;i<8;i++)E(left,'#6eaf22',-36+Math.cos(i*1.3)*8,31+i*3,17,6,11,4).rotation.z=i
   orb(gun,'#c679fa',34,53,16,11)
   break
 case 44: // Yoi
   openFace();mane('long');jacket(main,trim);cloak(trim,30,30,true)
   both(s=>{
     arc(head,trim,[[s*16,72,0],[s*28,80,-6],[s*30,95,-10],[s*22,107,-10]],7)
     arc(tail,trim,[[s*8,50,-4],[s*35,45,-20],[s*38,30,-24],[s*52,28,-18]],4)
     spike(body,main,[s*10,35,8],[s*22,5,3],12,false,5)
   })
   arc(left,trim,[[-29,42,15],[-33,25,17],[-45,12,17],[-59,8,17]],8)
   arc(left,glow,[[-26,39,20],[-30,24,20],[-45,12,20],[-59,8,20]],2,true)
   jewel(body,glow,0,50,16,7,10,3,true)
   break
 case 45: // Flame
   openFace();mane('up');cloak(main,46,58,true);jacket(main,trim)
   both((s,g,l)=>{
     flame(g,s*34,46,16,trim,glow)
     for(let j=0;j<3;j++)spike(tail,j%2?trim:glow,[s*(10+7*j),11+j*2,-20],[s*(16+9*j),32+j*2,-21],7,true)
     arc(l,glow,[[s*8,20,6],[s*16,12,10],[s*14,6,16]],2,true)
   })
   break
 case 46: // Perry
   openFace();mane('tail');scarf(trim);jacket(main,trim)
   both((s,g)=>{
     for(let i=0;i<4;i++){
       E(g,trim,s*(30+Math.sin(i*2)*10),38+i*6,18,7,13,4).rotation.z=s*i
       spike(body,main,[s*(4+i*3),35,4],[s*(7+5*i),12+i,6],9)
     }
     arc(g,glow,[[s*24,45,18],[s*36,32,16],[s*45,45,14],[s*35,66,10]],2,true)
   })
   E(head,main,0,100,0,20,15,17)
   break
 case 48: // Hock
   openFace();mane('crop');jacket(brown,ink,true);pauldrons(brown,steel,false)
   line(tail,brown,[-29,79,-10],[29,13,-17],6)
   B(tail,ink,-30,79,-10,39,21,23).rotation.z=.57
   for(let i=-1;i<=1;i++)B(tail,i?steel:trim,-30+14*i,79+9*i,-10,6,23,25).rotation.z=.57
   both((s,g,l)=>{
     B(g,trim,34*s,39,13,21,20,19)
     for(let i=-1;i<=1;i++)B(g,steel,s*(34+6*i),39,23,4,14,3)
     B(l,brown,s*15,24,7,16,12,9)
   })
   line(body,brown,[-15,60,14],[15,38,14],6)
   break
 case 49: // Vlad
   openFace();mane('long');cloak(main,54,60);jacket(main,red)
   both((s,g)=>{
     spike(body,trim,[s*15,52,2],[s*30,75,-8],17,false,11)
     spike(tail,trim,[s*13,51,-7],[s*35,6,-14],19,false,4)
     spike(head,ivory,[s*3,70,19],[s*3,66,19],2)
     for(let i=-1;i<=1;i++)spike(g,glow,[s*(29+4*i),39,20],[s*(30+6*i),26,22],3,true)
     E(g,trim,s*29,40,17,15,16,15)
     line(body,gold,[0,40,15],[s*9,55,15],1.3)
   })
   jewel(body,red,0,50,17,9,12,6)
   break
 case 50: // Kl,o
   openFace();mane('swept');jacket(main,gold)
   both((s,g)=>{
     const c=s>0?trim:main
     arc(head,c,[[s*6,94,-1],[s*17,109,-1],[s*33,104,0],[s*37,87,2]],15)
     E(head,gold,s*37,87,2,7)
     for(let i=0;i<4;i++)spike(body,i%2?main:trim,[s*(3+i*3),35,2],[s*(6+i*7),i%2?18:6,-2],12,false,7)
     jewel(head,trim,s*9,71,17,5,8,3)
   })
   for(let i=0;i<5;i++){
     const x=-39+Math.cos(i*1.27)*12,y=51+Math.sin(i*1.27)*13
     jewel(left,i%2?glow:'#ff3694',x,y,18,7,13,6,true)
   }
   break
 case 51: // Klopp
   openFace();E(head,hair,0,84,-9,46,42,35)
   for(let i=0;i<11;i++)E(head,hair,21*Math.cos(i*.315),84+Math.sin(i*.315)*15,4,12,12,13)
   for(let i=0;i<14;i++)E(body,ivory,18*Math.cos(i*.45),60,15*Math.sin(i*.45),9,10,10)
   both((s,g)=>{
     E(head,ink,8*s,78,17,11,15,5)
     E(head,ivory,8*s,78,20,5,4,2,true)
     B(body,s>0?trim:ink,7*s,46,12,13,19,6)
     E(g,trim,s*29,40,14,17,11,16)
     for(let j=0;j<3;j++)rim(g,steel,s*(33+j*2),32-j*5,15,8).rotation.y=j%2
   })
   arc(head,ink,[[-8,72,18],[0,69,19],[9,72,18]],1.6)
   for(let i=0;i<3;i++)jewel(body,ink,5,41+i*6,16,5,6,3)
   break
 case 52: // Frogh
   E(head,hair,0,79,1,54,36,40);E(head,'#c5ad69',0,72,7,48,21,33)
   E(body,'#c4a665',0,49,8,27,30,17)
   both((s,g)=>{
     E(head,hair,s*16,90,4,20,20,18)
     E(head,'#fbd35e',s*16,90,12,13,13,8)
     E(head,ink,s*16,90,16,6,11,4)
     E(head,'#ffffff',s*16-1,93,18,3,3,2,true)
     E(head,hair,s*5,81,20,3,2,2)
     E(g,hair,24*s,54,0,21,19,18)
     for(let j=0;j<3;j++)E(g,'#a8602b',s*29,39+j*3,15,17,5,17)
   })
   arc(head,brown,[[-16,76,19],[0,73,24],[16,76,19]],2);both((s,g)=>{line(g,hair,[18*s,55,0],[28*s,44,4],17);E(g,hair,29*s,40,13,17,16,16)})
   belt(33,35,brown)
   break
 case 53: // Jimmy
   openFace();mane('crop');jacket(main,trim,true)
   E(head,hair,0,96,-3,38,17,33)
   add(body,'coat',main,0,30,0,39,17,30)
   both((s,g,l)=>{
     E(g,ink,29*s,50,18,21,23,21)
     E(g,trim,29*s,45,18,20,7,20)
     E(g,ink,29*s,53,21,20,17,20)
     arc(g,glow,[[s*33,60,31],[s*26,53,32],[s*32,53,32],[s*24,47,31]],2.6,true)
     line(l,trim,[s*17,21,7],[s*16,7,13],3)
     for(let i=0;i<2;i++)line(body,trim,[s*(10+5*i),37,12],[s*(13+5*i),23,11],2)
   })
   break
 }
 if(skinColor){
   both((s,g)=>{jewel(g,skinColor,s*23,65,1,10,17,10,true);rim(g,skinColor,s*28,42,17,20,true)})
   rim(tail,skinColor,0,55,-9,42,true)
 }
 for(const node of nodes){batch(node,satin);batch(node,basic)}
 for(const [i,geo,mat] of chunks)nodes[i].add(new T.Mesh(geo,mat))
 sortepCache57.set(key,chunks)
 return rig
}
function animateSortep3D(o,p,t){
 if(o?.snModelId==null)return
 const id=o.snModelId,cast=Math.sin(Math.PI*A.clamp((p.casting||0)/.48,0,1))
 const stride=o.pose?Math.sin(o.pose.stride)*o.pose.run:p.walk?Math.sin(t*9):0
 const punch=[29,32,34,41,48,52,53].includes(id),spell=[35,36,38,39,42,43,45,46,50].includes(id)
 const wave=Math.sin(t*3+id)*.05
 o.gun.rotation.x=-.37*stride-(punch?1.28:spell?.68:1)*cast+wave
 o.snLeft.rotation.x=.37*stride-(spell?.77:id===27?.54:.13)*cast-wave
 o.gun.rotation.z=.06+cast*(id===27?1.05:punch?-.32:.33)
 o.snLeft.rotation.z=-.06-cast*(id===27?.74:.24)
 o.gun.rotation.y=id===27?-.65*cast:0
 o.snLeft.rotation.y=id===27?.65*cast:0
 o.snTail.rotation.x=.04+Math.abs(stride)*.23+cast*.23+wave
 o.snTail.rotation.z=.085*stride+wave
}
