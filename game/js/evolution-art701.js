'use strict'
// Os adornos seguem os ossos do modelo já vestido. O enquadramento usa as proporções de cada Xunk.
function evolveRig701(o,id){
 const [,motif,color]=A.evoForms[id],metal='#39216e',light='#f5ebff',edge='#ce85ff',gold='#ffce75'
 o.a.updateMatrixWorld(true)
 const body=new T.Box3().setFromObject(o.a)
 const face=new T.Box3().setFromObject(o.head)
 const height=body.max.y-body.min.y
 const unit=A.clamp(height/2.72,.72,1.28)
 const w=A.clamp((face.max.x-face.min.x)/2,.44*unit,.91*unit)
 const y=A.clamp(face.max.y||0,body.min.y+height*.73,body.max.y)
 function anchor(joint,x,y,z){
  const parent=group(joint)
  const local=new T.Matrix4().copy(joint.matrixWorld).invert().multiply(new T.Matrix4().makeTranslation(x,y,z))
  local.decompose(parent.position,parent.quaternion,parent.scale)
  parent.scale.multiplyScalar(unit)
  return parent
 }
 function shard(g,x,y,z,size,angle,c=color){
  const socket=group(g,x,y,z)
  socket.rotation.z=angle
  shape(socket,'gem',metal,0,0,0,size*.6,size,size*.54)
  shape(socket,'gem',c,0,size*.065,size*.055,size*.48,size*.94,size*.5)
  shape(socket,'gem',light,-size*.04,size*.04,size*.19,size*.13,size*.63,size*.15,true)
  return socket
 }
 const crest=anchor(o.head,0,y-.14*unit,0),frame=anchor(o.body,0,body.min.y+height*.49,-.38*unit)
 const wing=[],sides=[-1,1]
 const mode=['horn','flame','bolt','plume'].includes(motif)
 const radial=['sun','halo','flower','bubble'].includes(motif)
 const top=anchor(o.head,0,y-.13*unit,0)
 for(const sign of sides){
  const x=sign*w/unit
  const pauldron=group(frame,sign*Math.max(.48,Math.min(.75,w/unit)),.02,.29)
  shape(pauldron,'gem',metal,0,.04,.04,.61,.56,.7)
  shape(pauldron,'gem',color,.03*sign,.13,.11,.52,.44,.54)
  shape(pauldron,'gem',gold,0,.05,.4,.15,.26,.16,true)
  const blade=group(frame,sign*.45,.09,-.13)
  wing.push(blade)
  if(motif==='tower'){
   const side=group(blade,sign*.48,.05,0)
   side.rotation.z=-sign*.14
   shape(side,'box',metal,0,0,0,.54,1.45,.32)
   shape(side,'box',color,0,0,.17,.41,1.25,.07)
   for(const x of [-.19,.19])shape(side,'box',gold,x,.75,0,.15,.32,.34)
   shard(side,0,.08,.22,.47,0,edge)
  }else if(motif==='nib'){
   for(let j=0;j<(id===6?3:2);j++){
    const tip=group(blade,sign*(.38+.14*j),.44-j*.34,0)
    tip.rotation.z=-sign*(.34+j*.48)
    shape(tip,'cyl',metal,0,0,0,.25,1.18,.25)
    shape(tip,'cyl',color,0,.26,0,.27,.54,.27)
    shape(tip,'cone',gold,0,.72,0,.27,.38,.27)
    shape(tip,'cone',light,0,.91,0,.1,.14,.1,true)
   }
  }else if(motif==='bubble'||motif==='flower'){
   for(let j=0;j<4;j++){
    const a=1.3-j*.71,r=.47-j*.054
    const x=sign*(.25+Math.cos(a)*.46),y=Math.sin(a)*.74
    const scale=motif==='flower'?1.9:1
    shape(blade,'orb',j%2?edge:color,x,y,0,r,r*scale,r*.78).rotation.z=sign*(a-1.57)
    shape(blade,'orb',light,x-.04,y+.07,r*.34,r*.29,r*.29,.08,true)
   }
  }else if(motif==='antenna'){
   for(let j=0;j<3;j++){
    const x=sign*(.4+j*.18),v=id===28?[.72,1.02,.51][j]:.92-j*.19
    shape(blade,'box',metal,x,.16,0,.19,v+.18,.19)
    shape(blade,'box',j%2?edge:color,x,.27,.1,.12,v,.1,true)
    if(id===28)shape(blade,'orb',gold,x-.07,.23+v*.5,.11,.28,.2,.15)
   }
   shard(blade,sign*.62,-.5,.1,.38,0)
  }else if(motif==='sun'||motif==='halo'){
   const disk=ring(blade,.64,color,.98,.065)
   disk.rotation.x=1.57;disk.position.set(sign*.26,.29,0)
   for(let i=0;i<4;i++){
    const a=(i-1.5)*.93
    shard(blade,sign*(.26+.65*Math.cos(a)),.29+.65*Math.sin(a),.08,motif==='sun'?.58:.33,sign*(a-1.57),i%2?color:gold)
   }
  }else if(motif==='bolt'){
   for(const j of [0,1]){
    const rod=group(blade,sign*(.4+.33*j),.58-j*.42,0)
    rod.rotation.z=-sign*.5
    shape(rod,'box',gold,0,0,0,.14,.89,.17)
    shard(rod,0,.43,.06,.55,0)
    shape(rod,'box',color,0,-.41,.05,.55,.15,.19,true)
   }
  }else if(motif==='horn'){
   const fang=group(blade,sign*.55,.18,0)
   fang.rotation.z=-sign*.42
   shape(fang,'gem',metal,0,.02,0,.71,1.36,.51)
   shape(fang,'cone',color,0,.49,.01,.41,.98,.41)
   for(const j of [-1,0,1])shape(fang,'box',j?gold:light,0,j*.18,.19,.44,.06,.09,true)
  }else{
   const feathers=motif==='plume'?4:3
   for(let i=0;i<feathers;i++){
    const length=(mode?1.29:1.02)-i*.16
    const a=sign*(.42+i*.37)
    const feather=group(blade,sign*(.14+i*.095),-.19*i,-i*.042)
    feather.rotation.z=-a
    shape(feather,'gem',metal,0,length*.36,0,.38,length+.18,.26)
    shape(feather,'gem',i%2?(motif==='flame'?gold:edge):color,0,length*.46,.05,.29,length,.2)
    shape(feather,'gem',i%2?light:gold,0,length*.55,.145,.07,length*.78,.06,true)
   }
  }
  if(radial){
   for(let i=0;i<3;i++){
    const a=(i+1)*.52
    const px=sign*Math.sin(a)*.8,py=Math.cos(a)*.86-.4
    if(motif==='bubble'||motif==='flower'){
     shape(crest,'orb',i%2?edge:color,px,py,-.29,.37,motif==='flower'?.62:.36,.32).rotation.z=-a*sign
     shape(crest,'orb',light,px+.04,py+.05,-.13,.08,.08,.05,true)
    }else shard(crest,px,py,-.27,motif==='sun'?.52:.33,-sign*a,i%2?edge:color)
   }
  }else if(motif==='tower'){
   for(let i=0;i<2;i++)shape(crest,'box',i?gold:metal,x*.8,.06+i*.15,0,.32-i*.055,.5-i*.26,.4)
   shard(crest,x*.79,.12,.22,.3,0)
  }else if(motif==='antenna'){
   const aerial=group(crest,x*.7,.01,0);aerial.rotation.z=-sign*.43
   shape(aerial,'cyl',gold,0,.21,0,.074,.55,.074)
   shard(aerial,0,.54,0,.38,0)
  }else if(motif==='nib'){
   shape(crest,'cone',gold,x*.79,.24,0,.3,.65,.3).rotation.z=-sign*.25
   shape(crest,'cone',metal,x*.86,.53,0,.12,.23,.12)
   shard(crest,x*.8,.06,.15,.28,0)
  }else{
   const spike=group(crest,x*.68,.01,.02)
   spike.rotation.z=-sign*(motif==='horn'?.77:motif==='plume'?.97:.48)
   shard(spike,0,.24,0,.77,.05,color)
   if(motif==='horn'||motif==='bolt')shard(spike,-sign*.1,.54,0,.45,sign*.76,gold)
   if(motif==='flame'||motif==='plume')shard(spike,sign*.22,.04,-.02,.55,-sign*.46,edge)
  }
 }
 const tier=group(top,0,.04,.43)
 for(const sign of sides){
  const rail=shape(tier,'box',gold,sign*.24,.01,0,.55,.086,.12)
  rail.rotation.z=sign*.31
  rail.rotation.y=sign*.43
 }
 shard(tier,0,.09,.16,.53,0,color)
 const orbit=group(frame,0,.1,.42)
 for(let j=0;j<3;j++){
  const a=j*2*Math.PI/3
  const gem=shape(orbit,'gem',j===0?color:edge,Math.cos(a)*1.05,.06+j*.19,Math.sin(a)*.84,.14,.26,.14,true)
  gem.rotation.z=.4
 }
 o.animate701=t=>{
  orbit.rotation.y=t*1.52+id
  orbit.position.y=.09+.09*Math.sin(t*3)
  wing.forEach((v,i)=>v.rotation.y=(i?1:-1)*(.14+.19*Math.sin(t*3+id)))
  tier.position.y=.065+.035*Math.sin(t*4)
 }
 return o
}
function evoField701(s,object){
 for(const q of s.traps701||[]){
  const flower=q.kind==='flower',armed=s.t>=q.ready
  const r=armed?1:.53,c=armed?q.color:'#ddd4fb'
  for(let j=0;j<6;j++){
   const a=j*Math.PI/3+.24*s.t
   const mark=object('trap701:'+q.id+':'+j,flower?'orb':'gem',c,q.x+Math.cos(a)*q.r*.51,.13,q.z+Math.sin(a)*q.r*.51,r*(flower?.58:.33),true)
   mark.rotation.y=-a;mark.scale.y*=.37;mark.scale.x*=1.5
  }
  const crystal=object('trapCore701:'+q.id,flower?'orb':'cone',flower?'#ffdc57':'#38334f',q.x,.36+.07*Math.sin(s.t*5),q.z,.47*r)
  crystal.rotation.y=s.t;crystal.scale.y*=flower?1:1.7
 }
 for(const q of s.evoZones||[]){
  const t=s.t,d=Math.min(1,Math.max(0,q.next-t)/q.interval)
  for(let j=0;j<12;j++){
   const a=t+j*Math.PI/6
   const gem=object('evo701:'+q.id+':'+j,'gem',j%3?q.color:'#fff2d5',q.x+Math.cos(a)*q.r,.08+(.1+.1*Math.sin(a*3))*(1-d),q.z+Math.sin(a)*q.r,.135+.06*(1-d),true)
   gem.rotation.y=-a;gem.scale.z*=1.65
  }
 }
}
