'use strict'
const {A}=require('../battle-engine').createEngine(),assert=require('node:assert/strict')
const p=A.profile()
assert.throws(()=>A.openChest(p,0,true))
p.passXP=900
A.change(p,'seal64',0)
assert.equal(p.chests[0].stage,2)
const copy=JSON.parse(JSON.stringify(p))
assert.throws(()=>A.change(copy,'seal64',0))
assert.equal(copy.chests[0].stage,2)
copy.chests[0]={stage:9}
const wallet=q=>[q.coins,q.gems,q.xp,q.passXP,q.items.length]
const before=wallet(copy)
A.change(copy,'seal64',0)
assert.deepEqual(wallet(copy),before)
assert.equal(copy.chests[0].stage,10)
assert.throws(()=>A.change(copy,'seal64',0))
A.change(copy,'chest',0)
assert.deepEqual(wallet(copy),before.map((v,i)=>v+[290,100,450,450,1][i]))
const opened=wallet(copy)
assert.throws(()=>A.change(copy,'chest',0))
assert.deepEqual(wallet(copy),opened)
copy.ruinChests=2
copy.ruinChest={stage:9}
A.openRuinChest(copy,true)
assert.equal(copy.ruinChests,2)
A.openRuinChest(copy)
assert.equal(copy.ruinChests,1)
A.openRuinChest(copy,true)
assert.equal(copy.ruinChest.stage,2)
assert.throws(()=>A.openRuinChest(copy,true))
console.log('Vault seals, unlocks and one-time claims OK')
