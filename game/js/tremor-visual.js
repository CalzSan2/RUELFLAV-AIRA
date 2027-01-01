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
function tremorRig(parent,skin=0,evolved=false){
 const a=group(parent),body=group(a),head=group(body,0,1.77,0),gun=group(body),arms=[],legs=[],crystals=[];
 const stone=evolved?'#776568':'#788994',stoneLight=evolved?'#baa493':'#a7b3b5',shadow=evolved?'#3e3543':'#415460',dark='#26343d',gold=evolved?'#ffbf42':'#f3b934',goldLight='#fff095',rust=evolved?'#833c2a':'#b77937',blue=evolved?'#5a3448':'#3b6682',glow='#ff9b39';
 const O=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'orb',c,x,y,z,w,h,d,flat);
 const B=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'box',c,x,y,z,w,h,d,flat);
 const G=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'gem',c,x,y,z,w,h,d,flat);
 const C=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'cyl',c,x,y,z,w,h,d,flat);
 const slab=(g,c,x,y,z,w,h,d,rot=0)=>{const o=G(g,c,x,y,z,w,h,d);o.rotation.z=rot;return o;};
 // Broad stone silhouette with thick cloth/metal harness, a glowing
 // embroidered seismic symbol and a utility belt.
 O(body,shadow,0,.98,0,1.25,1.03,.91);
 slab(body,stone,0,1.05,.02,1.31,.90,.85,.03);
 slab(body,stoneLight,-.28,1.30,.28,.62,.48,.38,-.25);
 slab(body,stone,.29,1.23,.32,.64,.52,.42,.18);
 slab(body,shadow,0,.66,-.02,1.03,.44,.88);
 B(body,blue,0,.82,.33,.84,.44,.19);
 B(body,dark,0,.59,.05,1.04,.17,.83);
 B(body,gold,0,.58,.51,.27,.21,.11);
 B(body,'#f2d292',0,.58,.575,.12,.10,.035);
 for(const s of [-1,1]){
   const strap=B(body,gold,s*.35,1.18,.44,.13,.70,.12);strap.rotation.z=s*.23;
   B(body,rust,s*.49,.72,.29,.23,.30,.29);
   B(body,dark,s*.49,.83,.43,.20,.07,.10);
   O(body,goldLight,s*.32,1.42,.51,.08,.08,.06);
 }
 const badge=group(body,0,1.00,.47);
 G(badge,dark,0,0,.025,.32,.37,.09);
 const zig=B(badge,'#ffca48',0,.02,.088,.09,.22,.045,true);zig.rotation.z=-.45;
 B(badge,'#ffe399',.063,.085,.09,.14,.06,.05,true).rotation.z=.15;
 // Stone face: big expressive eyes, asymmetrical slate cheeks, smiling
 // mouth, warm helmet lamp. Facial proportions stay legible on mobile.
 O(head,shadow,0,.03,0,1.09,.91,.85);
 O(head,stone,0,.01,.13,1.10,.83,.81);
 slab(head,stoneLight,-.32,-.10,.31,.43,.37,.34,.12);
 slab(head,stoneLight,.30,-.14,.30,.41,.36,.35,-.20);
 for(const s of [-1,1]){
   O(head,dark,s*.218,.09,.508,.32,.32,.12);
   O(head,'#ffefcd',s*.218,.103,.57,.245,.235,.085);
   O(head,'#58402d',s*.206,.102,.612,.130,.157,.045);
   O(head,'#1e2026',s*.206,.11,.637,.075,.10,.035);
   O(head,'#ffffff',s*.185,.155,.655,.055,.055,.025,true);
   const brow=B(head,shadow,s*.221,.274,.56,.30,.10,.12);brow.rotation.z=-s*.12;
 }
 slab(head,stoneLight,0,-.03,.53,.25,.17,.25);
 O(head,dark,0,-.23,.51,.32,.12,.065);
 O(head,'#f8e0af',.018,-.201,.544,.20,.045,.023);
 // Rounded miner hard hat: domed top, reinforced brim, crown ridges,
 // lamp with nested warm lenses, tiny side clips and safety stripes.
 const domeGeo=geometries.tremorDome916??=new T.SphereGeometry(.5,20,12,0,Math.PI*2,0,Math.PI/2);
 const domeMat=materials['tremorHardhat'+gold]??=new T.MeshStandardMaterial({color:gold,roughness:.56});
 const dome=new T.Mesh(domeGeo,domeMat);dome.scale.set(1.37,.97,1.12);dome.position.set(0,.32,0);head.add(dome);
 C(head,gold,0,.315,0,1.45,.135,1.20);
 C(head,rust,0,.25,0,1.31,.06,1.13);
 O(head,goldLight,0,.76,-.02,.18,.12,.70);
 B(head,dark,0,.315,.565,.33,.27,.15);
 O(head,'#e8a52c',0,.328,.65,.28,.25,.12);
 O(head,'#fff2a2',0,.328,.71,.19,.17,.08,true);
 O(head,'#ffffff',-.035,.369,.752,.065,.065,.025,true);
 for(const s of [-1,1]){
   B(head,dark,s*.64,.32,-.08,.13,.23,.31);
   B(head,goldLight,s*.70,.32,-.08,.06,.13,.17);
 }
 // Heavy rock boots and oversized gauntlets; one arm carries the drill.
 let drill;
 for(const s of [-1,1]){
   const leg=group(a,s*.32,.48,0);
   slab(leg,stone,0,-.10,.01,.47,.55,.49,s*.06);
   O(leg,dark,0,-.29,.20,.60,.35,.79);
   B(leg,gold,0,-.20,.42,.47,.13,.23);
   B(leg,shadow,0,-.39,.19,.58,.105,.69);
   for(const toe of [-1,1])B(leg,'#586670',toe*.14,-.22,.49,.19,.12,.07);
   legs.push(leg);
   const arm=group(body,s*.65,1.32,.015);arms.push(arm);
   O(arm,shadow,s*.09,-.12,0,.63,.67,.67);
   slab(arm,stoneLight,s*.11,.02,.04,.65,.45,.66,-s*.15);
   slab(arm,stone,s*.13,-.35,.03,.53,.65,.54,s*.11);
   C(arm,dark,s*.12,-.46,.03,.53,.17,.52);
   C(arm,gold,s*.12,-.44,.03,.56,.10,.56);
   if(s===1){drill=tremorDrill916(arm,false,evolved);drill.position.set(s*.12,-.56,.19);}
   else{
     O(arm,shadow,s*.12,-.63,.13,.57,.42,.57);
     for(let i=0;i<3;i++)slab(arm,stoneLight,s*.12+(i-1)*.13,-.62,.35,.18,.21,.18,.2*(i-1));
     B(arm,rust,s*.12,-.49,.40,.43,.09,.12);
   }
 }
 // Distinct transformation: raised basalt shoulders, molten fissures, crown,
 // luminous chest geode, reinforced drill and crystal strata across the back.
 if(evolved){
   for(const s of [-1,1]){
     const pad=group(body,s*.65,1.53,-.05);
     slab(pad,shadow,s*.07,.05,0,.72,.58,.80,-s*.25);
     const shard=G(pad,'#ac6b3b',s*.21,.35,-.11,.33,.77,.46);shard.rotation.z=-s*.42;
     G(pad,'#ffb849',s*.23,.45,-.095,.19,.51,.24,true).rotation.z=-s*.42;
     const rear=group(body,s*.27,1.55,-.39);crystals.push(rear);
     for(let j=0;j<2;j++){const q=G(rear,j?'#bd7825':'#f5a33b',s*j*.18,.25+j*.10,-.06,.22,.84-j*.12,.26);q.rotation.z=-s*(.25+j*.19);}
     const cheek=B(head,glow,s*.39,-.11,.49,.06,.24,.045,true);cheek.rotation.z=-s*.55;
     const crown=G(head,'#a86937',s*.39,.78,-.04,.38,.62,.43);crown.rotation.z=-s*.24;
     G(head,'#ffbd56',s*.40,.88,-.02,.23,.44,.27,true).rotation.z=-s*.24;
   }
   G(body,'#4e353d',0,1.03,.52,.66,.71,.32);
   const nucleus=G(body,'#ff9235',0,1.04,.68,.41,.52,.31,true);
   G(body,'#fff2ac',0,1.05,.77,.20,.29,.19,true);
   G(head,'#ffdc73',0,.91,-.03,.29,.53,.36,true);
   drill.scale.multiplyScalar(1.18);
   for(const s of [-1,1]){const q=B(body,'#ffad42',s*.36,.88,.53,.07,.28,.06,true);q.rotation.z=s*.53;}
 }
 const pose=(t,p={})=>{
   const walking=p.walk||p.preview800,beat=t*(walking?8.5:2.2),strike=p.casting?Math.sin(Math.min(1,p.casting/.48)*Math.PI):0,superPose=p.burst?Math.sin(Math.min(1,p.burst/.42)*Math.PI):0;
   body.position.y=(walking?.07:.025)*Math.abs(Math.sin(beat));body.rotation.x=-.10*strike;head.rotation.z=.04*Math.sin(t*2);
   legs.forEach((l,i)=>l.rotation.x=Math.sin(beat+i*Math.PI)*(walking?.45:.025));
   arms.forEach((arm,i)=>{arm.rotation.x=Math.sin(beat+i*Math.PI)*(walking?.30:.035)-(i===1?.70*strike:.18*strike);arm.rotation.z=(i?1:-1)*(.12+superPose*.16);});
   if(drill){drill.userData.drillSpin(t,!!(p.casting||p.burst));drill.rotation.x=.18*strike;}
   crystals.forEach((q,i)=>q.rotation.z=(i?1:-1)*.045*Math.sin(t*2.8));
 };
 return {a,body,head,gun,arms,legs,detailMotion800:pose,animate701:t=>pose(t,{preview800:true}),tremorRig:true};
}
// Film-game ground wave: a visible amber fault front with staggered arcs,
// ground chips and crack lines. Coordinates are the authoritative wave.
function tremorWaveModel(parent,q){
 const a=group(parent),chips=[],fault=[];
 for(let i=0;i<21;i++){
   const rock=shape(a,'gem',i%3===0?'#ffe6a0':i%2?'#d38f3b':'#8b6b4b',0,.15,0,.26,.35,.25,i%3===0);
   const stripe=shape(a,'box',i%3===0?'#fff0a0':'#ef9e35',0,.055,0,.42,.075,.13,true);
   chips.push(rock);fault.push(stripe);
 }
 const trailing=[];for(let i=0;i<9;i++)trailing.push(shape(a,'box','#d69b45',0,.045,0,.28,.045,.085,true));
 a.userData.tremorWaveAnimate=(q,t)=>{
   a.position.set(q.x,0,q.z);
   const r=q.reach||0;
   for(let i=0;i<21;i++){
     const ang=q.a+(i-10)/10*q.half,limit=q.rays?.[i]??q.range,visible=r<=limit+.08&&r>.05;
     const x=Math.cos(ang)*r,z=Math.sin(ang)*r;
     const k=(.72+.28*Math.sin(i*2.7+t*9)),size=Math.max(.1,Math.min(1,r/.5));
     chips[i].visible=fault[i].visible=visible;chips[i].position.set(x,.11+.36*Math.max(0,Math.sin(t*14+i*.75)),z);chips[i].scale.set(.25*k*size,.32*k*size,.24*k*size);chips[i].rotation.y=ang+t*3;
     fault[i].position.set(x,.054,z);fault[i].scale.set(Math.max(.18,r*q.half*.115),.065,.11);fault[i].rotation.y=-ang-Math.PI/2;
   }
   for(let i=0;i<9;i++){
     const ang=q.a+(i-4)/4*q.half,rr=Math.max(0,r-.85),limit=q.rays?.[Math.round(i*2.5)]??q.range;
     const chip=trailing[i];chip.visible=rr>.1&&rr<=limit;chip.position.set(Math.cos(ang)*rr,.045,Math.sin(ang)*rr);chip.rotation.y=-ang-Math.PI/2;chip.scale.set(.25,.043,.09);
   }
 };
 return a;
}
function tremorZoneModel(parent,q){
 const a=group(parent),base=group(a),rim=group(a),drill=tremorDrill916(base,true,q.evolved),rocks=[];
 const C=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'cyl',c,x,y,z,w,h,d,flat);
 C(base,'#444e51',0,.105,0,1.8,.20,1.8);
 C(base,'#e6a43c',0,.22,0,1.52,.15,1.52);
 C(base,'#303b43',0,.37,0,1.17,.16,1.17);
 drill.position.y=1.15;drill.rotation.x=Math.PI/2;
 for(let i=0;i<8;i++){const a0=i*Math.PI/4;const panel=shape(base,'box',i%2?'#c38b3d':'#37464b',Math.cos(a0)*.68,.28,Math.sin(a0)*.68,.29,.10,.18);panel.rotation.y=-a0;}
 const rimRing=ring(rim,1,q.color,.86,.025),pulse=ring(a,1,'#ffe6a0',.8,.055),mid=ring(rim,.58,'#c98b42',.55,.017);
 const geo=geometries.tremorZoneFloor??=new T.CircleGeometry(1,48);
 const mat=materials['tremorZoneMat'+q.color]??=new T.MeshBasicMaterial({color:q.color,opacity:.12,transparent:true,depthWrite:false,side:T.DoubleSide});
 const floor=new T.Mesh(geo,mat);floor.rotation.x=-Math.PI/2;floor.position.y=.028;rim.add(floor);
 for(let i=0;i<12;i++){const ang=i*Math.PI/6;const rock=shape(a,'gem',i%3===0?'#ffce67':'#92734c',Math.cos(ang),.13,Math.sin(ang),.18,.20,.18);rocks.push({rock,ang,i});}
 a.userData.tremorZoneAnimate=(q,t)=>{
   a.position.set(q.x,0,q.z);rim.scale.set(q.r,1,q.r);
   drill.userData.drillSpin(t,true);base.position.y=.018*Math.sin(t*12);
   const progress=q.pulseAt==null?0:Math.max(0,Math.min(1,(t-q.pulseAt)/.65));
   pulse.visible=q.pulseAt!=null&&progress<1;pulse.scale.setScalar(Math.max(.12,q.r*progress));pulse.position.y=.046;
   pulse.material.opacity=(1-progress)*.9;
   for(const {rock,ang,i} of rocks){const r=q.r*(.87+.045*Math.sin(i*1.9));rock.position.set(Math.cos(ang)*r,.10+.22*Math.sin(progress*Math.PI)*Math.abs(Math.sin(i*2)),Math.sin(ang)*r);rock.rotation.y=ang+t*.7;}
 };
 a.userData.tremorZoneAnimate(q,q.start);return a;
}
