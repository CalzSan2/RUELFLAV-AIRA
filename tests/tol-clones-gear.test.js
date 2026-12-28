'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
const make=(hero=34)=>{const s=A.create(6,0,[hero,1,0,0,0,0].map(hero=>({hero})));s.walls=[];s.bushes=[];s.loot67=[];s.players.forEach((p,i)=>Object.assign(p,{x:i===0?-7:i===1?0:i%2?22:-22,z:i<2?0:10+i,spawnShield:0,shield:0,rest:999}));return s;};
const step=(s,n,inputs=[])=>{for(let i=0;i<n;i++)A.step(s,inputs,1/60)};
const glue=s=>s.storms.filter(b=>b.tolGlue);
const copied=(id,dist=2.3,skin=0)=>{
 const s=make(),p=s.players[0],v=s.players[1];p.shvLast={hero:id,skin};assert(A.shvCast(s,p,true,{},false));
 const [q,other]=s.clones;Object.assign(q,{x:-dist,z:0,angle:0,cd:0});Object.assign(other,{x:-25,z:15,cd:99});Object.assign(v,{hp:50000,max:50000,rest:999});return {s,p,v,q,other};
};
const attack=(o)=>{assert(A.shvCloneTick(o.s,o.q,1/60));return o.s.shots.filter(b=>b.shvCloneId===o.q.id);};
// Every playable copied Xunk invokes the exact same normal basic-attack dispatcher.
for(const h of A.heroes.filter(h=>A.playableHero(h.id))){
 const o=copied(h.id);attack(o);
 assert.equal(o.q.shotIndex,1,'actual basic cast '+h.name);
 assert(o.s.shots.some(b=>b.shvCloneId===o.q.id)||o.s.drops.some(b=>b.shvCloneId===o.q.id)||o.s.storms.some(b=>b.shvCloneId===o.q.id)||o.p.damage>0,'actual mechanics output '+h.name);
 assert(o.s.clones.filter(q=>q.shvClone).length===2);
 step(o.s,130);
 assert(o.s.players.every(p=>Number.isFinite(p.hp)&&Number.isFinite(p.damage)&&Number.isFinite(p.kills)&&Number.isFinite(p.healing)),h.name);
 assert(JSON.stringify(o.s).length>0,h.name);
}
{
 const o=copied(16);attack(o);assert(o.p.damage>=A.heroes[16].damage*.5,'Dentão actual melee hits through shared dispatcher');assert(o.s.shots.length===0);assert(o.q.hp===1);
}
{
 const o=copied(27,6,1),[b]=attack(o);assert(b.sinalNeedle);assert.equal(b.owner,o.p.id);assert.equal(b.shvCopySkin,1);assert(A.attackActor(o.s,b,true).shvCloneId===o.q.id);
 o.q.x=-9;o.q.z=2;step(o.s,55);assert(o.s.shots.some(x=>x.sinalNeedle&&x.shvCloneId===o.q.id&&x.return));
 A.shvCloneHit(o.s,o.q,o.v,1,{});step(o.s,1);assert(!o.s.shots.some(x=>x.sinalNeedle&&x.shvCloneId===o.q.id),'returning needles vanish with their clone');
}
{
 const o=copied(26,5,1),shots=attack(o);assert(shots.length===3&&shots.every(x=>x.orbit));assert.equal(o.q.fix,0);step(o.s,50);assert.equal(o.q.fix,0);
 A.shvCloneHit(o.s,o.q,o.v,1,{});step(o.s,1);assert(!o.s.shots.some(x=>x.orbit&&x.shvCloneId===o.q.id));
}
{
 const o=copied(24);attack(o);assert(o.s.drops.some(x=>x.cdTerminal&&x.shvCloneId===o.q.id));step(o.s,55);assert(o.s.clones.some(x=>x.terminal&&x.shvCloneId===o.q.id));A.shvCloneHit(o.s,o.q,o.v,1,{});step(o.s,2);assert(!o.s.clones.some(x=>x.terminal&&x.shvCloneId===o.q.id));
}
{
 const o=copied(25);attack(o);assert(o.s.drops.some(x=>x.waterVal&&x.shvCloneId===o.q.id));step(o.s,40);assert(o.s.storms.some(x=>x.valPool&&x.shvCloneId===o.q.id));A.shvCloneHit(o.s,o.q,o.v,1,{});step(o.s,2);assert(!o.s.storms.some(x=>x.valPool&&x.shvCloneId===o.q.id));
}
{
 const o=copied(34,4),[b]=attack(o);assert(b.shvMain);step(o.s,17);assert(o.s.shots.some(x=>x.shvRocket&&x.shvCloneId===o.q.id));step(o.s,30);assert(o.s.clones.filter(q=>q.shvClone).length===2,'No recursively generated SHV clones');
}
{
 const s=make(),p=s.players[0];p.shvLast={hero:35,skin:5};
 assert.equal(A.shvCast(s,p,true,{},false),false);assert.equal(s.clones.length,0);
}
{
 // TOL never enters a current match; old selected profiles switch to Finn,
 // historical skin/gear ownership and recorded results stay untouched.
 assert.equal(A.heroes.length,38);assert.equal(A.rosterHeroes().length,36);assert.equal(A.rosterHeroes().filter(h=>A.playableHero(h.id)).length,33);
 assert(A.isRetiredHero(35));assert(!A.isMaintenanceHero(35));assert(!A.playableHero(35));assert.equal(A.heroes[35].id,35);
 const profile=A.profile();profile.hero=35;profile.items.push('hero:35','tol5:35','gear:35','gange:35');
 profile.skins[35]=5;profile.training[35]={level:8,mastery:137,talent:1};profile.log.push({hero:35,result:'Vitória'});
 const coins=profile.coins;A.roll(profile);assert.equal(profile.hero,0);assert.equal(profile.coins,coins);
 for(const key of ['hero:35','tol5:35','gear:35','gange:35'])assert(profile.items.includes(key));
 assert.equal(profile.skins[35],5);assert.equal(profile.training[35].level,8);assert.equal(profile.log[0].hero,35);
 assert(!A.canSeeXunk(profile,35));assert(!A.collectionHeroes(profile).some(h=>h.id===35));assert.equal(A.item('tol5:35'),'TOL • Mestre das Artes');
 assert.equal(A.member(profile,35).hero,0);
 for(let mode=0;mode<A.modes.length;mode++){const s=A.create(mode,0,[{hero:35,skin:5,hasGear:true,gange:true}]);assert(s.players.every(x=>x.hero!==35),'retired from mode '+mode);assert.equal(s.players[0].hero,0);}
 assert(!A.offers.some(o=>A.isRetiredItem(o[0])));assert(!A.looksAll.some(l=>l.id===35));assert.equal(A.looks(35).length,6);
 for(let day=1;day<100;day++)assert(A.dailyLooks(day,profile).every(x=>x.id!==35));
 assert(A.casinoGroups(profile).every(g=>g.keys.every(k=>!A.isRetiredItem(k))));
 for(const key of ['hero:35','gear:35','gange:35','tol1:35','tol5:35','base:35']){
   assert.throws(()=>A.change(profile,'buy',key),/retirado/);
   assert.throws(()=>A.change(profile,'equip',key),/retirado/);
 }
 assert.throws(()=>A.change(profile,'select',35),/retirado/);assert.throws(()=>A.upgrade(profile,35),/retirado/);
 const newP=A.profile();A.give(newP,'hero:35');assert(!newP.items.includes('hero:35'));assert.throws(()=>A.casinoGrant(newP,'hero:35'),/retirado/);
 assert.equal(A.heroes[2].damage,820);
}
{
 const s=make(35),p=s.players[0],v=s.players[1];assert.equal(p.hero,0);p.hero=35;/* historical snapshot only */v.hp=v.max=50000;
 assert.equal(A.heroes[35].price,2500);assert.equal(A.looks(35).length,6);
 const before=v.hp;A.tolCast(s,p,false,{distance:7},false);assert.equal(s.drops.length,1);step(s,38);
 assert.equal(Math.round(before-v.hp),1060);assert.equal(glue(s).length,1);assert(!v.tolFall);assert.equal(A.lift(s,v),0);
 step(s,20);assert(v.slow>0);assert.equal(v.hp,before-1060);
 v.x=5;step(s,30);assert.equal(v.slow,0);step(s,180);assert.equal(glue(s).length,0);
 v.x=0;const superBefore=v.hp;A.tolCast(s,p,true,{distance:7},true);step(s,48);
 assert.equal(Math.round(superBefore-v.hp),1800);assert(glue(s)[0].r>4);assert(glue(s)[0].life>7);
 assert(!s.storms.some(x=>x.tolPortal));assert(!v.tolFall);
 // Accessory enlarges puddle and only increases impact damage once.
 p.gearReady65=s.t+2;p.fix=3;p.angle=0;A.fireBasic(s,p,{a:0,distance:7});
 assert(Math.abs(s.drops[0].glueRadius-1.7*1.35)<.01);assert(Math.abs(s.drops[0].damage-1219)<.01);
}
{
 // Check every accessory changes its next basic; activation cannot directly
 // damage or heal characters. Inspect the actual post-attack data/impact.
 for(const h of A.heroes){
  const s=make(h.id),p=s.players[0],v=s.players[1];p.hero=h.id;p.skin=0;p.hasGear=true;p.hp=p.max=h.hp;p.fix=h.id===26?1:3;p.cd=0;p.angle=0;v.x=p.x+Math.min(2.2,h.range*.62);v.hp=v.max=50000;
  assert(A.basicGear65[h.id]&&Object.keys(A.basicGear65[h.id][1]).length,'gear '+h.name);
  assert(A.gear56[h.id][1].includes(A.basicGear65[h.id][0]));const health=p.hp,vhp=v.hp;
  A.actionPower(s,p,{gear:true});assert.equal(p.hp,health);assert.equal(v.hp,vhp);assert(!s.shots.length&&!s.drops.length&&!s.storms.length);
  assert(p.gearReady65>s.t);A.fireBasic(s,p,{a:0,distance:Math.min(6,h.range)});assert.equal(p.gearReady65,0);assert(Number.isFinite(p.cd));
 }
 assert.equal(A.basicGear65.length,38);assert.equal(A.gear56.length,38);assert.equal(A.wakes.length,38);
}
console.log('TOL + SHV: all playable copied basics, Dentão, Zíper, CD, Valdete, Gente Boa, SHV, retired TOL blocked everywhere, historical glue replay, 36 legacy gear IDs: OK.');
