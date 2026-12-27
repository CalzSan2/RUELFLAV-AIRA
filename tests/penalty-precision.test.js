'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
const run=(shot,dive)=>{
 const s=A.create(2,0,[{hero:0},{hero:1}],true);s.penaltyPractice=true;A.startPenalties(s);
 const q=s.penalties,turn=q.turn;
 const inputs=Object.fromEntries([q.shooter,q.keeper].map(id=>[id,A.controls({pen61:{turn}})]));
 A.penaltyStep(s,inputs,1/60);assert.equal(q.phase,'reveal');
 inputs[q.shooter]=A.controls({pen61:{turn,...shot}});inputs[q.keeper]=A.controls({pen61:{turn,...dive}});
 A.penaltyStep(s,inputs,1/60);assert.equal(q.phase,'run');
 for(let i=0;i<110&&q.phase!=='result';i++)A.penaltyStep(s,{},1/60);
 assert.equal(q.phase,'result');assert.equal(q.taken[0],1);return q;
};
let q=run({x:1.4,y:0},{x:0,y:0});assert.equal(q.result,'FORA!');assert.equal(q.score[0],0);
q=run({x:0,y:1.4},{x:0,y:0});assert.equal(q.result,'FORA!');assert.equal(q.score[0],0);
q=run({x:.95,y:.85},{x:.8,y:-.8});assert.equal(q.result,'GOL!');assert.equal(q.score[0],1);
q=run({x:0,y:0},{x:0,y:0});assert.equal(q.result,'DEFESA!');
assert.equal(A.controls({pen61:{turn:1,x:100,y:100}}).pen61.x,1.65);
assert.equal(A.penaltyAim(100,100,true).x,1);
console.log('Precisão: lateral, chute alto, gol bem colocado, defesa e limites de comando validados.');
