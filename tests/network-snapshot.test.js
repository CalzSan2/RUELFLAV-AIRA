'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const codec=require('../game/js/net-snapshot.js');
const c=vm.createContext({console,Date,Math,localStorage:{getItem(){return null},setItem(){}},window:{},performance,crypto});
for(const f of ['characters','maps','events','player','enemies','league','legends','expansion','combat','missions','battlepass','shop','save']){
 vm.runInContext(fs.readFileSync(__dirname+'/../game/js/'+f+'.js','utf8'),c,{filename:f+'.js'});
}
for(const mode of [0,1,7,8,16,17]){
 const g=c.A.create(mode,mode===16?12:0,[],false);
 let base,fullBytes=0,wireBytes=0,frames=0;
 for(let i=0;i<120;i++){
   for(let n=0;n<3;n++)c.A.step(g,[],1/60);
   const next=codec.normalize(g),full={type:'state',frame:i+1,game:next,ack:{0:i}};
   const key=i%20===0;
   const packet=key?full:codec.delta(base,next,i+1,{0:i});
   if(key)base={frame:i+1,game:next};
   const decoded=codec.decode(base,JSON.parse(JSON.stringify(packet)));
   assert.deepEqual(decoded,next,'snapshot differs in mode '+mode);
   // Skip one delta; the next still decodes from the same keyframe.
   if(!key)assert.equal(codec.decode({frame:-99,game:next},packet),null);
   fullBytes+=Buffer.byteLength(JSON.stringify(full));
   wireBytes+=Buffer.byteLength(JSON.stringify(packet));frames++;
 }
 console.log('mode',mode,'frames',frames,'full',fullBytes,'delta',wireBytes,'saved',Math.round(100*(1-wireBytes/fullBytes))+'%');
}
const sample={players:[{id:0,x:1,dead:0,old:42}],wall:[],gone:true};
const next={players:[{id:0,x:2,dead:0}],wall:[],new:true};
const base={frame:1,game:sample},packet=codec.delta(base,next,2,{});
assert.deepEqual(codec.decode(base,packet),next);
assert.equal(sample.players[0].old,42);
console.log('Snapshot keyframes, independent updates and removed fields: OK');
