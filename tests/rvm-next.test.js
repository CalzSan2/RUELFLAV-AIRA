'use strict';
const assert=require('node:assert/strict'),{A}=require('../battle-engine').createEngine();
function setup(mode,hero=0){
 const s=A.create(mode,0,[{hero}]);s.walls=[];s.bushes=[];s.boxes=[];s.cubes=[];
 s.players.forEach((p,i)=>Object.assign(p,{bot:false,x:30+i*2,z:30,shield:0,spawnShield:0,rest:99}));
 const p=s.players[0];Object.assign(p,{x:0,z:0,angle:0,fix:3});
 const q={id:1000001,x:3,z:0,hp:4500,max:4500,team:-1,box:true};s.boxes.push(q);
 return {s,p,q};
}
function step(s,n=1){for(let i=0;i<n;i++)A.step(s,[],1/60);}
{
 const {s,p,q}=setup(1);assert.equal(A.targets(s,p).includes(q),false);assert(A.damageTargets(s,p).includes(q));
 A.hit(s,q,p,0);A.hit(s,q,p,-200);assert.equal(q.hp,4500);
 A.hit(s,q,p,400);assert.equal(q.hp,4100);assert.equal(q.rvmHitAt,s.t);
 A.hit(s,q,p,5000);A.hit(s,q,p,5000);assert.equal(q.hp,0);assert.equal(s.cubes.length,1);assert.equal(p.cubes||0,0);
 p.x=q.x;p.z=q.z;step(s);assert.equal(p.cubes,1);assert.equal(s.cubes.length,0);
}
for(const mode of [7,8]){
 const {s,p,q}=setup(mode),team=s.players.filter(v=>v.team===p.team),rival=s.players.find(v=>v.team!==p.team);
 assert.equal(team.length,mode===7?2:3);
 const maxima=team.map(v=>v.max);
 A.hit(s,q,p,5000);A.hit(s,q,p,5000);assert.equal(s.cubes.length,0);assert.equal(s.rvmTeams[p.team],1);
 team.forEach((v,i)=>{assert.equal(v.cubes,1);assert.equal(v.max,maxima[i]+400)});assert.equal(rival.cubes||0,0);
 p.hp=0;A.rvmDrop(s,p);p.dead=3;assert.equal(s.cubes.length,0);assert.equal(p.cubes,0);
 p.dead=0;A.rvmRestore(s,p);p.hp=p.max;assert.equal(p.cubes,1);assert.equal(p.max,maxima[0]+400);
 for(const v of team){v.hp=0;A.rvmDrop(s,v);v.dead=3;}
 assert.equal(s.cubes.length,1);assert.equal(s.cubes[0].n,1);assert.equal(s.rvmTeams[p.team],0);
 rival.x=s.cubes[0].x;rival.z=s.cubes[0].z;step(s);
 const enemyTeam=s.players.filter(v=>v.team===rival.team);enemyTeam.forEach(v=>assert.equal(v.cubes,1));
 assert.equal(s.cubes.length,0);
}
{
 const {s,p,q}=setup(1,23);A.fireBasic(s,p,{a:0,distance:3});assert(q.hp<4500,'DC damage cone damages crate');
}
{
 const {s,p,q}=setup(1,28);A.sinalPulse(s,p,{r:5,damage:1000,color:'#ff0'});assert.equal(q.hp,3500,'Batuque super damages crate');
}
{
 const {s,p,q}=setup(1,0);A.fireBasic(s,p,{a:0,distance:3});step(s,45);assert(q.hp<4500,'projectile hits crate');
}
{
 const {s}=setup(7);assert(s.players.length);const generated=A.create(8,0,[{hero:0}]);assert(generated.boxes.length>0);assert(generated.boxes.every(b=>b.id>1000000&&b.hp===b.max));
}
{
 const {s,p,q}=setup(1,A.proteinId); A.proteinCast702(s,p,true,true);assert(q.hp<4500,'Protein wave damages neutral crate');assert.equal(q.x,3,'crate is stationary');
}
{
 const {s,p,q}=setup(1,6);s.ribbons=[{owner:p.id,id:1,boost:true,until:10,next:0,points:[{x:q.x,z:q.z}]}];A.tickRibbons(s);assert(q.hp<4500,'damage ribbon hits crate');assert(!Number.isNaN(q.slow));
}
console.log('RVM: solo loot, duo/trio bank, no double award, KO/revive/team wipe, projectile, direct cone, Super and unique box IDs OK.');
