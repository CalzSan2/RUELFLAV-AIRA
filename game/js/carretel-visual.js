'use strict';
// Wooden thread-spool adventurer: shared geometry/material caches, with a true
// evolved silhouette and compact rig compatible with native arena animations.
function carretelRig(parent,skin=0,evolved=false){
 const a=group(parent),body=group(a),head=group(body,0,1.65,0),gun=group(body,.88,1.02,.42),arms=[],legs=[],ornaments=[],spoolBands=[];
 const wood='#e9a044',edge='#9b5021',light='#ffcb67',ink='#302020';
 const thread=evolved?'#ffc95e':'#18c8ba',threadDark=evolved?'#d17436':'#087d7f',cloth=evolved?'#493251':'#a52765',trim=evolved?'#ffda8e':'#ffc052',cream='#fff0cf',metal=evolved?'#ffe3a3':'#ced5e3';
 const O=(g,c,x,y,z,w,h,d)=>shape(g,'orb',c,x,y,z,w,h,d);
 const C=(g,c,x,y,z,w,h,d)=>shape(g,'cyl',c,x,y,z,w,h,d);
 const B=(g,c,x,y,z,w,h,d)=>shape(g,'box',c,x,y,z,w,h,d);
 const G=(g,c,x,y,z,w,h,d)=>shape(g,'gem',c,x,y,z,w,h,d);
 function loop(g,c,x,y,z,r,t=.075,angle=0){
   const key='carretelLoop:'+r+':'+t,geo=geometries[key]??=new T.TorusGeometry(r,t,6,22);
   const mat=materials['carretelLoopMat'+c]??=new T.MeshStandardMaterial({color:c,roughness:.72});
   const mesh=new T.Mesh(geo,mat);mesh.rotation.x=Math.PI/2+angle;mesh.position.set(x,y,z);g.add(mesh);return mesh;
 }
 function cord(g,key,pts,c,r=.065){
   const geo=geometries['carretel920:'+key]??=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),20,r,7,false);
   const mat=materials['carretel920Cord:'+c]??=new T.MeshStandardMaterial({color:c,roughness:.55,metalness:.04});
   const mesh=new T.Mesh(geo,mat);g.add(mesh);return mesh;
 }
 // A magenta scarf sweeps over the shoulders into two layered cape tails.
 // Wide spool, tightly wound green fiber; turned wood flanges above and below.
 C(body,edge,0,.60,0,1.49,.19,1.16);C(body,wood,0,.70,0,1.55,.16,1.22);C(body,light,0,.77,0,1.44,.055,1.12);
 C(body,threadDark,0,1.04,0,1.15,.66,.88);
 for(let i=0;i<8;i++){
   const band=loop(body,i%3===0?threadDark:i%2?thread:'#6dd8be',0,.745+i*.078,0,.53,.055,i%2?.03:-.04);band.scale.z=.80;spoolBands.push(band);
 }
 C(body,wood,0,1.38,0,1.41,.135,1.10);C(body,light,0,1.46,0,1.26,.10,1.00);
 // Shoulder scarf and leather harness, with needle-thimble badge.
 const collar=O(body,'#68203f',0,1.37,.26,1.47,.28,.85);
 O(body,cloth,0,1.42,.34,1.47,.23,.78).rotation.z=.10;
 O(body,evolved?'#a05e81':'#d7488c',.10,1.45,.56,1.09,.105,.34).rotation.z=.20;
 B(body,cloth,-.22,1.27,.47,.17,.53,.09).rotation.z=-.52;
 B(body,edge,.26,1.10,.46,.13,.64,.09).rotation.z=.51;
 O(body,trim,.05,.99,.51,.24,.20,.09);O(body,threadDark,.05,.99,.565,.10,.09,.026);
 const tail=group(body,-.56,1.49,-.19);
 O(tail,'#5a163a',-.44,-.26,-.22,.96,.76,.18).rotation.z=-.65;
 O(tail,cloth,-.48,-.23,-.32,1.05,.73,.19).rotation.z=-.80;
 O(tail,evolved?'#966d9b':'#dc4489',-.57,-.06,-.25,.91,.19,.16).rotation.z=-.45;
 O(tail,cloth,-.35,-.64,-.33,.83,.49,.16).rotation.z=-.75;
 O(tail,'#7b2250',-.62,-.54,-.22,.79,.34,.13).rotation.z=-.7;
 ornaments.push(tail);
 // Head is a second distinct rounded wooden hub with a real wooden spool crown.
 O(head,wood,0,.16,0,1.52,1.22,1.10);
 O(head,'#ffc36a',0,.13,.37,1.38,1.04,.61);
 C(head,edge,0,.69,0,1.78,.20,1.33);C(head,wood,0,.77,0,1.82,.16,1.36);C(head,light,0,.85,0,1.70,.05,1.26);
 C(head,threadDark,0,1.01,0,1.23,.28,.99);
 for(let i=0;i<4;i++){const band=loop(head,i%2?thread:threadDark,0,.87+i*.080,0,.58,.053);band.scale.z=.83;}
 C(head,edge,0,1.18,0,1.76,.18,1.32);C(head,wood,0,1.25,0,1.80,.13,1.36);C(head,light,0,1.32,0,1.67,.075,1.28);C(head,wood,0,1.38,0,.65,.065,.60);
 // Sculpted, determined face with inset eye pads, colored irises and narrowed brows.
 for(const side of [-1,1]){
   const eye=group(head,side*.305,.27,.645);eye.rotation.z=side*.09;
   O(eye,ink,0,0,0,.48,.51,.115);O(eye,'#fff9e8',0,-.014,.063,.423,.445,.09);
   const px=side*.032;
   O(eye,evolved?'#b57931':'#129c9a',px,-.02,.125,.285,.355,.074);
   O(eye,'#054e57',px,-.01,.166,.187,.268,.05);O(eye,ink,px,-.014,.193,.135,.215,.041);
   O(eye,'#ffffff',px-.052,.079,.219,.09,.105,.033);O(eye,'#a3ffef',px+.059,-.105,.215,.043,.043,.026);
   const brow=O(head,edge,side*.317,.55,.65,.51,.178,.13);brow.rotation.z=side*.45;
   O(head,'#e97451',side*.50,-.045,.60,.26,.16,.071);
   // Wood ear hubs with rim and dark inset like the illustration.
   C(head,edge,side*.77,.15,0,.40,.34,.40).rotation.z=Math.PI/2;
   C(head,light,side*.90,.15,0,.37,.125,.37).rotation.z=Math.PI/2;
   C(head,wood,side*.96,.15,0,.27,.11,.27).rotation.z=Math.PI/2;
 }
 O(head,'#dc8b35',0,.02,.76,.275,.18,.18);
 O(head,'#ffe29a',-.039,.065,.828,.12,.045,.035);
 O(head,'#542433',0,-.225,.655,.39,.285,.105);
 O(head,'#f37075',.024,-.285,.718,.242,.114,.048);
 O(head,'#fff3d3',0,-.12,.712,.245,.048,.048);
 // Tailor goggles tucked above the eyes, tied to rolled cap; evolved crown gains layered plates.
 for(const side of [-1,1]){
   const arm=group(body,side*.70,1.32,0);
   O(arm,cloth,side*.06,-.10,0,.47,.41,.45);
   O(arm,wood,side*.16,-.42,.035,.31,.53,.34);
   C(arm,trim,side*.17,-.58,.04,.32,.12,.36);O(arm,cream,side*.17,-.68,.13,.43,.40,.42);
   O(arm,edge,side*.20,-.70,.30,.14,.14,.10);arms.push(arm);
   const leg=group(a,side*.32,.50,0);
   C(leg,cloth,0,-.12,0,.29,.40,.30);
   O(leg,edge,0,-.30,.17,.48,.36,.64);O(leg,wood,0,-.23,.27,.47,.20,.49);
   B(leg,trim,0,-.22,.40,.24,.065,.085);legs.push(leg);
   if(evolved){
     // Layered thimble pauldrons and pinned cape flare.
     O(arm,'#e2ab56',side*.10,-.04,0,.55,.46,.51);
     G(arm,'#fff0ad',side*.17,-.03,.23,.22,.25,.15);
     const fan=group(body,side*.24,1.35,-.39);
     for(let i=0;i<3;i++){
       const plate=B(fan,i%2?'#f8cf7c':'#b66d3d',side*(.40+i*.17),.25-i*.19,-.10-i*.025,.53,.36,.11);
       plate.rotation.z=side*(.40+i*.18);
     }
     G(fan,'#fff0bb',side*.79,.54,-.11,.25,.52,.13);ornaments.push(fan);
     // Golden anchor loops on shoulders, a different silhouette from the standard.
     loop(body,trim,side*.63,1.43,.01,.18,.06,.15);
     const horn=G(head,'#ffce68',side*.57,.96,.04,.30,.60,.24);
     horn.rotation.z=side*-.22;
   }
 }
 // The illustrated tailor brandishes a long silver sewing needle, eye above
 // his glove and the tapered pointed end below, with a real looping teal thread.
 const needle=group(gun,0,-.17,0);needle.rotation.z=-.23;
 const shaft=C(needle,'#75869c',0,.12,0,.155,1.35,.16);
 C(needle,metal,-.023,.14,.035,.115,1.29,.12);
 const point=shape(needle,'cone',metal,0,-.78,0,.165,.60,.17);point.rotation.z=Math.PI;
 const eyeGeo=geometries.carretel920HoldingEye??=new T.TorusGeometry(.17,.052,9,24);
 for(const [col,z,sz] of [['#637486',.005,1],['#e6edf4',.052,.83]]){
   const mat=materials['carretelNeedleHold920:'+col]??=new T.MeshStandardMaterial({color:col,metalness:.30,roughness:.26});
   const e=new T.Mesh(eyeGeo,mat);e.position.set(0,.84,z);e.scale.set(.79*sz,1.45*sz,sz);needle.add(e);
 }
 cord(needle,'eyeThread',[[0,.83,.05],[.25,1.01,.04],[.53,.82,.06],[.46,.50,.15],[.20,.36,.16],[-.09,.49,.15]],thread,.065);
 cord(needle,'eyeThreadEdge',[[0,.83,.09],[.25,1.01,.08],[.53,.82,.10],[.46,.50,.19],[.20,.36,.20],[-.09,.49,.19]],evolved?'#ffebaa':'#56e4d1',.026);
 O(gun,cream,-.03,-.20,.16,.39,.35,.31);
 // Broad decorative thread curves connect the spindle to its needle.
 cord(body,'spoolLoose',[[.52,.89,.22],[.83,.76,.41],[1.14,.73,.53],[1.43,.96,.56],[1.52,1.24,.47],[1.33,1.52,.30]],thread,.055);
 // A short loose colored stitch visibly unspools from the body into the hand.
 const liveThread=group(body);for(let i=0;i<6;i++){const dot=O(liveThread,thread,.34+i*.105,1.08-.10*Math.sin(i*.63),.47+i*.035,.12,.075,.09);dot.rotation.z=.3;}liveThread.visible=false;
 if(evolved){
   // A prominent golden spindle crest, embroidered apron and crown jewel.
   C(head,trim,0,1.24,0,.70,.13,.65);G(head,'#ffedc1',0,1.42,0,.36,.40,.32);
   G(body,trim,0,1.11,.57,.38,.39,.12);G(body,'#9b5f3b',0,1.11,.65,.16,.18,.04);
   C(needle,'#fff2ba',0,.46,0,.28,.22,.26);
   G(needle,'#f5ba48',0,1.13,0,.28,.35,.22);
 }
 const pose=(t,p={})=>{
   const walking=!!(p.walk||p.preview800),beat=t*(walking?8.6:2.1);
   body.position.y=(walking?.065:.022)*Math.abs(Math.sin(beat));
   head.rotation.z=.028*Math.sin(t*2.2);head.rotation.y=.035*Math.sin(t*1.6);
   for(let i=0;i<legs.length;i++)legs[i].rotation.x=Math.sin(beat+i*Math.PI)*(walking?.43:.03);
   for(let i=0;i<arms.length;i++){arms[i].rotation.x=Math.sin(beat+i*Math.PI)*(walking?.40:.03)-(p.casting?.22:0);arms[i].rotation.z=(i?1:-1)*.11;}
   gun.rotation.x=-(p.casting?.25:0)+.04*Math.sin(beat);
   liveThread.visible=!!p.casting;liveThread.position.y=.025*Math.sin(t*23);
   spoolBands.forEach((band,i)=>{band.rotation.y=(p.casting?t*12:0)+i*.14;band.position.y=.745+i*.078+(p.casting?.035*Math.sin(t*23+i*.7):0);});
   if(ornaments[0])ornaments[0].rotation.y=.12*Math.sin(t*(walking?7:2.4));
   for(let i=1;i<ornaments.length;i++)ornaments[i].rotation.y=.09*Math.sin(t*2.8+i);
 };
 return {a,body,head,gun,arms,legs,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),carretelRig:true};
}

