'use strict';
function britoDiscModel(parent,c='#32e8f5'){
 const g=group(parent);
 shape(g,'cyl','#142531',0,0,0,.91,.13,.91);
 shape(g,'cyl',c,0,.06,0,.88,.10,.88,true);
 shape(g,'cyl','#173f55',0,.12,0,.65,.075,.65);
 shape(g,'cyl',c,0,.165,0,.32,.05,.32,true);
 const geo=geometries.britoDiscRing921??=new T.TorusGeometry(.32,.026,6,28);
 const mat=materials['britoDiscRing921'+c]??=new T.MeshBasicMaterial({color:'#e5ffff'});
 const r=new T.Mesh(geo,mat);r.rotation.x=Math.PI/2;r.position.y=.145;g.add(r);
 for(let i=0;i<4;i++){const a=i*Math.PI/2,q=shape(g,'box','#effcff',Math.cos(a)*.39,.13,Math.sin(a)*.39,.16,.06,.085,true);q.rotation.y=-a;}
 g.userData.britoDiscAnimate=t=>{r.scale.setScalar(.96+.05*Math.sin(t*12));};return g;
}
// Brito is built in the same original humanoid renderer as Jone, KTRAK and Laranja.
function britoRig(parent,skin=0,evolved=false,matchStyle=false){
 return heroico702(parent,58,skin,!!(matchStyle||parent.isGroup||(typeof scene!=='undefined'&&parent===scene)),evolved);
}
