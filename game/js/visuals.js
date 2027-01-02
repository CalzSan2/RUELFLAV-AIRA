'use strict'
function weyRig(a,body,head,skin){
 const palettes=[['#ff5991','#fff4cc','#80442b'],['#9b68eb','#fff4ed','#952e74'],null,null,['#ef5444','#ffe691','#46755a'],['#3481e8','#72ffff','#172952'],['#82e98e','#fcca62','#5b3879'],['#f5c340','#fff4b3','#9d3860']]
 const [berry,cream,choco]=palettes[skin]||palettes[0],ink='#312038'
 const legs=[],gun=group(body,.66,.85,.38)
 const box=(g,c,x,y,z,w,b,d)=>{const m=shape(g,'box',c,x,y,z,w,b,d);if(!skin&&g===head)m.geometry=round61();return m;}
 const orb=(g,c,x,y,z,r)=>shape(g,'orb',c,x,y,z,r,r,r)
 head.position.y=1.4
 // Papel dobrado, três camadas, carinha e um canudo com cotovelo.
 box(head,choco,0,-.61,0,1.3,.47,.95)
 box(head,cream,0,-.13,0,1.31,.55,.96)
 box(head,berry,0,.45,0,1.31,.64,.96)
 for(const side of [-1,1]){
   box(head,side<0?berry:cream,0,.91,side*.22,1.31,.094,.65).rotation.x=side*.76
   box(head,choco,side*.44,.05,.49,.1,.19,.04)
   if(!skin){
    const eyePad=seatEye800(head,side*.305,.28,.485);
    shape(eyePad,'orb',ink,0,0,-.005,.30,.31,.07);
    shape(eyePad,'orb','#fff7dd',0,0,.025,.25,.26,.045);
    shape(eyePad,'orb','#a44558',0,-.01,.050,.16,.18,.022);
    shape(eyePad,'orb',ink,0,-.01,.067,.095,.13,.014);
    shape(eyePad,'orb','#ffffff',-.047,.055,.081,.062,.066,.010,true);
    const brow=shape(head,'orb','#a83254',side*.305,.485,.52,.28,.085,.055);brow.rotation.z=-side*.14;
   }else{orb(head,ink,side*.305,.28,.485,.207);orb(head,'white',side*.305-.027,.323,.578,.077);}
   const blush=orb(head,'#ff93a6',side*.432,.109,.486,.132);blush.scale.y=.52
   const leg=group(a,.316*side,.43,0);legs.push(leg)
   box(leg,ink,0,-.065,0,.19,.37,.19)
   box(leg,cream,0,-.223,.094,.48,.265,.615)
   box(leg,berry,0,-.324,.1,.52,.104,.64)
   orb(body,choco,side*.68,1.14,.03,.34)
   if(side<0)orb(body,cream,-.77,1,.29,.38)
 }
 box(head,cream,0,1.17,0,1.31,.17,.117)
 if(!skin){
  const key='weySmile800';let geo=geometries[key];if(!geo){const m=new T.Shape();m.moveTo(-.20,.07);m.quadraticCurveTo(0,.005,.20,.07);m.quadraticCurveTo(.17,-.18,0,-.18);m.quadraticCurveTo(-.17,-.18,-.20,.07);geo=new T.ExtrudeGeometry(m,{depth:.036,bevelEnabled:true,bevelSize:.016,bevelThickness:.012,bevelSegments:2,curveSegments:10});geometries[key]=geo;}
  const smile=shape(head,'box',ink,0,.03,.51,1,1,1);smile.geometry=geo;shape(head,'orb','#ed7b93',0,-.09,.564,.19,.09,.038);
  // Fruit ornament and plump mitten aimed at the signature splash launcher.
  orb(head,'#ec3c4e',.37,.86,.30,.23);
  shape(head,'orb','#418a46',.43,1.00,.30,.22,.10,.11).rotation.z=.55;
 }else{box(head,ink,0,.018,.497,.246,.074,.042);box(head,ink,.119,.06,.496,.06,.1,.042);}
 for(let i=0;i<3;i++)orb(head,A.flavors[i],(i-1)*.21,-.5,.49,.225)
 for(let i=0;i<6;i++)box(head,i%2?'#fff':berry,-.395,1.175+i*.091,-.12,.132,.099,.132)
 box(head,berry,-.568,1.644,-.12,.486,.128,.13).rotation.z=-.38
 shape(gun,'cyl',choco,0,.17,.14,.4,.72,.4).rotation.x=Math.PI/2
 for(let i=0;i<3;i++)orb(gun,A.flavors[i],(i-1)*.107,.17,.526,.125)
 if(skin===1)orb(head,'#e71b40',.33,1.27,0,.39)
 if(skin===4){box(head,cream,0,.72,.47,1.5,.082,.42);box(body,'#87512f',-.74,1,-.4,.46,.91,.55)}
 if(skin===5){box(head,ink,0,.33,.526,1.43,.36,.18);box(head,cream,0,.33,.633,1.1,.1,.04)}
 if(skin===6)shape(head,'cone',choco,.22,1.42,0,.93,.98,.83)
 if(skin===7)for(let i=0;i<4;i++)shape(head,'cone','#ffcb20',i*.25-.14,1.2,.26,.38,.64,.3)
 return {a,body,head,legs,gun}
}
// Identidade 3D: formas de brinquedo esculpidas e silhuetas legíveis na arena.
// Cada parte é cacheada por personagem/skin/forma/LOD. Não muda atributos do jogo.
const identityPalette703={
 0:[
  ['#ef782c','#ffe7be','#18283c','#2466bf','#ef363e','#ffc34f'],
  ['#48bccf','#e9fff4','#213c56','#2b4c91','#c956c1','#6cecff'],
  ['#edac45','#fff0cf','#322443','#784bd0','#f5c95b','#ffea8f'],
  null,
  ['#f88834','#fff0d1','#2f292c','#d65b2d','#fcfcf4','#84efc1'],
  ['#dfa453','#fff2c7','#222747','#152d48','#27e3e6','#f0c36b'],
  ['#e47738','#ffe7c8','#29303e','#efeee5','#2d82dd','#f4c85d'],
  ['#e95833','#ffeac8','#412534','#b62447','#ffc84c','#ff7b2e'],
  ['#815ce4','#f1efff','#282044','#402878','#2ef0e0','#bd95ff']],
 3:[
  ['#f04b39','#ffd29c','#92342f','#c2513b','#fff0c3','#ff9e40'],
  ['#58c4f5','#e6f9ff','#2c649e','#3474be','#e3f8ff','#8cefff'],
  null,['#b63d2b','#f9ad43','#5d2532','#6e2824','#ffcd61','#ff6a31'],
  ['#df333f','#ffd3a4','#7c2934','#9c4042','#a4ef6d','#43be54'],
  ['#76be58','#def3b5','#407144','#66a14f','#ffdda6','#d6f76c'],
  ['#526cc4','#f9db80','#30356d','#4f41a5','#fce888','#7aeaff'],
  ['#299c7e','#e9f5bb','#176653','#277c72','#ffd68e','#83e5b2'],
  ['#513785','#dac5ff','#2f234e','#3c2863','#6ffffe','#c975ff']],
 6:[
  ['#fdb82c','#ffe0a4','#25415c','#316cc1','#fa748b','#efe8d5'],
  ['#f182ad','#ffe5c5','#4b355b','#488bc8','#ffc0c9','#b2eeea'],
  null,null,
  ['#c92f49','#f5dfba','#44304b','#ff9b51','#dc3b65','#f8e4b6'],
  ['#263d60','#e7cfa5','#182740','#254a65','#eec75d','#f4d57a'],
  ['#a75e40','#fce3b5','#55392a','#2cb8af','#a1e5bf','#91d9e0'],
  ['#f4ad24','#ffe0a8','#233553','#325fbd','#f87b99','#f3ecda'],
  ['#483574','#c8a1ff','#251a48','#3a3071','#ef9cf9','#9bf8ef']]
}
const identityGeo703=new Map()
function identityMat703(c){
 const k='identity703/'+c
 return materials[k]??=new T.MeshStandardMaterial({color:c,roughness:.59,metalness:.045,side:T.DoubleSide})
}
function identityHex703(parent,c,centerY,height,top,bottom,z=0,x=0){
 const key=['hex703',height,top,bottom].join('/')
 let geo=identityGeo703.get(key)
 if(!geo){geo=new T.CylinderGeometry(top,bottom,height,6,1,false,Math.PI/6);identityGeo703.set(key,geo)}
 const mesh=new T.Mesh(geo,identityMat703(c));mesh.position.set(x,centerY,z);parent.add(mesh);return mesh
}
function identityWing703(parent,side,c,key,low){
 let geo=identityGeo703.get(key)
 if(!geo){
   const s=side,shape=new T.Shape()
   shape.moveTo(0,0);shape.quadraticCurveTo(s*.19,.49,s*.59,.64)
   shape.quadraticCurveTo(s*.83,.74,s*.94,.43)
   shape.quadraticCurveTo(s*.75,.34,s*.82,-.27)
   shape.quadraticCurveTo(s*.59,-.005,s*.49,-.38)
   shape.quadraticCurveTo(s*.32,-.08,s*.20,-.35);shape.lineTo(0,0)
   geo=new T.ExtrudeGeometry(shape,{depth:.045,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.023,bevelThickness:.018,curveSegments:low?4:9})
   identityGeo703.set(key,geo)
 }
 parent.add(new T.Mesh(geo,identityMat703(c)))
}
function identityRig703(parent,id,skin,low,evolved=false){
 const a=group(parent),body=group(a),head=group(body,0,id===6?1.19:1.55,0),legs=[],arms=[],motion=[]
 const key=['identity703',id,skin,Number(low),Number(evolved)].join('/')
 const palette=identityPalette703[id][skin]||identityPalette703[id][0]
 let [main,cream,ink,cloth,accent,metal]=palette
 if(evolved){
   if(id===0){cloth='#243776';accent='#47e7fa';metal='#f0d68d'}
   if(id===3){main='#8f2d30';ink='#512131';cloth='#753141';accent='#ffb84d';metal='#ffe5ad';cream='#e8a460'}
   if(id===6){main='#4d3f86';ink='#271b51';cloth='#40255f';accent='#ae7bff';metal='#ffca73';cream='#e6c4a6'}
 }
 const white='#fff8ea',black='#241b32',shade=tone60(main,.78),light=tone60(main,1.16),iris=evolved?'#bf8aff':id===0?'#8c451e':id===3?'#f6a735':'#433478'
 const craft=(joint,name,build)=>cast60(joint,key+'/'+name,build,low)
 const gun=group(body,id===6?.77:id===0?.52:.43,id===6?1.11:.79,.4)
 for(const side of [-1,1]){
   const foot=group(a,(id===6?.31:.29)*side,.42,.02);legs.push(foot)
   craft(foot,'foot'+side,({oval,link,seam})=>{
     if(id===3){
       oval(main,0,-.095,0,.34,.48,.36)
       oval(main,0,-.257,.14,.52,.33,.64)
       for(let i=0;i<3;i++){const x=(i-1)*.125;oval(cream,x,-.273,.39,.107,.11,.225)}
       oval(shade,0,-.145,-.09,.3,.13,.24)
     }else{
       oval(ink,0,-.09,0,.29,.42,.28);oval(cloth,0,-.229,.115,.47,.31,.64)
       oval(metal,0,-.34,.124,.474,.119,.658);oval(black,0,-.379,.1,.47,.08,.648)
       oval(accent,0,-.168,.313,.289,.145,.214)
       if(id===0)for(let i=0;i<2;i++)seam(metal,.014,[-.121,-.17+i*.073,.38],[0,-.16+i*.073,.436],[.121,-.17+i*.073,.38])
     }
   })
   const arm=group(body,side*(id===6?.47:.50),id===6?1.11:.91,.00);arms.push(arm)
   craft(arm,'arm'+side,({oval,link,seam})=>{
     const c=id===3?main:id===0?cloth:ink
     link(c,id===3?.27:.29,[0,.01,0],[side*.19,-.32,.10])
     oval(id===6?cloth:id===3?main:ink,side*.188,-.32,.13,.395,.38,.38)
     if(id===3){for(let j=0;j<3;j++)oval(cream,side*.188+(j-1)*.08,-.40,.239,.077,.146,.119)}
     else{oval(metal,side*.15,-.23,.09,.317,.1,.31);for(let j=0;j<3;j++)oval(id===0?cream:white,side*.20+(j-1)*.084,-.392,.231,.09,.12,.10)}
   })
 }
 if(id===0){
   // The oversized fox ears, triangular cream ruff, black snout and brush
   // remain visible beneath each pilot outfit. Goggles sit above the eyes.
   craft(body,'foxSuit',({oval,sculpt,link,seam,small})=>{
     sculpt(cloth,[[.35,.14,.12],[.42,.36,.31],[.57,.443,.365],[.82,.45,.365],[1.01,.385,.29],[1.21,.25,.206],[1.27,.08,.07]])
     oval(cream,0,1.035,.265,.55,.57,.24)
     oval(accent,0,1.174,0,.85,.20,.77)
     link(accent, .18,[-.28,1.10,.22],[-.38,.66,.363]);link(accent,.165,[-.31,.73,.37],[-.55,.50,.235])
     seam(metal,.025,[0,.52,.371],[0,.74,.407],[0,1.0,.332])
     for(const x of [-.237,.237]){oval(ink,x,.84,.37,.25,.25,.09);oval(metal,x,.84,.409,.13,.13,.043)}
     oval(ink,0,.507,.34,.75,.14,.19);oval(metal,0,.515,.463,.206,.17,.055)
     if(skin===5||skin===6||skin===7||skin===8||evolved){
       for(const s of [-1,1]){
         oval(ink,s*.24,.88,-.31,.45,.72,.43);oval(metal,s*.24,.93,-.46,.33,.57,.22)
         oval(accent,s*.24,1.07,-.55,.24,.20,.13)
       }
     }
     if(skin===4)for(const s of [-1,1])seam(white,.054,[s*.30,.49,.37],[s*.30,.78,.39],[s*.32,1.0,.24])
     if(skin===2||skin===7||skin===8||evolved)oval(metal,0,1.04,.40,.28,.20,.13)
   })
   craft(head,'foxHead',({oval,sculpt,link,seam})=>{
     sculpt(main,[[-.545,.017,.02,.21],[-.484,.245,.25,.16],[-.35,.45,.45,.06],[-.08,.645,.52,0],[.18,.638,.49,0],[.40,.535,.42,-.024],[.57,.34,.30,-.055],[.65,.02,.015,-.072]])
     // Distinct tapered muzzle and fluffy cheek patches.
     for(const s of [-1,1]){
       oval(cream,s*.285,-.259,.405,.64,.409,.455,-s*.18)
       oval(main,s*.53,-.16,.13,.34,.31,.40,s*.35)
       link(cream,.23,[s*.31,-.27,.38],[s*.586,-.13,.23]);link(cream,.18,[s*.33,-.29,.42],[s*.53,-.36,.21])
       oval(cream,s*.18,-.125,.425,.42,.53,.27,s*.11)
       oval(black,s*.245,.135,.515,.39,.455,.151,s*.11)
       oval(white,s*.245,.14,.563,.315,.358,.13,s*.10)
       iris60({oval},s*.223,.13,.632,.134,iris)
       seam(ink,.027,[s*.08,.36,.497],[s*.225,.41,.505],[s*.364,.37,.435])
       oval('#ed9f85',s*.424,-.22,.562,.17,.089,.055)
       // Little face markings on cheeks make the muzzle pop at match scale.
       for(let j=0;j<3;j++)oval(shade,s*(.326+j*.062),-.17+(j%2)*.042,.567-j*.032,.033,.037,.025)
       const y=.54
       oval(ink,s*.26,y,.370,.476,.22,.259)
       oval(metal,s*.26,y+.02,.459,.407,.18,.18)
       oval(skin===5?'#3994a9':accent,s*.26,y+.022,.55,.319,.128,.057)
       oval(white,s*.32,y+.056,.582,.105,.038,.025)
     }
     seam(ink,.058,[-.45,.54,.40],[-.61,.40,.20],[-.51,.24,-.32]);seam(ink,.058,[.45,.54,.40],[.61,.40,.20],[.51,.24,-.32])
     link(metal,.065,[-.08,.54,.50],[.08,.54,.50])
     oval(cream,0,-.275,.625,.60,.35,.51)
     oval(black,0,-.173,.849,.28,.18,.20)
     oval('#fff',-.052,-.128,.931,.066,.041,.026)
     seam(ink,.025,[0,-.235,.824],[0,-.314,.805],[-.094,-.349,.79],[-.20,-.29,.742])
     seam(ink,.025,[0,-.314,.805],[.094,-.349,.79],[.20,-.29,.742])
     for(const s of [-1,1])oval(cream,s*.17,-.398,.616,.34,.19,.31)
   })
   for(const s of [-1,1]){
     const ear=group(head,s*.40,.43,-.03);ear.rotation.z=-s*.32
     craft(ear,'foxEar'+s,({sculpt,oval})=>{
       sculpt(main,[[0,.21,.14],[.11,.245,.185],[.32,.20,.151],[.55,.128,.10],[.75,.055,.052],[.829,.004,.006]])
       sculpt(ink,[[.48,.146,.114],[.62,.101,.079],[.75,.057,.053],[.845,0,0]])
       sculpt('#eeb8a6',[[.06,.091,.035,.164],[.18,.15,.038,.168],[.38,.092,.028,.13],[.57,.016,.014,.086],[.60,0,0,.075]])
       if(skin===4||skin===5||evolved)oval(metal,0,.095,.153,.286,.115,.102)
     })
     motion.push((t,p)=>ear.rotation.z=-s*(.32+.055*Math.sin(t*2.3+s)+.1*Math.max(0,p?.casting||0)))
   }
   const tail=group(body,-.05,.47,-.26)
   craft(tail,'brushTail',({sculpt,link,oval})=>{
     sculpt(main,[[0,.11,.12,-.13],[.11,.16,.21,-.29,-.01],[.31,.26,.33,-.49,-.19],[.56,.32,.39,-.61,-.43],[.79,.28,.32,-.55,-.62],[.99,.16,.18,-.35,-.75],[1.16,0,0,-.16,-.81]])
     sculpt(cream,[[.66,.32,.39,-.592,-.54],[.80,.295,.35,-.545,-.625],[1.00,.174,.205,-.343,-.75],[1.16,.004,.002,-.152,-.81]])
     link(light,.134,[-.17,.32,-.53],[-.40,.57,-.73])
   })
   motion.push((t,p)=>{tail.rotation.y=.18*Math.sin(t*2.95)+(p?.walk?.12:0)*Math.sin(t*7.5);tail.rotation.z=.07*Math.sin(t*3)})
   craft(gun,'pilotCore',({oval,link,seam})=>{
     oval(ink,.11,-.02,.22,.38,.37,.65);oval(cloth,.11,-.02,.31,.353,.309,.57)
     oval(metal,.11,.015,.48,.36,.36,.20);oval(accent,.11,.02,.58,.249,.255,.103)
     oval(evolved?'#91f5ff':'#67d5ff',.11,.02,.636,.153,.164,.06)
     for(let i=0;i<2;i++)seam(metal,.019,[-.02+i*.25,.123,.22],[-.01+i*.25,.128,.405])
   })
 }else if(id===3){
   // Reptile snout, curled tapered tail, fangs, twin horns, scales and bat membranes.
   craft(body,'dragonBody',({sculpt,oval,seam})=>{
     sculpt(main,[[.32,.06,.11],[.39,.30,.27],[.56,.5,.42],[.82,.54,.46],[1.03,.48,.39],[1.24,.27,.24],[1.29,.1,.09]])
     oval(cream,0,.73,.31,.70,.84,.41)
     for(let j=0;j<4;j++){const y=.46+j*.165;seam(shade,.021,[-.29+j*.014,y,.448],[0,y-.04,.54],[.29-j*.014,y,.448])}
     for(const s of [-1,1])for(let j=0;j<3;j++)oval(light,s*(.407+.035*Math.sin(j)),.59+j*.18,.20,.15,.092,.104,s*.38)
     if(skin===6||skin===7||skin===8||evolved){oval(accent,0,1.03,.52,.29,.26,.13);oval(white,0,1.07,.571,.088,.079,.045)}
   })
   craft(head,'dragonHead',({oval,sculpt,link,seam})=>{
     sculpt(main,[[-.49,.018,.03,.25],[-.41,.336,.33,.17],[-.24,.54,.53,.06],[.00,.70,.575,-.022],[.28,.626,.49,-.03],[.47,.46,.38,-.07],[.58,.23,.20,-.10],[.63,.005,.005,-.10]])
     // Broad crocodilian/chibi muzzle, true projection and two dark nostrils.
     oval(main,0,-.069,.51,.96,.54,.72)
     oval(light,0,-.018,.663,.84,.374,.49)
     oval(cream,0,-.33,.535,.87,.29,.53)
     seam(ink,.027,[-.415,-.212,.311],[-.34,-.23,.668],[0,-.262,.845],[.34,-.23,.668],[.415,-.212,.311])
     for(const s of [-1,1]){
       oval(shade,s*.227,.05,.881,.162,.121,.07,s*.2)
       oval(ink,s*.227,.057,.924,.115,.076,.026,s*.3)
       oval(light,s*.211,.098,.934,.071,.039,.024)
       oval(black,s*.28,.197,.405,.465,.47,.21,s*.13)
       oval(white,s*.28,.20,.49,.389,.397,.171,s*.13)
       oval(iris,s*.271,.205,.574,.222,.276,.103)
       oval(ink,s*.273,.205,.629,.098,.241,.06)
       oval(white,s*.242,.279,.666,.081,.077,.014)
       link(main,.132,[s*.065,.41,.45],[s*.449,.38,.315])
       oval(light,s*.467,-.09,.404,.19,.143,.134)
       sculpt(cream,[[-.40,.005,.006,.64,s*.30],[-.25,.086,.07,.69,s*.30],[-.17,.075,.07,.67,s*.31]])
       // Side frill scales and soft golden horn.
       for(let j=0;j<3;j++)oval(skin===5?'#b4df77':accent,s*(.59+.039*j),.25-.18*j,-.09,.29,.24,.39,-s*(.35+.19*j))
       if(skin===7)seam(accent,.026,[s*.34,-.22,.74],[s*.56,-.30,.65],[s*.77,-.17,.56])
     }
     for(let j=0;j<3;j++)oval(light,0,.34+j*.07,-.32+j*.15,.22,.15,.18)
   })
   for(const s of [-1,1]){
     const horn=group(head,s*.39,.35,-.13);horn.rotation.z=-s*.29
     craft(horn,'curvedHorn'+s,({sculpt,oval,seam})=>{
       sculpt(metal,[[0,.17,.16],[.10,.18,.16],[.24,.145,.138,-.026],[.44,.112,.098,-.075],[.62,.06,.054,-.16],[.76,0,0,-.22]])
       for(let j=0;j<2;j++)oval(cream,0,.12+j*.12,-.019-j*.026,.30-j*.042,.069,.27-j*.03)
     })
     const wing=group(body,s*.41,1.12,-.40);wing.rotation.y=s*.28;wing.rotation.z=s*.10
     identityWing703(wing,s,cloth,key+'/membrane'+s,low)
     craft(wing,'wingSpar'+s,({seam,oval})=>{
       seam(main,.066,[0,0,0],[s*.25,.47,.02],[s*.59,.66,.025],[s*.94,.43,.02])
       seam(accent,.027,[0,0,.06],[s*.45,.135,.06],[s*.82,-.27,.035]);seam(accent,.027,[0,0,.06],[s*.30,.10,.07],[s*.49,-.38,.04])
       oval(metal,s*.59,.64,.06,.12,.12,.11)
     })
     motion.push((t,p)=>{const f=Math.max(p?.burst||0,p?.casting||0);wing.rotation.y=s*(.28+.13*Math.sin(t*4.1)+f*.5);wing.rotation.z=s*(.10+.10*Math.sin(t*4.1)+f*.36)})
   }
   const tail=group(body,.08,.49,-.30)
   craft(tail,'dragonTail',({sculpt,oval,link})=>{
     sculpt(main,[[0,.205,.23,-.09],[.1,.21,.275,-.31,.03],[.27,.18,.27,-.56,.20],[.46,.13,.21,-.77,.42],[.66,.085,.14,-.76,.58],[.84,.037,.07,-.61,.66],[.91,0,0,-.46,.70]])
     for(let j=0;j<4;j++)link(accent,.16,[j*.12,.23+j*.14,-.43-j*.085],[j*.16,.44+j*.13,-.51-j*.075])
     oval(main,.652,.81,-.64,.15,.22,.28,.53)
   })
   motion.push((t,p)=>{tail.rotation.y=.19*Math.sin(t*3.0);tail.rotation.z=.11*Math.sin(t*3.2)})
   craft(gun,'dragonEmber',({oval,link})=>{
     oval(main,.055,-.06,.08,.35,.35,.38)
     for(let j=0;j<3;j++)oval(cream,.055+(j-1)*.08,-.124,.215,.075,.15,.13)
     if(evolved||skin===8){oval(accent,.06,.06,.155,.16,.18,.18)}
   })
 }else{
   // One continuous faceted pencil: lacquered wood, exposed wooden cone,
   // graphite point, ribbed metal ferrule, eraser. No humanoid head/body shell.
   identityHex703(head,main,.34,1.30,.50,.50)
   identityHex703(head,light,1.012,.045,.506,.502)
   identityHex703(head,shade,-.333,.07,.50,.509)
   const woodTop=1.055
   if(skin===4){
     identityHex703(head,main,1.27,.43,.22,.50);identityHex703(head,main,1.49,.09,.09,.22)
     identityHex703(head,cream,.78,.135,.506,.505)
   }else if(skin===5){
     identityHex703(head,metal,1.21,.32,.34,.50);identityHex703(head,metal,1.51,.28,0,.34)
     craft(head,'inkNib',({oval,seam})=>{oval(ink,0,1.29,.333,.112,.155,.06);seam(ink,.016,[0,1.29,.366],[0,1.43,.19],[0,1.62,.016])})
   }else if(skin===6){
     identityHex703(head,metal,1.107,.17,.444,.50)
     craft(head,'brushTuft',({sculpt,link})=>{
       sculpt(cream,[[1.18,.44,.43],[1.33,.333,.32],[1.52,.24,.21],[1.74,.08,.065],[1.86,0,0]])
       for(let j=-3;j<=3;j++)link(accent,.11,[j*.09,1.31,.23],[j*.031,1.69,.046])
     })
   }else{
     identityHex703(head,cream,1.28,.50,.10,.50)
     identityHex703(head,ink,1.59,.24,0,.185)
     if(skin===8||evolved)identityHex703(head,metal,1.057,.085,.518,.518)
     craft(head,'woodGrain',({seam})=>{
       if(!low)for(const side of [-1,1])for(let j=0;j<2;j++)seam(tone60(cream,.81),.012,[side*(.12+.13*j),1.064,.421],[side*(.085+.07*j),1.25,.262],[side*.048,1.44,.112])
     })
   }
   // Fine rim edge plus three visible ferrule grooves, eraser is unmistakably pink on the base.
   identityHex703(head,metal,-.45,.195,.517,.517)
   for(let j=0;j<3;j++)identityHex703(head,tone60(metal,.67),-.39-j*.065,.025,.523,.523)
   identityHex703(head,accent,-.64,.19,.50,.48)
   identityHex703(head,tone60(accent,.88),-.751,.064,.48,.449)
   craft(head,'pencilExpression',({oval,seam,link})=>{
     const z=.433
     for(const s of [-1,1]){
       oval(ink,s*.214,.43,z,.365,.50,.115,s*.095)
       oval(white,s*.214,.426,z+.055,.299,.421,.099,s*.09)
       iris60({oval},s*.199,.416,z+.12,.139,iris)
       seam(ink,.023,[s*.072,.738,z],[s*.235,.777,z],[s*.369,.735,z-.055])
       oval(skin===8?'#d9a7fc':'#fa8a92',s*.303,.136,z+.022,.158,.092,.044)
     }
     seam(ink,.025,[-.17,.155,z+.031],[-.08,.089,z+.073],[.08,.082,z+.073],[.17,.153,z+.031])
     oval(cream,0,.125,z+.055,.209,.053,.05)
     for(const s of [-1,1])seam(light,.020,[s*.30,-.245,.425],[s*.30,.065,.431],[s*.30,.22,.425])
     if(skin===4||skin===7||skin===8||evolved){
       for(let i=0;i<4;i++)seam(i%2?metal:shade,.024,[-.22,-.20+i*.043,z+.036],[.22,-.2+i*.043,z+.036])
     }
     if(skin===5)oval(metal,-.31,.836,z,.105,.243,.13)
   })
   if(skin===7||evolved)craft(body,'architectRule',({oval,link,seam})=>{
     link(metal,.15,[-.59,.58,-.24],[-.84,1.76,-.28])
     for(let j=0;j<6;j++)link(ink,.026,[-.59-.041*j,.66+.17*j,-.14],[-.53-.041*j,.65+.17*j,-.14])
   })
   craft(gun,'drawingTool',({oval,sculpt,link})=>{
     sculpt(main,[[-.51,.116,.113],[-.43,.155,.15],[.48,.155,.15],[.54,.11,.10]])
     sculpt(cream,[[.48,.155,.15],[.73,.055,.052]])
     sculpt(ink,[[.70,.067,.065],[.88,0,0]])
     sculpt(metal,[[-.50,.17,.16],[-.37,.17,.16]])
     oval(accent,0,-.57,0,.30,.17,.29)
     oval(cloth,-.08,-.04,.06,.37,.29,.32)
   })
 }
 if(evolved){
   craft(body,'evolutionBadge',({oval,link,seam})=>{
     const y=id===6?1.15:.89,x=id===6?.53:0,z=id===6?.07:.51
     oval(ink,x,y,z,.26,.29,.14);oval(metal,x,y,z+.075,.215,.237,.11)
     oval(A.evoForms[id][2],x,y,z+.12,.124,.169,.08)
     for(let i=0;i<3;i++)oval(white,x,y+.04*i-.04,z+.166,.04,.035,.018)
   })
 }
 if(evolved){
   // Integrated signature gear makes each Ascensão distinctly recognizable:
   // airframe on Finn, lava seams on Brasa, engraved astral core on Grol.
   if(id===0){
     for(const side of [-1,1])craft(body,'auroraFin'+side,({oval,link,seam})=>{
       const x=side*.35
       oval('#293962',x,1.01,-.50,.49,.63,.30)
       link('#e8c47e',.19,[x,.96,-.58],[side*.86,1.49,-.62])
       link('#45eafa',.105,[side*.49,1.10,-.64],[side*.82,1.43,-.66])
       oval('#eef8ff',side*.83,1.42,-.603,.12,.12,.09)
       seam('#48d4e9',.020,[side*.29,.67,.353],[side*.34,.89,.299],[side*.25,1.09,.284])
     })
     craft(head,'auroraCrest',({oval,seam})=>{
       oval('#223461',0,.605,-.04,.26,.24,.28)
       oval('#e9c984',0,.625,.038,.214,.17,.16)
       oval('#57eaff',0,.637,.125,.114,.13,.064)
     })
   }else if(id===3){
     craft(head,'realCaldeira',({oval,sculpt,seam})=>{
       sculpt('#8b4729',[[.43,.23,.15,.15],[.51,.27,.16,.15],[.58,.20,.12,.15]])
       for(const side of [-1,0,1]){
         const x=side*.16,y=.60+(side===0?.10:0)
         sculpt('#f4c86d',[[.51,.09,.07,.21,x],[y,.072,.055,.21,x],[y+.12,0,0,.19,x]])
       }
       oval('#ff7543',0,.567,.329,.154,.19,.08)
     })
     craft(body,'caldeiraRunes',({seam,oval})=>{
       for(const side of [-1,1]){
         seam('#ffb445',.024,[side*.39,.52,.23],[side*.44,.70,.29],[side*.37,.77,.34],[side*.45,.91,.23],[side*.36,1.08,.22])
         oval('#ffcb72',side*.37,.77,.367,.063,.063,.029)
       }
     })
   }else{
     craft(head,'astralGlyph',({oval,seam})=>{
       const z=.465
       for(const side of [-1,1])seam('#f5c978',.020,[side*.32,.13,z],[side*.29,-.02,z],[side*.14,-.10,z+.028])
       oval('#d19cff',0,-.087,z+.035,.19,.19,.052)
       oval('#f6eaff',0,-.087,z+.064,.079,.082,.028)
     })
   }
 }
 const idle=(t,p)=>{
   const walk=p?.walk?Math.sin(poseStride703(p,t))*.20:0,cast=Math.max(0,p?.casting||0)
   for(let i=0;i<arms.length;i++){
     const s=i?1:-1;arms[i].rotation.x=s*walk-(s>0?.52:.17)*cast
     arms[i].rotation.z=s*(.095+.052*Math.sin(t*2.8)+.14*cast)
   }
   for(const fn of motion)fn(t,p)
 }
 return {a,body,head,gun,legs,arms,trio702:idle,identity703:id}
}
function poseStride703(p,t){return Number.isFinite(p?.angle)?t*8+p.angle:t*7}

