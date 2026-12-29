'use strict'
const assert=require('node:assert/strict')
const {A}=require('../battle-engine').createEngine()
const p=A.profile()
const midnight=Date.UTC(2027,1,20,3)
const d=A.dailyVault(p,midnight-1)
assert.equal(d.boxes.length,5)
assert.equal(new Set(d.boxes).size,5)
A.roll(p,midnight-1)
assert(d.boxes.every((_,i)=>!A.dailyUnlocked702(p,i,d)))
assert.throws(()=>A.rollDaily(p,d.day,0,false,midnight-1),/Vença/)
p.day.wins=1
assert(A.dailyUnlocked702(p,0,d))
assert(!A.dailyUnlocked702(p,1,d))
A.rollDaily(p,d.day,0,true,midnight-1)
assert.equal(d.boxes[0].stage,2)
assert(!p.fragments701)
for(let i=0;i<5;i++){
 p.day.wins=i+1
 assert(A.dailyUnlocked702(p,i,d))
 if(i<4)assert(!A.dailyUnlocked702(p,i+1,d))
 while(!d.boxes[i].reward)A.rollDaily(p,d.day,i,false,midnight-1)
 const wallet=[p.coins,p.gems,p.xp]
 assert.throws(()=>A.rollDaily(p,d.day,i,false,midnight-1))
 assert.deepEqual([p.coins,p.gems,p.xp],wallet)
}
const copy=JSON.parse(JSON.stringify(p))
assert(A.dailyVault(copy,midnight-1).boxes.every(c=>c.reward))
assert(A.dailyVault(copy,midnight).boxes.every(c=>c.stage===1&&!c.reward))
assert(A.dailyVault(copy,midnight).boxes.every((_,i)=>!A.dailyUnlocked702(copy,i,A.dailyVault(copy,midnight))))
const legacy=A.profile(),legacyVault=A.dailyVault(legacy,midnight-1)
legacyVault.boxes[3].stage=2;A.roll(legacy,midnight-1)
assert(A.dailyUnlocked702(legacy,3,legacyVault))
assert(!A.dailyUnlocked702(legacy,0,legacyVault))
legacy.day.wins=2
assert(A.dailyUnlocked702(legacy,0,legacyVault))
assert(!A.dailyUnlocked702(legacy,1,legacyVault))
const actual=A.profile(),battle=A.create(3,0,[A.member(actual)],false)
const me=battle.players[0];battle.winner=1-me.team;A.finish(actual,battle,me)
assert(!A.dailyUnlocked702(actual,0))
const winning=A.create(3,0,[A.member(actual)],false);winning.winner=winning.players[0].team;A.finish(actual,winning,winning.players[0])
assert(A.dailyUnlocked702(actual,0)&&!A.dailyUnlocked702(actual,1))
A.finish(actual,winning,winning.players[0]);assert.equal(A.dailyWins702(actual),1)
console.log('OK • baús bloqueados, vitória real, limite, legado e reset de Brasília')
assert.throws(()=>A.rollDaily(copy,d.day,1,false,midnight))
const bonus=A.profile()
bonus.wild701=2
assert(A.anoNovo702(bonus))
assert.equal(bonus.wild701,8)
bonus.gems=10000;A.change(bonus,'buy','hero:11');A.useWild(bonus,11)
const savedBonus=JSON.parse(JSON.stringify(bonus))
assert(!A.anoNovo702(savedBonus))
assert.equal(savedBonus.wild701,7)
assert.equal(A.evoCount(savedBonus,11),1)
assert(A.anoNovo702(A.profile()))
const t=A.profile()
// Exercita o caso em que só falta um Xunk na coleção.
t.gems=10000;for(const id of A.trioLivre702){A.change(t,'buy','hero:'+id);for(let i=0;i<6;i++)A.addFragment(t,id)};t.gems=0
assert(!A.rollFragment(t,()=>.10))
assert.equal(A.rollFragment(t,()=>.099999).hero,0)
assert.equal(A.evoCount(t,0),1)
assert.throws(()=>A.buyWild(t))
t.gems=10000
A.buyWild(t)
assert.equal(t.gems,8000)
assert.throws(()=>A.useWild(t,19))
assert.equal(t.wild701,1)
for(let i=1;i<=5;i++){
 if(i>1)A.buyWild(t)
 A.useWild(t,0)
 assert.equal(A.member(t).evolved,i===5)
}
assert.equal(t.gems,0)
assert(!A.rollFragment(t,()=>0))
assert.throws(()=>A.addFragment(t,0))
t.items.push('hero:19')
assert.equal(A.rollFragment(t,()=>0).hero,19)
assert.equal(A.evoCount(t,19),1)
A.chooseEvolution(t,0,false)
assert.equal(A.member(t).evolved,false)
A.chooseEvolution(t,0,true)
assert.equal(A.member(JSON.parse(JSON.stringify(t))).evolved,true)
assert.equal(A.teamLoan(A.member(t),19).evolved,false)
let tested=0
for(const h of A.heroes.filter(h=>A.playableHero(h.id))){
 const id=h.id,form=A.evoForms[id]
 assert(form&&A.evoBasics[form[3]]&&A.evoSupers[form[4]],h.name)
 const s=A.create(24,0,[{hero:id,name:h.name,evolved:true,secretEntitlement:true},{hero:0,name:'Rival'}],true)
 const [a,b]=s.players
 assert.equal(a.hero,id)
 assert(a.evolved)
 Object.assign(a,{x:-2,z:0,shotIndex:2,angle:0,ult:0,spawnShield:0})
 Object.assign(b,{x:2,z:0,spawnShield:0,hp:90000,max:90000})
 s.walls=[];s.bushes=[]
 const before=s.seq
 A.aimPlan(s,a,{a:0,distance:4},true)
 assert.equal(s.seq,before)
 assert(!s.evoZones?.length)
 A.fireBasic(s,a,{a:0,distance:4})
 assert(s.shots.some(b=>b.evoBolt)||s.evoZones?.length,h.name)
 if(id===34)a.shvLast={hero:0,skin:0}
 A.step(s,[{a:0,distance:4,special:true},{}],1/60)
 assert.equal(a.casts,1,h.name)
 for(let i=0;i<210;i++)A.step(s,[{},{}],1/60)
 for(const q of [a,b])assert(Number.isFinite(q.hp+q.x+q.z),h.name)
 assert(!s.evoZones?.length,h.name)
 tested++
}
// Baús do passe e do estoque também premiam a mesma conta apenas na abertura.
const drop=A.rollFragment
const account=A.profile()
account.gems=10000;for(const id of A.trioLivre702){A.change(account,'buy','hero:'+id);for(let i=0;i<6;i++)A.addFragment(account,id)}
account.passXP=900
account.ruinChests=1
let rolls=0
A.rollFragment=p=>{rolls++;return drop(p,()=>.01)}
A.openChest(account,0,true)
assert.equal(rolls,0)
while(!account.chests[0].reward)A.openChest(account,0)
assert.equal(account.chests[0].reward.fragment.hero,0)
assert.throws(()=>A.openChest(account,0))
while(account.ruinChests)A.openRuinChest(account)
assert.equal(rolls,2)
assert.equal(A.evoCount(account,0),2)
A.rollFragment=drop
// A evolução é transportada na mesma vaga que o Xunk escolhido.
const {createBattleService}=require('../battle-service')
const host={readyState:1,userId:'h',airaId:'ruelflav-v23-aira-abc-def'}
const guest={readyState:1,userId:'g',airaId:'guest',lobbyWatch:false,lobbyHost:host.airaId,lobbyMember:{hero:19,name:'Aliado',evolved:true}}
const peers=new Map([[host.airaId,host],[guest.airaId,guest]])
const b=createBattleService({peers,send(){},log:{warn(){},error(){}}})
b.handle(host,{kind:'battleStart',code:'AIRA-ABC.DEF',mode:2,map:0,member:{hero:0,evolved:false},party:true,rules:{},roster:[{peer:host.airaId,slot:0},{peer:guest.airaId,slot:1}]})
const g=[...b.matches.values()][0].game
assert.equal(g.players[0].evolved,false)
assert.equal(g.players[1].evolved,true)
const codec=require('../game/js/net-snapshot')
assert.equal(codec.normalize(g).players[1].evolved,true)
const foster=g.players[1]
foster.shotIndex=0
A.fireBasic(g,foster)
A.fireBasic(g,foster)
assert(!g.shots.some(b=>b.evoBolt))
A.fireBasic(g,foster)
assert.equal(g.shots.filter(b=>b.evoBolt).length,2)
console.log('OK • cinco baús, virada, limite de 6, 10%, compra, persistência e '+tested+' Xunks em combate')

