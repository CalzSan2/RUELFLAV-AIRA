'use strict'
const T=window.THREE, geometries={},materials={}
const damageRed671=new T.Color('#ff202b')
function group(parent,x=0,y=0,z=0){
 const o=new T.Group();parent.add(o);o.position.set(x,y,z);return o
}
function shape(g,k,c,x,y,z,w,h,d,flat=false){
 const key=c+flat
 const geo=geometries[k]??= k==='box'?new T.BoxGeometry():k==='orb'?new T.SphereGeometry(.5,16,12):k==='gem'?new T.OctahedronGeometry(.6):new T.CylinderGeometry(k==='cone'?0:.5,.5,1,k==='cone'?8:16)
 const mat=materials[key]??=flat?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.64})
 const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o
}
function ring(g,r,c,alpha=1,width=.075){
 const o=new T.Mesh(new T.RingGeometry(r-width,r,64),new T.MeshBasicMaterial({color:c,transparent:true,opacity:alpha,side:T.DoubleSide,depthWrite:false}))
 o.userData.ownedRenderRing=true;o.rotation.x=-Math.PI/2;o.position.y=.028;g.add(o);return o
}
// Transient effects share most buffers and materials. Only destroy per-object resources.
function disposeRenderMaterial918(m){for(const mat of Array.isArray(m)?m:[m])mat?.dispose();}
function disposeTransientRenderObject(root){
 root.traverse(o=>{
   if(o.userData.owned88)o.geometry.dispose()
   if(o.userData.ownedRenderRing){o.geometry.dispose();o.material.dispose()}
   disposeRenderMaterial918(o.userData.ghostMaterial)
   o.userData.damageMaterial?.dispose()
 })
}
function pencil(parent){
 const pen=group(parent)
 shape(pen,'cyl','#ffbc17',0,0,0,.31,1.25,.31)
 shape(pen,'cyl','#a3cbec',0,-.6,0,.35,.2,.35)
 shape(pen,'cyl','#ff4668',0,-.77,0,.305,.18,.305)
 shape(pen,'cone','#ffda99',0,.81,0,.31,.4,.31)
 shape(pen,'cone','#272342',0,.95,0,.14,.2,.14)
 return pen
}
// Bita's portrait (711): blue armored maintenance bot with gold helmet,
// red antenna, cyan display and central reactor. Original outfit variants
// continue using their exact stored models. Joint layout matches the arena.
function bitaPortrait711(parent){
 const a=group(parent),body=group(a),head=group(body,0,1.54,.015),legs=[];
 const dark='#17223d',blue='#2354a1',bright='#367bc4',gold='#ffba29',goldShadow='#b97a23',cyan='#28ddff',screen='#061a30';
 const O=(g,c,x,y,z,w,h=w,d=w,lit=false)=>shape(g,'orb',c,x,y,z,w,h,d,lit);
 const B=(g,c,x,y,z,w,h,d,lit=false)=>{const m=shape(g,'box',c,x,y,z,w,h,d,lit);if(typeof round61==='function')m.geometry=round61();return m;};
 const C=(g,c,x,y,z,w,h,d=w,lit=false)=>shape(g,'cyl',c,x,y,z,w,h,d,lit);
 // Compact chassis with a circular cyan reactor, thick gold shoulder rings.
 O(body,dark,0,.70,0,1.08,1.10,.88);O(body,blue,0,.86,.03,1.28,.95,.94);O(body,bright,0,.80,.38,.94,.66,.27);
 C(body,dark,0,.89,.49,.48,.17,.48).rotation.x=Math.PI/2;
 C(body,bright,0,.89,.58,.40,.12,.40).rotation.x=Math.PI/2;
 C(body,cyan,0,.89,.65,.30,.08,.30,true).rotation.x=Math.PI/2;
 O(body,'#dcffff',-.07,.96,.70,.10,.09,.035,true);
 B(body,dark,0,.44,0,.88,.23,.75);B(body,gold,0,.43,.42,.30,.125,.08);
 for(const side of [-1,1]){
  O(body,dark,side*.60,1.06,.015,.52,.53,.59);O(body,goldShadow,side*.65,1.06,.035,.50,.51,.56);O(body,gold,side*.67,1.11,.10,.44,.43,.51);O(body,bright,side*.69,.95,.20,.40,.33,.31);
  const leg=group(a,side*.31,.46,0);legs.push(leg);B(leg,dark,0,-.15,0,.38,.53,.42);O(leg,blue,0,-.29,.105,.56,.41,.65);B(leg,bright,0,-.35,.21,.55,.17,.55);B(leg,gold,0,-.30,.41,.35,.09,.11);
 }
 const freeArm=group(body,-.63,.93,.04);O(freeArm,blue,-.14,-.19,.045,.45,.55,.47);O(freeArm,bright,-.13,-.42,.15,.44,.37,.45);B(freeArm,gold,-.10,-.26,.28,.27,.10,.11);
 // Rounded rectangle helmet / glass display, side-mounted headphones.
 B(head,dark,0,.10,-.015,1.43,1.08,1.02);B(head,blue,0,.16,.025,1.38,1.01,1.00);
 O(head,goldShadow,0,.51,-.005,1.43,.49,1.03);O(head,gold,0,.60,.01,1.36,.44,.95);O(head,'#ffe070',-.20,.71,.15,.68,.16,.41);
 B(head,bright,0,.15,.475,1.22,.73,.23);B(head,dark,0,.15,.59,1.13,.65,.13);B(head,screen,0,.15,.655,1.04,.57,.08);
 for(let i=0;i<3;i++){const vent=B(head,'#ffcb45',-.38+i*.085,-.16,.69,.04,.085,.026,true);vent.rotation.z=-.13;}
 for(const side of [-1,1]){
  B(head,cyan,side*.235,.18,.712,.18,.29,.035,true);B(head,'#c4ffff',side*.235-.042,.25,.733,.06,.092,.021,true);
  C(head,dark,side*.705,.16,-.02,.52,.18,.52).rotation.z=Math.PI/2;
  C(head,gold,side*.79,.16,-.02,.43,.14,.43).rotation.z=Math.PI/2;
  C(head,bright,side*.88,.16,-.02,.31,.15,.31).rotation.z=Math.PI/2;
  C(head,cyan,side*.965,.16,-.02,.20,.045,.20,true).rotation.z=Math.PI/2;
 }
 let smileGeo=geometries.bitaSmile800;if(!smileGeo){smileGeo=new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(-.085,.016,0),new T.Vector3(0,-.025,.004),new T.Vector3(.085,.016,0)]),12,.014,6,false);geometries.bitaSmile800=smileGeo;}const smile=B(head,cyan,0,-.035,.721,1,1,1,true);smile.geometry=smileGeo;
 C(head,dark,.34,.81,-.105,.10,.49,.10).rotation.z=-.09;
 O(head,'#f73555',.36,1.075,-.10,.28,.27,.28);O(head,'#ff9d8f',.31,1.13,-.008,.105,.075,.045,true);
 // One heavy cannon with three actual barrels, gold lip and cyan chamber.
 const gun=group(body,.70,.84,.38);O(gun,dark,0,0,.11,.67,.65,.81);B(gun,blue,.015,0,.23,.70,.66,.63);B(gun,bright,.015,.055,.39,.75,.57,.45);
 C(gun,gold,.015,.01,.54,.64,.16,.64).rotation.x=Math.PI/2;
 C(gun,dark,.015,.01,.65,.53,.15,.53).rotation.x=Math.PI/2;
 for(const [x,y] of [[-.12,.09],[.12,.09],[0,-.12]]){
  C(gun,bright,x+.015,y,.74,.23,.26,.23).rotation.x=Math.PI/2;
  C(gun,dark,x+.015,y,.89,.16,.072,.16).rotation.x=Math.PI/2;
  C(gun,cyan,x+.015,y,.933,.105,.035,.105,true).rotation.x=Math.PI/2;
 }
 O(gun,cyan,-.34,.055,.34,.055,.23,.24,true);O(gun,bright,0,.29,.06,.43,.15,.41);
 return {a,body,head,legs,gun,bitaPortrait711:true};
}
function baseModel(parent,id,skin){
 if(id===A.fantomId)return fantomRig705(parent,skin,false);
 if(id===1&&!skin)return bitaPortrait711(parent);
 const a=group(parent),body=group(a),head=group(body,0,1.34,0),h=A.heroes[id]
 if(id===A.irisId)return irisRig611(a,body,head,skin);
 if(id===A.collectorId)return A.collectorRig(a,body,head,skin);
 if(id===A.secretHeroId)return A.felixRig(a,body,head,skin);
 if(id===A.tolId)return A.tolRig(a,body,head,skin);
 if(id===A.shvId)return A.shvRig(a,body,head,skin);
 if(id===32||id===33)return reefCrystalRig(a,body,head,id,skin);
 if(id===5)return zeniteRig686(a,body,head,skin);
 if(A.pulsoHero?.(id))return A.pulsoRig(a,body,head,id,skin);
 if(A.sinalHero?.(id))return A.sinalRig(a,body,head,id,skin);
 if(id>=27)return sortepRig(a,body,head,id,skin);
 if(id===4)return orbeRig(a,body,head,skin)
 if(id===26)return genteRig(a,body,head,skin);
 if(id===25)return valdeteRig686(a,body,head,skin);
 if(id===24)return cdRig(a,body,head,skin);
 if(id===23)return dcRig(a,body,head,skin);
 if(id===22)return collapseRig(a,body,head,skin);
 if(id>=20)return numeralRig(a,body,head,id,skin);
 if(id===19)return fosterRig(a,body,head,skin)
 if(id===18)return jeyRig(a,body,head,skin)
 if(id===17)return weyRig(a,body,head,skin)
 if(id===16)return dentaoRig(a,body,head,skin)
 if(id>=11)return champions(a,body,head,[],id,skin)
 const [fur,coat]=colorsFor(id,skin)
 const dark='#1c1c3e',boot='#543347',gold='#ffc02f',white='#fff5d8',blue='#19deff'
 const legs=[]
 if(id===10)return bird(a,body,head,legs,skin)
 if(id===9){
   const gun=group(body,.82,1,.37),frame=skin===1?'#425772':'#7c382a'
   head.position.y=1.47
   shape(head,'box',frame,0,-.15,0,1.45,1.92,.49)
   shape(head,'box',fur,0,-.15,.032,1.31,1.78,.53)
   for(const i of [-1,1]){
     shape(head,'box',frame,.252*i,-.745,.31,.407,.51,.045)
     shape(head,'box',fur,.252*i,-.74,.342,.315,.41,.047)
     shape(head,'orb',white,.24*i,.148,.335,.422,.472,.166)
     shape(head,'orb',dark,.21*i,.124,.407,.203,.309,.104)
     shape(head,'orb',white,.181*i,.186,.469,.072,.082,.024)
     shape(head,'box',frame,.235*i,.355,.414,.52,.118,.09).rotation.z=i*.25
     shape(body,'orb',coat,.849*i,1.077,0,.42,.69,.43)
     shape(body,'orb',white,.88*i,.86,.213,.42,.45,.45)
     const foot=group(a,.376*i,.45,0);legs.push(foot)
     shape(foot,'orb',coat,0,-.19,.08,.57,.54,.69)
     shape(foot,'box',dark,0,-.38,.08,.55,.128,.67)
     shape(head,'box','#c5e0eb',-.7,-.12+.53*i,0,.136,.307,.6)
   }
   shape(head,'orb',dark,0,-.109,.31,.41,.172,.076)
   shape(head,'box',white,0,-.079,.362,.25,.055,.08)
   shape(head,'orb',gold,.49,-.271,.438,.258,.26,.27)
   if(!skin){
    // Door shape remains rectangular, but sculpted gold keyhole at the top and
    // chamfered panel rails make the original portrait features legible.
    const plate=shape(head,'box','#d87b28',0,.57,.36,1.17,.32,.10);plate.geometry=round61();
    shape(head,'orb','#ffbe37',0,.63,.432,.35,.31,.105);shape(head,'orb','#4d2824',0,.666,.492,.12,.12,.055);
    const key=shape(head,'cone','#4d2824',0,.572,.49,.10,.15,.075);key.rotation.x=Math.PI;
    for(const side of [-1,1]){const strip=shape(head,'box','#ffd080',side*.61,-.16,.327,.075,1.58,.08);strip.geometry=round61();}
    const plateEdge=shape(gun,'box','#ffbd40',.21,.037,.15,.69,1.30,.16);plateEdge.geometry=round61();
   }
   shape(gun,'box','#0767b5',.21,.037,.155,.66,1.26,.153)
   shape(gun,'box',blue,.21,.037,.236,.545,1.137,.057)
   shape(gun,'box',white,.21,.34,.268,.39,.32,.033)
   shape(gun,'orb',gold,.392,-.02,.277,.14,.14,.15)
   outfit(id,skin,head,body,gun)
   return {a,body,gun,head,legs}
 }
 if(id===7||id===8){
   const gun=group(body,.57,.82,.4)
   const energy=heroicRig(id,skin,body,head,gun,legs,a)
   outfit(id,skin,head,body,gun)
   return {a,body,gun,head,legs,energy}
 }
 if(id===6){
   head.position.y=1.18
   shape(head,'cyl',fur,0,.26,0,1.14,1.42,1.14)
   if(skin<4)shape(head,'cone','#ffce8c',0,1.32,0,1.15,.74,1.15)
   if(skin<4)shape(head,'cone',dark,0,1.59,0,.42,.31,.42)
   shape(head,'cyl','#aac3e3',0,-.39,0,1.21,.29,1.21)
   shape(head,'cyl','#486184',0,-.42,0,1.23,.055,1.23)
   shape(head,'cyl','#ff506a',0,-.63,0,1.1,.25,1.1)
   shape(head,'orb',dark,0,.095,.565,.28,.145,.065)
   shape(head,'orb',white,0,.117,.59,.21,.07,.042)
   for(const i of [-1,1]){
     const leg=group(a,.31*i,.39,0);legs.push(leg)
     shape(leg,'orb',coat,0,-.18,.11,.54,.405,.74)
     shape(leg,'orb',white,0,-.308,.12,.53,.16,.68)
     shape(body,'orb',dark,.59*i,1.08,0,.27,.55,.27).rotation.z=.47*i
     shape(body,'orb',coat,.77*i,.93,.14,.48,.51,.53)
     shape(head,'orb',white,.216*i,.424,.5,.445,.575,.196)
     shape(head,'orb',dark,.193*i,.408,.59,.219,.36,.106)
     if(!skin&&!legacyAppearance802){shape(head,'orb','#8dcc53',.193*i,.408,.648,.16,.24,.055);shape(head,'orb',dark,.193*i,.415,.676,.092,.165,.038);shape(head,'orb','white',.193*i-.04,.49,.698,.066,.09,.04,true);}
     else shape(head,'orb','white',.193*i-.04,.47,.638,.066,.09,.04,true)
     shape(head,'box',dark,.241*i,.711,.515,.43,.098,.136).rotation.z=.29*i
     shape(head,'orb','#ff7846',.38*i,.159,.442,.135,.086,.1)
   }
   const gun=group(body,.79,1.11,.4)
   pencil(gun).rotation.z=-.32
   outfit(id,skin,head,body,gun)
 return {a,body,gun,head,legs}
 }
 shape(body,'orb',coat,0,.67,0,.92,.99,.73)
 shape(body,'cyl',id===0?'#ef2939':gold,0,1,0,.95,.21,.86)
 shape(head,id===1?'box':'orb',fur,0,.16,0,1.31,1.14,1.05)
 if(id===4||id===1)shape(head,id===1?'box':'orb',dark,0,.15,.37,1.15,.71,.48)
 if(id===5)for(let i=0;i<10;i++)shape(head,'orb',coat,.59*Math.cos(i*.628),.19+.59*Math.sin(i*.628),-.2,.56,.56,.6)
 for(let i of [-1,1]){
   const leg=group(a,.258*i,.48,0);legs.push(leg)
   shape(leg,'orb',dark,0,-.15,0,.32,.46,.34)
   shape(leg,'orb',boot,0,-.32,.09,.47,.37,.62)
   shape(leg,'cyl',gold,0,-.21,.04,.44,.075,.46)
   shape(body,'orb',coat,.48*i,.73,.08,.4,.52,.46)
   shape(body,'orb',boot,.5*i,.62,.26,.39,.38,.42)
   if(id===1){
     shape(head,'cyl',gold,.68*i,.15,0,.56,.18,.56).rotation.z=Math.PI/2
     shape(head,'box',blue,.234*i,.19,.626,.14,.32,.05,true)
   }else if(id===4){
     shape(head,'orb',blue,.22*i,.19,.58,.14,.29,.08,true)
     if(i===1&&(!skin||skin===1))shape(head,'cone',coat,0,.89,-.08,1.54,1.39,1.34).rotation.z=-.2
   }else{
     let ear=shape(head,id===2||id===5?'orb':'cone',id===3?gold:fur,.455*i,.66,0,.52,id===2?1.3:.8,.44)
     ear.rotation.z=-i*.32
     shape(head,'orb',white,.25*i,-.026,.339,.67,.41,.42)
     shape(head,'orb',dark,.245*i,.209,.48,.175,.29,.107)
     shape(head,'orb','#ffffff',.236*i,.28,.53,.069,.069,.044,true)
     shape(head,'box',dark,.25*i,.356,.473,.29,.062,.06).rotation.z=.31*i
     if(id===0){
       shape(head,'orb',boot,.267*i,.58,.278,.592,.57,.39)
       shape(head,'orb',gold,.267*i,.59,.332,.542,.522,.39)
       shape(head,'orb',blue,.267*i,.59,.372,.44,.426,.39)
     }
   }
 }
 if(![1,4].includes(id))shape(head,'orb',dark,0,.055,.562,.2,.132,.13)
 if(id===0){
   shape(body,'orb',fur,-.2,.68,-.6,.57,.63,1.12).rotation.x=.46
   shape(body,'cone',white,-.2,.96,-1.09,.51,.72,.54).rotation.x=-1.1
 }
 if(id===1)shape(head,'orb',gold,0,.86,0,.29,.29,.29)
 if(id===5)shape(head,'cyl',gold,0,.77,0,.54,.35,.54)
 const gun=group(body,.48,.81,.38)
 signature(id,skin,head,body,gun,fur,coat)
 outfit(id,skin,head,body,gun)
 if(id===3&&!skin){
  // Cute rounded claw digits anchored to the original hand/boot joints.
  for(const side of [-1,1]){
   const paw=group(body,side*.49,.61,.33);
   shape(paw,'orb','#ed573a',side*.019,0,.08,.42,.35,.39);
   for(let j=0;j<3;j++){
    const px=(j-1)*.115;
    shape(paw,'orb','#f97b45',px,-.07,.226,.145,.18,.18).rotation.z=-px*1.7;
    shape(paw,'orb','#ffdf91',px,-.095,.296,.092,.114,.145).rotation.x=-.27;
   }
   const leg=legs[side===-1?0:1];
   if(leg)for(let j=0;j<3;j++){
    const px=(j-1)*.116;
    shape(leg,'orb','#f17a42',px,-.337,.32,.157,.15,.21);
    shape(leg,'orb','#ffdf9b',px,-.355,.403,.094,.081,.143);
   }
   // A few actual round scales along the cheeks rather than jagged points.
   for(let j=0;j<3;j++)shape(head,'orb',j===0?'#ffca69':'#e0643d',side*(.46+j*.058),-.055-j*.062,.43-j*.028,.13,.09,.08);
  }
 }
 if(id===0&&!skin){
  // Preserve the classic Finn rig and face while tightening the illustrated
  // pilot silhouette: layered swept cheek fur and solid brass pilot fittings.
  for(const side of [-1,1]){
   for(let j=0;j<3;j++){
    const m=shape(head,'orb',j===2?'#fff0d4':'#ff9a38',side*(.55+j*.057),.08-j*.09,.17-j*.015,.39,.18,.23);m.rotation.z=side*(.20+j*.17);
   }
   shape(head,'orb','#a85d2a',side*.63,.55,.07,.23,.31,.25);
   shape(head,'orb','#ffcc55',side*.68,.57,.13,.16,.22,.18);
  }
  shape(gun,'cyl','#285fb6',0,0,.28,.56,.72,.56).rotation.x=Math.PI/2;
  shape(gun,'cyl','#ffbd36',0,0,.60,.61,.14,.61).rotation.x=Math.PI/2;
  shape(gun,'cyl','#19304d',0,0,.70,.48,.13,.48).rotation.x=Math.PI/2;
  shape(gun,'cyl','#36e9ff',0,0,.78,.34,.04,.34,true).rotation.x=Math.PI/2;
 }
 return {a,body,gun,head,legs}
}
function scene3(){
 const scene=new T.Scene(),sun=new T.DirectionalLight(0xfff2dc,2.04)
 sun.position.set(-4.6,8,4.4)
 const bounce=new T.DirectionalLight(0xaacfef,.42)
 bounce.position.set(3,4,-5);scene.add(bounce)
 scene.add(sun,new T.HemisphereLight(0xfff9f5,0x96a5ce,.98))
 return scene
}
let portraitRenderer
const portraitCache=new Map()
const portraitKey702=(id,skin,evolved)=>[id,skin||0,!!evolved,typeof settings!=='undefined'?settings.visualXunk||'':''].join('/')
function portrait(canvas,id,skin,evolved=canvas?.hasAttribute('data-evo701')){
 if(!canvas)return
 try{
   const cacheKey=portraitKey702(id,skin,evolved)
   canvas.width=canvas.height=512
   if(portraitCache.has(cacheKey)){const hit=portraitCache.get(cacheKey);canvas.getContext('2d').drawImage(hit,0,0);portraitCache.delete(cacheKey);portraitCache.set(cacheKey,hit);return}
   portraitRenderer??=new T.WebGLRenderer({alpha:true,antialias:true})
   const r=portraitRenderer,sc=scene3(),cam=new T.OrthographicCamera(-1.68,1.68,1.68,-1.68,.1,80)
   r.setSize(512,512,false);cam.position.set(-3,3,9);cam.lookAt(0,1.32,0)
   if(skin>=4||id===10||id>=17){cam.zoom=id>=27?1.04:skin===8?.75:id===10&&skin===6||id>=17?.79:.89;cam.updateProjectionMatrix()}
   frameHero60(model(sc,id,skin,false,evolved),sc,cam);r.render(sc,cam)
   canvas.getContext('2d').drawImage(r.domElement,0,0)
   const copy=document.createElement('canvas');copy.width=copy.height=512;copy.getContext('2d').drawImage(canvas,0,0);if(portraitCache.size>=64)portraitCache.delete(portraitCache.keys().next().value);portraitCache.set(cacheKey,copy)
   sc.traverse(o=>{o.skeleton?.dispose();if(o.userData.owned88)o.geometry?.dispose();if(o.geometry?.type==='RingGeometry'){o.geometry.dispose();o.material.dispose()}})
 }catch{canvas.replaceWith(document.createTextNode(A.heroes[id].name))}
}
// Recycle only our unowned, childless primitive meshes. Special models and
// per-object geometry/materials still follow the ordinary disposal path.
const primitivePool702=new Map(),primitiveMeta702=new WeakMap()
let primitiveCount702=0
function acquirePrimitive702(g,k,c,flat){
 const key=k+'/'+c+'/'+flat,bucket=primitivePool702.get(key)
 let o=bucket?.pop()
 if(o){
   primitiveCount702--;if(!bucket.length)primitivePool702.delete(key)
   o.rotation.order='XYZ';o.rotation.set(0,0,0);o.visible=true;o.renderOrder=0
   o.material=primitiveMeta702.get(o).material;g.add(o)
 }else{
   o=shape(g,k,c,0,0,0,1,1,1,flat)
   primitiveMeta702.set(o,{key,geometry:o.geometry,material:o.material})
 }
 return o
}
function recyclePrimitive702(o){
 const meta=primitiveMeta702.get(o)
 if(!meta||o.geometry!==meta.geometry||o.children.length||Object.keys(o.userData).length||primitiveCount702>=384)return false
 const bucket=primitivePool702.get(meta.key)||[]
 if(bucket.length>=24)return false
 bucket.push(o);primitivePool702.set(meta.key,bucket);primitiveCount702++
 return true
}
// Flat, opaque effects with identical geometry/material can share a GPU draw.
// Transparent, custom, child-bearing and per-object effects remain unchanged.
const primitiveBatches702=new Map()
let batchFrame702=0
function clearPrimitiveBatches702(g){
 for(const {mesh} of primitiveBatches702.values()){g?.remove(mesh);mesh.dispose()}
 primitiveBatches702.clear();batchFrame702=0
}
function preparePrimitiveBatches702(g,items){
 batchFrame702++
 const eligible=new Map(),hidden=[]
 for(const o of Object.values(items)){
   const meta=primitiveMeta702.get(o)
   if(!meta||!o.visible||o.parent!==g||o.children.length||o.geometry!==meta.geometry||o.material!==meta.material||!o.material.isMeshBasicMaterial||o.material.transparent||o.renderOrder!==0||Object.keys(o.userData).length)continue
   let list=eligible.get(meta.key)
   if(!list)eligible.set(meta.key,list=[])
   list.push(o)
 }
 for(const {mesh} of primitiveBatches702.values())mesh.visible=false
 for(const [key,list] of eligible){
   if(list.length<4)continue
   let entry=primitiveBatches702.get(key)
   if(!entry||entry.max<list.length){
     if(entry){g.remove(entry.mesh);entry.mesh.dispose()}
     const max=2**Math.ceil(Math.log2(list.length)),sample=list[0]
     const mesh=new T.InstancedMesh(sample.geometry,sample.material,max)
     mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.frustumCulled=false;g.add(mesh)
     entry={mesh,max,last:batchFrame702};primitiveBatches702.set(key,entry)
   }
   const {mesh}=entry;entry.last=batchFrame702;mesh.visible=true;mesh.count=list.length
   list.forEach((o,i)=>{o.updateMatrix();mesh.setMatrixAt(i,o.matrix);o.visible=false;hidden.push(o)})
   mesh.instanceMatrix.needsUpdate=true
 }
 // No unbounded growth if many colours or powers appeared during a long match.
 for(const [key,entry] of primitiveBatches702)if(batchFrame702-entry.last>120){
   g.remove(entry.mesh);entry.mesh.dispose();primitiveBatches702.delete(key)
 }
 return ()=>{
   for(const o of hidden)o.visible=true
   // Hidden outside the actual render pass, including camera/pose inspection.
   for(const {mesh} of primitiveBatches702.values())mesh.visible=false
 }
}
// Presentation only: fade the last visible pose as the character slips into
// foliage. No live hidden coordinates, HP, name, shadow or marker are exposed.
function restoreBush911(o){
 const f=o.bushFade911;if(!f)return;
 for(const row of f.rows){row.m.material=row.material;row.m.visible=row.visible;}
 for(const m of f.materials.values())m.dispose();
 o.bushFade911=null;
}
function bushPresentation911(sc,o,p,visible,hiddenByBush,now){
 if(visible){
   restoreBush911(o);if(o.a.parent!==sc)sc.add(o.a);
   o.bushHidden911=false;o.bushLast911={vx:p.vx||0,vz:p.vz||0};
   return false;
 }
 if(!hiddenByBush){
   restoreBush911(o);if(o.a.parent!==sc)sc.add(o.a);o.a.visible=false;
   o.bushHidden911=false;o.bushLast911=null;return false;
 }
 if(!o.bushHidden911&&o.bushLast911&&o.a.parent===sc){
   const f={at:now,pos:o.a.position.clone(),vx:o.bushLast911.vx,vz:o.bushLast911.vz,rows:[],materials:new Map()};
   o.a.traverse(m=>{
     if(!m.isMesh||!m.material)return;
     f.rows.push({m,material:m.material,visible:m.visible});
     if(m.userData.toonOutline711){m.visible=false;return;}
     const fade=mat=>{if(!f.materials.has(mat)){const q=mat.clone();q.transparent=true;q.depthWrite=false;f.materials.set(mat,q);}return f.materials.get(mat);};
     m.material=Array.isArray(m.material)?m.material.map(fade):fade(m.material);
   });o.bushFade911=f;
 }
 o.bushHidden911=true;
 const f=o.bushFade911,age=f?Math.max(0,now-f.at):1,span=.14;
 // Continue only the previous visible movement, bounded to half a world unit.
 if(f&&age<span){
   const opacity=1-age/span,travel=Math.min(age,.08),dx=f.vx*travel,dz=f.vz*travel,len=Math.hypot(dx,dz),k=len>.5?.5/len:1;
   o.a.position.copy(f.pos);o.a.position.x+=dx*k;o.a.position.z+=dz*k;
   for(const [original,material] of f.materials)material.opacity=(original.opacity??1)*opacity;
   o.a.visible=true;return true;
 }
 restoreBush911(o);o.a.visible=false;
 if(o.a.parent===sc)sc.remove(o.a); // No stale detached rig can be drawn.
 return true;
}
// Match-local dust batches. One draw call per material, deterministic motion
// sampled from game time (so network snapshots, slow PCs and replays agree).
const koDust916=(()=>{
 const MAX=72,ACTIVE=10,SHARDS=26,ASH=7,PUFFS=8,TIME=1.82;
 const clock=s=>s.koDustClock916??s.t;
 const tau=Math.PI*2,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const hash=(seed,i)=>{let n=Math.imul(seed+17,0x45d9f3b)^Math.imul(i+3,0x27d4eb2d);n=Math.imul(n^(n>>>16),0x45d9f3b);return ((n^(n>>>16))>>>0)/4294967296;};
 const visibility=(q,me,all)=>all||((q.phase||0)===(me.voidPhase||0)&&(!q.hidden||me.dead||Math.hypot(q.x-me.x,q.z-me.z)<=(A.bushSight911||2)));
 const visible=(s,me,all)=> (s.koDust916||[]).filter(q=>q.t<=clock(s)&&visibility(q,me,all)&&(all||!A.large(s.mode)||inView(q)));
 const paletteCache=new Map();
 const palette=q=>{
   const key=q.hero+':'+q.skin;if(paletteCache.has(key))return paletteCache.get(key);
   const h=A.heroes[q.hero],look=A.looks(q.hero)?.find(l=>l.i===q.skin),base=new T.Color(look?.color||h?.color||'#a7c9df');
   const colors={live:base,ash:base.clone().lerp(new T.Color('#645753'),.76),dust:base.clone().lerp(new T.Color('#d9c5ae'),.78),highlight:base.clone().lerp(new T.Color('#fff3c2'),.72),bright:base.clone().lerp(new T.Color('#f9e9cb'),.36),shade:new T.Color('#514842')};paletteCache.set(key,colors);return colors;
 };
 const dummy=new T.Object3D(),color=new T.Color();
 function batch(parent,geo,max,material){const mesh=new T.InstancedMesh(geo,material,max);mesh.count=0;mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.setColorAt(0,new T.Color('#ffffff'));mesh.instanceColor.setUsage(T.DynamicDrawUsage);parent.add(mesh);return mesh;}
 function create(scene){
   const parent=group(scene);parent.name='KO • desintegração e cinzas';
   const mat=(opacity=1)=>new T.MeshBasicMaterial({color:'#ffffff',transparent:opacity<1,opacity,depthWrite:opacity===1});
   const piles=batch(parent,new T.SphereGeometry(.5,9,5),MAX*ASH,mat(.64));
   const chips=batch(parent,new T.OctahedronGeometry(.5),MAX*ASH+ACTIVE*SHARDS,mat());
   const puffs=batch(parent,new T.SphereGeometry(.5,8,5),ACTIVE*PUFFS,mat(.40));
   return scene.userData.koDust916={parent,piles,chips,puffs};
 }
 function prepare(scene,camera){
   if(!renderer||scene.userData.koDust916)return;
   const d=create(scene);try{renderer.compile(d.parent,camera,scene)}catch{}
 }
 function dispose(scene){
   paletteCache.clear();const d=scene?.userData?.koDust916;if(!d)return;
   for(const o of [d.piles,d.chips,d.puffs]){o.geometry.dispose();o.material.dispose();o.dispose();}
   scene.remove(d.parent);delete scene.userData.koDust916;
 }
 function stamp(mesh,i,x,y,z,sx,sy,sz,rx,ry,rz,col){
   dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix();
   mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,col);return i+1;
 }
 function shard(q,j,age){
   // Body fragments peel off first; upper fragments are released later.
   // This creates a readable continuous rain rather than a single flash.
   const a=hash(q.id,j*8)*tau,r=.22+hash(q.id,j*8+1)*.65,height=hash(q.id,j*8+2),
     h=1.05+height*2.0,delay=.035+height*.40+hash(q.id,j*8+3)*.12,
     drift=.34+hash(q.id,j*8+4)*.94,gravity=3.65,rise=.15;
   const t=age-delay;if(t<0)return null;
   const floor=.075,land=(rise+Math.sqrt(rise*rise+4*gravity*(h-floor)))/(2*gravity),
     travel=Math.min(t,land),settle=clamp((t-land)/.29,0,1);
   if(settle>=1)return null;
   const x=Math.cos(a)*(r+travel*drift),z=Math.sin(a)*(r+travel*drift),
     y=Math.max(floor,h+rise*travel-gravity*travel*travel),
     size=(.205+hash(q.id,j*8+5)*.23)*(1-settle*.75),
     stretch=t<land?1.1+clamp((2*gravity*travel-rise)/6,0,1)*.86:1-settle*.55;
   return {x,y,z,size,a,stretch,settle};
 }
 function draw(s,me,all=false){
   const d=scene.userData.koDust916||(s.koDust916?.length?create(scene):null);if(!d)return;
   let ni=0,nc=0,np=0,active=0;
   const low=settings.quality==='Baixa',rows=visible(s,me,all),budget=low?12:SHARDS;
   // Stationary residues cost zero buffer uploads once settled, except when
   // another KO, layer/visibility change, camera cull, or quality change occurs.
   const stable=rows.every(q=>clock(s)-q.t>=TIME-1e-6),key=low+':'+rows.map(q=>q.id+'-'+q.count).join(',');
   if(stable&&d.stableKey===key)return;d.stableKey=stable?key:null;
   for(const q of rows){
     const age=Math.max(0,clock(s)-q.t),pal=palette(q),settle=clamp((age-.52)/1.17,0,1),spread=1+Math.min(.6,(q.count-1)*.12);
     if(age>.52)for(let j=0;j<(low?4:ASH);j++){
       const a=hash(q.id,j+901)*tau,r=(.25+hash(q.id,j+931)*.75)*spread,sz=(.25+hash(q.id,j+951)*.6)*spread*settle;
       const x=q.x+Math.cos(a)*r,z=q.z+Math.sin(a)*r;
       ni=stamp(d.piles,ni,x,.025+j*.002,z,sz,.035,sz*.66,0,a,0,j%2?pal.ash:pal.shade);
       const a2=a+.5,rr=r+.24,csize=(.07+hash(q.id,j+991)*.11)*settle;
       nc=stamp(d.chips,nc,q.x+Math.cos(a2)*rr,.07,q.z+Math.sin(a2)*rr,csize,.09*settle,csize*1.3,.4,a,1.2,j%2?pal.ash:pal.dust);
     }
   }
   // Newest bursts get the bounded transient budget. Residues never animate
   // endlessly, and pile geometry/materials are released when arenas change.
   for(let idx=rows.length-1;idx>=0&&active<ACTIVE;idx--){
     const q=rows[idx],age=clock(s)-q.t;if(age<0||age>=TIME-1e-6)continue;active++;
     const pal=palette(q);
     for(let j=0;j<budget;j++){
       const v=shard(q,j,age);if(!v)continue;
       // Pale chips alternate with bright Xunk-coloured pieces; only after
       // landing do they darken into the ash palette.
       color.copy(j%3===0?pal.highlight:j%3===1?pal.bright:pal.live).lerp(pal.ash,v.settle*.93);
       nc=stamp(d.chips,nc,q.x+v.x,v.y,q.z+v.z,v.size,v.size*v.stretch,v.size*.84,.12+v.settle*2+j*.13,v.a+age*3,.13*Math.sin(age*8+j),color);
     }
     for(let j=0;j<(low?4:PUFFS);j++){
       if(age<.36)continue;
       const a=hash(q.id,j+401)*tau,r=(.25+age*1.25)*(.6+hash(q.id,j+421)*.5),
         fade=1-clamp((age-.76)/(TIME-.76),0,1),size=(.39+age*.72)*fade;
       np=stamp(d.puffs,np,q.x+Math.cos(a)*r,.17+Math.sin(age/TIME*Math.PI)*.46,q.z+Math.sin(a)*r,size,size*.58,size,0,a,0,pal.dust);
     }
   }
   for(const [mesh,n] of [[d.piles,ni],[d.chips,nc],[d.puffs,np]]){mesh.count=n;mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;}
 }
 function collapse(s,p,me,all){
   const list=s.koDust916||[];let q;for(let i=list.length-1;i>=0;i--){if(list[i].who===p.id&&list[i].death===p.deaths){q=list[i];break;}}
   return q&&clock(s)>=q.t&&clock(s)-q.t<.31&&visibility(q,me,all)?q:null;
 }
 function canvas(s,me,all,c,X,Z,k){
   for(const q of visible(s,me,all)){
     const age=clock(s)-q.t,pal=palette(q),settle=clamp((age-.52)/1.17,0,1),spread=1+Math.min(.6,(q.count-1)*.12);
     if(age>.52)for(let j=0;j<5;j++){
       const a=hash(q.id,j+901)*tau,r=(.25+hash(q.id,j+931)*.75)*spread,sz=(.25+hash(q.id,j+951)*.6)*settle*k*.5;
       c.fillStyle='#'+pal.ash.getHexString();c.globalAlpha=.62;c.beginPath();c.ellipse(X(q.x+Math.cos(a)*r),Z(q.z+Math.sin(a)*r),sz,sz*.48,0,0,tau);c.fill();
     }
     if(age<TIME-1e-6)for(let j=0;j<14;j++){
       const v=shard(q,j,age);if(!v)continue;
       const sz=Math.max(1.6,v.size*k*.52),px=X(q.x+v.x),py=Z(q.z+v.z)-v.y*k*.52;
       c.fillStyle='#'+(j%3===0?pal.highlight:j%3===1?pal.bright:pal.live).clone().lerp(pal.ash,v.settle*.93).getHexString();
       c.strokeStyle='#42352c';c.lineWidth=Math.max(.75,sz*.21);c.globalAlpha=.95*(1-v.settle*.65);
       c.beginPath();c.ellipse(px,py,sz,sz*v.stretch,.10*Math.sin(age*8+j),0,tau);c.stroke();c.fill();
     }
   }c.globalAlpha=1;
 }
 function finish(s,me){
   if(!(s.koDust916||[]).some(q=>s.t-q.t>=0&&s.t-q.t<TIME))return;
   const sc=scene,begin=performance.now();
   // Match presentation already pauses for two seconds. Advance only the
   // cosmetic clock during that existing pause; simulation and score stay frozen.
   function frame(now){
     if(scene!==sc||!activeGame||!paused)return;
     const elapsed=Math.min(TIME,Math.max(0,(now-begin)/1000)),view={...s,koDustClock916:s.t+elapsed};
     render(view,me,{},false,!!renderer);
     if(elapsed<TIME)requestAnimationFrame(frame);
   }
   requestAnimationFrame(frame);
 }
 return {prepare,dispose,draw,collapse,canvas,finish};
})();
let renderer,scene,camera,actors,objects,zone,floorScale
function arena(s){
 for(const o of Object.values(actors||{})){restoreBush911(o);if(scene&&o.a&&o.a.parent!==scene)scene.add(o.a);}
 const m=A.maps[s.map]
 koDust916.dispose(scene)
 clearPrimitiveBatches702(scene)
 if(scene)safeFog704.dispose(scene)
 if(scene)scene.traverse(o=>{
   if(o.userData.owned88)o.geometry.dispose();if(o.isInstancedMesh)o.dispose();
   const mats=Array.isArray(o.material)?o.material:[o.material];
   if(o===scene.userData.fpsSky){o.material.dispose();o.geometry.dispose()}
   o.skeleton?.dispose();disposeRenderMaterial918(o.userData.ghostMaterial);o.userData.damageMaterial?.dispose();
   let ownsTexture=false;for(const mat of mats){
     mat?.userData?.grain66?.dispose();
     // Multi-material facets expose Array.map(), not a texture. Dispose
     // only actual owned textures, preserving the shared toon materials.
     if(mat?.map?.isTexture&&!mat.userData?.shared62){mat.map.dispose();mat.dispose();ownsTexture=true;}
   }
   if(ownsTexture&&!o.isSprite)o.geometry?.dispose();
   if(o.geometry?.type==='RingGeometry'){o.geometry.dispose();for(const mat of mats)mat?.dispose();}
 })
 primitivePool702.clear();primitiveCount702=0
 scene=scene3();actors={};objects={}
 if(!renderer){
   try{renderer=new T.WebGLRenderer({canvas:el('field'),antialias:true,alpha:true})}
   catch{renderer=null}
 }
 camera=new T.OrthographicCamera(-15,15,9,-9,.1,240)
 camera.position.set(0,34,21);camera.lookAt(0,0,0)
 const box=(c,x,y,z,w,h,d)=>shape(scene,'box',c,x,y,z,w,h,d)
 const dark='#242349'
 scene.background=new T.Color(m.edge).multiplyScalar(.19)
 box(m.base,0,-.62,0,2*s.W+1,1,2*s.H+1)
 box(m.ground,0,-.11,0,2*s.W+.6,.22,2*s.H+.6)
 // Batched painted tile texture.
 const tile=document.createElement('canvas');tile.width=1400;tile.height=800
 const ctx=tile.getContext('2d');ctx.fillStyle=m.ground;ctx.fillRect(0,0,1400,800)
 if(s.mode===25)footballView804.paint(ctx,s);
 else {
 pitch62.paint(ctx,s,m)
 for(let i=0;i<2;i++){
   let x=i*1400
   ctx.lineWidth=7;ctx.strokeStyle= i?'#ff645388':'#1b86ff88'
   ctx.beginPath();ctx.arc(x,400,141,0,2*Math.PI);ctx.stroke()
   ctx.fillStyle=i?'#ff545229':'#2183ff29';ctx.fill()
 }
 ctx.strokeStyle='#fffdc66b';ctx.lineWidth=4;ctx.setLineDash([12,12]);ctx.beginPath();ctx.moveTo(700,0);ctx.lineTo(700,800);ctx.stroke();ctx.setLineDash([])
 ctx.beginPath();ctx.arc(700,400,s.mode===4?110:83,0,2*Math.PI);ctx.stroke()
 ctx.fillStyle='#fff6bf29';ctx.fill()
 ctx.shadowBlur=25;ctx.shadowColor='#14103dbb';ctx.fillStyle='#3d321a5c'
 
 ctx.shadowBlur=0
 const shade=ctx.createRadialGradient(700,400,260,700,400,830)
 shade.addColorStop(0,'#ffffff00');shade.addColorStop(1,'#0a31494f')
 ctx.fillStyle=shade;ctx.fillRect(0,0,1400,800)
 if(A.large(s.mode)){ctx.save();ctx.globalAlpha=.22;paintTemple(tile,s,m);ctx.restore()}
 grass61(ctx,s,m)
 }
 if(s.mode===2){const q=A.footballGoal904,W=tile.width,H=tile.height,dx=q.areaDepth/(2*s.W)*W,dz=q.areaHalfWidth/s.H*H;ctx.save();ctx.strokeStyle='#effff1cc';ctx.lineWidth=3;ctx.strokeRect(1,(H-dz)/2,dx,dz);ctx.strokeRect(W-dx-1,(H-dz)/2,dx,dz);ctx.restore()}
 const tex=new T.CanvasTexture(tile);tex.colorSpace=T.SRGBColorSpace
 const floor=new T.Mesh(new T.PlaneGeometry(2*s.W,2*s.H),new T.MeshBasicMaterial({map:tex}))
 floor.rotation.x=-Math.PI/2;floor.position.y=.005;scene.add(floor);cover66.ground(floor,m,scene)
 if(s.mode===25)footballView804.goals(scene,s,box);
 else for(let sign of [-1,1]){
   let tc=sign===-1?'#007bff':'#ff2748'
   box(m.cap,0,.09,sign*(s.H+.2),2*s.W+.8,.22,.35)
   if(s.mode!==2)box(tc,sign*(s.W+.15),.14,0,.33,.31,2*s.H+.6);else for(const side of [-1,1]){const mouth=A.footballGoal904.halfWidth;box(tc,sign*(s.W+.15),.14,side*(s.H+mouth)/2,.33,.31,s.H-mouth)}
   if(s.mode===2){
     const {halfWidth:Z,height:Y}=A.footballGoal904,front=sign*s.W,depth=2.35,back=front+sign*depth;
     for(const z of [-Z,Z]){
       box(tc,front,Y/2,z,.18,Y,.18);
       box('#ffffff',front+sign*depth/2,.075,z,depth,.15,.14);box('#ffffff',back,Y/2,z,.105,Y,.105);
     }
     box('#ffffff',front,Y,0,.18,.18,2*Z+.14);box('#ffffff',back,Y,0,.11,.11,2*Z);
     for(let j=0;j<=16;j++){const z=-Z+2*Z*j/16;box('#d5e5e5',back,Y/2,z,.045,Y,.045);box('#d5e5e5',front+sign*depth/2,Y,z,depth,.045,.045)}
     for(let j=1;j<=8;j++){const y=Y*j/8;box('#d5e5e5',back,y,0,.045,.045,2*Z);for(const z of [-Z,Z])box('#d5e5e5',front+sign*depth/2,y,z,depth,.045,.045)}
   }
 }
 for(const q of s.bushes||m.features||[]){
   const c=['','',m.theme==='ice'?'#298bd4':'#128ac0','#196343','#f89d39','#9554f8','#d53457'][q.type]
   if(q.type===3||q.type===2)continue
   box(c,q.x,.016,q.z,1.92,.042,1.92)
   if(q.type===6)for(let j=-1;j<=1;j++)shape(scene,'cone','#faf3d6',q.x+j*.449,.29,q.z,.434,.622,.427)
 }
 // Batch static terrain by geometry and material.
 const batches=new Map()
 for(let mesh of [...scene.children]){
   if(!mesh.isMesh||mesh===floor)continue
   let key=mesh.geometry.uuid+mesh.material.uuid
   if(!batches.has(key))batches.set(key,[])
   batches.get(key).push(mesh)
 }
 for(let arr of batches.values()){
   if(arr.length<2)continue
   const inst=new T.InstancedMesh(arr[0].geometry,arr[0].material,arr.length)
   arr.forEach((mesh,i)=>{mesh.updateMatrix();inst.setMatrixAt(i,mesh.matrix);scene.remove(mesh)})
   scene.add(inst)
 }
 if(s.mode!==25){cover66.set(scene,s,m);pitch62.details(scene,s,m)}
 walls61(scene,s,m)
 if(typeof toon711!=='undefined')toon711.terrain(scene);
 zone=null;if(renderer)safeFog704.create(scene,s)
 for(let p of s.players){
   const obj=model(scene,p.hero,p.skin,true,p.evolved)
   if(s.mode===17&&p.boss){const b=obj.body;shape(b,'box','#30394b',0,.95,0,1.55,1.15,.95);shape(b,'box','#ff3929',0,1,.52,.68,.34,.12,true);for(const side of [-1,1]){shape(b,'box','#69768b',side*.96,1.1,0,.58,.9,.7);shape(b,'cyl','#252a36',side*.96,.85,.52,.42,.7,.42).rotation.x=Math.PI/2;shape(b,'box','#ff6b23',side*.75,1.65,0,.38,.22,.55,true)}shape(obj.head,'box','#272e3a',0,.15,.1,1.05,.65,.72);shape(obj.head,'box','#ff2929',0,.15,.49,.8,.13,.08,true)}
   const shadow=ring(scene,.78,'#0c1838',.37,.78),circle=ring(scene,.82,'white'),shield=ring(scene,1,'#fff',.82)
   actors[p.id]={...obj,shadow,circle,shield,renderHero705:p.hero,renderSkin705:p.skin,renderEvolved705:p.evolved}
 }
 resize()
 koDust916.prepare(scene,camera)
}
let netRenderScale=1;
function baseRenderRatio917(){return Math.min(devicePixelRatio,settings.quality==='Baixa'?1:2,settings.res/innerWidth);}
function resize3DBuffer917(){
 if(!renderer)return;
 const ratio=baseRenderRatio917()*netRenderScale,w=Math.max(1,Math.round(innerWidth*ratio)),h=Math.max(1,Math.round(innerHeight*ratio));
 if(renderer.domElement.width!==w||renderer.domElement.height!==h)renderer.setSize(w,h,false);
}
function resize(){
 const w=innerWidth,h=innerHeight,base=baseRenderRatio917(),hud=el('hud'),hw=Math.max(1,Math.round(w*base)),hh=Math.max(1,Math.round(h*base));
 if(hud.width!==hw)hud.width=hw;if(hud.height!==hh)hud.height=hh;
 resize3DBuffer917();
 if(camera)setArenaLens(false)
}
function setArenaLens(overview,s=activeGame){
 const w=innerWidth,h=innerHeight
 const stadium=!overview&&stadium907(s);
 stadiumState907.ready=false;tilt=stadium?stadiumTilt907:overheadTilt907;
 floorScale=overview?Math.min(w*.63/(s.W*2+6),h*.76/(s.H*2*tilt+5)):panoramic902()?Math.min(w/60,h/36):Math.min(w/37,h/22)
 camera.right=w/2/floorScale;camera.left=-camera.right
 camera.top=h/2/floorScale;camera.bottom=-camera.top;camera.updateProjectionMatrix()
}
const overheadTilt907=34/Math.hypot(34,21),stadiumTilt907=22/Math.hypot(22,30);let tilt=overheadTilt907
// Shared-material RVM supply crate: armored frame, luminous core and hit recoil.
function rvmCrate703(parent){
 const o=group(parent);
 shape(o,'box','#193b41',0,.54,0,1.24,1.04,1.24);
 shape(o,'box','#c99043',0,.11,0,1.32,.2,1.32);
 shape(o,'box','#e6b96b',0,1.05,0,1.34,.2,1.34);
 for(const x of [-.55,.55])for(const z of [-.55,.55])shape(o,'box','#b68040',x,.56,z,.17,.96,.17);
 for(const z of [-.63,.63]){
   shape(o,'box','#143031',0,.57,z,.72,.66,.065);
   const gem=shape(o,'box','#aaff44',0,.58,z*1.045,.35,.35,.07,true);gem.rotation.z=Math.PI/4;
 }
 shape(o,'gem','#69f5ab',0,1.13,0,.4,.25,.4,true);
 o.userData.rvmFlash=shape(o,'box','#fff2ad',0,.56,0,1.34,1.15,1.34,true);o.userData.rvmFlash.visible=false;
 return o;
}
// Tournament-only team jersey: tint the actual central garment geometry, never
// heads, hair, weapon, hands, legs or accessories. No new cube covers the rig.
const jerseyTextures907=new Map(),jerseyMaterials907=new WeakMap();
function tournamentTeamColor907(s,team){
 if(s?.mode!==2||!s.tournament907)return null;
 const c=s.tournament907.colors?.[team];return /^#[0-9a-f]{6}$/i.test(c||'')?c:(team?'#ef4056':'#16b8f0');
}
function jerseyTexture907(color){
 if(jerseyTextures907.has(color))return jerseyTextures907.get(color);
 const c=parseInt(color.slice(1),16),rgb=[c>>16&255,c>>8&255,c&255],w=32,h=32,bytes=new Uint8Array(w*h*4);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const trim=y===3||y===4||y===26||y===27,side=x<4||x>27,shade=side?.72:y<5||y>26?.86:1;
   const n=(y*w+x)*4;for(let k=0;k<3;k++)bytes[n+k]=trim?225:Math.round(rgb[k]*shade);bytes[n+3]=255;
 }
 const texture=new T.DataTexture(bytes,w,h,T.RGBAFormat);texture.colorSpace=T.SRGBColorSpace;texture.magFilter=T.LinearFilter;texture.minFilter=T.LinearFilter;texture.needsUpdate=true;jerseyTextures907.set(color,texture);return texture;
}
function jerseyMaterial907(original,color){
 let cache=jerseyMaterials907.get(original);if(!cache){cache=new Map();jerseyMaterials907.set(original,cache);}
 if(cache.has(color))return cache.get(color);
 const m=original.clone();m.userData={...m.userData,tournamentJersey907:true};
 if(m.map){m.color.lerp(new T.Color(color),.78);}else{m.map=jerseyTexture907(color);m.color.set('#ffffff');}
 m.needsUpdate=true;cache.set(color,m);return m;
}
function tournamentJersey907(o,color){
 if(o.jersey907===color)return;
 if(o.jerseyParts907)for(const q of o.jerseyParts907){q.mesh.material=q.original;q.mesh.userData.originalMaterial=q.original;}
 o.jerseyParts907=[];o.jersey907=color;if(!color||!o.body||!o.a)return;
 o.a.updateMatrixWorld(true);
 const excluded=new Set([o.head,o.gun,...(o.legs||[]),...(o.arms||[]),...(o.wings||[])].filter(Boolean)),inverse=new T.Matrix4().copy(o.a.matrixWorld).invert(),rows=[];
 o.body.traverse(m=>{
   if(!m.isMesh||!m.geometry||!m.material?.color||Array.isArray(m.material)||m.material.transparent&&m.material.opacity<.91||m.userData?.toonOutline711||m.material.userData?.hair903||m.userData?.hair903)return;
   for(let n=m;n&&n!==o.body;n=n.parent)if(excluded.has(n))return;
   m.geometry.computeBoundingBox();const b=m.geometry.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,m.matrixWorld)),c=b.getCenter(new T.Vector3()),z=b.getSize(new T.Vector3());
   if(![...c.toArray(),...z.toArray()].every(Number.isFinite)||Math.abs(c.x)>.62||c.y<.12||c.y>1.65||z.y<.12||z.x<.06||z.z<.05||z.y>2.1)return;
   const volume=z.x*z.y*z.z,score=volume/(1+2.5*Math.abs(c.x)+1.4*Math.abs(c.y-.88));rows.push({m,b,c,z,volume,score});
 });
 rows.sort((a,b)=>b.score-a.score);
 // Two object-shaped Xunks have no separate humanoid torso mesh: Protein's
 // pot hull is the garment surface and Dede has a wrist cuff. Leave all
 // separate facial features untouched and preserve their exact geometry.
 if(!rows.length&&[A.proteinId,A.dedeId].includes(o.jerseyHero907)&&o.head){
   o.head.traverse(m=>{
     if(!m.isMesh||!m.geometry||!m.material?.color||Array.isArray(m.material)||m.userData?.toonOutline711||m.material.transparent&&m.material.opacity<.91)return;
     m.geometry.computeBoundingBox();const b=m.geometry.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,m.matrixWorld)),c=b.getCenter(new T.Vector3()),z=b.getSize(new T.Vector3());
     const protein=o.jerseyHero907===A.proteinId;
     if(Math.abs(c.x)>.3||Math.abs(c.z)>.3||(protein?!(c.y>.7&&c.y<1.8&&z.x>.85&&z.y>.8&&z.z>.7):!(c.y>1.75&&c.y<3.15&&z.x>.42&&z.y<.62&&z.z>.25)))return;
     const score=protein?z.x*z.y*z.z:z.x*z.z*(1-Math.min(.9,Math.abs(z.y-.22)));
     rows.push({m,b,c,z,score});
   });rows.sort((a,b)=>b.score-a.score);rows.splice(1);
 }
 const top=rows[0];if(!top)return;
 for(const row of rows.filter(q=>q===top||(q.score>top.score*.23&&Math.abs(q.c.y-top.c.y)<.55&&Math.abs(q.c.x)<.35)).slice(0,4)){
   const m=row.m,original=m.userData.originalMaterial||m.material;
   m.material=jerseyMaterial907(original,color);m.userData.originalMaterial=m.material;o.jerseyParts907.push({mesh:m,original});
 }
 o.ghost=null;
}
function render(s,me,u,overview=false,replay=false){
 if(A.voidVisualState)s=A.voidVisualState(s,me,overview||replay||!!room?.watch);
 if(!s.penalties&&!overview&&!replay)penalty61.leave();
 if((s.mode===25||s.mode===2)&&!overview&&!replay&&!s.penalties){
   const play=footballView804.snapshot(s);
   if(play){
     footballView804.replayLens(s,play,camera,innerWidth,innerHeight);
     const focus=play.frame.players.find(p=>p.id===me.id)||play.frame.players[0]||me;
     if(renderer){render(play.frame,focus,u,false,true);footballView804.replayHUD(s,play,focus);}
     else {drawHUD(play.frame,focus,u||{},p=>footballView804.teamColor(p.team),false);footballView804.replayHUD(s,play,focus,true);}
     return;
   }
   footballView804.restoreLens(s,camera);
 }
 if(s.penalties&&!overview){if(document.pointerLockElement===el("hud"))document.exitPointerLock();return penalty61.draw(s)}
 if(overview){
   setArenaLens(true,s)
   viewCenter.x=viewCenter.z=0
   camera.position.set(0,102,63);camera.lookAt(0,0,0)
 }else if(!replay){
   const entry=s.mode===3&&s.breakTime>0&&s.roundReturn800?.rows.find(q=>q.id===me.id);
   if(entry){const q=A.clamp((3-s.breakTime)/.85,0,1),e=q*q*(3-2*q);follow({...me,x:entry.from.x+(entry.dest.x-entry.from.x)*e,z:entry.from.z+(entry.dest.z-entry.from.z)*e,angle:entry.dest.angle},s);}
   else follow(typeof spectatorFree!=='undefined'&&spectatorFree.active?spectatorFree.pose(me):me,s);
 }
 juiceMesh(s)
 const dt=motionTime(s)
 let t=s.t,own=me.team
 const large=A.large(s.mode)
 clock62.value=t
 const team=p=>s.mode===25?footballView804.teamColor(p.team):tournamentTeamColor907(s,p.team)|| (overview?lineupColor(p):p.id===me.id?'#66ff53':p.team===own?'#33cfff':'#ff4865')
 const showTeam610=room?.live&&A.roomTeams610(room).length>0
 const seen=new Set()
 const dustOverview=overview||replay||!!room?.watch||s.spectatorLocal;
 if(renderer)koDust916.draw(s,me,dustOverview);
 function object(id,k,c,x,y,z,r,flat=false){
   seen.add(id)
   let o=objects[id]??=acquirePrimitive702(scene,k,c,flat)
   o.position.set(x,y,z);o.scale.set(r,r,r)
   return o
 }
 if(me.voidPhase&&!overview&&!replay){const v=object('voidPlane','box','#302047',viewCenter.x,.022,viewCenter.z,1,true);v.scale.set(s.W*2.2,.012,s.H*2.2);for(let j=0;j<14;j++){let a=t*.12+j*Math.PI/7;object('voidMist'+j,'gem','#6c539d',me.x+Math.cos(a)*7,.9+.5*Math.sin(t+j),me.z+Math.sin(a)*7,.13,true);}}
 for(const q of s.voidDomains||[]){if(me.voidPhase&&me.voidPhase!==q.id)continue;const k='voidDomainRing'+q.id;seen.add(k);const r=objects[k]??=ring(scene,q.r,'#7f65cc',.65,.15);r.position.set(q.x,.055,q.z);}
 // Each spawn emits its own soft ring and rising sparks during the camera
 // pan and return; client animation derives from the shared intermission.
 if(s.mode===3&&s.breakTime>0&&s.roundReturn800){
   const age=3-s.breakTime,fade=Math.min(1,age/.28,s.breakTime/.24);
   for(const row of s.roundReturn800.rows){
     if(!overview&&!inView(row.dest))continue;
     const {x,z}=row.dest,key='roundSpawn800-'+row.id,c=row.team===0?'#76f4ff':'#ffa6d8';
     for(let j=0;j<2;j++){const id=key+'ring'+j;seen.add(id);const o=objects[id]??=ring(scene,1.05,c,.64,.045);const grow=.72+((age*.92+j*.5)%1)*.62;o.position.set(x,.07+j*.025,z);o.scale.setScalar(grow*Math.max(.08,fade));}
     for(let j=0;j<6;j++){const a=age*2.6+j*Math.PI/3,h=.22+((age*1.15+j*.17)%1)*1.8,r=.75+.12*Math.sin(age*4+j);const o=object(key+'spark'+j,'gem',j%2?c:'#fff3bb',x+Math.cos(a)*r,h,z+Math.sin(a)*r,.16*fade,true);o.rotation.y=age*4+j;}
   }
 }
 for(const q of s.boxes||[])if(!q.dead&&(overview||inView(q))){
   const id="rvmBox"+q.id,o=objects[id]??=rvmCrate703(scene);seen.add(id);
   const age=Math.max(0,t-(q.rvmHitAt??-10)),recoil=Math.max(0,1-age/.28);
   // Time is synchronized, so the knock and flash appear for remote observers as well.
   o.position.set(q.x+Math.sin(age*85)*.085*recoil,0,q.z);
   o.rotation.z=Math.sin(age*72)*.075*recoil;
   o.scale.set(1+.06*recoil,1-.10*recoil,1+.06*recoil);
   o.userData.rvmFlash.visible=age<.07;
 }for(const q of s.cubes||[])if(overview||inView(q)){const o=object("rvmCube"+q.id,"gem","#aaff44",q.x,.6+.18*Math.sin(t*5),q.z,.65);o.rotation.y=t*2;}
 if(s.mode===17&&s.robotWarning){const q=s.robotWarning;const r=object("robotWarning","cyl","#ff4929",q.x,.045,q.z,9,true);r.scale.y=.008;}
 for(const p of s.players){
   let o=actors[p.id];
   if(o.renderHero705!=null&&(o.renderHero705!==p.hero||o.renderSkin705!==p.skin||o.renderEvolved705!==p.evolved)){
     const {shadow,circle,shield}=o;restoreBush911(o);scene.remove(o.a);disposeTransientRenderObject(o.a);
     const rig=model(scene,p.hero,p.skin,true,p.evolved);o=actors[p.id]={...rig,shadow,circle,shield,renderHero705:p.hero,renderSkin705:p.skin,renderEvolved705:p.evolved};
   }
   o.jerseyHero907=p.hero;tournamentJersey907(o,tournamentTeamColor907(s,p.team));
   const scale=p.boss?(s.mode===17?2.65:1.82):.98
   const voidOther=!overview&&!replay&&!room?.watch&&!s.spectatorLocal&&A.voidSame&&!A.voidSame(me,p);
   if(voidOther){restoreBush911(o);o.a.visible=o.shadow.visible=o.circle.visible=o.shield.visible=false;o.pose=null;continue;}
   const obscured=!!p.hidden&&!replay&&!overview&&!room?.watch&&!s.spectatorLocal&&!A.canSee(me,p)&&!p.dead&&!p.bag;
   const visible=(s.mode===25?footballView804.visibleActor(p,me,overview,replay):(replay||overview||!large||inView(p)))&&!p.dead&&!p.bag&&!obscured;
   const collapse=p.dead&&koDust916.collapse(s,p,me,dustOverview);
   o.a.rotation.x=o.a.rotation.z=0;
   if(collapse&&(dustOverview||!large||inView(collapse))){
     restoreBush911(o);if(o.a.parent!==scene)scene.add(o.a);
     const q=A.clamp(((s.koDustClock916??s.t)-collapse.t)/.31,0,1),ease=q*q*(3-2*q);
     o.a.visible=true;o.shadow.visible=o.circle.visible=o.shield.visible=false;
     o.a.position.set(collapse.x+Math.cos(collapse.a)*.35*ease,0,collapse.z+Math.sin(collapse.a)*.35*ease);
     o.a.rotation.y=Math.PI/2-collapse.a;o.a.rotation.x=-Math.PI*.48*ease;o.a.scale.setScalar(scale*Math.max(.06,1-ease*.93));o.pose=null;continue;
   }
   o.shadow.visible=o.circle.visible=visible;o.shield.visible=visible&&(p.shield>0||p.stun>0);
   if(bushPresentation911(scene,o,p,visible,obscured,motion.time)){o.pose=null;continue;}
   o.a.visible=visible;
   if(!visible){o.pose=null;continue}
   for(let r of [o.shadow,o.circle,o.shield])r.position.set(p.x,.035,p.z)
   o.shadow.scale.set(1.18,.94,.88);o.shadow.position.x+=.17;o.shadow.position.z-=.13
   const accent610=showTeam610?p.team:room?.live?room.members?.find(m=>m.id===p.id)?.color610:null
   o.circle.material.color.set((s.mode===25||s.mode===2&&s.tournament907)?team(p):palette610[accent610]?.hex||team(p))

   o.a.position.set(p.x,0,p.z);o.a.rotation.y=Math.PI/2-p.angle
   if(s.mode===25&&p.footballDribble911?.until>s.t){const q=p.footballDribble911;o.a.rotation.y+=q.side*.75*Math.sin(Math.PI*(q.until-s.t)/.28);}
   if(p.fantomPossession&&o.a.visible){
     const key='fantomPossessed'+p.id,col=A.fantomColor(p);for(let j=0;j<3;j++){const angle=t*2+j*2.094;object(key+j,'gem',col,p.x+.61*Math.cos(angle),2.73+.14*Math.sin(t*4+j),p.z+.61*Math.sin(angle),.19,true).rotation.y=t;}
   }
   if(p.hero===A.collectorId&&p.collectorEssence&&o.a.visible){
     const col=A.heroes[p.collectorEssence.hero]?.color||'#adff9a',key='collectorAura'+p.id;
     const orb=object(key,'gem',col,p.x,3.0+.12*Math.sin(t*4),p.z,.42,true);orb.rotation.y=t*2;
     for(let i=0;i<3;i++){const a=t*1.8+i*Math.PI*2/3;object(key+i,'orb',col,p.x+Math.cos(a)*.44,2.98+.10*Math.sin(t*4+i),p.z+Math.sin(a)*.44,.13,true);}
   }
   if(p.hero===28&&o.a.visible){
     for(let j=0;j<3;j++){const k='batuqueStar'+p.id+'-'+j,col=j<(p.batuqueLevel||0)?'#ffdc55':'#59617c',x=p.x+(j-1)*.54,z=p.z,y=3.08+.06*Math.sin(t*4+j);
       const star=object(k,'gem',col,x,y,z,.35,j<(p.batuqueLevel||0));star.rotation.y=t*.6;
       for(let l=0;l<5;l++){const a=l*Math.PI*2/5;object(k+'point'+l,'gem',col,x+Math.cos(a)*.14,y+Math.sin(a)*.14,z,.16,j<(p.batuqueLevel||0));}
     }
   }
   const monster=p.jeyMonsterUntil>s.t;
   if(o.monster)o.monster.visible=monster;
   o.a.scale.setScalar(scale*(monster?1.7:1)*(1+.10*Math.min(1,(p.flash||0)/.25)));if(p.flash){o.a.position.y=.12*Math.sin(Math.PI*p.flash/.25);}
   if(o.wasDamageFlash){o.a.traverse(m=>{if(m.userData.damageBase){m.material=m.userData.damageBase;m.userData.damageBase=null;}});o.wasDamageFlash=false;}
   const morph=(p.hero===51||p.snFormUntil>s.t)&&Number.isInteger(p.snForm)?p.snForm:null;
   if(o.snMorphId!==morph){
     if(o.snMorph){o.snMorph.a.traverse(m=>{m.skeleton?.dispose();if(m.geometry?.type==='RingGeometry'){m.geometry.dispose();m.material.dispose();}disposeRenderMaterial918(m.userData.ghostMaterial);m.userData.damageMaterial?.dispose();});o.a.remove(o.snMorph.a);o.snMorph=null;}
     o.snMorphId=morph;
     if(morph!==null){o.snMorph=model(o.a,morph,0);}
     o.body.visible=morph===null;for(const leg of o.legs)leg.visible=morph===null;
     o.ghost=null;
   }
   if(o.snMorph)o.snMorph.body.position.y=.04*Math.sin(t*8);
   if(p.snFlightUntil>s.t)o.a.position.y=2.5+.2*Math.sin(t*6);
   const ghost=!!p.dedeSpecter909||(p.hidden&&p.team===me.team&&!overview)||p.snGhostUntil>s.t;
   if(p.dedeSpecter909)o.a.position.y+=.24+.12*Math.sin(t*7);
   if(o.ghost!==ghost){
     o.ghost=ghost;
     o.a.traverse(m=>{if(!m.isMesh)return;if(m.userData.toonOutline711){m.visible=!ghost;return;}if(!m.userData.originalMaterial)m.userData.originalMaterial=m.material;
       if(ghost){if(!m.userData.ghostMaterial){const fade=original=>{const mat=original.clone();mat.transparent=true;mat.opacity=.45;mat.depthWrite=false;return mat;};const original=m.userData.originalMaterial;m.userData.ghostMaterial=Array.isArray(original)?original.map(fade):fade(original);}m.material=m.userData.ghostMaterial;}
       else m.material=m.userData.originalMaterial;
     });
   }
   if(monster&&o.a.visible)for(let j=0;j<8;j++){const angle=t*2+j*Math.PI/4;object('jeyAura'+p.id+'_'+j,'gem','#a855f7',p.x+Math.cos(angle)*1.3,.4+Math.sin(t*5+j)*.25,p.z+Math.sin(angle)*1.3,.23,true);}

   const pulse=p.flash>0?Math.min(1,p.flash/.12)*(.65+.35*Math.cos((.38-p.flash)*20)):0;
   if(pulse){o.wasDamageFlash=true;o.a.traverse(m=>{if(!m.isMesh||Array.isArray(m.material)||!m.material.color)return;if(!m.userData.damageBase||m.material!==m.userData.damageMaterial){m.userData.damageBase=m.material;if(m.userData.damageSource!==m.material){if(m.userData.damageMaterial)m.userData.damageMaterial.dispose();m.userData.damageMaterial=m.material.clone();m.userData.damageSource=m.material;}}const mat=m.userData.damageMaterial,original=m.userData.damageBase;mat.color.copy(original.color).lerp(damageRed671,pulse*.88);if(mat.emissive){mat.emissive.set('#ff071c');mat.emissiveIntensity=pulse*.65;}m.material=mat;});}
   if(!o.a.visible){o.pose=null;continue}
   if(p.pulsoPlateUntil>s.t){for(let j=0;j<3;j++){const ang=p.angle+(j-1)*.65;const g=object('pulsoPlate'+p.id+':'+j,'gem','#dbaaff',p.x+Math.cos(ang)*1.0,.95,p.z+Math.sin(ang)*1.0,.29,true);g.rotation.y=-ang}}
   if(p.pulsoMarkUntil>s.t){const a=t*3;for(let j=0;j<3;j++){let q=a+j*2.094;object('pulsoMark'+p.id+':'+j,'gem','#baf4ff',p.x+Math.cos(q)*.51,2.48,p.z+Math.sin(q)*.51,.15,true)}}
   if(p.hero>=11){
     const swing=Math.sin(Math.PI*p.casting/.48)
     o.body.rotation.y=swing*.42;o.gun.position.z=.38+.53*swing
     if(p.hero===16)o.head.rotation.z=.18*swing
   }
   if(p.casting>0&&(p.hero===16||p.hero===11&&!p.form)){
     const u=1-p.casting/.48
     for(let j=-4;j<=4;j++){
       const a=p.angle+.205*j,d=(p.hero===16?3.36:3.92)*(.36+.64*u)
       object('strike'+p.id+'_'+j,p.hero===16?'cone':'gem',p.skin?A.skinColors[p.skin]:p.hero===16?'#fff8cc':'#ff632b',p.x+Math.cos(a)*d,.54,p.z+Math.sin(a)*d,.45*(1-u),true).scale.y=1-u
     }
   }
   if(!p.skin||[0,3,6].includes(p.hero)||p.hero===8&&p.skin===8){
     // Raijin maintains its original effect silhouette.
     if(p.skin&&p.casting){
       const pct=1-p.casting/.48,kind=['','orb','gem','cone','box','cyl','gem','cone','gem','gem'][p.skin]
       const count=3+p.skin,reach=.39+pct*1.18
       for(let j=0;j<count;j++){
         const arc=p.angle+j*6.283/count+pct*(p.skin%2?-3:3)
         const glow=object('cast'+p.id+'@'+j,kind,j%2?A.heroes[p.hero].superColor:A.skinColors[p.skin],p.x+Math.cos(arc)*reach,.55+Math.sin(pct*Math.PI)*(.47+.32*(j%3)),p.z+Math.sin(arc)*reach,.237*(1-pct),true)
         glow.rotation.y=arc;glow.rotation.x=pct*4
       }
       o.body.rotation.z=Math.sin(Math.PI*pct)*(p.skin%2?1:-1)*.19
     }else if(p.hero!==6&&p.hero!==9)o.body.rotation.z=0
     if(p.rush||p.haste||p.skin&&p.casting>0)for(let j=0;j<6;j++){
       const col=p.rush?'#ff4a22':A.skinColors[p.skin]
       const side=(j%2?1:-1)*.62,d=(j>>1)*.45
       const trail=object('run'+p.id+'-'+j+col,p.skin===6?'gem':'orb',col,p.x-d*Math.cos(p.angle)-side*Math.sin(p.angle),.39+Math.abs(Math.sin(t*7+j))*.65,p.z-d*Math.sin(p.angle)+side*Math.cos(p.angle),.281-d*.16,true)
       trail.scale.y*=1.65
     }
   }else{
     if(p.skin&&p.casting){
       const fx=skinFx703(p.hero,p.skin),u=A.clamp(1-p.casting/.48,0,1)
       // Ordered themed floor-level sparks follow the attack, not a cluttered
       // multicoloured orbit around the face.
       const amp=Math.sin(u*Math.PI),reach=.51+u*.94
       for(let j=0;j<fx.count;j++){
         const arc=p.angle+(j-(fx.count-1)/2)*.33+u*.19
         const spark=object('cast'+p.id+'@'+j,fx.kind,j===Math.floor(fx.count/2)?fx.glow:fx.base,p.x+Math.cos(arc)*reach,.18+amp*(.30+.03*(j%2)),p.z+Math.sin(arc)*reach,.14+.14*amp,true)
         spark.rotation.y=arc;spark.rotation.x=.23+u*.4;spark.scale.y*=1.22
       }
       o.body.rotation.z=amp*(p.skin%2?1:-1)*.12
     }else if(p.hero!==6&&p.hero!==9)o.body.rotation.z=0
     if(p.rush||p.haste||p.skin&&p.casting>0){
       const fx=skinFx703(p.hero,p.skin),col=p.rush?'#ff4a22':fx.base
       for(let j=0;j<4;j++){
         const side=(j%2?1:-1)*.43,d=(j>>1)*.43
         const light=object('run'+p.id+'-'+j+col,fx.kind,col,p.x-d*Math.cos(p.angle)-side*Math.sin(p.angle),.16+Math.abs(Math.sin(t*7+j))*.23,p.z-d*Math.sin(p.angle)+side*Math.cos(p.angle),.19-d*.13,true)
         light.scale.y*=.63;light.rotation.y=p.angle
       }
     }
   }
   o.body.position.y=0
   if(p.hero===4){o.body.position.y=.12+.09*Math.sin(t*4);if(o.orbit)o.orbit.rotation.y=t*1.6;const cast=Math.max(0,(p.astralCast||0)-s.t);o.gun.rotation.x=-Math.sin(Math.min(1,cast/.8)*Math.PI)*1.3;o.body.position.y+=cast*.6;}
   if(p.mood)o.body.position.y+=Math.abs(Math.sin(8*t))*.287
   if(p.hero===11&&p.rush)o.body.rotation.x=.36
   else if(p.hero===11)o.body.rotation.x=0
   o.head.rotation.x=p.flash?-.36:p.hero===6?-.08:-.19
   if(p.hero===6){
     const swing=Math.sin(p.casting/.48*Math.PI)
     o.gun.rotation.x=-1.27*swing
     o.gun.position.y=1.11+swing*.87
     o.body.rotation.z=-swing*.27
     o.body.position.y+=.19*swing
     o.gun.visible=p.casting<.1||p.casting>.32
   }
   if(p.hero===9){
     const swing=Math.sin(Math.PI*p.casting/.48)
     o.gun.rotation.y=-1.5*swing;o.body.rotation.y=-.62*swing
     o.gun.position.z=.37+swing*1.24;o.gun.scale.setScalar(1+.58*swing)
     if(swing>.4)for(let i=-5;i<=5;i++){
       const a=p.angle+i*.182
       object('arc'+p.id+'-'+i,'orb','#a5fcff',p.x+3.3*Math.cos(a),.72,p.z+3.3*Math.sin(a),.19*swing,true)
     }
   }
   if(o.wings){
     const lift=p.flight?Math.min(1,(7-p.flight)*6,p.flight*5):0
     o.body.position.y+=lift*(3.22+.11*Math.sin(14*t))
     o.body.rotation.x=lift*.31
     o.legs.forEach(l=>l.visible=!p.flight)
     o.wings.forEach((wing,i)=>wing.rotation.z=(i?1:-1)*(p.flight?Math.sin(t*17)*.71:-1.19+.11*Math.sin(t*5)))
     o.gun.visible=!p.flight&&p.casting<.26
     o.head.rotation.x=p.casting?-.45:-.14
   }
   if(o.energy){
     const f=A.form(p),strike=Math.sin(p.casting/.48*Math.PI)
     o.energy.material=materials[f.color+'true']??=new T.MeshBasicMaterial({color:f.color})
     o.energy.scale.setScalar(.37+.071*Math.cos(t*6)+strike*.33)
     o.gun.position.y=.82+.14*strike
     o.body.rotation.y=.31*strike
     o.gun.position.z=.4+.53*strike
     if(p.hero===7&&p.form===0&&p.casting>.12)for(let i=-6;i<=6;i++){
       const angle=p.angle+i*.172,r=1+(1-p.casting/.48)*3.6
       object('slash'+p.id+'a'+i,'gem',f.color,p.x+Math.cos(angle)*r,.91,p.z+Math.sin(angle)*r,.38,true)
     }
   }
   if(p.poison||p.burn||p.guard||p.slow||p.joneRegen>0){
     const c=p.poison?'#d45aff':p.burn?(p.snBlackFire?'#6c32bb':'#ff6815'):p.guard?'#ffd277':p.joneRegen>0?'#53ffad':'#2be9ff'
     for(let i=0;i<6;i++){
       const q=object('aura'+p.id+'-'+i+c,'gem',c,p.x+.78*Math.cos(t*4+i),.3+((t+i*.27)%1)*1.9,p.z+.78*Math.sin(t*4+i),.21,true)
       q.rotation.y=t
     }
   }
   if(p.burst>0&&!p.cast54){
     const r=(1-p.burst/.42)*(p.hero===3?5:p.hero===2?6:1.6)
     for(let i=0;i<16;i++){
       const a=i*Math.PI/8+t*3
       object('burst'+p.id+'_'+i,'gem',A.heroes[p.hero].superColor,p.x+r*Math.cos(a),.24+p.burst,p.z+r*Math.sin(a),.29,true)
     }
   }
   if(o.greetArm907){o.greetArm907.arm.rotation.x=o.greetArm907.x;o.greetArm907=null;}
   animateXunk(o,p,s,object,dt,p.id===me.id&&u?.aiming);animateClassicRemodel684(o,p);newPose(o,p,s,object);A.pulsoPose?.(o,p,s,t);animateBurnedFoster(o,t);animateSortep3D(o,p,t);if(o.snMorph)animateSortep3D(o.snMorph,p,t)
   o.trio702?.(t,p);o.animate701?.(t);if(o.puppet705)animateFantom705(o,t,p)

   if(typeof motion800!=='undefined')motion800.frame(o,t,{...p,aiming:p.id===me.id&&u?.aiming,superAiming:p.id===me.id&&u?.superAiming});
   o.detailMotion800?.(t,p);o.skinMotion800?.(t,p);
   if(p.origamiSheet&&o.a.visible&&(p.walk||Math.hypot(p.vx||0,p.vz||0)>.15)){
     const dir=Math.atan2(p.vz||0,p.vx||0),col=p.evolved?'#ffcd72':'#fff2cd';
     for(let i=0;i<4;i++){const f=(t*4.5+i*.25)%1,r=.45+f*3.1,side=i%2?1:-1;const q=object('origamiSheetTrail'+p.id+':'+i,'box',col,p.x-Math.cos(dir)*r+Math.sin(dir)*side*.25,.10+.27*Math.sin(f*Math.PI),p.z-Math.sin(dir)*r-Math.cos(dir)*side*.25,.30*(1-f),true);q.scale.set(.20*(1-f),.023,.48*(1-f));q.rotation.set(.14*Math.sin(t*9+i),Math.PI/2-dir,.12*side);}
   }

   if(o.snMorph){if(typeof motion800!=='undefined')motion800.frame(o.snMorph,t,p);o.snMorph.detailMotion800?.(t,p);o.snMorph.skinMotion800?.(t,p);}

   if(typeof arenaLab6812!=='undefined'&&!replay)arenaLab6812.castVisual(s,p,o,object,t);
   const altitude=A.lift(s,p)
   if(altitude){o.a.position.y+=altitude;o.shield.position.y+=altitude;o.shadow.scale.multiplyScalar(1-.18*altitude);o.a.rotation.x=.06*altitude}else{o.a.rotation.x=0}
   A.footballHeaderPose920?.(s,p,o,object,t);
   if(p.greet907){const g=A.clamp(p.greet907,0,1);o.a.rotation.x=.14*g;o.head.rotation.x+=.18*g;const arm=o.arms?.[1];if(arm){o.greetArm907={arm,x:arm.rotation.x};arm.rotation.x-=.86*g;}}
   if(o.jaws){
     const b=p.dentBite,age=b?t-b.at:99,active=age>=0&&age<1.48;
     let open=0;
     if(active){
       open=age<.25?Math.sin(Math.PI*age/.5):age<.43?Math.max(0,1-(age-.25)/.18):age<1.08?.14+.13*Math.abs(Math.sin(age*27)):Math.sin(Math.PI*A.clamp((age-1.08)/.4,0,1));
       if(b.target<0&&age>.43)open=0;
       o.head.scale.setScalar(1+.36*open);o.head.rotation.x-=.15*open;
       o.body.scale.set(1+.12*open,1-.08*open,1+.12*open);
       for(let j=0;j<6;j++){const a=p.angle+(j-2.5)*.24,r=1.1+open*.8;object('dentBite'+p.id+'_'+j,'gem','#b8ff45',p.x+Math.cos(a)*r,.8+open*.7,p.z+Math.sin(a)*r,.13+.15*open,true);}
     }else{o.head.scale.setScalar(1);o.body.scale.setScalar(1);}
     o.jaws.upper.rotation.x=-.82*open;o.jaws.lower.rotation.x=.94*open;
   }
   if(!overview&&p.cast54&&inView(p))signature88.fight(o,p,s,scene,seen,objects,settings.quality==='Baixa')

 }
 // Draw the swallowed rival travelling into the mouth, using its actual model.
 for(const p of s.players){
   const b=p.dentBite,o=actors[p.id];if(p.hero!==16||!b||!o.a.visible||b.target<0)continue;
   const age=t-b.at,v=s.players.find(q=>q.id===b.target),victim=v&&actors[v.id];
   if(!victim||!v.bag||age<0||age>=.38)continue;
   const f=A.clamp(age/.38,0,1),e=f*f*(3-2*f),x=p.x+Math.cos(p.angle)*.85,z=p.z+Math.sin(p.angle)*.85;
   victim.a.visible=true;victim.a.position.set(b.x+(x-b.x)*e,Math.sin(f*Math.PI/2)*1.35,b.z+(z-b.z)*e);
   victim.a.scale.setScalar(Math.max(.02,1-e));victim.a.rotation.y+=f*4;
 }
 for(const p of s.players){if(p.hero!==A.meyId||!p.meyOrbit||p.meyOrbit.until<=s.t||p.dead||!actors[p.id]?.a.visible)continue;const q=A.meyOrbPoint(p,s.t),key='meyOrbit'+p.id;seen.add(key);const o=objects[key]??=meyStarModel(scene,p.evolved?'#c07aff':'#9ff9ed');o.position.set(q.x,q.y,q.z);o.rotation.y=t*10;o.scale.setScalar(1.05);}
 for(const p of s.players){
   const visible=overview||actors[p.id]?.a.visible;
   if(p.dead||p.hero!==A.margotId||!visible)continue;
   const q=p.margotMagnet;
   if(q&&q.until>s.t){const key='margotField'+q.id;seen.add(key);const o=objects[key]??=margotMagnetModel(scene,p.evolved);o.position.set(q.x,.04+.035*Math.sin(t*6),q.z);o.rotation.y=t*1.5;const rk=key+'circle';seen.add(rk);const rr=objects[rk]??=ring(scene,q.r,p.evolved?'#c77bff':'#ff5f9c',.66,.095);rr.position.set(q.x,.07,q.z);
     for(let i=0;i<6;i++){const ang=i*Math.PI/3+t*.9,r=q.r*(.35+.55*(.5+.5*Math.sin(t*3+i)));object(key+'spark'+i,'gem',i%2?'#35d9ff':'#ff799d',q.x+Math.cos(ang)*r,.3+.18*Math.sin(t*5+i),q.z+Math.sin(ang)*r,.15,true);}}
   if(p.margotRepulsorUntil>s.t){const key='margotRepulsor'+p.id+':'+Number(p.evolved);seen.add(key);const o=objects[key]??=margotRepulsorModel(scene,p.evolved);o.position.set(p.x,.04,p.z);o.rotation.y=t*2.4;}
 }
 for(const q of s.clones){
   const k='clone'+q.id;seen.add(k)
   if(q.meyClone){const rig=objects[k]??=model(scene,A.meyId,q.skin,true,q.evolved).a;rig.position.set(q.x,.04,q.z);rig.rotation.y=Math.PI/2-q.angle;rig.visible=overview||A.canSee(me,q);rig.scale.setScalar(1);rig.userData.meyPose?.(t,q);const h=object(k+'meyMark','cyl',q.team?'#ff5776':'#53c7ff',q.x,.035,q.z,1,true);h.scale.set(.88,.018,.88);continue;}
   if(q.voidShadow){const o=objects[k]??=model(scene,A.voidId,0,true,false).a;o.position.set(q.x,.05,q.z);o.rotation.y=Math.PI/2-q.angle;o.scale.setScalar(.60+.025*Math.sin(t*7));const h=object(k+'shadowRing','cyl','#5b438b',q.x,.04,q.z,1,true);h.scale.set(.88,.015,.88);continue;}
   if(q.dedeBody909){const obj=objects[k]??=model(scene,A.dedeId,q.skin,true,q.evolved).a;obj.position.set(q.x,0,q.z);obj.rotation.y=Math.PI/2-q.angle;const a=object(k+'bodyAura','orb',q.shield>0?'#caffff':'#a66bff',q.x,.06,q.z,1.0,true);a.scale.set(1.42,.055,1.42);continue;}
   if(q.shvClone){const obj=objects[k]??=model(scene,q.copyHero,q.copySkin,true).a;obj.position.set(q.x,.07,q.z);obj.rotation.y=Math.PI/2-q.angle;obj.scale.setScalar(.88+Math.sin(t*18)*.025);object(k+"scan",'box','#63ffdf',q.x,1+.70*Math.sin(t*9),q.z,1,true).scale.set(1.45,.055,1.45);continue;}
   if(q.bitaCannon){
     const k2=k+'healingZone';seen.add(k2);const halo=objects[k2]??=ring(scene,q.r,'#7affb1',.68,.10);halo.position.set(q.x,.06,q.z);
     object(k,'cyl','#344e62',q.x,.17,q.z,1).scale.set(1.35,.35,1.35);
     object(k+'body','orb','#36c4ad',q.x,.63,q.z,1).scale.set(.98,.82,.98);
     object(k+'cap','cyl','#bcead2',q.x,1.02,q.z,.88).scale.set(.9,.20,.9);
     object(k+'stem','cyl','#375569',q.x,1.30,q.z,.37).scale.set(.48,.85,.48);
     object(k+'core','orb','#89ffac',q.x,1.65+.07*Math.sin(t*5),q.z,.54,true);
     for(let j=0;j<5;j++){const a=j*Math.PI*2/5+t*.6;object(k+'particle'+j,'gem','#a6ffd2',q.x+Math.cos(a)*q.r*.72,.15+.12*Math.sin(t*6+j),q.z+Math.sin(a)*q.r*.72,.16,true);}continue;
   }
   if(q.pulsoFarol){
     const radius=q.r||4.8,haloKey=k+'beamRing';seen.add(haloKey);
     const halo=objects[haloKey]??=ring(scene,radius,'#ffe287',.70,.12);halo.position.set(q.x,.07,q.z);
     object(k,'cyl','#543d83',q.x,.19,q.z,1).scale.set(1.15,.38,1.15);
     object(k+'stem','cyl','#a687dc',q.x,.66,q.z,.39).scale.set(.34,1.0,.34);
     object(k+'core','gem','#ffd87d',q.x,1.21+.08*Math.sin(t*6),q.z,.70,true).rotation.y=t*4;
     object(k+'cap','cone','#f9c879',q.x,1.70,q.z,.72).scale.set(.75,.32,.75);
     for(let j=0;j<5;j++){let a=j*Math.PI*2/5+t;object(k+'particle'+j,'gem','#fff7c5',q.x+Math.cos(a)*radius*.68,.22+.08*Math.sin(t*4+j),q.z+Math.sin(a)*radius*.68,.16,true)}
     continue;
   }
   if(q.genteNode){object(k,'orb',q.color,q.x,.45,q.z,.7,true);for(const side of [-1,1])object(k+'lens'+side,'box','#171b28',q.x+side*.32,.65,q.z,.5).scale.set(.5,.3,.35);for(const b of s.clones)if(b.genteNode&&b.owner===q.owner&&b.id>q.id){const dx=b.x-q.x,dz=b.z-q.z;const beam=object(k+'link','box',q.color,(q.x+b.x)/2,.15,(q.z+b.z)/2,1,true);beam.scale.set(Math.hypot(dx,dz),.09,.14);beam.rotation.y=-Math.atan2(dz,dx);}continue;}
   if(q.terminal){const ringKey=k+'radius';seen.add(ringKey);const halo=objects[ringKey]??=ring(scene,2.2,'#45eaff',.55,.055);halo.position.set(q.x,.08,q.z);const c=A.looks(24)[q.skin]?.color||'#45eaff';object(k,'cyl','#26354c',q.x,.2,q.z,1).scale.set(.85,.4,.85);object(k+'core','gem',c,q.x,.8,q.z,.65,true).rotation.y=t*5;for(const b of s.clones)if(b.terminal&&A.attackSourceKey(b)===A.attackSourceKey(q)&&b.id>q.id&&A.dist(q,b)<=7&&A.clear(s,q,b)){const dx=b.x-q.x,dz=b.z-q.z,l=Math.hypot(dx,dz);const beam=object(k+'link'+b.id,'box','#45eaff',(q.x+b.x)/2,.17,(q.z+b.z)/2,1,true);beam.scale.set(l,.07,.12);beam.rotation.y=-Math.atan2(dz,dx);for(let j=0;j<5;j++){const f=(t*1.5+j/5)%1;object(k+'spark'+b.id+'-'+j,'gem','#ffffff',q.x+dx*f,.25,q.z+dz*f,.15,true);}}continue;}
   if(q.cannon){const c=A.looks(22)[q.skin]?.color||'#bd65ff';const o=objects[k]??=group(scene,0,0,0);if(!o.children.length){const metal=['#343c52','#43132e','#14536a','#110d2b','#b98532'][q.skin]||'#343c52';shape(o,'cyl',metal,0,.25,0,1.65,.5,1.65);shape(o,q.skin===3?'orb':'box',metal,0,.72,0,1.15,.85,1.15);shape(o,'cyl',c,0,1.35,0,.72,.95,.72,true).rotation.x=.55;for(let j=0;j<4+q.skin;j++){const a=j*6.283/(4+q.skin);shape(o,['box','cone','box','orb','gem'][q.skin]||'box',c,Math.cos(a)*.8,.65,Math.sin(a)*.8,.28,.65,.28,true);}}o.position.set(q.x,0,q.z);o.rotation.y=t*.5;continue;}
   const obj=objects[k]??=model(scene,15,0).a
   obj.position.set(q.x,.07,q.z);obj.rotation.y=Math.PI/2-s.players[q.owner].angle
   obj.scale.setScalar(.91+Math.sin(t*20)*.049)
   object(k+'scan','box','#4bffff',q.x,1+.77*Math.sin(t*9),q.z,1,true).scale.set(1.6,.091,1.6)
 }
 // Four original Xunks: bounded transient visuals from the authoritative engine.
 const all918=overview||replay||!!room?.watch||s.spectatorLocal,canPhase918=q=>all918||((q.voidPhase??q.phase??0)===(me.voidPhase||0));
 for(const q of s.prismaCasts||[]){if(!canPhase918(q)||!all918&&!inView(q))continue;const key='prismaCast919-'+q.id;seen.add(key);if(typeof prismaCastModel==='function'){const o=objects[key]??=prismaCastModel(scene,q);o.userData.prismaCastAnimate?.(t,s.t,q);}}
 for(const q of s.prismaZones||[]){if(!canPhase918(q)||!all918&&!inView(q))continue;const key='prismaZone918-'+q.id;seen.add(key);if(typeof prismaZoneModel==='function'){const o=objects[key]??=prismaZoneModel(scene,q.color);o.position.set(q.x,.03,q.z);o.scale.set(q.r,1,q.r);o.userData.prismaZoneAnimate?.(t,q.angle+Math.max(0,q.shots-1)*Math.PI/5,s.t-q.start);}}
 for(const q of s.tremorWaves||[]){if(!canPhase918(q)||!all918&&!inView(q))continue;const key='tremorWave918-'+q.id;seen.add(key);if(typeof tremorWaveModel==='function'){const o=objects[key]??=tremorWaveModel(scene,q);o.userData.tremorWaveAnimate?.(q,t);}}
 for(const q of s.tremorZones||[]){if(!canPhase918(q)||!all918&&!inView(q))continue;const key='tremorZone918-'+q.id;seen.add(key);if(typeof tremorZoneModel==='function'){const o=objects[key]??=tremorZoneModel(scene,q);o.userData.tremorZoneAnimate?.(q,t);}}
 for(const q of s.lacreStrips||[]){if(!canPhase918(q)||!all918&&!inView(q)&&!inView({x:(q.x+q.ex)/2,z:(q.z+q.ez)/2})&&!inView({x:q.ex,z:q.ez}))continue;const key='lacreStrip918-'+q.id;seen.add(key);if(typeof lacreStripModel==='function'){const o=objects[key]??=lacreStripModel(scene,q);o.userData.lacreStripAnimate?.(q,t);}}
 for(const q of s.carretelThreads||[]){if(!canPhase918(q)||!all918&&!inView(q)&&!(q.points||[]).some(inView))continue;const key='carretelThread919-'+q.id;if(typeof carretelThreadModel==='function'){seen.add(key);const o=objects[key]??=carretelThreadModel(scene,q);o.userData.carretelThreadAnimate?.(q,t,s.t);}}
 for(const p of s.players){if(!p.carretelLink||!canPhase918(p)||!all918&&!A.canSee(me,p))continue;
   for(const q of A.carretelConnected?.(s,p)||[]){if(q===p||!all918&&!A.canSee(me,q))continue;const key='carretelLink918-'+p.id+'-'+q.id,dx=q.x-p.x,dz=q.z-p.z,beam=object(key,'box',p.carretelLink.color,(p.x+q.x)/2,.43,(p.z+q.z)/2,1,true);beam.scale.set(Math.hypot(dx,dz),.035,.055);beam.rotation.y=-Math.atan2(dz,dx);}
 }
 // Opaque irregular school-glue splats, not dimensional holes.
 for(const q of s.pixelZones||[]){if((!overview&&!inView(q))||q.phase!==(me.voidPhase||0)&&!overview)continue;const key='pixelZone'+q.id;seen.add(key);const o=objects[key]??=pixelZoneModel(scene,q.color);o.position.set(q.x,.04,q.z);o.scale.set(q.r,1,q.r);o.userData.pixelZoneAnimate?.(t);}
 for(const q of s.storms)if(q.fumCloud&&(overview||inView(q))){const k='fumCloud'+q.id;seen.add(k);const o=objects[k]??=fumCloudModel(scene,q.color);o.position.set(q.x,.03,q.z);o.scale.set(q.r,1.5,q.r);o.rotation.y=t*.15;o.userData.fumCloudAnimate?.(t);const rk=k+'ring';seen.add(rk);const rr=objects[rk]??=ring(scene,q.r,'#a99bce',.45,.08);rr.position.set(q.x,.04,q.z);}
 for(const q of s.storms)if(q.felixField&&(overview||inView(q))){
   const key='felixField'+q.id,col=q.color||'#78e8ff',points=[];
   for(let i=0;i<3;i++){const angle=i*Math.PI*2/3+t*.28,x=q.x+Math.cos(angle)*q.r*.77,z=q.z+Math.sin(angle)*q.r*.77;points.push({x,z});const star=object(key+'star'+i,'gem',col,x,.57+.10*Math.sin(t*5+i),z,.64,true);star.rotation.y=t*2;}
   for(let i=0;i<3;i++){const a=points[i],b=points[(i+1)%3],beam=object(key+'beam'+i,'box',col,(a.x+b.x)/2,.10,(a.z+b.z)/2,1,true);beam.scale.set(A.dist(a,b),.04,.085);beam.rotation.y=-Math.atan2(b.z-a.z,b.x-a.x);}
   const core=object(key+'core','gem','#ffde87',q.x,.65+.14*Math.sin(t*6),q.z,.62,true);core.rotation.y=t*3;
   const k=key+'ring';seen.add(k);const rr=objects[k]??=ring(scene,q.r,col,.65,.08);rr.position.set(q.x,.06,q.z);
 }
 for(const q of s.storms)if(q.tolGlue&&(overview||inView(q))){
   const k='tolGlue'+q.id,col=q.color||'#fff5df',fade=Math.min(1,q.life/.5);
   const core=object(k,'orb',col,q.x,.035,q.z,1);core.scale.set(q.r*1.85*fade,.075,q.r*1.65*fade);
   for(let j=0;j<7;j++){const a=j*2.399,r=q.r*(.47+.13*(j%3)),drop=object(k+'drop'+j,'orb',col,q.x+Math.cos(a)*r,.038,q.z+Math.sin(a)*r,1);drop.scale.set(q.r*.75*fade,.055,q.r*.57*fade);drop.rotation.y=a;}
   for(let j=0;j<4;j++){const a=j*1.8+.4,o=object(k+'shine'+j,'orb','#fffefa',q.x+Math.cos(a)*q.r*.43,.087,q.z+Math.sin(a)*q.r*.43,1,true);o.scale.set(.32*fade,.022,.095*fade);o.rotation.y=a;}
 }
 for(const q of s.storms)if(q.pulsoCorridor){
   const k='pulsoWind'+q.id,points=q.points||[{x:q.x,z:q.z}];
   for(let i=0;i<points.length;i++){const p=points[i];const rr=q.r||1.15;const key=k+'ring'+i;seen.add(key);const disc=objects[key]??=ring(scene,rr,'#8ce9ff',.38,.09);disc.position.set(p.x,.09,p.z);}
   for(let j=0;j<8;j++){const u=((j/8+t*.4)%1)*Math.max(0,points.length-1),i=Math.min(points.length-1,Math.floor(u)),a=points[i],b=points[Math.min(points.length-1,i+1)],f=u-i,xx=a.x+(b.x-a.x)*f,zz=a.z+(b.z-a.z)*f;const o=object(k+j,'orb','#88edff',xx,.15+.08*Math.sin(t*4+j),zz,.35,true);o.scale.set(.25,.12,.65);o.rotation.y=Math.atan2(b.x-a.x,b.z-a.z)}
 }
 for(const q of s.storms)if(q.superKind&&!q.pulsoCorridor&&(overview||inView(q))){
   const k='newField'+q.id,fire=q.superKind==='foster'||q.superKind==='snFirewall';
   if(['snMudPool','snLava','snHole'].includes(q.superKind)){
     const lava=q.superKind==='snLava',hole=q.superKind==='snHole',color=lava?'#ff6324':hole?'#8b5cf6':'#80512d';
     object(k+'base','cyl',hole?'#160924':lava?'#7f2513':'#4b3220',q.x,.08,q.z,1).scale.set(q.r*2,.12,q.r*2);
     for(let j=0;j<12;j++){const a=j*Math.PI/6+t*(hole?2:.3),r=q.r*(.35+.5*(j%3)/3);object(k+j,hole?'gem':'orb',color,q.x+Math.cos(a)*r,.16+.17*Math.sin(t*6+j),q.z+Math.sin(a)*r,.29,true);}
   }else if(fire){
     for(let j=0;j<10;j++){const a=j*2.399,r=q.r*(.25+.65*(j%5)/5),h=.6+.8*(.5+.5*Math.sin(t*12+j));const f=object(k+j,'cone',j%3?'#ff7020':'#ffe497',q.x+Math.cos(a)*r,h*.5,q.z+Math.sin(a)*r,.55,true);f.scale.y=h;}
   }else{
     object(k+'base','cyl','#314278',q.x,.18,q.z,1.1).scale.set(1.1,.4,1.1);
     object(k+'pole','cyl','#a9dfff',q.x,.9,q.z,.5).scale.set(.45,1.3,.45);
     object(k+'core','gem','#fff277',q.x,1.65+.1*Math.sin(t*9),q.z,.8,true).rotation.y=t*6;
     for(let j=0;j<4;j++){const a=t*5+j*Math.PI/2;object(k+'spark'+j,'gem','#a5ffff',q.x+Math.cos(a)*.65,1.62,q.z+Math.sin(a)*.65,.2,true)}
   }
 }
 for(const q of s.storms)if(q.valPool){const k="valpool"+q.id;for(let j=0;j<4;j++){const key=k+":"+j;seen.add(key);const o=objects[key]??=ring(scene,q.r*(1-j*.21),j===0?'#e8ffff':q.color,.65,.10);o.position.set(q.x,.06+j*.02,q.z);o.scale.setScalar(1+.07*Math.sin(t*5+j));}for(let j=0;j<12;j++){const a=j*Math.PI/6+t*(q.valPhase===1?3:1),r=q.r*(.65+.18*Math.sin(t*3+j));object(k+'foam'+j,'orb',j%3?'#d9ffff':q.color,q.x+Math.cos(a)*r,.13+.1*Math.sin(t*5+j),q.z+Math.sin(a)*r,.14,true);}for(const b of s.storms)if(b.valPool&&A.attackSourceKey(b)===A.attackSourceKey(q)&&b.id>q.id&&A.dist(q,b)<=6){for(let j=1;j<8;j++){const f=j/8;object(k+'link'+b.id+':'+j,'orb',q.color,q.x+(b.x-q.x)*f,.12+.07*Math.sin(t*8-j),q.z+(b.z-q.z)*f,.12,true);}}}
 for(const q of s.storms)if(q.collapse){const key='collapse'+q.id;object(key,'orb',q.color,q.x,1,q.z,.9+(2-q.life)*.65,true);for(let j=0;j<18;j++){const a=j*2.399+t*5,r=q.r*(.2+.8*((j/18+t*.5)%1));object(key+j,'gem',q.color,q.x+Math.cos(a)*r,.25+j%4*.35,q.z+Math.sin(a)*r,.25,true);}}
 for(const q of s.storms)if(q.numeral===7||q.foster){const k='field'+q.id,c=q.color||'#ff7020';for(let j=0;j<2;j++){const key=k+'ring'+j;seen.add(key);const o=objects[key]??=ring(scene,q.r*(1-j*.15),c,.85,.12);o.position.set(q.x,.07+j*.06,q.z);o.scale.setScalar(1+.025*Math.sin(t*8+j));}if(q.numeral){const key=k+'number';seen.add(key);const o=objects[key]??=numberMesh(scene,7,c);o.position.set(q.x,.13,q.z);o.rotation.x=-Math.PI/2;o.scale.setScalar(q.r*1.1);}else{for(let j=0;j<24;j++){const a=j*2.399+t*.6,r=q.r*(.25+.7*(j%7)/7),h=.7+.8*(.5+.5*Math.sin(t*9+j));const o=object(k+'flame'+j,'cone',j%3===0?'#fff1a0':c,q.x+Math.cos(a)*r,h*.5,q.z+Math.sin(a)*r,.55,true);o.scale.set(.48,h,.48);object(k+'ember'+j,'gem','#ffcc65',o.position.x,h+((t*2+j*.13)%1)*1.8,o.position.z,.13,true);}}}
 for(const q of s.storms)if(q.astral){
   const c=A.astralColors[q.skin]||A.astralColors[0],k='astral'+q.id,phase=3-q.life;
   const core=object(k+'core','orb',q.skin===6?'#080510':c,q.x,.8,q.z,1.2+.3*Math.sin(t*8),true);core.scale.y*=.7;
   for(let j=0;j<30;j++){const a=j*Math.PI/15+t*(q.skin===7?-2:3),r=q.r*(.28+.7*((j%5)/5));
     const kind=q.skin===1?'cone':q.skin===4?'orb':q.skin===7?'box':'gem';
     const o=object(k+j,kind,j%4===0?'#fff4db':c,q.x+Math.cos(a)*r,.25+.8*(1-r/q.r)+.25*Math.sin(a*3),q.z+Math.sin(a)*r,.22+.14*Math.sin(phase*4+j),true);o.rotation.y=a;o.rotation.z=a;
   }
   for(let j=0;j<3;j++){const id=k+'ring'+j;seen.add(id);const o=objects[id]??=ring(scene,q.r*(.35+j*.3),c,.75,.09);o.position.set(q.x,.08+j*.15,q.z);o.rotation.y=t*(j+1);o.scale.setScalar(1+.05*Math.sin(t*8+j));}
 }
 for(const d of s.doors){
   const k='wall'+d.id,wide=d.w>d.h,up=Math.min(1,(d.duration-d.life)*6,d.life*4)
   if(d.pulsoBarrier){
     const col=d.color||'#b78cff';object(k,'box','#43336c',d.x,.82*up,d.z,1).scale.set(d.w,1.65*up,d.h);
     object(k+'face','box',col,d.x,1.03*up,d.z,1).scale.set(d.w+.04,.65*up,d.h+.04);
     object(k+'trim','box','#e7d0ff',d.x,1.68*up,d.z,1,true).scale.set(d.w+.08,.10*up,d.h+.08);
     for(let j=-2;j<=2;j++)object(k+'facet'+j,'gem','#dcb6ff',d.x+(wide?j*d.w/5:0),1.62*up,d.z+(wide?0:j*d.h/5),.32*up,true);
     continue;
   }
   object(k,'box',d.team?'#ae3141':'#1744ac',d.x,1.51*up,d.z,1).scale.set(d.w,3.02*up,d.h)
   object(k+'p','box',d.team?'#f85d48':'#3ec7ed',d.x,1.13*up,d.z,1).scale.set(wide?1.72:.52,2*up,wide?.52:1.72)
   object(k+'cap','box','#ffe990',d.x,3.03*up,d.z,1,true).scale.set(wide?1.85:.53,.05*up,wide?.53:1.85)
   object(k+'strip','box',d.team?'#ee4434':'#2485d9',d.x,3.07*up,d.z,1,true).scale.set(wide?1.64:.39,.07*up,wide?.39:1.64)
   object(k+'glass','box','#b0f9ff',d.x,2.23*up,d.z,1,true).scale.set(wide?1.16:.54,.56*up,wide?.54:1.16)
   object(k+'n','orb','#ffda31',d.x+(wide?.56:.27),1.2*up,d.z+(wide?.27:.56),.36*up,true)
 }
 function projectile(id,x,y,z,angle){
   seen.add(id)
   const pen=objects[id]??=pencil(scene)
   pen.position.set(x,y,z)
   pen.rotation.set(0,0,Math.PI)
   if(angle!=null){pen.rotation.order='YXZ';pen.rotation.set(Math.PI/2,Math.PI/2-angle,0)}
 }
 for(const d of s.drops){
   if(d.fumDrop){const k='fumDrop'+d.id;seen.add(k);const f=A.clamp(1-d.life/d.duration,0,1),o=objects[k]??=fumCloudModel(scene,d.color);o.position.set(d.fromX+(d.x-d.fromX)*f,.8+3.4*Math.sin(Math.PI*f),d.fromZ+(d.z-d.fromZ)*f);o.scale.setScalar(.55+.32*f);o.userData.fumCloudAnimate?.(t);const rk=k+'warn';seen.add(rk);const rr=objects[rk]??=ring(scene,d.r,'#a99bce',.65,.08);rr.position.set(d.x,.07,d.z);continue;}
   if(d.margotMagnet){const k='margotFlight'+d.id;seen.add(k);const f=A.clamp(1-d.life/d.duration,0,1),o=objects[k]??=margotMagnetModel(scene,!!s.players[d.owner]?.evolved);o.position.set(d.fromX+(d.x-d.fromX)*f,1+3.1*Math.sin(Math.PI*f),d.fromZ+(d.z-d.fromZ)*f);o.rotation.z=t*7;const rk=k+'warn';seen.add(rk);const rr=objects[rk]??=ring(scene,d.r,d.color,.65,.08);rr.position.set(d.x,.07,d.z);continue;}
   if(d.superKind){
     if(!overview&&!inView(d)&&!inView({x:d.fromX,z:d.fromZ}))continue;
     const f=A.clamp(1-d.life/d.duration,0,1),k='superDrop'+d.id;
     if(d.superKind==='snSword'){
       const y=.4+8*(1-f*f),blade=object(k+'blade','gem','#eff5ff',d.x,y,d.z,1,true);blade.scale.set(.28,1.85,.22);
       object(k+'guard','box',d.color,d.x,y+.91,d.z,.60,true).scale.set(.65,.12,.16);
       object(k+'handle','box','#73232a',d.x,y+1.15,d.z,.3).scale.set(.15,.4,.15);
       for(let j=1;j<4;j++)object(k+'trail'+j,'gem',d.color,d.x,y+j*.5,d.z,.18,true);
     }else if(d.superKind==='snLightning'){
       for(let j=0;j<6;j++)object(k+j,'gem',j%2?'#ffffa6':d.color,d.x+Math.sin(j*3+t*18)*.16,1+j*(1-f*.5),d.z,.24,true).scale.y=2;
     }else if(['snStone','snAcid','snMeteor','snWall','snTree','snMoonShard','snStar'].includes(d.superKind)){
       const y=.4+7*(1-f*f),kind=['snWall','snTree'].includes(d.superKind)?'box':d.superKind==='snAcid'?'orb':'gem';
       const o=object(k,kind,d.color,d.x,y,d.z,.95,true);o.rotation.y=f*3;o.scale.y=d.superKind==='snTree'?2.2:1.2;
       for(let j=1;j<=4;j++)object(k+'streak'+j,'gem',d.color,d.x,y+j*.6,d.z,.24,true);
     }else if(d.superKind==='snFirewall'){
       object(k,'cone',d.color,d.x,.4+f*.6,d.z,.6,true).scale.y=.8+f;
     }else if(d.superKind==='brasa'||d.superKind==='foster'||d.superKind==='dc'&&d.phase){
       for(let j=0;j<8;j++){const a=j*Math.PI/4+t*2,r=d.r*(.8-.5*f);const o=object(k+j,d.superKind==='dc'?'gem':'cone',j%2?d.color:'#ffe891',d.x+Math.cos(a)*r,.15+f*.7,d.z+Math.sin(a)*r,.2+.2*f,true);o.rotation.y=a;}
       if(d.superKind==='dc')object(k+'core','orb',d.color,d.x,.5,d.z,.6+.6*f,true);
     }else{
       const x=d.fromX+(d.x-d.fromX)*f,z=d.fromZ+(d.z-d.fromZ)*f,y=.8+4.6*Math.sin(Math.PI*f);
       const o=object(k,d.superKind==='cd'?'cyl':d.superKind==='zapp'?'gem':'orb',d.color,x,y,z,.8,true);o.rotation.z=f*Math.PI*4;
       if(d.superKind==='cd')o.scale.y=.23;
       for(let j=1;j<=5;j++){const a=Math.max(0,f-j*.036);object(k+'trail'+j,'gem',d.color,d.fromX+(d.x-d.fromX)*a,.8+4.6*Math.sin(Math.PI*a),d.fromZ+(d.z-d.fromZ)*a,.24/j,true);}
     }
     continue;
   }
   if(d.collectorBurst){
     const k='collectorBurst'+d.id,progress=A.clamp(1-d.life/d.duration,0,1);seen.add(k);const rr=objects[k]??=ring(scene,d.r,d.color,.78,.10);rr.position.set(d.x,.10,d.z);
     for(let i=0;i<6;i++){const a=i*Math.PI/3+t;const q=object(k+i,'gem',d.color,d.x+Math.cos(a)*d.r*(.85-progress*.55),.65+progress*.45,d.z+Math.sin(a)*d.r*(.85-progress*.55),.28,true);q.rotation.y=t*5;}
     object(k+'core','gem','#adff9a',d.x,1.0,d.z,.75+progress*.5,true);continue;
   }
   if(d.felixEcho){
     const k='felixEcho'+d.id;seen.add(k);const rr=objects[k]??=ring(scene,d.r,d.color,.7,.08);rr.position.set(d.x,.09,d.z);
     const core=object(k+'star','gem',d.color,d.x,.45+.17*Math.sin(t*20),d.z,.62,true);core.rotation.y=t*5;
     for(let i=0;i<5;i++){const ag=i*Math.PI*2/5+t;object(k+i,'gem','#fff3bb',d.x+Math.cos(ag)*d.r*.65,.25,d.z+Math.sin(ag)*d.r*.65,.20,true);}continue;
   }
   if(d.tolGlue){
     const f=A.clamp(1-d.life/d.duration,0,1),x=d.fromX+(d.x-d.fromX)*f,z=d.fromZ+(d.z-d.fromZ)*f,y=.6+Math.sin(Math.PI*f)*3.4;
     const key='tolWarn'+d.id;seen.add(key);const rr=objects[key]??=ring(scene,d.r,'#ffbc62',.66,.07);rr.position.set(d.x,.09,d.z);
     const glob=object('tolFlight'+d.id,'orb',d.color,x,y,z,1,true),size=d.power?1.3:.67;glob.scale.set(size,size*1.22,size*.88);
     object('tolFlightShine'+d.id,'orb','#ffffff',x+.12,y+.19,z+.10,size*.24,true);
     for(let j=1;j<4;j++){const a=Math.max(0,f-j*.055);object('tolTrail'+d.id+'-'+j,'orb',d.color,d.fromX+(d.x-d.fromX)*a,.6+Math.sin(Math.PI*a)*3.4,d.fromZ+(d.z-d.fromZ)*a,size*.45/j,true);}continue;
   }
   if(d.cdTerminal){
     const f=A.clamp(1-d.life/d.duration,0,1),x=d.fromX+(d.x-d.fromX)*f,z=d.fromZ+(d.z-d.fromZ)*f,y=.65+Math.sin(Math.PI*f)*6;
     const key='cdWarning'+d.id;seen.add(key);const r=objects[key]??=ring(scene,d.r,'#ff5848',.85,.09);r.position.set(d.x,.09,d.z);
     const inner=key+'inner';seen.add(inner);const rr=objects[inner]??=ring(scene,d.r,'#ffce65',.8,.06);rr.position.set(d.x,.1,d.z);rr.scale.setScalar(Math.max(.1,f));
     const o=object('cdFlight'+d.id,'cyl','#26354c',x,y,z,.8);o.rotation.z=f*Math.PI*4;object('cdCore'+d.id,'gem',d.color,x,y+.2,z,.55,true).rotation.y=t*9;
     for(let j=1;j<=5;j++){const a=Math.max(0,f-j*.035);object('cdTrail'+d.id+'-'+j,'orb',d.color,d.fromX+(d.x-d.fromX)*a,.65+Math.sin(Math.PI*a)*6,d.fromZ+(d.z-d.fromZ)*a,.25/j,true);}continue;
   }
   if(d.egg){
     const y=.32+3.31*(1-((.32-d.life)/.32)**2)
     object('egg'+d.id,'orb','#fff5d6',d.x,y,d.z,.56).scale.y=.771
     object('dot'+d.id,'orb','#e8ad44',d.x+.1,y+.16,d.z+.19,.17)
     continue
   }
   const q=Math.max(0,Math.min(1,1-d.life/(d.duration||.62))),phase=Math.min(1,q/.45)
   const x=d.fromX+(d.x-d.fromX)*phase,z=d.fromZ+(d.z-d.fromZ)*phase
   const y=d.numeral===6?(q<.45?1+q/.45*9:1+9*(1-((q-.45)/.55)**2)):.83+(1-q)*.58+Math.sin(q*Math.PI)*6
   if(d.numeral){const key='fall'+d.id;seen.add(key);const o=objects[key]??=numberMesh(scene,d.numeral,d.color);o.position.set(x,y,z);o.scale.setScalar(d.shock?3.5:d.numeral===6?1.8:1.4);o.rotation.y=t*3;if(d.numeral===6){for(let j=0;j<6;j++){const ang=j*Math.PI/3+t*5;object(key+"spark"+j,"gem",d.color,x+Math.cos(ang)*(d.shock?1.6:.65),y+.35*Math.sin(t*8+j),z+Math.sin(ang)*(d.shock?1.6:.65),.24,true);}for(let j=0;j<3;j++){const k=key+"target"+j;seen.add(k);const r=objects[k]??=ring(scene,d.r*(1-j*.25),d.color,.65,.08);r.position.set(d.x,.06+j*.02,d.z);r.scale.setScalar(.85+.15*Math.sin(q*8+j));}}}else if(d.color)object('fall'+d.id,d.cannon?(['box','cone','gem','orb','gem'][d.skin]||'gem'):'gem',d.color,x,y,z,.65,true);else projectile('fall'+d.id,x,y,z)
   const o=objects['fall'+d.id];o.rotation.z=d.numeral===6?0:(d.x>=d.fromX?-1:1)*Math.PI*Math.min(q*1.6,1)
   for(let i=0;i<5;i++){
     const pct=Math.max(0,q-.022*(i+1)),a=Math.min(1,pct/.67)
     object('trail'+d.id+'-'+i,'orb','#fff481',d.fromX+(d.x-d.fromX)*a,1+Math.sin(pct*Math.PI)*6,d.fromZ+(d.z-d.fromZ)*a,.23-i*.032,true)
   }
 }
 s.shots.forEach(b=>{if(!overview&&A.large(s.mode)&&!inView(b))return;
   if(b.britoDisc){const k='britoDisc921-'+b.id;seen.add(k);const o=objects[k]??=britoDiscModel(scene,b.color);o.position.set(b.x,1.12,b.z);o.scale.setScalar(b.britoSuper?1.35:.78);o.rotation.y=t*14;o.userData.britoDiscAnimate?.(t);return;}
   if(b.carretelThread&&typeof carretelNeedleModel==='function'){const k='carretelNeedle919-'+b.id;seen.add(k);const o=objects[k]??=carretelNeedleModel(scene,b.color);o.position.set(b.x,b.alt??1.10,b.z);o.rotation.y=Math.atan2(b.vx,b.vz);o.userData.carretelNeedleAnimate?.(t);return;}
   if(b.prismaShot&&typeof prismaShotModel==='function'){const k='prismaShot918-'+b.id;seen.add(k);const o=objects[k]??=prismaShotModel(scene,b.color,b.prismaShot);o.position.set(b.x,b.alt??1.15,b.z);o.rotation.y=Math.atan2(b.vx,b.vz);o.userData.prismaShotAnimate?.(t);return;}
   if((b.lacreTape||b.ticket?.lacreTape)&&typeof lacreShotModel==='function'){const k='lacreShot918-'+b.id;seen.add(k);const o=objects[k]??=lacreShotModel(scene,b.color);o.position.set(b.x,b.alt??1.15,b.z);o.rotation.y=Math.atan2(b.vx,b.vz);return;}

   if(b.pixelShot){if(b.pixelHidden)return;const key='pixelShot'+b.id;seen.add(key);const o=objects[key]??=pixelShotModel(scene,b.color);o.position.set(b.x,b.alt??1.15,b.z);o.rotation.y=Math.atan2(b.vx,b.vz);o.scale.setScalar(.65);o.userData.pixelShotAnimate?.(t);return;}
   if(b.origamiPlane){const key='origamiPlane'+b.id;seen.add(key);const o=objects[key]??=origamiPlaneModel(scene,b.color);o.position.set(b.x,b.alt??1.2,b.z);o.rotation.y=Math.atan2(b.vx,b.vz);o.rotation.z=.23*Math.sign(b.origamiTurn);o.scale.setScalar(.65);return;}
   if(b.blobChunk){const key='blobShot'+b.id;seen.add(key);const o=objects[key]??=blobChunkModel(scene,b.color);o.position.set(b.x,b.alt??1.1,b.z);o.rotation.y=t*7;o.rotation.z=t*4;o.scale.setScalar((b.r||.3)*2.6);return;}
   if(b.meyStar){const key='meyShot'+b.id;seen.add(key);const o=objects[key]??=meyStarModel(scene,b.color);o.position.set(b.x,b.alt??1.25,b.z);o.rotation.y=t*18;o.scale.setScalar(.50);return;}
   // Keep trails aligned with the projectile, including upward and downward casts.
   const aimed=b.alt!=null
   const ownView=!aerial671&&aimed&&!overview&&b.owner===me.id&&view66.first()
   if(ownView&&A.dist(b,me)<.54)return
   const shotPiece=!aimed?object:(id,kind,c,x,y,z,size,flat)=>{
     const lag=((b.x-x)*b.vx+(b.z-z)*b.vz)/Math.max(1,b.vx*b.vx+b.vz*b.vz)
     const distance=ownView?Math.hypot(x-me.x,z-me.z):5
     const launch=Math.max(0,1-distance/3)
     return object(id,kind,c,x-.37*launch*Math.sin(me.angle),
        y-.8+b.alt-lag*b.vy-.38*launch,z+.37*launch*Math.cos(me.angle),size*(1-.42*launch),flat)
   }
   if(b.ticket?.dose702){
    const w=b.r*2,k='dose702:'+b.id
    shotPiece(k,'orb','#fffae2',b.x,.8,b.z,w,true)
    for(let i=1;i<=4;i++)shotPiece(k+':'+i,'gem',b.color,b.x-b.vx*i*.013,.8+.087*Math.cos(t*9+i),b.z-b.vz*i*.013,w*(1-i*.18),true)
    return
   }
   if(b.iris611!=null){const k='iris611:'+b.id,glow=shotPiece(k,'orb',b.color,b.x,.84,b.z,b.power?.52:.34,true);glow.scale.z*=3.4;glow.rotation.y=Math.atan2(b.vx,b.vz);for(let i=1;i<=5;i++)shotPiece(k+':'+i,'orb',i===1?'#fff9ca':b.color,b.x-b.vx*.014*i,.84,b.z-b.vz*.014*i,.235-i*.031,true);return}
   if(b.dedePulse901){const k='dedePulse'+b.id,col=b.color||'#ffe37c',n=Math.hypot(b.vx,b.vz)||1,a=Math.atan2(b.vx,b.vz);const o=shotPiece(k,'orb',col,b.x,.19,b.z,.62,true);o.scale.set(.42,.065,.68);o.rotation.y=a;for(let i=1;i<=3;i++){const q=shotPiece(k+':'+i,'orb',i%2?col:'#fff1ab',b.x-b.vx*i*.018,.15,b.z-b.vz*i*.018,.39/i,true);q.scale.y=.09;}return;}
   if(b.fantomBolt){const k='fantomBolt'+b.id,c=b.color||'#b9e7ff',core=shotPiece(k,'orb',c,b.x,.88,b.z,.55,true);core.scale.z*=1.7;core.rotation.y=Math.atan2(b.vx,b.vz);
     shotPiece(k+'eye','gem','#fff4ff',b.x,.88,b.z,.26,true).rotation.y=t*9;
     for(let i=1;i<=4;i++)shotPiece(k+'tail'+i,'orb',i%2?c:'#d6b7ff',b.x-b.vx*.024*i,.83+Math.sin(t*13+i)*.06,b.z-b.vz*.024*i,.27/i,true);return;}
   if(b.collectorBolt){const k='collectorBolt'+b.id,core=shotPiece(k,'gem',b.color,b.x,.85,b.z,.70,true);core.rotation.y=t*8;
     for(let i=1;i<=4;i++)shotPiece(k+i,'orb',i%2?b.color:'#fff1ba',b.x-b.vx*.025*i,.83,b.z-b.vz*.025*i,.29/i,true);return;}
   if(b.felixComet){
     const k='felixComet'+b.id,angle=Math.atan2(b.vx,b.vz),core=shotPiece(k,'gem',b.color,b.x,.90,b.z,.72,true);core.rotation.y=t*7;
     for(let i=1;i<=5;i++)shotPiece(k+'tail'+i,'orb',i%2?b.color:'#fff3c2',b.x-b.vx*.027*i,.86,b.z-b.vz*.027*i,.34/i,true);
     return;
   }
   if(b.shvMain||b.shvRocket||b.shvEcho){
     const key='shvProjectile'+b.id,n=Math.hypot(b.vx,b.vz)||1,dx=b.vx/n,dz=b.vz/n,angle=Math.atan2(dx,dz),col=b.color||'#55e9f7';
     const body=shotPiece(key,b.shvRocket?'cyl':'orb',col,b.x,.82,b.z,1,true);body.scale.set(b.shvRocket?.26:.35,b.shvRocket?.66:.29,b.shvRocket?.26:.57);body.rotation.order='YXZ';body.rotation.y=angle;if(b.shvRocket)body.rotation.x=Math.PI/2;
     if(b.shvRocket){const tip=shotPiece(key+'tip','cone','#fff7c9',b.x+dx*.30,.82,b.z+dz*.30,.29,true);tip.rotation.order='YXZ';tip.rotation.set(Math.PI/2,angle,0);const fin=shotPiece(key+'fin','box','#a7ffee',b.x-dx*.22,.82,b.z-dz*.22,1,true);fin.scale.set(.45,.07,.2);fin.rotation.y=angle;}
     for(let j=1;j<=4;j++)shotPiece(key+'trail'+j,'orb',j%2?'#fff6af':col,b.x-dx*j*.24,.80,b.z-dz*j*.24,.28/j,true);
     return;
   }
   if(b.pulsoJet||b.pulsoSpark){
     if(b.pulsoDelay>0)return;
     const k='pulsoShot'+b.id,jet=!!b.pulsoJet,angle=Math.atan2(b.vx,b.vz),n=Math.hypot(b.vx,b.vz)||1,dx=b.vx/n,dz=b.vz/n;
     const col=jet?'#9ff1ff':'#ffe08d',glow=shotPiece(k,jet?'orb':'gem',col,b.x,.8,b.z,1,true);
     glow.scale.set(jet?.36:.35,jet?.23:.40,jet?.90:.55);glow.rotation.y=angle;
     shotPiece(k+'core','gem','#fffdeb',b.x+dx*.15,.88,b.z+dz*.15,.18,true).rotation.y=t*9;
     for(let j=1;j<=4;j++){const tail=shotPiece(k+'tail'+j,'orb',col,b.x-dx*j*.25,.78,b.z-dz*j*.25,.25/j,true);tail.scale.z*=1.6;tail.rotation.y=angle}
     return;
   }
   if(b.sinalNeedle){
     const k='sinalNeedle'+b.id,angle=Math.atan2(b.vx,b.vz),n=Math.hypot(b.vx,b.vz)||1,dx=b.vx/n,dz=b.vz/n
     const steel=shotPiece(k,'box',b.return?'#73eaff':'#f8ce63',b.x,.79,b.z,1,true);steel.scale.set(.13,.13,1.15);steel.rotation.y=angle
     const tip=shotPiece(k+'tip','cone','#fff4ca',b.x+dx*.67,.79,b.z+dz*.67,.23,true);tip.rotation.order='YXZ';tip.rotation.set(Math.PI/2,angle,0)
     const eye=shotPiece(k+'eye','orb','#223b59',b.x-dx*.52,.79,b.z-dz*.52,.22);eye.scale.y=.55
     // Visible thread links the needle to Zíper on both legs of its existing flight.
     // Presentation only: it never changes collisions, damage or trajectory.
     const owner=b.shvCloneId!=null?s.clones.find(q=>q.shvClone&&q.id===b.shvCloneId&&q.life>0):s.players.find(p=>p.id===b.owner)
     if(owner&&!owner.dead&&(A.canSee(me,owner)||room?.watch||s.spectatorLocal)){
       const ax=owner.x,az=owner.z,ex=b.x,ez=b.z,dist=Math.hypot(ex-ax,ez-az)
       if(dist>.16){
         const normalX=-(ez-az)/dist, normalZ=(ex-ax)/dist
         const curve=Math.min(.64,dist*.09)*Math.sin(t*5+b.id)
         const point=f=>({x:ax+(ex-ax)*f+normalX*Math.sin(f*Math.PI)*curve,z:az+(ez-az)*f+normalZ*Math.sin(f*Math.PI)*curve,y:.79-.16*Math.sin(f*Math.PI)})
         let from=point(0)
         for(let j=1;j<=6;j++){const to=point(j/6),ox=to.x-from.x,oz=to.z-from.z,oy=to.y-from.y,len=Math.hypot(ox,oy,oz)
           const thread=object(k+'thread'+j,'box',b.return?'#71f9ef':'#ffd278',(from.x+to.x)/2,(from.y+to.y)/2,(from.z+to.z)/2,1,true)
           thread.scale.set(.045,.045,len+.018);thread.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(ox,oy,oz).normalize());from=to
         }
       }
     }
     for(let j=1;j<=2;j++)shotPiece(k+'trail'+j,'gem',b.color,b.x-dx*.3*j,.79,b.z-dz*.3*j,.15/j,true)
     return
   }
   if(b.batuqueNote){
     if(b.pulsoDelay>0)return;
     const k='batuqueNote'+b.id,r=b.r,col=b.color||'#ffdb73',y=.84+.12*Math.sin(t*10+b.noteSide);
     const head=shotPiece(k,'orb',col,b.x,y,b.z,r*1.6,true);head.scale.set(r*1.6,r*.95,r*1.15);
     const stem=shotPiece(k+'stem','box',col,b.x+r*.48,y+r*.84,b.z,1,true);stem.scale.set(r*.19,r*1.43,r*.19);
     const flag=shotPiece(k+'flag','orb',col,b.x+r*.82,y+r*1.39,b.z,r*.9,true);flag.scale.set(r*.9,r*.39,r*.28);flag.rotation.z=-.42;
     for(let j=1;j<=3;j++)shotPiece(k+'trail'+j,'orb',col,b.x-b.vx*.016*j,y,b.z-b.vz*.016*j,r*.28/j,true);
     return;
   }
   if(b.sinalWave){
     const k='sinalWave'+b.id,angle=Math.atan2(b.vx,b.vz),o=shotPiece(k,'orb',b.color,b.x,.68,b.z,1,true)
     o.scale.set(b.r*2.1,.22,.46);o.rotation.y=angle
     for(let j=-1;j<=1;j++)shotPiece(k+'pulse'+j,'gem',j?'#e3b8ff':'#fff2bb',b.x+Math.cos(angle)*b.r*.6*j,.89,b.z-Math.sin(angle)*b.r*.6*j,.19,true)
     return
   }
   if(b.sortep){
     const k='sortepShot'+b.id,angle=Math.atan2(b.vz,b.vx),knife=['knife','sword','spear'].includes(b.sortep),flame=b.sortep==='blackfire',ray=b.sortep==='ray'||b.sortep==='wand'||b.sortep==='chain';
     const v=shotPiece(k,knife||ray?'gem':'orb',flame?'#16091f':knife?'#e9f6ff':b.color,b.x,.84,b.z,b.sortep==='iceOrb'?1.10:.48,true);
     core62(v,flame?'#481561':knife?'#ceebf9':b.color,knife?'blade':flame?'void':'metal')
     if(knife||ray){v.scale.set(.25,.15,1.12);v.rotation.y=Math.PI/2-angle;}
     if(knife)shotPiece(k+'hilt','box','#b87926',b.x-Math.cos(angle)*.45,.84,b.z-Math.sin(angle)*.45,.18,true);
     if(flame){shotPiece(k+'aura','gem','#8538cf',b.x,.84,b.z,.69,true).rotation.y=t*11;v.scale.set(.45,.62,.45);}
     for(let j=1;j<=3;j++)shotPiece(k+'trail'+j,'orb',flame?'#7643a6':b.color,b.x-b.vx*.022*j,.83,b.z-b.vz*.022*j,.27/j,true);
     return;
   }
   if(b.superKind==='bubble'||b.superKind==='venom'){
     const bubble=b.superKind==='bubble',k='specialShot'+b.id,angle=Math.atan2(b.vz,b.vx);
     const core=shotPiece(k,bubble?'orb':'gem',bubble?'#86f6ff':'#b06aff',b.x,.85,b.z,bubble?1.3:.7,true);
     if(!bubble){core.scale.set(.5,.5,1.65);core.rotation.y=Math.PI/2-angle;}
     else {shotPiece(k+'shine','orb','#eaffff',b.x-.2,1.13,b.z-.2,.27,true);}
     for(let j=1;j<=5;j++)shotPiece(k+'tail'+j,'orb',b.color,b.x-b.vx*.025*j,.75,b.z-b.vz*.025*j,.3/j,true);
     return;
   }
   if(b.orbit){const c=b.color,a=t*17+b.id;for(let j=0;j<2;j++){const ang=a+(j?1:-1)*.72;const o=shotPiece('orbit'+b.id+'-'+j,'box',c,b.x+Math.cos(ang)*.25,.85,b.z+Math.sin(ang)*.25,1,true);o.scale.set(.66,.13,.23);o.rotation.y=-ang;}shotPiece('orbitHub'+b.id,'gem',b.skin===5?'#fff1d2':'#ffffff',b.x,.88,b.z,.23,true);for(let j=1;j<=5;j++)shotPiece('orbitTrail'+b.id+'-'+j,'orb',c,b.x-b.vx*.014*j,.82,b.z-b.vz*.014*j,.24/j,true);return;}
   if(b.gente){const c=b.color;shotPiece('genteCore'+b.id,'orb',c,b.x,.9,b.z,.68,true);for(let j=0;j<8;j++){const a=j*Math.PI/4+t*8;shotPiece('genteRay'+b.id+'-'+j,'gem',j%2?c:'#fff8d2',b.x+Math.cos(a)*.43,.9+Math.sin(a)*.35,b.z+Math.sin(a)*.43,.19,true);}for(let j=1;j<=4;j++)shotPiece('genteTail'+b.id+'-'+j,'orb',c,b.x-b.vx*.025*j,.85,b.z-b.vz*.025*j,.35/j,true);return;}
   if(b.remote){const c=b.color;shotPiece('remote'+b.id,['box','cone','gem','orb','gem'][b.skin]||'box',c,b.x,.85,b.z,.55,true).rotation.y=t*8;for(let j=0;j<3+b.skin;j++)shotPiece('remoteTrail'+b.id+'-'+j,'orb',c,b.x-b.vx*.015*j,.85,b.z-b.vz*.015*j,.19,true);return;}
   if(b.egg){
     const o=shotPiece('shotEgg'+b.id,'orb','#fff5dc',b.x,.82,b.z,.47);core62(o,'#fff1cc','egg');o.scale.y=.674;o.rotation.x=t*15
     shotPiece('yolk'+b.id,'orb','#f7bb37',b.x-b.vx*.019,.82,b.z-b.vz*.019,.26,true)
     return
   }
   if(b.pencil){projectile('pen'+b.id,b.x,.83,b.z,Math.atan2(b.vz,b.vx));return}
   if(b.flavor!=null){liquidShot(b,shotPiece,t);return}
   const caster=s.players[b.owner]
   if(caster.skin===8)shotPiece("nova"+b.id,"gem","#8335ff",b.x,.79,b.z,.856,true).rotation.y=t*12
   if(caster.skin||caster.hero>=11){
     const color=b.color||A.heroes[caster.hero].superColor
     const style=caster.skin||caster.hero%4+4
     const bolt=shotPiece('skill'+b.id,style%3===0?'gem':'orb',color,b.x,.798,b.z,.518,true)
     core62(bolt,color,[18,19].includes(caster.hero)?caster.hero===19?'fire':'void':'metal')
     bolt.scale.z=.878;bolt.rotation.y=Math.PI/2-Math.atan2(b.vz,b.vx);bolt.rotation.z=t*(style+2)
     for(let i=1;i<=2;i++)shotPiece('spark'+b.id+'s'+i,style%2?'gem':'orb',i===1?'#fff6c7':color,b.x-b.vx*.022*i,.828+.154*Math.sin(t*14+i),b.z-b.vz*.022*i,.331/i,true)
     return
   }
   const c=b.color||(b.power?'#ffee20':s.players.find(p=>p.id===b.owner).team===own?'#22faff':'#ff355e')
   const bolt=shotPiece('b'+b.id,'orb',c,b.x,.74,b.z,b.r*2.56,true)
   core62(bolt,c,caster.hero===3?'fire':caster.hero===4?'void':'metal')
   bolt.rotation.y=Math.atan2(b.vx,b.vz);bolt.scale.z*=1.32
   const core=shotPiece('t'+b.id,'gem','#fff',b.x-b.vx*.019,.76,b.z-b.vz*.019,b.r*1.27,true)
   core.rotation.y=bolt.rotation.y;core.scale.z*=3.4
 })
 if(s.mode===4)for(const [i,q] of s.tiles.entries()){
   const k='tile'+i
   object(k,'box','#415480',q.x,.041,q.z,1).scale.set(2.23,.072,2.23)
   const tile=object(k+'c'+q.owner,'box',['#ece6b9','#1a9aff','#f73f52'][q.owner+1],q.x,.088,q.z,1)
   tile.scale.set(2.06,.05,2.06)
   object(k+'gem'+q.owner,'box',['#f9f0dc','#a0f9ff','#ffce95'][q.owner+1],q.x,.122,q.z,1,true).scale.set(.69,.033,.69)
   objects[k+'gem'+q.owner].rotation.y=Math.PI/4
 }
 if(s.fragment&&!s.fragment.found){
   const q=s.fragment
   const crystal=object('memory','gem','#5bffea',q.x,.9+.24*Math.cos(t*4),q.z,.89,true)
   crystal.rotation.y=t*3;crystal.scale.y=1.2
 }
 if(s.mode===9){
   const q=s.target,y=1+.24*Math.sin(t*6)
   object('drone','orb','#302249',q.x,y,q.z,1.45).scale.y=.9
   object('lens','orb','#ffcd24',q.x,y+.34,q.z+.36,.56,true)
   for(const i of [-1,1])object('rotor'+i,'box','#fff',q.x+i*.82,y+.25,q.z,1).scale.set(.75,.116,.24)
 }
 // Abre Alas uses the authoritative live passage: never delays or changes collision.
 for(const passage of s.sinalPassages||[]){
   if(passage.until<=t||(!overview&&!inView(passage.wall)))continue;
   const key='zipPass686:'+passage.wall.id+':'+passage.until;seen.add(key);
   const fx=objects[key]??=createZipPass686(scene,s,passage);
   poseZipPass686(fx,passage,t,settings.quality==='Baixa');
 }
 if(scene.userData.water62)scene.userData.water62.value=s.t
 scene.userData.updateWalls61(s)
 if(s.mode===18)for(const q of s.vaults){const id='vault'+q.team,col=q.team?'#b73549':'#187ac7';object(id,'box',col,q.x,1,q.z,1).scale.set(2.8,2,2.5);const sign=q.team?-1:1,hit=Math.max(0,1-(s.t-(q.lastHit??-10))/.32);object(id+'door','box','#344359',q.x+sign*1.43,1,q.z,1).scale.set(.15,1.65,2.15);object(id+'lock','orb','#ffd34d',q.x+sign*1.57,1,q.z,.6);if(hit>0&&Math.cos((1-hit)*12)>-.35)object(id+'hit','box','#ff172b',q.x,1,q.z,1,true).scale.set(2.85+hit*.2,2.05+hit*.2,2.55+hit*.2);object(id+'base','box','#e4b64d',q.x,.13,q.z,1).scale.set(3.2,.25,2.9);}
 if(s.mode===2)animateBall(s,object,dt)
 else if(s.mode===25)footballView804.ball(scene,s,dt,replay);
 if(s.evoZones?.length||s.traps701?.length)evoField701(s,object)
 let skinKOCount800=0;const skinKOLow800=settings.quality==='Baixa',skinKOSpectator800=overview||room?.watch||s.spectatorLocal;
 for(const f of s.fx)if(overview||!A.large(s.mode)||inView(f)){
   if(f.pixelWarp){const key='pixelWarp'+f.id;seen.add(key);const o=objects[key]??=pixelWarpModel(scene,f.color);o.position.set(f.x,.04,f.z);o.userData.pixelWarpAnimate?.(t,1-Math.max(0,f.time)/.48);continue;}
   if(f.skinKO800!=null){
     if(skinKOCount800<(skinKOLow800?3:6)&&A.skinKOVisible800?.(f,me,skinKOSpectator800)&&
       (skinKOSpectator800||aerial671||view66.visible(s,me,f,1.2))&&A.skinKODraw3D800?.(f,object,skinKOLow800))skinKOCount800++;
     continue;
   }
   if(f.dedeStomp901){const u=1-Math.max(0,f.time)/.65,r=Math.max(.2,f.n*Math.max(.12,u));for(let j=0;j<16;j++){const a=j*Math.PI/8;const v=object('dedeStomp'+f.id+':'+j,'gem',j%2?'#fff5c1':(f.color||'#ffb946'),f.x+r*Math.cos(a),.15+.40*Math.sin(u*Math.PI),f.z+r*Math.sin(a),.25*(1-u*.7),true);v.rotation.y=-a;}for(let j=0;j<5;j++){const k=j/5,x=f.fromX+(f.x-f.fromX)*k,z=f.fromZ+(f.z-f.fromZ)*k,q=object('dedeSteps'+f.id+':'+j,'orb','#f1b66c',x,.07,z,.35*(1-u),true);q.scale.y=.06;}}
   animateImpact(f,object);
 }
 for(const id in objects)if(!seen.has(id)){const o=objects[id];scene.remove(o);if(!recyclePrimitive702(o))disposeTransientRenderObject(o);delete objects[id]}
 if(renderer){
   const fps=!overview&&!replay&&!aerial671
   meadow66.frame(scene,s,me,fps)
   scene.fog=fps?scene.userData.fog66:null
   if(fps){
     arenaSkyFPS(scene,chase3.lens)
     const local=actors[me.id]
     if(view66.first())local.a.visible=local.circle.visible=local.shield.visible=local.shadow.visible=false
   }
   if(!fps&&scene.userData.fpsSky)scene.userData.fpsSky.visible=false
   const coverScale=(overview||aerial671)&&!replay?.39:1
   if(scene.userData.coverScale702!==coverScale){
     scene.userData.coverScale702=coverScale
     for(const obj of scene.children)if(obj.name.startsWith('Cover '))obj.scale.y=coverScale
   }
   A.sinalRender?.(s,scene)
   safeFog704.update(scene,s,fps?chase3.lens:camera);
   const restorePrimitives=preparePrimitiveBatches702(scene,objects)
   try{renderer.render(scene,fps?chase3.lens:camera)}finally{restorePrimitives()}
   if(fps&&view66.first())castHands66.render(s,me,u)
 }
 if(!replay)drawHUD(s,me,u,team,overview)
}

