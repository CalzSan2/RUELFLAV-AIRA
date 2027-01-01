'use strict';
// Wooden thread-spool adventurer: shared geometry/material caches, with a true
// evolved silhouette and compact rig compatible with native arena animations.
function carretelRig(parent,skin=0,evolved=false){
 const a=group(parent),body=group(a),head=group(body,0,1.67,0),gun=group(body,.75,1.14,.16),arms=[],legs=[],ornaments=[],spoolBands=[];
 const wood='#cb9161',edge='#86502f',light='#f1c486',ink='#2d2134';
 const thread=evolved?'#ffc95e':'#39bdaa',threadDark=evolved?'#d17436':'#187d82',cloth=evolved?'#493251':'#793c59',trim=evolved?'#ffda8e':'#e0b674',cream='#fff1d3',metal=evolved?'#ffe3a3':'#a8d6dc';
 const O=(g,c,x,y,z,w,h,d)=>shape(g,'orb',c,x,y,z,w,h,d);
 const C=(g,c,x,y,z,w,h,d)=>shape(g,'cyl',c,x,y,z,w,h,d);
 const B=(g,c,x,y,z,w,h,d)=>shape(g,'box',c,x,y,z,w,h,d);
 const G=(g,c,x,y,z,w,h,d)=>shape(g,'gem',c,x,y,z,w,h,d);
 function loop(g,c,x,y,z,r,t=.075,angle=0){
   const key='carretelLoop:'+r+':'+t,geo=geometries[key]??=new T.TorusGeometry(r,t,6,22);
   const mat=materials['carretelLoopMat'+c]??=new T.MeshStandardMaterial({color:c,roughness:.72});
   const mesh=new T.Mesh(geo,mat);mesh.rotation.x=Math.PI/2+angle;mesh.position.set(x,y,z);g.add(mesh);return mesh;
 }
 // Wide spool, tightly wound green fiber; turned wood flanges above and below.
 C(body,edge,0,.60,0,1.31,.17,1.04);C(body,wood,0,.67,0,1.40,.13,1.10);
 C(body,threadDark,0,1.04,0,1.05,.66,.82);
 for(let i=0;i<8;i++){
   const band=loop(body,i%3===0?threadDark:i%2?thread:'#6dd8be',0,.745+i*.078,0,.46,.050,i%2?.03:-.04);band.scale.z=.80;spoolBands.push(band);
 }
 C(body,wood,0,1.38,0,1.41,.135,1.10);C(body,light,0,1.46,0,1.26,.10,1.00);
 // Shoulder scarf and leather harness, with needle-thimble badge.
 const collar=O(body,cloth,0,1.44,.27,1.13,.26,.74);
 B(body,cloth,-.22,1.27,.47,.17,.53,.09).rotation.z=-.52;
 B(body,edge,.26,1.10,.46,.13,.64,.09).rotation.z=.51;
 O(body,trim,.05,.99,.51,.24,.20,.09);O(body,threadDark,.05,.99,.565,.10,.09,.026);
 const tail=group(body,-.48,1.43,-.12);B(tail,cloth,-.25,-.23,.01,.37,.67,.085).rotation.z=-.55;
 B(tail,trim,-.36,-.41,.055,.29,.06,.05).rotation.z=-.55;ornaments.push(tail);
 // Head is a second distinct rounded wooden hub with a real wooden spool crown.
 O(head,wood,0,.15,0,1.30,1.17,1.01);
 O(head,light,0,.13,.34,1.10,.91,.50);
 C(head,edge,0,.65,0,1.47,.15,1.10);C(head,light,0,.73,0,1.50,.095,1.13);
 C(head,evolved?'#eac776':thread,0,.84,0,.96,.25,.82);C(head,edge,0,.99,0,1.10,.105,.92);
 for(let i=0;i<3;i++){const band=loop(head,i%2?threadDark:thread,0,.77+i*.08,0,.43,.042);band.scale.z=.85;}
 C(head,light,0,1.055,0,1.22,.11,.97);C(head,wood,0,1.11,0,.57,.08,.56);
 C(head,edge,0,1.16,0,.20,.03,.20);
 // Sculpted, determined face with inset eye pads, colored irises and narrowed brows.
 for(const side of [-1,1]){
   const eye=group(head,side*.245,.27,.535);eye.rotation.z=side*.11;
   O(eye,ink,0,0,0,.39,.33,.095);O(eye,cream,0,-.016,.055,.31,.25,.070);
   O(eye,evolved?'#b06d30':'#247f87',-side*.035,-.029,.09,.19,.20,.055);
   O(eye,ink,-side*.035,-.034,.12,.10,.15,.035);
   O(eye,'#fffdf3',-.045,.02,.143,.067,.067,.02);
   const brow=O(head,edge,side*.245,.477,.53,.38,.115,.065);brow.rotation.z=side*.22;
   O(head,'#c77756',side*.395,.005,.478,.20,.12,.065);
   C(head,edge,side*.66,.15,0,.21,.32,.21).rotation.z=side*Math.PI/2;
   O(head,light,side*.70,.15,0,.16,.23,.22);
   // Tailor's dotted stitching across the side panels.
   for(let i=0;i<3;i++)B(head,edge,side*(.48+i*.014),-.12-i*.035,.41,.06,.025,.023).rotation.z=side*.35;
 }
 O(head,'#ca8a5b',0,.048,.58,.23,.17,.19);
 const smile=O(head,ink,0,-.17,.48,.32,.10,.075);smile.rotation.z=.10;
 O(head,'#fff4cf',0,-.153,.523,.20,.044,.045);
 // Tailor goggles tucked above the eyes, tied to rolled cap; evolved crown gains layered plates.
 for(const side of [-1,1]){
   const arm=group(body,side*.70,1.32,0);
   O(arm,cloth,side*.06,-.10,0,.47,.41,.45);
   O(arm,wood,side*.16,-.42,.035,.31,.53,.34);
   C(arm,trim,side*.17,-.58,.04,.32,.12,.36);O(arm,cream,side*.17,-.68,.13,.34,.32,.34);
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
 // Needle shuttle held in the hand, with a compact oversized eye and tip.
 C(gun,cloth,0,-.23,.04,.26,.32,.27);
 C(gun,metal,0,-.17,.33,.18,.73,.18).rotation.x=Math.PI/2;
 C(gun,trim,0,-.17,.03,.32,.20,.32).rotation.x=Math.PI/2;
 const tip=shape(gun,'cone',metal,0,-.17,.83,.225,.38,.22);tip.rotation.x=Math.PI/2;
 const eye=loop(gun,trim,0,-.16,.12,.155,.045,-Math.PI/2);eye.rotation.y=Math.PI/2;
 // A short loose colored stitch visibly unspools from the body into the hand.
 const liveThread=group(body);for(let i=0;i<6;i++){const dot=O(liveThread,thread,.34+i*.105,1.08-.10*Math.sin(i*.63),.47+i*.035,.12,.075,.09);dot.rotation.z=.3;}liveThread.visible=false;
 if(evolved){
   // A prominent golden spindle crest, embroidered apron and crown jewel.
   C(head,trim,0,1.24,0,.70,.13,.65);G(head,'#ffedc1',0,1.42,0,.36,.40,.32);
   G(body,trim,0,1.11,.57,.38,.39,.12);G(body,'#9b5f3b',0,1.11,.65,.16,.18,.04);
   C(gun,'#fff2ba',0,-.17,.48,.32,.46,.32).rotation.x=Math.PI/2;
   const tip2=shape(gun,'cone','#f5ba48',0,-.17,1.03,.34,.46,.32);tip2.rotation.x=Math.PI/2;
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
