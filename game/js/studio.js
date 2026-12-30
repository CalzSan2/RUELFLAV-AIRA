'use strict'
function champions(a,body,head,legs,id,skin){
 const ink='#141229',snow='#fff6df',gold='#ffbd28',red='#f12329',cyan='#36f5ff'
 const suits=[
 ['#ff4047','#3bd9fd','#ff321e','#ffdb6c'],['#ce2c43','#236dc1','#ffb03b','#8056cd'],
 ['#ffdb2e','#26a7f7','#3effea','#ffc645'],['#fff5ec','#eb9529','#db67fa','#f3c2fa'],
 ['#a47845','#39404b','#de3c68','#22eae5'],['#69bb37','#ffaccc','#7533a9','#fbd154']
 ]
 const h=A.heroes[id],color=skin>=4?suits[id-11][skin-4]:skin?['','#30c4b8','','','#f59127','#537cff','#a352cb','#ed3153'][skin]:h.color
 const coat=skin>=4?['#242432','#cc4a30','#281339','#165570'][id-11]||['#29234a','#345114'][id-15]:skin?['','#253659','','','#482e58','#17213d','#e04c9e','#7f2016'][skin]:h.coat
 let jaws=null
 const gun=group(body,.55,.764,.381)
 const orb=(g,c,x,y,z,w,H=w,d=w)=>shape(g,'orb',c,x,y,z,w,H,d)
 const box=(g,c,x,y,z,w,H,d,r=0)=>{const o=shape(g,'box',c,x,y,z,w,H,d);o.rotation.z=r;return o}
 const spike=(g,c,x,y,z,w,h,angle=0)=>{const o=shape(g,'cone',c,x,y,z,w,h,w);o.rotation.z=angle;return o}
 const gem=(g,c,x,y,z,w)=>shape(g,'gem',c,x,y,z,w,w,w,true)
 const sides=fn=>{for(const i of [-1,1])fn(i)}
 const face=(g,c,x,y,z,w)=>{const o=shape(g,'cyl',c,x,y,z,w,.108,w);o.rotation.x=Math.PI/2;return o}
 const eyes=(z,y,bright=ink)=>sides(i=>{
   orb(head,snow,.234*i,y,z,.351,.388,.147)
   orb(head,bright,.217*i,y+.007,z+.067,.176,.271,.075)
   orb(head,snow,.219*i-.036,y+.063,z+.105,.055)
   box(head,ink,.231*i,y+.199,z+.096,.411,.067,.063,.37*i)
 })
 orb(body,coat,0,.788,0,.963,.928,.819)
 sides(i=>{
   const foot=group(a,i*.27,.495,0);legs.push(foot)
   orb(foot,ink,0,-.071,0,.453,.692,.453)
   orb(foot,coat,0,-.31,.086,.55,.356,.738)
   box(foot,color,0,-.423,.089,.492,.114,.628)
   box(foot,gold,0,-.24,.369,.199,.062,.047)
   orb(body,coat,.53*i,.934,0,.434,.581,.497).rotation.z=i*.352
   orb(body,id===11?ink:color,.575*i,.761,.275,.398,.382,.419)
 })
 head.position.y=1.55
 if(id===11){
   const tan='#b96b48'
   orb(head,tan,0,.044,0,1.254,1.235,1.078)
   orb(head,ink,0,.298,-.179,1.313,1.123,1.115)
   for(let j=0;j<3;j++)for(let k=0;k<12;k++){
     const r=.521-.165*j,t=k*.524+j*.216
     orb(head,k%3?'#291b21':'#3f2929',Math.sin(t)*r,.48+.112*j+.036*Math.cos(k*4),Math.cos(t)*r-.069,.285,.272,.262)
   }
   eyes(.504,.067)
   sides(i=>{
     orb(head,tan,.595*i,.012,0,.197,.279,.24)
     orb(head,gold,.638*i,-.107,.076,.071)
     for(const j of [-1,1]){
       box(head,ink,i*.247,.081+j*.191,.621,.505,.045,.045)
       box(head,ink,i*.247+j*.229,.081,.62,.046,.383,.052)
     }
     box(head,ink,.523*i,.166,.347,.058,.071,.613)
     box(body,color,i*.293,.89,.328,.082,.682,.103,-i*.322)
     orb(body,color,.484*i,1.063,.031,.39,.203,.55)
     box(body,coat,i*.374,.656,-.384,.52,1.014,.313,i*.222)
     box(body,color,i*.438,.509,-.217,.089,.874,.187,.16*i)
     shape(body,'cyl',color,i*.57,.824,.23,.408,.112,.409)
   })
   orb(body,color,0,1.217,-.344,1.347,.588,.666)
   box(head,ink,0,-.198,.516,.243,.035,.047,.102)
   box(body,ink,0,.551,.33,.834,.143,.14);box(body,gold,0,.551,.409,.198,.119,.058)
   for(let i=-1;i<=1;i++)spike(body,gold,.28+i*.059,1.023,.423,.083,.154,-i*.44)
   box(body,color,.325,.396,.412,.104,.419,.048,.356)
   orb(gun,color,0,0,.097,.236)
 }else if(id===12){
   face(head,gold,0,.031,0,1.604);face(head,color,0,.031,.101,1.498);face(head,snow,0,.031,.183,1.304)
   orb(head,gold,0,.889,0,.393,.261,.263)
   for(let i=0;i<12;i++)box(head,ink,.555*Math.sin(i*.524),.031+.555*Math.cos(i*.524),.252,.054,.126,.037,-i*.524)
   eyes(.248,.109);box(head,red,0,.237,.379,.049,.437,.056)
   box(head,red,.146,-.05,.378,.339,.055,.044,-.411);orb(head,gold,0,.018,.419,.151)
   sides(i=>orb(head,coat,.592*i,.684,-.073,.597,.367,.432).rotation.z=-.461*i)
   spike(gun,red,0,0,.41,.32,.84).rotation.x=Math.PI/2
 }else if(id===13){
   box(head,color,0,.012,0,1.298,1.019,1.022);box(head,ink,0,.062,.404,1.147,.701,.432)
   sides(i=>{box(head,snow,.317*i,.748,0,.221,.713,.31);box(head,cyan,.247*i,.088,.642,.146,.337,.07,i*.27)
     box(body,gold,i*.144,.822,.397,.117,.419,.101,-.612)
     box(gun,cyan,i*.119,.041,.312,.094,.124,.539)})
   for(let j=0;j<10;j++)orb(body,ink,.561*Math.cos(j*.246),.63+.577*Math.sin(j*.246),-.56-.042*j,.167)
 }else if(id===14){
   orb(head,color,0,.077,0,1.439,1.389,1.387)
   orb(head,'#adf9ff',-.351,.462,.381,.395,.18,.25)
   eyes(.609,.096)
   for(let i=0;i<7;i++)orb(head,i%2?snow:cyan,Math.cos(i)*.431,.733+.065*Math.cos(4*i),Math.sin(i)*.325,.28+.074*(i%3))
   sides(i=>orb(head,'#ff8fc0',.358*i,-.109,.56,.189,.089,.12))
   const q=ring(gun,.282,gold,1,.088);q.rotation.x=0;q.position.z=.214
   orb(gun,cyan,0,0,.219,.272)
 }else if(id===15){
   box(head,coat,0,.055,0,1.683,1.193,1.021);box(head,color,0,.058,.49,1.581,1.064,.151)
   box(head,ink,-.098,.094,.579,1.132,.784,.071)
   sides(i=>{box(head,cyan,-.081+i*.234,.136,.631,.129,.258,.056,i*.33)
     box(head,ink,i*.244,.863,-.22,.048,.961,.043,-i*.699)
     orb(head,red,i*.566,1.219,-.22,.103)
     orb(head,i>0?gold:cyan,.61,.051+.208*i,.607,.156)})
   box(head,cyan,-.082,-.136,.628,.25,.048,.053)
   box(gun,ink,0,.04,.256,.293,.171,.698);orb(gun,red,0,.083,.596,.102)
 }else{
   const upper=group(head,0,.12,-.18),lower=group(head,0,-.16,-.18);jaws={upper,lower}
   orb(upper,coat,0,.094,.218,1.512,.81,1.328)
   orb(head,ink,0,-.091,.249,1.22,.54,.96)
   orb(lower,coat,0,-.126,.391,1.392,.41,1.088)
   for(let j=-2;j<=2;j++){
     const z=.768-j*j*.037
     spike(upper,snow,.223*j,-.076,z+.18,.174,.276,Math.PI)
     spike(lower,snow,.218*j,-.106,z+.18,.129,.212)
   }
   eyes(.57,.38)
   sides(i=>{orb(head,color,.569*i,.461,-.142,.447,.928,.5).rotation.z=-.912*i
     orb(body,color,.63*i,.732,.066,.619,.93,.38).rotation.z=-.83*i})
   spike(head,color,0,.819,0,.324,.628)
 }
 if(skin){
   const top=id===13||id===15?1.062:.826
   const hat=group(head,0,top,0)
   if(skin===1){
     sides(i=>{orb(head,coat,.688*i,.056,.023,.351,.578,.537);orb(head,color,.81*i,.076,.036,.192,.352,.356)})
     if(id===12)spike(hat,coat,0,.09,0,1.18,.694)
     if(id===14||id===16)for(let i=-2;i<=2;i++)orb(hat,'#ff8abb',i*.21,.073,.089,.251,.488,.264).rotation.z=-i*.369
   }
   const ringHat=(y,w,h,c)=>shape(hat,'cyl',c,0,y,0,w,h,w)
   const petals=(n,c,r)=>{for(let j=0;j<n;j++){
     const t=j*2*Math.PI/n
     orb(head,c,Math.cos(t)*r,.124+Math.sin(t)*r,-.377,.662,.64,.447)
   }}
   const tail=(c,i)=>box(body,c,.445*i,.702,-.494,.37,1.05,.147,i*.376)
   switch(id*10+skin){
     case 114:
       ringHat(-.124,1.389,.157,color)
       sides(i=>{box(body,snow,i*.271,.804,.384,.066,.614,.081,i*.31);tail(red,i)})
       break
     case 115:
       orb(hat,coat,0,-.141,0,1.66,.933,1.528)
       box(head,ink,0,.126,.646,1.386,.439,.322);box(head,cyan,0,.144,.834,1.196,.11,.057)
       box(hat,color,0,-.327,.546,1.558,.096,1.048);box(head,coat,0,-.204,.524,1.079,.301,.37)
       break
     case 116:
       sides(i=>{for(let j=0;j<3;j++)box(head,j===1?gold:red,i*(.664+j*.087),.208-j*.186,.083,.159,.679,.197,-i*.905)
       box(body,gold,.38*i,.844,.391,.109,.642,.096,-i*.526)})
       break
     case 117:
       ringHat(.01,1.511,.2,gold)
       sides(i=>{tail(gold,i);for(let j=0;j<4;j++)orb(body,j%2?gold:red,i*(.744+.146*j),1.04+.093*j,-.453,.28,1.207,.21).rotation.z=-i*(.46+.173*j)})
       gem(hat,red,0,.149,.698,.339);break
     case 124:
       sides(i=>{orb(hat,red,.582*i,.135,0,.733,.501,.72).rotation.z=-.39*i;box(body,ink,i*.384,.561,.289,.122,.574,.135,.27*i)})
       box(hat,ink,0,.325,0,.82,.098,.106);break
     case 125:
       ringHat(.209,.375,.451,ink);ringHat(.451,.515,.146,red)
       sides(i=>box(hat,color,.634*i,.068,0,.262,.357,.222,-.694*i))
       box(body,snow,0,.79,.445,.573,.259,.054);break
     case 126:
       for(const j of [-1,1]){box(hat,gold,0,.128+j*.427,0,.974,.081,.652);spike(hat,cyan,0,.133+j*.229,0,.591,.428,j>0?Math.PI:0)}
       sides(i=>box(hat,coat,.397*i,.132,0,.091,.866,.105));break
     case 127:
       petals(13,'#39347a',.768)
       for(let i=0;i<7;i++)gem(hat,gold,.125*i-.38,.096+.146*Math.cos(i),.079,.15)
       sides(i=>tail(color,i));break
     case 134:
       orb(hat,color,0,-.563,0,1.512,.716,1.336);ringHat(-.681,1.671,.102,gold)
       box(body,'#985728',0,.647,.417,1.14,.282,.18);break
     case 135:
       for(let i=0;i<4;i++)ringHat(-.26+.15*i,.947-.133*i,.09,cyan)
       orb(hat,snow,0,.409,0,.399);break
     case 136:
       sides(i=>{gem(head,cyan,i*.827,.162,.08,.421);gem(body,'#fb5dfa',.739*i,.854,.345,.421);tail(cyan,i)})
       gem(hat,'#eb61ff',0,-.036,0,.628);break
     case 137:
       ringHat(-.123,1.391,.197,gold);sides(i=>{box(hat,gold,i*.695,.029,0,.133,.858,.118,-.51*i);box(hat,snow,i*.768,.376,0,.138,.511,.125,-.948*i)})
       box(body,red,0,.89,-.513,1.645,1.234,.222);break
     case 144:
       for(let i=0;i<9;i++)orb(hat,snow,Math.sin(i*3)*.572,.207*Math.cos(i*1.36),Math.cos(i*3)*.356,.446)
       orb(hat,gold,.269,.295,0,.509,.412,.433);orb(hat,red,.269,.286,.218,.223,.102,.191);break
     case 145:
       face(head,ink,0,.133,.48,1.422);face(head,cyan,0,.133,.553,1.221)
       box(hat,color,.392,.177,0,.154,.829,.169);box(hat,color,.556,.519,0,.478,.146,.184)
       sides(i=>box(body,ink,.588*i,.566,-.53,.45,.687,.201,.39*i));break
     case 146:
       orb(hat,color,0,-.081,0,1.946,.838,1.721)
       for(let i=0;i<8;i++)box(head,i%2?cyan:color,.762*Math.sin(i*.785),-.316,.743*Math.cos(i*.785),.084,1.239,.089,.183*Math.cos(i))
       break
     case 147:
       petals(11,'#fd92ce',.763)
       orb(hat,snow,0,.161,.317,.536);sides(i=>{gem(hat,gold,.361*i,.118,.316,.222);tail('#fc8fae',i)});break
     case 154:
       box(head,'#753e2c',.78,.045,.188,.288,1.294,.834)
       for(let j=0;j<5;j++)box(head,ink,.761,-.312+j*.122,.62,.212,.051,.043)
       box(hat,gold,0,-.411,0,1.898,.151,1.145);break
     case 155:
       box(hat,ink,0,-.162,.248,1.427,.647,.396)
       sides(i=>face(hat,snow,.329*i,-.143,.458,.286))
       box(body,color,0,.817,.398,1.091,.351,.114);break
     case 156:
       box(hat,red,0,-.319,.054,1.843,.232,1.148)
       box(head,ink,-.341,.137,.682,.473,.472,.117,.461)
       gem(head,snow,-.342,.136,.761,.281)
       sides(i=>tail(red,i));break
     case 157:
       for(let i=0;i<5;i++)box(head,i%2?cyan:'#ee8efc',.11*Math.sin(i*2),.534-i*.203,-.522,2.074,.092,.214)
       sides(i=>gem(hat,cyan,i*.581,.148,0,.256));break
     case 164:
       sides(i=>{orb(body,color,.85*i,1.045,0,.428,1.256,.381);for(let j=0;j<3;j++)spike(body,snow,1.103*i,.716+j*.273,.094,.134,.334,-1.5*i)})
       ringHat(.18,.38,.252,red);break
     case 165:
       petals(12,color,.752);sides(i=>orb(body,'#61c940',.66*i,.954,.039,.521,.953,.334).rotation.z=-.51*i);break
     case 166:
       for(let i=-3;i<=3;i++)spike(head,'#a955f1',.882*Math.sin(i*.556),.247+.828*Math.cos(i*.556),-.137,.34,.826,-i*.556)
       sides(i=>spike(body,color,.764*i,.771,.222,.287,.731,-1.37*i));break
     case 167:
       ringHat(.103,1.391,.211,gold);for(let j=0;j<8;j++)spike(hat,gold,.532*Math.cos(j*.786),.465,.532*Math.sin(j*.786),.333,.614)
       gem(hat,red,0,.214,.642,.283);sides(i=>tail(red,i));break
   }
   gem(body,h.superColor,0,.816,.476,.267)
 }
 return {a,body,head,legs,gun,jaws}
}

