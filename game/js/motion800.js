'use strict';
// Presentation-only articulation. The game still uses its original authoritative
// aim, movement, damage and identity. New shoulder carriers inherit existing
// scale and body motion; native joints and their local transforms are untouched.
const motion800=(()=>{
 const cache=new WeakMap(),wristGeometry=new WeakMap(),Z=new T.Vector3(0,0,1);
 const v3=(a)=>new T.Vector3(...a),sin=Math.sin,near=(a,b)=>Math.abs(a-b)<.012;
 const validNode=n=>n?.isObject3D&&n.parent;
 const under=(node,parent)=>{for(let p=node;p;p=p.parent)if(p===parent)return true;return false;};
 const attachCarrier=(rig,node,side,kind='native',extra=null)=>{
   if(!validNode(node))return null;
   const parent=node.parent,pivot=node.position.clone(),carrier=group(parent,pivot.x,pivot.y,pivot.z),offset=group(carrier,-pivot.x,-pivot.y,-pivot.z);
   carrier.name='motion800:shoulder:'+side;offset.name='motion800:neutral-offset';offset.add(node);
   // A legacy hand can be visually aligned with its held item while the item
   // keeps its old body-local coordinates and authored weapon animation.
   if(extra&&extra.parent===parent)offset.add(extra);
   return {carrier,node,side,kind,gun:!!rig.gun&&(under(rig.gun,node)||under(rig.gun,carrier))};
 };
 // Exact legacy pieces, not a broad bounding-box selection: excludes torso,
 // helmets, capes, weapon muzzle fixtures and evolved armor. x is unsigned.
 const legacy={
   0:{p:[.48,.79,.08],nodes:[[.48,.73,.08],[.50,.62,.26]]},
   1:{p:[.48,.79,.08],nodes:[[.48,.73,.08],[.50,.62,.26],[.601,.90,0],[.601,.90,.37]]},
   2:{p:[.48,.79,.08],nodes:[[.48,.73,.08],[.50,.62,.26]]},
   3:{p:[.48,.79,.08],nodes:[[.48,.73,.08],[.50,.62,.26],[.49,.61,.33]]},
   4:{p:[.57,.95,0],nodes:[[.57,.89,0],[.72,.66,.12],[.74,.57,.18]]},
   6:{p:[.59,1.17,0],nodes:[[.59,1.08,0],[.77,.93,.14]]},
   9:{p:[.849,1.16,0],nodes:[[.849,1.077,0],[.88,.86,.213]]},
   12:{p:[.53,1.02,0],nodes:[[.53,.934,0],[.575,.761,.275]]},
   13:{p:[.53,1.02,0],nodes:[[.53,.934,0],[.575,.761,.275]]},
   14:{p:[.53,1.02,0],nodes:[[.53,.934,0],[.575,.761,.275]]},
   15:{p:[.53,1.02,0],nodes:[[.53,.934,0],[.575,.761,.275]]},
   17:{p:[.68,1.22,.03],nodes:[[.68,1.14,.03],[.77,1,.29]]},
   18:{p:[.75,1.12,0],nodes:[[.75,.94,0],[.83,.72,.18]]},
   19:{p:[.35,1.44,0],nodes:[[.35,1.44,0],[.49,1.2,0],[.65,.98,.04],[.6,1.09,.03]]},
   20:{p:[.63,1.35,0],nodes:[[.63,1.35,0],[.71,.94,0],[.71,.94,.28]]},
   21:{p:[.45,1.43,0],nodes:[[.45,1.43,0],[.54,1.05,0],[.65,.79,.12]]},
   22:{p:[.75,1.17,0],nodes:[[.84,1.12,0],[.84,1.12,.22]]},
   24:{p:[.48,.64,0],nodes:[[.48,.64,0],[.62,.76,0],[.76,.88,0],[.90,1,0],[.96,1.1,0],[.96,1.1,.15]]}
 };
 function limbFromLegacy(body,side,spec,cd=false){
   const picked=body.children.filter(n=>{
     if(!n.isMesh&&!n.isGroup)return false;
     return spec.nodes.some(([x,y,z])=>near(n.position.x,side*x)&&near(n.position.y,y)&&near(n.position.z,z));
   });
   if(!picked.length)return null;
   const [x,y,z]=spec.p,arm=group(body,side*x,y,z),pivot=arm.position.clone();arm.name='motion800:legacy-arm:'+side;
   // CD was modeled with the entire gold hand above an outward/upward chain.
   // Bake the relaxed downward silhouette into the rest pose, so even the
   // pênalti/win pose can reset its joint to zero without resurrecting it.
   const down=cd?new T.Quaternion().setFromAxisAngle(Z,-side*1.35):null;
   for(const node of picked){arm.add(node);node.position.sub(pivot);if(down){node.position.applyQuaternion(down);node.quaternion.premultiply(down);}}
   return arm;
 }
 function dcArms(rig,skin){
   // DC is a compact, head-dominant cartoon. Tiny paws are integrated along
   // the lower sides, never an extra weapon or floating add-on.
   const color=A.looks(23)?.find(l=>l.i===skin)?.color||'#ffca96';
   const edge=['#d87560','#419d31','#81243d','#49368e','#b77a29','#4da4c8','#29241e'][skin]||'#d87560';
   return [-1,1].map(side=>{
     const arm=group(rig.body,side*.56,.66,0);arm.name='motion800:dc-paw';
     shape(arm,'orb',edge,side*.13,-.097,.035,.28,.36,.29).rotation.z=side*.34;
     shape(arm,'orb',color,side*.19,-.195,.065,.29,.26,.29);
     for(let i=0;i<2;i++)shape(arm,'orb',color,side*.19+(i-.5)*.075,-.235,.178,.091,.13,.115);
     return arm;
   });
 }
 // Only the lower hand triangles of Jone's existing fused wrist are removed.
 // The geometry clone is cached by the original mesh so shared base/evolution
 // caches, forearms, wrist bands and unrelated Xunks remain unchanged.
 function clearFist(wrist){
   const m=wrist.children.find(q=>q.isMesh&&q.geometry?.attributes?.position&&q.geometry?.attributes?.color&&q.geometry.index);
   if(!m)return;
   const old=m.geometry;let next=wristGeometry.get(old);
   if(!next){
     const pos=old.attributes.position,idx=old.index.array,out=[];
     for(let i=0;i<idx.length;i+=3){const a=idx[i],b=idx[i+1],c=idx[i+2];if((pos.getY(a)+pos.getY(b)+pos.getY(c))/3>-.314)out.push(a,b,c);}
     if(!out.length||out.length===idx.length)return;
     next=old.clone();next.setIndex(out);next.computeVertexNormals();wristGeometry.set(old,next);
   }
   m.geometry=next;
 }
 function segment(parent,color,a,b,width){
   const p=v3(a),q=v3(b),axis=q.clone().sub(p),center=p.clone().add(q).multiplyScalar(.5);
   const m=shape(parent,'orb',color,center.x,center.y,center.z,width,axis.length()+width*.64,width);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize());return m;
 }
 function joneHand(rig,skin,evolved){
   const wrist=rig.elbows?.[1];if(!validNode(wrist))return null;
   clearFist(wrist);
   const hand=group(wrist,0,-.32,.02);hand.name='Jone800:open-palm';
   const skinTone='#935232',high='#ad7049',shade='#693226',ring='#ffc450',purple=evolved?'#d4adff':'#e56aff',light='#ffe2ff';
   // A full rounded palm with the finger roots seated in its volume.
   shape(hand,'orb',skinTone,0,-.082,.026,.259,.247,.186);
   shape(hand,'orb',high,-.016,-.064,.085,.211,.171,.079);
   shape(hand,'orb',shade,0,-.012,-.015,.221,.073,.169);
   const fingers=[];
   for(let i=0;i<4;i++){
     const x=(i-1.5)*.064,len=[.132,.168,.157,.122][i],finger=group(hand,x,-.166,.055);finger.name='Jone800:finger:'+i;
     finger.rotation.z=(i-1.5)*.125;
     segment(finger,skinTone,[0,0,0],[0,-len*.58,.057],.073);
     const tip=group(finger,0,-len*.58,.057);tip.name='Jone800:knuckle:'+i;
     segment(tip,high,[0,-.002,0],[0,-len*.32,.059],.067);
     shape(tip,'orb',skinTone,0,-len*.32,.059,.071,.075,.073);
     if(i===2)shape(finger,'cyl',ring,0,-.031,.029,.076,.034,.078).rotation.x=-.36;
     fingers.push({finger,tip});
   }
   const thumb=group(hand,-.104,-.017,.054);thumb.name='Jone800:thumb';thumb.rotation.z=-.44;
   segment(thumb,skinTone,[0,0,0],[-.066,-.067,.061],.087);segment(thumb,high,[-.066,-.067,.061],[-.034,-.131,.102],.077);
   // Replace the old generic little gem. Native trio animation can still
   // access it, but it no longer competes visually with the requested skull.
   if(rig.energy?.parent?.parent===wrist)rig.energy.parent.visible=false;
   const anchor=group(hand,.015,-.178,.30);anchor.name='Jone800:poison-hand-anchor';
   const plume=group(anchor,0,0,0);plume.name='Jone800:poison-skull';
   const skull=group(plume,0,.055,0),ink='#4c145e',shadow='#a831df';
   // Sculpted skull volume: forehead, cheek bones, two recessed eyes,
   // nasal notch and three rounded teeth. Not just a sphere/flat sticker.
   const orb=(c,x,y,z,w,h=w,d=w,flat=false)=>shape(skull,'orb',c,x,y,z,w,h,d,flat);
   orb(shadow,0,.04,-.012,.468,.39,.342,true);
   orb(purple,0,.065,.03,.452,.373,.325,true);
   orb(light,-.064,.174,.088,.195,.093,.149,true).rotation.z=.22;
   for(const s of [-1,1]){
     orb(purple,s*.127,-.069,.042,.205,.204,.253,true);
     orb(ink,s*.107,.035,.181,.148,.169,.062,true).rotation.z=-s*.13;
     orb('#7c2b9f',s*.105,.015,.204,.089,.073,.022,true);
   }
   shape(skull,'gem',ink,0,-.067,.185,.069,.085,.036,true);
   orb(purple,0,-.139,.048,.234,.139,.201,true);
   for(let j=-1;j<=1;j++)orb(purple,j*.067,-.205,.065,.058,.105,.104,true);
   // A continuous attached wisp tapers back towards the palm. No random
   // floating decorations: each section follows this same hand anchor.
   const wisps=[];
   for(let i=0;i<4;i++){
     const w=shape(plume,'orb',i%2?purple:shadow,0,-.20-i*.058,-.035,.123-i*.013,.14-i*.013,.10-i*.012,true);wisps.push(w);
   }
   const wisplet=shape(plume,'orb',light,-.078,.21,.04,.064,.075,.055,true);
   return {hand,anchor,plume,skull,fingers,thumb,wisps,wisplet};
 }
 function prepare(rig,id,skin=0,matchStyle=false,evolved=false){
   if(!rig?.a||!rig.body)return rig;
   if(cache.has(rig.a))return rig;
   const state={id,skin,evolved,carriers:[],jone:null,preview:null};cache.set(rig.a,state);
   // Fantom's strings must still terminate at the original animated puppet
   // hands. His dedicated native animator already articulates every limb.
   if(rig.puppet705){rig.arms=rig.puppet705.arms.map(q=>q.arm);state.puppet=true;for(const [i,arm] of rig.arms.entries()){const c=attachCarrier(rig,arm,i?1:-1,'puppet');if(c)state.carriers.push(c);}preparePreview(rig,state);return rig;}
   if(id===7)state.jone=joneHand(rig,skin,evolved);
   let arms=Array.isArray(rig.arms)?rig.arms.filter(validNode):[];
   let kind='native';
   if(!arms.length&&rig.snLeft&&rig.gun){arms=[rig.snLeft,rig.gun];kind='sortep';}
   if(!arms.length&&rig.wings?.length){arms=rig.wings.filter(validNode);kind='wing';}
   if(!arms.length&&rig.bitaPortrait711){
     const hand=rig.body.children.find(q=>q.isGroup&&near(q.position.x,-.63)&&near(q.position.y,.93));
     arms=[hand,rig.gun].filter(validNode);kind='bita';
   }
   if(!arms.length&&id===23){arms=dcArms(rig,skin);kind='legacy';}
   if(!arms.length&&legacy[id]){
     let spec=legacy[id];
     if(id===19&&skin===6)spec={p:[.30,1.25,0],nodes:[[.43,1.03,0],[.62,.79,.05]]};
     arms=[-1,1].map(side=>limbFromLegacy(rig.body,side,spec,id===24)).filter(Boolean);kind='legacy';
   }
   if(arms.length)rig.arms=arms;
   for(const [i,arm] of arms.entries()){
     const side=Math.sign(arm.position.x)||(i%2===0?-1:1);
     const shareGun=kind==='legacy'&&side>0&&validNode(rig.gun)&&rig.gun.parent===arm.parent&&id!==23&&id!==24&&A.dist({x:arm.position.x,z:arm.position.z},{x:rig.gun.position.x,z:rig.gun.position.z})<.85;
     const c=attachCarrier(rig,arm,side,kind,shareGun?rig.gun:null);if(c)state.carriers.push(c);
   }
   // Jey's special transformed claw meshes are a separate authored assembly.
   // Keep their original proportions but make the arms move in that form too.
   if(id===18&&rig.monster)for(const side of [-1,1]){
     const m=limbFromLegacy(rig.monster,side,{p:[.86,1.04,.10],nodes:[[.92,.88,.10],[.75,.64,.46],[.92,.64,.46],[1.09,.64,.46]]});
     const c=attachCarrier(rig,m,side,'legacy');if(c)state.carriers.push(c);
   }
   preparePreview(rig,state);return rig;
 }
 // UI-only presentation carriers: body/head/feet and held items can lean
 // without editing original positions, rotations or the manually rotated root.
 function neutralPivot(node,name){
   if(!validNode(node))return null;
   const pos=node.position.clone(),parent=node.parent,g=group(parent,pos.x,pos.y,pos.z),offset=group(g,-pos.x,-pos.y,-pos.z);g.name='motion800:'+name;offset.add(node);return g;
 }
 function preparePreview(rig,state){
   const preview={body:neutralPivot(rig.body,'preview-body'),bodyY:rig.body.position.y,head:neutralPivot(rig.head,'preview-head'),legs:[],prop:null};
   for(const leg of rig.legs||[]){const n=neutralPivot(leg,'preview-leg');if(n)preview.legs.push(n);}
   if(validNode(rig.gun)&&!state.carriers.some(c=>c.gun))preview.prop=neutralPivot(rig.gun,'preview-held-prop');
   state.preview=preview;
 }
 // Each Xunk has an individually authored entrance/idle choreography. Every
 // vector is a real articulated pose: body pitch/yaw/roll, head pitch/yaw/roll,
 // two arm lifts and spreads, step bounce, both feet, held prop inclination.
 // The loop is offset by elapsed time since opening its Xunk preview, not by
 // random frame state, so selecting it again always starts its signature.
 const P=(bx=0,by=0,bz=0,hx=0,hy=0,hz=0,lx=0,lz=0,rx=0,rz=0,bob=0,lf=0,rf=0,prop=0)=>[bx,by,bz,hx,hy,hz,lx,lz,rx,rz,bob,lf,rf,prop];
 const N=P(),shows=[
 // 0 Finn: pilot salute, winged lean, landing.
 [3.5,[N,P(-.10,-.20,.07,-.12,.12,-.08,-.28,-.38,-1.15,.26,.08,.12,-.2,-.22),P(.07,.22,-.08,.10,-.14,.08,-.55,-.62,-.45,.61,.03,-.14,.18,.15),N]],
 // 1 Bita: deliberate servo check and cannon presentation.
 [4.0,[N,P(.12,-.13,-.07,.09,.18,0,-.64,-.18,-.18,.04,0,.18,-.18,0),P(-.06,.18,.05,-.07,-.17,0,-.22,-.10,-.83,.08,.025,-.12,.14,-.35),P(.09,0,0,.13,0,0,-.13,-.12,-.24,.12,0)]],
 // 2 Pipa: two buoyant meadow hops and open welcome.
 [3.1,[N,P(-.14,0,.08,-.17,.12,-.07,-.32,-.91,-.35,.96,.18,-.24,-.24),P(.12,.13,-.09,.07,-.12,.10,-.10,-.25,-.15,.28,.02,.20,.19),P(-.12,-.14,0,-.12,0,0,-.62,-.72,-.62,.72,.16,-.18,-.18)]],
 // 3 Brasa: fierce crouch, roar and tiny dragon wing gesture.
 [3.7,[N,P(.22,0,.11,-.15,0,-.08,-.21,-.44,-.35,.48,0,.17,.12),P(-.21,.10,-.05,-.30,0,.06,-.68,-.74,-.78,.78,.095,-.19,-.20),P(.04,-.13,0,.12,.15,0,-.2,-.37,-.18,.36,.025)]],
 // 4 Orbe: slow staff arc as if drawing a constellation.
 [4.7,[N,P(-.12,.25,-.09,.04,-.20,.06,-.48,-.62,-.55,.15,.07,0,0,.25),P(.06,-.25,.09,-.09,.27,-.07,-.83,-.28,-.84,.53,.10,0,0,-.44),P(-.10,0,0,.12,0,0,-.28,-.35,-.21,.12,.055)]],
 // 5 Zênite: royal bow and shield flourish.
 [4.3,[N,P(.25,-.20,.09,.20,-.15,.10,-.77,-.33,-.12,.12,0,-.08,.12,.17),P(-.13,.15,-.08,-.13,.18,-.10,-.88,-.71,-.40,.33,.07,.18,-.12,-.17),N]],
 // 6 Grol: a pencil artist's sweeping diagonal strokes.
 [3.9,[N,P(.08,.23,-.13,.11,.18,.10,-.25,-.20,-1.05,.43,0,.12,-.1,-.40),P(.12,-.20,.13,-.05,-.19,-.14,-.40,-.40,-.64,-.25,.05,-.12,.13,.25),P(-.12,0,0,-.13,0,0,-.29,-.3,-.95,.46,.07,0,0,-.5)]],
 // 7 Jone: presents the living poison skull from his palm, then a nod.
 [4.4,[N,P(-.07,-.23,.07,-.09,.18,-.05,-.25,-.23,-.48,.25,.01,0,0),P(-.12,-.10,-.03,.12,.29,.08,-.37,-.39,-.28,.46,.035,0,0),P(.07,.12,0,.19,.04,0,-.11,-.13,-.10,.18,0)]],
 // 8 Ktrak: four elemental martial-arts stances.
 [3.8,[N,P(.08,.27,-.12,-.06,-.14,.10,-.85,-.44,-.10,.13,0,.21,-.2),P(.05,-.31,.15,-.09,.16,-.08,-.12,-.13,-.97,.39,.025,-.23,.23),P(-.17,0,0,-.16,0,0,-.76,-.63,-.79,.63,.06,-.08,-.08)]],
 // 9 Hub Hub: plants the shield and opens like a door.
 [4.1,[N,P(.20,.21,-.09,.09,.12,0,-.16,-.20,-.54,.18,0,.18,-.14,.23),P(-.10,-.22,.11,.01,-.18,.05,-.68,-.52,-.33,.45,.04,-.12,.17,-.34),N]],
 // 10 Kel: wingbeats and a relieved landing.
 [3.2,[N,P(-.16,0,0,-.17,.12,0,-.59,-.80,-.59,.80,.23,-.19,-.19),P(.09,0,0,.12,-.14,0,.12,.29,.12,-.29,.07,.15,.15),P(-.13,.13,.06,-.08,0,-.05,-.41,-.61,-.55,.74,.20,-.12,-.21)]],
 // 11 Laranja Player: sprinter's warm-up, pumping alternating fists.
 [2.9,[N,P(.19,-.10,.13,-.10,.12,-.08,-.87,-.18,.32,.06,.05,.45,-.42),P(.21,.12,-.13,-.04,-.13,.08,.33,-.08,-.88,.2,.05,-.42,.45),P(-.10,0,0,.05,0,0,-.34,-.37,-.52,.38,.08,-.13,.21)]],
 // 12 Tik Tak: the whole clock rocks like a pendulum.
 [4.0,[N,P(.04,.12,-.23,.03,-.09,.24,-.44,-.45,-.10,.12,0,-.08,.16,-.12),P(0,0,0,-.13,0,0,-.66,-.21,-.66,.21,.06,-.16,-.16),P(.04,-.12,.23,.03,.09,-.24,-.10,-.12,-.44,.45,0,.16,-.08,.12)]],
 // 13 Zapp: three angular electrical jolts.
 [2.7,[N,P(-.12,.19,.12,-.22,-.04,-.12,-.74,-.30,-.20,.32,.06,.12,-.15,-.22),P(.13,-.21,-.12,.17,.16,.10,-.20,-.14,-.83,.28,0,-.1,.16,.20),P(-.16,0,0,-.20,0,0,-.74,-.73,-.74,.73,.11,-.15,-.15)]],
 // 14 Bolho: light bubble buoyancy and floating arm rolls.
 [4.1,[N,P(-.11,.24,.10,-.05,.12,-.11,-.38,-.60,-.50,.70,.13,-.20,-.20),P(-.15,-.24,-.10,-.06,-.14,.10,-.57,-.72,-.33,.52,.16,-.12,-.14),P(.10,0,0,.18,0,0,-.14,-.19,-.14,.19,0,.14,.14)]],
 // 15 VHS: adjust the channel, glitch head to each side and reset.
 [3.6,[N,P(.04,0,-.08,.12,.31,.13,-.83,-.15,-.10,.13,.01,0,.1),P(-.07,0,.11,-.14,-.34,-.14,-.12,-.12,-.84,.16,.01,.1,0),P(.08,0,0,.25,0,0,-.44,-.37,-.44,.37,0)]],
 // 16 Dentão: hungrily bows the jaws, then blooms open.
 [4.2,[N,P(.25,.08,-.09,.20,.18,-.06,-.12,-.15,-.14,.15,0,.14,.14),P(-.29,-.08,.10,-.24,-.10,.07,-.90,-.82,-.90,.82,.13,-.23,-.23),P(.08,0,0,.12,0,0,-.24,-.36,-.24,.36,0)]],
 // 17 Wey: shakes and pours a carton, with cheeky side step.
 [3.3,[N,P(.12,.23,.13,.10,.12,-.09,-.43,-.65,-.74,.12,.04,.17,-.16,.35),P(.17,-.23,-.11,.11,-.13,.10,-.15,-.26,-.26,.52,0,-.17,.17,-.32),P(-.10,0,0,-.15,0,0,-.67,-.51,-.61,.42,.09,-.12,-.12)]],
 // 18 Jey: sinister shoulders, a sudden claw feint and reset.
 [3.9,[N,P(.17,.28,-.09,-.07,.26,.12,-.18,-.29,-.32,.23,0,.13,-.10),P(-.18,-.22,.08,-.20,-.19,-.13,-1.03,-.32,-.93,.38,.08,-.12,.16,-.22),P(.16,0,0,.23,0,0,-.23,-.19,-.23,.20,0)]],
 // 19 Foster: a small ignition flourish, with a match-stick flick.
 [3.8,[N,P(.09,.17,-.17,-.15,.13,.17,-.13,-.26,-.83,.44,.03,.14,-.13,-.32),P(-.15,-.17,.12,-.08,-.17,-.13,-.54,-.47,-.47,.62,.10,-.16,.13,.36),P(.03,0,0,.11,0,0,-.22,-.22,-.35,.25,.045)]],
 // 20 Six: military robot salute and mechanical march.
 [3.5,[N,P(0,-.11,0,-.10,0,0,-.14,-.12,-1.03,.10,0,.22,-.18,-.18),P(.10,.12,0,.04,.18,0,-.72,-.14,.10,.10,.025,-.28,.30,.12),P(-.04,0,0,-.06,0,0,-.21,-.10,-.30,.12,0)]],
 // 21 Seven: arc the mystical staff over a bowed head.
 [4.5,[N,P(.16,-.25,-.11,.19,.16,.08,-.64,-.42,-.35,.21,0,-.08,.12,.12),P(-.18,.25,.11,-.20,-.13,-.08,-.74,-.69,-.94,.77,.09,-.18,.15,-.42),P(-.04,0,0,.09,0,0,-.23,-.3,-.25,.38,.025)]],
 // 22 KITAA: brace and aim cannon, then proud recoil.
 [4.0,[N,P(.22,-.16,.07,-.09,.13,0,-.21,-.12,-.58,.08,0,.18,.12,-.24),P(-.20,.16,-.07,-.15,-.12,0,-.57,-.43,-.18,.27,.075,-.22,-.13,.20),P(.02,0,0,.12,0,0,-.21,-.15,-.26,.12,0)]],
 // 23 DC: cheerful little paws and asymmetric plant-like nods.
 [3.0,[N,P(-.11,.17,.15,-.10,.17,-.20,-.72,-.68,-.28,.35,.09,.20,-.16),P(.06,-.16,-.14,.07,-.18,.19,-.23,-.30,-.76,.66,.04,-.17,.18),P(-.15,0,0,-.16,0,0,-.42,-.56,-.42,.56,.13,-.17,-.17)]],
 // 24 CD: pendulous hands stay naturally low except for the dance beat.
 [3.7,[N,P(.06,.18,.11,.08,.16,-.05,-.38,-.13,.16,.14,.035,.16,-.15),P(.05,-.18,-.12,.07,-.17,.06,.17,-.14,-.41,.11,.035,-.15,.16),P(-.05,0,0,-.11,0,0,-.18,-.08,-.18,.08,.015)]],
 // 25 Valdete: graceful tide dance with alternating open palms.
 [5.1,[N,P(-.11,.31,-.13,-.09,.17,.12,-.82,-.68,-.35,.43,.04,.14,-.10,.28),P(.05,-.31,.14,.07,-.16,-.12,-.29,-.52,-.91,.81,.05,-.12,.15,-.25),P(-.13,0,0,-.12,0,.07,-.49,-.87,-.49,.87,.10,-.14,-.14)]],
 // 26 Gente Boa: boomerang flourish and happy wave.
 [3.4,[N,P(.02,.25,.10,-.10,.17,-.08,-.21,-.31,-1.17,.37,.055,.12,-.12,-.43),P(-.10,-.18,-.11,-.09,-.18,.09,-.84,-.68,-.36,.49,.12,-.13,.14,.19),P(.05,0,0,.12,0,0,-.24,-.26,-.29,.26,.01)]],
 // 27 Zíper: long diagonal opening gesture across the chest.
 [3.9,[N,P(.12,.30,-.14,.10,.15,.10,-.33,-.25,-.73,-.30,0,.18,-.15,.33),P(-.16,-.23,.13,-.10,-.16,-.13,-.70,-.72,-.91,.83,.085,-.19,.15,-.40),N]],
 // 28 Batuque: alternating percussion strikes in a fast four-beat pattern.
 [2.8,[N,P(.10,.14,.09,-.09,.08,-.04,-.94,-.19,-.12,.22,.05,.16,-.18),P(.11,-.15,-.09,-.08,-.07,.04,-.11,-.22,-.94,.19,.05,-.18,.16),P(-.17,0,0,-.20,0,0,-.72,-.53,-.72,.53,.12,-.18,-.18)]],
 // 29 Nimbo: windmill swoop and weightless landing.
 [3.6,[N,P(-.20,.28,.16,-.13,.18,-.11,-.34,-.77,-.79,.41,.17,.26,-.16,.39),P(-.17,-.25,-.15,-.12,-.17,.11,-.84,-.41,-.32,.77,.16,-.16,.26,-.39),P(.15,0,0,.10,0,0,-.22,-.25,-.22,.25,0,.17,.17)]],
 // 30 Tatuí: tuck toward the shell, rock and uncurl.
 [4.6,[N,P(.35,.08,.18,.20,.12,-.03,-.35,-.09,-.36,.09,0,.31,.31,.14),P(.20,-.11,-.20,.17,-.12,.05,-.42,-.12,-.43,.12,.03,-.12,.23,-.12),P(-.19,0,0,-.16,0,0,-.57,-.67,-.57,.67,.14,-.17,-.17)]],
 // 31 Lúmina: a beacon raised with a friendly head bow.
 [4.3,[N,P(.12,-.14,.08,.20,.13,-.09,-.35,-.52,-.78,.20,0,.10,-.09,.22),P(-.16,.16,-.06,-.08,-.12,.08,-.67,-.43,-.95,.48,.09,-.12,.13,-.33),P(.10,0,0,.12,0,0,-.21,-.32,-.45,.27,.02)]],
 // 32 Coral: wave dance with gently swaying sides.
 [4.9,[N,P(-.09,.25,-.15,-.12,.16,.13,-.65,-.92,-.24,.63,.05,.15,-.12,.11),P(-.07,-.29,.15,-.09,-.15,-.13,-.22,-.57,-.68,.96,.06,-.11,.15,-.11),P(.12,0,0,.15,0,0,-.44,-.51,-.44,.51,.025)]],
 // 33 Prisma: precise mirrored prism sweep and triangle pose.
 [4.0,[N,P(.06,.22,-.10,.09,.16,.05,-.21,-.29,-.93,.52,0,.12,-.13,-.32),P(-.11,-.22,.10,-.10,-.16,-.05,-.93,-.52,-.21,.29,.035,-.13,.12,.32),P(-.16,0,0,-.11,0,0,-.80,-.78,-.80,.78,.09,-.16,-.16)]],
 // 34 SHV: twin-frame camera scan and shoulder glitch.
 [3.5,[N,P(.03,.15,.14,.03,.30,-.11,-.78,-.28,-.13,.16,.01,.14,-.08,.16),P(-.03,-.15,-.14,-.04,-.30,.11,-.13,-.16,-.78,.28,.01,-.08,.14,-.16),P(-.08,0,0,.21,0,0,-.52,-.60,-.52,.60,.10,-.13,-.13)]],
 // 35 TOL (legacy retired collection): squeezes adhesive nozzle.
 [4.2,[N,P(.14,.15,.09,.10,.17,-.08,-.35,-.27,-.70,.31,0,.13,-.10,-.27),P(-.08,-.14,-.08,-.11,-.16,.08,-.61,-.44,-.27,.52,.06,-.11,.12,.27),N]],
 // 36 Félix: the astronomer's rising constellation pose.
 [5.0,[N,P(-.13,.24,.12,-.19,.14,-.10,-.56,-.55,-.86,.45,.085,-.09,.12,-.25),P(-.22,-.19,-.08,-.22,-.15,.08,-.95,-.83,-.95,.83,.15,-.19,-.19,.30),P(.10,0,0,.15,0,0,-.21,-.3,-.25,.35,.02)]],
 // 37 Coletor: reaches, draws invisible essence into its chest and releases.
 [4.6,[N,P(.14,.26,-.14,.09,.19,.08,-.24,-.19,-.84,.50,0,.16,-.13,.31),P(.18,0,0,.19,0,0,-.66,.28,-.70,-.28,.02,.12,.12,-.14),P(-.19,-.20,.10,-.15,-.17,-.11,-.74,-.68,-.74,.68,.13,-.17,-.17,-.31)]],
 // 38 Íris: winged light dance with double antenna nods.
 [4.2,[N,P(-.20,.22,.13,-.17,.15,-.14,-.72,-.82,-.45,.55,.16,-.17,.15),P(-.19,-.23,-.12,-.11,-.17,.13,-.41,-.52,-.79,.85,.17,.15,-.17),P(.09,0,0,.19,0,0,-.28,-.36,-.28,.36,0,.12,.12)]],
 // 39 Protein: flexes each arm, then both in a happy gym pose.
 [3.6,[N,P(-.09,.23,-.09,-.08,.16,.10,-.93,-.48,-.20,.20,.035,.12,-.08),P(-.10,-.21,.10,-.10,-.15,-.08,-.18,-.20,-.97,.49,.04,-.09,.12),P(-.18,0,0,-.18,0,0,-.89,-.78,-.89,.78,.09,-.17,-.17)]],
 // 40 Fantom: strings pull an uncanny puppet bow then alternating steps.
 [4.8,[N,P(.27,-.13,.20,.26,.13,-.14,-.31,-.34,-.67,.39,.11,.20,-.19),P(-.19,.17,-.19,-.23,-.17,.17,-.69,-.63,-.25,.37,.17,-.20,.22),P(.12,0,0,.18,0,0,-.51,-.45,-.51,.45,.09,-.12,-.12)]]
 ];
 function signaturePose(id,elapsed){
   const [duration,frames]=shows[id]||shows[0],phase=((Math.max(0,elapsed||0)%duration)/duration)*frames.length,i=Math.floor(phase),u=phase-i,f=u*u*(3-2*u),a=frames[i],b=frames[(i+1)%frames.length];
   return a.map((v,j)=>v+(b[j]-v)*f);
 }
 function applyPreview(rig,q,pose){
   const [bx,by,bz,hx,hy,hz,lx,lz,rx,rz,bob,lf,rf,prop]=pose,V=q.preview;
   if(V.body){V.body.rotation.set(bx,by,bz);V.body.position.y=V.bodyY+bob;}
   if(V.head)V.head.rotation.set(hx,hy,hz);
   for(const c of q.carriers){const s=c.side;c.carrier.rotation.x+=s<0?lx:rx;c.carrier.rotation.z+=s<0?lz:rz;}
   for(const [i,leg] of V.legs.entries())leg.rotation.x=i?rf:lf;
   if(V.prop)V.prop.rotation.x=prop;
   if(q.puppet){
     // Recompute the existing string endpoints after the signature pose, so
     // no string detaches or stretches between preview arm/head positions.
     const o=rig,P=o.puppet705,up=new T.Vector3(0,1,0);o.a.updateMatrixWorld(true);
     for(let i=0;i<P.strings.length;i++){const from=o.body.worldToLocal(P.startPoints[i].getWorldPosition(new T.Vector3())),to=o.body.worldToLocal(P.ends[i].getWorldPosition(new T.Vector3())),d=to.clone().sub(from),m=P.strings[i];m.position.copy(from.clone().add(to).multiplyScalar(.5));m.scale.y=d.length();m.quaternion.setFromUnitVectors(up,d.normalize());}
   }
 }
 function frame(rig,t,p={}){
   const q=cache.get(rig.a);if(!q||!Number.isFinite(t))return;
   if(q.puppet&&!p?.preview800)return;
   const moving=!!p?.walk&&!p?.dead&&!p?.stun&&!p?.bag&&!p?.flight;
   const run=moving?(Number.isFinite(rig.pose?.run)?Math.min(1.15,rig.pose.run):.88):0;
   const stride=Number.isFinite(rig.pose?.stride)?rig.pose.stride:t*8.7;
   const step=sin(stride)*run,cast=sin(Math.PI*Math.min(1,Math.max(0,(p?.casting||0)/.48)));
   const aiming=!!(p?.aiming||p?.superAiming||p?.casting>0||p?.burst>0),victory=p?.victory;
   for(const c of q.carriers){
     const s=c.side,native=c.kind==='native'||c.kind==='sortep';
     let x=s*step*(native?.19:.36)+.036*sin(t*2.8+s*.75+q.id*.4),z=s*(.028+.023*sin(t*3.1+s)),y=.018*step;
     if(q.id===24){x=s*step*.30-.055*sin(t*2.2+s);z=s*(.024+.027*sin(t*2.6+s));}
     if(q.id===7&&s>0){x*=.45;z*=.55;}
     // The authored gun aim/cast has absolute priority over decorative swing.
     if(c.gun&&aiming){x=y=z=0;}
     else if(c.kind==='wing'&&p?.flight){x=y=z=0;}
     else if(aiming){x-=cast*(native?.065:.22)*(s>0?1:.45);z+=s*cast*.07;}
     else if(victory===true){x-=.34+.27*sin(t*5+s);z-=s*.13+.16*sin(t*4+s);}
     else if(victory===false){x+=.09;z*=.25;}
     c.carrier.rotation.set(x,y,z);
   }
   if(p?.preview800)applyPreview(rig,q,signaturePose(q.id,p.elapsed800));
   const j=q.jone;
   if(j){
     const pulse=sin(t*4.3)*.5+.5;
     for(const [i,f] of j.fingers.entries()){
       f.finger.rotation.x=-.17-.12*sin(t*3.2+i*.63)-.23*cast;
       f.tip.rotation.x=-.18-.16*sin(t*3.6+i*.56)-.25*cast;
     }
     j.thumb.rotation.x=-.08-.14*sin(t*3.3)-.16*cast;
     // Skull is always coherent and visibly suspended above the palm: its
     // anchor inherits the forearm and it sways/rolls rather than orbiting
     // a disconnected character-space position.
     j.anchor.position.set(.015,-.178,.30+.045*sin(t*3.4)+.035*cast);
     j.plume.rotation.set(1.08+.10*sin(t*2.5),.14*sin(t*2.1),.11*sin(t*3.4));
     j.plume.scale.setScalar(1+.057*pulse+.19*cast);
     for(let i=0;i<j.wisps.length;i++){const w=j.wisps[i];w.position.x=.042*sin(t*4.4+i*.85);w.position.z=-.035+.032*sin(t*3.2-i*.6);}
     j.wisplet.position.y=.21+.025*sin(t*5.1);
   }
 }
 function state(rig){return cache.get(rig.a);}
 return {prepare,frame,state,signaturePose};
})();