// Uniform finish across the costume catalogue. Every individual skin keeps its
// geometry/palette/identity; only matte fabric and metal responses are polished.
// Cache the variants to avoid new materials for each match or lobby render.
const costumeFinish703=new WeakMap()
function polishCostume703(o,id,skin){
 if(!skin||id===8&&skin===8)return o
 const tier=A.looks(id).find(l=>l.i===skin)?.tier||'Rara'
 const [rough,metal]=({Comum:[.50,.08],Rara:[.47,.11],'Épica':[.44,.17],'Mítica':[.42,.20],'Lendária':[.39,.26],Secreta:[.40,.23],'Mega Rara':[.38,.27]})[tier]||[.47,.11]
 o.a.traverse(m=>{
   const mat=m.material
   if(!m.isMesh||!mat?.isMeshStandardMaterial||mat.transparent||mat.map||mat.wireframe)return
   let variants=costumeFinish703.get(mat)
   if(!variants){variants=new Map();costumeFinish703.set(mat,variants)}
   let variant=variants.get(tier)
   if(!variant){
     variant=mat.clone()
     variant.roughness=.72*mat.roughness+.28*rough
     variant.metalness=.76*mat.metalness+.24*Math.max(mat.metalness,metal)
     variants.set(tier,variant)
   }
   m.material=variant
 })
 return o
}
const legacyXunks802=new Set([0,3,5,6,7,8,11]);let legacyAppearance802=false;
// A living inverted hand: wrist up, palm face, two real finger legs down.
function dedeRig901(parent,variant=0,evolved=false){
 const a=group(parent),body=group(a),head=group(body,0,1.37,0),gun=group(body),legs=[],joints=[];
 const palettes=[
 ['#f4a96c','#ffc58c','#d58050','#fff0d5','#224b81','#facd58','#25304a'],
 ['#c64b3e','#e96e58','#752b2b','#f9d7b2','#292d48','#ffba54','#301d2a'],
 ['#67b9de','#bff4ff','#3e80ba','#e8fbff','#16466a','#9df9ff','#24405c'],
 ['#325168','#56778b','#203544','#b7ffdf','#1f273f','#4affbd','#162b3c'],
 ['#8974b3','#bdadd9','#53436e','#f0dfeb','#392844','#e5b66c','#2c203c'],
 ['#e6ac4b','#ffe9a0','#bc762b','#fff3c1','#7f3230','#ffdb47','#513039']
 ];
 const evolvedPalettes=[
 ['#412b71','#8b72c0','#241a42','#f3e0b2','#32234e','#f5c85e','#201538'],
 ['#6e224f','#f77c96','#391a3b','#ffe0df','#392148','#fbc374','#25142e'],
 ['#284d8b','#78d5ff','#1b3263','#e7faff','#26346c','#e5c9ff','#151a40'],
 ['#245c72','#65ffe1','#1b2f4d','#ccffec','#292054','#ceb7ff','#182440'],
 ['#442d70','#c69aff','#2b1a50','#f6e8ff','#291a47','#f6ca79','#271535'],
 ['#823b57','#f7a962','#4a224b','#ffedce','#51234f','#ffde82','#381c36']
 ];
 const [skin,light,shadow,nail,blue,gold,dark]=(evolved?evolvedPalettes:palettes)[variant]||(evolved?evolvedPalettes:palettes)[0];
 const O=(g,c,x,y,z,w,h,d,lit=false)=>shape(g,'orb',c,x,y,z,w,h,d,lit),C=(g,c,x,y,z,w,h,d)=>shape(g,'cyl',c,x,y,z,w,h,d);
 // A fleshy palm with distinct heel/thenar and raised knuckles.
 O(head,skin,0,.10,0,evolved?1.49:1.52,1.26,.84);O(head,light,0,.14,.218,1.30,1.02,.49);O(head,shadow,-.49,.20,-.03,.45,.87,.68);O(head,skin,.46,.18,-.055,.47,.83,.62);
 O(head,skin,0,.83,-.03,.78,.76,.62);C(head,blue,0,.75,-.03,.86,.22,.68);C(head,gold,0,.64,-.03,.89,.065,.71);C(head,gold,0,.86,-.03,.89,.065,.71);
 O(head,light,0,1.03,-.03,.72,.36,.59);O(head,gold,0,.80,.36,.28,.25,.11);shape(head,'gem','#fff0ab',0,.80,.43,.17,.18,.07,true);
 // Thumb bends toward the lower palm, clearly attached to its own base.
 const thumb=group(head,-.58,.21,.06);thumb.rotation.z=-.62;O(thumb,skin,0,-.10,.04,.42,.52,.46);const th=group(thumb,0,-.25,.04);th.rotation.x=-.82;O(th,light,0,-.16,.07,.36,.46,.37);O(th,nail,0,-.23,.24,.23,.27,.08);O(th,'#fff6e8',-.04,-.19,.28,.075,.085,.022);
 // Ring and pinky folded toward the palm, on the opposite side from thumb.
 for(const [x,size,angle] of [[.39,.33,-.32],[.67,.28,-.46]]){const fold=group(head,x,-.25,-.01);fold.rotation.z=angle;O(fold,skin,0,-.08,.05,size,.42,.34);const curled=group(fold,0,-.12,.08);curled.rotation.x=1.15;O(curled,skin,0,-.11,.08,size*.95,.39,.32);O(curled,light,0,-.20,.16,size*.90,.25,.27);O(curled,nail,0,-.23,.28,size*.58,.18,.06);}
 // Middle finger and index are scaled individual phalanges, with three pivots.
 for(const [side,x,length] of [[-1,-.28,1.03],[1,.12,1.12]]){
  const hip=group(body,x+(evolved&&variant===0?side*.055:0),1.01,0);hip.name='dede901-finger-'+side;const upper=O(hip,skin,0,-.18,0,.36,.69,.32);
  const knuckle=group(hip,0,-.37,0);O(knuckle,skin,0,-.11,.01,.32,.52,.30);O(knuckle,shadow,0,-.01,.17,.22,.035,.023);const tip=group(knuckle,0,-.27,0);O(tip,skin,0,-.12,.03,.31,length-.64,.31);O(tip,nail,0,-.13,.18,.23,.28,.071);O(tip,'#fff6e8',-.042,-.11,.218,.073,.094,.020);O(tip,shadow,0,-.27,.03,.27,.12,.28);
  legs.push(hip);joints.push({hip,knuckle,tip});
 }
 // Expressive cartoon face embossed into palm; warm irises and clear eyebrows.
 const eyes=[];for(const side of [-1,1]){const eye=group(head,side*.255,.30,.431);if(evolved&&variant===0){ // The purple-eyed ascension language already used by Gente Boa/SHV.
  O(eye,'#390877',0,0,.015,.43,.47,.18,true);O(eye,'#a22cff',0,-.005,.096,.36,.39,.075,true);
  O(eye,'#efadff',0,-.065,.140,.28,.22,.035,true);O(eye,'#501093',side*.023,.005,.160,.16,.26,.036,true);
  O(eye,'#fff6ff',-.051,.093,.188,.085,.105,.025,true);
 }else{O(eye,'#fff9e9',0,0,0,evolved?.42:.40,evolved?.46:.43,.15);O(eye,variant===3?'#48eec4':variant===2?'#268ec0':variant===4?'#7661b8':'#835b36',side*.025,-.015,.067,.19,.25,.075);O(eye,evolved?'#422074':dark,side*.025,-.015,.106,evolved?.126:.10,evolved?.172:.155,.042);O(eye,'#ffffff',-.02,.055,.13,.052,.07,.022,true);}eyes.push(eye);const brow=O(head,dark,side*.25,.54,.453,.36,.093,.065);brow.rotation.z=side*.16;O(head,variant?shadow:'#ef9368',side*.42,.02,.365,.21,.10,.07);}
 O(head,shadow,0,.058,.478,.17,.14,.11);O(head,dark,0,-.105,.464,evolved?.40:.36,evolved?.25:.23,.10);O(head,'#f58b7f',0,-.159,.515,.19,.082,.034);O(head,'#ffefda',0,-.052,.515,.23,.073,.034);
 // Each costume is fitted around the inverted palm, never a replacement torso.
 const jewel=(g,c,x,y,z,w,h,d,tilt=0)=>{const o=shape(g,'gem',c,x,y,z,w,h,d,true);o.rotation.z=tilt;return o};
 const band=(g,c,y,width=.43)=>C(g,c,0,y,0,width,.105,width*.87);
 const stroke=(g,c,x,y,z,w,h,d,angle=0)=>{const m=O(g,c,x,y,z,w,h,d);m.rotation.z=angle;return m};
 if(variant===0){ // Sculpted thenar/palm lines clearly identify a living hand.
  stroke(head,shadow,-.47,-.07,.265,.075,.33,.06,-.39);
  stroke(head,shadow,.39,-.23,.245,.065,.23,.075,.55);
  O(head,gold,-.21,.76,.385,.07,.11,.06);O(head,gold,.21,.76,.385,.07,.11,.06);
 }

 if(variant===1){ // martial sports wraps, stitched across palm and fingers
  for(const y of [.63,.75,.87])C(head,y===.75?'#f2e1b9':'#ba3d36',0,y,-.03,.92,.075,.72);
  for(const {hip,knuckle} of joints){for(const y of [-.10,-.22])band(hip,'#e9d8bc',y,.40);band(knuckle,'#f7ead4',-.13,.35);O(knuckle,'#c6473f',0,-.10,.13,.29,.26,.10);}
  for(const side of [-1,1]){O(head,'#e8b2a3',side*.61,.05,.13,.19,.32,.14);for(let i=0;i<3;i++)shape(head,'box','#f8dbb6',side*.60,.03+i*.07,.221,.12,.024,.02).rotation.z=side*.22;}
  // Fighter's tied headband with rear hanging ribbons; wraps on the two legs.
  const tie=group(head,.38,.81,-.33);tie.rotation.z=.28;
  O(tie,'#ac2b3b',0,0,0,.38,.27,.35);
  stroke(tie,'#ed5450',.19,-.29,-.08,.23,.70,.14,-.43);stroke(tie,'#f17c60',-.08,-.26,-.17,.20,.59,.13,.27);
  for(const {hip,knuckle} of joints){O(hip,'#dccba8',0,-.12,.025,.45,.43,.39);for(const y of [-.09,-.24])band(hip,'#f7e7c0',y,.46);O(knuckle,'#b33e3e',0,-.10,.13,.34,.31,.18);}

 }else if(variant===2){ // rounded carved ice, crystals on attached knuckles
  for(const side of [-1,1]){jewel(head,'#b8f7ff',side*.59,.78,-.03,.25,.45,.28,side*.34);jewel(head,'#4bd4ff',side*.68,.41,.02,.17,.35,.23,side*.5);}
  C(head,'#e8feff',0,.92,-.03,.88,.11,.73);jewel(head,'#e8ffff',0,.89,.42,.32,.44,.16);
  for(const {hip,knuckle,tip} of joints){band(hip,'#98e9ff',-.09,.42);jewel(knuckle,'#bdfbff',0,-.10,.16,.25,.24,.13);band(tip,'#dafbff',-.05,.34);
   jewel(hip,'#8ce7ff',0,-.22,-.21,.31,.49,.31);jewel(tip,'#e1ffff',0,-.11,.18,.25,.27,.17);}
  for(const side of [-1,1]){const spike=group(head,side*.42,.65,-.30);spike.rotation.z=-side*.47;
   jewel(spike,'#3d9bd5',0,.11,0,.29,.62,.34);jewel(spike,'#c4f9ff',0,.40,.01,.23,.43,.25);
   jewel(head,'#a4f2ff',side*.54,.40,-.36,.26,.39,.27,side*.58);}

 }else if(variant===3){ // segmented neon glove, circuitry follows bends
  for(const y of [.63,.81,.94])C(head,'#192539',0,y,-.03,.94,.09,.75);
  for(const side of [-1,1]){for(let i=0;i<3;i++)O(head,i===1?'#ecfffc':'#4affbd',side*(.46+i*.04),.10+i*.11,.37-i*.044,.068,.068,.04,true);}
  O(head,'#1b253d',0,.84,.37,.43,.27,.12);for(let i=-1;i<=1;i++)shape(head,'box','#4affbd',i*.095,.84,.442,.058,.115,.024,true);
  for(const {hip,knuckle,tip} of joints){band(hip,'#1d2b3e',-.12,.43);band(hip,'#4affbd',-.20,.43);band(knuckle,'#36bfa1',-.20,.38);O(tip,'#a7ffe4',0,-.22,.17,.24,.11,.05,true);
   O(hip,'#20334a',0,-.17,.0,.46,.51,.42);C(hip,'#4affbd',0,-.30,.01,.47,.08,.41);O(knuckle,'#101e32',0,-.11,.17,.28,.33,.18);}
  const chip=group(head,0,.88,-.41);O(chip,'#172438',0,0,0,.74,.57,.24);O(chip,'#36bfa1',0,0,-.12,.54,.40,.15);O(chip,'#4affbd',0,.08,-.21,.30,.16,.07,true);
  for(const side of [-1,1]){const antenna=group(head,side*.41,.81,-.29);antenna.rotation.z=-side*.49;C(antenna,'#1c2940',0,.17,0,.105,.43,.105);O(antenna,'#4affbd',0,.39,0,.19,.19,.19,true);}

 }else if(variant===4){ // lacquer and cloth, crescent brooch and a tied cuff
  C(head,'#2e213d',0,.75,-.03,.98,.34,.79);C(head,'#dcb477',0,.94,-.03,1,.052,.81);
  for(const side of [-1,1]){const flap=O(head,'#3c2e53',side*.45,.71,-.15,.34,.42,.36);flap.rotation.z=side*.54;O(head,'#bb91d6',side*.38,.66,.30,.16,.08,.06);}
  const crescent=group(head,0,.80,.43);for(let i=0;i<7;i++){const a=-1.25+i*.40;O(crescent,'#ffe1a2',Math.cos(a)*.11-.04,Math.sin(a)*.13,0,.085,.09,.052,true);}
  for(const {hip,knuckle,tip} of joints){for(const y of [-.08,-.21])band(hip,'#44345b',y,.42);band(knuckle,'#e2bb70',-.10,.36);band(tip,'#604777',-.03,.33);O(hip,'#352640',0,-.16,-.035,.47,.49,.44);for(const y of [-.08,-.20])band(hip,'#b68a58',y,.47);}
  // Samurai crest and shoulder-length cloth lacing wrap the back of the hand.
  O(head,'#342740',0,.96,-.09,.96,.36,.73);
  for(const side of [-1,1]){const horn=group(head,side*.35,1.01,.07);horn.rotation.z=-side*.47;
   stroke(horn,'#e4bf70',0,.12,.13,.22,.44,.23,.08);jewel(horn,'#ffe4a0',0,.30,.14,.16,.30,.17);
   for(let i=0;i<3;i++)stroke(head,'#3e2d4c',side*(.49+i*.027),.55-i*.15,-.27,.29,.23,.48,-side*.14);}

 }else if(variant===5){ // royal solar bracer, inset plates and sculpted crest
  C(head,'#83322e',0,.78,-.03,1.00,.42,.81);for(const y of [.57,.96])C(head,'#ffdb58',0,y,-.03,1.05,.105,.86);
  for(let i=-2;i<=2;i++){const plate=O(head,'#ffd669',i*.19,1.03,-.01,.22,.30+(.13*(2-Math.abs(i))),.34);plate.rotation.z=-i*.12;jewel(head,i===0?'#fff4a1':'#fa9838',i*.19,1.10+(.05*(2-Math.abs(i))),.16,.14,.25,.08,-i*.12);}
  for(const side of [-1,1]){const plate=O(head,'#ffcc59',side*.60,.26,-.04,.22,.55,.62);plate.rotation.z=side*.12;jewel(head,'#f55b3f',side*.64,.33,.16,.15,.23,.10,side*.14);}
  for(const {hip,knuckle,tip} of joints){band(hip,'#8d342b',-.08,.44);band(hip,'#ffdb61',-.16,.46);O(knuckle,'#ffd86b',0,-.12,.15,.30,.34,.10);jewel(knuckle,'#ff6437',0,-.12,.22,.14,.20,.07);band(tip,'#f9d565',-.04,.35);O(hip,'#d79535',0,-.15,-.02,.45,.51,.41);}
  const sundial=group(head,0,.77,-.37);
  const disk=C(sundial,'#8f3929',0,0,0,.76,.14,.76);disk.rotation.x=Math.PI/2;
  const disc=C(sundial,'#ffcf56',0,0,-.085,.67,.10,.67);disc.rotation.x=Math.PI/2;
  for(let i=0;i<8;i++){const a=i*Math.PI/4;const beam=jewel(sundial,i%2?'#ffb32b':'#fff0a6',Math.sin(a)*.40,Math.cos(a)*.40,-.08,.17,.29,.13,-a);}
  for(const side of [-1,1])stroke(head,'#d9832e',side*.53,-.12,-.24,.28,.42,.52,side*.19);

 }
 if(evolved&&variant===0){ // Ritmo Imbatível: genuine ascension of a living hand.
  const ink='#211632',metal='#4a306e',edge='#f4c86a',alloy='#7954a5',lilac='#d58bff',pearl='#fff0cf',energy='#c99aff';
  // Flowing wrist/palm plates and seams evoke the sculpted normal AIRA ascension
  // language, not a skin crown. Each part is fixed to the moving palm or digit.
  const torus=(g,c,x,y,z,r,w,angle=0,start=0,sweep=Math.PI*2,lit=false)=>{
   const key='dede909-ring-'+r+'-'+w+'-'+sweep;let geo=geometries[key];
   if(!geo)geo=geometries[key]=new T.TorusGeometry(r,w,8,36,sweep);
   const m=shape(g,'orb',c,x,y,z,1,1,1,lit);m.geometry=geo;m.rotation.z=angle+start;return m;
  };
  const link=(g,c,p,q,r)=>{
   const start=new T.Vector3(...p),end=new T.Vector3(...q),d=end.clone().sub(start),center=start.clone().add(end).multiplyScalar(.5);
   const m=O(g,c,center.x,center.y,center.z,r,d.length()+r*.7,r);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m;
  };
  const cuff=C(head,ink,0,.69,-.075,1.10,.45,.88);cuff.name='dede909:wrist casing';
  C(head,metal,0,.73,-.07,1.06,.39,.89);C(head,edge,0,.56,-.05,1.12,.079,.94);C(head,edge,0,.94,-.065,1.10,.086,.91);
  // Sculpted upper wrist: a sweeping curved diadem with two broad pads,
  // ring resonator, and beveled violet/gold facial inset.
  O(head,metal,0,.92,-.05,.83,.37,.71);O(head,alloy,0,1.04,-.08,.63,.33,.56);
  torus(head,ink,0,.78,.43,.195,.050);torus(head,edge,0,.78,.474,.165,.029);
  O(head,lilac,0,.78,.494,.215,.218,.12,true);O(head,pearl,-.036,.825,.563,.083,.088,.025,true);
  for(const side of [-1,1]){
   // Rounded palmar armature, stacked in offset rows, open at the eyes.
   const shoulder=group(head,side*.58,.32,-.05);shoulder.rotation.z=-side*.10;
   O(shoulder,ink,0,0,0,.43,.79,.70);O(shoulder,metal,side*.04,.025,.04,.40,.73,.61);
   for(let j=0;j<3;j++){const y=.21-j*.23;
    const plate=O(shoulder,j===1?edge:alloy,side*.09,y,.16,.33,.34,.53);plate.rotation.z=side*(.33+j*.07);
    stroke(shoulder,j===1?metal:pearl,side*.135,y+.04,.369,.19,.085,.045,side*.32);
   }
   // Large curved crest lobe that grows out of the wrist, continuing into
   // the resonator's support; the normal palm remains a recognizable hand.
   const cap=group(head,side*.38,1.03,-.13);cap.rotation.z=-side*.40;
   O(cap,ink,0,.06,0,.30,.55,.41);O(cap,alloy,0,.13,.065,.24,.48,.34);
   O(cap,edge,0,.25,.14,.19,.28,.17);O(cap,energy,0,.25,.235,.10,.17,.07,true);
   link(head,edge,[side*.29,.60,.415],[side*.51,.39,.383],.045);
   O(head,lilac,side*.45,-.15,.413,.16,.12,.07,true);
  }
  // Two broad luminous resonance arcs at the back, visibly attached through
  // metallic braces. Unlike crowns in the skins, this evokes a moving dial.
  const back=group(head,0,.33,-.43);back.name='dede909:resonance frame';back.scale.x=.82;
  for(const side of [-1,1]){
   link(back,ink,[side*.18,.46,.08],[side*.70,.50,-.01],.145);
   link(back,alloy,[side*.24,.42,.10],[side*.72,.48,.02],.10);
   link(back,metal,[side*.14,-.37,.06],[side*.68,-.30,-.015],.13);
   const offset=side===1?-1.05:Math.PI-1.05;
   const arc=torus(back,metal,0,0,-.04,.88,.071,0,offset,2.10);
   torus(back,edge,0,0,-.008,.885,.032,0,offset,2.10);
   for(let j=0;j<3;j++){const q=offset+.24+j*.81,px=.88*Math.cos(q),py=.88*Math.sin(q);
    const tab=O(back,alloy,px,py,-.025,.21,.31,.22);tab.rotation.z=q-Math.PI/2;
    O(back,energy,px,py,.105,.11,.16,.07,true);
   }
  }
  // Both phalanges now have segmented armor, gold cuffs and luminous pads.
  // The two digits remain visibly separated and drive the original gait.
  for(const {hip,knuckle,tip} of joints){
   O(hip,ink,0,-.17,0,.44,.64,.43);O(hip,metal,0,-.17,.035,.41,.58,.40);
   O(hip,alloy,0,-.17,.19,.34,.44,.19);O(hip,edge,0,-.17,.29,.24,.32,.065);
   band(hip,metal,-.29,.445);C(hip,lilac,0,-.30,.005,.444,.045,.39);
   O(knuckle,ink,0,-.108,.016,.43,.39,.41);O(knuckle,metal,0,-.108,.08,.39,.36,.35);
   O(knuckle,edge,0,-.11,.25,.29,.30,.12);O(knuckle,lilac,0,-.10,.326,.18,.19,.058,true);
   band(knuckle,edge,-.24,.415);
   O(tip,ink,0,-.136,.055,.43,.36,.42);O(tip,metal,0,-.14,.09,.40,.33,.40);
   O(tip,edge,0,-.14,.25,.29,.25,.16);O(tip,pearl,-.052,-.107,.338,.10,.10,.045,true);
   C(tip,'#6b4b95',0,-.21,.06,.40,.065,.35);
  }
 }else if(evolved){ // Ascensão 909: the living hand transforms into a champion's armored gauntlet.
  const styles=[
   ['#342478','#ad73f2','#ffc554','#fff1c6'],['#491f67','#f47baf','#ffd177','#fff0c8'],
   ['#243b7b','#70dfff','#c6b0ff','#e9ffff'],['#1a3b58','#57ffe8','#b695ff','#e6fffa'],
   ['#41246e','#bb9aff','#f1c26c','#fff0d0'],['#792d54','#ffa354','#ffd867','#fff2a0']
  ];
  const [metal,edge,rim,charged]=styles[variant]||styles[0],violet='#c281ff',ink='#28183f';
  // Broad angular plates give a transformed silhouette on both sides and
  // leave eyes/mouth uncovered. Shield panels are attached to the actual head.
  for(const side of [-1,1]){
   const shell=group(head,side*.58,.32,-.14);shell.rotation.z=-side*.18;
   O(shell,ink,0,.01,0,.46,.87,.76);O(shell,metal,side*.075,.06,.05,.40,.75,.63);
   const facet=shape(shell,'gem',edge,side*.135,.18,.22,.25,.54,.30);facet.rotation.z=side*.16;
   jewel(shell,rim,side*.12,-.17,.29,.17,.24,.14);
   const fin=group(head,side*.55,.76,-.29);fin.rotation.z=-side*.55;
   O(fin,ink,0,.04,0,.34,.60,.46);jewel(fin,edge,0,.24,.01,.34,.68,.38);
   jewel(fin,charged,0,.36,.15,.16,.35,.14);
   O(head,violet,side*.41,.43,.477,.10,.16,.06,true);
  }
  // A wrist diadem with three real crystal tips, not a flat recolor.
  C(head,ink,0,.77,-.055,1.13,.46,.89);C(head,metal,0,.79,-.038,1.08,.39,.91);
  C(head,rim,0,.57,-.035,1.14,.09,.92);C(head,violet,0,.96,-.035,1.13,.10,.90);
  const crest=group(head,0,.92,-.04);
  for(let i=-1;i<=1;i++){const prong=group(crest,i*.31,0,0);prong.rotation.z=-i*.31;
   O(prong,ink,0,.08,0,.29,.47,.33);jewel(prong,i?edge:rim,0,i?.27:.42,.02,i?.29:.34,i?.56:.65,.32);jewel(prong,charged,0,i?.30:.44,.17,.12,i?.29:.36,.11);}
  const badge=shape(head,'gem',rim,0,.81,.48,.40,.44,.19);jewel(head,charged,0,.83,.60,.23,.26,.07);
  // Wide but still separated, angular articulated finger armor and luminous
  // knuckles distinguish the new gait while preserving the actual two legs.
  for(const {hip,knuckle,tip} of joints){
   O(hip,ink,0,-.18,.00,.51,.64,.46);O(hip,metal,0,-.17,.035,.48,.61,.44);
   jewel(hip,edge,0,-.18,.22,.29,.43,.15);band(hip,violet,-.29,.49);
   O(knuckle,ink,0,-.105,.012,.44,.40,.43);O(knuckle,metal,0,-.105,.085,.43,.38,.40);
   jewel(knuckle,charged,0,-.104,.29,.25,.28,.13);band(knuckle,rim,-.23,.43);
   O(tip,ink,0,-.136,.05,.44,.35,.44);O(tip,edge,0,-.14,.12,.38,.31,.43);
   jewel(tip,charged,0,-.09,.29,.21,.27,.10);band(tip,violet,-.18,.43);
  }
 }
 gun.visible=false;
 const pose=(t,p={})=>{const moving=!!p.walk||p.preview800,casting=p.casting||0,stomping=p.burst>0&&p.cast54?.id===41,swing=moving?.58:.075,phase=t*(moving?10:2);body.rotation.set(0,0,Math.sin(phase)*swing*.085);body.position.y=stomping?.22*Math.sin(Math.PI*Math.max(0,p.burst)/.42):moving?.045*Math.abs(Math.sin(phase)):0;head.rotation.set(0,0,Math.sin(phase*.5)*.025);joints.forEach(({hip,knuckle,tip},i)=>{const f=Math.sin(phase+i*Math.PI),tap=casting>0?Math.sin(Math.min(1,casting/.48)*Math.PI+i*.7):0;hip.rotation.x=f*swing-tap*.30;hip.rotation.z=(i?1:-1)*(evolved?.070:.045);knuckle.rotation.x=Math.max(0,-f*swing*.65)+tap*.50;tip.rotation.x=-Math.max(0,-f*swing*.33);});const blink=(t%4.6)>4.46?.15:1;for(const eye of eyes)eye.scale.y=blink;thumb.rotation.x=.12*Math.sin(t*3.1);};
 return {a,body,head,gun,legs,dede901:true,detailMotion800:pose,animate701:t=>pose(t,{preview800:true})};
}
function model(parent,id,skin=0,matchStyle=false,evolved=false){
 const newRig918=id===A.prismaId?prismaRig:id===A.tremorId?tremorRig:id===A.carretelId?carretelRig:id===A.lacreId?lacreRig:id===A.britoId?britoRig:null;
 if(newRig918){const o=newRig918(parent,skin,evolved,matchStyle);o.cartoonId903=id;o.cartoonSkin903=skin;if(typeof toon711!=='undefined')toon711.finish(o.a,!!matchStyle,o);return o;}

 if(id===A.pixelId){const o=pixelRig(parent,skin,evolved);o.cartoonId903=id;o.cartoonSkin903=skin;if(typeof toon711!=='undefined')toon711.finish(o.a,!!matchStyle,o);return o;}
 if(id===A.origamiId){const o=origamiRig(parent,skin,evolved);o.cartoonId903=id;o.cartoonSkin903=skin;if(typeof toon711!=='undefined')toon711.finish(o.a,!!matchStyle,o);return o;}
 if(id===A.fumId){const o=fumRig(parent,skin,evolved);o.cartoonId903=id;o.cartoonSkin903=skin;if(typeof toon711!=='undefined')toon711.finish(o.a,!!matchStyle||(typeof scene!=='undefined'&&parent===scene)||parent.isGroup,o);return o;}
 if(id===A.blobId||id===A.margotId){const o=id===A.blobId?blobRig(parent,skin,evolved):margotRig(parent,skin,evolved);o.cartoonId903=id;o.cartoonSkin903=skin;if(typeof toon711!=='undefined')toon711.finish(o.a,!!matchStyle||(typeof scene!=='undefined'&&parent===scene)||parent.isGroup,o);return o;}
 if(id===A.meyId||id===A.voidId){const o=id===A.meyId?meyRig(parent,skin,evolved):voidRig(parent,skin,evolved);o.cartoonId903=id;o.cartoonSkin903=skin;if(id===A.meyId&&typeof toon711!=='undefined')toon711.finish(o.a,!!matchStyle||(typeof scene!=='undefined'&&parent===scene)||parent.isGroup,o);return o;}
 if(id===41){const o=dedeRig901(parent,Number(skin)||0,!!evolved);if(typeof toon711!=='undefined')toon711.finish(o.a,!!matchStyle,o);return o;}
 const restore=legacyXunks802.has(id)&&Number(skin)===0;
 const saved=legacyAppearance802;let o;
 try{legacyAppearance802=legacyXunks802.has(id);o=modelOriginal711(parent,id,skin,matchStyle,evolved);}finally{legacyAppearance802=saved;}
 if(!restore)for(const portrait of [typeof portrait800A!=='undefined'?portrait800A:null,typeof portrait800B!=='undefined'?portrait800B:null,typeof portrait800C!=='undefined'?portrait800C:null,typeof portrait800D!=='undefined'?portrait800D:null])portrait?.apply(o,id,skin,matchStyle,evolved);
 if((matchStyle||(typeof scene!=='undefined'&&parent===scene)||parent.isGroup)&&typeof motion800!=='undefined')motion800.prepare(o,id,skin,matchStyle,evolved);
 if(typeof collector800!=='undefined')collector800.apply(o,id,skin,matchStyle,evolved);
 if(typeof felix801!=='undefined'&&id===36)felix801.apply(o,id,skin,matchStyle,evolved);
 else if(!restore&&skin){
  const handled=(typeof skin803Tech!=='undefined'&&skin803Tech.apply(o,id,skin,matchStyle,evolved))||(typeof skin803Humans!=='undefined'&&skin803Humans.apply(o,id,skin,matchStyle,evolved))||(typeof skin803Orbe!=='undefined'&&skin803Orbe.apply(o,id,skin,matchStyle,evolved))||(typeof skin803Fantom!=='undefined'&&skin803Fantom.apply(o,id,skin,matchStyle,evolved))||(typeof skin803Protein!=='undefined'&&skin803Protein.apply(o,id,skin,matchStyle,evolved));
  if(!handled&&id===40&&Number(skin)===1&&typeof skin800!=='undefined')skin800.apply(o,id,skin,matchStyle,evolved);
  else if(!handled&&typeof skin803!=='undefined')skin803.apply(o,id,skin,matchStyle,evolved);
 }
 if(skin&&id!==36&&id!==37&&!(id===40&&Number(skin)===1)&&!(id===8&&skin===8)&&!(id===11&&skin===9))o.skinFrame803=true;
 o.cartoonId903=id;o.cartoonSkin903=skin;
 if(typeof toon711!=='undefined')toon711.finish(o.a,!!matchStyle||(typeof scene!=='undefined'&&parent===scene)||parent.isGroup,o);
 return o;
}
function modelOriginal711(parent,id,skin=0,matchStyle=false,evolved=false){
 if(id===A.fantomId){
  const original=fantomRig705(parent,skin,false);
  // Same evolution art direction as every modern Xunk: sculpted ceremonial
  // armor, violet eyes and animated halo, plus a puppet-specific controller.
  if(evolved&&A.evoForms[id]){
   const low=!!(matchStyle||parent.isGroup||(typeof scene!=='undefined'&&parent===scene));
   const evo=ascensao702(original,id,skin,low),control=evo.puppet705.controller;
   const crown=group(control,0,.09,0);
   for(const side of [-1,1]){
    const tip=group(crown,side*.77,.09,0);
    shape(tip,'gem','#58348c',0,.06,0,.36,.4,.28);
    shape(tip,'gem','#cc85ff',0,.19,0,.19,.36,.18,true);
    shape(tip,'orb','#fff1ff',0,.12,.19,.11,.14,.07,true);
   }
   shape(crown,'gem','#e8cdff',0,.28,0,.38,.52,.35);
   shape(crown,'gem','#8bffe8',0,.31,.15,.22,.36,.16,true);
   const front=group(evo.body,0,.87,.5);
   for(const side of [-1,1]){
     const plate=shape(front,'gem','#58348c',side*.38,.12,0,.28,.64,.15);plate.rotation.z=-side*.2;
     shape(front,'gem','#c794ff',side*.38,.14,.085,.14,.44,.08,true).rotation.z=-side*.2;
   }
   evo.fantomAscensao705=true;
   return evo;
  }
  return original;
 }
 const low=!!(matchStyle||parent===scene||parent.isGroup)
 if(id===0||id===3||id===6){const original=classicProtein704(parent,id,skin,matchStyle);return evolved&&A.evoForms[id]?ascensaoProtein704(original,id,skin,low):original}
 const o=id===A.proteinId?proteinRig702(parent,skin,low):A.trioLivre702.includes(id)?heroico702(parent,id,skin,low,evolved):classicModel701(parent,id,skin,matchStyle)
 return polishCostume703(evolved&&A.evoForms[id]?ascensao702(o,id,skin,low):o,id,skin)
}
function classicProtein704(parent,id,skin,matchStyle){
 const rig=rawModelProtein704(parent,id,skin)
 const compact=matchStyle||parent===scene||parent.isGroup
 if(id===A.irisId||id===A.collectorId||id===A.secretHeroId||id===5||id===16||id===25||id===26||id===A.tolId||id===A.shvId||A.sinalHero?.(id)||A.pulsoHero?.(id))return atelier88(rig,id,skin,compact)
 return atelier88(realism61(tailor60(rig,id,skin,compact),id,skin,compact),id,skin,compact)
}
function rawModelProtein704(parent,id,skin){
 if(id===11&&skin===9)return eclipseRig(parent)
 const rig=baseModel(parent,id,skin===8&&id!==18&&id!==4&&id!==16&&id!==5?1:skin)
 if(skin===8&&id!==16&&id!==5){
   const gems=group(rig.body,0,1.6,-.6)
   rig.secret=gems
   const style=id%5
   if(style===0)for(const sign of [-1,1])for(let i=0;i<4;i++){
     const x=sign*(.7+.18*i)
     shape(gems,i%2?'gem':'cone',i%2?'#57ffee':'#6a45fa',x,.45-i*.27,0,.44,1.3,.31,true).rotation.z=-sign*(.46+.19*i)
   }
   if(style===1){
     for(let i=0;i<8;i++){
       const t=Math.PI*i/4
       shape(gems,'cone',i%2?'#27fff0':'#ffd42c',Math.cos(t)*.73,1.02,Math.sin(t)*.73+.5,.32,.89,.32,true)
     }
     shape(rig.body,'box','#078874',0,.96,-.47,1.38,1.57,.18).rotation.x=.33
   }
   if(style===2)for(let i=0;i<12;i++){
     const t=i*Math.PI/6
     shape(gems,'gem',i%2?'#ff2964':'#ffb256',Math.cos(t)*1.3,.1+Math.sin(t)*1.3,0,.43,.63,.26,true).rotation.z=t
   }
   if(style===3)for(const sign of [-1,1])for(let i=0;i<3;i++){
     const m=shape(gems,'box',i%2?'#fe36da':'#5fffff',sign*(1.06+.24*(i%2)),.68-.47*i,0,.24,.71,.23,true)
     m.rotation.z=sign*(i%2?-.71:.71)
   }
   if(style===4)for(let i=0;i<7;i++){
     const t=2*Math.PI*i/7
     shape(gems,'gem',i%2?'#7adcff':'#cdfffd',Math.cos(t)*1.15,Math.sin(t*2)*.55,Math.sin(t)*1.15+.5,.35,1.07,.35,true)
   }
   shape(rig.head,'gem',['#6cfff2','#ffe432','#ff3349','#f17bff','#bdf9ff'][style],0,.97,.38,.5,.79,.5,true)
 }
 return rig
}

