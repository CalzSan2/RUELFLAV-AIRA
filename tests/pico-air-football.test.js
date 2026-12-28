'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
const make=(map=15,mode=2)=>{const s=A.create(mode,map,Array.from({length:6},(_,hero)=>({hero})),false);for(const q of s.players)Object.assign(q,{x:q.team?26:-26,z:12,spawnShield:0,bot:false});const p=s.players[0];Object.assign(p,{x:-13,z:0});return [s,p]};
const step=(s,u={})=>A.step(s,[u],1/60);
{
 const [s,p]=make();Object.assign(s.ball,{x:0,z:0,owner:-1});
 step(s,{jump:true});assert(p.sinalFlight);
 let crossed=false;for(let i=0;i<72;i++){step(s);if(Math.abs(p.x)<1){crossed=true;assert(p.sinalFlight);assert.notEqual(s.ball.owner,p.id)}assert.notEqual(s.ball.owner,p.id);assert.equal(s.ball.x,0)}
 assert(crossed);assert.equal(p.sinalFlight,null);assert.equal(p.x,13);assert.deepEqual(Array.from(s.score),[0,0]);
}
{
 const [s,p]=make();Object.assign(s.ball,{x:-13,z:0,owner:p.id,sender:0,vx:2,vz:1});
 step(s,{jump:true});assert(p.sinalFlight);assert.equal(s.ball.owner,-1);assert.equal(s.ball.x,-13);assert.equal(s.ball.z,0);assert.equal(s.ball.vx,0);assert.equal(s.ball.sender,-1);
 for(let i=0;i<72;i++){step(s);assert.notEqual(s.ball.owner,p.id);assert.equal(s.ball.x,-13)}
 assert.equal(p.sinalFlight,null);
}
{
 const [s,p]=make();Object.assign(s.ball,{x:13,z:0,owner:-1});step(s,{jump:true});while(p.sinalFlight){step(s);if(p.sinalFlight)assert.notEqual(s.ball.owner,p.id);}
 assert.equal(s.ball.owner,p.id);step(s,{a:0,fire:true});assert.equal(s.ball.owner,-1);assert(s.ball.vx>0,'legitimate grounded shot must work');
}
{
 const [s,p]=make();const ally=s.players[2];Object.assign(s.ball,{x:-13,z:0,owner:p.id});Object.assign(ally,{x:-13,z:0});
 step(s,{jump:true});for(let i=0;i<15;i++)step(s);assert.equal(s.ball.owner,ally.id,'another grounded player may recover the dropped ball');
}
{
 const [s,p]=make(0);Object.assign(s.ball,{x:p.x,z:p.z,owner:0});step(s,{jump:true});assert.equal(s.ball.owner,0,'normal football jump unchanged');
 const [n,q]=make(15,0);step(n,{jump:true});assert(q.sinalFlight,'Pico current survives in other modes');
}
console.log('Pico do Eco: impede recolher/levar no ar, preserva pouso, chutes e demais modos.');
