'use strict'
// Modelos originais do trio. As geometrias do rosto são compartilhadas entre as roupas.
const heroico702=(()=>{
 const {sin,cos,PI,pow,sqrt,abs}=Math,side=[-1,1],ink='#12101c',gold='#ffb839',ivory='#fff5ce'
 const lut=new Map(),satin=new T.MeshStandardMaterial({vertexColors:true,roughness:.74,side:T.DoubleSide})
 function patch(g,key,n,m,point){
  let geo=lut.get(key)
  if(!geo){
   const verts=[],rgb=[],tri=[]
   const c=new T.Color()
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
    const [x,y,z,tint,k=1]=point(i/n,j/m)
    c.set(tint);verts.push(x,y,z);rgb.push(c.r*k,c.g*k,c.b*k)
    const b=i+j*(n+1)
    if(i&&j)tri.push(b-n-2,b-n-1,b,b,b-1,b-n-2)
   }
   geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(verts,3))
   geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.setIndex(tri)
   geo.computeVertexNormals();geo.computeBoundingSphere();lut.set(key,geo)
  }
  const mesh=new T.Mesh(geo,satin);g.add(mesh);return mesh
 }
 function rig(parent,id,skin,compact,evo){
  const a=group(parent),body=group(a),head=group(body,0,2.32,.014),arms=[],legs=[],elbows=[],knees=[]
  const br=id===58,lp=id===11,jp=id===7,k=id===8,silver=lp&&skin===9
  const tone=br?'#cb8965':lp?'#ae6744':jp?'#935232':'#bc6a43'
  const shadow=br?'#965846':lp?'#76402f':jp?'#693226':'#8d402a'
  const hair=br?'#231e24':silver?'#e1e1f5':lp?'#17131b':jp?'#231c26':'#241921'
  const styles={
   58:{0:['#23242c','#28d5e4']},
   11:{0:['#20212c','#f93620'],1:['#123547','#29daee'],4:['#212333','#ff6b2c'],5:['#23377d','#37baff'],6:['#941830','#ff425b'],7:['#2d2032','#ffc838'],8:['#102242','#3bf4ef'],9:['#1c1835','#a683ff']},
   8:{0:['#212c42','#ff5830'],1:['#5b1627','#f3363b'],4:['#eeeee4','#3da25b'],5:['#116387','#f9dc51'],6:['#514957','#ff9634'],7:['#3d6681','#72ffde'],8:['#233266','#ffe54e']},
   7:{0:['#211e31','#aa56ff'],1:['#2b1f50','#9894ff'],4:['#191438','#30f9d6'],5:['#229f92','#f8ce43'],6:['#15392b','#90ef46'],7:['#512e60','#e3b166'],8:['#223148','#81d8ff']}
  }
  let [fabric,trim]=styles[id][skin]||styles[id][0]
  const accent=evo?(br?'#ffbf40':lp?'#ff4d20':jp?'#86ff61':'#5ffff5'):trim
  if(evo)fabric=br?'#252632':lp?'#4e132c':jp?'#291044':'#122657'
  const band=br?(evo?'#ffd05e':'#c3d5e0'):evo?'#c69bff':gold
  const tee=(jp||br)&&!skin,nav=k&&!skin
  if(tee&&!br)fabric=evo?'#271439':'#20212b'
  if(nav)trim=evo?'#42e5ec':'#87a7c5'
  const key='trio.'+id+'.'+Number(compact)+'.',variant=key+skin+'.'+Number(evo)+'.'
  const layer=(g,name,fn)=>cast60(g,variant+name,fn,compact)
  const faceKey=key+Number(silver)+'.'+Number(evo)+'.'
  const jaw=br?.352:jp?.398:k?.382:.345
  const rows=[[-.57,.03,.06,.18],[-.535,.179,.233,.15],[-.474,.273,.315,.115],[-.36,jaw,.398,.073],[-.195,.478,.48,.018],[-.09,.512,.507,0],[.05,.512,.505,-.01],[.255,.52,.519,-.015],[.405,.485,.48,-.023],[.56,.358,.39,-.033],[.66,.12,.16,-.06],[.68,0,0,-.06]]
  function profile(y){
   const i=Math.max(1,rows.findIndex(r=>r[0]>=y)),b=rows[i],a=rows[i-1],t=A.clamp((y-a[0])/(b[0]-a[0]),0,1)
   return [1,2,3].map(j=>a[j]*(1-t)+b[j]*t)
  }
  function depth(x,y){
   const [w,r,z]=profile(y)
   const cheek=.024*Math.exp(-((abs(x)-.265)**2+(y+.135)**2)/.013)
   const nose=.083*Math.exp(-(x*x/.0047+(y+.067)**2/.026))
   return z+r*pow(Math.max(0,1-pow(abs(x)/Math.max(.01,w),2.45)),1/2.45)+cheek+nose
  }
  patch(head,key+'face',compact?32:62,compact?18:41,(a,b)=>{
   const ang=(a-.5)*2*PI,y=-.565+b*1.24,[w,r,z]=profile(y),f=cos(ang),x=w*sin(ang)
   return [x,y,f>=0?depth(x,y):z+r*f,tone,.83+.17*f+.045*cos(6*y)-.23*Math.max(0,-y)]
  })
  cast60(head,faceKey+'anatomy',({oval,link,seam,sculpt})=>{
   for(const s of side){
    oval(tone,.505*s,-.101,-.01,.182,.27,.144,-s*.23)
    oval(shadow,.536*s,-.11,.046,.084,.159,.046,-s*.18)
    oval(tone,.514*s,-.13,.061,.064,.091,.029)
    if(!k&&!br){oval(gold,.538*s,-.2,.058,jp?.059:.036);oval(ivory,s*.535,-.193,.082,.021)}
    oval(tone,.049*s,-.15,.526,.094,.061,.069)
    oval(shadow,.044*s,-.169,.553,.034,.015,.016)
   }
   oval(tone,0,-.132,.552,.13,.10,.115)
   const upper=br?'#9f594b':lp?'#784032':jp?'#55242b':'#843333',lower=br?'#c27662':lp?'#aa594f':jp?'#884234':'#bd564a'
   const lip=t=>{const x=t*(br?.169:k?.162:jp?.145:.136),y=-.297+(lp?.012:t*.019)*t+(k?.029:.01)*t*t;return [x,y,depth(x,y)+.013]}
   const pts=[-1,-.66,-.3,0,.3,.66,1].map(lip)
   for(const s of side){
    const [x,y,z]=lip(s*.37)
    oval(upper,x,y+.011,z,.144,.036,.036,s*.08)
    if(lp)seam('#41252a',.011,[0,-.238,.52],[s*.058,-.239,.515],[s*.128,-.265,.493])
   }
   oval(lower,0,-.323,.497,.198,.047,.046)
   seam('#351720',.009,...pts.map(([x,y,z])=>[x,y,z+.012]))
   if(br){
    // Same anatomically fitted mouth curve, with a narrow smile and braces.
    const mouth=depth(0,-.289);
    oval('#623c37',0,-.287,mouth+.017,.238,.054,.036,-.032);
    oval('#fff2e2',0,-.277,mouth+.044,.197,.027,.019,-.032);
    seam('#a2a6b1',.004,[-.087,-.279,mouth+.052],[0,-.277,mouth+.060],[.087,-.272,mouth+.052]);
    for(let i=-2;i<=2;i++)oval('#c6c7ce',i*.035,-.277+i*.002,mouth+.060-Math.abs(i)*.004,.017,.014,.010);
   }
   if(lp){
    for(let i=-11;i<=11;i++){const x=.014*i,y=-.514+.056*(i/11)**2
     link('#2a1820',.032,[x,y+.046,depth(x,y+.042)],[x,y-.011,depth(x,y-.011)])
    }
    oval('#382124',0,-.405,.458,.083,.055,.018)
   }
  },compact)
  // Eye patches follow the curvature of the cheeks. The brows and frames are separate.
  const eyes=group(head,0,-.016,0),glasses=group(head)
  for(const s of side){
   const xc=s*(br?.223:k?.227:.22),yc=br?-.017:k?-.018:-.012,rad=br?.139:k?.128:.122
   function eye(u,v){
    const x=xc+rad*u,fall=Math.sqrt(Math.max(0,1-u*u))
    const y=yc+.021*s*u+(v*(br?.126:k?.142:.161)-.069)*fall
    return [x,y,depth(x,y)+.016+.031*(1-u*u)*sin(PI*v)]
   }
   const ekey=faceKey+'eye'+s
   patch(eyes,ekey,compact?10:26,compact?5:17,(u,v)=>{
    const [x,y,z]=eye(2*u-1,v),r=Math.hypot(x-xc+s*.007,y-yc-.007)
    const eyeColor=br?'#694025':evo?'#b642ff':lp?'#653018':k?'#9c4527':'#6e351a'
    return [x,y+.016,z,r<.042?'#1a0e25':r<.072?eyeColor:r<.083?'#2b1420':'#fff6e8',1-.38*Math.max(0,v-.52)]
   })
   cast60(head,ekey+'lid',({seam,oval,link})=>{
    const l=[-1,-.79,-.42,0,.42,.79,1]
    seam(ink,.014,...l.map(u=>eye(u,1)))
    seam(shadow,.005,...l.map(u=>eye(u,0)))
    const brow=[.078,.119,.204,.295,.363,.40].map((x,i)=>{
     const y=[.108,.119,.15,.166,.158,.136][i]+(k&&s===1?.042:lp?-.013:.012)
     return [s*x,y,depth(x,y)+.021]
    })
    seam('#241520',jp?.022:.026,...brow)
    link('#241520',.041,brow[0],brow[3])
    const z=depth(xc,yc)+.049
    oval('#fffaff',xc-.024,yc+.031,z+.007,.032,.034,.021)
    oval(evo?'#ffd8ff':'#ffc98a',xc+.018,yc-.032,z-.003,.017)
    if(evo&&!br){
     seam('#c688ff',.012,...l.slice(1,-1).map(u=>eye(u,.06)))
     oval('#aa35fb',xc,yc,z,.115,.13,.028)
     oval('#faf1ff',xc,yc,z+.016,.033,.088,.019)
    }
   },compact)
  }
  // Short fade or a mass of individual curls, with a tapered neckline behind each ear.
  patch(head,faceKey+'cut',compact?30:60,compact?10:22,(u,v)=>{
   const t=(u-.5)*2*PI,f=cos(t),q=sin(t)
   const line=f>.45?.284+.027*f-.043*(jp?1:0)*q:f>0?-.054+.338*f/.45:-.054-.051*f*f
   const b=sin(v*PI/2),y=line+(lp?.67:jp?.693:.648)*b-line*b
   const rad=sqrt(Math.max(0,1-(Math.max(0,y-.2)/(lp?.47:jp?.493:.448))**2))
   const below=Math.max(0,1-v*6.2)**2
   const neck=1-.155*below
   return [q*.539*rad*neck,y,-.022+f*(f<0?.531:.558)*rad*neck,hair,(lp?.67:.94)+.15*sin(u*132)*sin(v*53)]
  })
  // Jone keeps the same short cut, face and receded temples. A thin scalp
  // layer follows the actual head (instead of the recessed fade radius)
  // so a little more black hair is visible at his hairline and nape.
  if(jp){
   const linePatch=patch(head,faceKey+'hairline706',compact?40:72,compact?13:26,(u,v)=>{
    const t=(u-.5)*2*PI,f=cos(t),q=sin(t);
    const entry=.066*Math.exp(-(((abs(q)-.61)/.19)**2));
    const line=f>.45?.257+.032*f+entry:f>=0?-.082+(.355*f/.45):-.082-.057*f*f;
    const y=line+(.677-line)*sin(v*PI/2),[w,r,z]=profile(y),x=w*q;
    // The new coverage is no wider than the existing close-cropped crown.
    const shell=.014*(1-.55*v),front=f>=0?depth(x,y):z+r*f;
    return [x+q*shell,y,front+f*shell,'#201a24',.88+.10*sin(u*135)*sin(v*46)];
   });
   linePatch.name='JoneHairline706';
  }
  if(lp||jp)cast60(head,faceKey+'hair',({oval,seam})=>{
   if(lp){
    const count=compact?48:141
    for(let i=0;i<count;i++){
     const f=(i+.36)/count,t=i*2.39996,h=sin(f*1.48),r=cos(f*1.48)
     const x=.484*r*sin(t),z=.498*r*cos(t)-.032,y=.335+.395*h+.034*sin(i*53)+.039*cos(t)
     const d=(compact?.232:.172)+.038*sin(i*25.67)
     oval(tone60(hair,.81+(i%7)*.127),x,y,z,d*1.04,d*1.12,d,i*3.6)
     if(!compact&&i%2===0)seam(tone60(hair,1.42),.018,[x-.05,y+.064,z+.054],[x-.02,y+.09,z+.046],[x+.05,y+.063,z+.043],[x+.036,y+.05,z+.065])
    }
   }else if(!compact){
    for(let i=0;i<272;i++){
     const t=i*2.4,v=(i+.4)/272,r=sqrt(1-v*v)
     oval(tone60(hair,.85+.06*(i%6)),.501*r*cos(t),.29+.382*v,.514*r*sin(t)-.02,.085,.045,.079)
    }
   }else if(jp){
    // Keep his short hair and receded temples but ensure readable curls in
    // the compact match model too (the detailed head formerly had them alone).
    for(let i=0;i<36;i++){
     const t=i*2.39996,v=(i+.4)/36,r=sqrt(1-v*v),d=.09+.012*Math.sin(i*8);
     oval(tone60(hair,.87+.07*(i%6)),.492*r*cos(t),.32+.362*v,.50*r*sin(t)-.02,d,d*.70,d);
    }
   }
  },compact)
  if(!k&&!br)cast60(glasses,faceKey+'frames',({seam,oval,link})=>{
   for(const s of side){
    const rim=jp?'#28202b':'#17121f',w=jp?.207:.212,h=jp?.146:.116
    const pos=(x,y)=>[s*(.232+x*w),y*h-.022,.567-.124*(x+1)*.5]
    const edge=[[-.95,.8],[-.74,1],[.66,1],[1,.8],[.95,-.55],[.7,-.92],[-.61,-1],[-.9,-.67],[-.95,.8]]
    seam(rim,jp?.012:.014,...edge.map(q=>pos(...q)))
    seam(rim,jp?.014:.02,pos(-.93,.85),pos(-.35,1.04),pos(.68,1),pos(1,.81))
    seam(rim,.016,pos(.99,.77),[s*.51,.071,.287],[s*.542,.035,.065],[s*.526,-.032,-.054])
    link(gold,.02,[s*.49,.069,.315],[s*.52,.06,.226])
    oval(ivory,...pos(.92,.81),.026)
   }
   seam(ink,.017,[-.048,.03,.561],[0,.05,.578],[.048,.03,.561])
  },compact)
  if(jp){
   glasses.rotation.z=-.025
   for(const s of side){
    const lens=(u,v)=>{
     const d=2*u-1
     return [s*(.225+.20*d),.39+.117*v+.018*d,.571-.07*d-.038*d*d]
    }
    patch(head,key+'spec'+s,24,6,(u,v)=>{
     const [x,y,z]=lens(u,(v*2-1)*sqrt(1-(2*u-1)**4))
     const refl=(u+.14*v)*10
     return [x,y,z,refl>5&&refl<6.5?'#ffdf63':refl>7&&refl<7.45?'#fff9a1':refl<3?'#6f4312':'#bf8016',.5+.65*v]
    })
    cast60(glasses,key+'sun'+s,({seam,oval})=>{
     const pts=Array.from({length:25},(_,i)=>{
      const t=i*PI/12,d=Math.sign(cos(t))*sqrt(abs(cos(t)))
      return lens(.5+d*.5,sin(t))
     })
     seam('#efbe52',.015,...pts)
     seam(gold,.018,lens(1,.22),[s*.524,.37,.225],[s*.539,.071,.01])
     oval('#fff0b2',s*.448,.405,.439,.034)
     if(s>0)seam(gold,.018,lens(0,.3),[0,.442,.604],[-.025,.426,.605])
    },compact)
   }
   glasses.rotation.z=0
  }
  if(k||br){
   const cap=group(head,0,.013,-.035),capColor=br?'#33333b':evo?'#e1f4ff':skin===1?'#2b1e2e':skin===6?'#746968':'#fafafc',sew=br?(evo?'#e7a842':'#565762'):evo?'#5ac6ff':'#b6bdda'
   cap.rotation.z=br?-.05:-.045;cap.rotation.x=br?-.23:-.116;if(br){cap.scale.set(1.007,1.06,1.045);cap.position.y+=.022;}
   layer(cap,'cap',({sculpt,oval,seam,link})=>{
    sculpt(capColor,[[.135,.546,.567],[.178,.563,.589],[.23,.57,.595],[.389,.57,.578],[.54,.492,.524],[.664,.317,.35],[.716,.016,.015]])
    oval(capColor,0,.711,0,.105,.052,.09)
    for(let i=0;i<6;i++){
     const a=PI/6+i*PI/3
     seam(sew,.005,...[[.218,.566,.593],[.391,.567,.578],[.539,.493,.525],[.665,.318,.353],[.71,.038,.045]].map(([y,w,d])=>[w*sin(a),y,d*cos(a)]))
     oval('#808caa',.482*sin(a),.55,.514*cos(a),.022)
    }
    const c=evo?'#703eff':'#293b73'
    if(br){
     // The original reference's off-centre white lettering becomes a simple mark.
     for(let j=0;j<2;j++)seam('#f4f2ef',.030,[-.235+j*.135,.35,.603],[-.215+j*.135,.46,.572],[-.165+j*.135,.49,.55]);
     }else for(const s of side){
     link(c,.039,[0,.435,.584],[s*.09,.316,.6])
     link(s<0?'#ff5332':c,.029,[s*.054,.363,.605],[s*.018,.318,.609])
    }
   })
   function bill(u,v){
    const f=2*u-1,r=sqrt(Math.max(0,1-f*f))
    return [f*.545,.235-(br?.13:.069)*f*f-(br?.09:.04)*v,.135+r*(.306+.469*v)]
   }
   patch(cap,variant+'bill',40,6,(u,v)=>[...bill(u,v),capColor])
   patch(cap,variant+'lower',40,5,(u,v)=>{const [x,y,z]=bill(u,v);return [x,y-.026,z,skin===1?'#8e1b21':sew]})
   layer(cap,'hem',({seam})=>{for(const v of [1,.939])seam(v===1?capColor:sew,v===1?.018:.004,...Array.from({length:19},(_,i)=>bill(i/18,v)))})
  }
  // Jacquetas, calçados e acessórios são montados diretamente nas articulações.
  const black='#181926',navy='#2b3044',dark=tone60(fabric,.46),edge=tone60(fabric,1.63)
  const sport=k&&[4,5].includes(skin)||lp&&skin===4
  const hood=k||jp&&skin===5||lp&&skin===4
  const coat=jp||k&&skin===1||silver
  const belt=k?'#af1c2a':black
  const longCoat=silver||jp&&[1,6,7,8].includes(skin)||k&&[1,6,7,8].includes(skin)
  layer(body,'suit',({sculpt,oval,seam,link})=>{
   sculpt(tone,[[1.53,.205,.184],[1.91,.175,.156],[2.04,.206,.186]])
   sculpt(black,[[.707,.194,.173],[.747,.309,.21],[.881,.34,.217],[1.24,.314,.226],[1.635,.398,.262],[1.69,.185,.199]])
   if(tee||nav){
    const cloth=nav?(evo?'#18336c':'#202e4e'):fabric
    sculpt(cloth,[[.765,.38,.245],[.802,.406,.263],[.91,.395,.266],[1.05,.391,.261],[1.29,.395,.275],[1.499,.431,.283],[1.598,.435,.254],[1.68,.327,.195],[1.713,.168,.168]],.019,13)
    sculpt(edge,[[.767,.385,.25],[.792,.409,.267],[nav?.875:.803,.409,.27]])
    if(tee){
     sculpt('#131420',[[1.637,.235,.202],[1.69,.244,.217],[1.734,.172,.178]])
     if(br){
      for(const s of side){
       seam('#3c3e46',.012,[s*.194,1.689,.14],[s*.31,1.637,.19],[s*.40,1.505,.20]);
       seam(accent,.015,[s*.378,.87,.09],[s*.345,.882,.159],[s*.289,.885,.20]);
       for(let j=0;j<3;j++)link('#41434b',.022,[s*.312,1.02+j*.085,.18],[s*.367,1.08+j*.085,.095]);
      }
      // Original lightning emblem cut into the same shirt patch.
      
      if(evo)for(const s of side)seam(accent,.022,[s*.19,1.69,.15],[s*.35,1.60,.218],[s*.40,1.49,.21]);
      return;
     }
     for(const s of side){
      seam(gold,.015,[s*.166,1.766,.079],[s*.198,1.656,.195],[s*.117,1.445,.312],[0,1.342,.319])
      seam('#ffd978',.009,[s*.156,1.734,.135],[s*.141,1.591,.253],[0,1.479,.317])
      for(let j=0;j<4;j++)link('#663a92',.035,[s*.054,1.102-j*.037,-.28],[s*.266,1.282-j*.058,-.216])
     }
     oval(gold,0,1.31,.326,.134,.166,.042);oval('#8442df',0,1.31,.353,.085,.117,.021)
     for(let j=0;j<3;j++)link(j===1?'#d890ff':'#9554cd',.033,[.237+.04*j,1.377,.245-.017*j],[.183+.04*j,1.48,.256-.015*j])
     for(let j=0;j<2;j++)seam('#b473ec',.013,[.378,.851+.05*j,.076],[.345,.872+.05*j,.154],[.289,.875+.05*j,.201])
    }else{
     oval(dark,0,1.512,-.297,.911,.62,.543)
     for(const s of side){
      seam('#31425d',.117,[s*.095,1.58,-.425],[s*.34,1.678,-.2],[s*.308,1.65,.133],[s*.12,1.521,.26])
      seam('#b3cadd',.011,[s*.172,1.559,.291],[s*.17,1.313,.277],[s*.196,1.243,.251])
      oval(ivory,s*.196,1.243,.251,.027,.068,.024)
      seam(edge,.038,[s*.115,1.142,.27],[s*.22,1.031,.25],[s*.284,.917,.19])
      seam('#566d8d',.013,[s*.077,1.443,-.566],[s*.187,1.488,-.55],[s*.266,1.527,-.514])
     }
     seam('#92a3bd',.013,[0,.813,.272],[0,1.12,.283],[0,1.391,.285],[0,1.563,.256])
     oval(gold,0,1.502,.296,.042,.072,.023)
     for(let i=0;i<4;i++)oval(['#61edff','#d7a048','#ff672e','#a2edcd'][i],.243+.048*sin(i*PI/2),1.432+.047*cos(i*PI/2),.238-.027*sin(i*PI/2),.047)
    }
    if(evo)for(const s of side)for(let j=0;j<3;j++)oval(j===0?band:accent,s*.217,1.23-.123*j,.245,.355,.174,.125,s*.56)
    return
   }
   sculpt(fabric,[[.905,.321,.226],[.95,.347,.24],[1.08,.327,.239],[1.24,.334,.24],[1.48,.401,.26],[1.57,.431,.243],[1.644,.345,.212],[1.68,.192,.181]],.022)
   if(hood)oval(edge,0,1.586,-.194,.883,.483,.517)
   sculpt(hood?edge:dark,[[1.531,.359,.242,-.067],[1.64,.364,.267,-.049],[1.704,.281,.228,-.049],[1.67,.182,.18]],.025)
   oval(black,0,1.47,.196,.337,.468,.139)
   sculpt(belt,[[.848,.333,.231],[.88,.353,.249],[.972,.339,.253],[.98,.308,.232]])
   oval(band,0,.922,.248,.167,.096,.031);oval(black,0,.922,.26,.105,.05,.029)
   for(const s of side){
    if(!sport){
     const width=coat?.188:.137
     const points=[[s*.3,1.728,-.119],[s*.293,1.66,.152],[s*width,1.491,.245],[s*.031,1.198,.265],[s*.022,1.014,.264]]
     seam(dark,.051,...points);seam(trim,.017,...points.map(([x,y,z])=>[x-.022*s,y,z+.051]))
     if(hood){
      seam('#dad4ca',.009,[s*.229,1.59,.232],[s*.204,1.445,.267],[s*.215,1.328,.237])
      oval(gold,s*.215,1.328,.239,.022,.061,.023)
     }
     if(!k||skin){
      seam(gold,.014,[s*.168,1.78,.1],[s*.178,1.651,.215],[s*.091,1.476,.304],[0,1.384,.312])
      for(let j=0;j<7;j++)oval('#ffe692',s*(.164-.024*j),1.611-j*.036,.25+.076*sin(.27*j),.019)
     }
    }
    for(let i=0;i<3;i++){
     link(i===0?trim:edge,.022,[s*.14,1.146-i*.045,.245],[s*.287,1.22-i*.043,.144])
     link(i===0?accent:edge,.026,[s*.025,1.253+i*.069,-.26],[s*.33,1.43+i*.071,-.146])
    }
    if(k){
     seam(trim,.034,[s*.323,.967,.069],[s*.195,.934,.208],[0,.929,.258])
     if(s===1)for(let i=0;i<2;i++)seam(i?'#ffbd29':belt,i?.031:.054,[.239,.949,.205],[.391,.766,.189],[.487,.603,.031],[.611,.523,-.088])
    }
    if(lp){
     seam(trim,.031,[s*.294,1.067,.113],[s*.367,.884,.181],[s*.426,.653,.1])
     link(gold,.027,[s*.365,.866,.187],[s*.404,.876,.166])
    }
    if(evo||lp&&skin===5||k&&skin===6){
     for(let j=0;j<3;j++)oval(j===0?band:edge,s*.205,1.46-.125*j,.193,.349,.144,.166,s*.46)
    }
   }
   if(!k&&!sport){
    oval(gold,0,1.363,.314,.113,.145,.042);oval(accent,0,1.358,.336,.062,.087,.023)
   }else seam(gold,.009,[0,1.686,.193],[0,1.48,.273],[0,1.21,.254])
   if(lp)for(let j=0;j<3;j++)link(gold,.023,[.23+.038*j,1.473,.252-j*.013],[.205+.058*j,1.538+(j%2)*.053,.242-j*.013])
  })
  if(br){
   const q=geometries.britoBoltNative921??=(()=>{const v=new T.Shape();v.moveTo(-.12,.19);v.lineTo(.055,.19);v.lineTo(-.025,.03);v.lineTo(.145,.06);v.lineTo(-.086,-.22);v.lineTo(-.018,-.06);v.lineTo(-.158,-.09);v.closePath();return new T.ExtrudeGeometry(v,{depth:.009,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:2,steps:1});})();
   const bolt=new T.Mesh(q,materials.britoBoltNative921??=new T.MeshStandardMaterial({color:'#f1eee4',roughness:.7}));bolt.position.set(0,1.367,.292);body.add(bolt);
   if(evo)layer(body,'britoTurboPack',({oval,link,seam})=>{oval('#343a43',0,1.35,-.29,.53,.61,.27);for(const s of side){link('#c6cdd6',.14,[s*.17,1.42,-.32],[s*.39,1.87,-.36]);link(accent,.075,[s*.19,1.45,-.39],[s*.39,1.85,-.40]);}});
  }
  if(longCoat||evo&&!br)for(const s of side){
   patch(body,variant+'tail'+s,16,13,(u,v)=>{
    const t=.89+u*2.25
    return [s*(.347+.167*v)*sin(t),1.47-v*(.98+.16*u-.11*cos(u*5)),(.25+.276*v)*cos(t)-.108*v-.025*sin(28*u),u<.08||v>.93?accent:fabric,.88+.14*cos(u*25)]
   })
  }
  for(const s of side){
   const leg=group(a,s*.19,.86,0),boot=group(leg,0,-.39,-.01)
   legs.push(leg);knees.push(boot)
   layer(leg,'leg'+s,({sculpt,seam,oval})=>{
    sculpt(k&&skin===4?'#ebedf9':black,[[-.5,.129,.144],[-.331,.168,.178],[-.2,.173,.19],[-.09,.182,.191],[.059,.153,.146],[.078,.04,.04]],.04)
    seam(accent,.018,[s*.155,-.021,.068],[s*.169,-.19,.077],[s*.136,-.421,.058])
    if(tee||nav){
     oval(br?'#30333b':tee?'#333143':'#263454',s*.143,-.247,-.009,.158,.32,.341)
     seam(br?accent:tee?'#9554cd':'#5b7493',.024,[s*.185,-.193,.149],[s*.224,-.217,.006],[s*.203,-.183,-.129])
     return
    }
    oval(navy,0,-.339,.133,.226,.203,.104)
    if(lp||evo)oval(trim,.011,-.33,.18,.177,.052,.029,s*.27)
   })
   layer(boot,'boot'+s,({sculpt,oval,seam,link})=>{
    sculpt(dark,[[-.36,.163,.179],[-.214,.154,.169],[-.162,.165,.172],[-.044,.159,.15],[.063,.136,.11]])
    sculpt(evo?band:'#dfe2ed',[[-.47,.158,.272,.072],[-.451,.197,.296,.084],[-.399,.202,.303,.084],[-.385,.192,.273,.083]])
    sculpt(nav?'#efeff9':fabric,[[-.396,.195,.292,.082],[-.34,.197,.278,.084],[-.27,.177,.231,.063],[-.205,.156,.171,.012]])
    oval(accent,0,-.178,0,.35,.067,.365);oval(trim,0,-.367,.321,.301,.064,.099)
    for(let i=0;i<3;i++)link(i?ivory:gold,.021,[-.089,-.211-.04*i,.195+.068*i],[.089,-.211-.04*i,.195+.068*i])
    seam(trim,.024,[s*.16,-.227,.079],[s*.195,-.29,.092],[s*.194,-.328,-.124])
   })
  }
  for(const s of side){
   const arm=group(body,s*.417,1.511,-.036)
   const fore=group(arm,s*.121,-.323,.009)
   arms.push(arm);elbows.push(fore)
   layer(arm,'sleeve'+s,({link,oval,seam,sculpt})=>{
    if(tee){
     sculpt(fabric,[[-.326,.194,.199,0,s*.12],[-.297,.21,.217,0,s*.113],[-.125,.205,.201,0,s*.061],[.036,.19,.191,0,s*.025],[.102,.148,.167,0,-s*.004],[.146,.055,.074,0,-s*.084]])
     oval(br?'#41424b':'#795391',s*.118,-.293,0,.416,.019,.429);if(br&&evo)oval(band,s*.04,-.026,0,.41,.19,.42);return
    }
    link(sport?tone:fabric,.337,[0,.012,0],[s*.122,-.346,.021])
    oval(fabric,s*.028,.018,0,.355,.319,.394)
    if(!sport&&!nav)for(let i=0;i<2;i++)oval(i?dark:trim,s*(.039+.032*i),-.048-.062*i,0,.347,.081,.38,s*.318)
    if(evo||skin===5||skin===6)for(let i=0;i<3;i++){
     oval(i===1?band:accent,s*(.065+i*.042),.113-.073*i,0,.405,.104,.421,s*.35)
    }
   })
   layer(fore,'wrist'+s,({oval,seam,link,sculpt})=>{
    sculpt(sport||tee?tone:fabric,[[-.32,.112,.125],[-.165,.156,.166],[-.079,.165,.172],[.026,.132,.141],[.074,.071,.068]],.026)
    for(let i=0;i<3;i++)oval(i===1?(br?accent:tee?band:accent):dark,0,-.245+.05*i,0,br?.39:.305,.078,br?.39:.307)
    if(s<0){oval(band,-.157,-.223,.019,.061,.157,.147);oval(black,-.177,-.222,.019,.048,.118,.11)}
    const palm=k||jp||br?tone:'#242337'
    oval(palm,0,-.384,.011,.238,.254,.261)
    for(let i=0;i<4;i++){
     const z=.104-.063*i,y=-.421+.029*(i-1.3)**2
     oval(palm,-s*.014,y,z,.223,.143,.079)
     oval(tone,-s*.077,y-.029,z,.105,.105,.064)
     if(jp&&i===2)oval(gold,-s*.019,y-.037,z,.207,.079,.064)
    }
    link(tone,.092,[-s*.065,-.34,.098],[-s*.116,-.403,.056])
   })
   arm.rotation.z=s*.124;fore.rotation.x=s===1?-.98:-.42
  }
  // Accessories unique to the existing skin catalogue.
  if(skin&&skin!==9){
   layer(body,'vestments',({seam,oval,link,sculpt,cloth})=>{
    for(const s of side){
     if(k&&skin===1)link(black,.122,[s*.38,.644,-.268],[-s*.719,1.963,-.322])
     if(jp&&skin===1)for(let i=0;i<4;i++)oval(i%2?trim:dark,s*(.487+.112*i),1.398-.025*i,-.266,.162,.876,.094,-s*(.3+i*.243))
     if(skin===4&&jp){oval(ink,s*.571,2.241,0,.202,.391,.379);oval(trim,s*.643,2.24,.021,.097,.248,.234)}
     if(skin===5&&jp)for(let i=0;i<3;i++)oval(['#ffff54','#ff3988','#47cbed'][i],s*.33,1.231+i*.095,.185,.084,.13,.044)
     if(skin===6)for(let i=0;i<3;i++)oval(i%2?edge:gold,s*(.31+.082*i),1.605+.081*i,-.236,.15,.422,.29,-s*.42)
     if(skin===7||evo)cloth(fabric,band,s,1.534,0)
     if(skin===8)for(let i=0;i<3;i++)seam(i===1?ivory:trim,.037,[s*.268,1.561,-.243],[s*(.828+.091*i),1.862,-.248],[s*.76,1.008,-.224])
     if(lp&&skin===1)for(let i=0;i<2;i++)link(ivory,.043,[s*.268,1.598,-.218],[s*.154,1.254,-.236])
    }
    if(skin===6&&k)for(let i=0;i<16;i++)oval('#673329',.291*cos(i*PI/8),1.574-.153*sin(i*PI/8),.315*sin(i*PI/8),.119)
   })
   if(jp&&skin===7)layer(head,'hat',({sculpt})=>{
    sculpt(ink,[[.49,.695,.661],[.524,.699,.667],[.577,.567,.553],[.805,.481,.515],[.821,0,0]])
    sculpt(trim,[[.562,.555,.575],[.64,.549,.56]])
   })
  }
  const gun=group(body,.6,.86,.38)
  const glow=group(elbows[1],0,-.467,.026)
  const energy=shape(glow,'gem',accent,0,0,0,.19,.19,.19,true)
  const sparks=[]
  for(let j=0;j<4;j++){
   const orb=shape(glow,lp?'cone':'gem',k?['#61eaff','#f8bd68','#ff5726','#9cffd3'][j]:j%2?accent:band,0,0,0,.072,.156,.07,true)
   sparks.push(orb)
  }
  function animate(t,p){
   const stride=p?.walk?sin(o.pose?.stride??t*8):0
   const hit=p?sin(PI*Math.min(1,(p.casting||0)/.48)):Math.max(0,-gun.rotation.x)
   for(const [i,q] of arms.entries()){
    const s=side[i]
    q.rotation.x=.047*sin(t*2+id)*s-.37*stride*s-(i?.22:.046)-(i?1.16:.31)*hit
    q.rotation.z=s*(.146+.042*sin(t*2.13+i)+.128*hit)
    elbows[i].rotation.x=(i?-.936:-.36)+.061*cos(t*2.41)+hit*(i?.61:-.174)
   }
   eyes.scale.y=1-.94*pow(Math.max(0,sin(t*1.821+id)),196)
   glow.rotation.y=t*1.6
   glow.scale.setScalar(1+.075*sin(t*5)+.7*hit)
   sparks.forEach((m,i)=>{const v=i*PI/2+t*2;m.position.set(.204*cos(v),.076*sin(t*4+i)-.027,.192*sin(v));m.rotation.z=v})
   if(!p)energy.scale.setScalar(.185+.022*cos(t*7))
  }
  const o={a,body,head,legs,arms,knees,elbows,gun,energy,trio702:animate}
  if(br){
   // The portrait's two armored energy gauntlets, with solid angular white plates and cyan channels.
   for(const [i,fore] of elbows.entries()){
    const g=group(fore,0,-.218,.0),metal=evo?'#d9b45e':'#dce7ef';
    const cuff=shape(g,'cyl','#17303a',0,0,0,.45,.26,.45);cuff.rotation.y=.2;
    for(let j=0;j<4;j++){const b=j*PI/2+PI/4;
     const plate=shape(g,'box',metal,Math.cos(b)*.195,0,Math.sin(b)*.195,.16,.24,.20);plate.rotation.y=-b;
     const inset=shape(g,'box',accent,Math.cos(b)*.237,.012,Math.sin(b)*.237,.075,.14,.095,true);inset.rotation.y=-b;
    }
    const core=shape(g,'gem',accent,0,-.035,.255,.16,.16,.075,true);
    const trim=shape(g,'gem','#faffff',0,-.035,.297,.063,.063,.035,true);
   }
   head.scale.set(.88,.92,.91);head.position.y=2.30;
   body.scale.set(1.04,1.01,1.03);
   glow.position.set(.025,-.46,.115);glow.scale.setScalar(.75);
   o.britoRig=true;o.detailMotion800=(t,p={})=>{animate(t,p);glow.scale.setScalar(.76+.12*sin(t*9)+(p.casting||0)*.6);};o.animate701=t=>o.detailMotion800(t,{preview800:true});
  }
  return o
 }
 return rig
})()

