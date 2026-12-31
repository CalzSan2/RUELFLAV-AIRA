'use strict';
// AIRA 8.0.1 • Félix's four original costume identities, as tailored garments.
// The original skin0 is NEVER touched. The hood is a continuous 3D fabric shell
// with a genuine face opening, closed side and back, sewn rim and fabric folds.
const felix801=(()=>{
 const done=new WeakSet(),geos=new Map(),mats=new Map(),PI=Math.PI;
 const palette=[null,
  {name:'Eclipse',cloth:'#30213f',deep:'#171227',fold:'#4f3969',outer:'#795b9c',hem:'#d6c3f0',face:'#160d26',eyes:'#e9c9ff',light:'#ffe9ff',crest:'#d7b6ff',peak:.25,tail:1.0},
  {name:'Guardião Solar',cloth:'#c66f2f',deep:'#69332d',fold:'#e08e3e',outer:'#e9ac4d',hem:'#ffdc7e',face:'#40242c',eyes:'#ffdd78',light:'#fff4c7',crest:'#fff0ac',peak:.18,tail:.72},
  {name:'Nebulosa Real',cloth:'#275a76',deep:'#172e4f',fold:'#426e99',outer:'#6b80be',hem:'#c3bbf1',face:'#102836',eyes:'#8affde',light:'#e1fff5',crest:'#b0fff2',peak:.34,tail:1.08},
  {name:'Astronauta de Cristal',cloth:'#79bbdf',deep:'#3b638e',fold:'#a2d8ef',outer:'#b7e5f7',hem:'#eaffff',face:'#172a47',eyes:'#b7f9ff',light:'#f8ffff',crest:'#defcff',peak:.16,tail:.88}
 ];
 function mat(c,flat=false){const key=c+'/'+flat;if(!mats.has(key))mats.set(key,flat?new T.MeshBasicMaterial({color:c,side:T.DoubleSide}):new T.MeshStandardMaterial({color:c,roughness:.86,metalness:.015,side:T.DoubleSide}));return mats.get(key);}
 function mesh(parent,key,make,c,flat=false){let geo=geos.get(key);if(!geo){geo=make();geos.set(key,geo);}const m=new T.Mesh(geo,mat(c,flat));parent.add(m);return m;}
 function sphere(p,c,x,y,z,w,h=w,d=w,flat=false){const m=mesh(p,'orb',()=>new T.SphereGeometry(.5,20,14),c,flat);m.position.set(x,y,z);m.scale.set(w,h,d);return m;}
 function tube(p,key,points,c,width,flat=false,closed=false){return mesh(p,key,()=>new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q)),closed),Math.max(20,points.length*3),width,8,closed),c,flat);}
 function shapeMedal(p,c,key,draw,x,y,z,w=1,h=1,d=1,flat=false){const m=mesh(p,key,()=>{const sh=new T.Shape();draw(sh);return new T.ExtrudeGeometry(sh,{depth:.045,bevelEnabled:true,bevelSize:.015,bevelThickness:.012,bevelSegments:2,steps:1,curveSegments:12});},c,flat);m.position.set(x,y,z);m.scale.set(w,h,d);return m;}
 const moon=q=>{q.moveTo(.06,.18);q.bezierCurveTo(-.22,.24,-.25,-.16,-.03,-.19);q.bezierCurveTo(.09,-.22,.21,-.11,.19,-.02);q.bezierCurveTo(.08,-.09,-.07,-.03,-.06,.08);q.bezierCurveTo(-.06,.14,0,.18,.06,.18);q.closePath();};
 const star=q=>{for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?.09:.205,x=Math.cos(a)*r,y=Math.sin(a)*r;i?q.lineTo(x,y):q.moveTo(x,y);}q.closePath();};
 const diamond=q=>{q.moveTo(0,.22);q.quadraticCurveTo(.07,.10,.17,0);q.quadraticCurveTo(.07,-.10,0,-.22);q.quadraticCurveTo(-.07,-.10,-.17,0);q.quadraticCurveTo(-.07,.10,0,.22);q.closePath();};
 function aperture(t){const c=Math.cos(t),s=Math.sin(t),up=Math.max(0,c);return [s*.565*(1-.20*up**2),.105+c*.505+.155*up**5,.49+.065*c];}
 // Each row is a true cross-section, progressively closing at the back.
 // The radial cloth folds are small smooth variations of the same solid mesh.
 function hoodRow(v,t,peak){const c=Math.cos(t),s=Math.sin(t),up=Math.max(0,c),fold=(Math.sin(t*5+.45)*.026+Math.sin(t*3-.9)*.017)*Math.sin(v*PI);
  if(v===0)return aperture(t);
  if(v===1)return [0,.13,-.72];
  const R=[
   [0,.565,.505,.49,.105,.11], [.11,.69,.625,.435,.105,.16],
   [.27,.765,.68,.19,.12,peak+.17], [.43,.755,.71,-.055,.12,peak+.20],
   [.61,.685,.65,-.315,.13,peak+.13], [.79,.50,.49,-.555,.13,.14],
   [.92,.255,.27,-.676,.13,.05], [1,0,0,-.72,.13,0]
  ];let a=R[0],b=R[1];for(let i=1;i<R.length;i++)if(v<=R[i][0]){a=R[i-1];b=R[i];break;}
  const f=(v-a[0])/(b[0]-a[0]),m=i=>a[i]+(b[i]-a[i])*f,rx=m(1),ry=m(2),z=m(3),cy=m(4),p=m(5);
  return [s*(rx+fold),cy+c*(ry+fold)+p*up**5,z+(1-v)*.065*c-(.20+peak*.35)*up**4*Math.sin(v*PI)];
 }
 function hoodGeometry(peak){const N=56,M=28,verts=[],idx=[];for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const t=i/N*PI*2;verts.push(...hoodRow(j/M,t,peak));if(j&&i){const b=j*(N+1)+i;idx.push(b,b-1,b-N-1,b-1,b-N-2,b-N-1);}}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingSphere();return geo;
 }
 function lipPoints(){return Array.from({length:56},(_,i)=>aperture(i/56*PI*2));}
 function seamPath(peak,angle){return Array.from({length:15},(_,i)=>hoodRow(.13+i*.047,angle,peak).map((v,j)=>j===0?v+(Math.sin(angle)*.009):j===1?v+.008:v-.009));}
 function hood(p,spec,v){
  // The dark face is INSIDE the aperture, not a spherical helmet outside it.
  sphere(p,spec.deep,0,.11,-.035,1.18,1.13,1.02);
  sphere(p,spec.face,0,.09,.255,1.085,.93,.57);
  for(const side of [-1,1]){const eye=sphere(p,spec.eyes,side*.245,.15,.526,.24,.34,.052,true);eye.rotation.z=side*.075;sphere(p,spec.light,side*.245-.044,.228,.556,.071,.10,.018,true);sphere(p,spec.eyes,side*.246+.037,.067,.553,.048,.055,.012,true);}
  const shell=mesh(p,'hood-'+v,()=>hoodGeometry(spec.peak),spec.cloth);shell.name='felix801:continuous closed hood';
  // Two sewn layers around the same face opening; outer material matches fabric.
  const lip=lipPoints();const binding=tube(p,'hood-lip',lip,spec.fold,.047,false,true);binding.name='felix801:cloth binding';
  const colored=lip.map(([x,y,z])=>[x*1.017,.105+(y-.105)*1.018,z+.028]);tube(p,'hood-trim',colored,spec.hem,.021,false,true).name='felix801:sewn hem';
  // Applied cloth stitch follows the actual continuous side/rear surface; no
  // floating fragments, canonical look remains readable from every angle.
  for(const a of [-PI*.50,PI*.50,PI])tube(p,'seam-'+v+'-'+a,seamPath(spec.peak,a),spec.fold,.022,false);
  const crestZ=.455,y=.81;
  if(v===1)shapeMedal(p,spec.crest,'moon',moon,0,y,crestZ,.70,.70,.68,true);
  if(v===2){sphere(p,spec.deep,0,y,.42,.26,.23,.055);sphere(p,spec.hem,0,y,.45,.19,.17,.052);sphere(p,spec.crest,0,y,.485,.105,.09,.025,true);for(let i=0;i<6;i++){const a=i*PI/3;const r=sphere(p,spec.hem,Math.sin(a)*.14,y+Math.cos(a)*.13,.455,.052,.093,.043);r.rotation.z=-a;}}
  if(v===3)shapeMedal(p,spec.crest,'star',star,0,y,crestZ,.82,.82,.70,true);
  if(v===4){ // embroidered snow crystal, set into the hood rim rather than a lid
    shapeMedal(p,spec.crest,'diamond',diamond,0,y,crestZ,.66,.66,.70,true);
    for(const k of [-1,1])tube(p,'frost-stitch-'+k,[[k*.16,.65,.52],[k*.28,.52,.48],[k*.39,.39,.43]],spec.outer,.025,false);
  }
  return shell;
 }
 function capeGeometry(tail){const U=36,V=18,verts=[],idx=[];for(let j=0;j<=V;j++){const v=j/V,rx=.47+.49*v,rz=.30+.25*v,y=1.26-v*(.69+.28*tail);for(let i=0;i<=U;i++){const t=-.32+(PI+.64)*i/U,c=Math.cos(t),s=Math.sin(t),ridge=.026*Math.sin(t*8)*v;verts.push(c*(rx+ridge),y+.055*Math.sin(t*6)*v*v,-.19-s*(rz+ridge));if(i&&j){const b=j*(U+1)+i;idx.push(b,b-1,b-U-1,b-1,b-U-2,b-U-1);}}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals();return g;}
 function outfit(body,spec,v){
  const dress=group(body);dress.name='felix801:tailored robe';
  sphere(dress,spec.deep,0,.66,-.015,1.10,1.14,.89);sphere(dress,spec.cloth,0,.77,.055,1.14,1.08,.87);
  const robe=mesh(dress,'cape-'+v,()=>capeGeometry(spec.tail),spec.cloth);robe.name='felix801:stitched attached cape';
  for(const side of [-1,1]){
   const mantle=sphere(dress,spec.outer,side*.44,1.15,-.03,.49,.30,.60);mantle.rotation.z=-side*.23;
   tube(dress,'robe-edge-'+v+'-'+side,[[side*.49,1.21,.26],[side*.41,1.07,.39],[side*.36,.79,.43],[side*.51,.38,.35]],spec.hem,.036,false);
  }
  sphere(dress,spec.deep,0,1.245,.037,.94,.21,.76);sphere(dress,spec.outer,0,1.22,.16,.89,.18,.58);
  sphere(dress,spec.deep,0,.93,.435,.38,.40,.095);sphere(dress,spec.hem,0,.93,.48,.29,.31,.06);
  const mark=v===1?moon:v===2||v===3?star:diamond;shapeMedal(dress,spec.crest,'crest-body-'+v,mark,0,.93,.523,.63,.63,.7,true);
  if(v===2){for(const side of [-1,1]){const cuff=sphere(dress,spec.hem,side*.50,1.08,.20,.29,.14,.31);cuff.rotation.z=-side*.31;}}
  if(v===3){tube(dress,'royal-embroidered',[[0,.44,.444],[-.18,.54,.437],[0,.65,.446],[.18,.54,.437],[0,.44,.444]],spec.hem,.025,false);}
  if(v===4){for(const side of [-1,1]){tube(dress,'snow-embroidery-'+side,[[side*.14,.69,.49],[side*.26,.60,.43],[side*.19,.47,.41]],spec.outer,.022,false);}}
  return dress;
 }
 // Base 909: the gold opening is a sewn trim on one deep fabric shell,
 // not the old flat extruded plate. The upper cloth reaches the forehead star.
 function baseOpening909(t){
  const c=Math.cos(t),s=Math.sin(t),up=Math.max(0,c);
  return [s*(.635-.035*up*up),.065+c*.57+.118*up**5,.638+.093*up**3-.017*Math.max(0,-c)];
 }
 function baseRow909(v,t){
  if(v===0)return baseOpening909(t);if(v===1)return [-.025,.15,-.78];
  const c=Math.cos(t),s=Math.sin(t),up=Math.max(0,c),fold=(Math.sin(t*5+.4)*.024+Math.sin(t*3-.6)*.014)*Math.sin(v*PI);
  // Slightly forward and wider at the cheek before flowing back. At the brow
  // the fabric crest leans back naturally instead of projecting a flat lid.
  const R=[[0,.635,.57,.638,.065,.118,0],[.12,.735,.66,.565,.09,.18,-.01],[.29,.81,.729,.304,.13,.185,-.044],[.47,.775,.745,.01,.15,.23,-.085],[.65,.68,.64,-.32,.15,.155,-.10],[.82,.49,.46,-.59,.14,.07,-.045],[.94,.23,.25,-.733,.15,.03,-.028],[1,0,0,-.78,.15,0,-.025]];
  let a=R[0],b=R[1];for(let i=1;i<R.length;i++)if(v<=R[i][0]){a=R[i-1];b=R[i];break;}
  const t0=(v-a[0])/(b[0]-a[0]),m=i=>a[i]+(b[i]-a[i])*t0;
  return [s*(m(1)+fold)+m(6)*up**3,m(4)+c*(m(2)+fold)+m(5)*up**5,m(3)+(1-v)*.093*up**3-.017*Math.max(0,-c)*(1-v)-.16*up**5*Math.sin(v*PI)];
 }
 function baseShell909(){
  const N=64,M=30,verts=[],idx=[];for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){verts.push(...baseRow909(j/M,i/N*PI*2));if(j&&i){const b=j*(N+1)+i;idx.push(b,b-1,b-N-1,b-1,b-N-2,b-N-1);}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals();g.computeBoundingBox();return g;
 }
 function repairBase(rig){
  const rim=rig.head.children.find(n=>n.isMesh&&n.geometry===geometries.felixHood800Final);
  if(!rim)return false;
  // Preserve all face, brow, cyan eyes, gold star, scarf, shoulders and weapons.
  for(const n of [...rig.head.children])if(n.isMesh&&(n.geometry===geometries.felixHood800Final||n.geometry===geometries.felixHoodRim800Final||n.geometry===geometries.felixSphere&&n.position.z<-.005))rig.head.remove(n);
  const hoodRoot=group(rig.head);hoodRoot.name='felix909:continuous cloth wraps star';
  const h=mesh(hoodRoot,'base909-shell',baseShell909,'#6723ba');h.name='felix801:continuous closed hood';
  const points=Array.from({length:64},(_,i)=>baseOpening909(i/64*PI*2));
  tube(hoodRoot,'base909-binding',points,'#5521a1',.043,false,true).name='felix909:cloth binding';
  const trim=points.map(([x,y,z])=>[x*.997,.065+(y-.065)*.998,z+.015]);tube(hoodRoot,'base909-trim',trim,'#ffca4a',.026,false,true).name='felix909:sewn gold trim';
  for(const a of [-PI*.50,PI*.50,PI]){const line=Array.from({length:15},(_,j)=>{const q=baseRow909(.10+j*.056,a);return [q[0]*1.009,q[1]+.004,q[2]-.006];});tube(hoodRoot,'base909-fabric-seam-'+a,line,'#7735c9',.018,false);}
  rig.felix801={hood:hoodRoot,baseRepair:true,wrap909:true};return true;
 }
 const isSkinNode=o=>o?.userData?.skinGroup800||o?.userData?.skinPart800||o?.name?.startsWith('skin800/');
 function apply(rig,id,skin=0,matchStyle=false,evolved=false){
  if(id!==36||skin<0||skin>4||!rig?.head||!rig?.body||!rig?.a||done.has(rig.a))return rig;
  done.add(rig.a);if(skin===0){repairBase(rig);return rig;}const spec=evolved?{...palette[skin],hem:'#e8cfff',eyes:'#dbaaFF',light:'#fff0ff',crest:'#f4d7ff'}:palette[skin];
  // Exact 7.1.1 joints are retained. Old costume shell/headgear is detached;
  // if invoked after skin800, remove only generated outfit groups and restore
  // the original wrist's themed weapon meshes, not generic replacement props.
  for(const n of [...rig.head.children]){rig.head.remove(n);}
  const hoodRoot=group(rig.head);hoodRoot.name='felix801:hood assembly';hood(hoodRoot,spec,skin);
  const protectedNodes=new Set([rig.head,rig.gun,...(rig.arms||[]),...(rig.legs||[])]);
  for(const n of [...rig.body.children]){if(protectedNodes.has(n)||n.isGroup&&n.name?.startsWith('motion800:'))continue;if(n.isMesh||n.isGroup||isSkinNode(n))rig.body.remove(n);}
  if(rig.gun){for(const n of [...rig.gun.children]){if(isSkinNode(n))rig.gun.remove(n);else if(n.isMesh)n.visible=true;}}
  const dress=outfit(rig.body,spec,skin);
  if(evolved){for(const side of [-1,1]){const ornament=sphere(dress,'#9a62ce',side*.48,1.19,.13,.34,.18,.30);ornament.rotation.z=-side*.28;shapeMedal(dress,'#f0d6ff','evo-felix-diamond',diamond,side*.48,1.20,.29,.52,.52,.55,true);}}

  // Preserve existing wrist/leg colors and native weapon identity. All new
  // fabrics move as one with the head/torso, never an independent floating cap.
  const look=A.looks(36).find(l=>l.i===skin);rig.skin800={id:36,skin,tier:look?.tier,name:look?.name,theme:'felix-tailored-hood-801'};rig.skinMotion800=null;
  rig.felix801={hood:hoodRoot,dress};return rig;
 }
 return {apply};
})();
