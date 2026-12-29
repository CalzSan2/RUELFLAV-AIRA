'use strict'
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path')
const dir=path.join(__dirname,'../game/js'),menus=fs.readFileSync(path.join(dir,'menus.js'),'utf8')
let jobs=[],drawn=[],observer,listeners={},now=0
function makeCanvas(id){
 const attrs=new Set(['data-art','data-illustrated'])
 return {id,dataset:{art:String(id),skin:'0'},isConnected:true,
   getClientRects:()=>[{}],hasAttribute:key=>attrs.has(key),removeAttribute:key=>attrs.delete(key),closest:()=>false}
}
const document={hidden:false,querySelectorAll:()=>[],addEventListener(k,v){listeners[k]=v}}
const gallery610={cached:()=>false,draw(c){drawn.push(c.id);now+=20}},portraitCache=new Map()
let ctx=vm.createContext({document,gallery610,portraitCache,portraitKey702:()=>'',performance:{now:()=>now},IntersectionObserver:class{constructor(fn){this.fn=fn;observer=this}unobserve(){}disconnect(){}observe(){}},
 requestAnimationFrame(fn){jobs.push(fn);return jobs.length},console,turntable(){},portrait(){throw new Error('wrong renderer')}})
vm.runInContext(menus.slice(menus.indexOf('// Render visible cards incrementally'),menus.indexOf('function home(){')),ctx)
const cards=Array.from({length:8},(_,i)=>makeCanvas(i))
observer.fn(cards.map(target=>({isIntersecting:true,target})))
function frame(){let pending=jobs;jobs=[];pending.forEach(fn=>fn())}
assert.equal(drawn.length,0,'Menu must not build 3D portraits synchronously')
frame();assert.equal(drawn.length,0,'The initial paint is left free')
frame();assert.equal(drawn.length,1,'One cold render per frame')
cards[1].isConnected=false
observer.fn([{target:cards[2],isIntersecting:false}])
frame();assert.deepEqual(drawn,[0,3],'Removed and offscreen cards are skipped')
for(let i=0;i<8;i++)frame()
assert.deepEqual(drawn,[0,3,4,5,6,7],'No duplicate draws; visible queue drains')
document.hidden=true
const later=makeCanvas(9)
observer.fn([{target:later,isIntersecting:true}]);frame();assert.equal(drawn.includes(9),false)
document.hidden=false;listeners.visibilitychange();frame();frame()
assert.equal(drawn.at(-1),9,'Queue resumes after visibility change')
const THREE=require('../game/vendor/three.min.js'),render=fs.readFileSync(path.join(dir,'render.js'),'utf8')
ctx=vm.createContext({window:{THREE},console})
vm.runInContext(render,ctx)
assert.equal(vm.runInContext(`(()=>{
 const g=new T.Scene(),p=acquirePrimitive702(g,'orb','#f00',true)
 const first=p.material,geometry=p.geometry;
 g.remove(p);if(!recyclePrimitive702(p))return false;
 p.rotation.order='YXZ';p.rotation.x=2;p.visible=false;p.renderOrder=9;p.material=new T.MeshBasicMaterial({color:'#fff'});
 const q=acquirePrimitive702(g,'orb','#f00',true);
 return q===p&&q.rotation.order==='XYZ'&&q.rotation.x===0&&q.visible&&q.renderOrder===0&&q.material===first&&q.geometry===geometry&&primitiveCount702===0
})()`,ctx),true,'Simple effect objects reuse geometry/material and reset stale transforms')
assert.equal(vm.runInContext(`(()=>{
 const g=new T.Scene(),a=acquirePrimitive702(g,'orb','#f00',true);
 a.add(new T.Group());g.remove(a);if(recyclePrimitive702(a))return false;
 for(let i=0;i<45;i++){const q=acquirePrimitive702(g,'box','#'+i.toString(16).padStart(6,'0'),true);q.userData.owned88=true;g.remove(q);if(recyclePrimitive702(q))return false}
 return true
})()`,ctx),true,'Special meshes are never recycled')
assert.equal(vm.runInContext(`(()=>{
 const g=new T.Scene(),a=[];
 for(let i=0;i<40;i++)a.push(acquirePrimitive702(g,'orb','#fe0000',true));
 a.forEach(m=>{g.remove(m);recyclePrimitive702(m)});
 return primitiveCount702===24
})()`,ctx),true,'Pool is bounded per primitive type')
console.log('Protein performance: delayed cold portraits, one new render/frame, hidden-node cancellation, resume, safe and bounded primitive recycling OK')

assert.equal(vm.runInContext(`(()=>{
 const g=new T.Scene(),objects={};
 for(let i=0;i<7;i++){const o=objects[i]=acquirePrimitive702(g,'gem','#ff2200',true);o.position.x=i}
 const unique=objects.unique=acquirePrimitive702(g,'orb','#ffff00',true)
 const original=Object.values(objects),restore=preparePrimitiveBatches702(g,objects)
 const entry=[...primitiveBatches702.values()][0]
 if(!entry||entry.mesh.count!==7||entry.mesh.visible!==true||original.slice(0,7).some(o=>o.visible)||!unique.visible)return false
 const matrix=new T.Matrix4();entry.mesh.getMatrixAt(4,matrix);if(matrix.elements[12]!==4)return false
 restore()
 if(original.some(o=>!o.visible)||entry.mesh.visible)return false
 for(let i=0;i<121;i++)preparePrimitiveBatches702(g,{})()
 return primitiveBatches702.size===0
})()`,ctx),true,'Identical opaque primitives batch into a GPU draw; restore and expire safely')
console.log('Primitive instancing: same 7 transforms in one draw, originals restored, batch lifetime bounded')

const gallery=fs.readFileSync(path.join(dir,'colecao610.js'),'utf8')
const captures=gallery.match(/staticPortraitKeys702=new Set\('([^']+)'/)[1].split(' ')
assert.equal(captures.length,206)
assert([0,3,6].every(id=>captures.includes(id+'-0')&&captures.includes(id+'-1')))
for(const key of captures){
 assert(![36].includes(+key.split('-')[0]),'Exclusive model never bundled as a static portrait')
 const img=fs.readFileSync(path.join(dir,'../assets/retratos702',key+'.webp'))
 assert.equal(img.toString('ascii',0,4),'RIFF')
 assert.equal(img.toString('ascii',8,12),'WEBP')
}
console.log(captures.length+' WebP portraits validated; all updated ordinary models captured; exclusive/evolved Xunks render live')