// A tampa gira na rosca e o dosador é articulado independentemente do pote.
function proteinRig702(parent,skin,low){
 const a=group(parent),body=group(a),head=group(body,0,1.48,0),legs=[],arms=[],gun=group(body,.89,.89,.29),lid=group(head),meters=[]
 const [mint,deep,white]=[['#5effb0','#192247','#fffbe9'],['#ff6088','#3a1141','#ffe4bf'],['#ffc858','#281435','#ffedd1'],['#4fe6ff','#083053','#8bcacd'],['#ff56d6','#251644','#a8a2fb'],['#eb4555','#241631','#ffe6c0']][skin]||['#5effb0','#192247','#fffbe9']
 const ink='#120d27',rim='#303655',key='pote702/'+skin+'/'+low
 cast60(head,key,({oval,sculpt,seam,link})=>{
  sculpt(white,[[-.99,0,0],[-.98,.59,.55],[-.88,.72,.65],[.42,.72,.65],[.56,.69,.62],[.67,.57,.54],[.69,.57,.54],[.7,0,0]])
  sculpt(deep,[[-.83,.724,.654],[-.31,.726,.655],[-.26,.722,.654]])
  for(const y of [-.82,-.31])sculpt(mint,[[y,.735,.664],[y+.05,.735,.664]])
  for(const s of [-1,1]){
   oval(ink,s*.263,.16,.599,.284,.36,.077,0,0,s*.35)
   oval(white,s*.263,.154,.622,.236,.306,.07,0,0,s*.35)
   oval(deep,s*.245,.164,.65,.147,.223,.063)
   oval(mint,s*.245,.131,.676,.101,.103,.029)
   oval('#ffffff',s*.215,.22,.683,.052)
   link(ink,.084,[s*.124,.325,.657],[s*.43,.445,.526])
   oval(skin===2?mint:'#ff9388',s*.462,-.013,.503,.14,.049,.026,0,0,s*.56)
   for(let i=0;i<3;i++)link(mint,.035,[s*(.36+.075*i),-.66,.58-i*.058],[s*(.45+.075*i),-.43,.54-i*.076])
  }
  seam(ink,.024,[-.159,-.056,.635],[-.08,-.098,.66],[.04,-.1,.669],[.129,-.051,.65],[.164,-.015,.64])
  seam(white,.04,[-.11,-.72,.664],[-.11,-.44,.664],[.06,-.44,.664],[.13,-.525,.666],[.06,-.595,.666],[-.104,-.593,.664])
 },low)
 cast60(lid,key+'lid',({oval,sculpt,link})=>{
  sculpt(deep,[[.626,.708,.673],[.93,.708,.673],[.97,.652,.62],[.97,0,0]])
  sculpt(mint,[[.61,.713,.68],[.692,.713,.68]])
  const n=low?18:32
  for(let i=0;i<n;i++){const t=i*2*Math.PI/n;oval(i%4===0?mint:rim,.7*Math.sin(t),.815,.663*Math.cos(t),.056,.212,.056)}
 },low)
 const gold='#ffcf56',ivory='#fff1ce',pool='#40f5fc'
 if(skin)cast60(lid,key+'theme',({oval,sculpt,seam,link})=>{
  const ring=(c,y,r,h)=>sculpt(c,[[y,r,r],[y+h,r,r]])
  if(skin===1){
   // Calda, chantili e frutas.
   ring('#ff4780',.84,.73,.097)
   for(let i=-2;i<=2;i++)oval(mint,i*.241,.814,.715-i*i*.044,.164,.17+(i+2)%3*.099,.076)
   for(let j=0;j<4;j++)oval(ivory,.014*j,1+j*.097,0,.948-j*.194,.263,.89-j*.19)
   for(const s of [-1,1]){
    oval('#dd1246',.281*s,1.165,.238,.317,.34,.31)
    oval('#7ae881',.35*s,1.328,.23,.285,.128,.112,s*.48)
    for(let j=-1;j<=1;j++)oval(gold,.281*s+j*.066,1.161+.052*(j===0),.39,.028,.052,.035)
   }
  }else if(skin===2){
   ring(gold,.82,.737,.125)
   for(let i=0;i<9;i++){
    const a=i*Math.PI*2/9,x=.628*Math.sin(a),z=.628*Math.cos(a)
    link(gold,.154,[x*.84,.9,z*.84],[x*1.12,1.241,z*1.12])
    oval(i%3?'#fff8b1':'#e92848',x*1.12,1.263,z*1.12,.194)
   }
   oval('#a3193f',0,1.015,0,1.095,.409,1.095)
   for(const s of [-1,1])for(let i=0;i<4;i++)oval(ivory,s*(.28+i*.119),-.228+.076*i,.64-.061*i,.228,.197,.17)
  }else if(skin===3){
   // Capacete de mergulho, rebites de latão e tubos laterais.
   oval('#126596',0,.955,0,1.237,.701,1.22)
   ring('#f39d46',.721,.738,.153)
   for(const s of [-1,1]){
    oval('#ef9739',.697*s,.228,0,.279,.651,.655)
    oval(deep,.787*s,.219,0,.202,.431,.456)
    for(let j=0;j<4;j++)oval(pool,.817*s,.114+.077*j,.118,.11,.033,.19)
    seam('#f9b342',.043,[.58*s,-.206,.419],[.668*s,.18,.246],[.56*s,.494,.412],[.12*s,.52,.65])
    seam(deep,.093,[.72*s,.01,.083],[.907*s,-.037,.314],[.737*s,-.317,.487],[.39*s,-.452,.571])
   }
   oval(gold,0,.98,.57,.469,.465,.181);oval(pool,0,.985,.65,.322,.318,.094)
  }else if(skin===4){
   oval('#191633',0,.917,0,1.46,.437,1.36)
   seam('#58368d',.107,[-.78,.57,0],[-.699,1.061,0],[0,1.195,0],[.699,1.061,0],[.78,.57,0])
   for(const s of [-1,1]){
    const x=s*.732
    oval(ink,x,.21,0,.366,.855,.65)
    oval(mint,x*1.13,.21,0,.254,.69,.569)
    oval('#8a5bff',x*1.225,.21,0,.189,.48,.409)
   }
   for(let j=-5;j<=5;j++)oval(j%2?pool:mint,.113*j,.814,.691-.012*j*j,.069,.13+.183*Math.abs(Math.cos(j*2)),.049)
   seam(ink,.038,[-.87,.163,.075],[-.816,-.064,.43],[-.348,-.104,.611])
   oval(mint,-.296,-.109,.62,.188,.114,.142)
  }else{
   // O samurai carrega o crescente do clã.
   sculpt(deep,[[.536,.914,.816],[.708,.783,.754],[1.036,.603,.629],[1.21,.25,.282],[1.231,0,0]])
   ring(gold,.539,.908,.054)
   for(const s of [-1,1]){
    seam(gold,.064,[0,.627,.806],[.336*s,.832,.746],[.546*s,1.107,.631],[.626*s,1.414,.518])
    for(let i=0;i<4;i++)oval(i%2?'#8d182c':deep,s*(.698+.076*i),.503-i*.18,-.106,.483,.347,.894,-s*.39)
   }
   oval(gold,0,.783,.789,.324,.364,.105)
   oval('#e32338',0,.783,.849,.226,.26,.053)
  }
 },low)
 if(skin)cast60(head,key+'label',({oval,link,seam})=>{
   for(const s of [-1,1]){
    if(skin===1)oval('#fd628d',s*.46,-.547,.527,.238,.193,.092,s*.49)
    if(skin===2)for(let j=0;j<3;j++)oval(gold,s*(.408+.086*j),-.659+.11*j,.578-.072*j,.116,.203,.091,-s*.34)
    if(skin===3)oval(pool,s*.464,-.538,.527,.207,.201,.14)
    if(skin===4)for(let j=0;j<4;j++)oval(j%2?mint:pool,s*(.345+.072*j),-.568,.6-j*.052,.053,.117+.16*(j%2),.07)
    if(skin===5)seam(gold,.026,[.274*s,-.349,.619],[.589*s,-.671,.41],[.68*s,-.244,.191])
   }
 },low)
 for(const s of [-1,1]){
  const foot=group(a,.33*s,.56,0),arm=group(body,.704*s,1.18,0)
  legs.push(foot);arms.push(arm)
  cast60(foot,key+'feet',({oval})=>{
   oval(deep,0,-.197,0,.285,.48,.295);oval(mint,0,-.349,.06,.472,.266,.548)
   oval(white,0,-.463,.082,.48,.11,.556);oval(deep,0,-.336,.289,.401,.198,.268)
  },low)
  cast60(arm,key+'arm'+s,({oval,link})=>{
   link(deep,.266,[0,0,0],[s*.197,-.34,.176])
   oval(mint,s*.13,-.134,.06,.344,.179,.34,s*.47)
   oval(deep,s*.197,-.35,.221,.429,.409,.443)
   for(let i=0;i<3;i++)oval(white,s*(.113+i*.088),-.334,.391,.11,.174,.13)
  },low)
  meters.push(shape(head,'gem',mint,s*.213,-.567,.64,.102,.16,.062,true))
 }
 cast60(gun,key+'scoop',({link,oval,sculpt})=>{
  link(mint,.11,[0,-.24,.061],[.29,.638,.081])
  sculpt(mint,[[.5,0,0,.08,.29],[.52,.193,.193,.08,.29],[.791,.25,.25,.08,.29],[.807,.25,.25,.08,.29]])
  oval(white,.29,.798,.08,.488,.25,.488)
  if(skin===1){for(let i=0;i<3;i++)oval(i%2?ivory:mint,.29,.859+i*.105,.081,.46-i*.128,.207,.445-i*.128)}
  if(skin===2){oval(gold,.287,.926,.08,.454,.43,.46);oval('#e92758',.29,.91,.29,.222,.251,.092)}
  if(skin===3)for(let j=-1;j<=1;j++)link(pool,.074,[.29+j*.135,.802,.08],[.29+j*.253,1.234-.135*Math.abs(j),.08])
  if(skin===4){oval(deep,.29,.894,.08,.643,.624,.654);oval(mint,.29,.893,.08,.66,.198,.668);oval(pool,.29,1.037,.08,.61,.054,.616)}
  if(skin===5){link(ivory,.131,[.29,.8,.081],[.724,1.696,.077]);link(gold,.066,[.241,.826,.142],[.657,1.659,.137]);link(gold,.106,[.018,.893,.09],[.583,.652,.095])}
  sculpt(deep,[[.69,.242,.242,.08,.29],[.738,.25,.25,.08,.29]])
 },low)
 function animate(t,p){
  const cast=p?Math.sin(Math.min(1,(p.casting||0)/.48)*Math.PI):0
  const burst=p?Math.min(1,(p.burst||0)/.42):0
  lid.rotation.y=.097*Math.sin(t*2)+burst*6.28;lid.position.y=.47*Math.sin(burst*3.14)
  gun.rotation.x=1.44*cast+.078*Math.sin(3*t)
  meters.forEach((q,i)=>q.scale.setScalar((p&&p.doseUntil702>t&&p.doses702>i)?.227:.091))
 }
 return {a,body,head,arms,legs,gun,trio702:animate}
}
