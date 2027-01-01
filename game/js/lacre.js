'use strict';
(()=>{
 const id=A.lacreId,phase=p=>p?.voidPhase||0;
 const alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.flight&&!p.footballKnock911&&!p.dedeSpecter909&&p.fantomHostBy==null&&!p.fantomPossession;
 const live=s=>s.winner===null&&!s.goalPause&&!s.penalties&&!s.breakTime&&(s.mode!==25||!s.defFootball804||s.defFootball804.phase==='play');
 const real=(s,p)=>s.players[p.id]===p&&!p.shvActor&&!p.collectorEcho;
 const usable=(s,p,q)=>alive(q)&&q.team!==p.team&&phase(p)===phase(q)&&!q.shield&&!q.spawnShield&&!q.dash&&!(q.snGhostUntil>s.t)&&!(q.snFlightUntil>s.t)&&!A.brothers(q,p);
 A.lacreBasic=(s,p,u={},mod={})=>{
   const h=A.heroes[id],speed=19*(mod?.lacreSpeed||1),a=Number.isFinite(p.angle)?p.angle:0;
   const b={id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:Math.cos(a)*speed,vz:Math.sin(a)*speed,r:.25,life:h.range/speed,damage:h.damage*(p.boss?1.5:A.survival(s.mode)?.56:1),color:p.evolved?'#47f8d6':'#ffd08a',ticket:{lacreTape:true,lacreDeath:p.deaths,lacrePhase:phase(p),lacreEvo:!!p.evolved},lacreShot:true,voidPhase:phase(p),...A.shvSourceFields(p)};
   s.shots.push(b);return b;
 };
 const hit=A.hit;A.hit=(s,p,k,damage,ticket,...rest)=>{
   const before=p.hp,result=hit(s,p,k,damage,ticket,...rest);
   if(!ticket?.lacreTape||!k||k.hero!==id||!real(s,k)||!alive(k)||!live(s)||k.deaths!==ticket.lacreDeath||phase(k)!==ticket.lacrePhase||!s.players.includes(p)||!usable(s,k,p)||!(p.hp<before)||p.lacreRootUntil>s.t||p.lacreRootImmune>s.t)return result;
   const marks=p.lacreMarks??={},mark=marks[k.id],valid=mark&&mark.until>=s.t&&mark.death===k.deaths&&mark.phase===phase(k)&&mark.targetDeath===p.deaths;
   if(valid){
     delete marks[k.id];const duration=ticket.lacreEvo?1.1:.8;
     p.lacreRootUntil=s.t+duration;p.lacreRootImmune=p.lacreRootUntil+.85;p.lacreRootDeath=p.deaths;p.lacreRootPhase=phase(p);
     p.vx=p.vz=0;p.walk=false;A.fx(s,p,'#ffd08a',.8);Object.assign(s.fx.at(-1),{lacreRoot:true,time:.6});
   }else{
     marks[k.id]={until:s.t+(ticket.lacreEvo?4:3),death:k.deaths,phase:phase(k),targetDeath:p.deaths};
     A.fx(s,p,'#fbb95b',.5);
   }
   return result;
 };
 const pinned=(s,p)=>alive(p)&&live(s)&&p.lacreRootUntil>s.t&&p.lacreRootDeath===p.deaths&&p.lacreRootPhase===phase(p);
 const move=A.move;A.move=(s,p,dx,dz,r=.48)=>{if(pinned(s,p)){p.vx=p.vz=0;p.walk=false;return;}return move(s,p,dx,dz,r);};
 const walk=A.walkSpeed610;A.walkSpeed610=(s,p)=>pinned(s,p)?0:walk(s,p)*((p.lacreSlowUntil>s.t&&p.lacreSlowPhase===phase(p)&&p.lacreSlowDeath===p.deaths)?p.lacreSlowFactor:1);
 A.lacreStripTarget=(s,p,u={})=>{
   const a=Number.isFinite(u.a)?u.a:p.angle,d=Number.isFinite(u.distance)?A.clamp(u.distance,0,8):8,dx=Math.cos(a),dz=Math.sin(a),width=p.evolved?.98:.70;
   let len=0;for(let dist=.15;dist<=d+.001;dist+=.15){
     const x=p.x+dx*dist,z=p.z+dz*dist;
     if(Math.abs(x)>s.W-width||Math.abs(z)>s.H-width||A.solid(s,x,z,width*.85,p.team))break;len=dist;
   }
   return {x:p.x,z:p.z,ex:p.x+dx*len,ez:p.z+dz*len,width,len};
 };
 A.lacreSuper=(s,p,boost=false,u={})=>{
   if(p.hero!==id||!real(s,p)||!live(s)||!alive(p))return false;
   const line=A.lacreStripTarget(s,p,u);if(line.len<.75)return false;
   const z={...line,id:++s.seq,owner:p.id,phase:phase(p),death:p.deaths,start:s.t,until:s.t+(p.evolved?8:6)+(boost?2:0),slow:p.evolved?.50:.60,color:p.evolved?'#39e6ce':'#ffa642'};
   s.lacreStrips=(s.lacreStrips||[]).filter(v=>v.owner!==p.id);s.lacreStrips.push(z);
   A.fx(s,z,z.color,.7);return true;
 };
 const current=(s,z)=>{const p=s.players[z.owner];return p?.hero===id&&p.deaths===z.death&&phase(p)===z.phase&&alive(p)&&live(s)&&z.until>s.t;};
 const stripDistance=(z,p)=>{const dx=z.ex-z.x,dz=z.ez-z.z,den=dx*dx+dz*dz,t=den?A.clamp(((p.x-z.x)*dx+(p.z-z.z)*dz)/den,0,1):0;return Math.hypot(p.x-z.x-dx*t,p.z-z.z-dz*t)};
 A.lacreTick=s=>{
   s.lacreStrips=(s.lacreStrips||[]).filter(z=>current(s,z));
   for(const q of s.players){
     if(q.lacreMarks)for(const [owner,m] of Object.entries(q.lacreMarks)){const p=s.players[owner];if(!p||!alive(p)||m.until<s.t||p.deaths!==m.death||phase(p)!==m.phase||m.targetDeath!==q.deaths||phase(q)!==m.phase)delete q.lacreMarks[owner];}
     let slow=1;
     for(const z of s.lacreStrips){const p=s.players[z.owner];if(usable(s,p,q)&&stripDistance(z,q)<=z.width+.25)slow=Math.min(slow,z.slow);}
     if(slow<1){q.lacreSlowUntil=s.t+.16;q.lacreSlowFactor=slow;q.lacreSlowDeath=q.deaths;q.lacreSlowPhase=phase(q);}
   }
 };
 const spawn=A.spawn;A.spawn=(s,p)=>{delete p.lacreMarks;delete p.lacreRootUntil;delete p.lacreRootImmune;delete p.lacreSlowUntil;if(s.players?.includes(p))s.lacreStrips=(s.lacreStrips||[]).filter(z=>z.owner!==p.id);return spawn(s,p);};
 const step=A.step;A.step=(s,inputs,dt)=>{A.lacreTick(s);const result=step(s,inputs,dt);A.lacreTick(s);return result;};
})();
