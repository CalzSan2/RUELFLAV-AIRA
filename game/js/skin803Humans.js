'use strict';
// AIRA 8.0.3 • Native character tailoring. Nothing replaces any real face,
// eye, brow, curly hair, spectacles, cap or hand geometry of the Heroic trio.
// Clothing is fitted over the native body and joint-local limbs; no floating
// costume pieces, simulated weapons, or modifications to combat.
const skin803Humans=(()=>{
 const DONE=new WeakSet(),G=new Map(),MAT=new Map(),PI=Math.PI,side=[-1,1];
 const R=(name,style,main,shade,edge,light,mark,tail=0)=>({name,style,main,shade,edge,light,mark,tail});
 const recipes={
  7:{1:R('Corvo','coat','#252239','#121421','#8884b5','#dad9ee','feather',.75),4:R('DJ Pikes','bomber','#2c2346','#16152d','#30dfd6','#b4fff2','equalizer'),5:R('Grafiteiro','vest','#187c7f','#193c4b','#ffd058','#ec7dbe','paint'),6:R('Rei das cobras','robe','#1e523c','#12382d','#c4dc69','#f3e8a6','cobra',.67),7:R('Máfia violeta','suit','#4c2a58','#2b2035','#dfb779','#f9e2c7','tie',.40),8:R('Senhor das almas','mystic','#261a43','#18152e','#86ccfa','#d6f7ff','soul',.95)},
  8:{1:R('Ronin','ronin','#69263c','#311d35','#df9679','#ffe1ae','samurai',.70),4:R('Capoeira','sport','#f0ede7','#46535a','#31946a','#fbfff2','cord'),5:R('Surfista','wetsuit','#1f7196','#173c64','#ffd35a','#b8ffed','wave'),6:R('Monge de pedra','robe','#6e6864','#3d3c43','#cc9b64','#ffe2ab','stone',.59),7:R('Avatar dos ventos','wind','#345f88','#243a62','#9fe8db','#e9fff7','wind',.81)},
 11:{1:R('Drift','racer','#174760','#162c41','#36d7dc','#b9fff9','drift'),4:R('Treino de rua','sport','#32333e','#1f202b','#fa7544','#ffdb9d','street'),5:R('Motocross','armor','#25548b','#1b2d54','#72d9f3','#e0f7ff','cross'),6:R('Raio escarlate','speed','#a72839','#551e35','#ff8b63','#ffedb7','bolt'),7:R('Lenda da pista','racer','#52293f','#292137','#ffc54f','#ffe9a4','laurel'),8:R('Rei da pista','champion','#233652','#151e34','#ffca4b','#f7ffff','crown',.45)}
 };
 const style=(s,n)=>s.style===n;
 function mat(c,lit=false){const k=c+'/'+lit;if(!MAT.has(k))MAT.set(k,lit?new T.MeshBasicMaterial({color:c,side:T.DoubleSide}):new T.MeshStandardMaterial({color:c,roughness:.77,metalness:.025,side:T.DoubleSide}));return MAT.get(k);}
 function geo(key,make){let g=G.get(key);if(!g){g=make();G.set(key,g);}return g;}
 function mesh(p,key,make,c,lit=false){const o=new T.Mesh(geo(key,make),mat(c,lit));p.add(o);return o;}
 const grp=(p,n,x=0,y=0,z=0)=>{const o=group(p,x,y,z);o.name='skin803Humans:'+n;return o;};
 function O(p,c,x,y,z,w,h=w,d=w,lit=false){const o=mesh(p,'orb',()=>new T.SphereGeometry(.5,14,10),c,lit);o.position.set(x,y,z);o.scale.set(w,h,d);return o;}
 function B(p,c,x,y,z,w,h,d,lit=false){const o=mesh(p,'round',()=>round61(),c,lit);o.position.set(x,y,z);o.scale.set(w,h,d);return o;}
 function C(p,c,x,y,z,w,h,d=w,lit=false){const o=mesh(p,'cyl',()=>new T.CylinderGeometry(.5,.5,1,20),c,lit);o.position.set(x,y,z);o.scale.set(w,h,d);return o;}
 function tube(p,key,c,points,r=.024,lit=false){return mesh(p,'tube:'+key,()=>new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q))),Math.max(8,points.length*3),r,6,false),c,lit);}
 function applique(p,key,c,draw,x,y,z,w=1,h=1,d=1,lit=false){const o=mesh(p,'shape:'+key,()=>{const q=new T.Shape();draw(q);return new T.ExtrudeGeometry(q,{depth:.025,bevelEnabled:true,bevelSize:.012,bevelThickness:.008,bevelSegments:1,curveSegments:9,steps:1});},c,lit);o.position.set(x,y,z);o.scale.set(w,h,d);return o;}
 const diamond=q=>{q.moveTo(0,.15);q.lineTo(.12,0);q.lineTo(0,-.15);q.lineTo(-.12,0);q.closePath();};
 const bolt=q=>{q.moveTo(.045,.19);q.lineTo(-.12,.015);q.lineTo(-.008,.015);q.lineTo(-.07,-.18);q.lineTo(.13,.045);q.lineTo(.016,.045);q.closePath();};
 const crown=q=>{q.moveTo(-.145,-.07);q.lineTo(-.17,.105);q.lineTo(-.075,.025);q.lineTo(0,.16);q.lineTo(.075,.025);q.lineTo(.17,.105);q.lineTo(.145,-.07);q.closePath();};
 function panelGeo(spec,id,skin){
  // The loft follows existing chest anatomy, including a narrow lower hem,
  // upper shoulder room, sleeves that stay separate, and a cut-away neckline.
  const N=36,R=16,verts=[],colors=[],idx=[];const types=spec.style;
  const rows=types==='sport'?[[.89,.363,.264],[1.05,.375,.277],[1.30,.404,.29],[1.51,.435,.278],[1.64,.32,.21]]:
   [[.86,.363,.273],[1.00,.39,.282],[1.22,.371,.282],[1.48,.438,.286],[1.60,.45,.25],[1.67,.30,.21]];
  const c1=new T.Color(spec.main),c2=new T.Color(spec.shade),c3=new T.Color(spec.edge),cc=new T.Color();
  for(let j=0;j<=R;j++){const v=j/R,k=v*(rows.length-1),r0=Math.min(rows.length-2,Math.floor(k)),f=k-r0,a=rows[r0],b=rows[r0+1];const y=a[0]+(b[0]-a[0])*f,rx=a[1]+(b[1]-a[1])*f,rz=a[2]+(b[2]-a[2])*f;const gap=['coat','robe','ronin','suit','wind','mystic','champion'].includes(types)?(.055+.31*v*v):types==='sport'?.22*v*v:.03;
   for(let i=0;i<=N;i++){const theta=gap+(2*PI-gap*2)*i/N,s=Math.sin(theta),co=Math.cos(theta),wr=.009*Math.sin(theta*8+v*3)*Math.sin(v*PI);verts.push(s*(rx+wr),y,co*(rz+wr));cc.copy(c1);
    if(types==='wetsuit'||types==='speed'||types==='racer'){
      if(Math.abs(s)>.72)cc.copy(c2);if(Math.abs(s)>.655&&Math.abs(s)<.73)cc.copy(c3);
    }else if(types==='armor'){if(v>.58&&Math.abs(s)<.85)cc.copy(c2);if(v>.48&&v<.57)cc.copy(c3);}
    else if(types==='bomber'||types==='vest'){if(v<.14||v>.87)cc.copy(c2);if(v>.12&&v<.20)cc.copy(c3);}
    else if(types==='sport'&&Math.abs(s)>.83)cc.copy(c3);
    else if(types==='suit'&&Math.abs(s)>.18){const line=Math.abs(Math.sin(theta*16));if(line<.19)cc.copy(c2).lerp(c3,.20);}
    else if(types==='robe'||types==='mystic'||types==='wind'||types==='ronin'){if(co>.76&&Math.abs(s)<.3)cc.copy(c2);}
    colors.push(cc.r,cc.g,cc.b);if(j&&i){const q=j*(N+1)+i;idx.push(q-N-2,q-N-1,q,q,q-1,q-N-2);}}
  }const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(idx);g.computeVertexNormals();return g;
 }
 function tailsGeo(spec){const N=32,H=15,verts=[],idx=[];for(let j=0;j<=H;j++){const v=j/H,rx=.355+.16*v,rz=.26+.16*v,y=.99-spec.tail*v;const angle=.41+.33*v;for(let i=0;i<=N;i++){const t=angle+(2*PI-2*angle)*i/N,p=Math.sin(t),q=Math.cos(t),fold=.035*v*Math.sin(t*8+.9);verts.push(p*(rx+fold),y+.026*Math.sin(t*5)*v*v,q*(rz+fold)-.06*v);if(j&&i){const q=j*(N+1)+i;idx.push(q-N-2,q-N-1,q,q,q-1,q-N-2);}}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals();return g;}
 function hideVestments(rig,id,skin,matchStyle,evolved){if(evolved||typeof detail60==='undefined')return;const key='trio.'+id+'.',ids=[key+'0.'+skin+'.0.vestments',key+'1.'+skin+'.0.vestments'];const known=new Set(ids.map(k=>detail60.get(k)).filter(Boolean));for(const n of rig.body.children)if(n.isMesh&&known.has(n.geometry))n.visible=false;}
 function chain(g,spec,key){for(const s of side){tube(g,key+'goldchain'+s,'#e8b94e',[[s*.18,1.705,.19],[s*.19,1.55,.285],[s*.10,1.408,.317],[0,1.365,.324]],.015);for(let i=0;i<3;i++)O(g,'#ffe5a1',s*(.16-.035*i),1.54-.048*i,.302,.027,.027,.021);}O(g,'#e6b447',0,1.342,.337,.123,.145,.049);O(g,spec.edge,0,1.342,.366,.078,.099,.021);}
 function lapels(g,spec,key){for(const s of side){const pp=[[s*.235,1.67,.19],[s*.31,1.59,.244],[s*.16,1.43,.289],[s*.03,1.19,.303]];tube(g,key+'lapel'+s,spec.edge,pp,.032);tube(g,key+'lapelIn'+s,spec.shade,pp.map(([x,y,z])=>[x*.72,y,z-.012]),.040);}}
 function tracks(g,spec,key,back=false){const z=back?-.310:.304;for(const s of side)for(let k=0;k<2;k++){const p=[[s*(.26+k*.07),1.51,z*.82],[s*(.27+k*.07),1.37,z],[s*(.23+k*.07),1.17,z],[s*(.18+k*.06),1.00,z*.88]];tube(g,key+'track'+back+s+k,k?spec.light:spec.edge,p,.019);}}
 function emblem(g,spec,key,mark,id){const x=id===7?.18:0,y=id===7?1.22:1.40,z=.323;
  if(mark==='paint'){for(let i=0;i<5;i++){const b=B(g,[spec.edge,spec.light,'#d7bcff'][i%3],-.16+i*.07,1.12+(i%2)*.09,.306,.047,.23,.031);b.rotation.z=-.55;}for(let i=0;i<5;i++){const b=B(g,[spec.edge,spec.light,'#d7bcff'][i%3],-.26+i*.13,1.33+(i%2)*.14,-.307,.075,.29,.03);b.rotation.z=-.48;}return;}
  if(mark==='equalizer'){for(let i=0;i<6;i++)B(g,i%2?spec.light:spec.edge,-.22+i*.075,1.18,.327,.042,.09+.16*Math.abs(Math.sin(i*2.3)),.035,true);return;}
  if(mark==='tie'){applique(g,key+'tie',spec.edge,q=>{q.moveTo(-.035,.12);q.lineTo(.037,.12);q.lineTo(.062,-.11);q.lineTo(0,-.19);q.lineTo(-.062,-.11);q.closePath();},0,1.49,.319,.90,.9,1);B(g,spec.light,.22,1.42,.302,.125,.064,.027);return;}
  if(mark==='cobra'){const p=[[-.12,.0,.0],[-.055,.12,0],[.06,.09,0],[.07,-.02,0],[-.04,-.05,0],[-.03,-.15,0]].map(([a,b,z])=>[a+x,b+y,z+.339]);tube(g,key+'cobra',spec.edge,p,.028);O(g,spec.light,x-.10,y+.017,.361,.032,.04,.028);return;}
  if(mark==='feather'){for(let i=0;i<4;i++){const e=O(g,i%2?spec.edge:spec.light,.12+i*.038,1.22+i*.042,.328,.05,.15,.048);e.rotation.z=-.62;}return;}
  if(mark==='soul'){applique(g,key+'soul',spec.edge,diamond,x-.03,y+.04,.339,.78,.8,.9,true);tube(g,key+'soulRune',spec.light,[[x-.10,y+.02,.345],[x-.05,y-.08,.345],[x+.04,y-.1,.345],[x+.11,y-.03,.345]],.012,true);return;}
  if(mark==='wave'||mark==='wind'){for(let k=0;k<3;k++)tube(g,key+mark+k,k%2?spec.edge:spec.light,[[-.13,1.43-k*.085,.325],[-.04,1.48-k*.085,.33],[.055,1.414-k*.085,.332],[.145,1.46-k*.085,.324]],.021);return;}
  if(mark==='stone'){applique(g,key+'stone',spec.edge,diamond,0,1.40,.330,.91,1,.9);applique(g,key+'stoneCore',spec.light,diamond,0,1.40,.366,.45,.60,.6);return;}
  if(mark==='samurai'){for(let k=0;k<3;k++)tube(g,key+'sam'+k,spec.edge,[[-.16,1.49-k*.068,.322],[0,1.41-k*.068,.333],[.16,1.49-k*.068,.322]],.022);return;}
  if(mark==='cord'){const s=O(g,spec.edge,0,.98,.306,.18,.11,.07);for(const d of side)tube(g,key+'cord'+d,spec.edge,[[0,.977,.32],[d*.07,.885,.32],[d*.1,.81,.31]],.019);return;}
  if(mark==='cross'){for(const s of side){const b=B(g,spec.light,s*.075,1.38,.332,.062,.26,.042);b.rotation.z=s*.79;}return;}
  if(mark==='crown'){applique(g,key+'crown',spec.edge,crown,0,1.42,.337,.92,.91,.9);return;}
  if(mark==='laurel'){for(const s of side)for(let j=0;j<4;j++){const a=O(g,spec.edge,s*(.10-.015*j),1.35+j*.05,.331,.061,.11,.048);a.rotation.z=s*(.30+j*.19);}return;}
  if(mark==='bolt'){applique(g,key+'bolt',spec.light,bolt,0,1.40,.339,1.25,1.1,.93,true);return;}
  // Tiny sewn two-lane racing crest, explicitly part of the torso fabric.
  for(let j=0;j<3;j++)for(let i=0;i<2;i++)B(g,(i+j)%2?spec.edge:spec.light,-.075+i*.10,1.37+j*.07,.329,.085,.065,.025);
 }
 function arms(rig,spec,key){for(const [i,arm] of (rig.arms||[]).entries()){
  const s=i?-1:1,fore=rig.elbows?.[i];if(!arm||!fore)continue;
  const up=grp(arm,key+'-sleeve'+i);if(['armor','speed','racer','champion','ronin','mystic'].includes(spec.style)){
   const cap=O(up,spec.shade,-s*.06,-.027,.005,.365,.27,.38);cap.rotation.z=-s*.25;
   const shell=O(up,spec.main,-s*.069,-.033,.04,.354,.24,.36);shell.rotation.z=-s*.25;
   const trim=O(up,spec.edge,-s*.072,-.015,.181,.263,.09,.09);trim.rotation.z=-s*.2;
  }else if(['bomber','vest','wind','robe','coat'].includes(spec.style)){
   const band=O(up,spec.edge,-s*.09,-.166,.02,.340,.105,.37);band.rotation.z=-s*.18;
  }
  const wrist=grp(fore,key+'-cuff'+i);if(spec.style==='armor'){const pad=B(wrist,spec.shade,0,-.118,.15,.30,.235,.12);const hard=B(wrist,spec.main,0,-.11,.216,.245,.19,.07);B(wrist,spec.edge,0,-.11,.258,.065,.16,.022);}
  else {C(wrist,spec.shade,0,-.215,0,.315,.112,.325);C(wrist,spec.edge,0,-.25,0,.320,.035,.329);}
  if(spec.mark==='stone')for(let j=0;j<6;j++){const a=j*PI/3;O(wrist,spec.edge,Math.cos(a)*.155,-.19,Math.sin(a)*.165,.085,.087,.085);}
 }}
 function legs(rig,spec,key){for(const [i,leg] of (rig.legs||[]).entries()){if(!leg)continue;const s=i?1:-1,p=grp(leg,key+'-leg'+i);if(['racer','speed','wetsuit','champion','sport','armor'].includes(spec.style)){tube(p,key+'legline'+i,spec.edge,[[s*.13,-.05,.11],[s*.17,-.20,.095],[s*.145,-.37,.073]],.023);if(spec.style==='armor')O(p,spec.shade,0,-.31,.15,.25,.19,.105);}}
 }
 function extras(rig,spec,key,id,skin,body){
  if(id===7){chain(body,spec,key);
    if(skin===4){ // Real headphones on Jone's own ears, never a replacement head.
      const h=grp(rig.head,'DJ-earphones');const pts=[];for(let i=0;i<=12;i++){const a=i/12*PI;pts.push([Math.cos(a)*.61,.24+Math.sin(a)*.58,-.07]);}tube(h,key+'headband',spec.shade,pts,.052);tube(h,key+'headbandTrim',spec.edge,pts.map(([x,y,z])=>[x,y+.031,z]),.022);for(const s of side){const c=C(h,spec.shade,s*.565,.09,-.005,.30,.19,.30);c.rotation.z=PI/2;const r=C(h,spec.edge,s*.664,.09,-.005,.27,.052,.27);r.rotation.z=PI/2;const face=C(h,spec.main,s*.70,.09,-.005,.19,.035,.19);face.rotation.z=PI/2;}}
    if(skin===5){ // Two clipped spray-can pockets; the can is carried, not orbiting.
      for(const s of side){B(body,spec.shade,s*.342,1.02,.10,.15,.25,.17);C(body,s<0?spec.edge:spec.light,s*.385,1.05,.12,.103,.19,.106);C(body,spec.shade,s*.385,1.155,.12,.107,.055,.108);}}
    if(skin===6){for(const s of side)for(let i=0;i<3;i++){const v=O(body,i%2?spec.edge:spec.main,s*(.28+.04*i),1.54-i*.07,.22,.16,.10,.069);v.rotation.z=s*.3;}}
  }
  if(id===8&&skin===1){ // One sheathed traditional blade tied securely to back.
    const blade=grp(body,key+'scabbard',0,1.11,-.322);blade.rotation.z=-.36;B(blade,spec.shade,0,-.03,0,.11,1.14,.12);B(blade,spec.edge,0,-.50,.02,.13,.10,.138);B(blade,spec.edge,0,.48,.02,.16,.07,.15);B(blade,spec.main,0,.61,.02,.086,.23,.095);for(let i=0;i<3;i++)B(blade,spec.edge,0,.54+i*.058,.08,.093,.032,.035);tube(body,key+'weaponSash',spec.edge,[[-.28,1.64,-.225],[-.12,1.48,-.30],[.15,1.23,-.337],[.32,1.04,-.254]],.038);}
  if(id===8&&skin===5){for(const s of side)tube(body,key+'surfStripe'+s,spec.edge,[[s*.34,1.51,-.19],[s*.28,1.33,-.26],[s*.25,1.10,-.27],[s*.12,.94,-.29]],.035);}
  if(id===8&&skin===6){for(let i=0;i<9;i++){const t=-1.25+i*.31;O(body,i%3?spec.edge:spec.shade,.24*Math.sin(t),1.61-.08*Math.cos(t),.30+.03*Math.cos(t),.078,.078,.072);}}
  if(id===8&&skin===7){const scarf=grp(body,key+'wind-scarf');const curve=[[-.28,1.64,-.16],[-.39,1.58,-.33],[-.44,1.42,-.49],[-.39,1.19,-.55],[-.27,1.0,-.47]];tube(scarf,key+'windcloth',spec.main,curve,.088);tube(scarf,key+'windhem',spec.edge,curve.map(([x,y,z])=>[x-.04,y,z-.015]),.019);}
  if(id===11){const high=['speed','racer','champion'].includes(spec.style);tracks(body,spec,key);if(high)tracks(body,spec,key,true);if(skin===5){for(const s of side){const shield=O(body,spec.shade,s*.30,1.34,-.245,.24,.48,.14);shield.rotation.z=s*.12;O(body,spec.edge,s*.30,1.34,-.315,.14,.31,.045);}}
   if(skin===7||skin===8){for(let i=0;i<5;i++){const a=O(body,spec.edge,(i-2)*.062,1.33,-.319,.063,.14,.036);a.rotation.z=(i-2)*-.29;}}
  }
 }
 function apply(rig,id,skin=0,matchStyle=false,evolved=false){
  if(!rig?.a||!rig.body||!rig.head||!recipes[id]||!skin)return false;
  if(id===11&&skin===9||id===8&&skin===8)return true; // Approved Eclipse Branco / Raijin: exact existing models.
  const spec=recipes[id][skin];if(!spec)return false;if(DONE.has(rig.a))return true;DONE.add(rig.a);
  const key=id+'/'+skin;hideVestments(rig,id,skin,matchStyle,evolved);
  const body=grp(rig.body,key+'-garment');const clothmat=MAT.get('woven')||new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.83,metalness:.015});MAT.set('woven',clothmat);
  const torso=new T.Mesh(geo('torso:'+key,()=>panelGeo(spec,id,skin)),clothmat);torso.name='skin803Humans:tailored 360 torso';body.add(torso);
  if(spec.tail){const skirt=mesh(body,'coatTail:'+key,()=>tailsGeo(spec),spec.main);skirt.name='skin803Humans:continuous coat tail';
   for(const s of side)tube(body,key+'tailseam'+s,spec.edge,[[s*.15,.985,.25],[s*.19,.985-spec.tail*.45,.23],[s*.30,.985-spec.tail,.25]],.018);
  }
  if(['coat','robe','ronin','suit','wind','mystic','champion'].includes(spec.style))lapels(body,spec,key);
  else {tube(body,key+'zipper',spec.edge,[[0,1.59,.267],[0,1.38,.294],[0,1.14,.29],[0,.92,.282]],.017);B(body,spec.light,0,1.54,.299,.057,.079,.028);}
  C(body,spec.shade,0,.905,0,.742,.09,.548);B(body,spec.edge,0,.907,.296,.155,.073,.035);
  emblem(body,spec,key,spec.mark,id);arms(rig,spec,key);legs(rig,spec,key);extras(rig,spec,key,id,skin,body);
  if(evolved){const evo=grp(body,key+'-evolution');for(const s of side){const p=O(evo,'#4a315f',s*.28,1.52,.205,.22,.12,.20);p.rotation.z=s*.23;O(evo,'#d6adff',s*.28,1.54,.297,.09,.09,.028,true);}}
  rig.skin803Humans={id,skin,name:spec.name,key};return true;
 }
 return {apply};
})();
