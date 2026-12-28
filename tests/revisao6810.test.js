'use strict'
const {createEngine}=require('../battle-engine.js')
const assert=require('node:assert/strict')
const {A}=createEngine()
let switches=0,checks=0
for (const [mode] of A.modes.entries()) for(const [map,arena] of A.maps.entries()){
 if(!arena)continue
 const player={id:0,key:0,ready:true},observer={id:A.capacity(mode),key:100}
 const s={mode,map,party:true,rules:{ranked:false},members:[player,observer],channels:new Map([[0,{slot:0}]])}
 const groups=A.roomTeams610(s)
 const choices=groups.length?groups:[0,1,2,3,4]
 for(const target of choices){
  assert(A.switch610(s,player,target))
  if(groups.length){
   assert.equal(A.team(mode,player.id),target)
   assert.equal(s.channels.get(0).slot,player.id)
  }else{
   assert.equal(player.color610,target)
   assert.equal(player.id,0)
  }
  assert.equal(observer.id,A.capacity(mode))
  switches++
 }
 assert(!A.switch610(s,observer,0))
 assert(!A.switch610(s,player,999))
 assert(!A.switch610(s,player,null))
 checks++
}
for(const mode of [2,7,8,11,19,22,23]){
 const s={mode,rules:{},party:true}
 const slots=A.roomSlots610(s)
 s.members=slots.map(id=>({id,key:id,ready:true}))
 s.members.push({id:A.capacity(mode),key:999})
 const a=s.members[0],b=s.members[1]
 assert(A.switch610(s,a,1));assert.equal(a.id,0);assert.equal(a.wants610,1)
 assert(A.switch610(s,b,0));assert.equal(a.id,1);assert.equal(b.id,0)
 assert(!a.ready&&!b.ready);assert.equal(new Set(s.members.map(m=>m.id)).size,s.members.length)
 if([7,8].includes(mode)){
   const last=s.members.splice(slots.length-1,1)[0]
   assert(A.switch610(s,a,4));assert.equal(a.id,last.id)
   assert(!A.arrange610(s,2,false))
 }
}
{
 const s={party:true,mode:8,rules:{},members:[{id:9},{id:14},{id:4},{id:15}]}
 assert(A.arrange610(s,2,true))
 assert.equal(s.members[3].id,6)
 assert(s.members.slice(0,3).every(m=>A.team(2,m.id)===0))
 assert(A.arrange610(s,12,false));assert(s.members.slice(0,3).every(m=>m.id<3))
}
function state(hero){
 const game=A.create(0,0,[{hero,name:'Player',level:1}],true)
 game.walls=[];game.loot=[]
 const p=game.players[0];Object.assign(p,{hero,x:0,z:0,spawnShield:0,talent:1,brain:{},think:100})
 return [game,p]
}
{
 const [s,p]=state(19)
 assert.equal(A.fixTime(p),1.6)
 for(let i=0;i<54;i++)A.step(s,[{a:0,fire:true}],1/60)
 assert.equal(p.shotIndex,3);assert.equal(p.fix,0)
 for(let i=0;i<48;i++)A.step(s,[{}],1/60)
 assert.equal(p.fix,1)
 for(let i=0;i<210;i++)A.step(s,[{}],1/60)
 assert.equal(p.fix,3);assert.equal(p.reload,0)
}
let heroes=0
for(const h of A.heroes.filter(h=>!A.isRetiredHero(h.id))){
 for(const u of [{x:1,z:0},{x:.7,z:.7}]){
  const [s,p]=state(h.id),q=s.players[1]
  Object.assign(q,{...p,bot:true,id:1,x:0,z:3,brain:u,think:99,team:1})
  for(let i=0;i<12;i++)A.step(s,[u],1/60)
  assert(Math.abs(Math.hypot(q.x,q.z-3)-Math.hypot(p.x,p.z))<.00001,h.name+' deslocamento')
  assert(Math.hypot(p.x,p.z)>0,h.name)
 }
 heroes++
}
{
 const p={items:['hero:0','hero:0','hero:3','gear:0','gange:0','skin:0','skin:0','hero:35','other:10'],hero:3,xp:100,spentXP:40,gems:15,coins:260,secret:'x'}
 const stats=A.stats610(p)
 assert.equal(stats.xunks,2);assert.equal(stats.skins,1);assert.equal(stats.xp,60);assert.equal(stats.gear,1);assert.equal(stats.ganges,1)
 assert(!('items'in stats)&&!('secret'in stats))
}
console.log({checks,switches,heroes},'ok')
