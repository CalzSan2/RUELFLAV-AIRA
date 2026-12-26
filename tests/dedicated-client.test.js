'use strict';
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const {createBattleService}=require('../battle-service');
const {createEngine}=require('../battle-engine');
const AiraSnapshots=require('../game/js/net-snapshot');
let clock=0,clients=new Map(),peers=new Map();
const service=createBattleService({peers,now:()=>clock,send:(ws,p)=>{
 const value=typeof p==='string'?JSON.parse(p):JSON.parse(JSON.stringify(p));
 clients.get(ws.userId)?.receive(value);return true;
},log:{warn(){},error(...args){throw Error(args.join(' '))}}});
const code='AIRA-XYZ.ABC';
function makeClient(uid,host){
 const id=host?'ruelflav-v23-aira-xyz-abc':'aira-guest-'+uid;
 const member={name:'Player '+uid,hero:host?0:1,skin:0};
 const ws={airaId:id,userId:uid,readyState:1,bufferedAmount:0,lobbyMember:member,lobbyWatch:false,lobbyHost:'ruelflav-v23-aira-xyz-abc'};
 peers.set(id,ws);
 const A=createEngine().A,packets=[];let tick;
 const room={host,code,me:host?0:1,mode:0,map:0,rules:{ranked:false},members:[{...member,id:host?0:1,key:host?0:undefined}],renderNet:true,peer:{id,open:true,dedicated:true,direct(p){packets.push(p);service.handle(ws,p);return true}},uplink:host?null:{open:true},channels:new Map()};
 const ctx=vm.createContext({console,A,AiraSnapshots,structuredClone,room,activeGame:null,mode:0,map:0,ranked:false,paused:false,topoBlocked:false,performance:{now:()=>clock},setInterval(f){tick=f;return 1;},clearInterval(){tick=null;},setTimeout(){return 1},clearTimeout(){},topoClear(){},safeMember:m=>m,readCup:c=>c||null,installMap(){},startGame(g){ctx.activeGame=g},finishPeer(s,g){s.done=true;s.live=false;s.matchActive=false;ctx.result=g.winner},failRoom(s,msg){throw Error(msg)},panel(){},el:()=>({hidden:true}),input:()=>({x:host?1:-1,z:0,a:0}),quickTap:false,dodgeTap:false,wakeTap:false,gearTap:false,ultraTap:false,passClick:false,clicked:false,cast:false});
 vm.runInContext(fs.readFileSync(__dirname+'/../game/js/dedicated-client.js','utf8'),ctx);
 const client={ctx,ws,packets,receive:value=>{ctx.message=value;vm.runInContext('onDedicatedPacket(room,message)',ctx)},tick:()=>tick?.()};
 clients.set(uid,client);return client;
}
const host=makeClient('one',true),guest=makeClient('two',false);
host.ctx.room.members=[{...host.ws.lobbyMember,id:0,key:0},{...guest.ws.lobbyMember,id:1,key:1}];
host.ctx.room.channels.set(1,{peer:guest.ws.airaId});
vm.runInContext('requestDedicated(room)',host.ctx);
assert.ok(host.ctx.room.dedicated&&guest.ctx.room.dedicated);
assert.equal(host.ctx.room.matchId,guest.ctx.room.matchId);
assert.equal(host.ctx.activeGame.countdown,5);assert.equal(guest.ctx.activeGame.countdown,5);
for(let i=0;i<330;i++){clock+=1000/60;service.tick();if(i%2===0){host.tick();guest.tick();}}
assert.ok(host.packets.some(p=>p.kind==='battleInput'));assert.ok(guest.packets.some(p=>p.kind==='battleInput'));
assert.ok(host.ctx.room.netAck>=0);assert.ok(guest.ctx.room.netAck>=0);
assert.equal(host.ctx.activeGame.t,guest.ctx.activeGame.t);
assert.deepEqual(JSON.parse(JSON.stringify(host.ctx.activeGame.players)),JSON.parse(JSON.stringify(guest.ctx.activeGame.players)));
host.ws.readyState=3;service.detach(host.ws);const t=guest.ctx.activeGame.t;
for(let i=0;i<90;i++){clock+=1000/60;service.tick();if(i%2===0)guest.tick();}
assert.ok(guest.ctx.activeGame.t>t+1);assert.equal(guest.ctx.activeGame.players[0].bot,true);
console.log('Client integration: creator and guest both receive the same server state, both send controls directly, guest continues after creator disconnects.');
