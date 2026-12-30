'use strict';
// AIRA Talk 01 — Sinal Aberto. Shared simulation, no DOM dependency.
if(!A.sinalHero){
A.sinalHero=id=>id===27||id===28;
A.heroes.push(
 {id:27,name:'Zíper',rarity:4,role:'Tiro Preciso',hp:4550,speed:6.25,damage:890,delay:.68,range:13,count:1,attack:'Ponto Duplo',superName:'Abre Alas',special:'Abre passagem em uma parede fina por 5 segundos. Qualquer jogador pode atravessar; a parede fecha sozinha.',price:3500,color:'#e7e9f0',coat:'#1b4650',superColor:'#f8ce63',skin:'Neon',bio:'Uma agulha, dois caminhos. Reposicione-se antes de a linha voltar.'},
 {id:28,name:'Batuque',rarity:4,role:'Controle',hp:5750,speed:5.9,damage:300,delay:.86,range:10,count:3,attack:'Notas em Órbita',superName:'Passagem de Som',special:'Três pulsos de 720 de dano ao redor de Batuque, empurrando adversários. A Gange aumenta o raio dos pulsos.',price:3500,color:'#bb784c',coat:'#752e64',superColor:'#efaeff',skin:'Carnaval',bio:'Três notas musicais giram, voltam e ficam mais fortes conforme Batuque acerta o compasso.'}
);
A.basicInfo[27]='A agulha atravessa rivais na ida e volta até Zíper. Mude de posição para redirecionar o retorno.';
A.basicInfo[28]='Três notas orbitam até 10 m e retornam. Cada nota causa 300 de dano na ida e na volta. A cada dois ataques com acerto no tempo dourado ganha uma estrela: 1ª notas 30% maiores; 2ª dano +15% e PV +10%; 3ª notas 20% mais rápidas e dano total +30%.';
A.titles[27]='Linha de Frente';A.titles[28]='No Compasso';
for(const [id,wake,detail] of [[27,'Linha Dourada','Abre uma passagem ainda mais larga.'],[28,'Grande Carnaval','Pulsos com alcance maior.']]){
 A.superInfo[id]=A.heroes[id].special;A.collections[id]=[];A.wakes[id]=[wake,detail];
 A.gear56[id]=['Impulso','Cura 600 PV e prepara o próximo ataque.',a=>a.heal(a.p,600)];
 A.basicGear65[id]=['15% a mais de dano.',{damage:1.15}];
}
const previousLooks=A.looks;
A.looks=id=>!A.sinalHero(id)?previousLooks(id):(id===27?['Original','Neon','Aurora','Imperial','Costureira do Campo','Corsária da Linha']:['Original','Carnaval','Aurora','Imperial']).map((name,i)=>({id,i,key:(i?'sinal'+i:'base')+':'+id,name,tier:['Original','Rara','Épica','Mítica','Épica','Lendária'][i],color:(id===27?['#e7e9f0','#c4ffff','#e4b3ff','#ffe6bb','#f2d3a7','#a4b8ca']:['#bb784c','#a967d8','#3ab4ae','#e4ac55'])[i],price:[0,350,750,1500,750,2900][i],currency:'coins'}));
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
A.create=(...args)=>{const s=oldCreate(...args);s.sinalMatchId=Date.now().toString(36)+"-"+Math.random().toString(36).slice(2)+"-"+Math.random().toString(36).slice(2);if(isGarden(s)){s.sinalBridges=lanes.map((z,id)=>({id,z,hits:0,until:0}));s.ball.z=lanes[0];for(const q of [...s.spots,...(s.tiles||[]),...(s.forts||[])])if(!riverFree(s,q.x,q.z,.7))q.z=lanes[q.z>0?1:0];}if(s.mode===2&&s.map===15)A.sinalKickoff800(s);return s};
A.spawn=(s,p)=>{if(p.hero===28&&p.batuqueMaxBonus){p.max-=p.batuqueMaxBonus;p.batuqueMaxBonus=0;}oldSpawn(s,p);if(!riverFree(s,p.x,p.z))p.x=(p.x<0?-1:1)*(river+1);p.sinalCombo=0;p.batuqueLevel=0;p.batuqueHits=[];p.sinalFlight=null;p.sinalAirCD=0};
A.blocked=(map,x,z,r)=>oldBlocked(map,x,z,r)||(map===14&&Math.abs(x)<river+r&&!lanes.some(l=>Math.abs(z-l)<=bridgeWidth/2-r));
A.move=(s,p,dx,dz,r=.48)=>{if(!isGarden(s))return oldMove(s,p,dx,dz,r);if(riverFree(s,p.x+dx,p.z,r))oldMove(s,p,dx,0,r);if(riverFree(s,p.x,p.z+dz,r))oldMove(s,p,0,dz,r)};
// Pico: the air current first raises the Xunk gently in place, then carries
// it across in a controlled arc. Other arena trampolines retain their timing.
const sinalHover800=.62,sinalCross800=2.10,sinalAirDuration800=sinalHover800+sinalCross800;
const sinalEase800=t=>t*t*(3-2*t);
function sinalFlightPose800(s,f){
 const age=Math.max(0,s.t-f.at);
 if(!f.pico800){const t=A.clamp(age/1.2,0,1);return {t,done:t===1,lift:4.8*Math.sin(Math.PI*t)}}
 if(age<sinalHover800){const u=A.clamp(age/sinalHover800,0,1);return {t:0,done:false,lift:1.18*sinalEase800(u)}}
 const u=A.clamp((age-sinalHover800)/sinalCross800,0,1);
 return {t:sinalEase800(u),done:u===1,lift:1.18*(1-u)+4.2*Math.sin(Math.PI*u)};
}
A.lift=(s,p)=>p?.sinalFlight?sinalFlightPose800(s,p.sinalFlight).lift:oldLift(s,p);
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
 const level=A.clamp(p.batuqueLevel||0,0,3),cast=++s.seq,beat=A.sinalBeat(s.t),duration=level>=3?1.65:1.98;
 for(let j=-1;j<=1;j++){
   const delay=(j+1)*.21;
   s.shots.push({id:++s.seq,owner:p.id,death:p.deaths,x:p.x,z:p.z,ox:p.x,oz:p.z,angle:p.angle,age:0,duration,life:duration+delay,pulsoDelay:delay,vx:0,vz:0,r:.45*(level>=1?1.3:1),damage:h.damage*scale*(level>=3?1.30:level>=2?1.15:1),batuqueNote:true,noteSide:j,reach:h.range,color:beat?'#ffd573':['#c96dff','#e4a5f6','#f3b36b'][j+1],batuqueCast:cast,beat,hits:{},ticket:{},returnTicket:{}});
 }
 if(beat)A.fx(s,p,'#ffd573',.8);
};
A.batuqueRhythmHit=(s,p,b)=>{
 if(!b.beat||(p.batuqueLevel||0)>=3)return;
 const hits=p.batuqueHits??=[];if(hits.includes(b.batuqueCast))return;
 hits.push(b.batuqueCast);if(hits.length>24)hits.shift();
 p.sinalCombo=(p.sinalCombo||0)+1;
 if(p.sinalCombo<2)return;
 p.sinalCombo=0;p.batuqueLevel=(p.batuqueLevel||0)+1;
 if(p.batuqueLevel===2&&!p.shvActor&&!p.collectorEcho&&!p.batuqueMaxBonus){p.batuqueMaxBonus=p.max*.1;p.max+=p.batuqueMaxBonus;p.hp=Math.min(p.max,p.hp*1.1);}
 A.fx(s,p,'#ffdd65',2);
};
A.batuqueNoteTick=(s,b,dt)=>{
 const p=A.attackActor(s,b,true);if(!p||p.dead||p.deaths!==b.death)return false;
 if(b.pulsoDelay>0){const used=Math.min(dt,b.pulsoDelay);b.pulsoDelay-=used;dt-=used;if(dt<=0)return true;}
 const old=b.age;b.age=Math.min(b.duration,b.age+dt);b.life=b.duration-b.age;
 const steps=Math.max(1,Math.ceil(dt*120));
 for(let i=1;i<=steps;i++){
   const u=(old+(b.age-old)*i/steps)/b.duration,phase=u<.5?0:1;
   const forward=b.reach*Math.sin(Math.PI*u),side=b.noteSide*3*Math.sin(Math.PI*u)+.85*Math.sin(u*Math.PI*2),mix=Math.max(0,2*u-1)**2;
   const nx=A.clamp(b.ox*(1-mix)+p.x*mix+Math.cos(b.angle)*forward-Math.sin(b.angle)*side,-s.W+.2,s.W-.2),nz=A.clamp(b.oz*(1-mix)+p.z*mix+Math.sin(b.angle)*forward+Math.cos(b.angle)*side,-s.H+.2,s.H-.2);
   b.vx=(nx-b.x)/Math.max(dt/steps,.001);b.vz=(nz-b.z)/Math.max(dt/steps,.001);b.x=nx;b.z=nz;
   if(A.solid(s,nx,nz,.22,p.team))continue;A.sinalProjectile(s,b);
   for(const v of [...A.targets(s,p),...(s.boxes||[])]){
     const key=v.id+':'+phase;if(v.team===p.team||v.dead||v.bag||v.flight||v.shield||v.spawnShield||v.dash||b.hits[key]||!A.shotAtHeight(s,b,v)||A.dist(b,v)>b.r+(v.vault?1.4:v.boss?1:.56)||!A.attackClear(s,b,v,.14,p.team))continue;
     b.hits[key]=true;const hp=v.hp;A.hit(s,v,p,b.damage,phase?b.returnTicket:b.ticket);
     if(v.hp<hp&&!v.box&&!v.vault){A.batuqueRhythmHit(s,p,b);if(p.evolved)A.evoBeat701(s,p,b)}
   }
 }
 return b.age<b.duration;
};
A.sinalPulse=(s,p,d)=>{if(p.dead)return false;for(const v of A.damageTargets(s,p))if(A.superVulnerable(v,p)&&A.dist(v,p)<=d.r&&A.attackClear(s,p,v)){A.hit(s,v,p,d.damage);if(!v.dead)A.push(s,v,Math.atan2(v.z-p.z,v.x-p.x),1.8)}A.fx(s,p,d.color,d.r);Object.assign(s.fx.at(-1),{dcPhase:3,time:.65});return false};
A.sinalNeedleTick=(s,b,dt)=>{const p=A.attackActor(s,b,true);if(!p||p.dead||p.deaths!==b.death)return false;b.life-=dt;
 const n=Math.max(1,Math.ceil(dt*100));for(let i=0;i<n;i++){let speed=20*dt/n;if(b.return){const dist=A.dist(b,p);if(dist<speed+.15)return false;b.vx=(p.x-b.x)/dist*20;b.vz=(p.z-b.z)/dist*20}else{b.remaining-=speed;if(b.remaining<=0)b.return=true}
 const x=b.x+b.vx*dt/n,z=b.z+b.vz*dt/n;if(Math.abs(x)>s.W||Math.abs(z)>s.H||A.solid(s,x,z,.19,p.team)){if(b.return)return false;b.return=true;continue}b.x=x;b.z=z;A.sinalProjectile(s,b);
 for(const v of [...A.targets(s,p),...(s.boxes||[])]){const key=v.id+':'+(+!!b.return);if(v.dead||v.team===p.team||b.hits[key]||!A.shotAtHeight(s,b,v)||A.dist(b,v)>b.r+.56)continue;b.hits[key]=true;const hp=v.hp;A.hit(s,v,p,b.damage,b.return?b.returnTicket:b.ticket);if(p.evolved&&b.return&&v.hp<hp)A.evoReturn701(s,p,v,b,b.hits[v.id+':0'])}
 }return b.life>0};
