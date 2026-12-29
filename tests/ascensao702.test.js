'use strict'
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine(),{createBattleService}=require('../battle-service')
const c=A.ascensao702,t=c.start+1000,id=c.id,p=A.profile()
assert.equal(c.end-c.start,7*86400000);assert(!A.ecosOpen(c.start-1,id));assert(A.ecosOpen(c.start,id));assert(!A.ecosOpen(c.end,id));assert(!A.ecosValid(undefined,2,t));
assert(A.ecosStart(p,t));assert(A.ecosStart(p,t,id));assert(!A.ecosStart(p,t,id));assert.equal(A.eventFragments702(p),0)
function game(p){const d=A.ecosDesc(p,t,id),s=A.create(A.ecosMode(d),0,[A.member(p)],false);assert(A.ecosTag(s,d,t));assert(A.ecosBegin(p,s,s.players[0],t));return s}
function result(p,w){const s=game(p);s.winner=w;const r=A.ecosRecord(p,s,s.players[0],t);assert(r);assert.equal(A.ecosRecord(p,s,s.players[0],t),null);return r}
for(let i=0;i<12;i++){assert.equal(A.ecosDesc(p,t,id).stage,Math.floor(i/3));assert.equal(result(p,0).wins,i+1);assert.equal(A.eventFragments702(p),i===11?6:0)}
assert.equal(A.ecosState(p,id).status,'complete');assert.equal(A.ecosState(p).wins[0],0);assert(!p.items.includes('hero:36'));assert(!A.ecosAward(p,id));assert(!A.ecosRetry(p,t,id))
const saved=JSON.parse(JSON.stringify(p));saved.items.push('hero:1');assert.equal(A.useEventFragment702(saved,0).count,1);assert.equal(A.useEventFragment702(saved,1).count,1);assert.equal(A.eventFragments702(saved),4);assert.throws(()=>A.useEventFragment702(saved,34));assert.equal(A.eventFragments702(saved),4);
for(let i=0;i<4;i++)A.useEventFragment702(saved,0)
assert.equal(A.eventFragments702(saved),0);assert.equal(A.evoCount(saved,0),5);assert.equal(A.evoCount(saved,1),1);assert.throws(()=>A.useEventFragment702(saved,0));assert(!A.ecosAward(saved,id))
const q=A.profile();assert(A.ecosStart(q,t,id));assert.equal(result(q,-1).losses,0);for(let i=1;i<=3;i++)assert.equal(result(q,1).losses,i)
assert.equal(q.ascensaoEvent702.status,'eliminated');assert(!A.ecosRetry(q,t,id));assert(!A.ecosDesc(q,t,id));assert.equal(A.eventFragments702(q),0)
const z=A.profile();A.ecosStart(z,t,id);const m=game(z);assert(A.ecosAbandon(z,t,id));assert(!A.ecosAbandon(z,t,id));assert.equal(z.ascensaoEvent702.losses,1);const n=game(z);n.winner=0;assert.equal(A.ecosRecord(z,n,n.players[0],c.end),null)
console.log('Ascensão: 7 dias, 12 vitórias, três derrotas, empate, abandono, prêmio único, distribuição permanente, limite de seis e expiração.')
for(const wall of [t,c.end]){
 const peers=new Map(),packets=[],host={airaId:'ruelflav-v23-aira-abc-def',userId:'u1',readyState:1},guest={airaId:'guest',userId:'u2',readyState:1,lobbyHost:host.airaId,lobbyWatch:false,lobbyMember:{hero:1,name:'Aliado'}};
 peers.set(host.airaId,host);peers.set(guest.airaId,guest)
 const svc=createBattleService({peers,send:(ws,msg)=>packets.push({ws,msg:typeof msg==='string'?JSON.parse(msg):msg}),wallNow:()=>wall,log:{warn(){},error(){}}})
 svc.handle(host,{kind:'battleStart',code:'AIRA-ABC.DEF',mode:2,map:0,member:{hero:0,name:'Lider'},roster:[{peer:host.airaId,slot:0},{peer:guest.airaId,slot:2}],party:true,ecos:{id,stage:0}})
 if(wall===t){assert.equal(svc.matches.size,1);const game=[...svc.matches.values()][0].game;assert.equal(game.ecos.id,id);assert(packets.some(p=>p.ws===guest&&p.msg.ecos?.id===id))}
 else{assert.equal(svc.matches.size,0);assert(packets.some(p=>p.msg.kind==='battleError'))}
}
console.log('Ascensão dedicado: criação de partida de dois aliados e bloqueio após prazo.')
