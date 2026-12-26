'use strict'
function drawHUD(s,me,u,team,overview){
 const h=el('hud'),c=h.getContext('2d'),w=innerWidth,H=innerHeight,k=floorScale,r=h.width/w
 c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,w,H)
 c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
 const X=x=>w/2+(x-viewCenter.x)*k,Z=z=>H/2+(z-viewCenter.z)*k*tilt
 function label(a,x,y,size=16,color='#fff'){
   c.font=size+'px Nunito,Arial';c.lineWidth=4;c.strokeStyle='#10204a';c.strokeText(a,x,y);c.fillStyle=color;c.fillText(a,x,y)
 }
 function rect(x,y,width,height,color){
   c.fillStyle=color;c.beginPath();c.roundRect(x,y,width,height,Math.min(9,height/3));c.fill()
 }
 function oval(x,z,d,col){
   c.fillStyle=col;c.beginPath();c.ellipse(X(x),Z(z),k*d,k*d*tilt,0,0,Math.PI*2);c.fill()
 }
 if(!renderer){
   const m=A.maps[s.map]
   rect(0,0,w,H,m.edge);rect(X(-s.W),Z(-s.H),2*s.W*k,2*s.H*k*tilt,m.ground)
   for(let {x,z,w:a,h:b} of A.wallList(s)){
     rect(X(x-a/2),Z(z-b/2)-k*.45,a*k,b*k*tilt+k*.45,m.base)
     rect(X(x-a/2),Z(z-b/2)-k*.45,a*k,b*k*tilt,m.cap)
   }

   if(s.mode===2)for(let i of [-1,1])rect(X(i*32.7)-5,Z(-3.3),10,6.6*k*tilt,i<0?'blue':'red')
   for(let p of s.players)if((overview||!A.large(s.mode)||inView(p))&&!p.dead&&!p.bag&&(A.canSee(me,p)||room?.watch)){
     oval(p.x,p.z,.89,team(p));
     oval(p.x,p.z,.7,p.flash>0&&Math.cos((.38-p.flash)*20)>-.3?'#ff202b':A.heroes[p.hero].color)
     oval(p.x+Math.cos(p.angle)*.69,p.z+Math.sin(p.angle)*.69,.23,'#172453')
   }
   s.shots.forEach(b=>oval(b.x,b.z,b.r,b.sortep?b.color:'#ff0575'))
   for(const d of s.doors)rect(X(d.x-d.w/2),Z(d.z-d.h/2)-12,d.w*k,d.h*k*tilt+12,d.team?'#ed3859':'#0785ff')
   if(s.mode===2)oval(s.ball.x,s.ball.z,.42,'#fc0')
 }
 if(s.mode===18)for(const q of s.vaults){const col=q.team?'#ff5664':'#52e1ff';if(!renderer){rect(X(q.x)-k*1.4,Z(q.z)-k*1.4,k*2.8,k*2.1,s.t-(q.lastHit??-10)<.32?'#ff202b':col);label('▣',X(q.x),Z(q.z),24,'#ffe36b');}rect(X(q.x)-55,Z(q.z)-k*2.4,110,9,'#10204a');if(q.hp>0)rect(X(q.x)-54,Z(q.z)-k*2.4+1,108*q.hp/q.max,7,col);label(Math.ceil(q.hp).toLocaleString('pt-BR')+' PV',X(q.x),Z(q.z)-k*2.4-13,15,col);}

 for(const q of s.boxes||[])if(!q.dead&&inView(q)){if(!renderer)rect(X(q.x)-k*.5,Z(q.z)-k*.5,k,k,'#b78035');label('RVM '+Math.ceil(q.hp),X(q.x),Z(q.z)-k*.8,12,'#ffdc75')}for(const q of s.cubes||[])if(inView(q)){if(!renderer)oval(q.x,q.z,.5,'#aaff44');label('◆ '+q.n,X(q.x),Z(q.z)-k*.65,14,'#aaff44')}
 if(overview)return
 if(s.mode===2){
   label(me.team?'← ATAQUE':'DEFESA',X(-31.45),Z(-4.15),14,'#96dcff')
   label(me.team?'DEFESA':'ATAQUE →',X(31.45),Z(-4.15),14,'#ffb1af')
 }
 juiceFloor(s,c,X,Z,k)
 expansionHUD(s,me,c,X,Z,k,label,rect,w,H)
 if(A.survival(s.mode)&&s.mode!==15){
   c.fillStyle='#97094d66';c.beginPath();c.rect(0,0,w,H);c.ellipse(X(0),Z(0),k*s.radius,k*s.radius*tilt,0,0,Math.PI*2);c.fill('evenodd')
 }
 function targetRing(q,r,col,ratio=1){
   c.beginPath();c.ellipse(X(q.x),Z(q.z),k*r,k*r*tilt,0,-Math.PI/2,Math.PI*2*ratio-Math.PI/2)
   c.strokeStyle=col;c.lineWidth=3;c.stroke()
 }
 const blue='#52e1ff',red='#ff5664',gold='#ffdf36'
 function mark(q,r,col,name){
   oval(q.x,q.z,r,col+'38')
   targetRing(q,r,'#10234788');targetRing(q,r-.08,col)
   if(name)label(name,X(q.x),Z(q.z)-k*r*tilt-10,14,col)
 }
 if(s.fragment&&!s.fragment.found)mark(s.fragment,1,'#60ffdd','◆ MEMÓRIA')
 if(s.warning)mark(s.warning,s.warning.r,'#ff3040','⚠ '+Math.max(0,s.warning.at-s.t).toFixed(1)+'s')
 if(s.mode===0){
   s.bases.forEach((q,i)=>mark(q,2.25,i?red:blue,i===me.team?'✉ COLETAR':'✉'))
   mark(s.target,1.85,gold,'ENTREGAR')
 }
 if(s.mode===2&&s.ball.owner===me.id){
   const mate=A.passTarget(s,me,u.a)
   if(mate)targetRing(mate,1.12,'#6aff81')
 }
 if(s.mode===4&&!renderer)for(const q of s.tiles)mark(q,1.38,q.owner<0?'#fffce5':q.owner?red:blue)
 if(s.doors.length)for(const d of s.doors){
   if(!d.center)continue
   const y=Z(d.z)-1.52*k
   rect(X(d.x)-19,y,38,6,'#122247')
   rect(X(d.x)-18,y+1,36*d.life/d.duration,4,'#ffdf36')
 }
 if(s.mode===5)s.pair.forEach((q,i)=>{
   mark(q,2.15,gold,'⚡ '+(i?'B':'A'))
   s.hold.forEach((v,j)=>{if(v)targetRing(q,2.3+j*.13,j?red:blue,v/2)})
 })
 if(s.mode===6)mark(s.target,3.75,gold,'☀ '+Math.ceil(s.nextPulse-s.t)+' s')
 if(s.mode===9){
   mark(s.target,1.15,s.droneWait?'#ced7ed':gold,'DRONE')
   label('◉',X(s.target.x),Z(s.target.z),26,gold)
 }
 for(const q of A.maps[s.map].features||[]){
   if(q.type===5){targetRing(q,.81,'#eaacff');targetRing(q,.57,'#7cfbff',s.t%1)}
   if(!renderer||q.type===4)label(tileGlyph[q.type],X(q.x),Z(q.z),19)
 }
 for(const q of s.storms){
   if(q.superKind){mark(q,q.r,q.color,({foster:'FOGO',snFirewall:'FOGO',snMudPool:'LAMA',snLava:'LAVA',snHole:'BURACO NEGRO'}[q.superKind]||'RELÉ'));targetRing(q,q.r,q.color,Math.max(0,q.life/q.duration));continue;}
   if(q.valPool){mark(q,q.r,q.color,q.valPhase===1?"VÓRTICE":"MARÉ");targetRing(q,q.r,q.color,1-q.life/8);continue;}
   if(q.numeral===7){mark(q,q.r,q.color,"7");targetRing(q,q.r,q.color,1-q.life/q.duration);continue;}
   if(q.foster){mark(q,q.r,q.color,"INCÊNDIO");for(const p of q.trail)oval(p.x,p.z,1.1,q.color+"66");continue;}
   if(q.astral){const c=A.astralColors[q.skin]||A.astralColors[0];mark(q,q.r,c,'COLAPSO');targetRing(q,q.r,c,1-q.life/3);continue;}
   mark(q,q.r,'#74eaff','⚡')
   for(let i=0;i<3;i++)label('ϟ',X(q.x+2*Math.sin(s.t*6+i*2)),Z(q.z+2*Math.cos(s.t*6+i*2)),28,'#c8faff')
 }
 for(const d of s.drops){
   const owner=s.players.find(p=>p.id===d.owner)
   const col=owner.team===me.team?'#00eaff':'#ff2934'
   if(d.superKind){
     const f=A.clamp(1-d.life/d.duration,0,1),labels={brasa:'ERUPÇÃO',foster:'FOGO',zapp:'RELÉ',dc:d.phase?'EXPLOSÃO':'ATRAÇÃO',cd:'INTERFERÊNCIA',snSword:'ESPADA',snLightning:'RAIO',snFirewall:'FOGO',snStone:'PEDRA',snAcid:'ÁCIDO',snMeteor:'METEORO',snWall:'PAREDE',snTree:'ÁRVORE',snMoonShard:'FRAGMENTO',snStar:'ESTRELA',snCrash:'PANE',snMagnet:'ÍMÃ',snMudPool:'LAMA',snLava:'LAVA',snPotion:'CURA'};
     oval(d.x,d.z,d.r,col+'44');targetRing(d,d.r,col);targetRing(d,d.r,'#fff3ad',f);label(labels[d.superKind],X(d.x),Z(d.z),12,col);
     if(!renderer&&['cd','zapp','dc'].includes(d.superKind)&&!d.phase)oval(d.fromX+(d.x-d.fromX)*f,d.fromZ+(d.z-d.fromZ)*f,.4,d.color);
     continue;
   }
   oval(d.x,d.z,d.r,col+'44');targetRing(d,d.r,col,1-d.life/(d.egg?.32:(d.duration||.62)))
   if(!renderer)label(d.numeral?String(d.numeral):d.egg?'●':'✎',X(d.fromX+(d.x-d.fromX)*Math.min(1,(.62-d.life)/.41)),Z(d.z)-k*4*Math.sin(d.life/.62*Math.PI),36,'#ffcc00')
 }
 for(const p of s.players)if(p.down>0&&p.team===me.team){
   oval(p.x,p.z,1.75,'#16fb9742');targetRing(p,1.75,'#34ff88',p.revive/2)
   label('✚ '+Math.ceil(p.down),X(p.x),Z(p.z),16,'#74ffb5')
 }
 for(const q of s.clones)if(q.cannon&&q.life>0){label("CANHÃO • "+Math.ceil(q.hp),X(q.x),Z(q.z)-k*1.7,12,"#ffcf63");}
 // Retratos originais com profundidade pela posição na arena.
 for(const p of s.players.filter(v=>!v.dead&&!v.bag&&(overview||!A.large(s.mode)||inView(v))&&(room?.watch||A.canSee(me,v))&&crossover56(v,s)).sort((a,b)=>a.z-b.z)){
   const img=crossover56(p,s),size=k*(p.boss?3:p.ultra?2.85:2.5)
   const w=size*img.naturalWidth/img.naturalHeight,air=p.snFlightUntil>s.t?1.55:0
   const step=p.walk?.09*Math.abs(Math.sin(motion.time*10)):0
   const swing=Math.sin(Math.PI*A.clamp((p.casting||0)/.48,0,1))
   c.save();c.translate(X(p.x)+Math.cos(p.angle)*swing*k*.23,Z(p.z)-k*(air+step-.12))
   if((p.hidden&&p.team===me.team&&!overview)||p.snGhostUntil>s.t)c.globalAlpha=.48
   if(p.flash>.1)c.globalAlpha*=.72
   c.drawImage(img,-w/2,-size,w,size)
   c.restore()
   oval(p.x+Math.cos(p.angle)*.94,p.z+Math.sin(p.angle)*.94,.1,team(p))
 }
 drawGuide(s,me,u,c,X,Z,k)
 for(let p of s.players)if((overview||!A.large(s.mode)||inView(p))&&!p.dead&&!p.bag&&(A.canSee(me,p)||room?.watch)){
   if(Z(p.z)<-1.2*k)continue
   const x=X(p.x),y=Math.max(32,Z(p.z)-k*(p.flight||p.snFlightUntil>s.t?4.2:p.boss?2.54:A.heroes[p.hero].origin?2.65:p.hero>=6?1.81:1.52)),l=Math.max(50,k*1.68)
   if(p.cast54&&s.t>=p.cast54.at&&s.t-p.cast54.at<.65){
     const f=(s.t-p.cast54.at)/.65,b=p.cast54.boost,col=b?'#ff8df9':A.heroes[p.cast54.id]?.superColor||'#ffc850'
     c.save();c.globalAlpha=1-f*f;c.lineWidth=3;c.strokeStyle=col
     const radius=k*(.55+f*(b?2.6:1.75))
     c.beginPath();c.ellipse(x,Z(p.z),radius,radius*tilt,0,0,Math.PI*2);c.stroke()
     if(p.id===me.id)label((b?'★ ':'')+A.heroes[p.cast54.id]?.superName,x,y-26-f*16,16,col)
     c.restore()
   }
   if(p.mood)for(let j=0;j<4;j++){
     const a=s.t*4+j*1.57
     label('✦',x+27*Math.cos(a),y-16+18*Math.sin(a),9,'#ffce42')
   }
   if(p.stun)targetRing(p,1.05,'#92faff')
   if(p.cubes)label("◆ "+p.cubes,x,y-32,14,"#aaff44");
   const txt=(p.hidden?'◌ ':'')+p.name+(p.carrying?'  ✉' :s.ball.owner===p.id?'  ⚽':'')
   label(p.mood?(A.emotes[p.emote]||'★'):txt,x,y-11-(p.mood?12*Math.abs(Math.sin(p.mood*10)):0),p.mood?30+6*Math.sin(p.mood*10):Math.min(16,k*.41),p.id===me.id?'#baff65':'#fff')
   rect(x-l/2-2,y-2,l+4,10,'#112042');rect(x-l/2,y,l*p.hp/p.max,6,team(p))
   if(p.id===me.id&&s.ball.owner!==p.id&&!p.flight&&!room?.watch){
     const slots=p.hero===26?1:3,slot=(l-2*(slots-1))/slots
     for(let j=0;j<slots;j++){
       const sx=x-l/2+j*(slot+2),f=j<p.fix?1:j===p.fix?p.reload:0
       rect(sx-1,y+7,slot+2,5,'#09163b')
       if(f>0)rect(sx,y+8,slot*f,3,f===1?'#ffd64a':'#6ce9ff')
     }
   }
   if(s.players.some(v=>v.hero===22&&v.remoteTarget===p.id&&v.remoteDeath===p.deaths&&!v.dead)){targetRing(p,1.1,'#ff456a');label('◉ MARCADO',x,y+29,13,'#ff456a');}
   if(p.hero===22&&p.remoteTarget!=null)label('DETONAR',x,y+44,12,'#ffcf63');
   if(p.shield>0||p.flight)label('⬡',x+l/2+8,y,14,'#95faff')
   if(p.poison>0||p.burn>0||p.slow>0||p.guard>0){
     const effect=p.poison?'Veneno':p.burn?(p.snBlackFire?'Fogo negro '+Math.ceil(p.burn)+'s':'Fogo'):p.guard?'Armadura':'Lento'
     label(effect,x,y+19,13,p.poison?'#e18aff':p.slow?'#95faff':'#ffd06e')
   }
   if(p.snForm!=null&&(p.hero===51||p.snFormUntil>s.t))label('FORMA: '+A.heroes[p.snForm].name,x,y+33,12,'#d9b5ff');
   if(p.snGhostUntil>s.t||p.snFlightUntil>s.t||p.snAbsorbUntil>s.t&&p.snAbsorbHits||p.snAbsorbBubbleUntil>s.t||p.snRepelUntil>s.t)targetRing(p,1.2,'#a9f0ff');
   if(p.flash)label('✦',x,y+22,29,'#ffea49')
 }
 if(me.snBlindUntil>s.t){const fog=c.createRadialGradient(w/2,H/2,50,w/2,H/2,Math.max(w,H)*.55);fog.addColorStop(0,'#15102000');fog.addColorStop(1,'#151020ee');c.fillStyle=fog;c.fillRect(0,0,w,H);}
 const mode=A.mode(s.mode,s.day)
 const time=Math.ceil(s.left)
 const clock=Math.floor(time/60)+':'+String(time%60).padStart(2,'0')
 let title=mode.name.toUpperCase(),score=s.mode===18?s.vaults.map(q=>Math.ceil(q.hp/q.max*100)+'%'):s.score.map(Math.floor)
 if(s.series)title+='   •   MD3 '+s.series.score.join(' × ')
 if(s.mode===7||s.mode===8)title+=' • '+new Set(s.players.filter(p=>!p.dead).map(p=>p.team)).size+' equipes'
 if(s.mode===1||s.mode===15||s.mode===16)title+='   •   '+s.players.filter(p=>!p.dead).length+' vivos'
 if(s.mode===16)title+='   •   SAFE '+Math.ceil(s.radius)+' m'
 if(s.mode===3)title+='  •  RODADA '+s.round
 else if(s.mode===17)title+=' • FÚRIA '+s.wave+' • '+Math.floor(s.t)+'s • +'+s.robotTrophies+' 🏆'
 else if(s.mode===12)title+='  •  ONDA '+s.wave+' / 20'
 else if(s.mode===11)title+=' • '+s.score[0]+'% PV'
 else if(s.mode===18)title+=' • PROTEJA SEU COFRE'
 else if(s.mode!==2&&!A.survival(s.mode))title+='  •  META '+(s.meta||mode.goal)
 const info=s.practice?'TREINO  •  ESC para sair':title+(s.mode===2?'    '+(s.penalties?'PÊNALTIS':s.footballPhase==='golden'?'GOL DE OURO '+clock:clock):'')
 rect(w/2-(A.survival(s.mode)?234:192),9,A.survival(s.mode)?468:384,39,'#0b193cdc');label(info,w/2,29,Math.min(17,600/info.length))
 if(!A.survival(s.mode)&&!s.practice)for(let i of [0,1]){
   const x=w/2+(i?222:-222)
   rect(x-26,9,52,39,i?'#ed3859':'#0785ff');label(score[i],x,30,24)
 }
 let msg=s.t<4&&!s.practice?(s.story!=null?'Fase '+(s.story+1)+' • '+A.story[s.story][0]:mode.info):''
 if(Math.max(...s.hold)>0)msg=(s.hold[me.team]?'Aliados':'Rivais')+' fecham o circuito em '+(2-Math.max(...s.hold)).toFixed(1)+' s'
 if(s.goalTime&&s.t-s.goalTime<2)msg=s.lastGoal===me.team?'GOL DA SUA EQUIPE!':'Gol dos rivais'
 if(s.mode===4&&s.t>4)msg='Próxima contagem em '+Math.ceil(s.tileTime-s.t)+' s'
 if(s.mode===17)msg=s.robotWarning?'⚠ MÍSSIL: SAIA DA ÁREA!':'Mega Robô: '+Math.ceil(s.players[5].hp/s.players[5].max*100)+'% • Próxima fúria em '+Math.max(0,Math.ceil(s.robotNext-s.t))+'s • Próximo troféu em '+(10-Math.floor(s.t)%10)+'s';
 if(me.hero===24&&!me.dead){const n=s.clones.filter(q=>q.terminal&&q.owner===me.id&&q.life>0).length;msg='CD • '+n+'/3 terminais • Lançamento: 0,8 s • Conexão: 7 m • Super '+(7-me.ult)+'/7';}
 if(me.flight)msg='REVOADA  •  Imune por '+me.flight.toFixed(1)+' s  •  '+me.eggs+' / 14 ovos'
 if(s.penalties)msg='PÊNALTIS '+s.penalties.score.join(' x ')+' • '+(s.penalties.result|| (s.penalties.shooter===me.id?'Segure para carregar, mire e solte • '+Math.round((s.penalties.power||0)*100)+'%':s.penalties.keeper===me.id?'DEFENDA: W/S para mover, SHIFT para ampliar defesa':'Aguarde a cobrança'));
 else if(s.ball.owner===me.id)msg='Com a bola   •   Esquerdo para chutar   •   Direito ou '+settings.keys.pass+' para tocar'
 if(me.dead&&s.mode===17)msg='Eliminado • aguarde sua equipe';
 else if(me.dead)msg=me.down>0?'Aguarde um aliado • '+Math.ceil(me.down)+' s':A.survival(s.mode)?'Eliminado • Assistindo à partida':'Voltando em '+Math.ceil(me.dead)
 if(s.mode===3&&!s.practice){
   if(me.dead)msg='Eliminado • Aguarde a próxima rodada'
   if(s.breakTime>0)msg=(s.roundWinner===-1?'Empate • Repetindo rodada':s.roundWinner===me.team?'Rodada vencida!':'Rodada perdida')+'  •  '+Math.ceil(s.breakTime)+' s'
 }
 if(me.stun)msg='Preso na bolha • '+me.stun.toFixed(1)+' s'
 if(me.bag)msg='Engolido • '+me.bag.toFixed(1)+' s'
 if(room?.bench)msg='ASSISTINDO • '+me.name+' • Torneio'
 if(room?.watch)msg='ASSISTINDO • '+me.name+' • Tab troca o jogador'
 if(s.mode===16){
   msg=ruinStatus(s,me,msg,c,w,H)
   const ko=s.lastKO
   if(ko&&s.t-ko.t<3.2){
     const target=cleanName(s.players[ko.id].name),killer=s.players[ko.by]
     const text=killer?cleanName(killer.name)+' eliminou '+target:target+' caiu na névoa'
     const width=Math.min(296,w*.28),top=w<1100?90:14
     rect(12,top,width,31,'#0d1833df')
     label(text,12+width/2,top+16,Math.min(14,w/84,width*1.48/text.length),ko.by===myId?'#8affac':'#fff')
   }
 }
 if(msg)label(msg,w/2,68,Math.min(17,w/54),'#ffed7f')
 drawFeedback(s,me,c,X,Z,k,label)
 const size=Math.min(17,w/66)
 rect(10,H-86,194,29,'#101e42e8')
 label(settings.keys.gear+'  •  '+A.gear56[me.hero][0]+(me.gear?'  '+me.gear.toFixed(1)+'s':'  ✓'),107,H-71,14,'#8bffdd')
 rect(w-252,H-86,242,29,'#18143ce8')
 rect(w-249,H-83,236*(me.ultra?me.ultra/7:me.charge/100),23,me.ultra?'#f951ba':'#933fb4')
 label(settings.keys.ultra+'  •  ULTRAFIX   '+(me.ultra?me.ultra.toFixed(1)+'s':Math.floor(me.charge)+'%'),w-131,H-71,14,'#fff2a9')
 rect(10,H-51,255,41,'#101e42ec');label('♥  '+Math.ceil(me.hp)+' / '+me.max+'     •     '+me.kills+' abates',137,H-30,size,'#a6ff7f')
 const wide=Math.min(294,w*.32),left=w/2-wide/2
 rect(left,H-56,wide,48,'#101e42ec')
 label('FIX',left+wide*.1,H-23,size*.93,'#ffdf67')
 for(let i=0;i<(me.hero===26?1:3);i++){
   const x=left+wide*(.19+i*.26),fill=i<me.fix?1:i===me.fix?me.reload:0
   rect(x,H-29,wide*(me.hero===26?.76:.24),13,'#040f2d')
   if(fill>0){rect(x,H-29,wide*(me.hero===26?.76:.24)*fill,13,fill===1?'#ffc233':'#53b8ff');rect(x,H-29,wide*(me.hero===26?.76:.24)*fill,4,'#fff8')}
 }
 if(s.ball.owner===me.id)label('CHUTE   •   PASSE',w/2,H-42,size*.8,'#ffd748')
 else if(me.hero===28)label('PRÓXIMO PODER: '+A.snPower(me).name,w/2,H-42,size*.84,A.snPower(me).color)
 else if(me.hero===51)label(settings.keys.form+' • SORTEAR FORMA: '+(me.snForm!=null?A.heroes[me.snForm].name:'ALEATÓRIA'),w/2,H-42,size*.84,'#ffaccc')
 else if(me.hero===30&&me.snAbsorbReady)label('COMBO ABSORVIDO: PRONTO',w/2,H-42,size*.84,'#ff8da6')
 else if(A.forms[me.hero])label(settings.keys.form+'  •  '+A.form(me).name+'   ›   '+A.forms[me.hero][(me.form+1)%A.forms[me.hero].length].name,w/2,H-42,size*.85,A.form(me).color)
 else label('Mouse • Ataque    '+settings.keys.mood+' • Emote    Ⅱ • Menu',w/2,H-42,size*.77)
 rect(w-271,H-51,261,41,me.armed?'#692996':me.ult?'#101e42ec':'#a25800')
 if(!s.noSuper)rect(w-265,H-17,249*(7-me.ult)/7,3,me.armed?'#fa9bff':'#ffd049')
 radar(s,me,c,w)
 label(s.noSuper?'SUPER DESATIVADO':s.ball.owner===me.id?'COM A BOLA':'⚡ '+settings.keys.special+'  •  '+(me.ult?'SUPER  '+(7-me.ult)+' / 7':A.heroes[me.stolen??me.hero].superName),w-140,H-30,size,'#ffef54')
 if(s.goalPause>0){
   const time=3.6-s.goalPause,celebrate=s.goalPause>2.45,ready=s.goalPause<=.8,col=s.lastGoal===0?'#39cfff':'#ff526b';
   const fade=Math.min(1,time/.18,s.goalPause/.18),wide=Math.min(w*.85,490),y=H*.27;
   c.save();c.globalAlpha=fade;c.translate(w/2,y);const pop=celebrate?1+.12*Math.sin(Math.min(1,time/.45)*Math.PI):1;c.scale(pop,pop);
   const g=c.createLinearGradient(-wide/2,0,wide/2,0);g.addColorStop(0,'#101a38');g.addColorStop(.5,'#263960');g.addColorStop(1,'#101a38');
   rect(-wide/2,-57,wide,114,g);rect(-wide/2,-57,wide,5,col);rect(-wide/2,52,wide*Math.max(0,s.goalPause/3.6),5,col);
   label(celebrate?'GOOOOL!':ready?'VAMOS JOGAR!':'VOLTANDO AO CAMPO',0,-21,celebrate?Math.min(48,wide/8):Math.min(27,wide/12),celebrate?'#ffe36b':'#ffffff');
   label(s.score[0]+'   ×   '+s.score[1],0,20,30,'#ffffff');
   if(celebrate){for(let i=0;i<32;i++){const a=i*2.399,dist=45+time*150;c.fillStyle=i%2?col:'#ffe36b';c.save();c.translate(Math.cos(a)*dist,Math.sin(a)*dist*.48);c.rotate(a+time*4);c.fillRect(-3,-3,6,10);c.restore();}}
   c.restore();
 }

}

const castImages56=new Map()
function crossover56(p,s){
 if(p.skin||settings.models56||!A.heroes[p.hero]?.origin||p.snFormUntil>s.t||p.hero===51&&Number.isInteger(p.snForm))return
 let img=castImages56.get(p.hero)
 if(!img){
   img=new Image();img.decoding='async';img.src='assets/convidados/'+A.snImages[p.hero-27]+'.png'
   castImages56.set(p.hero,img)
 }
 return img.complete&&img.naturalWidth?img:null
}
