'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm'),{A}=require('../battle-engine').createEngine();
let time=A.ecosConfig.start+30000;const d={id:A.ecosConfig.id,stage:0},code='AIRA-ABC.DEF';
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
 U.ecosOpen=(_,id)=>A.ecosOpen(time,id);U.ecosValid=(d,m)=>A.ecosValid(d,m,time);U.ecosDesc=(p,_,id)=>A.ecosDesc(p,time,id);U.ecosStart=(p,_,id)=>A.ecosStart(p,time,id);U.ecosEligible=(p,c,_,id)=>A.ecosEligible(p,c,time,id);U.ecosTag=(s,d)=>A.ecosTag(s,d,time);U.save=(k,v)=>{saved[k]=JSON.parse(JSON.stringify(v))};
 const c=vm.createContext({A:U,profile,Date:{now:()=>time},window:{Peer,addEventListener(){}},mode:0,map:0,ranked:false,rules:{},topoMode:false,activeGame:null,online:false,room:null,queueRun:null,soloRankSpin:false,button:(k,t)=>'<button data-do="'+k+'">'+t+'</button>',icon:()=>'',art:()=>'',panel:(k,t,h)=>{c.html=h},toast:t=>{c.toastText=t},loadIsland(){},networkMenu(){},resetGame(){},closePanel(){},home(){},waiting(){const s=c.room;s.entered=true;c.marker=vm.runInContext("room.ecos?ecosPartyLabel(room):''",c)},showRankSpin(s,m,n,cb){if(s)s.spinning=false;cb?.()},setInterval(){},clearInterval(){},setTimeout(){},clearTimeout(){},makeCode:()=>code,topoToken:()=>id,readCup:()=>null,cleanName:s=>String(s||'').replace(/[^\w -]/g,'').slice(0,16)||'Jogador',safeMember:m=>({...m}),startPeerReal:null,performance:{now:()=>100},console});
 vm.runInContext(source('ecos.js').slice(source('ecos.js').indexOf('let selectedEcos702')).replace(/if\(typeof window!=='undefined'\)setInterval[\s\S]*$/,''),c);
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
for(const c of [th,tg]){
 vm.runInContext(source('party.js'),c);
 c.paused=false;
 c.arenaLab6812={setupTraining(s){s.labTraining=true}};
 c.startGame=(s,id)=>{c.activeGame=s;c.paused=false;c.localId=id};
 c.resetGame=()=>{if(c.activeGame?.privateSoloTrial)c.act('endPrivateTrial651()');c.activeGame=null};
 vm.runInContext(source('trial651.js'),c);
}
th.act('openRoom(true,"'+code+'")');flush();tg.act('openRoom(false,"'+code+'")');flush();
const hroom=th.room,groom=tg.room,hbefore=JSON.stringify(th.profile),gbefore=JSON.stringify(tg.profile);
const roster=hroom.members.map(m=>({id:m.id,hero:m.hero,name:m.name}));
const oldMode=hroom.mode,oldMap=hroom.map,oldRules=JSON.stringify(hroom.rules);
tg.act('sendPacket(room.uplink,{type:"ready"})');flush();assert(hroom.members.find(m=>m.key!==0).ready);
tg.act('playTrial651(0,0,map,undefined,undefined,false)');flush();assert(tg.activeGame?.practice&&tg.activeGame.privateSoloTrial);
assert.equal(tg.room,groom);assert(tg.online&&groom.privateTrial&&!groom.live);assert(!hroom.members.find(m=>m.key!==0).ready);
tg.act('sendPacket(room.uplink,{type:"practiceIdle"})');flush();assert(!hroom.members.find(m=>m.key!==0).ready,'duplicate idle must not toggle ready');
th.act('lobbyAction(room,0,"ready")');flush();assert(hroom.members[0].ready&&!th.game);
th.act('playTrial651(0,0,map,undefined,undefined,false)');flush();assert(th.activeGame?.practice&&th.activeGame.privateSoloTrial);
assert.equal(th.room,hroom);assert(!hroom.members[0].ready&&th.online&&hroom.privateTrial&&!hroom.live);
assert.equal(JSON.stringify(hroom.rules),oldRules);assert.equal(hroom.mode,oldMode);assert.equal(hroom.map,oldMap);
assert.deepEqual(hroom.members.map(m=>({id:m.id,hero:m.hero,name:m.name})),roster);
assert.equal(JSON.stringify(th.profile),hbefore);assert.equal(JSON.stringify(tg.profile),gbefore);
tg.paused=true;tg.act('playTrial651(1,0,map,8,1,true,true)');flush();assert.equal(tg.activeGame.players[0].hero,1);assert.equal(tg.activeGame.players[0].level,8);assert(tg.activeGame.players[0].evolved);assert(tg.activeGame.reactive701);
assert.equal(JSON.stringify(tg.profile),gbefore);assert.equal(hroom.members.find(m=>m.key!==0).hero,roster[1].hero);
tg.act('interruptPrivateTrial651(room)');assert.equal(tg.activeGame,null);assert.equal(tg.room,groom);assert(!groom.privateTrial);
th.act('resetGame()');assert.equal(th.activeGame,null);assert.equal(th.room,hroom);assert(!hroom.privateTrial);
assert(hroom.members.every(m=>!m.ready));assert(!th.game);
hroom.spinning=true;th.act('playTrial651(0,0,map,undefined,undefined,false)');assert(!th.activeGame);hroom.spinning=false;
tg.act('sendPacket(room.uplink,{type:"ready"})');flush();th.act('lobbyAction(room,0,"ready")');flush();
assert(th.game&&!th.game.practice&&!th.game.teamPractice);assert.equal(th.game.players.filter(p=>!p.bot).length,2);
console.log('Treino livre individual: dois peers reais simulados, retirada idempotente de pronto, troca de Xunk só local, sala/regras/perfil intactos, retorno ao lobby e início normal posterior.');

