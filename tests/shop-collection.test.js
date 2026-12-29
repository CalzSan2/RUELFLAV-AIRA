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
assert.equal(A.impacts.length,32);
const oldNames=['Padrão','Neon','Nevasca','Meteoro','Natureza','Supernova','Aurora','Maré','Florada','Fogo Dracônico','Cometa','Prisma'];
assert.deepEqual(Array.from(A.impacts.slice(0,12),d=>d.name),oldNames);
let dealt;
for(let i=6;i<=31;i++){
 const battle=A.create(6,0,[{hero:0,effect:i},{hero:1}]);battle.walls=[];battle.loot67=[];battle.bushes=[];
 const a=battle.players[0],b=battle.players.find(q=>q.team!==a.team);
 Object.assign(a,{level:1,effect:i,shield:0,spawnShield:0});Object.assign(b,{shield:0,spawnShield:0,dash:0});
 A.hit(battle,b,a,1000,{});const marker=battle.fx.find(f=>f.style===i);
 assert.ok(marker&&marker.color===A.impacts[i].color);
 if(dealt===undefined)dealt=a.damage;else assert.equal(a.damage,dealt,'impact is cosmetic only');
}
const fxProfile=A.profile();fxProfile.coins=100000;
const appearance=new Set(),icons=new Set();
const fs=require('node:fs'),vm=require('node:vm');
const iconContext=vm.createContext({A,document:{body:{insertAdjacentHTML(){}}}});
vm.runInContext(fs.readFileSync('game/js/icons.js','utf8'),iconContext);
const motion=fs.readFileSync('game/js/motion.js','utf8');
const fxContext=vm.createContext({A,settings:{quality:'Alta'}});
vm.runInContext(motion.slice(motion.indexOf('function animateImpact('),motion.indexOf('function meleeMode(')),fxContext);
const snapshots=require('../game/js/net-snapshot');
for(let id=12;id<=31;id++){
 const def=A.impacts[id],key='effect:'+id,offer=A.offers.find(o=>o[0]===key);
 assert(offer&&offer[1]>0&&offer[2]==='coins');const balance=fxProfile.coins;
 A.change(fxProfile,'buy',key);assert.equal(fxProfile.coins,balance-offer[1]);
 A.change(fxProfile,'equip',key);assert.equal(fxProfile.effect,id);
 assert.throws(()=>A.change(fxProfile,'buy',key));assert.equal(fxProfile.coins,balance-offer[1]);
 assert.equal(JSON.parse(JSON.stringify(fxProfile)).effect,id);
 const svg=vm.runInContext('icon('+JSON.stringify(def.icon)+')',iconContext);
 assert(svg.includes(def.icon));assert(!icons.has(svg));icons.add(svg);
 const marker={style:id,id:151,x:5,z:4,n:1.15,time:.2,color:def.color};
 const signature=[];
 for(const low of [false,true])for(const t of [0,.15,.45,.8,.99]){
  const particles=[];assert(A.impactParticles702(marker,t,low,(...v)=>particles.push(v)));
  assert(particles.length>=4&&particles.length<=(low?6:12));
  for(const [i,k,c,...v] of particles){assert(Number.isInteger(i));assert(['gem','box','orb','cone','cyl'].includes(k));assert(/^#[a-f0-9]{6}$/i.test(c));assert(v.every(Number.isFinite));assert(v.slice(3,6).every(n=>n>0));}
  if(!low){signature.push(JSON.stringify(particles.map(([i,k,c,...p])=>[k,...p])))}
 }
 const combined=signature.join('|');assert(!appearance.has(combined));appearance.add(combined);
 assert.notEqual(signature[0],signature[4],'animation evolves over time');
 const seen=[];const object=(key,k,c,x,y,z,r,flat)=>{const row={key,k,c,x,y,z,r,flat};seen.push(row);return {scale:{set(...s){row.scale=s}},rotation:{set(...s){row.rot=s}}}};
 fxContext.animateImpact(marker,object);assert.equal(seen.length,def.count);
 assert(seen.every(q=>q.key.startsWith('newImpact702-151-')&&q.scale.length===3&&q.rot.length===3));
 const g={players:[],fx:[marker]};assert.equal(snapshots.normalize(g).fx[0].style,id);
}
assert.equal(appearance.size,20);assert.equal(icons.size,20);
console.log('Loja OK • presente diário, ofertas pessoais, cosméticos antigos, 20 impactos únicos compráveis/equipáveis e efeitos visuais sem alterar dano.');
