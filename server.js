'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {WebSocketServer,WebSocket}=require('ws');
const root=path.join(__dirname,'game'), peers=new Map();
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.ttf':'font/ttf','.txt':'text/plain; charset=utf-8'};
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/health'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({ok:true,peers:peers.size,version:'5.4.2-render-lagfix'}));}
 if(['/render-config.js','/game/render-config.js'].includes(url.pathname)){res.writeHead(200,{'Content-Type':'text/javascript','Cache-Control':'no-store'});return res.end('window.AIRA_RENDER_URL=location.origin;');}
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
 let file;try{file=path.resolve(root,'.'+decodeURIComponent(url.pathname.replace(/^\/game(?=\/|$)/,'')));}catch{res.writeHead(400);return res.end();}
 if(file===root||url.pathname.endsWith('/'))file=path.join(file,'index.html');
 if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
 if(file.endsWith(path.sep))file+='index.html';
 fs.stat(file,(err,st)=>{if(err||!st.isFile()){res.writeHead(404);return res.end('Não encontrado');}res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});if(req.method==='HEAD')return res.end();fs.createReadStream(file).pipe(res);});
});
const wss=new WebSocketServer({server,path:'/relay',maxPayload:1048576,perMessageDeflate:false});
const send=(ws,p)=>{
 if(ws?.readyState!==WebSocket.OPEN)return;
 // Deltas can safely be discarded under pressure: each is based on a full keyframe.
 if(p.kind==='data'&&typeof p.data==='string'&&p.data.startsWith('{"type":"stateDelta",')&&ws.bufferedAmount>65536)return;
 if(ws.bufferedAmount>1048576){ws.close(1013,'slow connection');return;}
 ws.send(JSON.stringify(p));
};
wss.on('connection',ws=>{
 let id=null,checking=false, count=0,windowStart=Date.now();ws.alive=true;ws.on('pong',()=>ws.alive=true);ws.on('error',()=>{});
 const timer=setTimeout(()=>{if(!id)ws.close(1008,'registration timeout');},12000);
 ws.on('message',async raw=>{let p;try{p=JSON.parse(raw)}catch{return;}
 if(Date.now()-windowStart>1000){windowStart=Date.now();count=0;}if(++count>150)return;
 if(!id){if(checking||p.kind!=='register'||typeof p.id!=='string'||! /^(ruelflav-v23-|aira-guest-)[a-zA-Z0-9-]{1,100}$/.test(p.id)||typeof p.token!=='string')return;checking=true;
 try{const r=await fetch('https://gcmzeaeaznnvjwjwirag.supabase.co/auth/v1/user',{headers:{apikey:'sb_publishable_9dVrvY6liN2d8B0rYI9Sfg_q6mpxW8O',Authorization:'Bearer '+p.token},signal:AbortSignal.timeout(8000)});if(!r.ok)throw Error();if(ws.readyState!==WebSocket.OPEN)return;if(peers.has(p.id)){send(ws,{kind:'error',type:'unavailable-id'});return ws.close();}id=p.id;peers.set(id,ws);clearTimeout(timer);send(ws,{kind:'registered'});}catch{send(ws,{kind:'error',type:'network'});ws.close();}return;}
 if(!['hello','accept','data','close'].includes(p.kind)||typeof p.to!=='string'||typeof p.id!=='string'||p.id.length>100)return;
 const target=peers.get(p.to);if(!target)return;
 send(target,{kind:p.kind,id:p.id,from:id,data:typeof p.data==='string'?p.data:undefined});
 });
 ws.on('close',()=>{clearTimeout(timer);if(id&&peers.get(id)===ws){peers.delete(id);for(const other of peers.values())send(other,{kind:'gone',from:id});}});
});
setInterval(()=>{for(const ws of wss.clients){if(!ws.alive){ws.terminate();continue;}ws.alive=false;ws.ping();}},25000).unref();
server.listen(Number(process.env.PORT)||3000,'0.0.0.0',()=>console.log('AIRA Render online'));
