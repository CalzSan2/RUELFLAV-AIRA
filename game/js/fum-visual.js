'use strict';
// Fum — smoke elemental. Rounded cartoon volume, visible ember and violet scarf.
function fumCloudModel(parent,color='#77718e'){
 const g=group(parent),puffs=[];
 if(!geometries.fumSmokeTex51){
  const n=64,b=new Uint8Array(n*n*4);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const nx=(x+.5-n/2)/(n/2),ny=(y+.5-n/2)/(n/2),r=Math.hypot(nx,ny),ang=Math.atan2(ny,nx);
   const noisy=r+.045*Math.sin(ang*7+r*18)+.035*Math.cos(nx*21+ny*17);
   const fade=Math.max(0,1-noisy);const i=(y*n+x)*4;
   b[i]=b[i+1]=b[i+2]=255;b[i+3]=Math.round(255*Math.min(1,(fade*1.8)**1.45)*.95);
  }
  const tex=new T.DataTexture(b,n,n,T.RGBAFormat);tex.needsUpdate=true;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearFilter;geometries.fumSmokeTex51=tex;
 }
 for(let i=0;i<16;i++){
  const a=i*2.39996323,r=.13+.43*((i*7)%17)/16,y=.15+.29*((i*3)%7)/6;
  const tint=i%3===0?'#c0b5d1':i%3===1?color:'#504663',key='fumVaporMat:'+tint;
  const mat=materials[key]??=new T.SpriteMaterial({map:geometries.fumSmokeTex51,color:tint,transparent:true,opacity:.62,depthWrite:false});
  const m=new T.Sprite(mat),sz=.64+.2*(i%3);m.position.set(Math.cos(a)*r,y,Math.sin(a)*r);m.scale.set(sz,sz*.63,1);g.add(m);
  const b=m.position.clone();puffs.push({m,b,i,sz});
 }
 g.userData.fumCloudAnimate=(t)=>{for(const {m,b,i,sz} of puffs){m.position.set(b.x+.09*Math.sin(t*1.1+i),b.y+.07*Math.sin(t*1.6+i*2),b.z+.08*Math.cos(t*1.2+i));m.scale.set(sz*(1+.10*Math.sin(t*2+i)),sz*(.64+.11*Math.cos(t*1.8+i)),1);}};
 return g;
}
function fumRig(parent,skin=0,evolved=false){
 const a=group(parent),solid=group(a),body=group(solid),head=group(body,0,1.62,.02),gun=group(body),legs=[],arms=[],wisps=[];
 const base=evolved?'#635473':'#666185',dusk=evolved?'#41304f':'#3f355f',light=evolved?'#a99abf':'#a79cc3',smoke=evolved?'#a681de':'#87839e',scarf=evolved?'#a65bff':'#9225e0',amber=evolved?'#ffc652':'#ffad45';
 const O=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'orb',c,x,y,z,w,h,d,flat);
 const curve=(g,color,pts,r)=>{const key='fum-tube:'+color;const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),18,r,10,false),materials[key]??=new T.MeshStandardMaterial({color,roughness:.63}));m.userData.owned88=true;g.add(m);return m;};
 const smokeTip=(g,x,y,z,scale,side)=>{const q=group(g,x,y,z);O(q,base,0,0,0,.53,.64,.48);curve(q,base,[[0,.15,0],[side*.07,.31,0],[side*.27,.49,-.04],[side*.33,.57,-.12],[side*.23,.66,-.16]],.15);q.scale.setScalar(scale);wisps.push(q);return q;};
 O(body,dusk,0,.78,0,1.14,1.18,.90);
 O(body,base,0,.96,.04,1.27,1.10,.98);
 O(body,base,-.39,.66,-.03,.64,.76,.68);O(body,base,.40,.69,-.01,.67,.78,.70);
 O(body,light,-.29,1.18,.38,.43,.48,.22);
 O(head,dusk,0,.14,-.03,1.54,1.23,1.07);
 O(head,base,0,.19,.045,1.41,1.10,1.04);
 O(head,base,-.51,.11,.01,.67,.75,.79);O(head,base,.52,.21,-.035,.67,.82,.81);
 O(head,light,-.36,.46,.33,.61,.49,.39);
 // Broad curled violet plume closely follows the portrait's iconic silhouette.
 const plume=group(head,.08,.50,-.02),sh=new T.Shape();sh.moveTo(-.45,-.05);sh.bezierCurveTo(-.67,.22,-.43,.54,-.12,.62);sh.bezierCurveTo(.23,.66,.22,.41,.47,.49);sh.bezierCurveTo(.81,.60,.70,.93,.94,.97);sh.bezierCurveTo(1.34,.98,1.48,.55,1.24,.34);sh.bezierCurveTo(1.12,.22,.87,.26,.80,.43);sh.bezierCurveTo(.98,.37,1.06,.54,.93,.61);sh.bezierCurveTo(.79,.69,.78,.36,.59,.21);sh.bezierCurveTo(.36,.01,.02,.03,-.45,-.05);sh.closePath();
 const gm=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.24,bevelEnabled:true,bevelThickness:.09,bevelSize:.055,bevelSegments:3,curveSegments:24}),materials.fumCrest51??=new T.MeshStandardMaterial({color:'#362648',roughness:.56}));gm.userData.owned88=true;plume.add(gm);gm.position.z=-.19;
 curve(plume,scarf,[[-.34,.09,.10],[-.21,.44,.11],[.06,.46,.11],[.44,.30,.12],[.77,.48,.12],[.98,.78,.12],[1.21,.62,.12]],.062);wisps.push(plume);
 smokeTip(head,-.42,.39,-.20,.72,-1);
 smokeTip(head,.56,.28,-.29,.66,1);
 // Large ivory eyes, ember irises and an expressive crooked grin.
 for(const side of [-1,1]){
  const x=side*.28;
  const eyeShape=(inner)=>{const q=new T.Shape(),f=(x,y)=>[x*side,y];const k=inner?.84:1;
   q.moveTo(...f(.07*k,.11*k));q.bezierCurveTo(...f(.23*k,.16*k),...f(.43*k,.30*k),...f(.57*k,.35*k));q.bezierCurveTo(...f(.67*k,.18*k),...f(.64*k,-.04*k),...f(.49*k,-.14*k));q.bezierCurveTo(...f(.32*k,-.22*k),...f(.13*k,-.14*k),...f(.07*k,.11*k));q.closePath();return q;};
  for(const inner of [false,true]){const geo=new T.ShapeGeometry(eyeShape(inner),20),m=new T.Mesh(geo,materials['fumEye51'+inner]??=new T.MeshBasicMaterial({color:inner?'#fff6e1':'#211b30',side:T.DoubleSide}));m.userData.owned88=true;m.position.set(0,.09,inner?.69:.674);head.add(m);}

  O(head,amber,x+side*.008,.15,.735,.23,.25,.085);
  O(head,'#271a29',x+side*.008,.15,.786,.12,.16,.05,true);
  O(head,'#fff8de',x-.037,.21,.818,.058,.07,.027,true);
  O(head,dusk,x,.33,.615,.52,.13,.13).rotation.z=side*.20;
 }
 const smile=new T.Shape();smile.moveTo(-.18,-.24);smile.quadraticCurveTo(.08,-.29,.33,-.15);smile.quadraticCurveTo(.24,-.47,.02,-.46);smile.quadraticCurveTo(-.12,-.42,-.18,-.24);
 const sm=new T.Mesh(new T.ShapeGeometry(smile,20),materials.fumSmile51??=new T.MeshBasicMaterial({color:'#21182f',side:T.DoubleSide}));sm.userData.owned88=true;sm.position.set(0,.13,.693);head.add(sm);
 const teeth=new T.Shape();teeth.moveTo(-.135,-.27);teeth.quadraticCurveTo(.09,-.31,.285,-.19);teeth.quadraticCurveTo(.205,-.40,.04,-.40);teeth.quadraticCurveTo(-.075,-.40,-.135,-.27);const tm=new T.Mesh(new T.ShapeGeometry(teeth,20),materials.fumTeeth51??=new T.MeshBasicMaterial({color:'#fff3d7',side:T.DoubleSide}));tm.userData.owned88=true;tm.position.set(0,.13,.701);head.add(tm);

 // Raised neck scarf with separate knot and moving cloth trails.
 const shawl=group(body,0,1.22,.14);O(shawl,scarf,0,0,0,1.25,.26,1.00);O(shawl,'#aa82ff',0,.065,.47,.91,.075,.09);
 const knot=group(shawl,.54,.025,.14);O(knot,scarf,0,0,0,.31,.25,.32);
 for(let i=0;i<2;i++){let tab=group(knot,.1,-.06,-.02-i*.16);curve(tab,scarf,[[0,0,0],[.24,-.10,-.04],[.45,-.16,-.22],[.62,-.28-i*.12,-.36]],.095);wisps.push(tab);}
 // Amber ember within a ring of darker smoke.
 O(body,dusk,0,.80,.49,.67,.56,.15);O(body,'#9b70d4',0,.80,.58,.51,.47,.09);
 O(body,amber,0,.80,.64,.36,.36,.13,true);O(body,'#fff0a0',-.075,.88,.71,.12,.10,.036,true);
 for(const side of [-1,1]){
  const arm=group(body,side*.55,1.02,.02);
  O(arm,base,side*.12,-.02,0,.47,.48,.48);O(arm,base,side*.25,-.29,.06,.68,.61,.64);
  O(arm,dusk,side*.27,-.32,.14,.45,.30,.37);O(arm,base,side*.27,-.27,.17,.48,.35,.37);
  for(let j=0;j<3;j++)O(arm,light,side*(.13+.12*j),-.29,.32,.12,.14,.11);
  arms.push(arm);
  const foot=group(solid,side*.29,.36,.02);O(foot,base,0,-.10,0,.55,.47,.65);O(foot,light,0,-.15,.22,.41,.25,.48);
  foot.visible=false;legs.push(foot);
  smokeTip(body,side*.38,.54,-.38,.71,side);
  if(evolved){
   const crown=smokeTip(head,side*.40,.49,-.12,.94,side);crown.rotation.z=side*-.35;
   O(head,'#d4adff',side*.50,.58,.21,.21,.20,.11,true);
   O(body,'#d2a2ff',side*.41,.93,.41,.24,.12,.09,true);
   curve(body,'#ce97ff',[[side*.44,1.08,.39],[side*.28,.97,.53],[side*.35,.81,.56],[side*.19,.70,.64]],.023);
   const plume=smokeTip(body,side*.59,1.05,-.31,1.03,side);plume.rotation.z=side*-.5;
  }
 }
 // The portrait has no shoes: a curling smoke tail floats below the torso.
 const tail=group(body,0,.22,0);
 const ts=new T.Shape();ts.moveTo(-.43,.25);ts.bezierCurveTo(-.75,.02,-.39,-.25,-.06,-.29);ts.bezierCurveTo(.34,-.35,.5,-.18,.64,-.09);ts.bezierCurveTo(.40,-.08,.54,-.44,.82,-.38);ts.bezierCurveTo(.63,-.65,.14,-.63,-.11,-.50);ts.bezierCurveTo(-.68,-.55,-.98,-.15,-.43,.25);ts.closePath();
 const tailmesh=new T.Mesh(new T.ExtrudeGeometry(ts,{depth:.25,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:3,curveSegments:20}),materials.fumTail51??=new T.MeshStandardMaterial({color:base,roughness:.52}));tailmesh.userData.owned88=true;tail.add(tailmesh);tailmesh.position.z=-.18;wisps.push(tail);
 curve(tail,light,[[-.43,.07,.10],[-.30,-.27,.12],[.14,-.34,.12],[.41,-.29,.11]],.06);
 const vapor=group(a),vol=fumCloudModel(vapor,evolved?'#a97bdf':'#807a9d');
 vol.position.y=.35;vol.scale.set(1.65,2.4,1.65);
 const center=O(vapor,amber,0,.93,0,.17,.17,.17,true);
 const eye=O(vapor,'#ffeead',-.17,1.42,.13,.12,.07,.06,true);O(vapor,'#ffeead',.17,1.42,.13,.12,.07,.06,true);
 vapor.visible=false;gun.visible=false;
 const pose=(t,p={})=>{const isVapor=!!p.fumVapor;vapor.visible=isVapor;solid.visible=!isVapor;if(isVapor){vol.userData.fumCloudAnimate?.(t);vapor.rotation.y=t*.8;vapor.position.y=.06*Math.sin(t*3);return;}
  const move=p.walk||p.preview800,beat=t*(move?8:2.5);body.position.y=.35+.065*Math.sin(beat*.55);head.rotation.z=.025*Math.sin(beat*.6);
  for(let i=0;i<arms.length;i++){arms[i].rotation.x=Math.sin(beat+i*Math.PI)*(move?.45:.055)-(p.casting>0?.6*Math.sin(Math.PI*Math.min(1,p.casting/.48)):0);arms[i].rotation.z=(i?1:-1)*.20;}
  legs.forEach((q,i)=>q.rotation.x=Math.sin(beat+i*Math.PI)*(move?.44:.055));
  wisps.forEach((q,i)=>{q.rotation.y=.12*Math.sin(t*2.5+i);q.rotation.z=.07*Math.sin(t*3+i);});
 };
 return {a,body,head,gun,legs,arms,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),fumRig:true};
}
