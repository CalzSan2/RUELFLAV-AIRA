'use strict';
// Load the original shared AIRA game engine without DOM, rendering or client saves.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const files=['characters','maps','events','player','enemies','league','legends','sinal','pulso-heroes','trios','expansion','skinfx800','combat','pulso-modes','sports','footballDef804','arena-survival920','arena-combat920','arena-sports920','arena-pool920','rotation916','missions','ecos','luz611','evolution701','traits701','battlepass','void-data','mey-data','blob-data','margot-data','fum-data','origami-data','pixel-data','prisma-data','tremor-data','carretel-data','lacre-data','brito-data','shop','rank901','save','tournament907','void','mey','blob','margot','fum','origami','pixel','prisma','tremor','carretel','lacre','brito','bots-team920','bots-football920','crown920','territory920','footballHead920','autoaim920','match-football920'];
const dir=path.join(__dirname,'game','js');
const scripts=files.map(name=>new vm.Script(fs.readFileSync(path.join(dir,name+'.js'),'utf8'),{filename:name+'.js'}));
const workshop=new vm.Script(fs.readFileSync(path.join(dir,'workshop.js'),'utf8').split('\nloadIsland()')[0],{filename:'workshop-engine.js'});
function createEngine(){
 const context=vm.createContext({console,performance,atob,btoa});
 for(const script of scripts)script.runInContext(context);
 workshop.runInContext(context);
 return {A:context.A,installMap(code){context.arenaCode=code;vm.runInContext('installMap(arenaCode)',context);delete context.arenaCode;}};
}
module.exports={createEngine};
