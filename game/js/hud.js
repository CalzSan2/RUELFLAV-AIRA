'use strict'
function drawHUD(s,me,u,team,overview){
 if(A.voidVisualState)s=A.voidVisualState(s,me,overview||!!room?.watch);
 const h=el('hud'),c=h.getContext('2d'),w=innerWidth,H=innerHeight,k=floorScale,r=h.width/w
 c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,w,H)
 c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
 const third=!!renderer&&!overview&&!aerial671
 const X=(x,z)=>third?chase3.project(x,z).x:w/2+(x-viewCenter.x)*k,Z=(z,x)=>third?chase3.project(x,z).y:H/2+(z-viewCenter.z)*k*tilt
 function label(a,x,y,size=16,color='#fff'){
   c.font=size+'px Nunito,Arial';c.lineWidth=4;c.strokeStyle='#10151b';c.strokeText(a,x,y);c.fillStyle=color;c.fillText(a,x,y)
 }
 function rect(x,y,width,height,color){
   c.fillStyle=color;c.beginPath();c.roundRect(x,y,width,height,Math.min(9,height/3));c.fill()
 }
 function oval(x,z,d,col){
   if(third)return chase3.ring(c,{x,z},d,col,1,true)
   c.fillStyle=col;c.beginPath();c.ellipse(X(x),Z(z),k*d,k*d*tilt,0,0,Math.PI*2);c.fill()
 }
 if(!renderer){
   const m=A.maps[s.map]
   rect(0,0,w,H,m.edge);rect(X(-s.W),Z(-s.H),2*s.W*k,2*s.H*k*tilt,m.ground)
   for(let {x,z,w:a,h:b} of A.wallList(s)){
     rect(X(x-a/2),Z(z-b/2)-k*.45,a*k,b*k*tilt+k*.45,m.base)
     rect(X(x-a/2),Z(z-b/2)-k*.45,a*k,b*k*tilt,m.cap)
   }

   if(s.mode===13)A.territoryCanvas920?.(c,s,X,Z,k,tilt);
   if(s.mode===20&&s.crown920?.owner==null){const q=s.crown920;oval(q.x,q.z,1.15,'#ffdb6970');label('♛',X(q.x,q.z),Z(q.z,q.x)-k*.5,Math.max(22,k*1.1),'#ffda64');}
   koDust916.canvas(s,me,overview||!!room?.watch||s.spectatorLocal,c,X,Z,k);
   const all918=overview||!!room?.watch||s.spectatorLocal,vis918=q=>all918||(q.voidPhase??q.phase??0)===(me.voidPhase||0);
   for(const q of s.prismaCasts||[])if(vis918(q)){c.save();c.globalAlpha=q.fired?.95:.32;for(const ray of q.segments||[]){c.strokeStyle=ray.color||'#8ffcff';c.lineWidth=Math.max(2,k*ray.r);c.beginPath();c.moveTo(X(ray.x),Z(ray.z));c.lineTo(X(ray.tx),Z(ray.tz));c.stroke();}c.restore();}
   for(const q of s.prismaZones||[])if(vis918(q)){oval(q.x,q.z,q.r,(q.color||'#60defe')+'44');oval(q.x,q.z,.34,q.color||'#60defe');}
   for(const q of s.britoZones||[])if(vis918(q)){oval(q.x,q.z,q.r,q.color+"44");if(q.kind==="storm")for(const a of q.strikes||[])if(s.t>=a.at-.35&&s.t<a.at+.22)oval(a.x,a.z,a.r,a.fired?"#ffffffaa":"#ffcd4666");if(q.fired&&s.t<q.hitAt+.25)oval(q.x,q.z,q.r,"#ffffffaa");}
   for(const q of s.tremorZones||[])if(vis918(q))oval(q.x,q.z,q.r,'#c9933c44');
   for(const q of s.tremorWaves||[])if(vis918(q)){c.save();c.strokeStyle='#7c4d20';c.lineWidth=3;c.beginPath();c.moveTo(X(q.x),Z(q.z));for(const n of q.nodes||[])c.lineTo(X(n.x),Z(n.z));c.stroke();c.restore();for(const n of q.nodes||[])oval(n.x,n.z,n.r,n.fired?'#ffb956aa':'#b3783c44');}
   for(const q of s.carretelThreads||[])if(vis918(q)){c.save();c.strokeStyle=q.color||'#80edf0';c.lineWidth=Math.max(2,k*.10);c.beginPath();for(const [i,pt] of (q.points||[]).entries())if(i)c.lineTo(X(pt.x),Z(pt.z));else c.moveTo(X(pt.x),Z(pt.z));c.stroke();c.restore();}
   for(const q of s.lacreStrips||[])if(vis918(q)){c.save();c.strokeStyle=q.color||'#fba949';c.globalAlpha=.55;c.lineWidth=Math.max(2,q.width*k*2);c.beginPath();c.moveTo(X(q.x),Z(q.z));c.lineTo(X(q.ex),Z(q.ez));c.stroke();c.restore();}

   if(s.mode===25)footballView804.fallback(c,s,X,Z,k);
   if(s.mode===2)for(let i of [-1,1]){const q=A.footballGoal904;rect(X(i*s.W)-5,Z(-q.halfWidth),10,2*q.halfWidth*k*tilt,i<0?'blue':'red');c.save();c.strokeStyle='#effff1cc';c.lineWidth=2;c.strokeRect(X(i<0?-s.W:s.W-q.areaDepth),Z(-q.areaHalfWidth),q.areaDepth*k,2*q.areaHalfWidth*k*tilt);c.restore()}
   for(let p of s.players)if((overview||!A.large(s.mode)||inView(p))&&!p.dead&&!p.bag&&(A.canSee(me,p)||room?.watch||s.spectatorLocal)){
     oval(p.x,p.z,.89,team(p));
     oval(p.x,p.z,.7,p.flash>0&&Math.cos((.38-p.flash)*20)>-.3?'#ff202b':A.heroes[p.hero].color)
     if(p.hero===A.fantomId){
       const x=X(p.x),y=Z(p.z),col=A.fantomColor(p);c.save();c.strokeStyle=col;c.lineWidth=Math.max(1,k*.025);
       c.beginPath();c.moveTo(x-k*.74,y-k*1.3);c.lineTo(x+k*.74,y-k*1.3);c.moveTo(x,y-k*1.35);c.lineTo(x,y-k*.92);c.moveTo(x-k*.72,y-k*1.3);c.lineTo(x-k*.58,y);c.moveTo(x+k*.72,y-k*1.3);c.lineTo(x+k*.58,y);c.stroke();
       c.fillStyle=col;c.beginPath();c.ellipse(x,y-k*.25,k*.49,k*.58,0,0,Math.PI*2);c.fill();c.fillStyle='#30245f';for(const side of [-1,1]){c.beginPath();c.ellipse(x+side*k*.17,y-k*.30,k*.092,k*.13,0,0,Math.PI*2);c.fill();}c.fillRect(x-k*.15,y+.035*k,k*.30,k*.06);c.restore();
      }else if(p.hero===30&&(p.pulsoDash?.kind===30||p.tatuiRollUntil>s.t)&&!p.stun){
       const x=X(p.x),y=Z(p.z);c.save();c.translate(x,y);c.rotate((p.tatuiRollDistance||0)/.68);c.strokeStyle='#e9d7ff';c.lineWidth=Math.max(1,k*.06);
       for(let dx of [-.31,0,.31]){c.beginPath();c.ellipse(dx*k,0,.12*k,.61*k*tilt,0,0,Math.PI*2);c.stroke();}c.restore();
     }else oval(p.x+Math.cos(p.angle)*.69,p.z+Math.sin(p.angle)*.69,.23,'#172453')
   }
   for(const q of s.clones.filter(q=>q.voidShadow))oval(q.x,q.z,.42,'#14101e');
   s.shots.forEach(b=>oval(b.x,b.z,b.r,b.sortep||b.fantomBolt?b.color:'#ff0575'))
   for(const d of s.doors)rect(X(d.x-d.w/2),Z(d.z-d.h/2)-12,d.w*k,d.h*k*tilt+12,d.team?'#ed3859':'#0785ff')
   if((s.mode===2||s.mode===25)&&s.ball.air803){oval(s.ball.x,s.ball.z,.42,'#755f35');c.save();c.fillStyle='#fc0';c.beginPath();c.arc(X(s.ball.x,s.ball.z),Z(s.ball.z,s.ball.x)-Math.max(0,s.ball.y-.51)*k,.42*k,0,Math.PI*2);c.fill();c.restore()}else if(s.mode===2||s.mode===25||A.sportsMode?.(s.mode))oval(s.ball.x,s.ball.z,.42,'#fc0')
   // Cosmetic KO finishers use precisely the same bounded particle paths as 3D.
   let skinKOCount800=0;const skinKOLow800=settings.quality==='Baixa';
   for(const f of s.fx)if(f.skinKO800!=null&&(overview||!A.large(s.mode)||inView(f))&&skinKOCount800<(skinKOLow800?3:6)&&A.skinKOVisible800?.(f,me,overview||room?.watch||s.spectatorLocal)){
     if(A.skinKODraw2D800?.(f,c,X,Z,k,skinKOLow800))skinKOCount800++;
   }
   // Match the same trajectories and silhouettes as the 3D renderer.
   for(const f of s.fx)if(f.style>=12&&f.style<=31&&(overview||!A.large(s.mode)||inView(f))){
     const t=A.clamp(1-f.time/.35,0,1);
     c.save();c.globalAlpha=1-t;
     A.impactParticles702(f,t,settings.quality==='Baixa',(i,shape,color,x,y,z,sx,sy,sz,rx,ry,rz)=>{
       const px=X(f.x+x),py=Z(f.z+z)-k*y*.42,hx=Math.max(1,k*sx*.64),hy=Math.max(1,k*Math.max(sy,sz*.60)*.53);
       c.save();c.translate(px,py);c.rotate(-ry+rz*.7+rx*.24);c.fillStyle=color;c.beginPath();
       if(shape==='orb'||shape==='cyl')c.ellipse(0,0,hx,hy,0,0,Math.PI*2);
       else if(shape==='box')c.rect(-hx,-hy,2*hx,2*hy);
       else if(shape==='cone'){c.moveTo(0,-hy);c.lineTo(hx,hy);c.lineTo(-hx,hy);c.closePath()}
       else{c.moveTo(0,-hy);c.lineTo(hx,0);c.lineTo(0,hy);c.lineTo(-hx,0);c.closePath()}
       c.fill();c.restore();
     });c.restore();
   }
   for(const f of s.fx)if(f.style>=6&&f.style<=11&&A.impacts[f.style]){
     const t=A.clamp(1-f.time/.35,0,1),r=Math.max(3,k*f.n*t*.8);
     c.save();c.globalAlpha=1-t;c.strokeStyle=f.color;c.lineWidth=3;
     for(let i=0;i<6;i++){const a=i*Math.PI/3+t*(f.style-6)*.34,px=X(f.x)+Math.cos(a)*r,py=Z(f.z)+Math.sin(a)*r*.7;c.fillStyle=i%2?A.impacts[f.style].accent:f.color;c.beginPath();c.ellipse(px,py,Math.max(2,7*(1-t)),Math.max(2,(f.style===7?3:11)*(1-t)),a,0,Math.PI*2);c.fill()}
     c.restore()
   }
 }
 if(s.mode===18)for(const q of s.vaults){const col=q.team?'#ff5664':'#52e1ff';if(!renderer){rect(X(q.x,q.z)-k*1.4,Z(q.z,q.x)-k*1.4,k*2.8,k*2.1,s.t-(q.lastHit??-10)<.32?'#ff202b':col);label('▣',X(q.x,q.z),Z(q.z,q.x),24,'#ffe36b');}rect(X(q.x,q.z)-55,Z(q.z,q.x)-k*2.4,110,9,'#10151b');if(q.hp>0)rect(X(q.x,q.z)-54,Z(q.z,q.x)-k*2.4+1,108*q.hp/q.max,7,col);label(Math.ceil(q.hp).toLocaleString('pt-BR')+' PV',X(q.x,q.z),Z(q.z,q.x)-k*2.4-13,15,col);}

 for(const q of s.boxes||[])if(!q.dead&&inView(q)&&(!third||view66.visible(s,me,q,.8))){const x=X(q.x,q.z),y=Z(q.z,q.x),age=Math.max(0,s.t-(q.rvmHitAt??-10)),hit=Math.max(0,1-age/.28),size=Math.max(12,k*.56),width=Math.max(28,Math.min(76,k*1.4));if(!renderer){c.save();c.translate(x+Math.sin(age*85)*size*.12*hit,y);c.rotate(Math.sin(age*72)*.08*hit);rect(-size,-size,size*2,size*2,age<.07?'#fff2ad':'#193b41');rect(-size,-size,size*2,size*.25,'#e6b96b');rect(-size,size*.75,size*2,size*.25,'#b68040');rect(-size,-size,size*.17,size*2,'#c99043');rect(size*.83,-size,size*.17,size*2,'#c99043');c.fillStyle='#aaff44';c.beginPath();c.moveTo(0,-size*.44);c.lineTo(size*.44,0);c.lineTo(0,size*.44);c.lineTo(-size*.44,0);c.closePath();c.fill();c.restore()}const barY=y-Math.max(19,k*.95);rect(x-width/2,barY,width,6,'#15232a');rect(x-width/2+1,barY+1,(width-2)*Math.max(0,Math.min(1,q.hp/(q.max||4500))),4,'#aaff44');label('RVM '+Math.ceil(q.hp),x,barY-8,11,'#ffdc75')}for(const q of s.cubes||[])if(inView(q)&&(!third||view66.visible(s,me,q,.7))){if(!renderer)oval(q.x,q.z,.5,'#aaff44');label('◆ '+q.n,X(q.x,q.z),Z(q.z,q.x)-k*.65,14,'#aaff44')}
 if(!overview&&me.hero===28&&!me.dead){const beat=((s.t%1)+1)%1;const cx=w/2,cy=H-115;rect(cx-75,cy-10,150,12,'#282334');rect(cx-75,cy-10,150*beat,12,A.sinalBeat(s.t)?'#ffd573':'#b973e4');label('♫  '+('★'.repeat(me.batuqueLevel||0)+'☆'.repeat(3-(me.batuqueLevel||0))+'  '+(me.sinalCombo||0)+'/2  •  NO COMPASSO'),cx,cy-24,13,'#ffe7a0')}
 if(!overview&&s.map===15&&Math.abs(Math.abs(me.x)-13)<1.6&&Math.abs(me.z)<1.6)label('CORRENTE DE AR • PULE',w/2,H/2+75,15,'#baf6ff');
 const gas704=A.gasInfo704?.(s);
 if(gas704?.visible&&!renderer)drawGasCanvas704(c,s,gas704,X,Z,k,w,H);
 if(s.mode===25&&overview)footballView804.markers(c,s,me,w,H,true);
 if(overview)return
 supply67.vignette(c,s,me,w,H)
 if(third&&(s.mode===2||s.mode===25)){
   for(const side of [-1,1]){
     const q={x:side*(s.mode===25?s.W-.3:31.45),z:0}
     if(A.dist(me,q)>34||!view66.visible(s,me,q,2.5))continue
     const v=chase3.project(q.x,q.z,3.58)
     if(v.x<40||v.x>w-40||v.y<88||v.y>H*.74)continue
     const rival=side===(s.mode===25?(s.defFootball804?.side||1)*(me.team?-1:1):(me.team?-1:1))
     if(rival&&s.ball.owner===me.id)label('GOL',v.x,v.y,14,'#ffd964')
   }
 }else if(s.mode===2){
   label(me.team?'← ATAQUE':'DEFESA',X(-31.45,-4.15),Z(-4.15,-31.45)-(third?75:0),14,'#96dcff')
   label(me.team?'DEFESA':'ATAQUE →',X(31.45,-4.15),Z(-4.15,31.45)-(third?75:0),14,'#ffb1af')
 }
 if(!third)juiceFloor(s,c,X,Z,k)
 if(!third)aether62(s,me,c,X,Z,k,w,H)
 expansionHUD(s,me,c,X,Z,k,label,rect,w,H)
 function targetRing(q,r,col,ratio=1){
   if(third)return chase3.ring(c,q,r,col,ratio)
   c.beginPath();c.ellipse(X(q.x,q.z),Z(q.z,q.x),k*r,k*r*tilt,0,-Math.PI/2,Math.PI*2*ratio-Math.PI/2)
   c.strokeStyle=col;c.lineWidth=3;c.stroke()
 }
 const blue='#52e1ff',red='#ff5664',gold='#ffdf36'
 function mark(q,r,col,name){
   oval(q.x,q.z,r,col+'38')
   targetRing(q,r,'#10234788');targetRing(q,r-.08,col)
   if(name)label(name,X(q.x,q.z),Z(q.z,q.x)-k*r*tilt-10,14,col)
 }
 if(s.fragment&&!s.fragment.found)mark(s.fragment,1,'#60ffdd','◆ MEMÓRIA')
 if(s.warning)mark(s.warning,s.warning.r,'#ff3040','⚠ '+Math.max(0,s.warning.at-s.t).toFixed(1)+'s')
 if(s.mode===0){
   s.bases.forEach((q,i)=>mark(q,2.25,i?red:blue,i===me.team?'✉ COLETAR':'✉'))
   mark(s.target,1.85,gold,'ENTREGAR')
 }
 if(s.mode===22&&s.ball.owner===me.id&&!me.dead&&A.basketPreview){
   const aim=A.basketPreview(s,me,u),col=aim.on?'#88ff98':'#ffc56a';
   targetRing(aim,.7,col);label(aim.on?'MIRA • '+aim.points+' PTS':'ARREMESSO',X(aim.x,aim.z),Z(aim.z,aim.x)-19,12,col);
 }
 if((s.mode===2||s.mode===25)&&s.ball.owner===me.id){
   const mate=A.passTarget(s,me,u.a)
   if(mate)targetRing(mate,1.12,'#6aff81')
 }
 if(s.mode===4&&!renderer)for(const q of s.tiles)mark(q,1.38,q.owner<0?'#fffce5':q.owner?red:blue)
 if(s.doors.length)for(const d of s.doors){
   if(!d.center)continue
   const y=Z(d.z,d.x)-1.52*k
   rect(X(d.x,d.z)-19,y,38,6,'#122247')
   rect(X(d.x,d.z)-18,y+1,36*d.life/d.duration,4,'#ffdf36')
 }
 if(s.mode===5)s.pair.forEach((q,i)=>{
   mark(q,2.15,gold,'⚡ '+(i?'B':'A'))
   s.hold.forEach((v,j)=>{if(v)targetRing(q,2.3+j*.13,j?red:blue,v/2)})
 })
 if(s.mode===6)mark(s.target,3.75,gold,'☀ '+Math.ceil(s.nextPulse-s.t)+' s')
 if(s.mode===9){
   mark(s.target,1.15,s.droneWait?'#ced7ed':gold,'DRONE')
   label('◉',X(s.target.x,s.target.z),Z(s.target.z,s.target.x),26,gold)
 }
 for(const q of s.bushes||A.maps[s.map].features||[]){
   if(q.type===5){targetRing(q,.81,'#eaacff');targetRing(q,.57,'#7cfbff',s.t%1)}
   if(!renderer||q.type===4)label(tileGlyph[q.type],X(q.x,q.z),Z(q.z,q.x),19)
 }
 for(const q of s.storms){
   if(q.superKind){mark(q,q.r,q.color,({foster:'FOGO',snFirewall:'FOGO',snMudPool:'LAMA',snLava:'LAVA',snHole:'BURACO NEGRO'}[q.superKind]||'RELÉ'));targetRing(q,q.r,q.color,Math.max(0,q.life/q.duration));continue;}
   if(q.valPool){mark(q,q.r,q.color,q.valPhase===1?"VÓRTICE":"MARÉ");targetRing(q,q.r,q.color,1-q.life/8);continue;}
   if(q.numeral===7){mark(q,q.r,q.color,"7");targetRing(q,q.r,q.color,1-q.life/q.duration);continue;}
   if(q.foster){mark(q,q.r,q.color,"INCÊNDIO");for(const p of q.trail)oval(p.x,p.z,1.1,q.color+"66");continue;}
   if(q.astral){const c=A.astralColors[q.skin]||A.astralColors[0];mark(q,q.r,c,'COLAPSO');targetRing(q,q.r,c,1-q.life/3);continue;}
   mark(q,q.r,'#74eaff','⚡')
   for(let i=0;i<3;i++)label('ϟ',X(q.x+2*Math.sin(s.t*6+i*2),q.z+2*Math.cos(s.t*6+i*2)),Z(q.z+2*Math.cos(s.t*6+i*2),q.x+2*Math.sin(s.t*6+i*2)),28,'#c8faff')
 }
 for(const d of s.drops){
   const owner=s.players.find(p=>p.id===d.owner)
   const col=owner.team===me.team?'#00eaff':'#ff2934'
   if(d.superKind){
     const f=A.clamp(1-d.life/d.duration,0,1),labels={brasa:'ERUPÇÃO',foster:'FOGO',zapp:'RELÉ',dc:d.phase?'EXPLOSÃO':'ATRAÇÃO',cd:'INTERFERÊNCIA',snSword:'ESPADA',snLightning:'RAIO',snFirewall:'FOGO',snStone:'PEDRA',snAcid:'ÁCIDO',snMeteor:'METEORO',snWall:'PAREDE',snTree:'ÁRVORE',snMoonShard:'FRAGMENTO',snStar:'ESTRELA',snCrash:'PANE',snMagnet:'ÍMÃ',snMudPool:'LAMA',snLava:'LAVA',snPotion:'CURA'};
     oval(d.x,d.z,d.r,col+'44');targetRing(d,d.r,col);targetRing(d,d.r,'#fff3ad',f);label(labels[d.superKind],X(d.x,d.z),Z(d.z,d.x),12,col);
     if(!renderer&&['cd','zapp','dc'].includes(d.superKind)&&!d.phase)oval(d.fromX+(d.x-d.fromX)*f,d.fromZ+(d.z-d.fromZ)*f,.4,d.color);
     continue;
   }
   oval(d.x,d.z,d.r,col+'44');targetRing(d,d.r,col,1-d.life/(d.egg?.32:(d.duration||.62)))
   if(!renderer)label(d.numeral?String(d.numeral):d.egg?'●':'✎',X(d.fromX+(d.x-d.fromX)*Math.min(1,(.62-d.life)/.41)),Z(d.z,d.x)-k*4*Math.sin(d.life/.62*Math.PI),36,'#ffcc00')
 }
 // No ground revival circles: the return timer is shown in the status HUD.
 for(const q of s.clones)if(q.dedeBody909&&q.life>0){mark(q,1.05,q.shield>0?'#8ceeff':'#c994ff','CORPO');label('CORPO • '+Math.ceil(q.hp)+(q.shield>0?' • PROTEGIDO':''),X(q.x,q.z),Z(q.z,q.x)-k*1.8,12,'#e8caff');}
 for(const q of s.clones)if(q.bitaCannon&&q.life>0){mark(q,q.r,'#8affb8','120 PV/s');label('CANHÃO • '+Math.ceil(q.hp),X(q.x,q.z),Z(q.z,q.x)-k*1.8,12,'#9bffbe');}
 for(const q of s.clones)if(q.cannon&&q.life>0&&(!third||view66.visible(s,me,q,1.1))){label("CANHÃO • "+Math.ceil(q.hp),X(q.x,q.z),Z(q.z,q.x)-k*1.7,12,"#ffcf63");}
 // Local proximity ring shows the one-block sight radius only to this player.
 if(me.inBush&&!me.dead&&!overview&&!room?.watch&&!s.goalPause&&!s.penalties){
   const radius=A.bushSight911||2;c.save();
   if(third)chase3.ring(c,me,radius,'#b8f7b4bb');
   else{c.strokeStyle='#b8f7b4bb';c.fillStyle='#a4ed9b13';c.lineWidth=1.5;c.setLineDash([5,5]);c.beginPath();c.ellipse(X(me.x,me.z),Z(me.z,me.x),k*radius,k*radius*tilt,0,0,Math.PI*2);c.fill();c.stroke();}
   c.restore();
 }
 drawGuide(s,me,u,c,X,Z,k)
 if(third)view66.reticle(c,s,me,u,w,H)
 if(s.mode===25)footballView804.markers(c,s,me,w,H,false);
 for(let p of s.mode===25?[]:s.players)if((overview||!A.large(s.mode)||inView(p))&&!p.dead&&!p.bag&&(A.canSee(me,p)||room?.watch||s.spectatorLocal)){
   if(third&&(p.id===me.id||!view66.visible(s,me,p)))continue
   const head=third?chase3.project(p.x,p.z,A.lift(s,p)+(p.flight||p.snFlightUntil>s.t?4.2:p.boss?3.6:2.45)):null
   if(third?(head.x<0||head.x>w||head.y<0||head.y>H):Z(p.z,p.x)<-1.2*k)continue
   const x=third?head.x:X(p.x,p.z),y=third?head.y:Math.max(32,Z(p.z,p.x)-k*(p.flight||p.snFlightUntil>s.t?4.2:p.boss?3.2:2.28)),l=third?Math.max(48,Math.min(92,k*1.75)):Math.max(50,k*1.68)
   if(p.cast54&&s.t>=p.cast54.at&&s.t-p.cast54.at<.65){
     const f=(s.t-p.cast54.at)/.65,b=p.cast54.boost,col=b?'#ff8df9':A.heroes[p.cast54.id]?.superColor||'#ffc850'
     c.save();c.globalAlpha=1-f*f;c.lineWidth=3;c.strokeStyle=col
     const radius=k*(.55+f*(b?2.6:1.75))
     c.beginPath();c.ellipse(x,Z(p.z,p.x),radius,radius*tilt,0,0,Math.PI*2);c.stroke()
     if(p.id===me.id)label((b?'★ ':'')+A.heroes[p.cast54.id]?.superName,x,y-26-f*16,16,col)
     c.restore()
   }
   if(p.mood)for(let j=0;j<4;j++){
     const a=s.t*4+j*1.57
     label('✦',x+27*Math.cos(a),y-16+18*Math.sin(a),9,'#ffce42')
   }
   if(p.stun)targetRing(p,1.05,'#92faff')
   if(p.cubes)label("◆ "+p.cubes,x,y-32,14,"#aaff44");
   if(s.mode===20&&s.crown920?.owner===p.id)label('♛',x,y-38,24,'#ffda64');
   const txt=(p.hidden?'◌ ':'')+p.name+(p.carrying?'  ✉' :s.ball.owner===p.id?'  ⚽':'')
   const customMood=p.mood?customEmoteImage(p.emote):null;
   if(customMood){const size=43+6*Math.sin(p.mood*10),yy=y-11-12*Math.abs(Math.sin(p.mood*10));c.drawImage(customMood,x-size/2,yy-size/2,size,size)}
   else label(p.mood?(A.emotes[p.emote]||'★'):txt,x,y-11-(p.mood?12*Math.abs(Math.sin(p.mood*10)):0),p.mood?30+6*Math.sin(p.mood*10):Math.min(16,k*.41),p.id===me.id?'#baff65':'#fff')
   rect(x-l/2-2,y-2,l+4,10,'#131c21');rect(x-l/2,y,l*p.hp/p.max,6,team(p))
   if(s.players.some(v=>v.hero===22&&v.remoteTarget===p.id&&v.remoteDeath===p.deaths&&!v.dead)){targetRing(p,1.1,'#ff456a');label('◉ MARCADO',x,y+29,13,'#ff456a');}
   if(p.hero===22&&p.remoteTarget!=null)label('DETONAR',x,y+44,12,'#ffcf63');
   if(p.shield>0||p.flight)label('⬡',x+l/2+8,y,14,'#95faff')
   if(p.poison>0||p.burn>0||p.slow>0||p.guard>0){
     const effect=p.poison?'Veneno':p.burn?(p.snBlackFire?'Fogo negro '+Math.ceil(p.burn)+'s':'Fogo'):p.guard?'Armadura':'Lento'
     label(effect,x,y+19,13,p.poison?'#e18aff':p.slow?'#95faff':'#ffd06e')
   }
   if(p.joneRegen>0&&!p.poison)label('Antídoto '+Math.ceil(p.joneRegen)+'s',x,y+(p.burn>0||p.guard>0||p.slow>0?33:19),13,'#63ffad');
   if(p.snForm!=null&&(p.hero===51||p.snFormUntil>s.t))label('FORMA: '+A.heroes[p.snForm].name,x,y+33,12,'#d9b5ff');
   if(p.snGhostUntil>s.t||p.snFlightUntil>s.t||p.snAbsorbUntil>s.t&&p.snAbsorbHits||p.snAbsorbBubbleUntil>s.t||p.snRepelUntil>s.t)targetRing(p,1.2,'#a9f0ff');
   if(p.flash)label('✦',x,y+22,29,'#ffea49')
 }
 if(me.snBlindUntil>s.t){const fog=c.createRadialGradient(w/2,H/2,50,w/2,H/2,Math.max(w,H)*.55);fog.addColorStop(0,'#15102000');fog.addColorStop(1,'#151020ee');c.fillStyle=fog;c.fillRect(0,0,w,H);}
 const mode=A.mode(s.mode,s.day)
 const time=Math.ceil(s.left)
 let clock=Math.floor(time/60)+':'+String(time%60).padStart(2,'0')
 let title=mode.name.toUpperCase(),score=s.mode===18?s.vaults.map(q=>Math.ceil(q.hp/q.max*100)+'%'):s.score.map(Math.floor)
 if(s.ecos)title+=' • ETAPA '+(s.ecos.stage+1)+'/4'
 if(s.series)title+='   •   MD3 '+s.series.score.join(' × ')
 if(s.mode===7||s.mode===8)title+=' • '+new Set(s.players.filter(p=>!p.dead).map(p=>p.team)).size+' equipes'
 if(s.mode===1||s.mode===15||s.mode===16)title+='   •   '+s.players.filter(p=>!p.dead).length+' vivos'
 if(s.mode===16)title+='   •   SAFE '+Math.ceil(s.radius)+' m'
 if(s.mode===3)title+='  •  RODADA '+s.round
 else if(s.mode===17)title+=' • FÚRIA '+s.wave+' • '+Math.floor(s.t)+'s • +'+s.robotTrophies+' 🏆'
 else if(s.mode===12)title+='  •  ONDA '+s.wave+' / 20'
 else if(s.mode===11)title+=' • '+s.score[0]+'% PV'
 else if(s.mode===18)title+=' • PROTEJA SEU COFRE'
 else if(A.sportsMode?.(s.mode))title+=' • '+(s.sports?.overtime?'PRORROGAÇÃO':'META '+mode.goal);
 else if(s.mode===19&&s.reactor)title+=' • '+(s.reactor.sudden?'MORTE SÚBITA':'ESCOLTA')
 else if(s.mode===2&&s.footballPhase==='golden')title+=' • GOL ÚNICO';
 else if(s.mode!==2&&s.mode!==25&&!A.survival(s.mode))title+='  •  META '+(s.meta||mode.goal)
 let msg=s.t<4&&!s.practice?(s.story!=null?'Fase '+(s.story+1)+' • '+A.story[s.story][0]:mode.info):''
 if(Math.max(...s.hold)>0)msg=(s.hold[me.team]?'Aliados':'Rivais')+' fecham o circuito em '+(2-Math.max(...s.hold)).toFixed(1)+' s'
 if(s.goalTime&&s.t-s.goalTime<2)msg=s.lastGoal===me.team?'GOL DA SUA EQUIPE!':'Gol dos rivais'
 if(s.mode===20&&A.crownHud920){const q=A.crownHud920(s,me);if(q){title=q.title;score=q.score;clock=q.clock;msg=q.msg;}}
 if(s.mode===13&&A.territoryHud920){const q=A.territoryHud920(s,me);if(q){title=q.title;score=q.score;clock=q.clock;msg=q.msg;}}
 if(s.mode===21&&s.t>4){const local=s.players[typeof myId==='number'?myId:0],target=s.players.find(a=>a.id===local?.revenge683);if(target)msg='REVANCHE +2 • '+(target.name||A.heroes[target.hero].name)}
 if(s.mode===19&&s.reactor){const r=s.reactor;msg=r.blue&&r.red?'NÚCLEO DISPUTADO • PARADO':r.direction?'NÚCLEO EM AVANÇO • '+(r.direction>0?'AZUL':'VERMELHO'):'NÚCLEO PARADO • APROXIME-SE';if(r.sudden)msg='MORTE SÚBITA • '+msg;}
 if(s.map===16&&s.pulsoWarning)msg='⚠ PONTES VÃO SE MOVER';
 if(s.map===17&&s.t<3)msg='CLAREIRAS LUMINOSAS ALTERNAM A CADA 9 S';
 if(s.mode===4&&s.t>4)msg='Próxima contagem em '+Math.ceil(s.tileTime-s.t)+' s'
 if(s.mode===17)msg=s.robotWarning?'⚠ MÍSSIL: SAIA DA ÁREA!':'Mega Robô: '+Math.ceil(s.players[5].hp/s.players[5].max*100)+'% • Próxima fúria em '+Math.max(0,Math.ceil(s.robotNext-s.t))+'s • Próximo troféu em '+(10-Math.floor(s.t)%10)+'s';
 if(me.voidPhase&&!me.dead)msg='DIMENSÃO DO VAZIO • '+Math.max(0,me.voidUntil-s.t).toFixed(1)+' s';
 if(me.dedeSpecter909&&!me.dead)msg='ESPECTRO • '+Math.max(0,me.dedeSpecter909.until-s.t).toFixed(1)+' s • '+(s.t<me.dedeSpecter909.protectedUntil?'CORPO PROTEGIDO '+(me.dedeSpecter909.protectedUntil-s.t).toFixed(1)+' s':'PROTEJA O CORPO');
 if(me.hero===A.tolId&&!me.dead){const n=s.storms.filter(q=>q.tolGlue&&q.owner===me.id&&q.shvCloneId==null).length;msg='TOL • '+n+' poça'+(n===1?'':'s')+' de cola';}
 if(me.hero===A.collectorId&&!me.dead){msg=me.collectorEssence?.hero===A.fantomId?'COLETOR • Essência de Fantom • Atravesse paredes; pressione atacar em contato para possuir':me.collectorEssence?'COLETOR • Essência: '+A.heroes[me.collectorEssence.hero].name+(me.collectorBoostUntil>s.t?' • Fusão '+(me.collectorBoostUntil-s.t).toFixed(1)+' s':''):'COLETOR • Elimine um Xunk rival para coletar a essência';}
 if(me.hero===A.shvId&&!me.dead){const n=s.clones.filter(q=>q.shvClone&&q.owner===me.id&&q.hp>0&&q.life>0).length;msg=me.shvLast?'SHV • Cópia de '+A.heroes[me.shvLast.hero].name+' • '+n+'/2 cópias vivas':'SHV • Acerte um Xunk para preparar o Espelho de Frequência';}
 if(me.hero===24&&!me.dead){const n=s.clones.filter(q=>q.terminal&&q.owner===me.id&&q.life>0).length;msg='CD • '+n+'/3 terminais • Lançamento: 0,8 s • Conexão: 7 m • Super '+(7-me.ult)+'/7';}
 if(me.flight)msg='REVOADA  •  Imune por '+me.flight.toFixed(1)+' s  •  '+me.eggs+' / 14 ovos'
 const touch709=document.body?.classList?.contains('aira-mobile'),hint709=(cmd,other)=>touch709?other:typeof keyLabel709==='function'?keyLabel709(settings.keys[cmd]):settings.keys[cmd]||other;
 if((s.mode===2||s.mode===25)&&s.ball.owner===me.id)msg='Com a bola • '+hint709('aimAttack','ATAQUE')+' chuta • '+hint709('quickAttack','PASSE')+' ou '+hint709('pass','PASSE')+' toca • segure para cruzar alto'
 if(s.mode===2&&A.footballHeadHud920){const heading=A.footballHeadHud920(s,me);if(heading)msg=heading;}
 if(me.dead&&s.mode===17)msg='Eliminado • aguarde sua equipe';
 else if(me.dead)msg=me.down>0?'Renascendo em '+Math.ceil(me.down)+' s':A.survival(s.mode)?'Eliminado • Assistindo à partida':'Voltando em '+Math.ceil(me.dead)
 if(s.mode===3&&!s.practice){
   if(me.dead)msg='Eliminado • Aguarde a próxima rodada'
   if(s.breakTime>0)msg=(s.roundWinner===-1?'Empate • Repetindo rodada':s.roundWinner===me.team?'Rodada vencida!':'Rodada perdida')+'  •  '+Math.ceil(s.breakTime)+' s'
 }
 if(gas704&&!me.dead){
   if(gas704.visible&&Math.hypot(me.x,me.z)>gas704.radius){c.fillStyle='#6b8c1644';c.fillRect(0,0,w,H);msg='⚠ GÁS TÓXICO • VOLTE PARA A ZONA SEGURA!'}
   else if(gas704.warning)msg='⚠ NEBLINA EM '+gas704.seconds+' s • A ZONA VAI FECHAR';
   else if(gas704.visible&&!gas704.survival)msg='NEBLINA FECHANDO • ZONA SEGURA '+Math.ceil(gas704.radius)+' m';
 }
 if(me.stun)msg='Preso na bolha • '+me.stun.toFixed(1)+' s'
 if(me.bag)msg='Engolido • '+me.bag.toFixed(1)+' s'
 if(me.hero===A.fantomId&&!me.dead)msg='FANTOM • Rajada a distância • Ataque em contato para possuir';
 if(me.fantomPossession)msg='POSSESSÃO • '+A.heroes[me.hero].name+' • '+Math.max(0,Math.ceil((A.fantomDuration||15)-(s.t-me.fantomPossession.started)))+'s • PV do corpo: '+Math.ceil(me.hp)+' • '+hint709('dodge','ESQUIVA')+' sai (−15% PV próprios)';
 if(me.fantomHostBy!=null){const q=s.players[me.fantomHostBy]?.fantomPossession;msg='POSSUÍDO • '+(q?Math.max(0,Math.ceil((A.fantomDuration||15)-(s.t-q.started)))+'s • ':'')+'Seus PV: '+Math.ceil(me.hp);}
 if(Number.isFinite(me.fantomWallSince)&&!me.dead)msg='⚠ SUFOCAMENTO • SAIA DA PAREDE: '+Math.max(0,4-(s.t-me.fantomWallSince)).toFixed(1).replace('.',',')+' s';
 if(A.sportsMode?.(s.mode)&&s.sports){
   const sp=s.sports,owner=s.players[s.ball.owner],pass=hint709('pass','PASSE')
   if(sp.pointUntil>s.t)msg=sp.pointText
   else if(s.mode===22){
     const rest=Math.max(0,Math.ceil(12-(s.t-sp.heldAt)))
     msg=sp.buzzer?'ÚLTIMO ARREMESSO':owner?.id===me.id?'POSSE '+rest+' s • '+hint709('aimAttack','ATAQUE')+' ARREMESSA • '+hint709('quickAttack','PASSE')+' OU '+pass+' PASSA':owner?(owner.name||A.heroes[owner.hero].name)+' • '+rest+' s'+(owner.team===me.team?' • ABRA ESPAÇO':' • '+pass+' ROUBA DE PERTO'):sp.shot&&s.ball.kind==='basket'?'ARREMESSO DE '+sp.shotPoints+' PONTOS':'BOLA LIVRE'
   }else{
     const n=sp.lastTeam===me.team?sp.touches:0
     msg=sp.servePending!=null?'REORGANIZANDO SAQUE':owner?(owner.id===me.id?'CLIQUE PARA SACAR':'SAQUE • '+(owner.name||A.heroes[owner.hero].name))+' • '+Math.max(0,Math.ceil(sp.serveUntil-s.t))+' s':A.volleyReach(s,me)?(n===2?'ÚLTIMO TOQUE • ENVIE PARA O OUTRO LADO':hint709('aimAttack','ATAQUE')+' ATACA • '+hint709('quickAttack','PASSE')+' OU '+pass+' LEVANTA'):'SUA EQUIPE • '+n+'/3 TOQUES'
   }
 }
 if(room?.bench)msg='ASSISTINDO • '+me.name+' • Torneio'
 if(room?.watch)msg='ASSISTINDO • '+me.name+' • Tab troca o jogador'
 if(s.mode===16){
   msg=ruinStatus(s,me,msg,c,w,H)
 }
 if(typeof spectatorFree!=='undefined'&&spectatorFree.active)msg='CÂMERA LIVRE • WASD / SETAS / ARRASTE PARA EXPLORAR';
 const localSurvival917=[7,8].includes(s.mode)&&!room?.watch&&!room?.bench&&!s.spectatorLocal?s.players.find(v=>v.id===myId):null;
 const hudOwner917=localSurvival917?.dead?localSurvival917:me;
 if(localSurvival917){
   if(localSurvival917.dead&&localSurvival917.down>0){
     const living=A.teamAlive917(s,localSurvival917.team);
     msg='RENASCENDO EM '+Math.ceil(localSurvival917.down)+' s • '+(me.id!==localSurvival917.id&&!me.dead?'Assistindo '+(A.heroes[me.hero]?.name||me.name):'Sobreviva em equipe')+(s.mode===8&&living.length>1?' • TAB alterna':'');
   }else if(localSurvival917.dead&&!A.teamAlive917(s,localSurvival917.team).length)msg='EQUIPE ELIMINADA • Sem retorno';
   else if(!localSurvival917.dead){
     const pending=s.players.filter(v=>v.id!==me.id&&v.team===me.team&&v.dead&&v.down>0);
     if(pending.length)msg='ALIADOS RETORNAM: '+pending.map(v=>(A.heroes[v.hero]?.name||'Xunk')+' '+Math.ceil(v.down)+'s').join(' • ')+(pending.length===1?' • Sobreviva!':'');
   }
 }
 if(s.mode===25){title=footballView804.title(s);msg=footballView804.message(s,me,hint709,msg);}
 if(s.mode===20&&A.crownHud920&&!me.dead){const q=A.crownHud920(s,me);if(q?.msg)msg=q.msg;}
 if(s.mode===13&&A.territoryHud920&&!me.dead){const q=A.territoryHud920(s,me);if(q?.msg)msg=q.msg;}
 drawFeedback(s,me,c,X,Z,k,label)
 radar(s,me,c,w)
 supply67.hud(c,s,me,w,H,third)
 hud63(s,hudOwner917,c,w,H,title,score,clock,msg)
 const countdown803=typeof combatAudio803!=='undefined'?combatAudio803.countdownNumber(s):0;
 if(countdown803){c.save();c.translate(w/2,H*.31);const size=Math.min(90,H*.19,w*.15);c.font='900 '+size+'px Lucky,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle='#10152c';c.lineWidth=Math.max(3,size*.075);c.fillStyle=countdown803<=2?'#ff9861':'#fff5d0';c.shadowColor='#0009';c.shadowBlur=8;c.strokeText(String(countdown803),0,0);c.fillText(String(countdown803),0,0);c.restore();}

 if(renderer){
   view66.football(c,s,me,w,H)
   if(me.inBush&&!me.dead&&!room?.watch&&!room?.bench&&!s.goalPause){
     const hidden=me.hidden
     const remaining=Math.max(0,(me.revealUntil||0)-s.t)
     const tag=hidden?'CAMUFLADO':remaining?'EXPOSTO  '+remaining.toFixed(1).replace('.',',')+' s':me.hidden?'À VISTA':'EXPOSTO'
     const col=hidden?'#a7ef9e':'#ffc784'
     c.save();c.translate(w/2,H*.69);c.textAlign='center';c.textBaseline='middle'
     c.strokeStyle=col;c.lineWidth=1.25;c.fillStyle='#061a19db'
     c.beginPath();c.roundRect(-69,-12,138,24,12);c.fill();c.stroke()
     c.fillStyle=col;c.font='bold 11px "Segoe UI",Arial';c.fillText(tag,7,0)
     c.translate(-54,0);c.beginPath();c.moveTo(-3,5);c.quadraticCurveTo(-9,-4,5,-6);c.quadraticCurveTo(5,5,-2,5);c.lineTo(2,-2);c.fill()
     c.restore()
   }
   // Movement and aim instructions remain in the tutorial/settings; keep the arena clear.
 }
 if(s.goalPause>0&&s.mode!==25){
   const pause=s.classicReplay911&&s.t<s.classicReplay911.startedAt?3.6-(s.t-(s.classicReplay911.startedAt-1)):s.goalPause;
   const overtime=!!s.goalOvertime,time=3.6-pause,celebrate=pause>2.45,ready=pause<=.8,col=overtime?'#ffc857':s.lastGoal===0?'#39cfff':'#ff526b';
   const fade=Math.min(1,Math.max(0,time)/.18,pause/.18),wide=Math.min(w*.85,490),y=H*.27;
   c.save();c.globalAlpha=fade;c.translate(w/2,y);const pop=celebrate?1+.12*Math.sin(Math.min(1,time/.45)*Math.PI):1;c.scale(pop,pop);
   const g=c.createLinearGradient(-wide/2,0,wide/2,0);g.addColorStop(0,'#171918');g.addColorStop(.5,'#4b3d2b');g.addColorStop(1,'#131b21');
   rect(-wide/2,-57,wide,114,g);rect(-wide/2,-57,wide,5,col);rect(-wide/2,52,wide*Math.max(0,Math.min(1,pause/3.6)),5,col);
   label(celebrate?(overtime?'PRORROGAÇÃO':'GOOOOL!'):ready?(overtime?'GOL ÚNICO!':'VAMOS JOGAR!'):'VOLTANDO AO CAMPO',0,-21,celebrate?Math.min(overtime?36:48,wide/(overtime?13:8)):Math.min(27,wide/12),celebrate?'#ffe36b':'#ffffff');
   const name59=cleanName(s.players[s.goalScorer]?.name||'')
   const line59=(overtime?'DE GOL ÚNICO • 1 MINUTO  •  ':name59?'Gol de '+name59+'    •    ':'')+s.score[0]+' × '+s.score[1]
   label(line59,0,22,Math.min(25,wide*1.4/line59.length),'#ffffff');
   if(celebrate){for(let i=0;i<32;i++){const a=i*2.399,dist=45+time*150;c.fillStyle=i%2?col:'#ffe36b';c.save();c.translate(Math.cos(a)*dist,Math.sin(a)*dist*.48);c.rotate(a+time*4);c.fillRect(-3,-3,6,10);c.restore();}}
   c.restore();
 }

}

