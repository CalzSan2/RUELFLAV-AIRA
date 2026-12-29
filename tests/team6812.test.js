'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),{A}=require('../battle-engine').createEngine(),{createBattleService}=require('../battle-service');
const active=[1,2,3,5,7,8,13,18,19,20,22,24];
assert.deepEqual(Array.from(A.modes,(_,i)=>i).filter(A.activeMode),active);
assert.deepEqual(Array.from(A.modes,(_,i)=>i).filter(A.activeRankedMode),[2,3,5,13,18,19]);
assert(!A.teamMode(1));assert(A.teamMode(24));
for(const mode of active){
 const count=A.capacity(mode),r=Array.from({length:count},(_,i)=>i%3?null:{hero:0});
 for(let round=0;round<6;round++){
  const s=A.create(mode,A.sinalArena(mode),r);assert.equal(s.players.length,count);assert.equal(A.teamHeroConflicts(mode,s.players).length,0,'mode '+mode);
 }
}
const duplicate=A.create(2,0,[{hero:0},{hero:0},{hero:0},{hero:0},{hero:1},{hero:1}]);
assert.equal(duplicate.players[0].hero,0);assert.equal(duplicate.players[1].hero,0);
assert.equal(duplicate.players[4].hero,1);assert.equal(duplicate.players[5].hero,1);
assert.equal(A.teamHeroConflicts(2,duplicate.players).length,0);
const flags=A.ownerControls;A.ownerControls={blocked:A.teamBotPool().filter(id=>id!==0)};
const low=A.create(8,0,[{hero:0}]);assert(!A.teamHeroConflicts(8,low.players).length);A.ownerControls=flags;
const p=A.profile(),s=A.create(2,0,[{hero:0},{hero:1}]);s.teamPractice=true;s.winner=0;
const initial=JSON.stringify(p);assert.equal(A.finish(p,s,s.players[0]).coins,0);assert.equal(A.award(p,s,s.players[0]).mastery,0);assert.equal(JSON.stringify(p),initial);
assert(!A.ecosTag(s,{id:A.ecosConfig.id,stage:0},A.ecosConfig.start+1));
assert(!A.record611(p,s,s.players[0],A.light611.start+1));
function server(mode,hero=1,training=false,slot=2){
 const host={readyState:1,userId:'h',airaId:'ruelflav-v23-aira-abc-def'},guest={readyState:1,userId:'g',airaId:'guest',lobbyWatch:false,lobbyHost:host.airaId,lobbyMember:{hero,name:'Aliado'}};
 const peers=new Map([[host.airaId,host],[guest.airaId,guest]]);
 const b=createBattleService({peers,send(){},log:{warn(){},error(){}}});
 b.handle(host,{kind:'battleStart',code:'AIRA-ABC.DEF',mode,map:0,member:{hero:0},party:true,rules:{teamPractice:training},roster:[{peer:host.airaId,slot:0},{peer:guest.airaId,slot}]});
 return [...b.matches.values()][0];
}
assert(server(2,0,false,1));assert(!server(2,0,false,2));assert(server(2,1,true).game.teamPractice);
assert(!server(1,1,true));for(const mode of A.modes.map((_,i)=>i).filter(i=>!A.activeMode(i)))assert(!server(mode));
const codec=require('../game/js/net-snapshot'),src=fs.readFileSync('game/js/p2p.js','utf8');let calls=0;
const u={performance:{now:()=>100},AiraSnapshots:{...codec,normalize:g=>(calls++,codec.normalize(g))}};
vm.createContext(u);vm.runInContext(src.slice(src.indexOf('function broadcastGame'),src.indexOf('function openRoom')),u);
let packets=[];const ch={open:true,dataChannel:{bufferedAmount:40000},send:data=>packets.push(JSON.parse(data))},state={channels:new Map([[1,ch]])};
s.winner=null;u.broadcastGame(state,s);assert.equal(calls,0);
ch.dataChannel.bufferedAmount=0;u.broadcastGame(state,s);assert.equal(calls,1);assert.equal(packets.at(-1).type,'state');
s.players[0].x+=.05;u.broadcastGame(state,s);assert.equal(packets.at(-1).type,'stateDelta');
assert.equal(codec.decode({frame:packets[0].frame,game:packets[0].game},packets[1]).teamPractice,true);
ch.dataChannel.bufferedAmount=45000;u.broadcastGame(state,s);assert.equal(calls,2);s.winner=0;u.broadcastGame(state,s);assert.equal(packets.at(-1).game.winner,0);
// Actual event room and invite UI exercise with the same two/three-peer harness.
require('./ecos-friends.test');
console.log('6.8.12: allow-list, unique humans+bots per team including restricted bot pool, team practice no rewards, dedicated rejection/acceptance, P2P backpressure and independent snapshots OK.');
