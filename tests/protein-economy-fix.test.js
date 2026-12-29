'use strict'
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine(), ids=[7,8,11];
const newPlayer=A.profile();
assert(ids.every(id=>!newPlayer.items.includes('hero:'+id)));
assert.throws(()=>A.change(newPlayer,'select',7));
const legacy=A.profile();delete legacy.heroicoOwnership702;legacy.items.push(...ids.map(id=>'hero:'+id),'skin:7','gear:7');legacy.hero=7;legacy.gems=2500;legacy.fragments701={7:4};legacy.training={7:{level:10,mastery:999}};
legacy.heroicoPurchases702={8:{price:1900,currency:'gems',at:1}};
A.roll(legacy);assert.equal(legacy.hero,0);assert(legacy.items.includes('hero:8'));assert(!legacy.items.includes('hero:7'));assert(!legacy.items.includes('hero:11'));assert(legacy.items.includes('gear:7'));assert.equal(legacy.fragments701[7],4);assert.equal(legacy.training[7].mastery,999);
assert.deepEqual(Array.from(legacy.heroicoReview702.archived),[11,7]);assert.equal(legacy.gems,2500);
let before=JSON.stringify(legacy);A.roll(legacy);assert.equal(JSON.stringify(legacy),before);
A.change(legacy,'buy','hero:7');assert.equal(legacy.gems,600);assert(legacy.heroicoPurchases702[7]);assert(!legacy.heroicoReview702.archived.includes(7));A.change(legacy,'select',7);
const copy=JSON.parse(JSON.stringify(legacy));A.roll(copy);assert.equal(copy.hero,7);assert.equal(copy.fragments701[7],4);
const partial=A.profile();delete partial.heroicoOwnership702;partial.items.push('hero:11');A.roll(partial);assert(partial.items.includes('hero:11'));
const gear=A.profile();gear.coins=8000;A.change(gear,'buy','gear:0');assert.equal(gear.coins,6000);A.change(gear,'buy','gange:0');assert.equal(gear.coins,0);
const secret=A.profile();A.grantFelix(secret);secret.coins=8000;A.change(secret,'buy','gear:36');assert.equal(secret.coins,6000);A.change(secret,'buy','gange:36');assert.equal(secret.coins,0);
const p=A.profile();p.gems=10000;p.passXP=900;A.change(p,'premium');assert.equal(p.gems,4100);
A.change(p,'pass',1);assert.equal(p.wild701,6);assert.equal(A.item('fragments:6'),'6 fragmentos universais');
assert.throws(()=>A.change(p,'pass',1));A.roll(p);assert.equal(p.wild701,6);
p.passXP=900*90;
const skins=A.pass.filter(row=>A.looksAll.some(l=>l.key===row[1]));assert.equal(skins.length,18);
for(const row of skins){const look=A.looksAll.find(l=>l.key===row[1]);assert(['Lendária','Secreta'].includes(look.tier),look.key)}
p.items.push(A.pass[4][1]);const money=p.gems;A.change(p,'pass',9);assert.equal(p.gems,money+500);
const old=A.profile();old.premium=true;old.passXP=900;old.passClaims.push(1);A.roll(old);assert.equal(old.wild701,6);A.roll(old);assert.equal(old.wild701,6);
p.gems=2000;const f=p.wild701;A.buyWild(p);assert.equal(p.gems,0);assert.equal(p.wild701,f+1);
console.log('Heroicos: migração reversível, comprovante, novas contas; acessórios 2000, Gange 6000; passe premium, 18 skins/compensação, 6 fragmentos, preço 2000 OK');

assert.equal(A.seasonNames702.length,21);
const distinct=new Set();
for(let i=2;i<=21;i++){
 const track=A.passForSeason702(i);
 assert.equal(track.length,90);assert.equal(track[0][1],'fragments:6');
 assert.equal(new Set(track.filter(r=>A.looksAll.some(l=>l.key===r[1])).map(r=>r[1])).size,18);
 assert(track.every(row=>row.every(k=>typeof A.item(k)==='string'&&A.item(k)!=='')));
 distinct.add(JSON.stringify(track));
}
assert.equal(distinct.size,20);
const next=A.profile();A.roll(next,A.epoch+A.seasonMs);next.premium=true;next.passXP=900;assert.equal(A.passReward702(next,1),'fragments:6');
console.log('20 próximas temporadas, temas e prêmios válidos, fragmentos permanentes OK');

assert.equal(A.styleEmotes703.length,20);assert.equal(A.styleAvatars703.length,12);
const style=A.profile();style.coins=100000;
for(const [kind,items] of [['emote',A.styleEmotes703],['avatar',A.styleAvatars703]])for(const [id,label] of items){
 const key=kind+':'+id;assert(A.offers.some(o=>o[0]===key));
 A.change(style,'buy',key);A.change(style,'equip',key);assert.equal(style[kind],id);assert(A.item(key).includes(label));
}
console.log('20 emotes e 12 avatares comprados e equipados OK');