// Ascensão in an ordinary pre-existing friend lobby, with independent progress.
time=A.ascensao702.start+30000;peers.clear();
const ah=client('AIRA-JJJJJ.JJJJJ'),ag=client('AIRA-KKKKK.KKKKK');
for(const c of [ah,ag])vm.runInContext(source('party.js'),c);
ah.act('openRoom(true,"'+code+'")');flush();ag.act('openRoom(false,"'+code+'")');flush();
assert(ah.room.members[1].ecosOptions.some(q=>q.id===A.ascensao702.id));
ah.act('ecosAction("ascensao702")');ah.act('ecosAction("ecosStart")');ah.act('ecosAction("ecosSelectTeam")');flush();
assert.equal(ah.room.ecos.id,A.ascensao702.id);assert.equal(ag.room.ecos.id,A.ascensao702.id);assert.equal(ag.room.me,2);
assert(ah.marker.includes('Ascensão dos Xunks'));assert(!A.ecosState(ag.profile,A.ascensao702.id));
ag.profile.items.push('hero:1');ag.profile.hero=1;ag.act('sendPacket(room.uplink,{type:"member",member:A.member(profile)})');flush();
ag.act('ecosPartyCommit(room)');ag.act('sendPacket(room.uplink,{type:"ready"})');flush();ah.act('lobbyAction(room,0,"ready")');flush();
assert.equal(ah.game.ecos.id,A.ascensao702.id);assert.equal(ah.game.players.filter(p=>!p.bot).length,2);assert.equal(ah.game.players[0].team,ah.game.players[2].team);
for(const [u,i] of [[ah,0],[ag,2]]){assert(A.ecosBegin(u.profile,ah.game,ah.game.players[i],time));}
ah.game.winner=0;
for(const [u,i] of [[ah,0],[ag,2]]){assert.equal(A.ecosRecord(u.profile,ah.game,ah.game.players[i],time).wins,1);assert(!A.ecosState(u.profile));}
console.log('Ascensão: seleção de evento em equipe existente, duas contas aliadas, bots restantes e progresso independente.');