function classicModel701(parent,id,skin,matchStyle){
 const rig=rawModel60(parent,id,skin)
 if(rig.bitaPortrait711)return rig;
 const compact=matchStyle||parent===scene||parent.isGroup
 if(id===A.irisId||id===A.collectorId||id===A.secretHeroId||id===5||id===16||id===25||id===26||id===A.tolId||id===A.shvId||A.sinalHero?.(id)||A.pulsoHero?.(id))return atelier88(rig,id,skin,compact)
 return atelier88(realism61(tailor60(rig,id,skin,compact),id,skin,compact),id,skin,compact)
}
function rawModel60(parent,id,skin){
 if(id===11&&skin===9)return eclipseRig(parent)
 const rig=baseModel(parent,id,skin===8&&id!==18&&id!==4&&id!==16&&id!==5?1:skin)
 if(skin===8&&id!==16&&id!==5){
   // Each secret outfit now has physically attached gear. Do not orbit pieces
   // next to the character: the distinctive skin silhouette stays readable.
   const accent=A.looks(id).find(l=>l.i===skin)?.color||'#5ffff4',deep=A.heroes[id].coat||'#39306f'
   const tag='secret703/'+id,style=id%5
   const frame=group(rig.body,0,1.10,-.43)
   cast60(frame,tag+'/back',({oval,sculpt,seam,link})=>{
     oval(deep,0,0,-.08,.72,.79,.31)
     oval(accent,0,.06,-.25,.37,.43,.095)
     oval('#f4efff',0,.08,-.299,.13,.19,.046)
     for(const sign of [-1,1]){
       if(style===0){
         link(deep,.22,[sign*.24,.03,-.12],[sign*.67,.52,-.18])
         link(accent,.125,[sign*.30,.09,-.23],[sign*.65,.48,-.27])
         link(deep,.20,[sign*.25,-.09,-.14],[sign*.65,-.22,-.17])
         link(accent,.10,[sign*.32,-.08,-.26],[sign*.65,-.21,-.27])
       }else if(style===1){
         seam(deep,.105,[sign*.15,-.28,-.10],[sign*.56,-.20,-.13],[sign*.64,.36,-.16],[sign*.19,.54,-.16])
         seam(accent,.038,[sign*.20,-.26,-.229],[sign*.56,-.15,-.264],[sign*.62,.34,-.25],[sign*.23,.49,-.23])
       }else if(style===2){
         for(let j=0;j<3;j++){
           const t=.68*j+.09, x=sign*(.26+.28*Math.sin(t)),y=.12+.23*Math.cos(t)
           oval(deep,x,y,-.13,.26,.48,.25,-sign*t)
           oval(accent,x,y+.05,-.226,.138,.31,.10,-sign*t)
         }
       }else if(style===3){
         for(let j=0;j<2;j++){
           const x=sign*(.43+j*.15),y=.23-j*.31
           link(deep,.245,[sign*.19,.20-j*.21,-.12],[x,y,-.15])
           oval(accent,x,y,-.29,.23,.16,.065,-sign*.39)
         }
       }else{
         seam(deep,.129,[sign*.17,-.23,-.08],[sign*.55,.03,-.16],[sign*.47,.46,-.22])
         seam(accent,.045,[sign*.24,-.18,-.20],[sign*.52,.05,-.268],[sign*.44,.43,-.28])
       }
       oval('#f1ebd1',sign*.22,-.23,-.253,.12,.10,.045)
     }
   },true)
   // Small mounted crest, not a separate floating gem.
   const crest=group(rig.head,0,.615,.29)
   cast60(crest,tag+'/crest',({oval,sculpt})=>{
     oval(deep,0,0,0,.35,.26,.16);oval(accent,0,.018,.072,.25,.177,.083);oval('#f9f5ff',-.049,.055,.108,.075,.050,.025)
   },true)
 }
 return rig
}
const skinFxCache703=new Map()
function skinFx703(id,skin){
 const key=id+'/'+skin
 if(skinFxCache703.has(key))return skinFxCache703.get(key)
 const look=A.looks(id).find(l=>l.i===skin),hero=A.heroes[id],rarity=look?.tier||'Rara'
 const preset=identityPalette703[id]?.[skin],base=preset?.[4]||look?.color||hero.superColor||'#ddd6ff'
 const glow=preset?.[5]||hero.superColor||base
 const scheme={Comum:[3,'orb'],Rara:[4,'orb'],'Épica':[4,'gem'],'Mítica':[5,'gem'],'Lendária':[6,'gem'],Secreta:[5,'gem'],'Mega Rara':[6,'gem']}
 const [count,kind]=scheme[rarity]||[4,'orb']
 const result={base,glow,count,kind};skinFxCache703.set(key,result);return result
}
function newPose(o,p,s,object){
 const t=motion.time,col=A.heroes[p.hero].superColor
 if(o.eclipse)animateEclipse(o,t)
 if(o.secret){o.secret.rotation.y=p.hero%5===4?t*2:.44*Math.sin(5*t);o.secret.position.y=1.6+.11*Math.sin(t*6)}
 if(p.dash){
   o.a.rotation.x=.77;o.a.rotation.z=.46
   for(let i=1;i<5;i++)object('dash'+p.id+'_'+i,'gem','#b0fff7',p.x-p.vx*i*.023,.67,p.z-p.vz*i*.023,.47-.075*i,true)
 }
 if(p.armed||p.wake){
   o.a.scale.multiplyScalar(1.17)
   const count=3+p.hero%5
   for(let i=0;i<count;i++){
     const a=t*(2.8+p.hero%3)+i*Math.PI*2/count
     const mark=object('wake'+p.id+'_'+i,['gem','cone','box'][p.hero%3],i%2?'#fff':col,p.x+Math.cos(a)*1.24,1.15+Math.sin(t*4+i)*.73,p.z+Math.sin(a)*1.24,.34,true)
     mark.rotation.y=a;mark.rotation.z=t*3;mark.scale.y*=1.6
   }
 }
 if(s.t<.74&&p.entry){
   const q=1-s.t/.74
   if(p.entry===1)o.a.position.y=4*q*q
   if(p.entry===2)o.a.rotation.y+=q*Math.PI*4
   if(p.entry===3){o.a.scale.multiplyScalar(1-.84*q);o.a.position.y=q*1.5}
 }
}
function expansionHUD(s,me,c,X,Z,k,label,rect,w,H){
 if(s.floor)for(const q of s.floor){
   const d=q.fall-s.t
   if(d>4)continue
   if(renderer&&!aerial671){chase3.ring(c,q,Math.min(A.W,A.H)/6,d<=0?"#231229":"#ff481c");if(d>0)label(Math.ceil(d),X(q.x,q.z),Z(q.z,q.x),16,"#ffcd72");continue}
   const x=X(q.x,q.z)-k*A.W/7,y=Z(q.z,q.x)-k*A.H/5*tilt
   c.fillStyle=d<=0?'#140d27ec':'rgba(255,65,26,'+(.32+.18*Math.sin(9*s.t))+')'
   c.fillRect(x,y,k*2*A.W/7,k*2*A.H/5*tilt)
   if(d>0)label(Math.ceil(d),X(q.x,q.z),Z(q.z,q.x),16,'#ffcd72')
 }
 for(const q of s.forts||[]){
   const col=q.owner===-1?'#fff':me.team===q.owner?'#54eaff':'#ff6379'
   if(renderer&&!aerial671){chase3.ring(c,q,3,col);label("⚑ "+Math.round(Math.abs(q.control)*100)+"%",X(q.x,q.z),Z(q.z,q.x),17,col);continue}
   c.beginPath();c.ellipse(X(q.x,q.z),Z(q.z,q.x),3*k,3*k*tilt,0,0,Math.PI*2)
   c.fillStyle=col+'33';c.fill();c.strokeStyle=col;c.lineWidth=3;c.stroke()
   label('⚑ '+Math.round(Math.abs(q.control)*100)+'%',X(q.x,q.z),Z(q.z,q.x),17,col)
 }
 if(room?.watch)return
 const trail=s.ribbons.find(q=>q.owner===me.id)
 if(trail)label(trail.wey805&&trail.until<=s.t?'Trilha • Ativa':'Trilha • '+Math.max(0,Math.ceil(trail.until-s.t))+' s',w/2,H-102,16,'#ffbfdc')
 if(me.combo>1&&me.chain>s.t)label('COMBO ×'+me.combo,80,43,19,'#ffe15c')
 if(me.streak>=2&&!me.dead)label(me.streak+' SEGUIDOS',80,69,15,'#ffa56d')
 if(s.mode===10)for(const v of s.players)if(!v.dead&&A.canSee(me,v)&&(!renderer||view66.visible(s,me,v)))label('◆ '+v.bounty,X(v.x,v.z),Z(v.z,v.x)+k*1.03,14,'#ffd845')
 if(s.mode===12&&s.nextWave)label('Próxima onda • '+(s.wave+1),w/2,H*.4,32,'#ffdb56')
}
function secretVoice(text){
 if(!settings.sfx)return
 tone(172,.24,false,462);tone(344,.3,false,210)
 if(window.speechSynthesis&&window.SpeechSynthesisUtterance){
   const line=new SpeechSynthesisUtterance(text)
   line.lang='pt-BR';line.pitch=.56;line.rate=1.09;line.volume=settings.sfx/100
   speechSynthesis.cancel();speechSynthesis.speak(line)
 }
}
// Local presentation: no authoritative time/HP/ball/score mutations and no
// delayed peer acknowledgements. A guarded callback reveals the existing report.
const matchPresentation={
 overtimeSeen:false,node:null,timer:null,finished:new WeakSet(),
 reset(){if(this.timer)clearTimeout(this.timer);this.timer=null;this.node?.remove();this.node=null;this.overtimeSeen=false;},
 show(title,sub,{full=false,result='',duration=1250}={},done){
  if(this.timer)clearTimeout(this.timer);this.node?.remove();
  const node=document.createElement('div');this.node=node;node.setAttribute('role','status');node.setAttribute('aria-live','polite');
  node.style.cssText='position:fixed;inset:'+(full?'0':'0 0 auto')+';height:'+(full?'100%':'28%')+';z-index:9999;display:grid;place-items:center;pointer-events:none;background:'+(full?'radial-gradient(ellipse at center,#172c60f7 0%,#090d29fb 60%,#050719ff 100%)':'linear-gradient(180deg,#091430f2,#132244dd 65%,transparent)')+';overflow:hidden;text-align:center;color:#ffe7a0;font-family:Nunito,Arial,sans-serif';
  const card=document.createElement('div');card.style.cssText='position:relative;padding:18px 32px;text-shadow:0 4px 0 #101735,0 0 25px #ffd47966;font-weight:1000;letter-spacing:.04em';
  const brand=document.createElement('small');brand.textContent=full?'RUELFLAV':'BOLA EXPLOSIVA';brand.style.cssText='display:block;color:#a5e7ff;letter-spacing:.35em;font-size:clamp(12px,2vw,25px);font-weight:900';
  const h=document.createElement('div');h.textContent=title;h.style.cssText='font-size:clamp(30px,7vw,86px);line-height:1;transform:skew(-5deg);color:#ffdd79';
  const info=document.createElement('div');info.textContent=sub;info.style.cssText='font-size:clamp(12px,2vw,22px);margin-top:16px;color:white;letter-spacing:.14em';
  const badge=document.createElement('div');badge.textContent=result;badge.style.cssText='margin-top:24px;font-size:clamp(18px,3vw,38px);font-weight:1000;color:#aaf1ff;letter-spacing:.13em';
  card.append(brand,h,info,badge);node.append(card);document.body.append(node);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,ms=reduced?Math.min(duration,420):duration;
  if(!reduced&&card.animate)card.animate([{transform:'translateY(20px) scale(.84)',opacity:0},{transform:'translateY(0) scale(1.025)',opacity:1,offset:.24},{transform:'scale(1)',opacity:1,offset:.8},{opacity:0,transform:'scale(1.04)'}],{duration:ms,easing:'ease-out',fill:'both'});
  this.timer=setTimeout(()=>{if(this.node!==node)return;node.remove();this.node=null;this.timer=null;done?.();},ms);
 },
 tick(s){if(A.overtimeTransition(this,s)&&!s.goalOvertime)this.show('PRORROGAÇÃO','DE GOL ÚNICO • MAIS 1 MINUTO',{duration:1750})}
};
function finishScene(s,p,done){
 if(matchPresentation.finished.has(s))return;
 matchPresentation.finished.add(s);paused=true;clearInput();
 koDust916.finish(s,p);
 const result=s.winner===-1?'EMPATE':(room?.watch||room?.bench)?'FIM DE PARTIDA':s.winner===p.team?'VITÓRIA':'DERROTA';
 if(typeof victory610==='function')return victory610(s,p,result,done)
 matchPresentation.show('AIRA','FIM DE PARTIDA',{full:true,result,duration:1450},done);
}


