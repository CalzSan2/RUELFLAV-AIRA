'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
const make=(id)=>{const s=A.create(6,0,[{hero:id},{hero:0},{hero:0},{hero:0},{hero:0},{hero:0}]);s.walls=[];s.bushes=[];s.loot67=[];s.players.forEach((p,i)=>Object.assign(p,{x:i===0?0:i===1?5:i===2?4:i===3?7:i%2?22:-22,z:i<4?0:10+i,spawnShield:0,shield:0,rest:999}));return s;};
const tick=(s,n)=>{for(let i=0;i<n;i++)A.step(s,[],1/60)};
{
 const s=make(1),[p,rival,ally]=s.players;p.angle=0;p.fix=3;
 A.fireBasic(s,p,{a:0,distance:5});assert.equal(s.shots.length,3);assert(s.shots.every(b=>b.damage===640));s.shots=[];
 rival.hp=rival.max-1000;ally.hp=ally.max-1000;
 A.bitaDeploy(s,p,{a:0,distance:4});const q=s.clones[0];assert(q.bitaCannon&&q.hp===4200&&q.r===5);
 tick(s,60);assert(Math.abs(rival.hp-(rival.max-880))<.1);assert.equal(ally.hp,ally.max-1000);
 tick(s,180);assert(s.clones.some(b=>b.bitaCannon),'persists until destroyed');
 assert(A.targets(s,rival).includes(q));A.hit(s,q,rival,5000,{});assert(q.dead&&q.hp===0);tick(s,2);assert(!s.clones.some(b=>b.bitaCannon));
 A.bitaDeploy(s,p,{a:0,distance:2},true);assert(s.clones[0].max===5250&&s.clones[0].r===6);
 A.bitaDeploy(s,p,{a:0,distance:3});assert.equal(s.clones.length,1);
}
{
 const s=make(13),[p,v,,other]=s.players;Object.assign(v,{x:5,z:0,hp:10000,max:10000});Object.assign(other,{x:6,z:3,hp:10000,max:10000});
 p.angle=0;p.fix=3;A.fireBasic(s,p,{a:0,distance:5});assert(s.shots.every(b=>b.zappBolt&&b.damage===600));
 tick(s,27);assert(Math.abs(v.hp-8580)<.1);assert(Math.abs(other.hp-9580)<.1);
 const s2=make(13),q=s2.players[0];q.angle=0;s2.players[1].hp=s2.players[1].max=20000;
 A.castReworked(s2,q,13,false,{distance:5});tick(s2,40);const zone=s2.storms.find(b=>b.superKind==='zapp');assert(zone&&zone.r===4.7);const hp=s2.players[1].hp;tick(s2,60);assert(Math.abs(s2.players[1].hp-(hp-560))<.1);
}
{
 const s=make(1),p=s.players[0],before=JSON.stringify(s),u={a:0,distance:5};
 const basic=A.aimPlan(s,p,u);assert.equal(basic.filter(q=>q.kind==='line').length,3);assert(basic.every(q=>Math.abs(q.range-9)<.01));assert.equal(JSON.stringify(s),before);
 const special=A.aimPlan(s,p,u,true);assert(special.some(q=>q.kind==='circle'&&q.r===5&&q.x===5));assert.equal(JSON.stringify(s),before);
 const auto=A.superAutoAim(s,p);assert.equal(auto.distance,5);
 const ctrl=A.controls({special:true,superAuto:true,a:1,distance:10});assert(ctrl.superAuto);
 p.ult=0;A.step(s,[ctrl],1/60);assert(s.clones.some(q=>q.bitaCannon&&Math.abs(q.x-5)<.01&&Math.abs(q.z)<.01),'authority auto selects nearest rival');
}
{
 for(const h of A.heroes.filter(h=>A.playableHero(h.id))){
   const s=make(h.id),p=s.players[0];p.hero=h.id;p.fix=3;const before=JSON.stringify(s);
   for(const power of [false,true]){const plan=A.aimPlan(s,p,{a:0,distance:5},power);assert(Array.isArray(plan));assert(plan.every(q=>Object.values(q).filter(v=>typeof v==='number').every(Number.isFinite)),h.name);}
   assert.equal(JSON.stringify(s),before,h.name+' guide must not mutate game');
 }
}
console.log('Bita: 640×3, persistent destructible 120 PV/s cannon, correct team and Gange. Zapp circuit + relay. All playable heroes native cast guides and authority auto aim: OK.');