function orbeRig(a,body,head,skin){
 const palettes={0:['#352064','#ffcc50','#70faff','#171029'],1:['#a83212','#ffd35b','#fff3a1','#62200d'],4:['#527d92','#e4ffff','#a6ffff','#254456'],5:['#172a59','#e9bc69','#75cfff','#101a3d'],6:['#190b29','#a73bdc','#ff67ef','#080510'],7:['#684322','#f1c66c','#fff2ad','#342017']};
 const [cloth,trim,light,shadow]=palettes[skin]||palettes[0],legs=[];
 const mesh=(g,k,c,x,y,z,w,h,d,glow=false)=>shape(g,k,c,x,y,z,w,h,d,glow);
 head.position.y=1.38;
 // Layered wizard robe, floating boots, embroidered collar and cape.
 mesh(body,'cone',cloth,0,.57,0,1.45,1.18,1.13);
 mesh(body,'cyl',trim,0,.06,0,1.39,.095,1.08);
 mesh(body,'orb',cloth,0,.88,0,.92,.77,.78);
 mesh(body,'cyl',shadow,0,.57,0,.94,.15,.83);
 mesh(body,'gem',trim,0,.58,.46,.28,.27,.13);
 mesh(body,'gem',light,0,.58,.54,.13,.15,.08,true);
 mesh(body,'box',shadow,0,.64,-.43,1.03,1.04,.13).rotation.x=-.19;
 for(const i of [-1,1]){
  mesh(body,'orb',cloth,i*.57,.89,0,.51,.66,.52).rotation.z=i*.35;
  mesh(body,'cyl',trim,i*.72,.66,.12,.37,.13,.37).rotation.z=i*.45;
  mesh(body,'orb',shadow,i*.74,.57,.18,.32,.31,.32);
  mesh(body,'gem',trim,i*.37,1.12,.26,.28,.38,.22).rotation.z=i*.35;
  mesh(body,'orb',shadow,i*.28,-.04,.15,.35,.24,.48);
 }
 // Expressive mysterious face under a broad pointed hat.
 mesh(head,'orb',shadow,0,.04,0,1.14,.91,.98);
 for(const i of [-1,1]){
  mesh(head,'orb',light,i*.23,.08,.46,.22,.28,.09,true);
  mesh(head,'orb','#ffffff',i*.23-.035,.14,.51,.065,.08,.025,true);
  mesh(head,'box',trim,i*.23,.29,.43,.27,.075,.12).rotation.z=-i*.22;
 }
 mesh(head,'cyl',shadow,0,.43,0,1.83,.12,1.48);
 mesh(head,'cyl',trim,0,.49,0,1.79,.055,1.44);
 mesh(head,'cone',cloth,0,.92,0,1.13,.94,1.04).rotation.z=-.13;
 mesh(head,'cone',cloth,.12,1.43,0,.48,.54,.48).rotation.z=-.48;
 mesh(head,'cyl',trim,0,.65,0,.94,.13,.88);
 if(!skin){
  // Portrait crescent on the hat, curved sculpted bronze rather than a flat gem.
  const key='orbe711crescent';let geo=geometries[key];
  if(!geo){const q=new T.Shape();q.moveTo(.065,.19);q.bezierCurveTo(-.19,.24,-.25,-.12,-.03,-.18);q.bezierCurveTo(.08,-.22,.19,-.12,.17,-.02);q.bezierCurveTo(.07,-.11,-.06,-.03,-.06,.07);q.bezierCurveTo(-.06,.14,-.01,.19,.065,.19);geo=new T.ExtrudeGeometry(q,{depth:.055,bevelEnabled:true,bevelSize:.018,bevelThickness:.012,curveSegments:14,bevelSegments:2,steps:1});geometries[key]=geo;}
  const moon=mesh(head,'box',trim,-.27,.74,.45,1,1,1);moon.geometry=geo;moon.rotation.z=.19;
  mesh(head,'orb',light,.23,.08,.535,.10,.135,.035,true);mesh(head,'orb',light,-.23,.08,.535,.10,.135,.035,true);
 }else mesh(head,'gem',light,0,.66,.47,.26,.32,.15,true);
 // Full-length staff, held at the right hand, with animated magical crown.
 const gun=group(body,.79,.57,.21);
 mesh(gun,'cyl',shadow,0,.33,0,.14,1.79,.14);
 for(let j=0;j<5;j++)mesh(gun,'cyl',trim,0,-.43+j*.33,0,.19,.075,.19);
 mesh(gun,'gem',trim,0,-.62,0,.23,.28,.23);
 const orbit=group(gun,0,1.31,0);
 mesh(orbit,'gem',light,0,0,0,.43,.56,.43,true);
 const hoop=ring(orbit,.38,trim,1,.065);hoop.rotation.x=.2;
 for(let j=0;j<4;j++){let t=j*Math.PI/2;mesh(orbit,'gem',trim,Math.cos(t)*.34,0,Math.sin(t)*.34,.11,.22,.11,true);}
 if(skin===1){ // Solar: sun crown and flame embroidery.
  for(let j=0;j<9;j++){let t=j*Math.PI*2/9;mesh(head,'cone',trim,Math.sin(t)*.68,.57,Math.cos(t)*.58,.19,.48,.19).rotation.z=-Math.sin(t)*.65;}
  for(let j=-2;j<=2;j++)mesh(body,'gem',light,j*.23,.23,.48,.13,.27,.08,true);
 }else if(skin===4){ // Ghost: ragged spectral robe and floating wisps.
  for(let j=-2;j<=2;j++)mesh(body,'cone',light,j*.25,.05,.15,.26,.51,.36,true).rotation.z=Math.PI;
  for(const i of [-1,1])mesh(head,'orb',light,i*.92,.12,-.1,.23,.48,.23,true);
 }else if(skin===5){ // Observatory: star chart and telescope.
  mesh(head,'cyl',trim,.55,.77,.19,.29,.67,.29).rotation.z=-.9;
  mesh(head,'orb',light,.8,.99,.19,.24,.24,.24,true);
  for(let j=0;j<7;j++){let t=j*2.4;mesh(body,'gem',trim,.48*Math.sin(t),.28+j*.09,.45,.09,.12,.07,true);}
 }else if(skin===6){ // Black hole: accretion disk and dark crystal spikes.
  mesh(orbit,'orb','#080510',0,0,0,.47,.47,.47);
  const disk=ring(orbit,.54,light,1,.14);disk.rotation.x=.65;
  for(const i of [-1,1])mesh(body,'cone',trim,i*.65,1.04,-.12,.35,.65,.35).rotation.z=-i*.5;
 }else if(skin===7){ // Eternal clock: clock face, gears and hourglass.
  mesh(body,'orb',trim,0,.85,.43,.59,.59,.14);
  mesh(body,'orb',shadow,0,.85,.52,.48,.48,.07);
  for(let j=0;j<12;j++){let t=j*Math.PI/6;mesh(body,'box',light,.19*Math.sin(t),.85+.19*Math.cos(t),.57,.028,.07,.025,true).rotation.z=-t;}
  mesh(body,'box',light,0,.92,.59,.035,.16,.025,true);
  mesh(body,'box',light,.07,.85,.59,.15,.035,.025,true);
  for(const i of [-1,1])mesh(orbit,'cone',trim,0,i*.27,0,.38,.32,.38).rotation.z=i===1?Math.PI:0;
 }
 return {a,body,head,gun,legs,orbit};
}

