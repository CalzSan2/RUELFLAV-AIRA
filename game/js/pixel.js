'use strict';
(()=>{
 const id=A.pixelId,phase=p=>p?.voidPhase||0,
 alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.flight&&!p.footballKnock911&&!p.dedeSpecter909&&p.fantomHostBy==null&&!p.fantomPossession,
 live=s=>s.winner===null&&!s.goalPause&&!s.penalties&&!s.breakTime&&(s.mode!==25||!s.defFootball804||s.defFootball804.phase==='play');
 const seeded=(seed)=>{let n=seed>>>0;return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};};
 const direction=a=>Math.atan2(Math.sin(a),Math.cos(a));
 A.pixelBasic=(s,p,u={},mod={})=>{
   const h=A.heroes[id],speed=20*(mod?.pixelSpeed||1),angle=Number.isFinite(p.angle)?p.angle:0,turns=p.evolved?3:2;
   const b={id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:Math.cos(angle)*speed,vz:Math.sin(angle)*speed,r:.26,life:h.range/speed+turns*.12,damage:h.damage*(p.boss?1.5:A.survival(s.mode)?.56:1),color:p.evolved?'#ff7ffc':'#64fff0',ticket:{},pixelShot:true,pixelAge:0,pixelTurns:0,pixelMaxTurns:turns,pixelNext:.15,pixelHidden:false,pixelTurnSign:(p.shotIndex||0)%2===0?1:-1,pixelAngle:angle,pixelSpeed:speed,voidPhase:phase(p),...A.shvSourceFields(p)};
   s.shots.push(b);return b;
 };
 // Hidden frames consume lifetime and remain at the same coordinates; no invisible
 // hit, wall traversal or homing collision may trigger during this short pause.
 A.pixelHiddenTick=(s,b,dt)=>{b.life=Math.max(0,b.life-dt);return b.life>1e-8&&!!A.attackActor(s,b);};
 A.pixelSteer=(s,b,dt)=>{
   if(!b.pixelShot)return;
   b.pixelAge+=dt;
   if(b.pixelHidden&&b.pixelAge+1e-8>=b.pixelReveal){
     b.pixelHidden=false;b.pixelTurns++;
     const old=b.pixelAngle;
     // Two sharp, alternating 55°/110° turns; the initial aiming direction
     // remains the centreline and the projectile never teleports through solids.
     b.pixelAngle=direction(old+b.pixelTurnSign*(b.pixelTurns===1?Math.PI*0.31:Math.PI*0.61));
     b.pixelTurnSign*=-1;
     b.vx=Math.cos(b.pixelAngle)*b.pixelSpeed;b.vz=Math.sin(b.pixelAngle)*b.pixelSpeed;
     b.pixelNext=b.pixelReveal+.15;
     A.fx(s,b,b.color,.68);
   }else if(!b.pixelHidden&&b.pixelTurns<b.pixelMaxTurns&&b.pixelAge+1e-8>=b.pixelNext){
     b.pixelHidden=true;b.pixelReveal=b.pixelNext+.12;A.fx(s,b,b.color,.37);
   }
 };
 const clearOwner=(s,p)=>{s.pixelZones=(s.pixelZones||[]).filter(z=>z.owner!==p.id);};
 const zoneValid=(s,z)=>{const p=s.players[z.owner];return p&&p.id===z.owner&&p.hero===id&&alive(p)&&live(s)&&p.deaths===z.death&&phase(p)===z.phase&&z.until>s.t+1e-8;};
 const usable=(s,p,z)=>alive(p)&&phase(p)===z.phase&&!(p.snGhostUntil>s.t)&&!(p.snFlightUntil>s.t)&&!p.spawnShield&&!(p.pixelWarpUntil>s.t)&&!p.footballKnock911;
 const safe=(s,p,z,x0,z0)=>{
   let x=x0,zz=z0;
   if(s.mode===2&&A.keeper904?.(p)){const w=A.keeperBounds904(s,p);x=w.sign*A.clamp(w.sign*x,w.min,w.max);zz=A.clamp(zz,-w.z,w.z);}
   const q={x,z:zz},gas=A.gasInfo704?.(s);
   if(Math.abs(x)>s.W-.75||Math.abs(zz)>s.H-.75||A.solid(s,x,zz,.68)||A.dist(p,q)<2.3||A.dist(z,q)<z.r+.55)return null;
   if(gas?.visible&&Math.hypot(x,zz)>gas.radius-.85)return null;
   if((s.pixelZones||[]).some(other=>other.until>s.t&&other.phase===z.phase&&A.dist(other,q)<other.r+.55))return null;
   if(s.players.some(other=>other!==p&&alive(other)&&phase(other)===phase(p)&&A.dist(other,q)<1.05))return null;
   if((s.boxes||[]).some(other=>!other.dead&&A.dist(other,q)<1.1))return null;
   return q;
 };
 A.pixelDestination=(s,p,z)=>{
   const seq=(z.warps||0)+1,rng=seeded(Math.imul(z.id,275604541)+Math.imul(p.id+1,1597334677)+Math.imul(seq,2246822519));
   for(let i=0;i<72;i++){const a=rng()*Math.PI*2,r=5+rng()*5,q=safe(s,p,z,p.x+Math.cos(a)*r,p.z+Math.sin(a)*r);if(q)return q;}
   // Narrow maps, obstacles and late safe circles can leave no valid landing.
   // Never force a teleport into a wall, goal or the lethal gas.
   return null;
 };
 A.pixelZoneTarget=(s,p,u={})=>{
   const a=Number.isFinite(u.a)?u.a:p.angle,
     d=Number.isFinite(u.distance)?A.clamp(u.distance,0,7):5,
     point={x:A.clamp(p.x+Math.cos(a)*d,-s.W+.9,s.W-.9),z:A.clamp(p.z+Math.sin(a)*d,-s.H+.9,s.H-.9)};
   A.land(s,point);return point;
 };
 A.pixelSuper=(s,p,boost=false,u={})=>{
   if(p.hero!==id||s.players[p.id]!==p||p.shvActor||p.collectorEcho||!alive(p)||!live(s))return false;
   const point=A.pixelZoneTarget(s,p,u);if(A.solid(s,point.x,point.z,.5))return false;
   clearOwner(s,p);
   const duration=(p.evolved?9:7)+(boost?2:0),z={id:++s.seq,owner:p.id,x:point.x,z:point.z,r:p.evolved?4.4:3.6,start:s.t,until:s.t+duration,death:p.deaths,phase:phase(p),color:p.evolved?'#f366ff':'#63ffec',warps:0,occupants:{}};
   s.pixelZones.push(z);A.fx(s,z,z.color,z.r);return true;
 };
 const warp=(s,p,z)=>{
   const q=A.pixelDestination(s,p,z);z.warps++;
   if(!q)return false;
   // The ball never teleports with the player. Release it at the source.
   if(s.ball?.owner===p.id){Object.assign(s.ball,{owner:-1,sender:p.id,x:p.x,z:p.z,vx:0,vz:0,vy:0,y:.51,air803:false,lock:.38});}
   A.fx(s,p,z.color,1.65);Object.assign(s.fx.at(-1),{pixelWarp:true,time:.48});p.x=q.x;p.z=q.z;p.vx=p.vz=0;p.dash=0;p.walk=false;p.queued=null;p.pixelWarpUntil=s.t+2;
   A.keeperConfine904?.(s,p);A.fx(s,p,z.color,1.65);Object.assign(s.fx.at(-1),{pixelWarp:true,time:.48});
   return true;
 };
 const tickZones=s=>{
   s.pixelZones=(s.pixelZones||[]).filter(z=>zoneValid(s,z));
   for(const z of s.pixelZones){
     const inside={};
     for(const p of s.players){if(!alive(p)||phase(p)!==z.phase||A.dist(p,z)>z.r)continue;
       const key=String(p.id),old=z.occupants[key];
       inside[key]=p.deaths;
       if(old===p.deaths||!usable(s,p,z))continue;
       if(warp(s,p,z))delete inside[key];
     }
     z.occupants=inside;
   }
 };
 A.pixelTickZones=tickZones;
 const spawn=A.spawn;A.spawn=(s,p)=>{if(s.players?.includes(p))clearOwner(s,p);delete p.pixelWarpUntil;return spawn(s,p);};
 const step=A.step;A.step=(s,inputs,dt)=>{s.pixelZones=(s.pixelZones||[]).filter(z=>zoneValid(s,z));const result=step(s,inputs,dt);tickZones(s);return result;};
})();
