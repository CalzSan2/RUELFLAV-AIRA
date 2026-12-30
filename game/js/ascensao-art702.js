'use strict'
// Acabamentos por modelo. Nunca editar geometria nem material compartilhado da forma normal.
const ascensao702=(()=>{
 const guides=[
 [.224,1.74,.088],[.206,1.74,.115],[.216,1.74,.088],[.214,1.756,.09],[.232,1.58,.116],[.255,1.71,.13],[.191,1.59,.13],null,null,[.2,1.59,.122],
 [.238,1.75,.12],null,[.177,1.77,.09],[.238,1.73,.123],[.203,1.76,.086],[.206,1.78,.099],[.413,2.353,.145],[.303,1.67,.088],[.31,1.61,.119],[.21,2.16,.106],
 [.226,1.833,.102],[.15,2.11,.077],[0,1.834,.18],[.35,1.534,.108],[.374,1.81,.115],[.255,1.72,.136],[.262,1.68,.14],[.257,1.62,.103],[.38,1.667,.115],[.253,1.623,.139],
 [.235,1.613,.139],[.228,1.58,.137],[.256,1.77,.122],[.263,1.71,.129],[.254,1.73,.13],null,[.254,1.72,.142],[.284,1.7,.106],[.275,1.57,.167],[.245,1.644,.11],[.26,2.10,.13]]
 const schemes=[
 '14356a f4cf8c','155066 d2f7ff','3d2863 ffb7ce','601236 ffab50','210f52 f2bd64','8d3b1b ffe497','2c2447 ffac6c','33104c c3ff91','103876 f3faf8','123270 fabd55',
 '852442 fff0a8','66162b ffbe84','19547b fccf69','38237a e7e7ff','126475 b8ffed','363483 ff9a89','204442 afed68','653578 b5faff','330f38 ff6ea4','8f181a ffd465',
 '20245a 8ec6ff','541c29 ffe080','62276e f9a1cf','741838 fde8b6','112d59 ffc271','084774 b9faff','642857 ffe36e','4f2858 ffd7c2','5d211d ffd567','343873 eaf4ff',
 '39216b f4ba91','4d286b fbffaf','603979 ffad83','14526a 99ffdf','103f40 a7ffbf','000000 000000','46368c ffd978','363059 eaf4ba','4c277c a6f3ff','19335a ffc16b','39216b f4d8ff']
 const variants='pilot mech rose dragon mage sun nib cobra monk fort firebird speed clock dynamo pearl broadcast jaw snow devil fire orbit king cannon rift music ocean sun needle beat pilot fort rose coral nib mech none fire cobra butterfly titan mage'.split(' ')
 const eyePos=new Map(),matMap=new WeakMap(),geoMap=new WeakMap()
 function cached(map,ref,id,build){
  let cache=map.get(ref)
  if(!cache){cache=[];map.set(ref,cache)}
  return cache[id]??=build()
 }
 function finish(root,id,skin,base,edge,accent){
  const c=new T.Color(),orig=new T.Color(),b=new T.Color(base),e=new T.Color(edge),a=new T.Color(accent),dark=new T.Color('#15102c'),variant=id*16+skin
  function tint(x){
   const r=x.r,g=x.g,v=x.b,hi=Math.max(r,g,v),sat=hi-Math.min(r,g,v),l=.34*r+.48*g+.18*v
   if(id===39&&r>.61&&g<.32&&v<.44)return x.lerp(e,.18)
   if(id===39&&v>.56&&r>.225&&g>.25&&sat>.12)return x.set('#ae93ff')
   if(id===39&&v>.56&&r>.73&&g<.22)return x.lerp(a,.12)
   if(hi<.049)return x.copy(dark).lerp(b,hi*2)
   if(sat<.18&&hi>.52)return x.copy(e).lerp(new T.Color(1,1,1),.52)
   if(r>g*1.15&&g>v*1.65&&hi>.31)return x.copy(e).multiplyScalar(.55+.4*l)
   if(v>r*1.42&&g>r*1.3&&hi>.47)return x.copy(a)
   return x.copy(b).lerp(l>.53?a:dark,l>.53?(l-.52)*1.69:Math.max(0,.7-l*1.5))
  }
  const polished=x=>{orig.copy(x);tint(x);if(skin&&Math.max(orig.r,orig.g,orig.b)-Math.min(orig.r,orig.g,orig.b)>.15)x.lerp(orig,.14);return x}
  root.traverse(q=>{
   const m=q.material
   if(!q.isMesh||!m?.color||m.map||m.transparent||m.wireframe)return
   if(m.vertexColors&&q.geometry.attributes.color){
    q.geometry=cached(geoMap,q.geometry,variant,()=>{
     const g=q.geometry.clone(),col=g.attributes.color
     for(let i=0;i<col.count;i++){
      polished(c.fromBufferAttribute(col,i))
      col.setXYZ(i,c.r,c.g,c.b)
     }
     return g
    })
   }else q.material=cached(matMap,m,variant,()=>{
    const out=m.clone()
    polished(out.color)
    if(out.isMeshStandardMaterial){out.metalness=.27;out.roughness=.425}
    return out
   })
  })
 }
 return function evolve(o,id,skin,low){
  const [,motif,light]=A.evoForms[id],kind=variants[id],[main,edge]=schemes[id].split(' ').map(c=>'#'+c)
  const ink='#17102f',alloy='#53358a',lilac='#d587ff',pearl='#fff5ef',key='evo.702.'+id+'.'+low
  const guide=guides[id],y=guide?guide[1]:2.31,human=!guide
  o.a.updateMatrixWorld(true)
  function anchor(joint,x,y,z){
   const parent=group(joint)
   const local=new T.Matrix4().copy(joint.matrixWorld).invert().multiply(new T.Matrix4().makeTranslation(x,y,z))
   local.decompose(parent.position,parent.quaternion,parent.scale)
   return parent
  }
  if(!human){
   finish(o.a,id,skin,main,edge,light)
   const [width,yy,r]=guide,eyeKey=key+'.skin.'+skin
   const digital=[1,13,15,18,20,21,34,36].includes(id)
   if(!eyePos.has(eyeKey)){
    const ray=new T.Raycaster(new T.Vector3(width,yy,4),new T.Vector3(0,0,-1))
    const hit=ray.intersectObject(o.head,true)[0]||ray.intersectObject(o.a,true)[0]
    eyePos.set(eyeKey,hit?.point.z??.573)
   }
   const z=eyePos.get(eyeKey)
   for(const s of width?[-1,1]:[0]){
    const g=anchor(o.head,width*s,yy,z+.006)
    const h=digital?1.87:2.01,w=digital?1.58:1.73
    if(digital)g.rotation.z=s*(id===18?-.1:.22)
    const type=digital?'box':'orb'
    shape(g,type,'#390877',0,0,0,r*(w+.24),r*(h+.33),r*.62,true)
    shape(g,type,'#a22cff',0,0,r*.144,r*w,r*h,r*.54,true)
    shape(g,type,'#efadff',0,-r*.218,r*.262,r*(w-.37),r*(h-.65),r*.36,true)
    if(!digital)shape(g,'orb','#501093',0,.14*r,.38*r,r*1.19,r*1.43,r*.27,true)
    shape(g,'orb','#fff6ff',-.23*r,.39*r,.521*r,r*.57,r*.57,r*.156,true)
   }
  }
  const chest=anchor(o.body,0,human?1.27:Math.min(1.17,y-.67),0)
  const diadem=anchor(o.head,0,y,0),motion=[]
  const raijin=id===8&&skin===8
  if(!raijin)diadem.scale.multiplyScalar(.94)
  const flight=['pilot','firebird','fire','dragon','butterfly','speed','needle'].includes(kind)
  const mage=['sun','monk','orbit','clock','mage','ocean','king','rift'].includes(kind)
  const heavy=['cannon','fort','titan','mech','dynamo','broadcast','beat','music'].includes(kind)
  const plant=['coral','pearl','snow','rose','nib'].includes(kind)
  const wide=[9,16,17,18,23,28,30,39].includes(id)
  const belt=human?.365:wide?.733:.504
  const mirror=[-1,1]
  cast60(chest,key+'plate',({oval,link,sculpt,seam,cloth})=>{
   const r=belt,h=heavy?.36:.278,d=human?.348:wide?.674:.54
   if(![16,20,21,22,28,39].includes(id)){
    sculpt(main,[[-.455,r*.93,d*.84],[-.38,r*.99,d*.92],[-.13,r*.927,d*.98],[.031,r,d],[h,r*.766,d*.72]])
    sculpt(edge,[[-.361,r*1.012,d*.943],[-.301,r*.994,d*.966]])
    for(const s of mirror){
     seam(edge,.033,[0,-.217,d],[r*.508*s,.033,d*.89],[r*s,.143,d*.23])
     oval(ink,s*r*.385,-.086,d*.92,r*.85,.315,.127,s*.45)
     oval(main,s*r*.385,-.047,d*.985,r*.76,.24,.126,s*.45)
    }
    oval(edge,0,-.099,d+.039,.21,.262,.119)
    oval(light,0,-.099,d+.095,.128,.18,.078)
   }
   for(const s of mirror){
    if(flight){
     cloth(main,edge,s,.27,0);cloth(edge,light,s,.235,1)
     oval(edge,s*r,.057,0,.436,.211,.68,s*.27)
    }else if(mage||!heavy){
     for(let j=0;j<4;j++){
      const x=s*(.16+j*.135)
      link(main,.34,[x,.29,-.267],[x*1.65,-.665-Math.sin(j+id)*.115,-.553])
      oval(edge,x*1.65,-.653-Math.sin(j+id)*.115,-.547,.322,.131,.318)
     }
     if(!plant)oval(edge,s*r,.102,.008,.446,.299,.556,s*.43)
    }else{
     const x=s*(wide?.771:.612)
     for(let j=0;j<3;j++){
      oval(j===1?edge:main,x+s*j*.073,.179-j*.128,0,.568,.371,.774,-s*.29)
      oval(light,x+s*j*.073,.176-j*.129,.388,.244,.066,.054,-s*.29)
     }
    }
   }
  },low)
  // A silhueta acompanha a especialidade. As peças de cabeça seguem a inclinação do rosto.
  cast60(diadem,key+'crest',({oval,link,seam,sculpt})=>{
   for(const s of mirror){
    const x=(human?.624:wide?.703:.632)*s
    if(flight){
     if(kind==='dragon'||kind==='fire'){
      seam(edge,.079,[s*.34,.363,0],[s*.64,.492,-.056],[s*.78,.758,-.19],[s*.702,.994,-.152])
      for(let j=0;j<3;j++)oval(j===1?edge:light,x*(1+j*.178),.11-j*.137,.158,.593,.126,.267,s*.65)
     }else{
      oval(ink,x,.012,0,.323,.467,.457)
      oval(edge,x,.022,.173,.282,.318,.16)
      for(let j=0;j<3;j++){
       const length=kind==='needle'?.932:kind==='speed'?.49:.698
       oval(j===1?light:edge,x*1.2,.292-j*.149,-.01,.194,length-j*.097,.287,-s*(.65+j*.32))
      }
     }
    }else if(heavy){
     if(kind==='fort'||kind==='titan'){
      for(let j=0;j<3;j++)oval(j===1?edge:main,x,.207-j*.173,.118,.309,.281,.686,-s*.25)
      if(kind==='titan'){
       seam(edge,.051,[s*.099,.442,.717],[s*.43,.543,.619],[s*.743,.55,.203],[s*.809,.213,-.009])
       link(light,.121,[x,.285,0],[s*1.013,.7,-.119])
      }else for(let j=0;j<2;j++)oval(edge,s*(.369+.259*j),.615,-.068,.216,.429,.324)
     }else{
      oval(main,x,.069,0,.327,.636,.608)
      oval(edge,x,.063,.234,.31,.438,.243)
      oval(ink,x,.063,.298,.235,.33,.231)
      oval(light,x,.07,.33,.169,.242,.219)
      if(kind==='broadcast'||kind==='music'||kind==='beat')seam(edge,.042,[x,.249,0],[x*.825,.733,-.033],[0,.865,-.056])
      if(kind==='mech'||kind==='dynamo')for(let j=0;j<3;j++)link(j%2?light:edge,.108,[x,.028-.135*j,0],[x*1.48,.593-.268*j,-.13])
     }
    }else if(plant){
     const n=kind==='rose'?5:kind==='coral'?4:3
     for(let j=0;j<n;j++){
      const t=j*.573+.14
      oval(j%2?edge:main,x*.88+s*.267*Math.sin(t),.22+.337*Math.cos(t),.127,kind==='snow'?.129:.223,.673,.254,-s*t)
      oval(j%2?light:edge,x*.88+s*.426*Math.sin(t),.22+.49*Math.cos(t),.19,.14,.27,.111,-s*t)
     }
     oval(edge,x,.16,.269,.244,.297,.152)
    }else if(!mage){
     if(kind==='cobra'){
      for(let j=0;j<6;j++)oval(j===1?light:j%2?edge:main,s*(.685+.154*Math.sin(j*.62)),.46-j*.184,-.227,.39,.288,.61,s*.37)
      seam(edge,.04,[s*.43,-.58,-.16],[s*.96,.047,-.04],[s*.855,.619,-.16],[s*.18,.658,-.267])
     }else{
      seam(main,.117,[s*.43,.287,0],[s*.728,.407,.08],[s*.826,.708,-.144],[s*.697,.948,-.24])
      link(edge,.145,[s*.826,.708,-.144],[s*.658,1.018,-.24])
      for(let j=0;j<3;j++)oval(j%2?main:edge,x*(1+j*.083),-.08-.13*j,.033,.27,.352,.59,-s*.55)
     }
    }else{
     for(let j=0;j<3;j++){
      const k=kind==='clock'?.728:.583
      oval(j===1?light:edge,x*(1.09+j*.128),.118-j*.126,.09,.142,k-.11*j,.246,-s*(.48+.36*j))
     }
     if(kind==='sun'||kind==='king'||kind==='ocean'){
      seam(edge,.04,[0,.358,.62],[s*.437,.479,.515],[s*.596,.369,.184])
      link(edge,.126,[s*.204,.375,.58],[s*.282,.758,.316])
     }
    }
   }
  },low)
  if(mage||kind==='broadcast'||kind==='music'||kind==='beat'){
   const halo=anchor(o.body,0,human?1.99:Math.min(1.71,y),-.606)
   if(!raijin)halo.scale.multiplyScalar(.95)
   const n=kind==='clock'?12:kind==='sun'?16:kind==='rift'?6:8
   cast60(halo,key+'dial',({oval,seam})=>{
    const point=(a,r)=>[r*Math.sin(a),r*Math.cos(a),0]
    const round=(r)=>Array.from({length:33},(_,i)=>point(i*Math.PI/16,r))
    seam(main,.073,...round(1.065));seam(edge,.028,...round(1.154))
    for(let j=0;j<n;j++){
     const t=j*Math.PI*2/n
     oval(j%2?light:edge,...point(t,1.115),.105,kind==='sun'?.55:j%2?.126:.319,.128,-t)
    }
   },low)
   motion.push(t=>halo.rotation.z=t*(kind==='clock'?-.526:.264))
  }else{
   for(const s of mirror){
    const part=anchor(o.body,s*(human?.325:.397),human?1.322:1.09,-.409)
    if(!raijin)part.scale.multiplyScalar(.92)
    cast60(part,key+'back'+s,({oval,link,seam})=>{
     if(flight){
      const n=kind==='fire'||kind==='firebird'?6:4
      for(let j=0;j<n;j++){
       const a=j/(n-1),u=kind==='butterfly'?.46:.246
       const top=kind==='speed'?.384:1.135
       const end=[s*(1.081-.338*a),top-a*(top+.53),-.238-.044*j]
       link(main,u+.08,[0,0,0],end)
       link(j%2?edge:light,u,[s*.207,.025,.02],[end[0]*1.09,end[1]*1.07,end[2]+.075])
       oval(pearl,end[0],end[1],end[2]+.155,.095,.213,.083,-s*.47)
      }
     }else if(heavy){
      const dir=kind==='titan'?.879:kind==='fort'?.134:.435
      link(ink,.378,[s*.207,-.524,0],[s*.74,.811,-.177])
      for(let i=0;i<4;i++)oval(i%2?main:edge,s*(.384+i*.125),.19+i*.212,-.12,.417,.385,.526,-s*dir)
      oval(light,s*.805,.883,-.017,.238,.243,.226)
      if(kind==='titan'){
       link(edge,.106,[s*.13,.03,-.076],[s*.946,.798,.017])
       for(let j=0;j<2;j++)oval(j?main:ink,s*(.794+.153*j),.695+j*.129,.037,.19,.728,.793,s*.812)
      }
     }else if(plant){
      for(let i=0;i<4;i++){
       const a=i*.612
       oval(i%2?light:main,s*(.373+.36*Math.sin(a)),.254+.583*Math.cos(a),-.094,.338,.988,.274,-s*a)
       oval(edge,s*(.426+.501*Math.sin(a)),.245+.71*Math.cos(a),.027,.128,.651,.14,-s*a)
      }
     }else{
      seam(main,.144,[0,0,0],[s*.658,-.426,-.139],[s*.897,.03,-.301],[s*.72,.626,-.53])
      for(let j=0;j<4;j++)oval(j%2?light:edge,s*(.829+j*.041),.091+j*.177,-.289,.161,.501,.127,-s*.662)
     }
    },low)
    motion.push(t=>part.rotation.y=s*(.113+Math.sin(2.58*t+id)*(raijin?.176:.12)))
   }
  }
  o.animate701=t=>{for(const f of motion)f(t)}
  return o
 }
})()

