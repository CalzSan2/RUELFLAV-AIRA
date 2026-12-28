'use strict';
const assert=require('node:assert/strict'),{createEngine}=require('../battle-engine'),{A}=createEngine();
const eps=(a,b,tol=.05)=>assert(Math.abs(a-b)<=tol,`${a} versus ${b}`);
const make=(id,enemy=30)=>{
 const s=A.create(6,0,[id,enemy,0,1,2,3].map(hero=>({hero})));
 s.walls=[];s.loot67=[];s.bushes=[];
 s.players.forEach((p,i)=>Object.assign(p,{x:i%2?19:-19,z:6+Math.floor(i/2)*3,spawnShield:0,shield:0,rest:99}));
 return s;
};
const set=(p,x,z,a=0)=>Object.assign(p,{x,z,angle:a,spawnShield:0,shield:0,rest:99,vx:0,vz:0});
const step=(s,n,inputs=[])=>{for(let i=0;i<n;i++)A.step(s,inputs,1/60)};
assert.equal(A.heroes.length,37);
for(const [id,name,rarity] of [[29,'Nimbo',3],[30,'Tatuí',4],[31,'Lúmina',5]]){
 assert.equal(A.heroes[id].name,name);assert.equal(A.heroes[id].rarity,rarity);
 assert.equal(A.looks(id).length,4);assert.equal(new Set(A.looks(id).map(x=>x.key)).size,4);
 assert.equal(A.gear56[id].length,3);assert(A.wakes[id][1]);assert(Number.isFinite(A.fixTime({hero:id})));
}
{
 const s=make(29),[p,v,ally,e]=s.players;set(p,-4,0);set(v,0,0);set(e,0,3.5);
 const hp=v.hp,hp2=e.hp;
 A.pulsoCast(s,p,29,false);
 assert.equal(s.shots.length,2);assert(s.shots[1].pulsoDelay>0);
 step(s,15);eps(hp-v.hp,720);assert(!v.pulsoMarkUntil);
 step(s,15);eps(hp-v.hp,1440);assert(v.pulsoMarkUntil>s.t);
 A.pulsoCast(s,p,29,false);step(s,35);eps(hp2-e.hp,420);
 assert(v.pulsoMarkUntil>s.t); // both jets in the next volley can mark again
 s.t=v.pulsoMarkUntil+.01;A.pulsoPlayerTick(s,v);assert(!v.pulsoMarkUntil&&!v.pulsoMark);
}
{
 const s=make(29),[p,v,ally]=s.players;set(p,-7,0);set(ally,-4,1);
 A.pulsoCast(s,p,29,true,{distance:8},true);step(s,25);
 assert(p.x>.5);const lane=s.storms.find(q=>q.pulsoCorridor);assert(lane&&lane.points.length>1);assert(ally.haste>0);assert(p.pulsoGangeUntil>s.t+6);
 A.pulsoCast(s,p,29,false);assert(s.shots[0].r>.23);
 A.pulsoCorridorTick(s,lane,lane.life+.1);assert(lane.life<=0);
 s.storms=s.storms.filter(q=>q!==lane);s.shots=[];step(s,20);assert(!ally.haste);
}
{
 const s=make(30),[p,v]=s.players;set(p,-3,0);set(v,0,0);
 A.pulsoCast(s,p,30,false);A.pulsoCast(s,p,30,false);assert(!p.pulsoPlate);
 A.pulsoCast(s,p,30,false);eps(v.max-v.hp,4080);assert(p.pulsoPlateUntil>s.t);assert.equal(p.pulsoArmHits,0);
 const before=p.hp;A.hit(s,p,v,1000,{});eps(before-p.hp,650);assert(p.pulsoPlate<950);
 p.angle=Math.PI;A.pulsoCast(s,p,30,false);assert.equal(p.pulsoArmHits,0);
 s.t=p.pulsoPlateUntil+.01;A.pulsoPlayerTick(s,p);assert(!p.pulsoPlate);
}
{
 const s=make(30),[p,v]=s.players;set(p,-7,0);set(v,-2,0);
 A.pulsoCast(s,p,30,true,{distance:8},true);step(s,30);
 assert(v.x>.1);const wall=s.doors.find(q=>q.pulsoBarrier);assert(wall&&wall.h>=5.4&&wall.life>5);
}
{
 const s=make(31),[p,v,a,,b]=s.players;set(p,-7,0);set(a,-3,0);set(b,0,0);set(v,3,0);
 a.hp=a.max-1000;b.hp=b.max-1000;
 A.pulsoCast(s,p,31,false);step(s,45);
 eps(a.max-a.hp,640);eps(b.max-b.hp,1000);eps(v.max-v.hp,980);
}
{
 const s=make(31),[p,v,a]=s.players;set(p,-7,0);set(a,-3,0);set(v,-1,1);
 a.hp=a.max-1000;
 A.pulsoCast(s,p,31,true,{distance:4},true);const f=s.clones.find(q=>q.pulsoFarol);
 assert(f&&f.hp===2100&&f.duration===5);
 step(s,60);eps(a.max-a.hp,640,1); // 360/s boosted
 v.hidden=true;a.bushWitnesses=[];v.bushWitnesses=[];A.pulsoFarolVision(s);assert(A.canSee(a,v));
 // Obstacle between the lantern/observer and hidden rival stops illumination.
 s.walls=[{id:700,x:-2,z:.5,w:.4,h:4}];v.bushWitnesses=[];A.pulsoFarolVision(s);assert(!A.canSee(a,v));
 assert(A.targets(s,v).includes(f));const hp=f.hp;A.hit(s,f,v,1000,{});assert(f.hp<hp);A.hit(s,f,v,5000,{});assert(f.dead&&f.life===0);
 const old=a.hp;step(s,10);eps(a.hp,old);
 A.pulsoCast(s,p,31,false);assert(s.shots.at(-1).pulsoHeal===500);assert(s.shots.at(-1).life>13/21);
}
{
 // The real entry point, with bots and every announced arena/mode. Also exercises
 // accessory callbacks and serialized states used by dedicated matches.
 for(const map of [0,13,14,15,16,17])for(const mode of [2,6,18,19]){
   if(!A.maps[map]||!A.modes[mode])continue;
   const s=A.create(mode,map,[{hero:29,gange:true,hasGear:true},{hero:30,gange:true,hasGear:true},{hero:31,gange:true,hasGear:true}]);
   for(const p of s.players.slice(0,3)){p.ult=0;p.energy=12;}
   for(let i=0;i<180&&s.winner===null;i++)A.step(s,[{fire:true,special:i===0,a:0,gear:i===0,wake:i===0},{fire:true,special:i===0,a:Math.PI,gear:i===0,wake:i===0},{fire:true,special:i===0,a:0,gear:i===0,wake:i===0}],1/60);
   assert(s.players.every(p=>Number.isFinite(p.hp)&&Number.isFinite(p.x)&&Number.isFinite(p.damage)&&Number.isFinite(p.healing)));
   assert(JSON.stringify(s).length>0);
 }
}
console.log('Pulso: 3 Xunks, 9 skins, projéteis, marca, ricochete, placa, rolamento, barreira, corredor, cura, campo e destruição do farol: OK.');

{
 const p=A.profile();p.coins=100000;
 for(const id of [29,30,31]){
  A.change(p,'buy','hero:'+id);
  for(let i=1;i<=3;i++){
   const skin=A.looks(id)[i];A.change(p,'buy',skin.key);A.change(p,'equip',skin.key);
   assert.equal(p.skins[id],i);assert(p.items.includes(skin.key));
   const s=A.create(19,16,[A.member(JSON.parse(JSON.stringify(p)))],false);
   assert.equal(s.players[0].hero,id);assert.equal(s.players[0].skin,i);
  }
 }
}
console.log('Pulso: compra, equipagem, persistência e entrada na partida das nove skins verificadas.');
