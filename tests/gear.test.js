const {A}=require('../battle-engine').createEngine(),assert=require('node:assert/strict')
assert.equal(new Set(A.gear56.map(g=>g[0])).size,54)
for(const h of A.heroes){
 let g=A.create(3,0,[{name:'K',hero:h.id}],true),[p,v]=g.players
 g.walls=[];p.x=p.z=v.z=0;v.x=1;p.hp-=1200;p.fix=1;p.spawnShield=v.spawnShield=0
 A.actionPower(g,p,{gear:true})
 assert.equal(p.gear,16);assert(Number.isFinite(p.hp+p.x+p.z+p.fix+v.hp+v.x+v.z))
}
console.log('54 ok')
