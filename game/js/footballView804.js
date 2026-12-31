'use strict';
// Visual layer for Futebol Definitivo • mode 25. Reads authoritative match
// state only. Pitch dimensions are regulation metres. No simulation writes.
const footballView804=(()=>{
 const MODE=25,MODE_NAME='Futebol 11 contra 11',BLUE='#47bdff',RED='#ff5573',GOLD='#ffd879';
 const is=s=>(typeof s==='number'?s:s?.mode)===MODE;
 const teamColor=t=>t===0?BLUE:RED;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t;
 const finite=n=>Number.isFinite(n);
 function markings(c,W,H,w,h){
  const X=x=>(x+W)/(2*W)*w,Y=z=>(z+H)/(2*H)*h;
  const sx=w/(2*W),sy=h/(2*H);
  c.save();c.strokeStyle='#f6fff3';c.fillStyle='#f6fff3';c.lineWidth=Math.max(1.2,Math.min(sx,sy)*.145);c.lineCap='round';c.lineJoin='round';
  const path=pts=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(X(p[0]),Y(p[1])):c.moveTo(X(p[0]),Y(p[1])));c.stroke()};
  const arc=(x,z,r,a,b)=>{c.beginPath();c.ellipse(X(x),Y(z),r*sx,r*sy,0,a,b);c.stroke()};
  const spot=(x,z,r=.18)=>{c.beginPath();c.ellipse(X(x),Y(z),r*sx,r*sy,0,0,Math.PI*2);c.fill()};
  path([[-W,-H],[W,-H],[W,H],[-W,H],[-W,-H]]);
  path([[0,-H],[0,H]]);arc(0,0,9.15,0,Math.PI*2);spot(0,0,.22);
  for(const side of [-1,1]){
   const g=side*W,box=side*(W-16.5),small=side*(W-5.5),pen=side*(W-11);
   path([[g,-20.16],[box,-20.16],[box,20.16],[g,20.16]]);
   path([[g,-9.16],[small,-9.16],[small,9.16],[g,9.16]]);
   spot(pen,0,.20);
   const a=Math.acos(5.5/9.15);
   arc(pen,0,9.15,side>0?Math.PI-a:-a,side>0?Math.PI+a:a);
   for(const z of [-H,H]){
    // Precisely one quarter of the corner arc lies inside the playing area.
    const start=side>0?(z>0?Math.PI:Math.PI/2):(z>0?Math.PI*1.5:0);
    arc(g,z,1,start,start+Math.PI/2);
   }
  }
  c.restore();
 }
 function paint(c,s,w=c.canvas?.width||1400,h=c.canvas?.height||800){
  c.save();c.fillStyle='#3eaf51';c.fillRect(0,0,w,h);
  // Broad vivid mown green bands; slight fine grass fibers, no noisy texture.
  for(let j=0;j<14;j++){const x=j*w/14;c.fillStyle=j%2?'#36a64b':'#4fba5a';c.fillRect(x,0,w/14+1,h);}
  let seed=804103;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  c.globalAlpha=.13;
  for(let j=0;j<820;j++){const x=rand()*w,y=rand()*h;c.fillStyle=j%2?'#e3ffd6':'#197734';c.fillRect(x,y,Math.max(.6,w/1000),Math.max(.6,h/850)*(1+rand()*2));}
  c.globalAlpha=1;markings(c,s.W,s.H,w,h);c.restore();
 }
 // Continuous rebound boards outside the playing surface. The inside faces
 // coincide precisely with the authoritative field boundary; the goalmouths
 // remain open to their regulation post centres. No interior colliders.
 function reboundBoards(s,box){
  const W=s.W,H=s.H,Z=A.footballGoal804.halfWidth,thickness=.27,height=.94;
  const panel=(x,z,w,d)=>{
   box('#1b564d',x,height/2,z,w,height,d);
   box('#98dcbc',x,height-.055,z,w,.11,d);
  };
  for(const side of [-1,1]){
   panel(0,side*(H+thickness/2),2*W+2*thickness,thickness);
   for(const end of [-1,1]){
    panel(side*(W+thickness/2),end*(H+Z)/2,thickness,H-Z);
   }
  }
 }
 function goals(sc,s,box,boards=false){
  if(boards)reboundBoards(s,box);
  const W=s.W,Z=A.footballGoal804.halfWidth,Y=A.footballGoal804.height,depth=2.35;
  for(const side of [-1,1]){
   const x=side*W,back=x+side*depth;
   for(const z of [-Z,Z]){
    box('#f7fff6',x,Y/2,z,.18,Y,.18);
    box('#e3f2f1',x+side*depth/2,.075,z,depth,.15,.14);
    box('#eef7f2',back,Y/2,z,.105,Y,.105);
   }
   box('#f7fff6',x,Y,0,.18,.18,2*Z+.14);
   box('#edf7f3',back,Y,0,.11,.11,2*Z);
   box('#e4f1ee',back,.075,0,.11,.12,2*Z);
   // A complete goal cage (top, back and side net panels) in one draw call.
   const positions=[],seg=(a,b)=>positions.push(...a,...b);
   for(let j=0;j<=20;j++){const z=lerp(-Z,Z,j/20);seg([back,.08,z],[back,Y,z]);seg([x,Y,z],[back,Y,z]);}
   for(let j=0;j<=7;j++){const y=lerp(.08,Y,j/7);seg([back,y,-Z],[back,y,Z]);for(const z of [-Z,Z])seg([x,y,z],[back,y,z]);}
   for(let j=0;j<=7;j++){const q=lerp(x,back,j/7);seg([q,Y,-Z],[q,Y,Z]);for(const z of [-Z,Z])seg([q,.08,z],[q,Y,z]);}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
   const mat=materials.footballNet804??=new T.LineBasicMaterial({color:'#e8fff0',transparent:true,opacity:.56,depthWrite:false});
   const net=new T.LineSegments(g,mat);net.name='football804-goal-net';net.userData.owned88=true;sc.add(net);
  }
 }
 let ballMaterial=null;
 function ball(sc,s,dt,replay){
  if(!s.ball)return;
  let o=sc.userData.footballBall804;
  if(!o){
   if(!ballMaterial){
    const tex=document.createElement('canvas');tex.width=512;tex.height=256;const c=tex.getContext('2d');
    c.fillStyle='#fffdf3';c.fillRect(0,0,512,256);
    const poly=(x,y,r,n,fill)=>{c.beginPath();for(let i=0;i<n;i++){const t=-Math.PI/2+i*Math.PI*2/n;(i?c.lineTo(x+Math.cos(t)*r,y+Math.sin(t)*r):c.moveTo(x+Math.cos(t)*r,y+Math.sin(t)*r));}c.closePath();c.strokeStyle='#58606a';c.lineWidth=1.4;c.stroke();if(fill){c.fillStyle='#171b23';c.fill();}};
    // Graphic leather panels; seams and black pentagons form a distinct
    // traditional football rather than the explosive mode's orange sphere.
    for(let row=0;row<4;row++)for(let col=-1;col<8;col++){const x=col*85.4+(row%2?42.7:0),y=32+row*64;poly(x,y,28,6,false);if((row+col)%2===0)poly(x+12,y-7,14,5,true);}
    const map=new T.CanvasTexture(tex);map.colorSpace=T.SRGBColorSpace;
    ballMaterial=new T.MeshStandardMaterial({map,roughness:.62,color:'#ffffff'});ballMaterial.userData.shared62=true;
   }
   const mesh=new T.Mesh(new T.SphereGeometry(.51,20,14),ballMaterial);mesh.userData.owned88=true;mesh.name='football804-ball';
   const shadow=new T.Mesh(new T.CircleGeometry(.47,20),materials.footballShadow804??=new T.MeshBasicMaterial({color:'#173822',transparent:true,opacity:.43,depthWrite:false}));shadow.rotation.x=-Math.PI/2;shadow.userData.owned88=true;
   sc.add(mesh,shadow);o=sc.userData.footballBall804={mesh,shadow,rx:0,rz:0};
  }
  const owner=!replay&&s.players.find(p=>p.id===s.ball.owner),b=owner?{x:owner.x,z:owner.z,vx:owner.vx||0,vz:owner.vz||0}:s.ball;
  if(owner)A.move(s,b,Math.cos(owner.angle)*1.02,Math.sin(owner.angle)*1.02,.26);
  const vx=b.vx||0,vz=b.vz||0;
  o.rx+=vz*dt*1.9;o.rz-=vx*dt*1.9;
  const height=owner?.56+.10*Math.abs(Math.sin(motion.time*9)):Math.max(.51,b.y||.51);
  o.mesh.position.set(b.x,height,b.z);o.mesh.rotation.set(o.rx,0,o.rz);
  o.shadow.position.set(b.x,.04,b.z);
 }
 function fallback(c,s,X,Z,k){
  const sx=k,sy=k*tilt,w=2*s.W*sx,h=2*s.H*sy;
  c.save();c.translate(X(-s.W),Z(-s.H));paint(c,s,w,h);c.restore();
  const W=s.W,H=s.H,mouth=A.footballGoal804.halfWidth;
  c.save();c.lineCap='butt';
  for(const side of [-1,1]){
   c.strokeStyle='#f4fff2';c.lineWidth=2;c.strokeRect(X(side*W)-3,Z(-mouth),6,mouth*2*sy);
  }
  c.restore();
 }
 const periods=['','1º TEMPO','2º TEMPO','1º T. EXTRA','2º T. EXTRA'];
 function title(s){const d=s.defFootball804||{};return MODE_NAME.toUpperCase()+' • '+(periods[d.period]||periods[1]);}
 const names={kickoff:'SAÍDA DE BOLA','kick-off':'SAÍDA DE BOLA',offside:'IMPEDIMENTO',corner:'ESCANTEIO','cornerKick':'ESCANTEIO',goalKick:'TIRO DE META','goal-kick':'TIRO DE META',throwIn:'LATERAL','throw-in':'LATERAL',freeKick:'FALTA • TIRO LIVRE','free-kick':'FALTA • TIRO LIVRE',penalty:'PÊNALTI',penalties:'PÊNALTIS',foul:'FALTA',indirect:'TIRO LIVRE INDIRETO',direct:'TIRO LIVRE DIRETO'};
 const teamName=t=>t===0?'AZUL':'VERMELHO';
 function message(s,me,hint,defaultText=''){
  const d=s.defFootball804||{},r=d.restart;
  if(s.penalties)return s.penalties.single804?'PÊNALTI NA PARTIDA • COBRANÇA ÚNICA':'DISPUTA DE PÊNALTIS • 5 COBRANÇAS + ALTERNADAS';
  if(d.phase==='interval'){
   const sec=finite(d.until)&&finite(s.t)?Math.max(0,Math.ceil(d.until-s.t)):null;
   const next=d.period===2?'INTERVALO • TROCA DE LADO':d.period===3?'PRORROGAÇÃO • 2 × 2:30':d.period===4?'INTERVALO DA PRORROGAÇÃO':'INTERVALO';
   return next+(sec!==null?' • '+sec+' s':'');
  }
  if(d.phase==='restart'&&r){
   const name=names[r.type]||String(r.type||'REPOSIÇÃO').replace(/_/g,' ').toUpperCase();
   const time=finite(r.until)&&finite(s.t)?Math.max(0,Math.ceil(r.until-s.t)):null;
   return name+' • '+teamName(r.team)+(r.taker===me.id?' • SUA COBRANÇA':'')+(time!==null?' • '+time+' s':'');
  }
  if(d.phase==='replay'&&d.replay&&s.t<d.replay.startedAt)return 'GOOOOL! '+teamName(d.replay.team)+'  '+s.score[0]+' × '+s.score[1];
  if(d.phase==='replay')return 'REPLAY DO GOL • '+teamName(d.replay?.team);
  if(finite(d.noticeUntil)&&d.noticeUntil>s.t&&names[d.notice])return names[d.notice]+(d.setPiece?' • '+teamName(d.setPiece.team):'');
  if(d.keeperSave&&s.t-d.keeperSave.at<1.2)return 'DEFESA DO GOLEIRO • '+teamName(s.players.find(p=>p.id===d.keeperSave.id)?.team);
  if(s.ball?.owner===me.id)return 'BOLA COM VOCÊ • '+hint('aimAttack','ATAQUE')+' CHUTA • '+hint('quickAttack','PASSE')+' / '+hint('pass','PASSE')+' TOCA • SEGURE PARA CRUZAR ALTO';
  if(me.footballRole804==='GK')return 'GOLEIRO • PROTEJA A META E DISTRIBUA A BOLA';
  return defaultText||'11 × 11 • '+(periods[d.period]||periods[1])+' • '+(d.period>2?'2:30':'5:00')+' POR TEMPO';
 }
 function project(p,w,h,overview,replay=false,y=2.8){
  if(typeof renderer!=='undefined'&&renderer){
   if(!overview&&!replay&&typeof aerial671!=='undefined'&&!aerial671){const q=chase3.project(p.x,p.z,y);return q;}
   // Actual camera projection (also works for the side-on replay lens).
   const v=new T.Vector3(p.x,y,p.z).project(camera);
   return {x:(v.x+1)*w/2,y:(1-v.y)*h/2,off:v.z < -1||v.z>1};
  }
  return {x:w/2+(p.x-viewCenter.x)*floorScale,y:h/2+(p.z-viewCenter.z)*floorScale*tilt-y*floorScale*Math.sqrt(1-tilt*tilt)};
 }
 function visibleActor(p,me,overview,replay){
  if(overview||replay||p.id===me.id||typeof renderer==='undefined'||!renderer)return true;
  if(typeof aerial671!=='undefined'&&aerial671)return inView(p);
  // Skip invisible far meshes/pose updates on a GTX1050-class PC; every
  // player remains in authoritative state and on the full 22-player minimap.
  if(Math.hypot(p.x-me.x,p.z-me.z)<14)return true;
  const v=chase3.project(p.x,p.z,1.25);
  return v.x>=-145&&v.x<=innerWidth+145&&v.y>=-160&&v.y<=innerHeight+160;
 }
 function markers(c,s,me,w,h,overview=false,replay=false){
  const xs=s.players||[];c.save();c.textAlign='center';c.textBaseline='middle';c.font='800 10px Segoe UI,Arial';
  for(const p of xs){
   if(p.dead||p.bag||p.bench)continue;
   if(!overview&&!replay&&typeof renderer!=='undefined'&&renderer&&!aerial671&&view66.first()&&p.id===me.id)continue;
   const actor=typeof actors!=='undefined'?actors?.[p.id]:null;
   if(!overview&&!replay&&actor&&!actor.a.visible)continue;
   if(!overview&&!replay&&typeof A!=='undefined'&&!A.canSee(me,p)&&!room?.watch)continue;
   const keeper=(p.footballRole804==='GK'||(!p.footballRole804&&(p.id===20||p.id===21)));
   const y=(p.boss?3.5:2.72)+(typeof A?.lift==='function'?A.lift(s,p):0)+(p.flight?.8:0);
   const q=project(p,w,h,overview,replay,y),x=q.x,v=q.y;
   if(q.off||!finite(x)||!finite(v)||x<5||x>w-5||v<4||v>h-8)continue;
   const color=teamColor(p.team),carrier=s.ball?.owner===p.id;
   c.save();c.translate(x,v-7);
   if(p.bot){
     c.beginPath();c.arc(0,0,overview?3.5:5,0,Math.PI*2);c.fillStyle=color;c.fill();c.strokeStyle='#071826';c.lineWidth=1.6;c.stroke();
   }else{
     const name=String(p.name||'Jogador').slice(0,24);
     c.font='800 '+(overview?9:12)+'px Segoe UI,Arial';
     const width=Math.max(28,Math.min(w*.42,c.measureText(name).width+21));
     c.fillStyle='#091726ee';c.strokeStyle=color;c.lineWidth=1.5;c.beginPath();c.roundRect(-width/2,-11,width,19,5);c.fill();c.stroke();
     c.beginPath();c.arc(-width/2+8,-1,3.5,0,Math.PI*2);c.fillStyle=color;c.fill();
     c.fillStyle='#fff';c.textAlign='center';c.fillText(name,4,-1,width-16);
     if(carrier){c.beginPath();c.arc(width/2+4,-1,3,0,Math.PI*2);c.fillStyle=GOLD;c.fill();}
   }
   c.restore();
  }
  c.restore();
 }
 function radar(s,me,c,w){
  const h=innerHeight,mobile=w<700;const width=mobile?Math.min(140,w*.32):Math.min(242,w*.22);
  const height=width*s.H/s.W,margin=mobile?8:13,x=w-width-margin,y=mobile?74:12;
  c.save();c.fillStyle='#0c1b26eb';c.strokeStyle='#aef5be';c.lineWidth=1.2;
  c.beginPath();c.roundRect(x-4,y-4,width+8,height+8,8);c.fill();c.stroke();
  c.save();c.translate(x,y);c.beginPath();c.rect(0,0,width,height);c.clip();c.fillStyle='#237b41';c.fillRect(0,0,width,height);
  markings(c,s.W,s.H,width,height);const px=u=>(u+s.W)/(2*s.W)*width,py=v=>(v+s.H)/(2*s.H)*height;
  for(const p of s.players||[]){if(p.dead||p.bag||p.bench)continue;
   const keeper=(p.footballRole804==='GK'||(!p.footballRole804&&(p.id===20||p.id===21)));const r=p.id===me.id?3.5:keeper?3.1:2.3;
   c.beginPath();c.arc(px(p.x),py(p.z),r,0,Math.PI*2);c.fillStyle=teamColor(p.team);c.fill();c.strokeStyle=p.id===me.id?'white':keeper?GOLD:'#14202d';c.lineWidth=p.id===me.id?1.35:.75;c.stroke();
  }
  if(s.ball){c.beginPath();c.arc(px(s.ball.x),py(s.ball.z),3,0,Math.PI*2);c.fillStyle='#fff5a3';c.fill();c.strokeStyle='#29191f';c.stroke();}
  c.restore();c.restore();
 }
 // Actual snapshot interpolation only. No synthetic ball paths or new
 // players are produced. Unit metadata from the live match is kept by id.
 let replayKey=null,localStarted=0,replayActive=false;
 function reset(){replayKey=null;localStarted=0;replayActive=false;}
 function restoreLens(s,cam){if(!replayActive)return;replayActive=false;setArenaLens(false,s);cam.position.set(viewCenter.x,34,21+viewCenter.z);cam.lookAt(viewCenter.x,0,viewCenter.z);cam.updateProjectionMatrix();}
 function snapshot(s,now=performance.now()){
  const classic=s.mode===2,d=classic?{phase:s.goalPause>0?'replay':'play',replay:s.classicReplay911}:s.defFootball804,r=d?.replay,fs=r?.frames;
  if((!classic&&!is(s))||d?.phase!=='replay'||!Array.isArray(fs)||fs.length<2||finite(r.startedAt)&&s.t<r.startedAt||finite(r.until)&&s.t>=r.until)return null;
  const key=String(r.id??d.until??fs.at(-1).t);if(replayKey!==key){replayKey=key;localStarted=now;}
  const start=finite(r.startedAt)?r.startedAt:finite(d.until)?d.until-3.5:null,end=finite(r.until)?r.until:d.until;
  // Match clock is synchronized across clients; local time only covers legacy
  // captures which have no explicit start/end timestamps.
  const elapsed=start!==null&&finite(s.t)?Math.max(0,s.t-start):Math.max(0,(now-localStarted)/1000);
  const duration=start!==null&&finite(end)?Math.max(.1,end-start):3.5;
  const totalProgress=clamp(elapsed/duration,0,1),angleIndex=classic&&totalProgress>=.5?1:0,progress=classic?clamp(totalProgress*2-angleIndex,0,1):totalProgress,t0=fs[0].t,t1=fs.at(-1).t,t=lerp(t0,t1,progress);
  let ix=0;while(ix+1<fs.length&&fs[ix+1].t<t)ix++;
  const a=fs[ix],b=fs[Math.min(ix+1,fs.length-1)],u=b.t===a.t?0:clamp((t-a.t)/(b.t-a.t),0,1);
  const byId=new Map((b.players||[]).map(p=>[p.id,p])),actual=new Map((s.players||[]).map(p=>[p.id,p])),actors=[];
  for(const p of a.players||[]){const q=byId.get(p.id)||p,base=actual.get(p.id);if(!base)continue;
   const move={...base,...p,x:lerp(p.x,q.x,u),z:lerp(p.z,q.z,u)};
   if(finite(p.angle)&&finite(q.angle))move.angle=p.angle+Math.atan2(Math.sin(q.angle-p.angle),Math.cos(q.angle-p.angle))*u;
   actors.push(move);
  }
  const ball={...s.ball,...a.ball,owner:null,x:lerp(a.ball.x,b.ball.x,u),z:lerp(a.ball.z,b.ball.z,u),y:lerp(a.ball.y??.51,b.ball.y??.51,u),air803:true};
  const dt=Math.max(.016,b.t-a.t);ball.vx=(b.ball.x-a.ball.x)/dt;ball.vz=(b.ball.z-a.ball.z)/dt;
  const frame={...s,t,ball,players:actors,penalties:null,goalPause:0,shots:[],fx:[],storms:[],drops:[],clones:[],resets:[]};
  return {frame,progress,classic,angleIndex,shooter:r.shooter,side:Math.sign(r.side)||Math.sign(fs.at(-1).ball.x)||1,team:r.team};
 }
 function replayLens(s,data,cam,w,h){
  replayActive=true;const {frame,side,progress}=data,goal=side*s.W,ball=frame.ball;
  if(data.classic){
   const shot=frame.players.find(p=>p.id===data.shooter),x=lerp(ball.x,goal,.48),z=lerp(ball.z,0,.45),span=Math.max(17,Math.min(2*s.W+12,Math.abs(goal-ball.x)+16)),scale=Math.min(w/span,h/(span*.65));
   floorScale=scale;viewCenter.x=x;viewCenter.z=z;cam.right=w/(2*scale);cam.left=-cam.right;cam.top=h/(2*scale);cam.bottom=-cam.top;
   if(data.angleIndex===0)cam.position.set(goal-side*(span*.85),Math.max(7,span*.32),z+side*2);
   else cam.position.set((shot?.x??ball.x)-side*span*.55,Math.max(8,span*.36),(shot?.z??ball.z)+side*span*.64);
   cam.lookAt(x,1.05,z);cam.updateProjectionMatrix();return;
  }
  const x=lerp(ball.x,goal-side*3.3,.64),z=clamp(ball.z*.23,-3,3);
  const span=clamp(21+Math.abs(goal-ball.x)*.19,23,35),scale=Math.min(w/span,h/(span*.72));
  floorScale=scale;viewCenter.x=x;viewCenter.z=z;
  cam.right=w/(2*scale);cam.left=-cam.right;cam.top=h/(2*scale);cam.bottom=-cam.top;
  cam.position.set(goal-side*(17+Math.abs(ball.x-goal)*.14),9.7,z+(progress-.5)*2.5+15*side);
  cam.lookAt(x,1.18,z);cam.updateProjectionMatrix();
 }
 function replayHUD(s,data,me,keepField=false){
  const canvas=el('hud'),c=canvas.getContext('2d'),w=innerWidth,h=innerHeight,dpr=canvas.width/w;
  c.setTransform(dpr,0,0,dpr,0,0);if(!keepField){c.clearRect(0,0,w,h);markers(c,data.frame,me,w,h,false,true);}
  c.save();c.textAlign='center';c.textBaseline='middle';
  const width=Math.min(425,w*.83),x=w/2-width/2,y=14;
  c.fillStyle='#101c29ed';c.strokeStyle=GOLD;c.lineWidth=1.5;c.beginPath();c.roundRect(x,y,width,62,11);c.fill();c.stroke();
  c.fillStyle=GOLD;c.font='900 14px Segoe UI,Arial';c.fillText(data.classic?(data.angleIndex===0?'REPLAY 1/2 • DE FRENTE':'REPLAY 2/2 • ÂNGULO DIAGONAL'):'REPLAY REAL • CÂMERA DO GOL',w/2,y+17);
  c.fillStyle='#fff';c.font='900 22px Segoe UI,Arial';c.fillText('GOL '+teamName(data.team)+'   '+s.score[0]+' × '+s.score[1],w/2,y+39);
  c.fillStyle=teamColor(data.team);c.fillRect(x+10,y+55,(width-20)*data.progress,3);c.restore();
 }
 function role(p){return (p.footballRole804==='GK'||(!p.footballRole804&&(p.id===20||p.id===21)))?'GOLEIRO':p.footballRole804==='DEF'?'DEFESA':p.footballRole804==='MID'?'MEIO':p.footballRole804==='FWD'?'ATAQUE':'JOGADOR';}
 return {MODE,is,teamColor,paint,markings,goals,ball,fallback,title,message,visibleActor,markers,radar,reset,restoreLens,snapshot,replayLens,replayHUD,role};
})();
