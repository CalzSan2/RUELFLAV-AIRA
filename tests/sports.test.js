'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
const make=mode=>A.create(mode,0,Array.from({length:6},(_,hero)=>({hero})),false);
assert.equal(A.modes[22].name,'Basquete');assert.equal(A.modes[23].name,'Vôlei');assert.equal(A.sinalArena(22),20);assert.equal(A.sinalArena(23),21);
{
 const s=make(22),p=s.players[0];assert.equal(s.map,20);assert.equal(s.players.length,6);
 p.x=14;p.z=0;p.angle=0;s.ball.owner=p.id;s.ball.y=1.2;s.sports.heldAt=s.t;
 A.sportsAct(s,p,{a:0,distance:15,fire:true});assert.equal(s.ball.owner,-1);assert.equal(s.ball.kind,'basket');
 for(let i=0;i<150&&s.score[0]===0;i++){s.t+=1/60;A.sportsGoal(s,1/60)}
 assert.equal(s.score[0],3);
 const q=make(22);q.players[0].x=22;q.players[0].z=0;q.ball.owner=0;q.ball.y=1.1;A.sportsAct(q,q.players[0],{a:0,distance:q.W-4.4-22,fire:true});for(let i=0;i<150&&q.score[0]===0;i++){q.t+=1/60;A.sportsGoal(q,1/60)}assert.equal(q.score[0],2);
}
{
 const s=make(23);assert.equal(s.map,21);assert.equal(s.ball.owner,0);const p=s.players[0];p.x=-1.2;A.move(s,p,5,0);assert(p.x<0);
 // Serve then cross the net, landing untouched on the red court awards blue.
 p.x=-17;p.z=0;A.sportsAct(s,p,{a:0,fire:true});assert.equal(s.ball.owner,-1);
 for(let i=0;i<300&&s.score[0]===0;i++){s.t+=1/60;A.sportsGoal(s,1/60)}assert.equal(s.score[0],1);
 // A fourth touch faults; net crossings below 2.4 m fault too.
 const t=make(23);t.ball.owner=-1;t.ball.x=t.players[0].x;t.ball.z=t.players[0].z;t.ball.y=1;t.ball.lock=0;t.sports.lastTeam=0;t.sports.touches=3;A.sportsAct(t,t.players[0],{fire:true});assert.equal(t.score[1],1);
 const n=make(23);Object.assign(n.ball,{owner:-1,x:-.1,z:0,y:1,vx:10,vz:0,vy:0});n.sports.lastTeam=0;n.sports.serveUntil=0;A.sportsGoal(n,.03);assert.equal(n.score[1],1);
}
{
 const s=make(22);s.left=.01;s.score=[8,8];A.sportsGoal(s,.02);assert(s.sports.overtime);assert.equal(s.winner,null);
 const p=s.players[0],origin={x:p.x,z:p.z};p.dead=3;assert(A.freeSpectate(s,p));const q=A.spectatePan(s,origin,1,0,1);assert(q.x>origin.x);assert.equal(p.x,origin.x);p.dead=0;assert(!A.freeSpectate(s,p));s.winner=0;p.dead=3;assert(!A.freeSpectate(s,p));
}
for(const mode of [22,23]){const s=A.create(mode,0,[],false);for(let i=0;i<3600&&s.winner===null;i++)A.step(s,[],1/60);assert(s.players.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.hp)));assert(s.score[0]+s.score[1]>0||s.ball.sender>=0||s.ball.owner>=0);const snap=JSON.parse(JSON.stringify(s));assert.equal(snap.mode,mode);assert(Number.isFinite(snap.ball.y));assert(snap.sports);}
const football=A.create(2,0,[],false);assert(!football.sports);for(let i=0;i<120;i++)A.step(football,[],1/60);assert.equal(football.mode,2);
console.log('Basquete/Vôlei: cestas 2/3, saque, rede, faltas, limites, overtime, espectadores e simulação OK.');
