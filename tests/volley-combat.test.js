'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
const make=()=>{const s=A.create(23,21,Array.from({length:6},()=>({hero:0})),false);for(const p of s.players){p.x=p.team?25:-25;p.z=12;p.spawnShield=0;p.shield=0;p.bot=false;}return s};
const step=(s,inputs=[])=>A.step(s,inputs,1/60);
{
 const s=make(),p=s.players[2],v=s.players[1];Object.assign(p,{x:-1.3,z:0,angle:0});Object.assign(v,{x:1.3,z:0});const hp=v.hp;
 assert(!A.sportsAct(s,p,{fire:true}),'non-server can attack');
 const input=[];input[2]={fire:true,a:0,distance:2.6};step(s,input);for(let i=0;i<35;i++)step(s);assert(v.hp<hp,'normal projectile must inflict HP damage through physical net');
}
{
 const s=make(),p=s.players[2],v=s.players[1];Object.assign(p,{x:-1.3,z:0,angle:0,ult:0});Object.assign(v,{x:1.3,z:0});const count=p.casts;
 const input=[];input[2]={special:true,a:0,distance:2.6};step(s,input);assert(p.casts>count,'normal super available');
}
{
 const s=make(),p=s.players[0];Object.assign(p,{x:-17,z:0});step(s,[{fire:true,a:0}]);assert.equal(s.ball.owner,-1);assert.equal(s.sports.touches,1);
 for(let i=0;i<300&&s.score[0]===0;i++)step(s);assert.equal(s.score[0],1);
 const q=make(),r=q.players[2];Object.assign(r,{x:-10,z:0});Object.assign(q.ball,{owner:-1,x:-10,z:0,y:1.2,lock:0,vx:0,vz:0,vy:0});q.sports.serveUntil=0;q.sports.lastTeam=1;
 assert(A.volleyReach(q,r));assert(A.sportsAct(q,r,{fire:true,a:0}));assert.equal(q.sports.lastTeam,0);assert.equal(q.sports.touches,1,'reachable ball gets priority');
}
{
 const s=make(),p=s.players[0],enemy=s.players[1];assert.equal(s.ball.owner,0);A.hit(s,p,enemy,1e8,{});assert(p.dead>0);assert.equal(s.ball.owner,-1);assert.equal(s.sports.servePending,0);
 for(let i=0;i<30;i++)step(s);assert.equal(s.ball.owner,2,'dead server replaced by living teammate');assert.equal(s.score[0]+s.score[1],0);assert.equal(s.sports.serveTeam,0);
}
{
 const s=make(),enemy=s.players[1];for(const p of s.players.filter(p=>p.team===0))A.hit(s,p,enemy,1e8,{});assert.equal(s.sports.servePending,0);
 for(let i=0;i<260;i++)step(s);assert(s.ball.owner>=0,'serve resumes after all team members were briefly dead');assert(!s.players[s.ball.owner].dead);assert.equal(s.score[0]+s.score[1],0);
}
{
 const s=make(),p=s.players[0];p.tolFall={until:s.t+.8};s.ball.owner=-1;step(s);assert.equal(s.sports.servePending,0);
 for(let i=0;i<30;i++)step(s);assert.equal(s.ball.owner,2,'airborne server/ball loss reassigns safely');
}
{
 const s=make(),p=s.players[2];s.sports.pointUntil=s.t+1;assert(!A.sportsAct(s,p,{fire:true}),'combat remains available after a point');
}
// A random full rally need not include a hit (both sides may stay deep).
// Prove the bot's combat decision with a fixed, reachable enemy instead.
const close=make(),bot=close.players[2],foe=close.players[1];Object.assign(bot,{x:-1.3,z:0,angle:0,bot:true});Object.assign(foe,{x:1.3,z:0});const action=A.think(close,bot);assert(action.fire,'volleyball bot chooses combat against an enemy in range while ball is unavailable');for(let i=0;i<90;i++)step(close);assert(bot.shotIndex>0,'bot actually fired');
const m=A.create(23,21,[],false);for(let i=0;i<3600&&m.winner===null;i++)step(m);assert(m.score[0]+m.score[1]>0||m.ball.sender>=0);
console.log('Vôlei combate normal e Super, bola priorizada, saque reatribuído, TOL no ar, recuperação e bots OK.');