A.sinalProjectile=(s,b)=>{if(!isGarden(s)||Math.abs(b.x)>river)return;for(const [i,v] of (s.sinalBridges||[]).entries()){if(v.until>s.t||Math.abs(b.z-v.z)>bridgeWidth/2||b.sinalBridgeHit?.[i])continue;(b.sinalBridgeHit??={})[i]=true;v.hits++;if(v.hits>=3){v.until=s.t+7;A.fx(s,{x:0,z:v.z},'#a8eaff',3);for(const p of s.players)if(Math.abs(p.x)<river+.5&&Math.abs(p.z-v.z)<bridgeWidth/2+.5){p.x=(p.x<0?-1:1)*(river+1);A.land(s,p)}}}}
// The center of Pico is a solid wall, so the kickoff belongs in one of
// the two neutral end-of-ridge lanes. Collision recovery is deterministic
// and cannot award goals or transport an owned ball.
A.sinalKickoff800=s=>{
 if(s.mode!==2||s.map!==15)return false;
 const preferred=(s.score?.reduce((a,b)=>a+b,0)||0)%2?-1:1;
 for(const side of [preferred,-preferred]){
  for(let z=13.5;z<=Math.min(s.H-1.25,17.5);z+=.5){
   if(!A.solid(s,0,side*z,.75)){Object.assign(s.ball,{x:0,z:side*z,vx:0,vz:0,owner:-1,sender:-1,lock:.2});return true;}
  }
 }
 return false;
};
A.sinalBallSafe800=s=>{
 const b=s.ball;if(s.map!==15||s.mode!==2||s.penalties||s.goalPause||b.owner>=0||!A.solid(s,b.x,b.z,.30))return false;
 if(Math.abs(b.x)<1.1&&Math.abs(b.z)<1.1&&A.sinalKickoff800(s))return true;
 const free=(x,z)=>Math.abs(x)<s.W-1.1&&Math.abs(z)<s.H-1.1&&!A.solid(s,x,z,.75);
 for(let r=.5;r<=5;r+=.5)for(let i=0;i<24;i++){const a=i*Math.PI/12,x=b.x+Math.cos(a)*r,z=b.z+Math.sin(a)*r;
  if(free(x,z)){Object.assign(b,{x,z,vx:0,vz:0,owner:-1,sender:-1,lock:.12});return true;}
 }
 return A.sinalKickoff800(s);
};
// The current carries Xunks, never the football.
A.sinalDropFootball=(s,p,x=p.x,z=p.z)=>{
 if(s.mode!==2||s.map!==15||s.ball.owner!==p.id)return false;
 Object.assign(s.ball,{owner:-1,x,z,vx:0,vz:0,sender:-1,lock:.12});return true
};
A.sinalAir=(s,p,u)=>{if(p.sinalFlight)return true;if(s.map!==15||A.large(s.mode)||p.dead||p.bench||p.bag||p.stun||p.down||p.dash||p.flight||p.snFlightUntil>s.t||p.sinalAirCD>s.t)return false;
 const sign=p.x<0?-1:1;if(Math.hypot(p.x-sign*13,p.z)>1.45)return false;const exit=A.deviceExit800(s,-sign*13,0);if(!exit)return false;A.sinalDropFootball(s,p);p.sinalFlight={at:s.t,x:p.x,z:p.z,tx:exit.x,tz:exit.z,pico800:true};p.sinalAirCD=s.t+sinalAirDuration800+1.55;p.walk=false;p.vx=p.vz=0;A.fx(s,p,'#b9eefa',1);return true};
