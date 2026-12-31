'use strict';
(()=>{
 const id=A.blobId,alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.flight&&!p.footballKnock911&&p.fantomHostBy==null;
 const effective=(s,p)=>p?.hero===id&&p.blobMorph?.until>s.t?A.forms[id][p.blobMorph.form]:null;
 const selected=p=>Number.isInteger(p.form)&&A.forms[id][p.form]?p.form:0;
 // Q chooses the NEXT mutation only; the active morph remains a server-owned timed state.
 A.blobBasic=(s,p,mod={})=>{
   const f=effective(s,p)||A.blobBase,velocity=f.speed*(mod?.blobSpeed||1),ticket={form702:p.blobMorph?.form??-1};
   for(let j=0;j<f.shots;j++){
    const q=j-(f.shots-1)/2,a=p.angle+q*f.spread;
    const offset=p.blobMorph?.form===2?q*.56:0;
    const x=p.x-Math.sin(p.angle)*offset,z=p.z+Math.cos(p.angle)*offset;
    s.shots.push({id:++s.seq,owner:p.id,x,z,vx:Math.cos(a)*velocity,vz:Math.sin(a)*velocity,
      r:f.radius,life:f.range/velocity,damage:f.damage*(p.boss?1.5:A.survival(s.mode)?.56:1),color:f.color,ticket,
      blobChunk:true,blobForm:p.blobMorph?.form??-1,voidPhase:p.voidPhase||0});
   }
 };
 A.blobSuper=(s,p,u={},boost=false)=>{
   if(!alive(p)||p.hero!==id||p.shvActor||p.collectorEcho||p.blobMorph?.until>s.t)return false;
   const form=Number.isInteger(u.form)&&A.forms[id][u.form]?u.form:selected(p);
   const duration=(p.evolved?15:12)+(boost?3:0);
   p.form=form;p.blobMorph={form,until:s.t+duration,start:s.t};
   A.fx(s,p,A.forms[id][form].color,2.2);
   return true;
 };
 A.blobEnd=(s,p,fx=true)=>{if(!p.blobMorph)return;delete p.blobMorph;p.request54=0;if(fx&&alive(p))A.fx(s,p,A.blobBase.color,1.3);};
 const oldWalk=A.walkSpeed610;A.walkSpeed610=(s,p)=>oldWalk(s,p)*(effective(s,p)?.move||1);
 const oldSpawn=A.spawn;A.spawn=(s,p)=>{delete p.blobMorph;return oldSpawn(s,p);};
 const oldThink=A.think;A.think=(s,p)=>{
   const u=oldThink(s,p);if(p.hero!==id)return u;
   if(p.blobMorph)return {...u,form:selected(p),special:false};
   const foes=A.targets(s,p).filter(v=>alive(v)&&!v.box&&!v.vault&&v.team!==p.team).map(v=>A.dist(p,v));
   const d=Math.min(Infinity,...foes),n=foes.filter(v=>v<8).length;
   const form=n>1?2:d<6?0:1;return {...u,form};
 };
 const oldStep=A.step;
 const interrupted=(s,p)=>!alive(p)||p.hero!==id||p.blobMorph.until<=s.t||s.goalPause||s.penalties||s.breakTime||s.winner!==null||(s.defFootball804&&s.defFootball804.phase!=='play');
 A.step=(s,inputs,dt)=>{
   for(const p of s.players)if(p.blobMorph&&interrupted(s,p))A.blobEnd(s,p);
   const result=oldStep(s,inputs,dt);
   for(const p of s.players)if(p.blobMorph){p.request54=0;if(interrupted(s,p))A.blobEnd(s,p);}
   return result;
 };
})();