function fosterRig(a,body,head,skin){
 skin=Number(skin)||0;
 if(skin===6)return burnedFoster(a,body,head);
 const palettes=[['#e8ad69','#9b3923','#ff4c19','#ffdf75','#492820'],['#a6e7ff','#286b9e','#48dfff','#e8ffff','#183c68'],['#40302c','#782c21','#ff581a','#ffcf39','#20191c'],['#62734b','#263e32','#8cff32','#e7ff99','#172d27'],['#e7b44b','#a76519','#ffae24','#fff2ac','#58321c'],['#392643','#651c65','#c34aff','#ff9dfb','#170e28']];
 const [wood,trim,fire,core,dark]=palettes[skin]||palettes[0],legs=[],gun=group(body,.72,1.05,.35),flameMotion=[];
 const m=(g,k,c,x,y,z,w,h,d,glow=false)=>shape(g,k,c,x,y,z,w,h,d,glow);
 const flame=(g,x,y,z,w,h,tilt=0)=>{const f=group(g,x,y,z);f.rotation.z=tilt;
  if(!skin){
   const key='fosterFlame711';let geo=geometries[key];
   if(!geo){const q=new T.Shape();q.moveTo(-.38,-.20);q.bezierCurveTo(-.59,.12,-.34,.26,-.32,.54);q.bezierCurveTo(-.19,.38,-.15,.71,.05,.98);q.bezierCurveTo(.04,.71,.29,.52,.36,.29);q.bezierCurveTo(.60,.17,.53,-.15,.30,-.29);q.bezierCurveTo(.06,-.40,-.25,-.38,-.38,-.20);geo=new T.ExtrudeGeometry(q,{depth:.22,bevelEnabled:true,bevelSize:.09,bevelThickness:.07,curveSegments:10,bevelSegments:2,steps:1});geometries[key]=geo;}
   const outer=m(f,'box',fire,0,0,-w*.12,w,h,w,true);outer.geometry=geo;
   const inner=m(f,'box',core,0,-h*.05,w*.12,w*.57,h*.66,w*.55,true);inner.geometry=geo;
  }else{m(f,'orb',fire,0,0,0,w,h*.62,w*.72,true);m(f,'cone',fire,0,h*.38,0,w*.85,h*.85,w*.65,true);m(f,'cone',core,0,h*.12,w*.22,w*.43,h*.65,w*.38,true);}
  return f;};
 m(body,'box',wood,0,1.15,0,.46,1.62,.43);
 for(const d of [-1,1]){for(let j=0;j<3;j++)m(body,'box',trim,d*(.12+j*.025),1.15,.22,.025,1.1-j*.19,.018);m(body,'box',dark,d*.22,.64,0,.055,.18,.46);}
 m(body,'box',trim,0,.77,0,.59,.23,.52);m(body,'gem',core,0,.77,.29,.18,.19,.09,true);
 head.position.y=2.03;
 m(head,'orb',dark,0,-.04,0,1.02,1.06,.87);m(head,'orb',trim,0,.02,.035,.96,1.01,.85);m(head,'orb',fire,0,.18,-.02,.86,.84,.78);
 if(!skin){
  // Comb-like living flame. Five overlapping curved tongues on a longitudinal
  // spine sweep backwards, instead of three tall vertical flat spikes.
  // Flame lobes have volumetric depth and time-varying tilt/sizes, not sprites.
  for(let i=0;i<5;i++){
   const z=.29-i*.17,y=.42+.055*Math.sin(i*.7),p=group(head,0,y,z),h=.60-i*.036;
   const tongue=flame(p,0,0,0,.45-i*.027,h,0);tongue.rotation.y=Math.PI/2;tongue.rotation.z=.16+i*.025;p.rotation.x=-.43-i*.11;
   for(const side of [-1,1]){const edge=flame(p,side*.12,-.035,-.02,.22,h*.76,0);edge.rotation.y=Math.PI/2;edge.rotation.z=side*.11;}
   flameMotion.push({p,x:p.rotation.x,y,z,h});
  }
 }else{flame(head,0,.52,-.04,.66,.78,-.15);flame(head,-.31,.42,-.08,.32,.55,.36);flame(head,.32,.43,-.1,.32,.63,-.38);}
 for(const d of [-1,1]){
 m(head,'orb',dark,d*.22,.03,.39,.39,.4,.15);m(head,'orb','#fff7dd',d*.22,.045,.47,.29,.29,.11);m(head,'orb',dark,d*.19,.035,.53,.14,.19,.065);m(head,'orb',core,d*.16,.09,.568,.05,.06,.025,true);m(head,'box',dark,d*.22,.23,.49,.36,.105,.1).rotation.z=d*.32;
 m(head,'gem',core,d*.39,-.13,.39,.12,.07,.06,true);
 m(body,'orb',trim,d*.35,1.44,0,.35,.36,.38);m(body,'cyl',wood,d*.49,1.2,0,.19,.62,.19).rotation.z=d*.56;m(body,'orb',dark,d*.65,.98,.04,.34,.35,.36);m(body,'cyl',trim,d*.6,1.09,.03,.29,.15,.29).rotation.z=d*.55;
 const l=group(a,d*.21,.45,0);legs.push(l);m(l,'cyl',wood,0,-.07,0,.2,.53,.2);m(l,'box',dark,0,-.33,.12,.39,.24,.56);m(l,'box',trim,0,-.4,.12,.41,.09,.58);m(l,'box',fire,0,-.29,.38,.28,.07,.025,true);
 }
 m(head,'orb',dark,0,-.23,.42,.35,.16,.09);m(head,'box','#fff3d4',0,-.2,.47,.24,.045,.035);
 m(gun,'orb',dark,0,0,0,.43,.43,.43);flame(gun,0,.15,.23,.35,.5,-.2);
 if(skin===0){m(body,'orb','#b34825',0,1.22,.01,.65,.88,.55);m(body,'orb','#e7943c',0,1.14,.27,.38,.62,.16);m(body,'gem','#ffdb70',0,1.16,.38,.24,.27,.11,true);m(body,'box','#b34825',0,1.58,.23,.56,.2,.13);for(let j=0;j<4;j++)m(head,'gem','#ffb13e',Math.sin(j*2)*.43,.34+j*.06,-.35,.12,.17,.1,true);}
 if(skin===1){for(const d of [-1,1]){m(head,'gem','#d6fbff',d*.47,.37,0,.32,.86,.35).rotation.z=-d*.32;m(body,'gem','#64bce9',d*.36,1.43,0,.48,.57,.45);m(body,'gem',core,d*.3,.9,-.22,.24,.63,.23,true);}m(body,'gem',core,0,1.23,.29,.29,.48,.14,true);}
 if(skin===2){for(const d of [-1,1]){m(body,'gem',dark,d*.39,1.45,0,.57,.65,.64);m(body,'box',fire,d*.36,1.45,.32,.09,.44,.035,true).rotation.z=d*.35;m(head,'cone',dark,d*.44,.38,0,.3,.65,.33).rotation.z=-d*.5;}for(let j=0;j<4;j++)m(body,'box',fire,0,.95+j*.15,.23,.34,.045,.035,true).rotation.z=j%2?.35:-.35;}
 if(skin===3){for(const d of [-1,1]){m(body,'cyl',dark,d*.34,1.25,-.3,.29,.88,.29);m(body,'cyl',fire,d*.34,1.25,-.3,.22,.65,.22,true);m(body,'cyl',trim,d*.34,1.6,-.3,.32,.13,.32);m(head,'box',trim,d*.43,.04,0,.17,.35,.45);}m(body,'orb',dark,0,1.28,.26,.44,.44,.15);for(let j=0;j<3;j++){const q=j*2*Math.PI/3;m(body,'box',fire,Math.sin(q)*.1,1.28+Math.cos(q)*.1,.35,.09,.17,.03,true).rotation.z=-q;}}
 if(skin===4){m(head,'cyl',trim,0,.43,0,1.02,.16,.91);for(let j=-2;j<=2;j++)m(head,'cone',wood,j*.2,.66,0,.23,.46,.28);m(head,'gem',core,0,.55,.48,.2,.25,.1,true);m(body,'box','#9c2034',0,1.03,-.35,.85,1.24,.13);for(const d of [-1,1]){m(body,'gem',wood,d*.41,1.46,0,.57,.47,.6);m(body,'box',core,d*.42,1.46,.3,.27,.08,.04,true);}m(body,'gem',wood,0,1.29,.29,.46,.58,.18);}
 if(skin===5){for(const d of [-1,1]){m(head,'cone',dark,d*.43,.48,0,.32,.76,.32).rotation.z=-d*.45;for(let j=0;j<4;j++){const x=d*(.49+j*.22),y=1.55-j*.18;m(body,'gem',dark,x,y,-.36,.48,.92,.22).rotation.z=-d*.85;m(body,'cone',fire,x,y-.18,-.39,.25,.65,.19,true).rotation.z=d*2.1;}m(body,'gem',trim,d*.37,1.43,0,.49,.54,.53);}m(body,'gem',fire,0,1.28,.29,.34,.55,.15,true);}
 const detailMotion800=!skin?(t,p)=>{const pace=p?.walk?1.18:1;for(let i=0;i<flameMotion.length;i++){const f=flameMotion[i],wave=Math.sin(t*9-i*.82);f.p.rotation.x=f.x+wave*.085*pace;f.p.rotation.z=.035*Math.sin(t*12-i);f.p.scale.set(1+.035*wave,1+.08*wave,1+.06*Math.cos(t*8-i*.7));}}:null;
 return {a,body,head,legs,gun,detailMotion800};
}

