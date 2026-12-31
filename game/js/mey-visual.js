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
 const c=evolved?'#baa0fc':'#8be7e5',ink=evolved?'#181127':'#132940',accent=evolved?'#b36bff':'#34bdc5',ice=evolved?'#d8caff':'#dcfffb';
 const C=(g,col,x,y,z,w,h,d)=>shape(g,'cyl',col,x,y,z,w,h,d);
 const B=(g,col,x,y,z,w,h,d)=>shape(g,'box',col,x,y,z,w,h,d);
 const O=(g,col,x,y,z,w,h,d)=>shape(g,'orb',col,x,y,z,w,h,d);
 // PET body contour with molded neck, shoulder, waist and bottom ring.
 const pts=[[0,.42],[.35,.42],[.47,.50],[.54,.64],[.54,.78],[.51,.88],[.44,.96],[.365,1.07],[.36,1.16],[.39,1.24],[.45,1.34],[.50,1.43],[.53,1.54],[.53,1.72],[.47,1.89],[.32,2.04],[.19,2.11],[.19,2.26],[0,2.26]].map(v=>new T.Vector2(...v));
 const plastic=new T.Mesh(new T.LatheGeometry(pts,24),materials['meyPET'+c]??=new T.MeshStandardMaterial({color:c,roughness:.37,metalness:.08}));plastic.userData.owned88=true;body.add(plastic);
 for(let i=0;i<4;i++){const y=.59+i*.085,r=[.514,.548,.548,.535][i];const tor=new T.Mesh(new T.TorusGeometry(r,.016,6,30),materials['meyRing'+ice]??=new T.MeshStandardMaterial({color:ice,roughness:.32}));tor.rotation.x=Math.PI/2;tor.position.y=y;tor.userData.owned88=true;body.add(tor);}
 const plate=(g,col,pts,z,depth=.07)=>{const sh=new T.Shape();pts.forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));sh.closePath();const o=new T.Mesh(new T.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelThickness:.025,bevelSize:.022,bevelSegments:2,steps:1}),materials['meyPlate'+col]??=new T.MeshStandardMaterial({color:col,roughness:.48,metalness:.12}));o.position.z=z;o.userData.owned88=true;g.add(o);return o;};
 const ribbon=(g,col,points,w)=>{const pos=[],idx=[];for(let i=0;i<points.length;i++){const [x,y,z]=points[i],wd=w*(1-i/points.length*.6);pos.push(x-wd,y,z,x+wd,y,z);if(i){let a=(i-1)*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:col,side:T.DoubleSide,roughness:.8}));mesh.userData.owned88=true;g.add(mesh);return mesh;};
 // Bottle label becomes a strapped ninja tunic.
 const tunicProfile=[[.535,.88],[.456,.96],[.384,1.07],[.379,1.16],[.409,1.24],[.469,1.34],[.519,1.43]].map(v=>new T.Vector2(...v));const tunic=new T.Mesh(new T.LatheGeometry(tunicProfile,24),materials['meyTunic'+ink]??=new T.MeshStandardMaterial({color:ink,roughness:.86,side:T.DoubleSide}));tunic.userData.owned88=true;body.add(tunic);C(body,accent,0,.82,0,1.084,.055,1.084);
 ribbon(body,accent,[[-.32,1.40,.39],[-.15,1.26,.39],[0,1.14,.39],[.14,1.00,.42],[.28,.88,.43]],.072);
 O(body,'#e9fbff',0,.81,.55,.21,.14,.11);O(body,ink,0,.81,.613,.11,.075,.035);
 // A true screw cap with molded grips and headband.
 C(body,ink,0,2.27,0,.48,.25,.48);C(body,accent,0,2.40,0,.51,.07,.51);
 for(let j=0;j<12;j++){const t=j*Math.PI/6,o=B(body,accent,Math.cos(t)*.227,2.26,Math.sin(t)*.227,.038,.17,.035);o.rotation.y=-t;}
 C(head,ink,0,-.055,0,1.095,.27,1.095);plate(head,ink,[[-.35,.01],[-.18,.10],[.23,.08],[.36,.005],[.29,-.14],[-.28,-.14]],.42,.04);plate(head,evolved?'#7248a9':'#245775',[[-.24,.018],[-.055,.041],[.24,-.055],[.13,-.08]],.478,.009);
 for(const side of [-1,1]){
   // Expressive ninja eyes, bright whites and pupils under tilted brows.
   const eye=O(head,ice,side*.215,.20,.445,.34,.23,.11);eye.rotation.z=side*.19;
   O(head,evolved?'#be72ff':'#0ed8d7',side*.21,.19,.51,.14,.17,.053);O(head,ink,side*.21,.20,.549,.079,.12,.038);O(head,'#ffffff',side*.195,.24,.568,.040,.045,.021);
   const brow=B(head,ink,side*.217,.32,.45,.30,.065,.09);brow.rotation.z=side*.22;
   const arm=group(body,side*.57,1.35,0);O(arm,ink,0,-.07,0,.28,.36,.31);C(arm,'#c6e4e9',0,-.28,.015,.26,.36,.26);for(let i=0;i<3;i++){C(arm,ink,0,-.18-i*.10,.015,.272,.025,.272);}C(arm,accent,0,-.43,.015,.30,.12,.30);O(arm,ink,0,-.51,.035,.32,.30,.34);arms.push(arm);
   const leg=group(a,side*.25,.50,0);C(leg,ink,0,-.15,0,.29,.37,.3);B(leg,accent,0,-.27,.05,.31,.125,.37);O(leg,ink,0,-.40,.09,.40,.23,.61);legs.push(leg);
   // Two trailing headband fabric panels, remain attached as he runs.
   const tail=group(head,side*.22,.01,-.46);ribbon(tail,ink,[[0,0,0],[side*.15,-.04,-.14],[side*.27,-.14,-.32],[side*.37,-.35,-.53],[side*.48,-.53,-.62]],.10);ribbon(tail,accent,[[0,0,-.004],[side*.15,-.04,-.144],[side*.27,-.14,-.324],[side*.37,-.35,-.534],[side*.48,-.53,-.624]],.032);tails.push(tail);
   if(evolved){plate(arm,'#2b1648',[[-.22,.08],[-.12,.21],[.14,.22],[.27,.05],[.14,-.17],[-.17,-.15]],.02,.20);plate(arm,accent,[[-.125,-.18],[.13,-.15],[.17,-.38],[0,-.47],[-.14,-.37]],.14,.06);plate(leg,'#301b51',[[-.15,.02],[.15,.02],[.19,-.18],[.06,-.30],[-.14,-.23]],.10,.11);
     const gem=shape(body,'gem',accent,side*.36,1.22,.44,.20,.30,.15,true);gem.rotation.z=side*.24;
     const crest=shape(body,'cone',ink,side*.22,2.46,0,.19,.43,.19);crest.rotation.z=-side*.40;
     ribbon(tail,'#6635a3',[[0,0,.01],[side*.15,-.12,-.14],[side*.38,-.34,-.43],[side*.63,-.64,-.68],[side*.73,-.88,-.70]],.13);
   }
 }
 if(evolved){const badge=shape(body,'gem',accent,0,1.06,.59,.26,.35,.16,true);badge.rotation.z=Math.PI/4;C(body,'#351b55',0,.83,0,1.1,.10,1.1);for(const side of [-1,1])plate(body,'#2d1948',[[side*.09,1.34],[side*.34,1.42],[side*.40,1.31],[side*.25,1.11],[side*.12,1.14]],.39,.065);}
 const backStar=meyStarModel(gun,evolved?'#c18afb':'#b7d9df');backStar.position.set(.13,1.34,-.61);backStar.rotation.x=Math.PI/2;backStar.rotation.z=.45;backStar.scale.setScalar(.76);gun.visible=true;
 const pose=(t,p={})=>{const moving=p.walk||p.preview800,beat=t*(moving?9:2.2);body.position.y=(moving?.065:.018)*Math.abs(Math.sin(beat));head.rotation.z=.018*Math.sin(t*2.4);legs.forEach((l,i)=>l.rotation.x=Math.sin(beat+i*Math.PI)*(moving?.57:.03));arms.forEach((l,i)=>{l.rotation.x=Math.sin(beat+i*Math.PI)*(moving?.40:.035)-(p.casting>0?.46*Math.sin(Math.PI*Math.min(1,p.casting/.48)):0);l.rotation.z=(i?1:-1)*.12;});tails.forEach((l,i)=>{l.rotation.x=.20+Math.sin(t*7+i)*.15+(moving?.5:0);l.rotation.z=(i?1:-1)*.2+Math.sin(t*4+i)*.1;});};
 a.userData.meyPose=pose;return {a,body,head,gun,legs,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),meyRig:true};
}
