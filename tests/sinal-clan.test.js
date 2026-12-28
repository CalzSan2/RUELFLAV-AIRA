'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
const p=A.profile();Object.assign(p,{accountId:'AIRA-ABCDE.FGHIJ',clan:'Sinal',clanId:'AIRA-C-ABCDEFG',clanData:{'AIRA-C-ABCDEFG':{members:{'AIRA-ABCDE.FGHIJ':'Um','AIRA-AAAAA.BBBBB':'Dois'}}}});
p.sinalClanEvent={week:1,clans:{[p.clanId]:{personal:25,members:{[p.accountId]:25,'AIRA-AAAAA.BBBBB':25}}},claimed:[0,1,2],seen:['historical']};p.items.push('emblem:sinal');
const history=JSON.stringify(p.sinalClanEvent),coins=p.coins,chests=p.ruinChests;
for(const mode of [0,5,11]){const s=A.create(mode,0,[{hero:0}],false);s.winner=0;s.players[0].sinalDeliveries=15;assert.equal(A.sinalClanCredit(p,s,s.players[0]),0);}
assert(!A.sinalClanMerge(p,'AIRA-AAAAA.BBBBB',1,40));assert(!A.sinalClanClaim(p,0));assert(!A.sinalClanClaim(p,1));assert(!A.sinalClanClaim(p,2));
assert.equal(p.coins,coins);assert.equal(p.ruinChests,chests);assert(p.items.includes('emblem:sinal'));assert.equal(JSON.stringify(p.sinalClanEvent),history);assert.equal(A.sinalClanTotal(p),50);
const s=A.create(0,0,[{hero:0}],false);s.winner=0;const result=A.finish(p,s,s.players[0]);assert.equal(result.sinalEnergy,0);assert(p.coins>coins);assert.equal(JSON.stringify(p.sinalClanEvent),history);
const fresh=A.profile();fresh.clan=p.clan;fresh.clanId=p.clanId;fresh.accountId=p.accountId;assert.equal(A.sinalClanState(fresh),null);assert.equal(A.sinalClanCredit(fresh,s,s.players[0]),0);assert.equal(fresh.sinalClanEvent,undefined);
console.log('Torre encerrada: histórico e inventário intactos, sem novos créditos nem resgates.');
