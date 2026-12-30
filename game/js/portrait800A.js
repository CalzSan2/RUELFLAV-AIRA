'use strict';
// AIRA 8 • Base characters 0–9, sculpted using their fixed portrait art.
// Only presentation nodes, original joints, abilities, IDs and authored custom skins are unchanged.
const portrait800A=(()=>{
 const DONE=new WeakSet(),G=new Map(),energyMats=new Map(),ink='#231a35',white='#fff5dc';
 const orb=(p,c,x,y,z,w,h=w,d=w,flat=false)=>shape(p,'orb',c,x,y,z,w,h,d,flat);
 const round=(p,c,x,y,z,w,h,d,flat=false)=>{const o=shape(p,'box',c,x,y,z,w,h,d,flat);o.geometry=round61();return o;};
 const cyl=(p,c,x,y,z,w,h,d=w,flat=false)=>shape(p,'cyl',c,x,y,z,w,h,d,flat);
 const gem=(p,c,x,y,z,w,h=w,d=w,flat=false)=>shape(p,'gem',c,x,y,z,w,h,d,flat);
 function tube(p,c,key,pts,r=.045,flat=false){let geo=G.get(key);if(!geo){geo=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),Math.max(10,pts.length*5),r,8,false);G.set(key,geo);}const o=shape(p,'box',c,0,0,0,1,1,1,flat);o.geometry=geo;return o;}
 function relief(p,c,key,draw,x=0,y=0,z=0,w=1,h=1,d=1,bevel=.027,flat=false){let geo=G.get(key);if(!geo){const q=new T.Shape();draw(q);geo=new T.ExtrudeGeometry(q,{depth:.065,bevelEnabled:true,bevelSize:bevel,bevelThickness:.018,bevelSegments:2,steps:1,curveSegments:13});G.set(key,geo);}const o=shape(p,'box',c,x,y,z,w,h,d,flat);o.geometry=geo;return o;}
 function ear(p,s,c,inner,x,y,z,w=.55,h=.76){const e=group(p,s*x,y,z);e.rotation.z=-s*.25;const draw=q=>{q.moveTo(-.27,-.32);q.quadraticCurveTo(-.30,.06,0,.48);q.quadraticCurveTo(.31,.04,.28,-.30);q.quadraticCurveTo(0,-.41,-.27,-.32)};relief(e,c,'ear800outer',draw,0,0,-.06,w/.55,h/.76,1.7,.045);relief(e,inner,'ear800inner',draw,0,.006,.07,w/.73,h/1.12,.6,.02);return e;}
 function core(p,c,w,h,d,cy=.08,z=.02){return orb(p,c,0,cy,z,w,h,d);}
 function eyes(p,opts={}){const {x=.27,y=.15,z=.56,w=.39,h=.47,iris='#4b93cb',brow=ink,ang=.16,look=.022,shadow='#40304b',flatSurface=false}=opts;for(const s of [-1,1]){
   const pad=flatSurface?group(p,s*x,y,z):seatEye800(p,s*x,y,z);pad.name='portrait800A:eye';
   const rim=orb(pad,shadow,0,0,-.005,w*1.08,h*1.06,.078);rim.rotation.z=s*ang;
   const scl=orb(pad,white,0,0,.023,w*.88,h*.88,.055);scl.rotation.z=s*ang;
   const cx=-s*look;orb(pad,iris,cx,-.015,.052,w*.53,h*.62,.027);orb(pad,ink,cx+s*.006,-.011,.067,w*.31,h*.44,.016);orb(pad,'#ffffff',cx-.048,.085,.080,w*.21,h*.20,.010,true);orb(pad,'#d8f7ff',cx+.04,-.077,.076,w*.09,h*.08,.008,true);
   const b=orb(pad,brow,0,h*.40,.077,w*1.03,.085,.045);b.rotation.z=s*ang*1.55;
  }}
 function smile(p,c,y,z,w=.30,h=.13){const key='smileA800/'+w+'/'+h;const draw=q=>{q.moveTo(-w/2,h*.2);q.quadraticCurveTo(0,-h*.15,w/2,h*.2);q.quadraticCurveTo(w*.37,-h*.73,0,-h*.76);q.quadraticCurveTo(-w*.37,-h*.73,-w/2,h*.2);};relief(p,c,key,draw,0,y,z,1,1,.48,.009);orb(p,'#fff6dc',0,y+.022,z+.043,w*.81,h*.31,.027);}
 function goggles(p,x,y,z,scale=1,amber=false){for(const s of [-1,1]){orb(p,ink,s*x,y,z,.51*scale,.44*scale,.19*scale);orb(p,'#ffc43d',s*x,y,z+.07,.47*scale,.41*scale,.15*scale);orb(p,amber?'#966021':'#126ba2',s*x,y,z+.15,.37*scale,.31*scale,.07*scale);orb(p,amber?'#d69a32':'#30cbe7',s*x,y+.025,z+.194,.32*scale,.25*scale,.044*scale);orb(p,amber?'#ffdda1':'#d4ffff',s*x-.06*scale,y+.095*scale,z+.220,.12*scale,.049*scale,.022*scale,true);}round(p,'#d59b31',0,y,z,.13*scale,.13*scale,.12*scale);}
 function clearHead(o,scale=1){const legacy=new T.Group();for(const child of [...o.head.children])legacy.add(child);o.portraitLegacyHead800A=legacy;const p=group(o.head);p.name='portrait800A:sculpt';o.head.scale.multiplyScalar(scale);return p;}
 function medallion(p,c,x,y,z,r=.19){orb(p,ink,x,y,z,r*2.18,r*2.18,.12);orb(p,'#ffbf38',x,y,z+.05,r*2,r*2,.09);orb(p,c,x,y,z+.10,r*1.48,r*1.48,.045,true);}
 function fox(o){const p=clearHead(o,1.12);core(p,'#ef742c',1.55,1.28,1.16,.12);for(const s of [-1,1]){ear(p,s,'#e97a30','#4c2633',.50,.66,-.05,.54,.84);orb(p,'#fff0cf',s*.36,-.14,.39,.61,.43,.38);for(let i=0;i<3;i++){const tuft=orb(p,'#f27930',s*(.61+i*.047),.03-i*.12,.16,.37,.20,.26);tuft.rotation.z=s*(.19+i*.16);}orb(p,'#fff2d7',s*.55,-.21,.34,.35,.22,.32);}
  eyes(p,{x:.285,y:.16,z:.53,w:.40,h:.48,iris:'#247ec0',brow:'#442532',ang:.24,shadow:'#5c342a'});orb(p,'#fff1d6',0,-.16,.49,.67,.38,.38);orb(p,'#201b2c',0,-.04,.70,.245,.16,.14);smile(p,'#4c2230',-.275,.666,.22,.12);goggles(p,.29,.56,.38,1.12);
  for(const s of [-1,1]){orb(p,ink,s*.67,.49,.035,.29,.30,.24);orb(p,'#d69b38',s*.72,.50,.12,.24,.25,.18);orb(p,'#239dcc',s*.74,.5,.226,.14,.15,.06,true);for(let i=0;i<3;i++){const wing=orb(p,'#ffbf3f',s*(.82+i*.08),.55+i*.10,.03,.27,.18,.16);wing.rotation.z=s*.5;}}
  // Flight jacket's crest and large cyan blaster retain original arm joint.
  medallion(o.body,'#2edfff',0,1.04,.49,.12);o.gun.scale.set(1.11,1.10,1.06);
 }
 function bita(o){const p=clearHead(o,1.08);round(p,ink,0,.12,-.03,1.50,1.18,1.12);round(p,'#2459a2',0,.15,.015,1.44,1.09,1.07);round(p,'#38c7da',0,.16,.49,1.32,.91,.25);round(p,ink,0,.16,.625,1.23,.81,.10);round(p,'#071d34',0,.16,.688,1.12,.71,.075);
  orb(p,'#c8951f',0,.57,-.035,1.40,.45,1.00);orb(p,'#ffd347',0,.64,.01,1.30,.43,.93);orb(p,'#fff28a',-.18,.76,.16,.59,.14,.37);
  for(const s of [-1,1]){const x=s*.255;round(p,'#25e5ff',x,.245,.75,.20,.30,.035,true);round(p,'#c9ffff',x-.035,.32,.777,.07,.07,.021,true);cyl(p,ink,s*.73,.16,-.02,.60,.18,.60).rotation.z=Math.PI/2;cyl(p,'#ffbf35',s*.82,.16,-.02,.52,.14,.52).rotation.z=Math.PI/2;cyl(p,'#236bb6',s*.90,.16,-.02,.41,.12,.41).rotation.z=Math.PI/2;cyl(p,'#21d9ff',s*.966,.16,-.02,.30,.06,.30,true).rotation.z=Math.PI/2;}
  tube(p,'#d6ffff','bitaSmileA',[[-.115,.01,.750],[0,-.042,.760],[.115,.01,.750]],.021,true);for(let i=0;i<3;i++)round(p,'#f4c62b',-.42+i*.11,-.26,.689,.065,.108,.035,true);
  cyl(p,ink,.39,.89,-.13,.106,.43,.106).rotation.z=-.11;orb(p,'#ef375e',.414,1.12,-.13,.29,.29,.29);orb(p,'#ffa1b2',.365,1.17,-.015,.10,.078,.032,true);o.gun.scale.setScalar(1.10);
 }
 function pipa(o){const p=clearHead(o,1.09);core(p,'#ef70b8',1.52,1.21,1.13,.08);for(const s of [-1,1]){const e=group(p,s*.43,.64,-.055);e.rotation.z=-s*.20;orb(e,'#b64489',0,.38,0,.47,1.29,.40);orb(e,'#f680c7',0,.42,.055,.44,1.25,.36);orb(e,'#ffe9cb',0,.48,.229,.26,.91,.074);orb(p,'#fff1dc',s*.34,-.16,.37,.63,.43,.38);for(let i=0;i<3;i++){const m=orb(p,i===2?'#ffe6dd':'#f282c1',s*(.56+i*.07),.01-i*.115,.22,.36,.19,.24);m.rotation.z=s*.26;}}
  eyes(p,{x:.29,y:.165,z:.55,w:.44,h:.54,iris:'#2ba36c',brow:'#493043',ang:.24,look:.016,shadow:'#70385e'});orb(p,'#fff1dc',0,-.17,.52,.57,.35,.36);orb(p,'#432436',0,-.048,.72,.22,.145,.127);smile(p,'#582640',-.26,.675,.20,.10);
  const berry=group(p,-.63,.58,.25);for(let i=0;i<3;i++){const o=orb(berry,'#5eb840',-.11+i*.11,.20+i%2*.075,0,.19,.32,.16);o.rotation.z=(i-1)*-.58;}orb(berry,'#e73350',-.06,.065,.12,.24,.23,.21);orb(berry,'#ff9a55',.15,.07,.18,.28,.28,.18);medallion(berry,'#19bfc5',.16,.07,.25,.105);medallion(o.body,'#23cae1',0,1.02,.49,.125);o.gun.scale.setScalar(1.10);
 }
 function brasa(o){const p=clearHead(o,1.13);core(p,'#ef3a34',1.51,1.22,1.15,.12);for(const s of [-1,1]){ear(p,s,'#ffc342','#74272f',.52,.63,-.04,.50,.79);for(let i=0;i<2;i++){const m=orb(p,'#e74136',s*(.61+i*.10),.02-i*.15,.19,.32,.18,.23);m.rotation.z=s*.37;}orb(p,'#fff1cb',s*.36,-.18,.39,.66,.43,.42);}
  eyes(p,{x:.30,y:.17,z:.54,w:.41,h:.48,iris:'#8b43b9',ang:.30,brow:'#331927',shadow:'#62232a'});orb(p,'#f84235',0,-.10,.53,1.02,.45,.61);orb(p,'#f76143',-.12,-.005,.80,.49,.15,.12);for(const s of [-1,1]){orb(p,'#351b29',s*.24,-.01,.795,.118,.095,.063);const fang=shape(p,'cone','#fff0c7',s*.29,-.38,.70,.155,.26,.16);fang.rotation.x=Math.PI;fang.rotation.z=s*.12;}
  medallion(p,'#ee482f',0,.53,.53,.145);medallion(o.body,'#ef4734',0,1.07,.47,.12);o.gun.scale.set(1.08,1.08,1.06);
 }
 function orbe(o){const p=clearHead(o,1.10);core(p,'#17132f',1.27,1.04,1.04,.05);for(const s of [-1,1]){const pad=seatEye800(p,s*.27,.10,.51);orb(pad,'#30214b',0,0,-.003,.37,.47,.075).rotation.z=s*.16;orb(pad,'#4ce3fb',0,0,.034,.235,.33,.035,true);orb(pad,'#e6ffff',-.058,.086,.060,.083,.098,.012,true);orb(pad,'#a955f2',0,.285,.018,.35,.081,.075).rotation.z=s*.21;}
  const h=group(p,0,.52,-.025);orb(h,'#21113f',0,0,0,1.86,.22,1.46);orb(h,'#9a4ce7',0,.077,0,1.78,.15,1.40);orb(h,'#552397',0,.19,-.02,1.17,.28,1.01);
  const draw=q=>{q.moveTo(-.56,.11);q.bezierCurveTo(-.42,.40,-.36,.74,-.14,.97);q.bezierCurveTo(.05,1.17,.38,1.22,.69,1.29);q.bezierCurveTo(.42,1.02,.20,.73,.25,.45);q.bezierCurveTo(.37,.20,.45,.14,.48,.11);q.closePath();};const cap=relief(h,'#6b2eb9','orbeCrookA',draw,0,.06,-.30,1.06,1.04,6.8,.06);cap.rotation.x=-.07;
  tube(h,'#ad6ded','orbeHatSeamA',[[-.44,.16,.24],[-.25,.51,.25],[-.07,.85,.22],[.28,1.06,.18],[.59,1.24,.12]],.038);
  const crescent=q=>{q.moveTo(.08,.20);q.bezierCurveTo(-.20,.28,-.28,-.14,-.05,-.21);q.bezierCurveTo(.10,-.28,.22,-.13,.19,-.02);q.bezierCurveTo(.08,-.12,-.06,-.04,-.06,.08);q.bezierCurveTo(-.06,.15,.005,.20,.08,.20);q.closePath();};relief(h,'#ffd34f','orbeGoldMoonA',crescent,-.42,.16,.58,.87,.87,.9,.02);gem(h,'#39d6f6',.26,.21,.57,.25,.37,.14,true);medallion(o.body,'#f2bc29',0,1.02,.5,.11);
 }
 function zenite(o){const p=clearHead(o,1.13);core(p,'#f0ad46',1.51,1.25,1.16,.11);for(const s of [-1,1]){orb(p,'#c7792b',s*.58,.50,-.04,.49,.52,.38);orb(p,'#f5ba51',s*.59,.52,.07,.39,.42,.30);orb(p,'#d88142',s*.59,.52,.24,.22,.25,.083);orb(p,'#ffe7aa',s*.29,-.14,.38,.62,.40,.40);for(let i=0;i<3;i++){orb(p,'#af6332',s*(.39+.064*i),-.13-.04*(i%2),.647-i*.021,.052,.052,.027);}}
  // Round forehead curls radiating down alongside the illustrated crown.
  for(let i=0;i<5;i++){const x=(i-2)*.24;const t=orb(p,i%2?'#e2942c':'#e8a33d',x,.55+.06*Math.cos(i-2),.26,.33,.34,.36);t.rotation.z=(i-2)*-.18;}
  eyes(p,{x:.28,y:.155,z:.54,w:.43,h:.50,iris:'#ad6c26',ang:.15,brow:'#643d2e',shadow:'#734a29'});orb(p,'#ffe6aa',0,-.18,.49,.54,.32,.34);orb(p,'#362138',0,-.062,.70,.22,.14,.115);smile(p,'#754028',-.26,.665,.21,.10);
  const crown=group(p,0,.72,-.03);const draw=q=>{q.moveTo(-.48,-.06);q.lineTo(-.49,.12);q.lineTo(-.31,.34);q.lineTo(-.17,.16);q.lineTo(0,.42);q.lineTo(.17,.17);q.lineTo(.32,.34);q.lineTo(.49,.10);q.lineTo(.48,-.06);q.closePath();};relief(crown,'#b47826','zenCrownA',draw,0,0,.10,1.10,1.10,1.1,.024);relief(crown,'#ffdf61','zenCrownTrimA',draw,0,.012,.18,.95,.95,.7,.020);
  const disk=group(o.gun,0,.06,.62);orb(disk,'#f8b62b',0,0,0,.70,.70,.09);orb(disk,'#fff0a1',0,0,.055,.32,.32,.055,true);for(let i=0;i<8;i++){const a=i*Math.PI/4;const ray=gem(disk,'#ffef9a',Math.sin(a)*.235,Math.cos(a)*.235,.047,.13,.23,.055,true);ray.rotation.z=-a;}
 }
 function pencil(o){const p=clearHead(o,1.07);const shaft=cyl(p,'#e9ab26',0,.22,0,1.22,1.49,1.22);shaft.geometry=G.get('pencilHexA')||new T.CylinderGeometry(.5,.5,1,6,1,false,Math.PI/6);G.set('pencilHexA',shaft.geometry);const top=shape(p,'cone','#f6d78e',0,1.22,0,1.23,.71,1.23);top.geometry=G.get('pencilTipA')||new T.CylinderGeometry(0,.5,1,6,1,false,Math.PI/6);G.set('pencilTipA',top.geometry);const tip=shape(p,'cone','#25253c',0,1.56,0,.42,.33,.42);tip.geometry=top.geometry;
  round(p,'#ffda42',0,.22,.475,.83,1.24,.105);for(const s of [-1,1]){round(p,'#b77a20',s*.44,.24,.43,.073,1.24,.085);round(p,'#ffe67b',s*.407,.24,.51,.056,1.24,.055);}
  cyl(p,'#b2c5db',0,-.45,0,1.24,.22,1.24);cyl(p,'#6084ad',0,-.47,0,1.27,.052,1.27);cyl(p,'#e84469',0,-.63,0,1.13,.23,1.13);eyes(p,{x:.225,y:.40,z:.53,w:.37,h:.53,iris:'#58ad49',ang:.22,brow:'#2c2637',shadow:'#a37029'});orb(p,'#db7e3d',0,.16,.57,.14,.10,.055);smile(p,'#58362d',.035,.551,.21,.105);o.gun.scale.setScalar(1.11);
 }
 function human(o,id){const jp=id===7,p=clearHead(o,1.30),tone=jp?'#b56b3c':'#c77a45',shade=jp?'#6c382e':'#855034',hair='#261c2b';core(p,tone,1.13,1.22,1.03,.035,.04);orb(p,tone,0,-.19,.11,1.0,.75,.85);for(const s of [-1,1]){orb(p,shade,s*.53,-.10,-.01,.26,.33,.24);orb(p,tone,s*.56,-.08,.04,.22,.29,.19);orb(p,'#da8e5d',s*.56,-.10,.15,.10,.15,.062);orb(p,tone,s*.34,-.10,.45,.34,.29,.16);if(jp)orb(p,'#f6bb42',s*.57,-.25,.10,.10,.105,.09);}
  eyes(p,{x:.23,y:.13,z:.51,w:.36,h:.42,iris:jp?'#82502e':'#a45b27',ang:.22,brow:hair,shadow:shade,look:.013});orb(p,tone,0,-.06,.58,.22,.25,.23);orb(p,shade,-.04,-.165,.67,.11,.06,.04);smile(p,'#54312c',-.265,.548,.28,.145);
  if(jp){orb(p,hair,0,.34,-.06,1.11,.69,.99);for(let i=0;i<23;i++){const t=i*2.39996,r=Math.sqrt((i+.3)/23),x=Math.sin(t)*.48*r,z=Math.cos(t)*.40*r-.045,y=.48+.13*(1-r);orb(p,i%4===0?'#382836':hair,x,y,z,.28,.25,.28);}
   for(const s of [-1,1]){const x=s*.23;const frame=group(p,x,.145,.662);tube(frame,'#312335','jpFrameA',[[-.19,.16,0],[.19,.16,0],[.22,.11,0],[.20,-.135,0],[.15,-.19,0],[-.14,-.19,0],[-.20,-.13,0],[-.22,.10,0],[-.19,.16,0]],.032);tube(p,'#392748','jpTempleA'+s,[[s*.43,.20,.66],[s*.55,.19,.46],[s*.57,.13,.14]],.027);}
   round(p,'#2b2330',0,.175,.702,.11,.055,.045);goggles(p,.24,.48,.46,.9,true);medallion(o.body,'#9747d6',0,1.31,.45,.092);
  }else{
   orb(p,hair,0,.36,-.02,1.10,.61,.94);const cap=group(p,0,.38,-.01);orb(cap,'#b8bacd',0,.07,-.06,1.24,.65,1.10);orb(cap,'#f5f4f3',0,.13,-.025,1.19,.64,1.05);tube(cap,'#a2adc3','ktrakCapSeamA',[[-.44,.05,.32],[-.23,.37,.26],[0,.45,-.025],[.24,.37,.26],[.44,.05,.32]],.022);
   const brim=orb(cap,'#e5e8ef',0,-.045,.47,1.23,.13,.77);brim.rotation.x=.07;
   tube(cap,'#223957','ktrakCapLogoA',[[-.10,.18,.52],[0,.32,.53],[.108,.18,.52]],.028);gem(cap,'#ec7a3f',0,.207,.55,.06,.07,.04,true);
   // The portrait holds a bright elemental orb, not a tiny diamond. Use the
   // original wrist's energy pivot, so attack/arm animation and forms stay aligned.
   if(o.energy?.parent){const pivot=o.energy.parent;o.energy.visible=false;const aura=group(pivot,0,0,0);const sphere=orb(aura,'#64e8ff',0,0,0,.27,.27,.27,true);const center=orb(aura,'#ebffff',-.035,.035,.068,.155,.155,.155,true);const loops=[];for(let i=0;i<2;i++){const k='ktrakOrbRingA';let geo=G.get(k);if(!geo){geo=new T.TorusGeometry(.18,.025,8,36);G.set(k,geo);}const ring=shape(aura,'box','#2abdf8',0,0,0,1,1,1,true);ring.geometry=geo;ring.rotation.x=.7+i*.72;ring.rotation.y=i*.86;loops.push(ring);}
    const old=o.detailMotion800;o.detailMotion800=(t,p)=>{old?.(t,p);const col=['#26dfff','#f3b251','#ff6233','#b6ffee'][p?.form||0]||'#26dfff';let mat=energyMats.get(col);if(!mat){mat=new T.MeshBasicMaterial({color:col});energyMats.set(col,mat);}sphere.material=mat;loops.forEach((r,i)=>{r.rotation.z=t*(i?1.9:-2.1);r.rotation.y=.72*i+t*.67;});aura.rotation.y=t*1.3;};
   }
  }
 }
 function hub(o){const p=clearHead(o,1.03);round(p,'#68372b',0,-.13,-.02,1.53,1.95,.64);round(p,'#b76a2c',0,-.13,.08,1.43,1.86,.61);round(p,'#eeac44',0,-.13,.37,1.28,1.68,.13);round(p,'#d88a2c',0,-.14,.433,1.12,1.51,.065);
  for(const s of [-1,1]){round(p,'#eec365',s*.59,-.14,.47,.067,1.64,.052);round(p,'#8a472a',s*.282,-.65,.474,.43,.52,.09);round(p,'#f3a439',s*.282,-.65,.535,.34,.42,.055);}round(p,'#814129',0,.64,.47,1.20,.27,.09);medallion(p,'#ffc348',0,.64,.526,.13);orb(p,'#48282f',0,.68,.64,.085,.091,.032);shape(p,'cone','#48282f',0,.61,.64,.085,.10,.045).rotation.x=Math.PI;
  eyes(p,{x:.26,y:.29,z:.545,w:.47,h:.52,iris:'#bb7331',ang:.26,brow:'#5f352d',shadow:'#8b4c2c',flatSurface:true});smile(p,'#4b2928',-.03,.545,.42,.16);orb(p,'#ffd34d',.53,-.17,.60,.23,.23,.18);orb(p,'#fff5ad',.50,-.12,.69,.071,.061,.024,true);
 }
 const builders=[fox,bita,pipa,brasa,orbe,zenite,pencil,o=>human(o,7),o=>human(o,8),hub];
 function apply(o,id,skin=0,matchStyle=false,evolved=false){if(skin!==0||evolved||!builders[id]||!o?.head||DONE.has(o.a))return o;DONE.add(o.a);builders[id](o);const blink=[];o.head.traverse(q=>{if(q.name==='portrait800A:eye')blink.push(q);});const old=o.detailMotion800;o.detailMotion800=(t,p)=>{old?.(t,p);const b=1-.90*Math.pow(Math.max(0,Math.sin(t*1.81+id)),145);for(const q of blink)q.scale.y=b;};o.portrait800A=true;return o;}
 return {apply};
})();
