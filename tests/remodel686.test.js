'use strict';
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const THREE=require('../game/vendor/three.min.js'),gradient={addColorStop(){}};
const ctx=new Proxy({createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,measureText:t=>({width:String(t).length*7}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)})},{get(o,k){return k in o?o[k]:()=>{};}});
const canvas={width:960,height:540,getContext:()=>ctx,addEventListener(){}};
let draws=0;
const context=vm.createContext({console,performance,atob,btoa,innerWidth:960,innerHeight:540,window:{THREE,addEventListener(){}},document:{createElement:()=>({...canvas}),addEventListener(){}},el:()=>canvas,room:null,myId:0,settings:{quality:'Alta',sfx:0},tone(){},clearInput(){},startGame(s,id){context.activeGame=s;context.myId=id},toast(){},profile:{name:'Teste'},activeGame:null,Math});
const dir=path.join(__dirname,'../game/js');
for(const n of ['characters','maps','events','player','enemies','league','legends','sinal','pulso-heroes','pulso-visual','expansion','combat','pulso-modes','missions','battlepass','shop','save','costumes','outfits','studio','render','heroico702','ascensao-art702','visuals','atelier','match61','cover66','penalty61'])vm.runInContext(fs.readFileSync(path.join(dir,n+'.js'),'utf8'),context,{filename:n+'.js'});
const A=context.A;
context.drawCall=(sc,cam)=>{assert.ok(sc.isScene&&cam.isPerspectiveCamera);sc.updateMatrixWorld(true);draws++};
vm.runInContext('renderer={shadowMap:{enabled:false},render:drawCall};',context);
let variants=0;
for(const id of [5,16,25,27,32,33]){
 const signatures=new Set(),looks=A.looks(id); console.log('hero',id,looks.map(v=>v.name).join(', '));
 for(const skin of looks.map(v=>v.i)){
  context.id=id;context.skin=skin;
  const stats=vm.runInContext(`(()=>{const sc=new T.Scene(),o=model(sc,id,skin,true),box=new T.Box3().setFromObject(o.a),parts=[];
    o.a.traverse(m=>{if(m.isMesh)parts.push([m.geometry.type,m.position.toArray(),m.scale.toArray(),m.rotation.toArray().slice(0,3)])})
    return {signature:JSON.stringify(parts),arms:o.arms.length,legs:o.legs.length,min:box.min.toArray(),max:box.max.toArray(),jaws:!!o.jaws,down:o.arms.every(x=>new T.Box3().setFromObject(x).getCenter(new T.Vector3()).y<x.getWorldPosition(new T.Vector3()).y)}})()`,context);
  assert.equal(stats.arms,2);assert.equal(stats.legs,2);assert.ok(stats.min.concat(stats.max).every(Number.isFinite));
  if(id===5||id===25||id===32||id===33)assert(stats.down,'arms should rest naturally down');
  if(id===16)assert(stats.jaws,'Dentão bite requires both articulated jaws');
  if(id===27)assert(stats.max[1]>2.9,'long rabbit ears');
  signatures.add(stats.signature);variants++;
  const s=A.create(2,0,[{hero:id,skin},{hero:16,skin:0}]);s.penaltyPractice=true;s.practice=true;A.startPenalties(s);context.s=s;context.myId=s.penalties.shooter;
  vm.runInContext('penalty61.reset(); penalty61.draw(s)',context);
  Object.assign(s.penalties,{phase:'flight',flight:.9,shot:{x:.4,y:.2},dive:{x:-.3,y:.2},delay:1.6});
  vm.runInContext('penalty61.draw(s)',context);
 }
 assert.equal(signatures.size,looks.length,'all existing skins need distinct geometry, not recolors');
}
vm.runInContext('penalty61.reset()',context);
assert.equal(draws,variants*2);
console.log('6.8.6: '+variants+' variants, distinct meshes, finite boxes, articulated arms/legs, rabbit ears, jaws and penalty draws verified.');
