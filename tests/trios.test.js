'use strict'
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
const ids=A.trios.flatMap(t=>t.members);
assert.equal(ids.length,new Set(ids).size,'no repeated primary membership');
assert.deepEqual([...ids].sort((a,b)=>a-b),Array.from(A.rosterHeroes(),h=>h.id));
for(const t of A.trios){assert.ok(t.members.length>0&&t.members.length<=3);assert.equal(t.next.length,3-t.members.length);for(const id of t.members)assert.equal(A.trioOf(id).key,t.key)}
assert.deepEqual(Array.from(A.trioOf(0).members),[0,2,15]);
assert.equal(A.trioOf(28).members.length,1);
assert.equal(A.trioOf(35),null);assert.equal(A.trioOf(6).members.length,1);assert.notEqual(A.trioOf(27).key,A.trioOf(6).key);assert.equal(A.trioOf(27).members.length,1);
assert.equal(A.trioSummary().missing,10);
assert.equal(A.trioSummary().members,35);
console.log('Trios: cobertura completa de 35 Xunks, 15 grupos, 10 vagas futuras, sem evento.');
