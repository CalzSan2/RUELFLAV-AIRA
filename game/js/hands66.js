'use strict'
// One anatomical profile, cuff, dorsal detail and spell focus per Xunk.
// id order follows A.heroes; skeleton and assets are local to the first-person pass.
const gauntlets66=[
 // name, anatomy, crest, digitCount, breadth, finger length, primary, secondary, key, power shape
 ['Finn','pilot','wing',5,1,1,'6c3825','273344','ffbd47','spark'],
 ['Bita','mech','piston',4,1.15,.88,'108987','d4f5f0','ffcb66','cog'],
 ['Pipa','leaf','bud',4,.95,1.06,'398356','7aba4a','f778bc','petal'],
 ['Brasa','talon','scale',4,1.1,1,'932417','ee6032','ffcd46','flame'],
 ['Orbe','cloth','star',5,.91,1.15,'412475','281b52','ffd56c','star'],
 ['Zênite','paw','sun',4,1.18,.79,'c57b2c','ffdf9e','ffad21','sun'],
 ['Grol','pencil','eraser',5,.96,1.16,'ffc035','f79417','fc7988','lead'],
 ['Jone Pikes','bare','venom',5,.98,1.03,'aa6040','281936','c050ff','toxin'],
 ['Ktrak Calzsan','bare','compass',5,1.03,1,'bd7652','99222d','ffd276','elements'],
 ['Hub Hub','oak','hinge',4,1.21,.9,'88432b','d58b42','ffc34c','block'],
 ['Kel','wing','plume',4,.96,1.06,'f0a21a','ffe273','ffe9ae','egg'],
 ['Laranja Player','runner','speed',5,.97,.98,'171825','ce2826','ffbf4e','bolt'],
 ['Tik Tak','brass','clock',5,1,1.04,'95602c','38262a','ffde77','cog'],
 ['Zapp','plug','prong',4,1.02,1.08,'d6dbea','253a61','ffdd39','bolt'],
 ['Bolho','bubble','soap',4,1.08,.92,'379ab5','83ebf6','ffabeb','bubble'],
 ['VHS','screen','signal',4,1.1,.93,'433166','a462c1','56fff6','pixel'],
 ['Dentão','vine','jaw',4,1.16,1.07,'2d693a','9ccb40','ff5e68','fang'],
 ['Wey','box','straw',5,1,1,'f9d9a6','df6483','7d433a','icecream'],
 ['Jey','slime','horn',4,1.09,1.16,'25193c','543565','c980ff','drip'],
 ['Foster','match','matchbox',5,.93,1.16,'dfa05e','f5c990','ed3422','flame'],
 ['Six','arc','six',4,.98,1.06,'123d80','26b2cf','90faff','ring'],
 ['Seven','arc','seven',5,.94,.98,'9e3824','e97722','ffdb54','prism'],
 ['KITAA (>O)','mech','sensor',3,1.19,1.12,'44364c','a28fc7','ff4870','scan'],
 ['DC','leaf','sprout',5,.98,.95,'eb9d56','528645','cbff62','leaf'],
 ['CD','screen','disc',5,1,.91,'344272','e54b43','a5fbf5','disc'],
 ['Valdete','fin','crown',5,.98,1.08,'16739b','c6f6ff','ffcf5a','wave'],
 ['Gente Boa','paw','smile',4,1.14,.85,'efb426','ffdb58','26203a','curve'],
 ['Rojo','wrap','cross',5,1.04,1,'911c34','351e2a','fa8058','star'],
 ['ZTAAA','void','rift',4,1.12,1.17,'251d3d','7a2746','fc3036','rift'],
 ['Knunka','runner','split',5,.93,1.07,'17214c','2c62d7','9decff','bolt'],
 ['985','screen','bits',5,.99,.99,'29233a','6d223d','ff3b62','pixel'],
 ['UIYE','rock','boulder',4,1.18,.82,'615451','afa189','efcb9a','rock'],
 ['Rtess','mech','magnet',4,1.25,.77,'444b56','e26c2b','ffc34c','poles'],
 ['Atizz','arc','glitch',5,.95,1.15,'133855','1ca7cb','70ffff','pixel'],
 ['Grizz','brass','visor',4,1.21,.86,'77412a','e7892b','ffdd6f','scan'],
 ['OUIP','slime','flask',4,1.04,1,'466623','bfe83f','dffa62','toxin'],
 ['Jetde','fin','pulse',5,.9,.99,'2a819f','cdf5ff','6cfce9','bubble'],
 ['Xillen','arc','coil',5,1.01,1.05,'154c3c','298654','9bff75','ring'],
 ['Thuvaa','crystal','frost',5,.98,1.11,'326bbd','6ddcff','e1faff','shard'],
 ['Ytiri','wrap','chain',5,1.02,1.01,'352f42','595b75','d1d6ef','haze'],
 ['Lkugh','void','crescent',4,1.02,1.12,'381c63','864fbb','f5bafa','moon'],
 ['Grogh','rock','mirror',4,1.23,.83,'26435d','328ab3','5beaff','shield'],
 ['Dart','bare','dice',5,1,.97,'b87859','3f2d70','b590ff','dice'],
 ['Trefoh','vine','flower',5,.96,1.11,'2d6955','7e5a98','f49ce3','petal'],
 ['Yoi','wrap','eclipse',5,.94,1.06,'916049','dab27e','ae63dd','moon'],
 ['Flame','talon','magma',5,1.1,.95,'491e1b','a83014','ffab2e','flame'],
 ['Perry','leaf','clover',4,.94,1.18,'226335','8cbe37','f0f77d','leaf'],
 ['Verry','rock','mud',3,1.15,.95,'60371e','996239','df9f58','drip'],
 ['Hock','brass','anvil',5,1.14,.8,'433845','9a6339','ffa942','block'],
 ['Vlad','talon','fang',5,.97,1.17,'5a0c28','262035','ff4355','drip'],
 ['Kl,o','crystal','atom',4,1.05,1.18,'064b57','16926a','6affb0','prism'],
 ['Klopp','slime','morph',5,.95,1.09,'711b47','d12f5b','ffafb6','rift'],
 ['Frogh','frog','web',4,1.11,1.14,'267754','5adf83','f2ff83','bubble'],
 ['Jimmy','wing','storm',5,.98,.96,'244988','5091c9','deedff','bolt']
]


