'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{createEngine}=require('../battle-engine');
const {A}=createEngine();vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname,'../game/js/progression6812.js'),'utf8'),{A,console});
const p=A.profile();p.accountId='AIRA-ABCDE.12345';p.clan='Teste';p.clanId='AIRA-C-ABC1234';p.clanData={[p.clanId]:{members:{[p.accountId]:'Teste','AIRA-ABCDE.67890':'Amigo'}}};
p.training[0]={mastery:4000,level:1};const oldcoins=p.coins;assert(A.claimMaster6812(p,0,0));assert.equal(p.coins,oldcoins+300);assert(!A.claimMaster6812(p,0,0));assert(!A.claimMaster6812(p,0,5));assert(!A.claimMaster6812(p,38,0));assert(A.masterTitle702(p,0),'legacy 300-point title preserved');
const modes=new Set([1,2,3,5,7,8,13,18,19,20,22,24]);
for(let i=0;i<100;i++){const d=A.day()+i,ts=A.tasks(0,d);assert.equal(ts.filter(t=>t.scope==='day').length,7);assert.equal(ts.filter(t=>t.scope==='week').length,7);for(const t of ts){const m=/^mode(\d+)$/.exec(t.key);if(m)assert(modes.has(+m[1]))}const e=A.weekCircuit6812(Date.now()+i*86400000);assert(modes.has(e.mode));assert.equal(new Set(e.maps).size,3);}
const circuit=A.weekCircuit6812();
const archive={games:3,wins:2,maps:circuit.maps.slice(0,2),claimed:false};A.journeyState(p).circuit[circuit.id]=archive;const savedCircuit=JSON.stringify(A.journeyState(p).circuit);
for(let i=0;i<3;i++){const s=A.create(circuit.mode,circuit.maps[i%2],[{hero:0,name:'Piloto'}]);const v=s.players[0];v.kills=3;s.winner=v.team;s.weekCircuit6812=circuit.id;A.finish(p,s,v);A.finish(p,s,v);}
const d=A.journeyState(p);assert.equal(d.stats.hero[0].played,3);assert.equal(d.stats.mode[circuit.mode].wins,3);assert.equal(JSON.stringify(A.journeyState(p).circuit),savedCircuit,'retired circuit cannot gain progress');const noClaim=JSON.stringify(p);assert(!A.claimCircuit6812(p));assert.equal(JSON.stringify(p),noClaim,'retired circuit cannot pay rewards');
assert.equal(A.clanSummary6812(p).self.games,3);const w=A.clanSummary6812(p).self.week;
assert(!A.mergeClan6812(p,'AIRA-NOPQR.11111',{week:w,xp:1000,games:20,wins:20,kills:100}));
assert(A.mergeClan6812(p,'AIRA-ABCDE.67890',{week:w,xp:3000,games:15,wins:12,kills:60}));assert(!A.mergeClan6812(p,'AIRA-ABCDE.67890',{week:w,xp:2000,games:10,wins:5,kills:20}));
assert(A.claimClan6812(p,0));assert(!A.claimClan6812(p,0));assert(A.claimClan6812(p,1));assert(A.claimClan6812(p,2));const old=p.clanId;p.clanId='AIRA-C-ZZZ1234';p.clanData[p.clanId]={members:{'AIRA-ABCDE.67890':'Amigo'}};assert(!A.claimClan6812(p,0));p.clanId=old;
assert.equal(p.day.journeyHeroCount,1);assert.equal(p.day.journeyMapCount,2);
for(const flag of ['practice','teamPractice','labTraining','labObserve6812','spectatorLocal','school60','penaltyPractice']){const g=A.create(2,0,[{hero:0,name:'Piloto'}]);g[flag]=true;g.winner=g.players[0].team;const before=JSON.stringify(p);assert.equal(A.finish(p,g,g.players[0]).coins,0);assert.equal(JSON.stringify(p),before);}
const serialized=JSON.parse(JSON.stringify(p));assert(!A.claimMaster6812(serialized,0,0));assert(!A.claimCircuit6812(serialized));assert(!A.claimClan6812(serialized,0));assert.equal(A.journeyState(serialized).stats.hero[0].played,3);
// Fresh accounts only unlock the new unique avatar/title at final mastery.
const q=A.profile();A.migrateMaster702(q);
assert.deepEqual(Array.from(A.masterLevels6812,r=>r.goal),[500,1000,2000,2300,4000,6500]);
q.training[0]={mastery:300,level:1};assert(!A.masterTitle702(q,0));
assert(!A.claimMaster6812(q,0,0));
for(const [i,r] of A.masterLevels6812.entries()){
 q.training[0].mastery=r.goal-1;assert(!A.claimMaster6812(q,0,i));
 q.training[0].mastery=r.goal;assert(A.claimMaster6812(q,0,i));
 assert(!A.claimMaster6812(q,0,i));assert.equal(!!A.masterFinal702(q,0),i===5);
 assert.equal(!!A.masterTitle702(q,0),i===5);
}
assert.equal(q.items.filter(k=>k==='avatar:masterAvatar0').length,1);
A.change(q,'equip','avatar:masterAvatar0');assert.equal(q.avatar,'masterAvatar0');
assert(A.item('avatar:masterAvatar0').includes('Finn'));
assert.throws(()=>A.change(q,'equip','avatar:masterAvatar1'));
const saved=JSON.parse(JSON.stringify(q));assert(A.masterTitle702(saved,0)&&A.masterFinal702(saved,0));
assert(!A.claimMaster6812(saved,0,5));
p.training[0].mastery=6500;A.journeyState(p).masterClaims[0].push(5);
const oldGold=p.coins,oldChests=p.ruinChests;
assert(A.claimMaster6812(p,0,5),'legacy final claim can receive the new avatar without repeating prior resources');
assert.equal(p.coins,oldGold);assert.equal(p.ruinChests,oldChests);
assert(A.masterFinal702(p,0)&&A.masterTitle702(p,0));assert(!A.claimMaster6812(p,0,5));
console.log('Jornada: diárias/semanais, seis metas novas, títulos legados, avatar equipado, recompensas idempotentes, ranking, clã e circuito histórico preservado sem prêmio novo.');
