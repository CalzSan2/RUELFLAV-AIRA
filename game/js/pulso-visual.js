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
 if(legacyAppearance802){
  O(g,shade,x,y,z-.03,w*1.22,h*1.14,.19).rotation.z=-s*.12;
  O(g,ink,x,y,z,w,h,.17).rotation.z=-s*.12;
  O(g,col,x-s*.024,y-.025,z+.078,w*.64,h*.66,.072,true);
  O(g,ink,x-s*.018,y-.018,z+.117,w*.32,h*.49,.036);
  O(g,white,x-s*.065,y+.079,z+.135,w*.24,h*.22,.024,true);
  O(g,'#badfee',x+s*.05,y-.11,z+.133,w*.13,h*.11,.02,true);
 return;}
  const e=seatEye800(g,x,y,z);
  O(e,shade,0,0,-.005,w*1.22,h*1.14,.085).rotation.z=-s*.12;
  O(e,ink,0,0,.022,w,h,.058).rotation.z=-s*.12;
  O(e,col,-s*.024,-.025,.053,w*.64,h*.66,.026,true);
  O(e,ink,-s*.018,-.018,.070,w*.32,h*.49,.017);
  O(e,white,-s*.065,.079,.084,w*.24,h*.22,.012,true);
  O(e,'#badfee',s*.05,-.11,.081,w*.13,h*.11,.010,true);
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
    eye(head,s,s*.245,.17,.49,v===0?.355:.32,v===0?.445:.40,'#a9dbff');link(head,shade,s*.13,.41,.51,s*.41,.36,.48,.04);
    O(head,cream,s*.40,-.18,.44,.27,.17,.1);
   }
   O(head,coat,0,.51,-.22,.84,.40,.82);O(head,accent,0,.57,.11,.52,.24,.23);
   J(head,gold,0,.48,.57,.22,.27,.13);
   if(v===0){O(head,gold,0,.61,.12,.65,.15,.42);O(head,accent,0,.665,.23,.46,.11,.24);}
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
   // The rolled form is the same skin and shell colors, wrapped into an
   // armored sphere with visible segmented bands; normal rig folds away.
   const roll=group(a,0,.73,0);roll.visible=false;
   O(roll,deep,0,0,0,1.40,1.40,1.40);
   for(let j=0;j<7;j++){
     const y=-.55+j*.183,width=1.43*Math.sqrt(Math.max(.05,1-(y/.73)**2));
     const plate=O(roll,coat,0,y,0,width,.22,width);
     plate.rotation.y=j*.31;
     for(let n=0;n<6;n++){
       const a=n*Math.PI/3+j*.44,r=width*.48;
       O(roll,accent,Math.sin(a)*r,y+.04,Math.cos(a)*r,.13,.10,.13,true);
     }
   }
   O(roll,gold,0,.58,0,.31,.20,.31);
   O(roll,cream,0,-.59,0,.22,.16,.22);
   if(v===1||v===3)for(let i=0;i<5;i++){const t=i*Math.PI*2/5,g=J(roll,accent,Math.cos(t)*.71,.02,Math.sin(t)*.71,.19,.25,.19);g.rotation.y=t;}
   return {a,body,head,legs,arms,gun,pulsoShell:shell,pulsoRoll:roll};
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
 if(o.pulsoRoll){
   const rolling=!p.dead&&!p.bag&&!p.stun&&(p.pulsoDash?.kind===30||p.tatuiRollUntil>s.t);
   o.pulsoRoll.visible=rolling;o.body.visible=!rolling;for(const leg of o.legs)leg.visible=!rolling;
   if(rolling){
     o.pulsoRoll.rotation.x=(p.tatuiRollDistance||0)/.68;
     o.pulsoRoll.position.y=.73;o.pulsoRoll.scale.setScalar(1);
     o.a.rotation.y=Math.PI/2-(p.pulsoDash?.angle??p.angle);
   }
 }

 if(o.pulsoRotor)o.pulsoRotor.rotation.z=t*(p.casting?20:7);
 if(o.pulsoWings)for(let i=0;i<o.pulsoWings.length;i++)o.pulsoWings[i].rotation.y=(i?1:-1)*(.17+.24*Math.sin(t*(p.walk?9:4)));
 if(o.pulsoAntenna)for(let i=0;i<2;i++)o.pulsoAntenna[i].rotation.z=(i?-.25:.25)+.07*Math.sin(t*6+i);
 if(o.pulsoLamp)o.pulsoLamp.rotation.z=.12*Math.sin(t*5);
};