function burnedFoster(a,body,head){
 const m=(g,k,c,x,y,z,w,h,d,e=false)=>shape(g,k,c,x,y,z,w,h,d,e),legs=[],gun=group(body,.62,1,.3);
 const trunk=group(body,-.12,.25,0);trunk.rotation.z=.20;
 for(let i=0;i<5;i++){const x=-.09*i/4,y=.32+i*.29; m(trunk,'box',i%2?'#342a27':'#211d1c',x,y,0,.42-i*.025,.36,.38).rotation.z=.10+i*.06;for(let j=0;j<3;j++)m(trunk,'box',j===1?'#ff6828':'#6c4a39',x+(j-1)*.10,y,.20,.025,.23,.02,j===1).rotation.z=(j-1)*.55;}
 head.position.set(-.37,1.98,0);head.rotation.z=.28;
 m(head,'orb','#24201f',0,0,0,.87,1.03,.75);for(let i=0;i<9;i++){const t=i*2.4;m(head,'gem',i%3?'#443b37':'#74655b',Math.cos(t)*.34,.35*Math.sin(t),.16,.22,.27,.26).rotation.z=t;}
 for(const d of [-1,1]){m(head,'box','#ff8b42',d*.19,.04,.36,.24,.075,.035,true).rotation.z=-d*.3;m(body,'cyl','#302723',d*.43,1.03,0,.14,.67,.14).rotation.z=d*.62;m(body,'orb','#493b32',d*.62,.79,.05,.25,.27,.26);const l=group(a,d*.18,.42,0);legs.push(l);m(l,'cyl','#302723',0,-.1,0,.15,.54,.16);m(l,'box','#211d1b',0,-.34,.09,.29,.18,.43);}
 m(head,'box','#100d0c',0,-.22,.36,.25,.045,.04).rotation.z=.13;m(gun,'gem','#ff6225',0,0,0,.25,.32,.25,true);
 const ash=[],smoke=[];for(let i=0;i<16;i++)ash.push(m(a,'gem',i%4===0?'#ff7435':'#9b8e83',0,.2,0,.045,.065,.04,i%4===0));for(let i=0;i<5;i++)smoke.push(m(a,'orb','#625650',-.4,2.5,0,.15,.15,.15));
 trunk.scale.set(.47,1,.55);head.scale.set(.56,1,.61);
 const rig={a,body,head,legs,gun,ash,smoke};animateBurnedFoster(rig,.7);return rig;
}
function animateBurnedFoster(o,t){if(!o.ash)return;o.body.rotation.z=.12+.045*Math.sin(t*3);o.head.rotation.z=.28+.06*Math.sin(t*4);o.ash.forEach((v,i)=>{const f=(t*.65+i/16)%1;v.position.set(-.38+Math.sin(i*2.4+t)*(.12+f*.55),.05+2.3*(1-f),Math.cos(i*2.4)*(.15+f*.45));v.rotation.set(t+i,t*2, i);});o.smoke.forEach((v,i)=>{const f=(t*.42+i/5)%1;v.position.set(-.4-f*.45,2.42+f*.78,Math.sin(t+i)*.12);v.scale.setScalar(.12+f*.22);});}

