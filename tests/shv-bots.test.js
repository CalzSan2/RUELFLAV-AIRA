'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
const rng=()=>{let seed=0x8945d731;return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}};
const make=(hero=34)=>{const s=A.create(6,0,[hero,1,0,0,0,0].map(hero=>({hero})));s.walls=[];s.bushes=[];s.loot67=[];s.players.forEach((p,i)=>Object.assign(p,{x:i===0?-5:i===1?0:i%2?20:-20,z:i<2?0:10+i,spawnShield:0,shield:0,rest:999}));return s;};
const step=(s,n,inputs=[])=>{for(let i=0;i<n;i++)A.step(s,inputs,1/60)};
assert.equal(A.heroes.length,40);assert.equal(A.heroes[34].name,'SHV');assert.equal(A.looks(34).length,6);
assert.deepEqual(Array.from(A.maintenanceHeroes),[]);
const profile=A.profile();profile.coins=50000;profile.gems=10000;for(const id of [7,8,11])A.change(profile,'buy','hero:'+id);profile.items.push('skin:7');profile.hero=7;A.roll(profile);assert.equal(profile.hero,7);assert(profile.items.includes('hero:7')&&profile.items.includes('skin:7'));
for(const hero of [7,8,11]){
 assert.equal(profile.items.filter(k=>k==='hero:'+hero).length,1)
 A.change(profile,'select',hero);assert.equal(A.member(profile).hero,hero)
 assert.equal(A.create(3,0,[{hero,skin:1}],true).players[0].hero,hero)
}
for(const hero of A.maintenanceHeroes){assert.throws(()=>A.change(profile,'select',hero),/manutenção/);assert.throws(()=>A.change(profile,'equip','base:'+hero),/manutenção/);assert.equal(A.member(profile,hero).hero,0);assert.equal(A.create(3,0,[{hero,skin:1}],true).players[0].hero,0);}
for(let i=0;i<30;i++)assert(A.create(6,0,[]).players.every(p=>A.playableHero(p.hero)));
A.change(profile,'buy','hero:34');for(const l of A.looks(34).slice(1)){A.change(profile,'buy',l.key);A.change(profile,'equip',l.key);assert.equal(A.member(profile).hero,34);assert.equal(A.member(profile).skin,l.i);}
{
 const s=make(),p=s.players[0],v=s.players[1],before=v.hp;
 p.ult=0;step(s,1,[{special:true,a:0}]);assert.equal(p.ult,0);assert.equal(s.clones.filter(q=>q.shvClone).length,0);
 step(s,17,[{fire:true,a:0}]);
 assert(p.shvLast&&p.shvLast.hero===1);assert(v.slow>0);
 assert.equal(s.shots.filter(q=>q.shvRocket).length,2);
 assert(s.shots.filter(q=>q.shvRocket).every(q=>q.life*Math.hypot(q.vx,q.vz)<=7.01));
 step(s,32);assert.equal(Math.round(before-v.hp),1640);
 assert.equal(s.shots.filter(q=>q.shvRocket).length,0); // no recursive trigger
 p.ult=0;step(s,1,[{special:true,a:0}]);const clones=s.clones.filter(q=>q.shvClone);assert.equal(clones.length,2);assert(clones.every(q=>q.hp===1&&q.copyHero===1&&q.copySkin===0&&q.team===p.team));
 A.hit(s,clones[0],v,1,{});assert.equal(clones[0].hp,0);assert.equal(clones[0].life,0);
 step(s,600);assert.equal(s.clones.filter(q=>q.shvClone).length,0);
}
{
 const s=make(0),p=s.players[0],v=s.players[1];p.bot=true;const random=rng();
 let react=0,precise=0;
 for(let i=0;i<2000;i++){
   s.t=i*.5;const b={owner:1,id:i,life:.25,aiVolley:'volley'+i},r=A.botThreatDecision(s,p,b,random);react+=r.react;
   for(let j=0;j<8;j++){const same=A.botThreatDecision(s,p,{...b,id:5000+i*8+j},()=>{throw Error('Decision re-rolled')});assert.equal(same,r);}
   const u={botAimTarget:v.id,a:0},a=A.botAimShot(s,p,u,random);precise+=a.botPrecise;
   assert.equal(u.a,0);
 }
 assert(react>930&&react<1070);assert(precise>930&&precise<1070);
 console.log('Decisões seeded:',react/20+'% esquiva;',precise/20+'% precisão.');
}
{
 // Actual engine collision experiment; stationary target, individual shots, no walls.
 const s=make(0),p=s.players[0],v=s.players[1];p.bot=true;s.practice=true;s.noSuper=true;
 let hits=0;for(let i=0;i<320;i++){
   p.brain={fire:true,a:0,x:0,z:0,botAimTarget:v.id};p.cd=0;p.fix=3;p.x=-7;p.z=0;v.x=0;v.z=0;v.hp=v.max;v.rest=999;s.shots=[];s.fx=[];s.winner=null;
   step(s,1);p.brain={};step(s,35);if(v.hp<v.max)hits++;
 }
 assert(hits>=105&&hits<=215,'Observed hits '+hits);
 console.log('Taxa real de acerto em alvo parado, Finn a 7 m:',(100*hits/320).toFixed(1)+'%');
}
console.log('SHV, cinco skins, manutenção Heroica, decisões de bots e colisões: OK');
