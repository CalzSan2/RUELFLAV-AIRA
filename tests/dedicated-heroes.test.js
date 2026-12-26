'use strict';
const assert=require('node:assert/strict'),{createEngine}=require('../battle-engine');
const {A}=createEngine();
for(const h of A.heroes){
 const g=A.configure(A.create(0,0,[{hero:h.id,name:'Test Xunk',skin:0},{hero:(h.id+1)%A.heroes.length,name:'Opponent',skin:0}]),{power:true});
 // Exercise attacks, normal movement, supers and cooldowns through the authoritative engine.
 for(let i=0;i<120;i++){
   if(i===30){g.players[0].ult=0;g.players[0].charge=100;}
   A.step(g,{0:A.controls({x:1,z:0,a:0,fire:i%20===0,special:i===30,dodge:i===70}),1:A.controls({x:-1,z:0,a:Math.PI,fire:i%22===0})},1/60);
 }
 assert.ok(g.players.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.z)&&Number.isFinite(p.hp)),h.name);
}
console.log('All '+A.heroes.length+' Xunks: original attack/super/movement engine exercised.');
