'use strict';
// Fantom couture: retain the animated marionette rig and convex opera mask.
// Lunar and the original remain wholly in the previously approved render path.
const skin803Fantom=(()=>{
 const K=new Map(),M=new Map(),side=[-1,1];
 const mesh=(p,geo,c,x,y,z,w=1,h=1,d=1,em=false)=>{
  const key=c+'/'+em;let mat=M.get(key);
  if(!mat){mat=em?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.68,metalness:.12,side:T.DoubleSide});M.set(key,mat);}
  const q=new T.Mesh(geo,mat);q.position.set(x,y,z);q.scale.set(w,h,d);p.add(q);return q;
 };
 const geo=(key,fn)=>{let q=K.get(key);if(!q){q=fn();K.set(key,q);}return q;};
 const O=(p,c,x,y,z,w,h=w,d=w,em=false)=>mesh(p,geo('orb',()=>new T.SphereGeometry(.5,18,12)),c,x,y,z,w,h,d,em);
 const J=(p,c,x,y,z,w,h=w,d=w,em=false)=>mesh(p,geo('gem',()=>new T.OctahedronGeometry(.5)),c,x,y,z,w,h,d,em);
 const C=(p,c,x,y,z,w,h,d=w)=>mesh(p,geo('rod',()=>new T.CylinderGeometry(.5,.5,1,20)),c,x,y,z,w,h,d);
 const tube=(p,c,r,points,em=false)=>mesh(p,geo(JSON.stringify(['tube',r,points]),()=>new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q))),points.length*4,r,7,false)),c,0,0,0,1,1,1,em);
 function flare(p,c,x,y,z,w,h,d,r=0,em=false){
  const g=geo('flame',()=>{const a=[],ind=[],n=14,k=10;for(let j=0;j<=k;j++){const t=j/k,b=Math.max(.004,.5*Math.sin(Math.PI*(.22+.78*t))*(1-.2*t));for(let i=0;i<n;i++){const v=i*Math.PI*2/n;a.push(b*Math.cos(v)+.2*t*t,t,b*Math.sin(v));}}for(let j=0;j<k;j++)for(let i=0;i<n;i++){const a0=j*n+i,b=j*n+(i+1)%n;ind.push(a0,a0+n,b,b,a0+n,b+n);}for(let i=1;i<n-1;i++){ind.push(0,i,i+1,k*n,k*n+i+1,k*n+i);}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setIndex(ind);g.computeVertexNormals();return g;});
  const q=mesh(p,g,c,x,y,z,w,h,d,em);q.rotation.z=r;return q;
 }
 function panels(p,c,z,top,bottom,width,curve){
  const key=JSON.stringify(['cape',top,bottom,width,curve]);const g=geo(key,()=>{
   const vs=[],idx=[],nx=16,ny=12;
   for(let j=0;j<=ny;j++){const t=j/ny,w=width*(.65+.35*t);for(let i=0;i<=nx;i++){const u=i/nx*2-1;vs.push(u*w,top+(bottom-top)*t+.09*Math.abs(u)*t,z+curve*Math.abs(u)**1.6-.055*Math.sin(u*Math.PI*3)*t);}}
   for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const e=j*(nx+1)+i;idx.push(e,e+1,e+nx+1,e+1,e+nx+2,e+nx+1);}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setIndex(idx);g.computeVertexNormals();return g;
  });return mesh(p,g,c,0,0,0);
 }
 function maskWhite(r,skin){
  const porcelain={2:'#ffd8b8',3:'#e9c7ff',4:'#fff2bd'}[skin];const color=new T.Color(porcelain);
  for(const o of r.head.children){if(!o.isMesh||!o.material?.color?.equals(color))continue;
   if(Math.abs(o.position.x)<.01&&Math.abs(o.position.y-.055)<.01&&Math.abs(o.position.z-.224)<.01){
    // Only the entire convex porcelain plate; not the hair or decoration.
    const k='mask-white';let mat=M.get(k);if(!mat){mat=o.material.clone();mat.color.set('#fff7ef');M.set(k,mat);}o.material=mat;
   }
  }
 }
 function apply(r,id,skin,matchStyle=false,evolved=false){
  if(id!==40||![2,3,4].includes(Number(skin))||!r?.puppet705||r.skin803Fantom)return false;
  skin=Number(skin);const q=r.puppet705,b=r.body,h=r.head,hat=q.ends[4],ctl=q.controller;
  if(!hat||!ctl)return false;
  maskWhite(r,skin);
  const animated=[];
  if(skin===2){
   // Epic Fogo-Fátuo: burning silk tailcoat and a small brazier crown,
   // amber flame veins physically stitched into the lapels and cuffs.
   const coat='#7b2a21',edge='#f6a530',hot='#ffcf56',ember='#f04924',dark='#54202a';
   for(const child of hat.children.slice())if(child.geometry?.type==='OctahedronGeometry')child.visible=false;
   C(hat,dark,0,.61,0,.98,.10,.89);C(hat,edge,0,.68,0,.87,.075,.78);
   for(let j=0;j<5;j++){const a=j*Math.PI*2/5,xx=.27*Math.sin(a),zz=.25*Math.cos(a);const f=group(hat,xx,.70,zz);f.rotation.y=a;
    flare(f,ember,0,0,0,.31,.43+.06*(j%2),.28,.18);
    flare(f,hot,0,.04,.04,.19,.32,.17,-.13,true);animated.push([f,.035]);
   }
   O(hat,edge,0,.19,.43,.31,.18,.11);J(hat,hot,0,.20,.51,.18,.20,.10,true);
   panels(b,coat,-.40,1.19,.22,.54,.19);
   for(const s of side){
    tube(b,edge,.029,[[s*.38,1.24,.37],[s*.43,.96,.39],[s*.36,.70,.34],[s*.29,.44,.27]]);
    const f=group(b,s*.28,.35,-.15);flare(f,ember,0,0,0,.33,.49,.29,s*.28);flare(f,hot,0,.055,.08,.16,.31,.13,s*.19,true);
    const arm=q.arms[s>0?1:0];C(arm.hand,edge,0,.068,0,.30,.065,.28);
    O(arm.arm,dark,s*.045,-.044,0,.38,.32,.37);
    flare(arm.arm,ember,s*.12,-.035,.01,.26,.30,.23,-s*.43);
   }
   for(const s of side){O(ctl,edge,s*.76,0,0,.21,.14,.19);flare(ctl,ember,s*.76,.035,0,.19,.24,.18,-s*.25);}
  }else if(skin===3){
   // Mythic Espectro Abissal: drowned velvet with a luminous pressure collar,
   // finned hat, six flexible dark tendrils tied into the jacket seams.
   const dark='#142439',deep='#233f5e',violet='#9f55e8',cyan='#46dbf7',light='#bfedff';
   for(const child of hat.children.slice())if(child.geometry?.type==='OctahedronGeometry')child.visible=false;
   C(hat,dark,0,.60,0,.95,.10,.87);C(hat,deep,0,.19,0,.95,.12,.87);
   tube(hat,cyan,.023,Array.from({length:25},(_,i)=>{const a=i*Math.PI/12;return [.46*Math.sin(a),.21,.41*Math.cos(a)];}),true);
   for(const s of side){
    const f=group(hat,s*.32,.46,-.10);
    flare(f,deep,0,0,0,.37,.55,.22,-s*.50);flare(f,violet,s*.055,.07,.05,.19,.34,.11,-s*.50);
    tube(hat,cyan,.022,[[s*.25,.17,.30],[s*.37,.30,.31],[s*.37,.46,.26]],true);
    O(hat,light,s*.28,.13,.37,.082,.082,.04,true);
   }
   J(hat,cyan,0,.24,.46,.20,.25,.10,true);
   // Deep collar wraps behind the head without blocking the face.
   tube(b,dark,.14,[[-.46,1.25,.13],[-.44,1.30,-.22],[0,1.34,-.40],[.44,1.30,-.22],[.46,1.25,.13]]);
   tube(b,cyan,.032,[[-.46,1.34,.13],[-.44,1.39,-.22],[0,1.43,-.40],[.44,1.39,-.22],[.46,1.34,.13]],true);
   for(const s of side){
    O(b,deep,s*.42,1.09,-.11,.33,.57,.56);
    for(let j=0;j<3;j++){
     const tent=group(b,s*(.16+j*.12),.63,-.29-j*.025);
     const path=[[0,0,0],[s*.045,-.18,-.06],[s*.11,-.39,-.11],[s*(.16+.03*j),-.61,-.16],[s*(.27+.03*j),-.62-j*.045,-.22]];
     tube(tent,dark,.075,path);tube(tent,j===1?violet:cyan,.023,path.map(([x,y,z])=>[x,y,z+.06]),true);
     O(tent,light,...path[path.length-1],.11,.11,.11,true);animated.push([tent,.055+j*.018]);
    }
    const arm=q.arms[s>0?1:0];O(arm.arm,deep,s*.065,-.045,0,.45,.34,.40);
    C(arm.hand,dark,0,.055,0,.33,.12,.30);C(arm.hand,cyan,0,.095,0,.34,.035,.31);
    for(let i=0;i<3;i++)O(arm.hand,violet,(i-1)*.08,.05,.14,.065,.072,.04,true);
    tube(b,violet,.035,[[s*.40,1.15,.36],[s*.36,.94,.43],[s*.39,.69,.33],[s*.29,.50,.22]],true);
   }
   J(b,cyan,0,.95,.54,.26,.31,.11,true);O(b,dark,0,.95,.49,.34,.36,.14);
   for(const s of side){O(ctl,deep,s*.77,0,0,.30,.20,.28);J(ctl,cyan,s*.77,.10,0,.16,.23,.16,true);}
  }else{
   // Legendary Imperador do Além: heraldic imperial crown woven into the
   // tilted opera hat, full crimson mantle, gilded articulated armour.
   const gold='#f8c75e',deepGold='#9b6027',plum='#431d48',red='#8f243f',ivory='#fff0ce',glow='#fff4b2';
   for(const child of hat.children.slice())if(child.geometry?.type==='OctahedronGeometry')child.visible=false;
   C(hat,plum,0,.60,0,.98,.12,.88);C(hat,gold,0,.67,0,.94,.10,.84);
   for(let i=0;i<7;i++){const a=i*2*Math.PI/7,xx=.40*Math.sin(a),zz=.36*Math.cos(a),c=group(hat,xx,.70,zz);c.rotation.y=a;
    J(c,deepGold,0,.10,0,.23,.36,.19);J(c,gold,0,.14,.045,.18,.36,.13);O(c,glow,0,.31,.035,.085,.10,.085,true);
   }
   J(hat,gold,0,.25,.44,.27,.32,.13);J(hat,'#d42d57',0,.25,.53,.15,.20,.09,true);
   panels(b,red,-.47,1.29,.05,.69,.23);panels(b,deepGold,-.48,1.30,1.15,.62,.23);
   for(const s of side){
    tube(b,gold,.041,[[s*.42,1.27,-.28],[s*.49,.96,-.36],[s*.57,.56,-.35],[s*.67,.12,-.27]]);
    tube(b,gold,.038,[[s*.45,1.24,.25],[s*.31,.98,.44],[s*.29,.73,.39],[s*.32,.51,.32]]);
    const ar=q.arms[s>0?1:0];
    O(ar.arm,deepGold,s*.02,-.04,0,.49,.39,.48);O(ar.arm,gold,s*.055,.025,.035,.46,.27,.49);
    for(let j=0;j<3;j++)O(ar.arm,gold,s*(.12+j*.04),-.07-j*.075,.14,.13,.20,.19);
    C(ar.hand,deepGold,0,.06,0,.35,.12,.33);C(ar.hand,gold,0,.085,0,.36,.055,.34);J(ar.hand,'#d42d57',0,.04,.17,.13,.15,.10,true);
    const leg=r.legs[s>0?1:0];O(leg,gold,0,-.06,.09,.27,.30,.22);
    tube(ctl,gold,.045,[[s*.13,.04,0],[s*.37,.12,0],[s*.64,.06,0],[s*.78,0,0]]);
    O(ctl,deepGold,s*.79,.015,0,.29,.23,.22);J(ctl,glow,s*.79,.16,0,.16,.24,.16,true);
   }
   // Emblem on the mantle, visible from behind, and ceremonial sash.
   O(b,deepGold,0,.88,-.488,.36,.40,.08);J(b,gold,0,.88,-.54,.27,.32,.08);
   J(b,'#d42d57',0,.88,-.592,.14,.19,.06,true);
   tube(b,ivory,.055,[[-.35,1.20,.34],[-.28,1.08,.44],[-.04,.88,.51],[.25,.75,.44],[.39,.60,.29]]);
   O(b,gold,0,1.19,.49,.28,.29,.12);J(b,'#d42d57',0,1.19,.57,.17,.20,.10,true);
  }
  const prior=r.skinMotion800;r.skinMotion800=(t,p)=>{prior?.(t,p);for(let i=0;i<animated.length;i++){const[n,w]=animated[i];n.rotation.z=w*Math.sin(t*3.5+i);}};
  r.skin803Fantom={id,skin};return true;
 }
 return {apply};
})();
