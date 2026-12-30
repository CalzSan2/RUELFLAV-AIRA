'use strict';
// AIRA 8.0.3 • Protein. Five native jar costumes, never a generic cuboid.
// Every embellishment is attached to the original round jar, rotating lid,
// existing hand/boot articulation or existing dosing spoon.
const skin803Protein=(()=>{
 const tau=2*Math.PI,ink='#211a30',cream='#fff2d9',gold='#f9c35d',cache=new Map();
 const sides=[-1,1];
 const get=(k,fn)=>{if(!cache.has(k))cache.set(k,fn());return cache.get(k);};
 const mesh=(p,key,fn,c,x=0,y=0,z=0,w=1,h=1,d=1,glow=false)=>{const o=shape(p,'orb',c,x,y,z,w,h,d,glow);o.geometry=get(key,fn);o.userData.protein803Part=true;return o;};
 const O=(p,c,x,y,z,w,h=w,d=w,glow=false)=>mesh(p,'smooth',()=>new T.SphereGeometry(.5,24,16),c,x,y,z,w,h,d,glow);
 const J=(p,c,x,y,z,w,h=w,d=w,glow=false)=>{const m=shape(p,'gem',c,x,y,z,w,h,d,glow);m.userData.protein803Part=true;return m;};
 const B=(p,c,x,y,z,w,h,d,glow=false)=>mesh(p,'round',()=>round61(),c,x,y,z,w,h,d,glow);
 function line(p,c,key,pts,r=.025,glow=false){return mesh(p,'tube/'+key,()=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),Math.max(12,pts.length*3),r,8,false),c,0,0,0,1,1,1,glow);}
 // Rounded cap profiles are true 360° sculpted surfaces, not boxes or flat
 // discs stacked above another head. Y is actual native lid-relative height.
 function cap(p,c,key,rows,flute=0){
  return mesh(p,'cap/'+key,()=>{const N=48,v=[],ix=[];
   for(const [y,rx,rz,offset=0] of rows)for(let i=0;i<=N;i++){const t=i*tau/N,k=1+flute*Math.cos(t*6+y*17);v.push(Math.sin(t)*rx*k,y,Math.cos(t)*rz*k+offset);}
   for(let j=0;j<rows.length-1;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+N+1;ix.push(a,a+1,b,a+1,b+1,b);}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g;
  },c);
 }
 function sector(p,c,key,a0,a1,ylo,yhi,rx,rz,thick=.035){
  return mesh(p,'sector/'+key,()=>{const N=24,v=[],ix=[];
   for(let layer=0;layer<2;layer++)for(let row=0;row<2;row++)for(let i=0;i<=N;i++){const t=a0+(a1-a0)*i/N;const k=layer?-thick:0;v.push(Math.sin(t)*(rx+k),row?yhi:ylo,Math.cos(t)*(rz+k));}
   const stride=N+1,block=2*stride;
   for(let j=0;j<N;j++){let a=j,b=a+stride;ix.push(a,a+1,b,b,a+1,b+1,a+block,b+block,a+1+block,a+1+block,b+block,b+1+block);for(let q of [0,stride]){let n=q+j;ix.push(n,n+block,n+1,n+1,n+block,n+1+block);}}
   for(const j of [0,N])ix.push(j,j+block,j+stride,j+stride,j+block,j+stride+block);
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g;
  },c);
 }
 function ellipse(p,c,key,rx,ry,z,r=.023,glow=false){return line(p,c,key,Array.from({length:33},(_,i)=>{const t=i*tau/32;return [Math.cos(t)*rx,Math.sin(t)*ry,z];}),r,glow);}
 function plate(p,c,key,pts,x=0,y=0,z=0,depth=.025,glow=false){return mesh(p,'plate/'+key,()=>{const q=new T.Shape(pts.map(pt=>new T.Vector2(...pt)));const g=new T.ExtrudeGeometry(q,{depth,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,steps:1,curveSegments:8});g.translate(0,0,-depth/2);return g;},c,x,y,z,1,1,1,glow);}
 function decal(p,name,t,y,rx=.731,rz=.666){const g=group(p,Math.sin(t)*rx,y,Math.cos(t)*rz);g.rotation.y=t;g.name='protein803/'+name;return g;}
 function curveBand(p,c,key,y,rx,rz,r=.025,glow=false){return line(p,c,key,Array.from({length:49},(_,i)=>{let t=i*tau/48;return [Math.sin(t)*rx,y,Math.cos(t)*rz];}),r,glow);}
 function star(p,c,key,x,y,z,r=.12,glow=false){return plate(p,c,'star/'+key,Array.from({length:10},(_,i)=>{const t=i*Math.PI/5+Math.PI/2,k=i%2?.43:1;return [Math.cos(t)*r*k,Math.sin(t)*r*k]}),x,y,z,.025,glow);}
 const fruitMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.64});
 function batchFruit(q){
  const parts=q.children.filter(n=>n.isMesh&&n.userData.protein803Part);
  let geometry=cache.get('berry-merged');
  if(!geometry){
   const pos=[],norm=[],color=[],index=[],v=new T.Vector3(),n=new T.Vector3(),normalMatrix=new T.Matrix3();
   for(const o of parts){const a=o.geometry.attributes,base=pos.length/3,c=o.material.color;o.updateMatrix();normalMatrix.getNormalMatrix(o.matrix);
    for(let i=0;i<a.position.count;i++){v.fromBufferAttribute(a.position,i).applyMatrix4(o.matrix);n.fromBufferAttribute(a.normal,i).applyMatrix3(normalMatrix).normalize();pos.push(v.x,v.y,v.z);norm.push(n.x,n.y,n.z);color.push(c.r,c.g,c.b);}
    if(o.geometry.index)for(const i of o.geometry.index.array)index.push(base+i);else for(let i=0;i<a.position.count;i++)index.push(base+i);
   }
   geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));geometry.setAttribute('normal',new T.Float32BufferAttribute(norm,3));geometry.setAttribute('color',new T.Float32BufferAttribute(color,3));geometry.setIndex(index);geometry.computeBoundingBox();geometry.computeBoundingSphere();cache.set('berry-merged',geometry);
  }
  for(const o of parts)q.remove(o);const m=new T.Mesh(geometry,fruitMat);m.name='protein803/raspberry sculpt';q.add(m);
 }
 function raspberry(p,x,y,z,s,key){
  // Plump actual berries, seed highlights and leaves attached to topping.
  const q=group(p,x,y,z);q.scale.setScalar(s);O(q,'#b31751',0,0,0,.27,.28,.28);
  for(let j=0;j<3;j++)for(let i=0;i<5;i++){const a=i*tau/5+j*.66,r=.084*(1-.16*Math.abs(j-1));O(q,i%3===0?'#f7497a':'#db2059',Math.cos(a)*r,(j-1)*.073,Math.sin(a)*r,.11,.105,.115);}
  for(const d of sides){const leaf=O(q,'#56b96f',d*.057,.158,0,.15,.07,.12);leaf.rotation.z=-d*.60;}
  O(q,'#ffe5b0',-.027,.057,.123,.043,.055,.023);batchFruit(q);return q;
 }
 function framboesa(r,h,lid){
  const pink='#f1477b',berry='#ad1641';
  // Real fluted whipped cream on the native lid, never a pot placed on a head.
  curveBand(lid,pink,'berry-lid-seal',.935,.695,.665,.036);
  cap(lid,'#ffd0dc','berry-glaze',[[.937,.65,.62],[.997,.64,.61],[1.063,.57,.55],[1.075,.06,.06]],.025);
  cap(lid,'#fff0d4','berry-topping',[[.985,.48,.46],[1.045,.53,.51],[1.115,.45,.43],[1.20,.39,.36],[1.285,.30,.28],[1.37,.21,.19],[1.45,.11,.095],[1.49,.015,.015]],.08);
  raspberry(lid,-.34,1.145,.18,1.03,'left');raspberry(lid,.33,1.18,.19,.90,'right');
  const stem=O(lid,'#75be5e',-.08,1.42,-.09,.25,.08,.14);stem.rotation.z=.40;
  // Printed raspberry emblems on actual curved label: rear and side panels.
  for(const [i,t] of [.98,-.98,Math.PI].entries()){
   const q=decal(h,'berry-label'+i,t,-.55);O(q,berry,0,0,.006,.34,.30,.095);O(q,pink,0,.01,.056,.29,.26,.045);
   for(let j=0;j<6;j++){const a=j*tau/6;O(q,'#ffe0c2',Math.cos(a)*.085,Math.sin(a)*.085,.085,.045,.043,.025);}
   O(q,'#65c27a',.06,.162,.04,.15,.055,.048).rotation.z=.4;
  }
  raspberry(r.gun,.29,1.105,.08,.47,'scoop');
 }
 function weight(r,h,lid){
  const yellow='#ffcc62',bronze='#aa6330',dark='#402639';
  // Metal thread/lid remains integrated with the round jar. A raised low
  // weight grip sits on the actual cap, not a second housing or crown.
  curveBand(lid,bronze,'weight-top-seam',.918,.704,.671,.048);
  cap(lid,yellow,'weight-cap',[[.936,.671,.641],[.987,.677,.646],[1.062,.606,.586],[1.096,.37,.358],[1.108,.01,.01]]);
  curveBand(lid,'#fff0a7','weight-top-rim',1.055,.557,.537,.022);
  for(const s of sides){
   O(lid,bronze,s*.24,1.115,0,.19,.22,.35);O(lid,yellow,s*.31,1.15,0,.24,.25,.32);
   O(lid,'#ffe7a0',s*.365,1.15,.035,.105,.20,.25);
  }
  line(lid,dark,'weight-grip',[[-.20,1.16,0],[0,1.19,0],[.20,1.16,0]],.062);
  curveBand(h,bronze,'weight-belt-upper',-.34,.741,.668,.023);
  curveBand(h,yellow,'weight-belt-lower',-.79,.741,.668,.024);
  for(const [i,t] of [1.04,-1.04,Math.PI].entries()){
   const q=decal(h,'weight-label'+i,t,-.57);O(q,dark,0,0,.015,.47,.34,.065);O(q,bronze,0,0,.064,.39,.26,.064);
   line(q,yellow,'weight-handle'+i,[[-.15,0,.10],[0,0,.11],[.15,0,.10]],.035);
   for(const s of sides){O(q,yellow,s*.137,0,.124,.102,.235,.067);O(q,'#fff0ad',s*.175,0,.139,.055,.165,.025);}
  }
  // Existing scooper has the lifting-weight silhouette; a bonded metal rim.
  const q=group(r.gun,.29,.921,.08);ellipse(q,yellow,'weight-scoop-engraving',.19,.16,.217,.017);
 }
 function abyss(r,h,lid){
  const deep='#145275',sea='#49d9df',brass='#d79248';
  // Rounded pressure cap follows the original lid, side hose housing goes
  // to the rear rather than blocking Protein's face.
  curveBand(lid,brass,'abyss-seal',.935,.705,.672,.043);
  cap(lid,deep,'abyss-shell',[[.936,.66,.63],[1.023,.643,.616],[1.164,.529,.51],[1.275,.35,.335],[1.33,.08,.08],[1.34,.001,.001]]);
  for(const s of sides){
   const lamp=group(lid,s*.54,1.055,.285);lamp.rotation.y=s*.66;O(lamp,brass,0,0,.00,.28,.25,.25);O(lamp,'#15496c',0,0,.125,.21,.19,.09);O(lamp,'#63f7ec',0,0,.167,.158,.142,.044,true);
   line(lid,'#203b4b','abyss-hose-dark'+s,[[s*.52,1.10,-.30],[s*.70,.92,-.41],[s*.79,.76,-.40],[s*.72,.51,-.40],[s*.56,.36,-.56]],.066);
   line(lid,sea,'abyss-hose-stripe'+s,[[s*.53,1.11,-.34],[s*.71,.92,-.45],[s*.80,.76,-.44],[s*.73,.51,-.44],[s*.58,.36,-.60]],.020,true);
  }
  const gauge=group(lid,0,1.072,.598);O(gauge,brass,0,0,0,.42,.39,.125);O(gauge,'#253953',0,0,.074,.325,.30,.044);ellipse(gauge,sea,'abyss-gauge-track',.138,.12,.101,.013,true);
  line(gauge,cream,'abyss-gauge-needle',[[0,0,.111],[.04,.08,.115],[.071,.099,.115]],.016);O(gauge,sea,0,0,.124,.055,.055,.036,true);
  for(const [i,t] of [1.04,-1.04,Math.PI].entries()){
   const q=decal(h,'abyss-label'+i,t,-.55);O(q,brass,0,0,.016,.36,.31,.082);O(q,deep,0,0,.061,.29,.25,.052);
   for(let j=0;j<4;j++)O(q,sea,Math.sin(j*1.57)*.073,Math.cos(j*1.57)*.068,.093,.06,.06,.036,true);
   O(q,cream,0,0,.106,.055,.055,.028,true);
  }
 }
 function dj(r,h,lid){
  const purple='#402b78',lilac='#ab86fb',pink='#ff55ce',teal='#72f6ff';
  // Arched padded headphones genuinely wrap around cylindrical lid sides.
  // Both ears and band follow the lid's native spin/super animation.
  curveBand(lid,purple,'dj-lid-trim',.968,.674,.64,.034);
  const pts=Array.from({length:27},(_,i)=>{const t=i*Math.PI/26;return [Math.cos(t)*.77,.63+Math.sin(t)*.66,-.055];});
  line(lid,ink,'dj-headband',pts,.076);line(lid,lilac,'dj-headband-trim',pts.map(([x,y,z])=>[x,y+.027,z-.018]),.026);
  for(const s of sides){
   const q=group(lid,s*.748,.43,-.048);q.rotation.y=s*Math.PI/2;
   O(q,ink,0,0,-.012,.47,.67,.26);O(q,purple,0,0,.09,.40,.58,.17);
   ellipse(q,pink,'dj-luminous-cup'+s,.16,.235,.179,.025,true);
   O(q,teal,0,0,.197,.12,.17,.04,true);
  }
  const q=decal(h,'dj-back',Math.PI,-.55);O(q,purple,0,0,.016,.47,.38,.086);ellipse(q,pink,'dj-record-mark',.17,.14,.069,.017,true);
  O(q,ink,0,0,.080,.20,.18,.033);O(q,teal,0,0,.105,.055,.055,.025,true);
  const leds=[];
  for(const s of sides){const panel=decal(h,'dj-equalizer'+s,s*1.02,-.56);O(panel,ink,0,0,.015,.42,.28,.074);
   for(let i=-2;i<=2;i++){const bh=.11+.026*(2-Math.abs(i));const m=B(panel,i%2?teal:pink,i*.067,0,.064,.042,bh,.038,true);leds.push({m,h:bh,i});}
  }
  return (t,p)=>{for(const {m,h,i} of leds)m.scale.y=h*(.72+.28*Math.sin(t*8+i*1.1));};
 }
 function ronin(r,h,lid){
  const red='#bf3049',dark='#3c2038',trim='#f7cb70';
  // Kabuto armour genuinely wraps native lid, stays rounded and leaves
  // Protein's whole face visible instead of substituting an armored robot.
  curveBand(lid,red,'ronin-lid-rim',.94,.702,.669,.045);
  cap(lid,dark,'ronin-kabuto',[[.934,.66,.625],[1.037,.654,.623],[1.149,.584,.553],[1.255,.437,.42],[1.34,.26,.25],[1.38,.013,.013]]);
  for(let j=0;j<3;j++){
   const y=.82-j*.137,rx=.744+j*.026,rz=.695+j*.024;
   sector(lid,j%2?dark:red,'ronin-shikoro-'+j,.98,tau-.98,y-.078,y+.06,rx,rz,.040);
   line(lid,trim,'ronin-binding-'+j,Array.from({length:25},(_,i)=>{const t=.98+(tau-1.96)*i/24;return [Math.sin(t)*rx,y-.028,Math.cos(t)*rz];}),.013);
  }
  const crest=[[-.45,.07],[-.37,.31],[-.30,.39],[-.28,.18],[-.16,.07],[0,.04],[.16,.07],[.28,.18],[.30,.39],[.37,.31],[.45,.07],[.31,-.10],[0,-.18],[-.31,-.10]];
  plate(lid,trim,'ronin-crescent-crest',crest,0,1.045,.584,.065);
  J(lid,red,0,1.07,.646,.23,.23,.12);
  for(const s of sides){line(lid,red,'ronin-kabuto-ridge'+s,[[s*.48,1.05,.28],[s*.34,1.22,.30],[s*.13,1.33,.15]],.030);}
  for(const [i,t] of [1.03,-1.03,Math.PI].entries()){
   const q=decal(h,'ronin-label'+i,t,-.55);O(q,red,0,0,.012,.42,.31,.065);ellipse(q,trim,'ronin-mons-ring'+i,.155,.113,.064,.016);
   star(q,trim,'ronin-clan-mark'+i,0,0,.075,.10);
  }
  // Compact knots on the original sleeve joints; no new hands.
  for(let i=0;i<Math.min(2,r.arms?.length||0);i++){const q=group(r.arms[i],i?.16:-.16,-.128,.075);O(q,red,0,0,0,.35,.13,.33);O(q,trim,0,-.02,.158,.13,.085,.067);}
 }
 function apply(r,id,skin,matchStyle=false,evolved=false){
  if(Number(id)!==39||Number(skin)<1||Number(skin)>5||!r?.head||!r.body||!r.gun)return false;
  if(r.skin803Protein)return true;skin=Number(skin);
  // First child is the original lid whose motion is owned by trio702.
  // Keep its genuine base cap and retire only its baked old themed overlay.
  const h=r.head,lid=h.children[0];
  if(!lid?.isGroup||lid.children.length<2)return false;
  const baked=lid.children[1];if(baked.isMesh&&baked.material?.vertexColors)baked.visible=false;
  let motion=null;
  if(skin===1)framboesa(r,h,lid);else if(skin===2)weight(r,h,lid);else if(skin===3)abyss(r,h,lid);else if(skin===4)motion=dj(r,h,lid);else ronin(r,h,lid);
  const look=A.looks(39).find(x=>x.i===skin);
  r.skin803Protein={id:39,skin,name:look?.name};
  r.skin800={id:39,skin,tier:look?.tier,name:look?.name,theme:'protein-native803'};
  const previous=r.skinMotion800;r.skinMotion800=(t,p)=>{previous?.(t,p);motion?.(Number.isFinite(t)?t:0,p);};
  return true;
 }
 return {apply};
})();
