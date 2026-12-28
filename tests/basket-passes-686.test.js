'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
const s=A.create(22,20,[{hero:0},{hero:1},{hero:2},{hero:3},{hero:4},{hero:5}],false);
for(const p of s.players){p.x=p.team?-20:-10;p.z=14;p.bot=false;p.spawnShield=0}
const carrier=s.players[0],human=s.players[2];Object.assign(carrier,{x:-5,z:0,bot:true,sportCD:0});Object.assign(human,{x:8,z:0,bot:false});Object.assign(s.players[4],{x:-12,z:9});Object.assign(s.ball,{owner:0,x:-5,z:0,y:1.55});s.t=1;s.sports.heldAt=0;
const decision=A.think(s,carrier);assert(decision.pass,'pass to an open human forward even without pressure');assert.equal(carrier.basketPassTarget,human.id);
assert(A.sportsAct(s,carrier,decision));assert.equal(s.sports.passAttempts,1);assert.equal(s.ball.owner,-1);
for(let i=0;i<100&&s.ball.owner<0;i++){s.t+=1/60;A.sportsGoal(s,1/60)}
assert.equal(s.ball.owner,human.id);assert.equal(s.sports.passCompleted,1);
human.bot=true;human.sportCD=0;s.t+=.5;const next=A.think(s,human);assert(!next.pass||human.basketPassTarget!==carrier.id,'no immediate pass back');
console.log('Basquete: passe a humano desmarcado, recepção física e sem ping-pong imediato OK.');
