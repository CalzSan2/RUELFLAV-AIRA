'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const packets=[];
let callback,interval;
const c=vm.createContext({
 console,performance:{now:()=>100},clearInterval(){},setInterval(f,ms){callback=f;interval=ms;return 1;},
 window:{addEventListener(){},airaDB:{realtime:{isConnected:()=>false}}},room:null,
 mode:0,map:0,ranked:false,topoBlocked:false,paused:false,el:()=>({hidden:true}),
 input:()=>({x:1,z:0,fire:true}),startGame(){},
 quickTap:false,dodgeTap:false,wakeTap:false,gearTap:false,ultraTap:false,passClick:false,clicked:false,cast:false,
 AiraSnapshots:require('../game/js/net-snapshot.js')
});
vm.runInContext(fs.readFileSync(__dirname+'/../game/js/p2p.js','utf8'),c);
c.room={me:0,host:false,renderNet:true,mode:0,map:0,rules:{},uplink:{open:true,dataChannel:{bufferedAmount:0},send:raw=>packets.push(JSON.parse(raw))}};
vm.runInContext('startPeer(room,{players:[{}]})',c);
callback();
assert.equal(packets.length,1);
assert.equal(packets[0].type,'input');assert.equal(packets[0].u.x,1);assert.equal(interval,1000/30);
c.room.uplink.dataChannel.bufferedAmount=40000;callback();assert.equal(packets.length,1);
c.room.uplink.dataChannel.bufferedAmount=0;c.room.renderNet=false;callback();assert.equal(packets.length,1);
console.log('Render input works with Supabase Realtime disconnected; congestion guard and fallback: OK');
