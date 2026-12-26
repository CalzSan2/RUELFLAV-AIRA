'use strict'
const {A}=require('../battle-engine').createEngine(),assert=require('node:assert/strict')
function setup(id){
 const s=A.create(3,0,[{hero:id,name:'Tester'},{hero:1,name:'Target'}],true)
 s.walls=[];s.bushes=[];s.countdown=0;s.t=1
 const [p,v]=s.players
 Object.assign(p,{hero:id,bot:false,fix:3,spawnShield:0,x:0,z:0,cd:0,gear:0,snLastDmg:1300,snGroghReady:true})
 Object.assign(v,{team:1,bot:false,hp:90000,max:90000,spawnShield:0,x:4,z:6})
 return s
}
const step=(s,u={})=>A.step(s,[{a:0,distance:6,...u},{}],1/60)
assert.equal(A.basicGear65.length,54)
for(let i=0;i<54;i++){
 const s=setup(i),p=s.players[0]
 step(s,{gear:true})
 assert(p.gearReady65>s.t,'ready '+i)
 step(s,{fire:true})
 assert.equal(p.gearReady65,0,'consume '+i)
 assert.equal(p.gearFired65,s.t,'fired '+i)
 for(let j=0;j<42;j++)step(s)
 for(let b of [...s.players,...s.shots,...s.drops])assert(Number.isFinite(b.x+b.z),'finite '+i)
}
for(const d of [3,6,15]){
 const s=setup(26);step(s,{gear:true});step(s,{fire:true,distance:d})
 assert.equal(s.shots.length,3)
 let max=0
 for(let i=0;i<140;i++){for(let b of s.shots)max=Math.max(max,Math.hypot(b.x,b.z));step(s)}
 assert(Math.abs(max-Math.min(d,10))<.05,'reach '+max)
 assert.equal(s.shots.length,0)
}
console.log('54 basics, finite simulation and orbit limits OK')
