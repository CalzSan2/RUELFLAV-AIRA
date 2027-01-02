'use strict';
// Reusable mesh helpers: transparent amber tape over an opaque cardboard core.
function lacreBand(g,r,t,x,y,z,color,opacity=1){
 const key='lacreTorus'+r+':'+t,geo=geometries[key]??=new T.TorusGeometry(r,t,16,64);
 const mat=materials['lacreBand'+color+opacity]??=new T.MeshStandardMaterial({color,roughness:.33,metalness:.12,transparent:opacity<1,opacity,depthWrite:opacity===1});
 const o=new T.Mesh(geo,mat);o.position.set(x,y,z);g.add(o);return o;
}
// Animated, broad cartoon tape (no projectile). The tip flaps as the
// ribbon extends, then rolls back; a floor sticker visibly anchors the leash.
function lacreStripModel(parent,z){
 const a=group(parent),c=z.color||'#ffc15d',kind=z.kind||'trap',links=[],stripes=[];
 const width=z.width||.30;
 const mat=materials['lacreField919'+c]??=new T.MeshStandardMaterial({color:c,roughness:.43,side:T.DoubleSide,transparent:true,opacity:.86,depthWrite:false});
 const geo=geometries.lacreFloor??=new T.PlaneGeometry(1,1);
 for(let i=0;i<12;i++){
  const link=new T.Mesh(geo,mat);link.rotation.x=-Math.PI/2;a.add(link);links.push(link);
  const mark=shape(a,'box','#fff4c4',0,0,0,.07,.025,.14,true);mark.rotation.y=.4;stripes.push(mark);
 }
 const tip=group(a),tipLip=shape(tip,'box','#fff0a9',0,0,0,.15,.055,width*2.16,true);
 const coil=lacreBand(tip,.18,.06,0,.11,0,c,.94);coil.rotation.y=Math.PI/2;
 const sticker=group(a);
 if(kind==='tether'){
  const pad=shape(sticker,'cyl',c,0,.04,0,.7,.035,.7,true);
  lacreBand(sticker,.28,.043,0,.075,0,'#fff3c5').rotation.x=Math.PI/2;
  for(let i=0;i<4;i++){let m=shape(sticker,'box','#fff0af',Math.cos(i*Math.PI/2)*.23,.10,Math.sin(i*Math.PI/2)*.23,.14,.035,.12,true);m.rotation.y=i*Math.PI/2;}
  const circle=ring(sticker,z.radius||1.4,c,.55,.075);circle.position.y=.044;
 }else sticker.visible=false;
 const animate=(v,t=0)=>{
  const len=Math.hypot(v.ex-v.x,v.ez-v.z),progress=kind==='trap'?(v.progress??1):1,shown=len*progress;
  a.position.set(v.x,kind==='lash'?.85:.065,v.z);a.rotation.y=-Math.atan2(v.ez-v.z,v.ex-v.x);
  const n=links.length,dy=kind==='lash'?.13:kind==='tether'?.055:0;
  for(let i=0;i<n;i++){
   const l=links[i],stripe=stripes[i],u=(i+.5)/n,xx=shown*u;
   const y=dy*Math.sin(u*Math.PI*3+t*14),zz=kind==='lash'?.10*Math.sin(u*Math.PI*5-t*14):0;
   l.position.set(xx,y,zz);l.scale.set(Math.max(.001,shown/n*1.09),width*2,1);
   l.rotation.x=-Math.PI/2+(kind==='lash'?.35*Math.sin(t*11+u*5):0);
   stripe.position.set(xx,y+.025,zz);stripe.scale.set(.055,.018,width*1.3);stripe.visible=shown>.18&&i%2===0;
  }
  tip.position.set(shown,kind==='lash'?dy*Math.sin(Math.PI*3+t*14):.07,0);tip.visible=kind==='lash'||(kind==='trap'&&progress<.999);
  tip.rotation.z=kind==='lash'?.23*Math.sin(t*16):0;sticker.visible=kind==='tether';
 };
 a.userData.lacreStripAnimate=animate;animate(z,0);return a;
}
function lacreShotModel(parent,color='#ffc15d'){
 const a=group(parent);
 const loop=lacreBand(a,.25,.067,0,0,0,color,.87);loop.rotation.x=Math.PI/2;
 shape(a,'box',color,0,.01,-.28,.39,.035,.45);
 shape(a,'box','#fff5bb',0,.031,-.41,.36,.018,.06,true);
 return a;
}
function lacreRig(parent,skin=0,evolved=false){
 const a=group(parent),body=group(a),head=group(body,0,1.48,0),gun=group(body),arms=[],legs=[];
 const ink='#092f39',dark='#114852',teal=evolved?'#098d93':'#137f8b',bright=evolved?'#66fff0':'#29bfc7',rim=evolved?'#e9c457':'#f8a822',gold=evolved?'#f8d44c':'#ffbf28',amber=evolved?'#ffc938':'#f69a10',shade=evolved?'#b88b20':'#cf790b',cream='#ffedc5',leather='#82431e';
 const O=(p,c,x,y,z,w,h,d,lit=false)=>shape(p,'orb',c,x,y,z,w,h,d,lit);
 const B=(p,c,x,y,z,w,h,d)=>{const m=shape(p,'box',c,x,y,z,w,h,d);if(typeof round61==='function')m.geometry=round61();return m;};
 const cyl=(p,c,x,y,z,d,len)=>{const m=shape(p,'cyl',c,x,y,z,d,len,d);m.rotation.x=Math.PI/2;return m;};
 function lathe(p,key,points,c,metal=.07){
   const geo=geometries['lacre920'+key]??=new T.LatheGeometry(points.map(q=>new T.Vector2(...q)),48);
   const mat=materials['lacre920lathe'+c]??=new T.MeshStandardMaterial({color:c,roughness:.32,metalness:metal,side:T.DoubleSide});
   const m=new T.Mesh(geo,mat);m.rotation.x=Math.PI/2;m.userData.outline711=true;p.add(m);return m;
 }
 // A deep, solid roll of layered golden adhesive tape, not a wheel of
 // doughnuts. Front annulus and back shell leave a genuine inner opening.
 lathe(head,'roll',[[.49,-.49],[.71,-.49],[.78,-.43],[.82,-.31],[.82,.17],[.80,.29],[.74,.36],[.55,.36],[.49,.29],[.47,.18],[.47,-.37],[.49,-.49]],amber);
 lathe(head,'front',[[.49,.29],[.54,.37],[.69,.41],[.77,.38],[.80,.31],[.77,.28],[.68,.32],[.54,.33],[.49,.29]],gold);
 lathe(head,'inner',[[.455,-.38],[.485,-.38],[.49,.29],[.54,.36],[.50,.40],[.45,.35],[.43,.26],[.43,-.30],[.455,-.38]],cream);
 // Crisp concentric tape edges and laminated stripes along the broad sides.
 for(let j=0;j<5;j++){
   lacreBand(head,.817,.012,0,0,-.35+j*.12,j%2?'#ffc748':'#ee8c12');
 }
 lacreBand(head,.747,.025,0,0,.375,'#ffe166');
 lacreBand(head,.535,.023,0,0,.382,'#fff5d2');
 lacreBand(head,.449,.026,0,0,.322,'#653a23');
 // Glossy arcs accent the amber tape wound around the cardboard spool.
 const shine=lathe(head,'shineEdge',[[.80,-.39],[.824,-.38],[.824,-.35],[.80,-.34]],'#ffe179');shine.rotation.z=.01;
 for(let i=0;i<3;i++){
   const h=O(head,'#fff1ba',-.51+i*.055,.54+i*.055,.355,.055,.28,.025,true);h.rotation.z=-.73;
 }
 // Rear tab sticking above and to the left, just like the illustrated roll.
 const tab=group(head,-.21,.33,-.37);tab.rotation.z=.48;
 lathe(tab,'backFlap',[[.58,-.04],[.73,-.04],[.74,.045],[.60,.045],[.58,-.04]],gold);
 const back=cyl(tab,rim,0,0,-.04,1.40,.10);back.position.y=.04;
 // Teal, recessed animated cartoon face with large expressive black eyes.
 O(head,dark,0,0,.195,.90,.92,.30);
 O(head,teal,0,.005,.282,.84,.86,.24);
 O(head,bright,0,.10,.332,.76,.62,.085);
 for(const side of [-1,1]){
   const eye=group(head,side*.18,.12,.397);eye.rotation.z=-side*.20;
   O(eye,ink,0,0,0,.245,.34,.08);
   O(eye,'#eaffff',-.035,.075,.044,.105,.130,.032,true);
   O(eye,'#54bfc8',.055,-.085,.044,.05,.045,.015,true);
   const brow=O(head,ink,side*.19,.30,.414,.21,.056,.055);brow.rotation.z=side*.30;
   O(head,cream,side*.31,-.08,.384,.145,.083,.035);
 }
 const smileGeo=geometries.lacre920smile??=(()=>{const path=new T.Shape();path.moveTo(-.139,.035);path.quadraticCurveTo(0,-.015,.142,.06);path.quadraticCurveTo(.10,-.17,.009,-.166);path.quadraticCurveTo(-.091,-.162,-.139,.035);return new T.ShapeGeometry(path);})();
 const smile=new T.Mesh(smileGeo,materials.lacre920mouth??=new T.MeshBasicMaterial({color:ink,side:T.DoubleSide}));smile.position.set(0,-.135,.424);head.add(smile);
 O(head,'#fa755c',.019,-.245,.44,.111,.071,.022);
 // Rounded dark teal jumpsuit, contrasting cyan seams, warm brown leather belt.
 O(body,dark,0,.70,0,.98,.79,.67);
 O(body,teal,0,.76,.18,.82,.66,.45);
 B(body,cream,0,1.05,.26,.44,.10,.16);
 B(body,ink,0,.51,.31,.93,.22,.18);
 B(body,leather,0,.52,.39,.81,.19,.12);
 B(body,'#a8672e',0,.52,.46,.37,.26,.12);
 B(body,cream,0,.52,.53,.29,.19,.07);
 B(body,'#bd6b20',0,.52,.57,.13,.078,.04);
 const pouch=B(body,leather,-.42,.50,.40,.28,.33,.20);pouch.rotation.z=-.23;
 B(body,'#c87a32',-.43,.57,.53,.25,.12,.09);O(body,gold,-.44,.56,.59,.10,.10,.04,true);
 // Chunky shoulder plates and rounded cream three-finger gloves.
 function glove(g,side){
   O(g,ink,0,0,0,.43,.38,.42);O(g,cream,0,.012,.06,.39,.35,.35);
   for(let j=-1;j<=1;j++)O(g,cream,j*.095,-.04,.19,.14,.20,.18);
   const thumb=O(g,'#f6d8a1',side*.17,.075,.13,.17,.22,.19);thumb.rotation.z=side*-.55;
 }
 for(const side of [-1,1]){
   const arm=group(body,side*.49,.89,0);arms.push(arm);
   O(arm,ink,0,0,0,.46,.39,.44);
   O(arm,teal,0,.025,.03,.40,.34,.39);
   O(arm,bright,side*.075,.07,.20,.20,.10,.05);
   const fore=group(arm,side*.20,-.16,.04);
   O(fore,dark,0,-.07,0,.33,.38,.35);
   O(fore,teal,side*.05,-.09,.10,.29,.31,.27);
   lacreBand(fore,.16,.045,side*.08,-.22,.075,teal).rotation.x=Math.PI/2;
   const hand=group(fore,side*.08,-.26,.10);glove(hand,side);
   const leg=group(a,side*.29,.41,0);legs.push(leg);
   O(leg,dark,0,-.10,0,.40,.44,.38);
   O(leg,teal,0,-.22,.10,.49,.36,.58);
   O(leg,ink,0,-.31,.12,.52,.18,.60);
   O(leg,cream,0,-.22,.34,.43,.23,.27);
   B(leg,'#e2c28c',0,-.31,.32,.40,.08,.25);
 }
 // The signature wide tape curves across the torso up to the raised fist.
 // Sculpted, rolled end with bright edges and stripes instead of a gun.
 function ribbon(p,points,width,c,opacity=.98){
   const curve=new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q))),verts=[],idx=[],n=22;
   for(let i=0;i<=n;i++){
     const u=i/n,v=curve.getPoint(u),d=curve.getTangent(u),perp=new T.Vector3(-d.y,d.x,0).normalize().multiplyScalar(width/2);
     for(const sign of [-1,1])verts.push(v.x+perp.x*sign,v.y+perp.y*sign,v.z);
     if(i<n){const j=i*2;idx.push(j,j+2,j+1,j+1,j+2,j+3);}
   }
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals();
   const mat=materials['lacre920ribbon'+c]??=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.19,side:T.DoubleSide,transparent:opacity<1,opacity,metalness:.09,roughness:.27,depthWrite:opacity===1});
   const m=new T.Mesh(geo,mat);m.userData.owned88=true;p.add(m);return {m,curve};
 }
 const tape=group(gun);
 const path=[[-.42,.56,.61],[-.12,.73,.72],[.32,.79,.76],[.65,.89,.79],[.79,1.12,.73],[.89,1.28,.68],[1.03,1.27,.66]];
 const r=ribbon(tape,path,.25,gold);
 for(let j=1;j<7;j++){
   const u=j/8,v=r.curve.getPoint(u),d=r.curve.getTangent(u);
   const m=B(tape,'#ffeab1',v.x,v.y,v.z+.012,.048,.23,.017);m.rotation.z=Math.atan2(d.y,d.x);
 }
 const curl=ribbon(tape,[[.87,1.27,.68],[.93,1.43,.67],[1.09,1.49,.62],[1.19,1.37,.60]],.23,gold); 
 B(tape,cream,1.19,1.37,.61,.035,.23,.035).rotation.z=.6;
 // Evolution adds unmistakable industrial reinforcement while retaining the
 // original gold spool, teal face, belt, fists and ribbon silhouette.
 if(evolved){
   for(let i=0;i<8;i++){const angle=i*Math.PI/4,br=B(head,'#ffe78a',Math.cos(angle)*.74,Math.sin(angle)*.74,.37,.17,.21,.16);br.rotation.z=angle-Math.PI/2;}
   lacreBand(head,.84,.045,0,0,-.36,'#73ffe4');
   for(const side of [-1,1]){
     const shoulder=B(body,'#1b8c92',side*.54,.92,.10,.38,.32,.45);shoulder.rotation.z=-side*.18;
     B(body,'#f7cc56',side*.57,.95,.35,.29,.16,.10);
     lacreBand(body,.26,.082,side*.44,.84,-.37,'#efbc39');
     const wing=group(body,side*.47,.83,-.38);
     ribbon(wing,[[0,0,0],[side*.5,.24,-.05],[side*.85,.16,-.10],[side*1.03,-.13,-.08]],.23,'#68f5d6');
   }
   const crest=B(head,'#f7cf55',0,.79,.16,.38,.14,.25);
   for(let i=-1;i<=1;i++)shape(head,'cone','#fff1b0',i*.11,.88,.16,.11,.20,.13);
   B(body,'#ffe68a',0,.86,.40,.25,.23,.10);
   O(body,'#85fff0',0,.86,.47,.15,.15,.07,true);
 }
 const pose=(t,p={})=>{
   const walk=p.walk||p.preview800,beat=t*(walk?9:2.3);
   body.position.y=(walk?.065:.02)*Math.abs(Math.sin(beat));
   head.rotation.z=.032*Math.sin(t*2.5);
   legs.forEach((l,i)=>l.rotation.x=Math.sin(beat+i*Math.PI)*(walk?.36:.025));
   // One arm is held up in the signature tape-grasping pose.
   arms[0].rotation.x=-.13+Math.sin(beat)*(walk?.31:.035);
   arms[0].rotation.z=-.15;
   arms[1].rotation.x=-.78+(p.casting?-.20:0)+Math.sin(beat)*.045;
   arms[1].rotation.z=1.18+.045*Math.sin(t*3);
   tape.rotation.z=.014*Math.sin(t*3);tape.rotation.x=p.casting?-.12:0;
 };
 pose(0,{});
 return {a,body,head,gun,arms,legs,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),lacreRig:true};
}
