'use strict';
(()=>{
 class Events{
   constructor(){this.handlers={}}
   on(k,f){(this.handlers[k]??=[]).push(f);return this}
   emit(k,v){for(const f of this.handlers[k]||[])f(v)}
 }
 class Link extends Events{
   constructor(owner,peer,id){super();this.owner=owner;this.peer=peer;this.id=id;this.open=false}
   get dataChannel(){return this.owner.socket}
   send(data){return this.open?this.owner.send(this.peer,{kind:'data',id:this.id,data}):false}
   close(){this.owner.send(this.peer,{kind:'close',id:this.id});this.drop()}
   drop(){if(!this.owner.links.has(this.id))return;this.owner.links.delete(this.id);this.open=false;this.emit('close')}
 }
 class RenderPeer extends Events{
   constructor(id){super();this.id=id;this.links=new Map();this.dead=false;this.open=false;this.matchId=null;this.openSocket()}
   openSocket(){
     if(this.dead||this.socket?.readyState===WebSocket.CONNECTING||this.socket?.readyState===WebSocket.OPEN)return;
     const url=new URL('/relay',window.AIRA_RENDER_URL);url.protocol=url.protocol==='https:'?'wss:':'ws:';
     const socket=this.socket=new WebSocket(url);
     socket.onopen=async()=>{
       try{const {data}=await window.airaDB.auth.getSession();if(!data.session)throw Error();if(socket!==this.socket||this.dead)return;
         socket.send(JSON.stringify({kind:'register',id:this.id,token:data.session.access_token,resume:this.matchId,rankCheck901:typeof profile!=='undefined'&&profile.items?.some(k=>/^hero:\d+$/.test(k)&&A.isRankHero901(+k.split(':')[1])),secretCheck:typeof profile!=='undefined'&&A.ownsSecretHero(profile)}));
       }catch{this.emit('error',{type:'network'});socket.close()}
     };
     socket.onmessage=e=>{if(socket===this.socket&&!this.dead)try{this.receive(JSON.parse(e.data))}catch(err){console.error('AIRA packet',err)}};
     socket.onerror=()=>{if(socket===this.socket&&!this.dead)this.emit('error',{type:'network'})};
     socket.onclose=()=>{if(socket!==this.socket)return;this.open=false;if(this.dead)return;for(const c of [...this.links.values()])c.drop();this.emit('disconnected')};
   }
   direct(p){
     if(!this.open||this.socket.readyState!==WebSocket.OPEN)return false;
     if(p.kind==='battleInput'&&this.socket.bufferedAmount>32768)return false;
     this.socket.send(JSON.stringify(p));return true;
   }
   send(to,p){return this.direct({...p,to})}
   connect(to){
     const id=crypto.randomUUID(),c=new Link(this,to,id);this.links.set(id,c);
     const hello=()=>this.send(to,{kind:'hello',id});hello();
     const t=setInterval(()=>{if(c.open||this.dead||!this.links.has(id))clearInterval(t);else hello()},800);
     setTimeout(()=>{clearInterval(t);if(!c.open&&this.links.has(id)){this.links.delete(id);c.emit('error',{type:'peer-unavailable'})}},18000);
     return c;
   }
   receive(p){
     if(this.dead)return;
     if(p.kind==='registered'){this.open=true;this.dedicated=p.dedicated===true;return this.emit('open',this.id)}
     if(p.kind==='error')return this.emit('error',{type:p.type});
     if(typeof p.kind==='string'&&p.kind.startsWith('battle'))return this.emit('battle',p);
     if(p.kind==='gone'){for(const c of [...this.links.values()])if(c.peer===p.from)c.drop();return}
     let c=this.links.get(p.id);
     if(p.kind==='hello'){
       if(!c){c=new Link(this,p.from,p.id);this.links.set(p.id,c);this.emit('connection',c);if(!this.links.has(p.id))return;c.open=true;c.emit('open')}
       if(c.peer===p.from)this.send(p.from,{kind:'accept',id:p.id});return;
     }
     if(!c||c.peer!==p.from)return;
     if(p.kind==='accept'&&!c.open){c.open=true;c.emit('open')}
     else if(p.kind==='data'&&c.open)c.emit('data',p.data);
     else if(p.kind==='close')c.drop();
   }
   reconnect(){this.openSocket()}
   destroy(){if(this.dead)return;this.direct({kind:'battleLeave'});this.dead=true;for(const c of [...this.links.values()])c.close();this.socket?.close()}
 }
 window.AiraRenderPeer=RenderPeer;
})();