function numeralRig(a,body,head,id,skin=0){
 const six=id===20, c=A.looks(id)[skin]?.color||A.heroes[id].color, dark='#12182b', metal=(six?['#245c80','#d7f3ff','#702d70','#32204e','#b97722']:['#a84c28','#657b22','#626e9e','#8c1836','#167f70'])[skin]||dark, trim=skin===4?'#fff0a0':skin===1?'#e5faff':'#b9c7d9',legs=[],gun=group(body,six?.83:.55,1.05,.3);
 const m=(g,k,col,x,y,z,w,h,d,e=false)=>shape(g,k,col,x,y,z,w,h,d,e);
 head.position.y=six?1.67:1.93;
 if(six){
 m(body,'cyl',metal,0,1.02,0,1.13,1.04,.91);m(body,'cyl',dark,0,.64,0,1.15,.22,.94);m(body,'orb',dark,0,1.15,.43,.75,.75,.24);const emblem=numberMesh(body,6,c);emblem.position.set(0,1.15,.59);emblem.scale.setScalar(.56);
 m(head,'orb',metal,0,0,0,1.22,1.02,1.02);m(head,'orb',dark,0,.03,.32,1.03,.55,.54);for(const d of [-1,1]){m(head,'box',c,d*.23,.04,.58,.31,.105,.045,true).rotation.z=-d*.18;m(head,'cyl',trim,d*.59,0,0,.36,.19,.36).rotation.z=Math.PI/2;m(body,'orb',metal,d*.63,1.35,0,.64,.64,.72);m(body,'box',dark,d*.71,.94,0,.43,.55,.52);m(body,'box',c,d*.71,.94,.28,.28,.10,.04,true);}
 for(let j=0;j<3;j++){m(gun,'cyl',j===1?trim:dark,0,0,.1+j*.25,.55-j*.04,.25,.55-j*.04).rotation.x=Math.PI/2;}m(gun,'cyl',c,0,0,.75,.55,.12,.55,true).rotation.x=Math.PI/2;
 }else{
 if(!skin){
  // Solid orange armored torso and actual gold-trimmed knight helmet; the
  // original Seven symbol/staff remain exactly where the game expects them.
  m(body,'orb',dark,0,1.06,0,1.13,1.20,.84);m(body,'orb',metal,0,1.10,.045,1.05,1.12,.83);m(body,'orb','#d97a32',0,1.13,.34,.76,.85,.29);
  m(head,'orb',dark,0,0,0,1.13,.89,.95);const crown=m(head,'cone',metal,0,.36,-.03,1.20,.91,.98);crown.rotation.z=-.07;
  m(head,'orb','#ffbe4b',0,.51,.29,.29,.31,.13);m(head,'orb','#ed5530',0,.51,.36,.19,.21,.09);m(head,'orb','#fff1b2',-.035,.56,.414,.065,.07,.025,true);
  m(head,'box',dark,0,.03,.47,.95,.31,.16);m(head,'box',c,0,.045,.57,.76,.105,.045,true);m(head,'orb','#fff1ce',.04,.05,.615,.095,.09,.055,true);
  for(const d of [-1,1]){m(body,'orb','#df7a39',d*.54,1.37,.02,.55,.40,.50);m(body,'orb','#f9b741',d*.66,1.40,.05,.32,.22,.32);m(body,'orb',metal,d*.64,.92,.07,.38,.49,.41);m(body,'orb',dark,d*.71,.79,.16,.35,.32,.39);}
 }else{m(body,'gem',metal,0,1.09,0,.84,1.28,.69);m(head,'gem',metal,0,0,0,.91,1.19,.83);m(head,'box',dark,0,.03,.35,.73,.35,.16);m(head,'box',c,0,.05,.45,.61,.09,.04,true).rotation.z=-.16;}
 m(body,'box',dark,0,.65,0,.62,.22,.53);const emblem=numberMesh(body,7,c);emblem.position.set(0,1.13,skin?.43:.53);emblem.scale.setScalar(.58);
 for(const d of [-1,1]){m(head,'cone',metal,d*.36,.44,-.1,.25,.68,.28).rotation.z=-d*.55;m(body,'gem',trim,d*.45,1.43,0,.38,.58,.42);m(body,'cyl',dark,d*.54,1.05,0,.16,.67,.18).rotation.z=d*.24;m(body,'gem',c,d*.65,.79,.12,.27,.32,.27,true);m(body,'box',metal,d*.31,.97,-.34,.43,1.25,.12).rotation.z=d*.18;}
 m(gun,'cyl',trim,0,.17,0,.14,1.48,.14);m(gun,'gem',c,0,.99,0,.48,.63,.48,true);for(const d of [-1,1])m(gun,'cone',metal,d*.22,.84,0,.2,.62,.22).rotation.z=-d*.4;
 }
 for(const d of [-1,1]){const l=group(a,d*(six?.32:.23),.48,0);legs.push(l);m(l,'cyl',metal,0,-.08,0,six?.34:.21,.54,six?.35:.23);m(l,'box',dark,0,-.34,.12,six?.54:.32,.24,.61);m(l,'box',c,0,-.29,.43,six?.37:.22,.075,.04,true);}
 if(skin===1){for(const d of [-1,1])for(let j=0;j<4;j++){const o=m(body,six?'gem':'box',j%2?trim:c,d*(.48+j*.13),1.4+j*.11,-.39,.22,.62,.18,true);o.rotation.z=-d*(.25+j*.22);}if(!six){for(const d of [-1,1])m(head,'cyl',dark,d*.26,.63,0,.06,.47,.06).rotation.z=-d*.35;}}
 if(skin===2){if(six){m(head,'box',trim,0,.43,0,1.35,.13,.99);for(const d of [-1,1])for(let j=0;j<4;j++)m(body,'box',metal,d*.65,1.44-j*.17,-.12,.48,.14,.68);m(head,'cone',c,0,.71,0,.32,.53,.25,true);}else{m(head,'orb',dark,0,.03,-.03,1.16,1.32,1.04);m(head,'box',c,0,.05,.53,.57,.08,.04,true);for(let j=0;j<5;j++)m(body,'cone',metal,(j-2)*.19,.54,-.36,.29,1.25,.19).rotation.z=Math.PI;}}
 if(skin===3){for(const d of [-1,1]){m(head,'cone',trim,d*.43,.62,0,.28,.84,.29).rotation.z=-d*.38;for(let j=0;j<3;j++)m(body,'gem',c,d*(.58+j*.17),1.38-j*.18,-.42,.28,.83,.19,true).rotation.z=-d*.8;}m(head,'gem',c,0,.49,.4,.25,.37,.19,true);}
 if(skin===4){for(const d of [-1,1])for(let j=0;j<5;j++){m(body,six?'gem':'cone',j%2?trim:c,d*(.56+j*.19),1.48-j*.12,-.48,.27,.88,.23,true).rotation.z=-d*(.65+j*.1);}for(let j=0;j<5;j++)m(head,'cone',trim,(j-2)*.21,.64+(.2-Math.abs(j-2)*.08),0,.22,.51,.24);m(gun,'gem',c,0,six?.36:1.15,six?.45:0,.48,.55,.48,true);}
 return {a,body,head,legs,gun};
}