function eclipseRig(parent){
 const a=group(parent),body=group(a),head=group(body,0,1.55,0),legs=[],gun=group(body,.67,.83,.38)
 const black='#101018',silver='#dce6f8',violet='#8b46ff',tan='#b96b48'
 const q=shape
 q(body,'orb',black,0,.81,0,1.04,1.08,.79)
 q(head,'orb',tan,0,.05,0,1.25,1.23,1.08)
 q(head,'orb',silver,0,.298,-.179,1.313,1.123,1.115)
 for(let j=0;j<3;j++)for(let k=0;k<12;k++){
   const r=.521-.165*j,t=k*.524+j*.216
   q(head,'orb',k%3?'#ffffff':'#dce6f8',Math.sin(t)*r,.48+.112*j+.036*Math.cos(k*4),Math.cos(t)*r-.069,.285,.272,.262)
 }
 for(const side of [-1,1]){
 q(head,'orb',tan,side*.6,.02,0,.19,.28,.24)
 q(head,'orb','#fffaff',side*.24,.07,.51,.32,.32,.14)
 q(head,'orb',violet,side*.23,.07,.59,.15,.23,.08,true)
 q(head,'box',black,side*.24,.25,.59,.35,.065,.06).rotation.z=side*.3
 const l=group(a,side*.27,.49,0);legs.push(l)
 q(l,'orb',black,0,-.09,0,.45,.69,.45);q(l,'orb','#252535',0,-.32,.09,.55,.36,.74)
 q(body,'orb',black,side*.52,.94,0,.47,.59,.49).rotation.z=side*.35
 q(body,'orb',tan,side*.58,.76,.27,.36,.37,.4)
 q(body,'box','#343044',side*.23,.91,.39,.075,.65,.07).rotation.z=-side*.28
 }
 for(const side of [-1,1]){q(head,'box','#080810',side*.25,.08,.65,.47,.30,.09);q(head,'box','#38304f',side*.25,.08,.71,.38,.22,.035);q(head,'box','#11111b',side*.52,.10,.34,.07,.07,.65)}
 q(head,'box','#080810',0,.12,.67,.16,.065,.08)
 q(head,'box',black,0,-.19,.53,.21,.04,.05)
 const cape=group(body,0,1.13,-.35)
 for(let i=-2;i<=2;i++)q(cape,'box',i%2?'#171722':black,i*.24,-.55,-.08, .31,1.24,.12).rotation.z=i*.10
 q(body,'orb',black,0,1.17,-.18,1.25,.38,.76)
 q(body,'gem',violet,0,.91,.45,.19,.23,.10,true)
 const aura=group(gun,0,0,.30),core=q(aura,'orb','#e8d8ff',0,0,0,.29,.29,.29,true),sparks=[]
 for(let i=0;i<9;i++)sparks.push(q(aura,'gem',i%2?violet:'#f5eaff',0,0,0,.12,.25,.12,true))
 const rig={a,body,head,gun,legs,eclipse:{cape,aura,core,sparks}}
 animateEclipse(rig,0);return rig
}
function animateEclipse(o,t){
 const {cape,aura,core,sparks}=o.eclipse
 cape.rotation.x=.13+.13*Math.sin(t*4);cape.rotation.z=.06*Math.sin(t*3)
 core.scale.setScalar(.29+.07*Math.sin(t*8));aura.rotation.z=t*2
 sparks.forEach((m,i)=>{const a=t*4+i*6.283/sparks.length,r=.28+.07*Math.sin(t*5+i);m.position.set(Math.cos(a)*r,Math.sin(a)*r,.13*Math.sin(a*2));m.rotation.z=a;m.rotation.y=t*3})
}

