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

for(const id of A.heroes.map(h=>h.id)){
 context.id=id;
 const stats=vm.runInContext(`(()=>{const sc=new T.Scene(),o=model(sc,id,0,true);
 o.ultraTop=ultraHeadTop686(o); const fx=createUltraHalo686(sc);
 const initial=o.a.scale.clone();poseUltraHalo686(fx,o,1,false);const before=fx.userData.sparks[0].position.clone();
 for(let i=0;i<100;i++)poseUltraHalo686(fx,o,1+i*.016,false);
 const stats={fixed:o.a.scale.equals(initial),sparkMoved:!before.equals(fx.userData.sparks[0].position),meshCount:fx.children.length,above:fx.position.y>o.head.getWorldPosition(new T.Vector3()).y,core:fx.userData.core.scale.x,finite:fx.position.toArray().every(Number.isFinite)};
 poseUltraHalo686(fx,o,3,true);stats.low=fx.userData.sparks.filter(x=>x.visible).length;return stats})()`,context);
 assert(stats.fixed&&stats.sparkMoved&&stats.above&&stats.finite);assert.equal(stats.meshCount,8);assert.equal(stats.low,3);assert(stats.core<.4);
}
assert(!fs.readFileSync(path.join(dir,'render.js'),'utf8').includes('p.ultra?1.18'));
console.log('Sobrecarga: '+A.heroes.length+' character rigs, stable size, orb above head, animated particles, fixed mesh count, quality setting.');
