'use strict';
const assert=require('node:assert/strict'),{createEngine}=require('../battle-engine'),{A}=createEngine();
const make=(map=13)=>{const s=A.create(2,map,[{hero:27},{hero:28}],true);s.players.forEach(p=>{p.spawnShield=0;p.shield=0});return s};
assert.equal(A.heroes.length,37);assert.equal(A.heroes[27].name,'Zíper');assert.equal(A.heroes[28].name,'Batuque');
{
 const s=make(),p=s.players[0],v=s.players[1];Object.assign(p,{x:-5,z:0,angle:0});Object.assign(v,{x:0,z:0});s.walls=[];
 A.sinalCast(s,p,27,false,{});const b=s.shots[0];const initial=v.hp;
 for(let i=0;i<72&&b.life>0;i++)A.sinalNeedleTick(s,b,1/60);
 assert(v.hp<initial);assert(b.hits['1:0']);assert(b.hits['1:1']);
}
{
 const s=make(),p=s.players[0];s.walls=[{id:200,x:0,z:0,w:1,h:7}];Object.assign(p,{x:-5,z:0,angle:0});
 A.sinalCast(s,p,27,true,{distance:8});assert.equal(A.solid(s,0,0,.48),false);s.t=5.1;A.sinalTick(s,.1);assert.equal(A.solid(s,0,0,.48),true);
}
{
 const s=make(),p=s.players[1],v=s.players[0];s.walls=[];Object.assign(p,{x:-5,z:0,angle:0});Object.assign(v,{x:0,z:0,hp:50000,max:50000,rest:999});
 const base=p.max; p.hp=base*.65;
 // Each golden-time basic can contribute at most once, even with 3 notes and return hits.
 for(let attack=0;attack<6;attack++){
   s.t=attack+1;A.sinalCast(s,p,28,false,{});assert.equal(s.shots.length,3);
   const b=s.shots[1];assert(b.batuqueNote);assert.equal(b.beat,true);
   const before=v.hp;
   for(const note of s.shots)for(let k=0;k<180;k++)if(!A.batuqueNoteTick(s,note,1/60))break;
   assert(v.hp<before);assert.equal(p.batuqueLevel||0,Math.floor((attack+1)/2));assert.equal(p.sinalCombo,(attack+1)%2);
   if(attack===0){assert(b.hits[v.id+':0']);assert(b.hits[v.id+':1']);}
   if(attack===3){assert(Math.abs(p.max-base*1.1)<.001);assert(Math.abs(p.hp/p.max-.65)<.001);}
   s.shots=[];
 }
 s.t=7;A.sinalCast(s,p,28,false,{});assert(s.shots.every(b=>b.r>.55&&b.damage===390&&b.duration<1.98));A.sinalCast(s,p,28,true,{},true);assert.equal(s.drops.length,3);assert(s.drops.every(d=>d.r===6));
 A.spawn(s,p);assert.equal(p.batuqueLevel,0);assert(Math.abs(p.max-base)<.001);
}
{
 const s=make(13),before=A.wallList(s).find(b=>b.sinalRail===1).z;s.t=9.5;A.sinalTick(s,.1);assert(A.wallList(s).find(b=>b.sinalRail===1).z>before+5);
}
{
 const s=make(14),p=s.players[0];assert(s.ball.z===-8);Object.assign(p,{x:-10.5,z:0});A.move(s,p,2,0);assert.equal(p.x,-10.5);
 for(let i=0;i<3;i++)A.sinalProjectile(s,{x:0,z:-8});assert(s.sinalBridges[0].until>s.t);s.t=8;A.sinalTick(s,.1);assert.equal(s.sinalBridges[0].hits,0);
}
{
 const s=make(15),p=s.players[0];Object.assign(p,{x:-13,z:0});assert(A.sinalAir(s,p,{jump:true}));s.t=.6;A.sinalTick(s,.1);assert(A.lift(s,p)>4);s.t=1.21;A.sinalTick(s,.1);assert(p.x>10);assert(!p.sinalFlight);
}
for(let map=13;map<=15;map++){const s=make(map);for(let i=0;i<720;i++)A.step(s,[{fire:true,a:0},{fire:true,a:Math.PI}],1/60);assert(s.players.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.hp)));assert.equal(JSON.parse(JSON.stringify(s)).map,map)}
console.log('Sinal Aberto: 2 Xunks, 3 arenas, supers e simulação OK.');
