'use strict';
// The same animated rig is rendered in the lobby, arena, replays and test previews.
// A translucent-looking, cartoony gelato creature, not a metal chassis.
function blobChunkModel(parent,color='#71da64'){
 const a=group(parent),green=shape(a,'orb',color,0,0,0,1,.82,.94),nub=shape(a,'orb',color,.29,.19,-.06,.52,.40,.55);
 green.rotation.z=-.25;nub.rotation.z=.4;
 shape(a,'orb','#d7ffe6',-.13,.25,.29,.31,.18,.11,true);
 return a;
}
function blobRig(parent,skin=0,evolved=false){
 const a=group(parent),shell=group(a),body=group(shell),head=group(body,0,1.45,0),gun=group(body),arms=[],legs=[],bubbles=[],tails=[],satellites=[],massPads=[];
 const gel=evolved?'#b9d745':'#19be5b',edge=evolved?'#836628':'#08764a',light=evolved?'#fff2b9':'#b5ff58',dark='#125445',ink='#071e18',ivory='#fff3dc',core=evolved?'#ff8b4d':'#ffc63f',teal=evolved?'#ffe77a':'#35dcce';
 const gelMaterial=(color,alpha=.52)=>materials['blobClear'+color+alpha]??=new T.MeshPhysicalMaterial({color,transparent:true,opacity:alpha,roughness:.17,metalness:0,clearcoat:1,clearcoatRoughness:.12,depthWrite:false,side:T.FrontSide});
 const O=(g,c,x,y,z,w,h,d,flat=false)=>{const mesh=shape(g,'orb',c,x,y,z,w,h,d,flat);if(!flat&&[gel,edge,light,teal,'#9ae635','#e9db55'].includes(c)){mesh.material=gelMaterial(c);mesh.userData.blobTranslucent=true;}return mesh;};
 const tube=(g,c,pts,r)=>{
  const curve=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)));
  const geo=new T.TubeGeometry(curve,Math.max(8,pts.length*5),r,8,false);
  const mat=materials['blobTube'+c]??=new T.MeshStandardMaterial({color:c,roughness:.46});
  const o=new T.Mesh(geo,mat);o.userData.owned88=true;g.add(o);return o;
 };
 // Lathed gelatin with a wide upper bulb, pinched waist, and broad dripping base:
 // a recognizable creature even in the dark silhouette at gameplay distance.
 const profile=[[0,.22],[.51,.22],[.74,.27],[.81,.38],[.80,.55],[.72,.73],[.65,.88],[.65,1.04],[.76,1.22],[.84,1.44],[.82,1.66],[.72,1.87],[.55,2.04],[.33,2.15],[.10,2.20],[0,2.20]];
 const radiusAt=y=>{
   for(let j=1;j<profile.length;j++)if(y<=profile[j][1]){const a=profile[j-1],b=profile[j];return a[0]+(b[0]-a[0])*T.MathUtils.clamp((y-a[1])/Math.max(.001,b[1]-a[1]),0,1);}
   return .07;
 };
 const surface=(x,y,pad=0)=>Math.sqrt(Math.max(.025,radiusAt(y)**2-x*x))*.86+pad;
 const key='blobGelV2'+(evolved?'e':'n');
 if(!geometries[key]){
   const geo=new T.LatheGeometry(profile.map(v=>new T.Vector2(...v)),48),pos=geo.attributes.position,colors=[];
   const low=new T.Color(evolved?'#f1fa55':'#a5ee22'),high=new T.Color(evolved?'#96a92e':'#059747'),mid=new T.Color(evolved?'#dfd954':'#28c96e'),c=new T.Color();
   for(let i=0;i<pos.count;i++){const y=pos.getY(i),x=pos.getX(i),z=pos.getZ(i),front=Math.max(0,z)/Math.max(.1,radiusAt(y));
     c.copy(high).lerp(low,Math.pow(Math.max(0,1-y/1.15),1.2)*.79).lerp(mid,front*.50+Math.max(0,1-Math.abs(y-1.5)*1.65)*front*.31);
     colors.push(c.r,c.g,c.b);}
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometries[key]=geo;
 }
 const blob=new T.Mesh(geometries[key],materials['blobGelMaterial'+key]??=new T.MeshPhysicalMaterial({color:evolved?'#fff1a1':'#c3ffd1',roughness:.14,vertexColors:true,transparent:true,opacity:.34,emissive:evolved?'#79602b':'#1ca44a',emissiveIntensity:.35,depthWrite:false,clearcoat:1,clearcoatRoughness:.12,side:T.FrontSide}));blob.scale.z=.86;blob.name='Blob translucent gel shell';blob.userData.blobTranslucent=true;body.add(blob);
 // Graphic iris, mouth and jelly-sheen patches are curved against the body itself.
 // Each patch gets densely triangulated before projection, so it hugs the gel rather
 // than looking like a flat round button bolted onto the face.
 function patch(g,c,outline,originY,pad,flat=true){
   let geo=new T.ShapeGeometry(outline,24).toNonIndexed();
   // Subdivide large triangles once to faithfully follow curved face surface.
   const old=geo.attributes.position,pp=[];
   for(let i=0;i<old.count;i+=3){
    const a=[old.getX(i),old.getY(i)],b=[old.getX(i+1),old.getY(i+1)],d=[old.getX(i+2),old.getY(i+2)];
    const ab=[(a[0]+b[0])/2,(a[1]+b[1])/2],bd=[(b[0]+d[0])/2,(b[1]+d[1])/2],da=[(d[0]+a[0])/2,(d[1]+a[1])/2];
    for(const q of [a,ab,da,ab,b,bd,da,bd,d,ab,bd,da])pp.push(q[0],q[1],surface(q[0],q[1]+originY,pad));
   }
   geo.dispose();geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pp,3));geo.computeVertexNormals();
   const k='blobPatch'+c+flat,mat=materials[k]??=(flat?new T.MeshBasicMaterial({color:c,side:T.DoubleSide}):new T.MeshStandardMaterial({color:c,roughness:.35,side:T.DoubleSide}));
   const m=new T.Mesh(geo,mat);m.userData.owned88=true;g.add(m);return m;
 }
 const ellipse=(x,y,w,h,tilt=0)=>{
   const sh=new T.Shape();const p=(i)=>{const t=i*Math.PI/16;return [x+Math.cos(t)*w*Math.cos(tilt)-Math.sin(t)*h*Math.sin(tilt),y+Math.cos(t)*w*Math.sin(tilt)+Math.sin(t)*h*Math.cos(tilt)];};
   for(let i=0;i<=32;i++){const q=p(i);if(i)sh.lineTo(...q);else sh.moveTo(...q);}sh.closePath();return sh;
 };
 // Broad lime meniscus and little translucent-looking air bubbles in the gel.
 for(const side of [-1,1]){
   const lobe=O(body,gel,side*.46,.40,.045,.61,.36,.99);lobe.rotation.z=side*.12;
   patch(body,evolved?'#f6d659':'#a8f52d',ellipse(side*.43,.45,.20,.075,side*.45),0,.015);
   patch(body,'#efffdf',ellipse(side*.43,1.93,.095,.18,-side*.66),0,.023);
   for(let i=0;i<4;i++){const x=side*[.57,.37,.52,.24][i],y=[.70,.48,1.07,1.84][i],r=[.072,.059,.048,.040][i],z=surface(x,y,.013);
    const q=O(body,i===1?teal:light,x,y,z,r*2.10,r*2.1,.055);
    O(q,'#f6ffe5',-.13,.16,.46,.34,.31,.20,true);
    bubbles.push({q,base:q.position.y,phase:i+side});}
 }
 // A real three-dimensional nucleus suspended inside the torso, behind the green skin.
 const nucleusGroup=group(body,0,.81,.03);
 const amber=materials['blobInnerAmber'+core]??=new T.MeshStandardMaterial({color:'#ff6914',emissive:'#ff5708',emissiveIntensity:.75,roughness:.21});
 const nucleus=O(nucleusGroup,core,0,0,0,.58,.61,.54,true);amber.userData.toonPreserve711=true;nucleus.material=amber;nucleus.name='Blob inner amber nucleus';
 const inner=O(nucleusGroup,'#ffc75a',-.085,.12,.18,.24,.19,.11,true);inner.name='Inner nucleus reflection';
 for(let j=0;j<6;j++){const t=j*Math.PI/3;const q=O(nucleusGroup,'#ff9f21',Math.cos(t)*.275,Math.sin(t)*.25,.005,.16,.12,.12,true);q.rotation.z=t;}
 for(const side of [-1,1])for(let j=0;j<3;j++){
   const q=O(body,'#b9ffd7',side*(.22+.10*j),.48+.38*j,-.09+.10*j,.085+.02*j,.085+.02*j,.085+.02*j,true);
   q.material=gelMaterial('#b9ffd7',.28);q.name='Gel internal air bubble';
 }
 // Eyes match the illustrated angular squint: sloped upper edge, rounded bowl.
 // Ink is a genuine silhouette enclosing the white eye, not a separate oval brow.
 for(const side of [-1,1]){
   const eye=new T.Shape(),eyeInner=new T.Shape(),flip=(s,x,y)=>[side*x,y];
   eye.moveTo(...flip(side,.040,.093));eye.bezierCurveTo(...flip(side,.202,.137),...flip(side,.445,.261),...flip(side,.585,.366));
   eye.bezierCurveTo(...flip(side,.663,.218),...flip(side,.666,.040),...flip(side,.584,-.050));
   eye.bezierCurveTo(...flip(side,.472,-.174),...flip(side,.302,-.197),...flip(side,.171,-.126));
   eye.bezierCurveTo(...flip(side,.092,-.090),...flip(side,.050,-.014),...flip(side,.040,.093));eye.closePath();
   eyeInner.moveTo(...flip(side,.087,.065));eyeInner.bezierCurveTo(...flip(side,.242,.119),...flip(side,.443,.225),...flip(side,.568,.300));
   eyeInner.bezierCurveTo(...flip(side,.619,.18),...flip(side,.623,.044),...flip(side,.548,-.028));
   eyeInner.bezierCurveTo(...flip(side,.452,-.130),...flip(side,.303,-.151),...flip(side,.199,-.099));
   eyeInner.bezierCurveTo(...flip(side,.134,-.066),...flip(side,.104,-.001),...flip(side,.087,.065));eyeInner.closePath();
   patch(head,ink,eye,1.45,.035);patch(head,ivory,eyeInner,1.45,.050);
   // Oval iris is angled toward the center, leaving the whites exposed.
   patch(head,'#0d5137',ellipse(side*.257,.015,.098,.126,side*.20),1.45,.065);
   patch(head,evolved?'#ff8d39':'#8cf423',ellipse(side*.252,.005,.078,.101,side*.2),1.45,.075);
   patch(head,'#092b20',ellipse(side*.245,.045,.057,.073,side*.2),1.45,.085);
   patch(head,'#ffffff',ellipse(side*.224,.075,.027,.032),1.45,.095);
   // Upper brow line deliberately extends into the sharp outer eye corner.
   const brow=new T.Shape();brow.moveTo(...flip(side,.032,.087));brow.bezierCurveTo(...flip(side,.225,.14),...flip(side,.443,.27),...flip(side,.625,.382));
   brow.lineTo(...flip(side,.665,.31));brow.bezierCurveTo(...flip(side,.455,.233),...flip(side,.255,.093),...flip(side,.041,.039));brow.closePath();
   patch(head,ink,brow,1.45,.102);
   patch(head,evolved?'#f6db58':'#b0f530',ellipse(side*.52,-.186,.085,.045,side*.44),1.45,.022);
 }
 // Open black grin, bright connected teeth and curved individual tooth grooves.
 const smile=new T.Shape();smile.moveTo(-.292,-.195);smile.bezierCurveTo(-.185,-.238,.082,-.205,.258,-.145);
 smile.bezierCurveTo(.285,-.320,.106,-.383,-.055,-.354);smile.bezierCurveTo(-.164,-.345,-.268,-.287,-.292,-.195);smile.closePath();
 patch(head,ink,smile,1.45,.038);
 const teeth=new T.Shape();teeth.moveTo(-.244,-.229);teeth.bezierCurveTo(-.126,-.263,.081,-.230,.233,-.180);
 teeth.bezierCurveTo(.20,-.257,.11,-.303,-.045,-.317);teeth.bezierCurveTo(-.135,-.306,-.199,-.273,-.244,-.229);teeth.closePath();
 patch(head,'#fff2d0',teeth,1.45,.051);
 for(const [x,y] of [[-.098,-.277],[.025,-.265],[.136,-.235]])patch(head,'#d49e74',ellipse(x,y,.008,.037,.12),1.45,.062);
 // Curled gelatin crest, thicker at its base and narrowing into the hook.
 const curlCurve=new T.CatmullRomCurve3([[.025,2.11,0],[.08,2.28,.02],[.22,2.45,.035],[.40,2.49,.04],[.51,2.40,.065],[.46,2.28,.07],[.36,2.29,.07]].map(v=>new T.Vector3(...v)));
 const curlGeo=new T.TubeGeometry(curlCurve,32,.125,12,false);
 const cp=curlGeo.attributes.position,center=new T.Vector3();
 for(let i=0;i<cp.count;i++){const ring=Math.floor(i/13),t=ring/32,c=curlCurve.getPointAt(t);center.set(cp.getX(i),cp.getY(i),cp.getZ(i)).sub(c).multiplyScalar(1.32-.70*t).add(c);cp.setXYZ(i,center.x,center.y,center.z);}
 curlGeo.computeVertexNormals();const curl=new T.Mesh(curlGeo,materials['blobCurl'+gel]??=gelMaterial(gel,.58));curl.userData.owned88=true;body.add(curl);
 O(body,gel,.36,2.29,.07,.152,.15,.15);
 O(body,evolved?'#fff7a6':'#d9ff98',.31,2.50,.08,.19,.055,.10,true).rotation.z=-.08;
 for(const side of [-1,1]){
   const arm=group(body,side*.69,1.14,.005);
   const upper=O(arm,gel,side*.14,-.09,.025,.49,.54,.50);upper.rotation.z=side*.38;
   const hand=group(arm,side*.33,-.31,.065);
   O(hand,gel,0,0,0,.67,.63,.61);
   for(let j=0;j<3;j++){
     const finger=O(hand,j===1?light:gel,-side*(.19-.19*j),.025,.25,.26,.33,.29);finger.rotation.z=side*(j-1)*.16;
     if(j===1)O(hand,'#edffda',0,.13,.38,.16,.07,.035,true);
   }
   O(hand,gel,-side*.25,-.12,.20,.29,.40,.29).rotation.z=-side*.27;
   O(hand,'#edffda',side*.06,.235,.16,.24,.075,.13,true);
   arms.push(arm);
   const leg=group(shell,side*.42,.41,.01);
   O(leg,gel,0,-.10,.02,.39,.36,.42);
   O(leg,evolved?'#e9db55':'#9ae635',side*.055,-.20,.17,.69,.33,.76);
   O(leg,'#efffdc',side*.08,-.105,.37,.25,.088,.22,true);
   legs.push(leg);
   // Hidden giant jelly shoulders and heavy fists, naturally completing a wider silhouette.
   const pad=group(arm,side*.1,-.15,-.02);
   O(pad,gel,side*.14,-.04,0,.68,.74,.66);O(pad,light,side*.17,.16,.23,.26,.18,.09);
   massPads.push(pad);pad.visible=false;
   // Fluid trailing streamers are visible only in velocity mode.
   const tail=group(body,side*.37,.62,-.46);
   tube(tail,teal,[[0,0,0],[side*.15,.09,-.23],[side*.26,.10,-.63],[side*.33,.22,-.98]],.09);
   O(tail,light,side*.34,.22,-1.0,.17,.15,.25);
   tails.push(tail);tail.visible=false;
   // In split mode, two smaller linked lobes run beside the central nucleus.
   // They are visual organs of Blob, not extra players or independently targetable clones.
   const mini=group(shell,side*.82,.10,0);
   const sub=O(mini,gel,0,.45,0,.78,1.07,.75);sub.rotation.z=side*.12;
   O(mini,light,-side*.20,.70,.23,.18,.25,.075);
   O(mini,ink,-.14,.58,.325,.24,.19,.095);O(mini,ink,.14,.58,.325,.24,.19,.095);
   O(mini,ivory,-.14,.58,.38,.18,.13,.055);O(mini,ivory,.14,.58,.38,.18,.13,.055);
   O(mini,'#12382d',-.12,.57,.416,.065,.10,.027,true);O(mini,'#12382d',.16,.57,.416,.065,.10,.027,true);
   O(mini,edge,0,.13,.05,.68,.20,.78);
   O(mini,core,0,.34,.055,.24,.24,.21,true);
   tube(mini,gel,[[0,.91,0],[side*.04,1.06,0],[side*.13,1.09,.04]],.06);
   O(mini,gel,side*.46,.45,0,.28,.37,.26);
   satellites.push(mini);mini.visible=false;
 }
 if(evolved){
   // Primordial gelatin: amber vein branches and tiny glowing spheres, never armor.
   for(const side of [-1,1]){
    tube(body,core,[[side*.48,1.10,.44],[side*.33,1.02,.53],[side*.26,.87,.66]],.032);
    O(body,'#fff2a5',side*.48,1.11,.445,.095,.095,.075,true);
    const flare=O(body,teal,side*.65,1.55,-.10,.29,.49,.38);flare.rotation.z=side*.29;
    // Evolved shape has molten-gel horns and broad amber droplets, not a recolor.
    const crest=group(body,side*.39,1.92,-.13);
    const hornCurve=new T.CatmullRomCurve3([[0,0,0],[side*.14,.25,0],[side*.34,.44,.02],[side*.44,.69,.065],[side*.38,.83,.075]].map(v=>new T.Vector3(...v)));
    const hornGeo=new T.TubeGeometry(hornCurve,28,.16,10,false),hp=hornGeo.attributes.position,hv=new T.Vector3();
    for(let i=0;i<hp.count;i++){const t=Math.floor(i/11)/28,c=hornCurve.getPointAt(t);hv.set(hp.getX(i),hp.getY(i),hp.getZ(i)).sub(c).multiplyScalar(1.28*Math.pow(1-t,.63)+.025).add(c);hp.setXYZ(i,hv.x,hv.y,hv.z);}
    hornGeo.computeVertexNormals();const horn=new T.Mesh(hornGeo,materials.blobEvoHorn??=new T.MeshStandardMaterial({color:'#f3a93e',roughness:.25,emissive:'#7b2f09',emissiveIntensity:.38}));horn.userData.owned88=true;crest.add(horn);
    // Glowing inner amber lobe, integrated into the translucent spike's base.
    O(crest,'#fff16b',side*.116,.19,.115,.16,.29,.085,true).rotation.z=-side*.42;
    const arm=arms[side>0?1:0];
    for(let j=0;j<3;j++){const q=O(arm,j===1?core:teal,side*(.17+j*.06),-.06+j*.12,-.11,.22,.32,.26,j===1);q.rotation.z=-side*.48;}
    const leg=legs[side>0?1:0];
    O(leg,'#e3ab33',side*.18,-.035,.31,.27,.20,.22,true);
    const drip=group(body,side*.63,.63,-.14);
    tube(drip,gel,[[0,.14,0],[side*.11,0,0],[side*.12,-.23,.02]],.11);
    O(drip,core,side*.12,-.23,.02,.13,.18,.12,true);
    const vein=group(body,side*.11,.68,.62);
    tube(vein,core,[[0,0,0],[side*.15,-.14,.015],[side*.28,-.10,.015],[side*.40,-.24,-.035]],.029);
    O(vein,'#fff8bd',side*.40,-.24,-.035,.10,.10,.09,true);
   }
 }
 gun.visible=false;
 const pose=(t,p={})=>{
   const form=p.blobMorph?.form??-1,moving=!!p.walk||!!p.preview800,fast=form===1,giant=form===0,split=form===2;
   const pace=moving?(fast?13:giant?5:8):2.7,hop=Math.sin(t*pace),pulse=Math.sin(t*pace*.52);
   shell.scale.set(giant?1.38:fast?.83:split?.79:1,giant?1.29:fast?1.08:split?.84:1,giant?1.29:fast?.84:split?.80:1);
   const strike=p.casting>0?Math.sin(Math.PI*Math.min(1,p.casting/.48)):0;
   body.position.y=(moving?(fast?.09:giant?.045:.07):.027)*Math.abs(hop);
   body.scale.set(1+.035*pulse+.06*strike,1-.035*pulse-.035*strike,1+.035*pulse);
   body.rotation.z=fast?.065*hop:moving?.035*hop:0;
   body.rotation.x=fast&&moving?.19:0;head.rotation.x=-.045*strike;
   arms.forEach((arm,i)=>{arm.rotation.x=moving?.47*Math.sin(t*pace+i*Math.PI):.08*pulse;arm.rotation.x-=strike*.85;arm.rotation.z=(i?1:-1)*(giant?.11:.24);});
   legs.forEach((leg,i)=>leg.rotation.x=(moving?(fast?.68:giant?.33:.50):.025)*Math.sin(t*pace+i*Math.PI));
   massPads.forEach(v=>v.visible=giant);
   tails.forEach((q,i)=>{q.visible=fast;q.rotation.y=.18*Math.sin(t*9+i);q.rotation.x=.14*Math.cos(t*7+i);});
   satellites.forEach((q,i)=>{q.visible=split;const side=i?1:-1;q.position.set(side*(1.35+.06*Math.sin(t*3+i)),.13+.12*Math.abs(Math.sin(t*pace+i)),.08*Math.cos(t*pace+i));q.rotation.z=side*.1*Math.sin(t*pace+i);q.scale.setScalar(.96+.04*Math.sin(t*5+i));});
   bubbles.forEach(({q,base,phase})=>q.position.y=base+.018*Math.sin(t*3+phase));nucleusGroup.position.y=.81+.025*Math.sin(t*2.8);
 };
 return {a,body,head,gun,legs,arms,blobRig:true,detailMotion800:pose,animate701:t=>pose(t,{preview800:true})};
}
