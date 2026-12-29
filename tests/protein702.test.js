'use strict'
const assert=require('node:assert/strict')
const {A}=require('../battle-engine').createEngine()
const p=A.roll(A.profile())
p.gems=10000;
for(const id of [7,8,11]){
 assert(!p.items.includes('hero:'+id));A.change(p,'buy','hero:'+id);
 assert(p.items.includes('hero:'+id))
 A.change(p,'select',id)
 assert.equal(p.hero,id)
 assert(A.traits701[id]&&A.evoForms[id])
}
assert.equal(A.heroes[39].name,'Protein')
assert.deepEqual(Array.from(A.trioOf(39).members),[17,18,39])
assert.equal(A.looks(39).length,6)
p.coins=2200
A.change(p,'buy','hero:39')
assert.equal(p.coins,0)
assert(A.anoNovo702(p))
const copy=A.roll(JSON.parse(JSON.stringify(p)))
assert(!A.anoNovo702(copy))
for(let i=0;i<6;i++)A.useWild(copy,39)
assert.equal(copy.wild701,0)
assert(A.evolved(copy,39))
for(const look of A.looks(39)){
 if(look.i){copy.coins=look.price;A.change(copy,'buy',look.key);assert.equal(copy.coins,0)}
 A.change(copy,'equip',look.key)
 assert.equal(copy.skins[39],look.i)
 assert.equal(copy.hero,39)
 const s=A.create(3,0,[A.member(copy,39)],true),a=s.players[0]
 assert.equal(a.hero,39);assert.equal(a.skin,look.i);assert(a.evolved)
 a.evolved=false;a.gearReady65=s.t+8
 A.fireBasic(s,a)
 const b=s.shots.at(-1)
 assert(b.ticket.heavy)
 assert.equal(b.damage,1450)
 assert(Math.abs(Math.hypot(b.vx,b.vz)*b.life-13)<.001)
 assert.equal(b.color,look.color)
 a.doses702=2;a.doseUntil702=s.t-1
 A.fireBasic(s,a)
 assert.equal(s.shots.at(-1).damage,850)
 assert.equal(s.shots.at(-1).ticket.heavy,false)
 A.spawn(s,a)
 assert.equal(a.doses702,0)
}
console.log('Protein • trio, presente, evolução, compra, cinco skins, dosador duplo e renascimento OK')