// Exact Protein artwork for Finn, Brasa and Grol only.
'use strict'
// Acabamentos por modelo. Nunca editar geometria nem material compartilhado da forma normal.
const ascensaoProtein704=(()=>{
 const guides=[
 [.224,1.74,.088],[.206,1.74,.115],[.216,1.74,.088],[.214,1.756,.09],[.232,1.58,.116],[.255,1.71,.13],[.191,1.59,.13],null,null,[.2,1.59,.122],
 [.238,1.75,.12],null,[.177,1.77,.09],[.238,1.73,.123],[.203,1.76,.086],[.206,1.78,.099],[.413,2.353,.145],[.303,1.67,.088],[.31,1.61,.119],[.21,2.16,.106],
 [.226,1.833,.102],[.15,2.11,.077],[0,1.834,.18],[.35,1.534,.108],[.374,1.81,.115],[.255,1.72,.136],[.262,1.68,.14],[.257,1.62,.103],[.38,1.667,.115],[.253,1.623,.139],
 [.235,1.613,.139],[.228,1.58,.137],[.256,1.77,.122],[.263,1.71,.129],[.254,1.73,.13],null,[.254,1.72,.142],[.284,1.7,.106],[.275,1.57,.167],[.245,1.644,.11]]
 const schemes=[
 '14356a f4cf8c','155066 d2f7ff','3d2863 ffb7ce','601236 ffab50','210f52 f2bd64','8d3b1b ffe497','2c2447 ffac6c','33104c c3ff91','103876 f3faf8','123270 fabd55',
 '852442 fff0a8','66162b ffbe84','19547b fccf69','38237a e7e7ff','126475 b8ffed','363483 ff9a89','204442 afed68','653578 b5faff','330f38 ff6ea4','8f181a ffd465',
 '20245a 8ec6ff','541c29 ffe080','62276e f9a1cf','741838 fde8b6','112d59 ffc271','084774 b9faff','642857 ffe36e','4f2858 ffd7c2','5d211d ffd567','343873 eaf4ff',
 '39216b f4ba91','4d286b fbffaf','603979 ffad83','14526a 99ffdf','103f40 a7ffbf','000000 000000','46368c ffd978','363059 eaf4ba','4c277c a6f3ff','19335a ffc16b']
 const variants='pilot mech rose dragon mage sun nib cobra monk fort firebird speed clock dynamo pearl broadcast jaw snow devil fire orbit king cannon rift music ocean sun needle beat pilot fort rose coral nib mech none fire cobra butterfly titan'.split(' ')
 const eyePos=new Map(),matMap=new WeakMap(),geoMap=new WeakMap()
 function cached(map,ref,id,build){
  let cache=map.get(ref)
  if(!cache){cache=[];map.set(ref,cache)}
  return cache[id]??=build()
 }
 function finish(root,id,base,edge,accent){
  const c=new T.Color(),b=new T.Color(base),e=new T.Color(edge),a=new T.Color(accent),dark=new T.Color('#15102c')
  function tint(x){
   const r=x.r,g=x.g,v=x.b,hi=Math.max(r,g,v),sat=hi-Math.min(r,g,v),l=.34*r+.48*g+.18*v
   if(id===39&&r>.61&&g<.32&&v<.44)return x.lerp(e,.18)
   if(id===39&&v>.56&&r>.225&&g>.25&&sat>.12)return x.set('#ae93ff')
   if(id===39&&v>.56&&r>.73&&g<.22)return x.lerp(a,.12)
   if(hi<.049)return x.copy(dark).lerp(b,hi*2)
   if(sat<.18&&hi>.52)return x.copy(e).lerp(new T.Color(1,1,1),.52)
   if(r>g*1.15&&g>v*1.65&&hi>.31)return x.copy(e).multiplyScalar(.55+.4*l)
   if(v>r*1.42&&g>r*1.3&&hi>.47)return x.copy(a)
   return x.copy(b).lerp(l>.53?a:dark,l>.53?(l-.52)*1.69:Math.max(0,.7-l*1.5))
  }
  root.traverse(q=>{
   const m=q.material
   if(!q.isMesh||!m?.color||m.map||m.transparent||m.wireframe)return
   if(m.vertexColors&&q.geometry.attributes.color){
    q.geometry=cached(geoMap,q.geometry,id,()=>{
     const g=q.geometry.clone(),col=g.attributes.color
     for(let i=0;i<col.count;i++){
      tint(c.fromBufferAttribute(col,i))
      col.setXYZ(i,c.r,c.g,c.b)
     }
     return g
    })
   }else q.material=cached(matMap,m,id,()=>{
    const out=m.clone()
    tint(out.color)
    if(out.isMeshStandardMaterial){out.metalness=.31;out.roughness=.364}
    return out
   })
  })
 }
 return function evolve(o,id,skin,low){
  const [,motif,light]=A.evoForms[id],kind=variants[id],[main,edge]=schemes[id].split(' ').map(c=>'#'+c)
  const ink='#17102f',alloy='#53358a',lilac='#d587ff',pearl='#fff5ef',key='evo.702.'+id+'.'+low
  const guide=guides[id],y=guide?guide[1]:2.31,human=!guide
  o.a.updateMatrixWorld(true)
  function anchor(joint,x,y,z){
   const parent=group(joint)
   const local=new T.Matrix4().copy(joint.matrixWorld).invert().multiply(new T.Matrix4().makeTranslation(x,y,z))
   local.decompose(parent.position,parent.quaternion,parent.scale)
   return parent
  }
  if(!human){
   finish(o.a,id,main,edge,light)
   const [width,yy,r]=guide,eyeKey=key+'.skin.'+skin
   const digital=[1,13,15,18,20,21,34,36].includes(id)
   if(!eyePos.has(eyeKey)){
    const ray=new T.Raycaster(new T.Vector3(width,yy,4),new T.Vector3(0,0,-1))
    const hit=ray.intersectObject(o.head,true)[0]||ray.intersectObject(o.a,true)[0]
    eyePos.set(eyeKey,hit?.point.z??.573)
   }
   const z=eyePos.get(eyeKey)
   for(const s of width?[-1,1]:[0]){
    const g=anchor(o.head,width*s,yy,z+.006)
    const h=digital?1.87:2.01,w=digital?1.58:1.73
    if(digital)g.rotation.z=s*(id===18?-.1:.22)
    const type=digital?'box':'orb'
    shape(g,type,'#390877',0,0,0,r*(w+.24),r*(h+.33),r*.62,true)
    shape(g,type,'#a22cff',0,0,r*.144,r*w,r*h,r*.54,true)
    shape(g,type,'#efadff',0,-r*.218,r*.262,r*(w-.37),r*(h-.65),r*.36,true)
    if(!digital)shape(g,'orb','#501093',0,.14*r,.38*r,r*1.19,r*1.43,r*.27,true)
    shape(g,'orb','#fff6ff',-.23*r,.39*r,.521*r,r*.57,r*.57,r*.156,true)
   }
  }
  const chest=anchor(o.body,0,human?1.27:Math.min(1.17,y-.67),0)
  const diadem=anchor(o.head,0,y,0),motion=[]
  const flight=['pilot','firebird','fire','dragon','butterfly','speed','needle'].includes(kind)
  const mage=['sun','monk','orbit','clock','mage','ocean','king','rift'].includes(kind)
  const heavy=['cannon','fort','titan','mech','dynamo','broadcast','beat','music'].includes(kind)
  const plant=['coral','pearl','snow','rose','nib'].includes(kind)
  const wide=[9,16,17,18,23,28,30,39].includes(id)
  const belt=human?.365:wide?.733:.504
  const mirror=[-1,1]
  cast60(chest,key+'plate',({oval,link,sculpt,seam,cloth})=>{
   const r=belt,h=heavy?.36:.278,d=human?.348:wide?.674:.54
   if(![16,20,21,22,28,39].includes(id)){
    sculpt(main,[[-.455,r*.93,d*.84],[-.38,r*.99,d*.92],[-.13,r*.927,d*.98],[.031,r,d],[h,r*.766,d*.72]])
    sculpt(edge,[[-.361,r*1.012,d*.943],[-.301,r*.994,d*.966]])
    for(const s of mirror){
     seam(edge,.033,[0,-.217,d],[r*.508*s,.033,d*.89],[r*s,.143,d*.23])
     oval(ink,s*r*.385,-.086,d*.92,r*.85,.315,.127,s*.45)
     oval(main,s*r*.385,-.047,d*.985,r*.76,.24,.126,s*.45)
    }
    oval(edge,0,-.099,d+.039,.21,.262,.119)
    oval(light,0,-.099,d+.095,.128,.18,.078)
   }
   for(const s of mirror){
    if(flight){
     cloth(main,edge,s,.27,0);cloth(edge,light,s,.235,1)
     oval(edge,s*r,.057,0,.436,.211,.68,s*.27)
    }else if(mage||!heavy){
     for(let j=0;j<4;j++){
      const x=s*(.16+j*.135)
      link(main,.34,[x,.29,-.267],[x*1.65,-.665-Math.sin(j+id)*.115,-.553])
      oval(edge,x*1.65,-.653-Math.sin(j+id)*.115,-.547,.322,.131,.318)
     }
     if(!plant)oval(edge,s*r,.102,.008,.446,.299,.556,s*.43)
    }else{
     const x=s*(wide?.771:.612)
     for(let j=0;j<3;j++){
      oval(j===1?edge:main,x+s*j*.073,.179-j*.128,0,.568,.371,.774,-s*.29)
      oval(light,x+s*j*.073,.176-j*.129,.388,.244,.066,.054,-s*.29)
     }
    }
   }
  },low)
  // A silhueta acompanha a especialidade. As peças de cabeça seguem a inclinação do rosto.
  cast60(diadem,key+'crest',({oval,link,seam,sculpt})=>{
   for(const s of mirror){
    const x=(human?.624:wide?.703:.632)*s
    if(flight){
     if(kind==='dragon'||kind==='fire'){
      seam(edge,.079,[s*.34,.363,0],[s*.64,.492,-.056],[s*.78,.758,-.19],[s*.702,.994,-.152])
      for(let j=0;j<3;j++)oval(j===1?edge:light,x*(1+j*.178),.11-j*.137,.158,.593,.126,.267,s*.65)
     }else{
      oval(ink,x,.012,0,.323,.467,.457)
      oval(edge,x,.022,.173,.282,.318,.16)
      for(let j=0;j<3;j++){
       const length=kind==='needle'?.932:kind==='speed'?.49:.698
       oval(j===1?light:edge,x*1.2,.292-j*.149,-.01,.194,length-j*.097,.287,-s*(.65+j*.32))
      }
     }
    }else if(heavy){
     if(kind==='fort'||kind==='titan'){
      for(let j=0;j<3;j++)oval(j===1?edge:main,x,.207-j*.173,.118,.309,.281,.686,-s*.25)
      if(kind==='titan'){
       seam(edge,.051,[s*.099,.442,.717],[s*.43,.543,.619],[s*.743,.55,.203],[s*.809,.213,-.009])
       link(light,.121,[x,.285,0],[s*1.013,.7,-.119])
      }else for(let j=0;j<2;j++)oval(edge,s*(.369+.259*j),.615,-.068,.216,.429,.324)
     }else{
      oval(main,x,.069,0,.327,.636,.608)
      oval(edge,x,.063,.234,.31,.438,.243)
      oval(ink,x,.063,.298,.235,.33,.231)
      oval(light,x,.07,.33,.169,.242,.219)
      if(kind==='broadcast'||kind==='music'||kind==='beat')seam(edge,.042,[x,.249,0],[x*.825,.733,-.033],[0,.865,-.056])
      if(kind==='mech'||kind==='dynamo')for(let j=0;j<3;j++)link(j%2?light:edge,.108,[x,.028-.135*j,0],[x*1.48,.593-.268*j,-.13])
     }
    }else if(plant){
     const n=kind==='rose'?5:kind==='coral'?4:3
     for(let j=0;j<n;j++){
      const t=j*.573+.14
      oval(j%2?edge:main,x*.88+s*.267*Math.sin(t),.22+.337*Math.cos(t),.127,kind==='snow'?.129:.223,.673,.254,-s*t)
      oval(j%2?light:edge,x*.88+s*.426*Math.sin(t),.22+.49*Math.cos(t),.19,.14,.27,.111,-s*t)
     }
     oval(edge,x,.16,.269,.244,.297,.152)
    }else if(!mage){
     if(kind==='cobra'){
      for(let j=0;j<6;j++)oval(j===1?light:j%2?edge:main,s*(.685+.154*Math.sin(j*.62)),.46-j*.184,-.227,.39,.288,.61,s*.37)
      seam(edge,.04,[s*.43,-.58,-.16],[s*.96,.047,-.04],[s*.855,.619,-.16],[s*.18,.658,-.267])
     }else{
      seam(main,.117,[s*.43,.287,0],[s*.728,.407,.08],[s*.826,.708,-.144],[s*.697,.948,-.24])
      link(edge,.145,[s*.826,.708,-.144],[s*.658,1.018,-.24])
      for(let j=0;j<3;j++)oval(j%2?main:edge,x*(1+j*.083),-.08-.13*j,.033,.27,.352,.59,-s*.55)
     }
    }else{
     for(let j=0;j<3;j++){
      const k=kind==='clock'?.728:.583
      oval(j===1?light:edge,x*(1.09+j*.128),.118-j*.126,.09,.142,k-.11*j,.246,-s*(.48+.36*j))
     }
     if(kind==='sun'||kind==='king'||kind==='ocean'){
      seam(edge,.04,[0,.358,.62],[s*.437,.479,.515],[s*.596,.369,.184])
      link(edge,.126,[s*.204,.375,.58],[s*.282,.758,.316])
     }
    }
   }
  },low)
  if(mage||kind==='broadcast'||kind==='music'||kind==='beat'){
   const halo=anchor(o.body,0,human?1.99:Math.min(1.71,y),-.606)
   const n=kind==='clock'?12:kind==='sun'?16:kind==='rift'?6:8
   cast60(halo,key+'dial',({oval,seam})=>{
    const point=(a,r)=>[r*Math.sin(a),r*Math.cos(a),0]
    const round=(r)=>Array.from({length:33},(_,i)=>point(i*Math.PI/16,r))
    seam(main,.073,...round(1.065));seam(edge,.028,...round(1.154))
    for(let j=0;j<n;j++){
     const t=j*Math.PI*2/n
     oval(j%2?light:edge,...point(t,1.115),.105,kind==='sun'?.55:j%2?.126:.319,.128,-t)
    }
   },low)
   motion.push(t=>halo.rotation.z=t*(kind==='clock'?-.526:.264))
  }else{
   for(const s of mirror){
    const part=anchor(o.body,s*(human?.325:.397),human?1.322:1.09,-.409)
    cast60(part,key+'back'+s,({oval,link,seam})=>{
     if(flight){
      const n=kind==='fire'||kind==='firebird'?6:4
      for(let j=0;j<n;j++){
       const a=j/(n-1),u=kind==='butterfly'?.46:.246
       const top=kind==='speed'?.384:1.135
       const end=[s*(1.081-.338*a),top-a*(top+.53),-.238-.044*j]
       link(main,u+.08,[0,0,0],end)
       link(j%2?edge:light,u,[s*.207,.025,.02],[end[0]*1.09,end[1]*1.07,end[2]+.075])
       oval(pearl,end[0],end[1],end[2]+.155,.095,.213,.083,-s*.47)
      }
     }else if(heavy){
      const dir=kind==='titan'?.879:kind==='fort'?.134:.435
      link(ink,.378,[s*.207,-.524,0],[s*.74,.811,-.177])
      for(let i=0;i<4;i++)oval(i%2?main:edge,s*(.384+i*.125),.19+i*.212,-.12,.417,.385,.526,-s*dir)
      oval(light,s*.805,.883,-.017,.238,.243,.226)
      if(kind==='titan'){
       link(edge,.106,[s*.13,.03,-.076],[s*.946,.798,.017])
       for(let j=0;j<2;j++)oval(j?main:ink,s*(.794+.153*j),.695+j*.129,.037,.19,.728,.793,s*.812)
      }
     }else if(plant){
      for(let i=0;i<4;i++){
       const a=i*.612
       oval(i%2?light:main,s*(.373+.36*Math.sin(a)),.254+.583*Math.cos(a),-.094,.338,.988,.274,-s*a)
       oval(edge,s*(.426+.501*Math.sin(a)),.245+.71*Math.cos(a),.027,.128,.651,.14,-s*a)
      }
     }else{
      seam(main,.144,[0,0,0],[s*.658,-.426,-.139],[s*.897,.03,-.301],[s*.72,.626,-.53])
      for(let j=0;j<4;j++)oval(j%2?light:edge,s*(.829+j*.041),.091+j*.177,-.289,.161,.501,.127,-s*.662)
     }
    },low)
    motion.push(t=>part.rotation.y=s*(.113+Math.sin(2.58*t+id)*.176))
   }
  }
  o.animate701=t=>{for(const f of motion)f(t)}
  return o
 }
})()
