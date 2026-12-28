'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine(),{createBattleService}=require('../battle-service');
const c=A.ecosConfig,d={id:c.id,stage:0},now=c.start+2000;
function setup(wall=now){
 let mono=0;const packets=[],code='AIRA-ABC.DEF',host={airaId:'ruelflav-v23-aira-abc-def',userId:'u1',readyState:1},guest={airaId:'guest',userId:'u2',readyState:1,lobbyHost:host.airaId,lobbyWatch:false,lobbyMember:{hero:1,name:'Aliado'}};
 const peers=new Map([[host.airaId,host],[guest.airaId,guest]]),service=createBattleService({peers,send:(ws,msg)=>packets.push({ws,msg:typeof msg==='string'?JSON.parse(msg):msg}),now:()=>mono,wallNow:()=>wall,log:{warn(){},error(){}}});
 const req={kind:'battleStart',code,mode:2,map:0,member:{hero:0,name:'Lider'},roster:[{peer:host.airaId,slot:0},{peer:guest.airaId,slot:2}],party:true,ecos:d};
 return {service,host,guest,packets,req,advance:n=>{mono+=n;service.tick()}};
}
const t=setup();assert(t.service.handle(t.host,t.req));assert.equal(t.service.matches.size,1);const m=[...t.service.matches.values()][0],g=m.game;
assert(g.ecos);assert(A.ecosGameValid(g,d));assert(t.packets.some(p=>p.ws===t.guest&&p.msg.kind==='battleJoined'&&A.ecosSame(p.msg.ecos,d)));
const a={items:['hero:0'],gems:500},b={items:['hero:1'],gems:500};A.ecosStart(a,now);A.ecosStart(b,now);assert(A.ecosBegin(a,g,g.players[0],now));assert(A.ecosBegin(b,g,g.players[2],now));
t.advance(5100);g.score=[1,0];g.left=.01;t.advance(100);assert.equal(g.winner,0);assert(m.ended);assert(t.packets.some(p=>p.ws===t.guest&&p.msg.game?.winner===0&&A.ecosGameValid(p.msg.game,d)));
assert.equal(A.ecosRecord(a,g,g.players[0],now).wins,1);assert.equal(A.ecosRecord(b,g,g.players[2],now).wins,1);assert.equal(A.ecosRecord(a,g,g.players[0],now),null);
for(const wall of [c.start-1,c.end]){const bad=setup(wall);bad.service.handle(bad.host,bad.req);assert.equal(bad.service.matches.size,0);assert(bad.packets.some(p=>p.msg.kind==='battleError'));}
const wrong=setup();wrong.req.ecos={...d,stage:1};wrong.service.handle(wrong.host,wrong.req);assert.equal(wrong.service.matches.size,0);
const casual=setup();delete casual.req.ecos;casual.service.handle(casual.host,casual.req);assert.equal(casual.service.matches.size,1);assert(![...casual.service.matches.values()][0].game.ecos);
console.log('Ecos dedicado: horário UTC real separado do relógio de simulação, duas contas aliadas, snapshot marcado, dedupe e rejeição de etapa/expiração OK.');
