'use strict';
const assert=require('node:assert/strict');
const {createBattleService}=require('../battle-service');
const codec=require('../game/js/net-snapshot');
let clock=0;
const peers=new Map();
let sent=[];
const send=(ws,packet)=>{if(ws.readyState!==1)return false;sent.push({ws,packet:typeof packet==='string'?JSON.parse(packet):JSON.parse(JSON.stringify(packet))});return true;};
const service=createBattleService({peers,send,now:()=>clock,log:{warn(){},error(...e){throw Error(e.join(' '));}}});
function socket(id,uid,hero=0,host=null,watch=false){
 const ws={airaId:id,userId:uid,readyState:1,bufferedAmount:0,lobbyHost:host,lobbyWatch:watch,lobbyMember:{name:'Player '+uid,hero,skin:0,gange:false}};
 peers.set(id,ws);return ws;
}
const code='AIRA-ABC.DEF',host=socket('ruelflav-v23-aira-abc-def','one'),guest=socket('aira-guest-two','two',1,host.airaId);
function start(leader,other,extra={}){
 sent=[];
 service.handle(leader,{kind:'battleStart',code,mode:0,map:0,rules:{ranked:false},member:leader.lobbyMember,roster:[{peer:leader.airaId,slot:0},{peer:other.airaId,slot:1}],...extra});
 const joined=sent.find(x=>x.ws===leader&&x.packet.kind==='battleJoined');
 assert.ok(joined,JSON.stringify(sent.map(x=>x.packet)));
 return service.matches.get(joined.packet.matchId);
}
function step(ms){const end=clock+ms;while(clock+1000/60<=end+1e-6){clock+=1000/60;service.tick();}clock=end;service.tick();}
guest.lobbyMember.hasGear=true;
host.lobbyMember.hasGear='true';
const m=start(host,guest);
assert.equal(m.game.players[0].hasGear,false);
assert.equal(m.game.players[1].hasGear,true);
assert.equal(m.game.players[0].bot,false);assert.equal(m.game.players[1].bot,false);
assert.equal(m.game.players[1].hero,1);
assert.equal(sent.filter(x=>x.packet.kind==='battleJoined').length,2);
step(5100);assert.equal(m.phase,'running');
const before=m.game.t;const guestBefore={x:m.game.players[1].x,z:m.game.players[1].z};
for(let i=0;i<20;i++){
 service.handle(guest,{kind:'battleInput',matchId:m.id,round:1,seq:i,u:{x:-1,z:0,a:Math.PI},slot:0});
 step(33.4);
}
assert.ok(m.game.t>before+.5);assert.equal(m.acks[1],19);assert.equal(m.acks[0],undefined);
assert.ok(Math.hypot(m.game.players[1].x-guestBefore.x,m.game.players[1].z-guestBefore.z)>.1,'guest movement not applied');
host.readyState=3;service.detach(host);
assert.equal(m.game.players[0].bot,true);
const time=m.game.t;let packetCount=sent.filter(x=>x.ws===guest&&x.packet.kind==='battleState').length;
for(let i=20;i<60;i++){service.handle(guest,{kind:'battleInput',matchId:m.id,round:1,seq:i,u:{x:0,z:1,a:Math.PI/2}});step(33.4);}
assert.ok(m.game.t>time+1);assert.ok(sent.filter(x=>x.ws===guest&&x.packet.kind==='battleState').length>packetCount);
assert.equal(m.acks[1],59);assert.equal(m.ended,false);
let baseline=null,decodedCount=0;
for(const {ws,packet:p} of sent){
 if(ws!==guest||p.kind!=='battleState')continue;
 const g=codec.decode(baseline,p);assert.ok(g);if(p.type==='state')baseline={frame:p.frame,game:g};
 assert.equal(g.players.length,6);decodedCount++;
}
assert.ok(decodedCount>20);
// A different authenticated user cannot take over an existing slot.
const outsider=socket('aira-guest-outsider','three',2);
service.handle(outsider,{kind:'battleResume',matchId:m.id});
assert.equal(sent.at(-1).packet.kind,'battleError');
service.handle(outsider,{kind:'battleLookup',code,watch:true,member:outsider.lobbyMember});
assert.equal(m.participants.get('three').watch,true);
service.handle(outsider,{kind:'battleInput',matchId:m.id,round:1,seq:99,u:{x:1,z:1}});
assert.equal(m.participants.get('three').last,-1);
guest.readyState=3;service.detach(guest);const resumed=socket('aira-guest-resumed','two',1);
service.handle(resumed,{kind:'battleResume',matchId:m.id});
assert.equal(m.participants.get('two').ws,resumed);assert.equal(m.game.players[1].bot,false);
assert.equal(sent.at(-1).packet.type,'state');
service.handle(resumed,{kind:'battleInput',matchId:m.id,round:1,seq:1,u:{x:1,z:0}});step(100);
assert.equal(m.acks[1],1);
m.game.winner=1;step(20);assert.ok(m.ended);
assert.ok(sent.some(x=>x.ws===resumed&&x.packet.kind==='battleState'&&x.packet.game?.winner===1));
console.log('Dedicated: both slots, server input, keyframe/delta, host disconnect, spectator, authenticated reconnect, final result OK.');
// Ranked best of three stays on the server even if captain leaves.
const h2=socket('ruelflav-v23-aira-abc-def','four',0),g2=socket('aira-guest-five','five',1,h2.airaId);
const r=start(h2,g2,{mode:2,rules:{ranked:true},bans:[2,3]});
step(5100);assert.equal(r.game.series.score[0],0);
r.game.winner=0;step(20);assert.equal(r.phase,'between');assert.deepEqual(r.series,[1,0]);
h2.readyState=3;service.detach(h2);step(3100);assert.equal(r.round,2);assert.equal(r.game.series.score[0],1);assert.equal(r.game.players[0].bot,true);
step(5100);r.game.winner=0;step(20);assert.equal(r.ended,true);assert.deepEqual(r.series,[2,0]);
console.log('Ranked MD3: next round and final score controlled by server, captain disconnected OK.');
// Elimination tournament uses server-owned duel/bench placement and blocks bench inputs.
const cupHost=socket('ruelflav-v23-aira-abc-def','cup0',0);
const cupGuests=[1,2,3].map(i=>socket('aira-guest-cup'+i,'cup'+i,i,cupHost.airaId));
const c=start(cupHost,cupGuests[0],{mode:3,cup:{name:'Test Cup',length:3,bracket:true,winners:[],score:[0,0]},roster:[{peer:cupHost.airaId,slot:0},...cupGuests.map((p,i)=>({peer:p.airaId,slot:i+1}))]});
assert.deepEqual(Array.from(c.game.duel),[0,1]);
assert.equal(c.game.players[2].bench,true);assert.equal(c.game.players[3].bench,true);
step(5100);
service.handle(cupGuests[1],{kind:'battleInput',matchId:c.id,round:1,seq:1,u:{x:1,z:1,fire:true}});
step(100);assert.equal(c.acks[2],undefined);
console.log('Elimination cup: actual duel and inactive benches controlled by server.');
