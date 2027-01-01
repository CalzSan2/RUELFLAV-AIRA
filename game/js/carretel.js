'use strict';
(()=>{
 const id=A.carretelId,h=A.heroes[id],phase=p=>p?.voidPhase||0;
 const alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.flight&&!p.footballKnock911&&!p.dedeSpecter909&&p.fantomHostBy==null&&!p.fantomPossession;
 const active=s=>s.winner===null&&!s.goalPause&&!s.penalties&&!s.breakTime&&(s.mode!==25||!s.defFootball804||s.defFootball804.phase==='play');
 const real=(s,p)=>s.players[p.id]===p&&!p.collectorEcho&&!p.shvActor;
 const same=(a,b)=>phase(a)===phase(b);
 const threadColor=p=>p.evolved?'#ffe097':'#80edf0';
 const sign=p=>((p.shotIndex||0)%2?1:-1);
 const position=(ox,oz,a,d,evo,side)=>{
   // A sewing stitch: alternate on each side, with identical analytic path for aim and flight.
   const zig=side*(evo?.86:.65)*Math.sin(d*Math.PI/1.75);
   return {x:ox+Math.cos(a)*d-Math.sin(a)*zig,z:oz+Math.sin(a)*d+Math.cos(a)*zig};
 };
 A.carretelAim=(s,p,u={})=>{
   const a=Number.isFinite(u.a)?u.a:p.angle,side=sign({...p,shotIndex:(p.shotIndex||0)+1}),distance=h.range*(Number.isFinite(u.pitch)?Math.cos(A.clamp(u.pitch,-.73,1.17)):1),pts=[{x:p.x,z:p.z}];
   for(let d=.10;d<=distance+.1;d+=.1){const q=position(p.x,p.z,a,Math.min(d,distance),p.evolved,side);if(Math.abs(q.x)>s.W||Math.abs(q.z)>s.H||A.solid(s,q.x,q.z,.25*.65,p.team))break;pts.push(q);}
   return [{kind:'curve',points:pts,r:.25,trajectory919:'carretel'}];
 };
 A.carretelBasic=(s,p,u={},mod={})=>{
   const a=Number.isFinite(p.angle)?p.angle:0,speed=18,evolved=!!p.evolved,ticket={},healed={};
   const b={id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:Math.cos(a)*speed,vz:Math.sin(a)*speed,r:.25,life:h.range/speed,damage:h.damage*(p.boss?1.5:A.survival(s.mode)?.56:1),color:threadColor(p),ticket,carretelThread:true,carretelHeal:(evolved?600:440)*(mod?.carretelHeal||1),carretelHealed:healed,voidPhase:phase(p),carretelOriginX:p.x,carretelOriginZ:p.z,carretelAngle:a,carretelSide:sign(p),carretelEvolved:evolved,carretelDistance:0,...A.shvSourceFields(p)};
   if(!s.audioPreview803&&real(s,p)&&active(s)){
     const trail={id:b.id,owner:p.id,death:p.deaths,phase:phase(p),x:p.x,z:p.z,points:[{x:p.x,z:p.z}],color:b.color,until:s.t+(evolved?3.2:2.4),duration:evolved?3.2:2.4,heal:b.carretelHeal,trip:evolved?.75:.55,ticket,healed,tripped:{},evolved};
     const own=(s.carretelThreads||[]).filter(q=>q.owner===p.id).sort((a,b)=>a.id-b.id);
     s.carretelThreads=(s.carretelThreads||[]).filter(q=>own.length<3||q.id!==own[0].id);s.carretelThreads.push(trail);
   }
   s.shots.push(b);return b;
 };
 A.carretelSteer=(s,b,dt)=>{
   if(!b.carretelThread)return;
   const travel=Math.min(dt,b.life);if(travel<=0)return;
   b.carretelSpeed??=Math.hypot(b.vx,b.vz)||18;
   b.carretelDistance+=b.carretelSpeed*travel;
   const dest=position(b.carretelOriginX,b.carretelOriginZ,b.carretelAngle,b.carretelDistance,b.carretelEvolved,b.carretelSide);
   b.vx=(dest.x-b.x)/travel;b.vz=(dest.z-b.z)/travel;
 };
 const healOnce=(s,q,owner,n,marks,ticket,col,from)=>{
   if(marks[q.id]||q.hp>=q.max||q.poison)return false;
   const old=q.hp;A.heal(q,n,owner);if(q.hp<=old)return false;
   marks[q.id]=true;A.credit(s,owner,ticket);A.fx(s,q,col,.82);Object.assign(s.fx.at(-1),{superLink:true,fromX:from.x,fromZ:from.z,time:.30,carretelHeal919:true});return true;
 };
 // Native projectile substep after wall/shield blockers and before enemy collision.
 A.carretelThreadHeal=(s,b,owner)=>{
   if(!b.carretelThread||!owner||!active(s))return;
   const trail=(s.carretelThreads||[]).find(q=>q.id===b.id);
   if(trail&&trail.points.length<40){const last=trail.points.at(-1);if(A.dist(last,b)>.30){trail.points.push({x:b.x,z:b.z});trail.until=s.t+trail.duration;}}
   for(const q of s.players){
     if(q===owner||q.id===b.owner||!alive(q)||q.team!==owner.team||!same(q,owner)||b.voidPhase!==phase(q)||b.carretelHealed[q.id]||A.dist(b,q)>=b.r+.56||!A.shotAtHeight(s,b,q)||!A.clear(s,b,q,.08))continue;
     healOnce(s,q,owner,b.carretelHeal,b.carretelHealed,b.ticket,b.color,b);
   }
 };
 const closest=(a,b,p)=>{const dx=b.x-a.x,dz=b.z-a.z,t=A.clamp(((p.x-a.x)*dx+(p.z-a.z)*dz)/(dx*dx+dz*dz||1),0,1);return {x:a.x+dx*t,z:a.z+dz*t}};
 const contact=(s,q,p)=>{
   let prev=q.points[0];for(const point of q.points.slice(1)){const at=closest(prev,point,p);if(A.dist(at,p)<.59&&A.clear(s,at,p,.08))return at;prev=point;}return null;
 };
 A.carretelTickThreads=s=>{
   if(!s.carretelThreads?.length)return;
   s.carretelThreads=(s.carretelThreads||[]).filter(q=>{
     const p=s.players[q.owner];if(!active(s)||!alive(p)||p.hero!==id||q.death!==p.deaths||q.phase!==phase(p)||q.until<=s.t)return false;
     if(q.points.length<2)return true;
     for(const v of s.players){
       if(v===p||!alive(v)||!same(p,v))continue;
       const ally=v.team===p.team;
       if(ally&&(q.healed[v.id]||v.hp>=v.max||v.poison)||!ally&&(q.tripped[v.id]||v.shield||v.spawnShield||v.dash||v.snGhostUntil>s.t||v.snFlightUntil>s.t))continue;
       const at=contact(s,q,v);if(!at)continue;
       if(ally)healOnce(s,v,p,q.heal,q.healed,q.ticket,q.color,at);
       else{q.tripped[v.id]=true;v.slow=Math.max(v.slow||0,q.trip);A.fx(s,v,'#f8c967',.7);Object.assign(s.fx.at(-1),{time:.30,carretelTrip919:true});}
     }return true;
   });
 };
 const stillOwner=(s,p,m)=>!!m&&active(s)&&alive(p)&&real(s,p)&&p.hero===id&&p.deaths===m.death&&phase(p)===m.phase;
 const valid=(s,p,m=p?.carretelLink)=>stillOwner(s,p,m)&&s.t<=m.until+1e-7;
 const connected=(s,p,m)=>[p,...s.players.filter(q=>q!==p&&alive(q)&&q.team===p.team&&same(p,q)&&A.dist(p,q)<=m.radius&&A.clear(s,p,q)).sort((a,b)=>A.dist(p,a)-A.dist(p,b)||a.id-b.id).slice(0,3)];
 A.carretelConnected=(s,p)=>valid(s,p)?connected(s,p,p.carretelLink):[];
 A.carretelSuper=(s,p,boost=false,u={})=>{
   if(!active(s)||!alive(p)||!real(s,p)||p.hero!==id)return false;
   const duration=(p.evolved?9:7)+(boost?2:0);
   p.carretelLink={id:++s.seq,death:p.deaths,phase:phase(p),until:s.t+duration,next:s.t+1,radius:p.evolved?6.5:5.5,heal:p.evolved?220:180,mitigate:p.evolved?.22:.15,color:threadColor(p),reserve:0,reserveCap:p.evolved?650:480,patch:p.evolved?90:70};
   A.fx(s,p,p.carretelLink.color,1.65);return true;
 };
 // Prevented enemy damage becomes a bounded stitch reserve. The strongest link wins;
 // no stacking, no reserve from shields/invulnerability or environmental damage.
 const hit=A.hit;
 A.hit=(s,p,k,damage,ticket,exactFantom=false,...rest)=>{
   let best=null,old=p.hp;
   if(!exactFantom&&k&&p.team!==k.team&&s.players.includes(p)&&alive(p)&&active(s)){
     for(const source of s.players){const m=source.carretelLink;if(valid(s,source,m)&&source.team===p.team&&connected(s,source,m).includes(p)&&(!best||m.mitigate>best.mitigate))best=m;}
     if(best)damage*=1-best.mitigate;
   }
   const result=hit(s,p,k,damage,ticket,exactFantom,...rest);
   if(best&&old>p.hp){const actual=old-p.hp;best.reserve=Math.min(best.reserveCap,best.reserve+actual*best.mitigate/(1-best.mitigate));}
   return result;
 };
 const spawn=A.spawn;
 A.spawn=(s,p)=>{delete p.carretelLink;if(s.players?.includes(p))s.carretelThreads=(s.carretelThreads||[]).filter(q=>q.owner!==p.id);return spawn(s,p);};
 const step=A.step;
 A.step=(s,inputs,dt)=>{
   for(const p of s.players)if(p.carretelLink&&!valid(s,p))delete p.carretelLink;
   const r=step(s,inputs,dt);A.carretelTickThreads(s);
   for(const p of s.players){
     const m=p.carretelLink;if(!m)continue;if(!stillOwner(s,p,m)){delete p.carretelLink;continue;}
     while(m.next<=s.t+1e-7&&m.next<=m.until+1e-7){
       const members=connected(s,p,m);
       for(const q of members){A.heal(q,m.heal,p);A.fx(s,q,m.color,.74);Object.assign(s.fx.at(-1),{superLink:q!==p,fromX:p.x,fromZ:p.z,time:.65});}
       const need=members.filter(v=>v.hp<v.max&&!v.poison).sort((a,b)=>a.hp/a.max-b.hp/b.max||a.id-b.id)[0];
       if(need&&m.reserve>0){const old=need.hp;A.heal(need,Math.min(m.patch,m.reserve),p);m.reserve=Math.max(0,m.reserve-(need.hp-old));if(need.hp>old){A.fx(s,need,'#ffe8a1',1.11);Object.assign(s.fx.at(-1),{superLink:need!==p,fromX:p.x,fromZ:p.z,time:.65,carretelPatch919:true});}}
       m.next+=1;
     }
     if(s.t>=m.until-1e-7)delete p.carretelLink;
   }
   return r;
 };
})();
