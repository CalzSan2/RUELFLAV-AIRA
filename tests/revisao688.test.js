'use strict'
const assert=require('node:assert/strict')
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const {A}=require('../battle-engine').createEngine()
const {start}=A.ecosConfig,now=start+3600
const p=A.profile()
assert(A.ecosStart(p,now))
const eventGame=()=>{
 const s=A.create(2,0,[A.member(p)])
 assert(A.ecosTag(s,A.ecosDesc(p,now),now))
 return s
}
const a=eventGame(),b=eventGame()
assert(A.ecosBegin(p,a,a.players[0],now))
assert(!A.ecosBegin(p,b,b.players[0],now),'Wrong code cannot incur a silent loss')
assert.equal(p.ecosEvent.losses,0)
assert.equal(p.ecosEvent.pending.match,a.sinalMatchId)
assert(A.ecosBegin(p,a,a.players[0],now))
assert(A.ecosAbandon(p,now))
assert(!A.ecosAbandon(p,now))
assert.equal(p.ecosEvent.losses,1)
assert(!A.ecosAward({...p,ecosEvent:{id:A.ecosConfig.id,status:'complete',wins:[]}}))
const court=id=>A.create(id,0,Array.from({length:6},(_,i)=>({name:'Time '+i,hero:0})))
// Award a shot already released at the horn. Misses still end the period.
for(const made of [true,false]){
 const s=court(22),v=s.players[0]
 Object.assign(v,{x:14,z:0,angle:0});Object.assign(s.ball,{owner:0,y:1.5})
 s.left=.01;s.score=[9,11]
 assert(A.sportsAct(s,v,{a:made?0:.3,fire:true,distance:s.W-4.4-v.x}))
 A.sportsGoal(s,1/60)
 assert.equal(s.winner,null)
 assert(s.sports.buzzer)
 for(let i=0;i<170&&s.winner===null;i++){s.t+=1/60;A.sportsGoal(s,1/60)}
 assert.equal(s.winner,made?0:1)
 if(made){assert.equal(s.sports.scorer,0);assert.equal(s.score[0],12);assert(s.sports.pointText.includes(v.name))}
}
for(const sign of [-1,1]){
 const s=court(23)
 Object.assign(s.ball,{owner:-1,x:.25*sign,z:0,y:1,vx:-15*sign,vy:0,vz:0})
 s.sports.lastTeam=sign>0?1:0;s.sports.serveUntil=0
 A.sportsGoal(s,1/60)
 assert.equal(s.score[1-s.sports.lastTeam],1,'net contact on exact frame')
}
const football=court(2),owner=football.players[0]
for(const m of football.players)if(m.team===owner.team&&m.id!==owner.id)m.bench=true
assert.equal(A.passTarget(football,{...owner},0),undefined)
const lib=file=>fs.readFileSync(path.join(__dirname,'../game/js',file+'.js'),'utf8')
const ctx=vm.createContext({A})
vm.runInContext(lib('signature88')+';globalThis.catalog=signature88.designs',ctx)
const all=A.heroes.filter(h=>!h.retired)
assert.equal(new Set(all.map(h=>ctx.catalog[h.id][3])).size,all.length)
for(const h of all)assert(ctx.catalog[h.id][1]>=2)
const source=lib('main')
const controls=source.slice(source.indexOf('function input(){'),source.indexOf('function clearInput()'))
for(const id of [2,22,23]){
 const s=court(id),v=s.players[0]
 Object.assign(s.ball,{owner:id===23?-1:0,x:v.x,z:v.z,lock:0,y:1})
 const test={activeGame:s,A,room:null,myId:0,settings:{keys:{},sensitivity:1},keys:new Set(),pointer:{x:600,y:400},cast:false,clicked:false,quickTap:true,passClick:false,dodgeTap:false,wakeTap:false,gearTap:false,ultraTap:false,selectedForm:0,performance,innerWidth:900,innerHeight:640,viewCenter:v,floorScale:18,tilt:.8}
 const cmd=vm.runInNewContext(controls+';input()',test)
 assert(cmd.pass&&!cmd.fire,'right click should pass in mode '+id)
}
console.log('6.8.8 • reconexão, arremesso final, rede, passes e efeitos individuais OK')
