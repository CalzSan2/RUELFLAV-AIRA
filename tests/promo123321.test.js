'use strict'
const assert=require('node:assert/strict'), vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const scripts=name=>fs.readFileSync(path.join(__dirname,'../game/js',name),'utf8');
const pause=()=>new Promise(resolve=>setImmediate(resolve));
function listenerContext(){
  const events={},hidden={accountGate:true,game:true,modal:true,intro:true,updateNotes:true},elements={home:{hidden:false,inert:false}};
  for(const [id,v] of Object.entries(hidden))elements[id]={hidden:v};
  let claims=0,homes=0,toasts=[],applied=true;
  const context={profile:{gems:80},activeGame:null,page:'',binding:false,room:null,
    el:id=>elements[id],Date,console,MutationObserver:class{observe(){}},home(){homes++},toast(t){toasts.push(t)},
    window:null,document:{hidden:false,activeElement:null,querySelector:()=>null,addEventListener(){}},airaCloud:{async claimLobbyPromo(k){assert.equal(k,'123321');claims++;return {applied}}},addEventListener(name,fn){events[name]=fn}
  };
  context.window=context;vm.runInNewContext(scripts('promo123321.js'),context);
  function press(s,opts={}){for(const key of s)events.keydown({key,preventDefault(){},stopImmediatePropagation(){},target:null,...opts})}
  return {context,elements,events,press,setApplied:v=>{applied=v},counts:()=>({claims,homes,toasts})}
}
async function testListener(){
  const b=listenerContext();
  b.press('123321');await pause();assert.equal(b.counts().claims,1);assert.match(b.counts().toasts[0],/4.000 Vandais/);
  b.setApplied(false);b.press('123321');await pause();assert.equal(b.counts().claims,2);assert.match(b.counts().toasts[1],/já resgatado/);
  for(const id of ['accountGate','game','modal','intro','updateNotes']){
    b.elements[id].hidden=false;b.press('123321');b.elements[id].hidden=true;
  }
  b.elements.home.inert=true;b.press('123321');b.elements.home.inert=false;
  b.context.activeGame={};b.press('123321');b.context.activeGame=null;
  b.context.page='chat';b.press('123321');b.context.page='';
  b.context.binding=true;b.press('123321');b.context.binding=false;
  b.context.room={live:true};b.press('123321');b.context.room=null;
  b.press('123321',{target:{closest:()=>true}});
  b.press('123321',{isComposing:true});b.press('123321',{altKey:true});b.press('123321',{repeat:true});
  b.press('12');b.events.pointerdown();b.press('3321');
  b.press('1233219',{target:{isContentEditable:true}});
  assert.equal(b.counts().claims,2);
  b.press('12');b.press('x');b.press('3321');
  assert.equal(b.counts().claims,2);
}
function accountContext({online=false}={}){
 const elements={};const data={};
 const elem=id=>elements[id]??={hidden:false,textContent:'',append(){}};
 const ownId='auth1',receipt='verified-server-id';
 let server={gems:80,wild701:0,items:['hero:0']},claimed=false,claims=0,lastError=null,failRPC=false;
 const copy=p=>JSON.parse(JSON.stringify(p));
 const db={
   auth:{async getSession(){return {data:{session:online?{user:{id:ownId,user_metadata:{}}}:null},error:null}},async signOut(){return {error:null}}},
   from(){return {
     select(){return {eq:async()=>({data:[{slot:'profile',data:copy(server)}],error:null})}},
     upsert(rows){return {select:async()=>{
       assert(rows.every(row=>row.user_id===ownId));
       if(claimed&&rows.some(row=>row.slot==='profile'&&row.data._airaPromo123321Receipt!==receipt)){
         lastError='stale';return {data:null,error:{code:'P0001',message:'AIRA_PROMO123321_STALE'}}
       }
       for(const row of rows)if(row.slot==='profile')server=copy(row.data);
       return {data:rows.map(r=>({slot:r.slot,data:copy(r.data)})),error:null}
     }}}
   }},
   async rpc(name,args){
     if(name==='aira_promo123321_claim_v1'){
       assert.equal(args.p_code,'123321');
       let applied=false;
       if(!claimed){claimed=true;applied=true;claims++;server.gems+=4000;server.wild701+=6;server._airaPromo123321Receipt=receipt}
       if(failRPC){failRPC=false;return {data:null,error:{message:'network'}}}
       return {data:{claimed:true,receipt,credited:true,applied},error:null}
     }
     if(name==='aira_promo123321_status_v1')return {data:{claimed,receipt,credited:true,applied:false},error:null};
     return {data:null,error:{code:'PGRST202'}}
   }
 };
 const c={console,window:null,location:{protocol:'file:',reload(){},href:'file:///game/index.html'},document:{getElementById:elem,head:{append(){}},body:{appendChild(){}}},
  localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>{data[k]=v}},navigator:{},addEventListener(){},setInterval(){},setTimeout,Date,
  airaScripts:[],supabase:{createClient:()=>db},academy60:{required:()=>true},profile:{gems:80,wild701:0,items:['hero:0']},confirm:()=>false,home(){},toast(){},
  el:elem,activeGame:null,alert(){}
 };
 c.window=c;
 vm.runInNewContext(scripts('accounts.js'),c);
 return {c,data,elem,server:()=>server,claimCount:()=>claims,getLastError:()=>lastError,failNext:()=>{failRPC=true}};
}
async function testLocal(){
 const a=accountContext();await a.elem('localPlay').onclick();const p=a.c.profile;
 assert.equal((await a.c.airaCloud.claimLobbyPromo('123321',p)).applied,true);
 assert.equal(p.gems,4080);assert.equal(p.wild701,6);
 assert.equal((await a.c.airaCloud.claimLobbyPromo('123321',p)).applied,false);
 assert.equal(JSON.parse(a.data['aira-profile']).gems,4080);
 const stale={gems:70,wild701:0};a.c.airaCloud.save('profile',stale);
 assert.equal(stale.gems,4070);assert.equal(stale.wild701,6);assert.equal(stale._airaPromo123321Local,true);
 assert.equal((await a.c.airaCloud.claimLobbyPromo('123321',stale)).applied,false);
 await assert.rejects(()=>a.c.airaCloud.claimLobbyPromo('123322',stale),/inválido/);
}
async function testCloud(){
 const a=accountContext({online:true});await pause();await pause();
 const p=a.c.profile,cloud=a.c.airaCloud;
 assert.equal(cloud.authenticated,true);assert.equal((await cloud.claimLobbyPromo('123321',p)).applied,true);
 assert.equal(p.gems,4080);assert.equal(p.wild701,6);assert.equal(a.server().gems,4080);
 assert.equal((await cloud.claimLobbyPromo('123321',p)).applied,false);assert.equal(a.claimCount(),1);assert.equal(p.gems,4080);
 cloud.save('profile',p);await pause();assert.equal(a.server().wild701,6);
 const stale={gems:75,wild701:0,items:['hero:0']};cloud.save('profile',stale);await pause();await pause();
 assert.equal(a.getLastError(),'stale');assert.equal(a.server().gems,4075);
 assert.equal(a.server().wild701,6);assert.equal(p.gems,4080);
 const b=accountContext({online:true});await pause();await pause();
 b.failNext();await assert.rejects(()=>b.c.airaCloud.claimLobbyPromo('123321',b.c.profile),/confirmar/);
 assert.equal(b.c.profile.gems,80);assert.equal(b.server().gems,4080);
 const res=await b.c.airaCloud.claimLobbyPromo('123321',b.c.profile);assert.equal(res.applied,false);assert.equal(b.c.profile.gems,4080);assert.equal(b.claimCount(),1);
}
async function main(){
 await testListener();await testLocal();await testCloud();
 console.log('PASS: lobby shortcut, input/menu/match gates, local persistence, cloud RPC once, stale save and lost-response recovery.');
}
main().catch(e=>{console.error(e);process.exitCode=1});
