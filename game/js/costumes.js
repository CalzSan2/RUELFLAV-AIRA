'use strict'
// Tecidos por Xunk. A ordem dos conjuntos segue A.collections.
const textiles=[
 ['ff5725:2340bd','126079:10cedf','faf7f0:1c4477','ee2736:ffc340'],
 ['362949:f37ae8','7827c3:ffe42b','c93927:36384d','e5f3ff:3857bd'],
 ['ffbb31:4b9a57','ffe046:453141','ff739d:f9e8ec','2f8cf6:fff0a1'],
 ['fa2925:83cd37','58c757:ffbe2d','244cd8:ffe534','0f9c83:fbce52'],
 ['ddeeff:9adbe8','3c3789:d59d55','270a46:ff3392','5a301c:e3bc58'],
 ['04b08f:175493','8a1326:ffe187','152968:2dd7de','ff5d1d:fff474'],
 ['e83155:ffaccb','203149:f9ca67','9e5540:a5fbec','f5bc22:2752a7'],
 ['331269:29f4fd','273248:a3ff29','146149:c0ed29','171828:b874fc'],
 ['faf7ed:22be79','ff7e33:3affec','b55a1f:cbb9a0','45aecc:efffff'],
 ['c81926:ffeda9','d9f9f8:6dd5d7','e8ae41:213775','7e7ca6:ac375d'],
 ['f99f28:355fee','1e2a44:fc4a39','16c4ba:1140ae','ec3120:ffb628']
]
function colorsFor(id,skin){
 const h=A.heroes[id]
 if(!skin)return [h.color,h.coat]
 if(skin===1)return ['41d8df:bf3261','cf6126:674532','98edcb:38cd8b','71daff:2872c0','ff6b20:ffd342','855ad3:2f2944','f885a7:285bd9','211d48:3782bf','79142c:21213c','7e99ac:314567','24253e:ff952b'][id].split(':').map(c=>'#'+c)
 if(skin<4)return [skin===2?'#9857ff':'#fc558c',skin===2?'#f9e281':'#7532a8']
 const [main,trim]=textiles[id][skin-4].split(':').map(c=>'#'+c)
 return [[0,2,5,7,8].includes(id)?h.color:main,trim]
}

function bird(a,body,head,legs,skin){
 const [feather,scarf]=colorsFor(10,skin),ink='#241f40',orange='#f87818',cream='#fff6d9'
 const wings=[],gun=group(body,0,.82,.43)
 shape(body,'orb',feather,0,.82,0,1.24,1.16,1.09)
 shape(body,'orb',cream,0,.75,.264,1,.87,.77)
 shape(body,'cyl',scarf,0,1.105,0,1.26,.241,1.082)
 shape(body,'box',scarf,-.294,.902,.539,.29,.49,.075).rotation.z=-.3
 head.position.y=1.54
 shape(head,'orb',feather,0,.025,0,1.38,1.255,1.23)
 for(const i of [-1,1]){
   const foot=group(a,.255*i,.408,0);legs.push(foot)
   shape(foot,'cyl',orange,0,-.103,0,.148,.422,.135)
   for(let j=-1;j<2;j++)shape(foot,'orb',orange,j*.102,-.28,.127,.167,.159,.5).rotation.y=j*.3
   shape(head,'orb',cream,.265*i,.042,.405,.66,.76,.407)
   shape(head,'orb',ink,.238*i,.12,.594,.24,.34,.101)
   shape(head,'orb','#ffffff',.229*i,.18,.645,.086,.086,.035,true)
   shape(head,'orb',skin===1?'#19fcec':'#ff6740',.447*i,-.129,.535,.193,.118,.069)
   const wing=group(body,i*.515,.985,0);wing.rotation.z=-i*1.19;wings.push(wing)
   shape(wing,'orb',feather,.33*i,0,0,.79,.384,.74)
   for(let j=0;j<3;j++)shape(wing,'orb',j===0?scarf:feather,(.836-j*.08)*i,0,.224-j*.248,.914,.21,.277).rotation.y=.23*i
   for(let j=0;j<2;j++)shape(body,'orb',j?scarf:feather,i*(.13+j*.12),.85,-.72,.38,.25,1.24).rotation.x=.32
 }
 shape(head,'orb',orange,0,-.136,.663,.382,.264,.521)
 shape(head,'orb',skin===1?'#ffaf14':'#ff9e12',0,-.034,skin===1?.916:.689,skin===1?.53:.499,.276,skin===1?1.18:.651)
 if(skin===1)shape(head,'orb',ink,0,-.096,1.375,.38,.225,.309)
 if(!skin||skin===7)for(let i=-1;i<2;i++)shape(head,'orb',i?feather:orange,.13*i,.687,-.13,.203,.781-.165*Math.abs(i),.246).rotation.set(-.44,0,-i*.39)
 shape(gun,'orb',cream,0,-.028,.3,.436,.568,.431)
 shape(gun,'orb',scarf,.063,.042,.49,.117,.122,.072)
 if(skin>=4)collection(10,skin,head,body,gun)
 return {a,body,head,gun,legs,wings}
}

