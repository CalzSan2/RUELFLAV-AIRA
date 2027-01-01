'use strict';
(()=>{
 const id=A.prismaId,colors=['#ffc667','#7df3ff','#ff91d9','#a7afff','#b9ff8c'];
 const alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.flight&&!p.footballKnock911&&!p.dedeSpecter909&&p.fantomHostBy==null&&!p.fantomPossession;
 const live=s=>s.winner===null&&!s.goalPause&&!s.penalties&&!s.breakTime&&(s.mode!==25||!s.defFootball804||s.defFootball804.phase==='play');
 const scale=(s,p)=>p.boss?1.5:A.survival(s.mode)?.56:1;
 const ray=(p,a,r,damage,color,kind,ticket={})=>({owner:p.id,x:p.x,z:p.z,vx:Math.cos(a)*20,vz:Math.sin(a)*20,r:.19,life:r/20,damage,color,ticket,prismaShot:kind,voidPhase:p.voidPhase||0,...A.shvSourceFields(p)});
 const profile=(p,mod={})=>({split:Math.max(4,5-(mod?.prismaEarly||0)),range:11,spread:p.evolved?[[-.72,230,3],[-.36,350,2],[0,540,1],[.36,350,0],[.72,230,4]]:[[-.36,350,2],[0,540,1],[.36,350,0]]});
 A.prismaBasic=(s,p,u={},mod={})=>{
  const q=profile(p,mod),a=Number.isFinite(p.angle)?p.angle:0,b=ray(p,a,q.range,A.heroes[id].damage*scale(s,p),'#e3fbff','seed',{});
  Object.assign(b,{id:++s.seq,r:.26,prismaSplitLife:(q.range-q.split)/20,prismaSpread:q.spread,prismaScale:scale(s,p)});s.shots.push(b);return b;
 };
 A.prismaTarget=(s,p,u={})=>{
  const a=Number.isFinite(u.a)?u.a:p.angle||0,d=Number.isFinite(u.distance)?A.clamp(u.distance,0,7):5;
  const q={x:A.clamp(p.x+Math.cos(a)*d,-s.W+.8,s.W-.8),z:A.clamp(p.z+Math.sin(a)*d,-s.H+.8,s.H-.8)};
  A.land(s,q);
  // A giant wall may displace the proposed landing outside casting reach.
  // Keep the landing and preview identical by falling back along the cast.
  if(!A.solid(s,q.x,q.z,.42,p.team)&&A.dist(p,q)<=7.7)return q;
  for(let r=d;r>=0;r-=.25){const x=A.clamp(p.x+Math.cos(a)*r,-s.W+.8,s.W-.8),z=A.clamp(p.z+Math.sin(a)*r,-s.H+.8,s.H-.8);if(!A.solid(s,x,z,.42,p.team))return {x,z};}
  return {x:p.x,z:p.z};
 };
 A.prismaSuper=(s,p,boost=false,u={})=>{
  if(!alive(p)||!live(s)||!s.players.includes(p))return false;
  const q=A.prismaTarget(s,p,u);if(A.solid(s,q.x,q.z,.42,p.team)||A.dist(p,q)>7.7)return false;
  const total=(p.evolved?6:5)+(boost?2:0),zone={id:++s.seq,owner:p.id,x:q.x,z:q.z,r:p.evolved?5.2:4.5,start:s.t,next:s.t+.45,until:s.t+total+.45,shots:0,total,angle:Number.isFinite(u.a)?u.a:p.angle||0,phase:p.voidPhase||0,death:p.deaths,color:p.evolved?'#f4bcff':'#8bf6ff',evolved:!!p.evolved};
  s.prismaZones=(s.prismaZones||[]).filter(z=>z.owner!==p.id);s.prismaZones.push(zone);A.fx(s,q,zone.color,1.2);return true;
 };
 const line=(s,p,q,a,range,r)=>{
  let d=0;while(d<range-1e-8){const k=Math.min(range,d+.10),x=q.x+Math.cos(a)*k,z=q.z+Math.sin(a)*k;if(Math.abs(x)>s.W||Math.abs(z)>s.H||A.solid(s,x,z,r*.65,p.team))break;d=k;}
  return {kind:'line',x:q.x,z:q.z,a,range:d,r};
 };
 A.prismaAim=(s,p,u={},power=false)=>{
  const a=Number.isFinite(u.a)?u.a:p.angle||0;
  if(power){const q=A.prismaTarget(s,p,u),r=p.evolved?5.2:4.5;return [{kind:'circle',x:q.x,z:q.z,r},{kind:'lob',x:p.x,z:p.z,tx:q.x,tz:q.z}];}
  const mod=p.gearReady65>s.t?A.basicGear65[id]?.[1]:null,spec=profile(p,mod),first=line(s,p,p,a,spec.split,.26),arr=[first];
  if(first.range>=spec.split-1e-7){const q={x:p.x+Math.cos(a)*spec.split,z:p.z+Math.sin(a)*spec.split};for(const [d] of spec.spread)arr.push(line(s,p,q,a+d,spec.range-spec.split,.19));}
  return arr;
 };
 A.prismaTick=s=>{
  if(!live(s)){s.prismaZones=[];return}
  const children=[];
  for(const b of s.shots){
   if(b.prismaShot!=='seed'||b.life>b.prismaSplitLife+1e-7||b.life<=0)continue;
   const owner=A.attackActor(s,b);if(!owner){b.life=0;continue}
   const a=Math.atan2(b.vz,b.vx),point={...owner,x:b.x,z:b.z,voidPhase:b.voidPhase};
   for(const [d,n,i] of b.prismaSpread){const q=ray(point,a+d,b.life*20,n*b.prismaScale,colors[i],'beam',b.ticket);children.push({...q,id:++s.seq,...A.shvSourceFields(b)})}
   b.life=0;A.fx(s,b,'#c3efff',.65);
  }
  if(children.length||s.shots.some(b=>b.prismaShot==='seed'&&b.life<=0))s.shots=s.shots.filter(b=>b.prismaShot!=='seed'||b.life>1e-8).concat(children);
  s.prismaZones=(s.prismaZones||[]).filter(z=>{const p=s.players[z.owner];return alive(p)&&p.deaths===z.death&&(p.voidPhase||0)===z.phase&&z.until>s.t&&z.shots<z.total;});
  for(const z of s.prismaZones){
   if(s.t+1e-8<z.next)continue;
   const owner=s.players[z.owner],angle=z.angle+z.shots*Math.PI/6,point={...owner,x:z.x,z:z.z},ticket=null;
   // Native projectile collision prevents rays from going through walls. The
   // Super does not recharge itself through its own rotating rays.
   for(let i=0;i<3;i++){const q=ray(point,angle+i*Math.PI*2/3,z.r,550*scale(s,owner),colors[(i+z.shots)%colors.length],'pulse',ticket);q.id=++s.seq;s.shots.push(q)}
   z.shots++;z.next+=1;A.fx(s,z,z.color,.85);
  }
 };
 const step=A.step;A.step=(s,inputs,dt)=>{const ret=step(s,inputs,dt);A.prismaTick(s);return ret};
})();
