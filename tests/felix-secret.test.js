'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
const id=A.secretHeroId,owner=A.profile(),locked=A.profile();
assert.equal(id,36);assert.equal(A.heroes[35].retired,true);assert.equal(A.heroes[id].secret,true);
assert(!A.canSeeXunk(locked,id));assert(!A.canUseHero(locked,id));assert(!A.rosterHeroes(locked).some(h=>h.id===id));
assert(!A.looksAll.some(x=>x.id===id));assert(!A.offers.some(x=>A.isSecretItem(x[0])));assert(!A.botHero(id));
assert.equal(A.member(locked,id).hero,0);assert.equal(A.create(0,0,[{hero:id}]).players[0].hero,0);
locked.coins=100000;for(const key of ['hero:36','felix1:36','felix2:36','gear:36','gange:36','base:36']){
 assert.throws(()=>A.change(locked,'buy',key));assert.throws(()=>A.change(locked,'equip',key));assert.equal(A.give(locked,key),false);assert.throws(()=>A.casinoGrant(locked,key));
}
assert.throws(()=>A.change(locked,'select',id));
assert(A.grantFelix(owner));assert(!A.grantFelix(owner));assert(!A.ownsSecretHero(locked));
assert(A.canSeeXunk(owner,id));assert(A.canUseHero(owner,id));assert(A.collectionHeroes(owner).some(h=>h.id===id));assert(!A.rosterHeroes().some(h=>h.id===id));assert.equal(A.rosterHeroes(owner).length,36);
owner.coins=100000;A.change(owner,'select',id);
for(const skin of A.looks(id).slice(1)){
 A.change(owner,'buy',skin.key);A.change(owner,'equip',skin.key);assert(owner.items.includes(skin.key));assert.equal(owner.skins[id],skin.i);
 const s=A.create(0,0,[A.member(JSON.parse(JSON.stringify(owner)))]);assert.equal(s.players[0].hero,id);assert.equal(s.players[0].skin,skin.i);assert(!s.players.slice(1).some(p=>p.hero===id));
}
A.change(owner,'buy','gear:36');A.change(owner,'buy','gange:36');assert(A.member(owner).hasGear&&A.member(owner).gange);
for(let day=0;day<100;day++){assert(A.dailyLooks(day,owner).every(l=>l.id!==id));assert(A.casinoGroups(owner).every(g=>g.keys.every(k=>!A.isSecretItem(k))));}
for(let mode=0;mode<A.modes.length;mode++){const s=A.create(mode,0,[]);assert(s.players.every(p=>p.hero!==id));}
const make=(h=id)=>{const s=A.create(6,0,[h===id?A.member(owner):{hero:h},{hero:0},{hero:0},{hero:0},{hero:0},{hero:0}]);s.walls=[];s.bushes=[];s.loot67=[];s.players.forEach((p,i)=>Object.assign(p,{x:i===0?-5:i===1?0:i%2?22:-22,z:i<2?0:10+i,spawnShield:0,shield:0,rest:999}));Object.assign(s.players[1],{hp:50000,max:50000});return s};
const tick=(s,n)=>{for(let i=0;i<n;i++)A.step(s,[],1/60)};
{
 const s=make(),[p,v]=s.players;p.angle=0;
 A.fireBasic(s,p,{a:0,distance:5});assert(s.shots[0].felixComet);const before=v.hp;tick(s,20);assert.equal(Math.round(before-v.hp),980);assert(s.drops.some(d=>d.felixEcho));tick(s,45);assert.equal(Math.round(before-v.hp),1400);
 // Escape the delayed echo after a successful hit.
 p.cd=0;p.fix=3;A.fireBasic(s,p,{a:0,distance:5});tick(s,20);const hp=v.hp;v.z=5;tick(s,45);assert.equal(v.hp,hp);
}
{
 const s=make(),[p,v]=s.players;p.angle=0;p.gearReady65=s.t+2;
 A.fireBasic(s,p,{a:0,distance:5});assert.equal(s.shots[0].echoDamage,504);assert(Math.abs(s.shots[0].echoRadius-2.16)<.01);assert.equal(p.gearReady65,0);
 tick(s,70);assert.equal(50000-v.hp,1484);
}
{
 const s=make(),[p,v]=s.players;p.angle=0;A.felixCast(s,p,true,{distance:5},true);
 assert.equal(s.storms[0].left,4);assert(Math.abs(s.storms[0].r-4.32)<.01);const hp=v.hp;tick(s,195);assert.equal(Math.round(hp-v.hp),2910);assert.equal(s.storms.length,0);
}
{
 const s=make(34),[p,v]=s.players;p.shvLast={hero:id,skin:4};assert(A.shvCast(s,p,true,{},false));const q=s.clones[0];Object.assign(q,{x:-4,z:0,angle:0,cd:0});
 assert(A.shvCloneTick(s,q,1/60));assert(s.shots.some(b=>b.felixComet&&b.shvCloneId===q.id));tick(s,30);assert(s.drops.some(d=>d.felixEcho&&d.shvCloneId===q.id)||p.damage>0);
}
// Dedicated service gates secret character by server-verified socket, not the incoming member flag.
const {createBattleService}=require('../battle-service');
function game(verified){
 const code='AIRA-AAA.BBB',host={readyState:1,userId:'host',airaId:'ruelflav-v23-aira-aaa-bbb',secretEntitlement:verified},guest={readyState:1,userId:'guest',airaId:'aira-guest-foo',lobbyHost:host.airaId,lobbyMember:{hero:0},lobbyWatch:false};
 const peers=new Map([[host.airaId,host],[guest.airaId,guest]]),errors=[],b=createBattleService({peers,send:(ws,msg)=>{if(msg.kind==='battleError')errors.push(msg.message);return true},log:{warn(){}}});
 b.handle(host,{kind:'battleStart',code,mode:0,map:0,rules:{},roster:[{peer:host.airaId,slot:0},{peer:guest.airaId,slot:2}],member:{hero:id,secretEntitlement:true,skin:4}});
 assert(!errors.length,errors.join(';'));return [...b.matches.values()][0].game.players[0];
}
assert.equal(game(false).hero,0);assert.equal(game(true).hero,id);
console.log('Exclusividade, 4 compras/equipagens, bots, perfil, acesso dedicado mock, básico/Gange/acessório e SHV: OK');