function numberMesh(parent,n,c){const g=group(parent);const coords=[[0,.42,.52,.11],[-.29,.23,.11,.35],[.29,.23,.11,.35],[0,.04,.52,.11],[-.29,-.15,.11,.35],[.29,-.15,.11,.35],[0,-.34,.52,.11]];for(const j of n===6?[0,1,3,4,5,6]:[0,2,5]){const [x,y,w,h]=coords[j];shape(g,'box','#182033',x,y,0,w+.06,h+.06,.22);shape(g,'box',c,x,y,.13,w,h,.09,true);}return g;}

function collapseRigOld(a,body,head,skin=0){const c=A.looks(22)[skin]?.color||'#bd65ff',metal=['#302943','#33182f','#164858','#15112d','#a7792e'][skin]||'#302943',legs=[],gun=group(body,.78,1.0,.25);head.position.y=1.65;shape(body,'orb',metal,0,.95,0,1.35,1.28,1.1);shape(head,'orb','#111321',0,0,0,1.35,1.13,1.12);shape(head,'orb',c,0,0,.5,.72,.72,.28,true);for(const d of [-1,1]){shape(head,'box',metal,d*.47,.18,.48,.39,.16,.16).rotation.z=d*.55;shape(body,'gem',metal,d*.88,1.05,0,.48,.62,.54);const l=group(a,d*.27,.45,0);legs.push(l);shape(l,'gem',metal,0,-.15,0,.44,.62,.48);for(let j=0;j<skin+2;j++){shape(body,skin===1?'cone':'gem',j%2?metal:c,d*(.65+j*.13),1.45-j*.12,-.35,.22,.55,.22,true).rotation.z=-d*.65;}}for(let j=0;j<3;j++){shape(gun,'cyl',j===1?c:metal,0,0,j*.24,.52-j*.06,.22,.52-j*.06,j===1).rotation.x=Math.PI/2;}shape(gun,'orb',c,0,0,.68,.38,.38,.38,true);return {a,body,head,legs,gun};}

function collapseRig(a,body,head,skin=0){
 const c=A.looks(22)[skin]?.color||'#bd65ff', dark=['#27223e','#240c25','#102b40','#100c25','#66401b'][skin]||'#27223e', trim=['#8276b2','#8c214e','#a4d9e7','#493a93','#ffe2a0'][skin]||'#8276b2';
 const legs=[],gun=group(body,.95,1.05,.12); head.position.y=1.65;
 const q=(g,k,col,x,y,z,w,h,d,glow=false)=>shape(g,k,col,x,y,z,w,h,d,glow);
 const halo=(g,r,t,col,x,y,z,rx=0,ry=0)=>{const m=new T.Mesh(new T.TorusGeometry(r,t,8,32),new T.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.45}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);g.add(m);return m;};
 q(body,'orb',dark,0,.95,0,1.42,1.35,1.15);q(body,'gem',c,0,1.02,.57,.48,.53,.22,true);
 q(head,'orb',trim,0,0,0,1.48,1.25,1.18);q(head,'orb','#080c19',0,0,.22,1.25,.92,.87);halo(head,.36,.055,c,0,0,.65);q(head,'orb',c,0,0,.65,.52,.52,.24,true);q(head,'orb','#ffffff',-.10,.10,.77,.12,.12,.05,true);
 for(const d of [-1,1]){const l=group(a,d*.32,.42,0);legs.push(l);q(l,'gem',dark,0,-.12,0,.46,.58,.5);q(l,'box',trim,0,-.29,.1,.42,.15,.54);q(body,'orb',trim,d*.84,1.12,0,.48,.48,.48);q(body,'gem',c,d*.84,1.12,.22,.23,.23,.15,true);}
 for(let j=0;j<4;j++){q(gun,'cyl',j%2?trim:dark,0,0,j*.21,.65-j*.07,.25,.65-j*.07).rotation.x=Math.PI/2;halo(gun,.29-j*.035,.035,c,0,0,j*.21+.12);}
 q(gun,'orb',c,0,0,.83,.35,.35,.35,true);
 if(skin===0){q(body,'box',trim,0,1.05,.64,.85,.65,.18);for(let j=0;j<4;j++)q(body,'box',c,-.27+j*.18,1.05,.76,.09,.28,.06,true);for(const d of [-1,1]){q(head,'box',dark,d*.62,.13,0,.24,.57,.55);q(head,'box',c,d*.63,.13,.29,.11,.32,.05,true);}halo(body,.77,.045,c,0,.75,0,Math.PI/2);}
 if(skin===1){for(const d of [-1,1]){q(head,'cone',trim,d*.48,.65,0,.32,.78,.35).rotation.z=-d*.35;for(let j=0;j<5;j++){const arm=group(body,d*(.65+j*.15),.9-j*.08,-.25-j*.12);q(arm,'orb',j%2?trim:dark,0,0,0,.37,.4,.42);q(arm,'cone',c,0,-.2,0,.17,.36,.17,true).rotation.z=d*.7;}}}
 if(skin===2){for(const d of [-1,1]){q(head,'box',trim,d*.64,.1,0,.28,.65,.65);q(head,'box',c,d*.64,.15,.35,.15,.43,.06,true);for(let j=0;j<3;j++){q(body,'box',trim,d*(.8+j*.15),1.25-j*.21,-.4,.32,.25,.75).rotation.z=-d*.35;}}q(head,'box',c,0,.66,0,.65,.12,.32,true);}
 if(skin===3){q(body,'orb','#03020b',0,.95,0,1.48,1.4,1.3);for(let j=0;j<3;j++)halo(body,.87+j*.15,.035,j===1?'#e7a5ff':c,0,1.1,0,Math.PI/2+j*.48,j*.65);for(let j=0;j<8;j++){const t=j*Math.PI/4;q(body,'gem',j%2?c:'#ffffff',Math.cos(t)*1.15,1.1+Math.sin(t)*.55,Math.sin(t)*.65,.13,.22,.13,true);}}
 if(skin===4){halo(head,.62,.07,trim,0,.83,0,Math.PI/2);for(let j=0;j<7;j++){const t=j*Math.PI*2/7;q(head,'cone',trim,Math.cos(t)*.48,.72,Math.sin(t)*.48,.22,.49,.22);}for(const d of [-1,1])for(let j=0;j<5;j++){q(body,'gem',j%2?trim:c,d*(.85+j*.18),1.5-j*.18,-.5,.32,.85-j*.06,.23).rotation.z=-d*.65;}halo(body,1.05,.05,c,0,.95,0,Math.PI/2);}
 return {a,body,head,legs,gun};
}

function dcRig(a,body,head,skin=0){
 const c=A.looks(23)[skin]?.color||'#ffca96', leaf=['#65bda0','#23c84b','#531c35','#43d9ff','#d89124','#d5f8ff','#74634b'][skin]||'#65bda0', outline=['#d87560','#419d31','#81243d','#49368e','#b77a29','#4da4c8','#29241e'][skin]||'#d87560';
 const legs=[],arms=[],leaves=[],gun=group(body,0,1.05,.65);head.position.y=1.1;
 shape(head,'orb',outline,0,0,0,1.75,1.85,1.22);shape(head,'orb',c,0,.01,.065,1.66,1.76,1.2);
 for(const d of [-1,1]){
 // These tall side shapes were always DC's actual arms. Articulate these
 // exact meshes, with their original dimensions. Never add another pair.
 const arm=group(head,d*.79,-.25,0);arm.name='DC801:original-arm:'+d;arms.push(arm);
 shape(arm,'orb',outline,0,.68,0,.39,1.65,.48).rotation.z=-d*.12;
 shape(arm,'orb',c,0,.68,.035,.31,1.55,.44).rotation.z=-d*.12;
 if(!skin){const eyePad=seatEye800(head,d*.34,.437,.58);shape(eyePad,'orb','#67332b',0,0,-.004,.39,.34,.085);shape(eyePad,'orb','#fff9ed',0,0,.026,.33,.29,.047);shape(eyePad,'orb','#9943b7',-.025,0,.053,.21,.25,.024);shape(eyePad,'orb','#34203b',-.025,0,.070,.13,.18,.018);shape(eyePad,'orb','#fff9ee',-.058,.053,.084,.068,.07,.010,true);}
 else{shape(head,'orb','#67332b',d*.34,.43,.59,.32,.23,.12);shape(head,'orb','#fff9ed',d*.34,.44,.65,.27,.18,.08);}
 shape(head,'orb','#ef9a81',d*.49,.23,.58,.25,.12,.08);
 const l=group(a,d*.32,.22,0);legs.push(l);shape(l,'orb',outline,0,-.07,.08,.42,.3,.55);
 if(!skin){
  // Plant is anchored at a true stem pivot; each leaf sways independently.
  const stalk=group(head,d*.16,.86,-.045);stalk.rotation.z=-d*.34;
  const spine=shape(stalk,'orb','#2c7a48',d*.035,.28,0,.16,.54,.14);spine.rotation.z=-d*.14;
  const leafJoint=group(stalk,d*.075,.38,0);leafJoint.rotation.z=-d*.33;
  const leafShape=(g,x,y,z,scale=1)=>{let geo=geometries.dcLeaf800;if(!geo){const v=new T.Shape();v.moveTo(0,-.31);v.bezierCurveTo(-.32,-.09,-.31,.30,-.04,.53);v.bezierCurveTo(.25,.37,.37,.04,0,-.31);geo=new T.ExtrudeGeometry(v,{depth:.10,bevelEnabled:true,bevelSize:.055,bevelThickness:.038,bevelSegments:2,curveSegments:12});geometries.dcLeaf800=geo;}const m=shape(g,'box','#58c778',x,y,z,scale,scale,scale);m.geometry=geo;const rib=shape(g,'orb','#9ce79a',x,y+.05,z+.13,.045*scale,.45*scale,.035);rib.rotation.z=.09;return m;};
  leafShape(leafJoint,0,.06,.03,.86);const outer=group(stalk,d*.20,.18,-.05);outer.rotation.z=-d*.72;leafShape(outer,0,0,0,.58);leaves.push({joint:stalk,rest:stalk.rotation.z,side:d});leaves.push({joint:leafJoint,rest:leafJoint.rotation.z,side:d});leaves.push({joint:outer,rest:outer.rotation.z,side:d});
 }else{const f=shape(head,'orb',leaf,d*.19,.97,-.04,.43,.82,.25);f.rotation.z=-d*.52;}
 }
 if(!skin){
  // Friendly open crescent smile and green bow, as illustrated; no flat slit.
  let geo=geometries.dcSmile800;if(!geo){const v=new T.Shape();v.moveTo(-.34,.06);v.quadraticCurveTo(0,-.005,.34,.06);v.quadraticCurveTo(.22,-.25,0,-.27);v.quadraticCurveTo(-.22,-.25,-.34,.06);geo=new T.ExtrudeGeometry(v,{depth:.045,bevelEnabled:true,bevelSize:.018,bevelThickness:.012,curveSegments:14,bevelSegments:2});geometries.dcSmile800=geo;}
  const mouth=shape(head,'box','#58252f',0,.13,.68,1,1,1);mouth.geometry=geo;shape(head,'orb','#ee8e92',0,-.065,.753,.26,.12,.05);shape(head,'orb','#fff7dc',0,.127,.755,.37,.085,.04);
  for(const d of [-1,1]){const bow=shape(head,'orb','#24874a',d*.24,-.46,.54,.46,.33,.22);bow.rotation.z=-d*.31;const inside=shape(head,'orb','#6ceaa2',d*.22,-.45,.64,.26,.18,.068);inside.rotation.z=-d*.31;}
  shape(head,'orb','#20a55b',0,-.46,.71,.26,.26,.16);shape(head,'orb','#91ffc2',-.04,-.412,.80,.085,.076,.03,true);
 }else shape(head,'orb','#582b26',0,.12,.65,.99,.23,.12);
 if(skin===1){for(const d of [-1,1]){shape(head,'box','#253d20',d*.57,-.32,.55,.23,.34,.08);shape(head,'gem','#eaff92',d*.57,-.32,.62,.14,.21,.09,true);}shape(head,'orb','#efff7b',0,-.43,.62,.36,.36,.12,true);}
 if(skin===6){head.scale.z=.35;for(const d of [-1,1]){shape(head,'orb','#29241e',d*.34,.44,.72,.29,.23,.10,true);shape(head,'orb','#fff2d5',d*.34+.045,.48,.78,.10,.10,.05,true);shape(head,'orb','#29241e',d*.83,.78,.15,.43,.40,.25,true);shape(head,'orb','#fff2d5',d*.83,.78,.24,.34,.31,.18,true);for(let i=0;i<3;i++)shape(head,'box','#29241e',d*.83+(i-1)*.07,.78,.34,.025,.14,.02,true);shape(head,'box','#a48e6c',d*.54,-.48,.63,.24,.025,.025,true).rotation.z=d*.55;}shape(head,'orb','#29241e',0,.09,.76,.85,.22,.09,true);shape(head,'orb','#fff2d5',0,.13,.82,.65,.075,.04,true);shape(head,'box','#a48e6c',0,-.45,.66,.025,.42,.02,true).rotation.z=.4;for(const l of legs){shape(l,'orb','#29241e',0,-.07,.13,.48,.33,.62,true);shape(l,'orb','#e7d5ad',0,-.06,.20,.37,.23,.48,true);}}
 if(skin===2)for(const d of [-1,1])shape(head,'cone','#3a1427',d*.72,1.31,0,.25,.52,.28);
 if(skin===3)for(let i=0;i<6;i++)shape(head,'gem','#b9faff',Math.cos(i)*.72,-.3+Math.sin(i)*.3,.54,.12,.16,.1,true);
 if(skin===4)for(let i=-1;i<=1;i++)shape(head,'cone','#ffdf59',i*.26,1.36,0,.28,.45,.3);
 if(skin===5)for(const d of [-1,1])shape(head,'gem','#e8ffff',d*.7,-.32,.35,.25,.48,.25);
 if(skin===3)for(let i=0;i<9;i++){const t=i*Math.PI*2/9;shape(head,'gem','#e5d6ff',Math.cos(t)*1.15,Math.sin(t)*.8,0,.13,.24,.13,true).rotation.z=t;}
 if(skin===4){shape(head,'box','#a96d24',0,1.12,.1,.95,.19,.65);shape(head,'gem','#f9ffff',0,1.22,.45,.24,.30,.12,true);}
 if(skin===5)for(const d of [-1,1])for(let i=0;i<3;i++)shape(head,'gem','#e8ffff',d*(.73+i*.08),.1+i*.25,-.1,.24,.45,.24,true);
 const detailMotion800=!skin?(t,p)=>{for(let i=0;i<leaves.length;i++){const l=leaves[i];l.joint.rotation.z=l.rest+.105*Math.sin(t*3.4+i*.65);l.joint.rotation.x=.075*Math.cos(t*2.8+i*.52);}for(let i=0;i<arms.length;i++){const arm=arms[i],side=i===0?-1:1,cast=Math.min(1,Math.max(0,p?.casting||0));arm.rotation.z=side*.06*cast+.025*Math.sin(t*4.3+i*3.14);arm.rotation.x=(p?.walk?.10:.035)*Math.sin(t*(p?.walk?8:2.7)+i*3.14)-.12*cast;}}:null;
 return {a,body,head,legs,gun,arms,detailMotion800};
}

function cdRig(a,body,head,skin=0){
 const c=A.looks(24)[skin]?.color||'#ff6551',blue=skin===5?'#5b4934':'#367bd1',gold=skin===5?'#fff1cc':'#ffdf72',dark='#101522',legs=[],gun=group(body,.6,.8,.2);head.position.y=1.55;
 shape(head,'box',dark,0,0,0,1.48,1.15,.85);shape(head,'orb',c,0,0,.08,1.9,1.52,1.05);shape(head,'orb',dark,0,0,.43,1.62,1.23,.55);for(const d of [-1,1]){shape(head,'orb',gold,d*.91,0,0,.39,.68,.5);for(let j=0;j<5;j++){const x=d*.38+(j-2)*.055;shape(head,'orb',gold,x,.13+Math.sin(j*Math.PI/4)*.075,.69,.085,.065,.05,true);}const l=group(a,d*.23,.2,0);legs.push(l);shape(l,'orb',blue,0,-.05,.1,.42,.3,.5);for(let j=0;j<4;j++)shape(body,'orb',blue,d*(.48+j*.14),.64+j*.12,0,.28,.28,.28);shape(body,'orb',gold,d*.96,1.1,0,.32,.32,.32);}
 shape(head,'orb',blue,0,.76,0,.45,.24,.4);for(let j=0;j<5;j++)shape(head,'orb',gold,(j-2)*.05,-.13-Math.sin(j*Math.PI/4)*.05,.7,.06,.05,.04,true);shape(body,'orb',c,0,.57,0,.95,.85,.75);shape(body,'orb',gold,0,.7,.37,.37,.22,.12,true);
 if(skin===1||skin===2)for(let j=0;j<6;j++)shape(head,'box',j%2?gold:blue,(j%3-1)*.35,.52-Math.floor(j/3)*.17,.58,.15,.07,.05,true);if(skin===3||skin===4)for(let j=0;j<8;j++){const t=j*Math.PI/4;shape(head,'gem',gold,Math.cos(t)*1.15,Math.sin(t)*.9,0,.18,.24,.18,true);}if(skin===5){head.scale.z=.4;body.scale.z=.45;for(const d of [-1,1])shape(body,'orb',gold,d*.96,1.1,.15,.4,.36,.15);}
 return {a,body,head,legs,gun};
}

function valRig(a,body,head,skin=0){const c=A.looks(25)[skin]?.color||'#83d9f5',paper=skin===5,face=paper?'#ead7ae':'#a96d47',hair=paper?'#49392c':'#211c27',legs=[];head.position.y=1.72;shape(head,'orb',hair,0,.02,-.12,1.02,1.12,.94);shape(head,'orb',face,0,0,.15,.83,.92,.75);for(let j=0;j<25;j++){const side=j%2?1:-1,k=Math.floor(j/2);shape(body,'orb',hair,side*(.39+.07*Math.sin(k)),1.94-k*.105,-.34,.32,.34,.35);}for(const d of [-1,1]){shape(head,'orb','#fff4e2',d*.18,.07,.49,.19,.13,.09);shape(head,'orb','#302329',d*.18,.07,.535,.08,.09,.05);shape(head,'gem',skin===0?'#e5efff':c,d*.46,-.19,.12,.13,.26,.13);const l=group(a,d*.23,.46,0);legs.push(l);shape(l,'orb',face,0,-.1,0,.3,.64,.32);shape(l,'orb',c,0,-.39,.09,.35,.23,.48);shape(body,'orb',face,d*.48,1.02,.03,.25,.69,.26).rotation.z=d*.25;}shape(head,'orb','#fff2dd',0,-.2,.49,.31,.09,.07);shape(body,'orb',c,0,1.02,0,.86,.95,.62);const trim=paper?'#49392c':skin===4?'#ffe29a':'#e8ffff';for(let j=0;j<9;j++){const ang=j*6.283/9;shape(body,'gem',j%2?trim:c,Math.cos(ang)*.48,.68,Math.sin(ang)*.39,.22,.43,.18);}shape(body,'gem',trim,0,1.18,.34,.22,.29,.12,true);for(const d of [-1,1]){shape(head,'box',hair,d*.18,.18,.49,.19,.035,.04).rotation.z=d*.15;shape(body,'cyl',trim,d*.48,.82,.03,.27,.10,.27);}shape(body,'cone',c,0,.61,0,1.05,.68,.86).rotation.z=Math.PI;const gun=group(body,.58,1.03,.32);shape(gun,'orb',c,0,0,0,.48,.48,.48,true);shape(gun,'cyl',trim,0,-.30,0,.09,.85,.09);for(let j=0;j<6;j++){const ang=j*Math.PI/3;shape(gun,'gem',trim,Math.cos(ang)*.32,Math.sin(ang)*.32,0,.13,.23,.13,true).rotation.z=ang-Math.PI/2;}if(skin===1){for(let j=0;j<6;j++)shape(head,'orb','#ffdb54',.35+.12*Math.cos(j*Math.PI/3),.36+.12*Math.sin(j*Math.PI/3),.35,.16,.16,.12);}if(skin>=2&&skin<=4){for(let j=0;j<5;j++)shape(head,'gem',skin===4?'#ffdf64':c,(j-2)*.17,.48+(.2-Math.abs(j-2)*.06),.02,.17,.36,.18,true);}if(paper){a.scale.z=.65;shape(body,'box','#49392c',0,.85,-.32,.9,.09,.08);}return {a,body,head,legs,gun};}

