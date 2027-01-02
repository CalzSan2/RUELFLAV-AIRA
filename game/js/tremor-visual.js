'use strict';
// All geometry uses the original AIRA scene helpers. The miner's weapon is
// a fantasy rotating rock drill, never a real-world firearm.
function tremorDrill916(parent,large=false,evolved=false){
 const a=group(parent),spin=group(a,0,0,.14),steel=evolved?'#ac794a':'#687d87',dark='#263c48',gold=evolved?'#ffe274':'#ffc247';
 const O=(g,c,x,y,z,w,h,d)=>shape(g,'orb',c,x,y,z,w,h,d);
 const C=(g,c,x,y,z,w,h,d)=>{const q=shape(g,'cyl',c,x,y,z,w,h,d);q.rotation.x=Math.PI/2;return q;};
 const B=(g,c,x,y,z,w,h,d)=>shape(g,'box',c,x,y,z,w,h,d);
 C(a,dark,0,0,0,.66,.53,.66);
 C(a,gold,0,0,.24,.78,.16,.78);
 C(a,steel,0,0,.35,.69,.13,.69);
 C(spin,dark,0,0,.28,.61,.36,.61);
 const tip=shape(spin,'cone',steel,0,0,.68,.67,.95,.67);tip.rotation.x=Math.PI/2;
 for(let i=0;i<10;i++){
   const u=i/10,ang=i*Math.PI*.68,r=.31*(1-u*.82),z=.27+u*.80;
   const tooth=B(spin,i%3===0?gold:'#aeb5af',Math.cos(ang)*r,Math.sin(ang)*r,z,.21*(1-u*.55),.10,.13);
   tooth.rotation.z=ang+.58;tooth.rotation.y=-.27;
 }
 const end=shape(spin,'gem',evolved?'#fff0a8':'#a9b9bc',0,0,1.11,.18,.18,.26,true);
 if(evolved){
   C(a,'#613f32',0,0,.04,.81,.28,.81);
   for(let i=0;i<4;i++){const v=i*Math.PI/2;const o=B(a,'#ff9b34',Math.cos(v)*.37,Math.sin(v)*.37,.12,.15,.12,.40);o.rotation.z=v;}
 }
 a.scale.setScalar(large?1.20:.94);
 a.userData.drillSpin=(t,power=false)=>{spin.rotation.z=t*(power?19:3.7);};
 return a;
}
// The illustrated original: angular slate boulders, gold straps, bright
// miner's helmet, determined smile and a massive stepped steel drill.
function tremorRig(parent,skin=0,evolved=false){
 const a=group(parent),body=group(a),head=group(body,0,1.76,.015),gun=group(body),arms=[],legs=[],crystals=[];
 const stone=evolved?'#4c414b':'#6c7385',stoneLight=evolved?'#936e65':'#a2aabf',shadow=evolved?'#2b222e':'#343b52',dark='#202432',gold=evolved?'#ed9524':'#ffc428',goldLight='#fff2a0',rust=evolved?'#9e4625':'#c4811f',glow='#ff9b39';
 const O=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'orb',c,x,y,z,w,h,d,flat);
 const B=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'box',c,x,y,z,w,h,d,flat);
 const G=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'gem',c,x,y,z,w,h,d,flat);
 const C=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'cyl',c,x,y,z,w,h,d,flat);
 // Asymmetric flat rock faces with a shared low-poly buffer, rather than round balls.
 const geo=geometries.tremorRock920??=new T.IcosahedronGeometry(.57,0);
 function rock(g,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
   const mat=materials['tremorRock920'+c]??=new T.MeshStandardMaterial({color:c,roughness:.85,flatShading:true});
   const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.set(rx,ry,rz);g.add(m);return m;
 }
 function bevel(g,c,x,y,z,w,h,d,rz=0){
   const m=rock(g,c,x,y,z,w,h,d,.14,.24,rz);return m;
 }
 // Boulder torso with a nearly black work vest and broad golden suspenders.
 O(body,shadow,0,1.00,0,1.43,1.05,.99);
 bevel(body,stone,0,1.11,.05,1.43,1.05,1.02,.02);
 bevel(body,stoneLight,-.31,1.29,.31,.63,.47,.44,-.12);
 bevel(body,stone,.37,1.20,.27,.62,.64,.54,.23);
 B(body,dark,0,.98,.43,.90,.62,.17);
 bevel(body,shadow,0,.68,.10,1.15,.53,.86);
 B(body,dark,0,.58,.08,1.20,.18,.94);
 B(body,rust,0,.58,.58,.35,.28,.14);
 B(body,gold,0,.58,.66,.29,.25,.08);
 B(body,goldLight,-.065,.623,.711,.12,.09,.035);
 for(const side of [-1,1]){
   const strap=B(body,gold,side*.38,1.16,.52,.205,.91,.14);strap.rotation.z=side*.19;
   O(body,rust,side*.31,1.46,.59,.18,.19,.075);
   O(body,goldLight,side*.31,1.468,.637,.12,.13,.07);
   B(body,rust,side*.54,.71,.30,.22,.30,.29);
 }
 G(body,dark,0,1.06,.565,.37,.43,.11);
 const insignia=B(body,gold,0,1.07,.64,.185,.185,.085);insignia.rotation.z=Math.PI*.25;
 const inset=B(body,'#fff2a0',-.035,1.12,.69,.075,.075,.03);inset.rotation.z=Math.PI*.25;
 // Squared head, oversized angular cheeks, cream eyes and a mischievous grin.
 bevel(head,shadow,0,-.015,0,1.32,1.05,.97,.035);
 bevel(head,stone,0,.02,.16,1.19,.91,.83,-.035);
 for(const side of [-1,1]){
   rock(head,stoneLight,side*.44,-.105,.29,.54,.46,.43,.04,side*.31,-side*.18);
   rock(head,stone,side*.43,-.26,.25,.46,.36,.40,.17,side*.36,side*.12);
   const eye=group(head,side*.242,.09,.535);eye.rotation.z=side*.12;
   O(eye,dark,0,0,0,.355,.36,.10);
   O(eye,'#fff0d8',0,-.005,.057,.285,.285,.085);
   O(eye,'#79502f',-side*.04,-.006,.105,.158,.205,.060);
   O(eye,'#26222b',-side*.04,.003,.140,.096,.142,.043);
   O(eye,'#ffffff',-side*.065,.059,.163,.060,.056,.024,true);
   const brow=B(head,shadow,side*.237,.235,.60,.37,.105,.13);brow.rotation.z=side*.31;
 }
 O(head,dark,0,-.037,.60,.245,.15,.23);
 O(head,'#edc791',0,-.012,.707,.165,.064,.057);
 O(head,dark,.005,-.235,.552,.34,.267,.12);
 O(head,'#7c3037',.008,-.263,.62,.27,.18,.065);
 O(head,'#ff8a82',.008,-.296,.657,.20,.094,.046);
 // Large rounded glossy yellow miner's helmet, dark gasket and circular lamp.
 const domeGeo=geometries.tremorDome916??=new T.SphereGeometry(.5,20,12,0,Math.PI*2,0,Math.PI/2);
 const domeMat=materials['tremorHardhat'+gold]??=new T.MeshStandardMaterial({color:gold,roughness:.34,metalness:.06});
 const dome=new T.Mesh(domeGeo,domeMat);dome.scale.set(1.58,1.17,1.30);dome.position.set(0,.29,-.02);head.add(dome);
 C(head,dark,0,.245,0,1.58,.15,1.35);
 C(head,gold,0,.33,0,1.66,.18,1.40);
 C(head,rust,0,.22,0,1.43,.055,1.30);
 O(head,goldLight,-.27,.71,.17,.25,.11,.20).rotation.z=.34;
 O(head,'#fff4b7',-.39,.59,.37,.10,.07,.13).rotation.z=.6;
 B(head,dark,0,.361,.67,.50,.31,.17);
 C(head,shadow,0,.37,.78,.46,.23,.46).rotation.x=Math.PI/2;
 C(head,rust,0,.37,.86,.39,.14,.39).rotation.x=Math.PI/2;
 O(head,gold,0,.37,.94,.34,.34,.10);
 O(head,'#fff2a2',0,.37,.987,.25,.25,.074,true);
 O(head,'#ffffff',-.035,.418,1.027,.073,.075,.025,true);
 for(const side of [-1,1]){
   B(head,dark,side*.70,.33,.04,.19,.29,.34).rotation.z=-side*.14;
   B(head,stone,side*.772,.345,.04,.065,.20,.26).rotation.z=-side*.14;
 }
 // A palm-sized boulder fist and extra-wide gold-rimmed drill with steel
 // spiral steps, recognizable from the portrait at any camera angle.
 function heldDrill(g){
   const d=group(g),spin=group(d,0,0,.18),steel=evolved?'#c9a7a0':'#aab3c5',iron=evolved?'#695058':'#4b5366';
   function disc(parent,c,z,r,h){const m=C(parent,c,0,0,z,r,h,r);m.rotation.x=Math.PI/2;return m;}
   disc(d,dark,0,.84,.38);disc(d,rust,.20,1.04,.19);disc(d,gold,.30,1.09,.19);disc(d,dark,.43,.91,.14);
   for(let i=0;i<5;i++){
     const t=i*Math.PI*2/5;O(d,'#e3e4eb',Math.cos(t)*.455,Math.sin(t)*.455,.405,.115,.115,.08);
   }
   for(let i=0;i<5;i++){
     const r=.86-i*.16,z=.10+i*.20;
     disc(spin,iron,z,r,.17);disc(spin,steel,z+.10,r*.94,.12);
   }
   const tip=shape(spin,'cone',steel,0,0,1.18,.25,.40,.25);tip.rotation.x=Math.PI/2;
   for(let i=0;i<8;i++){
     const t=i*1.35,r=.38-i*.039;
     const ridge=B(spin,i%3===0?'#e4e8f2':iron,Math.cos(t)*r,Math.sin(t)*r,.16+i*.135,.14,.075,.13);
     ridge.rotation.z=t;
   }
   d.userData.drillSpin=(t,power=false)=>{spin.rotation.z=t*(power?19:3.7);};return d;
 }
 let drill;
 for(const side of [-1,1]){
   const leg=group(a,side*.36,.48,0);legs.push(leg);
   bevel(leg,stone,0,-.11,.01,.54,.56,.53,side*.1);
   bevel(leg,shadow,0,-.27,.13,.70,.39,.85,side*.08);
   B(leg,dark,0,-.385,.20,.63,.112,.73);
   B(leg,gold,0,-.20,.42,.50,.12,.23);
   const arm=group(body,side*.69,1.36,.005);arms.push(arm);
   rock(arm,shadow,side*.11,.045,.00,1.02,.73,.86,.14,side*.36,side*.24);
   rock(arm,stoneLight,side*.11,.12,.10,.91,.59,.78,.08,side*.43,-side*.19);
   rock(arm,stone,side*.15,-.31,.04,.65,.74,.67,.1,side*.20,side*.16);
   C(arm,dark,side*.12,-.43,.04,.67,.18,.66);
   C(arm,gold,side*.12,-.42,.04,.68,.14,.69);
   if(side===1){drill=heldDrill(arm);drill.position.set(.05,-.54,.19);drill.rotation.y=.30;drill.scale.setScalar(.85);}
   else {
     rock(arm,shadow,side*.13,-.61,.12,.74,.52,.69,.19,0,-.16);
     rock(arm,stoneLight,side*.16,-.61,.26,.64,.47,.49,.10,.24,.10);
     for(let i=0;i<3;i++)rock(arm,i===1?stone:stoneLight,side*.12+(i-1)*.16,-.64,.46,.22,.24,.19,.05,.15*(i-1),.16*(i-1));
   }
 }
 // Evolution remains a molten deep-mining golem: larger basalt shoulders,
 // luminous seismic fractures, geode chest and crown, same illustrated identity.
 if(evolved){
   for(const side of [-1,1]){
     const pad=group(body,side*.71,1.55,-.06);
     rock(pad,shadow,side*.08,.04,0,.94,.66,.90,.15,side*.25,side*.18);
     G(pad,'#a54f2d',side*.25,.37,-.04,.40,.78,.52).rotation.z=-side*.40;
     G(pad,'#ffc558',side*.29,.42,.08,.23,.52,.27,true).rotation.z=-side*.40;
     const rear=group(body,side*.28,1.52,-.45);crystals.push(rear);
     for(let j=0;j<2;j++){const q=G(rear,j?'#a86535':'#e6a335',side*j*.20,.31+j*.11,-.06,.25,.90-j*.12,.31);q.rotation.z=-side*(.33+j*.19);}
     B(head,glow,side*.47,-.13,.48,.055,.24,.048,true).rotation.z=-side*.58;
     G(head,'#8d4d2c',side*.47,.80,-.09,.40,.74,.48).rotation.z=-side*.24;
     G(head,'#ffd17d',side*.50,.89,-.03,.23,.48,.27,true).rotation.z=-side*.24;
     B(body,glow,side*.41,.89,.63,.08,.35,.054,true).rotation.z=side*.51;
   }
   rock(body,shadow,0,1.06,.59,.63,.66,.30,.09,.3,0);
   G(body,'#ff9737',0,1.06,.75,.39,.49,.28,true);
   G(body,'#fff1a6',0,1.07,.84,.21,.29,.17,true);
   G(head,'#ffcc63',0,.92,-.05,.30,.53,.36,true);
   drill.scale.multiplyScalar(1.09);
 }
 const pose=(t,p={})=>{
   const walking=p.walk||p.preview800,beat=t*(walking?8.5:2.2),strike=p.casting?Math.sin(Math.min(1,p.casting/.48)*Math.PI):0,superPose=p.burst?Math.sin(Math.min(1,p.burst/.42)*Math.PI):0;
   const progress=p.casting?1-Math.min(1,p.casting/.48):1,slam=p.casting?Math.max(0,1-Math.abs(progress-.25)/.28):0,wind=p.casting&&progress<.15?(1-progress/.15)*.46:0;
   body.position.y=(walking?.07:.025)*Math.abs(Math.sin(beat))-.19*slam;body.rotation.x=.12*slam-.06*wind;head.rotation.z=.04*Math.sin(t*2);head.rotation.x=.11*slam;
   legs.forEach((l,i)=>{l.rotation.x=Math.sin(beat+i*Math.PI)*(walking?.45:.025)-.16*slam;l.position.y=.48-.07*slam;});
   arms.forEach((arm,i)=>{arm.rotation.x=Math.sin(beat+i*Math.PI)*(walking?.30:.035)+(i===1?1.15*slam-.48*wind:-.23*slam);arm.rotation.z=(i?1:-1)*(.12+superPose*.16+.12*slam);});
   if(drill){drill.userData.drillSpin(t,!!(p.casting||p.burst));drill.rotation.x=.34*slam;}
   crystals.forEach((q,i)=>q.rotation.z=(i?1:-1)*.045*Math.sin(t*2.8));
 };
 return {a,body,head,gun,arms,legs,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),tremorRig:true};
}
// The fault is a real ground fracture: split black edges, molten center,
// three slabs that burst upward, then settle into cracks. No light projectile.
function tremorFaultSegment919(parent,x1,z1,x2,z2,width=.16){
 const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz),angle=Math.atan2(dx,dz),x=(x1+x2)/2,z=(z1+z2)/2;
 const dark=shape(parent,'box','#3b2726',x,.035,z,width,.045,len+.06,true);dark.rotation.y=angle;
 const glow=shape(parent,'box','#f9ac49',x,.061,z,width*.36,.035,len+.03,true);glow.rotation.y=angle;
 return {dark,glow,len,width};
}
function tremorWaveModel(parent,q){
 const a=group(parent),seams=[],plates=[];
 let last={x:0,z:0,d:0,at:0};
 // 3–4 jagged pieces per section; the cracks propagate to the *actual*
 // event positions and stop wherever the engine stopped the cast.
 for(const n of q.nodes||[]){
   const end={x:n.x-q.x,z:n.z-q.z,d:n.d,at:n.at},parts=Math.max(1,Math.ceil(Math.hypot(end.x-last.x,end.z-last.z)/.62));
   let px=last.x,pz=last.z;
   for(let j=1;j<=parts;j++){
     const f=j/parts,offset=j===parts?0:Math.sin(j*2.3+n.i*1.7)*.22,
       x=last.x+(end.x-last.x)*f-Math.sin(q.a)*offset,z=last.z+(end.z-last.z)*f+Math.cos(q.a)*offset;
     const seg=tremorFaultSegment919(a,px,pz,x,z,.14+.065*n.i);
     seams.push({...seg,at:last.at+(end.at-last.at)*f});
     if(j%2===0&&j<parts){const side=j%4===0?-1:1,ang=q.a+side*1.04,off=.38+.15*n.i;const branch=tremorFaultSegment919(a,x,z,x+Math.cos(ang)*off,z+Math.sin(ang)*off,.105);seams.push({...branch,at:last.at+(end.at-last.at)*f});}
     px=x;pz=z;
   }
   last=end;
   const g=group(a,end.x,0,end.z),rocks=[],sparks=[],chips=[];
   const crater=shape(g,'cyl','#674332',0,.037,0,n.r*1.42,.045,n.r*1.10,true);
   const inset=shape(g,'cyl','#33282a',0,.064,0,n.r*.96,.055,n.r*.78,true);
   const rim=ring(g,n.r,'#ffc65a',.72,.055);
   const wave=ring(g,n.r,n.i===2?'#fff0a3':'#ffb94c',.82,.105);wave.position.y=.075;
   for(let i=0;i<5;i++){
     const ang=i*Math.PI*2/5+n.i*.37,r=.28+(i%2)*.20;
     const rock=shape(g,'gem',i%2?'#a2764d':'#765141',Math.cos(ang)*r,.03,Math.sin(ang)*r,.66,.86,.63);
     rocks.push({rock,ang,r,size:.67+(n.i*.13)+(i%3)*.065});
   }
   for(let i=0;i<5;i++){
     const ang=i*Math.PI*2/5+.15+n.i;
     const spark=shape(g,'gem',i%2?'#ffbe48':'#fff3b7',0,.4,0,.22,.74,.19,true);
     sparks.push({spark,ang});
     const chip=shape(g,'box',i%2?'#c38b56':'#8f6a51',0,.4,0,.20,.20,.19);
     chips.push({chip,ang:ang+.45});
   }
   plates.push({n,g,crater,inset,rim,wave,rocks,sparks,chips});
 }
 a.userData.tremorWaveAnimate=(q,t)=>{
   a.position.set(q.x,0,q.z);
   const age=t-q.start,tail=Math.max(0,Math.min(1,(q.until-t)/.24));
   for(const seg of seams){
     const on=age>=seg.at*.88;seg.dark.visible=seg.glow.visible=on;
     if(on){seg.dark.scale.x=seg.width*Math.max(.08,tail);seg.glow.scale.x=seg.width*.36*(.72+.28*Math.sin(t*31+seg.at*35))*Math.max(.08,tail);}
   }
   for(const plate of plates){
     const n=q.nodes[plate.n.i]||plate.n,local=age-n.at,hit=local>=0,progress=Math.max(0,Math.min(1,local/.55)),burst=Math.sin(Math.PI*Math.min(1,local<0?0:local/.46)),fade=Math.max(0,Math.min(1,(q.until-t)/.20));
     const telegraph=!hit&&local>=-.32;
     plate.g.visible=telegraph||hit;
     plate.rim.visible=telegraph;plate.rim.material.opacity=.42+.46*(1+Math.sin(t*29))*0.5;
     plate.crater.visible=plate.inset.visible=hit;
     plate.crater.scale.set(n.r*1.42*Math.max(.1,fade),.045,n.r*1.10*Math.max(.1,fade));
     plate.inset.scale.set(n.r*.96*Math.max(.1,fade),.055,n.r*.78*Math.max(.1,fade));
     plate.wave.visible=hit&&progress<1;plate.wave.scale.setScalar(.18+.82*Math.sin(progress*Math.PI*.5));
     plate.wave.material.opacity=(1-progress)*.9;
     for(const r of plate.rocks){
       r.rock.visible=hit&&fade>.04;
       const lift=.12+burst*(.92+n.i*.18),spread=r.r+progress*.66;
       r.rock.position.set(Math.cos(r.ang)*spread,lift,Math.sin(r.ang)*spread);
       r.rock.scale.set(r.size*.86*fade,r.size*(.68+.53*burst)*fade,r.size*.75*fade);
       r.rock.rotation.set(.22+progress*.85,r.ang+t*.35,Math.sin(r.ang)*(.25+burst*.55));
     }
     for(const {spark,ang} of plate.sparks){
       const f=Math.max(0,1-local/.38),visible=hit&&f>0;
       spark.visible=visible;
       if(visible){const rr=.32+progress*n.r*.90;spark.position.set(Math.cos(ang)*rr,.40+burst*.85,Math.sin(ang)*rr);spark.scale.set(.20*f,(.60+n.i*.17)*f,.18*f);spark.rotation.set(Math.sin(ang)*.88,-ang,Math.cos(ang)*.88);}
     }
     for(const {chip,ang} of plate.chips){
       chip.visible=hit&&progress<1;
       chip.position.set(Math.cos(ang)*(.45+progress*n.r*.85),.12+burst*(.70+n.i*.17),Math.sin(ang)*(.45+progress*n.r*.85));
       chip.rotation.set(t*5+ang,t*4,ang+t*2);chip.scale.setScalar(.17*(1-progress*.8));
     }
   }
 };
 a.userData.tremorWaveAnimate(q,q.start);return a;
}
function tremorZoneModel(parent,q){
 const a=group(parent),base=group(a),rim=group(a),drill=tremorDrill916(base,true,q.evolved),rocks=[],fractures=[];
 const C=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'cyl',c,x,y,z,w,h,d,flat);
 C(base,'#444e51',0,.105,0,1.8,.20,1.8);C(base,'#e6a43c',0,.22,0,1.52,.15,1.52);C(base,'#303b43',0,.37,0,1.17,.16,1.17);
 drill.position.y=1.15;drill.rotation.x=Math.PI/2;
 for(let i=0;i<8;i++){const a0=i*Math.PI/4;const panel=shape(base,'box',i%2?'#c38b3d':'#37464b',Math.cos(a0)*.68,.28,Math.sin(a0)*.68,.29,.10,.18);panel.rotation.y=-a0;}
 const rimRing=ring(rim,1,q.color,.86,.025),pulse=ring(a,1,'#ffe6a0',.8,.065),mid=ring(rim,.58,'#c98b42',.55,.017);
 const geo=geometries.tremorZoneFloor??=new T.CircleGeometry(1,48);
 const mat=materials['tremorZoneMat'+q.color]??=new T.MeshBasicMaterial({color:q.color,opacity:.14,transparent:true,depthWrite:false,side:T.DoubleSide});
 const floor=new T.Mesh(geo,mat);floor.rotation.x=-Math.PI/2;floor.position.y=.028;rim.add(floor);
 for(let i=0;i<9;i++){
   const ang=i*Math.PI*2/9,outer=ang+.12*Math.sin(i*4.3);
   const f=tremorFaultSegment919(rim,Math.cos(ang)*.21,Math.sin(ang)*.21,Math.cos(outer)*.94,Math.sin(outer)*.94,.045);fractures.push({...f,ang});
   const rock=shape(a,'gem',i%3===0?'#ffc45a':'#90613c',0,.18,0,.35,.47,.32);rocks.push({rock,ang,i});
   if(i%3===0){const shard=shape(a,'gem','#fff0a4',0,.55,0,.20,.65,.16,true);rocks.push({rock:shard,ang:ang+.21,i:i+19,spark:true});}
 }
 a.userData.tremorZoneAnimate=(q,t)=>{
   a.position.set(q.x,0,q.z);rim.scale.set(q.r,1,q.r);
   const age=q.pulseAt==null?-1:t-q.pulseAt,progress=q.pulseAt==null?0:Math.max(0,Math.min(1,age/.44)),impact=age>=0?Math.max(0,1-age/.19):0,amp=q.done===q.pulses?1.45:1;
   drill.userData.drillSpin(t,true);base.position.y=.028*Math.sin(t*17)-.08*impact;
   drill.position.y=1.15+.17*impact;drill.scale.setScalar(1.20*(1+impact*.13));
   pulse.visible=age>=0&&progress<1;pulse.scale.setScalar(Math.max(.12,q.pulseReach||q.r*progress));pulse.position.y=.067;
   pulse.material.opacity=(1-progress)*.95;
   mid.material.opacity=.34+.28*impact;rimRing.material.opacity=.76+.18*impact;
   for(const f of fractures){f.glow.scale.x=f.width*.36*(1+impact*amp*1.5);f.dark.scale.x=f.width*(1+impact*.40);}
   for(const {rock,ang,i,spark} of rocks){
     const rr=Math.max(.12,q.r*progress),rise=Math.sin(progress*Math.PI)*amp;
     rock.visible=q.pulseAt!=null&&age>=0&&progress<1;
     rock.position.set(Math.cos(ang)*rr,.08+rise*(spark?1.06:.60),Math.sin(ang)*rr);
     const size=(spark?.22:.35)*(1+rise*.3);rock.scale.set(size,(spark?.62:.47)*(1+rise*.6),size*.8);
     rock.rotation.set(.2+t*2+ang,ang+t*.7,Math.sin(i)*rise*.8);
   }
 };
 a.userData.tremorZoneAnimate(q,q.start);return a;
}
