'use strict';
const assert=require('node:assert/strict'), vm=require('node:vm'), fs=require('node:fs'), path=require('node:path');
const THREE=require('../game/vendor/three.min.js');
const gradient={addColorStop(){}};
const ctx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,measureText:t=>({width:String(t).length*7})},{get(o,k){return k in o?o[k]:()=>{};}});
const canvas={width:960,height:540,getContext:()=>ctx,addEventListener(){}};
let called=0;
const context=vm.createContext({console,performance,atob,btoa,innerWidth:960,innerHeight:540,window:{THREE,addEventListener(){}},document:{createElement:()=>({...canvas}),addEventListener(){}},el:()=>canvas,room:null,myId:0,settings:{quality:'Baixa',sfx:0},tone(){},clearInput(){},startGame(s,id){context.activeGame=s;context.myId=id},toast(){},profile:{name:'Teste'},activeGame:null,Math});
const dir=path.join(__dirname,'../game/js');
const code=name=>fs.readFileSync(path.join(dir,name+'.js'),'utf8');
for(const n of ['characters','maps','events','player','enemies','league','legends','sinal','pulso-heroes','pulso-visual','expansion','combat','pulso-modes','missions','battlepass','shop','save','costumes','outfits','studio','render','heroico702','ascensao-art702','visuals','atelier','match61','penalty61'])vm.runInContext(code(n),context,{filename:n+'.js'});
const A=context.A;
context.drawCall=(sc,cam)=>{assert.ok(sc.isScene&&cam.isPerspectiveCamera);sc.updateMatrixWorld(true);called++};
vm.runInContext('renderer={shadowMap:{enabled:false},render:drawCall};',context);
const active=A.create(2,0,[{hero:18,name:'Teste Jey'}]);active.penaltyPractice=true;active.practice=true;A.startPenalties(active);
context.s=active;
// Repeatedly rebuild scenes to exercise both goalie and shooter using the actual current rigs.
for(let hero=0;hero<A.heroes.length;hero++){
 const s=A.create(2,0,[{hero,secretEntitlement:hero===36,name:'Teste '+hero},{hero:(hero+1)%A.heroes.length,secretEntitlement:(hero+1)%A.heroes.length===36,name:'Goleiro'}]);
 s.penaltyPractice=true;s.practice=true;A.startPenalties(s);context.s=s;context.myId=s.penalties.shooter;
 vm.runInContext('penalty61.reset(); penalty61.draw(s)',context);
 for(const role of ['shooter','keeper']){
  context.myId=s.penalties[role];
  for(const phase of ['pick','flight','result']){
   Object.assign(s.penalties,{phase,flight:phase==='pick'?0:.9,shot:{x:.4,y:.2},dive:{x:-.3,y:.2},result:phase==='result'?'GOL!':'',delay:1.6});
   vm.runInContext('penalty61.draw(s)',context);
  }
 }
}
vm.runInContext('penalty61.reset()',context);
assert.equal(called,A.heroes.length*7);
console.log('Pênaltis: '+A.heroes.length+' Xunks reais, '+called+' desenhos, fases e papéis sem exceção JavaScript (Three.js; renderer simulado).');

for(let map=13;map<=15;map++){
 const s=A.create(2,map,[{hero:27},{hero:28}],true);context.s=s;
 const state=vm.runInContext('(()=>{const world=new T.Scene();A.sinalRender(s,world);const before=world.userData.sinal.root.children.length;A.sinalRender(s,world);return {before,after:world.userData.sinal.root.children.length}})()',context);
 assert.ok(state.before>0);assert.equal(state.before,state.after,'Map props should not grow per frame');
}
console.log('Três arenas: malhas 3D reais criadas sem crescimento a cada quadro.');

for(const id of [27,28,29,30,31]){
 const variants=[];for(let skin=0;skin<4;skin++){
  context.id=id;context.skin=skin;
  const stats=vm.runInContext('(()=>{const sc=new T.Scene(),o=model(sc,id,skin,true),bounds=new T.Box3().setFromObject(o.a);let n=0;o.a.traverse(m=>{if(m.isMesh)n++});return {n,min:bounds.min.toArray(),max:bounds.max.toArray(),legs:o.legs.length,arms:o.arms.length}})()',context);
  assert.equal(stats.legs,2);assert.equal(stats.arms,2);assert.ok(stats.min.concat(stats.max).every(Number.isFinite));variants.push(stats.n);
 }
 assert.ok(new Set(variants).size>=3,'Each cosmetic must include model/accessory changes, not just colors');
}
console.log('Visuais 6.8.2: vinte modelos renderizáveis, com articulações e geometrias distintas.');

for(const map of [16,17]){
 const s=A.create(19,map,[{hero:29},{hero:30},{hero:31}],false);context.s=s;
 const state=vm.runInContext('(()=>{const sc=new T.Scene();A.sinalRender(s,sc);const before=sc.userData.pulso.root.children.length;A.sinalRender(s,sc);return {before,after:sc.userData.pulso.root.children.length}})()',context);
 assert.ok(state.before>0);assert.equal(state.before,state.after,'Pulso props should not grow per frame')
}
console.log('Pulso: duas arenas e núcleo 3D sem crescimento de malhas por quadro.');

// Private regression: all five exclusive cosmetic rigs have real distinct
// geometry, finite dimensions and the same articulated limbs.
{
 const counts=[];
 for(let skin=0;skin<5;skin++){
  context.skin=skin;
  const stats=vm.runInContext('(()=>{const sc=new T.Scene(),o=model(sc,36,skin,true),bounds=new T.Box3().setFromObject(o.a);let n=0;o.a.traverse(m=>{if(m.isMesh)n++});return {n,min:bounds.min.toArray(),max:bounds.max.toArray(),arms:o.arms.length,legs:o.legs.length};})()',context);
  assert.equal(stats.arms,2);assert.equal(stats.legs,2);assert(stats.min.concat(stats.max).every(Number.isFinite));counts.push(stats.n);
 }
 assert.equal(new Set(counts).size,5);
}

// Coletor has four genuine articulated model variants, not just recolors.
{
 const counts=[];
 for(let skin=0;skin<4;skin++){
  context.skin=skin;
  const stats=vm.runInContext('(()=>{const sc=new T.Scene(),o=model(sc,37,skin,true),bounds=new T.Box3().setFromObject(o.a);let n=0;o.a.traverse(m=>{if(m.isMesh)n++});return {n,min:bounds.min.toArray(),max:bounds.max.toArray(),arms:o.arms.length,legs:o.legs.length};})()',context);
  assert.equal(stats.arms,2);assert.equal(stats.legs,2);assert(stats.min.concat(stats.max).every(Number.isFinite));counts.push(stats.n);
 }
 assert(new Set(counts).size>=3);
 console.log('Coletor: quatro modelos 3D articulados reais, '+counts.join('/')+' malhas.');
}
