'use strict'
const assert=require('node:assert/strict')
const {A}=require('../battle-engine').createEngine()
const verified=new Set()
function check(id,scenario){
 const s=A.create(2,0,[{hero:id,name:'Xunk',evolved:true,secretEntitlement:true},{hero:0,name:'Rival'},{hero:1,name:'Aliado'},{hero:2,name:'Rival 2'}],false)
 s.practice=true;s.walls=[];s.bushes=[];s.t=10;s.ball.x=18
 s.players.forEach((v,i)=>Object.assign(v,{x:[-2,1,-.8,2.3,16,-16][i],z:0,rest:4,hp:10000,max:10000,spawnShield:0,angle:0,bot:false,shield:0}))
 const [a,b,c,d]=s.players
 assert(a.evolved&&a.hero===id)
 const step=(n=1,u=[])=>{for(let j=0;j<n;j++)A.step(s,u,1/60)}
 try{
  scenario(s,a,b,c,d,step)
  assert(Number.isFinite(a.hp+b.hp+c.hp+d.hp+a.x+a.z))
  A.spawn(s,a)
  assert.equal(Object.keys(a.trait701).length,0)
  verified.add(A.traits701[id][0])
 }catch(err){console.error(A.heroes[id].name);throw err}
}
check(0,(s,a,b)=>{
 a.dodge=3;a.fix=1;A.evoDodge701(s,a);A.hit(s,b,a,100,{})
 assert.equal(a.dodge,0);assert.equal(a.fix,2)
 a.dodge=3;A.evoDodge701(s,a);A.hit(s,b,a,100,{});assert.equal(a.dodge,3)
})
check(1,(s,a,b,c)=>{
 A.bitaDeploy(s,a,{distance:1,a:0});const q=s.clones[0]
 c.hp=8000;A.bitaTick(s,q,.5);assert.equal(c.hp,8105);assert.equal(b.hp,9875)
 q.hp-=500;A.hit(s,b,a,100,{});assert.equal(q.hp,q.max-180)
})
check(2,(s,a,b,c)=>{
 c.hp=8000;A.evoDodge701(s,a);A.trapTick701(s);assert.equal(c.hp,8000)
 s.t+=.7;A.trapTick701(s);assert.equal(c.hp,8570);assert.equal(s.traps701.length,0)
})
check(3,(s,a,b)=>{
 b.x=0;const t={}
 for(const k of [t,t,t,{},{}])A.hit(s,b,a,100,k)
 A.traitTick701(s,a,.01);assert(a.guard>0&&b.burn>0)
})
check(4,(s,a,b)=>{
 const q={owner:a.id,x:0,z:0,astral:true,r:5,life:3}
 s.storms.push(q)
 for(let i=0;i<6;i++)s.shots.push({owner:b.id,x:0,z:0})
 A.traitTick701(s,a,.01);assert.equal(q.absorbed701,5);assert.equal(s.shots.filter(v=>v.consumed701).length,5)
})
check(5,(s,a,b,c,d,step)=>{
 a.hp=8000;A.fireBasic(s,a);step(18);assert.equal(a.trait701.suns,1)
 A.evoDodge701(s,a);assert(a.shield>0&&a.hp>8000);assert.equal(a.trait701.suns,0)
})
check(6,(s,a,b,c,d,step)=>{
 A.fireBasic(s,a,{distance:3});step(61)
 assert(b.snTrapUntil>s.t&&b.snNoDodgeUntil>s.t)
 step(1,[{},{dodge:true}]);assert(!b.dash&&b.snTrapUntil>s.t&&!b.snFlightUntil)
})
check(7,(s,a,b)=>{
 a.hp=8000;A.hit(s,b,a,100,{form702:1});A.hit(s,b,a,100,{form702:0})
 assert(a.hp===8380&&b.snNoDodgeUntil>s.t)
})
check(8,(s,a,b,c,d)=>{
 for(const form702 of [0,0,2])A.hit(s,b,a,100,{form702})
 assert.equal(d.hp,d.max);A.hit(s,b,a,100,{form702:3})
 assert(c.armor67===650&&d.hp<d.max)
})
check(11,(s,a,b)=>{
 a.dodge=3;A.hit(s,b,a,100,{form702:1});assert(a.dodge)
 A.hit(s,b,a,100,{form702:0});assert(a.haste&&b.x>1&&!a.dodge)
})
check(9,(s,a,b)=>{
 b.x=6;A.buildDoors(s,a);assert.equal(s.doors.length,3)
 A.evoDodge701(s,a);assert(a.x>0&&a.guard>0);assert.equal(s.doors.length,2)
})
check(10,(s,a,b,c)=>{
 a.flight=3;c.burn=c.poison=2;A.traitTick701(s,a,.01)
 assert(!c.burn&&!c.poison&&c.armor67===600)
 a.fix=1;A.evoLanding701(s,a);assert.equal(a.fix,2);assert(b.x>1)
})
check(12,(s,a,b)=>{
 a.memory=[{t:8,x:-7,z:1,hp:8000}]
 A.hit(s,a,b,50000,{});assert.equal(a.hp,4000);assert.equal(a.x,-7)
 a.shield=0;a.memory=[{t:8,x:-9,z:0,hp:7000}];A.hit(s,a,b,50000,{});assert(a.dead)
})
check(13,(s,a,b,c,d,step)=>{
 a.gear=5;A.fireBasic(s,a);step(16);assert(b.snNoDodgeUntil>s.t&&b.snAttackLock>s.t&&a.gear<=3)
})
check(14,(s,a,b)=>{b.slow=1;A.hit(s,b,a,100,{});assert.equal(b.stun,.7)})
check(15,(s,a,b)=>{
 b.x=0;A.extraSuper(s,a,15,false);const copy=s.clones[0];copy.x=-8;copy.z=0
 A.evoDodge701(s,a);assert.equal(a.x,-8);assert(b.hp<10000&&copy.life===0)
})
check(16,(s,a,b)=>{a.hp=7000;b.hp=4000;A.hit(s,b,a,100,{});assert.equal(a.hp,7450);assert(b.x<1)})
check(17,(s,a,b,c)=>{
 c.hp=7000;A.spill(s,a,false);A.traitTick701(s,a,.01);assert(c.haste&&c.hp>7000)
})
check(18,(s,a,b)=>{
 a.hp=5000;a.jeyMonsterUntil=12
 for(let i=0;i<6;i++)A.hit(s,b,a,100,{})
 assert(Math.abs(a.jeyMonsterUntil-15)<1e-5);assert.equal(a.hp,6150)
})
check(19,(s,a,b,c,d,step)=>{
 A.fireBasic(s,a);step(18);assert(b.burn>0);assert(!d.burn)
 A.fireBasic(s,a);step(18);assert(d.burn>0&&d.hp<10000)
 const hp=d.hp;A.hit(s,b,a,100,{});assert.equal(d.hp,hp)
 s.t+=2;b.hp=50;A.hit(s,b,a,100,{});assert(b.dead&&d.hp<hp);assert.equal(b.deaths,1)
})
check(20,(s,a,b,c,d,step)=>{
 A.fireBasic(s,a,{distance:3});step(48)
 assert(s.evoZones.some(q=>q.kind==='pull'));assert(b.snNoDodgeUntil>s.t)
})
check(21,(s,a,b,c,d,step)=>{
 A.fireBasic(s,a,{distance:1.5});step(55);assert(c.guard&&c.rapid701>s.t)
})
check(22,(s,a,b,c,d)=>{
 const gun={owner:a.id,cannon:true,hp:1500,x:0,z:0}
 s.clones.push(gun);A.evoDetonate701(s,a,b);assert(d.hp<10000&&gun.x===b.x)
})
check(23,(s,a)=>{a.fix=1;A.fireBasic(s,a);assert.equal(a.fix,1);assert(a.guard>0)})
check(24,(s,a,b,c,d,step)=>{
 A.fireBasic(s,a,{distance:4});step(52);assert(s.clones.length>0)
 A.evoDodge701(s,a);assert(a.x>0&&b.slow>0);assert(!s.clones.length)
})
check(25,(s,a,b,c,d,step)=>{
 c.hp=7000;c.slow=2;A.fireBasic(s,a,{distance:1.5});step(55)
 assert(c.hp>7000&&!c.slow)
})
check(26,(s,a,b,c,d,step)=>{
 a.dodge=3;A.fireBasic(s,a);step(115);assert(!a.dodge&&a.armor67>0)
})
check(27,(s,a,b,c,d,step)=>{
 A.fireBasic(s,a);step(70);assert(b.snNoDodgeUntil>s.t&&b.x<1)
})
check(28,(s,a,b,c)=>{
 a.fix=1;c.gear=4;const q={beat:true,batuqueCast:3}
 A.evoBeat701(s,a,q);A.evoBeat701(s,a,q);assert.equal(a.fix,2);assert.equal(c.gear,2.5)
})
check(29,(s,a)=>{
 s.storms.push({owner:a.id,pulsoCorridor:true,life:2,points:[{x:-9,z:0}]})
 A.evoDodge701(s,a);assert(a.x===-9&&!s.storms.length&&a.armor67===500)
})
check(30,(s,a,b)=>{
 a.pulsoPlate=800;a.pulsoPlateUntil=s.t+3;A.hit(s,a,b,1000,{})
 assert.equal(a.trait701.stored,350);A.evoDodge701(s,a);assert(b.hp<10000&&!a.trait701.stored)
})
check(31,(s,a,b,c)=>{
 A.pulsoCast(s,a,31,true,{distance:6});const q=s.clones[0]
 c.poison=2;A.evoDodge701(s,a);assert(q.x===a.x&&!c.poison&&q.life>5)
})
check(32,(s,a,b,c,d,step)=>{
 a.hp=c.hp=7000;A.fireBasic(s,a);step(10);assert.equal(c.hp,7420);assert.equal(a.hp,7140)
})
check(33,(s,a,b,c,d,step)=>{
 c.z=8;A.evoDodge701(s,a);b.angle=Math.PI;A.fireBasic(s,b);step(30)
 assert(!a.trait701.mirror);assert(b.hp<10000);assert.equal(a.hp,10000)
})
check(34,(s,a,b)=>{
 const q={owner:a.id,shvClone:true,hp:2000,life:6,x:-8,z:0}
 s.clones.push(q);A.hit(s,a,b,20000,{});assert(a.hp===2500&&a.x===-8&&!q.hp)
 a.shield=0;s.clones.push({...q,hp:1000,life:4});A.hit(s,a,b,20000,{});assert(a.dead)
})
check(36,(s,a,b,c)=>{
 c.hp=7500;const q={x:9,z:0,lock701:b.id,life701:b.deaths}
 A.evoEcho701(s,a,q);assert.equal(q.x,b.x);A.evoEchoHeal701(s,a,q);A.evoEchoHeal701(s,a,q);assert.equal(c.hp,7850)
})
check(37,(s,a,b)=>{
 const t={};for(const k of [t,t,{}])A.hit(s,b,a,100,k)
 assert(!a.collectorEssence);A.hit(s,b,a,100,{});assert(!b.dead&&a.collectorEssence.hero===b.hero)
})
check(38,(s,a,b)=>{
 a.fix=1;const q={iris611:1};A.evoRicochet701(s,a,q,b);assert.equal(a.fix,1)
 q.reflected701=true;b.hidden=true;A.evoRicochet701(s,a,q,b);assert.equal(a.fix,2);assert(!b.hidden&&b.revealUntil>s.t)
})
check(39,(s,a,b,c,d,step)=>{
 c.hp=8000
 for(let i=0;i<2;i++){A.fireBasic(s,a);step(14)}
 assert.equal(a.doses702,2)
 A.fireBasic(s,a);assert.equal(a.doses702,0);assert(s.shots.at(-1).ticket.heavy)
 const f=a.fix;step(14);assert(a.fix>f);assert.equal(c.hp,8520)
 A.proteinCast702(s,a,true,true);assert.equal(c.armor67,1400);assert.equal(a.armor67,1400)
})
assert.equal(verified.size,A.heroes.filter(h=>A.playableHero(h.id)).length)
console.log('OK • '+verified.size+' especialidades com ativação e renascimento')
