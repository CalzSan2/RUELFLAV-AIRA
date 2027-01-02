'use strict';
// A ground ring and a separate zigzag bolt, matching the authoritative impact locations.
function britoElectricModel(parent,q){
 const a=group(parent),c=q.color,base=group(a);
 const geo=geometries.britoFieldCircle??=new T.CircleGeometry(1,64);
 const floor=new T.Mesh(geo,new T.MeshBasicMaterial({color:c,transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide}));floor.rotation.x=-Math.PI/2;floor.position.y=.085;floor.scale.setScalar(q.r);base.add(floor);
 const outer=ring(base,q.r,c,.85,.075);outer.position.y=.115;
 const inner=ring(base,q.r*.74,c,.48,.025);inner.position.y=.12;
 const center=ring(base,.28,'#edffff',.9,.045);center.position.y=.13;
 const sparks=group(base);
 const rays=Array.from({length:12},(_,i)=>{
  const x=shape(sparks,'gem',i%3===0?'#efffff':c,0,.23,0,.11,.24,.11,true);return x;
 });
 const markers=(q.kind==='storm'?q.strikes:[{x:q.x,z:q.z,r:q.r,at:q.hitAt}]).map((v,i)=>{
  const g=group(a,v.x-q.x,0,v.z-q.z);const warning=ring(g,v.r,q.kind==='storm'?'#ffe581':c,.95,.055);warning.position.y=.17;
  const pulse=ring(g,v.r*.80,'#ffffff',.8,.035);pulse.position.y=.18;
  const bolt=group(g);
  const coords=[[0,.22,0],[.17,1.12,-.12],[-.38,2.05,.15],[.36,3.25,-.19],[-.25,4.35,.09],[.27,5.65,.25],[-.12,7.4,-.15]];
  for(let j=1;j<coords.length;j++){
   const p=new T.Vector3(...coords[j-1]),r=new T.Vector3(...coords[j]),d=r.clone().sub(p);
   for(const [width,color] of [[.20,c],[.078,'#f6ffff']]){
    const seg=shape(bolt,'box',color,0,0,0,width,d.length(),width,true);
    seg.position.copy(p.clone().add(r).multiplyScalar(.5));seg.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());
   }
  }
  const impact=shape(g,'orb',c,0,.22,0,.5,.18,.5,true);
  return {g,warning,pulse,bolt,impact,at:v.at};
 });
 a.position.set(q.x,0,q.z);
 a.userData.britoElectricAnimate=(v,now,t)=>{
  const field=v.kind==='field',age=Math.max(0,now-v.start),remaining=Math.max(0,v.until-now);
  inner.scale.setScalar(field?Math.max(.22,1-age/.65):1+.06*Math.sin(t*5));center.scale.setScalar(1+.18*Math.sin(t*12));
  sparks.rotation.y=-t*1.9;
  rays.forEach((m,i)=>{const d=field?v.r*(.25+.75*(1-(age*1.7+i*.083)%1)):v.r*(.84+.12*Math.sin(t*4+i));const b=i*Math.PI/6;
   m.position.set(Math.cos(b)*d,.24+.08*Math.sin(t*10+i),Math.sin(b)*d);m.rotation.y=b;});
  base.visible=remaining>0;
  markers.forEach((m,i)=>{const hit=field?v.fired:v.strikes[i]?.fired,delta=now-m.at;
   m.g.visible=delta>=-(field?.7:.43)&&delta<.40;
   m.warning.visible=!hit;m.pulse.visible=!hit;m.pulse.scale.setScalar(Math.max(.1,-delta/(field?.65:.43)));
   m.bolt.visible=!!hit&&delta<.23;m.bolt.rotation.y=i*1.7+delta*2;
   m.impact.visible=!!hit&&delta<.35;m.impact.scale.setScalar(1+Math.max(0,delta)*4);
  });
 };a.userData.britoElectricAnimate(q,q.start,0);return a;
}
function britoRig(parent,skin=0,evolved=false,matchStyle=false){
 return heroico702(parent,58,skin,!!(matchStyle||parent.isGroup||(typeof scene!=='undefined'&&parent===scene)),evolved);
}
