'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
const make=(mode=22,map=20)=>{const s=A.create(mode,map,Array.from({length:6},(_,hero)=>({hero})),false);for(const p of s.players){p.x=p.team?25:-25;p.z=15;p.spawnShield=0;p.shield=0;p.bot=false;}return s};
const step=(s,inputs=[])=>A.step(s,inputs,1/60);
function release(a,d,pX=14){const s=make(),p=s.players[0];p.x=pX;p.z=0;p.angle=a;Object.assign(s.ball,{x:p.x,z:0,y:1.55,owner:0});A.sportsAct(s,p,{a,distance:d,fire:true});for(let i=0;i<150;i++){s.t+=1/60;A.sportsGoal(s,1/60)}return s}
for(const [x,pts] of [[14,3],[22,2]]){const exact=release(0,33-4.4-x,x);assert.equal(exact.score[0],pts);assert.equal(exact.score[1],0);}
for(const [a,d] of [[.25,14.6],[0,8],[0,24]]){const miss=release(a,d);assert.equal(miss.score[0],0,'manual aim can miss');}
{
 const s=make(),p=s.players[0],v=s.players[1];Object.assign(p,{x:0,z:0,angle:0});Object.assign(v,{x:3,z:0});Object.assign(s.ball,{x:-20,z:0,owner:-1});
 const hp=v.hp;step(s,[{fire:true,a:0,distance:3}]);for(let i=0;i<50;i++)step(s);assert(v.hp<hp,'noncarrier attacks hurt opponents');
 Object.assign(s.ball,{owner:p.id,x:p.x,z:p.z,y:1.55});s.sports.heldAt=s.t;
 A.hit(s,p,v,p.max*.1,{});assert.equal(s.ball.owner,p.id,'chip damage does not instantly steal');
 A.hit(s,p,v,p.max*.15,{});assert.equal(s.ball.owner,-1,'sustained damage dislodges ball');assert.equal(s.ball.x,p.x);
 for(let i=0;i<20;i++)step(s);assert.notEqual(s.ball.owner,p.id,'previous carrier cannot instantly regain');
}
{
 const s=make(),p=s.players[0],v=s.players[1];p.x=1;p.z=0;v.x=0;v.z=0;Object.assign(s.ball,{owner:0,x:p.x,z:p.z});A.hit(s,p,v,1e8,{});assert(p.dead>0);assert.equal(s.ball.owner,-1);assert.equal(s.ball.x,1);assert.equal(s.ball.sender,-1);
}
{
 const s=make(),p=s.players[0],v=s.players[1];p.x=1;p.z=0;v.x=0;v.z=0;s.t=2;s.sports.heldAt=1;Object.assign(s.ball,{owner:0,x:1,z:0});assert(A.sportsAct(s,v,{pass:true}));assert.equal(s.ball.owner,v.id);assert(!A.sportsAct(s,p,{pass:true}));assert.equal(s.ball.owner,v.id);
}
{
 const s=release(0,14.6),p=s.players[0],v=s.players[1];s.sports.pointUntil=s.t+1;Object.assign(p,{x:0,z:0,angle:0,fix:3,cd:0});Object.assign(v,{x:3,z:0,spawnShield:0});const hp=v.hp;step(s,[{fire:true,a:0}]);for(let i=0;i<50;i++)step(s);assert(v.hp<hp,'no point pause preventing combat');
}
{
 const s=make(5,0),a=s.players[0],b=s.players[2];assert.notDeepEqual(A.objectiveRole(s,a),A.objectiveRole(s,b),'assign separate terminals');
 const d=make(13,0);assert.notDeepEqual(A.objectiveRole(d,d.players[0]),A.objectiveRole(d,d.players[2]),'allocate distinct forts');
 const r=make(19,0);const base={x:0,z:0,fire:true,special:false,botAimTarget:1,a:.7,distance:4};const plan=A.objectiveBot(r,r.players[0],base);assert.equal(plan.fire,true);assert.equal(plan.botAimTarget,1);assert.equal(plan.a,.7);assert.equal(A.objectiveBot(r,r.players[0],{...base,dodge:true}).x,0);
}
for(const mode of [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23]){
 const s=A.create(mode,A.sinalArena(mode),[],false);for(let i=0;i<120&&s.winner===null;i++)step(s);assert(s.players.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.hp)),'simulation mode '+mode);
}
console.log('Basquete combate, morte, dano, roubo, arremessos manuais, suporte por objetivos e todos os 24 modos OK.');