// Acessórios do modelo original e armas próprias de cada personagem.
function signature(id,skin,head,body,gun,fur,coat){
 const ink='#241938',gold='#ffbe21',white='#fff3d5'
 const orb=(g,c,x,y,z,w,h=w,d=w)=>shape(g,'orb',c,x,y,z,w,h,d)
 const block=(g,c,x,y,z,w,h,d)=>shape(g,'box',c,x,y,z,w,h,d)
 if(id===1){
   for(let i of [-1,1]){
     block(body,fur,i*.601,.9,0,.454,.473,.705)
     block(body,ink,i*.601,.9,.37,.285,.124,.061)
     shape(gun,'cyl',coat,.187*i,0,.3,.34,.778,.34).rotation.x=Math.PI/2
     orb(gun,'#42ebff',.187*i,0,.692,.227)
   }
   if(!skin){
     block(head,ink,.373,.897,0,.06,.528,.062)
     orb(head,'#ff3f72',.373,1.19,0,.204)
   }
 }else if(id===2){
   for(let i of [-1,1]){
     orb(head,'#fff4dc',.468*i,.75,.146,.225,.818,.144).rotation.z=-i*.317
     orb(body,white,0,.524,-.526,.553)
     orb(body,'#4dbf62',.381*i,.629,-.522,.467,1.15,.249).rotation.z=-.56*i
   }
   for(let i=0;i<7;i++)orb(gun,'#ffe6fb',Math.cos(i*.898)*.284,Math.sin(i*.898)*.284,.491,.318)
   orb(gun,'#ffb423',0,0,.56,.46)
 }else if(id===3){
   orb(head,fur,0,-.019,.471,.879,.469,.69)
   for(const i of [-1,1]){
     orb(head,ink,.168*i,.051,.793,.099)
     shape(head,'cone',white,.23*i,-.25,.691,.129,.25,.142).rotation.x=Math.PI
     const wing=group(body,.58*i,.986,-.346)
     if(!skin){
      // Rounded dragon wing with sculpted scallops, warm edge and membrane.
      // Match the existing red/gold portrait instead of exposed angular cones.
      const key='brasaWing711';let geo=geometries[key];
      if(!geo){const q=new T.Shape();q.moveTo(0,0);q.bezierCurveTo(.19,.19,.17,.70,.55,.99);q.bezierCurveTo(.79,1.18,.94,.91,.90,.73);q.bezierCurveTo(.71,.76,.77,.43,.68,.30);q.bezierCurveTo(.52,.52,.40,.24,.41,.10);q.bezierCurveTo(.27,.21,.17,.01,0,0);geo=new T.ExtrudeGeometry(q,{depth:.075,bevelEnabled:true,bevelSize:.052,bevelThickness:.045,bevelSegments:2,curveSegments:10,steps:1});geometries[key]=geo;}
      shape(wing,'orb',coat,0,.04,0,.30,.34,.23);
      const membrane=shape(wing,'box',coat,0,0,-.025,1,1,1);membrane.geometry=geo;membrane.scale.x=i;
      const edge=shape(wing,'box',fur,i*.015,.025,.04,.92,.91,.8);edge.geometry=geo;edge.scale.x*=i;
      for(const [x,y,w,h,rot] of [[.31,.43,.27,.59,-.53],[.53,.61,.21,.47,-.60],[.68,.76,.18,.37,-.59]]){
       const ridge=shape(wing,'orb',x===.68?'#ffbf4d':'#ef6a3c',i*x,y,.12,w,h,.13);ridge.rotation.z=i*rot;
      }
      shape(wing,'orb','#ffc75e',i*.86,.82,.12,.17,.21,.16);
     }else{
      shape(wing,'cone',coat,.266*i,.344,0,.701,1.05,.19).rotation.z=-.73*i
      block(wing,fur,.307*i,.428,0,.076,1.12,.176).rotation.z=-i*.73
     }
   }
   for(let i=0;i<4;i++)shape(gun,'cone',i%2?gold:fur,(i-1.5)*.11,0,.394,.236,.757,.245).rotation.x=1.37
 }else if(id===4){
   shape(body,'cone',coat,0,.745,0,1.401,1.31,1.24)
   shape(gun,'gem','#62eaff',0,.221,.24,.48,.76,.5,true)
   shape(gun,'cyl',gold,0,-.119,.24,.087,1.31,.091)
   for(let i of [-1,1])shape(body,'gem','#3ff7ff',.661*i,.661,.296,.185,.441,.19,true)
 }else if(id===5){
   for(let i of [-1,1]){
     orb(body,gold,i*.584,.986,.016,.592,.37,.633)
     shape(gun,'gem',gold,.168*i,.068,.38,.34,1.042,.289).rotation.x=1.35
     orb(head,white,.44*i,.606,.183,.264,.247,.195)
   }
   if(!skin)for(let i=-1;i<=1;i++)shape(head,'cone',gold,.197*i,.924,0,.248,.436,.254)
 }else{
   for(let [z,c,w,l] of [[.21,coat,.44,.8],[.51,gold,.47,.16],[.64,ink,.398,.14],[.716,'#19deff',.26,.045]]){
     shape(gun,'cyl',c,0,0,z,w,l,w,c==='#19deff').rotation.x=Math.PI/2
   }
 }
}

