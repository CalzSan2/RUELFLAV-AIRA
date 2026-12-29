'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),{A}=require('../battle-engine').createEngine();
const time=A.ecosConfig.start+30000,d={id:A.ecosConfig.id,stage:0},code='AIRA-ABC.DEF';
const source=name=>fs.readFileSync('game/js/'+name,'utf8');
const tasks=[],peers=new Map();
class Channel{
 constructor(peer){this.peer=peer;this.open=true;this.handlers={}}
 on(k,f){this.handlers[k]=f}
 send(raw){tasks.push(()=>this.other.handlers.data?.(raw));return true}
 close(){this.open=false;this.handlers.close?.();this.other.open=false;this.other.handlers.close?.()}
}
class Peer{
 constructor(id){this.id=id;this.handlers={};peers.set(id,this);tasks.push(()=>this.handlers.open?.())}
 on(k,f){this.handlers[k]=f}
 connect(id){const a=new Channel(id),b=new Channel(this.id);a.other=b;b.other=a;tasks.push(()=>{peers.get(id).handlers.connection(b);a.handlers.open?.();b.handlers.open?.()});return a}
 destroy(){peers.delete(this.id)}
}
function flush(){let n=0;while(tasks.length){assert(++n<500,'loop');tasks.shift()()}}
function client(id){
 const profile=A.profile();profile.accountId=id;profile.name=id.slice(5,10);const saved={},U=Object.create(A);
 U.ecosOpen=()=>A.ecosOpen(time);U.ecosValid=(d,m)=>A.ecosValid(d,m,time);U.ecosDesc=p=>A.ecosDesc(p,time);U.ecosStart=p=>A.ecosStart(p,time);U.ecosEligible=(p,c)=>A.ecosEligible(p,c,time);U.ecosTag=(s,d)=>A.ecosTag(s,d,time);U.save=(k,v)=>{saved[k]=JSON.parse(JSON.stringify(v))};
 const c=vm.createContext({A:U,profile,Date:{now:()=>time},window:{Peer,addEventListener(){}},mode:0,map:0,ranked:false,rules:{},topoMode:false,activeGame:null,online:false,room:null,queueRun:null,soloRankSpin:false,button:(k,t)=>'<button data-do="'+k+'">'+t+'</button>',icon:()=>'',art:()=>'',panel:(k,t,h)=>{c.html=h},toast:t=>{c.toastText=t},loadIsland(){},networkMenu(){},resetGame(){},closePanel(){},home(){},waiting(){const s=c.room;s.entered=true;c.marker=vm.runInContext("room.ecos?ecosPartyLabel(room):''",c)},showRankSpin(s,m,n,cb){if(s)s.spinning=false;cb?.()},setInterval(){},clearInterval(){},setTimeout(){},clearTimeout(){},makeCode:()=>code,topoToken:()=>id,readCup:()=>null,cleanName:s=>String(s||'').replace(/[^\w -]/g,'').slice(0,16)||'Jogador',safeMember:m=>({...m}),startPeerReal:null,performance:{now:()=>100},console});
 vm.runInContext(source('ecos.js').slice(source('ecos.js').indexOf('function ecosTile()')).replace(/if\(typeof window!=='undefined'\)setInterval[\s\S]*$/,''),c);
 vm.runInContext(source('p2p.js')+'\nstartPeer=(s,g)=>{s.live=true;globalThis.game=g;};',c);
 c.act=x=>vm.runInContext(x,c);return c;
}
const h=client('AIRA-AAAAA.AAAAA'),g=client('AIRA-BBBBB.BBBBB');
h.act('ecosAction("ecosStart")');assert(h.html.includes('Criar equipe'));h.act('ecosAction("ecosHost")');flush();assert.equal(h.marker,'Ecos do Núcleo • Etapa 1/4');
g.act('openRoom(false,"'+code+'")');flush();assert.equal(g.marker,h.marker);assert.equal(g.room.me,2);assert(!A.ecosState(g.profile),'free attempt not started just by joining');
g.act('ecosPartyCommit(room)');g.act('sendPacket(room.uplink,{type:"ready"})');flush();assert(!h.room.members[1].ready,'same Xunk blocked');
g.profile.items.push('hero:1');g.profile.hero=1;
g.act('sendPacket(room.uplink,{type:"member",member:A.member(profile)})');flush();
assert.equal(h.room.members[1].hero,1);assert(A.ecosState(g.profile));g.act('sendPacket(room.uplink,{type:"ready"})');flush();h.act('lobbyAction(room,0,"ready")');flush();assert(h.game.ecos);assert.equal(h.game.players[0].team,h.game.players[2].team);assert.equal(h.game.players[2].bot,false);
for(const [u,i] of [[h,0],[g,2]]){assert(A.ecosBegin(u.profile,h.game,h.game.players[i],time))}
h.game.winner=0;
for(const [u,i] of [[h,0],[g,2]]){assert.equal(A.ecosRecord(u.profile,h.game,h.game.players[i],time).wins,1);assert.equal(A.ecosRecord(u.profile,h.game,h.game.players[i],time),null)}
peers.clear();const h2=client('AIRA-CCCCC.CCCCC'),g2=client('AIRA-DDDDD.DDDDD');h2.act('openRoom(true,"'+code+'")');flush();g2.act('openRoom(false,"'+code+'")');flush();assert(!h2.room.ecos);assert.equal(g2.room.me,1);
h2.act('ecosAction("ecosStart")');h2.act('ecosAction("ecosSelectTeam")');flush();assert.equal(h2.marker,g2.marker);assert.equal(g2.room.me,2);assert(!g2.room.members.some(m=>m.ready));assert(!A.ecosState(g2.profile));
// Exercise the actual ordinary invite accept handler, not only the room protocol.
const invite=client('AIRA-FFFFF.FFFFF');
invite.inbox25=()=>invite.profile.socialInbox;
invite.profile.socialInbox=[{kind:'team',code,ecos:d}];
invite.saveClub=()=>{};invite.refreshFriends57=()=>{};invite.el=()=>null;invite.page='friends';
invite.parseCode=x=>x;
const social=source('social25.js');
vm.runInContext(social.slice(social.indexOf('function handleRequest57('),social.indexOf('const oldSocial25=')),invite);
invite.act('handleRequest57(0,true)');flush();assert.equal(invite.marker,h2.marker);assert.equal(invite.room.me,4);assert(!invite.profile.socialInbox.length);
const bad=client('AIRA-EEEEE.EEEEE');A.ecosStart(bad.profile,time);bad.profile.ecosEvent.wins=[3,0,0,0];bad.act('openRoom(false,"'+code+'")');flush();assert(bad.toastText.includes('incompatível'));assert.equal(h2.room.members.length,3);
vm.runInContext(source('party.js'),h2);const beforeExit=JSON.stringify(h2.profile.ecosEvent);
h2.room.members[1].ecosPending=true;h2.act('unselectEcosTeam()');assert(h2.room.ecos,'pending ally blocks deselection');
h2.room.members[1].ecosPending=false;h2.act('unselectEcosTeam()');flush();
assert(!h2.room.ecos&&!g2.room.ecos&&!invite.room.ecos);assert.equal(h2.room.members.length,3);
assert.equal(JSON.stringify(h2.profile.ecosEvent),beforeExit);assert(!A.ecosState(g2.profile));
console.log('Ecos: desmarcação explícita sem perder tentativa; bloqueio com partida pendente e sincronização dos três amigos.');
console.log('Ecos amigos: criar pela UI, código comum, mesma equipe, entrada grátis ao pronto, conversão de equipe casual, incompatibilidade, vitória única por aliado OK.');

peers.clear();
const th=client('AIRA-GGGGG.GGGGG'),tg=client('AIRA-HHHHH.HHHHH');
th.act('openRoom(true,"'+code+'")');flush();tg.act('openRoom(false,"'+code+'")');flush();
vm.runInContext(source('party.js'),th);
th.act('selectTeamPractice()');flush();
assert.equal(th.room.rules.teamPractice,true);assert.equal(tg.room.rules.teamPractice,true);
assert(!th.room.ecos);tg.act('sendPacket(room.uplink,{type:"ready"})');flush();th.act('lobbyAction(room,0,"ready")');flush();
assert(th.game.teamPractice);assert(!th.game.practice);assert(!th.game.ecos);assert.equal(th.game.players[0].bot,false);assert.equal(th.game.players[1].bot,false);
console.log('Treino em equipe: seleção no lobby, sincronização dos dois peers e início real sem modo solo.');