// Mostruário e pódio usam a mesma malha animada da partida.
function turntableKey702(id,skin,evolved){return [id,skin,!!evolved,settings.quality,settings.visualXunk||''].join('/')}
function turntable(canvas,id,skin,victory=null,evolved=A.evolved(profile,id)){
 if(!canvas)return
 try{
   const r=portraitRenderer??=new T.WebGLRenderer({alpha:true,antialias:true})
   const sc=scene3(),cam=new T.OrthographicCamera(-1.88,1.88,1.88,-1.88,.1,80)
   cam.position.set(0,2.81,9);cam.lookAt(0,1.46,0)
   if(id>=27){cam.zoom=1.19;cam.lookAt(0,1.25,0);cam.updateProjectionMatrix()}
   const o=model(sc,id,skin,false,evolved),ctx=canvas.getContext('2d')
   frameHero60(o,sc,cam)
   const res88=canvas.id==='spinLobby57'&&settings.quality!=='Baixa'?640:448
   canvas.width=canvas.height=res88
   canvas.dataset.rigkey702=turntableKey702(id,skin,evolved)
   const began=performance.now()
   const lobby=canvas.id==='spinLobby57'
   const animate88=victory===null?signature88.studio(sc,cam,o,id,canvas):null
   let angle=-.25,drag=null,last=0,auto=true,origin=0,rotating=false
   const inertia=victory===null&&typeof drag803!=='undefined'?drag803.create(o,id,skin):null
   canvas.onpointerdown=e=>{if(e.button!==0)return;origin=drag=e.clientX;rotating=false;inertia?.start(performance.now());canvas.setPointerCapture(e.pointerId)}
   canvas.onpointermove=e=>{if(drag===null)return;if(!rotating&&Math.abs(e.clientX-origin)<5)return
     rotating=true;auto=false;const dx=e.clientX-drag;angle+=dx*.018;inertia?.move(dx,performance.now());drag=e.clientX;canvas.dataset.turned='1'}
   canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>{drag=null;inertia?.end()}
   canvas.onclick=e=>{if(rotating){e.preventDefault();e.stopPropagation();rotating=false}}
   canvas.ondblclick=()=>auto=true
   function frame(now){
     if(!canvas.isConnected){sc.traverse(m=>{if(m.userData.owned88)m.geometry.dispose();if(m.geometry?.type==='RingGeometry'){m.geometry.dispose();m.material.dispose()}m.skeleton?.dispose()});return}
     requestAnimationFrame(frame)
     const step=settings.quality==='Baixa'?55:33
     if(now-last<step||document.hidden||!canvas.getClientRects().length||canvas.closest('#home')&&(page||activeGame))return
     last=now;const t=now*.001
     if(victory===null){if(auto)angle=lobby||canvas.id==='spin'||canvas.id==='stage57'?Math.sin((t-began*.001)*.72)*(o.mesh?.20:.44)-.05:angle+.012;o.a.rotation.y=angle;o.body.position.y=.037*Math.sin(t*3)}
     else if(victory){o.a.rotation.y=Math.sin(t*2)*.48;o.body.rotation.z=Math.sin(t*6)*.078;o.a.position.y=.335*Math.abs(Math.sin(t*4));o.gun.rotation.x=-1.1+.45*Math.sin(t*6)}
     else{o.head.rotation.x=.38+.16*Math.sin(t*3);o.body.rotation.x=.21;o.a.rotation.y=-.44+.18*Math.sin(t*2);o.gun.rotation.x=.74}
     animate88?.(t);o.trio702?.(t);o.animate701?.(t);if(o.puppet705)animateFantom705(o,t,{walk:victory===true,casting:0})
     if(o.eclipse)animateEclipse(o,t);animateBurnedFoster(o,t);animateSortep3D(o,{walk:victory===true,casting:victory===true?.24*(1+Math.sin(t*4)):0},t)
     if(o.secret)o.secret.rotation.y=.55*Math.sin(t*4)
     if(victory===true){
       o.a.rotation.y+=Math.max(0,1-(now-began)/980)**2*Math.PI*2
       o.body.rotation.x=Math.sin(t*4+id)*.12
       o.legs.forEach((l,i)=>l.rotation.x=(i?1:-1)*Math.sin(t*4)*.51)
     }else if(victory===false){
       o.a.position.y=-.23*(1-Math.exp(-(now-began)/340))
       o.body.rotation.z=.11*Math.cos(t*2+id)
     }
     const width88=canvas.id==='stage57'?Math.round(res88*A.clamp(canvas.clientWidth/Math.max(1,canvas.clientHeight),1,1.85)):res88
     if(canvas.width!==width88){
       canvas.width=width88;cam.right=cam.top*width88/res88;cam.left=-cam.right;cam.updateProjectionMatrix()
     }
     if(r.domElement.width!==width88||r.domElement.height!==res88)r.setSize(width88,res88,false)
     try{inertia?.apply(now);r.render(sc,cam);ctx.clearRect(0,0,width88,res88);ctx.drawImage(r.domElement,0,0)}finally{inertia?.restore()}
   }
   requestAnimationFrame(frame)
 }catch{portrait(canvas,id,skin)}
}

