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


for(const boost of [false,true])for(const [w,h] of [[1,7],[7,1],[1,2.8]]){
 const s=A.create(2,0,[{hero:27},{hero:28}],false),p=s.players[0];s.walls=[{id:200,x:0,z:0,w,h}];
 Object.assign(p,{x:-5,z:0,angle:0});
 A.sinalCast(s,p,27,true,{distance:8},boost);
 assert(s.sinalPassages.length===1);assert.equal(A.solid(s,0,0,.48),false);
 const passage=s.sinalPassages[0];assert.equal(passage.until,5);context.s=s;context.passage=passage;
 const walls=JSON.stringify(s.walls);
 const out=vm.runInContext(`(()=>{const sc=new T.Scene(),fx=createZipPass686(sc,s,passage),m=fx.userData.metrics;
 const count=fx.children.length;poseZipPass686(fx,passage,.03);const initial=fx.userData.rows[1].position.x;
 poseZipPass686(fx,passage,1);const full=fx.userData.rows[1].position.x,sliderHidden=!fx.userData.slider.visible;
 for(let i=0;i<100;i++)poseZipPass686(fx,passage,1+i*.02);
 poseZipPass686(fx,passage,4.8,true);return {initial,full,close:fx.userData.rows[1].position.x,sliderHidden,endSlider:fx.userData.slider.visible,stable:fx.children.length===count,low:fx.userData.sparks.filter(o=>o.visible).length,metrics:m}})()`,context);
 assert(out.full>out.initial&&out.close<out.full&&out.endSlider&&out.sliderHidden&&out.stable);assert.equal(out.low,4);
 assert.equal(out.metrics.gap,Math.min(boost?4:3,Math.max(w,h)));
 assert.equal(JSON.stringify(s.walls),walls);assert.equal(A.solid(s,0,0,.48),false);
 s.t=5.01;A.sinalTick(s,.01);assert(!s.sinalPassages.length);assert(A.solid(s,0,0,.48));
}
console.log('Abre Alas: animated opening, open track, closing, boosted gap, short wall, both axes, quality setting; unchanged 5-second collision.');
