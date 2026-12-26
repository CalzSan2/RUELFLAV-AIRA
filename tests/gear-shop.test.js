'use strict'
const assert=require('node:assert/strict')
const {A}=require('../battle-engine').createEngine()
for(let i=0;i<A.heroes.length;i++){
 const p=A.profile(),item='gear:'+i
 p.coins=12000
 if(i!==0){
  assert.throws(()=>A.change(p,'buy',item))
  A.give(p,'hero:'+i)
 }
 const before=A.member(p,i)
 assert.equal(before.hasGear,false)
 const regular=A.create(3,0,[before])
 A.actionPower(regular,regular.players[0],{gear:true})
 assert.equal(regular.players[0].gear,0)
 assert(!regular.players[0].gearReady65)
 const old=JSON.stringify(p)
 const practice=A.create(3,0,[before],true)
 assert(practice.players[0].hasGear&&practice.players[0].gange)
 assert.equal(JSON.stringify(p),old)
 p.coins=5999
 assert.throws(()=>A.change(p,'buy',item))
 assert.equal(p.coins,5999)
 p.coins=12000
 A.change(p,'buy',item)
 assert.equal(p.coins,6000)
 assert.throws(()=>A.change(p,'buy',item))
 assert.equal(p.coins,6000)
 const current=A.member(JSON.parse(JSON.stringify(p)),i)
 assert.equal(current.hasGear,true)
 assert.equal(current.gange,false)
 assert.equal(A.member(p,(i+1)%54).hasGear,false)
 const game=A.create(3,0,[current])
 A.actionPower(game,game.players[0],{gear:true})
 assert.equal(game.players[0].gear,16)
 A.change(p,'buy','gange:'+i)
 assert.equal(p.coins,0)
 assert(A.member(p,i).gange&&A.member(p,i).hasGear)
}
const empty=A.profile()
empty.coins=6000
for(const key of ['gear:00','gear:-1','gear:54','gear:0:1'])assert.throws(()=>A.change(empty,'buy',key))
A.change(empty,'buy','gange:0')
assert.equal(A.member(empty).hasGear,false)
console.log('54 accessories: locked, practice loan, independent ownership, price, balance, persistence and duplicates OK')
