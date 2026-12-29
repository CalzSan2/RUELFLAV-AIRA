'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{A}=require('../battle-engine').createEngine(),codec=require('../game/js/net-snapshot.js');
const c=A.ecosConfig,now=c.start+1200;
assert.equal(c.end-c.start,7*86400000);assert(!A.ecosOpen(c.start-1));assert(A.ecosOpen(c.start));assert(A.ecosOpen(c.end-1));assert(!A.ecosOpen(c.end));
const profile=()=>({items:['hero:0'],gems:1000});
let grants=0;A.grantFelix=p=>{if(p.items.includes('hero:36'))return false;p.items.push('hero:36');grants++;return true;};
const make=(p,stage=A.ecosStage(A.ecosState(p)),tag=true)=>{const mode=c.modes[stage],s=A.create(mode,A.sinalArena(mode),[{hero:0}],false);if(tag)assert(A.ecosTag(s,{id:c.id,stage},now));return s};
function result(s,outcome){if(outcome===0){if(s.mode===2){s.score=[1,0];s.left=.01}else if(s.mode===19){s.reactor.x=20;s.left=.01}else{s.score[0]=A.modes[s.mode].goal}}
 else if(outcome===1){if(s.mode===2){s.score=[0,1];s.left=.01}else if(s.mode===19){s.reactor.x=-20;s.left=.01}else{s.score[1]=A.modes[s.mode].goal}}
 else{s.winner=-1;return}
 A.step(s,[{}],.02);assert.equal(s.winner,outcome,'actual engine result mode '+s.mode);
}
const p=profile();assert(A.ecosStart(p,now));assert(!A.ecosStart(p,now));assert.equal(p.gems,1000);
for(let i=0;i<12;i++){
 const stage=Math.floor(i/3);assert.equal(A.ecosDesc(p,now).stage,stage);
 const s=make(p);assert(A.ecosBegin(p,s,s.players[0],now));assert(A.ecosBegin(p,s,s.players[0],now),'rejoin not loss');result(s,0);
 const r=A.ecosRecord(p,s,s.players[0],now);assert.equal(r.wins,i+1);assert.equal(A.ecosRecord(p,s,s.players[0],now),null);
 assert.equal(p.items.includes('hero:36'),i===11);
}
assert.equal(grants,1);assert.equal(p.ecosEvent.status,'complete');assert(!A.ecosRetry(p,now));assert(!A.ecosAward(p));assert(p.items.includes('hero:36'));assert.equal(A.ecosDesc(p,c.end),null);
const q=profile();A.ecosStart(q,now);let s=make(q,0,false);s.winner=0;assert(!A.ecosBegin(q,s,s.players[0],now));assert.equal(A.ecosRecord(q,s,s.players[0],now),null);
s=make(q,1);assert(!A.ecosBegin(q,s,s.players[0],now),'wrong stage rejected');
s=make(q);assert(A.ecosBegin(q,s,s.players[0],now));result(s,-1);assert.equal(A.ecosRecord(q,s,s.players[0],now).losses,0);
for(let i=0;i<3;i++){s=make(q);assert(A.ecosBegin(q,s,s.players[0],now));result(s,1);assert.equal(A.ecosRecord(q,s,s.players[0],now).losses,i+1)}
assert.equal(q.ecosEvent.status,'eliminated');assert(!A.ecosBegin(q,make(q,0),s.players[0],now));q.gems=499;assert(!A.ecosRetry(q,now));q.gems=700;assert(A.ecosRetry(q,now));assert.equal(q.gems,200);assert.deepEqual(Array.from(q.ecosEvent.wins),[0,0,0,0]);assert.equal(q.ecosEvent.losses,0);assert(!A.ecosRetry(q,now));
s=make(q);assert(A.ecosBegin(q,s,s.players[0],now));const reloaded=JSON.parse(JSON.stringify(q));assert(A.ecosBegin(reloaded,s,s.players[0],now));assert(A.ecosAbandon(reloaded,now));assert.equal(reloaded.ecosEvent.losses,1);assert(!A.ecosAbandon(reloaded,now));assert(!A.ecosBegin(reloaded,s,s.players[0],now));
s=make(reloaded);assert(A.ecosBegin(reloaded,s,s.players[0],now));s.winner=0;assert.equal(A.ecosRecord(reloaded,s,s.players[0],c.end),null);assert.equal(A.ecosDesc(reloaded,c.end),null);assert(!A.ecosRetry(reloaded,c.end));
const d={id:c.id,stage:0};s=make(q);assert(A.ecosGameValid(s,d));assert(!A.ecosGameValid(s,null));assert(!A.ecosGameValid(s,{id:c.id,stage:1}));const snapshot=codec.normalize(s);assert(A.ecosGameValid(snapshot,d));assert(A.ecosSame(d,snapshot.ecos));assert(!A.ecosSame(d,null));
const normal=A.create(2,0,[],false);assert(A.ecosGameValid(normal,null));assert(!A.ecosGameValid(normal,d));assert(!A.ecosTag(normal,d,c.end));normal.practice=true;assert(!A.ecosTag(normal,d,now));
// Exercise the published event tile and solo entry with real engine and controlled clock.
const src=fs.readFileSync(require.resolve('../game/js/ecos.js'),'utf8'),ui=src.slice(src.indexOf('let selectedEcos702'));
let launched=null,saved=0,html='';const uiProfile=profile(),U=Object.create(A);U.ecosOpen=()=>true;U.ecosDesc=p=>A.ecosDesc(p,now);U.ecosState=A.ecosState;U.ecosStart=p=>A.ecosStart(p,now);U.ecosTag=(s,d)=>A.ecosTag(s,d,now);U.ecosAward=A.ecosAward;U.save=()=>saved++;U.member=()=>({hero:0});
const ctx=vm.createContext({A:U,profile:uiProfile,Date:{now:()=>now},button:(id,label)=>'<button>'+id+':'+label+'</button>',icon:()=>'',panel:(k,t,h)=>{html=h},toast:()=>{},modeGroup:'Eventos',modes(){},room:null,queueRun:null,activeGame:null,soloRankSpin:false,topoMode:false,ranked:false,mode:0,map:0,online:false,showRankSpin:(s,m,map,fn)=>fn(),startGame:s=>{launched=s}});
vm.runInContext(ui+'\nglobalThis.tile=ecosTile;globalThis.act=ecosAction;',ctx);assert(ctx.tile().includes('ECOS DO NÚCLEO'));ctx.act('ecosStart');assert(saved);assert(html.includes('0 / 12'));assert(!html.includes('Félix'));ctx.act('ecosSolo');assert(launched?.ecos);assert.equal(launched.mode,c.modes[0]);assert(A.ecosGameValid(launched,d));U.ecosOpen=()=>false;assert.equal(ctx.tile(),'');
console.log('Ecos: calendário 7d, quatro etapas reais/12 vitórias, grant único, perdas, retry/500, recarga, abandono, isolamento, snapshot e UI/solo OK.');
