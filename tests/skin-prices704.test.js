'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{A}=require('../battle-engine').createEngine();
const tiers={'Comum':500,'Rara':1200,'Épica':2500,'Mítica':4500,'Lendária':8000,'Secreta':9000};
const seen=new Set();
for(const look of A.looksAll){
 assert.equal(A.looks(look.id).find(x=>x.key===look.key),look);
 assert.equal(A.findLook(look.key),look);
 if(!look.price){assert(!A.offers.some(o=>o[0]===look.key));continue;}
 const expected=tiers[look.tier];seen.add(look.tier);
 assert.equal(look.price,expected,look.key);
 const offer=A.offers.find(o=>o[0]===look.key);assert.equal(offer[1],expected);assert.equal(offer[2],'coins');
 const p=A.profile();if(!p.items.includes('hero:'+look.id))A.give(p,'hero:'+look.id);
 p.coins=expected-1;
 assert.throws(()=>A.change(p,'buy',look.key),/Saldo insuficiente/);assert(!p.items.includes(look.key));assert.equal(p.coins,expected-1);
 p.coins=expected;
 A.change(p,'buy',look.key);assert.equal(p.coins,0);assert(p.items.includes(look.key));
 p.coins=expected;assert.throws(()=>A.change(p,'buy',look.key));assert.equal(p.coins,expected);
 A.change(p,'equip',look.key);assert.equal(p.skins[look.id],look.i);
}
assert.equal(seen.size,6);
for(const key of ['exclusive:0','exclusive:1','limited:2','limited:3','secret:23','secret:24','secret:25','secret:26','aurora:38']){
 assert.equal(A.findLook(key).price,0, key);
}
assert.deepEqual(Array.from(A.looks(36),l=>l.price),[0,450,850,1600,2400]);
const p=A.profile();
for(const look of A.dailyLooks(p.day.period,p)){
 const price=Math.floor(look.price*.7);p.coins=price;
 A.change(p,'deal',look.key);assert.equal(p.coins,0);assert(p.items.includes(look.key));
}
for(const [id] of A.kits.entries()){
 const q=A.profile(),kit=A.kit(q,id);
 assert.equal(kit.price,Math.floor(kit.full*.75));q.coins=kit.price;
 A.change(q,'kit',id);assert.equal(q.coins,0);assert(kit.keys.every(k=>q.items.includes(k)));
}
const premium=A.profile();premium.coins=0;premium.premium=true;premium.passXP=A.tierXP*90;
 const reward=A.passForProfile702(premium)[4][1]; if(!premium.items.includes(reward)){A.change(premium,'pass',9);assert(premium.items.includes(reward));assert.equal(premium.coins,0);}
const context=vm.createContext({A, profile:A.profile(),button:(key,body)=>'<button data-key="'+key+'">'+body+'</button>',has:key=>context.profile.items.includes(key),active:()=>'',esc25:s=>s,icon:s=>'['+s+']',gallery610:{tones:{},art:()=>''},closetCards610:()=>'',studio57:(...args)=>context.rendered=args});
const wardrobe=fs.readFileSync('game/js/wardrobe.js','utf8').split('function studio57(')[0];
vm.runInContext(wardrobe,context);
const legendary=A.looks(0).find(l=>l.price===8000);
vm.runInContext('closetId=0; lookId='+legendary.i+'; wardrobe()',context);
assert.match(context.rendered[4],/8\.000/);
const closet=fs.readFileSync('game/js/colecao610.js','utf8');
vm.runInContext(closet.slice(closet.indexOf('let closetFilter610='),closet.indexOf('// Model fallback')),context);
const rendered=vm.runInContext('closetCards610(0,A.looks(0)[0])',context);
assert.match(rendered,/8\.000/);
console.log('Skins 7.0.4: seis níveis, 188 compras/exatidão de saldo, proteção de recompensas, preços de Félix, pacotes, ofertas, passe, vestiário e coleção OK.');