// The classic remodels use shared low-cost geometry and unaltered gameplay IDs.
function classicKit684(){
 const O=(g,c,x,y,z,w,h=w,d=w,e=false)=>{const o=shape(g,'orb',c,x,y,z,w,h,d,e);o.geometry=geometries.classicSmooth684??=new T.SphereGeometry(.5,24,16);return o};
 const B=(g,c,x,y,z,w,h,d,e=false)=>{const o=shape(g,'box',c,x,y,z,w,h,d,e);o.geometry=round61();return o};
 const C=(g,c,x,y,z,w,h,d=w,e=false)=>shape(g,'cyl',c,x,y,z,w,h,d,e);
 const K=(g,c,x,y,z,w,h,d=w,e=false)=>shape(g,'cone',c,x,y,z,w,h,d,e);
 const J=(g,c,x,y,z,w,h=w,d=w)=>shape(g,'gem',c,x,y,z,w,h,d,true);
 const R=(g,c,x,y,z,w,h=w,d=w,e=false)=>{const o=shape(g,'orb',c,x,y,z,w,h,d,e);o.geometry=geometries.classicTorus684??=new T.TorusGeometry(.45,.055,10,32);return o};
 const arc=(g,c,x,y,z,w,h,d)=>{const o=shape(g,'orb',c,x,y,z,w,h,d);o.geometry=geometries.classicArc684??=new T.TorusGeometry(.45,.055,10,24,Math.PI*1.4);return o};
 const link=(g,c,x1,y1,z1,x2,y2,z2,r,e=false)=>{const v=new T.Vector3(x2-x1,y2-y1,z2-z1);const o=C(g,c,(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,r*2,v.length(),r*2,e);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o};
 return {O,B,C,K,J,R,arc,link}
}
function genteRig(a,body,head,skin=0){
 const v=A.clamp(skin|0,0,5),{O,B,C,K,J,R,arc,link}=classicKit684(),pal=[
  ['#ffda39','#e8a92d','#223759','#3f6582','#ffe176','#fbf5da','#30243b'],
  ['#72ffd1','#269e9c','#1b3d59','#2a7294','#64fbff','#e8ffff','#13283c'],
  ['#ffc06c','#ce7846','#178b91','#70cbbb','#fff1a0','#fff0cd','#4a2940'],
  ['#dca6ff','#9269c7','#542984','#a55ad2','#ffcf53','#ffecfc','#261c44'],
  ['#ffe995','#ddae50','#43206c','#753ca0','#ffd56e','#fff4c8','#321c43'],
  ['#ebd7a9','#bf9b76','#826b51','#b9a077','#ebc582','#fff4d9','#463428']
 ][v], [face,shade,coat,trim,accent,cream,ink]=pal, paper=v===5,legs=[],arms=[];
 const depth=paper?.45:1,gun=group(body,.56,.58,.05);
 head.position.y=1.55;
 // A real round face rather than a flat rectangle, with a warm, broad smile.
 O(head,shade,0,.01,-.035*depth,1.47,1.44,1.29*depth);
 O(head,face,0,.075,.045*depth,1.43,1.39,1.31*depth);
 O(head,face,0,-.16,.37*depth,1.12,.68,.58*depth);
 for(const s of [-1,1]){
   O(head,shade,s*.67,.08,0,.255,.34,.26*depth);
   O(head,face,s*.70,.09,.055*depth,.21,.27,.21*depth);
   if(!paper){const eyePad=seatEye800(head,s*.27,.16,.64);O(eyePad,cream,0,0,.012,.44,.46,.07);O(eyePad,ink,-s*.02,-.011,.055,.232,.31,.03);O(eyePad,'#fffefd',-s*.023-.05,.068,.080,.096,.105,.012,true);}
   else{O(head,cream,s*.27,.16,.64*depth,.44,.46,.17);O(head,ink,s*.25,.149,.733*depth,.232,.31,.085);O(head,'#fffefd',s*.247-.05,.228,.787*depth,.096,.105,.045,true);}
   O(head,accent,s*.43,-.13,.66*depth,.205,.10,.065);
   link(head,ink,s*.14,.43,.64*depth,s*.39,.38,.60*depth,.039);
 }
 // A true upturned crescent smile, not a shocked oval. The curved mouth
 // and curved tooth band are shared across skins; only material color varies.
 function bigSmile(z){
   if(!geometries.genteSmile684){
     const m=new T.Shape();m.moveTo(-.48,.14);m.quadraticCurveTo(-.24,-.015,0,-.025);m.quadraticCurveTo(.24,-.015,.48,.14);m.quadraticCurveTo(.38,-.29,0,-.34);m.quadraticCurveTo(-.38,-.29,-.48,.14);
     geometries.genteSmile684=new T.ExtrudeGeometry(m,{depth:.035,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.013,bevelThickness:.012,curveSegments:16});
     const t=new T.Shape();t.moveTo(-.35,.077);t.quadraticCurveTo(0,-.065,.35,.077);t.quadraticCurveTo(.26,-.088,0,-.108);t.quadraticCurveTo(-.26,-.088,-.35,.077);
     geometries.genteTeeth684=new T.ExtrudeGeometry(t,{depth:.018,bevelEnabled:false,curveSegments:12,steps:1});
   }
   const smile=shape(head,'box',ink,0,-.19,z,.84,.83,.83);smile.geometry=geometries.genteSmile684;
   const teeth=shape(head,'box',cream,0,-.19,z+.045,.84,.83,.83);teeth.geometry=geometries.genteTeeth684;
   O(head,'#ed987f',0,-.40,z+.056,.30,.09,.038)
 }
 if(!paper)bigSmile(.70);
 O(head,face,0,-.045,.70*depth,.16,.15,.085);
 // Puffy hoodie, small zipper badge, rounded sleeves and compact animated feet.
 O(body,coat,0,.68,-.025,.99,1.16,.80*depth);
 O(body,trim,0,.96,.01,.95,.69,.76*depth);
 O(body,coat,0,1.18,-.04,.94,.26,.73*depth);
 O(body,cream,0,.77,.40*depth,.69,.53,.13);
 const badge=group(body,0,.82,.485*depth);O(badge,accent,0,0,0,.33,.33,.075);
 for(const s of [-1,1])O(badge,ink,s*.059,.034,.05,.048,.065,.03);
 const grin=arc(badge,ink,0,-.015,.054,.18,.12,.12);grin.rotation.z=Math.PI*1.3;
 for(const s of [-1,1]){
   const leg=group(a,s*.28,.43,.005);legs.push(leg);
   O(leg,coat,0,-.065,0,.39,.60,.37*depth);
   O(leg,paper?cream:trim,0,-.31,.13*depth,.53,.33,.70*depth);
   B(leg,ink,0,-.405,.15*depth,.50,.11,.68*depth);
   B(leg,cream,0,-.265,.37*depth,.34,.10,.09);
   const arm=group(body,s*.53,1.08,.005);arms.push(arm);
   O(arm,coat,0,-.105,0,.38,.49,.38*depth);
   O(arm,trim,s*.035,-.33,.015,.30,.46,.32*depth).rotation.z=s*.075;
   C(arm,accent,s*.065,-.44,.025,.30,.105,.29*depth);
   O(arm,cream,s*.075,-.565,.045,.35,.34,.36*depth);
   O(arm,cream,s*.015,-.535,.16*depth,.16,.18,.18);
   // Hands hang naturally straight down, with neither shoulder nor elbow outstretched.
   B(body,ink,s*.24,.57,.375*depth,.25,.12,.09).rotation.z=-s*.28;
 }
 C(body,ink,0,.40,0,.84,.12,.68*depth);
 // Each costume has its own silhouette, accessories and material forms.
 if(v===0){
   for(let j=0;j<3;j++)O(head,accent,(j-1)*.15,.68+.06*(1-Math.abs(j-1)),-.03,.43,.22,.37).rotation.z=(j-1)*.22;
   for(const s of [-1,1])link(body,accent,s*.16,1.13,.35,s*.19,.93,.47,.023);
 }else if(v===1){
   // Neon: illuminated wraparound glasses, twin capsule pack and circuit seam.
   for(const s of [-1,1]){
     const visor=group(head,s*.27,.17,.68);B(visor,ink,0,0,0,.49,.32,.12);B(visor,accent,0,0,.073,.42,.23,.058,true);B(visor,coat,0,0,.108,.34,.13,.018);
     O(body,ink,s*.43,1.18,-.08,.39,.28,.5);J(body,accent,s*.46,1.23,.15,.19,.22,.11);
     const pack=group(body,s*.27,.85,-.44);C(pack,ink,0,0,0,.37,.91,.37);for(let j=0;j<3;j++)C(pack,accent,0,-.3+j*.3,0,.40,.07,.40,true);
     link(legs[s===1?1:0],accent,-.19,-.29,.33,.19,-.29,.33,.031,true)
   }
   link(head,accent,-.07,.17,.79,.07,.17,.79,.045,true)
 }else if(v===2){
   // Praiano: straw hat, blooming lei and surfboard on the back.
   C(head,'#bb8948',0,.66,0,1.8,.11,1.57);O(head,'#f3d09b',0,.88,-.10,1.11,.55,1.05);C(head,coat,0,.72,-.10,1.16,.12,1.07);
   for(let j=0;j<12;j++){const q=j*Math.PI/6;O(head,j%2?'#d7ac70':'#f6daab',Math.cos(q)*.72,.69,Math.sin(q)*.62,.17,.065,.15)}
   for(let j=0;j<11;j++){const q=j*Math.PI/9;O(body,j%2?'#ff7d83':'#fff0a0',Math.cos(q)*.43,1.09-Math.sin(q)*.17,.34+Math.sin(q)*.055,.19,.18,.14)}
   const board=group(body,.38,.89,-.53);board.rotation.z=.37;O(board,cream,0,0,0,.58,1.56,.17);O(board,coat,0,0,-.09,.40,1.37,.065);O(board,accent,0,.22,-.13,.14,1.11,.032);K(board,ink,0,-.53,-.13,.19,.32,.13).rotation.x=-.65;
   for(const l of legs){B(l,accent,0,-.26,.29,.38,.08,.09);B(l,cream,0,-.31,.39,.30,.07,.09)}
 }else if(v===3){
   // Disco: sculpted curls, star glasses, sequins, flared boot cuffs.
   for(let j=0;j<12;j++){const q=j*Math.PI/6;O(head,trim,Math.cos(q)*.57,.60+.12*Math.sin(q),Math.sin(q)*.43-.12,.42,.41,.40);O(head,coat,Math.cos(q)*.38,.83,Math.sin(q)*.35-.15,.32,.32,.32)}
   for(const s of [-1,1]){
     J(head,accent,s*.27,.18,.74,.55,.49,.13);J(head,ink,s*.27,.18,.82,.34,.31,.075);
     for(let i=0;i<4;i++)J(body,i%2?cream:accent,s*(.26-.04*i),.58+.14*i,.44,.095,.12,.07)
   }
   const ball=group(body,0,1,-.49);O(ball,ink,0,0,0,.62);
   for(let j=0;j<3;j++)for(let k=0;k<8;k++){const q=k*Math.PI/4;O(ball,j%2?accent:cream,Math.cos(q)*(.26-.05*Math.abs(j-1)),(j-1)*.16,Math.sin(q)*(.26-.05*Math.abs(j-1)),.16,.16,.115,true)}
   for(const l of legs)C(l,trim,0,-.19,0,.52,.22,.43)
 }else if(v===4){
   // Rei da Boa Vibe: unmistakable crown, velvet cape, pauldrons and jewel.
   C(head,'#bd762c',0,.71,0,1.10,.18,1.02);C(head,accent,0,.80,0,1.02,.13,.97);
   for(let j=0;j<7;j++){const q=j*2*Math.PI/7;K(head,accent,Math.cos(q)*.44,1.02,Math.sin(q)*.40,.28,.49,.28);O(head,cream,Math.cos(q)*.44,1.27,Math.sin(q)*.40,.12)}
   J(head,'#e94b92',0,.87,.55,.33,.36,.17);
   O(body,coat,0,.58,-.48,1.25,1.17,.24);
   O(body,cream,0,1.18,-.24,1.18,.24,.72);
   for(const s of [-1,1]){O(body,accent,s*.52,1.16,.04,.44,.24,.45);J(body,'#e94b92',s*.46,1.19,.30,.17,.18,.09)}
   R(body,accent,0,.76,.52,.43,.43,.28);J(body,'#e94b92',0,.76,.58,.27,.34,.13);
 }else{
   // Gente Boa de Papel: layered die-cut board, folded collar and origami cap.
   O(head,cream,0,.07,.32,1.37,1.34,.10); // exposed paper front
   // Move the smile and eye details in front of the cutout without creating a flat mannequin.
   for(const s of [-1,1]){O(head,ink,s*.25,.15,.389,.25,.33,.051);O(head,'#fff7dc',s*.25-.047,.234,.416,.083,.086,.023,true)}
   bigSmile(.40);
   for(let j=0;j<3;j++)O(head,j%2?face:shade,0,.02,-.36+j*.028,1.47-j*.025,1.43-j*.025,.08);
   const cap=group(head,.07,.70,-.05);K(cap,cream,0,.20,0,.89,.50,.40).rotation.z=-.24;B(cap,shade,0,.04,.18,.89,.052,.14).rotation.z=-.12;
   for(const s of [-1,1]){B(body,cream,s*.24,1.06,.19,.44,.36,.085).rotation.z=-s*.47;B(body,shade,s*.24,.70,-.26,.39,.76,.09).rotation.z=-s*.18}
   const folded=group(body,-.38,.56,-.36);B(folded,cream,0,0,0,.51,.67,.09).rotation.z=.4;B(folded,shade,.11,.03,.055,.24,.43,.04).rotation.z=.4;
 }
 return {a,body,head,legs,arms,gun,classicRemodel:'gente'}
}
function dentaoRig(a,body,head,skin=0){
 const v=[0,1,4,5,6,7,8].includes(skin|0)?skin|0:0,{O,B,C,K,J,R,link}=classicKit684(),palette={
 0:['#72bd3d','#315f35','#b9e04c','#cf3b76','#fc82a8','#ffe9bc','#60283c'],
 1:['#63bfa1','#276952','#a0e9ac','#a85cb5','#f7b7ee','#fff2d6','#4c275b'],
 4:['#75a849','#35613d','#b8da79','#83be52','#cde786','#fff2c2','#31543b'],
 5:['#74c34d','#377a45','#d7e782','#f3a06b','#ffd1a4','#fff4ce','#8a3f49'],
 6:['#718451','#33482c','#aad363','#74458b','#c291ea','#d9ffb3','#35233e'],
 7:['#427f48','#214f3d','#bece68','#a73e45','#e9946c','#ffdf9e','#59253b'],
 8:['#294f52','#123a43','#8af8d1','#225a70','#67edcc','#f1ffee','#102934']
 },[leaf,deep,vein,bud,lip,cream,mouth]=palette[v],ink='#18272b',legs=[],arms=[],gun=group(body,.45,.80,.24);
 head.position.y=1.56;
 // Bulb-shaped stem, two animated root feet, drooping leaf-arms and petal collar.
 O(body,deep,0,.66,-.035,1.04,1.07,.81);
 O(body,leaf,0,.78,.025,1.13,1.0,.86);
 O(body,vein,0,.71,.38,.62,.80,.18);
 for(const s of [-1,1]){
   const l=group(a,s*.29,.40,.005);legs.push(l);O(l,deep,0,-.06,0,.43,.53,.42);O(l,leaf,0,-.29,.15,.61,.31,.75);O(l,vein,0,-.375,.16,.59,.10,.67);for(let j=0;j<3;j++)O(l,deep,(j-1)*.13,-.28,.43,.093,.095,.12)
   const arm=group(body,s*.53,1.05,-.01);arms.push(arm);
   O(arm,deep,s*.06,-.08,.025,.36,.42,.36);O(arm,leaf,s*.19,-.28,.035,.43,.69,.24).rotation.z=s*.43;
   link(arm,vein,s*.12,-.10,.155,s*.26,-.49,.14,.025);
   for(let j=0;j<3;j++)link(arm,vein,s*.19,-.18-j*.10,.17,s*.32,-.28-j*.10,.11,.017);
   O(body,leaf,s*.40,1.26,-.05,.67,.38,.61).rotation.z=-s*.43;
 }
 // The upper and lower jaws pivot from the rear. Existing bite animation is preserved.
 const upper=group(head,0,.25,-.27),lower=group(head,0,-.40,-.27),jaws={upper,lower}
 O(head,deep,0,.05,-.09,1.14,1.0,.87);O(head,leaf,0,.09,-.21,1.31,1.06,.87)
 // Massive predatory flytrap gape, serrated ivory fangs and scarred brow.
 O(head,mouth,0,-.12,.36,1.48,.94,1.02);
 O(upper,deep,0,.12,.18,1.70,.70,1.52);
 O(upper,bud,0,.18,.38,1.78,.74,1.62);
 O(upper,leaf,0,.31,.12,1.68,.55,1.38);
 O(upper,lip,0,-.125,.62,1.63,.20,1.10);
 O(lower,deep,0,-.12,.37,1.66,.48,1.40);
 O(lower,bud,0,-.08,.49,1.74,.45,1.45);
 O(lower,lip,0,.08,.68,1.60,.19,1.14);
 O(lower,mouth,0,.13,.48,1.39,.15,1.06);
 O(lower,'#c74568',0,.16,.76,.64,.15,.53);
 for(let j=-4;j<=4;j++){
   const z=1.12-j*j*.027,span=.19*j;
   K(upper,cream,span,-.26,z,.20,.40+(Math.abs(j)===3?.12:0),.20).rotation.z=Math.PI+j*.034;
   K(lower,cream,span,.24,z-.025,.17,.31+.045*(j%2!==0),.17).rotation.z=-j*.04;
 }
 for(const side of [-1,1]){
   // Striking tusks at the mouth corners and tendrils curved around the jaws.
   K(upper,cream,side*.76,-.30,.66,.25,.65,.21).rotation.z=Math.PI+side*.26;
   K(lower,cream,side*.74,.28,.69,.24,.48,.21).rotation.z=-side*.24;
   for(let j=0;j<3;j++)O(upper,deep,side*(.66+j*.055),.31-j*.06,.36+j*.12,.20,.17,.22);
   O(upper,deep,side*.43,.52,.60,.57,.38,.38).rotation.z=-side*.26;
   O(upper,'#ffd369',side*.43,.53,.80,.44,.24,.16).rotation.z=side*.34;
   O(upper,ink,side*.43,.53,.89,.105,.22,.09).rotation.z=side*.34;
   link(upper,deep,side*.19,.60,.87,side*.69,.78,.66,.085);
   for(let j=0;j<3;j++)link(upper,vein,side*(.19+j*.13),.33,.82,side*(.28+j*.13),.43,.65,.019);
   K(head,deep,side*.54,.60,-.28,.43,.68,.35).rotation.z=-side*.38;
   O(arms[side>0?1:0],deep,side*.19,-.35,.13,.46,.34,.35);
   for(let j=0;j<3;j++)K(arms[side>0?1:0],cream,side*.18+(j-1)*.12,-.47,.24,.11,.23,.12).rotation.z=Math.PI;
 }
 // Sculpted radial collar leaves make the shape unmistakably botanical.
 const collar=group(head,0,.06,-.22)
 for(let j=0;j<7;j++){
   const q=(j-3)*Math.PI/5.2,x=Math.sin(q)*.57,y=Math.cos(q)*.42;
   const petal=group(collar,x,y,-.17);petal.rotation.z=-q;
   O(petal,deep,0,.25,0,.38,.74,.26);O(petal,leaf,0,.31,.035,.34,.70,.23);link(petal,vein,0,.02,.15,0,.53,.15,.023)
 }
 // Skin-specific actual structures, preserving all old inventory keys and price IDs.
 if(v===0){
   for(let j=0;j<3;j++){const q=group(head,(j-1)*.19,.62,-.08);q.rotation.z=(j-1)*-.44;O(q,leaf,0,.25,0,.25,.54,.22);link(q,vein,0,.04,.13,0,.44,.11,.018)}
 }else if(v===1){
   // Orquídea: asymmetric orchid petals around the plant head, floral spots and small bud
   for(let j=0;j<7;j++){const q=j*Math.PI*2/7;const petal=O(head,j%2?lip:bud,Math.cos(q)*.69,.22+Math.sin(q)*.70,-.07,.46,.75,.28);petal.rotation.z=q-Math.PI/2;O(head,cream,Math.cos(q)*.70,.22+Math.sin(q)*.70,.10,.18,.25,.08)}
   O(head,cream,.35,.66,.15,.31,.29,.21);O(head,lip,.35,.67,.29,.18,.16,.09);
   for(const s of [-1,1])O(body,bud,s*.47,.83,.06,.41,.70,.22).rotation.z=s*.53;
 }else if(v===4){
   // Cacto: succulent pads and restrained, soft ivory thorns.
   collar.visible=false;
   for(const s of [-1,1]){
     O(head,deep,s*.64,.32,-.10,.43,1.0,.39).rotation.z=-s*.30;O(head,leaf,s*.67,.38,-.075,.37,.91,.34).rotation.z=-s*.30;
     O(arms[s===1?1:0],leaf,s*.25,-.26,0,.45,.79,.35).rotation.z=s*.42;
     for(let j=0;j<4;j++){K(head,cream,s*(.72+j*.015),.04+j*.20,.10,.11,.20,.11).rotation.z=-s*1.2;K(body,cream,s*.40,.45+j*.18,.38,.09,.16,.09).rotation.x=1.2}
   }
   for(let j=0;j<6;j++){const q=j*Math.PI/3;O(head,'#f6a6ca',Math.cos(q)*.18,.98+Math.sin(q)*.15,.10,.24,.29,.17).rotation.z=q}
   O(head,'#ffdf70',0,.99,.22,.22)
 }else if(v===5){
   // Primavera: vibrant layered blossoms and vine curls.
   for(let j=0;j<8;j++){const q=j*Math.PI/4;O(head,j%2?'#ffb7c6':'#fff0a7',Math.cos(q)*.74,.26+Math.sin(q)*.71,-.04,.40,.58,.23).rotation.z=q-Math.PI/2}
   for(const s of [-1,1]){const flower=group(body,s*.57,1.22,.09);for(let j=0;j<5;j++){const q=j*Math.PI*2/5;O(flower,'#ffd7dd',Math.cos(q)*.15,Math.sin(q)*.14,0,.22,.26,.14).rotation.z=q}O(flower,'#ffd85b',0,0,.09,.23,.23,.13);R(body,vein,s*.43,.70,-.38,.37,.37,.35)}
 }else if(v===6){
   // Espinhos: dark thorn armour, spiked crown and broad angular leaf pauldrons.
   for(let j=0;j<7;j++){const q=(j-3)*.47;const thorn=K(head,j%2?lip:bud,Math.sin(q)*.71,.25+Math.cos(q)*.68,-.12,.31,.53,.31);thorn.rotation.z=-q}
   for(const s of [-1,1]){for(let j=0;j<3;j++)K(arms[s===1?1:0],vein,s*(.33+.035*j),-.12-.16*j,.11,.18,.29,.18).rotation.z=-s*1.15;J(body,bud,s*.51,1.15,.15,.33,.42,.27)}
 }else if(v===7){
   // Carnívora real: golden coronet above the blossom, regal petal train.
   C(head,'#a47438',0,.73,-.11,1.08,.17,.94);C(head,cream,0,.80,-.11,1.02,.11,.89);
   for(let j=0;j<7;j++){const q=j*2*Math.PI/7;K(head,cream,Math.cos(q)*.44,.99,Math.sin(q)*.40-.10,.24,.44,.24)}
   J(head,'#e64b6d',0,.85,.43,.29,.33,.15);
   for(const s of [-1,1]){O(body,bud,s*.39,.64,-.45,.68,1.15,.25).rotation.z=s*.30;O(body,cream,s*.52,1.21,.08,.43,.22,.38)}
   J(body,cream,0,.89,.55,.30,.37,.15)
 }else if(v===8){
   // Presas Imperiais: sea-glass crystal leaves and a distinct larger tooth pair.
   for(const s of [-1,1]){K(upper,cream,s*.53,-.24,.69,.22,.42,.22).rotation.z=Math.PI+s*.17;K(lower,cream,s*.52,.20,.67,.18,.29,.18).rotation.z=-s*.17}
   for(let j=0;j<7;j++){const q=(j-3)*.48;J(head,j%2?vein:lip,Math.sin(q)*.79,.29+Math.cos(q)*.74,-.12,.29,.57,.25).rotation.z=-q}
   const secret=group(body,0,1.60,-.6);for(let j=0;j<5;j++){const q=j*Math.PI/2.5;J(secret,vein,Math.cos(q)*.75,.2+Math.sin(q)*.30,Math.sin(q)*.32,.17,.30,.19)}
   return {a,body,head,legs,arms,gun,jaws,secret,classicRemodel:'dentao'}
 }
 return {a,body,head,legs,arms,gun,jaws,classicRemodel:'dentao'}
}
function animateClassicRemodel684(o,p){
 if(!o.classicRemodel||!o.arms)return;
 const walk=o.pose?Math.sin(o.pose.stride)*o.pose.run:0,cast=Math.sin(Math.PI*A.clamp((p.casting||0)/.48,0,1))
 for(let i=0;i<o.arms.length;i++){
  // Stable downward idle pose; gentle walking swing, expressive casting gesture.
  o.arms[i].rotation.x=(i?1:-1)*.23*walk-(i===1?.58:.18)*cast;
  o.arms[i].rotation.z=(i?1:-1)*.095*cast;
 }
}

// 6.8.6 hand-sculpted classic AIRA character rigs. All share geometry/material
// caches, keep the existing weapon/arm/leg interface and never touch combat.
// A shallow eye pad follows the actual sculpted forehead/cheek surface.
// Sampling only the broad head meshes prevents eyes intersecting the head or
// floating off its face; the thin pigment layers remain expressive in profile.
function seatEye800(g,x,y,fallback){
 const broad=g.children.filter(m=>m.isMesh&&m.visible!==false&&m.scale.x>=.75&&m.scale.y>=.58&&m.scale.z>=.25);
 g.updateWorldMatrix(true,true);
 const ray=new T.Raycaster(),direction=new T.Vector3(0,0,-1).transformDirection(g.matrixWorld);
 const front=(u,v)=>{ray.set(g.localToWorld(new T.Vector3(u,v,3.5)),direction);const hit=ray.intersectObjects(broad,false)[0];return hit?g.worldToLocal(hit.point.clone()).z:NaN;};
 const z0=front(x,y),z=Number.isFinite(z0)?A.clamp(z0,fallback-.17,fallback+.27):fallback;
 const sx=front(x+.065,y),sy=front(x,y+.065),nx=Number.isFinite(sx)&&Number.isFinite(z0)?A.clamp((sx-z0)/.065,-.90,.90):0,ny=Number.isFinite(sy)&&Number.isFinite(z0)?A.clamp((sy-z0)/.065,-.65,.65):0;
 const socket=group(g,x,y,z+.019);socket.name='eyeSeat800';socket.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(-nx,-ny,1).normalize());return socket;
}
function classicFace686(head,palette,scale=1){
 if(legacyAppearance802)return classicFace686Legacy802(head,palette,scale);
 const {O,link}=classicKit684(),[fur,shade,iris,ink]=palette;
 for(const s of [-1,1]){
  const e=seatEye800(head,s*.255,.15,.53);
  O(e,shade,0,0,-.008,.39,.47,.085).rotation.z=-s*.10;
  O(e,'#fff9ec',0,.008,.020,.33,.42,.055);
  O(e,ink,-s*.006,-.008,.047,.22,.32,.028);
  O(e,iris,-s*.010,-.025,.062,.15,.19,.019,true);
  O(e,ink,-s*.015,.005,.074,.085,.15,.014);
  O(e,'#ffffff',-.05,.082,.086,.085,.088,.010,true);
  O(head,'#f5aaa0',s*.43,-.115,.53,.20,.09,.055);
  link(head,ink,s*.12,.40,.51,s*.35,.42,.50,.028);
 }
 link(head,ink,-.16,-.20,.58,0,-.25,.63,.026);
 link(head,ink,0,-.25,.63,.16,-.20,.58,.026);
}
function classicLimbs686(a,body,colors,wide=1){
 const {O,C}=classicKit684(),[fur,coat,deep,trim]=colors,arms=[],legs=[];
 for(const s of [-1,1]){
  const l=group(a,s*.28*wide,.41,0);legs.push(l);
  O(l,coat,0,-.09,0,.38*wide,.53,.43);
  O(l,deep,0,-.29,.14,.54*wide,.29,.71);
  O(l,trim,0,-.40,.15,.53*wide,.105,.69);
  const arm=group(body,s*.55*wide,1.06,.02);arms.push(arm);
  O(arm,coat,s*.04,-.09,0,.40,.43,.42);
  O(arm,deep,s*.14,-.27,.03,.35,.46,.36).rotation.z=s*.25;
  O(arm,trim,s*.18,-.35,.06,.37,.11,.36);
  O(arm,fur,s*.21,-.43,.12,.37,.34,.38);
 }
 return {arms,legs}
}
function reefCrystalRig(a,body,head,id,skin=0){
 const {O,B,C,K,J,R,link}=classicKit684(),v=Math.max(0,Math.min(id===32?3:5,skin|0)),coral=id===32;
 const palettes=coral?[
  ['#ff8e7d','#b34d5b','#208b99','#143d52','#78ffe2','#ffdb98'],
  ['#8cabe9','#35518a','#244668','#131d3a','#5af1ff','#d0e7ff'],
  ['#ffba51','#e27853','#2c8863','#305443','#afff8b','#fff6bb'],
  ['#79ddd4','#368a84','#3875a9','#25495f','#d1ff95','#fff4d8']
 ]:[
  ['#b899fa','#6153b5','#5350a2','#29234f','#91f8fe','#e7ddff'],
  ['#83e9e9','#368aac','#5355a0','#243b60','#f8baff','#d6ffff'],
  ['#fb6e85','#a42e50','#782a4d','#3d1d3b','#ffd2c1','#ffd09d'],
  ['#ffce69','#ad643c','#d97c3a','#643652','#fff5a4','#fff1cb'],
  ['#b6a4f0','#55438a','#474b80','#222044','#85cbff','#e5f2ff'],
  ['#b9eaff','#498dab','#446eac','#224263','#f9faff','#f9d68c']
 ];
 const [fur,shade,coat,deep,accent,cream]=palettes[v],ink='#151d37',gun=group(body,.70,.86,.27);
 const {arms,legs}=classicLimbs686(a,body,[fur,coat,deep,cream]);
 head.position.y=1.57;
 if(coral){
  O(body,deep,0,.67,0,.94,1.05,.75);O(body,coat,0,.90,.02,1.04,.89,.81);
  O(body,cream,0,.81,.38,.73,.61,.13);
  // Rounded shell skirt with radiating scallops, like a sea fairy.
  for(let j=0;j<9;j++){const q=j*6.283/9;O(body,j%2?coat:fur,Math.cos(q)*.43,.55,Math.sin(q)*.36,.32,.48,.26).rotation.z=-Math.cos(q)*.32}
  O(head,shade,0,.10,-.06,1.33,1.13,1.09);O(head,fur,0,.16,.015,1.39,1.11,1.10);
  for(const s of [-1,1]){
   // Layered fins, shell ridges and bent branching coral crown.
   for(let j=0;j<4;j++){const f=group(head,s*(.59+j*.075),.30-j*.18,-.03);f.rotation.z=s*(.85-j*.49);O(f,shade,0,.04,0,.30,.47,.22);O(f,fur,0,.06,.04,.26,.37,.16);link(f,cream,0,-.10,.13,0,.20,.13,.018)}
   link(head,shade,s*.29,.52,-.09,s*.49,.89,-.09,.077);
   link(head,fur,s*.49,.89,-.09,s*.35,1.03,-.09,.067);
   link(head,fur,s*.49,.89,-.09,s*.70,.98,-.09,.056);
   O(head,accent,s*.70,.98,-.09,.14);O(head,cream,s*.35,1.03,-.09,.15);
   O(body,coat,s*.44,1.15,.02,.46,.21,.35);
  }
  classicFace686(head,[fur,shade,accent,ink]);
  O(head,cream,0,-.055,.59,.20,.14,.13);
  // A pearl wand in a scallop-shell cradle.
  C(gun,shade,0,-.18,0,.12,.63,.12);
  for(let j=0;j<7;j++){const q=(j-3)*.31;O(gun,fur,Math.sin(q)*.29,.23+Math.cos(q)*.18,.21,.22,.49,.18).rotation.z=-q}
  O(gun,cream,0,.27,.37,.40,.40,.33);R(gun,accent,0,.27,.46,.52,.52,.38);
  if(v===1){
   // Abissal: angler lamp, armored gills and deep-sea oxygen capsule.
   link(head,shade,0,.61,-.05,.14,1.04,.10,.065);link(head,fur,.14,1.04,.10,.24,1.04,.47,.051);O(head,accent,.24,1.04,.51,.25,.28,.26,true);
   for(const s of [-1,1]){for(let j=0;j<3;j++)O(body,accent,s*.45,.69+j*.14,.34,.24,.07,.12,true);O(body,deep,s*.39,.79,-.45,.38,.78,.44)}
   R(head,cream,0,.17,.64,1.03,.70,.34);O(gun,accent,0,.29,.46,.37,.37,.37,true);
  }else if(v===2){
   // Manga: summer leaf hat, fruit slice bag, straw parasol wand.
   for(let j=0;j<5;j++){const q=(j-2)*.45;O(head,'#6fad42',Math.sin(q)*.39,.74+Math.cos(q)*.22,-.08,.32,.56,.17).rotation.z=-q}
   O(body,'#ffb545',.35,.60,.43,.49,.54,.21);O(body,'#fff1a4',.35,.63,.55,.36,.40,.09);link(body,deep,-.34,1.16,.44,.38,.68,.45,.047);
   C(gun,cream,0,.63,0,.13,.66,.13);K(gun,'#ff8b54',0,.89,0,.98,.32,.98);for(let j=0;j<6;j++){const q=j*6.283/6;O(gun,cream,.40*Math.cos(q),.76,.40*Math.sin(q),.20,.09,.20)}
  }else if(v===3){
   // Lagoa: lily pad coronet, petal dress, dragonfly wings and lotus staff.
   O(head,'#66b962',0,.65,-.02,1.08,.13,.85);for(let j=0;j<7;j++){const q=j*6.283/7;O(head,'#f2a1c5',Math.cos(q)*.24,.73+Math.sin(q)*.13,.13,.25,.30,.19).rotation.z=q}O(head,'#ffe28c',0,.75,.27,.21);
   for(const s of [-1,1])for(let j=0;j<2;j++)O(body,j?'#8ae6df':'#abf3d5',s*(.59+j*.14),.98-j*.29,-.41,.70,.22,.13).rotation.z=s*(.43-j*.75);
   for(let j=0;j<8;j++){const q=j*6.283/8;O(gun,'#ffb8d2',Math.cos(q)*.25,.35,Math.sin(q)*.25+.20,.23,.42,.20).rotation.z=q}O(gun,'#fff2a3',0,.49,.2,.32);
  }
 }else{
  // Faceted crystal head with layered facets, a friendly round inset face,
  // little gemstone feet and a refractor held in two articulated gloves.
  O(body,deep,0,.68,0,.89,1.02,.73);O(body,coat,0,.87,.02,1.04,.87,.80);
  const stone=(g,c,x,y,z,w,h,d)=>{const m=shape(g,'gem',c,x,y,z,w,h,d);m.geometry=geometries.crystal686??=new T.DodecahedronGeometry(.58,0);return m};
  stone(head,shade,0,.11,-.07,1.28,1.16,1.07);
  const core=stone(head,fur,0,.14,.01,1.30,1.17,1.09);core.rotation.y=.31;
  // Individual planes catch directional light and create a polished 3D gemstone.
  for(const s of [-1,1]){
   stone(head,accent,s*.46,.39,.10,.40,.46,.49).rotation.z=s*.25;
   stone(head,fur,s*.51,-.13,.12,.32,.39,.40);
   J(head,cream,s*.52,.32,.375,.13,.22,.10);
  }
  O(head,shade,0,.10,.43,1.05,.79,.50);
  O(head,fur,0,.10,.51,.98,.75,.45);
  classicFace686(head,[fur,shade,accent,ink]);
  for(let j=0;j<5;j++){const q=(j-2)*.35;stone(head,j%2?accent:fur,Math.sin(q)*.53,.69+Math.cos(q)*.27,-.05,.27,.62-.07*Math.abs(j-2),.28).rotation.z=-q}
  stone(body,accent,0,.83,.47,.34,.43,.22);R(body,cream,0,.82,.60,.57,.64,.21);
  for(const s of [-1,1])stone(body,fur,s*.51,1.14,.03,.30,.36,.35);
  C(gun,deep,0,0,.20,.30,.43,.30).rotation.x=Math.PI/2;stone(gun,fur,0,0,.44,.43,.43,.60);J(gun,accent,0,0,.71,.24,.34,.27);R(gun,cream,0,0,.47,.60,.60,.45);
  if(v===1){
   // Aurora: split twin prisms, swept light arches and iridescent fins.
   for(const s of [-1,1]){
    stone(head,accent,s*.46,.71,-.05,.37,.92,.30).rotation.z=-s*.37;
    for(let j=0;j<3;j++)stone(body,j%2?accent:fur,s*(.63+j*.14),1.04-j*.19,-.39,.28,.67,.14).rotation.z=-s*(.65+j*.29);
    stone(gun,accent,s*.23,.08,.51,.24,.42,.32);
   }
   R(head,cream,0,.83,-.25,1.25,.49,.50);
  }else if(v===2){
   // Rubí: dark velvet collar and thorned ruby circlet, heart-shaped chest.
   for(let j=0;j<7;j++){const q=(j-3)*.4;K(head,cream,Math.sin(q)*.65,.40+Math.cos(q)*.47,-.05,.22,.48,.21).rotation.z=-q}
   for(const s of [-1,1])O(body,deep,s*.33,.72,-.44,.65,1.06,.23).rotation.z=s*.40;
   O(body,fur,-.11,.91,.67,.25,.25,.13);O(body,fur,.11,.91,.67,.25,.25,.13);J(body,fur,0,.76,.64,.34,.35,.12);
   J(gun,'#ffd0a8',0,0,.76,.31,.53,.28);
  }else if(v===3){
   // Solar: halo of pointed rays, golden pauldron and sunbeam cannon.
   for(let j=0;j<12;j++){const q=j*Math.PI/6;K(head,j%2?cream:fur,Math.cos(q)*.78,.18+Math.sin(q)*.74,-.19,.24,.53,.24).rotation.z=q-Math.PI/2}
   for(const s of [-1,1]){O(body,cream,s*.57,1.17,.02,.45,.20,.41);J(body,fur,s*.36,.82,.43,.19,.27,.12)}
   for(let j=0;j<8;j++){const q=j*Math.PI/4;J(gun,cream,Math.cos(q)*.37,Math.sin(q)*.37,.48,.16,.27,.17).rotation.z=q}
  }else if(v===4){
   // Geodo Lunar: rough stone shell, crystalline exposed geode, lunar satellites.
   for(let j=0;j<9;j++){const q=j*Math.PI*2/9;stone(head,'#4c436c',Math.cos(q)*.65,.18+Math.sin(q)*.63,-.24,.43,.43,.34).rotation.z=q}
   for(let j=0;j<5;j++){const q=j*Math.PI*2/5;stone(body,'#8376af',Math.cos(q)*.45,.78+Math.sin(q)*.34,-.40,.40,.52,.27)}
   R(head,cream,0,.72,-.10,1.45,.63,.65).rotation.z=.36;stone(head,accent,-.66,.83,.02,.28,.31,.29);
   stone(gun,shade,0,0,.47,.59,.59,.56);J(gun,accent,0,0,.80,.28,.42,.26);
  }else if(v===5){
   // Diamante Real: sculpted coronet, broad diamond mantle and a double crystal sceptre.
   C(head,cream,0,.69,-.02,.90,.12,.76);
   for(let j=0;j<7;j++){const q=j*Math.PI*2/7;J(head,j%2?accent:cream,Math.cos(q)*.37,.88,Math.sin(q)*.31-.02,.23,.41,.22)}
   for(const s of [-1,1]){
    for(let j=0;j<3;j++)stone(body,j%2?cream:accent,s*(.55+j*.14),1.23-j*.22,-.29,.35,.54,.23).rotation.z=-s*(.45+j*.22);
    O(body,deep,s*.34,.56,-.49,.66,1.06,.23).rotation.z=s*.25;
   }
   C(gun,cream,0,-.25,.12,.12,.70,.12);R(gun,cream,0,.16,.42,.70,.64,.46);stone(gun,accent,0,.22,.54,.46,.60,.43);
  }
 }
 return {a,body,head,legs,arms,gun,classicRemodel:coral?'coral':'prisma'}
}
function zeniteRig686(a,body,head,skin=0){
 if(legacyAppearance802)return zeniteRig686Legacy802(a,body,head,skin);
 const {O,B,C,K,J,R,link}=classicKit684(),v=[0,1,2,4,5,6,7,8].includes(skin|0)?skin|0:0;
 const P={
 0:['#efb951','#b97938','#cf6741','#6e3a39','#ffe99d','#ffce63'],
 1:['#b0adc9','#656391','#38315f','#21254a','#a7c9ff','#d9ebff'],
 2:['#e8b75c','#ae6833','#5d4389','#302653','#ffca60','#fff2b4'],
 4:['#dcc378','#9c7e45','#23826a','#26483f','#f5d17e','#efe6ac'],
 5:['#efab64','#a85c3f','#a64138','#513039','#e8d0ad','#ffd98f'],
 6:['#d5ae79','#8f6853','#235b72','#244556','#74ecdf','#f7dc99'],
 7:['#f2c16d','#c87932','#b5522a','#723927','#fff8b3','#ffe27e'],
 8:['#d9d0e9','#8476ac','#423867','#2a2549','#9cffff','#e6ecff']
 };
 const [fur,shade,coat,deep,accent,cream]=P[v],ink='#291c31',gun=group(body,.66,.83,.30),{arms,legs}=classicLimbs686(a,body,[fur,coat,deep,cream],1.06);
 head.position.y=1.58;
 O(body,deep,0,.66,0,1.04,1.07,.80);O(body,coat,0,.88,.02,1.1,.91,.80);O(body,cream,0,.85,.38,.61,.54,.18);
 O(head,shade,0,.11,-.04,1.30,1.16,1.07);O(head,fur,0,.16,.04,1.37,1.12,1.10);
 for(const s of [-1,1]){
  O(head,shade,s*.56,.54,-.09,.42,.45,.35);O(head,fur,s*.56,.56,-.005,.32,.35,.27);O(head,'#d89472',s*.56,.55,.16,.19,.23,.10);
  O(head,cream,s*.20,-.17,.53,.50,.36,.32);O(head,cream,s*.44,-.14,.39,.35,.29,.24);
  for(let j=0;j<3;j++)O(head,shade,s*(.28+(j%2)*.10),-.12-(j>1?.09:0),.70-(j%2)*.03,.047,.047,.032);
  O(body,cream,s*.53,1.15,.02,.43,.22,.42);
 }
 classicFace686(head,[fur,shade,accent,ink]);
 O(head,ink,0,-.05,.74,.22,.15,.14);O(head,cream,0,-.27,.62,.36,.19,.18);
 link(head,shade,0,-.10,.80,0,-.21,.77,.023);
 for(let j=0;j<4;j++)O(head,j%2?shade:fur,-.33+j*.21,.56+.10*Math.sin(j),.28,.41,.35,.42).rotation.z=-.5;
 if(v===0){for(let i=0;i<9;i++){const t=(i-4)*.37;const curl=O(head,i%2?'#dc9236':'#e7a744',Math.sin(t)*.60,.12+Math.cos(t)*.52,-.29,.38,.47,.44);curl.rotation.z=-t;}for(let i=0;i<5;i++){const t=(i-2)*.28;const crown=O(head,'#ffce4b',Math.sin(t)*.47,.80+Math.cos(t)*.15,-.01,.20,.31,.13);crown.rotation.z=-t;}}
 const tail=group(body,0,.48,-.45);link(tail,fur,0,0,0,.29,-.01,-.41,.10);link(tail,fur,.29,-.01,-.41,.50,.32,-.55,.085);O(tail,shade,.50,.36,-.55,.29,.40,.29);
 C(head,cream,0,.65,.01,.66,.14,.62);
 for(let j=0;j<5;j++){const q=(j-2)*.22;J(head,accent,Math.sin(q)*.58,.78,.34-Math.abs(j-2)*.03,.17,.32,.14)}
 J(body,accent,0,1.07,.52,.29,.36,.15);
 O(gun,accent,0,.06,.45,.60,.60,.60,true);
 R(gun,cream,0,.06,.44,.81,.81,.81);
 for(let j=0;j<8;j++){const q=j*Math.PI/4;K(gun,cream,Math.cos(q)*.38,.06+Math.sin(q)*.38,.42,.12,.24,.12).rotation.z=q-Math.PI/2}
 if(v===1||v===8){
  // Eclipse and Ícaro: moon shield / celestial wings with distinct silhouettes.
  R(head,accent,0,.70,-.18,1.10,.45,.53).rotation.z=.36;
  if(v===1){O(head,deep,0,.14,.69,1.01,.31,.13);for(const s of [-1,1])O(head,accent,s*.26,.14,.77,.33,.16,.05,true);O(body,deep,0,.64,-.43,1.09,1.10,.22);}
  else{for(const s of [-1,1])for(let j=0;j<4;j++)O(body,j%2?cream:accent,s*(.55+j*.16),1.18-j*.19,-.44,.32,.94,.16).rotation.z=-s*(.50+j*.20);J(head,accent,0,.94,.21,.27,.47,.20)}
 }else if(v===2||v===7){
  // Constelação and Sol invicto: star cloak vs radiant armored sun crown.
  for(let j=0;j<(v===7?12:7);j++){const q=j*6.283/(v===7?12:7),m=v===7?K(head,cream,Math.cos(q)*.79,.18+Math.sin(q)*.70,-.23,.22,.57,.20):J(head,accent,Math.cos(q)*.63,.63+Math.sin(q)*.30,-.06,.16,.25,.17);m.rotation.z=q-Math.PI/2}
  for(const s of [-1,1]){O(body,v===7?cream:coat,s*.36,.68,-.46,.71,1.09,.21).rotation.z=s*.25;J(body,accent,s*.54,1.20,.05,v===7?.38:.24,.42,.26)}
  if(v===2)for(let j=0;j<4;j++)J(body,cream,-.30+j*.20,.65,.47,.12,.16,.08)
 }else if(v===4){
  // Escaravelho: beetle shell wings and antenna-like crown.
  O(body,deep,0,.84,-.40,1.05,1.19,.40);for(const s of [-1,1]){O(body,coat,s*.25,.87,-.61,.49,1.04,.28);link(head,cream,s*.26,.65,-.11,s*.49,.95,-.10,.05);O(head,accent,s*.49,.95,-.10,.13)}
 }else if(v===5){
  // Gladiadora: crest helm, breastplate and shield.
  O(head,cream,0,.49,-.05,1.22,.59,1.07);for(let j=0;j<5;j++)O(head,coat,0,.76+j*.02,-.34+j*.17,.28,.53,.31);
  C(arms[0],cream,-.23,-.31,.35,.66,.14,.66).rotation.x=Math.PI/2;O(arms[0],deep,-.23,-.31,.45,.51,.51,.12);
  O(body,cream,0,.87,.44,.61,.48,.17);
 }else if(v===6){
  // Oráculo do Nilo: striped nemes, flowing robes and an ankh.
  for(const s of [-1,1])for(let j=0;j<6;j++)O(head,j%2?cream:coat,s*.64,.50-j*.15,-.08,.30,.17,.57);
  O(body,coat,0,.46,-.45,1.05,1.0,.19);R(gun,cream,0,.39,.23,.34,.44,.34);link(gun,cream,0,-.45,.23,0,.18,.23,.067);link(gun,cream,-.22,.03,.23,.22,.03,.23,.052);
 }
 return {a,body,head,legs,arms,gun,classicRemodel:'zenite'}
}
function valdeteRig686(a,body,head,skin=0){
 const {O,B,C,K,J,R,link}=classicKit684(),v=Math.max(0,Math.min(5,skin|0));
 const P=[
 ['#c68b62','#654339','#3584aa','#204866','#8ce7f6','#d8ffff'],
 ['#c68b62','#49352e','#f18e63','#aa4e55','#ffdc66','#fff3c9'],
 ['#bd8e79','#4c365a','#2ab5aa','#21637c','#9bfff0','#d9f7d8'],
 ['#c48c65','#3f325a','#7a5eb0','#473766','#e7c0ff','#ffdf98'],
 ['#ba8058','#513c35','#d7a24d','#674b70','#adffff','#fff1bd'],
 ['#f0d4a6','#684c39','#83b7af','#4e777f','#f3ebd3','#fff3dd']
 ];
 const [fur,hair,coat,deep,accent,cream]=P[v],ink='#2b233c',gun=group(body,.65,1.0,.25),{arms,legs}=classicLimbs686(a,body,[fur,coat,deep,cream],.95);
 head.position.y=1.60;
 O(body,deep,0,.72,0,.94,1.05,.73);O(body,coat,0,.95,.02,.89,.81,.77);
 // Layered scalloped sea-gown, articulated arms and wide stable shoes.
 for(let j=0;j<10;j++){const q=j*6.283/10;O(body,j%2?coat:accent,Math.cos(q)*.40,.54,Math.sin(q)*.34,.30,.62,.30).rotation.z=-Math.cos(q)*.28}
 O(body,cream,0,1.04,.36,.55,.24,.15);J(body,accent,0,1.07,.47,.23,.28,.10);
 O(head,hair,0,.14,-.12,1.37,1.31,1.12);O(head,fur,0,.13,.10,1.19,1.10,1.02);
 for(const s of [-1,1]){
  O(head,fur,s*.58,.04,-.02,.27,.36,.29);O(head,cream,s*.59,-.16,.16,.17,.26,.12);J(head,accent,s*.59,-.29,.19,.15,.24,.13);
  for(let j=0;j<5;j++)O(body,hair,s*(.42+.05*Math.sin(j)),1.72-j*.19,-.34,.39,.46,.36).rotation.z=s*.18;
 }
 for(let j=0;j<5;j++)O(head,hair,-.46+j*.185,.47+.10*Math.sin(j),.32,.36,.43,.41).rotation.z=-.66;
 classicFace686(head,[fur,'#a66d59',accent,ink]);
 O(head,fur,0,-.045,.66,.19,.19,.21);O(head,'#b85460',0,-.235,.65,.27,.085,.08);
 // Orb staff held by Valdete, ring of pearlescent droplets.
 C(gun,cream,0,-.30,0,.10,.94,.10);O(gun,accent,0,.21,.13,.48,.48,.48,true);R(gun,cream,0,.21,.13,.65,.65,.60);
 for(let j=0;j<5;j++){const q=j*6.283/5;J(gun,cream,Math.cos(q)*.36,.21+Math.sin(q)*.36,.14,.13,.24,.12).rotation.z=q}
 if(v===0||v===3||v===4){
  C(head,cream,0,.62,-.025,.69,.13,.65);for(let j=0;j<(v===4?9:5);j++){const q=(j-((v===4?9:5)-1)/2)*.24;J(head,v===4?cream:accent,Math.sin(q)*.58,.75+.16*Math.cos(q),.28,.18,v===4?.49:.32,.14)}
 }
 if(v===1){ // Tropical: hibiscus bloom, leaf belt, shell parasol and woven purse.
  for(let j=0;j<6;j++){const q=j*6.283/6;O(head,'#fd807c',.45+Math.cos(q)*.17,.54+Math.sin(q)*.17,.45,.27,.27,.15).rotation.z=q}
  O(head,'#ffe27e',.45,.54,.55,.22);
  for(let j=0;j<7;j++){const q=j*6.283/7;O(body,'#83b75a',Math.cos(q)*.45,.57,Math.sin(q)*.37,.31,.61,.20).rotation.z=-Math.cos(q)*.40}
  O(body,'#c79b62',-.38,.66,.41,.39,.45,.25);link(body,cream,.35,1.20,.42,-.38,.71,.47,.035);K(gun,'#f18e63',0,.67,0,.88,.35,.88);
 }else if(v===2){ // Sereia: tapered fin skirt, branching coral hair clip and shell staff.
  for(const s of [-1,1]){O(body,accent,s*.34,.31,-.20,.56,.52,.25).rotation.z=-s*.78;O(body,coat,s*.50,.91,-.37,.67,.27,.13).rotation.z=s*.45}
  for(let j=0;j<6;j++)O(body,accent,-.22+(j%3)*.22,.61+Math.floor(j/3)*.17,.49,.18,.12,.06);
  for(let j=0;j<4;j++){const q=(j-1.5)*.47;O(head,accent,.41+Math.sin(q)*.16,.54+Math.cos(q)*.23,.40,.14,.40,.12).rotation.z=-q}
  for(let j=0;j<7;j++){const q=(j-3)*.27;O(gun,cream,Math.sin(q)*.36,.26+Math.cos(q)*.24,.17,.22,.50,.15).rotation.z=-q}
 }else if(v===3){ // Imperial: jewel coronet, violet regal cape, scepter.
  for(const s of [-1,1]){O(body,deep,s*.36,.65,-.44,.73,1.20,.23).rotation.z=s*.25;O(body,cream,s*.52,1.16,.06,.43,.21,.41);J(body,accent,s*.34,.90,.46,.18,.25,.13)}
  J(gun,accent,0,.29,.18,.52,.71,.43);R(gun,cream,0,.29,.18,.72,.82,.64);
 }else if(v===4){ // Deusa dos Oceanos: trident, radiant wave mantle and flowing hair jewels.
  for(const s of [-1,1])for(let j=0;j<3;j++)O(body,j%2?cream:accent,s*(.54+j*.19),1.22-j*.23,-.38,.37,.85,.20).rotation.z=-s*(.46+j*.20);
  for(let j=0;j<6;j++)J(head,cream,-.48+(j%2)*.88,.28-Math.floor(j/2)*.22,.02,.15,.22,.14);
  C(gun,cream,0,-.12,.12,.10,1.40,.10);for(const s of [-1,0,1]){link(gun,cream,0,.26,.12,s*.24,.55,.12,.06);K(gun,cream,s*.24,.75,.12,.17,.37,.17)}
 }else if(v===5){ // Paper: folded cap, printed flat dress, pop-up paper staff.
  a.scale.z=.64;B(head,cream,0,.68,.02,.81,.14,.58);K(head,coat,0,.88,.02,.68,.42,.54);
  B(body,cream,0,.76,.41,.57,.66,.08);for(let j=0;j<4;j++)link(body,deep,-.22,.54+j*.14,.48,.22,.54+j*.14,.48,.012);
  B(gun,cream,0,.22,.16,.58,.50,.075);J(gun,deep,0,.22,.21,.30,.33,.06)
 }
 return {a,body,head,legs,arms,gun,classicRemodel:'valdete'}
}

