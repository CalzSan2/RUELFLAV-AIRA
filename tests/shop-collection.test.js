'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
const p=A.profile(),start={coins:p.coins,gems:p.gems,xp:p.xp,passXP:p.passXP};
A.change(p,'gift');
for(const [k,n] of Object.entries(A.dailyGiftReward)){assert.equal(p[k],start[k]+n);assert.equal(p.giftReceipt[k],n)}
const once=JSON.stringify(p);
assert.throws(()=>A.change(p,'gift'));
assert.equal(JSON.stringify(p),once);
A.roll(p,Date.now()+86400000);assert.notEqual(p.day.period,p.giftDay);A.roll(p);
const initial=A.casinoOdds(p);
assert.equal(initial.length,7);
assert.equal(initial[0].percent,85);
assert.equal(initial.slice(1).reduce((n,r)=>n+r.weight,0)*100/initial[0].total,15);
const total=initial[0].total;
let misses=0,wins=0;for(let n=0;n<total;n++){const pick=A.casinoPick(initial,n);if(pick.id==='miss')misses++;else wins++}
assert.equal(misses*100/total,85);assert.equal(wins*100/total,15);
const eligible=initial.find(r=>r.id==='hero').keys;
assert.ok(eligible.length>0);
for(const key of eligible){const id=+key.split(':')[1];assert.ok(A.playableHero(id)&&!A.isMaintenanceHero(id)&&!p.items.includes(key)&&!A.heroes[id].story&&!A.heroes[id].origin)}
for(const key of initial.find(r=>r.id==='skin').keys){const l=A.looksAll.find(x=>x.key===key);assert.ok(A.playableHero(l.id)&&p.items.includes('hero:'+l.id)&&!p.items.includes(key))}
p.coins=49;p.gems=1000;const tooPoor=JSON.stringify(p);
assert.throws(()=>A.change(p,'casino'));assert.equal(JSON.stringify(p),tooPoor);
p.coins=5000;p.gems=0;
const legacy={key:'avatar:dragonAvatar',cost:50,angle:22,pool:[{key:'avatar:dragonAvatar',weight:4,color:'#f16e78'}]};p.casinoHistory=[legacy];p.items.push(legacy.key);
const spin=(id,index=0)=>{
 const pool=A.casinoOdds(p),row=pool.find(r=>r.id===id);assert.ok(row,id);
 const offset=pool.slice(0,pool.indexOf(row)).reduce((n,r)=>n+r.weight,0);
 const seq=[offset,index],old=A.casinoRandomInt;A.casinoRandomInt=max=>{const v=seq.shift();assert.ok(v>=0&&v<max);return v};
 const gems=p.gems,coins=p.coins;try{A.change(p,'casino')}finally{A.casinoRandomInt=old}
 assert.equal(p.gems,gems);assert.equal(p.casinoReceipt.before,coins);assert.equal(p.casinoReceipt.after,p.coins);assert.equal(p.casinoReceipt.currency,'coins');assert.equal(p.casinoReceipt.cost,50);assert.equal(p.coins,coins-50+(id==='coins'?Number(p.casinoReceipt.key.split(':')[1]):0));
 return p.casinoReceipt
};
const noPrizesBefore={items:p.items.slice(),coins:p.coins,xp:p.xp,passXP:p.passXP,ruinChests:p.ruinChests};
const loss=spin('miss');assert.equal(loss.won,false);assert.equal(loss.key,null);
for(const [key,value] of Object.entries({...noPrizesBefore,coins:noPrizesBefore.coins-50}))assert.equal(JSON.stringify(p[key]),JSON.stringify(value));
for(const kind of ['coins','xp','chest']){
 const old={coins:p.coins,xp:p.xp,passXP:p.passXP,ruinChests:p.ruinChests};
 const r=spin(kind);assert.equal(r.won,true);
 const n=+r.key.split(':')[1];
 if(kind==='coins')assert.equal(p.coins,old.coins+n-50);
 if(kind==='xp'){assert.equal(p.xp,old.xp+n);assert.equal(p.passXP,old.passXP+n)}
 if(kind==='chest')assert.equal(p.ruinChests,old.ruinChests+n);
}
for(const kind of ['hero','skin','cosmetic']){
 const size=p.items.length,r=spin(kind);assert.equal(r.won,true);assert.equal(p.items.length,size+1);assert.ok(p.items.includes(r.key));
 if(kind==='hero'){const id=+r.key.split(':')[1];A.change(p,'select',id);assert.equal(p.hero,id)}
 else{A.change(p,'equip',r.key);if(kind==='cosmetic'){const [type,id]=r.key.split(':');assert.equal(String(p[type]),id)}}
}
assert.equal(JSON.stringify(p.casinoHistory[0]),JSON.stringify(legacy));
const all=A.profile();all.items.push(...A.heroes.filter(h=>A.playableHero(h.id)).map(h=>'hero:'+h.id),...A.looksAll.map(l=>l.key),...A.casinoPrizes.map(r=>r.key),...A.offers.map(r=>r[0]).filter(k=>/^(avatar|emote|effect):/.test(k)));
const remaining=A.casinoOdds(all);assert.equal(remaining.length,4);assert.equal(remaining[0].percent,85);assert.equal(remaining.slice(1).reduce((n,r)=>n+r.weight,0)*100/remaining[0].total,15);
const purchased=['avatar:auroraAvatar','avatar:astronautAvatar','avatar:lanternAvatar','emote:happyEmote','emote:sleepEmote','emote:rageEmote','effect:6','effect:7','effect:8'];
const purchaseProfile=A.profile();purchaseProfile.coins=10000;
for(const key of purchased){
 const q=purchaseProfile,cost=A.offers.find(o=>o[0]===key)[1],before=q.coins;
 A.change(q,'buy',key);assert.equal(q.coins,before-cost);assert.ok(q.items.includes(key));
 A.change(q,'equip',key);const [kind,id]=key.split(':');assert.equal(String(q[kind]),id);
 const after=JSON.stringify(q);assert.throws(()=>A.change(q,'buy',key));assert.equal(JSON.stringify(q),after)
}
const persisted=JSON.parse(JSON.stringify(p));
assert.equal(persisted.casinoHistory.length,8);assert.equal(persisted.casinoHistory[1].won,false);
assert.equal(A.impacts.length,12);
for(let i=6;i<=11;i++){
 const battle=A.create(6,0,[{hero:0,effect:i},{hero:1}]);battle.walls=[];battle.loot67=[];battle.bushes=[];
 const a=battle.players[0],b=battle.players.find(q=>q.team!==a.team);
 Object.assign(a,{level:1,effect:i,shield:0,spawnShield:0});Object.assign(b,{shield:0,spawnShield:0,dash:0});
 A.hit(battle,b,a,1000,{});const marker=battle.fx.find(f=>f.style===i);
 assert.ok(marker&&marker.color===A.impacts[i].color);
}
console.log('Loja: presente único/recibo real, chance exata 15/85, saldo e recibos, prêmios elegíveis, cosméticos, equipar, persistir e efeitos em batalha OK');