function jeyRig(a,body,head,skin){
 const palettes={0:['#a855f7','#20152f','#fff5e8'],1:['#f0e8ff','#101225','#34304b'],4:['#e6a34b','#49301c','#c8b48a'],5:['#00ffff','#101b38','#405b83'],6:['#72fca2','#38204f','#b39be0'],7:['#ffd34e','#711b32','#fff1a1'],8:['#ff315e','#13091e','#49304e']};
 const [violet,dark,cream]=palettes[skin]||palettes[0],legs=[],gun=group(body,.76,.85,.38);
 const box=(g,c,x,y,z,w,h,d,flat=false)=>{const m=shape(g,'box',c,x,y,z,w,h,d,flat);if(!skin&&g===head&&!flat)m.geometry=round61();return m;};
 head.position.y=1.35;
 box(head,cream,0,-.12,0,1.32,1.48,.94);
 box(head,dark,0,-.62,0,1.34,.49,.96);
 box(head,violet,0,.48,0,1.34,.29,.96);
 for(const d of [-1,1]){
   box(head,cream,0,.72,d*.23,1.32,.09,.65).rotation.x=d*.76;
   box(head,dark,d*.29,.25,.49,skin?.34:.39,skin?.23:.30,.075).rotation.z=d*.24;
   box(head,violet,d*.29,.25,.545,skin?.22:.255,skin?.09:.14,.04,true);
   if(!skin){shape(head,'box','#f7deff',d*.29-.035,.28,.576,.085,.057,.022,true);const brow=box(head,dark,d*.29,.445,.52,.39,.093,.065);brow.rotation.z=d*.24;}

   const l=group(a,d*.32,.43,0);legs.push(l);box(l,dark,0,-.12,0,.24,.42,.24);box(l,violet,0,-.3,.12,.48,.2,.58);
   shape(body,'orb',dark,d*.75,.94,0,.39,.75,.4);shape(body,'orb',violet,d*.83,.72,.18,.38,.38,.38,true);
 }
 box(head,cream,0,.96,0,1.32,.13,.12);
 if(!skin){
   // Oversized black-purple headphones, thick arched headband and lilac cups.
   let geo=geometries.jeyHeadband800;if(!geo){const pts=[];for(let i=0;i<=30;i++){const t=Math.PI*i/30;pts.push(new T.Vector3(Math.cos(t)*.75,.42+Math.sin(t)*.74,-.05));}geo=new T.TubeGeometry(new T.CatmullRomCurve3(pts),30,.09,8,false);geometries.jeyHeadband800=geo;}
   const band=shape(head,'box',dark,0,0,0,1,1,1);band.geometry=geo;
   for(const d of [-1,1]){shape(head,'orb',dark,d*.71,.43,0,.31,.66,.64);shape(head,'orb',violet,d*.81,.43,.03,.27,.56,.54);shape(head,'orb','#d097ff',d*.91,.43,.08,.15,.36,.35);}
 }else{box(head,dark,-.37,1.04,-.13,.15,.35,.15);box(head,violet,-.48,1.22,-.13,.38,.13,.15).rotation.z=-.35;}
 if(!skin){const grin=shape(head,'orb',dark,.02,-.06,.53,.39,.13,.065);grin.rotation.z=.13;shape(head,'orb','#fff5e8',.02,-.017,.572,.28,.06,.025);}
 else box(head,dark,0,-.06,.49,.35,.09,.05);shape(head,'gem',violet,0,-.57,.51,.36,.36,.08,true);
 shape(gun,'orb',violet,0,.12,.3,.45,.45,.45,true);
 // Each costume has its own silhouette and accessories.
 if(skin===1){box(body,dark,0,.98,-.58,1.55,1.65,.16).rotation.x=.2;shape(head,'gem',violet,0,1.12,.25,.48,.62,.32,true);}
 if(skin===4){box(body,dark,0,1,-.68,1.05,1.1,.48);box(head,dark,0,.55,0,1.7,.15,1.25);box(head,violet,0,.78,0,1.05,.42,.88);}
 if(skin===5){box(head,dark,0,.25,.57,1.4,.39,.19);box(head,violet,0,.25,.68,1.17,.13,.06,true);for(const d of [-1,1]){box(body,violet,d*.77,1.1,0,.3,.6,.48,true);box(head,violet,d*.69,.25,0,.12,.5,.65,true);}}
 if(skin===6){shape(head,'cone',dark,0,1.25,0,1.25,1.05,1.1);shape(head,'cyl',dark,0,.76,0,1.8,.12,1.6);shape(gun,'gem',violet,0,.65,.25,.45,.72,.45,true);}
 if(skin===7){for(let i=0;i<5;i++)shape(head,'cone',violet,(i-2)*.26,1.12,0,.28,.6,.3,true);box(body,'#a7193b',0,1,-.6,1.6,1.7,.15);}
 if(skin===8){for(const d of [-1,1])for(let i=0;i<3;i++)shape(body,'cone',violet,d*(.8+i*.22),1.65-i*.32,-.55,.35,1.05,.28,true).rotation.z=-d*.75;shape(head,'gem',violet,0,1.05,.4,.5,.7,.3,true);}
 const monster=group(body);monster.visible=false;
 for(const d of [-1,1]){
   shape(monster,'cone',dark,d*.48,2.45,0,.38,.83,.4).rotation.z=-d*.35;
   box(monster,'#ff263d',d*.29,1.60,.57,.29,.14,.08,true).rotation.z=d*.24;
   shape(monster,'orb',dark,d*.92,.88,.1,.66,.72,.65);
   for(let i=0;i<3;i++)shape(monster,'cone','#e8c7ff',d*(.75+i*.17),.64,.46,.16,.55,.17).rotation.x=1.1;
   for(let i=0;i<3;i++)box(monster,violet,d*(.12+i*.13),.86+i*.18,.51,.07,.35,.05,true).rotation.z=d*.55;
 }
 for(let i=0;i<5;i++)shape(monster,'cone',dark,(i-2)*.25,1.65,-.48,.28,.75,.35).rotation.x=-.65;
 return {a,body,head,legs,gun,monster};
}