// Social invites use the inviter's current team first (ordinary room codes keep
// their prior fill order). Exercise the actual send/accept handlers and handshake.
peers.clear();
const ih=client('AIRA-HHHHH.IIIII'),codeGuest=client('AIRA-AAAAA.BBBBB'),a1=client('AIRA-BBBBB.CCCCC'),a2=client('AIRA-CCCCC.DDDDD'),a3=client('AIRA-DDDDD.EEEEE');
function inviteFriends(host,guests){
 const contacts=new Map(guests.map(g=>[g.profile.accountId,g]));
 host.socialAction=()=>false;
 host.send25=(pid,payload)=>{
   const g=contacts.get(pid);assert(g,'invite target');
   g.profile.socialInbox=[{...payload,from:host.profile.accountId,name:host.profile.name}];
 };
 vm.runInContext(social.slice(social.indexOf('const oldSocial25='),social.indexOf("window.addEventListener('pagehide'")),host);
 for(const g of guests){
   g.inbox25=()=>g.profile.socialInbox||[];
   g.profile.socialInbox=[];g.saveClub=()=>{};g.refreshFriends57=()=>{};g.el=()=>null;g.page='friends';g.parseCode=x=>x;
   vm.runInContext(social.slice(social.indexOf('function handleRequest57('),social.indexOf('const oldSocial25=')),g);
 }
 return g=>{
   host.act('socialAction("s25team","'+g.profile.accountId+'")');
   assert(host.room.invitedTeam702.has(g.profile.accountId));
   g.act('handleRequest57(0,true)');flush();assert(g.room?.entered);
   assert(!host.room.invitedTeam702.has(g.profile.accountId));
   assert(!g.profile.socialInbox.length);
 };
}
ih.act('openRoom(true,"'+code+'")');flush();
codeGuest.act('openRoom(false,"'+code+'")');flush();
assert.equal(codeGuest.room.me,1);
const sendInvite=inviteFriends(ih,[a1,a2,a3]);
a1.profile.items.push('hero:1');a1.profile.hero=1;sendInvite(a1);
assert.equal(a1.room.me,2,'the first explicitly invited friend is allied');
sendInvite(a2);assert.equal(a2.room.me,4,'the last own-side slot is preferred even when the hero conflicts');
a2.act('sendPacket(room.uplink,{type:"ready"})');flush();
assert(!ih.room.members.find(m=>m.id===4).ready,'duplicate heroes cannot mark ready');
a2.profile.items.push('hero:2');a2.profile.hero=2;
a2.act('sendPacket(room.uplink,{type:"member",member:A.member(profile)})');flush();
assert.equal(ih.room.members.find(m=>m.id===4).hero,2);
sendInvite(a3);assert.equal(a3.room.me,3,'the inviter side is full; opposing slot is permitted');
assert.equal(A.teamHeroConflicts(ih.room.mode,ih.room.members).length,1+1,'opponent duplicate still requires correction');
a3.profile.items.push('hero:3');a3.profile.hero=3;a3.act('sendPacket(room.uplink,{type:"member",member:A.member(profile)})');flush();
assert.equal(A.teamHeroConflicts(ih.room.mode,ih.room.members).length,0);
for(const g of [codeGuest,a1,a2,a3]){g.act('sendPacket(room.uplink,{type:"ready"})');flush()}
ih.act('lobbyAction(room,0,"ready")');flush();
assert(ih.game);assert.equal(ih.game.players.filter(p=>!p.bot).length,5);
assert.equal(ih.game.players[0].team,ih.game.players[2].team);assert.equal(ih.game.players[0].team,ih.game.players[4].team);
assert.notEqual(ih.game.players[0].team,ih.game.players[3].team);
assert.equal(A.teamHeroConflicts(ih.game.mode,ih.game.players).length,0);

// Survival duos have five teams: prefer the leader's actual switched team, not
// team zero simply because the leader created the lobby.
peers.clear();
const dh=client('AIRA-GGGGG.XXXXX'),da=client('AIRA-YYYYY.ZZZZZ'),db=client('AIRA-JJJJJ.KKKKK');
dh.mode=7;dh.act('openRoom(true,"'+code+'")');flush();
dh.act('lobbyAction(room,0,"swap",3)');flush();assert.equal(dh.room.me,3);
const duoInvite=inviteFriends(dh,[da,db]);
da.profile.items.push('hero:1');da.profile.hero=1;duoInvite(da);assert.equal(da.room.me,8);
duoInvite(db);assert.equal(db.room.me,0);
assert.equal(A.team(7,dh.room.me),A.team(7,da.room.me));
assert.notEqual(A.team(7,dh.room.me),A.team(7,db.room.me));
console.log('Convites: envio/aceite reais, aliados antes de rivais, equipe cheia, troca de cor do anfitrião e Xunks únicos na partida.');
