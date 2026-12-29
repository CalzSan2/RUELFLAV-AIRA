'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine(),id=A.collectorId;
assert.equal(id,37);assert.equal(A.heroes[id].rarity,6);assert.equal(A.heroes[id].price,7000);assert.equal(A.offers.find(o=>o[0]==='hero:37')[2],'coins');
assert(A.playableHero(id));assert(A.botHero(id));assert.deepEqual(Array.from(A.maintenanceHeroes),[7,8,11]);assert(A.isRetiredHero(35));assert(A.isSecretHero(36));
const owner=A.profile();owner.coins=10000;const gems=owner.gems;A.change(owner,'buy','hero:37');assert.equal(owner.coins,3000);assert.equal(owner.gems,gems);A.change(owner,'select',id);
for(const look of A.looks(id).slice(1)){owner.coins=10000;A.change(owner,'buy',look.key);A.change(owner,'equip',look.key);assert.equal(owner.skins[id],look.i);}
function make(target=1){
 const s=A.create(6,0,[{hero:id},{hero:target,secretEntitlement:target===36},{hero:0},{hero:0},{hero:0},{hero:0}]);s.walls=[];s.bushes=[];s.loot67=[];s.players.forEach((p,i)=>Object.assign(p,{x:i===0?-5:i===1?0:i%2?22:-22,z:i<2?0:10+i,spawnShield:0,shield:0,rest:999}));return s;
}
function capture(s){const [p,v]=s.players;A.hit(s,v,p,1e8,{});assert.equal(p.collectorEssence.hero,v.hero);return p;}
function steps(s,n){for(let i=0;i<n;i++)A.step(s,[],1/60)}
{
 const s=make(),[p,v]=s.players;p.angle=0;
 A.fireBasic(s,p,{a:0,distance:5});assert.equal(s.shots.length,1);assert(s.shots[0].collectorBolt);assert(!p.collectorEssence);
 // Merely damaging does not capture. KO credit actually triggers the state.
 steps(s,20);assert(!v.dead&&!p.collectorEssence);v.hp=1;p.cd=0;p.fix=3;A.fireBasic(s,p,{a:0,distance:5});steps(s,20);
 assert(v.dead&&p.collectorEssence?.hero===1);assert.equal(p.kills,1);
 const g=p.collectorEssence.generation;A.hit(s,v,p,1e8);assert.equal(p.collectorEssence.generation,g);
 // Revive nearby rival for hit testing, then basic retains own plus Bita triple.
 const other=s.players[3];Object.assign(other,{x:0,z:0,hp:50000,max:50000,rest:999});
 s.shots=[];p.fix=3;p.cd=0;A.fireBasic(s,p,{a:0,distance:5});assert.equal(s.shots.length,4);assert.equal(s.shots.filter(b=>b.collectorBolt).length,1);assert.equal(s.shots.filter(b=>b.collectorHero===1).length,3);
 const copy=s.shots.find(b=>b.collectorHero===1);assert.equal(copy.collectorScale,.45);assert.equal(A.attackActor(s,copy).hero,1);
 const hp=other.hp;steps(s,25);assert(other.hp<hp-820);assert(other.hp>=hp-820-3*640*.45-1);
}
{
 const s=make(24),p=capture(s);s.shots=[];s.drops=[];p.fix=3;p.angle=0;A.fireBasic(s,p,{a:0,distance:5});
 assert(s.shots.some(b=>b.collectorBolt));assert(s.drops.some(b=>b.cdTerminal&&b.collectorHero===24));steps(s,55);
 assert(s.clones.some(q=>q.terminal&&q.collectorHero===24));assert(JSON.stringify(s).length>0);
}
{
 const s=make(27),p=capture(s);s.shots=[];p.fix=3;p.angle=0;A.fireBasic(s,p,{a:0,distance:6});
 assert(s.shots.some(b=>b.sinalNeedle&&b.collectorHero===27));steps(s,50);assert(s.shots.some(b=>b.sinalNeedle&&b.return));
}
{
 const s=make(16),p=capture(s);const v=s.players[3];Object.assign(v,{x:-2,z:0,hp:50000,max:50000});p.angle=0;p.fix=3;
 const before=v.hp;A.fireBasic(s,p,{a:0,distance:3});assert(Math.abs(before-v.hp-1320*.45)<.1);assert(s.shots.some(b=>b.collectorBolt));
}
{
 const s=make(25),p=capture(s);p.angle=0;p.fix=3;A.fireBasic(s,p,{a:0,distance:5});assert(s.drops.some(b=>b.waterVal&&b.collectorHero===25));steps(s,42);
 assert(s.storms.some(b=>b.valPool&&b.collectorHero===25));const v=s.players[3];v.hero=0;v.hp=1;A.hit(s,v,p,1e8);assert.equal(p.collectorEssence.hero,0);steps(s,1);assert(!s.storms.some(b=>b.valPool&&b.collectorHero===25));
}
{
 const s=make(34),p=capture(s);const v=s.players[3];Object.assign(v,{x:0,z:0,hp:50000,max:50000});p.angle=0;p.fix=3;A.fireBasic(s,p,{a:0,distance:5});assert(s.shots.some(b=>b.shvMain&&b.collectorHero===34));steps(s,20);assert(s.shots.some(b=>b.shvRocket&&b.collectorHero===34));assert(!s.clones.some(q=>q.shvClone));
}
{
 const s=make(1),p=capture(s);s.shots=[];p.angle=0;p.fix=3;p.gearReady65=s.t+1;A.fireBasic(s,p,{a:0,distance:5});assert(Math.abs(s.shots[0].damage-984)<.01);assert(s.shots.slice(1).every(b=>b.collectorScale===.45));
 s.shots=[];A.collectorCast(s,p,true,{distance:5},true);assert(s.drops.some(b=>b.collectorBurst&&b.damage===1700&&b.r===5));assert(s.shots.every(b=>b.collectorScale===.8));assert.equal(p.collectorBoostUntil-s.t,7);
 const own=p.collectorEssence.hero;const ally=s.players[2];ally.hp=1;A.hit(s,ally,p,1e8);assert.equal(p.collectorEssence.hero,own);
 A.spawn(s,p);assert.equal(p.collectorEssence,null);assert.equal(p.collectorBoostUntil,0);
}
// All available captured powers produce real cast output and survive simulation.
for(const h of A.heroes.filter(h=>A.playableHero(h.id)&&h.id!==id)){
 const s=make(h.id),p=capture(s);s.shots=[];s.drops=[];const v=s.players[3];Object.assign(v,{x:-3,z:0,hp:50000,max:50000,rest:999});p.angle=0;p.fix=3;const hp=v.hp;A.fireBasic(s,p,{a:0,distance:2});
 assert(s.shots.some(b=>b.collectorBolt));assert(s.shots.some(b=>b.collectorHero===h.id)||s.drops.some(b=>b.collectorHero===h.id)||v.hp<hp,'actual captured basic '+h.name);
 steps(s,155);assert(s.players.every(q=>Number.isFinite(q.hp)&&Number.isFinite(q.damage)&&Number.isFinite(q.kills)),h.name);assert(JSON.stringify(s).length>0);
}
console.log('Coletor: 7000 moedas, Heroico, skins, KO real, fusão de todos os básicos disponíveis, CD/Zíper/SHV/Valdete/Dentão, Super/Gange/gear e serialização OK');