// SHV has its own smooth CRT toy body, articulated legs and five unique silhouettes.
A.shvRig=(a,body,head,skin=0)=>{
 const v=A.clamp(skin|0,0,5),pal=[
 ['#263755','#4e77a6','#56e7ff','#172a3e','#e7f7ff','#ffb95c'],
 ['#593e82','#d44f91','#ff86d5','#2a174b','#a8fcfe','#f5df72'],
 ['#d7edf9','#779fb6','#aeefff','#29465c','#ffffff','#6bcfe8'],
 ['#6b3b33','#ba8b42','#f7ce6b','#281b32','#fff3d5','#a8e7cb'],
 ['#263b27','#5b7748','#9dff66','#111f27','#e8ffb6','#ff78b8'],
 ['#5d284b','#a64845','#ff9854','#25182d','#ffe4b8','#f9ce67']
 ][v], [shell,trim,light,dark,white,gold]=pal,legs=[],arms=[],gun=group(body,.71,.91,.26);
 const orb=(g,c,x,y,z,w,h=w,d=w,e=false)=>{const m=shape(g,'orb',c,x,y,z,w,h,d,e);m.geometry=geometries.shvSphere??=new T.SphereGeometry(.5,28,20);return m};
 const cyl=(g,c,x,y,z,w,h,d=w,e=false)=>shape(g,'cyl',c,x,y,z,w,h,d,e);
 const gem=(g,c,x,y,z,w,h=w,d=w)=>shape(g,'gem',c,x,y,z,w,h,d,true);
 const cone=(g,c,x,y,z,w,h,d=w)=>shape(g,'cone',c,x,y,z,w,h,d);
 const round=(g,c,x,y,z,w,h,d,e=false)=>{
  if(!geometries.shvRound){const S=new T.Shape(),r=.18;S.moveTo(-.5+r,-.5);S.lineTo(.5-r,-.5);S.quadraticCurveTo(.5,-.5,.5,-.5+r);S.lineTo(.5,.5-r);S.quadraticCurveTo(.5,.5,.5-r,.5);S.lineTo(-.5+r,.5);S.quadraticCurveTo(-.5,.5,-.5,.5-r);S.lineTo(-.5,-.5+r);S.quadraticCurveTo(-.5,-.5,-.5+r,-.5);const geo=new T.ExtrudeGeometry(S,{depth:.30,bevelEnabled:true,bevelSegments:4,steps:1,bevelSize:.065,bevelThickness:.07,curveSegments:10});geo.center();geo.computeBoundingBox();const b=geo.boundingBox;geo.scale(1/(b.max.x-b.min.x),1/(b.max.y-b.min.y),1/(b.max.z-b.min.z));geometries.shvRound=geo;}
  const m=shape(g,'box',c,x,y,z,w,h,d,e);m.geometry=geometries.shvRound;return m;
 };
 const link=(g,c,x1,y1,z1,x2,y2,z2,r)=>{const d=new T.Vector3(x2-x1,y2-y1,z2-z1),q=cyl(g,c,(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,r*2,d.length(),r*2);q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return q};
 head.position.y=1.52;
 orb(body,shell,0,.73,-.02,1.06,1.10,.91);
 round(body,trim,0,.9,.34,.77,.56,.22);round(body,dark,0,.89,.48,.58,.32,.085);
 for(let j=0;j<5;j++)orb(body,j===2?gold:light,(j-2)*.095,.89,.53,.059,.11,.047,true);
 round(head,shell,0,.12,-.05,1.48,1.19,1.08);round(head,trim,0,.13,.43,1.37,1.05,.28);
 round(head,dark,0,.14,.59,1.18,.85,.125);round(head,light,0,.14,.626,1.07,.72,.045,true);
 round(head,dark,0,.13,.659,.99,.64,.027);
 for(let j=0;j<5;j++)round(head,trim,0,-.1+j*.11,.687,.77,.016,.014,true);
 for(const s of [-1,1]){
  round(head,light,s*.255,.2,.725,.24,.31,.037,true);orb(head,white,s*.255-.045,.27,.756,.08,.095,.025,true);orb(head,gold,s*.37,-.035,.711,.115,.045,.028,true);
  const l=group(a,s*.31,.42,.02);legs.push(l);orb(l,trim,0,-.065,0,.39,.53,.42);round(l,dark,0,-.30,.12,.53,.28,.71);round(l,trim,0,-.405,.15,.55,.10,.72);orb(l,light,0,-.24,.43,.29,.09,.10,true);
  const arm=group(body,s*.62,1.02,.01);arms.push(arm);orb(arm,shell,0,-.1,0,.37,.55,.4);orb(arm,trim,s*.17,-.30,.11,.37,.4,.44);round(arm,dark,s*.20,-.42,.19,.33,.31,.34);orb(arm,light,s*.22,-.42,.36,.17,.16,.08,true);
  // Two visible shoulder pods (functional launchers).
  const pod=group(body,s*.66,1.28,-.16);round(pod,trim,0,0,.03,.35,.42,.61);round(pod,dark,0,0,.35,.30,.32,.13);orb(pod,light,0,0,.43,.20,.20,.08,true);cone(pod,dark,0,.02,-.38,.22,.32,.22).rotation.x=-Math.PI/2;
 }
 round(head,light,0,-.08,.725,.28,.055,.025,true);
 const antenna=group(head,0,.73,-.15);for(const s of [-1,1]){link(antenna,trim,s*.23,0,0,s*.43,.39,0,.033);orb(antenna,light,s*.43,.39,0,.14,.14,.14,true)}
 round(gun,shell,0,0,.17,.43,.39,.63);cyl(gun,trim,0,.03,.49,.26,.26,.26).rotation.x=Math.PI/2;orb(gun,light,0,.03,.65,.22,.22,.09,true);
 if(v===1){ // Vaporwave: cassette headphones, star decals and glowing equalizer fins.
  for(const s of [-1,1]){orb(head,gold,s*.76,.14,0,.30,.57,.54);orb(head,light,s*.82,.14,.02,.21,.43,.42,true);for(let i=0;i<3;i++)gem(body,i%2?gold:light,s*.36,-.02+i*.19,.43,.1,.14,.07)}
  round(head,gold,0,.68,0,.88,.14,.22);for(let i=0;i<5;i++)round(gun,light,(i-2)*.076,.23,.24,.055,.19,.31,true);
 }else if(v===2){ // Polar station: ski goggles, ice antenna and freeze pods.
  round(head,white,0,.43,.70,1.16,.18,.12);for(const s of [-1,1]){cone(head,white,s*.53,.75,-.04,.39,.52,.36).rotation.z=-s*.39;gem(body,light,s*.43,.70,.40,.24,.38,.14);orb(gun,white,s*.19,.19,.26,.19,.26,.47)}
  orb(head,trim,0,.75,-.30,1.14,.32,.62);for(let j=0;j<6;j++)gem(head,light,Math.cos(j)*.51,.54+Math.sin(j)*.13,.43,.12,.17,.06);
 }else if(v===3){ // Pirate: tricorn, eyepatch, sash, cannon-style weapon, gold anchors.
  orb(head,dark,0,.65,-.05,1.49,.23,1.12);round(head,dark,0,.83,-.05,.95,.49,.69);for(let j=0;j<3;j++){const m=round(head,gold,(j-1)*.42,.72,.47,.25,.07,.12);m.rotation.z=(j-1)*.22}
  round(head,dark,.255,.20,.77,.31,.34,.055);link(head,gold,.03,.33,.77,.51,.08,.77,.026);for(const s of [-1,1])orb(body,gold,s*.49,.93,.22,.15,.24,.20);round(body,gold,0,.53,.40,.72,.15,.095);round(gun,gold,0,-.02,.69,.41,.39,.15);cone(gun,dark,0,0,.86,.31,.26,.31).rotation.x=-Math.PI/2;
 }else if(v===4){ // Arcade: joystick antenna, pixel display, oversized handheld controls.
  cyl(head,trim,0,.74,.04,.29,.16,.29);link(head,dark,0,.79,.04,0,1.04,.04,.063);orb(head,gold,0,1.08,.04,.23,.23,.23,true);
  for(let i=0;i<7;i++)round(head,i%2?light:gold,(i-3)*.15,-.19,.72,.10,.09,.06,true);
  round(body,dark,0,.80,.55,.82,.56,.17);for(const s of [-1,1])for(let j=0;j<2;j++)orb(body,j?gold:light,s*(.17+j*.09),.78+j*.13,.66,.12,.12,.06,true);round(gun,trim,0,.2,.33,.57,.27,.56);orb(gun,gold,0,.37,.42,.22,.22,.14);
 }else if(v===5){ // Signal emperor: crown, regal shoulder trim, split cape, gilded emitter.
  round(head,gold,0,.71,-.03,1.15,.18,.86);for(let i=0;i<5;i++)cone(head,gold,(i-2)*.22,.91,-.04,.26,.42+(i===2?.18:0),.22);gem(head,light,0,.86,.37,.23,.31,.16);
  for(const s of [-1,1]){round(body,shell,s*.38,.54,-.55,.52,.95,.11).rotation.z=-s*.28;orb(body,gold,s*.65,1.11,.1,.39,.25,.42);gem(body,light,s*.6,1.19,.29,.18,.22,.13)}
  round(gun,gold,0,.08,.49,.52,.46,.53);gem(gun,light,0,.07,.84,.30,.39,.26);
 }
 return {a,body,head,legs,arms,gun,shvAntenna:antenna};
};

// TOL: friendly squeezable glue bottle with a rounded plastic silhouette, cap,
// label, expressive eyes and independently articulated arms/boots.
A.tolRig=(a,body,head,skin=0)=>{
 const v=A.clamp(skin|0,0,5),[plastic,ink,cap,accent,cream,glow]=[
 ['#fff6e8','#1f3e65','#e85a28','#2878d8','#ffffff','#fff8e3'],
 ['#b7ffc7','#1d3b49','#506dd1','#fb72b9','#ecfff5','#94ff52'],
 ['#ffc56a','#784c39','#e6883f','#c97e8b','#fff0bf','#ffe25f'],
 ['#a6e2f9','#26334f','#4358a2','#faad56','#fff6e0','#b9f2ff'],
 ['#c3b0fc','#2e2168','#9364d9','#51e1ff','#fff3fa','#c4f9ff'],
 ['#ffc1da','#76356d','#d958a3','#fcb743','#fff4d8','#fff0a2']
 ][v],legs=[],arms=[],gun=group(body,.65,.91,.29);
 const o=(g,c,x,y,z,w,h=w,d=w,flat=false)=>{const m=shape(g,'orb',c,x,y,z,w,h,d,flat);m.geometry=geometries.tolSphere??=new T.SphereGeometry(.5,28,20);return m};
 const cy=(g,c,x,y,z,w,h,d=w)=>shape(g,'cyl',c,x,y,z,w,h,d);
 const gem=(g,c,x,y,z,w,h=w,d=w)=>shape(g,'gem',c,x,y,z,w,h,d,true);
 const rb=(g,c,x,y,z,w,h,d)=>shape(g,'box',c,x,y,z,w,h,d);
 head.position.y=1.45;
 // Bottle: rounded shoulders, frosted cap and squeezable bottom.
 o(body,ink,0,.55,0,1.11,.95,.86);o(body,plastic,0,.81,.03,1.26,1.25,.95);o(head,plastic,0,.075,0,1.19,1.08,.91);o(head,cream,0,.40,.02,1.01,.52,.85);
 cy(head,cap,0,.54,.02,.79,.29,.79);cy(head,ink,0,.67,.02,.67,.12,.67);
 for(let i=0;i<12;i++){const k=i*Math.PI/6;const rid=o(head,accent,Math.cos(k)*.37,.54,.02+Math.sin(k)*.37,.07,.19,.07);rid.rotation.y=k;}
 const nozzle=shape(head,'cone',cap,0,.92,.02,.48,.64,.48);nozzle.geometry=geometries.tolNozzle??=new T.CylinderGeometry(.075,.5,1,24);o(head,glow,0,1.24,.02,.15,.17,.15,true);
 // Sculpted oval label with a dimensional glue-drop emblem.
 o(body,accent,0,.76,.455,.84,.59,.12);o(body,cream,0,.78,.52,.72,.49,.07);
 o(body,cap,0,.79,.59,.24,.26,.085);shape(body,'cone',cap,0,.95,.59,.24,.28,.07).rotation.z=.07;
 for(const s of [-1,1]){
  o(head,ink,s*.25,.12,.431,.28,.32,.17);o(head,cap,s*.25,.10,.52,.18,.22,.08);o(head,'#ffffff',s*.25-.045,.20,.565,.07,.09,.04,true);o(head,'#edb19c',s*.39,-.085,.46,.16,.08,.07);
  const arm=group(body,s*.54,1.06,.02);arms.push(arm);o(arm,plastic,s*.12,-.14,0,.35,.55,.36).rotation.z=s*.22;o(arm,cap,s*.21,-.40,.11,.38,.39,.4);for(let j=0;j<3;j++)o(arm,cream,s*.21+(j-1)*.10,-.41,.28,.11,.14,.12);
  const leg=group(a,s*.29,.40,.02);legs.push(leg);o(leg,ink,0,-.08,0,.38,.56,.42);o(leg,cap,0,-.29,.13,.54,.29,.68);o(leg,cream,0,-.40,.15,.55,.10,.71);
 }
 o(head,ink,0,-.12,.51,.25,.08,.06);o(head,cream,0,-.10,.55,.17,.035,.025);
 // A little hand-held squeeze applicator with an actual tapered nozzle.
 o(gun,plastic,0,0,.16,.43,.42,.64);cy(gun,ink,0,.02,.42,.33,.14,.33).rotation.x=Math.PI/2;const tip=shape(gun,'cone',cap,0,.02,.62,.25,.34,.25);tip.geometry=geometries.tolNozzle;tip.rotation.x=Math.PI/2;o(gun,glow,0,.02,.82,.16,.16,.14,true);
 if(v===1){for(const s of [-1,1]){o(head,cap,s*.47,.39,0,.26,.30,.28);gem(body,glow,s*.35,.93,.47,.19,.29,.08);}for(let i=0;i<3;i++)rb(gun,accent,(i-1)*.12,.2,.3,.07,.17,.31);}
 if(v===2){for(let i=0;i<6;i++){const k=i*Math.PI/3;o(head,cream,Math.cos(k)*.31,.68,Math.sin(k)*.31,.25,.18,.25);gem(body,accent,Math.cos(k)*.28,.76+Math.sin(k)*.18,.57,.11,.15,.06)}o(gun,cream,0,.25,.20,.35,.25,.38);}
 if(v===3){ // Professor: round spectacle frames, bow tie, a ruler and school backpack.
   for(const side of [-1,1]){o(head,ink,side*.25,.12,.56,.36,.36,.06);o(head,cream,side*.25,.12,.598,.29,.29,.045);o(head,ink,side*.25,.12,.625,.17,.22,.08);o(head,'#ffffff',side*.25-.035,.20,.67,.06,.07,.03,true);}
   rb(head,ink,0,.14,.61,.18,.05,.05);o(body,accent,-.17,1.10,.48,.25,.19,.10).rotation.z=.32;o(body,accent,.17,1.10,.48,.25,.19,.10).rotation.z=-.32;o(body,ink,0,1.10,.54,.13,.13,.08);
   o(body,ink,0,.78,-.48,.76,.95,.43);o(body,accent,0,.84,-.69,.61,.50,.11);const ruler=rb(gun,accent,.18,.22,.20,.13,.10,.85);for(let i=0;i<6;i++)rb(gun,ink,.18,.285,-.10+i*.10,.07,.022,.025);
 }
 if(v===4){ // Astronaut: helmet frame, antennae, thrusters and a star emblem.
   o(head,ink,0,.13,-.05,1.36,1.09,1.01);o(head,cap,0,.13,.32,1.26,.89,.48);o(head,glow,0,.16,.55,.93,.60,.15);o(head,ink,0,.14,.63,.78,.45,.09);
   for(const side of [-1,1]){o(head,'#defeff',side*.22,.19,.70,.14,.17,.04,true);cy(body,ink,side*.38,.82,-.50,.32,1.0,.32);cy(body,accent,side*.38,.55,-.51,.34,.16,.34);o(body,glow,side*.38,.31,-.50,.22,.36,.22,true);gem(head,accent,side*.42,.70,0,.18,.29,.19);}
   for(let i=0;i<5;i++){const k=i*Math.PI*2/5;gem(body,cream,Math.cos(k)*.13,.79+Math.sin(k)*.13,.65,.14,.21,.08);}
   cy(gun,accent,0,.02,.53,.42,.2,.42).rotation.x=Math.PI/2;
 }
 if(v===5){ // Artist: beret, painter's palette and brush, with sculpted paint drops.
   o(head,ink,-.12,.60,-.04,.89,.24,.85).rotation.z=.13;o(head,cap,-.24,.72,-.02,.83,.31,.80).rotation.z=.13;cy(head,ink,-.23,.88,.01,.095,.16,.095);
   o(body,cream,0,.58,.45,.90,.64,.13);for(let i=0;i<6;i++){const k=i*Math.PI*2/6;o(body,['#db5493','#f5b843','#2fafa0','#5d6acc','#fc7950','#7dbf56'][i],Math.cos(k)*.30,.58+Math.sin(k)*.21,.56,.16,.13,.065);}
   o(gun,cream,.16,.13,.15,.40,.13,.65);for(let i=0;i<4;i++)o(gun,['#f65397','#53c8ba','#f6c453','#8e6bd1'][i],.20+(i%2)*.10,.20,.00+Math.floor(i/2)*.17,.10,.065,.10);
   cy(gun,accent,-.14,.09,.31,.09,.68,.09).rotation.x=Math.PI/2;o(gun,cap,-.14,.09,.67,.17,.16,.30);
 }
 return {a,body,head,legs,arms,gun,tolNozzle:nozzle};
};


// Félix: plush celestial scout. The silhouette is a rounded little hood
// around a dark star visor, with real 3D layered suit and articulated limbs.
A.felixRig=(a,body,head,skin=0)=>{
 const v=A.clamp(skin|0,0,4),[suit,deep,glow,trim,face,light]=[
 ['#6723ba','#28124c','#19e2ff','#ffca4a','#100d24','#f0ffff'],
 ['#7750aa','#211633','#e4b6ff','#b7a3ed','#160d24','#f9e7ff'],
 ['#ec8f38','#6e3f44','#ffda74','#fff0ba','#3c2934','#fffbd6'],
 ['#277c83','#204056','#a1f9d9','#e4b1e3','#102c3b','#e2fff3'],
 ['#79a9c4','#293f6d','#cfeeff','#e0c4ff','#1a2e50','#f2ffff']
 ][v],legs=[],arms=[],gun=group(body,.60,1.03,.23);
 const o=(g,c,x,y,z,w,h=w,d=w,em=false)=>{const m=shape(g,'orb',c,x,y,z,w,h,d,em);m.geometry=geometries.felixSphere??=new T.SphereGeometry(.5,28,20);return m;};
 const r=(g,c,x,y,z,w,h=w,d=w,em=false)=>{const m=shape(g,'orb',c,x,y,z,w,h,d,em);m.geometry=geometries.felixRing??=new T.TorusGeometry(.46,.055,10,36);return m;};
 const j=(g,c,x,y,z,w,h=w,d=w,em=true)=>shape(g,'gem',c,x,y,z,w,h,d,em);
 const k=(g,c,x,y,z,w,h,d=w,em=false)=>{const m=shape(g,'cone',c,x,y,z,w,h,d,em);m.geometry=geometries.felixCone??=new T.CylinderGeometry(0,.5,1,24);return m;};
 const b=(g,c,x,y,z,w,h,d,em=false)=>shape(g,'box',c,x,y,z,w,h,d,em);
 const star=(g,c,x,y,z,size)=>{const g2=group(g,x,y,z);const m=shape(g2,'gem',c,0,0,0,size,size,.11,true);
  if(!geometries.felixStar){const sh=new T.Shape();for(let i=0;i<10;i++){let ag=Math.PI/2+i*Math.PI/5,rr=i%2?.25:.52,xx=Math.cos(ag)*rr,yy=Math.sin(ag)*rr;i?sh.lineTo(xx,yy):sh.moveTo(xx,yy);}sh.closePath();geometries.felixStar=new T.ExtrudeGeometry(sh,{depth:.15,bevelEnabled:true,bevelThickness:.035,bevelSize:.03,bevelSegments:2,steps:1});}m.geometry=geometries.felixStar;return g2;};
 head.position.y=1.56;
 o(body,deep,0,.65,0,1.0,1.08,.83);o(body,suit,0,.82,.05,1.18,1.16,.95);
 o(body,trim,0,1.27,.02,1.01,.18,.77);o(body,deep,0,.43,.06,.94,.22,.77);
 if(v){o(body,face,0,.88,.44,.65,.56,.12);r(body,trim,0,.88,.51,.75,.70,.7);star(body,glow,0,.88,.59,.47);}
 else{
  // Tailored violet chest tunic with a wide gold-edged overlapping lapel.
  o(body,deep,0,.87,.40,.84,.78,.18);o(body,suit,0,.88,.49,.76,.72,.17);
  for(const side of [-1,1]){const seam=b(body,trim,side*.29,.91,.58,.07,.52,.06);seam.rotation.z=-side*.24;}
  star(body,trim,0,.90,.61,.26);
 }
 if(v===0){
  // Slouched purple hood shaped like the original illustration, its gold
  // border frames a DISTINCT inner brow helmet and a separate mouth scarf.
  o(head,deep,0,.17,-.25,1.52,1.36,1.24);
  o(head,suit,-.025,.27,-.27,1.56,1.31,1.19);
  const hoodShape=(inner=false)=>{const q=inner?new T.Path():new T.Shape();
   if(inner){q.moveTo(0,.70);q.bezierCurveTo(.28,.64,.53,.37,.61,.06);q.bezierCurveTo(.66,-.24,.54,-.50,.26,-.54);q.bezierCurveTo(.06,-.59,-.23,-.58,-.40,-.48);q.bezierCurveTo(-.64,-.34,-.63,-.12,-.55,.15);q.bezierCurveTo(-.47,.43,-.23,.66,0,.70);}
   else{q.moveTo(0,.79);q.bezierCurveTo(.33,.74,.61,.45,.70,.08);q.bezierCurveTo(.76,-.31,.64,-.57,.29,-.63);q.bezierCurveTo(.04,-.69,-.28,-.67,-.44,-.58);q.bezierCurveTo(-.72,-.43,-.73,-.14,-.64,.19);q.bezierCurveTo(-.54,.48,-.27,.76,0,.79);}q.closePath();return q;};
  const sculpt=(key,col,g,x,y,z,contour,depth=.07,bevel=.026)=>{let geo=geometries[key];if(!geo){const sh=new T.Shape();contour(sh);sh.closePath();geo=geometries[key]=new T.ExtrudeGeometry(sh,{depth,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3,steps:1,curveSegments:16});}const m=shape(g,'box',col,x,y,z,1,1,1);m.geometry=geo;return m;};
  let geo=geometries.felixHood800Final;if(!geo){const q=hoodShape();q.holes.push(hoodShape(true));geo=new T.ExtrudeGeometry(q,{depth:.085,bevelEnabled:true,bevelSize:.040,bevelThickness:.028,bevelSegments:3,curveSegments:18,steps:1});geometries.felixHood800Final=geo;}
  const hood=shape(head,'box',trim,0,.07,.375,1,1,1);hood.geometry=geo;
  let rimGeo=geometries.felixHoodRim800Final;if(!rimGeo){const points=hoodShape(true).getPoints(62).map(p=>new T.Vector3(p.x,p.y,.46));rimGeo=new T.TubeGeometry(new T.CatmullRomCurve3(points,true),62,.058,10,true);geometries.felixHoodRim800Final=rimGeo;}
  const rim=shape(head,'box',trim,0,.07,.035,1,1,1);rim.geometry=rimGeo;
  // An actual inset flat black visor: its face lies at z=.623. The eyes
  // below are printed/emissive 2D inlays on this plane, not separate balls.
  sculpt('felixVisorPlane800',face,head,0,.055,.535,q=>{q.moveTo(0,.66);q.bezierCurveTo(.32,.57,.54,.32,.59,.035);q.bezierCurveTo(.62,-.26,.48,-.48,.22,-.52);q.bezierCurveTo(-.06,-.57,-.33,-.54,-.47,-.37);q.bezierCurveTo(-.60,-.18,-.61,.11,-.48,.35);q.bezierCurveTo(-.35,.54,-.16,.65,0,.66);},.067,.021);
  // This M-shaped inner forehead plate carries the star UNDER the hood, not
  // on its outer fabric. As in the portrait, golden zigzag frames the eyes.
  const brow=(q)=>{q.moveTo(-.51,.20);q.bezierCurveTo(-.41,.46,-.23,.68,0,.70);q.bezierCurveTo(.25,.68,.44,.48,.52,.21);q.lineTo(.36,.35);q.lineTo(.16,.16);q.lineTo(-.18,.37);q.lineTo(-.38,.27);q.lineTo(-.51,.20);};
  sculpt('felixBrowGold800',trim,head,0,.06,.565,brow,.075,.026);
  sculpt('felixBrowInner800',deep,head,0,.095,.605,q=>{q.moveTo(-.47,.20);q.bezierCurveTo(-.36,.47,-.18,.62,0,.64);q.bezierCurveTo(.22,.62,.40,.46,.46,.22);q.lineTo(.35,.36);q.lineTo(.15,.19);q.lineTo(-.18,.39);q.lineTo(-.36,.30);q.lineTo(-.47,.20);},.050,.020);
  star(head,trim,.075,.555,.705,.24);
  // A real separate band of purple cloth covers the mouth and wraps the jaw.
  sculpt('felixMouthScarf800',suit,head,0,.025,.61,q=>{q.moveTo(-.56,-.04);q.bezierCurveTo(-.37,-.14,-.15,-.225,.02,-.235);q.bezierCurveTo(.22,-.22,.43,-.13,.56,-.045);q.bezierCurveTo(.50,-.34,.36,-.49,0,-.51);q.bezierCurveTo(-.33,-.49,-.49,-.34,-.56,-.04);},.086,.036);
  sculpt('felixScarfEdge800','#8b48d4',head,0,.026,.715,q=>{q.moveTo(-.48,-.095);q.bezierCurveTo(-.24,-.20,-.08,-.25,.02,-.252);q.bezierCurveTo(.22,-.22,.40,-.15,.48,-.08);q.bezierCurveTo(.31,-.22,.14,-.29,.02,-.29);q.bezierCurveTo(-.19,-.28,-.35,-.20,-.48,-.095);},.014,.014);
  // Fabric crest sweeps backwards like the point in the reference, with
  // shaped overlapping violet folds, no decorative antenna.
  const fold=o(head,suit,-.29,.65,-.38,.66,.53,.70);fold.rotation.z=.31;fold.rotation.x=-.42;
  const outer=o(head,'#7735c9',-.34,.62,-.36,.80,.39,.82);outer.rotation.z=.41;
  for(const side of [-1,1]){const f=o(head,suit,side*.59,-.24,-.15,.40,.59,.66);f.rotation.z=side*.40;}

 }else{
  o(head,deep,0,.07,-.03,1.45,1.24,1.18);o(head,suit,0,.18,.01,1.52,1.24,1.25);
  o(head,trim,0,.11,.43,1.27,.90,.37);o(head,face,0,.11,.53,1.15,.78,.24);
 }
 for(const side of [-1,1]){
  if(v){o(head,deep,side*.67,.08,.0,.34,.44,.38);o(head,trim,side*.73,.10,.09,.24,.28,.29);}
  if(v===0){
   let eyeGeo=geometries.felixEyeFlat800;if(!eyeGeo){const q=new T.Shape();q.absellipse(0,0,.5,.5,0,Math.PI*2,false,0);eyeGeo=geometries.felixEyeFlat800=new T.ShapeGeometry(q,36);}
   const eye=shape(head,'box',glow,side*.25,.12,.626,.235,.33,1,true);eye.geometry=eyeGeo;eye.userData.toonSkip711=true;
   const catchlight=shape(head,'box',light,side*.25-.035,.205,.629,.072,.10,1,true);catchlight.geometry=eyeGeo;catchlight.userData.toonSkip711=true;
  }else{o(head,glow,side*.25,.14,.653,.23,.32,.08,true);o(head,light,side*.25-.035,.23,.70,.072,.11,.026,true);}
  if(v)o(head,trim,side*.40,-.10,.64,.13,.075,.035,true);
  const leg=group(a,side*.28,.42,.01);legs.push(leg);o(leg,deep,0,-.11,0,.38,.59,.41);o(leg,suit,0,-.30,.12,.51,.28,.65);o(leg,trim,0,-.405,.145,.53,.10,.66);o(leg,glow,0,-.22,.30,.24,.071,.15,true);
  const arm=group(body,side*.53,1.08,.015);arms.push(arm);o(arm,deep,side*.085,-.14,0,.40,.51,.39);o(arm,suit,side*.12,-.20,.03,.37,.48,.38).rotation.z=side*.22;o(arm,v===0?'#f0e9e1':trim,side*.16,-.36,.06,.38,.20,.37);o(arm,v===0?suit:glow,side*.20,-.48,.15,.37,.35,.38);
 }
 if(v){o(head,glow,0,-.12,.667,.23,.06,.042,true);const halo=r(head,trim,0,.70,-.08,.82,.56,.78);halo.rotation.x=Math.PI/2-.23;star(head,glow,0,.99,-.015,.38);}
 // Wide fabric cloak and raised golden shoulder star, visible in silhouette.
 if(!v){for(const side of [-1,1]){
  const flap=o(body,suit,side*.47,.82,-.40,.65,.94,.32);flap.rotation.z=-side*.31;
  const pauldron=group(body,side*.58,1.11,.015);pauldron.rotation.z=-side*.21;
  o(pauldron,trim,0,0,0,.73,.43,.67);o(pauldron,suit,0,.035,.04,.65,.36,.63);
  star(pauldron,trim,0,.035,.34,.25);
 }o(body,deep,0,.72,-.54,1.09,.94,.35);}
 // Trailing collar and a small hand-held star projector.
 o(body,deep,0,.80,-.46,.86,.92,.27);r(body,trim,0,.83,-.63,.57,.57,.53);star(body,glow,0,.83,-.73,.31);
 if(!v){o(gun,suit,0,0,.12,.55,.54,.70);o(gun,deep,0,0,.36,.57,.57,.34);r(gun,trim,0,0,.53,.62,.62,.62);o(gun,face,0,0,.55,.51,.51,.09);star(gun,'#ffde55',0,0,.625,.40);}
 else{o(gun,deep,0,0,.16,.37,.37,.53);r(gun,trim,0,0,.46,.48,.48,.48);star(gun,glow,0,0,.54,.37);}
 if(v===1){ // Eclipse: crescent crown, black mantle and moon crescents.
  const moon=r(head,trim,-.30,.70,.03,.70,.70,.70);moon.rotation.z=.70;o(head,face,-.13,.76,.14,.53,.54,.18);
  o(body,face,0,.60,-.55,1.10,1.20,.18);for(let i=0;i<5;i++)j(body,glow,(i-2)*.18,.33,-.66,.12,.22,.12);
  const cres=r(gun,glow,0,0,.57,.64,.64,.64,true);o(gun,deep,.10,.08,.66,.32,.34,.09);
 }else if(v===2){ // Solar guardian: ray crown, sunburst shield and flared pauldrons.
  for(let i=0;i<9;i++){const t=i*Math.PI/4.5;k(head,i%2?glow:trim,Math.cos(t)*.60,.61+Math.sin(t)*.22,-.04,.20,.42,.20).rotation.z=Math.PI/2-t;}
  for(const side of [-1,1]){o(body,trim,side*.61,1.14,.02,.50,.26,.46);j(body,glow,side*.68,1.25,.12,.18,.26,.20);}
  for(let i=0;i<8;i++){const t=i*Math.PI/4; j(gun,trim,Math.cos(t)*.32,Math.sin(t)*.32,.55,.12,.20,.13);}
 }else if(v===3){ // Royal nebula: ornamental cloud cape, gem diadem and scepter.
  for(let i=0;i<6;i++){const t=(i-2.5)*.22;o(body,i%2?trim:glow,t,.72-.2*Math.abs(t),-.57,.39,.87,.25);}
  for(let i=0;i<7;i++){const t=i*Math.PI*2/7;j(head,i%2?glow:trim,Math.cos(t)*.42,.71,Math.sin(t)*.34,.18,.31,.19);}
  j(gun,trim,0,.20,.50,.38,.48,.30);j(gun,glow,0,.34,.64,.22,.27,.24);
 }else if(v===4){ // Crystal astronaut: facets, oxygen tanks, antennas and round visor.
  for(const side of [-1,1]){o(body,deep,side*.37,.80,-.49,.35,.91,.34);r(body,glow,side*.37,.91,-.62,.32,.32,.32);j(head,glow,side*.51,.62,-.03,.25,.55,.23);o(head,trim,side*.74,.03,.13,.20,.23,.30);}
  r(head,light,0,.10,.681,1.13,.74,.65,true);for(let i=0;i<5;i++)j(gun,i%2?trim:glow,Math.cos(i*1.257)*.22,Math.sin(i*1.257)*.22,.61,.17,.31,.16);
 }
 return {a,body,head,legs,arms,gun};
};


// Coletor — criatura caçadora de essências, não um astronauta.
// Silhueta assimétrica, rosto orgânico, manto talhado e lanterna de almas.
A.collectorRig=(a,body,head,skin=0)=>{
 const v=A.clamp(skin|0,0,3),[skinTone,shade,cloth,deep,trim,glow,ivory]=[
 ['#9cc95f','#466a35','#593428','#30252b','#e8a546','#bcff82','#fff1cc'],
 ['#b18b57','#78583c','#66543a','#33291f','#e8b458','#ffdc80','#fff0cd'],
 ['#4c9b9c','#2e687e','#26495e','#1b3043','#bbdfac','#76f5ed','#e7ffff'],
 ['#9883ae','#665075','#522e67','#31223e','#e4b66f','#f2b2ff','#fff0de']
 ][v],ink='#29282d',leather=v===1?'#4d3926':'#75452f',legs=[],arms=[];
 const o=(g,c,x,y,z,w,h=w,d=w,lit=false)=>{const m=shape(g,'orb',c,x,y,z,w,h,d,lit);m.geometry=geometries.collectorOrganicSphere??=new T.SphereGeometry(.5,24,18);return m};
 const cyl=(g,c,x,y,z,w,h,d=w,lit=false)=>{const m=shape(g,'cyl',c,x,y,z,w,h,d,lit);m.geometry=geometries.collectorOrganicCyl??=new T.CylinderGeometry(.5,.5,1,24);return m};
 const cone=(g,c,x,y,z,w,h,d=w)=>{const m=shape(g,'cone',c,x,y,z,w,h,d);m.geometry=geometries.collectorOrganicCone??=new T.CylinderGeometry(.035,.5,1,20);return m};
 const gem=(g,c,x,y,z,w,h=w,d=w,lit=true)=>shape(g,'gem',c,x,y,z,w,h,d,lit);
 const rounded=(g,c,x,y,z,w,h,d)=>{const m=shape(g,'box',c,x,y,z,w,h,d);m.geometry=round61();return m};
 const ringlet=(g,c,x,y,z,w,h=w,d=w)=>{const m=shape(g,'orb',c,x,y,z,w,h,d);m.geometry=geometries.collectorOrganicRing??=new T.TorusGeometry(.43,.075,10,28);return m};
 const rod=(g,c,x1,y1,z1,x2,y2,z2,width,lit=false)=>{
  const dir=new T.Vector3(x2-x1,y2-y1,z2-z1),m=cyl(g,c,(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,width,dir.length(),width,lit);
  if(dir.lengthSq()>1e-9)m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return m;
 };
 const trail=(g,c,points,width)=>{for(let i=1;i<points.length;i++){const f=1-(i-1)/(points.length+1)*.58;rod(g,c,...points[i-1],...points[i],width*f);o(g,c,...points[i],width*f,width*f,width*f);}};
 const frock=(g,c)=>{
  if(!geometries.collectorCloak){
   const pos=[],idx=[],n=36,rows=[[.34,.60,.44,-.025],[.50,.67,.49,-.045],[.88,.64,.46,-.04],[1.15,.58,.43,-.02],[1.39,.44,.37,0]];
   for(let y=0;y<rows.length;y++)for(let i=0;i<=n;i++){
    const [h,rx,rz,zc]=rows[y],q=i/n*Math.PI*2,flute=1+.045*Math.sin(q*11+y*.67);
    const rag=y===0?.075*Math.sin(q*7)+.045*Math.cos(q*4):0;
    pos.push(Math.sin(q)*rx*flute,h+rag,zc+Math.cos(q)*rz*flute);
    if(y&&i){const a=y*(n+1)+i;idx.push(a,a-1,a-n-1,a-1,a-n-2,a-n-1);}
   }
   const m=new T.BufferGeometry();m.setAttribute('position',new T.Float32BufferAttribute(pos,3));m.setIndex(idx);m.computeVertexNormals();geometries.collectorCloak=m;
  }
  const m=shape(g,'orb',c,0,0,0,1,1,1);m.geometry=geometries.collectorCloak;return m;
 };
 o(body,deep,0,.74,-.06,1.26,1.14,.96);frock(body,cloth);
 o(body,shade,0,1.32,.05,.73,.35,.65);o(body,deep,0,.45,.018,1.11,.20,.87);
 rod(body,leather,-.43,1.24,.34,.35,.55,.42,.15);rod(body,trim,-.41,1.24,.41,.33,.56,.48,.035);
 rounded(body,trim,-.02,.88,.48,.26,.22,.10);rounded(body,deep,-.02,.88,.54,.14,.12,.045);
 o(body,leather,-.44,.63,.38,.45,.47,.35);o(body,trim,-.44,.76,.54,.13,.12,.067);
 for(let i=0;i<5;i++){const x=-.17+i*.085;rod(body,trim,x,.46,.46,x+.04,.49,.47,.023);}
 for(const side of [-1,1]){
  const leg=group(a,side*.31,.41,.015);legs.push(leg);
  o(leg,deep,0,-.06,0,.40,.53,.42);
  o(leg,leather,0,-.29,.12,.57,.30,.68);o(leg,trim,0,-.403,.16,.58,.085,.70);
  for(let j=0;j<3;j++)o(leg,shade,side*(j-1)*.13,-.28,.37,.13,.14,.14);
  const arm=group(body,side*(side===1?.60:.65),1.10,side===1?.03:-.06);arms.push(arm);
  o(arm,cloth,side*.07,-.10,0,.42,.51,.44);
  o(arm,skinTone,side*.16,-.28,.065,.41,.50,.42).rotation.z=side*.23;
  o(arm,shade,side*.23,-.46,.16,.45,.37,.47);
  o(arm,skinTone,side*.24,-.45,.20,.44,.34,.47);
  for(let j=0;j<3;j++)o(arm,ivory,side*.24+(j-1)*.115,-.47,.39,.10,.14,.11);
 }
 o(body,deep,-.67,1.18,-.03,.57,.36,.56).rotation.z=.22;
 o(body,trim,-.74,1.26,.012,.50,.24,.46).rotation.z=.26;
 for(let i=0;i<3;i++)gem(body,shade,-.91+i*.17,1.28,.20,.11,.14,.08,false);
 // Rosto orgânico com olhos vivos, nariz torto, orelhas e pequenas presas.
 head.position.set(-.065,1.48,.02);head.rotation.z=-.08;
 o(head,shade,0,.08,-.04,1.34,1.01,1.06);
 o(head,skinTone,0,.065,.08,1.37,.99,1.09);
 o(head,shade,0,-.27,.23,1.05,.45,.87);
 o(head,skinTone,0,-.235,.31,.98,.37,.74);
 for(const side of [-1,1]){
   o(head,shade,side*.45,-.08,.43,.43,.35,.35);
   o(head,skinTone,side*.45,-.06,.48,.36,.29,.31);
   const ear=group(head,side*.58,.19,-.01);ear.rotation.z=-side*.70;
   o(ear,shade,side*.18,.10,-.02,.40,.55,.30);o(ear,skinTone,side*.28,.19,.02,.32,.48,.29);
   const tip=cone(ear,skinTone,side*.34,.37,.02,.26,.38,.24);tip.rotation.z=-side*.39;
   o(ear,v===2?'#7ec5bc':'#ca946e',side*.26,.17,.17,.17,.32,.075);
   for(let j=0;j<3;j++)o(head,shade,side*(.38+j*.066),-.035-.033*(j%2),.635-j*.025,.065,.049,.027);
 }
 o(head,shade,.04,.08,.605,.38,.39,.31);o(head,skinTone,.035,.05,.72,.38,.31,.31);o(head,skinTone,-.03,-.035,.81,.28,.17,.19);
 o(head,ink,-.055,-.027,.875,.065,.041,.035);
 for(const side of [-1,1]){
   const big=side<0,ex=side*(big?.27:.29),ey=big?.21:.24;
   const eyePad=seatEye800(head,ex,ey,.52);
   o(eyePad,shade,0,0,-.007,big?.43:.36,big?.37:.32,.09);
   o(eyePad,ivory,0,0,.025,big?.36:.29,big?.31:.25,.045);
   o(eyePad,glow,.026,-.016,.053,big?.19:.15,big?.24:.18,.025,true);
   o(eyePad,ink,.034,-.017,.070,big?.095:.077,big?.16:.12,.018);
   o(eyePad,ivory,-.018,.046,.084,.055,.070,.012,true);
   const brow=o(head,shade,ex,ey+.17,.58,big?.44:.38,.12,.15);brow.rotation.z=-side*.18;
 }
 o(head,ink,.05,-.258,.668,.46,.115,.11).rotation.z=-.11;
 for(const side of [-1,1]){const fang=cone(head,ivory,side*.19,-.22,.729,.115,.22,.105);fang.rotation.z=-side*.19;}
 o(head,skinTone,.06,-.317,.67,.39,.085,.10);
 o(head,deep,0,.35,-.23,1.42,.96,.87);o(head,cloth,-.08,.47,-.14,1.39,.69,.91);
 o(head,cloth,-.29,.51,.12,.74,.28,.62).rotation.z=-.18;
 trail(head,trim,[[-.56,.39,.33],[-.35,.55,.40],[-.11,.61,.40],[.18,.54,.36],[.48,.39,.24]],.066);
 if(v===0){
   const brim=o(head,cloth,-.035,.55,.025,1.48,.20,.96);brim.rotation.z=.13;
   trail(head,trim,[[-.55,.50,.21],[-.21,.65,.41],[.24,.60,.41],[.59,.41,.24]],.055);
   trail(head,trim,[[-.45,.46,-.06],[-.62,.71,-.09],[-.61,.90,-.11],[-.44,1.01,-.12]],.23);
   trail(head,ivory,[[.39,.43,-.05],[.53,.65,-.07],[.45,.78,-.07]],.16);
 }else if(v===1){
   rounded(head,trim,-.08,.60,-.12,.96,.25,.72);rounded(head,leather,-.08,.67,-.07,.72,.16,.59);
   for(const side of [-1,1])trail(head,trim,[[side*.42,.51,-.08],[side*.66,.65,-.13],[side*.71,.87,-.14]],.19);
   gem(head,glow,0,.59,.30,.19,.24,.10);
 }else if(v===2){
   for(let i=0;i<5;i++){const m=o(head,i%2?trim:glow,(i-2)*.19,.62+.12*(2-Math.abs(i-2)),-.09,.20,.50,.18);m.rotation.z=(i-2)*-.16;}
   for(const side of [-1,1])for(let i=0;i<3;i++){const gill=o(head,deep,side*.54,-.04+i*.115,.48,.12,.057,.096);gill.rotation.z=-side*.27;}
 }else{
   const brim=o(head,trim,-.03,.53,-.04,1.56,.16,.96);brim.rotation.z=.12;
   const hat=cone(head,cloth,-.12,.85,-.10,1.0,.58,.79);hat.rotation.z=.20;
   trail(head,cloth,[[-.19,1.04,-.11],[-.32,1.18,-.10],[-.50,1.22,-.07]],.30);
   gem(head,glow,-.30,.72,.33,.20,.29,.12);
 }
 // Mochila, frascos, talismãs e detalhes adicionais por skin.
 o(body,leather,.10,.87,-.56,.92,1.13,.49);rounded(body,deep,.10,.87,-.77,.70,.74,.25);
 rounded(body,trim,.10,1.13,-.92,.74,.18,.10);
 function vial(g,x,y,z,color,tilt=0,scale=1){
  const bottle=group(g,x,y,z);bottle.rotation.z=tilt;bottle.scale.setScalar(scale);
  o(bottle,deep,0,0,0,.24,.49,.24);o(bottle,color,0,-.025,.025,.19,.38,.18,true);
  cyl(bottle,trim,0,.23,0,.26,.12,.26);cyl(bottle,trim,0,-.24,0,.26,.10,.26);
  o(bottle,ivory,-.055,.055,.11,.05,.17,.016,true);return bottle;
 }
 for(let i=0;i<3;i++)vial(body,-.34+i*.34,.92,-.99,[glow,'#f2bc6c','#85d9ef'][i],(i-1)*.13,.85);
 if(v===1){
  rounded(body,trim,.12,.64,-.84,.92,.40,.38);rounded(body,leather,.12,.68,-1.05,.75,.25,.09);
  rounded(body,trim,.12,.68,-1.11,.20,.20,.12);gem(body,glow,.12,.68,-1.19,.10,.14,.07);
 }else if(v===2){
  for(let i=0;i<5;i++)o(body,i%2?trim:shade,.18+Math.sin(i*1.4)*.36,.69+i*.12,-.67,.40,.28,.41);
  for(let i=0;i<3;i++)vial(body,-.40+i*.40,.63,-.97,glow,(i-1)*.19,.88);
 }else if(v===3){
  for(let i=0;i<3;i++){
   const sc=group(body,.24+i*.13,1.04,-.82);sc.rotation.z=.23+i*.13;cyl(sc,ivory,0,0,0,.17,.86,.17);cyl(sc,trim,0,.36,0,.20,.07,.20);cyl(sc,trim,0,-.36,0,.20,.07,.20);
  }
  rounded(body,cloth,-.22,.61,-.98,.47,.58,.27);rounded(body,trim,-.22,.61,-1.14,.42,.052,.14);
 }
 // Lanterna de essências: arma de silhueta inteiramente diferente de Félix.
 const gun=group(body,.78,.79,.36);
 o(gun,leather,0,.05,.06,.33,.37,.34);rod(gun,trim,.03,.10,.12,.12,.21,.39,.11);
 const lantern=group(gun,.12,-.08,.48);lantern.rotation.z=-.10;
 cyl(lantern,deep,0,-.23,0,.48,.14,.48);cyl(lantern,trim,0,-.15,0,.55,.10,.55);
 o(lantern,glow,0,.10,0,.45,.61,.45,true);o(lantern,ivory,-.10,.20,.19,.10,.23,.035,true);
 for(let j=0;j<4;j++){
  const ang=Math.PI*j/2+.40,x=Math.cos(ang)*.24,z=Math.sin(ang)*.24;
  rod(lantern,trim,x,-.11,z,x*.68,.39,z*.68,.065);
 }
 cyl(lantern,trim,0,.40,0,.47,.10,.47);cone(lantern,deep,0,.51,0,.41,.20,.41);
 ringlet(lantern,trim,0,.65,0,.25,.27,.25);
 if(v===1){rounded(lantern,trim,0,-.27,.03,.58,.15,.58);gem(lantern,glow,0,.53,0,.16,.24,.17);}
 if(v===2){for(let i=0;i<3;i++)o(lantern,trim,Math.cos(i*2.094)*.27,.02,Math.sin(i*2.094)*.27,.16,.43,.18);gem(lantern,ivory,0,.58,0,.20,.25,.20);}
 if(v===3){for(let i=0;i<4;i++)gem(lantern,trim,Math.cos(i*Math.PI/2)*.28,.24,Math.sin(i*Math.PI/2)*.28,.14,.25,.14);gem(lantern,glow,0,.63,0,.20,.34,.20);}
 return {a,body,head,legs,arms,gun};
};
