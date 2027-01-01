'use strict';
(()=>{
 const id=A.lacreId,phase=p=>p?.voidPhase||0;
 const alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.flight&&!p.footballKnock911&&!p.dedeSpecter909&&p.fantomHostBy==null&&!p.fantomPossession;
 const live=s=>s.winner===null&&!s.goalPause&&!s.penalties&&!s.breakTime&&(s.mode!==25||!s.defFootball804||s.defFootball804.phase==='play');
 const real=(s,p)=>s.players[p.id]===p&&!p.shvActor&&!p.collectorEcho;
 const usable=(s,p,q)=>alive(q)&&q.team!==p.team&&phase(p)===phase(q)&&!q.shield&&!q.spawnShield&&!q.dash&&!(q.snGhostUntil>s.t)&&!(q.snFlightUntil>s.t)&&!A.brothers(q,p);
 const segment=(s,p,x,z,a,d,width)=>{
   const dx=Math.cos(a),dz=Math.sin(a);let len=0;
   for(let i=.10;i<=d+.001;i+=.10){const qx=x+dx*i,qz=z+dz*i;if(Math.abs(qx)>s.W-width||Math.abs(qz)>s.H-width||A.solid(s,qx,qz,width,p.team))break;len=i;}
   return {x,z,ex:x+dx*len,ez:z+dz*len,width,len,a};
 };
 A.lacreBasicTarget=(s,p,u={})=>segment(s,p,p.x,p.z,Number.isFinite(u.a)?u.a:p.angle,A.heroes[id].range,.28);
 // Advance the real tape tip, not a flying projectile. Nearest physical
 // contact clips the ribbon and consumes the single hit of this cast.
 const contact=(s,p,z,distance)=>{
   const dx=Math.cos(z.a),dz=Math.sin(z.a);
   const targets=[...new Set([...A.damageTargets(s,p),...(s.boxes||[]),...(s.mode===9&&s.target?[s.target]:[])])];
   return targets.map(q=>({q,along:(q.x-z.x)*dx+(q.z-z.z)*dz,side:Math.abs((q.z-z.z)*dx-(q.x-z.x)*dz)}))
    .filter(({q,along,side})=>((s.mode===9&&q===s.target)||((q.box&&!q.dead)||usable(s,p,q)))&&along>=.12&&along<=distance+.35&&side<z.width+(q.vault?1.15:q.boss?1:.52)&&A.attackClear(s,z,q,.18,p.team))
    .sort((a,b)=>a.along-b.along)[0]?.q;
 };
 const attach=(s,p,q,cast,duration,radius,color)=>{
   if(!s.players.includes(q)||!usable(s,p,q)||q.lacreTapeImmune919>s.t)return false;
   const anchor={x:q.x,z:q.z},key=++s.seq;
   q.lacreAnchor919={id:key,owner:p.id,ownerDeath:p.deaths,death:q.deaths,phase:phase(q),x:anchor.x,z:anchor.z,radius,until:s.t+duration};
   q.lacreTapeImmune919=s.t+duration+.55;
   (s.lacreStrips??=[]).push({...anchor,ex:q.x,ez:q.z,width:.15,id:key,castId:cast,kind:'tether',target:q.id,targetDeath:q.deaths,owner:p.id,death:p.deaths,phase:phase(p),start:s.t,until:s.t+duration,color,radius});
   A.fx(s,q,color,.9);Object.assign(s.fx.at(-1),{lacreRoot:true,time:.45});
   return true;
 };
 A.lacreBasic=(s,p,u={},mod={})=>{
   const plan=A.lacreBasicTarget(s,p,{a:p.angle}),color=p.evolved?'#41f5d4':'#ffd17b',id919=++s.seq;
   const z={...plan,ex:plan.x,ez:plan.z,id:id919,castId:id919,kind:'lash',owner:p.id,death:p.deaths,phase:phase(p),start:s.t,until:s.t+.49,extend:.21/(mod?.lacreSpeed||1),color,evolved:!!p.evolved,damage:A.heroes[id].damage*(p.boss?1.5:A.survival(s.mode)?.56:1),ticket:{lacreTape:true}};
   if(plan.len<.12)return false;
   if(!real(s,p)){
     const q=contact(s,p,z,plan.len);if(q){if(s.mode===9&&q===s.target)A.droneHit(s,p);else A.hit(s,q,p,z.damage,z.ticket);}return true;
   }
   (s.lacreStrips??=[]).push(z);return z;
 };
 const anchorValid=(s,p,a=p.lacreAnchor919)=>{const owner=a&&s.players[a.owner];return !!(a&&alive(p)&&live(s)&&a.until>s.t&&a.death===p.deaths&&a.phase===phase(p)&&owner?.hero===id&&alive(owner)&&owner.deaths===a.ownerDeath&&phase(owner)===a.phase&&Math.hypot(p.x-a.x,p.z-a.z)<a.radius+1.3);};
 const move=A.move;A.move=(s,p,dx,dz,r=.48)=>{
   const a=p.lacreAnchor919;
   if(!anchorValid(s,p,a)){if(a)delete p.lacreAnchor919;return move(s,p,dx,dz,r);}
   // Elastic leash: never pin to a point or yank through walls. Within the
   // radius all movement is free; the taut tape limits only outward motion.
   const vx=p.x+dx-a.x,vz=p.z+dz-a.z,d=Math.hypot(vx,vz);
   if(d>a.radius){dx=a.x+vx*a.radius/d-p.x;dz=a.z+vz*a.radius/d-p.z;}
   return move(s,p,dx,dz,r);
 };
 A.lacreStripTarget=(s,p,u={})=>{
   const a=Number.isFinite(u.a)?u.a:p.angle,d=Number.isFinite(u.distance)?A.clamp(u.distance,0,8):8;
   return segment(s,p,p.x,p.z,a,d,p.evolved?.58:.45);
 };
 A.lacreTrapPlan=(s,p,u={})=>{
   const a=Number.isFinite(u.a)?u.a:p.angle,d=Number.isFinite(u.distance)?A.clamp(u.distance,0,8):8,w=p.evolved?.58:.45;
   const segments=[];let x=p.x,z=p.z;
   for(const bend of [-.43,.86,-.43]){
     const q=segment(s,p,x,z,a+bend,d/2.8,w);
     if(q.len<.35)break;segments.push(q);x=q.ex;z=q.ez;
     if(q.len<d/2.8-.15)break;
   }
   return segments;
 };
 A.lacreSuper=(s,p,boost=false,u={})=>{
   if(p.hero!==id||!real(s,p)||!live(s)||!alive(p))return false;
   const parts=A.lacreTrapPlan(s,p,u);if(!parts.length)return false;
   const castId=++s.seq;
   s.lacreStrips=(s.lacreStrips||[]).filter(v=>v.owner!==p.id||v.kind!=='trap');
   parts.forEach((q,i)=>s.lacreStrips.push({...q,id:++s.seq,castId,kind:'trap',part:i,owner:p.id,phase:phase(p),death:p.deaths,start:s.t+i*.09,until:s.t+(p.evolved?8:6)+(boost?2:0),evolved:!!p.evolved,color:p.evolved?'#3aefc6':'#ffa23c'}));
   A.fx(s,p,p.evolved?'#40eec6':'#ffc058',1.15);return true;
 };
 const current=(s,z)=>{const p=s.players[z.owner];return p?.hero===id&&p.deaths===z.death&&phase(p)===z.phase&&alive(p)&&live(s)&&z.until>s.t;};
 const stripDistance=(z,p)=>{const dx=z.ex-z.x,dz=z.ez-z.z,den=dx*dx+dz*dz,t=den?A.clamp(((p.x-z.x)*dx+(p.z-z.z)*dz)/den,0,1):0;return Math.hypot(p.x-z.x-dx*t,p.z-z.z-dz*t)};
 A.lacreTick=s=>{
   s.lacreStrips=(s.lacreStrips||[]).filter(z=>current(s,z));
   for(const z of [...s.lacreStrips]){
     const p=s.players[z.owner];
     if(z.kind==='lash'){
       const age=Math.max(0,s.t-z.start),pct=z.hit?Math.max(0,1-(age-z.hitAge)/.20):age<=z.extend?age/z.extend:Math.max(0,(z.until-s.t)/(z.until-z.start-z.extend));
       let distance=z.hit?z.hitDist*pct:z.len*pct;
       if(!z.hit&&age<=z.extend+.08){
         const q=contact(s,p,z,Math.min(z.len,z.len*Math.min(1,age/z.extend)));
         if(q){z.hit=true;z.hitAge=age;z.hitDist=Math.min(z.len,A.dist(z,q));z.until=s.t+.20;distance=z.hitDist;
           if(s.mode===9&&q===s.target)A.droneHit(s,p);else{const hp=q.hp;A.hit(s,q,p,z.damage,z.ticket);if(q.hp<hp&&!q.dead)attach(s,p,q,z.castId,z.evolved?1.65:1.25,z.evolved?1.4:1.65,z.color);}
         }
       }
       z.ex=z.x+Math.cos(z.a)*distance;z.ez=z.z+Math.sin(z.a)*distance;
     }else if(z.kind==='tether'){
       const q=s.players[z.target];if(!q||!anchorValid(s,q)||q.lacreAnchor919.id!==z.id){z.until=s.t;continue;}
       z.ex=q.x;z.ez=q.z;
     }else if(z.kind==='trap'){
       z.progress=A.clamp((s.t-z.start)/.18,0,1);if(z.progress<1)continue;
       for(const q of s.players){if(!usable(s,p,q)||stripDistance(z,q)>z.width+.3)continue;
         const used=q.lacreTrapHits919??={};if(used[z.castId]>s.t)continue;
         if(attach(s,p,q,z.castId,z.evolved?1.95:1.55,z.evolved?1.15:1.35,z.color))used[z.castId]=z.until;
       }
     }
   }
   for(const q of s.players){if(q.lacreAnchor919&&!anchorValid(s,q))delete q.lacreAnchor919;if(q.lacreTrapHits919)for(const [k,t] of Object.entries(q.lacreTrapHits919))if(t<=s.t)delete q.lacreTrapHits919[k];}
 };
 const spawn=A.spawn;A.spawn=(s,p)=>{delete p.lacreAnchor919;delete p.lacreTapeImmune919;delete p.lacreTrapHits919;if(s.players?.includes(p))s.lacreStrips=(s.lacreStrips||[]).filter(z=>z.owner!==p.id&&z.target!==p.id);return spawn(s,p);};
 const step=A.step;A.step=(s,inputs,dt)=>{const result=step(s,inputs,dt);A.lacreTick(s);return result;};
 const aim=A.aimPlan;A.aimPlan=(s,p,u={},power=false)=>{
   if((power?(p.stolen??p.hero):p.hero)!==id)return aim(s,p,u,power);
   const plans=power?A.lacreTrapPlan(s,p,u):[A.lacreBasicTarget(s,p,u)];
   return plans.map(q=>({kind:'line',x:q.x,z:q.z,a:q.a,range:q.len,r:q.width}));
 };
})();
