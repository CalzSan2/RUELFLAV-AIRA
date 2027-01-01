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
function prismaZoneModel(parent,color='#8bf6ff'){
 const a=group(parent),core=group(a),rim=group(a),rays=group(a),evo=color.toLowerCase()==='#f4bcff';
 // radius uses a unit-sized floor marker; central crystal scales inversely in
 // x/z when the renderer scales group by radius, preserving a slender beacon.
 ring(a,.98,color,.68,.025);ring(a,.94,'#ffe2a7',.42,.013);ring(a,.32,color,.40,.020);
 const crystal=prismaCrystal(core,0,.64,0,.15,1.05,.15,evo?1:0);
 const inner=shape(core,'gem','#fff4ca',0,.61,0,.075,.54,.075,true);
 for(let i=0;i<3;i++){const t=i*Math.PI*2/3,q=shape(rays,'box',[color,'#ffcf71','#ecafff'][i],Math.cos(t)*.59,.045,Math.sin(t)*.59,.68,.025,.020,true);q.rotation.y=-t;}
 for(let i=0;i<12;i++){const t=i*Math.PI/6,d=i%3?.012:.024,p=shape(rim,'gem',i%2?color:'#ffd99c',Math.cos(t)*.97,.05,Math.sin(t)*.97,d,.11,d,true);p.rotation.y=t;}
 a.userData.prismaZoneAnimate=(t,angle=0,pulse=0)=>{
  crystal.rotation.y=t*.7;inner.rotation.y=-t*1.2;core.position.y=.05+.08*Math.sin(t*3);rays.rotation.y=-angle;rim.rotation.y=t*.11;
  rays.scale.setScalar(.92+.08*Math.sin(t*4));if(Number.isFinite(pulse))inner.scale.y=.54+.08*Math.sin(pulse);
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
