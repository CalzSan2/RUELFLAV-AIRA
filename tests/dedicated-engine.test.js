'use strict';
const assert=require('node:assert/strict');
const {createEngine}=require('../battle-engine');
const codec=require('../game/js/net-snapshot');
for(let mode=0;mode<19;mode++){
 const {A}=createEngine();
 const g=A.configure(A.create(mode,mode===16?12:0,[{name:'Player One',hero:0,skin:0},{name:'Player Two',hero:26,skin:0}]),{});
 assert.equal(g.players.length,A.capacity(mode));
 const base={frame:1,game:codec.normalize(g)};
 for(let i=0;i<300&&g.winner===null;i++){
   const input={0:A.controls({x:.6,z:.5,a:0,fire:i%15===0,special:i%80===0}),1:A.controls({x:-.6,z:-.5,a:Math.PI,fire:i%20===0})};
   A.step(g,input,1/60);
 }
 const next=codec.normalize(g);
 assert.ok(next.players.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.z)&&Number.isFinite(p.hp)), 'Invalid state in mode '+mode);
 assert.deepEqual(codec.decode(base,codec.delta(base,next,2,{})),next);
 console.log('Mode '+mode+': '+g.players.length+' players, '+g.t.toFixed(1)+' s, snapshot OK');
}
