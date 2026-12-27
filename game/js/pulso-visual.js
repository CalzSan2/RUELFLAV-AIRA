'use strict';
// AIRA 6.8.2: a hand-built classic rig, with the same articulated API as Sinal Aberto.
// Every costume uses actual geometry, accessories and its own weapon silhouette.
A.pulsoRig=(a,body,head,id,skin=0)=>{
 const v=Math.max(0,Math.min(3,skin|0)),nim=id===29,tat=id===30;
 const P={
  29:[['#f5faff','#acc8df','#1483bc','#174266','#76efff','#ffc957','#fcf8e8'],['#9faee7','#5768a4','#39336f','#191e48','#bafffb','#ffe04a','#d5dbff'],['#ffefba','#df9861','#f55b36','#873347','#ffd441','#fff6b4','#fff6e1'],['#e1f3fc','#8cbdde','#274e79','#142b4d','#70ebe8','#ffcf68','#f8f4e7']],
  30:[['#e2ad74','#a55e43','#8752c4','#492b68','#bc87ff','#fbc96a','#ffdfaa'],['#999aab','#514966','#363453','#17182b','#c8eaff','#b7bad0','#deddec'],['#a9d7b3','#558d70','#26886a','#173e48','#6bffba','#f4c95f','#e2f9d4'],['#dd8156','#913a38','#8c342f','#3d2534','#ff8238','#ffd052','#ffc896']],
  31:[['#fee2b3','#d6a773','#6251a4','#3b2b70','#9aafff','#ffcd63','#fff2ca'],['#ceb9ff','#8b79c9','#5b318c','#231e54','#80f5f5','#f6a8ff','#e0d8ff'],['#e6edb5','#9cb875','#447b67','#234b4b','#ff9bc0','#ffe17e','#fbf4cc'],['#cab8eb','#89739e','#242c5d','#171831','#a9bfed','#ffd579','#f3e3fb']]
 };
 const tint=A.looks(id)[v].color
 if(id>=32)P[id]=Array(4).fill(id===32?[tint,'#be435a','#197e90','#153354','#65fada','#ffcf74','#fff3df']:[tint,'#453993','#333273','#141433','#74f9ff','#ffdb95','#e4ebff'])
 const [fur,shade,coat,deep,accent,gold,cream]=P[id][v],ink='#151c36',white='#fffefa';
 const legs=[],arms=[],gun=group(body,tat?-.70:.67,.88,.32);
 const gSphere=geometries.pulsoSphere??=new T.SphereGeometry(.5,24,16),gCylinder=geometries.pulsoCyl??=new T.CylinderGeometry(.5,.5,1,24),gCone=geometries.pulsoCone??=new T.CylinderGeometry(0,.5,1,20),gTorus=geometries.pulsoTorus??=new T.TorusGeometry(.5,.055,10,36);
 const O=(g,c,x,y,z,w,h=w,d=w,e=false)=>{const o=shape(g,'orb',c,x,y,z,w,h,d,e);o.geometry=gSphere;return o};
 const C=(g,c,x,y,z,w,h,d=w,e=false)=>{const o=shape(g,'cyl',c,x,y,z,w,h,d,e);o.geometry=gCylinder;return o};
 const K=(g,c,x,y,z,w,h,d=w,e=false)=>{const o=shape(g,'cone',c,x,y,z,w,h,d,e);o.geometry=gCone;return o};
 const B=(g,c,x,y,z,w,h,d,e=false)=>shape(g,'box',c,x,y,z,w,h,d,e);
 const J=(g,c,x,y,z,w,h=w,d=w)=>shape(g,'gem',c,x,y,z,w,h,d,true);
 const R=(g,c,x,y,z,w,h=w,d=w,e=false)=>{const o=shape(g,'orb',c,x,y,z,w,h,d,e);o.geometry=gTorus;return o};
 function link(g,c,x1,y1,z1,x2,y2,z2,r,e=false){const v=new T.Vector3(x2-x1,y2-y1,z2-z1);const o=C(g,c,(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,r*2,v.length(),r*2,e);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o}
 const eye=(g,s,x,y,z,w=.33,h=.39,col=accent)=>{
  O(g,shade,x,y,z-.03,w*1.22,h*1.14,.19).rotation.z=-s*.12;
  O(g,ink,x,y,z,w,h,.17).rotation.z=-s*.12;
  O(g,col,x-s*.024,y-.025,z+.078,w*.64,h*.66,.072,true);
  O(g,ink,x-s*.018,y-.018,z+.117,w*.32,h*.49,.036);
  O(g,white,x-s*.065,y+.079,z+.135,w*.24,h*.22,.024,true);
  O(g,'#badfee',x+s*.05,y-.11,z+.133,w*.13,h*.11,.02,true);
 };
 const smile=(g,x,y,z)=>{link(g,ink,x-.13,y+.015,z,x,y-.035,z+.025,.022);link(g,ink,x,y-.035,z+.025,x+.13,y+.015,z,.022);O(g,'#f9988a',x,y-.055,z+.03,.095,.048,.034)};
 // Muscular armor or small round flight suit, short stable boots, articulated gloves.
 head.position.y=tat?1.48:1.52;
 O(body,deep,0,.63,-.025,tat?1.24:.92,1.04,tat?.98:.76);
 O(body,coat,0,.86,.025,tat?1.28:1.02,.90,tat?1.02:.83);
 O(body,cream,0,.80,.385,tat?.70:.55,.64,.17);
 O(body,accent,0,1.21,.055,tat?.91:.84,.18,.66);
 C(body,deep,0,.49,.04,tat?.94:.72,.14,tat?.86:.65);
 for(const s of [-1,1]){
   const leg=group(a,s*(tat?.36:.28),.41,.03);legs.push(leg);
   O(leg,coat,0,-.07,0,tat?.44:.35,.52,.42);
   O(leg,deep,0,-.31,.13,tat?.58:.52,.28,.72);
   O(leg,cream,0,-.415,.14,tat?.56:.5,.12,.70);
   O(leg,gold,0,-.26,.40,.23,.09,.12);
   const arm=group(body,s*(tat?.66:.52),1.08,.015);arms.push(arm);
   O(arm,deep,0,-.075,0,.40,.48,.39);
   O(arm,coat,s*.10,-.20,.06,.39,.45,.38).rotation.z=s*.24;
   O(arm,gold,s*.15,-.30,.08,.36,.10,.36);
   O(arm,fur,s*.21,-.43,.14,tat?.43:.35,.34,.40);
   if(tat)for(let j=0;j<3;j++)K(arm,cream,s*.21+(j-1)*.11,-.49,.34,.10,.19,.11).rotation.x=1.2;
   else O(arm,cream,s*.25,-.42,.27,.16,.16,.15);
 }
 if(id>=32){
   if(id===32){
    O(head,fur,0,.1,0,1.38,1.17,1.05)
    for(const side of [-1,1]){
     for(let j=0;j<3;j++)O(head,j===1?accent:fur,side*.67,.33-j*.23,-.04,.41,.2,.22).rotation.z=side*(.65-j*.58)
     for(let j=0;j<3;j++)K(head,j===1?cream:fur,side*(.09+.15*j),.72-j*.06,0,.2,.39,.2).rotation.z=-side*j*.29
     eye(head,side,side*.25,.14,.51,.34,.4)
     O(head,cream,side*.38,-.075,.48,.19,.07,.09)
    }smile(head,0,-.12,.54)
   }else{
    B(head,deep,0,.13,0,1.04,.88,.86)
    for(let j=0;j<7;j++)J(head,j%2?accent:fur,(j-3)*.17,.62-.07*Math.abs(j-3),0,.29,.81-.12*Math.abs(j-3),.42).rotation.z=(3-j)*.22
    B(head,ink,0,.14,.45,1.14,.42,.12)
    for(const side of [-1,1])B(head,accent,side*.25,.14,.53,.29,.095,.055,true).rotation.z=side*.24
    J(body,fur,0,.87,.53,.43,.52,.31)
   }
   C(gun,deep,0,0,.26,.32,.72).rotation.x=Math.PI/2;J(gun,accent,0,0,.64,.32,.32,.28)
   return {a,body,head,legs,arms,gun}
 }
 if(nim){
   // Cloud ace: a swept layered cloud crest rather than a static sphere head.
   O(head,shade,0,.04,-.055,1.27,1.10,1.03);
   O(head,fur,0,.11,.04,1.31,1.10,1.10);
   O(head,cream,0,-.19,.49,.96,.46,.22);
   for(const s of [-1,1]){
    O(head,shade,s*.46,.15,.43,.34,.28,.19);eye(head,s,s*.27,.12,.55,.36,.43);
    O(head,'#ffbda6',s*.40,-.14,.55,.19,.12,.06);
    const ear=group(head,s*.63,.08,-.04);O(ear,deep,0,0,0,.31,.46,.43);O(ear,gold,s*.10,0,0,.18,.32,.31);O(ear,accent,s*.185,0,0,.07,.19,.20,true);
   }
   smile(head,0,-.18,.66);
   for(let j=0;j<7;j++){
     const x=-.49+j*.16,y=.43+.18*Math.sin((j+.6)/7*Math.PI);
     O(head,j%3?fur:cream,x,y,-.02+.08*Math.cos(j),.42,.43,.54).rotation.z=-.34;
     O(head,j%2?fur:shade,x+.04,y-.14,.27,.30,.26,.25).rotation.z=-.34;
   }
   // Pilot goggles rest above the eyebrows; visible brass frame & double lenses.
   for(const s of [-1,1]){
     O(head,deep,s*.26,.38,.47,.45,.29,.16);
     O(head,gold,s*.26,.38,.55,.40,.26,.12);
     O(head,coat,s*.26,.38,.613,.31,.18,.045);
     O(head,accent,s*.26-.05,.42,.646,.12,.061,.023,true);
   }
   link(head,gold,-.12,.38,.61,.12,.38,.61,.042);
   // Airways scarf and floating turbine pack with hard trim.
   const scarf=group(body,0,1.19,-.10);O(scarf,gold,0,0,.02,.89,.23,.74);
   O(scarf,gold,-.43,-.11,-.46,.28,.6,.75).rotation.z=-.62;
   O(scarf,coat,-.61,-.25,-.66,.26,.44,.48).rotation.z=-.72;
   for(const s of [-1,1]){
    const tank=group(body,s*.39,.91,-.48);O(tank,deep,0,0,0,.39,.79,.43);C(tank,coat,0,.05,0,.35,.56,.35);C(tank,gold,0,.29,0,.41,.11,.41);C(tank,accent,0,-.39,0,.28,.14,.28,true);
    for(let j=0;j<2;j++)O(tank,fur,s*.19,.06+j*.21,.035,.10,.16,.12);
   }
   const nozzle=group(gun,0,0,.15);C(nozzle,deep,0,0,0,.54,.59,.54).rotation.x=Math.PI/2;C(nozzle,coat,0,0,.20,.67,.19,.67).rotation.x=Math.PI/2;
   R(nozzle,gold,0,0,.31,.69,.69,.65);
   O(nozzle,accent,0,0,.312,.51,.50,.12,true);O(nozzle,deep,0,0,.38,.18,.18,.09);
   const rotor=group(nozzle,0,0,.38);for(let j=0;j<5;j++){const q=j*Math.PI*2/5,blade=O(rotor,deep,Math.cos(q)*.15,Math.sin(q)*.15,0,.28,.12,.055);blade.rotation.z=q+.65}
   if(v===1){
    // Tempestade: lower lightning visor, swept electric cloud and twin thunder emitters.
    O(head,deep,0,.12,.67,.98,.34,.12);O(head,accent,0,.15,.738,.86,.19,.047,true);
    for(let j=0;j<3;j++){let x=-.30+j*.3;J(head,j===1?white:gold,x,.61,.49,.18,.31,.12).rotation.z=-.44}
    for(const s of [-1,1]){K(body,gold,s*.59,1.31,-.42,.25,.72,.28).rotation.z=-s*.30;J(gun,accent,s*.31,.03,.19,.24,.24,.40)}
   }else if(v===2){
    // Piloto Solar: sunray helmet plus orange jet wings and turbine sun.
    for(let j=0;j<9;j++){const ang=Math.PI*(.06+j*.11),x=Math.cos(ang)*.70,y=.40+Math.sin(ang)*.52;K(head,j%2?gold:'#ff9d3a',x,y,-.04,.23,.50,.25).rotation.z=ang-Math.PI/2}
    for(const s of [-1,1])for(let j=0;j<3;j++)O(body,j%2?gold:accent,s*(.64+j*.16),1.0-j*.15,-.45,.64,.22,.22).rotation.z=s*.27;
    J(nozzle,gold,0,0,.48,.40,.40,.20);
   }else if(v===3){
    // Capitão Celeste: decorated captain cap, epaulettes, cape and propeller insignia.
    O(head,deep,0,.62,.02,1.20,.44,1.02);O(head,cream,0,.77,.05,1.15,.35,.93);O(head,deep,0,.49,.51,.99,.11,.52);O(head,gold,0,.64,.48,.28,.22,.09);
    for(const s of [-1,1]){O(body,gold,s*.60,1.19,.03,.47,.17,.38);O(body,coat,s*.55,.74,-.52,.52,.96,.28).rotation.z=s*.19;J(body,accent,s*.29,.93,.39,.16,.18,.09)}
    R(nozzle,accent,0,0,.41,.82,.82,.82,true);
   }
   return {a,body,head,legs,arms,gun,pulsoRotor:rotor};
 }else if(tat){
   // Armadillo eyes, compact armored ears, tapered snout and segmented shell.
   O(head,shade,0,.06,-.02,1.24,1.02,1.07);
   O(head,fur,0,.12,.03,1.20,.98,1.05);
   O(head,cream,0,-.22,.48,.82,.46,.61);O(head,shade,0,-.17,.68,.51,.30,.31);O(head,cream,0,-.15,.76,.42,.24,.28);
   O(head,ink,0,-.13,.91,.25,.17,.14);
   smile(head,0,-.29,.72);
   for(const s of [-1,1]){
    const ear=group(head,s*.42,.47,-.15);ear.rotation.z=-s*.23;O(ear,shade,0,.08,0,.32,.46,.25);O(ear,fur,0,.13,.045,.27,.40,.22);O(ear,'#eeb5a6',0,.14,.125,.15,.27,.07);
    eye(head,s,s*.245,.17,.49,.32,.40,'#a9dbff');link(head,shade,s*.13,.41,.51,s*.41,.36,.48,.04);
    O(head,cream,s*.40,-.18,.44,.27,.17,.1);
   }
   O(head,coat,0,.51,-.22,.84,.40,.82);O(head,accent,0,.57,.11,.52,.24,.23);
   J(head,gold,0,.48,.57,.22,.27,.13);
   // Shell is a layered dome with distinct curved plates and gold rivets.
   const shell=group(body,0,.87,-.43);O(shell,deep,0,0,-.07,1.46,1.43,.91);
   for(let j=0;j<5;j++){
    const y=-.49+j*.245,w=1.43-.31*Math.abs(j-2)/2;
    O(shell,coat,0,y,-.30,w,.28,.81);
    O(shell,accent,0,y+.10,-.43,w*.79,.09,.57);
    for(const s of [-1,1])O(shell,gold,s*w*.39,y,-.39,.11,.13,.12);
   }
   const tail=group(body,0,.39,-.76);for(let j=0;j<4;j++)O(tail,j%2?accent:coat,0,-j*.025,-j*.20,.46-j*.077,.37-j*.062,.37);
   const shield=group(gun,0,0,.2);
   O(shield,deep,0,0,-.04,.81,.98,.26);O(shield,gold,0,0,.06,.77,.90,.17);O(shield,coat,0,0,.13,.65,.78,.12);R(shield,accent,0,0,.20,.58,.69,.46,true);J(shield,gold,0,0,.24,.31,.38,.16);
   for(const s of [-1,1]){O(body,coat,s*.62,1.17,-.11,.47,.32,.48);O(body,accent,s*.67,1.25,.06,.33,.16,.35)}
   if(v===1){ // Obsidiana: crystal armor spines, silver claw guards, shield gem matrix.
    for(let j=0;j<5;j++)for(const s of [-1,1]){J(shell,accent,s*(.44-.035*Math.abs(j-2)),-.48+j*.24,-.62,.26,.33,.33).rotation.z=s*.36}
    for(const s of [-1,1])K(head,accent,s*.4,.73,-.10,.22,.46,.21).rotation.z=-s*.28;
    J(shield,accent,0,0,.30,.49,.57,.23);for(const s of [-1,1])J(shield,white,s*.27,0,.27,.13,.21,.08);
   }else if(v===2){ // Guardião de Jade: leaf-shaped lamellar plates and stone medallion.
    for(let j=0;j<4;j++)for(const s of [-1,1])O(shell,j%2?gold:accent,s*.33,-.36+j*.24,-.61,.40,.15,.13).rotation.z=s*.48;
    for(const s of [-1,1]){K(head,accent,s*.4,.63,-.16,.40,.54,.32).rotation.z=-s*.48;O(body,gold,s*.60,1.26,.09,.43,.18,.34)}
    R(shield,gold,0,0,.27,.70,.76,.56);J(shield,accent,0,0,.34,.42,.52,.25);
   }else if(v===3){ // Magma: volcanic spikes and glowing cracks over the shell.
    for(let j=0;j<5;j++){K(shell,accent,0,-.48+j*.25,-.61,.29,.45,.30,true).rotation.x=-Math.PI/2;link(shell,gold,-.44,-.48+j*.25,-.62,.38,-.37+j*.25,-.62,.035,true)}
    for(const s of [-1,1]){K(head,gold,s*.34,.71,-.08,.32,.48,.28,true).rotation.z=-s*.34;K(body,accent,s*.75,1.34,-.08,.28,.46,.25,true).rotation.z=-s*.33}
    R(shield,accent,0,0,.28,.69,.80,.55,true);for(let j=0;j<6;j++){const q=j*Math.PI/3;J(shield,gold,Math.cos(q)*.27,Math.sin(q)*.32,.30,.17,.22,.14)}
   }
   return {a,body,head,legs,arms,gun,pulsoShell:shell};
 }else{
   // Moth explorer: sweeping bangs, enormous amber eyes, four sculpted wing lobes.
   O(head,shade,0,.02,-.04,1.18,1.01,1.04);
   O(head,fur,0,.10,.025,1.26,1.03,1.07);
   O(head,cream,0,-.19,.46,.86,.44,.22);
   for(const s of [-1,1]){eye(head,s,s*.245,.10,.53,.38,.46,'#ffc758');O(head,'#f8a28d',s*.40,-.17,.55,.18,.11,.05);link(head,deep,s*.15,.38,.48,s*.36,.36,.49,.035)}
   smile(head,0,-.19,.63);
   for(let j=0;j<6;j++){const x=-.43+j*.17;O(head,j%2?coat:deep,x,.48+.075*Math.cos(j),.22,.43,.50,.55).rotation.z=-.54;O(head,coat,x+.13,.32,.47,.25,.35,.25).rotation.z=-.65;}
   const antenna=[];
   for(const s of [-1,1]){
    let ant=group(head,s*.23,.55,-.02);ant.rotation.z=-s*.25;antenna.push(ant);
    link(ant,deep,0,0,0,s*.07,.26,.015,.050);link(ant,coat,s*.07,.26,.015,s*.18,.44,.05,.042);
    O(ant,gold,s*.18,.45,.05,.25,.26,.23,true);O(ant,cream,s*.17,.49,.10,.12,.12,.10,true);
   }
   const wings=[];
   for(const s of [-1,1]){
    const wing=group(body,s*.25,1.0,-.46);wings.push(wing);
    O(wing,deep,s*.44,.26,-.035,.98,1.30,.20).rotation.z=-s*.55;
    O(wing,coat,s*.45,.30,.02,.88,1.18,.19).rotation.z=-s*.55;
    O(wing,accent,s*.56,.38,.105,.57,.71,.115).rotation.z=-s*.60;
    O(wing,gold,s*.67,.48,.17,.26,.35,.079);O(wing,deep,s*.67,.48,.214,.16,.23,.05);
    O(wing,white,s*.64,.55,.245,.071,.08,.026,true);
    O(wing,deep,s*.37,-.31,.015,.70,.83,.17).rotation.z=s*.59;
    O(wing,coat,s*.37,-.33,.05,.60,.70,.16).rotation.z=s*.59;
    O(wing,accent,s*.50,-.36,.115,.29,.32,.095).rotation.z=s*.60;
    for(let j=0;j<3;j++)O(wing,gold,s*(.35+j*.13),-.13+j*.18,.13,.08,.08,.05,true);
   }
   O(body,gold,0,1.18,.23,.58,.25,.36);J(body,accent,0,1.12,.50,.25,.30,.10);
   // Portable lantern with faceted crystal, brass bars and a real handle.
   const lamp=group(gun,0,-.14,.32);
   C(lamp,deep,0,-.28,0,.46,.12,.46);C(lamp,gold,0,-.23,0,.51,.11,.51);
   O(lamp,gold,0,.02,0,.42,.51,.42,true);J(lamp,cream,0,.025,.005,.35,.47,.35);
   C(lamp,gold,0,.26,0,.52,.12,.52);K(lamp,coat,0,.37,0,.49,.16,.49);R(lamp,gold,0,.49,0,.29,.34,.28);
   for(let j=0;j<6;j++){const q=j*Math.PI/3;link(lamp,deep,Math.cos(q)*.225,-.21,Math.sin(q)*.225,Math.cos(q)*.225,.24,Math.sin(q)*.225,.028)}
   if(v===1){ // Nebulosa: orbiting rings, astral eyespots, star-tipped antennæ.
    for(let j=0;j<5;j++){const q=j*Math.PI*2/5;J(head,j%2?accent:gold,Math.cos(q)*.51,.62+Math.sin(q)*.14,-.18,.19,.25,.18).rotation.z=q}
    for(let j=0;j<2;j++){const o=R(lamp,accent,0,.02,0,.70,.67,.70,true);o.rotation.x=(j?1:-1)*.74;o.rotation.z=.30}
    for(const [j,w] of wings.entries()){const s=j?1:-1;for(let i=0;i<4;i++)J(w,i%2?gold:cream,s*(.49+i*.078),.18+i*.13,.21,.13,.19,.07)}
   }else if(v===2){ // Jardim Real: petals, tiny vine curls and flower lantern.
    for(let j=0;j<7;j++){const q=j*Math.PI*2/7;O(head,j%2?accent:'#ffd7df',Math.cos(q)*.47,.56+Math.sin(q)*.24,.03,.31,.42,.23).rotation.z=q}
    J(head,gold,0,.61,.22,.29,.31,.14);
    for(const [j,w] of wings.entries()){const s=j?1:-1;for(let i=0;i<3;i++)O(w,cream,s*(.40+.13*i),-.26+i*.25,.20,.16,.25,.057).rotation.z=-s*.48}
    for(let j=0;j<6;j++){const q=j*Math.PI/3;O(lamp,accent,Math.cos(q)*.27,.24,Math.sin(q)*.27,.30,.16,.31)}
   }else if(v===3){ // Eclipse: lunar crescent tiara, split-tail cloak and a halo lantern.
    R(head,gold,0,.70,-.08,.74,.70,.72,true);O(head,deep,.17,.77,-.02,.53,.65,.39);
    J(head,accent,-.26,.76,.43,.25,.37,.14);
    for(const s of [-1,1]){O(body,deep,s*.46,.45,-.61,.60,.96,.18).rotation.z=-s*.36;for(let j=0;j<3;j++)J(body,gold,s*(.35+j*.11),.74-j*.20,-.49,.12,.16,.07)}
    for(const [j,w] of wings.entries()){const s=j?1:-1;R(w,gold,s*.50,.29,.24,.57,.68,.50,true)}
    R(lamp,gold,0,.035,0,.86,.86,.86,true).rotation.y=.35;J(lamp,cream,0,.02,.28,.29,.44,.09);
   }
   return {a,body,head,legs,arms,gun,pulsoWings:wings,pulsoAntenna:antenna,pulsoLamp:lamp};
 }
};
A.pulsoPose=(o,p,s,t)=>{
 if(o.pulsoRotor)o.pulsoRotor.rotation.z=t*(p.casting?20:7);
 if(o.pulsoWings)for(let i=0;i<o.pulsoWings.length;i++)o.pulsoWings[i].rotation.y=(i?1:-1)*(.17+.24*Math.sin(t*(p.walk?9:4)));
 if(o.pulsoAntenna)for(let i=0;i<2;i++)o.pulsoAntenna[i].rotation.z=(i?-.25:.25)+.07*Math.sin(t*6+i);
 if(o.pulsoLamp)o.pulsoLamp.rotation.z=.12*Math.sin(t*5);
};
