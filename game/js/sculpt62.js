'use strict'
// Per-character body measurements, in hundredths of the full standing height.
// Neck, hip, shoulder half-width, body depth radius, lateral centre offset.
const anatomy62=[
 [26,53,14,12,1],[30,55,16,12],[32,55,13,11],[25,56,13,12,2],[28,60,15,12,4],[24,54,13,11],
 [0,78,12,11],[16,49,11,8],[16,49,12,8],[0,81,23,5,-1],[32,71,16,18],[16,49,11,8],
 [41,61,14,12],[33,61,13,11],[35,59,13,12],[31,57,13,11],[30,56,15,14],[0,70,17,14],
 [0,69,13,11],[34,56,6,6],[18,48,18,14,3],[19,48,13,9],[0,52,20,19],[39,78,21,20],
 [36,65,20,21],[18,57,11,8],[0,56,24,27],[19,47,13,10],[19,49,14,10],[17,48,13,9],
 [18,45,11,8],[15,47,17,13],[16,49,17,12],[17,46,12,9],[19,50,16,14],[17,47,12,9],
 [20,46,11,8],[16,44,11,8],[16,49,14,10],[18,49,13,10],[18,49,12,9],[16,49,18,14],
 [15,45,12,9],[17,47,13,10],[17,46,11,8],[16,47,13,9],[19,45,10,8],[16,48,19,15],
 [20,49,14,11],[15,46,12,9],[18,46,11,8],[16,46,12,9],[16,48,14,11],[16,47,13,10]
]
const atelier62=(()=>{
 const models=new Map(),surface=[],maps=[],terrain=[],ready=[]
 function preload(src){
  const im=new Image();im.src='data:image/webp;base64,'+src
  ready.push(im.decode());return im
 }
 for(const d of scans62)maps.push(preload(d[2]))
 for(const floor of floors62)terrain.push(preload(floor))
 const ease=(a,b,v)=>{const x=Math.max(0,Math.min(1,(v-a)/(b-a)));return x*x*(3-2*x)}
 // Loft independently weighted anatomical sections. Texture seams are on the sides.
 function tailor(id,small,scan,height,skin){
  const [W,source]=scan,mask=atob(source),N=small?12:32
  const [neck,hip,shoulder,depth]=anatomy62[id].map(v=>v/100)
  const loom=loom65(id,skin,small,height,W/144)
  const jone=id===7&&!skin,broad=[20,28,31,32,33,34,41,47,48,53].includes(id),female=[25,30,36,44,46,50].includes(id)
  const cap=(a,x,b)=>Math.min(b,Math.max(a,x)),curve=(t,a,b)=>Math.exp(-(((t-a)/b)**2))
  const rows=Array.from({length:144},(_,y)=>{
   let l=0,r=W-1
   while(l<r&&!mask.charCodeAt(y*W+l))l++
   while(r>l&&!mask.charCodeAt(y*W+r))r--
   return [(l+.5-W/2)/144,(r+.5-W/2)/144]
  })
  const span=t=>rows[cap(0,t*144|0,143)]
  const center=span(neck*.53).reduce((a,b)=>a+b)*.5
  const mid=cap(-.04,center,.04)
  const ext=(s,t)=>Math.abs(span(t)[s>0?1:0]-mid)
  const loft=loom.dress
  const rings=n=>small?Math.ceil(n*.44):n
  // Volumes are specified relative to standing height. Head width and depth,
  // chest width and depth, arm spread, hand height, boot spread, head start.
  const specs={
   0:[12,14,12,11,20,70,14,6],1:[16,14,14,13,23,66,15,8],
   2:[11,12,12,11,18,68,12,14],3:[12,15,14,13,19,66,16,4],
   4:[13,14,15,14,18,59,12,15],5:[10,12,12,11,16,63,11,5],
   6:[0,0,11,11,20,69,12,0],9:[0,0,22,9,28,68,12,0],
   10:[15,17,19,18,23,72,11,3],12:[17,15,14,13,21,72,13,6],
   13:[15,13,13,12,20,71,12,12],14:[16,16,12,12,19,70,12,4],
   15:[17,14,12,11,19,70,12,10],16:[20,16,14,13,21,69,13,3],
   17:[0,0,16,14,21,70,11,8],18:[0,0,13,13,20,70,10,12],
   19:[9,10,6,7,14,65,11,10],22:[0,0,21,21,27,68,16,1],
   23:[22,20,19,19,27,8,13,10],24:[20,20,18,19,24,70,12,5],
   26:[0,0,26,26,31,70,14,5],31:[11,12,19,17,25,62,14,1],
   34:[12,14,16,14,21,62,14,1],41:[10,12,18,16,24,64,15,2],
   47:[11,13,19,17,26,63,15,2],52:[12,13,13,13,19,60,14,1]
  }
  if(id===17||id===18){
   const dressed=skin>0,wey=id===17
   // Art bounds on each carton. The avatar's hands, costume and straw are
   // intentionally excluded from the front print.
   const faces=wey?{0:[.199,.69,.143,.028],1:[.195,.39,.136,0],4:[.203,.385,.135,0],5:[.20,.397,.137,0],6:[.207,.414,.144,0],7:[.196,.368,.128,0],8:[.199,.371,.127,0]}:
     {0:[.197,.704,.114,.024],1:[.19,.376,.105,.006],4:[.164,.37,.109,0],5:[.162,.395,.111,0],6:[.201,.407,.107,0],7:[.17,.346,.085,0],8:[.148,.368,.101,0]}
   const [top,low,print,offset]=faces[skin]||faces[0]
   const lid=wey?.158:.144,chin=dressed?.387:.70
   const w=dressed?.127:wey?.157:.138,d=dressed?.119:.134
   loft(lid,chin,rings(34),(t,f)=>{
    const b=.94+.06*Math.min(1,f*26,(1-f)*26)
    return [0,0,w*b,d*b,offset-mid,print,top+f*(low-top),0,.19]
   },0,0,1,'carton')
   if(dressed){
    loft(.341,.696,rings(36),(t,f)=>{
     const size=.118+.026*curve(f,.31,.24)+.01*f
     return [0,-.01,size,.114,0,size,t]
    },0,0,1,'chest')
    if([1,4,6,7,8].includes(skin))loom.cape(.127,.588,skin===4?.806:.91,wey&&skin===1)
   }
   for(let i=0;i<2;i++){
    const s=i*2-1
    loft(.381,.711,rings(37),(t,f)=>{
     const r=(dressed?.044:.031)*(1+.33*curve(f,.86,.13))*Math.sqrt(Math.min(1,f*10,(1-f)*10))
     const x=(dressed?.139:w-.003)+.067*blend65(f)
     return [s*x,-.03*curve(f,.45,.18)+(.093+s*.037)*blend65(f),r,r*1.23,s*Math.max(.1,ext(s,t)-r*.94),r]
    },2+i,8+i,.55,'arm')
    loft(.648,1,rings(38),(t,f)=>{
     const foot=ease(.67,.93,f),r=(.049+.009*foot-.018*curve(f,.5,.21))*Math.sqrt(Math.min(1,f*9,(1-f)*32))
     return [s*(.068+.043*f),.058*s*f+.066*foot,r,r*(1.12+foot*.69),s*Math.min(.123,Math.max(.065,ext(s,t)-r)),r]
    },4+i,6+i,.814,'leg')
   }
   function blend65(f){return ease(.05,.91,f)}

  }else if(specs[id]){
   const [hw,hd,bw,bd,spread,hand,stance,top]=specs[id].map(v=>v*.01)
   const angular=[1,9,13,15,17,18].includes(id),sphere=[22,26].includes(id)
   const shoulderY=neck?neck+.012:id===9?.39:id===6?.43:id===26?.32:.34
   const skinFit=1
   const dome=f=>Math.sqrt(Math.max(0,4*f*(1-f)))
   const bevel=f=>Math.sqrt(Math.min(1,f*23,(1-f)*23))
   if(neck){
    loft(top,neck+.018,rings(39),(t,f)=>{
     const square=angular&&id!==12
     const a=square?bevel(f):dome(f)**.84
     const muzzle=[0,2,3,5,10,34,52].includes(id)?curve(f,.69,.144)*(id===10?.098:.06):0
     return [0,.018,hw*a,hd*a,0,hw*a,t,muzzle,square?.28:1]
    },1,1,1,'skull')
    loft(neck-.06,neck+.066,rings(10),t=>[0,0,bw*.52,bd*.64],1,0,neck)
   }
   const start=neck?neck-.051:top,end=hip+.016
   loft(start,end,rings(48),(t,f)=>{
    let r=sphere?dome(f):angular?bevel(f):Math.sqrt(Math.min(1,f*5,(1-f)*7))*(.94+.15*curve(f,.38,.31))
    if(id===6)r=Math.min(1,t/.227,Math.sqrt((1-f)*6))
    if(id===19)r=.85+.36*curve(f,.86,.12)
    const shape=angular?.25:id===6?.68:1
    return [0,-.012,bw*r,bd*r*1.16,0,bw*r,t,0,shape]
   },0,0,1,'chest')
   for(let i=0;i<2;i++){
    const s=i?1:-1,wide=[1,22,31,41,47,52].includes(id)
    const reach=spread*skinFit,elbow=shoulderY+(hand-shoulderY)*.52
    const from=Math.min(shoulderY-.044,hand),to=Math.max(shoulderY-.044,hand)
    loft(from,to,rings(34),(t,u)=>{
     const f=id===23?1-u:u,glove=curve(f,.87,.13)
     const v=(wide?.064:id===19||id===6?.026:.043)*(1+.45*glove+.17*curve(f,.22,.14)-.12*curve(f,.48,.14))*Math.sqrt(Math.min(1,f*7,(1-f)*9))
     const x=s*((bw-.035)+(reach-bw+.035)*ease(0,.71,f))
     const sample=cap(.038,ext(s,t)-v*.88,Math.abs(x)+.04)
     return [x,-.046*curve(f,.47,.18)+(.112+s*.029)*ease(.42,.94,f),v,v*1.22,s*sample,v]
    },id===23?8+i:2+i,id===23?2+i:8+i,elbow,'arm')
    loft(hip-.046,1,rings(39),(t,f)=>{
     const boot=ease(.71,.98,f),taper=Math.sqrt(Math.min(1,f*7,(1-f)*50))
     const radius=(wide?.076:id===19?.033:.051)*(1.15-.38*f+.42*boot+.085*curve(f,.55,.1))*taper
     const x=s*stance*(.55+.45*ease(.02,.87,f))
     const z=s*.074*ease(.01,.83,f)+.032*curve(f,.5,.17)+.059*boot
     return [x,z,radius,radius*1.2+.041*boot*taper,s*cap(.035,ext(s,t)-radius*.93,stance+.018),radius,t,0,angular?.65:1]
    },4+i,6+i,hip+(1-hip)*.46,'leg')
    if([0,2,3,5,13,16,23].includes(id)){
     const size=id===2?.16:top+.033
     loft(0,size,rings(16),(t,f)=>{
      const r=(id===2?.031:id===13?.015:.039)*Math.sqrt(Math.min(1,f*4,(1-f)*6))
      const x=s*hw*(.85-.32*f)
      return [x,-.017-.036*(1-f),r,r*.91,x,r]
     },1)
    }
    if(id===3||id===10){
     loft(id===3?.108:.345,id===3?.61:.77,rings(31),(t,f)=>{
      const r=.098*dome(f),x=s*(.177+.066*f)
      return [x,-.148-.076*f,r,.035*dome(f),x,r]
     },0)
    }
   }
   if(id===4||id===5||loom.long)loom.cape(bw,hip-.12,.926,[4,5].includes(id))
   if(id===4){
    loft(0,.201,rings(27),(t,f)=>[0,-.04*(1-f),.123*f,.13*f],1)
    loft(.15,.213,rings(11),(t,f)=>[0,0,.196*dome(f),.2*dome(f)],1)
    loft(.02,.93,rings(43),(t,f)=>[-.238,.052,.014+.036*curve(f,.06,.065),.022,-.224,.017],0)
   }
   if(id===19)for(const s of [-1,0,1])loft(.039*Math.abs(s),.168,rings(19),(t,f)=>{
     const x=s*(.089-.052*f)+.011*Math.sin(6*f)
     return [x,.01+s*.028,.04*f,.048*f,x,.034*f]
   },1)
  }else{
  const bodyR=broad?.15:female?.097:.113
  loft(neck*.76,hip+.05,rings(43),(t,f)=>{
   const r=bodyR*(.86+.26*curve(f,.33,.23)+.12*curve(f,.85,.13)),taper=Math.sqrt(Math.min(1,f*6,(1-f)*9))
   const half=r
   return [0,-.014*curve(f,.94,.23),half*taper,(broad?.123:.094)*(.91+.18*curve(f,.38,.18))*taper,0,jone?Math.min(.103,r):half]
  },0,0,1,'chest')
  loft(neck*.55,neck+.07,rings(10),t=>[0,0,.044,.051,0,.039],1,0,neck)
  loft(0,neck,rings(36),(t,f)=>{
   const L=span(t),w=(broad?.069:.059)*(.96+.084*curve(f,.39,.3)-.23*ease(.62,.94,f))
   const size=Math.sqrt(Math.min(1,f*5,(1-f)*5)),face=f>.32&&f<.85
   return [0,.013*ease(.47,.9,f),Math.sqrt(Math.min(1,f*6,(1-f)*7))*w,size*(.076+.007*curve(f,.3,.2)-.013*ease(.66,.98,f)),0,cap(.041,(L[1]-L[0])*.5,.072),t,face?.017*curve(f,.625,.071)+.005*curve(f,.741,.035):0]
  },1,1,1,'skull')
  for(let i=0;i<2;i++){
   const sign=i?1:-1,hand=hip+.095,armStart=neck+.004
   loft(armStart,hand,rings(38),(t,f)=>{
    const scale=broad?1.28:1,outer=ext(sign,t)
    const r=scale*(.034+.015*curve(f,.17,.18)+.009*curve(f,.57,.12)-.009*curve(f,.8,.076)+.004*curve(f,.89,.065))
    const cx=bodyR+.01+.062*ease(.04,.9,f)
    const rad=Math.sqrt(Math.min(1,f*7,(1-f)*9))
    const d=cap(r,outer-r,cx+.028)
    return [sign*cx,-.041*curve(f,.52,.24)+(.087+sign*.04)*ease(.5,.99,f),r*rad,r*1.24*rad,sign*d,Math.min(r,d*.87),jone?Math.min(.556,t):t]
   },2+i,8+i,neck+.21,'arm')
   loft(hip-.043,1,rings(56),(t,f)=>{
    const foot=ease(.82,.97,f),cx=.052+(broad?.085:.069)*ease(0,1,f),ankle=curve(f,.82,.094)
    const r=(broad?1.22:1)*(.052-.019*f+.006*curve(f,.14,.14)+.007*curve(f,.61,.115)-.005*ankle+.008*foot)
    const d=Math.sqrt(Math.min(1,f*9,(1-f)*51)),edge=ext(sign,t)
    const sample=jone?.051+.079*f:cap(.047,edge-r,cx+.026)
    return [sign*cx,-.008+.019*curve(f,.5,.26)+sign*.052*ease(.09,.88,f)+foot*.05,r*d,(r*1.25+.039*foot)*d,sign*sample,r*.97]
   },4+i,6+i,hip+(1-hip)*.46,'leg')
  }
   if(loom.long)loom.cape(bodyR,hip-.106,id===7?.843:.934,id===25)
  }
  return loom.collect()
 }
 function create(id,small,skin,name){
  const scan=garments63[name]||scans62[id]
  if(!maps[name]){
   const im=maps[name]=new Image();im.src='data:image/webp;base64,'+scan[2]
  }
  const [neck,hip,shoulder]=anatomy62[id].map(v=>v/100)
  const rigid=[6,9,17,18,22,26].includes(id)
  const height=[1,9,16,20,22,31,32,34,41,47].includes(id)?2.95:id===26||id===23?2.4:2.72
  const parts=tailor(id,small,scan,height,skin)
  let mat=surface[name]
  if(!mat){
   const map=new T.Texture(maps[name]);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
   if(maps[name].complete)map.needsUpdate=true
   else maps[name].addEventListener('load',()=>map.needsUpdate=true)
   const alloy=[1,13,15,20,21,22,24,27,28,33,40].includes(id)
   mat=surface[name]=new T.MeshStandardMaterial({side:T.DoubleSide,map,roughness:alloy?.57:.82,metalness:alloy?.18:.025,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.28})
   // A continuous lateral material replaces stretched projections, including
   // emissive colour. Three's skinning handles the three meshes identically.
   mat.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec4 fabric65; varying vec4 vFabric; varying vec3 vRest;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvFabric=fabric65;vRest=position;')
    shader.fragmentShader='varying vec4 vFabric; varying vec3 vRest;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
     vec2 uv65=vMapUv+vec2(vFabric.w<0.?0.5:0.,0.);
     vec4 print65=texture2D(map,uv65);
     float thread65=dot(vRest,vec3(143.,182.,53.));
     float fibre65=sin(thread65)*cos(dot(vRest,vec3(-35.,81.,163.)));
     vec3 tone65=vFabric.rgb*(0.96+0.076*fibre65+0.035*sin(thread65*3.));
     vec3 outer65=mix(tone65,print65.rgb,abs(vFabric.w));
     diffuseColor.rgb*=outer65;`).replace('#include <emissivemap_fragment>','totalEmissiveRadiance*=outer65;')
   }
   const clone=mat.clone
   mat.clone=function(){const m=clone.call(this);m.onBeforeCompile=this.onBeforeCompile;return m}
   mat.userData.shared62=true
  }
  return {...parts,mat,height,hip,shoulder,neck,rigid}
 }
 function rig(parent,id,small,skin=0){
  const name=skin&&garments63[id+'-'+skin]?id+'-'+skin:id
  const key=name+(small?'/s':'/l')
  if(!models.has(key))models.set(key,create(id,small,skin,name))
  const {geo,garment,details,mat,height:h,hip,shoulder,neck}=models.get(key)
  const a=new T.Group(),body=group(a),gun=group(body,.41,.84,.38)
  const mesh=new T.SkinnedMesh(geo,mat);mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=true;body.add(mesh)
  const bones=Array.from({length:10},()=>new T.Bone())
  for(let i=0;i<6;i++)mesh.add(bones[i])
  const head=bones[1],arms=bones.slice(2,4),legs=bones.slice(4,6),knees=bones.slice(6,8),elbows=bones.slice(8)
  head.position.set(0,h*(1-neck),0)
  for(let i=0;i<2;i++){
   const s=i?1:-1
   arms[i].position.set(s*shoulder*h,(1-(neck||.29)-.065)*h,0)
   legs[i].position.set(s*.072*h,(1-hip)*h,0)
   legs[i].add(knees[i]);knees[i].position.set(s*.035*h,-(1-hip)*.46*h,0)
   arms[i].add(elbows[i]);elbows[i].position.set(s*.033*h,-.145*h,0)
  }
  mesh.bind(new T.Skeleton(bones));mesh.normalizeSkinWeights();mesh.name='Corpo'
  const clothes=group(body);clothes.name='Vestuário'
  for(const [name,geometry] of [['Roupa',garment],['Acabamentos',details]]){
   const piece=new T.SkinnedMesh(geometry,mat);piece.name=name;piece.frustumCulled=false;piece.castShadow=true;piece.receiveShadow=true
   clothes.add(piece);piece.bind(mesh.skeleton,mesh.bindMatrix)
  }
  parent.add(a)
  const obj={a,body,gun,head,arms,legs,knees,elbows,mesh,clothes,id62:id}
  if(id===17||id===18){
   const wey=id===17,ink=wey?'#edc8bf':'#33203b',rim=wey?'#fff0dc':'#694282'
   const w=h*(skin?.254:wey?.314:.276),y=h*(1-(wey?.158:.144))
   const cap=group(body,0,y,0)
   shape(cap,'box',ink,0,-.012,0,w,.055,.72)
   for(let s of [-1,1]){
    const length=skin?.57:1.4
    shape(cap,'box',ink,s*w*.506,-length*.5,-.23,.023,length,.044)
    for(let j=0;j<3;j++)shape(cap,'box',rim,s*w*.508,-.13-j*.05,.046,.024,.019,.23)
   }
   const reed=group(cap,w*.14,.012,.02)
   for(let i=0;i<8;i++){
    const bent=i>=5,j=i-5
    const o=shape(reed,'cyl',i%2?rim:wey?'#d7607c':'#8c36ae',bent?.089+.068*j:.015*i,bent?.302-.016*j:.028+.061*i,0,.071,bent?.082:.07,.071)
    o.rotation.z=bent?-1.8:-.24
   }
   shape(reed,'cyl','#170f21',.26,.262,0,.052,.008,.052).rotation.z=-1.8
   if(!wey){
    const monster=obj.monster=group(body,0,y,0);monster.visible=false
    for(const s of [-1,1]){
     shape(monster,'cone','#552772',s*.35,.126,0,.19,.54,.21).rotation.z=-s*.48
     for(let i=0;i<3;i++)shape(monster,'gem','#b979ff',s*(.39+i*.066),-.48-i*.17,-.12,.18,.44,.18,true).rotation.z=-s*.73
    }
   }
  }
  if(!small&&[7,8,11,25,29,30,36,37,38,42,45,46,48,49,53].includes(id)){
    for(let sign of [-1,1]){
     const swatch=[7,8,11,25,29,53].includes(id)?'#915639':'#c98d72'
     shape(head,'orb',swatch,sign*.056*h,neck*.405*h,.001,.023*h,.035*h,.019*h)
     if((id===7||id===11)&&!skin)shape(head,'box','#1c1721',sign*.054*h,neck*.472*h,.038*h,.005*h,.008*h,.079*h)
    }
    if(id===8&&!skin)shape(head,'orb','#dadada',0,neck*.615*h,.071*h,.124*h,.009*h,.091*h)
   }
   if(!small&&id===0){
   const tail=group(body,-.12,1.30,-.15)
   obj.tail64=tail
   for(let i=0;i<12;i++){
    const f=i/11,r=.22+.14*Math.sin(f*3.3)-.14*f*f
    const tuft=shape(tail,'orb',i>8?'#e9dcc0':i<4?'#87412a':'#b75827',-.44*f,-.31*Math.sin(3.35*f),-.79*f,r,r*1.1,r*1.27)
    tuft.rotation.x=f*1.55-.7
   }
  }
  if(id===6){
   gun.position.set(-.56,1.1,.22)
   shape(gun,'cyl','#f1ad21',0,.06,0,.13,.66,.13)
   shape(gun,'cone','#d6ac77',0,.48,0,.13,.18,.13)
   shape(gun,'cone','#20232c',0,.566,0,.052,.092,.052)
   shape(gun,'cyl','#b0b4bd',0,-.26,0,.14,.14,.14)
   shape(gun,'cyl','#cd5448',0,-.36,0,.13,.08,.13)
  }
  if(id===9){
   gun.position.set(.79,1.15,.34)
   shape(gun,'box','#2d4565',0,0,0,.5,.87,.12)
   shape(gun,'box','#447092',0,0,.06,.4,.72,.08)
   shape(gun,'orb','#deb362',.116,0,.126,.084,.084,.084)
  }
  if(id===19&&!skin){
   const sparks=obj.fire64=group(head,0,.617,0)
   for(let j=0;j<7;j++){
    const a=j*2.4
    shape(sparks,'cone',j%2?'#ffab25':'#ff6518',Math.cos(a)*.139,0,Math.sin(a)*.128,.093,.26+.1*Math.sin(j),.098,true).rotation.z=Math.cos(a)*-.32
   }
  }
  if(id===10)obj.wings=arms
  if(id===15)for(let sign of [-1,1]){
   const stem=shape(head,'cyl','#615b73',sign*.16,.70,0,.019,.43,.019);stem.rotation.z=-sign*.87
   shape(head,'orb','#938299',sign*.32,.837,0,.047,.047,.047)
  }
  if(id===16)obj.jaws={upper:group(head),lower:group(head)}
  if([7,8].includes(id)&&small)obj.energy=shape(gun,'orb',A.heroes[id].superColor,0,.35,-.19,.19,.19,.19,true)
  return obj
 }
 function pose(o,p,t){
  const id=o.id62,stride=o.pose?Math.sin(o.pose.stride)*o.pose.run:0
  if(o.tail64)o.tail64.rotation.y=.29*Math.sin(t*2.9)+stride*.2
  if(o.fire64)for(const [j,m] of o.fire64.children.entries()){
   m.scale.y=.24+.095*Math.sin(t*9+j*2.19)
   m.rotation.x=.14*Math.cos(j+t*6)
  }
  const phase=A.clamp(1-(p.casting||0)/.48,0,1)
  const elapsed=p.cast54?t-p.cast54.at:99
  const power=elapsed>=0&&elapsed<.68?Math.sin(Math.PI*(elapsed/.68)**.74):0
  const thrust=Math.sin(Math.PI*phase**.59),pull=Math.sin(Math.PI*phase)
  const ranged=p.hero==null||(!meleeMode(p)&&(A.form(p)?.range??7)>5)
  const run=o.pose?.run||0,angle=o.pose?.stride||0
  const hand=ranged?0:(Math.round(p.fix||0)&1)
  if(!p.flight)o.head.rotation.x=o.head.rotation.x*.38-.18*power+.09*thrust
  o.body.rotation.y=.13*stride+(hand?-1:1)*(ranged?.23*thrust:.57*thrust-.21*pull)+.26*power
  o.head.rotation.y-=o.body.rotation.y*.62
  o.body.position.y+=.042*(Math.cos(angle*2)-1)*run+.065*power
  for(let i=0;i<2;i++){
   const side=i?1:-1,drive=i===hand?1:ranged?.44:.22
   const arm=o.arms[i],step=side*stride,cycle=Math.max(0,side*Math.cos(angle))*run
   if(id!==10||!p.flight){
    arm.rotation.x=-step*.55*(o.pose?.forward||.7)-.12*run-drive*thrust*(ranged?1.44:1.2)-.92*power+.035*Math.sin(t*3+id)
    arm.rotation.z=side*(.036*Math.sin(t*2+id)+pull*(id===9?.83:.24)+.79*power)
    arm.rotation.y=side*(.13*run+.22*pull)
   }
   o.elbows[i].rotation.x=-.085-.43*run-.16*step-(.73*pull-.34*thrust)*drive-.36*power
   o.knees[i].rotation.x=.8*cycle+.13*run+.15*pull
   if(p.flight&&id===10)o.legs[i].rotation.x=.98
  }
 }
 const classic=classicModels63(maps)
 function chooseRig(parent,id,small,skin=0){
  return (settings.visualXunk==='Camadas 6.5'?rig:classic)(parent,id,small,skin)
 }
 return {rig:chooseRig,pose,terrain,ready:Promise.all(ready)}
})()