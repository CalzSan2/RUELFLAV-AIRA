'use strict';
(()=>{
 const id=A.origamiId,h=A.heroes[id],alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.footballKnock911&&p.fantomHostBy==null;
 const live=s=>s.winner===null&&!s.goalPause&&!s.penalties&&!s.breakTime&&(!s.defFootball804||s.defFootball804.phase==='play');
 A.origamiActive=p=>p?.hero===id&&!!p.origamiSheet;
 A.origamiBasic=(s,p,u={},mod={})=>{
   const speed=19*(mod?.origamiSpeed||1),side=(p.shotIndex%2?1:-1),a=p.angle-side*.45;
   s.shots.push({id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:Math.cos(a)*speed,vz:Math.sin(a)*speed,r:.24,life:h.range/speed,damage:h.damage*(A.survival(s.mode)?.56:1),color:p.evolved?'#ffcb70':'#fff0cd',ticket:{},origamiPlane:true,origamiTurn:side*(p.evolved?2.15:1.55),voidPhase:p.voidPhase||0,...A.shvSourceFields(p)});
 };
 A.origamiSteer=(b,dt)=>{const a=Math.atan2(b.vz,b.vx)+b.origamiTurn*Math.min(dt,b.life),v=Math.hypot(b.vx,b.vz);b.vx=Math.cos(a)*v;b.vz=Math.sin(a)*v;};
 const walk=A.walkSpeed610;A.walkSpeed610=(s,p)=>walk(s,p)*(A.origamiActive(p)?1.8:1);
 const move=A.move;A.move=(s,p,dx,dz,r=.48)=>{if(p.hero!==id)return move(s,p,dx,dz,r);const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.10)),radius=Math.min(r,A.origamiActive(p)?.115:.28);for(let i=0;i<steps;i++)move(s,p,dx/steps,dz/steps,radius);};
 const end=(s,p)=>{if(!p.origamiSheet)return;delete p.origamiSheet;if(!alive(p))return;if(A.solid(s,p.x,p.z,.28)){let found=false;for(let d=.10;d<=2.0&&!found;d+=.10)for(let k=0;k<24&&!found;k++){const x=p.x+d*Math.cos(k*Math.PI/12),z=p.z+d*Math.sin(k*Math.PI/12);if(Math.abs(x)<s.W-.28&&Math.abs(z)<s.H-.28&&!A.solid(s,x,z,.28)){p.x=x;p.z=z;found=true;}}if(!found)A.land(s,p);}A.fx(s,p,'#fff2c6',1.4);};
 A.origamiSuper=(s,p,boost=false)=>{if(!live(s)||!alive(p)||p.hero!==id||A.origamiActive(p)||s.players[p.id]!==p)return false;p.origamiSheet={until:s.t+(p.evolved?9:7)+(boost?2:0),start:s.t,death:p.deaths,phase:p.voidPhase||0};p.queued=null;p.dash=0;A.fx(s,p,'#ffe3a3',2);return true;};
 const spawn=A.spawn;A.spawn=(s,p)=>{delete p.origamiSheet;spawn(s,p);};
 const fire=A.fireBasic;A.fireBasic=(s,p,u)=>A.origamiActive(p)?false:fire(s,p,u);
 const tick=A.step;A.step=(s,input,dt)=>{for(const p of s.players)if(p.origamiSheet&&(!alive(p)||!live(s)||p.hero!==id||p.origamiSheet.until<=s.t||p.deaths!==p.origamiSheet.death||(p.voidPhase||0)!==p.origamiSheet.phase))end(s,p);const r=tick(s,input,dt);for(const p of s.players)if(p.origamiSheet&&(!alive(p)||!live(s)||p.origamiSheet.until<=s.t))end(s,p);return r;};
})();