// Nem a escolha de treino da equipe, nem a preferência inversa, vazam para partidas reais.
for(const teamPractice of [true,false]){
 const leader={readyState:1,userId:'u1',airaId:'ruelflav-v23-aira-abc-def'}
 const friend={readyState:1,userId:'u2',airaId:'friend',lobbyHost:leader.airaId,lobbyWatch:false,lobbyMember:{hero:19,name:'Amigo',evolved:true,trial701:false}}
 const service=createBattleService({peers:new Map([[leader.airaId,leader],[friend.airaId,friend]]),send(){},log:{warn(){},error(){}}})
 const m={hero:0,name:'Líder',evolved:false,trial701:true}
 service.handle(leader,{kind:'battleStart',code:'AIRA-ABC.DEF',mode:2,map:0,member:m,party:true,rules:{teamPractice},roster:[{peer:leader.airaId,slot:0},{peer:friend.airaId,slot:1}]})
 const state=[...service.matches.values()][0].game
 assert.equal(state.players[0].evolved,teamPractice)
 assert.equal(state.players[1].evolved,!teamPractice)
 assert.equal(m.evolved,false)
 assert.equal(friend.lobbyMember.evolved,true)
}
assert.equal(A.trialForm701({ranked:true,teamPractice:true},{hero:0,trial701:true,evolved:false}),false)
console.log('OK • escolha individual de forma temporária só no treino em equipe')
