'use strict';
// Fixed portrait alignment: Six, Seven, KITAA, DC, CD, Valdete,
// Gente Boa, Zíper, Batuque and Nimbus. New geometry follows the real
// body/head/hand/gun joints; no texture sprites, stats, or profile changes.
const portrait800C=(()=>{
 const cache=new Map(),ink='#171626',white='#fff8e9',gold='#ffca42';
 const G=(p,x=0,y=0,z=0)=>{const g=group(p,x,y,z);g.name='portrait800C';return g;};
 const O=(p,c,x,y,z,w,h=w,d=w,lit=false)=>{const m=shape(p,'orb',c,x,y,z,w,h,d,lit);m.geometry=geometries.portrait800CSphere??=new T.SphereGeometry(.5,24,16);return m};
 const B=(p,c,x,y,z,w,h,d,lit=false)=>shape(p,'box',c,x,y,z,w,h,d,lit);
 const C=(p,c,x,y,z,w,h,d=w,lit=false)=>shape(p,'cyl',c,x,y,z,w,h,d,lit);
 const J=(p,c,x,y,z,w,h=w,d=w,lit=false)=>shape(p,'gem',c,x,y,z,w,h,d,lit);
 const R=(p,c,x,y,z,w,h=w,d=w,lit=false)=>{const m=shape(p,'orb',c,x,y,z,w,h,d,lit);m.geometry=geometries.portrait800CRing??=new T.TorusGeometry(.46,.055,9,36);return m};
 const line=(p,c,a,b,w,lit=false)=>{const u=new T.Vector3(...a),v=new T.Vector3(...b),n=v.clone().sub(u);const m=C(p,c,...u.add(v).multiplyScalar(.5).toArray(),w,n.length(),w,lit);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),n.normalize());return m};
 const curve=(p,key,c,pts,w,lit=false)=>{let geo=cache.get(key);if(!geo){const path=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q)));geo=new T.TubeGeometry(path,32,w,8,false);cache.set(key,geo);}const m=shape(p,'box',c,0,0,0,1,1,1,lit);m.geometry=geo;return m};
 const extrusion=(p,key,c,points,x,y,z,w=1,h=1,d=1,hole=null,lit=false)=>{let geom=cache.get(key);if(!geom){const path=new T.Shape();for(let i=0;i<points.length;i++)i?path.lineTo(...points[i]):path.moveTo(...points[i]);path.closePath();if(hole){const q=new T.Path();for(let i=0;i<hole.length;i++)i?q.lineTo(...hole[i]):q.moveTo(...hole[i]);q.closePath();path.holes.push(q);}geom=new T.ExtrudeGeometry(path,{depth:.045,bevelEnabled:true,bevelSize:.018,bevelThickness:.016,bevelSegments:2,curveSegments:10});cache.set(key,geom);}const m=shape(p,'box',c,x,y,z,w,h,d,lit);m.geometry=geom;return m};
 const side=fn=>[-1,1].forEach(fn),near=(a,b,t=.035)=>Math.abs(a-b)<t;
 const hide=(p,fn)=>{for(const n of p.children)if(fn(n))n.visible=false};
 const smile=(p,k,x,y,z,w=.78,h=1,teeth=true)=>{
  const pts=[[-.38,.10],[-.20,.035],[0,.025],[.20,.035],[.38,.10],[.31,-.075],[.20,-.21],[0,-.28],[-.20,-.21],[-.31,-.075]];
  extrusion(p,'mouth-'+k,'#4b1727',pts,x,y,z,w,h,.65);
  O(p,'#ef6677',x,y-.186*h,z+.049,.29*w,.12*h,.05);
  if(teeth)extrusion(p,'teeth-'+k,white,[[-.31,.071],[-.15,.033],[0,.027],[.15,.033],[.31,.07],[.22,-.038],[0,-.068],[-.22,-.038]],x,y,z+.04,w,h,.45);
 };
 const digit6=[[-.30,.47],[.31,.47],[.31,.34],[-.16,.34],[-.16,.08],[.30,.08],[.30,-.47],[-.30,-.47]];
 const digit7=[[-.30,.47],[.33,.47],[.33,.31],[.02,-.47],[-.15,-.47],[.15,.33],[-.30,.33]];
 const sixHole=[[-.16,-.06],[-.16,-.33],[.16,-.33],[.16,-.06]];
 function number(p,n,c,z){const old=p.children.find(q=>q.isGroup&&q.children.length>=6&&near(q.position.y,n===6?1.15:1.13,.045)&&q.position.z>.4);if(old)old.visible=false;const h=G(p,0,n===6?1.14:1.13,z);const d=n===6?digit6:digit7;extrusion(h,'num'+n+'edge',ink,d,0,0,0,n===6?.72:.88,n===6?.70:.88,.7,n===6?sixHole:null);extrusion(h,'num'+n+'face',c,d,.005,.005,.045,n===6?.63:.76,n===6?.61:.76,.5,n===6?sixHole:null,true);}
 function apply(rig,id,skin=0,matchStyle=false,evolved=false){
  if(id<20||id>29||skin||evolved||!rig?.head||!rig.body||rig.portrait800C)return rig;
  const h=rig.head,b=rig.body,g=rig.gun;rig.portrait800C=true;
  if(id===20){
   // Oval black visor follows the original blue steel shell. Continuous
   // numeral embossed on the chest and luminous, stepped cannon muzzle.
   O(h,'#061b36',0,.015,.30,1.14,.65,.65);O(h,'#647694',0,.015,.395,1.09,.58,.54);O(h,'#0a0e19',0,.015,.459,.99,.48,.49);
   side(s=>{B(h,'#0ee6f7',s*.225,.045,.705,.31,.13,.036,true).rotation.z=-s*.13;O(h,'#f8ffff',s*.225,.06,.735,.075,.082,.025,true);O(h,'#d6f9ff',s*.28,.31,.359,.14,.055,.035,true).rotation.z=s*.26;});
   number(b,6,'#05e5ff',.67);
   if(g){for(let j=0;j<2;j++){C(g,j?'#1a3a63':'#b6f2ff',0,0,.65+j*.07,.61-j*.058,.06,.61-j*.058).rotation.x=Math.PI/2;}R(g,'#51fbff',0,0,.81,.46,.46,.30,true);O(g,'#e0ffff',0,0,.83,.25,.25,.055,true);}
  }else if(id===21){
   // Faceted knight helm, single cyan pupil on the yellow visor, gold 7
   // set directly onto the angular red breastplate (not a digital 7).
   hide(h,n=>n.isMesh&&n.position.z>.4&&Math.abs(n.position.y)<.15);
   const crown=[[-.52,-.15],[-.61,.08],[0,.79],[.61,.08],[.52,-.15]];
   extrusion(h,'seven-crown-edge','#54221a',crown,0,.10,.34,1,1,.65);
   extrusion(h,'seven-crown','#c44b20',crown,0,.125,.39,.91,.9,.55);
   O(h,'#4b1515',0,.49,.47,.30,.30,.14);O(h,'#efab3d',0,.49,.55,.25,.25,.08);O(h,'#ff5d27',0,.49,.61,.17,.17,.07);O(h,'#fff7ca',-.038,.54,.65,.057,.06,.025,true);
   const v=G(h,0,.015,.56);B(v,'#768198',0,0,0,1.03,.39,.16);B(v,'#0c1020',0,0,.075,.97,.32,.11);B(v,'#ffc538',0,.012,.142,.79,.15,.036,true);O(v,ink,.04,.015,.174,.17,.19,.055);O(v,'#2ce9ff',.04,.018,.209,.129,.145,.035,true);O(v,ink,.04,.018,.229,.077,.097,.025);O(v,white,.018,.063,.25,.04,.047,.016,true);
   hide(b,n=>n.isMesh&&Math.abs(n.position.x)<.05&&n.position.y>.90&&n.position.z>.27&&n.scale.x>.60);
   const chest=[[-.47,-.43],[-.50,.07],[-.31,.47],[.31,.47],[.50,.07],[.47,-.43]];
   extrusion(b,'seven-chest','#9c371a',chest,0,1.10,.42,.94,.95,1);
   extrusion(b,'seven-chest-front','#e06e22',chest,0,1.13,.48,.82,.86,.8);
   number(b,7,'#ffc83d',.58);
   side(s=>{J(b,'#9ca5bd',s*.54,1.39,.065,.47,.36,.42).rotation.z=s*.30;});
   if(g){J(g,'#e99920',0,1.035,0,.57,.76,.46);J(g,'#ffdc63',-.015,1.10,.15,.30,.45,.15,true);}
  }else if(id===22){
   // KITAA large turquoise mechanical iris and exactly three broad magenta
   // radiator bars depicted on the purple chest plate. Preserve cannon pivot.
   hide(b,n=>n.isMesh&&n.position.z>.70&&n.position.y>.87&&n.position.y<1.24&&n.scale.x<.17);
   const a=G(b,0,1.06,.73);B(a,'#28203f',0,0,0,.80,.61,.13);B(a,'#6f549d',0,0,.065,.72,.55,.08);
   for(let j=-1;j<=1;j++)B(a,'#ed42ed',j*.19,0,.125,.102,.37,.04,true).rotation.z=-.06;
   side(s=>{O(h,'#cad7ed',s*.26,.46,.37,.16,.061,.044,true).rotation.z=s*.25;});
   if(g){R(g,'#ef76ff',0,0,.87,.34,.34,.28,true);O(g,'#ffe5ff',0,0,.91,.23,.23,.08,true);O(g,white,-.05,.04,.958,.08,.08,.028,true);}
  }else if(id===23){
   // Portrait DC has rounded fruit-shaped eyes, pink cheeks, stout golden
   // petal buttons and circular teal bow gem, not narrow stretched leaf tips.
   for(const n of h.children)if(n.isGroup&&Math.abs(n.position.x)<.22&&n.position.y>.8)n.scale.multiplyScalar(.85);
   side(s=>{const cheek=O(h,'#ec675f',s*.48,.23,.655,.27,.128,.073);cheek.rotation.z=-s*.13;O(h,'#ffb5a1',s*.48-.035,.253,.704,.106,.036,.016,true);});
   // The portrait's open fruit smile has no upper tooth strip. Preserve the
   // original green bow and brooch so no duplicate jewel can appear.
   hide(h,n=>n.isMesh&&Math.abs(n.position.x)<.04&&near(n.position.y,.127,.025)&&n.position.z>.73&&n.scale.x>.30&&n.scale.y<.13);
  }else if(id===24){
   // CD retains the smiling LED display, with the round gold earpieces,
   // circular yellow chest panel and a real peace-sign articulated hand.
   hide(h,n=>n.isMesh&&n.geometry?.type==='BoxGeometry'&&n.scale.x>1.3&&n.position.z<.2);
   side(s=>{const e=G(h,s*.93,.015,.05);O(e,'#d5911b',s*.045,0,0,.40,.68,.52);O(e,'#ffce32',s*.16,0,.015,.28,.55,.43);O(e,'#ffe577',s*.228,.04,.035,.18,.40,.33);});
   O(b,'#b96a20',0,.69,.424,.39,.37,.13);O(b,'#ffd234',0,.69,.50,.327,.31,.08);O(b,'#ffeb87',-.045,.77,.548,.10,.067,.023,true);
   // The new hand is at the legacy hand coordinate, so motion800's limb
   // extraction receives the entire gesture as one group.
   hide(b,n=>n.isMesh&&(n.geometry?.attributes?.color&&Math.abs(n.position.x)<.01&&Math.abs(n.position.y)<.01||near(n.position.x,.96)&&near(n.position.y,1.1)));
   const hand=G(b,.96,1.1,0); O(hand,'#efaa21',0,0,.02,.36,.34,.35);
   for(const [x,y,rot] of [[.08,.23,-.35],[.24,.12,-.90]])O(hand,'#ffd63e',x,y,.06,.15,.36,.15).rotation.z=rot;
   O(hand,'#ffc538',-.11,.02,.16,.13,.25,.14).rotation.z=.15;O(hand,'#d8931c',.10,-.09,.18,.17,.13,.07);
  }else if(id===25){
   // Valdete's illustrated brown curls, aqua crown, open joyful face and
   // wave-shaped scepter. Remove the old slit lip and tiny gem earrings.
   hide(h,n=>n.isMesh&&Math.abs(n.position.x)<.20&&n.position.y<-.14&&n.position.z>.52&&n.scale.x<.40);
   smile(h,'val',0,-.17,.678,.83,.91);
   side(s=>{O(h,'#f18d86',s*.43,-.10,.60,.19,.113,.06);O(h,'#ffd151',s*.59,-.18,.22,.22,.24,.12);O(h,'#37d8e7',s*.59,-.18,.30,.15,.17,.068);O(h,white,s*.59-.026,-.121,.337,.057,.048,.016,true);});
   hide(h,n=>n.isMesh&&n.position.y>.62&&n.position.z>.1&&Math.abs(n.position.x)<.6);
   const crown=[[-.47,0],[-.50,.27],[-.36,.18],[-.22,.43],[-.07,.22],[.10,.47],[.25,.20],[.38,.36],[.51,.15],[.44,0]];
   extrusion(h,'val-crown-outline','#174c69',crown,0,.64,.16,1,1,.75);
   extrusion(h,'val-crown-bright','#75eff9',crown,0,.66,.21,.91,.87,.65);
   O(h,'#d9ffff',0,.78,.29,.14,.16,.07,true);
   for(const arm of rig.arms||[]){const q=arm.position.x<0?-1:1;for(const n of arm.children)if(n.isMesh&&n.position.y<-.38){n.material=materials['#fff8e9false']??new T.MeshStandardMaterial({color:'#fff8e9',roughness:.52});}O(arm,'#fff8e9',q*.21,-.43,.20,.33,.29,.29);for(let j=-1;j<=1;j++)O(arm,'#ede7dd',q*.21+j*.078,-.50,.29,.081,.10,.065);}
   if(g){hide(g,n=>n.isMesh&&n.position.y>.0);const q=G(g,0,.21,.18);O(q,'#1f7db2',0,0,0,.69,.69,.30);R(q,'#ebffff',0,0,.12,.70,.70,.46);O(q,'#329ee2',0,0,.16,.51,.51,.10);
    curve(q,'valwave','#85f8ff',[[-.21,-.14,.22],[-.03,-.22,.22],[.20,-.11,.22],[.15,.10,.22],[.015,.14,.22],[-.07,.02,.22],[.025,-.015,.22]],.055,true);
    O(q,white,-.12,.12,.24,.10,.065,.032,true);}
  }else if(id===26){
   // Match the portrait's yellow gloves, dark-blue cap with a gold star,
   // warm cheeks and actual smooth two-tone boomerang.
   side(s=>{O(h,'#f37e4a',s*.43,-.13,.704,.21,.12,.055);O(h,'#ffe1ab',s*.43-.035,-.10,.736,.066,.033,.020,true);});
   for(const arm of rig.arms||[]){for(const n of arm.children)if(n.isMesh&&n.position.y<-.47&&n.scale.x<.42){n.material=materials['#ffd744false']??new T.MeshStandardMaterial({color:'#ffd744',roughness:.52});}}
   const cap=G(h,-.26,.79,.07);
   extrusion(cap,'gente-star',gold,[[0,.14],[.042,.045],[.14,.035],[.063,-.022],[.09,-.125],[0,-.06],[-.09,-.125],[-.063,-.022],[-.14,.035],[-.042,.045]],0,.035,.236,.87,.87,.55,null,true);
   if(g){hide(g,n=>n.isMesh||n.isGroup);const q=G(g,0,.02,.20);curve(q,'bumerangue-gold','#ffcc2e',[[-.25,-.07,.14],[.03,.13,.22],[.35,.16,.28],[.43,-.17,.34]],.073);O(q,'#263e72',-.25,-.07,.14,.15,.14,.15);O(q,'#263e72',.43,-.17,.34,.15,.15,.15);}
  }else if(id===27){
   // Zíper: cheerful bunny open mouth and paired rosy whisker stripes,
   // sculpted gold needle eye and actual curved sewn turquoise ribbon.
   hide(h,n=>n.isMesh&&Math.abs(n.position.x)<.16&&n.position.y<-.16&&n.position.z>.67&&n.scale.x<.20);
   smile(h,'zip',0,-.19,.778,.60,.85);
   O(h,white,-.057,-.192,.845,.104,.145,.049);O(h,white,.057,-.192,.845,.104,.145,.049);
   side(s=>{for(let j=0;j<2;j++)O(h,'#e883a6',s*.36,-.145-j*.10,.716,.23,.057,.052).rotation.z=s*.17;});
   const zip=G(b,0,1.02,.47);B(zip,'#c08522',0,0,0,.23,.29,.105);B(zip,'#ffca3a',0,0,.062,.186,.24,.06);O(zip,'#2b2936',0,.025,.105,.069,.08,.023);B(zip,'#2b2936',0,-.028,.119,.048,.085,.025);
   if(g){const q=G(g,0,.03,.05);R(q,'#ffcf4c',0,.09,.13,.23,.40,.40).rotation.x=.26;curve(q,'zip-thread','#22cabd',[[0,.08,.16],[.17,.38,.20],[.47,.44,.35],[.68,.24,.52],[.63,-.05,.65],[.30,-.22,.77]],.044);for(let j=0;j<5;j++)O(q,'#a6fff1',.16+j*.095,.36+.08*Math.sin(j*.6),.22+j*.088,.044,.075,.035,true).rotation.z=-.7;}
  }else if(id===28){
   // Batuque has the large round hand drum and pink-headed drum mallet.
   // Real held equipment keeps body / wrist motion and no airborne notes.
   const chest=G(b,0,.87,.59);R(chest,'#f6b22f',0,0,.10,1.02,1.02,.58);O(chest,'#b02b75',0,0,.13,.82,.82,.12);O(chest,'#d3478d',-.12,.15,.20,.40,.33,.07);for(let j=0;j<9;j++){const t=j*Math.PI*2/9;O(chest,'#ffd257',.47*Math.sin(t),.47*Math.cos(t),.155,.083,.083,.08);}
   if(g){const mal=G(g,0,.02,.07);line(mal,'#b56829',[0,-.14,0],[.18,.52,.12],.14);line(mal,'#ffe09b',[.02,-.06,.065],[.18,.49,.18],.06);O(mal,'#bd2266',.20,.55,.13,.30,.30,.30);O(mal,'#fa4697',.19,.59,.18,.25,.24,.23);O(mal,'#ffb1d4',.13,.65,.28,.091,.065,.033,true);}
  }else if(id===29){
   // Nimbus aviator's open smiling cloud face, true gold framed glasses
   // with bright blue lens, matching turbine and white cotton curls.
   hide(h,n=>n.isMesh&&Math.abs(n.position.x)<.16&&n.position.y<-.13&&n.position.z>.59&&n.scale.x<.30);
   smile(h,'nimbus',0,-.16,.689,.46,.51,false);
   side(s=>{O(h,'#203a68',s*.26,.38,.57,.47,.31,.14);O(h,'#ffca37',s*.26,.38,.658,.40,.27,.085);O(h,'#147dbe',s*.26,.38,.714,.32,.21,.040);O(h,'#9cf6ff',s*.26-.05,.43,.744,.12,.067,.025,true);O(h,'#f58b8e',s*.40,-.13,.615,.20,.10,.049);});
   line(h,'#ffcd45',[-.11,.385,.66],[.11,.385,.66],.073);
   if(g){R(g,'#ffcf26',0,0,.53,.72,.72,.37);R(g,'#74e8ff',0,0,.57,.63,.63,.35,true);}
  }
  return rig;
 }
 return {apply};
})();
