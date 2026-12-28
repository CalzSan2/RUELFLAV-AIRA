'use strict'
const assert=require('node:assert/strict')
const {createEngine}=require('../battle-engine')
const {createBattleService}=require('../battle-service')
const {A}=createEngine()
const human=(hero,name='Piloto')=>({hero,name,skin:0})
{
 const s=A.create(24,0,[human(0),human(1)])
 assert.equal(s.players.length,2);assert.equal(A.capacity(24),2)
 const [p,q]=s.players
 for(let k=1;k<=3;k++){
  q.spawnShield=0;A.hit(s,q,p,99999)
  A.step(s,[],1/60)
  assert.equal(s.score[0],k);assert.equal(s.winner,k===3?0:null)
  if(k<3)A.spawn(s,q)
 }
 const z=A.create(24,0,[human(38),human(0)])
 z.left=.02;z.score[1]=1;A.step(z,[],.03);assert.equal(z.winner,1)
}
{
 const s=A.create(3),[a,b]=s.players
 Object.assign(a,{kills:2,damage:19000});Object.assign(b,{kills:5,damage:8400})
 assert.equal(A.mvp(s),b)
 for(const mode of [0,2,4,5,6,9,10,13,18,19,20,21,22,23]){
  s.mode=mode;a.objective611=1;b.objective611=0
  assert.equal(A.mvp(s),a,mode)
 }
 const soccer=A.create(2,0,[human(0),human(3)])
 Object.assign(soccer.ball,{x:soccer.W+.4,z:0,owner:-1,sender:0,vx:5,vz:0})
 soccer.players[1].kills=4;A.step(soccer,[],1/60)
 assert.equal(soccer.players[0].objective611,1)
 assert.equal(A.mvp(soccer).id,0)
}
{
 const {start,end}=A.light611
 assert.equal(end-start,7*86400000)
 assert(!A.open611(start-1));assert(A.open611(start));assert(!A.open611(end))
 const p=A.profile(),v={team:0},g={winner:0,mode:24}
 for(const extra of [{practice:true},{story:0},{penaltyPractice:true}])assert(!A.record611(p,{...g,...extra},v,start))
 assert(!A.record611(p,g,v,end))
 for(let i=0;i<7;i++){
  const now=start+i*86400000
  assert.equal(A.day611(now),i+1)
  A.record611(p,g,v,now);assert(!A.claim611(p,i))
  A.record611(p,{winner:1},v,now);assert(A.ready611(p))
  assert(!A.claim611(p,i+1));const r=A.claim611(p,i,()=>.999)
  assert(r);assert(!A.claim611(p,i));assert(!A.record611(p,g,v,now))
  assert.equal(p.items.includes('hero:38'),i===6)
 }
 assert(p.items.includes('aurora:38'));assert.equal(p.ruinChests,1)
 A.change(p,'equip','aurora:38');assert.equal(p.hero,38);assert.equal(p.skins[38],1)
 const early=A.profile();A.record611(early,g,v,start);A.record611(early,g,v,start)
 assert(A.claim611(early,0,()=>0).hero)
 assert(!A.offers.some(x=>x[0]==='aurora:38'||x[0]==='hero:38'))
}
{
 const s=A.create(24,0,[human(38),human(2)]),p=s.players[0]
 s.walls=[{x:1,z:0,w:.5,h:5}];p.x=0;p.z=0;p.angle=0;p.fix=3
 A.fireBasic(s,p);assert.equal(s.shots.length,1)
 for(let i=0;i<4;i++)A.step(s,[],1/60)
 assert(s.shots[0].vx<0);assert.equal(s.shots[0].iris611,0)
 s.shots=[];A.irisCast611(s,p,true,true);assert.equal(s.shots.length,7)
 for(let i=0;i<130;i++)A.step(s,[],1/60)
}
{
 const p=A.profile(),s=A.create(3,0,[human(0)])
 s.series={score:[2,1]};s.ranked=true;s.winner=0
 const loot=A.finish(p,s,s.players[0])
 assert.equal(loot.coins,130);assert.equal(loot.xp,245);assert.equal(loot.rankGems,10)
 const bal=p.coins;A.finish(p,s,s.players[0]);assert.equal(p.coins,bal)
}
function server(mode,bans,n){
 const hostId='ruelflav-v23-aira-abc-def'
 const sockets=Array.from({length:n},(_,i)=>({airaId:i?'guest'+i:hostId,userId:'u'+i,readyState:1,lobbyHost:hostId,lobbyWatch:false,lobbyMember:human(1,'N'+i)}))
 const peers=new Map(sockets.map(s=>[s.airaId,s]))
 const service=createBattleService({peers,send(){},log:{warn(){},error(){}}})
 const msg={kind:'battleStart',code:'AIRA-ABC.DEF',mode,map:0,member:human(0),roster:sockets.map((s,i)=>({peer:s.airaId,slot:i})),party:true,rules:{ranked:!!bans},bans}
 service.handle(sockets[0],msg)
 return [...service.matches.values()][0]
}
const six=[1,2,3,4,5,6]
assert.equal(server(24,null,2).game.players.length,2)
assert(!server(24,null,3));assert(!server(2,[1,2],6));assert(!server(2,[1,1,2,3,4,5],6))
const match=server(2,six,6)
assert.equal(match.game.series.bans.length,6)
assert(match.game.players.every(p=>!p.bot&&!six.includes(p.hero)))
assert(!server(16,null,2))
console.log('6.8.11: 1x1, Craque, sete capítulos, prêmios, Íris, série e servidor com 6 vagas OK')
