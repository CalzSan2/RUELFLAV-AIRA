'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{A}=require('../battle-engine').createEngine(),snap=require('../game/js/net-snapshot.js'),T=require('../game/vendor/three.min.js');
const make=(mode,map=0,practice=false)=>A.create(mode,map,Array.from({length:15},(_,hero)=>({hero})),practice);
for(const m of [1,7,8,16]){
 const s=make(m);assert(A.gasInfo704(s).visible);assert.equal(A.gasInfo704(s).radius,s.radius);
 const r=s.radius;s.t=30;A.step(s,[],.02);assert(s.radius<r);
}
for(const m of [2,5,13,18,19,22,23,15,17]){
 const s=make(m);s.t=120;assert.equal(A.gasInfo704(s),null,'excluded mode '+m);
}
assert.equal(A.gasInfo704(make(3,0,true)),null);
for(const [m,start] of [[3,35],[20,95],[24,70]]){
 const s=make(m);s.t=start-5;assert(A.gasInfo704(s).warning);s.t=start+.01;const r=A.gasInfo704(s).radius;
 s.t=start+20;assert(A.gasInfo704(s).radius<r);
 const base={frame:1,game:snap.normalize(s)};s.t+=1;const game=snap.normalize(s), decoded=snap.decode(base,snap.delta(base,game,2,0));assert.equal(A.gasInfo704(decoded).radius,A.gasInfo704(game).radius);
}
const s=make(3);s.t=79;
for(const p of s.players){p.x=p.team?28:-28;p.z=0;p.bot=false;p.shield=0;p.spawnShield=0}
const hp=s.players[0].hp;A.step(s,[],.02);assert(s.players[0].hp<hp,'gas damages fighters without an owner');assert(s.score.every(n=>n===0));
s.t=85;A.step(s,[],.02);assert(s.winner!==null||s.breakTime>0,'round cannot stall indefinitely');
if(s.breakTime>0){A.step(s,[],3);assert(s.gasRoundAt>85);assert(!A.gasInfo704(s).visible)}
for(const m of [20,24]){
 const s=make(m);s.t=110;const p=s.players[0];p.dead=.001;p.bot=false;A.step(s,[],.02);
 const g=A.gasInfo704(s);assert(g.visible);assert(Math.hypot(p.x,p.z)<=g.radius,'safe respawn '+m);
}
const station=make(3,16);station.t=80;const q=A.gasSafeGoal704(station,{x:30,z:0});assert(q&&Math.abs(q.x)>=4.95&&!A.solid(station,q.x,q.z,.58));
const render=fs.readFileSync(require.resolve('../game/js/render.js'),'utf8');
const hud=fs.readFileSync(require.resolve('../game/js/hud.js'),'utf8');
const grad=()=>({addColorStop(){}});let images=0;
const c={createRadialGradient:grad,fillRect(){},save(){},restore(){},translate(){},scale(){},beginPath(){},arc(){},stroke(){},drawImage(){images++}};
const context=vm.createContext({T,A,settings:{quality:'Baixa'},tilt:.85,document:{createElement:()=>({getContext:()=>c})}});
vm.runInContext(render.slice(render.indexOf('let gasSmokeCanvas704;'))+'\nglobalThis.fog=safeFog704;'+hud.slice(hud.indexOf('function drawGasCanvas704'))+'\nglobalThis.draw=drawGasCanvas704;',context);
const scene=new T.Scene(),camera=new T.OrthographicCamera();
context.fog.create(scene,station);
assert.equal(scene.children.length,2,'two bounded draw objects');
context.fog.update(scene,station,camera);assert(scene.userData.gas704.ground.visible);assert.equal(scene.userData.gas704.mist.count,48);
context.draw(c,station,A.gasInfo704(station),x=>400+10*x,z=>300+10*z,10,800,600);assert(images>0&&images<=48);
context.fog.dispose(scene);assert.equal(scene.children.length,0);
for(const m of [2,22,23]){context.fog.create(scene,make(m));assert.equal(scene.children.length,0)}
console.log('Gas: three survival modes, Mata-Mata rounds, crown/duel timing, safe respawn, snapshots, bounded 3D/Canvas and sports exclusions OK.');