function drawGasCanvas704(c,s,g,X,Z,k,w,H){
 const r=Math.max(.01,g.radius),cx=X(0),cy=Z(0),rk=k*r;
 c.save();c.translate(cx,cy);c.scale(1,tilt);
 const grad=c.createRadialGradient(0,0,Math.max(0,rk-k*.25),0,0,rk+k*4);
 grad.addColorStop(0,'rgba(125,170,81,0)');grad.addColorStop(.15,'rgba(196,228,115,.26)');grad.addColorStop(1,'rgba(75,118,57,.48)');
 c.fillStyle=grad;c.fillRect(-cx,-cy/tilt,w,H/tilt);
 c.strokeStyle='rgba(207,237,147,.82)';c.lineWidth=1.5;c.beginPath();c.arc(0,0,rk,0,Math.PI*2);c.stroke();c.restore();
 const count=settings.quality==='Baixa'?48:88,width=Math.min(16,Math.max(3.4,2*Math.PI*r/count*1.95))*k,tex=gasSmoke704();
 c.save();c.globalAlpha=.82;
 for(let i=0;i<count;i++){
   const a=i*2*Math.PI/count+.012*Math.sin(s.t*.46+i),b=.5+.5*Math.sin(i*2.6+s.t*.36),dist=rk+width*(.20+b*.18),x=cx+Math.cos(a)*dist,y=cy+Math.sin(a)*dist*tilt;
   const size=width*(.86+b*.32);if(x+size<0||x-size>w||y+size<0||y-size>H)continue;
   c.drawImage(tex,x-size/2,y-size*.39,size,size*.78);
 }
 c.restore();
}
