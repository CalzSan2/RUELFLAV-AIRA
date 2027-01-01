'use strict';
(()=>{
 const id=A.prismaId,colors=['#ffc667','#7df3ff','#ff91d9','#a7afff','#b9ff8c'];
 const phase=p=>p?.voidPhase||0;
 const alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.flight&&!p.footballKnock911&&!p.dedeSpecter909&&p.fantomHostBy==null&&!p.fantomPossession;
 const live=s=>s.winner===null&&!s.goalPause&&!s.penalties&&!s.breakTime&&(s.mode!==25||!s.defFootball804||s.defFootball804.phase==='play');
 const scale=(s,p)=>p.boss?1.5:A.survival(s.mode)?.56:1;
 const aim=(p,u)=>Number.isFinite(u?.a)?u.a:Number.isFinite(p.angle)?p.angle:0;
 const pos=(p,a,d)=>({x:p.x+Math.cos(a)*d,z:p.z+Math.sin(a)*d});
 const line=(s,p,q,a,range,r,color,damage)=>{
  let d=0;while(d<range-1e-8){const k=Math.min(range,d+.08),x=q.x+Math.cos(a)*k,z=q.z+Math.sin(a)*k;if(Math.abs(x)>s.W-.03||Math.abs(z)>s.H-.03||A.solid(s,x,z,r*.65,p.team))break;d=k;}
  return {x:q.x,z:q.z,tx:q.x+Math.cos(a)*d,tz:q.z+Math.sin(a)*d,a,range:d,r,color,damage};
 };
 const guide=q=>({kind:'line',x:q.x,z:q.z,a:q.a,range:q.range,r:q.r});
 const ownedZone=(s,p)=>(s.prismaZones||[]).find(z=>z.owner===p.id&&z.death===p.deaths&&z.phase===phase(p)&&z.until>s.t);
 const basicPlan=(s,p,u={},mod={})=>{
  const a=aim(p,u),d=A.clamp(Number.isFinite(u.distance)?u.distance:5,.9,6),zone=ownedZone(s,p),
    selected=pos(p,a,A.clamp(Number.isFinite(u.distance)?u.distance:5,.9,7.2)),
    link=zone&&A.dist(selected,zone)<=.90&&A.dist(p,zone)<=7.2&&A.attackClear(s,p,zone,.22,p.team),
    dist=link?A.dist(p,zone):d,width=.21+(mod?.prismaWidth||0),base=A.heroes[id].damage*scale(s,p);
  let angle=link?Math.atan2(zone.z-p.z,zone.x-p.x):a;
  // For a far target, the normal form places its mirror at the appropriate
  // angular offset so one of its two reflected beams actually reaches the
  // selected ground point. The same deterministic geometry powers the aim
  // preview, quick attack and bots; choose the clear side if a wall blocks one.
  if(!link&&!p.evolved&&Number.isFinite(u.distance)&&u.distance>6.05){
   const theta=.88,max=Math.sqrt(61+60*Math.cos(theta)),D=Math.min(max,u.distance);
   const branch=Math.max(0,-6*Math.cos(theta)+Math.sqrt(Math.max(0,D*D-36*Math.sin(theta)**2)));
   const beta=Math.atan2(branch*Math.sin(theta),6+branch*Math.cos(theta));
   for(const sign of [1,-1]){
    const candidate=a-sign*beta,stem=line(s,p,p,candidate,6,width,'#e4fdff',base),point={x:stem.tx,z:stem.tz},
      outgoing=line(s,p,point,candidate+sign*theta,Math.max(0,branch),width,colors[1],base*.77);
    if(sign===1)angle=candidate;
    if(stem.range>=5.999&&outgoing.range>=branch-.05){angle=candidate;break;}
   }
  }
  const first=line(s,p,p,angle,dist,width,'#e4fdff',base),
    point={x:first.tx,z:first.tz},reached=first.range+1e-6>=dist;
  // The mirror cannot be placed on the opposite side of a wall. A short beam
  // still reaches the obstacle; its outgoing segments start on the near face.
  const snapped=link&&reached,spread=snapped?
    (p.evolved?[-1.15,-.58,0,.58,1.15]:[-1.15,-.40,.40,1.15]):
    (p.evolved?[-.88,0,.88]:[-.88,.88]);
  const reach=snapped?5.0:Math.max(3.15,Math.min(5.0,11-first.range));
  const branches=spread.map((off,i)=>line(s,p,point,angle+off,reach,width+(snapped?.04:0),colors[i%colors.length],base*(snapped?.94:.77)));
  return {angle,point,linked:!!snapped,segments:[first,...branches].filter(q=>q.range>.06)};
 };
 const makeCast=(s,p,plan,mode='basic',damageDelay=.25,zoneId=null)=>{
  const q={id:++s.seq,owner:p.id,x:plan.point.x,z:plan.point.z,phase:phase(p),death:p.deaths,start:s.t,
   fireAt:s.t+damageDelay,until:s.t+damageDelay+.30,segments:plan.segments,evolved:!!p.evolved,mode,fired:false,zoneId,ticket:mode==='pulse'?null:{},...A.shvSourceFields(p)};
  (s.prismaCasts??=[]).push(q);return q;
 };
 A.prismaBasic=(s,p,u={},mod={})=>{
  const plan=basicPlan(s,p,u,mod);
  return makeCast(s,p,plan,plan.linked?'linked':'basic',plan.linked?.20:.25);
 };
 A.prismaTarget=(s,p,u={})=>{
  const a=aim(p,u),d=Number.isFinite(u.distance)?A.clamp(u.distance,0,7):5;
  const q={x:A.clamp(p.x+Math.cos(a)*d,-s.W+.8,s.W-.8),z:A.clamp(p.z+Math.sin(a)*d,-s.H+.8,s.H-.8)};
  A.land(s,q);
  if(!A.solid(s,q.x,q.z,.42,p.team)&&A.dist(p,q)<=7.7)return q;
  for(let r=d;r>=0;r-=.25){const x=A.clamp(p.x+Math.cos(a)*r,-s.W+.8,s.W-.8),z=A.clamp(p.z+Math.sin(a)*r,-s.H+.8,s.H-.8);if(!A.solid(s,x,z,.42,p.team))return {x,z};}
  return {x:p.x,z:p.z};
 };
 A.prismaSuper=(s,p,boost=false,u={})=>{
  if(!alive(p)||!live(s)||!s.players.includes(p))return false;
  const q=A.prismaTarget(s,p,u);if(A.solid(s,q.x,q.z,.42,p.team)||A.dist(p,q)>7.7)return false;
  const total=(p.evolved?6:5)+(boost?2:0),zone={id:++s.seq,owner:p.id,x:q.x,z:q.z,r:p.evolved?5.2:4.5,start:s.t,next:s.t+.36,until:s.t+.36+total*1.12,shots:0,total,angle:aim(p,u),phase:phase(p),death:p.deaths,color:p.evolved?'#f4bcff':'#8bf6ff',evolved:!!p.evolved};
  s.prismaZones=(s.prismaZones||[]).filter(z=>z.owner!==p.id);s.prismaZones.push(zone);A.fx(s,q,zone.color,1.2);return true;
 };
 A.prismaAim=(s,p,u={},power=false)=>{
  if(power){const q=A.prismaTarget(s,p,u),r=p.evolved?5.2:4.5;return [{kind:'circle',x:q.x,z:q.z,r},{kind:'lob',x:p.x,z:p.z,tx:q.x,tz:q.z}];}
  const mod=p.gearReady65>s.t?A.basicGear65[id]?.[1]:null,q=basicPlan(s,p,u,mod);
  return [{kind:'circle',x:q.point.x,z:q.point.z,r:q.linked?.70:.42},...q.segments.map(guide)];
 };
 const intersects=(seg,v)=>{
  const dx=seg.tx-seg.x,dz=seg.tz-seg.z,len=Math.hypot(dx,dz);if(len<.01)return false;
  const k=A.clamp(((v.x-seg.x)*dx+(v.z-seg.z)*dz)/(len*len),0,1);
  const margin=v.vault?1.4:v.boss?1:.55;
  return Math.hypot(v.x-(seg.x+dx*k),v.z-(seg.z+dz*k))<=seg.r+margin;
 };
 const castDamage=(s,q,p)=>{
  const targets=A.damageTargets(s,p);
  for(const v of new Set(targets)){
   if(!v||!A.superVulnerable(v,p)||(!v.box&&!v.vault&&phase(v)!==q.phase))continue;
   let damage=0;
   for(const seg of q.segments)if(intersects(seg,v)&&A.attackClear(s,{x:seg.x,z:seg.z,team:p.team},v,.10,p.team))damage=Math.max(damage,seg.damage);
   // A single target can be inside several overlapping colours but is damaged
   // once per attack. Same ticket across simultaneous targets = 1 Super credit.
   if(damage>0)A.hit(s,v,p,damage,q.ticket);
  }
 };
 A.prismaTick=s=>{
  if(!(s.prismaZones?.length||s.prismaCasts?.length))return;
  if(!live(s)){s.prismaZones=[];s.prismaCasts=[];return}
  s.prismaZones=(s.prismaZones||[]).filter(z=>{const p=s.players[z.owner];return alive(p)&&p.deaths===z.death&&phase(p)===z.phase&&z.until>s.t;});
  for(const z of s.prismaZones){
   if(z.shots>=z.total||s.t+1e-8<z.next)continue;
   const p=s.players[z.owner],angle=z.angle+z.shots*Math.PI/5,
     segments=Array.from({length:3},(_,i)=>line(s,p,z,angle+i*Math.PI*2/3,z.r,.27,colors[(i+z.shots)%colors.length],650*scale(s,p)));
   makeCast(s,p,{point:z,segments},'pulse',.32,z.id);
   z.shots++;z.next+=1.12;
  }
  s.prismaCasts=(s.prismaCasts||[]).filter(q=>{
   if(q.until<=s.t)return false;
   if(q.fired)return true;
   const p=A.attackActor(s,q,true);if(!alive(p)||p.deaths!==q.death||phase(p)!==q.phase)return false;
   if(q.zoneId!=null&&!(s.prismaZones||[]).some(z=>z.id===q.zoneId))return false;
   if(s.t+1e-8>=q.fireAt){q.fired=true;castDamage(s,q,p);A.fx(s,q,q.mode==='pulse'?'#fff4b7':'#d7efff',q.mode==='linked'?1.2:.70);}
   return true;
  });
 };
 const step=A.step;A.step=(s,inputs,dt)=>{const ret=step(s,inputs,dt);A.prismaTick(s);return ret};
})();
