'use strict';
// AIRA Talk 01 — Sinal Aberto. Shared simulation, no DOM dependency.
if(!A.sinalHero){
A.sinalHero=id=>id===27||id===28;
A.heroes.push(
 {id:27,name:'Zíper',rarity:4,role:'Tiro Preciso',hp:4550,speed:6.25,damage:890,delay:.68,range:13,count:1,attack:'Ponto Duplo',superName:'Abre Alas',special:'Abre passagem em uma parede fina por 5 segundos. Qualquer jogador pode atravessar; a parede fecha sozinha.',price:3500,color:'#e7e9f0',coat:'#1b4650',superColor:'#f8ce63',skin:'Neon',bio:'Uma agulha, dois caminhos. Reposicione-se antes de a linha voltar.'},
 {id:28,name:'Batuque',rarity:4,role:'Controle',hp:5750,speed:5.9,damage:1180,delay:.72,range:10,count:1,attack:'No Compasso',superName:'Passagem de Som',special:'Emite três pulsos sonoros ao seu redor, causando dano e empurrando os inimigos.',price:3500,color:'#bb784c',coat:'#752e64',superColor:'#efaeff',skin:'Carnaval',bio:'Siga o ritmo: acerte dois tempos dourados para ampliar a próxima onda.'}
);
A.basicInfo[27]='A agulha atravessa rivais na ida e volta até Zíper. Mude de posição para redirecionar o retorno.';
A.basicInfo[28]='A onda atravessa rivais. Dois ataques no tempo dourado (a cada segundo) ampliam a próxima onda.';
A.titles[27]='Linha de Frente';A.titles[28]='No Compasso';
for(const [id,wake,detail] of [[27,'Linha Dourada','Abre uma passagem ainda mais larga.'],[28,'Grande Carnaval','Pulsos com alcance maior.']]){
 A.superInfo[id]=A.heroes[id].special;A.collections[id]=[];A.wakes[id]=[wake,detail];
 A.gear56[id]=['Impulso','Cura 600 PV e prepara o próximo ataque.',a=>a.heal(a.p,600)];
 A.basicGear65[id]=['15% a mais de dano.',{damage:1.15}];
}
const previousLooks=A.looks;
A.looks=id=>!A.sinalHero(id)?previousLooks(id):['Original',id===27?'Neon':'Carnaval','Aurora','Imperial'].map((name,i)=>({id,i,key:(i?'sinal'+i:'base')+':'+id,name,tier:['Original','Rara','Épica','Mítica'][i],color:(id===27?['#e7e9f0','#c4ffff','#e4b3ff','#ffe6bb']:['#bb784c','#a967d8','#3ab4ae','#e4ac55'])[i],price:[0,350,750,1500][i],currency:'coins'}));
A.looksAll=A.heroes.flatMap(h=>A.looks(h.id));
const block=(x,z,w,h,extra={})=>({x,z,w,h,...extra});
const bushes=[[-23,-12],[-23,12],[23,-12],[23,12],[-18,0],[18,0]].map(([x,z])=>({x,z,type:3}));
A.maps[13]={name:'Porto Ímã',theme:'neon',ground:'#52687f',edge:'#273b56',base:'#475465',cap:'#f5cf7e',features:bushes,blocks:[block(-16,-12,7,1.4),block(16,12,7,1.4),block(-16,12,1.4,5),block(16,-12,1.4,5),block(-10,-9,5,2.3,{sinalRail:1}),block(10,9,5,2.3,{sinalRail:-1})]};
A.maps[14]={name:'Jardim de Vidro',theme:'ice',ground:'#73b6a5',edge:'#2d6373',base:'#648b8e',cap:'#a8eaff',features:bushes,blocks:[block(-19,5,1.3,5),block(19,-5,1.3,5),block(-25,-12,5,1.3),block(25,12,5,1.3)]};
A.maps[15]={name:'Pico do Eco',theme:'space',ground:'#817baa',edge:'#4a4364',base:'#514c74',cap:'#c3dcfd',features:bushes,blocks:[block(0,0,2.1,25,{sinalPeak:true}),block(-22,-9,4,1.4),block(22,9,4,1.4),block(-22,9,1.4,4),block(22,-9,1.4,4)]};
const pool=[0,1,2,3,4,5,6,7,8,13,14,15];A.sinalArena=mode=>{const maps=A.large(mode)?pool.slice(0,9):pool;return maps[Math.floor(Math.random()*maps.length)]};
const isGarden=s=>s.map===14&&!A.large(s.mode);
const lanes=[-8,8],bridgeWidth=4.6,river=9.5;
const riverFree=(s,x,z,r=.48)=>!isGarden(s)||Math.abs(x)>=river+r||lanes.some((l,i)=>Math.abs(z-l)<=bridgeWidth/2-r&&!(s.sinalBridges?.[i]?.until>s.t));
const oldCreate=A.create,oldSpawn=A.spawn,oldMove=A.move,oldLift=A.lift,oldBlocked=A.blocked,oldBreak=A.breakWalls;
A.breakWalls=(s,q,r)=>{const protectedWalls=A.wallList(s).filter(b=>b.sinalPeak||b.sinalRail);oldBreak(s,q,r);if(protectedWalls.length)s.walls=A.wallList(s).filter(b=>!protectedWalls.some(v=>v.id===b.id)).concat(protectedWalls)};
A.create=(...args)=>{const s=oldCreate(...args);s.sinalMatchId=Date.now().toString(36)+"-"+Math.random().toString(36).slice(2)+"-"+Math.random().toString(36).slice(2);if(isGarden(s)){s.sinalBridges=lanes.map((z,id)=>({id,z,hits:0,until:0}));s.ball.z=lanes[0];for(const q of [...s.spots,...(s.tiles||[])])if(!riverFree(s,q.x,q.z,.7))q.z=lanes[q.z>0?1:0];}return s};
A.spawn=(s,p)=>{oldSpawn(s,p);if(!riverFree(s,p.x,p.z))p.x=(p.x<0?-1:1)*(river+1);p.sinalCombo=0;p.sinalFlight=null;p.sinalAirCD=0};
A.blocked=(map,x,z,r)=>oldBlocked(map,x,z,r)||(map===14&&Math.abs(x)<river+r&&!lanes.some(l=>Math.abs(z-l)<=bridgeWidth/2-r));
A.move=(s,p,dx,dz,r=.48)=>{if(!isGarden(s))return oldMove(s,p,dx,dz,r);if(riverFree(s,p.x+dx,p.z,r))oldMove(s,p,dx,0,r);if(riverFree(s,p.x,p.z+dz,r))oldMove(s,p,0,dz,r)};
A.lift=(s,p)=>p?.sinalFlight?4.8*Math.sin(Math.PI*A.clamp((s.t-p.sinalFlight.at)/1.2,0,1)):oldLift(s,p);
A.sinalBeat=t=>Math.abs((t+.5)%1-.5)<=.15;
A.sinalCast=(s,p,id,power,u,boost=false)=>{
 const h=A.heroes[id],angle=p.angle,scale=A.survival(s.mode)?.56:1,color=A.looks(id)[p.hero===id?p.skin:0]?.color||h.color;
 if(id===27){
  if(power){const walls=A.wallList(s),v={x:Math.cos(angle),z:Math.sin(angle)},reach=A.clamp(u.distance||9,1,12);let wall=null,best=Infinity;
   for(const b of walls){if(Math.min(b.w,b.h)>1.6||b.sinalRail||b.sinalPart||b.sinalPeak)continue;const dx=b.x-p.x,dz=b.z-p.z,along=dx*v.x+dz*v.z,side=Math.abs(dx*v.z-dz*v.x),edge=Math.max(b.w,b.h)/2;if(along<0||along>reach+edge||side>edge+1)continue;if(along<best){best=along;wall=b}}
   if(!wall)return;const axis=wall.w>=wall.h?'x':'z',dim=axis==='x'?'w':'h',span=boost?4:3,gap=Math.min(span,wall[dim]);const parts=[],half=(wall[dim]-gap)/2;for(const sign of [-1,1])if(half>.15)parts.push({...wall,id:++s.seq,sinalPart:true,[dim]:half,[axis]:wall[axis]+sign*(gap+half)/2});
   s.walls=walls.filter(b=>b!==wall).concat(parts);(s.sinalPassages??=[]).push({wall,parts:parts.map(b=>b.id),until:s.t+5});A.fx(s,wall,h.superColor,2);return
  }
  s.shots.push({id:++s.seq,owner:p.id,death:p.deaths,x:p.x,z:p.z,vx:Math.cos(angle)*20,vz:Math.sin(angle)*20,angle,r:.30,life:2.4,damage:h.damage*scale,remaining:h.range,sinalNeedle:true,color:'#f8ce63',hits:{},ticket:{},returnTicket:{}});return
 }
 if(power){for(let i=0;i<3;i++)s.drops.push({id:++s.seq,owner:p.id,x:p.x,z:p.z,fromX:p.x,fromZ:p.z,r:boost?6:4.8,life:.23+i*.42,duration:.23+i*.42,damage:720*scale,superKind:'sinalBeat',color:h.superColor});return}
 const wide=(p.sinalCombo||0)>=2;p.sinalCombo=wide?0:A.sinalBeat(s.t)?(p.sinalCombo||0)+1:0;
 s.shots.push({id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:Math.cos(angle)*15,vz:Math.sin(angle)*15,r:wide?1.55:.68,life:h.range/15,damage:h.damage*scale,sinalWave:true,color:wide?'#ffd573':'#dc87ff',hits:{},ticket:{}});
 if(wide||p.sinalCombo)A.fx(s,p,wide?'#ffd573':'#dc87ff',wide?1.8:.7);
};
A.sinalPulse=(s,p,d)=>{if(p.dead)return false;for(const v of A.targets(s,p))if(A.superVulnerable(v,p)&&A.dist(v,p)<=d.r&&A.clear(s,p,v)){A.hit(s,v,p,d.damage);if(!v.dead)A.push(s,v,Math.atan2(v.z-p.z,v.x-p.x),1.8)}A.fx(s,p,d.color,d.r);Object.assign(s.fx.at(-1),{dcPhase:3,time:.65});return false};
A.sinalNeedleTick=(s,b,dt)=>{const p=s.players.find(v=>v.id===b.owner);if(!p||p.dead||p.deaths!==b.death)return false;b.life-=dt;
 const n=Math.max(1,Math.ceil(dt*100));for(let i=0;i<n;i++){let speed=20*dt/n;if(b.return){const dist=A.dist(b,p);if(dist<speed+.15)return false;b.vx=(p.x-b.x)/dist*20;b.vz=(p.z-b.z)/dist*20}else{b.remaining-=speed;if(b.remaining<=0)b.return=true}
 const x=b.x+b.vx*dt/n,z=b.z+b.vz*dt/n;if(Math.abs(x)>s.W||Math.abs(z)>s.H||A.solid(s,x,z,.19)){if(b.return)return false;b.return=true;continue}b.x=x;b.z=z;A.sinalProjectile(s,b);
 for(const v of [...A.targets(s,p),...(s.boxes||[])]){const key=v.id+':'+(+!!b.return);if(v.dead||v.team===p.team||b.hits[key]||!A.shotAtHeight(s,b,v)||A.dist(b,v)>b.r+.56)continue;b.hits[key]=true;A.hit(s,v,p,b.damage,b.return?b.returnTicket:b.ticket)}
 }return b.life>0};
A.sinalProjectile=(s,b)=>{if(!isGarden(s)||Math.abs(b.x)>river)return;for(const [i,v] of (s.sinalBridges||[]).entries()){if(v.until>s.t||Math.abs(b.z-v.z)>bridgeWidth/2||b.sinalBridgeHit?.[i])continue;(b.sinalBridgeHit??={})[i]=true;v.hits++;if(v.hits>=3){v.until=s.t+7;A.fx(s,{x:0,z:v.z},'#a8eaff',3);for(const p of s.players)if(Math.abs(p.x)<river+.5&&Math.abs(p.z-v.z)<bridgeWidth/2+.5){p.x=(p.x<0?-1:1)*(river+1);A.land(s,p)}}}}
A.sinalAir=(s,p,u)=>{if(p.sinalFlight)return true;if(s.map!==15||A.large(s.mode)||p.dead||p.bag||p.stun||p.sinalAirCD>s.t)return false;
 const sign=p.x<0?-1:1;if(Math.hypot(p.x-sign*13,p.z)>1.65)return false;if(!u.jump&&!p.bot)return false;p.sinalFlight={at:s.t,x:p.x,z:p.z,tx:-sign*13,tz:0};p.sinalAirCD=s.t+3.2;p.walk=false;return true};
A.sinalTick=(s,dt)=>{
 if(s.sinalPassages?.length){s.sinalPassages=s.sinalPassages.filter(v=>{if(v.until>s.t)return true;const walls=A.wallList(s);if(v.parts.every(id=>walls.some(b=>b.id===id))){s.walls=walls.filter(b=>!v.parts.includes(b.id)).concat(v.wall);for(const p of s.players)if(!p.dead&&A.solid(s,p.x,p.z,.48))A.land(s,p)}return false})}
 if(s.map===13&&!A.large(s.mode)){const tick=Math.floor(s.t*15);if(s.sinalRailTick!==tick){s.sinalRailTick=tick;const phase=s.t%10,cycle=Math.floor(s.t/10),u=A.clamp((phase-8.5)/1.5,0,1),f=cycle%2?1-u:u;const current=A.wallList(s),z=-9+18*f;if(current.some(b=>b.sinalRail&&Math.abs(b.z-b.sinalRail*z)>.03))s.walls=current.map(b=>b.sinalRail?{...b,z:b.sinalRail*z}:b);for(const p of s.players)if(!p.dead&&A.solid(s,p.x,p.z,.48))A.land(s,p);if(phase>6.5&&phase<8.5&&Math.floor(s.t*2)!==s.sinalWarn){s.sinalWarn=Math.floor(s.t*2);for(const b of s.walls.filter(b=>b.sinalRail))A.fx(s,{x:b.x,z:0},'#ffd573',2)}}}
 if(isGarden(s)){for(const v of s.sinalBridges||[])if(v.until&&v.until<=s.t){v.until=0;v.hits=0;A.fx(s,{x:0,z:v.z},'#a8eaff',1.5)}if(s.mode===2&&s.ball.owner<0&&Math.hypot(s.ball.vx,s.ball.vz)<.8&&!riverFree(s,s.ball.x,s.ball.z,.4)){const b=s.sinalBridges.find(v=>!v.until);if(b)s.ball.z=b.z;else s.ball.x=(s.ball.x<0?-1:1)*(river+1)}}
 for(const p of s.players){const f=p.sinalFlight;if(!f)continue;if(p.dead){p.sinalFlight=null;continue}const u=A.clamp((s.t-f.at)/1.2,0,1);p.x=f.x+(f.tx-f.x)*u;p.z=f.z+(f.tz-f.z)*u;p.walk=false;if(u===1){p.sinalFlight=null;A.land(s,p);A.fx(s,p,'#b9eefa',1)}}
};
A.sinalRig=(a,body,head,id,skin=0)=>{
 const zip=id===27,variant=Math.max(0,Math.min(3,skin|0));
 // AIRA classic: rounded toy-like silhouettes, layered colors, articulated limbs.
 // Each costume changes accessories, weapons and silhouette; skin IDs stay intact.
 const zPal=[
  ['#e9edf2','#a9bbc7','#1c5962','#10313b','#26d4cc','#ffca60','#f7f5e8'],
  ['#d4faff','#77bdcc','#17344e','#13253d','#5afaff','#b2f7ff','#f4ffff'],
  ['#ead9ff','#a993da','#5d4787','#322c62','#81ffe9','#e4fffb','#f9f2ff'],
  ['#fff0ce','#d3b68c','#8e2540','#502038','#f9d17a','#ffd269','#fff8df']
 ];
 const bPal=[
  ['#ba784a','#83502f','#673467','#392444','#ff9b47','#f5c35d','#e69053'],
  ['#bd8051','#885130','#275c79','#37245f','#fb4ba0','#ffcc3b','#f7ab60'],
  ['#68c9c8','#296d91','#315481','#233451','#a7fcff','#defffa','#b1e8ed'],
  ['#ca8e54','#865134','#8b2447','#451e3c','#ffdc86','#ffd05c','#dfac65']
 ];
 const [fur,shade,coat,deep,accent,gold,cream]=(zip?zPal:bPal)[variant],ink='#171a32',white='#fff8e9';
 const legs=[],arms=[],gun=group(body,.66,.82,.30);
 const smooth=(o,k)=>{o.geometry=geometries['sinal-'+k]??=(k==='orb'?new T.SphereGeometry(.5,24,16):k==='cone'?new T.CylinderGeometry(0,.5,1,20):new T.CylinderGeometry(.5,.5,1,24));return o};
 const oval=(g,c,x,y,z,w,h=w,d=w,e=false)=>smooth(shape(g,'orb',c,x,y,z,w,h,d,e),'orb');
 const cyl=(g,c,x,y,z,w,h,d=w,e=false)=>smooth(shape(g,'cyl',c,x,y,z,w,h,d,e),'cyl');
 const cone=(g,c,x,y,z,w,h,d=w,e=false)=>smooth(shape(g,'cone',c,x,y,z,w,h,d,e),'cone');
 const gem=(g,c,x,y,z,w,h=w,d=w)=>shape(g,'gem',c,x,y,z,w,h,d,true);
 const box=(g,c,x,y,z,w,h,d,e=false)=>shape(g,'box',c,x,y,z,w,h,d,e);
 function link(g,c,x1,y1,z1,x2,y2,z2,r,e=false){
   const dx=x2-x1,dy=y2-y1,dz=z2-z1,len=Math.hypot(dx,dy,dz)||.001;
   const o=cyl(g,c,(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,r*2,len,r*2,e);
   o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(dx/len,dy/len,dz/len));return o;
 }
 function roundBand(g,c,x,y,z,w,h,d){
  const o=cyl(g,c,x,y,z,w,h,d);return o
 }
 // Rounded torso, undersuit, collar and articulated boots and arms.
 head.position.y=zip?1.49:1.51;
 oval(body,deep,0,.65,-.01,zip?.94:1.24,1.02,zip?.73:.94);
 oval(body,coat,0,.89,.025,zip?1.01:1.31,.91,zip?.78:1.02);
 oval(body,accent,0,1.26,.055,zip?.78:.93,.18,.57);
 oval(body,deep,0,.43,.03,zip?.90:1.13,.19,.76);
 for(const side of [-1,1]){
  const leg=group(a,side*(zip?.28:.37),.39,.012);legs.push(leg);
  oval(leg,deep,0,-.075,0,zip?.35:.46,.52,.41);
  oval(leg,shade,0,-.29,-.035,.34,.15,.39);
  oval(leg,variant===3?gold:deep,0,-.31,.14,.53,.27,.70);
  oval(leg,cream,0,-.41,.17,.52,.12,.69);
  oval(leg,accent,0,-.27,.38,.25,.065,.18);
  const arm=group(body,side*(zip?.53:.67),1.08,.025);arms.push(arm);
  oval(arm,deep,0,-.10,0,.40,.48,.39);
  oval(arm,coat,side*.10,-.16,.025,.39,.47,.38).rotation.z=side*.24;
  oval(arm,gold,side*.16,-.31,.04,.35,.12,.35);
  oval(arm,fur,side*.19,-.43,.12,.38,.36,.39);
 }
 if(zip){
  // A lively tailor-fox, flowing hair, deep eye masks, zipper jacket and long needle.
  oval(head,shade,0,.06,-.06,1.22,1.11,1.10);
  oval(head,fur,0,.15,.04,1.31,1.06,1.12);
  for(const side of [-1,1]){
   const ear=group(head,side*.42,.54,-.04);ear.rotation.z=-side*.25;
   cone(ear,fur,0,.31,0,.52,.73,.44);
   cone(ear,shade,0,.29,.16,.30,.46,.105);
   cone(ear,accent,0,.24,.22,.21,.31,.06);
   oval(head,cream,side*.38,-.20,.44,.51,.35,.32);
   oval(head,shade,side*.46,.13,.42,.38,.43,.14).rotation.z=side*.22;
   oval(head,ink,side*.282,.14,.55,.36,.39,.13).rotation.z=-side*.17;
   oval(head,accent,side*.249,.139,.615,.18,.24,.075,true);
   oval(head,ink,side*.244,.134,.653,.094,.17,.055);
   oval(head,white,side*.271,.225,.665,.072,.075,.032,true);
   link(head,deep,side*.14,.37,.56,side*.44,.42,.48,.036);
  }
  oval(head,cream,0,-.14,.59,.65,.41,.42);
  oval(head,ink,0,-.02,.79,.23,.16,.17);
  link(head,shade,-.12,-.255,.73,0,-.287,.76,.024);
  link(head,shade,0,-.287,.76,.12,-.25,.73,.024);
  // layered swept fringe: each tapered tuft follows a different curve.
  for(let i=0;i<5;i++){
   const x=-.40+i*.18;
   oval(head,i%2?accent:coat,x,.55+.13*Math.sin(i*.64),.34,.38,.43,.43).rotation.z=-.59;
   cone(head,i%2?accent:coat,x+.16,.40+.08*Math.sin(i),.45,.28,.48,.25).rotation.z=-2.35;
  }
  // Long fluffy tail, jacket stitching, rounded zipper teeth and working needle.
  const tail=group(body,-.42,.56,-.48);tail.rotation.z=-.44;
  oval(tail,shade,-.14,0,-.22,.49,.53,.74);
  oval(tail,fur,-.33,.18,-.48,.57,.63,.75);
  oval(tail,cream,-.43,.44,-.67,.58,.64,.68);
  oval(tail,fur,-.37,.64,-.75,.44,.46,.49);
  link(body,gold,0,.48,.42,0,1.20,.45,.027);
  for(let j=0;j<7;j++)oval(body,gold,j%2?.042:-.042,.53+j*.088,.47,.105,.055,.055);
  const pull=group(body,0,.96,.49);oval(pull,gold,0,0,0,.15,.23,.065);oval(pull,deep,0,.015,.041,.064,.105,.023);
  for(const side of [-1,1]){oval(body,deep,side*.355,.68,.36,.27,.18,.09);link(body,accent,side*.23,.68,.42,side*.47,.70,.35,.024)}
  link(gun,gold,0,0,.05,0,0,1.04,.048);
  cone(gun,gold,0,0,1.26,.19,.45,.19).rotation.x=Math.PI/2;
  oval(gun,gold,0,0,-.05,.22,.27,.13);oval(gun,deep,0,0,-.119,.092,.13,.027);
  if(variant===1){ // Neon: futuristic glasses, illuminated spine, energy bobbin.
   oval(head,deep,0,.17,.64,.91,.40,.195);oval(head,accent,0,.18,.755,.80,.24,.065,true);
   for(let i=-2;i<=2;i++)oval(head,white,i*.18,.19,.80,.065,.09,.025,true);
   cyl(body,deep,0,.83,-.52,.58,.88,.34);
   for(let i=0;i<4;i++)cyl(body,accent,0,.47+i*.23,-.57,.60,.07,.39,true);
   for(const side of [-1,1])gem(body,accent,side*.63,1.22,-.03,.31,.38,.29);
   gem(gun,accent,0,0,1.08,.31,.31,.42);
  }else if(variant===2){ // Aurora: floating star hood, flowing cape and star needle.
   const cape=group(body,0,.84,-.41);oval(cape,deep,0,-.24,-.10,1.01,1.19,.22);oval(cape,accent,0,-.46,-.20,.95,.12,.15);
   for(let i=0;i<7;i++){const angle=i*Math.PI*2/7;gem(head,i%2?gold:accent,Math.cos(angle)*.62,.79+Math.sin(angle)*.30,-.02,.14,.23,.14)}
   gem(gun,accent,0,0,.89,.35,.38,.40);for(const s of [-1,1])gem(gun,gold,s*.18,0,.93,.19,.19,.22);
   for(const s of [-1,1])gem(body,gold,s*.36,.87,.45,.15,.20,.1);
  }else if(variant===3){ // Imperial: coronet, broad cape, epaulettes and gold scepter.
   cyl(head,gold,0,.65,-.03,.90,.17,.79);
   for(let i=0;i<7;i++){const ang=i*Math.PI/3.5;cone(head,gold,Math.cos(ang)*.39,.86,Math.sin(ang)*.34,.19,.36,.19)}
   gem(head,'#ff4c78',0,.79,.41,.20,.24,.11);
   oval(body,deep,0,.51,-.48,1.15,1.20,.19);oval(body,cream,0,1.20,-.28,1.08,.19,.70);
   for(const s of [-1,1]){oval(body,gold,s*.59,1.18,.05,.45,.23,.43);gem(body,'#ff537e',s*.32,.90,.42,.17,.17,.08)}
   gem(gun,gold,0,0,1.00,.42,.42,.39);gem(gun,'#ff537e',0,.05,1.16,.18,.20,.18);
  }
 }else{
  // Capybara musician: rounded muzzle, tiny ears, rich bandana, round drum.
  oval(head,shade,0,.08,-.05,1.38,1.02,1.26);
  oval(head,fur,0,.12,.035,1.44,1.04,1.28);
  for(const side of [-1,1]){
   oval(head,shade,side*.48,.63,-.13,.40,.42,.37);
   oval(head,fur,side*.48,.66,-.03,.28,.30,.27);
   oval(head,cream,side*.48,.66,.100,.18,.19,.075);
   oval(head,shade,side*.38,.15,.53,.35,.26,.15);
   oval(head,ink,side*.37,.16,.622,.18,.22,.12);oval(head,white,side*.4,.215,.686,.058,.061,.029,true);
   link(head,shade,side*.24,.36,.58,side*.49,.39,.49,.042);
   oval(head,cream,side*.48,-.09,.48,.17,.074,.08);
  }
  oval(head,shade,0,-.17,.48,1.08,.60,.83);
  oval(head,fur,0,-.14,.58,1.03,.54,.80);
  oval(head,cream,0,-.34,.76,.68,.22,.32);
  oval(head,ink,0,-.04,.91,.40,.21,.18);
  link(head,shade,-.14,-.34,.88,0,-.37,.94,.025);
  link(head,shade,0,-.37,.94,.14,-.34,.88,.025);
  cyl(head,accent,0,.42,-.015,1.32,.13,1.24);
  oval(head,gold,0,.42,.60,.79,.065,.11);
  const knot=group(head,-.63,.42,-.18);
  oval(knot,accent,-.10,0,0,.26,.26,.25);oval(knot,accent,-.26,-.13,-.08,.39,.16,.19).rotation.z=.55;
  oval(knot,gold,-.28,-.24,-.07,.36,.10,.14).rotation.z=.24;
  // Drum is a multi-layer cylinder with a rim, skin, bolts and an offset strap.
  link(body,gold,-.48,1.29,.25,.34,.48,.39,.075);link(body,deep,-.45,1.3,.23,.34,.48,.41,.041);
  const drum=group(body,0,.72,.58);drum.rotation.x=-.11;
  const drumColor=variant===2?'#64d5f7':variant===3?'#9e2448':variant===1?'#e64d75':'#dc783b';
  cyl(drum,deep,0,0,-.02,.97,.42,.97).rotation.x=Math.PI/2;
  cyl(drum,drumColor,0,0,.04,1.00,.41,1.00).rotation.x=Math.PI/2;
  for(const z of [-.17,.25])cyl(drum,gold,0,0,z,1.075,.075,1.075).rotation.x=Math.PI/2;
  cyl(drum,variant===2?'#b5ffff':'#f56caa',0,0,.30,.90,.045,.90,true).rotation.x=Math.PI/2;
  cyl(drum,variant===2?'#3485b9':'#a73779',0,0,.335,.64,.032,.64).rotation.x=Math.PI/2;
  oval(drum,accent,0,0,.36,.24,.24,.045,true);
  for(let j=0;j<10;j++){const t=j*Math.PI/5,x=.50*Math.cos(t),y=.50*Math.sin(t);link(drum,shade,x,y,-.15,x,y,.25,.022);oval(drum,gold,x,y,.29,.075,.075,.06);}
  for(const side of [-1,1]){const arm=arms[side===-1?0:1];link(arm,gold,side*.19,-.40,.15,side*.20,-.37,.60,.045);oval(arm,cream,side*.20,-.37,.65,.29,.28,.29);oval(arm,accent,side*.20,-.37,.75,.22,.20,.10);}
  for(let i=0;i<7;i++){const ang=(i-3)*.29;oval(body,i%2?accent:gold,.60*Math.sin(ang),1.21-.10*Math.cos(ang),.37,.10,.10,.10)}
  if(variant===1){ // Carnaval: bright feather fan, bead cape and festival drum.
   for(let j=-4;j<=4;j++){const t=j*.23;const feather=group(head,Math.sin(t)*.48,.60+Math.cos(t)*.10,-.23);feather.rotation.z=-t;oval(feather,['#fb5eab','#ffcb44','#3ff1c0'][Math.abs(j)%3],0,.34,0,.20,.86,.16);link(feather,white,0,.04,.09,0,.67,.09,.014);}
   for(const side of [-1,1])for(let j=0;j<4;j++)oval(body,[accent,gold,'#45e8c4'][j%3],side*(.50+j*.035),1.05-j*.12,-.19,.15,.15,.15);
   for(let j=0;j<6;j++){const t=j*Math.PI/3;gem(drum,[accent,gold,'#45e8c4'][j%3],Math.cos(t)*.32,Math.sin(t)*.32,.39,.13,.13,.09)}
  }else if(variant===2){ // Aurora: polar crystal drummer and glowing frozen percussion.
   for(const side of [-1,1]){gem(head,'#d9ffff',side*.51,.59,-.04,.31,.63,.32);gem(body,accent,side*.76,1.18,0,.42,.50,.36);}
   cyl(head,deep,0,.54,0,1.08,.11,1.03);gem(head,gold,0,.63,.56,.23,.35,.09);
   for(let i=0;i<6;i++){const t=i*Math.PI/3;gem(drum,'#e2ffff',.31*Math.cos(t),.31*Math.sin(t),.40,.16,.19,.10)}
  }else if(variant===3){ // Imperial: royal crown, golden mantle and crest drum.
   cyl(head,gold,0,.58,-.03,.94,.19,.85);for(let j=0;j<7;j++){const t=j*Math.PI*2/7;cone(head,gold,.38*Math.cos(t),.83,.34*Math.sin(t),.25,.43,.25)}
   gem(head,'#ff6379',0,.73,.46,.23,.28,.14);oval(body,cream,0,1.25,-.22,1.35,.21,.85);oval(body,deep,0,.65,-.52,1.24,1.15,.23);
   for(const side of [-1,1])oval(body,gold,side*.73,1.15,.04,.48,.24,.44);
   gem(drum,gold,0,0,.41,.32,.39,.11);gem(drum,'#ff799b',0,.03,.48,.16,.20,.08);
  }
 }
 return {a,body,head,legs,arms,gun};
};
// Lightweight shared-material map props; no per-frame geometry allocation.
A.sinalRender=(s,sc)=>{
 if(!sc||A.large(s.mode)||![13,14,15].includes(s.map))return;
 const make=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'box',c,x,y,z,w,h,d,flat);
 let cache=sc.userData.sinal;
 if(!cache){
  cache=sc.userData.sinal={root:group(sc),map:s.map};
  const g=cache.root;
  if(s.map===13){cache.containers=[];cache.warning=[];for(const sign of [-1,1]){
    for(const offset of [-2,2])make(g,'#e8bc50',sign*10+offset,.04,0,.12,.05,23,true);
    for(let z=-10;z<=10;z+=2)make(g,'#5f6575',sign*10,.035,z,4.7,.07,.17);
    const container=group(g,sign*10,0,0);make(container,sign<0?'#df8741':'#3abacb',0,3.42,0,5.04,.28,2.35);
    for(let j=-2;j<=2;j++)make(container,'#b9c6d1',j*.91,3.59,0,.09,.07,2.2);
    cache.containers.push({sign,container});
    const w=group(g,sign*10,.08,0);for(let z=-9;z<=9;z+=3)make(w,'#ffcf54',0,0,z,4.6,.05,.2,true);cache.warning.push(w)
  }}
  if(s.map===14){make(g,'#246b91',0,.018,0,river*2,.035,2*s.H,true);for(const sign of [-1,1])make(g,'#70d7df',sign*river,.045,0,.24,.05,2*s.H,true);
    cache.bridges=lanes.map(z=>{const b=group(g,0,.09,z),cracks=[];make(b,'#73ccd1',0,.08,0,river*2+.45,.16,bridgeWidth);
    for(const side of [-1,1])make(b,'#c0f8f8',0,.2,side*bridgeWidth/2,river*2+.45,.1,.14);
    for(let j=-4;j<=4;j++)make(b,'#d0ffff',j*2,.18,0,.075,.045,bridgeWidth,true);
    for(let i=0;i<2;i++){const c=group(b,0,.24,0);for(let j=0;j<4;j++)make(c,'#efffff',(i?3:-3)+j*.35,0,(j-1.5)*.48,.09,.045,.86,true).rotation.y=(j%2?.75:-.65);cracks.push(c)}return {b,cracks}})
  }
  if(s.map===15){cache.pads=[];for(const sign of [-1,1]){const pad=group(g,sign*13,.08,0);shape(pad,'cyl','#244978',0,0,0,3.3,.13,3.3);shape(pad,'cyl','#61dff9',0,.075,0,2.8,.04,2.8,true);for(let j=0;j<3;j++)make(pad,'#e0fbff',0,.12,-.6+j*.6,1.2-j*.22,.04,.11,true).rotation.y=sign*.4;cache.pads.push(pad)}make(g,'#6c6489',0,3.42,0,2.1,.36,25)}
 }
 if(s.map===13){for(const {sign,container} of cache.containers){const rail=(s.walls||A.maps[13].blocks).find(b=>b.sinalRail===-sign);container.visible=!!rail;if(rail)container.position.z=rail.z}const phase=s.t%10;for(const w of cache.warning)w.visible=phase>6.5&&phase<8.5&&Math.floor(s.t*4)%2===0;}
 if(s.map===14)cache.bridges.forEach(({b,cracks},i)=>{const v=s.sinalBridges?.[i];b.visible=!(v?.until>s.t);cracks.forEach((c,j)=>c.visible=(v?.hits||0)>j)});
};

}
