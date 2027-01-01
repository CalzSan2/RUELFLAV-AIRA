'use strict';
(()=>{
 const id=A.carretelId,h=A.heroes[id],phase=p=>p?.voidPhase||0;
 const alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.flight&&!p.footballKnock911&&!p.dedeSpecter909&&p.fantomHostBy==null&&!p.fantomPossession;
 const active=s=>s.winner===null&&!s.goalPause&&!s.penalties&&!s.breakTime&&(s.mode!==25||!s.defFootball804||s.defFootball804.phase==='play');
 const real=(s,p)=>s.players[p.id]===p&&!p.collectorEcho&&!p.shvActor;
 const same=(a,b)=>phase(a)===phase(b);
 const threadColor=p=>p.evolved?'#ffe097':'#80edf0';
 A.carretelBasic=(s,p,u={},mod={})=>{
   const a=Number.isFinite(p.angle)?p.angle:0,speed=19;
   const b={id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:Math.cos(a)*speed,vz:Math.sin(a)*speed,r:.25,life:h.range/speed,damage:h.damage*(p.boss?1.5:A.survival(s.mode)?.56:1),color:threadColor(p),ticket:{},carretelThread:true,carretelHeal:(p.evolved?600:440)*(mod?.carretelHeal||1),carretelHealed:{},voidPhase:phase(p),...A.shvSourceFields(p)};
   s.shots.push(b);return b;
 };
 // Called per native projectile substep only after wall/shield blockers and before enemy contact.
 A.carretelThreadHeal=(s,b,owner)=>{
   if(!b.carretelThread||!owner||!active(s))return;
   for(const q of s.players){
     if(q===owner||q.id===b.owner||!alive(q)||q.team!==owner.team||!same(q,owner)||b.voidPhase!==phase(q)||b.carretelHealed[q.id]||A.dist(b,q)>=b.r+.56||!A.shotAtHeight(s,b,q)||!A.clear(s,b,q,.08))continue;
     b.carretelHealed[q.id]=true;
     const prev=q.hp;A.heal(q,b.carretelHeal,owner);
     if(q.hp>prev){A.credit(s,owner,b.ticket);A.fx(s,q,b.color,.83);Object.assign(s.fx.at(-1),{superLink:true,fromX:b.x,fromZ:b.z,time:.22});}
   }
 };
 const stillOwner=(s,p,m)=>!!m&&active(s)&&alive(p)&&real(s,p)&&p.hero===id&&p.deaths===m.death&&phase(p)===m.phase;
 const valid=(s,p,m=p?.carretelLink)=>stillOwner(s,p,m)&&s.t<=m.until+1e-7;
 const connected=(s,p,m)=>[p,...s.players.filter(q=>q!==p&&alive(q)&&q.team===p.team&&same(p,q)&&A.dist(p,q)<=m.radius&&A.clear(s,p,q)).sort((a,b)=>A.dist(p,a)-A.dist(p,b)||a.id-b.id).slice(0,3)];
 A.carretelConnected=(s,p)=>valid(s,p)?connected(s,p,p.carretelLink):[];
 A.carretelSuper=(s,p,boost=false,u={})=>{
   if(!active(s)||!alive(p)||!real(s,p)||p.hero!==id)return false;
   const duration=(p.evolved?9:7)+(boost?2:0);
   p.carretelLink={id:++s.seq,death:p.deaths,phase:phase(p),until:s.t+duration,next:s.t+1,radius:p.evolved?6.5:5.5,heal:p.evolved?220:180,mitigate:p.evolved?.22:.15,color:threadColor(p)};
   A.fx(s,p,p.carretelLink.color,1.65);return true;
 };
 // No stack multiplication. Only the strongest active thread applies, never to environmental, self or exact-possession damage.
 const hit=A.hit;
 A.hit=(s,p,k,damage,ticket,exactFantom=false,...rest)=>{
   if(!exactFantom&&k&&p.team!==k.team&&s.players.includes(p)&&alive(p)&&active(s)){
     let reduction=0;
     for(const source of s.players){const m=source.carretelLink;if(valid(s,source,m)&&source.team===p.team&&connected(s,source,m).includes(p))reduction=Math.max(reduction,m.mitigate);}
     if(reduction)damage*=1-reduction;
   }
   return hit(s,p,k,damage,ticket,exactFantom,...rest);
 };
 const spawn=A.spawn;
 A.spawn=(s,p)=>{delete p.carretelLink;return spawn(s,p);};
 const step=A.step;
 A.step=(s,inputs,dt)=>{
   for(const p of s.players)if(p.carretelLink&&!valid(s,p))delete p.carretelLink;
   const r=step(s,inputs,dt);
   for(const p of s.players){
     const m=p.carretelLink;if(!m)continue;if(!stillOwner(s,p,m)){delete p.carretelLink;continue;}
     while(m.next<=s.t+1e-7&&m.next<=m.until+1e-7){
       for(const q of connected(s,p,m)){A.heal(q,m.heal,p);A.fx(s,q,m.color,.74);Object.assign(s.fx.at(-1),{superLink:q!==p,fromX:p.x,fromZ:p.z,time:.65});}
       m.next+=1;
     }
     if(s.t>=m.until-1e-7)delete p.carretelLink;
   }
   return r;
 };
})();
