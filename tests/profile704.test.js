'use strict'
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const ctx=vm.createContext({A:{collectionHeroes:()=>[1,2],rosterHeroes:()=>[1,2,3,4]},esc25:s=>String(s),account(){},pages:{},document:{createElement(){return{}},head:{append(){}}}});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../game/js/profile704.js'),'utf8'),ctx);
assert.equal(ctx.account,ctx.pages.profile);
const {metrics,pct}=ctx.A.profileDesign704;
assert.equal(pct(3,4),75);assert.equal(pct(0,0),0);
const values=Array.from(metrics({trophies:54,all:{games:4,wins:3,kills:17}}),row=>row[1]);
assert.deepEqual(values,['54','4','3','17','75%','2 / 4']);
console.log('Perfil: estatísticas e navegação preservadas OK');
