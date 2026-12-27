'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
assert.equal(A.maps[16].name,'Estação Suspensa');assert.equal(A.maps[17].name,'Bosque Biolume');assert.equal(A.modes[19].name,'Núcleo em Movimento');
const make=(map=17)=>{const s=A.create(19,map,[{hero:0},{hero:1},{hero:2},{hero:3},{hero:4},{hero:5}],false);s.walls=[];for(const p of s.players){p.x=p.team?25:-25;p.z=12;p.spawnShield=0;}return s};
{
 const s=make(),r=s.reactor;assert.equal(s.left,150);A.pulsoGoal(s,1);assert.equal(r.x,0);
 const p=s.players[0],enemy=s.players[1];p.x=0;p.z=0;A.pulsoGoal(s,.5);assert(r.x>0);const x=r.x;enemy.x=0;enemy.z=0;A.pulsoGoal(s,.5);assert.equal(r.x,x);assert.equal(r.velocity,0);
 p.x=-25;p.z=12;A.pulsoGoal(s,.5);assert(r.x<x);assert(r.velocity<=2.9);
 const others=s.players.filter(q=>q.team===1);for(const q of others){q.x=r.x;q.z=0;}for(let i=0;i<5;i++)A.pulsoGoal(s,.1);assert(r.direction===-1);assert(r.velocity<=2.9);
}
{
 const s=make();s.reactor.x=7;s.left=.01;A.pulsoGoal(s,.02);assert.equal(s.winner,0);
 const t=make();t.left=.01;A.pulsoGoal(t,.02);assert(t.reactor.sudden);assert.equal(t.left,15);assert.equal(t.winner,null);const red=t.players[1];red.x=0;red.z=0;A.pulsoGoal(t,.02);assert.equal(t.winner,1);
 const u=make();u.reactor.x=26.9;u.players[0].x=27;u.players[0].z=0;A.pulsoGoal(u,1);assert.equal(u.winner,0);
}
{
 const s=make(16);const p=s.players[0];p.x=-5.2;p.z=0;A.move(s,p,2,0);assert.equal(p.x,-5.2);
 p.x=-5.2;p.z=-7;A.move(s,p,2,0);assert.equal(p.x,-3.2);
 p.x=0;p.z=-7;s.t=9;A.sinalTick(s,.1);assert(s.pulsoWarning);s.t=11;A.sinalTick(s,.1);assert(s.pulsoMoving);assert.equal(p.z,-5);
 p.x=-5.2;p.z=16;A.move(s,p,2,0);assert.equal(p.x,-3.2);
}
{
 const s=make(17);const hidden=s.players[0],watcher=s.players[1];hidden.x=-10;hidden.z=-6;watcher.x=-17;watcher.z=-6;s.t=2;hidden.inBush=true;hidden.bushEntered=0;A.sinalTick(s,.1);A.updateBushVision(s);assert(hidden.hidden);assert(A.canSee(watcher,hidden));
 s.walls=[{id:9,x:-13.5,z:-6,w:1,h:8}];A.updateBushVision(s);assert(!A.canSee(watcher,hidden));s.walls=[];s.t=10;A.sinalTick(s,.1);A.updateBushVision(s);assert(!A.canSee(watcher,hidden));assert.equal(s.pulsoLight,1);
}
for(const map of [0,13,16,17]){const s=A.create(19,map,[{hero:0}],false);for(let i=0;i<720;i++)A.step(s,[{}],1/60);assert(s.players.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.hp)));assert(s.reactor&&Number.isFinite(s.reactor.x));assert.equal(JSON.parse(JSON.stringify(s)).mode,19);}
console.log('Pulso: arenas, pontes, visão, disputa, reversão, limite, vitória e morte súbita OK.');
