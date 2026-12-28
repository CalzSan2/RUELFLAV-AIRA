'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{A}=require('../battle-engine').createEngine(),snap=require('../game/js/net-snapshot.js');
const T=require('../game/vendor/three.min.js');
const make=(mode=2,map=15)=>A.create(mode,map,Array.from({length:6},(_,hero)=>({hero})),false);
const s=make(),raw=JSON.stringify(s);
const arenaSource=fs.readFileSync(require.resolve('../game/js/arena21.js'),'utf8');
const followSource=arenaSource.slice(arenaSource.indexOf('function follow('),arenaSource.indexOf('function radar('));
for(const team of [0,1]){
 const camera=new T.OrthographicCamera(-20,20,30,-30,.1,250);
 camera.position.set(0,34,21);camera.lookAt(0,0,0);camera.updateMatrixWorld();
 const player=s.players.find(p=>p.team===team);
 const context=vm.createContext({A,camera,renderer:{},aerial671:true,innerWidth:960,innerHeight:540,floorScale:22,tilt:34/Math.hypot(34,21),viewCenter:{x:0,z:0}});
 vm.runInContext(followSource+'\nglobalThis.follow=follow;',context);context.follow(player,s);camera.updateMatrixWorld();
 const left=new T.Vector3(-33,0,0).project(camera),right=new T.Vector3(33,0,0).project(camera);
 assert(left.x<right.x);assert(Math.abs(left.y-right.y)<1e-6,'both goals remain side by side');
 const inputSource=fs.readFileSync(require.resolve('../game/js/main.js'),'utf8');
 const input=inputSource.slice(inputSource.indexOf('function input(){'),inputSource.indexOf('function clearInput(){'));
 const inputContext=vm.createContext({A,activeGame:s,myId:player.id,room:null,settings:{keys:{up:'W',down:'S',left:'A',right:'D',special:'Q',pass:'E',gear:'F',ultra:'R',mood:'T'},sensitivity:1},keys:new Set(['W','D']),pointer:{x:700,y:300,fire:false},innerWidth:960,innerHeight:540,viewCenter:{x:0,z:0},floorScale:22,tilt:34/Math.hypot(34,21),quickTap:false,dodgeTap:false,wakeTap:false,gearTap:false,ultraTap:false,passClick:false,selectedForm:0,clicked:false,cast:false,performance:{now:()=>0}});
 vm.runInContext(input+'\nglobalThis.input=input;',inputContext);const controls=inputContext.input();assert.equal(controls.x,1);assert.equal(controls.z,-1);
}
assert.equal(JSON.stringify(s),raw,'client view cannot mutate shared state');
const normalized=snap.normalize(s),base={frame:1,game:normalized};const changed=snap.normalize(s);changed.ball.x=6;const d=snap.delta(base,changed,2,1),decoded=snap.decode(base,d);assert.equal(decoded.ball.x,6);
for(const map of [0,1,2,3,4,5,6,7,8,13,14,15,16,17,18,19]){
 const f=make(2,map);assert.equal(f.players.length,6);
 for(const team of [0,1]){const roster=f.players.filter(p=>p.team===team);assert.equal(roster.length,3);assert(roster.every(p=>!A.solid(f,p.x,p.z,.48)),'spawn clear map '+map);}
 assert(!A.wallList(f).some(w=>w.footballCover),'no extra defensive walls');
 assert.equal(f.ball.owner,-1);
}
const pico=make(2,15);assert.deepEqual(Array.from(pico.players,p=>Math.round(p.x*1000)/1000),[-21.328,21.328,-21.328,21.328,-21.328,21.328]);assert.equal(A.wallList(pico).length,A.maps[15].blocks.length);
const other=make(22,20);assert(!A.wallList(other).some(w=>w.footballCover));
const ov=make(2,0);ov.left=.01;A.step(ov,[],.02);assert.equal(ov.footballPhase,'golden');assert.equal(ov.left,60);
const ui={overtimeSeen:false};assert(A.overtimeTransition(ui,ov));assert(!A.overtimeTransition(ui,ov));ov.left=.01;A.step(ov,[],.02);assert(ov.penalties);assert(!A.overtimeTransition({overtimeSeen:false},ov));
// Local finish presentation must never mutate the game state or invoke award/report twice.
const source=fs.readFileSync(require.resolve('../game/js/visuals.js'),'utf8'),part=source.slice(source.indexOf('const matchPresentation='),source.indexOf('function eclipseRig'));
const callbacks=[];const node=()=>({style:{},setAttribute(){},append(){},remove(){},animate(){}}),context=vm.createContext({A,room:null,paused:false,clearInput(){},document:{createElement:node,body:node()},matchMedia:()=>({matches:true}),setTimeout:fn=>(callbacks.push(fn),callbacks.length),clearTimeout(){}});
vm.runInContext(part+'\nglobalThis.presentation=matchPresentation;globalThis.finish=finishScene;',context);
const end=make(0,0);end.winner=0;const frozen=JSON.stringify(end);let reveals=0;context.finish(end,end.players[0],()=>reveals++);context.finish(end,end.players[0],()=>reveals++);assert.equal(callbacks.length,1);callbacks[0]();assert.equal(reveals,1);assert.equal(JSON.stringify(end),frozen);
console.log('Futebol lateral original por equipe, câmera ortográfica, input/snapshots, formação original sem paredes extras, prorrogação e vinheta única OK.');
