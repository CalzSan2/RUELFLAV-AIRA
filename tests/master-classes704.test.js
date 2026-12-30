'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{createEngine}=require('../battle-engine');
const {A}=createEngine(),p=A.profile();
const src=fs.readFileSync(require('node:path').join(__dirname,'../game/js/progression6812.js'),'utf8');
let panelResult; A.save=()=>{};
const noop=()=>{}, ctx={A,console,window:{},pages:{},profile:p,document:{querySelector:()=>null},button:(cmd,label)=>'<button data-do="'+cmd+'">'+label+'</button>',icon:name=>'<i>'+name+'</i>',xunkPortrait:()=>'<canvas></canvas>',panel:(key,title,html)=>panelResult={key,title,html},home:noop,toast:noop,clanPacket57:noop,recordMatch:noop,center:noop,account:noop,missions:noop,club:noop,training:noop,waiting:noop,click:noop};
vm.runInNewContext(src,ctx);
A.migrateMaster702(p);A.journeyState(p);p.hero=0;p.items.push('hero:1');
assert.deepEqual(Array.from(A.masterClassLevels704,c=>[c.rank,c.points,c.trophies]),Array.from({length:10},(_,i)=>[i+1,(i+1)*650,(i+1)*100]));
for(const [points,trophies,rank] of [[0,0,0],[649,99,0],[650,100,1],[1299,199,1],[1300,200,2],[6499,999,9],[6500,1000,10],[7800,1200,10]]) {
 p.training[0]={mastery:points,level:1};
 const before=JSON.stringify(p),m=A.masterClass704(p,0);
 assert.equal(m.trophies,trophies);assert.equal(m.rank,rank);assert.equal(JSON.stringify(p),before);
 assert.equal(m.next?.rank,rank<10?rank+1:undefined);
}
p.training[0].mastery=6500;p.training[1]={mastery:1300,level:1};
(async()=>{
 const before=JSON.stringify(p);
 await ctx.click('journeyMasterFor6812:1'); // stale or forged ID must not override lobby Xunk
 assert.equal(panelResult.key,'journeyMaster6812');
 assert.match(panelResult.html,/Classe 10 \/ 10/);
 assert.match(panelResult.html,/1\.000/);
 assert.match(panelResult.html,/6 patamares/);
 assert.equal((panelResult.html.match(/<li class="masterClassStep704 /g)||[]).length,10);
 assert.doesNotMatch(panelResult.html,/journeyHero6812|<select/);
 assert.equal(JSON.stringify(p),before);
 p.hero=1;await ctx.click('journeyMasterFor6812:0');
 assert.match(panelResult.html,/Classe 2 \/ 10/);
 p.hero=0;
 assert(!A.masterFinal702(p,0));p.training[0].mastery=6499;assert(!A.claimMaster6812(p,0,5));
 p.training[0].mastery=6500;assert(A.claimMaster6812(p,0,5));assert(A.masterFinal702(p,0));
 assert.equal(A.masterClass704(p,1).trophies,200);
 console.log('Classes, equivalência, progresso legado, entrada real do lobby, Xunk selecionado, ausência de seletor e prêmio final testados.');
})().catch(e=>{console.error(e);process.exit(1)});
