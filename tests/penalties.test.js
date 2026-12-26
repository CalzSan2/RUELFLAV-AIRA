'use strict'
const assert=require('node:assert/strict')
const {A}=require('../battle-engine').createEngine()
const codec=require('../game/js/net-snapshot')
const roster=Array.from({length:6},(_,hero)=>({hero,name:'Xunk'+hero}))
const tick=(s,u=[],count=1)=>{for(let i=0;i<count;i++)A.step(s,u,1/60)}
const swipe=(turn,x,y)=>A.controls({pen61:{turn,x,y}})
function create(){
 const s=A.create(2,0,roster)
 A.startPenalties(s)
 return s
}
const g=A.create(2,1,roster)
g.left=0;tick(g)
assert.equal(g.footballPhase,'golden')
g.left=0;tick(g);assert.equal(g.penalties.phase,'pick')
function shot(s,x,y,kx,ky){
 const q=s.penalties,t=q.turn
 const u=[]
 u[q.shooter]=swipe(t)
 tick(s,u,10)
 assert.equal(q.phase,'pick')
 assert.equal(q.ready[0],true)
 assert.equal(q.ready[1],false)
 assert.equal(q.shot,null)
 u[q.keeper]=swipe(t)
 tick(s,u);assert.equal(q.phase,'reveal')
 u[q.shooter]=swipe(t,x,y);tick(s,u)
 const snapshot=codec.normalize(s)
 assert.equal(snapshot.penalties.shot,null)
 assert.equal(snapshot.penalties.dive,null)
 assert.equal(snapshot.ball.z,0)
 assert.equal(snapshot.players[q.keeper].z,0)
 assert(!JSON.stringify(snapshot).includes('pen61'))
 u[q.keeper]=swipe(t,kx,ky);tick(s,u);assert.equal(q.phase,'run')
 tick(s,u,79)
 assert.equal(q.phase,'result')
 const outcome=q.result
 tick(s,u,132)
 if(s.winner===null){
  assert.equal(q.turn,t+1)
  assert(q.ready.every(r=>!r),'stale swipe')
 }
 return outcome
}
const save=s=>shot(s,.81,.91,-.81,.91)
const score=s=>shot(s,-.93,.8,-.93,.8)
const s=create()
assert.equal(save(s),'DEFESA!')
assert.equal(save(s),'DEFESA!')
assert.equal(shot(s,.8,-1,-.8,1),'GOL!')
assert.equal(score(s),'GOL!')
for(let i=0;i<6;i++)save(s)
assert.equal(s.winner,null)
score(s);assert.equal(s.winner,null);save(s);assert.equal(s.winner,0)
const short=create()
for(let i=0;i<3;i++){score(short);save(short)}
assert.equal(short.winner,0)
const out=create()
tick(out,[],725);assert.equal(out.penalties.result,'TEMPO ESGOTADO')
const bot=A.create(2,0,[])
A.startPenalties(bot);tick(bot,[],360);assert(bot.penalties.turn>=2)
const malformed=swipe(1,Infinity,null)
assert.equal(malformed.pen61.x,undefined)
assert.equal(swipe(3,-7,2).pen61.x,-1)
console.log('Penalty privacy, mirrored corners, height, timeout, golden goal, bots, early finish and sudden death OK')
