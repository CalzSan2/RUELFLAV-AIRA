'use strict';
// Reusable mesh helpers: transparent amber tape over an opaque cardboard core.
function lacreBand(g,r,t,x,y,z,color,opacity=1){
 const key='lacreTorus'+r+':'+t,geo=geometries[key]??=new T.TorusGeometry(r,t,16,64);
 const mat=materials['lacreBand'+color+opacity]??=new T.MeshStandardMaterial({color,roughness:.33,metalness:.12,transparent:opacity<1,opacity,depthWrite:opacity===1});
 const o=new T.Mesh(geo,mat);o.position.set(x,y,z);g.add(o);return o;
}
function lacreStripModel(parent,z){
 const a=group(parent),len=Math.hypot(z.ex-z.x,z.ez-z.z),c=z.color||'#ffc15d';
 a.position.set((z.x+z.ex)*.5,.055,(z.z+z.ez)*.5);a.rotation.y=-Math.atan2(z.ez-z.z,z.ex-z.x);
 const mat=materials['lacreField'+c]??=new T.MeshBasicMaterial({color:c,opacity:.52,transparent:true,depthWrite:false,side:T.DoubleSide});
 const m=new T.Mesh(geometries.lacreFloor??=new T.PlaneGeometry(1,1),mat);m.rotation.x=-Math.PI/2;m.scale.set(len,z.width*2,1);a.add(m);
 for(const side of [-1,1]){shape(a,'box',c,0,.025,side*z.width,len,.027,.075,true);}
 for(let i=-len*.5+.28;i<len*.5;i+=.7){const dash=shape(a,'box','#fff3c0',i,.037,0,.065,.025,z.width*1.28,true);dash.rotation.y=.35;}
 return a;
}
function lacreShotModel(parent,color='#ffc15d'){
 const a=group(parent);
 const loop=lacreBand(a,.25,.067,0,0,0,color,.87);loop.rotation.x=Math.PI/2;
 shape(a,'box',color,0,.01,-.28,.39,.035,.45);
 shape(a,'box','#fff5bb',0,.031,-.41,.36,.018,.06,true);
 return a;
}
function lacreRig(parent,skin=0,evolved=false){
 const a=group(parent),body=group(a),head=group(body,0,1.38,0),gun=group(body),arms=[],legs=[],ribbons=[];
 const ink='#1a3742',sole='#15424a',teal=evolved?'#157d91':'#207b81',edge=evolved?'#2de9d2':'#e99936',amber=evolved?'#77f9da':'#ffb24e',card=evolved?'#456068':'#a56f36',cream=evolved?'#d2fff7':'#ffebbb';
 const O=(p,c,x,y,z,w,h,d,lit=false)=>shape(p,'orb',c,x,y,z,w,h,d,lit);
 const B=(p,c,x,y,z,w,h,d)=>{const m=shape(p,'box',c,x,y,z,w,h,d);if(typeof round61==='function')m.geometry=round61();return m;};
 const cyl=(p,c,x,y,z,d,len)=>{const m=shape(p,'cyl',c,x,y,z,d,len,d);m.rotation.x=Math.PI/2;return m;};
 // Hollow roll silhouette: cardboard interior, rear rim, laminated resin layers.
 lacreBand(head,.65,.16,0,0,-.28,card);
 lacreBand(head,.65,.18,0,0,-.09,edge);
 lacreBand(head,.66,.18,0,0,.10,amber,.71);
 lacreBand(head,.65,.15,0,0,.29,amber,.88);
 lacreBand(head,.66,.055,0,0,.39,cream,.86);
 lacreBand(head,.43,.055,0,0,.29,cream);
 lacreBand(head,.43,.08,0,0,.12,card);
 // Floating cheerful teal spool hub inside the hollow ring, visible behind rim.
 O(head,teal,0,-.015,.12,.81,.76,.34);
 O(head,'#64cbd0',0,.08,.28,.72,.53,.16);
 for(const side of [-1,1]){
   O(head,ink,side*.19,.14,.37,.245,.30,.10);
   O(head,'#fcffff',side*.16,.205,.424,.087,.095,.028,true);
   O(head,'#fbe7b5',side*.27,-.06,.34,.13,.095,.06);
 }
 const mouth=O(head,ink,0,-.19,.364,.29,.145,.064);
 O(head,'#ffac85',0,-.214,.398,.16,.058,.036);
 // Little blue mechanic overalls and soft gloves/boots.
 O(body,teal,0,.63,0,.92,.60,.67);
 B(body,ink,0,.52,.308,.65,.24,.09);
 B(body,cream,0,.53,.365,.28,.18,.08);
 B(body,edge,0,.53,.413,.15,.09,.035);
 for(const side of [-1,1]){
   const arm=group(body,side*.62,.88,.025);arms.push(arm);
   O(arm,teal,side*.13,-.17,0,.30,.46,.32);
   O(arm,cream,side*.20,-.38,.12,.36,.30,.30);
   O(arm,edge,side*.06,-.35,.22,.12,.20,.12);
   const leg=group(a,side*.28,.40,0);legs.push(leg);
   O(leg,ink,0,-.13,.01,.27,.44,.28);
   O(leg,teal,0,-.27,.115,.49,.30,.58);
   B(leg,sole,0,-.34,.11,.49,.11,.56);
   B(leg,cream,0,-.24,.31,.34,.10,.13);
 }
 // Unrolled tongue of tape curls like a scarf on the left; layered curved strips.
 const ribbon=group(head,-.49,.47,-.07);ribbons.push(ribbon);
 function strip(p,points,color,opacity=.82){
   const verts=points.flatMap(([x,y,z])=>[[x,y+.18,z],[x,y-.18,z]]),indices=[];
   for(let j=0;j<points.length-1;j++){const i=j*2;indices.push(i,i+1,i+2,i+1,i+3,i+2);}
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts.flat(),3));geo.setIndex(indices);geo.computeVertexNormals();
   const mat=materials['lacreRibbon'+color]??=new T.MeshStandardMaterial({color,side:T.DoubleSide,transparent:true,opacity,roughness:.36,depthWrite:false});
   const m=new T.Mesh(geo,mat);m.userData.owned88=true;p.add(m);return m;
 }
 strip(ribbon,[[0,0,0],[-.28,.17,-.02],[-.55,.21,-.05],[-.79,.10,-.02],[-.92,-.17,.13],[-1.06,-.25,.14]],amber);
 B(ribbon,cream,-1.055,-.25,.15,.085,.35,.045);
 // A visible mini applicator on the right hand.
 const tool=group(gun,.77,.56,.28);tool.rotation.z=-.24;
 lacreBand(tool,.20,.065,0,0,0,edge);
 B(tool,cream,0,-.27,0,.18,.31,.22);
 B(tool,teal,0,.21,-.02,.40,.11,.28);
 if(evolved){
   // Industrial twin-reel armor, serrated crown, broad turquoise ribbon wings.
   for(const side of [-1,1]){
     lacreBand(body,.26,.10,side*.56,.88,-.43,'#54e4c7',.90);
     O(body,ink,side*.55,.88,-.43,.34,.34,.24);
     B(body,'#429aa2',side*.63,.94,.32,.49,.35,.26);
     lacreBand(body,.20,.075,side*.72,.97,.48,'#deffd0',.96);
     B(body,'#fbcf53',side*.69,.67,.41,.29,.12,.10);
     const wing=group(head,side*.60,.28,-.29);ribbons.push(wing);
     strip(wing,[[0,0,0],[side*.30,.33,-.14],[side*.66,.32,-.27],[side*.86,.02,-.39],[side*.95,-.32,-.27]],'#4ef8d3',.9);
     B(wing,'#eaffd6',side*.92,-.30,-.28,.09,.34,.045);
   }
   for(let i=0;i<5;i++){const theta=Math.PI/2+(i-2)*.31;const lug=B(head,'#bffbe8',Math.cos(theta)*.68,Math.sin(theta)*.72,.18,.18,.26,.29);lug.rotation.z=theta-Math.PI/2;}
   lacreBand(head,.78,.045,0,0,-.36,'#83ffcb',.9);
   // Two raised industrial locking hooks and the central serrated cutter.
   for(const side of [-1,1]){const hook=B(head,'#d5fff0',side*.36,.79,.04,.19,.38,.31);hook.rotation.z=-side*.22;B(head,'#2b7d82',side*.36,.84,.23,.10,.19,.08);}
   B(head,'#f7ba4a',0,.82,.19,.34,.16,.24);for(let i=-1;i<=1;i++)shape(head,'cone','#fff6c9',i*.10,.96,.19,.11,.17,.12);
 }
 const pose=(t,p={})=>{
   const walk=p.walk||p.preview800,beat=t*(walk?9:2.3);
   body.position.y=(walk?.07:.022)*Math.abs(Math.sin(beat));
   head.rotation.z=.035*Math.sin(t*2.5);
   legs.forEach((l,i)=>l.rotation.x=Math.sin(beat+i*Math.PI)*(walk?.45:.03));
   arms.forEach((l,i)=>{l.rotation.x=Math.sin(beat+i*Math.PI)*(walk?.35:.05)-(p.casting?.65:0);l.rotation.z=(i?1:-1)*-.12;});
   ribbons.forEach((r,i)=>r.rotation.z=Math.sin(t*(walk?5.6:2.0)+i)*.12);
   tool.rotation.x=p.casting?-.42:.05*Math.sin(t*3);
 };
 return {a,body,head,gun,arms,legs,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),lacreRig:true};
}