function collection(id,skin,head,body,gun){
 const [cloth,edge]=textiles[id][skin-4].split(':').map(c=>'#'+c)
 const ink='#1c203d',white='#fff6e5',gold='#ffc134',aqua='#4efaff',red='#ff363a',leaf='#62dc5e'
 const hat=group(head,0,[.78,.78,.735,.674,.684,.784,1.074,.932,.599,.8,.523][id],0)
 const both=fn=>{for(const i of [-1,1])fn(i)}
 const box=(g,c,x,y,z,w,h,d,r=0)=>{const o=shape(g,'box',c,x,y,z,w,h,d);o.rotation.z=r;return o}
 const orb=(g,c,x,y,z,w,h=w,d=w,r=0)=>{const o=shape(g,'orb',c,x,y,z,w,h,d);o.rotation.z=r;return o}
 const spike=(g,c,x,y,z,w,h,r=0)=>{const o=shape(g,'cone',c,x,y,z,w,h,w);o.rotation.z=r;return o}
 const gem=(g,c,x,y,z,w,h=w)=>shape(g,'gem',c,x,y,z,w,h,w,true)
 const disk=(g,c,y,w,h)=>shape(g,'cyl',c,0,y,0,w,h,w)
 const rays=(n,r,fn)=>{for(let j=0;j<n;j++){const a=j*2*Math.PI/n;fn(Math.sin(a)*r,Math.cos(a)*r,a,j)}}
 const badge=(x,y,c)=>gem(hat,c,x,y,.726,.236)
 const hood=()=>orb(hat,cloth,0,-.083,0,1.56,.823,1.431)
 const band=()=>disk(hat,edge,-.115,1.556,.185)
 const fin=(g,c,x,y,z,h,r)=>orb(g,c,x,y,z,.264,h,.258,r)
 const back=(c,w=1.31,h=1.116)=>box(body,c,0,.842,-.536,w,h,.239)
 const visor=(y,c)=>{box(head,ink,0,y,.604,1.302,.356,.218);box(head,c,0,y,.73,1.107,.13,.064)}
 const plumes=(c,n=7)=>{for(let i=0;i<n;i++){const a=i/(n-1)*2.2-1.1;fin(body,c,Math.sin(a),.944+Math.cos(a),-.65,1.43,-a)}}
 if(![6,9,10].includes(id)){
   disk(body,cloth,.791,1.008,.538)
   disk(body,edge,.571,1.026,.116)
   both(i=>orb(body,cloth,.485*i,.859,.012,.422,.521,.54))
 }
 switch(id*10+skin){
 // Finn • máquinas de corrida e voo
 case 4:
   hood();box(hat,white,0,.037,0,.24,.687,1.421)
   both(i=>{orb(head,ink,.659*i,.227,0,.271,.614,.61);box(body,white,.235*i,.81,.393,.091,.524,.052)})
   visor(.224,'#1ac4fb');break
 case 5:
   hood();band();visor(.21,aqua)
   both(i=>{orb(body,edge,i*.383,.803,-.599,.421,1.46,.376);orb(head,gold,i*.678,.132,0,.291,.511,.54)})
   box(head,ink,-.66,.394,.431,.141,1.521,.168);box(head,edge,-.52,1.109,.43,.446,.139,.175)
   orb(head,ink,0,-.125,.647,.49,.326,.217);break
 case 6:
   hood();disk(hat,edge,-.097,1.85,.113);badge(0,.066,gold)
   both(i=>{box(body,edge,i*.784,.973,-.48,1.164,.122,.58,i*.204);orb(body,red,i*1.289,1.078,-.474,.194)})
   back(white,.493,1.46);break
 case 7:
   both(i=>{for(let j=0;j<4;j++)fin(body,j%2?cloth:edge,i*(.681+.167*j),1.071+.08*j,-.529,1.784-.13*j,-i*(.419+j*.24))})
   spike(hat,edge,0,.112,0,.682,1.17);badge(0,-.142,red);break
 // Bita • sistemas mecânicos
 case 14:
   both(i=>{box(body,ink,i*.834,1.157,0,.591,1.547,.633);for(const y of [.823,1.48])orb(body,edge,i*.834,y,.315,.457,.457,.131)})
   for(let i=-3;i<=3;i++)box(hat,i%2?edge:aqua,i*.158,.136,0,.113,.31+.21*Math.cos(i*2),.22);break
 case 15:
   box(hat,cloth,0,.1,0,1.569,.453,1.299);box(hat,edge,0,.088,.671,1.21,.204,.105)
   box(body,ink,0,.812,.514,1.351,.286,.514)
   orb(body,red,-.389,1.045,.587,.243)
   for(let i=0;i<3;i++)orb(body,[red,gold,leaf][i],.101+.181*i,.983,.605,.138)
   break
 case 16:
   disk(hat,ink,.214,.556,.679);disk(hat,gold,.54,.718,.145)
   box(hat,edge,0,-.07,0,1.69,.18,1.283)
   both(i=>{orb(body,ink,i*.615,.393,0,.42,.749,.748);orb(body,gold,i*.837,.393,0,.083,.337,.337)})
   for(let j=-2;j<=2;j++)box(body,red,j*.19,.408,.562,.129,.473,.164)
   break
 case 17:
   both(i=>{box(body,'#194dc3',i*.965,1.236,-.482,.804,1.186,.118,.188*i)
     for(let j=0;j<3;j++)box(body,aqua,i*.965,1.236+j*.323-.323,-.409,.744,.057,.047,.19*i)})
   spike(hat,white,0,.248,0,1.01,.589,Math.PI-.45);orb(hat,red,-.227,.595,0,.179);break
 // Pipa • flores, néctar e cogumelos
 case 24:
   disk(hat,gold,.048,2.115,.132);disk(hat,cloth,.183,1.183,.429);disk(hat,edge,.158,1.214,.113)
   box(body,edge,0,.707,.423,.656,.554,.12)
   both(i=>box(body,edge,.284*i,.955,.349,.138,.395,.11,-i*.276))
   rays(7,.191,(x,y)=>orb(hat,white,.521+x,.166+y,.558,.197));orb(hat,red,.521,.166,.682,.217);break
 case 25:
   both(i=>{orb(body,'#bdfaff',i*.723,1.23,-.48,.718,1.191,.187,-i*.568);orb(hat,ink,i*.45,.569,0,.239)})
   disk(body,ink,.806,1.056,.177);disk(hat,cloth,.164,.51,.301);break
 case 26:
   both(i=>{rays(5,.202,(x,y)=>orb(hat,i<0?white:cloth,x+.53*i,y+.144,.43,.296));orb(hat,gold,i*.53,.144,.554,.142)})
   for(let j=0;j<7;j++)orb(body,cloth,.478*Math.sin(j*.897),.506,.478*Math.cos(j*.897),.51,.376,.485)
   box(body,white,0,.849,.48,.124,.632,.083,.64);break
 case 27:
   orb(hat,cloth,0,.128,0,2.141,.916,1.89);disk(hat,white,-.087,2.027,.154)
   for(let j=-2;j<=2;j++)orb(hat,white,.359*j,.278,.823-.086*j*j,.211,.218,.136)
   disk(body,white,.97,1.261,.235);break
 // Brasa • dragões e energia
 case 34:
   orb(hat,red,0,.201,0,.976,.733,.879);fin(hat,leaf,0,.678,0,.576,-.354)
   both(i=>orb(hat,leaf,i*.328,.437,0,.727,.203,.383,.29*i));disk(body,leaf,.976,1.264,.266);break
 case 35:
   for(let j=0;j<5;j++)spike(hat,edge,0,.267-j*.229,-j*.266,.494,.922)
   both(i=>orb(head,cloth,.528*i,.164,.127,.366,.83,.74))
   orb(body,edge,0,.682,.316,.718,.771,.328);break
 case 36:
   both(i=>{box(hat,gold,.673*i,.16,0,.202,.819,.177,-i*.598);box(hat,gold,.773*i,.557,0,.134,.519,.137,i*.31)
     gem(body,aqua,i*.841,.976,.31,.389,.889)})
   visor(.237,gold);break
 case 37:
   both(i=>{fin(hat,gold,i*.45,.291,0,1.13,-i*.284);fin(hat,gold,i*.63,.389,0,.619,-i*.966)
    fin(head,gold,.65*i,-.236,.613,1.089,.46*i);orb(head,white,i*.648,.296,0,.542,.655,.46)})
   disk(body,gold,.923,1.273,.213);badge(0,-.151,red);break
 // Orbe • tempo e espaço
 case 44:
   orb(head,white,0,.154,0,1.536,1.45,1.04)
   for(let j=-2;j<=2;j++)orb(body,white,j*.278,.455,.206,.394,.699,.55)
   both(i=>orb(head,ink,i*.244,.134,.594,.232,.373,.195));break
 case 45:
   hood();band();disk(hat,gold,.312,.455,.159)
   box(hat,edge,.342,.384,.157,.912,.289,.324,.414);orb(hat,aqua,.773,.568,.17,.338)
   rays(6,.726,(x,z)=>gem(body,gold,x,.816,z,.101));break
 case 46:
   orb(hat,ink,0,.209,0,.858)
   for(let i=0;i<2;i++){const hoop=ring(hat,1.063-i*.191,i?edge:gold,1,.097);hoop.rotation.x=.719;hoop.rotation.y=i?-.48:.479;hoop.position.y=.16}
   both(i=>gem(body,edge,.87*i,1.024,.214,.471,.739));break
 case 47:
   orb(hat,gold,0,.22,.226,1.029,1.029,.25);orb(hat,white,0,.22,.334,.87,.87,.15)
   box(hat,ink,0,.349,.433,.043,.322,.059);box(hat,ink,.113,.158,.433,.29,.062,.059,-.5)
   both(i=>rays(7,.302,(x,y,a)=>box(body,edge,i*.583+x,.77+y,.42,.165,.231,.107,-a)))
   break
 // Zênite • templos do deserto
 case 54:
   orb(hat,cloth,0,.197,.174,.782,.77,.687)
   both(i=>{spike(hat,gold,.334*i,.293,.347,.303,.942,-i*.59);orb(body,cloth,.601*i,.939,-.538,.936,1.512,.365,-i*.42)})
   gem(hat,gold,0,.157,.551,.299);break
 case 55:
   hood();band();orb(hat,cloth,0,.447,-.205,.32,.991,1.481)
   both(i=>box(head,edge,.586*i,-.013,.483,.214,.698,.193,-i*.165))
   orb(body,edge,-.688,.766,.58,.919,1.014,.228);orb(body,cloth,-.688,.766,.721,.559,.601,.128);break
 case 56:
   disk(hat,gold,.008,1.626,.195);badge(0,.067,aqua)
   both(i=>{for(let j=0;j<6;j++)box(head,j%2?cloth:gold,i*.665,.57-j*.181,.221,.296,.183,.596)
     orb(head,edge,i*.738,-.281,.602,.137,.477,.124)})
   disk(body,edge,.931,1.316,.26);break
 case 57:
   rays(14,1.153,(x,y,a,j)=>spike(head,j%2?gold:cloth,x,y+.15,-.46,.411,.777,-a))
   orb(head,edge,0,.143,-.59,2.16,2.16,.168);gem(hat,white,0,.104,.508,.421);break
 // Grol • ferramentas de desenho
 case 64:
   disk(hat,cloth,-.018,1.189,.867);spike(hat,cloth,0,.574,0,.993,.69)
   for(const y of [-.47,.298])disk(hat,ink,y,1.212,.086)
   disk(body,edge,.779,1.26,.257);break
 case 65:
   disk(hat,cloth,-.054,1.217,1.154);disk(hat,gold,-.515,1.233,.112);disk(hat,gold,.477,1.24,.086)
   box(hat,gold,.311,-.093,.637,.132,1.063,.088);gem(gun,gold,0,.636,.055,.357,.728);break
 case 66:
   disk(hat,'#b5cfdc',-.197,1.246,.559)
   for(let j=-3;j<=3;j++)fin(hat,j%2?edge:'#13c7a6',j*.147,.364,.088,1.285-Math.abs(j)*.114,-j*.087)
   for(let j=-2;j<3;j++)orb(hat,'#3dddc0',j*.19,-.102,.564,.159,.46+.24*Math.sin(j*3),.126)
   break
 case 67:
   hood();disk(hat,cloth,-.19,1.771,.129);box(hat,cloth,0,.178,0,.218,.459,1.322)
   back(edge);box(body,gold,-.729,1.109,.35,.254,1.997,.13,.306)
   for(let j=0;j<8;j++)box(body,ink,-.73+.061*j,.418+.19*j,.432,.131,.036,.061,.306)
   break
 // Jone • cena urbana e veneno
 case 74:
   both(i=>{orb(head,edge,i*.7,.184,0,.265,.76,.736);orb(head,ink,i*.794,.165,0,.197,.515,.539)})
   for(let i=-4;i<=4;i++)box(body,i%2?edge:'#ec46fc',i*.108,.829,.462,.077,.176+.231*Math.abs(Math.cos(i)),.056)
   box(head,edge,0,.929,0,1.371,.13,.21);break
 case 75:
   hood();box(hat,edge,-.185,-.243,.635,1.582,.11,1.199,-.16)
   orb(head,ink,0,-.206,.587,1.108,.426,.304)
   both(i=>orb(head,edge,.316*i,-.196,.719,.233))
   for(let j=0;j<3;j++)box(body,edge,-.216+.193*j,.853,.459,.069,.474,.091,-.51)
   break
 case 76:
   both(i=>{orb(head,cloth,i*.6,.416,-.48,1.12,1.846,.52,-i*.334)
     for(let j=0;j<4;j++)box(head,gold,i*(.781+.08*j),.069+.232*j,-.218,.379,.085,.091,.295*i)})
   orb(hat,cloth,0,.181,0,.568,.45,.881);both(i=>orb(hat,red,.169*i,.222,.353,.126));disk(body,gold,.983,1.16,.171);break
 case 77:
   disk(hat,ink,-.129,1.967,.117);disk(hat,cloth,.133,1.352,.551);disk(hat,edge,.031,1.388,.126)
   both(i=>box(body,white,.145*i,.891,.441,.152,.552,.074,-i*.532))
   gem(body,edge,0,.895,.559,.218,.528);break
 // Ktrak • quatro tradições elementais
 case 84:
   disk(hat,edge,-.189,1.397,.149)
   both(i=>{box(head,edge,i*.656,.055,-.16,.154,.952,.105,-i*.336);box(body,white,.259*i,.856,.411,.186,.69,.102,-i*.657)})
   disk(body,'#ffe750',.649,1.116,.082);break
 case 85:
   orb(body,edge,-.79,1.082,-.457,.79,2.714,.229,-.37)
   box(body,white,-.773,1.09,-.321,.107,2.273,.097,-.37)
   both(i=>{orb(head,ink,.292*i,.114,.63,.558,.36,.122);orb(head,aqua,.292*i,.161,.705,.273,.057,.062,-.41)})
   disk(hat,cloth,-.194,1.388,.117);break
 case 86:
   orb(hat,ink,0,.306,-.044,.488,.568,.567);disk(hat,gold,.111,.52,.136)
   both(i=>{box(body,edge,i*.53,.987,.052,.554,.45,.693,-i*.224);box(body,edge,i*.575,.664,.34,.466,.478,.515)})
   for(let j=-3;j<=3;j++)orb(body,'#51291a',j*.116,.761+.031*j*j,.48,.161)
   break
 case 87:
   both(i=>{for(let j=0;j<4;j++)fin(head,white,i*(.649+j*.113),.488-.142*j,.021,.888-j*.098,-i*.573)
     box(body,aqua,.476*i,.66,-.443,.236,1.453,.131,.54*i)})
   gem(head,aqua,0,.451,.492,.267,.449)
   disk(body,white,.99,1.255,.22);break
 // Hub Hub • fachadas
 case 94:
   box(hat,cloth,0,.146,0,1.612,.417,.68);box(hat,white,0,.123,.376,1.19,.225,.098)
   for(let j=-2;j<=2;j++)box(hat,ink,j*.183,.128,.438,.101,.136,.042)
   for(let j=-2;j<=2;j++)box(head,'#89eeff',j*.236,-.723,.425,.194,.507,.118)
   both(i=>box(head,cloth,i*.645,-.147,.34,.14,1.953,.165));break
 case 95:
   box(head,cloth,0,-.722,.319,1.466,.89,.313);box(head,ink,0,-.304,.475,1.385,.076,.08)
   box(head,'#627995',-.526,-.642,.553,.093,.483,.114)
   for(let j=0;j<3;j++)box(head,[red,leaf,gold][j],.266,.543-j*.079,.343,.24,.095,.076,.39-j*.39)
   orb(hat,white,0,-.142,0,1.526,.48,.633);break
 case 96:
   both(i=>{for(let j=0;j<7;j++)box(head,j%2?edge:gold,i*.727,.602-j*.193,.116,.311,.193,.638)})
   box(hat,edge,0,.034,0,1.735,.223,.753);gem(hat,gold,0,.122,.411,.353,.675)
   both(i=>box(head,edge,0,-.696,.496,.152,1.047,.126,i*.884));break
 case 97:
   for(let j=-1;j<=1;j++)box(hat,cloth,j*.565,.115,0,.34,.477,.59)
   both(i=>{disk(group(head,i*.704,-.061,0),cloth,0,.473,1.822);spike(hat,edge,i*.704,.344,0,.641,.728)})
   for(let j=-2;j<3;j++)box(head,ink,j*.195,-.734,.436,.096,.706,.072);break
 // Kel • espécies e ofícios
 case 104:
   hood();box(hat,edge,0,-.146,.679,1.394,.108,.899);badge(0,.084,white)
   back('#ae5028');box(body,'#773123',0,.817,.593,.151,.994,.082,-.885);break
 case 105:
   hood();band();orb(hat,white,0,.376,0,.353)
   disk(body,red,1.052,1.291,.266);box(body,red,-.406,.743,.506,.315,.731,.117,-.19);break
 case 106:
   plumes('#06755f')
   for(let i=-3;i<=3;i++){const a=i*.367,x=1.39*Math.sin(a),y=.945+1.39*Math.cos(a)
     orb(body,gold,x,y,-.67,.29,.386,.31,-a);orb(body,edge,x,y,-.5,.194,.243,.192)}
   for(let i=-1;i<=1;i++)fin(hat,cloth,i*.143,.228,0,.682,-i*.414)
   break
 case 107:
   plumes('#ff6117',9)
   both(i=>{for(let j=0;j<3;j++)spike(head,j%2?gold:red,i*(.593+.129*j),.377-j*.13,0,.389,.994,-i*.676)})
   gem(head,gold,0,.429,.507,.318,.426);break
 }
}