// Flatten rigid details by joint. High-detail crests share a single draw with the palm.
const castHands66=(()=>{
 const forms={},lit=new T.MeshStandardMaterial({vertexColors:true,roughness:.58,metalness:.17}),
 glow=new T.MeshBasicMaterial({vertexColors:true})

 // Fine woven surface on the in-view gloves and trim. Coordinates follow each finger.
 lit.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 glove67;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nglove67=position;')
   shader.fragmentShader='varying vec3 glove67;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 grid67=glove67*1270.;
    float grain67=sin(grid67.x+grid67.z*.65)*cos(grid67.y-grid67.z*.67);
    float leather67=sin(dot(glove67,vec3(182.,-236.,81.)))+cos(dot(glove67,vec3(121.,131.,223.)));
    diffuseColor.rgb*=.99+.105*grain67+.037*leather67;
   `).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+.095*grain67-.11*diffuseColor.g,.27,.93);')
 }
 let haloTex=null
 function halo(){
   if(!haloTex){
     const canvas=document.createElement('canvas');canvas.width=canvas.height=96
     const c=canvas.getContext('2d'),g=c.createRadialGradient(48,48,1,48,48,48)
     for(const [r,v] of [[0,1],[.12,.87],[.27,.46],[.5,.19],[1,0]])g.addColorStop(r,'rgba(255,255,255,'+v+')')
     c.fillStyle=g;c.fillRect(0,0,96,96);haloTex=new T.CanvasTexture(canvas)
   }
   return haloTex
 }
 function geom(k){
   if(forms[k])return forms[k]
   const g=k==='case'?new T.BoxGeometry():k==='ball'?new T.SphereGeometry(.5,18,12):
    k==='band'?new T.CylinderGeometry(.5,.5,1,16):k==='sleeve'?new T.CylinderGeometry(.38,.54,1,22):
    k==='point'?new T.ConeGeometry(.5,1,8):k==='ore'?new T.DodecahedronGeometry(.55,0):
    k==='loop'?new T.TorusGeometry(.42,.075,6,22):k==='plate'?new T.CylinderGeometry(.5,.5,1,6):
    k==='spike'?new T.OctahedronGeometry(.58):new T.SphereGeometry(.5,14,10)
   forms[k]=g.index?g.toNonIndexed():g
   return forms[k]
 }
 function bake(parent){
   const positions=[],normals=[],colors=[],pos=new T.Vector3(),nor=new T.Vector3(),mat=new T.Matrix4(),quat=new T.Quaternion(),normal=new T.Matrix3()
   function part(k,hex,x,y,z,w,h,d,ax=0,ay=0,az=0){
     const g=geom(k),c=new T.Color(hex)
     mat.compose(new T.Vector3(x,y,z),quat.setFromEuler(new T.Euler(ax,ay,az)),new T.Vector3(w,h,d))
     normal.getNormalMatrix(mat)
     for(let i=0;i<g.attributes.position.count;i++){
       pos.fromBufferAttribute(g.attributes.position,i).applyMatrix4(mat)
       nor.fromBufferAttribute(g.attributes.normal,i).applyMatrix3(normal).normalize()
       positions.push(pos.x,pos.y,pos.z);normals.push(nor.x,nor.y,nor.z);colors.push(c.r,c.g,c.b)
     }
   }
   part.end=()=>{
     const g=new T.BufferGeometry()
     for(const [n,a] of [['position',positions],['normal',normals],['color',colors]])g.setAttribute(n,new T.Float32BufferAttribute(a,3))
     const mesh=new T.Mesh(g,lit);mesh.userData.joint66=true;parent.add(mesh);return mesh
   }
   return part
 }
 function crest66(o,kind,body,alt,accent,power){
   const dark='#111624',ivory='#fff2d6',gold='#ffbd59',pi=Math.PI
   const box=(x,y,w,h,color=accent,a=0,z=.074)=>o('case',color,x,y+.012,z,w,h,.009,0,0,a)
   const dot=(x,y,r,color=accent,z=.074)=>o('band',color,x,y+.012,z,r,.009,r,pi/2)
   const ring=(r,color=accent,x=0,y=0,z=.075)=>o('loop',color,x,y+.012,z,r,r,r)
   const jewel=(r,color=power,x=0,y=0,z=.079)=>o('spike',color,x,y+.012,z,r,r*1.42,r*.49)
   const spikes=(count,rad,width,length,col,offset=0)=>{
     for(let j=0;j<count;j++){
       let a=2*pi*j/count+offset
       o('spike',col,Math.sin(a)*rad,.012+Math.cos(a)*rad,.07,width,length,.022,0,0,-a)
     }
   }
   const bolt=(x,y)=>{dot(x,y,.011,gold,.079);box(x,y,.008,.002,dark,.7,.085)}
   const line=(x,y,X,Y,w,col=accent,z=.08)=>box((x+X)/2,(y+Y)/2,Math.hypot(x-X,y-Y),w,col,Math.atan2(Y-y,X-x),z)
   switch(kind){
   case 'wing':
     for(let s of [-1,1])for(let j=0;j<3;j++)line(.012*s,.004-j*.009,(.071-j*.013)*s,.036-j*.017,.009,accent)
     dot(0,0,.052,dark);ring(.055,gold);jewel(.033,power);break
   case 'piston': for(const d of [-1,1]){box(.029*d,0,.032,.103,dark);box(.029*d,0,.014,.088,ivory,0,.081);box(.029*d,.015,.031,.039,alt,0,.088)}break
   case 'bud':spikes(6,.029,.036,.072,'#ffe4ee');dot(0,0,.04,accent,.082);break
   case 'scale':for(let j=-1;j<=1;j++){jewel(.043,alt,j*.036,.006-Math.abs(j)*.016);jewel(.027,gold,j*.036,.03-Math.abs(j)*.016,.091)}break
   case 'star':spikes(8,.032,.02,.061,accent);ring(.094,ivory);jewel(.053,'#ffe9ff');break
   case 'sun':spikes(12,.046,.017,.038,gold);dot(0,0,.071,accent);dot(0,0,.056,'#ffefa0',.083);break
   case 'eraser':box(0,0,.107,.062,'#50322f');box(0,.004,.098,.05,accent,0,.081);for(let i=-1;i<=1;i++)box(i*.019,-.041,.006,.025,ivory);break
   case 'venom':for(let j=-1;j<=1;j++)line(j*.035,-.034,j*.024,.028+.012*Math.cos(j*2),.006,power);jewel(.047,accent);break
   case 'compass':ring(.09);spikes(4,.033,.026,.042,ivory,pi/4);['#65dbff','#ac8554','#ff5e31','#c4fcef'].forEach((c,i)=>jewel(.027,c,.033*Math.sin(i*pi/2),.033*Math.cos(i*pi/2)));dot(0,0,.019,power,.087);break
   case 'hinge':box(0,.025,.14,.032,dark);for(const s of [-1,1])bolt(.054*s,.025);o('ball',gold,0,.001,.09,.071,.071,.067);dot(.007,-.011,.019,dark,.124);box(.007,-.023,.009,.02,dark,0,.124);break
   case 'plume':case 'storm':for(let i=-2;i<=2;i++)o('ball',i%2?ivory:alt,i*.025,0,.069,.035,.119,.017,0,0,-i*.27);if(kind==='storm')line(-.04,-.025,.042,.025,.015,power,.09);break
   case 'speed':case 'split':for(let j=0;j<3;j++)for(const s of [-1,1])line(0,.039-.029*j,.049*s,.014-.029*j,.013,j===0?power:alt);if(kind==='split')box(0,0,.013,.12,accent,.28,.089);break
   case 'clock':dot(0,0,.119,'#291f21');ring(.121,accent);for(let j=0;j<12;j++)dot(.041*Math.sin(j*pi/6),.041*Math.cos(j*pi/6),.007,ivory,.081);line(0,0,.014,.032,.006,ivory);line(0,0,-.021,.01,.006,gold);dot(0,0,.012,accent,.09);break
   case 'prong':for(const s of [-1,1])box(s*.021,.025,.019,.056,accent);box(0,-.02,.08,.04,dark);break
   case 'soap':for(let j=0;j<5;j++)ring(.033+.006*j,j%2?ivory:accent,Math.sin(j*2.4)*.036,Math.cos(j*2.4)*.034);break
   case 'signal':box(0,0,.127,.086,dark);for(let j=-3;j<4;j++)box(.014*j,0,.009,.02+.035*(.5+.5*Math.cos(j*4)),accent,0,.082);break
   case 'jaw':dot(0,0,.108,'#641b32');for(let j=-2;j<=2;j++)for(let s of [-1,1])o('point',ivory,.017*j,.012+s*(.029-.003*Math.abs(j)),.086,.018,.031,.014,0,0,s===1?pi:0);break
   case 'straw':for(let j=-1;j<2;j++)box(0,j*.032,.128,.032,[alt,ivory,accent][j+1]);line(-.024,-.055,.037,.058,.018,'#fffcf0',.083);for(let j=-2;j<3;j++)box(.01*j,.019*j,.019,.009,'#cc264f',.31,.09);break
   case 'horn':for(let s of [-1,1])o('point',accent,.044*s,.049,.079,.028,.1,.032,0,0,-s*.49);jewel(.052);break
   case 'matchbox':box(0,0,.12,.083,'#69222c');for(let i=-2;i<=2;i++)box(i*.018,0,.005,.071,ivory,.36,.081);break
   case 'six':ring(.066,accent,0,-.016);line(-.028,-.011,.001,.047,.012);line(.001,.047,.03,.047,.012);break
   case 'seven':box(0,.037,.085,.016);line(.038,.035,-.012,-.047,.014);box(0,.003,.053,.01);break
   case 'sensor':ring(.11);dot(0,0,.082,dark);dot(0,0,.045,accent,.084);dot(-.007,.003,.017,ivory,.091);break
   case 'sprout':line(0,-.044,0,.024,.009);for(let i of [-1,1])o('ball',i>0?alt:accent,i*.024,.032,.083,.036,.068,.015,0,0,-i*.89);break
   case 'disc':dot(0,0,.114,ivory);ring(.092,accent,0,0,.082);dot(0,0,.039,dark,.085);ring(.036,alt,0,0,.092);break
   case 'crown':for(const i of [-1,0,1])jewel(.038,accent,i*.036,.011+.012*Math.cos(i*pi));box(0,-.024,.106,.019,gold);break
   case 'smile':dot(0,0,.11,alt);for(const i of [-1,1])dot(.018*i,.017,.012,dark,.081);line(-.031,-.008,-.014,-.025,.009);box(0,-.025,.03,.009,accent,0,.081);line(.014,-.025,.031,-.008,.009);break
   case 'cross':for(const s of [-1,1])box(0,0,.116,.018,ivory,s*.8);jewel(.042,body);break
   case 'rift':spikes(5,.033,.028,.066,accent);dot(0,0,.05,dark,.08);jewel(.024,power,0,0,.09);break
   case 'bits':for(let i=0;i<9;i++)box((i%3-1)*.028,(Math.floor(i/3)-1)*.028,.02,.02,i%2?body:power);break
   case 'boulder':for(let i=0;i<6;i++)o('ore',i%2?accent:alt,.04*Math.cos(i),.012+.036*Math.sin(i),.068,.047,.051,.046);break
   case 'magnet':box(0,-.033,.096,.024);for(let i of [-1,1]){box(i*.035,.006,.026,.077,i===1?'#4cc8ef':'#ff4b41');box(i*.035,.039,.026,.02,ivory,0,.082)}break
   case 'glitch':for(let j=-2;j<3;j++)box(Math.sin(j*5)*.02,j*.019,.082,.011,j===0?'#ff6fbb':accent);break
   case 'visor':box(0,0,.139,.048,dark);box(0,0,.128,.012,'#ff4029',0,.081);dot(0,0,.022,ivory,.085);break
   case 'flask':jewel(.059,accent,0,-.01);box(0,.035,.02,.052,alt);dot(.028,.039,.014,ivory);break
   case 'pulse':ring(.11);line(-.045,0,-.016,0,.008);line(-.016,0,0,.03,.008);line(0,.03,.01,-.029,.008);line(.01,-.029,.037,0,.008);break
   case 'coil':for(let j=-2;j<=2;j++)o('loop',j%2?accent:alt,0,.012+j*.018,.071,.091,.025,.068,.13,0,.24);break
   case 'frost':spikes(6,.034,.021,.078,ivory);jewel(.022);break
   case 'chain':for(let j=-1;j<2;j++)o('loop',accent,.031*j,.012+j*.028,.078,.038,.061,.04,.35*j,0,-.76);break
   case 'crescent':case 'eclipse':dot(0,0,.103,accent);dot(kind==='crescent'?.02:0,.012,.086,dark,.083);if(kind==='eclipse')spikes(8,.05,.017,.026,alt);break
   case 'mirror':o('plate',accent,0,.012,.074,.106,.016,.106,pi/2);box(0,0,.067,.011,ivory,.72,.089);break
   case 'dice':box(0,0,.09,.09,ivory);for(let i=-2;i<3;i++)dot((i%2)*.027,Math.sign(i)*.027,.014,body,.082);break
   case 'flower':spikes(7,.032,.036,.075,accent);dot(0,0,.032,gold,.082);break
   case 'magma':for(let i=-1;i<=1;i++){line(i*.034,-.044,i*.034-.014,.001,.01);line(i*.034-.014,.001,i*.034+.009,.044,.008)}break
   case 'clover':for(let i=0;i<4;i++)dot(.028*Math.cos(i*pi/2),.028*Math.sin(i*pi/2),.05,i%2?alt:accent);break
   case 'mud':for(let i=0;i<4;i++)o('ball',alt,(i-1.5)*.026,.012,.073,.031,.04+i*.02,.027);break
   case 'anvil':box(0,.025,.105,.029);box(0,-.004,.037,.047);box(0,-.029,.073,.018);break
   case 'fang':for(let i of [-1,1])o('point',ivory,i*.03,.013,.077,.028,.094,.032,0,0,pi+i*.19);jewel(.021,'#ff3043');break
   case 'atom':for(let i=0;i<3;i++)o('loop',accent,0,.012,.075,.116,.042,.047,0,0,i*pi/3);dot(0,0,.024,ivory);break
   case 'morph':for(let i=0;i<6;i++)jewel(.025,i%2?power:alt,.037*Math.sin(i*1.047),.037*Math.cos(i*1.047));break
   case 'web':for(let i=-1;i<=1;i++){line(0,-.039,i*.04,.021,.01);dot(i*.04,.021,.024)}break
   default:throw Error('Perfil de mão ausente '+kind)
   }
 }


 function makeHand(rig,side,desc,hue,energy){
   const [name,type,badge,n,breadth,length,ink,leather,trim,spell]=desc
   const main='#'+ink,alt='#'+leather,rim='#'+trim,dark='#191928',ivory='#fff2c9'
   const robot=['mech','screen','arc','plug','brass','box','oak','rock','match','pencil'].includes(type)
   const claw=['talon','wing','paw','void','vine'].includes(type)
   const shaft=['match','pencil','plug'].includes(type)
   const hand=group(rig.stage),fingers=[],stars=[],o=bake(hand)
   const wide=robot?.197:.169
   o('sleeve',type==='bare'?main:alt,.044,-.234,.138,wide,.425,wide,-.63,0,.21)
   for(const [j,c] of [main,rim,dark,hue,main].entries()){
     let dist=.153-.021*j
     o(robot?'plate':'band',c,dist*.22,-dist,dist*.565,wide+.023,j===0||j===4?.037:.021,wide+.022,-.58,0,.19)
   }
   if(['wrap','runner','pilot','bare'].includes(type)){
     for(let i=0;i<4;i++)o('band',i%2?alt:main,.042,-.192-i*.029,.12+i*.02,.191,.032,.19,-.56,0,.26)
     for(let i=0;i<5;i++)o('ball',rim,-.041+i*.033,-.112,.139+.018*Math.sin(i*.8),.013,.013,.009)
   }
   if(type==='pilot')for(let i=0;i<8;i++)o('ball',ivory,.018+.081*Math.cos(i*.78),-.157+.018*Math.sin(i*.78),.099+.08*Math.sin(i*.78),.061,.059,.054)
   if(['leaf','wing','vine','fin','void','crystal','talon'].includes(type)){
     for(let i=0;i<5;i++)o(type==='wing'||type==='leaf'?'ball':'spike',i%2?alt:rim,.096+i*.012,-.106+.02*i,.023+i*.009,.04+.006*i,.188-.013*i,.031,-.43,.09,.78-.095*i)
   }
   if(type==='rock'||type==='brass'||type==='mech')for(let i=0;i<4;i++)o(type==='rock'?'ore':'case',i%2?rim:main,(i-1.5)*.048,-.081,.128,.042,.064,.039,-.53,0,.15)
   o(robot?(type==='rock'?'ore':'case'):'ball',main,0,.013,0,.168,.178,.092)
   o(robot?'case':'ball',alt,0,.016,.032,.153,.148,.049)
   if(type==='oak')for(let i=-2;i<=2;i++)o('case',i%2?main:alt,.032*i,0,.054,.029,.156,.014)
   if(type==='paw'||type==='wing')for(let j=0;j<7;j++)o('ball',j%2?alt:main,.02*(j-3),.052,.024,.05,.118,.061,0,0,-.11*(j-3))
   if(type==='bubble'||type==='slime')for(let i=0;i<6;i++)o('ball',i%2?alt:rim,Math.sin(i)*.074,Math.cos(i)*.072,.04,.029,.034,.023)
   if(type==='bare'||type==='runner'||type==='wrap')o('ball',type==='bare'?alt:main,0,.008,.045,.149,.152,.036)
   crest66(o,badge,main,alt,rim,energy)
   o.end()
   for(let j=0;j<n;j++){
     const thumb=j===n-1,f=thumb?0:j/(n-2)-.5
     const root=group(hand,thumb?-.076:.139*f,thumb?.011:.088-.012*Math.abs(f),0)
     root.rotation.z=thumb?1.05:-f*(n===3?.82:.51)
     const w=thumb?.05:Math.min(.071,.167/(n-1)),l=(thumb?.064:(.078-.026*Math.abs(f)-.009*f))*length
     const padded=['pilot','wrap','runner'].includes(type)
     const toe=type==='paw'||type==='frog'||type==='bubble'
     const skin=type==='bare'||type==='wrap'?main:robot?alt:main
     const tip=group(root,0,l,0),base=bake(root),end=bake(tip)
     const k=shaft?'plate':type==='rock'?'ore':robot?'case':'ball'
     base(k,skin,0,l*.45,0,w,l*(robot?1.07:1.48),w)
     base('ball',robot?dark:skin,0,l,0,w*.96,w*.96,w*.94)
     if(padded||robot)base('band',padded?alt:rim,0,l*.54,0,w*1.07,.018,w*1.07)
     if(robot)base('case',main,0,l*.32,w*.51,w*.63,l*.57,.009)
     if(claw)base('spike',alt,0,l*.27,w*.41,w*.78,l*.91,w*.31)
     if(type==='frog'&&!thumb&&j<n-2)base('spike',alt,.031,.004,0,.081,.10,.03)
     const finish=type==='runner'||type==='bare'?'#c88760':type==='talon'?alt:skin
     end(k,finish,0,l*.38,0,w*.94,l*(robot?.85:1.16),w*.95)
     if(type==='pencil'){
       end('point','#ffda9a',0,l*.99,0,w,l*.68,w)
       end('point',dark,0,l*1.26,0,w*.42,l*.3,w*.42)
     }else if(type==='match')end('ball','#ee4121',0,l*.92,0,w*1.1,w*1.6,w*1.1)
     else if(type==='plug')end('case',rim,0,l*.91,0,w*.46,.039,w*.5)
     else if(claw)end('point',type==='wing'?'#783917':ivory,0,l*.96,-.007,w*.78,type==='paw'?.033:.055,w*.81,-.32)
     else if(type==='crystal'||type==='leaf')end('spike',rim,0,l*.81,0,w,l*1.11,w)
     else if(toe)end('ball',alt,0,l*.71,0,w*1.14,w*.92,w*1.14)
     else if(robot)end('case',type==='oak'?main:rim,0,l*.44,w*.46,w*.7,l*.47,.009)
     else end('ball',type==='bare'?'#eca884':rim,0,l*.53,w*.416,w*.62,w*.65,.012)
     if(side===1){base.end();end.end()}else{
       const ref=rig.arms[0].fingers[j];root.add(ref.root.children.find(a=>a.isMesh).clone());tip.add(ref.tip.children[0].clone())
     }
     fingers.push({root,tip,j,thumb})
   }
   const orb=group(hand,-.061,.186,-.074),sp=bake(orb)
   const core=spell==='egg'||spell==='bubble'||spell==='drip'||spell==='toxin'?'ball':spell==='pixel'||spell==='dice'||spell==='block'?'case':spell==='disc'||spell==='ring'||spell==='moon'?'loop':spell==='rock'?'ore':spell==='lead'||spell==='flame'||spell==='fang'?'point':'spike'
   sp(core,spell==='egg'?ivory:energy,0,0,0,.072,spell==='egg'?.096:spell==='flame'?.127:.077,.072)
   if(spell==='elements'||spell==='icecream'||spell==='poles')for(let j=0;j<3;j++)sp('ball',spell==='icecream'?['#ffede6','#fa7299','#9e5036'][j]:['#7cffea','#ff5836','#fdffaf'][j],.04*Math.sin(j*2.09),.04*Math.cos(j*2.09),0,.045,.045,.045)
   if(spell==='bolt')for(let i=0;i<3;i++)sp('case',ivory,i*.022-.022,i*.023-.023,0,.043,.012,.019,0,0,i===1?-.5:1)
   sp('ball','#fff8db',0,.006,.025,.032,.04,.027)
   sp.end().material=glow
   const shine=new T.Sprite(new T.SpriteMaterial({map:halo(),color:energy,transparent:true,opacity:.78,blending:T.AdditiveBlending,depthWrite:false}))
   shine.scale.set(.29,.29,1);orb.add(shine)
   const spark=new T.Mesh(geom('spike'),new T.MeshBasicMaterial({color:energy}))
   spark.scale.set(.013,.023,.013)
   for(let i=0;i<6;i++){const a=spark.clone();stars.push(a);orb.add(a)}
   rig.arms.push({side,hand,fingers,orb,stars,shine,breadth,robot,claw})
 }
 function dispose(){
   const old=chase3.hands;if(!old)return
   const seen=new Set()
   old.stage.traverse(obj=>{
     if(obj.userData.joint66&&!seen.has(obj.geometry)){obj.geometry.dispose();seen.add(obj.geometry)}
     if(obj.material&&obj.material!==lit&&obj.material!==glow&&!seen.has(obj.material)){obj.material.dispose();seen.add(obj.material)}
   })
   chase3.hands=null
 }
 function render(s,p,u){
   if(p.dead||p.bag||room?.watch||p.id!==myId)return
   const desc=gauntlets66[p.hero]||gauntlets66[0],hue=A.looks(p.hero)[p.skin]?.color||A.heroes[p.hero].color
   const energy=A.forms[p.hero]?A.form(p).color||hue:p.skin?hue:A.heroes[p.hero].superColor||hue
   const key=p.hero+'-'+p.skin+'-'+energy
   let rig=chase3.hands
   if(!rig||rig.key!==key){
     dispose()
     const stage=scene3(),lens=new T.PerspectiveCamera(60,1,.01,5)
     rig=chase3.hands={key,stage,lens,arms:[],last:-5,cd:p.cd,casts:p.casts,x:p.x,z:p.z,walk:0,swing:0,lastT:s.t}
     for(const side of [1,-1])makeHand(rig,side,desc,hue,energy)
   }
   const t=s.t,ult=p.casts!==rig.casts
   if(ult||p.cd>rig.cd+.025||rig.shotIndex!=null&&p.shotIndex!==rig.shotIndex){rig.last=t;rig.big=ult;rig.swing=rig.swing===1?-1:1}
   rig.cd=p.cd;rig.casts=p.casts;rig.shotIndex=p.shotIndex
   const dt=Math.max(.001,Math.min(.08,t-rig.lastT)),moved=Math.hypot(p.x-rig.x,p.z-rig.z)
   rig.lastT=t;rig.walk+=(Math.min(1,moved/(dt*4.6))-rig.walk)*(1-Math.exp(-dt*13))
   rig.x=p.x;rig.z=p.z
   rig.lens.aspect=innerWidth/innerHeight;rig.lens.updateProjectionMatrix()
   const k=Math.min(1,rig.lens.aspect/1.4)
   const pulse=Math.sin(Math.PI*A.clamp((t-rig.last)/(rig.big?.5:Math.min(.29,A.heroes[p.hero].delay)),0,1))
   const aim=chase3.focus||0,run=rig.walk*(1-aim*.84)
   for(const {hand,side,fingers,orb,stars,shine,breadth,robot,claw} of rig.arms){
     const power=side===rig.swing||rig.big?pulse:pulse*.12
     const charge=Math.max(aim,u.aiming?.84:0)
     hand.scale.set(side*k*breadth,k,k)
     hand.position.set(side*(.406-.18*power-.044*charge)*k+.01*run*Math.sin(t*6),-.24+.069*power+.018*charge+.005*Math.sin(t*3)+side*run*.021*Math.sin(t*11)-.052*aim,-.735-.153*power)
     hand.rotation.set(-.39-.75*power+run*.045*Math.sin(t*11),-side*.19,side*(.43-.25*power+.05*run*Math.cos(t*11)))
     for(const {root,tip,j,thumb} of fingers){
       root.rotation.x=(claw?-.33:-.26)+.27*power+.14*charge+.069*Math.sin(t*4+j)
       tip.rotation.x=(robot?-.5:-.65)+.45*power+.22*charge+(thumb?.15:0)
     }
     orb.visible=s.ball.owner!==p.id
     orb.scale.setScalar(.81+.4*charge+.77*power+.08*Math.sin(t*6))
     shine.material.opacity=.63+.14*charge+.2*power
     stars.forEach((m,i)=>{const a=i*6.283/6+t*3;m.position.set(.06*Math.cos(a),.06*Math.sin(a),.023*Math.sin(i+t));m.rotation.z=a})
   }
   const old=renderer.autoClear
   renderer.autoClear=false
   try{renderer.clearDepth();renderer.render(rig.stage,rig.lens)}finally{renderer.autoClear=old}
 }
 return {render,dispose}
})()
