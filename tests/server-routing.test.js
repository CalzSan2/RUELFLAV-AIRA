'use strict';
// Production routing exercised through a minimal in-process transport; Supabase auth is mocked.
const assert=require('node:assert/strict'),{EventEmitter}=require('node:events'),Module=require('node:module');
let wss;class MockServer extends EventEmitter{constructor(){super();this.clients=new Set();wss=this}}
class MockSocket extends EventEmitter{
 constructor(){super();this.readyState=1;this.bufferedAmount=0;this.sent=[]}
 send(raw){this.sent.push(JSON.parse(raw))}
 close(){if(this.readyState===3)return;this.readyState=3;this.emit('close')}
 ping(){}terminate(){this.close()}
 packet(p){this.emit('message',Buffer.from(JSON.stringify(p)))}
}
const load=Module._load;Module._load=function(name,...args){if(name==='ws')return {WebSocketServer:MockServer,WebSocket:{OPEN:1}};return load.call(this,name,...args)};
const http=require('node:http'),create=http.createServer;let server;
http.createServer=function(...args){server=create.apply(this,args);return server};
global.fetch=async(_url,opts)=>({ok:true,json:async()=>({id:opts.headers.Authorization.split(' ').at(-1)})});
process.env.PORT='0';require('../server');
const pause=()=>new Promise(r=>setTimeout(r,20));
(async()=>{
 const h=new MockSocket(),g=new MockSocket();
 wss.clients.add(h);wss.clients.add(g);wss.emit('connection',h);wss.emit('connection',g);
 const hid='ruelflav-v23-aira-abc-def',gid='aira-guest-client2',code='AIRA-ABC.DEF';
 h.packet({kind:'register',id:hid,token:'one'});g.packet({kind:'register',id:gid,token:'two'});
 await pause();assert.equal(h.sent[0].dedicated,true);assert.equal(g.sent[0].dedicated,true);
 g.packet({kind:'battleLookup',code,watch:false,member:{hero:1}});assert.equal(g.sent.at(-1).kind,'battleMissing');
 g.packet({kind:'data',to:hid,id:'link-one',data:JSON.stringify({type:'hello',member:{hero:1,name:'Guest'},watch:false})});
 assert.equal(h.sent.at(-1).from,gid);
 h.packet({kind:'battleStart',code,mode:0,map:0,rules:{},member:{hero:0,name:'Leader'},roster:[{peer:hid,slot:0},{peer:gid,slot:1}]});
 assert.ok(h.sent.some(p=>p.kind==='battleJoined'));assert.ok(g.sent.some(p=>p.kind==='battleJoined'));
 const state=g.sent.find(p=>p.kind==='battleState');
 assert.equal(state.game.players[1].hero,1);
 const before=g.sent.length;
 h.packet({kind:'data',to:gid,id:'link-one',data:JSON.stringify({type:'state',game:{winner:1}})});
 assert.equal(g.sent.length,before,'client-authored state was forwarded');
 h.close();await pause();
 assert.ok(g.sent.some(p=>p.kind==='gone'&&p.from===hid));
 // On countdown snapshots the departed player remains a server-controlled bot.
 await new Promise(r=>setTimeout(r,150));
 const latest=g.sent.filter(p=>p.kind==='battleState').at(-1);
 assert.ok(latest.frame>state.frame);
 assert.ok(latest.type==='stateDelta'||latest.game.players[0].bot===true);
 g.close();server.close();
 console.log('Production relay routing: mocked authentication, lobby hello, authoritative start, rejected client state, host departure: OK.');
})().catch(e=>{console.error(e);server?.close();process.exitCode=1;});
