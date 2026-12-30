'use strict';
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {WebSocketServer,WebSocket}=require('ws');
const root=path.join(__dirname,'game'), peers=new Map();
const {createBattleService}=require('./battle-service');
const rankCatalog=require('./battle-engine').createEngine().A;
const rankHeroIds=rankCatalog.heroes.filter(h=>rankCatalog.isRankHero901(h.id)).map(h=>h.id);
const mime={'.mp3':'audio/mpeg','.mp4':'video/mp4','.jpg':'image/jpeg','.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.webp':'image/webp','.ttf':'font/ttf','.txt':'text/plain; charset=utf-8'};
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/health'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({ok:true,peers:peers.size,version:require('./package.json').version+'-dedicated',activeMatches:battles.active(),maxMatches}));}
 if(['/render-config.js','/game/render-config.js'].includes(url.pathname)){res.writeHead(200,{'Content-Type':'text/javascript','Cache-Control':'no-store'});return res.end('window.AIRA_RENDER_URL=location.origin;window.AIRA_DEDICATED804=true;');}
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
 let file;try{file=path.resolve(root,'.'+decodeURIComponent(url.pathname.replace(/^\/game(?=\/|$)/,'')));}catch{res.writeHead(400);return res.end();}
 if(file===root||url.pathname.endsWith('/'))file=path.join(file,'index.html');
 if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
 if(file.endsWith(path.sep))file+='index.html';
 fs.stat(file,(err,st)=>{if(err||!st.isFile()){res.writeHead(404);return res.end('Não encontrado');}if(['.mp4','.mp3'].includes(path.extname(file))){
 const size=st.size,range=req.headers.range
 let start=0,end=size-1
 const headers={'Content-Type':mime[path.extname(file)],'Accept-Ranges':'bytes','X-Content-Type-Options':'nosniff'}
 if(range){
  const m=/^bytes=([0-9]*)-([0-9]*)$/.exec(range)
  if(m){start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]));if(m[1]&&m[2])end=Math.min(end,Number(m[2]))}
  if(!m||start>end){res.writeHead(416,{'Content-Range':'bytes */'+size});return res.end()}
  headers['Content-Range']='bytes '+start+'-'+end+'/'+size
 }
 headers['Content-Length']=end-start+1
 res.writeHead(range?206:200,headers)
 if(req.method==='HEAD')return res.end()
 const stream=fs.createReadStream(file,{start,end})
 res.on('close',()=>stream.destroy());stream.on('error',()=>res.destroy());return stream.pipe(res)
}
res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});if(req.method==='HEAD')return res.end();fs.createReadStream(file).pipe(res);});
});
const wss=new WebSocketServer({server,path:'/relay',maxPayload:1048576,perMessageDeflate:false});
const send=(ws,p)=>{
 if(ws?.readyState!==WebSocket.OPEN)return false;
 if(ws.bufferedAmount>1048576){ws.close(1013,'slow connection');return false;}
 try{ws.send(typeof p==='string'?p:JSON.stringify(p));return true;}catch{return false;}
};
const maxMatches=Math.max(1,Math.min(24,Number(process.env.AIRA_MAX_MATCHES)||2));
const battles=createBattleService({peers,send,maxMatches});
setInterval(()=>battles.tick(),1000/60).unref();
wss.on('connection',ws=>{
 let id=null,checking=false, count=0,windowStart=Date.now();ws.alive=true;ws.on('pong',()=>ws.alive=true);ws.on('error',()=>{});
 const timer=setTimeout(()=>{if(!id)ws.close(1008,'registration timeout');},12000);
 ws.on('message',async raw=>{
 if(raw.length>65536)return;
 let p;try{p=JSON.parse(raw)}catch{return;}
 if(!p||typeof p!=='object')return;
 if(Date.now()-windowStart>1000){windowStart=Date.now();count=0;}if(++count>150)return;
 if(!id){
   if(checking||p.kind!=='register'||typeof p.id!=='string'||!/^(ruelflav-p705r1-|aira-guest-)[a-zA-Z0-9-]{1,100}$/.test(p.id)||typeof p.token!=='string'||p.token.length>12000)return;
   checking=true;
   try{
     const response=await fetch('https://gcmzeaeaznnvjwjwirag.supabase.co/auth/v1/user',{headers:{apikey:'sb_publishable_9dVrvY6liN2d8B0rYI9Sfg_q6mpxW8O',Authorization:'Bearer '+p.token},signal:AbortSignal.timeout(8000)});
     if(!response.ok)throw Error();
     const user=await response.json();if(typeof user.id!=='string')throw Error();
     if(ws.readyState!==WebSocket.OPEN)return;
     const existing=peers.get(p.id);
     if(existing){
       if(existing.userId!==user.id||!p.resume||p.resume!==existing.battleId){send(ws,{kind:'error',type:'unavailable-id'});return ws.close();}
       battles.detach(existing);existing.close(1000,'reconnected');
     }
     // The existing authenticated user's own save is the source of truth
     // for event exclusivity; never trust a claimed hero flag from the client.
     // No profile read is needed for normal characters.
     ws.secretEntitlement=false;ws.rankedOwned901=[];
     if(p.secretCheck===true||p.rankCheck901===true){
       try{
         const u=new URL('https://gcmzeaeaznnvjwjwirag.supabase.co/rest/v1/aira_saves');
         u.searchParams.set('select','items:data->items');u.searchParams.set('user_id','eq.'+user.id);u.searchParams.set('slot','eq.profile');u.searchParams.set('limit','1');
         const saved=await fetch(u,{headers:{apikey:'sb_publishable_9dVrvY6liN2d8B0rYI9Sfg_q6mpxW8O',Authorization:'Bearer '+p.token},signal:AbortSignal.timeout(2500)});
         if(saved.ok){const rows=await saved.json();ws.secretEntitlement=Array.isArray(rows?.[0]?.items)&&rows[0].items.includes('hero:36');ws.rankedOwned901=Array.isArray(rows?.[0]?.items)?rankHeroIds.filter(id=>rows[0].items.includes('hero:'+id)):[];}
       }catch{} // fail closed for exclusive selection, allow regular login
     }
     if(ws.readyState!==WebSocket.OPEN)return;
     id=p.id;ws.airaId=id;ws.userId=user.id;
     peers.set(id,ws);clearTimeout(timer);send(ws,{kind:'registered',dedicated:true});
   }catch{send(ws,{kind:'error',type:'network'});ws.close();}
   return;
 }
 if(battles.handle(ws,p))return;
 if(!['hello','accept','data','close'].includes(p.kind)||typeof p.to!=='string'||typeof p.id!=='string'||p.id.length>100)return;
 const target=peers.get(p.to);if(!target)return;
 if(p.kind==='data'){
   if(typeof p.data!=='string'||p.data.length>40000)return;
   let d;try{d=JSON.parse(p.data)}catch{return;}
   // All battle states and input are delivered directly by the authoritative service.
   if(['state','stateDelta','input'].includes(d?.type))return;
   if(id.startsWith('aira-guest-')&&/^(ruelflav-p705r1-)/.test(p.to)){
     if(d?.type==='hello'&&d.member&&typeof d.member==='object'){
       ws.lobbyHost=p.to;ws.lobbyLink=p.id;ws.lobbyMember=d.member;ws.lobbyWatch=!!d.watch;
     }else if((d?.type==='member'||d?.type==='repick611')&&ws.lobbyHost===p.to&&ws.lobbyLink===p.id&&d.member&&typeof d.member==='object')ws.lobbyMember=d.member;
   }
 }
 if(p.kind==='close'){
   if(ws.lobbyHost===p.to&&ws.lobbyLink===p.id){delete ws.lobbyHost;delete ws.lobbyMember;}
   if(target.lobbyHost===id&&target.lobbyLink===p.id){delete target.lobbyHost;delete target.lobbyMember;}
 }
 send(target,{kind:p.kind,id:p.id,from:id,data:typeof p.data==='string'?p.data:undefined});
 });
 ws.on('close',()=>{
   clearTimeout(timer);battles.detach(ws);
   if(id&&peers.get(id)===ws){peers.delete(id);for(const other of peers.values())send(other,{kind:'gone',from:id});}
 });
});
setInterval(()=>{for(const ws of wss.clients){if(!ws.alive){ws.terminate();continue;}ws.alive=false;ws.ping();}},25000).unref();
server.listen(process.env.PORT===undefined?3000:Number(process.env.PORT),'0.0.0.0',()=>console.log('AIRA Render online'));
