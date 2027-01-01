'use strict';
function meyStarModel(parent,color='#b8e6e8'){
 const a=group(parent);
 if(!geometries.meyStar){const s=new T.Shape();for(let i=0;i<12;i++){const t=i*Math.PI/6,r=i%3===0?.72:i%3===1?.26:.35;const x=Math.cos(t)*r,y=Math.sin(t)*r;if(!i)s.moveTo(x,y);else s.lineTo(x,y);}s.closePath();geometries.meyStar=new T.ExtrudeGeometry(s,{depth:.075,bevelEnabled:true,bevelSegments:1,bevelSize:.025,bevelThickness:.025,steps:1});}
 const blade=new T.Mesh(geometries.meyStar,materials['meyStar'+color]??=new T.MeshStandardMaterial({color,metalness:.38,roughness:.27}));blade.rotation.x=-Math.PI/2;a.add(blade);
 shape(a,'cyl','#182c4c',0,.065,0,.38,.16,.38);shape(a,'cyl',color,0,.15,0,.19,.08,.19,true);
 return a;
}
function meyRig(parent,skin=0,evolved=false){
 const a=group(parent),body=group(a),head=group(body,0,1.65,0),gun=group(body),legs=[],arms=[],tails=[];
 const c=evolved?'#9a72db':'#54cbd3',ink=evolved?'#25193e':'#1d2147',accent=evolved?'#b36bff':'#25d2d6',ice=evolved?'#e6d9ff':'#d9fffb',cloth=evolved?'#49306d':'#34306a',fold=evolved?'#6746a0':'#4e4b8b';
 const C=(g,col,x,y,z,w,h,d)=>shape(g,'cyl',col,x,y,z,w,h,d);
 const B=(g,col,x,y,z,w,h,d)=>shape(g,'box',col,x,y,z,w,h,d);
 const O=(g,col,x,y,z,w,h,d)=>shape(g,'orb',col,x,y,z,w,h,d);
 // PET body contour with molded neck, shoulder, waist and bottom ring.
 const pts=[[0,.42],[.35,.42],[.47,.50],[.54,.64],[.54,.78],[.51,.88],[.44,.96],[.365,1.07],[.36,1.16],[.39,1.24],[.45,1.34],[.50,1.43],[.53,1.54],[.53,1.72],[.47,1.89],[.32,2.04],[.19,2.11],[.19,2.26],[0,2.26]].map(v=>new T.Vector2(...v));
 const plastic=new T.Mesh(new T.LatheGeometry(pts,40),materials['meyPETClear'+c]??=new T.MeshPhysicalMaterial({color:evolved?'#ae99f6':'#74d8ff',roughness:.13,clearcoat:1,clearcoatRoughness:.1,transparent:true,opacity:.25,depthWrite:false,side:T.FrontSide}));plastic.userData.owned88=true;plastic.name='MEY transparent PET bottle';body.add(plastic);
 // Water is a separate, slightly smaller volume reaching the shoulders, with a discrete animated meniscus.
 const waterColor=evolved?'#9471eb':'#178de0', waterTop=1.79;
 const wpts=[[0,.47],[.31,.47],[.425,.54],[.49,.65],[.49,.78],[.46,.88],[.39,.96],[.315,1.07],[.31,1.16],[.34,1.24],[.40,1.34],[.45,1.43],[.48,1.54],[.48,1.72],[.456,waterTop],[0,waterTop]].map(v=>new T.Vector2(...v));
 const waterMat=materials['meyWater'+waterColor]??=new T.MeshPhysicalMaterial({color:waterColor,roughness:.23,clearcoat:.8,transparent:true,opacity:.73,depthWrite:false,side:T.FrontSide,emissive:waterColor,emissiveIntensity:.10});
 const water=new T.Mesh(new T.LatheGeometry(wpts,40),waterMat);water.userData.owned88=true;water.name='MEY inner water volume';water.renderOrder=1;body.add(water);plastic.renderOrder=2;
 const level=new T.Mesh(new T.CircleGeometry(.457,40),materials['meyMeniscus'+waterColor]??=new T.MeshPhysicalMaterial({color:evolved?'#ede0ff':'#c8f9ff',roughness:.12,transparent:true,opacity:.77,depthWrite:false,side:T.DoubleSide,clearcoat:1}));level.rotation.x=-Math.PI/2;level.position.y=waterTop+.002;level.userData.owned88=true;level.name='MEY visible water surface';level.renderOrder=1;body.add(level);
 const rim=new T.Mesh(new T.TorusGeometry(.447,.011,6,40),materials['meyWaterLine'+waterColor]??=new T.MeshBasicMaterial({color:evolved?'#dec8ff':'#94edff',transparent:true,opacity:.78,depthWrite:false}));rim.rotation.x=-Math.PI/2;rim.position.y=waterTop+.006;rim.renderOrder=1;rim.userData.owned88=true;body.add(rim);
 const airBubbles=[];for(let j=0;j<5;j++){const a=j*2.399;const q=O(body,evolved?'#e2d4fa':'#c5f7ff',Math.sin(a)*.25,.68+j*.19,Math.cos(a)*.29,.055,.055,.055);q.material=materials['meyAir']??=new T.MeshBasicMaterial({color:'#deffff',transparent:true,opacity:.56,depthWrite:false});q.renderOrder=1;airBubbles.push(q);}

 for(let i=0;i<4;i++){const y=.59+i*.085,r=[.514,.548,.548,.535][i];const tor=new T.Mesh(new T.TorusGeometry(r,.016,6,30),materials['meyRing'+ice]??=new T.MeshStandardMaterial({color:ice,roughness:.32}));tor.rotation.x=Math.PI/2;tor.position.y=y;tor.userData.owned88=true;body.add(tor);}
 const plate=(g,col,pts,z,depth=.07)=>{const sh=new T.Shape();pts.forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));sh.closePath();const o=new T.Mesh(new T.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelThickness:.025,bevelSize:.022,bevelSegments:2,steps:1}),materials['meyPlate'+col]??=new T.MeshStandardMaterial({color:col,roughness:.48,metalness:.12}));o.position.z=z;o.userData.owned88=true;g.add(o);return o;};
 const ribbon=(g,col,points,w)=>{const pos=[],idx=[];for(let i=0;i<points.length;i++){const [x,y,z]=points[i],wd=w*(1-i/points.length*.6);pos.push(x-wd,y,z,x+wd,y,z);if(i){let a=(i-1)*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:col,side:T.DoubleSide,roughness:.8}));mesh.userData.owned88=true;g.add(mesh);return mesh;};
 // Bottle label becomes a strapped ninja tunic.
 // Tailored open-front vest follows the PET waist instead of a solid cylinder.
 const tube=(g,col,points,r)=>{const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));const geo=new T.TubeGeometry(curve,Math.max(8,points.length*5),r,7,false);const mesh=new T.Mesh(geo,materials['meyClothTube'+col]??=new T.MeshStandardMaterial({color:col,roughness:.75}));mesh.userData.owned88=true;g.add(mesh);return mesh;};
 const rows=[[.87,.544,.10],[.96,.458,.17],[1.07,.386,.26],[1.16,.382,.40],[1.24,.414,.56],[1.34,.475,.75],[1.43,.527,.96],[1.48,.536,1.0]],pos=[],idx=[];
 for(let i=0;i<rows.length;i++){const [y,r,k]=rows[i];for(let j=0;j<=24;j++){const t=k+(Math.PI*2-2*k)*j/24;pos.push(r*Math.sin(t),y,r*Math.cos(t));if(i&&j){const k=i*25+j;idx.push(k-26,k-25,k,k-26,k,k-1);}}}
 const vgeo=new T.BufferGeometry();vgeo.setAttribute('position',new T.Float32BufferAttribute(pos,3));vgeo.setIndex(idx);vgeo.computeVertexNormals();const vest=new T.Mesh(vgeo,materials['meyVest'+ink]??=new T.MeshStandardMaterial({color:ink,roughness:.86,side:T.DoubleSide}));vest.userData.owned88=true;body.add(vest);
 for(const side of [-1,1])tube(body,accent,rows.map(([y,r,k])=>[side*(r+.012)*Math.sin(k),y,(r+.012)*Math.cos(k)]),.036);
 C(body,ink,0,.835,0,1.091,.13,1.091);
 // Diagonal cloth belt and a recognizable silver buckle.
 tube(body,cloth,[[-.47,1.37,.22],[-.31,1.27,.36],[-.13,1.12,.41],[.13,.98,.43],[.34,.87,.42]],.058);
 const buckle=plate(body,'#c3d2ee',[[-.15,.071],[.15,.071],[.15,-.07],[-.15,-.07]].map(([x,y])=>[x+.10,y+.83]),.541,.035);plate(body,ink,[[-.094,.038],[.094,.038],[.094,-.038],[-.094,-.038]].map(([x,y])=>[x+.10,y+.83]),.585,.012);B(body,ice,.10,.83,.602,.035,.09,.025);

 // A true screw cap with molded grips and headband.
 C(body,ink,0,2.27,0,.49,.25,.49);C(body,cloth,0,2.39,0,.51,.065,.51);C(body,cloth,0,2.18,0,.53,.105,.53);C(body,accent,0,2.16,0,.54,.026,.54);O(body,cloth,.25,2.19,-.04,.23,.15,.20);
 for(let j=0;j<14;j++){const t=j*Math.PI*2/14,o=B(body,fold,Math.cos(t)*.236,2.28,Math.sin(t)*.236,.035,.15,.042);o.rotation.y=-t;}
 // Layered cloth mask around the bottle with modeled flowing folds.
 const wrap=(g,col,rad,y,h,tilt=0)=>{const rows=4,seg=32,pp=[],ii=[];for(let j=0;j<=rows;j++)for(let i=0;i<=seg;i++){const a=i/seg*Math.PI*2,front=Math.cos(a),f=j/rows,rr=rad+.017*Math.sin(f*3*Math.PI)*(.6+.4*front);pp.push(rr*Math.sin(a),y+(f-.5)*h+tilt*Math.sin(a)*front+.012*Math.sin(a*3+f),rr*Math.cos(a));if(j&&i){let k=j*(seg+1)+i;ii.push(k-seg-2,k-seg-1,k,k-seg-2,k,k-1);}}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pp,3));geo.setIndex(ii);geo.computeVertexNormals();const m=new T.Mesh(geo,materials['meyWrap'+col]??=new T.MeshStandardMaterial({color:col,side:T.DoubleSide,roughness:.91}));m.userData.owned88=true;g.add(m);};
 wrap(head,cloth,.55,-.11,.27,.043);wrap(head,ink,.563,-.16,.085,-.04);
 tube(head,fold,[[-.39,-.075,.404],[-.22,-.057,.533],[.06,-.035,.574],[.27,-.07,.492],[.43,-.10,.354]],.026);
 tube(head,ink,[[-.38,-.19,.42],[-.19,-.175,.54],[.10,-.11,.565],[.32,-.105,.465]],.024);
 tube(head,fold,[[-.27,-.205,.50],[0,-.18,.568],[.20,-.15,.527]],.017);
 O(head,'#b5f6f5',-.35,.33,.33,.095,.18,.028).rotation.z=-.28;

 for(const side of [-1,1]){
   // Expressive ninja eyes, bright whites and pupils under tilted brows.
   const eye=O(head,ice,side*.215,.20,.446,.36,.24,.075);eye.rotation.z=side*.19;
   O(head,evolved?'#be72ff':'#0ed8d7',side*.21,.19,.485,.15,.18,.04);O(head,ink,side*.21,.20,.514,.082,.12,.022);O(head,'#ffffff',side*.195,.24,.527,.041,.045,.015);
   const brow=B(head,ink,side*.217,.32,.45,.30,.065,.09);brow.rotation.z=side*.22;
   const arm=group(body,side*.57,1.35,0);O(arm,ink,0,-.07,0,.28,.36,.31);C(arm,'#c6e4e9',0,-.28,.015,.26,.36,.26);for(let i=0;i<3;i++){C(arm,ink,0,-.18-i*.10,.015,.272,.025,.272);}C(arm,accent,0,-.43,.015,.30,.12,.30);O(arm,ink,0,-.51,.035,.32,.30,.34);arms.push(arm);
   const leg=group(a,side*.25,.50,0);C(leg,ink,0,-.15,0,.29,.37,.3);B(leg,accent,0,-.27,.05,.31,.125,.37);O(leg,ink,0,-.40,.09,.40,.23,.61);legs.push(leg);
   // Two trailing headband fabric panels, remain attached as he runs.
   const tail=group(body,.25,2.18,-.04);const wing=side===1?[[0,0,0],[.15,.02,-.12],[.39,.13,-.23],[.62,.15,-.37],[.74,.05,-.46]]:[[0,0,0],[.15,-.06,-.13],[.36,-.17,-.20],[.56,-.25,-.34],[.66,-.28,-.45]];ribbon(tail,cloth,wing,.115);ribbon(tail,fold,wing.map(([x,y,z])=>[x,y+.026,z+.008]),.043);tails.push(tail);
   if(evolved){plate(arm,'#2b1648',[[-.22,.08],[-.12,.21],[.14,.22],[.27,.05],[.14,-.17],[-.17,-.15]],.02,.20);plate(arm,accent,[[-.125,-.18],[.13,-.15],[.17,-.38],[0,-.47],[-.14,-.37]],.14,.06);plate(leg,'#301b51',[[-.15,.02],[.15,.02],[.19,-.18],[.06,-.30],[-.14,-.23]],.10,.11);
     const gem=shape(body,'gem',accent,side*.36,1.22,.44,.20,.30,.15,true);gem.rotation.z=side*.24;
     const crest=shape(body,'cone',ink,side*.22,2.46,0,.19,.43,.19);crest.rotation.z=-side*.40;
     ribbon(tail,'#6635a3',[[0,0,.01],[.15,-.12,-.14],[.38,-.34,-.43],[.63,-.50,-.68],[.73,-.62,-.70]],.13);
   }
 }
 if(evolved){const badge=shape(body,'gem',accent,0,1.06,.59,.26,.35,.16,true);badge.rotation.z=Math.PI/4;C(body,'#351b55',0,.83,0,1.1,.10,1.1);for(const side of [-1,1])plate(body,'#2d1948',[[side*.09,1.34],[side*.34,1.42],[side*.40,1.31],[side*.25,1.11],[side*.12,1.14]],.39,.065);}
 const backStar=meyStarModel(gun,evolved?'#c18afb':'#b7d9df');backStar.position.set(.13,1.34,-.61);backStar.rotation.x=Math.PI/2;backStar.rotation.z=.45;backStar.scale.setScalar(.76);gun.visible=true;
 const pose=(t,p={})=>{const moving=p.walk||p.preview800,beat=t*(moving?9:2.2);body.position.y=(moving?.065:.018)*Math.abs(Math.sin(beat));const wave=Math.sin(beat)*.015;level.rotation.y=wave;rim.rotation.y=wave;airBubbles.forEach((q,j)=>q.position.y=.68+j*.19+.035*Math.sin(t*3+j));head.rotation.z=.018*Math.sin(t*2.4);legs.forEach((l,i)=>l.rotation.x=Math.sin(beat+i*Math.PI)*(moving?.57:.03));arms.forEach((l,i)=>{l.rotation.x=Math.sin(beat+i*Math.PI)*(moving?.40:.035)-(p.casting>0?.46*Math.sin(Math.PI*Math.min(1,p.casting/.48)):0);l.rotation.z=(i?1:-1)*.12;});tails.forEach((l,i)=>{l.rotation.x=.20+Math.sin(t*7+i)*.15+(moving?.5:0);l.rotation.z=(i?1:-1)*.2+Math.sin(t*4+i)*.1;});};
 a.userData.meyPose=pose;return {a,body,head,gun,legs,arms,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),meyRig:true};
}
