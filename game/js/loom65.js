'use strict'
// The same ten joints drive the underlayer, the outer panels and their trim.
// Angles start at the sternum. A clipped angular domain makes an open garment.
function loom65(id,skin,small,height,spanWidth){
 const PI=Math.PI,tau=PI*2,cos=Math.cos,sin=Math.sin,abs=Math.abs
 const [neck,hip]=anatomy62[id].map(n=>n/100)
 const [coat,sleeve,pants,shoes,hair,accent,tag]=swatches65[id+'-'+skin]||swatches65[id+'-0']
 const carton=id===17||id===18,unit=[6,9,17,18,22,26].includes(id)
 const mech=[1,9,13,15,20,21,22,24].includes(id)
 const plate=mech||[28,31,32,33,41,47].includes(id)||/armor|gladiator|knight|robot|motocross|cyber|samurai|warrior/.test(tag)
 const long=[4,5,25,37,38,39,40,42,43,44,45,49].includes(id)||id===7&&![4,5].includes(skin)||id===27||/cloak|mantle|cape|king|royal|wizard|robe|gown|wraith|emperor|monk|priest/.test(tag)
 const skinColor=[7,8,11,25,29,32,46,53].includes(id)?0x985d40:0xc28c71
 const bare=[7,8,11,25,29,30,32,36,37,38,42,44,45,46,48,49,50,51,53].includes(id)
 const metal=/gold|crown|royal|solar|emperor/.test(tag)?0xffcb66:mech?0xb4c6d1:id===18?0x994ec7:id===17?0xffdfa6:0xc19a62
 const edge=plate?metal:accent
 const blend=(a,b,v)=>{let n=Math.min(1,Math.max(0,(v-a)/(b-a)));return n*n*(3-2*n)}
 const colorCache=new Map()
 const color=k=>{if(!colorCache.has(k))colorCache.set(k,new T.Color(k));return colorCache.get(k)}
 const buffer=()=>({pos:[],uv:[],fabric:[],bones:[],weights:[],ix:[],joins:[]})
 const core=buffer(),wear=buffer(),trim=buffer()
 function finish(buf){
  const g=new T.BufferGeometry()
  for(const [name,arr,n] of [['position',buf.pos,3],['uv',buf.uv,2],['skinWeight',buf.weights,4],['fabric65',buf.fabric,4]])g.setAttribute(name,new T.Float32BufferAttribute(arr,n))
  g.setAttribute('skinIndex',new T.Uint16BufferAttribute(buf.bones,4));g.setIndex(buf.ix);g.computeVertexNormals()
  const normal=g.attributes.normal,one=new T.Vector3(),two=new T.Vector3()
  for(const [a,b] of buf.joins){
   one.fromBufferAttribute(normal,a).add(two.fromBufferAttribute(normal,b)).normalize()
   normal.setXYZ(a,one.x,one.y,one.z);normal.setXYZ(b,one.x,one.y,one.z)
  }
  return g
 }
 // Rings are sampled separately for each piece. Return edges close the fabric at
 // cuffs, necklines, boots and hems. Adjacent panels share joint weights.
 function cut(part,buf,from,to,steps,tint,expand,options={}){
  const {a,b,joint,next,pivot,profile,role}=part
  const {gap=0,thickness=0,wrinkle=0,plain=false,fold=0,angle=0}=options
  const count=gap>2.6?4:small?16:36,full=!gap
  const add=(v,f,offset,inside)=>{
    const theta=angle+gap+v*(tau-gap*2),cs=cos(theta),sn=sin(theta)
    const t=a+f*(b-a)
    const [cx,z,rx,rz,u=cx,r=rx,y=t,nose=0,e=1]=profile(t,f)
    const block=e<.5
    const d=block?1/Math.pow(Math.pow(abs(sn),10)+Math.pow(abs(cs),10),.1):1
    const x=sn*d,front=cs*d
    const base=typeof expand==='function'?expand(f,cs,sn):expand
    const wave=wrinkle*(.5*sin(theta*8+f*9)+.33*sin(f*46+4*cs)+.17*sin(17*theta-f*11))
    const lip=base+offset+wave+fold*Math.cos(theta*10)
    const X=cx+x*Math.max(.0001,rx+lip),Z=z+front*Math.max(.0001,rz+lip)+Math.max(cs,0)*nose*Math.exp(-13*x*x)
    const U=.5+(u+r*x)/spanWidth
    // Front and rear artwork end before the tangent. The side is a continuous
    // fabric or hard panel, with its own colour, folds, piping and normal.
    const hideRear=cs<0&&(role==='carton'||skin&&(role==='skull'||unit&&role==='chest'||role==='drape'))
    const ink=role==='arm'?.28:role==='leg'?.65:role==='drape'?.48:1
    const k=plain||inside||hideRear?0:ink*blend(block?.63:role==='skull'?.015:.17,block?.73:role==='skull'?.48:.62,abs(cs))
    const swatch=typeof tint==='function'?tint(f,t,cs,sn):tint
    const rgb=color(swatch)
    const shade=inside?.43:plain?1:role==='arm'||role==='leg'||role==='drape'?.94+.13*sin(theta*9+f*5)*sin(theta*3-f*11):1
    const m=blend(pivot-.036,pivot+.036,t)
    const n=buf.pos.length/3
    buf.pos.push(X*height,(1-t)*height,Z*height)
    buf.uv.push((Math.max(.006,Math.min(.994,U)))*.5,1-y)
    buf.fabric.push(rgb.r*shade,rgb.g*shade,rgb.b*shade,cs<0?-k:k)
    buf.bones.push(joint,next,0,0);buf.weights.push(1-m,m,0,0)
    return n
  }
  const quad=(a,b,c,d)=>buf.ix.push(a,b,c,a,c,d)
  const ring=(f,o=0,inside=false)=>{
   let k=buf.pos.length/3
   for(let i=0;i<=count;i++)add(i/count,f,o,inside)
   if(full)buf.joins.push([k,k+count])
   return k
  }
  const link=(a,b)=>{for(let i=0;i<count;i++)quad(a+i,b+i,b+i+1,a+i+1)}
  let prev,first
  for(let j=0;j<=steps;j++){
   const f=from+(to-from)*j/steps,r=ring(f)
   if(j)link(prev,r);else first=r
   if(!full&&thickness){
    const v=add(0,f,-thickness,true),w=add(1,f,-thickness,true)
    if(j){quad(prev,prev+count+1,v,r);quad(prev+count,r+count,w,prev+count+2)}
   }
   prev=r
  }
  if(thickness){link(ring(from,-thickness,true),first);link(prev,ring(to,-thickness,true))}
 }
 const steps=n=>Math.max(2,Math.ceil(n*(small?.4:1)))
 function band(p,f,w,tint,size,opts={}){
   cut(p,trim,Math.max(0,f-w),Math.min(1,f+w),small?2:4,tint,(v)=>size+.0022*(1-Math.pow((v-f)/w,2)),{plain:true,thickness:.006,...opts})
 }
 function dress(a,b,n,profile,joint,next=joint,pivot=1,role='extra'){
   const p={a,b,profile,joint,next,pivot,role}
   const shrink=(f)=>-.009*Math.min(1,Math.sqrt(Math.max(0,12*f*(1-f))))
   if(role==='carton'){
    const sideColor=(f,t)=>id===18?(f<.15?0x302030:f<.79?0x31153f:0x491f55):f<.28?0xf894ac:f<.61?0xffddbd:0x793824
    cut(p,core,0,1,n,sideColor,0)
    band(p,.025,.021,id===18?0x39233f:0xfad6c4,.004)
    band(p,.966,.029,id===18?0x49285f:0x773f2f,.005)
    return
   }
   if(role==='skull'||role==='extra'){
    const tint=(f,t,c)=>role==='skull'&&bare&&f>.4&&c>-.16?skinColor:[7,11].includes(id)&&!skin?0x21191b:id===8&&!skin?0xede8dd:hair
    cut(p,core,0,1,n,tint,0)
    return
   }
   const arm=role==='arm',leg=role==='leg',chest=role==='chest'
   const block=unit&&chest
   const colour=arm?sleeve:leg?pants:coat
   const under=arm&&bare?skinColor:0x252532
   // Closed inner body and individually tailored trousers, sleeves and boots.
   cut(p,core,0,1,Math.max(6,Math.ceil(n*.52)),under,shrink,{plain:true})
   if(arm){
    const flipped=id===23
    const short=/surfer|capoeira|tracksuit/.test(tag)||id===8&&!skin
    const elbow=short?.38:plate?.69:.78
    const cuff=flipped?1-elbow:elbow
    const puff=plate?.014:.007
    cut(p,wear,flipped?cuff:0,flipped?1:cuff,n,colour,(f)=>.002+puff*blend(0,.17,flipped?1-f:f),{wrinkle:plate?.0009:.0023,thickness:.007})
    cut(p,wear,flipped?0:cuff-.025,flipped?cuff+.025:1,steps(14),short&&bare?skinColor:shoes,.0004)
    band(p,cuff,.022,edge,puff+.005)
    if(!small)for(const shift of [-.12,.12])cut(p,trim,flipped?cuff:.176,flipped?.81:cuff,13,shift>0?coat:edge,puff+.005,{gap:PI-.032,angle:(joint%2?-1:1)*PI*.5+shift,thickness:.003,plain:true})
    if(!short)band(p,flipped?.204:.796,.028,shoes,.007)
    if(plate||carton&&skin||/racer|pilot|samurai|commander|dragon/.test(tag)){
     const pad=(f)=>.013+.012*Math.sin(Math.PI*blend(.04,.34,flipped?1-f:f))
     cut(p,trim,flipped?.66:.04,flipped?.96:.34,steps(9),colour,pad,{plain:true,thickness:.013,gap:.57,angle:joint%2?-1.45:1.45})
     band(p,flipped?.7:.3,.013,metal,.02)
    }
   }else if(leg){
    const boot=plate?.56:long?.65:.76
    cut(p,wear,0,boot+.014,n,colour,.004,{thickness:.007,wrinkle:.0026})
    if(!small)cut(p,trim,.19,boot,18,coat,.0076,{plain:true,gap:PI-.046,angle:(joint%2?-1:1)*PI*.5,thickness:.003})
    if(plate)cut(p,trim,.394,.54,steps(8),coat,f=>.009+.01*sin((f-.394)*21),{gap:2.33,angle:PI,thickness:.009,plain:true})
    cut(p,wear,boot,1,steps(18),shoes,f=>.007*(1-blend(.93,1,f)),{thickness:.006,wrinkle:.0012})
    band(p,boot,.017,plate?metal:shoes,.012)
    band(p,.961,.02,0x1b171b,.006)
    if(plate)band(p,.49,.032,coat,.01)
   }else if(chest){
    const hem=block?.975:long?.83:.893
    const coatFit=(f,c,s)=>block?.001:.006+.009*blend(.06,.32,f)+.005*blend(.67,.88,f)
    if(block){
     cut(p,wear,0,1,n,colour,.001)
     band(p,.927,.024,edge,.006)
    }else{
     cut(p,wear,0,1,n,colour,0)
     const split=long||/hoodie|jacket|suit|pilot|robe/.test(tag)||[0,7,8,11,15].includes(id)
     const gap=split?.38:0
     cut(p,wear,.076,hem,n,colour,coatFit,{gap,wrinkle:plate?.0008:.0021,thickness:.013})
     band(p,hem-.012,.011,coat,.022,{gap})
     if(split)for(let sign of [-1,1]){
      cut(p,trim,.12,hem,steps(21),edge,coatFitPlus,{angle:PI+sign*(gap+.024),gap:PI-.037,plain:true,thickness:.004})
     }
     function coatFitPlus(f,c,s){return coatFit(f,c,s)+.0036}
     const belt=mech?.75:.726
     band(p,belt,.047,plate?steelColor():0x34252a,.022)
     if(!small){
      band(p,belt+.04,.005,metal,.024)
      cut(p,trim,belt-.049,belt+.049,4,metal,.031,{plain:true,thickness:.011,gap:PI-.154,angle:PI})
      cut(p,trim,belt-.029,belt+.029,3,coat,.035,{plain:true,thickness:.005,gap:PI-.093,angle:PI})
      for(let i of [-1,1])cut(p,trim,belt-.071,belt+.068,6,shoes,.033,{plain:true,thickness:.015,gap:PI-.126,angle:PI+i*1.19})
     }
     if(!small||long){
      const collar={...p,profile(t,f){
       const [x,z,rx,rz]=profile(a+.195*(b-a),.195)
       return [0,z,rx*(.82+f*.24),rz*(.99+.09*f)]
      }}
      cut(collar,trim,.079,.215,7,coat,.011,{plain:true,gap:.5,thickness:.012})
      band(collar,.091,.009,edge,.014,{gap:.5})
     }
    }
   }
 }
 function steelColor(){return 0x3c424b}
 function cape(radius,waist,tip,solid=false){
   const p={a:waist,b:tip,joint:0,next:0,pivot:1,role:'drape',profile(t,f){
    const r=radius+.025+(.101+(skin%3)*.011)*f
    return [0,-.018-(solid?.035:.113)*f,r,.121+.073*f,0,r*.87,t]
   }}
   const gap=solid?0:long?.98:1.55
   cut(p,wear,0,1,steps(21),coat,.005,{gap,wrinkle:.002,fold:.009,thickness:.011})
   band(p,.982,.009,edge,.007,{gap,fold:.009})
   if(gap&&!small)for(const dir of [-1,1])cut(p,trim,0,1,18,edge,.008,{gap:PI-.021,angle:PI+dir*(gap+.02),plain:true,fold:.009,thickness:.008})
 }
 function collect(){return {geo:finish(core),garment:finish(wear),details:finish(trim)}}
 return {dress,cape,collect,long,plate,coat,metal,edge,tag}
}