// SORTEP NIAK • Esculturas do elenco para Three.js.
// Agrupa as peças rígidas por articulação e reutiliza as malhas entre telas e partidas.
const sortepCache57=new Map(),parts57=new Map()
function sortepRig(a,body,head,id,skin=0){
 const U=.0226,key=id+'_'+skin
 const legs=[group(a,-11*U,31*U,0),group(a,11*U,31*U,0)]
 const gun=group(body,21*U,56*U,.38),left=group(body,-21*U,56*U,.38),tail=group(body,0,55*U,-11*U)
 head.position.y=81*U
 const nodes=[body,head,...legs,left,gun,tail],cached=sortepCache57.get(key)
 const rig={a,body,head,legs,gun,snLeft:left,snTail:tail,snModelId:id}
 if(cached){rig.style60=cached.style60;cached.forEach(([i,geo,mat])=>nodes[i].add(new T.Mesh(geo,mat)));return rig}
 const chunks=[]
 const basic=materials.guestGlow??=new T.MeshBasicMaterial({vertexColors:true})
 const satin=materials.guestSurface??=new T.MeshStandardMaterial({vertexColors:true,roughness:.54,metalness:.09})
 function batch(g,lit){
   const parts=g.children.filter(m=>m.isMesh&&m.material===lit)
   if(!parts.length)return
   const pos=[],normal=[],color=[],indices=[],p=new T.Vector3(),n=new T.Vector3(),mat=new T.Matrix3()
   for(const o of parts){
     const geo=o.geometry,base=pos.length/3,c=o.userData.tint
     o.updateMatrix();mat.getNormalMatrix(o.matrix)
     for(let i=0;i<geo.attributes.position.count;i++){
       p.fromBufferAttribute(geo.attributes.position,i).applyMatrix4(o.matrix)
       n.fromBufferAttribute(geo.attributes.normal,i).applyMatrix3(mat).normalize()
       pos.push(p.x,p.y,p.z);normal.push(n.x,n.y,n.z);color.push(c.r,c.g,c.b)
     }
     if(geo.index)for(const i of geo.index.array)indices.push(base+i)
     else for(let i=0;i<geo.attributes.position.count;i++)indices.push(base+i)
     g.remove(o)
   }
   const geo=new T.BufferGeometry()
   for(const [k,v] of [['position',pos],['normal',normal],['color',color]])geo.setAttribute(k,new T.Float32BufferAttribute(v,3))
   geo.setIndex(indices);chunks.push([nodes.indexOf(g),geo,lit])
 }
 function add(g,kind,c,x,y,z,w,h=w,d=w,lit=false){
   let geo=parts57.get(kind)
   if(!geo){
     if(kind==='ball')geo=new T.SphereGeometry(.5,14,10)
     else if(kind==='stone')geo=new T.DodecahedronGeometry(.56)
     else if(kind==='gem')geo=new T.OctahedronGeometry(.62)
     else if(kind==='box')geo=new T.BoxGeometry()
     else if(kind==='rim')geo=new T.TorusGeometry(.46,.04,6,24)
     else if(kind==='band')geo=new T.CylinderGeometry(.5,.5,1,16)
     else if(kind==='coat')geo=new T.CylinderGeometry(.36,.5,1,12)
     else if(kind==='cone')geo=new T.CylinderGeometry(.005,.5,1,8)
     else geo=new T.CylinderGeometry(.49,.34,1,12)
     parts57.set(kind,geo)
   }
   const o=new T.Mesh(geo,lit?basic:satin)
   o.userData.tint=new T.Color(c);o.position.set(x*U-g.position.x,y*U-g.position.y,z*U-g.position.z)
   o.scale.set(U*w,U*h,U*d);g.add(o);return o
 }
 const E=(g,c,...args)=>add(g,'ball',c,...args),B=(g,c,...args)=>add(g,'box',c,...args)
 const jewel=(g,c,...args)=>add(g,'gem',c,...args)
 const rim=(g,c,x,y,z,d,lit=false)=>add(g,'rim',c,x,y,z,d,d,d,lit)
 function line(g,c,v,w,r,tip=false,lit=false,depth=r){
   const dir=new T.Vector3(w[0]-v[0],w[1]-v[1],w[2]-v[2])
   const o=add(g,tip?'cone':'band',c,(w[0]+v[0])/2,(w[1]+v[1])/2,(w[2]+v[2])/2,r,dir.length(),depth,lit)
   o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return o
 }
 const spike=(g,c,v,w,r,lit=false,depth=r)=>line(g,c,v,w,r,true,lit,depth)
 function arc(g,c,pts,w,lit=false){
   for(let i=1;i<pts.length;i++)line(g,c,pts[i-1],pts[i],w,i===pts.length-1,lit)
 }
 const palette=[
 '281d2c b0122c ff243a 9d2637','162033 374669 51aeff 121726','143697 eaa63a 65c6ff e1e8f5',
 '251931 612360 ff36b4 241632','82624d b39b70 87f295 60472e','443641 f36b1b ff323b 242032',
 '191e30 972439 1bf1dc 171727','82401f 6a202a f5c080 69341b','3e4838 1e2631 bbfb28 484c30',
 '476592 e2edf5 74d8ff 2a1920','563881 9671c4 e1b7ff 976ecd','e7efff 425f92 53caff cdddf5',
 '281930 513154 db60ff 21152a','1a1b26 5c5860 f3e6c7 181820','163247 455775 12e7ff 122237',
 '173944 c08046 5cddff 231922','1b432c 708439 bdfe56 4b2a21','281531 723d82 d57bff 231629',
 '442122 d63a10 ffab19 e64414','526522 9cb034 d7ff6d 483119','463527 4e5926 a4ce44 302820',
 '423339 835234 ff9c2e 201a1b','251629 98152d ff3049 d8cbd2','0c324b b61761 21f8ff 141a2a',
 '201c2a ede5e4 d8f7ff 191724','313032 896138 ffc24d 667537','1e1d27 f5bb24 ffe566 20191b'
 ]
 const colors=palette[id-27].split(' ').map(c=>'#'+c)
 const skinColor=skin&&A.looks(id).find(l=>l.i===skin)?.color
 const tint=(c,f)=>skinColor?'#'+new T.Color(c).lerp(new T.Color(skinColor),f).getHexString():c
 const main=tint(colors[0],.23),trim=tint(colors[1],.72),glow=tint(colors[2],.7),hair=colors[3]
 const ink='#100f1d',steel='#7a8094',ivory='#fff1d4',gold='#edaa42',brown='#543126',red='#bc1831'
 const one=(...ids)=>ids.includes(id),big=one(31,32,34,41,47,48),slim=one(30,36,38,42,43,44,46,50,51),rock=one(31,41,47)
 const face=id===29?'#69371f':one(32,48,53)?'#9c5638':id===37?'#9e77c5':id===51?'#f7f2ed':id===49?'#efdbd6':one(34,52)?hair:'#ffbb89'
 const size=big?46:slim?29:35
 const both=f=>{for(const s of [-1,1])f(s,s<0?left:gun,legs[s<0?0:1])}
 function belt(y,w,c){add(body,'band',c,0,y,0,w,5,27);B(body,gold,0,y,14,9,5,2);B(body,ink,0,y,15,5,3,2)}
 function cloak(c,length,width,rag=false){
   for(let i=-2;i<=2;i++){
     const x=i*width/5,b=length-(rag?Math.abs(i%2)*10:Math.abs(i)*1.6)
     const o=add(tail,'coat',i%2?c:'#'+new T.Color(c).multiplyScalar(.68).getHexString(),x*.76,55-b*.5,-17,width/3,b,6)
     o.rotation.z=i*.105;o.rotation.x=.17
     if(rag)spike(tail,c,[x,22,-20],[x*1.4,47-b,-25],width/4,false,5)
   }
 }
 function scarf(c){
   E(body,c,0,61,1,43,12,33)
   both(s=>{
    const y=s<0?55:37
    arc(tail,c,[[0,60,-5],[18*s,56,-17],[37*s,y+5,-19],[54*s,y-5,-14]],8)
    spike(tail,c,[29*s,y+5,-20],[48*s,y-14,-24],7)
   })
 }
 function flame(g,x,y,z,c,light){
   E(g,c,x,y,z,15,18,15,true)
   for(let j=-1;j<=1;j++)spike(g,j?c:light,[x+j*5,y+3,z],[x+j*9+3,y+(j?17:24),z-5],8,true)
   E(g,light,x,y,z+6,8,12,6,true)
 }
 function openFace(){
   rig.style60.open=true
   if(!one(32,37,51))return
   E(head,face,0,80,0,41,39,36)
   E(head,face,0,73,3,35,24,31)
   both(s=>{
     E(head,face,s*19,76,0,7,10,7)
     E(head,ivory,s*8,78,16,10,10,4)
     E(head,ink,s*7.5,78,18,6.6,9,3)
     E(head,one(37,49,51)?glow:'#6b3831',s*7.5,76,19.3,4,3,1.3,true)
     E(head,'#ffffff',s*7-1,80,19.6,2.5,2.5,1.1,true)
     E(head,one(29,38,49)?'#574657':ink,s*8.4,83,18,13,3.1,2).rotation.z=s*.29
   })
   E(head,one(44,49,50)?'#9b203b':brown,0,69.5,18.2,6,.95,1)
   if(one(32,48,53))E(head,hair,0,67,11,27,12,14)
 }
 function mane(style){
   const c=hair
   E(head,c,0,89,-3,46,29,38)
   E(head,c,0,80,-10,43,37,26)
   if(style==='long'||style==='tail'){
     E(head,c,0,68,-14,42,54,17)
     for(let i=-2;i<=2;i++)spike(head,c,[i*7,77,-13],[i*11-5,38+Math.abs(i)*3,-21],14)
   }
   if(style==='tail'){
     E(head,trim,-14,98,-10,14)
     E(head,c,-24,104,-14,24,20,19)
     arc(head,c,[[-25,105,-14],[-36,96,-15],[-41,78,-16],[-53,73,-15]],14)
   }
   if(style==='crop')return
   if(id===44||id===49||id===38){
     both(s=>arc(head,c,[[s*7,99,11],[s*16,92,16],[s*19,81,14],[s*16,60,16]],7))
   }
   for(let i=-3;i<=3;i++){
     const x=i*5.7,z=18-Math.abs(i)*1.7
     if(style==='up'){
       const high=i%2?110:105
       spike(head,c,[x,92,z-6],[x*1.25+7,high,-6],14)
     }else{
       E(head,c,x,92,z-4,13,14,11)
       spike(head,c,[x,93,z-2],[x+8,80+Math.abs(i)*1.7,z+3],12,false,7)
     }
   }
   if(style!=='up')both(s=>spike(head,c,[18*s,89,7],[19*s,style==='long'?59:73,10],10))
 }
 function hood(c){
   E(head,c,0,82,-3,51,52,45)
   spike(head,c,[0,94,-1],[-4,114,-11],43,false,36)
   E(head,ink,0,79,9,42,41,23)
   both(s=>{
     arc(head,c,[[0,101,15],[14*s,91,20],[20*s,79,17],[17*s,59,13]],7)
     arc(head,c,[[0,102,13],[0,103,-1],[s*8,100,-15],[13*s,88,-21]],6)
   })
 }
 function maskEyes(c){
   both(s=>{
     E(head,ink,s*9,79,18,16,8,6).rotation.z=s*.32
     E(head,c,9*s,79,21,11,3.5,2,true).rotation.z=s*.32
     E(head,ivory,7*s,78.4,22,4,1.7,1,true).rotation.z=s*.32
   })
 }
 function pauldrons(c,d,spikes){
   both((s,g)=>{
     E(g,c,24*s,57,0,22,18,26)
     E(g,d,25*s,57,1,23,6,27)
     E(g,c,24*s,60,0,21,11,25)
     if(spikes)for(let i=-1;i<2;i++)spike(g,c,[s*27,61,i*7],[s*(39-3*i),74-Math.abs(i)*6,i*10],11)
   })
 }
 function orb(g,c,x,y,z,r){
   E(g,c,x,y,z,r,r,r,true);rim(g,c,x,y,z,r*1.45,true).rotation.y=.35
   E(g,ivory,x-1,y+2,z+r*.43,r*.32,r*.3,2,true)
 }
 rig.style60=chunks.style60={main,trim,glow,hair,face,big,slim,rock,open:false}
 // Botas, pernas e tronco com volumes próprios por classe.
 both((s,g,l)=>{
   const pants=one(29,36,38,50,51)&&s===1?trim:one(32,45,46,48,52)?'#332c37':main
   line(l,pants,[10*s,32,0],[13*s,15,1],big?20:slim?12:15)
   E(l,pants,11*s,24,0,big?22:slim?13:16,20,15)
   const boot=one(27,29,30,36,50,51)?trim:one(34,52)?face:main
   add(l,'band',boot,s*13,12,1,big?19:14,15,big?21:16)
   E(l,boot,13*s,6,5,big?24:16,12,big?28:23)
   E(l,ink,13*s,2.7,5,big?24:16,5,big?29:24)
   if(!rock&&!one(34,52)){
     E(l,one(29,42,49,53)?gold:trim,13*s,16,1,big?21:15,5,18)
     jewel(l,one(27,28,33,40)?steel:boot,13*s,16,9,11,13,5)
   }
 })
 add(body,'vest',one(32,48,52,53)?face:main,0,45,0,size,32,26)
 E(body,main,0,31,-1,size*.9,18,24)
 E(body,face,0,60,0,17,16,16)
 if(!rock)belt(34,size*.88,one(27,34,45)?trim:ink)
 both((s,g)=>{
   const bare=one(29,32,36,48,52,53)
   const sleeve=bare?face:main
   const x=big?34:29
   E(g,sleeve,s*(size/2+2),55,0,big?24:16,18,18)
   line(g,sleeve,[s*(size/2+2),54,1],[s*x,42,6],big?19:slim?10:14)
   E(g,sleeve,x*s,43,6,big?18:12,14,13)
   line(g,one(29,32,36,38,42,48,50,53)?trim:main,[s*x,44,6],[s*x,39,16],big?20:14)
   E(g,one(42,43,44,45,46,51,52)?face:one(29,32,36,53)?trim:main,x*s,39,16,big?19:13,15,15)
 })
 const plate=(c,edge)=>{
   both(s=>{
     E(body,c,s*9,53,9,21,17,14).rotation.z=s*.25
     line(body,edge,[s*17,57,14],[0,48,17],2)
     for(let i=0;i<2;i++)E(body,c,s*6,41+i*5,11,14,8,7)
   })
 }
 const jacket=(c,edge,open=false)=>{
   both(s=>{
     const x=open?9:4
     line(body,c,[s*15,59,8],[s*x,35,12],10)
     line(body,edge,[s*13,61,14],[s*(x-2),37,17],1.9)
     spike(body,c,[s*12,53,8],[s*20,69,-3],14)
   })
 }
 switch(id){
 case 27: // Rojo
   hood(trim);maskEyes(glow);plate(main,'#ae545a');pauldrons(main,trim,false)
   E(head,'#281927',0,71,15,28,18,11)
   jewel(head,'#451c28',0,72,21,9,14,3)
   both((s,g)=>{
     line(head,'#6f192b',[0,101,19],[s*16,89,22],2)
     for(let j=0;j<3;j++)spike(g,'#472232',[23*s,58-j*4,5],[(39-j*2)*s,59-j*6,4],10,false,16)
     line(body,brown,[s*15,59,13],[-s*13,37,16],3)
     E(g,trim,29*s,42,11,16,5,16)
     line(g,ink,[s*22,30,19],[s*40,54,24],5)
     line(g,steel,[s*30,54,25],[s*45,44,25],4)
     spike(g,'#7f1023',[s*36,49,24],[s*51,78,27],13,false,6)
     spike(g,glow,[s*38,49,27],[s*52,79,28],8,true,3)
     line(g,'#ffbfa9',[s*41,48,27.7],[s*52,79,28],1.7,true,true)
     jewel(g,glow,36*s,49,28,6,8,3,true)
     spike(tail,trim,[13*s,35,-1],[s*38,6,-16],14,false,6)
     spike(tail,trim,[6*s,35,-10],[16*s,2,-19],13,false,6)
   })
   rim(body,steel,0,48,19,9);jewel(body,red,0,48,19,6,7,4);scarf(trim)
   break
 case 28: // ZTAAA
   cloak(main,49,52,true);pauldrons(main,trim,true);plate(main,'#4983ba')
   E(head,main,0,81,0,42,45,38)
   for(let j=-2;j<=2;j++)spike(head,j%2?trim:main,[j*7,87,4],[j*12,114-Math.abs(j)*4,-2],12)
   both(s=>{
     spike(head,trim,[s*14,83,12],[s*24,103,19],9)
     line(head,trim,[s*15,86,13],[0,70,18],4)
     arc(body,glow,[[s*17,37,9],[s*14,44,15],[0,52,17]],1.3,true)
   })
   maskEyes(glow);rim(body,glow,3,51,18,20,true);rim(body,'#356dbc',3,51,18,25)
   E(body,'#030410',3,51,19,16,16,6,true)
   for(let j=0;j<7;j++)jewel(tail,glow,Math.sin(j*2.3)*25,14+j*5,-20,3,5,3,true)
   break
 case 29: // Knunka
   openFace();mane('up');plate(main,trim);jacket(main,gold)
   E(head,'#d3c8c6',0,64,12,17,6,8)
   spike(head,ivory,[0,64,13],[0,59,13],8)
   both(s=>E(head,ivory,s*15,71,11,5,13,6).rotation.z=-s*.53)
   both((s,g,l)=>{
     E(g,trim,s*29,41,12,17,18,15)
     line(g,ivory,[s*23,46,15],[s*31,36,21],2)
     spike(body,main,[s*12,35,-4],[s*28,9,-9],16,false,8)
     line(l,gold,[s*17,22,7],[s*14,6,11],3)
   })
   rim(body,gold,0,35,16,10);jewel(body,glow,0,35,17,6,7,3,true)
   break
 case 30: // 985
   openFace();mane('tail');E(body,face,0,42,0,25,13,22)
   E(body,main,0,54,0,33,16,27)
   both((s,g,l)=>{
     E(g,main,s*20,56,2,15,16,19)
     for(let j=0;j<3;j++){
       B(g,glow,s*28,42+j*3,14,8,1.2,3,true).rotation.z=.39*s
       B(l,glow,s*14,8+j*4,10,7,1.3,2,true).rotation.z=s*.52
     }
     arc(body,glow,[[s*12,59,11],[s*9,52,14],[0,49,14]],1.5,true)
     spike(tail,trim,[s*10,34,-4],[s*21,6,-17],8)
   })
   break
 case 31: case 41: case 47: { // UIYE, Grogh, Verry
   const moss=id===47,mecha=id===41
   add(head,'stone',main,0,moss?74:78,moss?6:0,40,40,37)
   both((s,g,l)=>{
     for(let j=0;j<3;j++){
       add(g,'stone',j===2?main:trim,s*(25+6*j),59-j*10,3+j*6,27,27,29)
       add(body,'stone',main,s*(9+j*2),40+j*8,10,24,17,17)
       add(l,'stone',main,13*s,8+j*8,2,22,18,21)
       add(g,'stone',main,s*(30+j*7),35,23,9,13,11)
     }
     E(head,glow,s*8,77,21,11,4,3,true).rotation.z=s*.19
     if(moss){
       for(let j=0;j<5;j++){
         const x=s*(9+j*6)
         add(head,'stone',trim,x,91-j*6,0,20,20,22)
         arc(head,trim,[[x,94-j*6,7],[x+5,80-j*6,14],[x,59-j*5,14]],3)
         spike(body,trim,[s*(3+j*3),41,14],[s*(4+j*3),5+j*3,14],7)
       }
     }else if(mecha){
       for(let j=0;j<3;j++)spike(g,trim,[s*28,64,j*7-7],[s*(40+j),82-j*4,j*10-10],10)
       arc(g,glow,[[s*20,66,12],[s*34,57,16],[s*30,44,21],[s*44,34,27]],3,true)
       arc(l,glow,[[s*10,27,8],[s*17,17,13],[s*12,4,14]],2.6,true)
       spike(head,trim,[s*13,92,0],[s*18,106,-5],12)
       rim(g,glow,s*37,40,24,25,true)
     }else{
       B(g,trim,35*s,46,15,25,6,24)
       rim(g,'#735236',35*s,46,28,10)
       line(body,brown,[s*18,57,17],[0,50,20],5)
     }
   })
   if(!moss){rim(body,mecha?glow:gold,0,52,21,18,mecha);jewel(body,glow,0,52,21,12,18,10,true)}
   if(mecha)maskEyes(glow)
   break
 }
 case 32: // Rtess
   openFace();mane('crop');jacket(trim,steel,true)
   E(head,steel,0,78,16,39,13,10);E(head,ink,0,79,19,35,10,8)
   both((s,g)=>{
     E(head,glow,8*s,79,23,12,4,3,true)
     add(g,'band',ink,34*s,42,14,26,21,26)
     B(g,'#6e3737',34*s,42,19,24,22,22)
     for(let j=0;j<4;j++)E(g,red,s*(25+6*j),45,30,6,12,8)
     rim(g,glow,s*34,42,29,32,true);rim(g,'#fa7747',s*34,42,28,27,true)
     E(g,steel,s*23,57,2,23,14,22)
   })
   break
 case 33: // Atizz
   plate(main,red);E(head,main,0,81,0,45,43,40)
   both((s,g)=>{
     spike(head,trim,[s*8,90,11],[s*21,104,-8],12)
     arc(head,red,[[0,67,17],[s*14,75,17],[s*17,91,10],[s*9,98,-4]],2.5)
     line(head,trim,[s*8,80,19],[0,95,13],3)
     spike(g,trim,[s*20,56,0],[s*37,63,-5],12)
   })
   maskEyes(glow)
   for(let i=0;i<7;i++)B(left,i%2?red:glow,-32-i%3*4,21+i*6,19,5+i%3*3,2,3,true)
   spike(left,glow,[-30,42,16],[-48,8,10],6,true)
   break
 case 34: // Grizz
   E(head,hair,0,79,0,52,47,44);E(head,'#c78c51',0,72,18,29,22,24)
   E(head,ink,0,77,29,17,11,8);E(head,'#3e1419',0,65,26,17,8,6)
   both((s,g,l)=>{
     E(head,hair,s*18,96,0,16,16,13);E(head,'#441f1a',s*18,96,6,10,10,5)
     E(head,ink,10*s,82,19,8,6,4);E(head,'#ffca65',s*10,82,21,3,3,2,true)
     E(head,brown,s*11,86,18,15,5,6).rotation.z=s*.31
     spike(head,ivory,[s*6,68,28],[s*5,61,29],4)
     E(g,hair,35*s,40,15,25,23,22)
     for(let j=0;j<4;j++){
       spike(g,ivory,[s*(26+6*j),39,22],[s*(26+6*j),28,29],5)
       spike(l,ivory,[s*(6+j*5),5,14],[s*(6+j*5),2,22],4)
     }
     spike(body,trim,[s*10,35,7],[s*10,11,7],15)
   })
   E(gun,steel,25,57,0,29,22,32);line(body,brown,[-16,37,15],[22,64,15],8)
   rim(body,gold,6,51,20,11)
   break
 case 35: // OUIP
   hood(main);jacket(main,trim);E(head,trim,0,75,17,35,29,17)
   both((s,g,l)=>{
     E(head,'#536572',s*9,84,22,15,11,6)
     E(head,ink,9*s,84,24,11,8,4)
     E(head,glow,s*9,84,26,7,4,2,true)
     add(head,'band',trim,s*15,71,20,11,12,11).rotation.x=Math.PI/2
     rim(head,glow,s*15,71,26,10,true)
     add(tail,'band',glow,s*18,50,-6,10,29,10,true)
     E(tail,trim,s*18,65,-6,11,8,11)
     B(body,trim,14*s,36,12,9,12,8)
   })
   E(head,ink,0,71,24,17,17,13);rim(head,glow,0,71,30,12,true)
   for(let j=-1;j<=1;j++)B(head,steel,j*3,71,31,1,7,2)
   break
 case 36: // Jetde
   openFace();mane('tail')
   E(body,face,0,43,0,24,14,23);E(body,trim,0,53,0,33,16,28)
   both((s,g,l)=>{
     E(g,trim,s*28,41,14,12,19,15).rotation.z=-s*.2
     B(g,steel,30*s,42,21,9,10,3)
     jewel(l,trim,13*s,19,9,14,19,7)
     line(body,steel,[s*13,59,10],[s*9,47,12],3)
   })
   jewel(body,glow,0,55,15,8,11,3,true)
   break
 case 37: // Xillen
   openFace();mane('up');plate(main,trim)
   both((s,g)=>{
     for(let j=0;j<4;j++)arc(head,trim,[[s*(7+j*3),95-j*3,10],[s*24,89-j*3,-4],[s*(33-j),73-j*6,-23]],7)
     spike(head,face,[s*16,78,1],[s*30,88,-5],10)
     spike(g,trim,[s*28,42,6],[s*40,58,-5],8)
     E(head,ink,8*s,78,19,13,8,4).rotation.z=s*.32
     E(head,glow,s*8,78,21,8,3,2,true).rotation.z=s*.32
   })
   jewel(head,main,0,89,17,8,13,7)
   break
 case 38: // Thuvaa
   openFace();mane('long');cloak('#c6dbfa',51,60);jacket(main,trim)
   both((s,g)=>{
     for(let j=0;j<6;j++)E(body,'#fffaff',s*(4+j*3),56+j,14-j,8)
     spike(body,main,[s*11,38,4],[s*24,4,0],15,false,9)
     for(let j=0;j<3;j++)spike(g,glow,[s*(23+j*6),42,16],[s*(20+j*9),j===1?69:59,14],6,true)
     orb(g,'#aef8ff',30*s,43,19,11)
   })
   break
 case 39: // Ytiri
   cloak(main,40,42,true);E(head,ink,0,81,0,40,42,37);maskEyes(glow)
   for(let i=0;i<8;i++){
     const t=i*.78,x=Math.sin(t)*17,z=Math.cos(t)*15
     arc(head,i%2?trim:main,[[x,83,z],[x+6,95,z],[x,105,z-4],[x+10,110,z-7]],9)
   }
   both((s,g)=>{
     for(let j=0;j<4;j++)line(body,j%2?trim:main,[s*16,61-j*6,12],[-s*14,48-j*6,13],4)
     for(let j=0;j<3;j++)arc(g,trim,[[s*30,38,14],[s*(36+5*j),47,18],[s*(34+5*j),55+j*3,13]],4)
     orb(g,'#9c40cc',s*32,46,17,8)
     spike(tail,trim,[s*7,35,-4],[s*48,18,-13],7)
   })
   break
 case 40: // Lkugh
   hood(main);cloak(main,39,43,true);pauldrons(trim,main,false)
   for(const [g,y,z,r] of [[head,98,21,19],[body,51,15,12]]){
     E(g,ivory,0,y,z,r,r,4,true);E(g,ink,4,y+3,z+2,r*.87,r*.87,4,true)
   }
   both((s,g)=>{
     for(let j=0;j<3;j++)line(g,steel,[s*24,42+j*3,13],[s*33,37+j*3,15],2)
     line(head,trim,[0,67,20],[s*13,72,19],2)
     spike(body,trim,[s*10,35,10],[s*14,10,7],14,false,4)
   })
   break
 case 42: // Dart
   openFace();mane('swept');jacket(main,trim);cloak(main,42,52)
   line(gun,brown,[-35,21,20],[43,60,22],4)
   rim(gun,gold,41,60,22,17);orb(gun,glow,41,60,22,8)
   for(const [x,y,c] of [[-34,75,'#fb7214'],[-42,48,'#319aff'],[36,82,'#afffd1'],[44,36,'#d79853']])orb(body,c,x,y,3,12)
   break
 case 43: // Trefoh
   openFace();E(head,main,0,86,-7,52,55,40);cloak(main,53,60,true);jacket(main,trim)
   spike(head,main,[0,101,-5],[0,105,-39],26)
   both(s=>{
     arc(head,main,[[0,103,10],[s*17,94,16],[s*23,80,8],[s*19,58,9]],12)
     line(head,trim,[0,103,18],[s*16,94,22],2)
     spike(head,hair,[s*15,83,10],[s*11,53,14],9)
     for(let j=0;j<3;j++)spike(body,trim,[s*17,54,4],[s*(33+j*3),62-j*6,5],9)
     for(let j=0;j<4;j++)E(body,j%2?main:trim,s*(5+j*3),26,3,11,35-j*5,9).rotation.z=s*(.2+j*.13)
   })
   for(let i=0;i<8;i++)E(left,'#6eaf22',-36+Math.cos(i*1.3)*8,31+i*3,17,6,11,4).rotation.z=i
   orb(gun,'#c679fa',34,53,16,11)
   break
 case 44: // Yoi
   openFace();mane('long');jacket(main,trim);cloak(trim,30,30,true)
   both(s=>{
     arc(head,trim,[[s*16,72,0],[s*28,80,-6],[s*30,95,-10],[s*22,107,-10]],7)
     arc(tail,trim,[[s*8,50,-4],[s*35,45,-20],[s*38,30,-24],[s*52,28,-18]],4)
     spike(body,main,[s*10,35,8],[s*22,5,3],12,false,5)
   })
   arc(left,trim,[[-29,42,15],[-33,25,17],[-45,12,17],[-59,8,17]],8)
   arc(left,glow,[[-26,39,20],[-30,24,20],[-45,12,20],[-59,8,20]],2,true)
   jewel(body,glow,0,50,16,7,10,3,true)
   break
 case 45: // Flame
   openFace();mane('up');cloak(main,46,58,true);jacket(main,trim)
   both((s,g,l)=>{
     flame(g,s*34,46,16,trim,glow)
     for(let j=0;j<3;j++)spike(tail,j%2?trim:glow,[s*(10+7*j),11+j*2,-20],[s*(16+9*j),32+j*2,-21],7,true)
     arc(l,glow,[[s*8,20,6],[s*16,12,10],[s*14,6,16]],2,true)
   })
   break
 case 46: // Perry
   openFace();mane('tail');scarf(trim);jacket(main,trim)
   both((s,g)=>{
     for(let i=0;i<4;i++){
       E(g,trim,s*(30+Math.sin(i*2)*10),38+i*6,18,7,13,4).rotation.z=s*i
       spike(body,main,[s*(4+i*3),35,4],[s*(7+5*i),12+i,6],9)
     }
     arc(g,glow,[[s*24,45,18],[s*36,32,16],[s*45,45,14],[s*35,66,10]],2,true)
   })
   E(head,main,0,100,0,20,15,17)
   break
 case 48: // Hock
   openFace();mane('crop');jacket(brown,ink,true);pauldrons(brown,steel,false)
   line(tail,brown,[-29,79,-10],[29,13,-17],6)
   B(tail,ink,-30,79,-10,39,21,23).rotation.z=.57
   for(let i=-1;i<=1;i++)B(tail,i?steel:trim,-30+14*i,79+9*i,-10,6,23,25).rotation.z=.57
   both((s,g,l)=>{
     B(g,trim,34*s,39,13,21,20,19)
     for(let i=-1;i<=1;i++)B(g,steel,s*(34+6*i),39,23,4,14,3)
     B(l,brown,s*15,24,7,16,12,9)
   })
   line(body,brown,[-15,60,14],[15,38,14],6)
   break
 case 49: // Vlad
   openFace();mane('long');cloak(main,54,60);jacket(main,red)
   both((s,g)=>{
     spike(body,trim,[s*15,52,2],[s*30,75,-8],17,false,11)
     spike(tail,trim,[s*13,51,-7],[s*35,6,-14],19,false,4)
     spike(head,ivory,[s*3,70,19],[s*3,66,19],2)
     for(let i=-1;i<=1;i++)spike(g,glow,[s*(29+4*i),39,20],[s*(30+6*i),26,22],3,true)
     E(g,trim,s*29,40,17,15,16,15)
     line(body,gold,[0,40,15],[s*9,55,15],1.3)
   })
   jewel(body,red,0,50,17,9,12,6)
   break
 case 50: // Kl,o
   openFace();mane('swept');jacket(main,gold)
   both((s,g)=>{
     const c=s>0?trim:main
     arc(head,c,[[s*6,94,-1],[s*17,109,-1],[s*33,104,0],[s*37,87,2]],15)
     E(head,gold,s*37,87,2,7)
     for(let i=0;i<4;i++)spike(body,i%2?main:trim,[s*(3+i*3),35,2],[s*(6+i*7),i%2?18:6,-2],12,false,7)
     jewel(head,trim,s*9,71,17,5,8,3)
   })
   for(let i=0;i<5;i++){
     const x=-39+Math.cos(i*1.27)*12,y=51+Math.sin(i*1.27)*13
     jewel(left,i%2?glow:'#ff3694',x,y,18,7,13,6,true)
   }
   break
 case 51: // Klopp
   openFace();E(head,hair,0,84,-9,46,42,35)
   for(let i=0;i<11;i++)E(head,hair,21*Math.cos(i*.315),84+Math.sin(i*.315)*15,4,12,12,13)
   for(let i=0;i<14;i++)E(body,ivory,18*Math.cos(i*.45),60,15*Math.sin(i*.45),9,10,10)
   both((s,g)=>{
     E(head,ink,8*s,78,17,11,15,5)
     E(head,ivory,8*s,78,20,5,4,2,true)
     B(body,s>0?trim:ink,7*s,46,12,13,19,6)
     E(g,trim,s*29,40,14,17,11,16)
     for(let j=0;j<3;j++)rim(g,steel,s*(33+j*2),32-j*5,15,8).rotation.y=j%2
   })
   arc(head,ink,[[-8,72,18],[0,69,19],[9,72,18]],1.6)
   for(let i=0;i<3;i++)jewel(body,ink,5,41+i*6,16,5,6,3)
   break
 case 52: // Frogh
   E(head,hair,0,79,1,54,36,40);E(head,'#c5ad69',0,72,7,48,21,33)
   E(body,'#c4a665',0,49,8,27,30,17)
   both((s,g)=>{
     E(head,hair,s*16,90,4,20,20,18)
     E(head,'#fbd35e',s*16,90,12,13,13,8)
     E(head,ink,s*16,90,16,6,11,4)
     E(head,'#ffffff',s*16-1,93,18,3,3,2,true)
     E(head,hair,s*5,81,20,3,2,2)
     E(g,hair,24*s,54,0,21,19,18)
     for(let j=0;j<3;j++)E(g,'#a8602b',s*29,39+j*3,15,17,5,17)
   })
   arc(head,brown,[[-16,76,19],[0,73,24],[16,76,19]],2);both((s,g)=>{line(g,hair,[18*s,55,0],[28*s,44,4],17);E(g,hair,29*s,40,13,17,16,16)})
   belt(33,35,brown)
   break
 case 53: // Jimmy
   openFace();mane('crop');jacket(main,trim,true)
   E(head,hair,0,96,-3,38,17,33)
   add(body,'coat',main,0,30,0,39,17,30)
   both((s,g,l)=>{
     E(g,ink,29*s,50,18,21,23,21)
     E(g,trim,29*s,45,18,20,7,20)
     E(g,ink,29*s,53,21,20,17,20)
     arc(g,glow,[[s*33,60,31],[s*26,53,32],[s*32,53,32],[s*24,47,31]],2.6,true)
     line(l,trim,[s*17,21,7],[s*16,7,13],3)
     for(let i=0;i<2;i++)line(body,trim,[s*(10+5*i),37,12],[s*(13+5*i),23,11],2)
   })
   break
 }
 if(skinColor){
   both((s,g)=>{jewel(g,skinColor,s*23,65,1,10,17,10,true);rim(g,skinColor,s*28,42,17,20,true)})
   rim(tail,skinColor,0,55,-9,42,true)
 }
 for(const node of nodes){batch(node,satin);batch(node,basic)}
 for(const [i,geo,mat] of chunks)nodes[i].add(new T.Mesh(geo,mat))
 sortepCache57.set(key,chunks)
 return rig
}
function animateSortep3D(o,p,t){
 if(o?.snModelId==null)return
 const id=o.snModelId,cast=Math.sin(Math.PI*A.clamp((p.casting||0)/.48,0,1))
 const stride=o.pose?Math.sin(o.pose.stride)*o.pose.run:p.walk?Math.sin(t*9):0
 const punch=[29,32,34,41,48,52,53].includes(id),spell=[35,36,38,39,42,43,45,46,50].includes(id)
 const wave=Math.sin(t*3+id)*.05
 o.gun.rotation.x=-.37*stride-(punch?1.28:spell?.68:1)*cast+wave
 o.snLeft.rotation.x=.37*stride-(spell?.77:id===27?.54:.13)*cast-wave
 o.gun.rotation.z=.06+cast*(id===27?1.05:punch?-.32:.33)
 o.snLeft.rotation.z=-.06-cast*(id===27?.74:.24)
 o.gun.rotation.y=id===27?-.65*cast:0
 o.snLeft.rotation.y=id===27?.65*cast:0
 o.snTail.rotation.x=.04+Math.abs(stride)*.23+cast*.23+wave
 o.snTail.rotation.z=.085*stride+wave
}

