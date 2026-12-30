'use strict';
// Preview-only inertia: apply temporary poses just before a frame, then restore
// every local transform. Never rebuild the model, call motion800.prepare, or
// persist a pose to combat. Long hair only when a strand is explicitly known.
const drag803=(()=>{
 const legacy={
  0:[[.48,.79,.08],[[.48,.73,.08],[.50,.62,.26]]],1:[[.48,.79,.08],[[.48,.73,.08],[.50,.62,.26],[.601,.90,0],[.601,.90,.37]]],
  2:[[.48,.79,.08],[[.48,.73,.08],[.50,.62,.26]]],3:[[.48,.79,.08],[[.48,.73,.08],[.50,.62,.26],[.49,.61,.33]]],
  4:[[.57,.95,0],[[.57,.89,0],[.72,.66,.12],[.74,.57,.18]]],6:[[.59,1.17,0],[[.59,1.08,0],[.77,.93,.14]]],
  9:[[.849,1.16,0],[[.849,1.077,0],[.88,.86,.213]]],12:[[.53,1.02,0],[[.53,.934,0],[.575,.761,.275]]],
  13:[[.53,1.02,0],[[.53,.934,0],[.575,.761,.275]]],14:[[.53,1.02,0],[[.53,.934,0],[.575,.761,.275]]],
  15:[[.53,1.02,0],[[.53,.934,0],[.575,.761,.275]]],17:[[.68,1.22,.03],[[.68,1.14,.03],[.77,1,.29]]],
  18:[[.75,1.12,0],[[.75,.94,0],[.83,.72,.18]]],19:[[.35,1.44,0],[[.35,1.44,0],[.49,1.2,0],[.65,.98,.04],[.6,1.09,.03]]],
  20:[[.63,1.35,0],[[.63,1.35,0],[.71,.94,0],[.71,.94,.28]]],21:[[.45,1.43,0],[[.45,1.43,0],[.54,1.05,0],[.65,.79,.12]]],
  22:[[.75,1.17,0],[[.84,1.12,0],[.84,1.12,.22]]],24:[[.48,.64,0],[[.48,.64,0],[.62,.76,0],[.76,.88,0],[.90,1,0],[.96,1.1,0],[.96,1.1,.15]]]
 };
 const near=(a,b)=>Math.abs(a-b)<.012,clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
 const isNode=n=>n?.isObject3D&&!!n.parent,under=(n,p)=>{for(;n;n=n.parent)if(n===p)return true;return false};
 function collect(r,id,skin){
  const entries=[],used=new Set();
  const add=(node,sign,pivot,kind)=>{
   if(!isNode(node)||used.has(node)||[...used].some(n=>under(node,n))||!node.visible)return;
   used.add(node);entries.push({node,sign,pivot,kind});
  };
  let arms=(r.puppet705?r.puppet705.arms.map(q=>q.arm):r.arms||[]).filter(isNode);
  if(!arms.length&&r.snLeft&&r.gun)arms=[r.snLeft,r.gun].filter(isNode);
  if(!arms.length&&r.wings?.length)arms=r.wings.filter(isNode);
  if(!arms.length&&r.bitaPortrait711){const n=r.body.children.find(q=>q.isGroup&&near(q.position.x,-.63)&&near(q.position.y,.93));arms=[n,r.gun].filter(isNode);}
  for(const [i,n] of arms.entries()){
   const sign=Math.sign(n.position.x)||(i%2?1:-1);
   add(n,sign,null,'arm');
   // Some native rigs hold their wand in a sibling rather than the hand.
   // Apply the same shoulder arc only to a clearly nearby held pivot.
   if(sign>0&&r.gun?.parent===n.parent&&r.gun!==n&&!under(r.gun,n)&&id!==23&&id!==24&&r.gun.position.distanceTo(n.position)<.85)
    add(r.gun,sign,n.position.clone(),'arm');
  }
  if(!arms.length&&legacy[id]){
   let [p,nodes]=legacy[id];if(id===19&&skin===6){p=[.30,1.25,0];nodes=[[.43,1.03,0],[.62,.79,.05]];}
   for(const s of [-1,1]){
    const pivot=new T.Vector3(s*p[0],p[1],p[2]);let n=0;
    for(const node of r.body.children)if((node.isMesh||node.isGroup)&&nodes.some(([x,y,z])=>near(node.position.x,s*x)&&near(node.position.y,y)&&near(node.position.z,z))){add(node,s,pivot,'arm');n++;}
    if(n&&s>0&&r.gun?.parent===r.body&&id!==24&&r.gun.position.distanceTo(pivot)<.85)add(r.gun,s,pivot,'arm');
   }
  }
  // Accept explicit hair joints only. Do not tilt the whole head/face;
  // never split batched hair/face geometry or repaint anything.
  for(const n of r.hairJoints803||[])add(n,Math.sign(n.position.x)||1,null,'hair');
  if(r.puppet705&&typeof identityGeo703!=='undefined'){
   const geo=identityGeo703.get('fantom711/wavelock');
   for(const n of r.head.children)if(n.geometry===geo)add(n,Math.sign(n.position.x)||1,null,'hair');
  }
  // The Heroico trio's original curls have a dedicated mesh/cache key,
  // distinct from scalp/face/hairline. Only that curl layer can sway.
  if((id===7||id===11)&&typeof detail60!=='undefined'){
   const hairGeo=new Set([...detail60].filter(([k])=>k.startsWith('trio.'+id+'.')&&k.endsWith('.hair')).map(([,v])=>v));
   for(const n of r.head.children)if(n.isMesh&&hairGeo.has(n.geometry))
    add(n,1,new T.Vector3(0,.35,0),'hair');
  }
  // Lumina has independently sculpted purple rear locks, not her face.
  if(id===31)for(const n of r.head.children)if(n.isMesh&&n.position.z<-.20&&
   ((near(n.scale.x,.34)&&near(n.scale.y,.40)&&near(n.scale.z,.38))||(near(n.scale.x,.25)&&near(n.scale.y,.42)&&near(n.scale.z,.21))))
    add(n,Math.sign(n.position.x)||1,new T.Vector3(n.position.x,n.position.y+.15,n.position.z),'hair');
  // Valdete's native trailing hair locks attach to her body behind shoulders.
  if(id===25){
   for(const n of r.body.children){
    if(!n.isMesh||n.position.z>-.27||Math.abs(n.position.x)<.34||Math.abs(n.position.x)>.57||n.position.y<.77||n.position.y>1.97)continue;
    if((near(n.scale.x,.39)&&near(n.scale.y,.46)&&near(n.scale.z,.36))||(near(n.scale.x,.32)&&near(n.scale.y,.34)&&near(n.scale.z,.35)))
     add(n,Math.sign(n.position.x),new T.Vector3(n.position.x,n.position.y+.16,n.position.z),'hair');
   }
  }
  return entries;
 }
 function create(r,id,skin=0){
  const entries=collect(r,id,skin),snapshot=[],axis=new T.Vector3(1,0,0),yaw=new T.Vector3(0,1,0),lean=new T.Vector3(0,0,1),rot=new T.Quaternion();
  let velocity=0,lastMove=0,lastFrame=0,target=0,dragging=false,pose=0;
  function start(now){dragging=true;lastMove=now;target=0;}
  function move(dx,now){if(!dragging||!Number.isFinite(dx))return;const dt=clamp(now-lastMove,8,90);lastMove=now;velocity=.24*velocity+.76*clamp(dx/dt,-2.6,2.6);target=clamp(velocity*.16,-.31,.31);}
  function end(){dragging=false;target=0;velocity=0;}
  function restore(){for(let i=snapshot.length-1;i>=0;i--){const {n,p,q,s}=snapshot[i];n.position.copy(p);n.quaternion.copy(q);n.scale.copy(s);}snapshot.length=0;}
  function save(n){snapshot.push({n,p:n.position.clone(),q:n.quaternion.clone(),s:n.scale.clone()});}
  function apply(now){
   restore();const dt=lastFrame?clamp(now-lastFrame,0,100):33;lastFrame=now;
   if(!dragging||now-lastMove>90)target=0;
   pose+=(target-pose)*(1-Math.exp(-dt/(target?62:110)));if(Math.abs(pose)<.0008&&!target){pose=0;return 0;}
   // Right arm swings backward and left arm forward for a rightward turn.
   for(const e of entries){const {node:n,sign,pivot,kind}=e;
    if(!n.parent||!n.visible)continue;save(n);
    rot.setFromAxisAngle(kind==='hair'?(pivot?lean:yaw):axis,kind==='hair'?-pose*(pivot?.29:.42):sign*pose);
    if(pivot)n.position.sub(pivot).applyQuaternion(rot).add(pivot);
    n.quaternion.premultiply(rot);
   }
   // Fantom's five endpoint strings stay taut after the temporary arm pose.
   if(r.puppet705){const q=r.puppet705;r.a.updateMatrixWorld(true);const up=new T.Vector3(0,1,0);
    for(let i=0;i<q.strings.length;i++){const n=q.strings[i];save(n);const a=r.body.worldToLocal(q.startPoints[i].getWorldPosition(new T.Vector3())),b=r.body.worldToLocal(q.ends[i].getWorldPosition(new T.Vector3())),d=b.clone().sub(a);n.position.copy(a.clone().add(b).multiplyScalar(.5));n.scale.y=d.length();n.quaternion.setFromUnitVectors(up,d.normalize());}
   }
   return pose;
  }
  return {start,move,end,apply,restore,entries,get pose(){return pose;}};
 }
 return {create};
})();
