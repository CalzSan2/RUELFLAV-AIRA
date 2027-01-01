'use strict';
function pixelShotModel(parent,color='#64fff0'){
 const a=group(parent);
 const core=shape(a,'box',color,0,0,0,.46,.46,.46,true);core.rotation.z=Math.PI/4;core.rotation.x=Math.PI/4;
 shape(a,'box','#152747',0,0,0,.33,.33,.33);shape(a,'box','#e7fff5',0,.06,.205,.16,.16,.035,true);
 const blocks=[[-.27,.10,-.17,.16],[.26,-.11,.15,.19],[-.14,-.24,.20,.13],[.13,.25,-.12,.16],[-.48,.04,-.05,.105]];
 for(let i=0;i<blocks.length;i++){const [x,y,z,w]=blocks[i],q=shape(a,'box',i%2?color:'#ff72ef',x,y,z,w,w,w,true);q.rotation.y=Math.PI/5*i;}
 a.userData.pixelShotAnimate=t=>{core.rotation.y=t*12;core.rotation.z=.66+t*5;};
 return a;
}
function pixelZoneModel(parent,color='#63ffec'){
 const a=group(parent),edge=group(a),orbit=group(a),segments=[],bits=[];
 const accent=color.toLowerCase()==='#f366ff'?'#56ffec':'#fa65ff';
 const makeColor=c=>new T.Color(c);
 // Single transparent ground-plane shader: dark rift, moving scan, luminous
 // broken concentric tracks and a sharp radius marker. No opaque view barrier.
 const mat=materials['pixelRiftShader'+color]??=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,
  uniforms:{clock:{value:0},tint:{value:makeColor(color)},offsetTint:{value:makeColor(accent)}},
  vertexShader:`varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
  fragmentShader:`precision mediump float;
    varying vec2 vUv;uniform float clock;uniform vec3 tint;uniform vec3 offsetTint;
    float band(float x,float center,float width){return 1.0-smoothstep(width,width+0.007,abs(x-center));}
    void main(){
      vec2 p=(vUv-0.5)*2.0;float r=length(p);if(r>1.0)discard;
      float ang=atan(p.y,p.x);float t=clock;
      vec3 dark=vec3(.024,.01,.07);float radial=1.0-smoothstep(.05,.96,r);
      vec2 cell=floor((p+1.0)*13.0);float cellId=mod(cell.x*7.0+cell.y*11.0,19.0);
      vec2 f=abs(fract((p+1.0)*13.0)-0.5);
      float cellEdge=smoothstep(.45,.49,max(f.x,f.y));
      float scan=0.5+0.5*sin(18.0*p.y-t*1.8);
      float tile=step(12.0,cellId)*(.35+.43*scan)*(1.0-cellEdge);
      float lines=cellEdge*(.035+.09*radial);
      float pulse=fract(t*.19);float expanding=band(r,pulse,.012)*(1.0-pulse)*.35;
      float arc1=band(r,.76,.012)*step(.11,fract(ang*2.2+t*.12));
      float arc2=band(r,.49,.009)*step(.42,fract(-ang*2.9+t*.17));
      float rim=band(r,.968,.017);
      float rgb=band(r,.925,.008)*step(.3,fract(ang*3.9+t*.14));
      float halo=exp(-abs(r-.957)*34.0)*.35;
      float spine=band(abs(p.x),.012,.008)*exp(-r*2.3)+band(abs(p.y),.012,.008)*exp(-r*2.3);
      float eye=band(r,.16,.011)+band(r,.08,.008);
      vec3 c=mix(dark,vec3(.06,.055,.19),radial*.7);
      c+=tint*(lines+tile*.25+arc1*.68+rim*1.05+halo+expanding+spine*.23);
      c+=offsetTint*(tile*.21+arc2*.60+rgb*.90+eye*.65);
      float alpha=.43+.09*radial+.34*rim+.16*arc1+.16*halo;
      gl_FragColor=vec4(clamp(c,0.0,1.0),clamp(alpha,0.0,.93));
    }`
 });
 const plane=geometries.pixelRiftPlane??=new T.PlaneGeometry(2,2);
 const floor=new T.Mesh(plane,mat);floor.rotation.x=-Math.PI/2;floor.position.y=.018;floor.renderOrder=11;a.add(floor);
 // Sparse, permanently visible RGB edge brackets produce a readable outline.
 for(let i=0;i<28;i++){
   const t=i*Math.PI*2/28,r=i%7===0?1.012:.978,w=i%7===0?.19:.115;
   const q=shape(edge,'box',i%4===0?accent:color,Math.cos(t)*r,.033,Math.sin(t)*r,w,.075,.046,true);
   q.rotation.y=-t-Math.PI/2;segments.push({q,t,r,i});
   if(i%7===0){const pr=shape(a,'box','#f6ffff',Math.cos(t)*.974,.081,Math.sin(t)*.974,.045,.13,.037,true);pr.rotation.y=-t;}
 }
 // Smooth animated data fragments remain low and open, never form a wall.
 for(let i=0;i<18;i++){
   const theta=i*Math.PI*2/18,r=.32+(i%6)*.095,sz=.023+(i%3)*.012;
   const q=shape(orbit,'box',i%4===0?accent:color,Math.cos(theta)*r,.14+(i%3)*.15,Math.sin(theta)*r,sz,.13+(i%3)*.09,sz,true);
   bits.push({q,theta,r,h:.13+(i%3)*.13,i});
 }
 for(let i=0;i<8;i++){
   const t=i*Math.PI/4,r=.90;
   const q=shape(a,'box',i%2?accent:color,Math.cos(t)*r,.22,Math.sin(t)*r,.041,.31,.041,true);
   bits.push({q,theta:t,r,h:.22,i:i+30,static:true});
 }
 a.userData.pixelZoneAnimate=t=>{
   mat.uniforms.clock.value=t;
   for(const o of segments){const r=o.r+.007*Math.sin(t*2.1+o.i*.35);o.q.position.set(Math.cos(o.t)*r,.039+.014*Math.sin(t*2+o.i),Math.sin(o.t)*r);}
   for(const o of bits){const t2=o.theta+(o.static?0:t*.13);o.q.position.set(Math.cos(t2)*o.r,o.h+.11*Math.sin(t*2.4+o.i*.61),Math.sin(t2)*o.r);o.q.rotation.y=t*.46+o.i;}
   edge.rotation.y=.012*Math.sin(t*.9);
 };
 return a;
}
function pixelWarpModel(parent,color='#63ffec'){
 const a=group(parent),bits=[],c2=color.toLowerCase()==='#f366ff'?'#65f7eb':'#f96dff';
 for(let i=0;i<16;i++){
   const angle=i*Math.PI*2/16,sz=.07+(i%4)*.025,
    q=shape(a,'box',i%3===0?c2:color,Math.cos(angle)*.5,.5,Math.sin(angle)*.5,sz,.13+(i%3)*.1,sz,true);
   bits.push({q,angle,i});
 }
 for(let i=0;i<4;i++){const q=shape(a,'box','#efffff',0,.22+i*.37,0,.065,.095,.065,true);bits.push({q,angle:i*Math.PI/2,i:i+20});}
 a.userData.pixelWarpAnimate=(t,progress=0)=>{
   const k=Math.max(0,Math.min(1,progress)),fade=Math.sin(Math.PI*k);
   for(const o of bits){const angle=o.angle+t*.85,r=.36+1.12*k;o.q.position.set(Math.cos(angle)*r,.17+(o.i%5)*.19+fade*.8,Math.sin(angle)*r);}
   a.scale.setScalar(Math.max(.07,fade));a.rotation.y=t*.72;
 };
 return a;
}
function pixelEvolvedRig(parent){
 const a=group(parent),body=group(a),head=group(body,0,1.77,0),gun=group(body),arms=[],legs=[],bits=[];
 const voidC='#171026',navy='#321c58',plate='#6d449f',metal='#3a5377',pink='#f56eff',cyan='#5dfff0',light='#effcff',gold='#ffdb85';
 const B=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'box',c,x,y,z,w,h,d,flat);
 const G=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'gem',c,x,y,z,w,h,d,flat);
 const shard=(g,c,x,y,z,w,h,d,angle=0)=>{const q=B(g,c,x,y,z,w,h,d,true);q.rotation.z=angle;bits.push({q,x,y,z,phase:bits.length*.77});return q;};
 // Overglitch has a suspended cage around a rotating memory crystal, with
 // no solid connection between torso, limbs or the segmented head.
 const torso=group(body,0,1.03,0);
 const core=G(torso,navy,0,.01,0,.60,.70,.61);core.rotation.z=Math.PI/4;
 const crystal=G(torso,pink,0,.03,.18,.51,.62,.49,true);crystal.rotation.z=Math.PI/4;
 const inner=G(torso,light,0,.04,.39,.22,.29,.17,true);
 const halo=group(torso,0,.03,.14);
 for(let i=0;i<8;i++){
   const ang=i*Math.PI/4,r=.39;
   const q=B(halo,i%2?cyan:pink,Math.cos(ang)*r,Math.sin(ang)*r,.10,.12,.085,.12,true);q.rotation.z=ang+Math.PI/2;
 }
 for(const side of [-1,1]){
   B(torso,voidC,side*.39,.04,-.06,.25,.57,.58).rotation.z=-side*.35;
   B(torso,plate,side*.35,.31,.11,.27,.25,.49).rotation.z=side*-.63;
   B(torso,side===1?cyan:pink,side*.49,.15,.225,.085,.23,.08,true).rotation.z=side*-.34;
   // Separate shoulder fins overlap visually, but leave deliberate gaps.
   const fin=group(body,side*.58,1.47,-.15);
   G(fin,navy,side*.13,.05,-.04,.45,.47,.44).rotation.z=side*.59;
   B(fin,plate,side*.20,.08,.03,.22,.19,.41).rotation.z=side*.51;
   for(let i=0;i<3;i++){shard(fin,i%2?cyan:pink,side*(.22+i*.20),.14+i*.10,-.08-i*.11,.17,.17,.26,side*.5);}
   // Six offset transparent hinges imply a broken frame around torso.
   shard(torso,side===1?pink:cyan,side*.26,-.40,.12,.13,.15,.12,side*.55);
 }
 // Segmented trapezoid screen head with asymmetric floating offset fragments.
 B(head,voidC,0,-.02,0,.92,.67,.65);
 B(head,navy,-.29,.13,.05,.31,.68,.66);
 B(head,plate,-.29,.35,.02,.33,.18,.65);
 B(head,navy,.25,.04,-.05,.36,.64,.65);
 B(head,metal,.25,.37,-.04,.38,.18,.61);
 B(head,voidC,-.22,-.016,.365,.34,.42,.07);
 B(head,voidC,.24,-.055,.365,.38,.37,.07);
 // Split face: one square cyan eye and one pink cross-eye, both expressive.
 const left=group(head,-.24,.04,.416),right=group(head,.25,.015,.416);
 B(left,cyan,0,0,0,.235,.19,.035,true);B(left,light,-.08,.045,.027,.063,.067,.024,true);B(left,voidC,.051,-.04,.029,.065,.072,.027,true);
 B(right,pink,0,0,0,.245,.075,.035,true);B(right,pink,0,0,.005,.075,.24,.035,true);B(right,light,0,0,.03,.043,.043,.025,true);
 B(head,pink,-.22,.17,.425,.28,.044,.033,true);B(head,cyan,.27,.17,.42,.27,.044,.033,true);
 B(head,cyan,-.08,-.18,.44,.13,.043,.025,true);B(head,light,.035,-.207,.44,.08,.043,.025,true);
 B(head,plate,-.25,-.36,0,.30,.12,.56);B(head,metal,.24,-.32,0,.32,.12,.53);
 // Floating crown and rear scan-array: a genuine new, regal silhouette.
 const crown=group(head,0,.49,-.04);
 G(crown,navy,0,.25,-.12,.38,.41,.29).rotation.z=Math.PI/4;
 G(crown,gold,0,.26,.10,.21,.27,.15,true);
 shard(crown,light,0,.55,.03,.19,.14,.19,Math.PI/4);
 for(const side of [-1,1]){
   shard(crown,side===1?pink:cyan,side*.26,.27,-.03,.16,.35,.24,side*-.35);
   shard(crown,side===1?cyan:pink,side*.44,.43,-.13,.14,.27,.22,side*-.7);
   shard(crown,side===1?pink:cyan,side*.57,.59,-.16,.13,.16,.19,side*.35);
   G(head,plate,side*.50,-.03,.04,.24,.43,.42).rotation.z=side*.54;
   B(head,side===1?cyan:pink,side*.61,.01,.10,.085,.21,.35,true);
   shard(head,side===1?pink:cyan,side*.58,-.24,-.07,.13,.13,.13,side*.40);
 }
 for(const side of [-1,1]){
   const arm=group(body,side*.83,1.28,0);
   G(arm,plate,side*.04,0,0,.32,.35,.35).rotation.z=.46*side;
   shard(arm,side===1?pink:cyan,side*.09,-.25,.015,.13,.16,.13,side*.31);
   const fist=group(arm,side*.10,-.52,.06);
   B(fist,voidC,0,0,0,.43,.37,.43);B(fist,navy,0,-.06,.16,.39,.27,.23);
   B(fist,plate,side*.17,.05,.02,.16,.29,.43);
   for(let j=0;j<3;j++)B(fist,j===1?cyan:pink,(j-1)*.125,-.08,.29,.09,.09,.037,true);
   G(fist,light,0,.09,.245,.10,.13,.08,true);arms.push(arm);
   // Floating shin rectangles with a clearly separated heavy heel and toe.
   const leg=group(a,side*.27,.54,0);
   shard(leg,side===1?cyan:pink,0,.07,.01,.15,.15,.15,side*.43);
   B(leg,navy,0,-.18,0,.27,.25,.34);
   B(leg,voidC,0,-.37,.10,.44,.20,.58);
   B(leg,plate,0,-.32,.23,.36,.09,.32);
   B(leg,side===1?pink:cyan,0,-.31,.39,.24,.064,.034,true);legs.push(leg);
   for(let i=0;i<3;i++){const q=shard(body,i%2?pink:cyan,side*(.86+i*.14),.99+i*.19,-.45-i*.08,.13,.15,.13,side*.65);q.rotation.y=side*.4;}
 }
 const pose=(t,p={})=>{
  const moving=p.walk||p.preview800,beat=t*(moving?8:2.7);
  body.position.y=.055*Math.sin(beat);head.rotation.z=.035*Math.sin(t*2.5);head.rotation.y=.055*Math.sin(t*1.8);
  legs.forEach((l,i)=>{l.rotation.x=Math.sin(beat+i*Math.PI)*(moving?.38:.04);l.position.y=.54+.025*Math.sin(beat+i*Math.PI);});
  arms.forEach((l,i)=>{l.rotation.x=Math.sin(beat+i*Math.PI)*(moving?.34:.035)-(p.casting>0?.55*Math.sin(Math.PI*Math.min(1,p.casting/.48)):0);l.rotation.z=(i?1:-1)*.12;});
  bits.forEach(({q,x,y,z,phase})=>{q.position.set(x+.045*Math.sin(t*3.1+phase),y+.065*Math.sin(t*2.8+phase),z+.040*Math.sin(t*4.1+phase));});
  crystal.rotation.y=t*1.7;core.rotation.y=-t*.7;halo.rotation.z=t*.55;inner.rotation.y=t*1.7;
  const blink=Math.sin(t*1.8)>.995;left.scale.y=right.scale.y=blink?.14:1;
 };
 a.userData.pixelPose=pose;return {a,body,head,gun,legs,arms,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),pixelRig:true};
}
function pixelRig(parent,skin=0,evolved=false){
 if(evolved)return pixelEvolvedRig(parent);
 const a=group(parent),body=group(a),head=group(body,0,1.75,0),gun=group(body),arms=[],legs=[],shards=[];
 const navy=evolved?'#2a174f':'#21354f',dark=evolved?'#190f2b':'#14223a',edge=evolved?'#563590':'#376383',
 cyan=evolved?'#f07dff':'#60f7de',bright=evolved?'#ffd2ff':'#baffef',hot=evolved?'#6de9ff':'#ff6ce1',gold=evolved?'#ffc970':'#fff1ac',white='#edfaff';
 const B=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'box',c,x,y,z,w,h,d,flat);
 const G=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'gem',c,x,y,z,w,h,d,flat);
 // A portable, star-shaped glitch core held in a short layered vest. Pixel is
 // assembled from discrete "memory tiles", not simply a cube with limbs.
 const chest=group(body,0,.89,0);
 B(chest,dark,0,0,0,.91,.73,.59);B(chest,edge,0,.09,-.02,.88,.57,.59);
 B(chest,navy,-.22,.04,.25,.39,.63,.20);B(chest,navy,.22,.04,.25,.39,.63,.20);
 B(chest,hot,-.37,.21,.37,.11,.20,.07,true);B(chest,cyan,.37,.21,.37,.11,.20,.07,true);
 const gem=G(chest,cyan,0,.04,.38,.33,.33,.19,true);gem.rotation.z=Math.PI/4;
 G(chest,bright,0,.06,.484,.19,.22,.07,true);
 // Vent-like patterned waist, asymmetric RGB edge strips.
 B(chest,edge,0,-.285,.04,.93,.16,.63);for(let i=-2;i<=2;i++){B(chest,i%2?hot:cyan,i*.15,-.29,.354,.09,.055,.03,true);}
 B(body,navy,0,1.30,0,.43,.18,.45);B(body,bright,0,1.36,.26,.27,.04,.035,true);
 // Polygonal head, with a readable digital mask and steeply stepped corners.
 B(head,navy,0,-.025,0,1.02,.84,.72);
 B(head,edge,0,.30,-.02,.82,.24,.75);B(head,navy,0,.445,0,.62,.15,.69);
 B(head,dark,0,-.044,.352,.891,.615,.11);
 B(head,edge,0,-.376,.025,.77,.14,.67);B(head,edge,-.455,.15,0,.18,.49,.73);B(head,edge,.455,.15,0,.18,.49,.73);
 B(head,hot,-.55,.03,.045,.09,.34,.40);B(head,cyan,.55,.03,.045,.09,.34,.40);
 B(head,cyan,-.27,.28,.42,.35,.047,.025,true);B(head,hot,.27,.28,.42,.35,.047,.025,true);
 // Expressive pixel eyes built in square rows, with different iris patterns.
 const eyes=group(head,0,0,.42);
 const eyeLeft=group(eyes,-.227,.035,0),eyeRight=group(eyes,.227,.035,0);
 for(const [g,c] of [[eyeLeft,cyan],[eyeRight,hot]]){
   B(g,c,0,0,0,.27,.23,.035,true);B(g,c,0,.055,0,.18,.25,.039,true);
   B(g,white,-.042,.045,.021,.078,.079,.025,true);B(g,dark,.052,-.047,.023,.07,.088,.023,true);
 }
 B(head,bright,0,-.18,.425,.10,.058,.026,true);
 B(head,cyan,-.078,-.215,.425,.063,.058,.026,true);
 B(head,hot,.078,-.215,.425,.063,.058,.026,true);
 // A swept digital crest - disconnected floating squares on diagonal, not hair.
 const crest=group(head,0,.50,-.02);
 for(let i=0;i<4;i++){
  const q=B(crest,i%2?hot:cyan,-.34+i*.22,.06+i*.12,-.03,.19,.18,.29);
  q.rotation.z=.22;shards.push({q,x:q.position.x,y:q.position.y,z:q.position.z,phase:i});
 }
 B(head,gold,-.34,-.25,.43,.105,.057,.022,true);
 // Thick cube-tile shoulder gloves with alternating RGB seams.
 for(const side of [-1,1]){
  const arm=group(body,side*.63,1.23,0);B(arm,edge,0,-.11,0,.34,.29,.40);B(arm,navy,side*.08,-.34,.01,.29,.39,.33);
  B(arm,side===1?hot:cyan,side*.16,-.33,.19,.12,.21,.05,true);
  B(arm,dark,side*.08,-.61,.025,.40,.31,.41);B(arm,edge,side*.08,-.52,.065,.41,.13,.43);
  for(let j=0;j<3;j++)B(arm,j===1?hot:cyan,side*.08+(j-1)*.115,-.625,.235,.092,.075,.032,true);
  const shoulder=G(arm,side===1?hot:cyan,side*.17,-.04,.08,.19,.20,.19,true);shoulder.rotation.z=side*.48;
  arms.push(arm);
  const leg=group(a,side*.25,.51,.012);B(leg,navy,0,-.16,0,.33,.35,.35);
  B(leg,dark,0,-.37,.075,.45,.25,.59);B(leg,edge,0,-.335,.22,.44,.11,.35);
  B(leg,side===1?hot:cyan,0,-.322,.39,.27,.071,.026,true);legs.push(leg);
 }
 // The back contains a broken RGB strip with little depth.
 const pack=group(body,0,.98,-.37);B(pack,edge,0,0,0,.53,.62,.22);B(pack,dark,0,0,-.11,.43,.49,.075);
 for(let j=0;j<3;j++)B(pack,[cyan,hot,gold][j],0,.15-.15*j,-.157,.28,.063,.026,true);
 for(const side of [-1,1]){
   const tile=B(body,side===1?cyan:hot,side*.68,.91,-.33,.16,.16,.16,true);shards.push({q:tile,x:tile.position.x,y:tile.position.y,z:tile.position.z,phase:side*3});
 }
 const pose=(t,p={})=>{
   const moving=p.walk||p.preview800,beat=t*(moving?9:2.7);
   body.position.y=.032*Math.sin(beat);
   head.rotation.z=.025*Math.sin(t*3);
   head.rotation.y=.045*Math.sin(t*1.4);
   legs.forEach((l,i)=>l.rotation.x=Math.sin(beat+i*Math.PI)*(moving?.49:.035));
   arms.forEach((l,i)=>{l.rotation.x=Math.sin(beat+i*Math.PI)*(moving?.36:.035)-(p.casting>0?.55*Math.sin(Math.PI*Math.min(1,p.casting/.48)):0);l.rotation.z=(i?1:-1)*.09;});
   shards.forEach(({q,x,y,z,phase})=>{q.position.set(x+.035*Math.sin(t*4+phase),y+.055*Math.sin(t*3+phase),z+.035*Math.sin(t*5+phase));});
   gem.rotation.y=t*2;
   if(Math.sin(t*1.7)>.995){eyeLeft.scale.y=.18;eyeRight.scale.y=.18;}else{eyeLeft.scale.y=1;eyeRight.scale.y=1;}
 };
 a.userData.pixelPose=pose;return {a,body,head,gun,legs,arms,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),pixelRig:true};
}
