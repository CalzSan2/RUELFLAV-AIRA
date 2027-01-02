'use strict';
(()=>{
 const make=(s,p,u,superShot,boost,mod)=>{
  const a=Number.isFinite(u?.a)?u.a:p.angle||0,speed=superShot?17:15,
   scale=p.boss?1.5:A.survival(s.mode)?.56:1,evo=!!p.evolved;
  const b={id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:Math.cos(a)*speed,vz:Math.sin(a)*speed,r:superShot?(evo?.62:.48):.27,
  life:superShot?(evo?2:1.6)+(boost?.4:0):A.heroes[A.britoId].range/speed,
  damage:(superShot?1650:1050)*scale,power:superShot,color:evo?'#ffce63':'#33ebff',
  britoDisc:true,britoSuper:superShot,britoRebounds:(superShot?(evo?4:3)+(boost?1:0):(evo?2:1)+(mod?.britoBounce||0)),
  britoAmplify:evo?1.4:1.3,bounce:true,hits:{},ticket:superShot?null:{},...A.shvSourceFields(p)};
  s.shots.push(b);return b;
 };
 A.britoBasic=(s,p,u,mod)=>make(s,p,u,false,false,mod);
 A.britoSuper=(s,p,boost,u)=>make(s,p,u,true,boost,null);
 A.britoRebound=(s,b)=>{if(b.britoRebounds<=0)return false;b.britoRebounds--;if(!b.britoSuper&&!b.britoCharged){b.britoCharged=true;b.damage*=b.britoAmplify;b.color='#fff283';}A.fx(s,b,b.color,.63);return true};
 A.britoAim=(s,p,u={},power=false)=>{
  const a=Number.isFinite(u.a)?u.a:p.angle||0,e=!!p.evolved,boost=power&&!!p.armed,step=.12,r=power?(e?.62:.48):.27;
  let x=p.x,z=p.z,dx=Math.cos(a),dz=Math.sin(a),left=power?17*((e?2:1.6)+(boost?.4:0)):A.heroes[A.britoId].range,
   bounces=power?(e?4:3)+(boost?1:0):(e?2:1)+(p.gearReady65>s.t?1:0);
  const points=[{x,z}],blocked=(x,z)=>Math.abs(x)>s.W||Math.abs(z)>s.H||A.solid(s,x,z,r*.65,p.team);
  while(left>0){const d=Math.min(step,left);left-=d;const nx=x+dx*d,nz=z+dz*d;
   if(blocked(nx,nz)){if(bounces--<=0)break;if(blocked(nx,z))dx=-dx;else dz=-dz;continue;}
   x=nx;z=nz;points.push({x,z});
  }return [{kind:'curve',points,r}];
 };
 A.britoHit=(s,b,p,v)=>{const hp=v.hp;A.hit(s,v,p,b.damage,b.ticket);if(b.britoSuper){b.hits[v.id]=true;if(v.hp<hp&&!v.dead&&!v.box&&!v.vault&&!v.boss)A.push(s,v,Math.atan2(b.vz,b.vx),1.6);A.fx(s,v,b.color,1.1);return true;}return false;};
})();