// Cartoon sewing projectile: an oversized metal needle with a visible eye
// and a loop of colored thread. +Z is its forward axis, scaled by the renderer.
function carretelNeedleModel(parent,color='#80edf0'){
 const a=group(parent),steel='#d8f2f1',rim='#6794a9',gold='#fff1b9';
 shape(a,'cyl',rim,0,0,0,.20,.92,.20).rotation.x=Math.PI/2;
 shape(a,'cyl',steel,0,.025,.05,.145,.84,.145).rotation.x=Math.PI/2;
 shape(a,'cone',gold,0,0,.64,.19,.40,.19).rotation.x=Math.PI/2;
 const eyeGeo=geometries.carretelNeedleEye919??=new T.TorusGeometry(.16,.044,7,16);
 const eye=new T.Mesh(eyeGeo,materials.carretelNeedleEyeMat919??=new T.MeshStandardMaterial({color:steel,roughness:.35}));eye.rotation.x=Math.PI/2;eye.position.set(0,.015,-.49);a.add(eye);
 const t=shape(a,'orb',color,0,.005,-.73,.26,.15,.36,true);shape(a,'orb','#f5ffff',0,.09,-.73,.095,.095,.10,true);
 const yarnGeo=geometries.carretelNeedleYarn919??=new T.TorusGeometry(.18,.045,6,16);
 const yarn=new T.Mesh(yarnGeo,materials['carretelNeedleYarnMat919'+color]??=new T.MeshBasicMaterial({color}));yarn.rotation.set(Math.PI/2,0,.35);yarn.position.set(0,0,-.94);a.add(yarn);
 a.userData.carretelNeedleAnimate=t=>{yarn.rotation.z=.32+.32*Math.sin(t*21);yarn.position.x=.09*Math.sin(t*17)};
 return a;
}
// One bounded dynamic mesh for every laid thread. World-space stitches are
// updated only as the path grows; no individual segment object allocations.
function carretelThreadModel(parent,q){
 const root=group(parent),max=40,stamp=new T.BufferGeometry(),under=new T.BufferGeometry();
 function mesh(geo,color){geo.setAttribute('position',new T.BufferAttribute(new Float32Array(max*18),3));geo.setDrawRange(0,0);const mat=materials['carretelTrail919'+color]??=new T.MeshBasicMaterial({color,side:T.DoubleSide,depthWrite:false});const m=new T.Mesh(geo,mat);m.userData.owned88=true;m.frustumCulled=false;root.add(m);return m;}
 const base=mesh(under,'#163b48'),top=mesh(stamp,q.color||'#80edf0');
 const end=shape(root,'orb',q.color||'#80edf0',0,.085,0,.24,.15,.24,true),knot=shape(root,'gem','#fff7bd',0,.13,0,.16,.16,.16,true);
 let count=-1,lastX=NaN,lastZ=NaN;
 const write=(geo,points,w,y,shorten=false)=>{
   const a=geo.attributes.position.array;let n=0;
   for(let i=1;i<points.length&&i<=max;i++){
     const p=points[i-1],v=points[i],dx=v.x-p.x,dz=v.z-p.z,len=Math.hypot(dx,dz);if(len<.005)continue;
     const px=-dz/len*w,pz=dx/len*w,gap=shorten?.10:0,ax=p.x+dx*gap,az=p.z+dz*gap,bx=v.x-dx*gap,bz=v.z-dz*gap;
     const v0=[ax+px,y,az+pz],v1=[ax-px,y,az-pz],v2=[bx+px,y,bz+pz],v3=[bx-px,y,bz-pz];
     for(const pos of [v0,v1,v2,v2,v1,v3]){a[n++]=pos[0];a[n++]=pos[1];a[n++]=pos[2]}
   }
   geo.attributes.position.needsUpdate=true;geo.setDrawRange(0,n/3);
 };
 root.userData.carretelThreadAnimate=(trail,t,gameTime)=>{
   const pts=trail.points||[],last=pts.at(-1);if(!last){root.visible=false;return}root.visible=true;
   if(pts.length!==count||last.x!==lastX||last.z!==lastZ){write(under,pts,.065,.035);write(stamp,pts,.043,.045,true);count=pts.length;lastX=last.x;lastZ=last.z;}
   const pulse=.85+.18*Math.sin(t*9+trail.id);end.position.set(last.x,.092,last.z);end.scale.set(.23*pulse,.13,.23*pulse);knot.position.set(last.x,.17+.045*Math.sin(t*8),last.z);knot.scale.setScalar(.14*pulse);knot.rotation.y=t*2;
 };
 root.userData.carretelThreadAnimate(q,0,0);return root;
}
