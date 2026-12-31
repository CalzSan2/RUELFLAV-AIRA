'use strict';
// Void retains a featureless mask; angular limbs and cables define its silhouette.
function voidRig(parent,skin=0,evolved=false){
 const a=group(parent),body=group(a,0,.08,0),head=group(body,0,1.91,0),gun=group(body),legs=[],wings=[],arms=[],wisps=[];
 const night='#101322',rim='#25253b',deep='#15182a',glow='#49346a';
 const O=(g,c,x,y,z,w,h,d)=>shape(g,'orb',c,x,y,z,w,h,d),C=(g,c,x,y,z,w,h,d)=>shape(g,'cyl',c,x,y,z,w,h,d);
 // Beveled structural plates, curved cables and luminous fracture lines.
 const shard=(g,pts,color=night,depth=.08,bevel=.025)=>{
  const outline=new T.Shape();outline.moveTo(...pts[0]);for(const p of pts.slice(1))outline.lineTo(...p);outline.closePath();
  const geo=new T.ExtrudeGeometry(outline,{depth,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel*.88,bevelSegments:2,steps:1});
  const mat=materials['void:'+color]??=new T.MeshStandardMaterial({color,roughness:.58,metalness:.18});
  const m=new T.Mesh(geo,mat);m.userData.owned88=true;g.add(m);return m;
 };
 const plate=(g,pts,c,z,d,bev=.035)=>{const q=shard(g,pts,c,d,bev);q.position.z=z;return q;};
 const tube=(g,pts,color,r=.025,lit=false)=>{
  const curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));
  const geo=new T.TubeGeometry(curve,Math.max(5,pts.length*4),r,7,false);
  const key='void-cable:'+color+':'+lit;
  const mat=materials[key]??=new T.MeshStandardMaterial({color,roughness:.5,metalness:.18,emissive:lit?color:'#000000',emissiveIntensity:lit?1.25:0});
  const m=new T.Mesh(geo,mat);m.userData.owned88=true;g.add(m);return m;
 };
 const seam=evolved?'#b96fff':'#63547d',dark='#252539',edge='#38334e';
 // Preserve the original head shape and fully faceless mask.
 const smoothHead=geometries.voidHead914??=new T.SphereGeometry(.5,40,28);O(head,rim,0,0,-.035,1.11,1.30,.90).geometry=smoothHead;O(head,night,0,0,.045,1.06,1.23,.92).geometry=smoothHead;
 // Tapered chest and hips: defined shoulders, a waist and angular armor.
 plate(body,[[-.51,1.43],[-.33,1.64],[.33,1.64],[.51,1.43],[.43,1.02],[.28,.86],[-.28,.86],[-.43,1.02]],deep,-.32,.65,.085);
 plate(body,[[-.32,.91],[.32,.91],[.35,.68],[.21,.48],[-.21,.48],[-.35,.68]],night,-.25,.51,.045);
 plate(body,[[-.41,1.39],[-.27,1.49],[-.04,1.32],[-.04,1.05],[-.30,1.13]],dark,.32,.06,.026);
 plate(body,[[.41,1.39],[.27,1.49],[.04,1.32],[.04,1.05],[.30,1.13]],dark,.32,.06,.026);
 plate(body,[[-.12,1.29],[0,1.40],[.12,1.29],[.09,1.04],[0,.97],[-.09,1.04]],edge,.36,.042,.01);
 for(const side of [-1,1]){
  const arm=group(body,side*.62,1.38,0);
  C(arm,deep,0,-.08,0,.32,.36,.34);
  plate(arm,[[-.19,.15],[.16,.15],[.19,-.13],[.12,-.46],[-.13,-.46],[-.19,-.22]],night,-.18,.36,.055);
  plate(arm,[[-.15,.10],[.15,.10],[.12,-.15],[-.11,-.23]],edge,.17,.035,.025);
  const fore=group(arm,side*.026,-.48,.01);
  C(fore,rim,0,0,0,.26,.17,.28);
  plate(fore,[[-.14,.03],[.14,.03],[.18,-.24],[.12,-.42],[-.12,-.42],[-.18,-.24]],deep,-.16,.33,.037);
  plate(fore,[[-.13,-.06],[.13,-.06],[.10,-.27],[-.10,-.34]],dark,.17,.035,.018);
  const fist=group(fore,0,-.43,.04);
  plate(fist,[[-.14,.05],[.13,.05],[.16,-.11],[.06,-.20],[-.10,-.19],[-.16,-.08]],night,-.145,.29,.032);
  for(let j=0;j<3;j++)shape(fist,'box',edge,-.085+j*.085,-.075,.15,.047,.12,.055);
  tube(arm,[[side*.11,.05,-.14],[side*.23,-.09,-.10],[side*.21,-.33,-.03],[side*.12,-.44,.06]],seam,.022,evolved);
  tube(fore,[[side*.13,-.04,.19],[side*.06,-.16,.205],[side*.105,-.23,.21],[side*.02,-.36,.19]],seam,evolved?.023:.012,evolved);
  arms.push(arm);
  const leg=group(a,side*.30,.53,0);
  plate(leg,[[-.17,.09],[.17,.09],[.15,-.27],[.11,-.42],[-.14,-.42],[-.18,-.19]],night,-.19,.38,.036);
  plate(leg,[[-.12,-.07],[.12,-.07],[.10,-.32],[-.10,-.32]],dark,.19,.035,.02);
  plate(leg,[[-.18,-.31],[.18,-.31],[.21,-.47],[.18,-.53],[-.19,-.53],[-.21,-.44]],deep,-.22,.60,.035);
  tube(leg,[[side*.10,.03,.22],[side*.02,-.11,.23],[side*.075,-.19,.23],[0,-.30,.23]],seam,evolved?.019:.01,evolved);
  legs.push(leg);
  // Trailing back cables are attached to the torso, not floating props.
  for(let j=0;j<2;j++){
   const x=side*(.36+j*.13),y=1.25-j*.24,z=-.31-j*.07;
   tube(body,[[x,y,z],[side*(.65+j*.11),y-.16,z-.24],[side*(.81+j*.08),y-.56,z-.37],[side*(.62+j*.16),y-.90,z-.40]],j?rim:edge,.047-j*.012);
   tube(body,[[x,y,z-.03],[side*(.65+j*.11),y-.16,z-.27],[side*(.81+j*.08),y-.56,z-.40],[side*(.62+j*.16),y-.90,z-.43]],seam,.012,evolved);
  }
  const flap=group(body,side*.27,.80,-.25);
  const q=shard(flap,[[0,.25],[side*.22,.12],[side*.43,-.52],[side*.10,-.32],[side*.02,-.64],[-side*.13,-.11]],night,.08);q.rotation.y=side*.08;
  if(evolved){
   // Branching fracture marks: original, asymmetrical purple energy.
   tube(body,[[side*.39,1.43,.404],[side*.23,1.29,.414],[side*.28,1.19,.414],[side*.10,1.04,.432]],seam,.022,true);
   tube(body,[[side*.23,1.29,.42],[side*.12,1.32,.43],[side*.08,1.19,.43]],'#d69cff',.013,true);
   tube(body,[[side*.24,.87,.32],[side*.08,.77,.33],[side*.18,.68,.32]],seam,.018,true);
   tube(arm,[[side*.10,.08,.23],[-side*.03,-.10,.23],[side*.08,-.25,.23],[-side*.03,-.39,.22]],seam,.018,true);
   // Head remains faceless: energy fractures only on the temples/crown.
   tube(head,[[side*.47,.40,.20],[side*.40,.26,.36],[side*.49,.11,.22]],seam,.018,true);
  }
 }
 if(evolved){
  // Three different pairs: long upper wings, sweeping middle feathers,
  // and lower fins. Each is an independently articulated 3D silhouette.
  for(const side of [-1,1])for(let i=0;i<3;i++){
   const root=group(body,side*.39,1.45-i*.30,-.28-i*.025);
   root.rotation.y=side*(.14+i*.23);root.rotation.z=side*(.09-i*.07);
   const len=[1.76,1.5,1.15][i],rise=[1.38,.53,-.51][i];
   const pts=[[0,.13],[side*len*.34,rise*.70+.32],[side*len*.88,rise+.26],[side*len,rise+.55],[side*len*.84,rise-.11],[side*len*.65,rise-.39],[side*len*.76,rise-.60],[side*len*.39,rise*.17-.47],[side*len*.45,-.58],[side*.12,-.18]];
   shard(root,pts,i===1?'#11101b':'#090910',.074);
   tube(root,[[side*.12,.08,.115],[side*len*.34,rise*.70+.23,.115],[side*len*.57,rise*.80+.10,.115],[side*len*.88,rise+.24,.115]],'#8c48e3',.016,true);
   for(let j=0;j<3;j++){
    const q=group(root,side*(len*(.18+j*.20)),rise*(.20+j*.24),.04);
    shard(q,[[0,.20],[side*(.42-j*.06),.21],[side*(.54-j*.06),-.13],[side*.19,-.42],[-side*.05,-.06]],j%2?deep:rim,.042);
   }
   wings.push({root,side,i});
  }
  // Outer crown of dark, broken horns (not a face).
  for(const side of [-1,1]){const r=group(head,side*.34,.44,-.08);shard(r,[[0,-.1],[side*.28,.54],[side*.42,.72],[side*.31,.21],[side*.14,-.09]],darkColor(),.08);}
 }
 function darkColor(){return '#10101a';}
 // A Void is a hole in the light, not a shaded material. Keep the exact
 // articulated silhouette and opaque depth, but remove all surface lighting.
 const abyss=materials.voidAbyss914??=new T.MeshBasicMaterial({color:0x000000,toneMapped:false,fog:false});
 const fracture=materials.voidFracture914??=new T.MeshBasicMaterial({color:'#ba59ff',toneMapped:false,fog:false});
 const fractureHot=materials.voidFractureHot914??=new T.MeshBasicMaterial({color:'#dda3ff',toneMapped:false,fog:false});
 a.traverse(m=>{if(!m.isMesh)return;const old=m.material;const light=old.emissive&&old.emissive.getHex()!==0;
   m.material=evolved&&light?(old.emissive.r>.45?fractureHot:fracture):abyss;
 });
 // Curved, tapered tendrils attached to the body dissolve the rigid outline.
 // They're actual 3D shapes, not screen overlays, and move with the joints.
 const shadowMat=materials.voidWisp914??=new T.MeshBasicMaterial({color:0x000000,toneMapped:false,fog:false,side:T.DoubleSide});
 const haloMat=materials.voidGhostEdge914??=new T.MeshBasicMaterial({color:'#26113d',toneMapped:false,fog:false,side:T.DoubleSide,transparent:true,opacity:.18,depthWrite:false});
 function wisp(parent,x,y,z,side,len,seed){
  const pivot=group(parent,x,y,z),sh=new T.Shape();
  sh.moveTo(-side*.06,0);sh.bezierCurveTo(side*.15,.04,side*.40,len*.14,side*.30,len*.39);
  sh.bezierCurveTo(side*.26,len*.64,side*.45,len*.76,side*.62,len);
  sh.bezierCurveTo(side*.28,len*.86,-side*.03,len*.58,side*.06,len*.34);
  sh.bezierCurveTo(-side*.11,len*.12,-side*.12,.04,-side*.06,0);
  const geo=new T.ShapeGeometry(sh,10),mesh=new T.Mesh(geo,shadowMat);
  mesh.userData.owned88=true; pivot.add(mesh);
  const edge=new T.Mesh(geo,haloMat);edge.scale.set(1.08,1.025,1);edge.position.z=-.025;pivot.add(edge);
  wisps.push({pivot,side,seed});
 }
 for(const side of [-1,1]){
  wisp(body,side*.39,1.32,-.17,side,.62,side+1);
  wisp(body,side*.40,.72,-.29,side,-.71,side+3);
  wisp(head,side*.39,.05,-.20,side,side<0?.29:.37,side+5);
 }
 gun.visible=false;
 const pose=(time,p={})=>{const moving=!!p.walk||!!p.preview800,beat=time*(moving?8:2.4);
  body.position.y=.07+(moving?.06:.025)*Math.abs(Math.sin(beat));head.rotation.z=.018*Math.sin(beat*.53);
  legs.forEach((l,i)=>l.rotation.x=Math.sin(beat+i*Math.PI)*(moving?.49:.03));
  arms.forEach((arm,i)=>{arm.rotation.x=Math.sin(beat+i*Math.PI)*(moving?.35:.04)+(p.casting>0?-.48*Math.sin(p.casting/.48*Math.PI):0);arm.rotation.z=(i?1:-1)*(.24+.045*Math.cos(beat+i));});
  for(const {pivot,side,seed} of wisps){pivot.rotation.z=side*(.11+.16*Math.sin(time*3.1+seed));pivot.rotation.y=side*(.35+.28*Math.cos(time*2.3+seed));pivot.scale.y=1+.15*Math.sin(time*4+seed);}
  for(const {root,side,i} of wings){root.rotation.y=side*(.15+i*.23+Math.sin(time*2+i*.7)*.15);root.rotation.z=side*(.08-i*.08+Math.sin(time*2+i*.6)*.08);}
 };
 return {a,body,head,gun,legs,arms,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),voidRig:true};
}
