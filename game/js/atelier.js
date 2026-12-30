'use strict'
// Sculpted parts stay on the moving joint, cached across lobby, previews and matches.
const detail60=new Map(),finish60=new T.MeshStandardMaterial({vertexColors:true,metalness:.12,roughness:.53})
const ink60='#161323',gold60='#edac43',snow60='#fff2d6'
function cast60(node,key,build,small=false){
 const cached=detail60.get(key)
 if(cached){node.add(new T.Mesh(cached,finish60));return}
 const pos=[],colors=[],index=[]
 function add(geo,c,x=0,y=0,z=0,w=1,h=1,d=1,rx=0,ry=0,rz=0){
  const base=pos.length/3,col=new T.Color(c),p=new T.Vector3(),e=new T.Euler(rx,ry,rz),attr=geo.attributes.position
  for(let i=0;i<attr.count;i++){
   p.fromBufferAttribute(attr,i);p.set(p.x*w,p.y*h,p.z*d).applyEuler(e)
   pos.push(p.x+x,p.y+y,p.z+z)
   colors.push(col.r,col.g,col.b)
  }
  if(geo.index)for(const k of geo.index.array)index.push(k+base)
  else for(let i=0;i<attr.count;i++)index.push(i+base)
 }
 const sphere=geometries[small?'small60':'sphere60']??=new T.SphereGeometry(.5,small?7:12,small?5:8)
 function oval(c,x,y,z,w,h=w,d=w,rz=0,rx=0,ry=0){add(sphere,c,x,y,z,w,h,d,rx,ry,rz)}
 // Profile rings with individual widths, depths and centres, including angular pleats.
 function sculpt(c,rows,flute=0,freq=9){
  let base=pos.length/3,N=small?12:32,col=new T.Color(c)
  for(let j=0;j<rows.length;j++){
   const [y,rx,rz,z=0,x=0]=rows[j]
   for(let i=0;i<N;i++){
    const t=2*Math.PI*i/N,k=1+flute*Math.sin(t*freq+.28*j),p=base+j*N+i,q=base+j*N+(i+1)%N
    pos.push(x+rx*k*Math.sin(t),y,z+rz*k*Math.cos(t))
    const shade=.92+.08*Math.cos(t)+.65*(k-1)
    colors.push(col.r*shade,col.g*shade,col.b*shade)
    if(j)index.push(p-N,q-N,p,p,q-N,q)
   }
  }
 }
 function seam(c,r,...pts){
  const curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)))
  add(new T.TubeGeometry(curve,Math.max(2,(pts.length-1)*(small?1:3)),r,small?4:6,false),c)
 }
 function link(c,r,a,b){
  const v=new T.Vector3(...a),w=new T.Vector3(...b),dir=w.clone().sub(v)
  const center=v.add(w).multiplyScalar(.5),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.clone().normalize())
  const rot=new T.Euler().setFromQuaternion(q)
  add(sphere,c,center.x,center.y,center.z,r,dir.length()+r*.7,r,rot.x,rot.y,rot.z)
 }
 // A curved strip with thickness and a separate woven trim, in the same batch.
 function cloth(color,trim,side,y,index){
  const n=small?5:11
  const point=(t,rim,depth)=>{
   const ripple=.075*Math.sin(5*t+index*.98)*t,edge=.096*(1-.21*t)
   return [side*(.22+t*(index?.71:.94)),y+ripple+t*(index?-.36:-.043)+rim*edge,-.192-t*(index?.49:.542)+depth*.038+rim*.056*Math.sin(t*3+index*.91)]
  }
  const pts=[],inds=[]
  for(let j=0;j<=n;j++){
   const t=j/n
   for(const [rim,d] of [[-1,-1],[1,-1],[1,1],[-1,1]])pts.push(...point(t,rim,d))
   if(j)for(let l=0;l<4;l++){
    const a=(j-1)*4+l,b=(j-1)*4+(l+1)%4
    inds.push(a,b,b+4,a,b+4,a+4)
   }
  }
  const end=n*4
  inds.push(end,end+1,end+2,end,end+2,end+3)
  const strip=new T.BufferGeometry()
  strip.setAttribute('position',new T.Float32BufferAttribute(pts,3));strip.setIndex(side<0?inds.reverse():inds)
  add(strip,color)
  for(const t of [.858,.912])seam(trim,.013,point(t,-1,-1),point(t,1,-1),point(t,1,1),point(t,-1,1),point(t,-1,-1))
 }
 build({oval,sculpt,seam,link,small,cloth})
 if(!pos.length)return
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.setIndex(index);geo.computeVertexNormals();geo.computeBoundingSphere()
 detail60.set(key,geo);node.add(new T.Mesh(geo,finish60))
}
function tone60(c,k){return '#'+new T.Color(c).multiplyScalar(k).getHexString()}
function iris60({oval},x,y,z,r,col){
 if(legacyAppearance802)return iris60Legacy802({oval},x,y,z,r,col);
 oval('#231c22',x,y,z,r*2.18,r*2.19,r*.25)
 oval(col,x,y,z+r*.10,r*1.86,r*1.89,r*.18)
 oval('#110f1c',x,y+.04*r,z+.21*r,r*1.14,r*1.32,r*.13)
 oval('#ffffff',x-.31*r,y+.36*r,z+.30*r,.52*r,.52*r,.08*r)
 oval('#ebfdff',x+.39*r,y-.3*r,z+.28*r,.19*r,.2*r,.07*r)
}
function fist60(w,s,x,y,z,r,col,trim){
 const {oval,link,small}=w,shadow=tone60(col,.64),high=tone60(col,1.25)
 oval(col,x,y,z,r*1.7,r*1.86,r*1.64)
 for(let i=0;i<4;i++){
  const a=x+s*(i-1.5)*r*.368,b=y-r*(.18+.057*i*i),c=z+r*(.65-Math.abs(1.5-i)*.092)
  link(shadow,r*.41,[a,b+.35*r,c],[a,b-.22*r,c+.06*r])
  oval(high,a,b+.28*r,c+.04*r,r*.394,r*.61,r*.65)
  if(!small){
   oval(col,a,b-.14*r,c+.058*r,r*.37,r*.35,r*.52)
   oval(tone60(col,1.17),a,b-.183*r,c+.296*r,r*.26,r*.181,r*.092)
   w.seam(shadow,.005,[a-r*.123,b+.034*r,c+.303*r],[a,b+.009*r,c+.32*r],[a+r*.13,b+.044*r,c+.294*r])
  }
 }
 link(col,.61*r,[x-s*r*.6,y+r*.46,z+.37*r],[x-s*r*.91,y-.1*r,z+.85*r])
 oval(high,x-s*r*.71,y-.21*r,z+.89*r,r*.59,r*.57,r*.58)
 if(trim)oval(trim,x,y+.63*r,z-r*.24,r*1.96,.33*r,1.88*r)
}
function face60(w,id,c,hair,glasses){
 const {oval,link,seam,sculpt,small}=w
 const female=[25,30,36,38,44,46,50].includes(id),broad=[29,32,48,53].includes(id)
 const jaw=female?.302:broad?.414:.368,lip=tone60(c,.49),brow=hair||ink60,iris=({7:'#8f53ba',8:'#995325',11:'#824625',25:'#643622',38:'#208aaf',45:'#ff7618',49:'#b91028'})[id]||'#684032'
 sculpt(c,[[-.555,.036,.085,.25],[-.525,.15,.192,.227],[-.465,.249,.291,.166],[-.384,jaw,.36,.118],[-.286,.424,.421,.086],[-.195,.461,.466,.061],[-.089,.536,.511,.033],[-.04,.542,.509,.029],[.038,.55,.51,.008],[.146,.55,.54,0],[.31,.54,.53,-.012],[.49,.445,.455,-.03],[.61,.22,.32,-.03],[.64,0,0]])
 // Nose bridge, alae and lips
 sculpt(c,[[-.202,.046,.035,.531],[-.166,.095,.078,.56],[-.123,.079,.1,.568],[.092,.048,.04,.519],[.16,.01,.01,.49]])
 for(const s of [-1,1]){
  oval(c,s*.075,-.169,.557,.085,.06,.09)
  oval(tone60(c,.26),s*.056,-.183,.607,.039,.018,.024)
  oval(c,s*.55,-.036,0,.164,.29,.181,s*.19)
  oval(lip,s*.582,-.028,.069,.074,.158,.069,s*.23)
  if(female||id===11)oval(gold60,s*.571,-.147,.061,.062,.074,.059)
  const x=s*.211,ey=.018,eyeZ=.482
  oval(lip,x,ey+.002,eyeZ-.007,.328,.167,.099,s*.152)
  oval('#fff3de',x,ey,eyeZ,.31,.142,.113,s*.142)
  iris60(w,s*.198,ey,.519,.067,iris)
  seam(ink60,female?.018:.014,[s*.065,.013,.529],[s*.179,.092,.531],[s*.28,.087,.51],[s*.378,.055,.443])
  seam(brow,.032,[s*.079,.132,.536],[s*.238,.197,.503],[s*.366,.202,.424],[s*.438,.161,.344])
  link(brow,.039,[s*.106,.119,.526],[s*.309,.186,.465])
  if(!small){
   seam(tone60(c,.86),.016,[s*.077,.059,.53],[s*.178,.114,.522],[s*.283,.109,.492],[s*.373,.076,.422])
   seam(tone60(c,.68),.008,[s*.525,-.083,.097],[s*.561,.029,.105],[s*.58,.058,.081])
   for(let j=0;j<9;j++){
    const x=.094+j*.03
    link(tone60(brow,.7+.065*j),.009,[s*x,.117+j*.007,.542-j*.012],[s*(x+.058),.174+j*.006,.51-j*.012])
   }
   seam(tone60(c,.71),.008,[s*.113,-.055,.536],[s*.215,-.077,.518],[s*.33,-.042,.43])
   for(let j=0;j<3;j++)oval(tone60(c,.69),s*(.296+j*.036),-.12+.017*(j%2),.453-j*.027,.014)
  }
  if(glasses){
   const v=[[.026,.111],[.386,.134],[.421,.052],[.358,-.1],[.104,-.104],[.045,-.034],[.026,.111]]
   seam('#201529',.022,...v.map(([a,b])=>[s*a,b,.602-.115*a]))
   seam('#231f28',.023,[s*.408,.103,.558],[s*.543,.115,.3],[s*.572,.065,0])
  }
 }
 if(glasses)link(ink60,.041,[-.06,.071,.606],[.06,.071,.606])
 oval(female?'#aa414f':tone60(c,.81),0,-.317,.489,.22,.057,.055)
 seam('#58272a',female?.016:.013,[-.155,-.265,.466],[-.086,-.279,.509],[0,-.278,.522],[.09,-.274,.505],[.156,-.25,.472])
 if(broad||id===49)for(let j=-4;j<=4;j++)link(hair,.04,[j*.047,-.389,.455-Math.abs(j)*.013],[j*.035,-.49,.39-Math.abs(j)*.01])
}
function tailor60(o,id,skin,low){
 const {head,legs,body,gun,a}=o,guest=id>=27,person=[7,8,11,25].includes(id),hero=person&&id!==25
 const tag='v6/'+id+'/'+skin+'/'+Number(low)+'/'
 const craft=(g,k,f)=>cast60(g,tag+k,f,low)
 const tint=A.looks(id)[skin]?.color||A.heroes[id].color||'#bb8544'
 const dark='#1e1d30',ink=ink60,gold=gold60
 const metal=guest?gold:[1,13,15,20,21,22,24].includes(id)?'#96d8ec':gold
 if(guest){
  const {main,trim,glow,hair,face,big,slim,rock,open}=o.style60
  const pos=group(a,0,.27,0);pos.add(body)
  head.scale.setScalar(big?.78:.686);head.position.y-=.124
  const U=.0226
  if(open){
   const mask=[32,37,51].includes(id)
   if(!mask){
    const faceNode=group(head,0,-.033,.005)
    faceNode.scale.set(.765,.815,.815)
    craft(faceNode,'face',w=>{
     face60(w,id,face,hair,false)
     if(id!==43){
      w.oval(hair,0,.432,-.056,1.17,.594,1.118)
      for(let j=-5;j<=5;j++){
       const x=j*.092,y=.363+.044*Math.abs(j)+.032*Math.sin(id+j)
       w.link(tone60(hair,1.05+.15*Math.cos(j)),.19,[x,y,.398-.01*j*j],[x*.81+.063,.648,-.19])
      }
     }
    })
   }
  }
  craft(body,'cloth',w=>{
   const {oval,sculpt,seam,link}=w
   const width=big?.478:slim?.309:.367
   sculpt(main,[[.62,.26,.222],[.72,width*.92,.288],[.8,width*.92,.274],[.935,width*.914,.278],[1.07,width,.293],[1.26,width*1.095,.265],[1.38,width*.58,.2]],.046)
   if(!rock){
    sculpt(trim,[[.691,width,.30],[.724,width+.015,.322],[.744,width,.313]],.014)
    for(let k=-3;k<=3;k++)oval(k===0?glow:gold,k*width*.245,.759,.33-.1*k*k/9,.033,.034,.04)
   }
   for(const s of [-1,1]){
    if(!rock){
     for(let j=0;j<3;j++)seam(j===0?trim:tone60(main,1.44),.013,[s*width*.98,.82+.052*j,.08],[s*width*.64,.855+j*.05,.248],[s*.047,.835+j*.055,.294])
     seam(trim,.018,[s*.18,1.37,-.124],[s*.294,1.285,-.247],[s*.16,.822,-.255])
    }
    if([27,28,33,39,40].includes(id)){
     for(let j=0;j<3;j++)link(j===0?glow:trim,.038,[s*.06,1.2-j*.106,.374],[s*.315,1.31-j*.117,.304])
    }
   }
  })
  if(!open)craft(head,'visor',w=>{
   if([27,28,33,39,41].includes(id))for(const s of [-1,1]){
    w.seam(trim,.016,[s*.44,.167,.324],[s*.364,.06,.421],[s*.094,-.155,.493],[0,-.277,.492])
    w.oval('#ffffff',s*.193,-.04,.507,.048,.051,.023)
   }
   if(id===27)for(let j=0;j<4;j++)w.seam(j===0?glow:'#5e1326',.012,[-.175,-.165-.024*j,.443],[0,-.23-.03*j,.5],[.175,-.165-.024*j,.443])
  })
  for(const [i,l] of legs.entries()){
   const s=i?1:-1
   l.scale.y*=1.39;l.position.y*=1.39
   craft(l,'boot'+i,w=>{
    const x=s*.044,R=big?.22:.163
    w.oval(ink,x,-.632,.112,R*2.28,.081,big?.65:.549)
    for(let j=0;j<3;j++)w.link(j===2?trim:tone60(main,1.6),.024,[x-R*.6,-.475+j*.041,.273-j*.031],[x+R*.6,-.471+j*.041,.273-j*.031])
    w.oval(rock?main:trim,x,-.26,.171,R*1.51,.157,.102)
    w.oval(rock?trim:glow,x,-.254,.215,.051,.06,.024)
   })
   const arm=s<0?o.snLeft:gun
   craft(arm,'hand'+i,w=>{
    const x=s*((big?34:29)-21)*U,col=[42,43,44,45,46,51,52].includes(id)?face:[29,32,36,53].includes(id)?trim:main
    if([32,48,53,31,34,47].includes(id)){
     for(let j=0;j<4;j++)w.oval(tone60(col,1.3),x+(j-1.5)*.09,-.394,.171,.094,.158,.08)
    }else fist60(w,s,x,-.39,.036,big?.217:.169,col,trim)
    w.link(main,big?.397:.276,[s*(big?.24:.16),-.27,-.145],[x,-.347,.021])
    for(let j=0;j<3;j++)w.oval(j===1?trim:main,s*(big?.24:.16),-.271+j*.038,-.145,big?.406:.294,.054,big?.412:.296)
   })
  }
  return o
 }

 if(person){
  const val=id===25,k=id===8,jone=id===7,silver=!!o.eclipse
  const face=val?'#a96d47':k?'#bc6034':jone?'#d98957':'#b96b48'
  const hair=silver?'#cccced':jone?'#251631':val?'#211c27':'#231a24'
  const coat=val?tint:skin&&skin!==9?tone60(tint,.35):k?'#9b1624':jone?'#241834':'#221f2a'
  const edge=skin?tint:k?'#ff6220':jone?'#9551f0':val?'#c9f7ff':'#e42728'
  const frame=group(a,0,.49,0);frame.add(body)
  head.scale.multiplyScalar(val?.71:.528);head.position.y=val?1.68:1.636
  for(const m of [...head.children]){
   if(!m.isMesh)continue
   const {x,y,z}=m.position
   if(val?(z>.4&&y<.3||m.scale.x===.83):((m.scale.x>1.15&&y<.2)||(Math.abs(x)>.57&&Math.abs(y)<.07&&z<=0)||(z>.25&&y<.345&&y>-.32&&Math.abs(x)<.61&&!silver)||(silver&&z>.25&&z<.644&&y<.32)))head.remove(m)
  }
  const faceRoot=group(head,0,val?.025:.04,val?.13:0)
  if(val)faceRoot.scale.set(.8,.8,.79)
  craft(faceRoot,'face',w=>{
   face60(w,id,face,hair,!silver&&(jone||id===11))
   const {oval,link,seam,sculpt}=w
   if(k){
    sculpt(hair,[[-.18,.48,.32,-.156],[.135,.611,.495,-.082],[.49,.565,.46,-.06]])
    if(!skin)for(let i=-2;i<=2;i++)seam('#cac8d7',.009,[0,.94,0],[i*.257,.775,.48-Math.abs(i)*.031],[i*.317,.51,.638-Math.abs(i)*.086])
   }else if(!val&&!low){
    for(let i=0;i<22;i++){
     const th=i*2.4,rad=.58-.093*(i%4)
     oval(tone60(hair,.88+(i%5)*.155),Math.sin(th)*rad,.44+.047*(i%7),Math.cos(th)*rad-.067,.192,.257,.195,.28*Math.sin(i))
    }
   }
   if(!low&&!k&&!val)for(let j=0;j<53;j++){
    const a=j*2.4,u=(j%8)/8,r=.599-.218*u
    const x=Math.sin(a)*r,z=Math.cos(a)*r-.045,y=.442+.354*u
    seam(tone60(hair,.92+.18*(j%5)),.022,[x,y-.06,z],[x+.082,y+.065,z+.025],[x+.054,y+.12,z-.011],[x-.012,y+.133,z-.052])
   }
   if(!k&&!val)for(const s of [-1,1])link(hair,.069,[s*.538,.352,.165],[s*.545,.065,.154])
   if(!val&&id===11)seam('#70412f',.009,[.291,.281,.446],[.287,.151,.474])
  })
  for(const m of [...body.children]){
   if(!m.isMesh)continue
   const {x,y,z}=m.position
   if((Math.abs(x)>.46&&y>.62&&y<.88&&m.geometry===geometries.cyl)||(Math.abs(x)>.46&&y>.62&&y<.81&&z>.23)||(y===.827&&m.scale.x>.9)||(y===.788&&m.scale.x>.9))body.remove(m)
  }
  craft(body,'coat',w=>{
   const {oval,link,seam,sculpt}=w
   sculpt(face,[[1.09,.19,.156],[1.275,.162,.16],[1.52,.172,.153]])
   sculpt(coat,[[.335,.334,.271],[.44,.45,.352],[.59,.392,.329],[.71,.403,.328],[.88,.457,.351],[1.07,.51,.33],[1.169,.491,.288],[1.262,.283,.197],[1.27,.18,.162]],.038)
   if(!val){
    sculpt(coat,[[1.134,.378,.294],[1.212,.31,.256],[1.309,.222,.22],[1.32,.165,.174]],.035)
    for(const s of [-1,1]){
     seam(edge,.019,[s*.203,1.287,-.063],[s*.219,1.233,.181],[s*.112,1.085,.331])
     for(let j=0;j<3;j++)link(tone60(coat,1.55),.036,[s*.05,.926-j*.071,.345],[s*.197,.99-j*.07,.319])
    }
    sculpt(k?'#4b0d1a':ink,[[.436,.456,.374],[.498,.461,.38],[.558,.449,.364]],.015)
    for(let i=-3;i<=3;i++)oval(gold,i*.103,.507,.38-.014*i*i,.032)
    for(const s of [-1,1]){
     seam(ink,.053,[s*.22,1.262,.131],[s*.361,1.12,.245],[s*.108,.726,.355],[s*.073,.552,.363])
     seam(edge,.022,[s*.199,1.283,.149],[s*.313,1.136,.269],[s*.101,.746,.37],[s*.052,.55,.367])
     seam(edge,.021,[s*.157,1.282,-.143],[s*.304,1.091,-.292],[s*.095,.568,-.342])
     for(let j=0;j<4;j++)link(tone60(coat,1.53),.043,[s*.353,.61+.082*j,.171+j*.018],[s*.217,.563+.102*j,.297])
     if(id===11)for(let i=0;i<3;i++)link(gold,.021,[.21+i*.042,.973,.345],[.218+i*.044,1.049+.03*(i%2),.344])
     if(k)for(let i=0;i<3;i++)seam(edge,.012,[s*.256,.457,.327],[s*.259,.308,.397],[s*(.484+i*.03),.125,.283])
    }
   }else for(let i=-4;i<=4;i++)seam('#eefaff',.012,[i*.045,1.252,.34],[i*.089,1,.282],[i*.059,.772,.291])
   for(const s of [-1,1]){
    const x=val?.531:silver?.58:.565
    link(coat,val?.236:.359,[s*.427,1.086,.006],[s*x,.754,.12])
    link(val?face:coat,val?.211:.31,[s*x,.751,.112],[s*(x+.036),.623,.399])
    for(let j=0;j<3;j++)oval(j===1?edge:tone60(coat,1.39),s*x,.891+.067*j,.064,val?.261:.405,.085,val?.27:.424,-s*.24)
    fist60(w,s,s*(x+.042),.584,.414,val?.137:.172,jone||id===11?'#332537':face,k?gold:edge)
   }
  })
  legs.forEach((l,i)=>{
   const s=i?1:-1
   l.clear();l.position.set(s*(val?.19:.231),.912,0)
   craft(l,'leg'+i,w=>{
    const {sculpt,oval,link,seam}=w,x=.07*s
    sculpt(val?face:dark,[[-.77,.133,.147,0,x],[-.644,.148,.132,.016,x],[-.521,.153,.17,.02,x],[-.463,.172,.19,.066,x*.91],[-.36,.197,.175,.035,x*.76],[-.26,.197,.204,.021,x*.65],[-.065,.23,.236,0],[.094,.218,.187,0]],val?0:.065)
    if(!val){
     oval(coat,x,-.426,.211,.29,.296,.139)
     for(let j=0;j<3;j++)link(j===0?edge:ink,.036,[x-.094,-.369-.06*j,.267],[x+.094,-.349-.06*j,.268])
     seam(edge,.018,[s*.21,.033,0],[x+s*.201,-.282,.044],[x+s*.147,-.64,.006])
    }
    oval(coat,x,-.771,.069,.38,.265,.578)
    oval(ink,x,-.87,.07,.385,.088,.585)
    oval(edge,x,-.831,.077,.386,.053,.582)
    for(let j=0;j<3;j++)link(j===2?gold:snow60,.022,[x-.09,-.649-.038*j,.164+.059*j],[x+.09,-.672-.038*j,.16+.059*j])
   })
  })
  return o
 }
 // Mascots retain their species and silhouettes. Tailor materials to each construction.
 const tech=[1,13,15,20,21,22,24].includes(id),fur=[0,2,3,5].includes(id),drink=id===17||id===18
 const coat=({0:'#243d85',1:'#183c53',2:'#633b91',3:'#793028',4:'#392451',5:'#8e4334',6:'#324792',9:'#633b31',10:'#1c6870',12:'#173a74',13:'#24233d',14:'#376eac',15:'#422969',16:'#841c45',17:'#752e38',18:'#201430',19:'#703829',20:'#163649',21:'#682529',22:'#514276',23:'#497967',24:'#3468ac',26:'#232038'})[id]||dark
 const edge=skin?tint:tech?'#77f8ff':id===17?'#ff8eaa':id===18?'#cf92ff':id===23?'#9de388':gold
 const eyes=[[.245,.209,.533,.087],[.234,.191,.658,.062],[.245,.209,.533,.089],[.245,.217,.534,.091],[.194,.077,.49,.087],[.245,.209,.533,.086],[.193,.402,.641,.109],null,null,[.21,.13,.458,.1],[.238,.12,.641,.11],null,[.217,.116,.35,.089],[.247,.088,.68,.07],[.217,.1,.709,.086],[.212,.06,.54,.061],[.21,.14,.528,.068],[.305,.28,.582,.101],[.29,.25,.55,.052],[.19,.035,.559,.075],[.23,.04,.607,.051],null,null,[.34,.44,.69,.078],null,null,null][id]
 const hands=[[.5,.62,.26,.20],[.5,.62,.26,.2],[.5,.62,.26,.2],[.5,.62,.26,.2],[.59,.704,.17,.176],[.5,.62,.26,.2],[.77,.93,.14,.244],null,null,[.88,.86,.213,.232],null,null,[.575,.761,.275,.201],[.575,.761,.275,.201],[.575,.761,.275,.2],[.575,.761,.275,.21],[.575,.761,.275,.205],[.77,1,.29,.194],[.83,.72,.18,.204],[.65,.98,.04,.175],[.7,.931,.18,.206],[.635,.83,.16,.165],[.833,.94,.113,.209],null,[.96,1.1,0,.164],null,[1.19,1.47,.04,.21]][id]
 if(!drink&&![6,9,23,26].includes(id)){
  const lift=fur||id===1?.235:.113
  group(a,0,lift,0).add(body)
  for(const l of legs){l.scale.y*=1+lift/Math.max(.24,l.position.y);l.position.y+=lift}
  if(fur||id===1||id>=12&&id<=16)head.scale.multiplyScalar(.883)
 }
 craft(head,'face',w=>{
  const {oval,seam,link}=w
  for(const s of [-1,1]){
   if(eyes){
    const [x,y,z,r]=eyes
    if(tech||id===18)oval('#f1ffff',x*s,y,z,.061,.083,.03)
    else {
     if(fur)oval('#fff2dc',x*s,y-.005,z-.036,.248,.236,.116,s*.24)
     iris60(w,s*x,y,z+.017,r,['#327ba3','#f0a441','#15a583','#9844b3'][id%4])
    }
   }
   if(fur){
    const color=colorsFor(id,skin>=8?1:skin)[0]
    if(id===0||id===3)oval('#9e4533',s*.482,.71,.113,.184,.361,.083,-s*.31)
    for(let j=0;j<4;j++)link(j===0?'#fff0cd':color,.091,[s*.439,.078+j*.071,.243],[s*(.679-.02*j),-.075+j*.078,.145])
    if(id!==3){
     for(let j=0;j<3;j++)seam('#ded8cb',.005,[s*.217,-.044+j*.035,.548],[s*.499,-.055+j*.043,.483],[s*.766,-.119+j*.095,.43])
     seam('#431424',.012,[0,.01,.577],[.067*s,-.067,.566],[s*.181,-.076,.547])
    }
    if(id===0){
     seam('#acfaff',.014,[.148*s,.656,.549],[.25*s,.728,.539],[.321*s,.715,.535])
     seam('#78412d',.033,[.399*s,.611,.357],[.539*s,.47,.249],[.387*s,.47,-.352],[0,.44,-.463])
    }
   }
   if(drink){
    const x=.633*s
    link('#ebcdbb',.022,[x,-.743,.487],[x,.595,.487])
    for(let j=0;j<6;j++)link(coat,.012,[x-.121*s,-.728+j*.031,.492],[x-.024*s,-.728+j*.031,.492])
   }
   if(id===9)for(let j=0;j<4;j++)seam('#a35634',.009,[s*(.4+j*.054),-.348,.289],[s*(.43+j*.048),.091,.289],[s*(.38+j*.055),.64,.289])
   if(id===6)for(let j=0;j<3;j++)link('#db8e37',.015,[s*(.397+j*.056),-.206,.399-j*.069],[s*(.397+j*.056),.899,.399-j*.069])
   if(id===10)for(let j=0;j<4;j++)oval('#fff2ba',s*(.53-.045*j),-.073-j*.058,.435,.18,.069,.11,.2*s)
   if(id===23)for(let j=0;j<4;j++)oval('#ce6746',s*(.329+j*.058),.287+.028*(j%2),.642-j*.023,.033)
   if(tech){
    const z=({1:.38,13:.39,15:.32,20:.274,21:.156,22:.346,24:.318})[id]
    for(let j=0;j<3;j++)link(metal,.029,[s*.483,-.212+j*.073,z],[s*.565,-.211+j*.073,z-.038])
   }
  }
  if([21,22].includes(id))iris60(w,0,.04,id===22?.77:.503,id===22?.172:.054,edge)
  if(id===26)for(const s of [-1,1])seam('#bcdcf6',.013,[s*.561,.27,.752],[s*.432,.318,.756],[s*.35,.309,.755])
 })
 craft(body,'gear',w=>{
  const {oval,seam,link,sculpt}=w
  for(const s of [-1,1]){
   if(hands&&!(id===17&&s===1)){
    let [x,y,z,r]=hands
    if(fur||id===1){x+=.033;z+=.114}
    fist60(w,s,s*x,y,z,r,({9:'#efe8d9',6:'#2759a5',17:'#f1d7c0',18:'#a65ade',24:'#ffa62a',26:'#fff4ed'})[id]||(tech?'#34475a':fur?'#513147':coat),edge)
   }
   if(fur||id===1||id>=12&&id<=16){
    const top=id<6?.955:1.17
    seam(coat,.061,[s*.307,top,.166],[s*.265,.865,.314],[s*.207,.655,.369],[s*.232,.481,.315])
    seam(edge,.014,[s*.337,top,.163],[s*.29,.859,.32],[s*.232,.625,.39],[s*.258,.493,.324])
    for(let j=0;j<4;j++)oval(j%2?edge:gold,s*(.269-j*.013),.823-j*.072,.382,.03)
    if(id===0){
     for(let j=0;j<3;j++)link(j===1?'#e52838':'#b01731',.108,[s*.396,.998-j*.047,.189],[s*.047,.875-j*.029,.428])
     oval('#563223',s*.333,.687,-.325,.228,.424,.246)
    }
   }
   if(id===4||id===10)for(let j=0;j<3;j++)seam(j===1?edge:coat,.016,[s*.485,1.01-j*.033,.31],[s*.263,.975-j*.055,.529],[0,.932-j*.061,.584])
   if(id===19)link('#e59244',.018,[s*.155,.82,.241],[s*.155,1.512,.241])
  }
  if(fur||id===1||id>=12&&id<=16||id===24){
   sculpt(coat,[[.381,.372,.31],[.425,.451,.379],[.5,.464,.387],[.523,.421,.365]],.025)
   oval(metal,0,.466,.389,.221,.164,.058)
   oval(ink,0,.466,.416,.142,.103,.024)
   oval(edge,0,.466,.438,.081,.073,.018)
  }
  if(id===23)for(let j=0;j<4;j++)seam(j===1?edge:coat,.032,[-.743,-.33+1.1,.288],[-.426,.664+j*.063,.504],[0,.548+j*.066,.531],[.627,.721+j*.059,.373])
 })
 legs.forEach((l,i)=>craft(l,'leg'+i,w=>{
  if([4,10,23].includes(id))return
  const size=Math.min(.44,l.position.y/l.scale.y),d=id===17||id===6?.333:.305
  for(let j=0;j<3;j++)w.link(j===0?edge:'#e5decf',.019,[-.095,-size*.6+j*.039,d-j*.038],[.096,-size*.558+j*.039,d-j*.038])
  if(id<=3||id===5){
    w.oval(ink,0,-.441,.106,.473,.084,.606)
    for(let j=0;j<3;j++)w.link(j===2?edge:tone60(coat,1.6),.027,[-.105,-.326+j*.047,.373-j*.027],[.098,-.307+j*.047,.376-j*.027])
  }
 }))
 return o
}
function frameHero60(o,sc,cam){
 // Three's setFromObject includes invisible geometry. Removed old costume
 // meshes must not influence the view. Fit the visible silhouette instead.
 let box=new T.Box3().setFromObject(o.a);
 if(o.skinFrame803){const visible=new T.Box3().makeEmpty();o.a.updateMatrixWorld(true);o.a.traverseVisible(m=>{if(m.isMesh&&m.geometry&&!m.userData?.toonOutline711){if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();if(!m.geometry.boundingBox.isEmpty())visible.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));}});if(!visible.isEmpty())box=visible;}
 const c=box.getCenter(new T.Vector3()),v=box.getSize(new T.Vector3());
 const size=o.skinFrame803?Math.max(v.y,Math.hypot(v.x,v.z)*.92,2.12):Math.max(v.y,v.x*.94,2.12);
 cam.zoom=(cam.top-cam.bottom)/(size*(o.skinFrame803?1.24:1.14));
 cam.position.y=c.y+(o.mesh?.16:.94);cam.lookAt(o.skinFrame803?c.x:0,c.y,o.skinFrame803?c.z:0);cam.updateProjectionMatrix()
 const rim=new T.DirectionalLight(0xa5dcff,o.mesh?.48:.7)
 rim.position.set(3,3,-4);sc.add(rim)
}

