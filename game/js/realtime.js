'use strict';
// Compatibility transport: all messages go through Supabase Broadcast, never WebRTC.
(()=>{
 class Events{constructor(){this.handlers={}}on(k,f){(this.handlers[k]??=[]).push(f);return this}emit(k,v){for(const f of this.handlers[k]||[])f(v)}}
 class Channel extends Events{constructor(owner,peer,id){super();this.owner=owner;this.peer=peer;this.id=id;this.open=false;this.dataChannel={get bufferedAmount(){return window.airaDB?.realtime?.conn?.bufferedAmount||0}}}send(data){return this.open&&this.owner.send(this.peer,{kind:'data',id:this.id,data})}close(){if(!this.open)return;this.open=false;this.owner.send(this.peer,{kind:'close',id:this.id});this.owner.links.delete(this.id);this.emit('close')}}
 class Relay extends Events{constructor(id){super();this.id=id;this.links=new Map();this.out=new Map();this.open=false;this.dead=false;this.channel=window.airaDB.channel('aira-relay-'+id,{config:{broadcast:{self:false}}});this.channel.on('broadcast',{event:'packet'},({payload:p})=>this.receive(p)).subscribe(status=>{if(this.dead)return;if(status==='SUBSCRIBED'){this.open=true;this.emit('open',id)}else if(status==='CHANNEL_ERROR'||status==='TIMED_OUT'){this.open=false;this.emit('error',{type:'network'})}})}
 send(to,p){if(this.dead)return;const payload={...p,from:this.id};if(!this.out.has(to)){
 const ch=window.airaDB.channel('aira-relay-'+to,{config:{broadcast:{ack:false,self:false}}});
 const entry={ch,ready:false,queue:[]};this.out.set(to,entry);
 ch.subscribe(status=>{entry.ready=status==='SUBSCRIBED';if(entry.ready){for(const msg of entry.queue.splice(0))ch.send(msg).catch(()=>{})}});
 }const entry=this.out.get(to),msg={type:'broadcast',event:'packet',payload};
 if(entry.ready){
 const socket=window.airaDB?.realtime;
 // Never enqueue stale gameplay snapshots behind a congested websocket.
 const raw=typeof p.data==='string'?p.data:'';
 const isState=p.kind==='data'&&(raw.startsWith('{"type":"stateDelta",')||raw.startsWith('{"type":"state",')&&raw.includes('"winner":null'));
 const isInput=p.kind==='data'&&raw.startsWith('{"type":"input",');
 if((isState||isInput)&&(!socket?.isConnected()||entry.ch.state!=='joined'||(socket.conn?.bufferedAmount||0)>65536))return false;
 entry.ch.send(msg).catch(()=>{});return
 }
 // Never fall back to a separate HTTP request for every gameplay packet.
 if(p.kind==='data'){let type;try{type=JSON.parse(p.data).type}catch{};if(type==='stateDelta')return false;if(type==='state'||type==='input'){entry.queue=entry.queue.filter(m=>{try{return JSON.parse(m.payload.data).type!==type}catch{return true}})}}
 if(entry.queue.length<32)entry.queue.push(msg)}
 connect(to){const id=crypto.randomUUID(),c=new Channel(this,to,id);this.links.set(id,c);const hello=()=>{if(!c.open&&!this.dead)this.send(to,{kind:'hello',id})};hello();const t=setInterval(()=>{if(c.open||this.dead||!this.links.has(id))clearInterval(t);else hello()},1200);setTimeout(()=>{clearInterval(t);if(!c.open&&this.links.has(id)){this.links.delete(id);c.emit('error',{type:'peer-unavailable'})}},15000);return c}
 receive(p){if(this.dead||!p||typeof p.from!=='string'||typeof p.id!=='string')return;let c=this.links.get(p.id);if(p.kind==='hello'){if(!c){c=new Channel(this,p.from,p.id);this.links.set(p.id,c);this.emit('connection',c);c.open=true;c.emit('open')}this.send(p.from,{kind:'accept',id:p.id});return}if(!c||c.peer!==p.from)return;if(p.kind==='accept'&&!c.open){c.open=true;c.emit('open')}else if(p.kind==='data'&&c.open)c.emit('data',p.data);else if(p.kind==='close'){c.open=false;this.links.delete(c.id);c.emit('close')}}
 destroy(){for(const c of [...this.links.values()])c.close();this.dead=true;this.open=false;window.airaDB.removeChannel(this.channel);for(const c of this.out.values())window.airaDB.removeChannel(c.ch)} reconnect(){} }
 window.Peer=Relay;
})();
