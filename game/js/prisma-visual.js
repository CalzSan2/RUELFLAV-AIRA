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
function prismaRig(parent,skin=0,evolved=false){
 const a=group(parent),body=group(a),head=group(body,0,1.70,0),gun=group(body),arms=[],legs=[],float=[];
 const navy='#293b69',dark='#26304c',pearl='#c9fcf7',ink='#152b4a',gold='#ffcc79',pink='#f5a9df';
 const O=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'orb',c,x,y,z,w,h,d,flat);
 const C=(g,x,y,z,w,h,d,v=0)=>prismaCrystal(g,x,y,z,w,h,d,v);
 const floating=(g,x,y,z,w,h,d,v=0,rot=0)=>{const o=C(g,x,y,z,w,h,d,v);o.rotation.z=rot;float.push({o,x,y,z,rot,phase:float.length*.74});return o};
 // Geode shell with exposed gold heart held by dark mineral bands.
 const shell=C(body,0,1.02,0,1.18,1.02,.85,evolved?1:0);shell.rotation.y=.16;
 const heart=group(body,0,1.03,.47);O(heart,dark,0,0,-.04,.65,.67,.25);O(heart,gold,0,0,.035,.51,.51,.16,true);
 const gem=C(heart,0,0,.09,.37,.47,.29,3);gem.rotation.y=.32;
 for(const side of [-1,1]){
  const shoulder=C(body,side*.48,1.25,-.025,.50,.67,.48,evolved?1:2);shoulder.rotation.z=-side*.53;
  const base=C(body,side*.37,.62,.04,.45,.40,.48,0);base.rotation.z=side*.65;
  // Side clusters resemble crystal spines on a small living gemstone.
  const spine=C(body,side*.51,1.43,-.22,.29,.61,.31,side===1?3:1);spine.rotation.z=-side*.55;
 }
 // Broad single geode head and sapphire cheek planes rather than a humanoid
 // helmet; the eyes remain round and highly readable in the actual game.
 const face=C(head,0,.08,-.02,1.38,1.15,1.04,evolved?1:0);face.rotation.y=0;
 const mask=O(head,'#254b80',0,.02,.39,.99,.62,.40);mask.scale.set(.99,.62,.40);
 const smile=O(head,ink,0,-.20,.59,.31,.15,.11);O(head,'#d9faff',0,-.175,.636,.20,.047,.03,true);O(head,'#e883b6',0,-.244,.635,.11,.037,.025,true);
 const eyes=[];
 for(const side of [-1,1]){
  const eye=group(head,side*.26,.065,.57);O(eye,ink,0,0,0,.37,.36,.17);O(eye,'#f5ffff',0,.004,.085,.29,.285,.08,true);O(eye,side===-1?'#2398c5':'#8664c9',side*.025,-.015,.128,.158,.19,.05,true);O(eye,ink,side*.025,-.015,.158,.081,.12,.03,true);O(eye,'#fffdf4',side*.025-.031,.04,.175,.067,.065,.021,true);eyes.push(eye);
  const brow=C(head,side*.28,.325,.46,.30,.14,.15,0);brow.rotation.z=-side*.19;
  const cheek=C(head,side*.49,-.105,.42,.29,.25,.31,side===-1?2:3);cheek.rotation.z=side*.42;
  const ear=C(head,side*.57,.30,-.03,.34,.61,.40,side===-1?2:1);ear.rotation.z=-side*.54;
 }
 const crown=C(head,0,.61,-.10,.39,.72,.37,evolved?3:2);crown.rotation.z=.12;
 C(head,-.27,.49,-.18,.27,.55,.25,1).rotation.z=.35;C(head,.29,.51,-.15,.27,.57,.25,3).rotation.z=-.37;
 for(const side of [-1,1]){
  const arm=group(body,side*.66,1.26,.02);C(arm,0,-.14,0,.31,.43,.35,0);C(arm,side*.10,-.43,.04,.46,.49,.43,side===1?1:2);
  O(arm,dark,side*.075,-.53,.057,.37,.23,.37);for(let j=0;j<3;j++)C(arm,side*.075+(j-1)*.12,-.58,.21,.13,.22,.16,j===1?3:0);
  arms.push(arm);
  const leg=group(a,side*.28,.47,0);C(leg,0,-.10,0,.40,.40,.41,0);O(leg,dark,0,-.28,.105,.46,.34,.69);C(leg,0,-.29,.23,.45,.27,.58,side===1?1:2);legs.push(leg);
 }
 // Evolution: taller star-like diadem, twin wide crystal wings and suspended
 // facets forming a radiant halo. Character face and original core preserved.
 const wings=[];
 if(evolved){
  for(const side of [-1,1]){
   const wing=group(body,side*.54,1.19,-.34);wings.push(wing);
   for(let j=0;j<4;j++){const o=C(wing,side*(.24+j*.20),.31+j*.08,-j*.06,.32,.94-j*.025,.36,j%2?1:3);o.rotation.z=-side*(.56+j*.17);}
   for(let j=0;j<3;j++)floating(wing,side*(.54+j*.20),.91+j*.09,-.18-j*.06,.18,.38,.22,j%2?3:2,-side*.35);
   floating(head,side*.51,.82,-.13,.23,.62,.24,side===1?1:3,side*.35);
  }
  floating(head,0,1.03,-.16,.31,.58,.31,3,.0);
  for(let i=0;i<7;i++){const t=i*Math.PI*2/7;floating(body,Math.cos(t)*.78,1.04+Math.sin(t)*.77,-.57,.17,.21,.18,i%4,t);}
 }
 const pose=(t,p={})=>{
  const moving=p.walk||p.preview800,beat=t*(moving?8:2.4),cast=p.casting>0?.55*Math.sin(Math.PI*Math.min(1,p.casting/.52)):0;
  body.position.y=.032*Math.sin(beat);head.rotation.y=.06*Math.sin(t*1.25);head.rotation.z=.025*Math.sin(t*2);
  arms.forEach((l,i)=>{l.rotation.x=Math.sin(beat+i*Math.PI)*(moving?.44:.03)-cast;l.rotation.z=(i?1:-1)*.10});
  legs.forEach((l,i)=>l.rotation.x=Math.sin(beat+i*Math.PI)*(moving?.47:.02));
  gem.rotation.y=t*.9;eyes.forEach(o=>o.scale.y=Math.sin(t*1.4)>.993?.16:1);
  float.forEach(({o,x,y,z,rot,phase})=>{o.position.set(x+.025*Math.sin(t*2+phase),y+.05*Math.sin(t*2.5+phase),z+.025*Math.cos(t*2.2+phase));o.rotation.z=rot+.09*Math.sin(t*1.8+phase)});
  wings.forEach((w,i)=>w.rotation.y=(i?1:-1)*(.10+.07*Math.sin(t*2.2)));
 };
 return {a,body,head,gun,arms,legs,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),prismaRig:true};
}
