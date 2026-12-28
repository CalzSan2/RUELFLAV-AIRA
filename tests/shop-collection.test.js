'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
const p=A.profile(),start={coins:p.coins,gems:p.gems,xp:p.xp,passXP:p.passXP};
A.change(p,'gift');
for(const [k,n] of Object.entries(A.dailyGiftReward)){assert.equal(p[k],start[k]+n);assert.equal(p.giftReceipt[k],n)}
const once=JSON.stringify(p);
assert.throws(()=>A.change(p,'gift'));
assert.equal(JSON.stringify(p),once);
A.roll(p,Date.now()+86400000);assert.notEqual(p.day.period,p.giftDay);A.roll(p);
assert.equal(A.casinoOdds,undefined);
const old=p.coins;
assert.throws(()=>A.change(p,'casino'),/inválida/);
assert.equal(p.coins,old);
const legacy={key:'avatar:dragonAvatar',won:true};
p.items.push(legacy.key);p.casinoHistory=[legacy];
A.change(p,'equip',legacy.key);
assert.equal(p.avatar,'dragonAvatar');
const looks=A.dailyLooks(p.day.period,p);
assert.equal(new Set(looks.map(l=>l.key)).size,3);
p.coins=25000;
for(const look of looks){
 const before=p.coins;
 A.change(p,'deal',look.key);
 assert(p.items.includes(look.key));
 const paid=p.coins;
 assert.equal(paid,before-Math.floor(look.price*7/10));
 assert.throws(()=>A.change(p,'deal',look.key));
 assert.equal(p.coins,paid);
}
const purchased=['avatar:auroraAvatar','avatar:astronautAvatar','avatar:lanternAvatar','emote:happyEmote','emote:sleepEmote','emote:rageEmote','effect:6','effect:7','effect:8'];
const purchaseProfile=A.profile();purchaseProfile.coins=10000;
for(const key of purchased){
 const q=purchaseProfile,cost=A.offers.find(o=>o[0]===key)[1],before=q.coins;
 A.change(q,'buy',key);assert.equal(q.coins,before-cost);assert.ok(q.items.includes(key));
 A.change(q,'equip',key);const [kind,id]=key.split(':');assert.equal(String(q[kind]),id);
 const after=JSON.stringify(q);assert.throws(()=>A.change(q,'buy',key));assert.equal(JSON.stringify(q),after)
}
const persisted=JSON.parse(JSON.stringify(p));
assert(persisted.items.includes(legacy.key));assert.deepEqual(persisted.casinoHistory,[legacy]);
assert.equal(A.impacts.length,12);
for(let i=6;i<=11;i++){
 const battle=A.create(6,0,[{hero:0,effect:i},{hero:1}]);battle.walls=[];battle.loot67=[];battle.bushes=[];
 const a=battle.players[0],b=battle.players.find(q=>q.team!==a.team);
 Object.assign(a,{level:1,effect:i,shield:0,spawnShield:0});Object.assign(b,{shield:0,spawnShield:0,dash:0});
 A.hit(battle,b,a,1000,{});const marker=battle.fx.find(f=>f.style===i);
 assert.ok(marker&&marker.color===A.impacts[i].color);
}
console.log('Loja OK • presente diário, ofertas pessoais, cosméticos antigos e impactos');