A.sinalTick=(s,dt)=>{
 if(s.sinalPassages?.length){s.sinalPassages=s.sinalPassages.filter(v=>{if(v.until>s.t)return true;const walls=A.wallList(s);if(v.parts.every(id=>walls.some(b=>b.id===id))){s.walls=walls.filter(b=>!v.parts.includes(b.id)).concat(v.wall);for(const p of s.players)if(!p.dead&&A.solid(s,p.x,p.z,.48))A.land(s,p)}return false})}
 if(s.map===13&&!A.large(s.mode)){const tick=Math.floor(s.t*15);if(s.sinalRailTick!==tick){s.sinalRailTick=tick;const phase=s.t%10,cycle=Math.floor(s.t/10),u=A.clamp((phase-8.5)/1.5,0,1),f=cycle%2?1-u:u;const current=A.wallList(s),z=-9+18*f;if(current.some(b=>b.sinalRail&&Math.abs(b.z-b.sinalRail*z)>.03))s.walls=current.map(b=>b.sinalRail?{...b,z:b.sinalRail*z}:b);for(const p of s.players)if(!p.dead&&A.solid(s,p.x,p.z,.48))A.land(s,p);if(phase>6.5&&phase<8.5&&Math.floor(s.t*2)!==s.sinalWarn){s.sinalWarn=Math.floor(s.t*2);for(const b of s.walls.filter(b=>b.sinalRail))A.fx(s,{x:b.x,z:0},'#ffd573',2)}}}
 if(isGarden(s)){for(const v of s.sinalBridges||[])if(v.until&&v.until<=s.t){v.until=0;v.hits=0;A.fx(s,{x:0,z:v.z},'#a8eaff',1.5)}if(s.mode===2&&s.ball.owner<0&&Math.hypot(s.ball.vx,s.ball.vz)<.8&&!riverFree(s,s.ball.x,s.ball.z,.4)){const b=s.sinalBridges.find(v=>!v.until);if(b)s.ball.z=b.z;else s.ball.x=(s.ball.x<0?-1:1)*(river+1)}}
 A.sinalBallSafe800(s);
 for(const p of s.players){const f=p.sinalFlight;if(!f)continue;if(p.dead){p.sinalFlight=null;continue}const pose=sinalFlightPose800(s,f),u=pose.t;p.x=f.x+(f.tx-f.x)*u;p.z=f.z+(f.tz-f.z)*u;p.walk=false;if(pose.done){p.sinalFlight=null;A.land(s,p);A.fx(s,p,'#b9eefa',1)}}
};
A.sinalRig=(a,body,head,id,skin=0)=>{
 const zip=id===27,variant=Math.max(0,Math.min(zip?5:3,skin|0));
 // AIRA classic: rounded toy-like silhouettes, layered colors, articulated limbs.
 // Each costume changes accessories, weapons and silhouette; skin IDs stay intact.
 const zPal=[
  ['#e9edf2','#a9bbc7','#1c5962','#10313b','#26d4cc','#ffca60','#f7f5e8'],
  ['#d4faff','#77bdcc','#17344e','#13253d','#5afaff','#b2f7ff','#f4ffff'],
  ['#ead9ff','#a993da','#5d4787','#322c62','#81ffe9','#e4fffb','#f9f2ff'],
  ['#fff0ce','#d3b68c','#8e2540','#502038','#f9d17a','#ffd269','#fff8df'],
  ['#f4d8b5','#c29d79','#487f4d','#234c35','#ffb984','#fff1a0','#fff2d5'],
  ['#a9c1d4','#6e849e','#77324a','#291e3d','#ec6867','#f9c879','#eef6ff']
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
  // Zíper is now unmistakably a rabbit: tall soft ears, round cheeks,
  // bunny teeth and a tiny cotton tail. Existing jackets and needle remain.
  oval(head,shade,0,.06,-.06,1.26,1.16,1.05);
  oval(head,fur,0,.14,.025,1.34,1.11,1.12);
  for(const side of [-1,1]){
   // Round, elongated ears (one gently droops), unlike the previous fox triangles.
   const ear=group(head,side*.39,.54,-.10);ear.rotation.z=side===1?-.33:.14;ear.rotation.x=side===1?.12:-.06;
   oval(ear,shade,0,.42,-.025,.42,1.19,.36);
   oval(ear,fur,0,.49,.025,.40,1.14,.35);
   oval(ear,variant===1?'#80e5ef':variant===2?'#e3a9eb':'#f3a9b7',0,.48,.235,.22,.82,.075);
   oval(ear,cream,0,.74,.279,.11,.28,.030);
   // Expressive, bright eyes and a soft cheek ruff on each side.
   oval(head,cream,side*.39,-.18,.44,.53,.39,.34);
   const eyePad=seatEye800(head,side*.27,.14,.55);
   oval(eyePad,shade,side*.015,.008,-.008,.43,.51,.09).rotation.z=-side*.12;
   oval(eyePad,white,0,0,.024,.37,.45,.05);
   oval(eyePad,ink,0,-.005,.051,.24,.34,.024);
   oval(eyePad,accent,-side*.01,-.029,.066,.14,.19,.020,true);
   oval(eyePad,ink,-side*.015,-.005,.079,.08,.15,.014);
   oval(eyePad,white,-.055,.089,.091,.071,.081,.010,true);
   oval(head,'#f2a7b5',side*.43,-.16,.607,.19,.095,.045);
   link(head,deep,side*.12,.40,.55,side*.41,.43,.50,.030);
  }
  // Small pink nose, paired rabbit cheeks, buck teeth and a smiling lip.
  oval(head,cream,-.17,-.15,.58,.43,.38,.37);
  oval(head,cream,.17,-.15,.58,.43,.38,.37);
  oval(head,'#d27791',0,-.02,.79,.205,.151,.135);
  link(head,shade,0,-.08,.782,0,-.18,.786,.023);
  link(head,deep,-.15,-.208,.73,0,-.245,.77,.024);
  link(head,deep,0,-.245,.77,.15,-.208,.73,.024);
  for(const side of [-1,1]){
   oval(head,white,side*.065,-.265,.757,.116,.171,.065);
   for(let j=0;j<2;j++)link(head,shade,side*.25,-.16-j*.068,.69,side*.51,-.13-j*.08,.58,.012);
  }
  // A short, side-swept fringe leaves both long ears visible.
  for(let i=0;i<4;i++){
   const x=-.35+i*.18;
   oval(head,i%2?accent:coat,x,.53+.07*Math.sin(i*.65),.35,.39,.32,.42).rotation.z=-.46;
  }
  const tail=group(body,0,.49,-.49);
  oval(tail,shade,0,.005,-.09,.46,.48,.50);
  oval(tail,fur,-.09,.07,-.20,.32,.36,.32);
  oval(tail,cream,.09,.065,-.21,.34,.35,.34);
  oval(tail,cream,0,.18,-.23,.29,.30,.30);
  link(body,gold,0,.48,.42,0,1.20,.45,.027);
  for(let j=0;j<7;j++)oval(body,gold,j%2?.042:-.042,.53+j*.088,.47,.105,.055,.055);
  const pull=group(body,0,.96,.49);oval(pull,gold,0,0,0,.15,.23,.065);oval(pull,deep,0,.015,.041,.064,.105,.023);
  for(const side of [-1,1]){oval(body,deep,side*.355,.68,.36,.27,.18,.09);link(body,accent,side*.23,.68,.42,side*.47,.70,.35,.024)}
  link(gun,gold,0,0,.05,0,0,1.04,.048);
  cone(gun,gold,0,0,1.26,.19,.45,.19).rotation.x=Math.PI/2;
  oval(gun,gold,0,0,-.05,.22,.27,.13);oval(gun,deep,0,0,-.119,.092,.13,.027);
  if(variant===1){ // Neon: futuristic glasses, illuminated spine, energy bobbin.
   oval(head,deep,0,.17,.70,.96,.38,.195);oval(head,accent,0,.18,.815,.83,.23,.065,true);
   for(let i=-2;i<=2;i++)oval(head,white,i*.18,.19,.865,.065,.09,.025,true);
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
   cyl(head,gold,0,.70,-.03,.64,.13,.61);
   for(let i=0;i<7;i++){const ang=i*Math.PI/3.5;cone(head,gold,Math.cos(ang)*.26,.87,Math.sin(ang)*.25,.15,.30,.15)}
   gem(head,'#ff4c78',0,.79,.41,.20,.24,.11);
   oval(body,deep,0,.51,-.48,1.15,1.20,.19);oval(body,cream,0,1.20,-.28,1.08,.19,.70);
   for(const s of [-1,1]){oval(body,gold,s*.59,1.18,.05,.45,.23,.43);gem(body,'#ff537e',s*.32,.90,.42,.17,.17,.08)}
   gem(gun,gold,0,0,1.00,.42,.42,.39);gem(gun,'#ff537e',0,.05,1.16,.18,.20,.18);
  }else if(variant===4){
   // Costureira: straw bonnet, patchwork apron, thread spools and a flower.
   cyl(head,'#d8b477',0,.59,.02,1.38,.11,1.02);
   oval(head,'#f0ce88',0,.65,.02,.90,.24,.81);
   for(let i=0;i<5;i++){const q=i*6.283/5;oval(head,'#f48b72',.49+Math.cos(q)*.14,.64+Math.sin(q)*.12,.40,.19,.16,.11)}
   oval(head,'#ffe487',.49,.64,.48,.14);
   oval(body,'#fff2c7',0,.76,.44,.67,.69,.18);box(body,'#e6a677',0,.58,.55,.34,.22,.035);
   for(let i=0;i<4;i++)link(body,deep,-.24+i*.15,.52,.57,-.19+i*.15,.56,.57,.014);
   for(const side of [-1,1]){cyl(body,'#c19b6a',side*.38,.68,-.42,.30,.39,.30);for(let i=0;i<5;i++)cyl(body,side>0?'#ef9470':'#a5db89',side*.38,.55+i*.062,-.42,.33,.038,.33)}
   oval(gun,'#f0b96a',0,0,.18,.36,.30,.26);gem(gun,'#66bb80',0,0,1.04,.25,.25,.33);
  }else if(variant===5){
   // Corsária: tricorn hat, asymmetrical eye patch, coat tails, compass and rapier needle.
   oval(head,deep,0,.62,-.02,1.31,.24,1.04);
   for(const side of [-1,1])oval(head,deep,side*.50,.76,-.02,.41,.44,.91).rotation.z=side*.54;
   link(head,gold,-.57,.64,.46,.57,.64,.46,.032);
   oval(head,deep,-.27,.15,.78,.40,.40,.095);link(head,deep,-.58,.40,.60,.55,.01,.59,.035);
   gem(head,gold,.04,.70,.51,.20,.26,.09);
   for(const side of [-1,1]){oval(body,coat,side*.33,.44,-.47,.51,.85,.20).rotation.z=-side*.20;oval(body,gold,side*.60,1.14,.06,.43,.15,.39)}
   for(let i=0;i<3;i++)oval(body,gold,.31,.68+i*.18,.47,.11,.10,.06);
   oval(gun,gold,0,0,.19,.61,.14,.48);oval(gun,deep,0,0,.19,.44,.08,.30);
   gem(gun,accent,0,0,.84,.19,.19,.28);
  }
 }else{
  // Capybara musician: rounded muzzle, tiny ears, rich bandana, round drum.
  oval(head,shade,0,.08,-.05,1.38,1.02,1.26);
  oval(head,fur,0,.12,.035,1.44,1.04,1.28);
  for(const side of [-1,1]){
   oval(head,shade,side*.48,.63,-.13,.40,.42,.37);
   oval(head,fur,side*.48,.66,-.03,.28,.30,.27);
   oval(head,cream,side*.48,.66,.100,.18,.19,.075);
   const eyePad=seatEye800(head,side*.37,.16,.56);
   oval(eyePad,shade,side*.01,-.01,-.005,.35,.26,.075);
   oval(eyePad,ink,0,0,.035,.18,.22,.045);oval(eyePad,white,side*.03,.055,.066,.058,.061,.010,true);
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
// Jardim de Vidro 8.0.2: pure, deterministic animation from the existing
// seven-second bridge deadline. No extra game state, packets or collision rules.
const gardenCols802=12,gardenRows802=3,gardenSpan802=river*2+.45;
A.gardenPlate802=(bridge,t,col,row)=>{
 const broken=!!(bridge?.until>t),age=broken?A.clamp(7-(bridge.until-t),0,7):7;
 const order=col<gardenCols802/2?2*col:2*(gardenCols802-1-col)+1;
 const start=4+order*.205+row*.045,fallStart=.015*(col%4)+.022*row+.018*((col+row)%3);
 const rise=broken?A.clamp((age-start)/.65,0,1):1;
 return {broken,age,order,rise,fallStart,x:(col+.5-gardenCols802/2)*gardenSpan802/gardenCols802,z:(row+.5-gardenRows802/2)*bridgeWidth/gardenRows802};
};
let gardenWater802,gardenShared802;
function gardenRender802(root,s){
 // One procedural, animated surface: gently moving interference ripples,
 // broad reflective sheen and foam precisely at the two shores. No texture
 // downloads, pixel-readbacks or offscreen reflection pass.
 if(!gardenWater802){gardenWater802=new T.ShaderMaterial({
  uniforms:{clock:{value:0},halfWidth:{value:river},halfHeight:{value:s.H}},
  vertexShader:`varying vec2 waterUv;void main(){waterUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
  fragmentShader:`uniform float clock;uniform float halfWidth;uniform float halfHeight;varying vec2 waterUv;
   void main(){
    vec2 p=(waterUv-.5)*vec2(2.*halfWidth,2.*halfHeight);
    float t=clock;
    float a=sin(p.x*1.29+p.y*.72+t*1.65),b=sin(p.x*-.83+p.y*1.64-t*1.28);
    float c=sin(p.x*.42-p.y*.49+t*.68),d=sin(p.x*2.31+p.y*1.85+t*.82+a*.65);
    float fine=sin(p.x*4.18+p.y*5.6+t*2.1+c)+sin(p.x*3.24-p.y*3.7-t*1.82+b);
    float edge=halfWidth-abs(p.x),shallow=1.-smoothstep(.5,3.0,edge);
    vec3 col=mix(vec3(.035,.32,.45),vec3(.12,.58,.59),shallow);
    col+=vec3(.011,.027,.036)*(a+b+c)+vec3(.009,.017,.02)*fine;
    float glint=smoothstep(.76,.99,a*.43+b*.32+d*.25);
    float longRipple=pow(max(0.,sin(p.y*2.22+p.x*.43+t*1.12+c*.65)),23.);
    float crossRipple=pow(max(0.,sin(p.y*4.17-p.x*.84-t*1.83+b*.63)),25.);
    float reflected=(.10+.9*pow(max(0.,sin(p.x*.51+p.y*.29+t*.39)),3.));
    col+=vec3(.14,.26,.30)*glint+vec3(.09,.20,.24)*longRipple*reflected+vec3(.055,.105,.117)*crossRipple;
    float foam=(1.-smoothstep(.045,.18,abs(edge-(.22+.075*a+.04*b))))*(.60+.40*sin(p.y*1.4+t*.72)*sin(p.y*1.4+t*.72));
    col=mix(col,vec3(.71,.93,.85),foam*.77);
    gl_FragColor=vec4(clamp(col,0.,1.),1.);
   }`
 });}
 if(!gardenShared802){
  const box=new T.BoxGeometry(1,1,1),plane=new T.PlaneGeometry(1,1);
  const splinter=new T.Shape();splinter.moveTo(-.49,-.31);splinter.lineTo(.41,-.23);splinter.lineTo(-.09,.48);splinter.closePath();
  const shard=new T.ExtrudeGeometry(splinter,{depth:.035,bevelEnabled:true,bevelSize:.018,bevelThickness:.011,bevelSegments:1});shard.rotateX(-Math.PI/2);shard.translate(0,-.0175,0);
  const splash=new T.RingGeometry(.83,1,24);splash.rotateX(-Math.PI/2);
  gardenShared802={box,plane,shard,splash,frame:new T.MeshStandardMaterial({color:'#478e9c',roughness:.40,metalness:.19}),glass:new T.MeshStandardMaterial({color:'#b2f2fa',roughness:.21,metalness:.14,emissive:'#225a61',emissiveIntensity:.24}),shine:new T.MeshBasicMaterial({color:'#e7fffc',transparent:true,opacity:.72}),chip:new T.MeshStandardMaterial({color:'#ffffff',roughness:.28,metalness:.12}),foam:new T.MeshBasicMaterial({color:'#c4fff3',transparent:true,opacity:.56,depthWrite:false})};
 }
 const sh=gardenShared802;
 const water=new T.Mesh(sh.plane,gardenWater802);water.name='garden802-water';water.rotation.x=-Math.PI/2;water.scale.set(river*2,2*s.H,1);water.position.y=.049;root.add(water);
 const make=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'box',c,x,y,z,w,h,d,flat);
 for(const sign of [-1,1]){
  make(root,'#4b9994',sign*river,.03,0,.21,.08,2*s.H);
  make(root,'#b4e8dc',sign*(river-.12),.055,0,.065,.022,2*s.H,true);
 }
 const total=gardenCols802*gardenRows802;
 const mesh=(g,n,geo,mat,count)=>{const m=new T.InstancedMesh(geo,mat,count);m.name=n;m.count=0;m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);g.add(m);return m};
 return lanes.map((z,i)=>{
  const b=group(root,0,0,z),cracks=[];
  const frame=mesh(b,'garden802-plates',sh.box,sh.frame,total),glass=mesh(b,'garden802-glass',sh.box,sh.glass,total),shine=mesh(b,'garden802-glints',sh.box,sh.shine,total),chips=mesh(b,'garden802-shards',sh.shard,sh.chip,total*2),splashes=mesh(b,'garden802-splashes',sh.splash,sh.foam,total);
  for(let k=0;k<2;k++){const c=group(b,0,.26,0);for(let j=0;j<5;j++)make(c,'#efffff',(k?4.3:-4.8)+j*.37,0,(j-2)*.42,.065,.025,.58,true).rotation.y=j%2?.69:-.66;cracks.push(c)}
  return {b,frame,glass,shine,chips,splashes,cracks,dummy:new T.Object3D(),chipColor:new T.Color(),i};
 });
}
const gardenEase802=t=>t*t*(3-2*t);
function updateGarden802(s,bridges){
 gardenWater802.uniforms.clock.value=s.t;gardenWater802.uniforms.halfHeight.value=s.H;
 const w=gardenSpan802/gardenCols802,d=bridgeWidth/gardenRows802;
 for(const item of bridges){
  const {frame,glass,shine,chips,splashes,cracks,dummy,chipColor,i}=item,v=s.sinalBridges?.[i];let plates=0,fragments=0,splashCount=0;
  const write=(mesh,index,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>{dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix();mesh.setMatrixAt(index,dummy.matrix)};
  for(let col=0;col<gardenCols802;col++)for(let row=0;row<gardenRows802;row++){
   const p=A.gardenPlate802(v,s.t,col,row),{x,z,age,rise,broken,fallStart}=p;
   const cracking=broken&&age<fallStart;
   if(rise>0||cracking){
    const u=cracking?1:gardenEase802(rise),size=.33+.67*u,y=.060+.105*u;
    write(frame,plates,x,y,z,(w-.036)*size,.15*size,(d-.036)*size,0,0,0);
    write(glass,plates,x,y+.075*size,z,(w-.105)*size,.045*size,(d-.100)*size);
    write(shine,plates,x-w*.13*size,y+.104*size,z-d*.31*size,w*.34*size,.009,.038*size,0,0,.0);plates++;
   }
   if(!broken||rise>=1||cracking)continue;
   const splashAge=(age-fallStart-.54)/.56;
   if(splashAge>0&&splashAge<1&&col%2===row%2){const r=.12+splashAge*.67;write(splashes,splashCount++,A.clamp(x,-river+.1,river-.1),.085,z,r,1,r);}
   for(let k=0;k<2;k++){
    const seed=(col*37+row*13+k*23+i*17)%71,sign=k===0?-1:1;
    const fall=A.clamp((age-fallStart-(seed%5)*.014)/.71,0,1),drift=gardenEase802(fall),bob=fall===1?.014*Math.sin(age*2.7+seed):0;
    const scale=(.61+seed%5*.055)*(1-gardenEase802(rise));
    if(scale<.025)continue;
    const rawX=x+sign*w*.23+drift*Math.sin(seed*1.9)*.43,xx=rawX+(A.clamp(rawX,-river+.20,river-.20)-rawX)*drift,zz=z+sign*d*.20+drift*(.25+.46*Math.cos(seed))*(row===0?-1:row===2?1:sign);
    const yy=.165*(1-fall)+.077*fall+.27*Math.sin(Math.PI*fall)+bob;
    chips.setColorAt(fragments,chipColor.set(seed%3===0?'#d0f9f2':seed%3===1?'#83dce9':'#3f9ab0'));
    write(chips,fragments++,xx,yy,zz,w*scale,.72,d*scale,Math.sin(seed*.7)*1.7*Math.sin(Math.PI*fall)+.06*Math.sin(age+seed),sign*.55+drift*Math.sin(seed)*2.2,Math.cos(seed*.4)*1.35*Math.sin(Math.PI*fall));
   }
  }
  frame.count=glass.count=shine.count=plates;chips.count=fragments;splashes.count=splashCount;
  for(const m of [frame,glass,shine,chips,splashes])m.instanceMatrix.needsUpdate=true;if(chips.instanceColor)chips.instanceColor.needsUpdate=true;
  cracks.forEach((c,k)=>c.visible=!(v?.until>s.t)&&(v?.hits||0)>k);
 }
}
A.sinalRender=(s,sc)=>{
 if(!sc||A.large(s.mode))return;
 A.deviceRender800(s,sc);
 if(![13,14,15].includes(s.map))return;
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
  if(s.map===14)cache.bridges=gardenRender802(g,s);
  if(s.map===15){cache.pads=[];for(const sign of [-1,1]){const pad=group(g,sign*13,.08,0);shape(pad,'cyl','#244978',0,0,0,3.3,.13,3.3);shape(pad,'cyl','#61dff9',0,.075,0,2.8,.04,2.8,true);for(let j=0;j<3;j++)make(pad,'#e0fbff',0,.12,-.6+j*.6,1.2-j*.22,.04,.11,true).rotation.y=sign*.4;const rim=ring(pad,1.45,'#254f78',1,.28);rim.position.y=.24;const fan=group(pad,0,.21,0);shape(fan,'cyl','#244462',0,.02,0,.38,.13,.38);for(let j=0;j<5;j++){const blade=group(fan);blade.rotation.y=j*2*Math.PI/5;make(blade,'#e7faff',0,0,.62,.40,.085,1.05,true).rotation.y=.22;}cache.pads.push({pad,fan})}make(g,'#6c6489',0,3.42,0,2.1,.36,25)}
 }
 if(s.map===15)for(const {fan} of cache.pads)fan.rotation.y=s.t*13;
 if(s.map===13){for(const {sign,container} of cache.containers){const rail=(s.walls||A.maps[13].blocks).find(b=>b.sinalRail===-sign);container.visible=!!rail;if(rail)container.position.z=rail.z}const phase=s.t%10;for(const w of cache.warning)w.visible=phase>6.5&&phase<8.5&&Math.floor(s.t*4)%2===0;}
 if(s.map===14)updateGarden802(s,cache.bridges);
};

}

// Device models are static mesh groups; only their ring/fan rotation changes.
A.deviceRender800=(s,sc)=>{if(!sc||A.large(s.mode)||[22,23].includes(s.mode))return;
 let cache=sc.userData.devices800;if(!cache){cache=sc.userData.devices800=[];for(const q of (A.maps[s.map].features||[]).filter(f=>f.device800)){
  if(q.type===4&&s.mode===2)continue;const g=group(sc,q.x,.07,q.z),color=q.type===4?'#ffcf56':'#a782ff';
  shape(g,'cyl','#223149',0,.06,0,2.6,.20,2.6);shape(g,'cyl',color,0,.18,0,2.25,.08,2.25,true);shape(g,'cyl','#283c63',0,.24,0,1.88,.06,1.88);
  const spin=group(g,0,.31,0);if(q.type===5){for(let j=0;j<8;j++){const a=j*Math.PI/4;shape(spin,'gem',color,Math.cos(a)*.95,.07,Math.sin(a)*.95,.23,.36,.23,true)}shape(g,'cyl','#bfacff',0,.035,0,1.45,.015,1.45,true)}else{for(let j=0;j<4;j++){const blade=group(spin);blade.rotation.y=j*Math.PI/2;shape(blade,'box','#fff9c4',0,0,.52,.39,.075,.78,true)}shape(g,'cyl','#ffaa38',0,.37,0,.42,.16,.42,true)}
  cache.push({spin,type:q.type});
 }}for(const {spin,type} of cache){spin.rotation.y=s.t*(type===4?9:1.8);}
};