// Fantom • hand-sculpted spectral ventriloquist dummy. Its marionette strings
// visibly connect the articulated limbs to the hovering controller.
function fantomRig705(parent,skin=0,evolved=false){
 const a=group(parent),body=group(a,0,.18,0),head=group(body,0,1.66,0),legs=[],arms=[];
 const palettes=[
  ['#fff7e8','#39215d','#1b122c','#12e6f8','#f6e0aa','#f1b834'],
  ['#e1ffe8','#26534d','#2b443a','#a9f5ba','#d4ffe7','#d0cf93'],
  ['#ffd8b8','#603226','#592a3f','#ff9f69','#ffe5a0','#e59c69'],
  ['#e9c7ff','#34224e','#402843','#f794ff','#b7d8ff','#bc73dc'],
  ['#fff2bd','#5b2846','#352a52','#ffe192','#fff8d3','#d8a74d']
 ];
 let [porcelain,cloth,ink,glow,light,metal]=palettes[skin]||palettes[0];
 if(evolved){porcelain='#e6fff7';cloth='#223866';glow='#8bffe8';light='#cefff4';metal='#e8c97b'}
 const orb=(g,c,x,y,z,w,h=w,d=w,flat=false)=>shape(g,'orb',c,x,y,z,w,h,d,flat),box=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'box',c,x,y,z,w,h,d,flat);
 const rod=(g,c,x,y,z,w,h,d=w)=>shape(g,'cyl',c,x,y,z,w,h,d);
 const gun=group(body,.64,.9,.35); // invisible hand reference; no weapon.
 // Tailcoat & wooden articulated ribcage.
 orb(body,ink,0,.77,0,1.0,1.30,.74);
 orb(body,cloth,0,.90,.015,1.15,1.10,.79);
 orb(body,ink,0,.91,.406,.50,.69,.11);
 for(const side of [-1,1]){
  const lapel=box(body,metal,.27*side,1.03,.405,.14,.70,.075);lapel.rotation.z=side*.35;
  const tail=shape(body,'cone',cloth,side*.25,.34,-.20,.42,.7,.45);tail.rotation.z=side*.16;tail.rotation.x=Math.PI-.25;
 }
 for(let i=0;i<3;i++)orb(body,metal,0,.97-i*.19,.483,.092,.092,.055);
 for(const side of [-1,1]){
  const tie=orb(body,glow,side*.155,1.30,.46,.31,.21,.1);tie.rotation.z=side*.22;
 }
 orb(body,metal,0,1.3,.51,.13,.15,.085);
 rod(body,metal,0,1.39,0,.19,.34,.19);
 // Portrait fidelity: ivory opera mask, long almond sockets with brilliant
 // cyan eyes, embossed gold flourishes, swept hair and tall purple top hat.
 // The support scalp is deep violet, with sculpted lavender/white crest locks;
 // retain full 3D depth at the rear instead of a flat facial decal.
 const hairDark=skin===0?'#30264b':ink,hairMid=skin===0?'#a69bd9':metal,hairLight=skin===0?'#eeeaff':porcelain;
 orb(head,hairDark,0,.045,-.105,1.24,1.28,1.05);
 orb(head,hairMid,0,.23,-.285,1.40,1.09,.82);
 // Curved extruded wave geometry, shared across instances/skins. Ends taper
 // into swept points, exactly like the illustrated forelock/side silhouette.
 const lockGeoKey='fantom711/wavelock';
 let lockGeo=identityGeo703.get(lockGeoKey);
 if(!lockGeo){const v=new T.Shape();v.moveTo(-.10,-.24);v.bezierCurveTo(-.38,-.40,-.61,-.15,-.54,.08);v.bezierCurveTo(-.45,.24,-.25,.27,-.15,.50);v.bezierCurveTo(-.16,.22,.11,.25,.22,.10);v.bezierCurveTo(.40,-.13,.22,-.24,-.10,-.24);lockGeo=new T.ExtrudeGeometry(v,{depth:.21,bevelEnabled:true,bevelThickness:.09,bevelSize:.085,bevelSegments:2,curveSegments:10,steps:1});identityGeo703.set(lockGeoKey,lockGeo);}
 const lock=(c,x,y,z,w,h,d,rx,ry,rz)=>{const m=new T.Mesh(lockGeo,identityMat703(c));m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.set(rx,ry,rz);head.add(m);return m;};
 for(const side of [-1,1]){
  const sign=side<0?1:-1;
  lock(hairDark,.46*side,-.05,-.24,sign*.92,.83,1,.08,side*.12,side*.11);
  lock(hairMid,.50*side,.02,-.095,sign*.88,.83,.93,.06,side*.19,side*.10);
  lock(hairLight,.51*side,.28,-.13,sign*.98,.95,.88,.05,side*.17,side*.24);
  lock(hairMid,.40*side,-.35,-.34,sign*.85,.74,.95,.11,side*.30,side*.28);
 }
 lock(hairLight,-.16,.53,-.27,1.25,.72,1.33,.35,.14,-.26);
 // The entire oval mask is distinct from the dark scalp, with a gold rim.
 orb(head,metal,0,.055,.185,1.21,1.25,.83);
 orb(head,porcelain,0,.055,.224,1.16,1.20,.85);
 const faceZ=(x,y)=>.224+.425*Math.sqrt(Math.max(.04,1-(x/.58)**2-((y-.055)/.60)**2));
 const facePatch=(name,c,draw,lift,flat=false)=>{
  const key='fantom711/mask/'+name;let geo=identityGeo703.get(key);
  if(!geo){const q=new T.Shape();draw(q);const planar=new T.ShapeGeometry(q,12).toNonIndexed(),pts=planar.attributes.position,meshPts=[];
   // Subdivide each planar triangle before curving it so the eye patches do
   // not disappear through the convex mask surface at their centers.
   const n=5;
   for(let k=0;k<pts.count;k+=3){const ax=pts.getX(k),ay=pts.getY(k),bx=pts.getX(k+1)-ax,by=pts.getY(k+1)-ay,cx=pts.getX(k+2)-ax,cy=pts.getY(k+2)-ay;
    const emit=(i,j)=>{const x=ax+(bx*i+cx*j)/n,y=ay+(by*i+cy*j)/n;meshPts.push(x,y,faceZ(x,y)+lift);};
    for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){emit(i,j);emit(i+1,j);emit(i,j+1);if(i+j<n-1){emit(i+1,j);emit(i+1,j+1);emit(i,j+1);}}
   }
   planar.dispose();geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(meshPts,3));geo.computeVertexNormals();identityGeo703.set(key,geo);}
  const mat=flat?(materials[c+true]??=new T.MeshBasicMaterial({color:c,side:T.DoubleSide})):identityMat703(c);const mesh=new T.Mesh(geo,mat);head.add(mesh);return mesh;
 };
 for(const side of [-1,1]){
  const x=n=>side*n,sideName=String(side);
  facePatch('socket'+sideName,'#170e2b',q=>{q.moveTo(x(.06),.20);q.quadraticCurveTo(x(.19),.40,x(.47),.33);q.quadraticCurveTo(x(.51),.10,x(.31),-.11);q.quadraticCurveTo(x(.12),-.02,x(.06),.20);q.closePath()},.021);
  facePatch('iris'+sideName,glow,q=>{q.moveTo(x(.21),.21);q.quadraticCurveTo(x(.35),.35,x(.40),.20);q.quadraticCurveTo(x(.42),.02,x(.30),-.025);q.quadraticCurveTo(x(.20),.03,x(.21),.21);q.closePath()},.036,true);
  const px=x(.294),py=.217;orb(head,'#edffff',px,py,faceZ(px,py)+.042,.083,.124,.045,true);
 }
 // Wearable gold tracery follows the mask surface edge, forehead, and cheeks.
 const flourish=(name,coords,width=.016)=>{const key='fantom711/filigree/'+name;let geo=identityGeo703.get(key);if(!geo){const q=coords.map(([x,y])=>new T.Vector3(x,y,faceZ(x,y)+.026));geo=new T.TubeGeometry(new T.CatmullRomCurve3(q),22,width,6,false);identityGeo703.set(key,geo);}head.add(new T.Mesh(geo,identityMat703(metal)));};
 flourish('forehead',[[0,.53],[-.11,.49],[-.25,.38],[-.16,.45],[-.05,.47],[.07,.52],[.23,.43],[.33,.35],[.44,.26]],.018);
 for(const side of [-1,1])flourish('cheek'+side,[[side*.50,.22],[side*.49,.07],[side*.46,-.05],[side*.39,-.12],[side*.30,-.11],[side*.27,-.02],[side*.32,.01],[side*.35,-.05],[side*.30,-.20],[side*.20,-.40]],.014);
 // Keep the articulated jaw joint for animation/skin evolution, but hide the
 // former painted grin and nose; this smooth porcelain mask is expressionless.
 const jaw=group(head,0,-.36,-.035);orb(jaw,hairDark,0,-.07,-.07,.70,.30,.56);
 const hat=group(head,.025,.635,-.10);hat.rotation.z=-.21;hat.rotation.x=-.08;
 rod(hat,ink,0,0,0,1.24,.085,1.11);
 rod(hat,cloth,0,.065,0,1.20,.092,1.08);
 rod(hat,cloth,0,.32,0,.86,.57,.79);
 rod(hat,ink,0,.59,0,.95,.11,.87);
 rod(hat,metal,0,.15,0,.90,.13,.83);
 rod(hat,hairMid,0,.64,0,.96,.075,.88);
 box(hat,metal,0,.16,.408,.23,.15,.06);
 box(hat,ink,0,.16,.445,.13,.07,.025);
 if(evolved||skin===4){for(let i=0;i<5;i++){const ang=i*Math.PI*2/5;shape(hat,'gem',i%2?metal:glow,Math.cos(ang)*.43,.62,Math.sin(ang)*.41,.14,.31,.14,true)}}
 else if(skin===2||skin===3){const ornament=shape(hat,'gem',glow,0,.64,0,.30,.35,.27,true);ornament.rotation.z=.32}
 // Portrait jacket: a luminous cyan bow tie with gold collar and piping.
 // Add tailored dark lapels over the previous vest rather than replacing rig.
 for(const side of [-1,1]){
  const rim=box(body,metal,side*.37,.79,.398,.10,.73,.09);rim.rotation.z=-side*.22;
  const lapel=box(body,ink,side*.27,1.04,.45,.18,.56,.075);lapel.rotation.z=side*.48;
  const cuff=box(body,metal,side*.45,.65,.355,.11,.12,.14);cuff.rotation.z=side*.36;
 }
 const ends=[];
 for(const side of [-1,1]){
  const arm=group(body,side*.61,1.08,0),elbow=group(arm,side*.18,-.31,0),hand=group(elbow,side*.10,-.35,.04);
  arms.push({arm,elbow,hand,side});
  orb(arm,metal,0,0,0,.28);orb(arm,cloth,side*.12,-.15,0,.30,.46,.29);
  orb(elbow,metal,0,0,0,.22);orb(elbow,porcelain,side*.045,-.17,.015,.21,.37,.21);
  rod(hand,cloth,0,.05,0,.25,.13);orb(hand,porcelain,0,-.055,.03,.32,.35,.27);
  for(let i=0;i<3;i++)box(hand,ink,(i-1)*.067,-.118,.154,.024,.12,.025);
  ends.push(hand);
  const leg=group(body,side*.26,.49,0),knee=group(leg,0,-.24,0),foot=group(knee,0,-.28,.09);
  legs.push(leg);orb(leg,metal,0,0,0,.23);orb(leg,cloth,0,-.10,0,.25,.34,.27);
  orb(knee,metal,0,0,0,.19);orb(knee,porcelain,0,-.12,.01,.18,.30,.18);
  orb(foot,cloth,0,-.04,.05,.29,.21,.51);rod(foot,metal,0,.045,0,.21,.09);
  ends.push(foot);
 }
 // Floating ethereal wake threaded through the articulated feet.
 const mist=group(body,0,-.11,0);
 for(let i=0;i<5;i++){const angle=i*2.4;const q=orb(mist,i%2?glow:cloth,Math.cos(angle)*(.26+i*.025),.14+i*.07,Math.sin(angle)*(.19+i*.023),.15,.40,.18,true);q.rotation.z=Math.sin(angle)*.33}
 const controller=group(body,0,3.13,0);
 box(controller,metal,0,0,0,1.65,.075,.13);
 box(controller,metal,0,.015,0,.14,.09,1.06);
 orb(controller,ink,0,.057,0,.28,.23,.28);
 shape(controller,'gem',glow,0,.19,0,.21,.32,.21,true);
 for(const x of [-.8,.8])orb(controller,glow,x,0,0,.14,.17,.14,true);
 for(const z of [-.51,.51])orb(controller,glow,0,0,z,.14,.17,.14,true);
 const startPoints=[group(controller,-.76,0,0),group(controller,0,0,-.46),group(controller,.76,0,0),group(controller,0,0,.46),group(controller,0,0,0)];
 ends.push(hat);
 const strings=startPoints.map(()=>rod(body,light,0,0,0,.022,1,.022));
 const rig={a,body,head,legs,gun,puppet705:{arms,jaw,controller,strings,startPoints,ends,mist}};
 animateFantom705(rig,.5,null);
 return rig;
}
function animateFantom705(o,t,p){
 const q=o.puppet705;if(!q)return;
 const pace=p?.walk?1:.42,casting=Math.max(0,p?.casting||0);
 o.body.position.y=.20+.12*Math.sin(t*3.6)+(p?.walk?.065*Math.sin(t*7):0);
 o.body.rotation.z=.035*Math.sin(t*2.7)+.10*casting;
 o.head.rotation.x=-.11+.07*Math.sin(t*4.1);
 o.head.rotation.z=.07*Math.sin(t*3.3+.6);
 q.jaw.rotation.x=.04+.21*casting+Math.max(0,Math.sin(t*2.8))*.065;
 q.arms.forEach(({arm,elbow,side},i)=>{arm.rotation.z=side*(.14+.14*Math.sin(t*4+i*2)*pace+.38*casting);arm.rotation.x=.16*Math.sin(t*5+i);elbow.rotation.z=-side*(.12+.17*Math.sin(t*3+i));});
 o.legs.forEach((leg,i)=>{leg.rotation.x=.20*Math.sin(t*4.1+i*Math.PI)*pace;leg.rotation.z=.07*Math.sin(t*3.6+i);leg.position.y=.49;});
 q.controller.rotation.y=.22*Math.sin(t*2.1);q.controller.rotation.z=.13*Math.sin(t*3.2);q.controller.position.y=3.13+.06*Math.sin(t*2);
 q.mist.rotation.y=t*.83;
 o.a.updateMatrixWorld(true);
 const up=new T.Vector3(0,1,0);
 for(let i=0;i<q.strings.length;i++){
  const from=o.body.worldToLocal(q.startPoints[i].getWorldPosition(new T.Vector3())),to=o.body.worldToLocal(q.ends[i].getWorldPosition(new T.Vector3())),d=to.clone().sub(from),m=q.strings[i];
  m.position.copy(from.clone().add(to).multiplyScalar(.5));m.scale.y=d.length();m.quaternion.setFromUnitVectors(up,d.normalize());
 }
}
