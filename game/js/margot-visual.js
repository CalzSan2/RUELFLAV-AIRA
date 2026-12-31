'use strict';
// Marguet: a tiny living horseshoe magnet with expressive machine face,
// distinct ruby/cobalt poles, brushed pole caps and mechanical limbs.
function margotMagnetParts(parent,evolved=false){
 const a=group(parent),red=evolved?'#e48cff':'#ec4963',blue=evolved?'#7658ef':'#467bfa',cap=evolved?'#e7c9ff':'#dcebf8';
 const mat=(c)=>materials['margotM'+c]??=new T.MeshStandardMaterial({color:c,roughness:.61,metalness:.07});
 const make=(side,c)=>{
   const key='margotHalf50:'+side;
   if(!geometries[key]){
     const s=new T.Shape();
     s.moveTo(0,-.63);s.bezierCurveTo(side*.51,-.64,side*.83,-.26,side*.83,.25);
     s.lineTo(side*.83,.60);s.lineTo(side*.43,.60);s.lineTo(side*.43,.25);
     s.bezierCurveTo(side*.43,-.015,side*.24,-.23,0,-.23);s.lineTo(0,-.63);s.closePath();
     geometries[key]=new T.ExtrudeGeometry(s,{depth:.39,steps:1,bevelEnabled:true,bevelSegments:3,bevelThickness:.07,bevelSize:.055,curveSegments:18});
   }
   const o=new T.Mesh(geometries[key],mat(c));a.add(o);o.position.z=-.20;
   const end=shape(a,'box',cap,side*.63,.71,0,.48,.27,.52);if(typeof round61==='function')end.geometry=round61();
   const rim=shape(a,'box',evolved?'#6541ac':'#7489ab',side*.63,.585,.006,.465,.055,.53);if(typeof round61==='function')rim.geometry=round61();
   // Metal pole terminals with raised indicator lines.
   if(side<0){const q=shape(a,'box','#8d2f5c',side*.63,.735,.267,.20,.043,.02,true);const v=shape(a,'box','#8d2f5c',side*.63,.735,.267,.043,.17,.02,true);}
   else shape(a,'box','#3d51aa',side*.63,.735,.267,.20,.043,.02,true);
 };
 make(-1,red);make(1,blue);return a;
}
function margotMagnetModel(parent,evolved=false){
 const g=group(parent),a=margotMagnetParts(g,evolved);a.scale.setScalar(.53);a.position.y=.45;
 shape(g,'cyl',evolved?'#8a5cdc':'#647cb3',0,.095,0,.72,.16,.72);
 return g;
}
function margotRepulsorModel(parent,evolved=false){
 const a=group(parent),r=evolved?2.55:2.1,col=evolved?'#d287ff':'#8be8ff';
 const m=materials['margotGlow50'+col]??=new T.MeshBasicMaterial({color:col,transparent:true,opacity:.73,depthWrite:false});
 const edge=(name,rad,tube,arc,y,rotX=0,rotZ=0)=>{
   const key='margotRepulse50:'+name+':'+r;geometries[key]??=new T.TorusGeometry(rad,tube,6,48,arc);
   const o=new T.Mesh(geometries[key],m);o.position.y=y;o.rotation.set(rotX,0,rotZ);a.add(o);return o;
 };
 edge('base',r,.027,Math.PI*2,.075,Math.PI/2);
 edge('mid',r*.92,.022,Math.PI*2,.68,Math.PI/2);
 for(let i=0;i<4;i++){const q=edge('arc',r,.018,Math.PI,.075,0);q.rotation.y=i*Math.PI/4;}
 const haze=materials['margotSphere50'+col]??=new T.MeshBasicMaterial({color:col,transparent:true,opacity:.065,side:T.DoubleSide,depthWrite:false});
 const key='margotBubbleGeo'+r;geometries[key]??=new T.SphereGeometry(r,24,12,0,Math.PI*2,0,Math.PI/2);
 const o=new T.Mesh(geometries[key],haze);o.position.y=.075;a.add(o);
 return a;
}
function margotRig(parent,skin=0,evolved=false){
 const a=group(parent),body=group(a),head=group(body,0,1.90,0),gun=group(body),legs=[],arms=[],forearms=[],antennas=[];
 const dark=evolved?'#21172e':'#202d53',navy=evolved?'#503179':'#30446d',red=evolved?'#de72f8':'#d92c51',blue=evolved?'#7753ee':'#2768e5',silver=evolved?'#ddbcfa':'#b8c9e7',glow=evolved?'#e4a4ff':'#43dfff',white='#f6f3fb';
 const O=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'orb',c,x,y,z,w,h,d,flat),C=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'cyl',c,x,y,z,w,h,d,flat),B=(g,c,x,y,z,w,h,d,flat=false)=>{const q=shape(g,'box',c,x,y,z,w,h,d,flat);if(typeof round61==='function')q.geometry=round61();return q;};
 const plate=(g,key,pts,z,depth,col,bevel=.025)=>{
   const cache='margotPlate50:'+key;
   if(!geometries[cache]){const path=new T.Shape();pts.forEach(([x,y],i)=>i?path.lineTo(x,y):path.moveTo(x,y));path.closePath();geometries[cache]=new T.ExtrudeGeometry(path,{depth,steps:1,bevelEnabled:bevel>0,bevelSegments:2,bevelThickness:bevel,bevelSize:bevel,curveSegments:10});}
   const o=new T.Mesh(geometries[cache],materials['margotPlateMat50:'+col]??=new T.MeshStandardMaterial({color:col,roughness:.72,metalness:.07}));o.position.z=z;g.add(o);return o;
 };
 const tube=(g,key,pts,r,col,flat=false)=>{
   const k='margotTube50:'+key;if(!geometries[k])geometries[k]=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),18,r,8,false);
   const mat=materials['margotTubeMat50:'+col+':'+flat]??=(flat?new T.MeshBasicMaterial({color:col}):new T.MeshStandardMaterial({color:col,roughness:.72}));
   const m=new T.Mesh(geometries[k],mat);g.add(m);return m;
 };
 // Tailored deep-navy suit: angular silver chest reactor, thin cyan belt,
 // high silver-trimmed collar and two exposed chest capacitors.
 O(body,dark,0,.88,0,1.1,1.02,.82);
 O(body,navy,0,1.07,.005,1.18,.69,.84);
 plate(body,'torso',[[-.47,1.30],[-.22,1.40],[.22,1.40],[.47,1.30],[.39,.68],[.20,.55],[-.20,.55],[-.39,.68]],.245,.15,dark);
 plate(body,'reactor',[[-.26,1.20],[.26,1.20],[.34,1.06],[.25,.83],[.08,.73],[-.08,.73],[-.25,.83],[-.34,1.06]],.404,.105,silver);
 plate(body,'reactorFacets',[[-.23,1.16],[.23,1.16],[.28,1.07],[.15,1.00],[0,1.08],[-.15,1.00],[-.28,1.07]],.522,.012,white,.012);
 C(body,dark,0,.975,.559,.32,.08,.32).rotation.x=Math.PI/2;
 C(body,glow,0,.975,.608,.23,.045,.23,true).rotation.x=Math.PI/2;
 C(body,'#dcfaff',0,.975,.632,.145,.023,.145,true).rotation.x=Math.PI/2;
 for(const side of [-1,1]){
   const tint=side<0?red:blue;
   // Collar plates and dark armored shoulder trim, as shown in the portrait.
   plate(body,'lapel'+side,[[side*.12,1.31],[side*.54,1.45],[side*.65,1.34],[side*.41,1.07],[side*.29,1.17]],.27,.13,silver);
   plate(body,'lapelDark'+side,[[side*.18,1.32],[side*.52,1.40],[side*.56,1.34],[side*.41,1.16],[side*.34,1.23]],.43,.027,dark,.009);
   const arm=group(body,side*(side>0?.70:.62),1.19,.015);arms.push(arm);
   O(arm,dark,side*.03,-.04,0,.43,.45,.40);
   O(arm,silver,side*.045,.02,.045,.48,.35,.48);
   B(arm,navy,side*.035,-.075,.06,.39,.27,.42);
   C(arm,dark,0,-.18,0,.31,.32,.31);
   const elbow=group(arm,0,-.27,0);forearms.push(elbow);
   C(elbow,silver,0,-.16,.015,.36,.28,.36);
   C(elbow,dark,0,-.32,.015,.42,.15,.42);
   C(elbow,silver,0,-.29,.015,.435,.085,.435);
   B(elbow,glow,0,-.30,.225,.18,.057,.037,true);
   // Fingers and knuckles are deliberately authored rather than white dots.
   O(elbow,tint,0,-.49,.06,.49,.43,.43);
   for(let j=0;j<3;j++)B(elbow,tint,side*(j-1)*.115,-.50,.237,.139,.18,.12);
   O(elbow,tint,-side*.20,-.44,.18,.21,.24,.22);
   for(let j=0;j<2;j++)B(elbow,dark,(j-.5)*.117,-.54,.297,.023,.105,.023);
   if(side>0){
     // The blue right glove grips the miniature magnet. Parent it to the wrist
     // so the magnet follows every stance, attack, movement, and lobby pose.
     elbow.add(gun);gun.position.set(.02,-.66,.115);
     const small=margotMagnetParts(gun,evolved);small.scale.setScalar(.36);small.position.y=.0;small.rotation.z=0;
     const grip=C(gun,tint,0,-.20,-.07,.20,.12,.20);grip.rotation.x=Math.PI/2;
   }
   // Solid armored greaves with split-color toes, not floating spheres.
   const leg=group(a,side*.29,.50,0);legs.push(leg);
   C(leg,dark,0,-.04,0,.36,.34,.34);B(leg,navy,0,-.14,.07,.39,.29,.41);
   B(leg,silver,0,-.18,.205,.33,.16,.075);
   B(leg,tint,0,-.35,.15,.49,.28,.57);O(leg,tint,0,-.33,.29,.48,.25,.41);
   B(leg,dark,0,-.43,.16,.53,.13,.69);B(leg,glow,0,-.385,.418,.28,.047,.033,true);
   // Rear battery, two glowing portrait capacitors and physical power cables.
   C(body,dark,side*.31,.96,-.41,.29,.63,.29);
   for(let j=0;j<4;j++)C(body,tint,side*.31,.75+j*.13,-.41,.35,.055,.35);
   O(body,silver,side*.31,1.28,-.41,.31,.16,.31);
   C(body,dark,side*.43,1.15,.43,.20,.29,.20);C(body,glow,side*.43,1.15,.44,.159,.19,.16,true);
   C(body,silver,side*.43,1.29,.43,.21,.075,.21);C(body,silver,side*.43,1.01,.43,.21,.075,.21);
   tube(body,'cable'+side,[[side*.43,.99,.43],[side*.45,.83,.47],[side*.33,.77,.53],[side*.20,.88,.57]],.041,tint);
   B(body,glow,side*.30,.64,.395,.31,.065,.035,true).rotation.z=side*.08;
   B(body,silver,side*.19,.54,.392,.09,.17,.06).rotation.z=side*.12;
   for(let j=0;j<2;j++)B(body,dark,side*.18,.91+j*.057,.529,.07,.025,.012);
 }
 // Large U silhouette; the open centre is actual negative space rather than
 // a painted symbol. The face belongs to the magnet's curved lower bridge.
 const magnet=margotMagnetParts(head,evolved);magnet.scale.setScalar(1.06);
 const face=O(head,dark,0,-.35,.155,1.28,.67,.38);face.geometry=geometries.margotSmoothFace50??=new T.SphereGeometry(.5,32,22);
 O(head,navy,0,-.34,.315,1.19,.59,.27);
 for(const side of [-1,1]){
   const t=side<0?red:blue;
   // Tilted brows and large asymmetrical expressive eyes match the artwork.
   const pupil=O(head,white,side*.253,-.235,.425,.365,.375,.10);pupil.rotation.z=side*-.31;
   O(head,t,side*.237,-.229,.485,.18,.23,.046).rotation.z=side*-.14;
   O(head,'#14192e',side*.23,-.21,.518,.104,.157,.026);
   O(head,'#ffffff',side*.205,-.154,.531,.058,.065,.02);
   const eyebrow=B(head,dark,side*.246,-.048,.444,.34,.082,.065);eyebrow.rotation.z=side*.20;
   for(let i=0;i<2;i++)O(head,'#fd91ab',side*(.385+i*.075),-.408-i*.02,.45,.086,.044,.028).rotation.z=side*.24;
 }
 // Open smiling mouth, white upper teeth and pink tongue are literal inset art.
 plate(head,'smileOutline',[[-.20,-.45],[-.07,-.473],[.085,-.465],[.21,-.421],[.18,-.54],[.087,-.60],[-.033,-.60],[-.145,-.54]],.43,.025,dark,.018);
 plate(head,'smileTeeth',[[-.175,-.459],[-.045,-.479],[.09,-.469],[.186,-.444],[.158,-.493],[-.10,-.512]],.472,.009,white,.008);
 O(head,'#eb638e',.015,-.557,.481,.175,.07,.017);
 if(evolved){
   // Ascension is a new silhouette: jagged crown terminals, levitating
   // magnetic halves, angular shoulder fins, greaves and a fractured core.
   for(const side of [-1,1]){
     const pole=group(head,side*.67,.80,-.012);pole.rotation.z=-side*.22;
     plate(pole,'evoTip'+side,[[-.23,-.10],[.23,-.10],[.22,.19],[.09,.40],[0,.31],[-.10,.40],[-.24,.16]],-.19,.39,'#7045ae',.04);
     const shard=shape(pole,'gem',glow,0,.12,.28,.23,.33,.12,true);shard.rotation.z=side*.24;
     B(pole,silver,0,-.10,.243,.38,.09,.09);
     const floating=group(head,side*.93,.22,-.07);floating.rotation.z=side*.31;
     plate(floating,'levitate'+side,[[side*.05,-.21],[side*.25,-.10],[side*.31,.18],[side*.13,.42],[-side*.04,.23],[-side*.01,.01]],-.09,.18,'#62399d',.032);
     tube(floating,'floatingVein'+side,[[side*.09,-.13,.14],[side*.15,.02,.14],[side*.12,.15,.14],[side*.22,.24,.14]],.025,glow,true);
     antennas.push({node:floating,y:.22,side});
     plate(body,'ascShoulder'+side,[[side*.39,1.35],[side*.52,1.48],[side*.83,1.42],[side*.90,1.22],[side*.62,1.05],[side*.48,1.12]],-.18,.44,'#402568',.045);
     plate(body,'ascShoulderEdge'+side,[[side*.45,1.35],[side*.53,1.43],[side*.80,1.38],[side*.83,1.26],[side*.64,1.15]],.305,.04,glow,.012);
     tube(body,'evoFracture'+side,[[side*.31,1.18,.55],[side*.24,1.09,.59],[side*.29,1.03,.58],[side*.15,.87,.55]],.018,glow,true);
     const leg=legs[side<0?0:1];plate(leg,'ascGreave'+side,[[-.18,.03],[.18,.03],[.22,-.22],[.11,-.31],[-.1,-.31],[-.22,-.22]],.22,.10,'#593384',.025);
     B(leg,glow,0,-.14,.345,.11,.22,.03,true);
     const arm=forearms[side<0?0:1];plate(arm,'ascGauntlet'+side,[[-.21,-.05],[.21,-.05],[.27,-.27],[.14,-.39],[-.13,-.39],[-.27,-.27]],-.22,.15,'#4d2878',.035);
   }
   const halo=group(head,0,.09,-.34),key='margotEvoHalo50';geometries[key]??=new T.TorusGeometry(.63,.038,8,44,Math.PI*1.62);
   for(let i=0;i<2;i++){const ring=new T.Mesh(geometries[key],materials.margotEvoHalo50??=new T.MeshBasicMaterial({color:'#c97aff'}));ring.rotation.z=i*Math.PI+.2;halo.add(ring);}halo.rotation.x=.30;antennas.push({node:halo,y:.09,side:0});
   const crystal=shape(body,'gem',glow,0,.975,.66,.24,.32,.16,true);crystal.rotation.z=Math.PI/4;
 }
 const pose=(t,p={})=>{
   const moving=p.walk||p.preview800,beat=t*(moving?8:2.2),cast=p.casting>0?Math.sin(Math.PI*Math.min(1,p.casting/.48)):0;
   body.position.y=(moving?.055:.026)*Math.abs(Math.sin(beat));head.rotation.z=.024*Math.sin(t*2.6);
   legs.forEach((l,i)=>l.rotation.x=Math.sin(beat+i*Math.PI)*(moving?.53:.04));
   arms.forEach((l,i)=>{l.rotation.x=(i?-.32:-.13)+Math.sin(beat+i*Math.PI)*(moving?.30:.055)-(i?.52:.26)*cast;l.rotation.z=(i?1:-1)*(i?.42:.19);});
   forearms[0].rotation.x=-.52;forearms[1].rotation.x=-1.88+.75*cast;forearms[1].rotation.z=.21;
   // Keep the miniature upright in the raised blue glove, even as the
   // forearm articulates. The handle remains in the grasp.
   gun.rotation.x=-(arms[1].rotation.x+forearms[1].rotation.x);gun.rotation.z=-.25;
   antennas.forEach(({node,y,side},i)=>{node.position.y=y+.055*Math.sin(t*3.2+i);node.rotation.y=side*.14*Math.sin(t*3.2+i);});
 };
 return {a,body,head,gun,legs,arms,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),margotRig:true};
}
