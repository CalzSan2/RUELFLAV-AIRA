'use strict';
// Angular geode creature: individual mineral faces have varied cool and warm
// crystal colours, polished edges, clear expression and a hollow light heart.
function prismaCrystal(g,x,y,z,w,h,d,variant=0){
 const key='prismaFacets918',geo=geometries[key]??=(()=>{
   const a=[];const sides=6,top=[0,.63,0],bottom=[0,-.63,0];
   for(let i=0;i<sides;i++){
    const t=i*Math.PI*2/sides+Math.PI/6,n=(i+1)*Math.PI*2/sides+Math.PI/6;
    const l=[Math.cos(t)*.53,-.30,Math.sin(t)*.53],r=[Math.cos(n)*.53,-.30,Math.sin(n)*.53],u=[Math.cos(t)*.53,.29,Math.sin(t)*.53],v=[Math.cos(n)*.53,.29,Math.sin(n)*.53];
    a.push(...top,...v,...u,...u,...r,...l,...u,...v,...r,...bottom,...l,...r);
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeVertexNormals();
   for(let i=0;i<sides;i++)for(let j=0;j<4;j++)g.addGroup(i*12+j*3,3,(i*3+j)%6);return g;
 })();
 const palettes=[['#79e9f0','#3caed7','#2371b3','#9b8ce7','#b8f9ef','#5e9fdf'],['#f3c9ff','#a08adf','#596ecb','#79e5ef','#ffdd8a','#ec93cf'],['#5cf5df','#2faba8','#157f98','#8fdfd9','#b6ffcd','#54b5ca'],['#ffce7e','#e58f6c','#ac5797','#f6acda','#fff0be','#d182b3']];
 const palette=palettes[variant%palettes.length],mats=palette.map(c=>materials['cromaFacet'+c]??=new T.MeshStandardMaterial({color:c,roughness:.27,metalness:.12}));
 const o=new T.Mesh(geo,mats);o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o;
}
function prismaShotModel(parent,color='#e3fbff',kind='seed'){
 const a=group(parent),cr=prismaCrystal(a,0,0,0,kind==='seed'?.36:.21,kind==='seed'?.53:.31,kind==='seed'?.40:.24,kind==='seed'?0:kind==='pulse'?3:1);
 cr.rotation.x=Math.PI/2;shape(a,'gem','#f9ffff',0,0,.10,.21,.21,.31,true);
 const trail=group(a,0,0,-.24),core=shape(trail,'box',color,0,0,-.30,.10,.10,.67,true);shape(trail,'box','#ffffff',0,0,-.06,.053,.052,.40,true);
 for(let i=0;i<3;i++){const t=i*2*Math.PI/3;shape(trail,'gem',color,Math.cos(t)*.09,Math.sin(t)*.09,-.35-i*.12,.09,.09,.18,true)}
 a.userData.prismaShotAnimate=t=>{cr.rotation.z=t*8;trail.scale.z=.9+.12*Math.sin(t*10);core.scale.x=.10+.025*Math.sin(t*13)};
 return a;
}
// Actual path render follows the engine's clipped world-space segments.
// Thin dotted telegraph first, then a bold hand-drawn-looking ribbon of light.
function prismaCastModel(parent,q){
 const a=group(parent),segments=[],facets=[],palette=['#ffc667','#7df3ff','#ff91d9','#a7afff','#b9ff8c'];
 const crystal=group(a,q.x,0,q.z),pulse=q.mode==='pulse',linked=q.mode==='linked';
 const gem=prismaCrystal(crystal,0,.68,0,linked?.78:.43,linked?.96:.61,linked?.78:.43,linked?1:0);
 const socket=shape(crystal,'gem','#fff5d5',0,.26,0,.29,.30,.29,true);
 const halo=ring(crystal,linked?.68:.44,linked?'#faabff':'#77f6f3',.85,.05);
 if(pulse)gem.visible=false;
 const flash=group(crystal);
 for(let i=0;i<7;i++){
  const ang=i*Math.PI*2/7,v=shape(flash,'gem',palette[i%5],0,.35,0,.10,.15,.10,true);
  facets.push({v,ang,i});
 }
 const veilMat=c=>materials['prismaLight919'+c]??=new T.MeshBasicMaterial({color:c,transparent:true,opacity:.25,depthWrite:false});
 for(const seg of q.segments){
  const dx=seg.tx-seg.x,dz=seg.tz-seg.z,len=Math.hypot(dx,dz);if(len<.03)continue;
  const g=group(a,(seg.x+seg.tx)/2,.03,(seg.z+seg.tz)/2);g.rotation.y=-Math.atan2(dz,dx);
  const pre=group(g),fire=group(g);
  const ribbon=shape(pre,'box',seg.color,0,.01,0,len,.014,seg.r*2,true);ribbon.material=veilMat(seg.color);
  // Dashes and pointed chevrons explicitly warn where the flash will hurt.
  const count=Math.max(2,Math.min(9,Math.ceil(len/.55)));
  for(let j=0;j<count;j++){const x=-len/2+(j+.5)*len/count;shape(pre,'box',seg.color,x,.028,0,Math.min(.15,len/count*.68),.026,.036,true);}
  const end=shape(pre,'gem',seg.color,len*.5,.055,0,.10,.13,.10,true);
  const outer=shape(fire,'box',seg.color,0,.12,0,len,.20,seg.r*2,true);outer.material=veilMat(seg.color);
  const lower=shape(fire,'box',seg.color,0,.075,0,len,.055,seg.r*1.7,true);
  const main=shape(fire,'box',seg.color,0,.32,0,len,.15,.15,true);
  const center=shape(fire,'box','#fffdf2',0,.32,.005,len,.074,.079,true);
  const top=shape(fire,'box','#ffffff',0,.40,0,len,.027,.06,true);
  // Hand-cut glints and small rainbow fragments follow the actual beam.
  const glints=[];for(let i=0;i<Math.min(6,Math.ceil(len));i++){
   const x=-len*.43+i*len/Math.max(1,Math.min(6,Math.ceil(len)));const v=shape(fire,'gem',i%2?seg.color:'#fffcdf',x,.43+(i%2)*.075,(i%2?-.10:.10),.07,.18,.07,true);
   glints.push({v,x,i});
  }
  segments.push({g,pre,fire,outer,lower,main,center,top,glints,len,seg});
 }
 a.userData.prismaCastAnimate=(t,clock=q.start,state=q)=>{
  const start=state.start,end=state.fireAt,now=Number.isFinite(clock)?clock:start,k=Math.max(0,Math.min(1,(now-start)/Math.max(.01,end-start))),f=Math.max(0,Math.min(1,(now-end)/Math.max(.01,state.until-end))),firing=!!state.fired||now>=end,
    spring=firing?Math.max(.16,1-f):(.18+.82*Math.sin(k*Math.PI*.5));
  gem.scale.setScalar((linked?.78:.43)*Math.max(.08,spring));gem.scale.y=(linked?.96:.61)*Math.max(.08,spring);gem.position.y=.24+.48*Math.sin(Math.PI*.5*k);gem.rotation.y=t*2.2;
  crystal.position.y=.05+.05*Math.sin(t*12);socket.scale.setScalar(.29*(.85+.15*Math.sin(t*9)));
  halo.scale.setScalar(firing?1+.5*f:1+.12*Math.sin(t*12));flash.visible=firing;
  for(const {v,ang,i} of facets){const rad=.21+(linked?1.05:.62)*f;v.position.set(Math.cos(ang)*rad,.25+Math.sin(f*Math.PI)*(.75+i*.035),Math.sin(ang)*rad);v.scale.setScalar(Math.max(.015,.12*(1-f)));v.rotation.z=t*5+i;}
  for(const g of segments){g.pre.visible=!firing;g.fire.visible=firing;g.pre.scale.y=.65+.35*k;
   if(firing){const width=Math.max(.08,Math.sin(Math.PI*Math.min(.5,.14+f*.8))*(1-f*.82));g.fire.scale.set(1,Math.max(.14,1-f*.83),width);for(const {v,x,i} of g.glints){v.position.x=x+.09*Math.sin(t*10+i);v.rotation.y=t*7+i;}}
  }
 };
 a.userData.prismaCastAnimate(q.start,q.start,q);return a;
}
function prismaZoneModel(parent,color='#8bf6ff'){
 const a=group(parent),core=group(a),rim=group(a),evo=color.toLowerCase()==='#f4bcff';
 // A readable perimeter with no false attack paths. Exact beam telegraphs are
 // rendered separately from the native game state by prismaCastModel().
 ring(a,.98,color,.62,.018);ring(a,.94,'#ffe2a7',.32,.010);ring(a,.22,color,.56,.024);
 const pedestal=shape(core,'cyl','#354c78',0,.09,0,.22,.14,.22);
 const outer=prismaCrystal(core,0,.78,0,.23,1.36,.23,evo?1:0),inner=shape(core,'gem','#fff4ca',0,.79,0,.10,.65,.10,true),crown=group(core,0,1.50,0);
 const petals=[];
 for(let i=0;i<6;i++){const t=i*Math.PI/3,rad=.14,v=prismaCrystal(crown,Math.cos(t)*rad,.03,Math.sin(t)*rad,.043,.34,.043,i%4);v.rotation.z=.35*Math.cos(t);v.rotation.x=-.35*Math.sin(t);petals.push({v,t});}
 for(let i=0;i<12;i++){const t=i*Math.PI/6,d=i%3?.011:.022,v=shape(rim,'gem',i%2?color:'#ffd99c',Math.cos(t)*.97,.055,Math.sin(t)*.97,d,.10,d,true);v.rotation.y=t;}
 const glyph=group(a);
 for(let i=0;i<3;i++){const t=i*Math.PI*2/3,sh=shape(glyph,'box',[color,'#ffcf71','#ecafff'][i],Math.cos(t)*.11,.065,Math.sin(t)*.11,.17,.025,.012,true);sh.rotation.y=-t;}
 a.userData.prismaZoneAnimate=(t,angle=0,pulse=0)=>{
  outer.rotation.y=t*.8;inner.rotation.y=-t*1.4;core.position.y=.05+.07*Math.sin(t*3);glyph.rotation.y=-angle;rim.rotation.y=t*.09;crown.rotation.y=-t*.37;
  for(const {v,t:a} of petals)v.position.y=.03+.08*Math.sin(t*3+a);
  inner.scale.y=.62+.10*Math.sin(Number.isFinite(pulse)?pulse*6:t*4);
 };
 return a;
}
// The illustrated Croma is a faceted armoured cartoon hero, not a loose
// geode. Cache triangular colour geometry so the same portrait face and
// silhouette remain legible both in the lobby and in low-quality arena view.
function cromaArmor920(parent,x,y,z,w,h,d,variant=0){
 const palettes=[
  ['#244bb5','#3178d8','#23cddd','#79f8ef','#9556df','#be7df6','#4161c5'],
  ['#167da8','#20c9d5','#76f5e9','#3189cb','#b9fffa','#4c70df','#3274ae'],
  ['#783ace','#bd70f4','#6747c9','#eb94ec','#416bdd','#e0a8ff','#925bdf'],
  ['#ffdf50','#ff9b30','#f66d55','#ee4ab8','#fff2a0','#fbb53a','#e68b38']
 ];
 const key='cromaArmor920:'+variant;
 const geo=geometries[key]??=(()=>{
  const g=new T.IcosahedronGeometry(.5,1),pos=g.attributes.position,colors=new Float32Array(pos.count*3),color=new T.Color(),p=palettes[variant%4];
  for(let i=0;i<pos.count;i+=3){
   const cx=(pos.getX(i)+pos.getX(i+1)+pos.getX(i+2))/3,cy=(pos.getY(i)+pos.getY(i+1)+pos.getY(i+2))/3,cz=(pos.getZ(i)+pos.getZ(i+1)+pos.getZ(i+2))/3;
   const index=variant===0?(cy>.13?(cx>0?2:4)+(i%2):cy<-.14?i%2:cx<-.10?0:cx>.10?2:1):Math.abs(Math.floor(cx*11+cy*17+cz*23)+i/3)%p.length;
   color.set(p[index%p.length]);for(let j=0;j<3;j++){colors[(i+j)*3]=color.r;colors[(i+j)*3+1]=color.g;colors[(i+j)*3+2]=color.b;}
  }g.setAttribute('color',new T.BufferAttribute(colors,3));return g;
 })();
 const mat=materials['cromaArmor920mat']??=new T.MeshStandardMaterial({color:'#ffffff',vertexColors:true,flatShading:true,roughness:.36,metalness:.06});
 const mesh=new T.Mesh(geo,mat);mesh.position.set(x,y,z);mesh.scale.set(w,h,d);parent.add(mesh);return mesh;
}
function prismaRig(parent,skin=0,evolved=false){
 const a=group(parent),body=group(a),head=group(body,0,1.69,0),gun=group(body),arms=[],legs=[],float=[];
 const navy='#202f69',dark='#182044',ink='#0a1537',cyan='#54ede2',blue='#3266c9',violet='#9155ea',gold='#ffce3d',pink='#fa77ad',milk='#fffaff';
 const O=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'orb',c,x,y,z,w,h,d,flat);
 const D=(g,c,x,y,z,w,h,d)=>shape(g,'gem',c,x,y,z,w,h,d);
 const C=(g,x,y,z,w,h,d,v=0)=>prismaCrystal(g,x,y,z,w,h,d,v);
 const F=(g,x,y,z,w,h,d,v=0)=>cromaArmor920(g,x,y,z,w,h,d,v);
 const disk=(g,c,x,y,z,w,h,d)=>{const o=shape(g,'cyl',c,x,y,z,w,d,h);o.rotation.x=Math.PI/2;return o};
 function floating(g,x,y,z,w,h,d,v=0,rot=0){const o=C(g,x,y,z,w,h,d,v);o.rotation.z=rot;float.push({o,x,y,z,rot,phase:float.length*.74});return o;}
 // Original art: dark navy body with polished cyan/lilac armour plates.
 O(body,dark,0,.98,0,1.04,1.1,.76);O(body,navy,0,1.01,.20,.93,.95,.63);
 F(body,0,1.34,-.05,.98,.31,.68,0);
 for(const side of [-1,1]){
   F(body,side*.39,.70,.06,.49,.40,.53,side===-1?2:1).rotation.z=side*.28;
   const back=F(body,side*.43,1.25,-.30,.37,.75,.48,side===-1?2:1);back.rotation.z=-side*.49;
 }
 // Round navy medallion and the illustration's yellow/magenta faceted jewel.
 const heart=group(body,0,1.01,.48);
 disk(heart,ink,0,0,0,.69,.69,.15);disk(heart,'#4c57a1',0,0,.095,.61,.61,.11);disk(heart,'#e5dbfb',0,0,.157,.51,.51,.06);disk(heart,'#f7b839',0,0,.195,.44,.44,.055);
 const gem=F(heart,0,0,.24,.43,.44,.18,3);
 if(evolved){const halo=disk(heart,'#ffd46c',0,0,-.045,.79,.79,.07);for(let j=0;j<6;j++){const t=j*Math.PI/3;D(heart,j%2?'#f285ff':'#84f8f3',Math.cos(t)*.40,Math.sin(t)*.40,.12,.095,.15,.08);}}
 // Broad helmet with a faceted azure under-shell and lilac top; the dark
 // mask is intentionally broad and round, just as in the user's portrait.
 F(head,0,.105,-.035,1.64,1.46,1.19,0);
 O(head,ink,0,-.005,.42,1.34,1.01,.46);O(head,navy,0,-.005,.52,1.24,.91,.41);
 // Front visor: alternating triangular planes framing the eyebrows.
 const visorGeo=geometries.cromaVisor920??=(()=>{
   const pts=[[-.65,.37,.56],[-.32,.60,.57],[0,.64,.61],[.32,.60,.57],[.65,.37,.56],[.45,.22,.65],[0,.33,.72],[-.45,.22,.65],[0,.48,.74]];
   const faces=[[0,1,7],[1,8,7],[1,2,8],[2,3,8],[3,5,8],[3,4,5],[5,6,8],[6,7,8]],colors=['#3b6bcd','#8a55db','#b97df3','#46e5eb','#167cba','#4ce6e2','#256ac6','#50e6df'];
   const verts=[],cols=[],c=new T.Color();for(let i=0;i<faces.length;i++){c.set(colors[i]);for(const j of faces[i]){verts.push(...pts[j]);cols.push(c.r,c.g,c.b);}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.computeVertexNormals();return g;
 })();
 const visorMat=materials.cromaVisorMat920??=new T.MeshStandardMaterial({vertexColors:true,color:'#ffffff',side:T.DoubleSide,roughness:.45});
 head.add(new T.Mesh(visorGeo,visorMat));
 const eyes=[];
 for(const side of [-1,1]){
   // Huge white eyes and bright violet irises: never replace these with
   // tiny gem pupils. The smile/nose remain centered in the navy face.
   const eye=group(head,side*.295,.105,.695);eye.rotation.z=side*.12;
   O(eye,ink,0,0,-.012,.56,.60,.11);O(eye,milk,0,.006,.055,.455,.505,.09);
   O(eye,'#6d2ac8',side*.026,-.02,.114,.285,.363,.066);O(eye,'#a06afa',side*.028,-.015,.151,.218,.302,.039);
   O(eye,ink,side*.034,.015,.175,.142,.231,.037);
   O(eye,'#ffffff',side*.034-.046,.105,.198,.116,.13,.025,true);O(eye,'#eadcff',side*.06+.036,-.064,.195,.042,.043,.02,true);
   eyes.push(eye);
   // Crystal cheek studs and asymmetric warm/cool crown edges.
   const cheek=F(head,side*.60,-.15,.40,.43,.40,.37,side===-1?1:2);cheek.rotation.z=side*.25;
   D(head,side===-1?'#5af0df':'#ffe070',side*.63,-.12,.62,.19,.25,.13);
   const ear=C(head,side*.72,.36,-.06,.38,.69,.43,side===-1?2:1);ear.rotation.z=-side*.64;
   const upper=C(head,side*.40,.62,-.13,.33,.57,.35,side===-1?1:3);upper.rotation.z=-side*.37;
 }
 O(head,'#fff8f1',.025,-.112,.749,.15,.055,.036,true);
 const smileGeo=geometries.cromaHappySmile920??=(()=>{const f=new T.Shape();f.moveTo(-.195,.070);f.quadraticCurveTo(0,.035,.195,.070);f.quadraticCurveTo(.16,-.165,0,-.17);f.quadraticCurveTo(-.16,-.165,-.195,.070);return new T.ShapeGeometry(f,12);})();
 const smile=new T.Mesh(smileGeo,materials.cromaHappySmileMat920??=new T.MeshBasicMaterial({color:ink,side:T.DoubleSide}));smile.position.set(0,-.25,.712);head.add(smile);
 O(head,'#eb4d99',0,-.348,.723,.225,.115,.028,true);O(head,'#ff9ac0',0,-.331,.741,.155,.042,.012,true);
 // Signature five crystal crown spikes, brightest central mint facet.
 C(head,0,.81,-.09,.46,.68,.45,2).rotation.z=.04;
 D(head,'#93fff1',0,.97,.17,.19,.26,.11);
 // Crystal gauntlets and visible navy mitten fingers: one closed fist,
 // one raised open palm with the tiny rainbow prism from the illustration.
 const palmCrystals=[],palmRings=[];
 for(const side of [-1,1]){
   const arm=group(body,side*.65,1.29,.015);
   F(arm,0,-.04,0,.53,.48,.53,side===1?1:2);
   O(arm,navy,side*.08,-.24,.01,.37,.47,.35);
   const cuff=F(arm,side*.11,-.42,.07,.58,.54,.53,side===1?1:2);cuff.rotation.z=-side*.18;
   const hand=group(arm,side*.12,-.55,.235);
   if(side===-1){
     O(hand,dark,0,.005,.015,.52,.43,.43);for(let j=0;j<3;j++)O(hand,navy,(j-1)*.13,.04,.18,.17,.21,.19);
     O(hand,blue,.22,-.065,.12,.19,.23,.17);
   }else{
     O(hand,dark,0,.04,.07,.48,.36,.38);
     for(let j=0;j<3;j++){const digit=O(hand,navy,(j-1)*.145,.16,.18,.145,.34,.15);digit.rotation.x=-.30;digit.rotation.z=(j-1)*-.14;}
     O(hand,navy,-.235,.05,.19,.18,.29,.18).rotation.z=-.48;
     const shard=group(hand,0,.52,.16);const c=F(shard,0,0,0,.27,.34,.24,3);palmCrystals.push(shard);
     for(let j=0;j<(evolved?3:2);j++){
       const r=.25+j*.043,key='cromaPalmOrbit920:'+j,geo=geometries[key]??=new T.TorusGeometry(r,.022,6,18),color=[cyan,pink,gold][j],mat=materials['cromaPalmOrbitMat920'+color]??=new T.MeshBasicMaterial({color});
       const m=new T.Mesh(geo,mat);m.rotation.set(1.13+j*.33,.28+j*.35,.4+j*.62);m.position.set(0,.49,.16);hand.add(m);palmRings.push({m,j});
     }
   }
   arms.push(arm);
   const leg=group(a,side*.29,.48,0);O(leg,navy,0,-.055,0,.38,.43,.40);F(leg,0,-.23,.08,.51,.44,.64,side===1?1:2);O(leg,ink,0,-.34,.16,.49,.18,.63);legs.push(leg);
 }
 // True evolved silhouette: constellation crest, twin faceted crystal wings,
 // the same Croma face, same magical palm and larger golden heart.
 const wings=[];
 if(evolved){
   C(head,0,1.14,-.14,.36,.62,.34,3);D(head,'#ffed9d',0,1.46,-.06,.19,.27,.18);
   for(const side of [-1,1]){
     floating(head,side*.69,.79,-.19,.22,.49,.23,side===1?3:1,-side*.27);
     const wing=group(body,side*.46,1.19,-.42);wings.push(wing);
     for(let j=0;j<3;j++){const shard=C(wing,side*(.38+j*.23),.25+j*.12,-j*.07,.36,1.02-j*.08,.38,j%2?3:1);shard.rotation.z=-side*(.52+j*.22);}
     floating(wing,side*.98,.55,-.10,.16,.30,.18,2,-side*.20);
   }
   for(let j=0;j<5;j++){const t=j*Math.PI*2/5;floating(body,Math.cos(t)*.85,1.13+Math.sin(t)*.68,-.55,.14,.21,.17,j%4,t);}
 }
 const pose=(t,p={})=>{
   const moving=p.walk||p.preview800,beat=t*(moving?8.5:2.3),cast=p.casting>0?.72*Math.sin(Math.PI*Math.min(1,p.casting/.52)):0;
   body.position.y=(moving?.042:.022)*Math.sin(beat);head.rotation.y=.042*Math.sin(t*1.25);head.rotation.z=.023*Math.sin(t*2);
   arms.forEach((arm,i)=>{arm.rotation.x=Math.sin(beat+i*Math.PI)*(moving?.38:.034)-(i?(.34+cast):cast*.55);arm.rotation.z=(i?1:-1)*.13;});
   legs.forEach((l,i)=>l.rotation.x=Math.sin(beat+i*Math.PI)*(moving?.44:.02));
   gem.rotation.z=.10*Math.sin(t*.9);eyes.forEach(o=>o.scale.y=Math.sin(t*1.4)>.995?.16:1);
   palmCrystals.forEach(cr=>{cr.rotation.y=t*2.4;cr.position.y=.52+.075*Math.sin(t*3.2)+(cast*.12);});
   for(const {m,j} of palmRings)m.rotation.z=t*(j%2?-1.7:1.9)+j*.7;
   float.forEach(({o,x,y,z,rot,phase})=>{o.position.set(x+.025*Math.sin(t*2+phase),y+.05*Math.sin(t*2.5+phase),z+.025*Math.cos(t*2.2+phase));o.rotation.z=rot+.09*Math.sin(t*1.8+phase)});
   wings.forEach((w,i)=>w.rotation.y=(i?1:-1)*(.10+.07*Math.sin(t*2.2)));
 };
 pose(0,{});
 return {a,body,head,gun,arms,legs,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),prismaRig:true};
}