'use strict'
// Meshes are batched into one coloured buffer per joint. Coordinates use the
// neutral model pose so that different head heights and pivots stay intact.
function atelier88(o,id,skin,small){
 if(!o?.a||id===35)return o
 const h=A.heroes[id],look=skin?A.looks(id)?.[skin]:null
 const ice='#95f6ff',ink='#17213b',gold='#ffc34b',ivory='#fff1cd',hot='#ff543b'
 const tint=look?.color||h.superColor||ice,base=look?.color||null
 const metal='#43648a',edge='#f5fcff'
 function layer(joint,label,build){
  if(!joint)return
  const part=group(joint)
  // Cancel the rest transform of the joint, but inherit its animation.
  const mat=new T.Matrix4(),parents=[]
  for(let p=joint;p&&p!==o.a;p=p.parent)parents.unshift(p)
  for(const p of parents){p.updateMatrix();mat.multiply(p.matrix)}
  part.matrix.copy(mat).invert();part.matrixAutoUpdate=false
  cast60(part,'aira88/'+id+'/'+skin+'/'+Number(small)+'/'+label,w=>{
   const {oval:ell,link:line,seam:curve}=w
   const pair=fn=>{fn(-1);fn(1)}
   const arc=(c,x,y,z,r,d=.024,n=16,s=0,e=Math.PI*2)=>{
    curve(c,d,...Array.from({length:n+1},(_,j)=>[x+Math.cos(s+(e-s)*j/n)*r,y+Math.sin(s+(e-s)*j/n)*r,z]))
   }
   const star=(x,y,z,r,c=gold)=>{
    ell(ink,x,y,z,r*1.75,r*1.75,.075)
    ell(c,x,y,z+.025,2*r,.58*r,.072)
    ell(c,x,y,z+.025,.61*r,2*r,.074)
    ell(ivory,x,y,z+.067,r*.55)
   }
   const gem=(x,y,z,r,c)=>{
    ell(ink,x,y,z,r*1.95,r*2.35,.09);ell(gold,x,y,z+.02,r*1.79,r*2.12,.1)
    ell(c,x,y,z+.065,r*1.33,r*1.76,.072);ell(edge,x-r*.18,y+r*.39,z+.106,r*.42,r*.54,.027)
   }
   const plume=(x,y,z,k,c,s)=>{
    for(let j=0;j<3;j++)ell(j===1?ivory:c,x+s*j*k*.105,y-j*k*.09,z-.04*j,k*.16,k*(.48-.06*j),k*.14,-s*(.42+j*.24))
   }
   const bow=(x,y,z,c,k)=>{
    pair(s=>ell(c,x+s*k*.11,y,z,.22*k,.25*k,.11*k,-s*.53))
    gem(x,y,z+.035,.076*k,ice)
   }
   build({ell,line,curve,pair,arc,gem,star,plume,bow,cloth:w.cloth})
  },small)
  if(!part.children.length)joint.remove(part)
 }
 layer(o.head,'head',({ell,line,curve,pair,arc,gem,star,plume,bow})=>{
  switch(id){
  case 0: // Flight goggles and wing hinges
   pair(s=>{
    plume(.58*s,2.02,.1,.85,base||gold,s)
    ell(ink,s*.612,1.98,.19,.21,.255,.16)
    ell(gold,s*.622,1.98,.26,.135,.175,.074)
    ell(ice,s*.622,2,.3,.072)
    curve(ivory,.015,[s*.15,2.19,.535],[s*.21,2.245,.55],[s*.285,2.26,.548])
   });break
  case 1:
   pair(s=>{
    curve(ink,.039,[s*.53,1.99,.47],[s*.57,1.73,.525],[s*.58,1.28,.515])
    ell(ink,s*.684,1.54,.06,.25,.63,.64)
    ell(base||ice,s*.704,1.54,.09,.265,.5,.5)
    for(let k=0;k<3;k++)ell('#ff9262',s*(.33+k*.054),1.38,.621,.032,.071,.027,-.34)
   });curve(ice,.019,[-.113,1.435,.637],[0,1.388,.637],[.113,1.435,.637]);break
  case 2:
   bow(-.45,2.03,.31,base||'#ea3b6a',1.22)
   pair(s=>ell('#ff988c',s*.405,1.445,.496,.142,.059,.04))
   for(let i=0;i<3;i++)ell('#9de46a',-.61+i*.054,2.08+i*.07,.23,.13,.245,.079,.63)
   break
  case 3:
   pair(s=>{
    for(let i=0;i<3;i++)ell(i===1?ivory:base||gold,s*(.562+i*.058),1.535-i*.12,.29,.17,.295,.142,-s*.92)
   });gem(0,1.944,.405,.088,hot);break
  case 4:
   arc(gold,-.38,2.31,.51,.163,.036,14,.66,5.62);star(-.315,2.318,.52,.067,ice)
   pair(s=>{curve(gold,.014,[.65*s,1.92,.32],[.68*s,1.77,.35],[.65*s,1.63,.41]);gem(.65*s,1.59,.42,.057,tint)});break
  case 5:
   for(let j=-1;j<=1;j++)gem(j*.135,2.358-.03*Math.abs(j),.302,.065,j?hot:tint)
   pair(s=>{ell('#ffb474',s*.438,1.658,.574,.12,.07,.038);ell(gold,s*.61,1.49,.189,.15)});break
  case 6:
   pair(s=>{curve('#a45c28',.025,[s*.48,1.001,.324],[s*.483,1.39,.32],[s*.476,2.115,.316]);ell(gold,s*.487,2.03,.35,.067)})
   for(let j=0;j<2;j++)curve(j?ivory:'#ba5221',.024,...Array.from({length:13},(_,i)=>[.571*Math.sin(i*.25-1.5),2.028+j*.054,.57*Math.cos(i*.25-1.5)]))
   break
  case 7: case 8: case 11:
   if(id===8)star(0,2.661,.342,.069,base||hot)
   else pair(s=>{arc(gold,.326*s,2.187,.056,.066,.018,10);gem(s*.326,2.104,.074,.048,tint)})
   break
  case 9:
   curve(gold,.027,[-.589,2.092,.316],[0,2.162,.328],[.589,2.092,.316])
   arc(gold,0,2.001,.35,.092,.026);ell(ink,0,2.01,.35,.119,.12,.08);line(ink,.06,[0,2,.36],[0,1.90,.36])
   pair(s=>{for(let j=0;j<2;j++)ell(gold,s*.573,1.043+j*.854,.35,.082)});break
  case 10:
   pair(s=>{ell(ink,s*.577,1.813,.033,.236,.439,.427);ell(base||'#21ced1',s*.608,1.83,.076,.247,.376,.36);plume(.615*s,1.937,.056,.71,gold,s)})
   break
  case 12:
   for(let i=0;i<12;i++){const a=i*Math.PI/6;ell(i%3?metal:gold,.68*Math.sin(a),1.64+.68*Math.cos(a),.316,.08,.092,.076)}
   pair(s=>{line(gold,.049,[s*.17,2.318,.032],[s*.44,2.436,.032]);ell(gold,s*.48,2.485,.036,.122)})
   break
  case 13: case 15: case 34:
   pair(s=>{
    const y=id===13?1.608:id===15?1.71:1.655,x=id===13?.544:id===15?.695:.69
    ell(ink,x*s,y,.067,.264,.46,.443)
    ell(id===15?'#de65ff':tint,(x+.033)*s,y,.103,.29,.317,.296)
    for(let j=-1;j<=1;j++)line(ivory,.026,[s*(x+.053),y+j*.082,.243],[s*(x-.037),y+j*.082,.243])
   })
   if(id===15)for(let n=0;n<4;n++)ell(n===0?hot:ice,-.35+n*.095,1.253,.444,.051)
   if(id===34)curve(ice,.016,[-.43,2.023,.351],[0,2.047,.39],[.43,2.023,.351])
   if(id===13)pair(s=>arc(ink,.242*s,2.492,.093,.055,.019,9))
   break
  case 14:
   for(const [x,y,r] of [[-.62,2.12,.145],[-.775,2.395,.068],[.63,2.251,.103]]){
    arc(ice,x,y,0,r,.018);arc(edge,x,y,.01,r*.75,.019,5,.86,2.79)
   }break
  case 16:
   pair(s=>{for(let i=0;i<3;i++)ell(i===1?'#a5ee31':'#4a9e39',s*(.844+i*.076),1.222+i*.217,.26,.192,.446,.218,-s*.865)})
   break
  case 17: case 18:
   if(id===17){
    ell('#a01439',.385,2.411,.057,.332,.343,.342);ell('#ff3854',.376,2.46,.096,.294,.25,.307)
    curve('#305934',.023,[.413,2.51,.099],[.46,2.71,.072],[.582,2.826,.051])
    ell('#48c75c',.555,2.77,.089,.25,.109,.103,.41)
    ell(edge,.356,2.518,.23,.074)
   }else{
    pair(s=>{ell(ink,s*.562,1.815,.03,.29,.543,.585);ell(tint,s*.602,1.818,.085,.289,.38,.468)})
    curve(ink,.066,[-.675,1.884,0],[-.604,2.371,.016],[0,2.536,.071],[.621,2.341,.033],[.669,1.902,0])
   }break
  case 19:pair(s=>{ell(base||hot,s*.202,2.566,.083,.306,.684,.275,-s*.42);ell(gold,s*.164,2.509,.16,.233,.453,.227,-s*.51)});break
  case 20:case 21:case 22:
   pair(s=>{
    const x=id===22?.685:id===20?.58:.447,y=id===22?1.804:id===20?1.823:1.994
    for(let k=0;k<3;k++)line(k===1?ivory:tint,.063,[s*x,y-k*.117,.162],[s*(x+.24-.032*k),y+.186-k*.162,-.123])
    ell(ink,s*x,y-.1,.12,.193,.302,.298);ell(tint,s*x,y-.1,.255,.106,.142,.055)
   })
   if(id===21)gem(0,2.38,.301,.086,hot)
   if(id===22)arc('#ea81ff',0,1.793,.414,.381,.023,22,.342,2.8)
   break
  case 23:
   pair(s=>{ell('#ff827d',.52*s,1.429,.58,.183,.094,.077);for(let j=0;j<3;j++)ell(ivory,s*(.712+j*.054),1.716+j*.113,.25,.084)})
   bow(-.48,2.024,.31,base||'#40b399',1.05);break
  case 24:
   curve(base||'#ff4739',.048,[0,2.24,0],[-.03,2.55,0],[.22,2.721,0])
   ell(gold,.249,2.755,0,.207);ell(ivory,.205,2.795,.068,.071)
   pair(s=>{for(let j=0;j<3;j++)ell('#ff825d',s*(.389+.045*j),1.517,.637-j*.016,.043,.084,.034,-.39)})
   break
  case 25:
   pair(s=>{curve(gold,.019,[s*.604,1.71,.194],[s*.65,1.562,.275],[s*.637,1.391,.267]);gem(s*.638,1.342,.261,.091,ice)})
   gem(0,2.468,.245,.085,tint);break
  case 26:
   pair(s=>{ell('#ffa45a',s*.498,1.503,.603,.188,.1,.044)})
   ell(ink,-.278,2.34,.09,.528,.185,.435,.12);ell('#284069',-.271,2.422,.056,.47,.29,.405,.173)
   star(-.28,2.398,.268,.071,tint);break
  case 27:
   bow(.498,2.043,.234,base||'#117777',1.1)
   curve(gold,.02,[.347,2,.245],[.512,1.85,.386],[.63,1.772,.226])
   arc(gold,.624,1.707,.226,.063,.019);break
  case 28:
   plume(-.515,2.274,.18,1.21,base||'#d74263',-1);gem(-.471,2.071,.334,.088,gold);break
  case 29:
   pair(s=>plume(s*.676,1.95,.049,.91,base||ice,s));break
  case 30:
   pair(s=>{for(let n=0;n<3;n++)ell(n===1?gold:base||'#9062e7',s*(.575+n*.05),1.89-n*.143,.026,.188,.344,.338,-s*.46)})
   break
  case 31:
   for(let k=0;k<5;k++){const a=k*1.2566;ell(ivory,-.547+.133*Math.cos(a),1.966+.133*Math.sin(a),.29,.141,.178,.089,a)}
   gem(-.547,1.966,.322,.091,gold);break
  case 32:
   pair(s=>{arc(gold,s*.67,1.507,.096,.113,.02);ell(ivory,.67*s,1.401,.126,.106)})
   for(let j=0;j<5;j++){const a=(j-2)*.7;ell(j===2?ivory:'#ffcf98',-.438+.122*Math.sin(a),2.049+.121*Math.cos(a),.377,.09,.209,.069,-a)}
   break
  case 33:
   pair(s=>{for(let j=0;j<3;j++)ell([ice,'#d8a7ff',ivory][j],s*(.676+j*.064),1.68-j*.177,.081,.141,.412,.128,-s*.83)})
   gem(0,2.19,.468,.079,tint);break
  case 36:pair(s=>{star(s*.712,1.747,.051,.115,tint);gem(.692*s,1.526,.056,.057,ice)});break
  }
 })
 if([0,1,2,3,7,8,10,11,17,18,19,20,21,23,28,29,34].includes(id)){
  layer(o.body,'body',({ell,line,curve,pair,arc,gem,star,plume,bow,cloth})=>{
   if([0,2,3,10,19,21,29].includes(id)){
    const y=({0:1.051,2:1.015,3:1,10:1.014,19:1.454,21:1.278,29:1.102})[id]
    const color=base||({0:'#e32338',2:'#b23d75',3:'#9e3028',10:'#00899f',19:'#7c241e',21:'#df5124',29:'#0a82ae'})[id]
    const side=id===2?1:-1
    for(let j=0;j<2;j++)cloth(color,gold,side,y,j)
    if([0,2,3].includes(id))gem(-.224,y-.034,.433,.088,tint)
    if(id===19)star(0,y-.011,.307,.116,gold)
   }
   if(id===1||id===34){
    for(let j=-2;j<=2;j++)line(j?ice:ivory,.031,[j*.08,.74,.388],[j*.08,.78+.066*(3-Math.abs(j)),.391])
   }
   if([7,8,11].includes(id)){
    pair(s=>{curve(gold,.018,[.298*s,1.483,.154],[.26*s,1.194,.324],[.121*s,.936,.298]);ell(tint,s*.328,1.354,.248,.083)})
    gem(0,1.113,.329,.076,tint)
   }
   if(id===17)bow(0,1.067,.589,'#b92356',1.24)
   if(id===18)pair(s=>line(tint,.049,[s*.342,1.106,.544],[s*.12,.91,.559]))
   if(id===20)pair(s=>{for(let j=0;j<3;j++)ell(j?metal:ice,.62*s,1.266-j*.102,.171,.43,.14,.454,-s*.099)})
   if(id===23)bow(0,.887,.741,base||'#329b77',1.688)
   if(id===28)for(let n=0;n<12;n++){
    const a=n*Math.PI/6
    ell(ivory,.431*Math.cos(a),.937+.431*Math.sin(a),.941,.048)
   }
  })
 }
 // Reuse the same bevels across the newer rigs and their outfits.
 if(!small)o.a.traverse(m=>{
  if(!m.isMesh||!m.material?.isMeshStandardMaterial)return
  if(m.geometry===geometries.box&&!m.material.map)m.geometry=round61()
  if(m.geometry===geometries.orb&&m.scale.x>.46)m.geometry=geometries.fine61??=new T.SphereGeometry(.5,36,24)
 })
 return o
}

function iris60Legacy802({oval},x,y,z,r,col){
 oval('#231c22',x,y,z,r*2.18,r*2.19,r*.49)
 oval(col,x,y,z+r*.13,r*1.86,r*1.89,r*.43)
 oval('#110f1c',x,y+.04*r,z+.34*r,r*1.14,r*1.32,r*.27)
 oval('#ffffff',x-.31*r,y+.36*r,z+.46*r,.52*r,.52*r,.18*r)
 oval('#ebfdff',x+.39*r,y-.3*r,z+.42*r,.19*r,.2*r,.16*r)
}
