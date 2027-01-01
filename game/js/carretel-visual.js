'use strict';
// Wooden thread-spool adventurer: shared geometry/material caches, with a true
// evolved silhouette and compact rig compatible with native arena animations.
function carretelRig(parent,skin=0,evolved=false){
 const a=group(parent),body=group(a),head=group(body,0,1.67,0),gun=group(body,.75,1.14,.16),arms=[],legs=[],ornaments=[];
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
   const band=loop(body,i%3===0?threadDark:i%2?thread:'#6dd8be',0,.745+i*.078,0,.46,.050,i%2?.03:-.04);band.scale.z=.80;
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
   if(ornaments[0])ornaments[0].rotation.y=.12*Math.sin(t*(walking?7:2.4));
   for(let i=1;i<ornaments.length;i++)ornaments[i].rotation.y=.09*Math.sin(t*2.8+i);
 };
 return {a,body,head,gun,arms,legs,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),carretelRig:true};
}