// Abre Alas: a golden zipper runs across the actual gap. Split rows of
// luminous teeth outline its edges; the slider reverses before the real wall
// restoration. All decorations are on/near the ground, never colliders.
function zipPassMetrics686(s,p){
 const w=p.wall,xAxis=w.w>=w.h,dim=xAxis?'w':'h',cross=xAxis?'h':'w';
 const pieces=A.wallList(s).filter(b=>p.parts.includes(b.id));
 // Original gap = original length - the authoritative remaining parts.
 // Keep the cached result stable if a split wall is subsequently destroyed.
 let gap=pieces.length===p.parts.length?w[dim]-pieces.reduce((n,b)=>n+b[dim],0):Math.min(3,w[dim]);
 return {gap:Math.max(.20,Math.min(w[dim],gap)),depth:w[cross],xAxis};
}
function createZipPass686(parent,s,p){
 const fx=group(parent,p.wall.x,.06,p.wall.z);fx.name='Abre Alas • zipper';
 const metrics=zipPassMetrics686(s,p),{gap,depth,xAxis}=metrics;
 fx.rotation.y=xAxis?0:Math.PI/2;
 fx.userData.metrics=metrics;
 const gold='#ffcf67',light='#fff0a3',dark='#b87434';
 // Fine lit edges and alternating teeth are kept low so a playable route is clear.
 const edgeRows=[];
 for(const sign of [-1,1]){
   const row=group(fx,sign*gap/2,0,0);edgeRows.push(row);
   shape(row,'box',dark,0,.025,0,.13,.055,depth+.34);
   shape(row,'box',gold,0,.067,0,.055,.04,depth+.39,true);
   const count=Math.max(3,Math.min(7,Math.round((depth+.32)/.23)));
   for(let j=0;j<count;j++){
     const z=-depth/2-.14+(depth+.28)*(j+.25+(sign>0?.35:0))/count;
     shape(row,'box',gold,-sign*.13,.083,z,.30,.095,.12);
     shape(row,'box',light,-sign*.22,.115,z,.12,.035,.093,true);
   }
   // Slim bright rails on the cut faces; leave the middle wholly open.
   for(const z of [-depth/2-.025,depth/2+.025]){
     shape(row,'box',gold,sign*.02,1.45,z,.07,2.88,.048,true);
     shape(row,'gem',light,sign*.02,2.91,z,.19,.23,.14,true);
   }
 }
 fx.userData.rows=edgeRows;
 const beam=shape(fx,'box',gold,0,.010,0,gap,.018,depth+.32,true);
 beam.material=materials.zipPassGlow686??=new T.MeshBasicMaterial({color:'#ffe086',transparent:true,opacity:.14,depthWrite:false,blending:T.AdditiveBlending});
 fx.userData.beam=beam;
 const slider=group(fx,0,.20,0);
 shape(slider,'box',dark,0,0,0,.46,.19,.50);
 shape(slider,'box',gold,0,.095,0,.40,.09,.43);
 shape(slider,'cone',gold,0,.02,.35,.28,.34,.28,true).rotation.x=Math.PI/2;
 const eye=shape(slider,'orb',light,0,.13,-.20,.25,.25,.25,true);
 eye.geometry=geometries.zipPull686??=new T.TorusGeometry(.14,.041,7,16);
 eye.rotation.x=Math.PI/2;
 fx.userData.slider=slider;
 fx.userData.sparks=Array.from({length:8},(_,i)=>shape(fx,i%2?'orb':'gem',i%2?light:gold,0,.1,0,.12,.12,.12,true));
 return fx;
}
function poseZipPass686(fx,p,t,low=false){
 const left=p.until-t,age=5-left,{gap,depth}=fx.userData.metrics;
 const opening=A.clamp(age/.48,0,1),closing=A.clamp((.65-left)/.65,0,1);
 const smooth=x=>x*x*(3-2*x);
 // Slide both zipper rows away from the middle, then bring only the teeth
 // back at the end. The actual wall remains in its exact authoritative state.
 const spread=smooth(opening)*(1-smooth(closing));
 for(const [i,row] of fx.userData.rows.entries()){
   const side=i?1:-1;row.position.x=side*(.13+Math.max(0,gap/2-.13)*spread);
   // Vertical cut-face trim only follows the genuine side, never creates a wall in the gap.
   for(const child of row.children)if(child.position.y>1)child.visible=spread>.90;
 }
 fx.userData.beam.scale.x=gap*Math.max(.10,spread);
 fx.userData.slider.position.z=(-depth/2-.20)+(depth+.40)*(smooth(opening)*(1-smooth(closing)));
 fx.userData.slider.position.y=.14+.03*Math.sin(t*10);
 fx.userData.slider.rotation.y=closing>0?Math.PI:0;
 fx.userData.slider.visible=opening<1||closing>0;
 for(const [i,spark] of fx.userData.sparks.entries()){
   const edge=i%2?1:-1,phase=t*3.8+i*1.9;
   spark.visible=(!low||i<4);
   spark.position.set(edge*(gap*.5-.13)*spread+Math.sin(phase)*.09,.16+.20*(.5+.5*Math.sin(phase)),Math.cos(phase)*(depth*.5+.15));
   spark.scale.setScalar(.08+.05*(.5+.5*Math.sin(phase*1.3)));
 }
}


// Procedural fog texture is generated once and reused by both 3D and Canvas.
let gasSmokeCanvas704;
function gasSmoke704(){
 if(gasSmokeCanvas704)return gasSmokeCanvas704;
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
 const c=canvas.getContext('2d');
 for(let i=0;i<15;i++){
   const a=i*2.399963,r=11+14*(i%4)/3,x=64+Math.cos(a)*r,y=64+Math.sin(a)*r;
   const q=c.createRadialGradient(x,y,0,x,y,25+(i%3)*4);
   q.addColorStop(0,'rgba(193,223,146,.42)');q.addColorStop(.45,'rgba(115,169,100,.29)');q.addColorStop(1,'rgba(92,128,79,0)');
   c.fillStyle=q;c.fillRect(0,0,128,128)
 }
 return gasSmokeCanvas704=canvas;
}
const safeFog704={
 create(scene,s){
   if(![1,7,8,16,3,20,24].includes(s.mode)||s.practice||s.story!=null)return;
   const count=settings.quality==='Baixa'?48:88;
   const tex=new T.CanvasTexture(gasSmoke704());tex.minFilter=T.LinearFilter;
   const mist=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tex,transparent:true,opacity:.72,depthWrite:false,side:T.DoubleSide}),count);
   mist.frustumCulled=false;mist.instanceMatrix.setUsage(T.DynamicDrawUsage);mist.renderOrder=5;mist.visible=false;scene.add(mist);
   const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{radius:{value:0},clock:{value:0}},vertexShader:`
   varying vec2 ground;void main(){ground=(modelMatrix*vec4(position,1.)).xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
   varying vec2 ground;uniform float radius,clock;
   float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
   void main(){float d=length(ground)-radius;float n=noise(ground*.24+vec2(clock*.06,-clock*.04))*.65+noise(ground*.63)*.35;float fog=smoothstep(-.2,2.3,d);float edge=1.-smoothstep(.04,.34,abs(d));vec3 col=mix(vec3(.29,.43,.22),vec3(.72,.84,.46),n);gl_FragColor=vec4(mix(col,vec3(.81,.91,.56),edge*.6),fog*(.24+n*.21)+edge*.48);}
   `});
   const ground=new T.Mesh(new T.PlaneGeometry(s.W*2+8,s.H*2+8),mat);ground.rotation.x=-Math.PI/2;ground.position.y=.035;ground.renderOrder=4;ground.visible=false;scene.add(ground);
   scene.userData.gas704={mist,ground,tex,count,dummy:new T.Object3D()};
 },
 update(scene,s,camera){
   const f=scene.userData.gas704;if(!f)return;
   const g=A.gasInfo704(s);f.ground.visible=f.mist.visible=!!g?.visible;if(!g?.visible)return;
   const r=Math.max(0,g.radius),t=s.t;f.ground.material.uniforms.radius.value=r;f.ground.material.uniforms.clock.value=t;
   const width=Math.min(16,Math.max(3.4,2*Math.PI*r/f.count*1.95)),d=f.dummy;
   for(let i=0;i<f.count;i++){
     const a=i*2*Math.PI/f.count+.012*Math.sin(t*.46+i),b=.5+.5*Math.sin(i*2.6+t*.36);
     const dist=r+width*(.20+b*.18),size=width*(.86+b*.32);
     d.position.set(Math.cos(a)*dist,1.1+b*1.5,Math.sin(a)*dist);
     d.quaternion.copy(camera.quaternion);d.scale.set(size,Math.max(3.4,size*.65),1);d.updateMatrix();f.mist.setMatrixAt(i,d.matrix)
   }
   f.mist.instanceMatrix.needsUpdate=true;
 },
 dispose(scene){
   const f=scene.userData.gas704;if(!f)return;
   scene.remove(f.ground,f.mist);f.ground.geometry.dispose();f.ground.material.dispose();f.mist.geometry.dispose();f.mist.material.dispose();f.mist.dispose();f.tex.dispose();delete scene.userData.gas704
 }
};

function classicFace686Legacy802(head,palette,scale=1){
 const {O,link}=classicKit684(),[fur,shade,iris,ink]=palette;
 for(const s of [-1,1]){
  O(head,shade,s*.255,.135,.46,.39,.47,.22).rotation.z=-s*.10;
  O(head,'#fff9ec',s*.255,.15,.56,.33,.42,.16);
  O(head,ink,s*.249,.14,.66,.22,.32,.09);
  O(head,iris,s*.245,.11,.709,.15,.19,.056,true);
  O(head,ink,s*.24,.15,.740,.085,.15,.038);
  O(head,'#ffffff',s*.25-.05,.235,.758,.085,.088,.028,true);
  O(head,'#f5aaa0',s*.43,-.115,.53,.20,.09,.055);
  link(head,ink,s*.12,.40,.51,s*.35,.42,.50,.028);
 }
 link(head,ink,-.16,-.20,.58,0,-.25,.63,.026);
 link(head,ink,0,-.25,.63,.16,-.20,.58,.026);
}

function zeniteRig686Legacy802(a,body,head,skin=0){
 const {O,B,C,K,J,R,link}=classicKit684(),v=[0,1,2,4,5,6,7,8].includes(skin|0)?skin|0:0;
 const P={
 0:['#efb951','#b97938','#cf6741','#6e3a39','#ffe99d','#ffce63'],
 1:['#b0adc9','#656391','#38315f','#21254a','#a7c9ff','#d9ebff'],
 2:['#e8b75c','#ae6833','#5d4389','#302653','#ffca60','#fff2b4'],
 4:['#dcc378','#9c7e45','#23826a','#26483f','#f5d17e','#efe6ac'],
 5:['#efab64','#a85c3f','#a64138','#513039','#e8d0ad','#ffd98f'],
 6:['#d5ae79','#8f6853','#235b72','#244556','#74ecdf','#f7dc99'],
 7:['#f2c16d','#c87932','#b5522a','#723927','#fff8b3','#ffe27e'],
 8:['#d9d0e9','#8476ac','#423867','#2a2549','#9cffff','#e6ecff']
 };
 const [fur,shade,coat,deep,accent,cream]=P[v],ink='#291c31',gun=group(body,.66,.83,.30),{arms,legs}=classicLimbs686(a,body,[fur,coat,deep,cream],1.06);
 head.position.y=1.58;
 O(body,deep,0,.66,0,1.04,1.07,.80);O(body,coat,0,.88,.02,1.1,.91,.80);O(body,cream,0,.85,.38,.61,.54,.18);
 O(head,shade,0,.11,-.04,1.30,1.16,1.07);O(head,fur,0,.16,.04,1.37,1.12,1.10);
 for(const s of [-1,1]){
  O(head,shade,s*.56,.54,-.09,.42,.45,.35);O(head,fur,s*.56,.56,-.005,.32,.35,.27);O(head,'#d89472',s*.56,.55,.16,.19,.23,.10);
  O(head,cream,s*.20,-.17,.53,.50,.36,.32);O(head,cream,s*.44,-.14,.39,.35,.29,.24);
  for(let j=0;j<3;j++)O(head,shade,s*(.28+(j%2)*.10),-.12-(j>1?.09:0),.70-(j%2)*.03,.047,.047,.032);
  O(body,cream,s*.53,1.15,.02,.43,.22,.42);
 }
 classicFace686(head,[fur,shade,accent,ink]);
 O(head,ink,0,-.05,.74,.22,.15,.14);O(head,cream,0,-.27,.62,.36,.19,.18);
 link(head,shade,0,-.10,.80,0,-.21,.77,.023);
 for(let j=0;j<4;j++)O(head,j%2?shade:fur,-.33+j*.21,.56+.10*Math.sin(j),.28,.41,.35,.42).rotation.z=-.5;
 const tail=group(body,0,.48,-.45);link(tail,fur,0,0,0,.29,-.01,-.41,.10);link(tail,fur,.29,-.01,-.41,.50,.32,-.55,.085);O(tail,shade,.50,.36,-.55,.29,.40,.29);
 C(head,cream,0,.65,.01,.66,.14,.62);
 for(let j=0;j<5;j++){const q=(j-2)*.22;J(head,accent,Math.sin(q)*.58,.78,.34-Math.abs(j-2)*.03,.17,.32,.14)}
 J(body,accent,0,1.07,.52,.29,.36,.15);
 O(gun,accent,0,.06,.45,.60,.60,.60,true);
 R(gun,cream,0,.06,.44,.81,.81,.81);
 for(let j=0;j<8;j++){const q=j*Math.PI/4;K(gun,cream,Math.cos(q)*.38,.06+Math.sin(q)*.38,.42,.12,.24,.12).rotation.z=q-Math.PI/2}
 if(v===1||v===8){
  // Eclipse and Ícaro: moon shield / celestial wings with distinct silhouettes.
  R(head,accent,0,.70,-.18,1.10,.45,.53).rotation.z=.36;
  if(v===1){O(head,deep,0,.14,.69,1.01,.31,.13);for(const s of [-1,1])O(head,accent,s*.26,.14,.77,.33,.16,.05,true);O(body,deep,0,.64,-.43,1.09,1.10,.22);}
  else{for(const s of [-1,1])for(let j=0;j<4;j++)O(body,j%2?cream:accent,s*(.55+j*.16),1.18-j*.19,-.44,.32,.94,.16).rotation.z=-s*(.50+j*.20);J(head,accent,0,.94,.21,.27,.47,.20)}
 }else if(v===2||v===7){
  // Constelação and Sol invicto: star cloak vs radiant armored sun crown.
  for(let j=0;j<(v===7?12:7);j++){const q=j*6.283/(v===7?12:7),m=v===7?K(head,cream,Math.cos(q)*.79,.18+Math.sin(q)*.70,-.23,.22,.57,.20):J(head,accent,Math.cos(q)*.63,.63+Math.sin(q)*.30,-.06,.16,.25,.17);m.rotation.z=q-Math.PI/2}
  for(const s of [-1,1]){O(body,v===7?cream:coat,s*.36,.68,-.46,.71,1.09,.21).rotation.z=s*.25;J(body,accent,s*.54,1.20,.05,v===7?.38:.24,.42,.26)}
  if(v===2)for(let j=0;j<4;j++)J(body,cream,-.30+j*.20,.65,.47,.12,.16,.08)
 }else if(v===4){
  // Escaravelho: beetle shell wings and antenna-like crown.
  O(body,deep,0,.84,-.40,1.05,1.19,.40);for(const s of [-1,1]){O(body,coat,s*.25,.87,-.61,.49,1.04,.28);link(head,cream,s*.26,.65,-.11,s*.49,.95,-.10,.05);O(head,accent,s*.49,.95,-.10,.13)}
 }else if(v===5){
  // Gladiadora: crest helm, breastplate and shield.
  O(head,cream,0,.49,-.05,1.22,.59,1.07);for(let j=0;j<5;j++)O(head,coat,0,.76+j*.02,-.34+j*.17,.28,.53,.31);
  C(arms[0],cream,-.23,-.31,.35,.66,.14,.66).rotation.x=Math.PI/2;O(arms[0],deep,-.23,-.31,.45,.51,.51,.12);
  O(body,cream,0,.87,.44,.61,.48,.17);
 }else if(v===6){
  // Oráculo do Nilo: striped nemes, flowing robes and an ankh.
  for(const s of [-1,1])for(let j=0;j<6;j++)O(head,j%2?cream:coat,s*.64,.50-j*.15,-.08,.30,.17,.57);
  O(body,coat,0,.46,-.45,1.05,1.0,.19);R(gun,cream,0,.39,.23,.34,.44,.34);link(gun,cream,0,-.45,.23,0,.18,.23,.067);link(gun,cream,-.22,.03,.23,.22,.03,.23,.052);
 }
 return {a,body,head,legs,arms,gun,classicRemodel:'zenite'}
}
