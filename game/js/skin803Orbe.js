'use strict';
// AIRA 8.0.3 - Orbe, the astral wizard. Six costumes using his own moving
// head, robe, arms and staff pivots. The original costume, IDs, and combat
// are untouched. Old hidden high hat/weapon meshes are removed from the
// scene graph so they cannot bias the turntable's fit.
const skin803Orbe=(()=>{
 const TAU=Math.PI*2,S=[-1,1],GEO=new Map(),MAT=new Map(),OWN=new WeakSet(),BATCH=new Map();
 const white='#fff8e6',ink='#171326';
 const palette={
   1:{name:'Solar',c:'#b84424',deep:'#6d2022',trim:'#f4bc42',edge:'#ffd76a',magic:'#fff1a3',shade:'#47232c',eye:'#ffbf57',kind:'sun'},
   4:{name:'Fantasma',c:'#89b6c7',deep:'#416b87',trim:'#d7f4ed',edge:'#eefeff',magic:'#a4fff4',shade:'#28435a',eye:'#83e7ff',kind:'ghost'},
   5:{name:'Observatório',c:'#243d79',deep:'#19254b',trim:'#dcae60',edge:'#f5d995',magic:'#67d7ff',shade:'#161d39',eye:'#75dfff',kind:'scope'},
   6:{name:'Buraco negro',c:'#4c256d',deep:'#221334',trim:'#bd62d9',edge:'#eab1ff',magic:'#f77bff',shade:'#1b102c',eye:'#d58bff',kind:'void'},
   7:{name:'Relógio eterno',c:'#795237',deep:'#382b35',trim:'#d9aa55',edge:'#ffe6af',magic:'#a6f8ec',shade:'#251e2a',eye:'#ffc66d',kind:'time'},
   8:{name:'Cristal do norte',c:'#275a88',deep:'#172f56',trim:'#8cd9e6',edge:'#c0f6ff',magic:'#e9ffff',shade:'#162c48',eye:'#97f7ff',kind:'ice'}
 };
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const group803=(parent,x=0,y=0,z=0,name='orbe803')=>{const g=group(parent,x,y,z);g.name=name;return g;};
 function mat(c,lit=false){let m=MAT.get(c+'/'+lit);if(!m){m=lit?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.67,metalness:.055});MAT.set(c+'/'+lit,m)}return m;}
 function mesh(parent,key,c,x,y,z,sx=1,sy=sx,sz=sx,lit=false){
   let geo=GEO.get(key);if(!geo){switch(key){case 'ball':geo=new T.SphereGeometry(.5,20,14);break;case 'disc':geo=new T.CylinderGeometry(.5,.5,1,28);break;case 'box':geo=round61();break;case 'tip':geo=new T.ConeGeometry(.5,1,12);break;case 'facet':geo=new T.OctahedronGeometry(.5);break;case 'hex':geo=new T.CylinderGeometry(.5,.5,1,6);break;case 'torus':geo=new T.TorusGeometry(.445,.055,10,36);break;default:geo=new T.SphereGeometry(.5,16,12);}
   GEO.set(key,geo);}
   const m=new T.Mesh(geo,mat(c,lit));m.position.set(x,y,z);m.scale.set(sx,sy,sz);OWN.add(m);parent.add(m);return m;
 }
 const ball=(p,c,x,y,z,w,h=w,d=w,lit=false)=>mesh(p,'ball',c,x,y,z,w,h,d,lit);
 const disk=(p,c,x,y,z,w,h,d=w,lit=false)=>mesh(p,'disc',c,x,y,z,w,h,d,lit);
 const box=(p,c,x,y,z,w,h,d,lit=false)=>mesh(p,'box',c,x,y,z,w,h,d,lit);
 const gem=(p,c,x,y,z,w,h=w,d=w,lit=false)=>mesh(p,'facet',c,x,y,z,w,h,d,lit);
 const ring=(p,c,x,y,z,w,h=w,d=w,lit=false)=>mesh(p,'torus',c,x,y,z,w,h,d,lit);
 function rod(p,c,a,b,w,lit=false){const u=new T.Vector3(...a),v=new T.Vector3(...b),d=v.clone().sub(u),m=disk(p,c,...u.add(v).multiplyScalar(.5).toArray(),w,d.length(),w,lit);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m;}
 function curve(p,key,c,pts,r=.02,closed=false,lit=false){
   let geo=GEO.get(key);if(!geo){geo=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)),closed),Math.max(24,pts.length*3),r,8,closed);GEO.set(key,geo)}
   const m=new T.Mesh(geo,mat(c,lit));p.add(m);OWN.add(m);return m;
 }
 function relief(p,key,c,pts,x,y,z,s=1,deep=.045,lit=false){let geo=GEO.get(key);if(!geo){const sh=new T.Shape();sh.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)sh.lineTo(...pts[i]);sh.closePath();geo=new T.ExtrudeGeometry(sh,{depth:deep,bevelEnabled:true,bevelThickness:.012,bevelSize:.014,bevelSegments:2,curveSegments:10});GEO.set(key,geo);}const m=new T.Mesh(geo,mat(c,lit));m.position.set(x,y,z);m.scale.setScalar(s);p.add(m);OWN.add(m);return m;}
 function crest(p,key,c,x,y,z,size,kind='sun'){
   const pts=[];const n=kind==='star'?5:kind==='sun'?8:6;
   for(let i=0;i<n*2;i++){const a=i*Math.PI/n,r=i%2?.46:1;pts.push([Math.sin(a)*r*.5,Math.cos(a)*r*.5])}
   return relief(p,key,c,pts,x,y,z,size,.055,false);
 }
 // Closed, smoothly lit profile surfaces. Each hat's brim is part of the
 // same surface as the bent crown, and each skirt has its own folded profile.
 function loft(p,key,rows,pal,opt={}){
   const sections=opt.sections||48,N=sections;let geo=GEO.get(key);
   if(!geo){const xyz=[],colors=[],idx=[],base=new T.Color(pal.c),deep=new T.Color(pal.deep),edge=new T.Color(pal.edge);
    const P=(r,i)=>{const [y,x,z,rx,rz,dye=0,ruff=0]=rows[r],a=i/N*TAU,f=1+ruff*Math.sin(a*(opt.flutes||8)+r*.28),wave=(opt.wave||0)*ruff*Math.cos(a*3+r*.17);return new T.Vector3(x+Math.cos(a)*rx*f,y+wave,z+Math.sin(a)*rz*f)};
    for(let r=0;r<rows.length;r++)for(let i=0;i<N;i++){
      const v=P(r,i),a=i/N*TAU,dy=rows[r][5]||0,c=(dy>.65?edge.clone():base.clone().lerp(deep,.16+.16*Math.max(0,-Math.sin(a))+.11*Math.cos(a*(opt.flutes||8)+r*.27))).lerp(edge,dy>.65?0:Math.max(0,dy)*.28);
      xyz.push(...v.toArray());colors.push(c.r,c.g,c.b);
      if(r){const a0=(r-1)*N+i,b0=(r-1)*N+(i+1)%N,a1=r*N+i,b1=r*N+(i+1)%N;idx.push(a0,a1,b0,b0,a1,b1);}
    }
    const cs=xyz.length/3,top=rows.at(-1),first=rows[0];xyz.push(first[1],first[0],first[2],top[1],top[0],top[2]);colors.push(deep.r,deep.g,deep.b,base.r,base.g,base.b);
    for(let i=0;i<N;i++){idx.push(i,(i+1)%N,cs);const a=(rows.length-1)*N+i,b=(rows.length-1)*N+(i+1)%N;idx.push(a,cs+1,b);}
    geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingSphere();GEO.set(key,geo);}
   let m=MAT.get('cloth');if(!m){m=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,metalness:.01,side:T.DoubleSide});MAT.set('cloth',m)}const q=new T.Mesh(geo,m);q.name=key;p.add(q);return q;
 }
 function cape(p,key,pal,width=.62,long=.94){
   let geo=GEO.get(key);if(!geo){const pos=[],col=[],idx=[],N=36,R=10,c=new T.Color(pal.c),d=new T.Color(pal.deep);
    for(let j=0;j<=R;j++){const v=j/R,rx=.34+(width-.34)*v,rz=.31+.22*v;for(let i=0;i<=N;i++){const a=1.70+i/N*(TAU-3.40),w=.028*Math.sin(a*8+v*2)*v,tip=1.17-long*v+.035*Math.sin(a*7)*v;pos.push(Math.sin(a)*(rx+w),tip,Math.cos(a)*rz+w*.3-.055-.055*v);const k=c.clone().lerp(d,.37+.19*Math.cos(a*8+v*2));col.push(k.r,k.g,k.b);if(j&&i){const q=j*(N+1)+i;idx.push(q,q-1,q-N-1,q-1,q-N-2,q-N-1);}}}
    geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(idx);geo.computeVertexNormals();GEO.set(key,geo);}
   const q=new T.Mesh(geo,MAT.get('cloth'));q.name='orbe803:actual draped cape';p.add(q);return q;
 }
 const profiles={
  sun:[[.33,0,0,.025,.02],[.34,0,0,.72,.56,0,.02],[.39,0,0,.88,.66,.8,.015],[.46,0,0,.88,.65,.8,.02],[.51,0,-.02,.57,.49],[.64,-.02,-.02,.51,.43],[.81,-.08,-.04,.38,.32],[1.00,-.02,-.03,.26,.23],[1.18,.14,-.02,.14,.14],[1.33,.30,.01,.06,.065],[1.40,.42,.025,.008,.008]],
  ghost:[[.33,0,0,.02,.02],[.33,0,-.04,.67,.51,0,.06],[.38,0,-.04,.80,.59,.3,.10],[.45,0,-.04,.75,.57,.55,.09],[.49,0,-.02,.53,.44],[.64,.01,-.03,.42,.37],[.79,-.05,-.05,.32,.28],[.96,-.19,-.07,.24,.20],[1.10,-.33,-.05,.14,.13],[1.16,-.46,-.02,.05,.05],[1.17,-.52,.01,.008,.01]],
  scope:[[.34,0,0,.02,.02],[.35,0,0,.79,.58],[.39,0,0,.94,.68,.22,.01],[.45,0,0,.92,.67,.6],[.52,0,-.03,.55,.47],[.65,-.02,-.03,.46,.39],[.81,-.10,-.06,.35,.31],[1.00,-.08,-.07,.26,.23],[1.17,.04,-.07,.14,.15],[1.30,.22,-.04,.07,.07],[1.38,.35,0,.008,.008]],
  void:[[.32,0,0,.02,.02],[.34,0,0,.70,.53],[.38,0,0,.89,.65,.34,.07],[.45,0,-.03,.88,.64,.6,.05],[.52,0,-.04,.54,.44],[.67,-.10,-.06,.46,.38],[.85,-.20,-.09,.35,.29],[1.00,-.24,-.10,.27,.22],[1.15,-.14,-.11,.19,.16],[1.26,.04,-.08,.12,.11],[1.30,.20,-.04,.045,.05],[1.29,.31,0,.008,.008]],
  time:[[.34,0,0,.020,.02],[.35,0,0,.71,.54],[.39,0,0,.90,.66,.48],[.46,0,0,.87,.64,.8],[.53,0,0,.57,.48],[.66,0,-.02,.52,.43],[.82,-.025,-.04,.40,.34],[1.00,.0,-.04,.28,.25],[1.18,.13,-.04,.17,.15],[1.31,.28,-.02,.08,.08],[1.36,.42,.02,.008,.008]],
  ice:[[.33,0,0,.02,.02],[.35,0,0,.72,.57],[.40,0,0,.94,.67,.55,.015],[.47,0,0,.88,.65,.75],[.53,0,-.02,.55,.46],[.66,-.05,-.05,.47,.40],[.83,-.10,-.08,.38,.32],[1.02,-.08,-.06,.28,.25],[1.19,.03,-.05,.17,.18],[1.34,.18,-.02,.09,.10],[1.43,.28,.02,.008,.009]]
 };
 function face(parent,pal,evo,key){
   // Actual Orbe is a dark astral face underneath a wizard costume; his wide
   // turquoise eyes, eyebrows and pupil highlights are the identifying traits.
   ball(parent,pal.deep,0,-.01,-.05,1.18,.99,1.05);ball(parent,pal.shade,0,.007,.012,1.13,.91,1.02);
   ball(parent,pal.shade,0,-.22,.25,.88,.52,.62);
   for(const s of S){
     const e=group803(parent,s*.245,.078,.47,'orbe803:eye');e.rotation.y=s*.17;e.rotation.z=-s*.095;
     ball(e,'#241935',0,0,0,.345,.423,.111);
     ball(e,white,0,0,.045,.29,.366,.072);
     ball(e,evo?'#c78bff':pal.eye,-s*.018,-.012,.088,.205,.291,.055);
     ball(e,'#182333',-s*.018,-.011,.127,.12,.205,.042);
     ball(e,'#ffffff',-.043,.076,.157,.065,.087,.020,true);
     ball(e,evo?'#f2caff':pal.edge,.052,-.092,.151,.044,.042,.015,true);
     const brow=ball(parent,evo?'#bd7cff':pal.trim,s*.245,.315,.43,.37,.09,.11);brow.rotation.z=-s*.20;
   }
   // Small expression under shadow, not a featureless black visor.
   curve(parent,key+'/smile',pal.edge,[[-.095,-.225,.492],[0,-.25,.535],[.095,-.225,.492]],.014,false);
 }
 function clock(p,key,pal,x,y,z,size,back=false){
   const g=group803(p,x,y,z);g.scale.setScalar(size);if(back)g.rotation.y=Math.PI;
   disk(g,pal.deep,0,0,0,.51,.12,.51).rotation.x=Math.PI/2;
   ring(g,pal.trim,0,0,.083,.52,.52,.34);ball(g,'#ead6a5',0,0,.081,.45,.45,.07);
   for(let i=0;i<12;i++){const a=i*TAU/12;box(g,pal.deep,Math.sin(a)*.183,Math.cos(a)*.183,.129,.021,i%3?.052:.070,.027).rotation.z=-a;}
   const hand=group803(g,0,0,.149);box(hand,pal.deep,0,.065,0,.026,.15,.03);const hour=group803(g,0,0,.15);box(hour,pal.deep,.047,0,0,.13,.027,.031);ball(g,pal.trim,0,0,.181,.060,.060,.041);
   return {g,hand,hour};
 }
 function decorateHat(h,pal,key,evo){
   const k=pal.kind,d=pal.deep,a=pal.trim,e=pal.edge,l=pal.magic;
   // Broad, attached hat band as an actual thick collar, with a sculpted motif.
   loft(h,key+'/hatband',[[.52,0,-.018,.555,.466,0],[.535,0,-.018,.565,.474,.8],[.62,-.006,-.02,.53,.45,.3],[.65,-.011,-.02,.50,.43,0]],{...pal,c:d,deep:d,edge:a},{sections:k==='ice'?12:48});
   if(k==='sun'){
     crest(h,key+'/sunhat',a,-.34,.64,.47,.38);ball(h,e,-.34,.64,.525,.18,.18,.07,true);
     for(let j=0;j<4;j++){const q=(j-1.5)*.20;ball(h,a,.36+q*.52,.60+.08*Math.cos(q*2),.44,.074,.092,.055);}
   }else if(k==='ghost'){
     const p=[[-.20,.14],[-.17,.25],[.09,.22],[.19,.06],[.13,-.14],[-.09,-.19],[-.22,-.06]];relief(h,key+'/spectral-seal',e,p,-.32,.61,.47,.90,.035);gem(h,l,-.32,.635,.53,.13,.19,.10,true);
   }else if(k==='scope'){
     crest(h,key+'/observatory-star',a,-.35,.635,.47,.39,'star');gem(h,l,-.35,.64,.52,.13,.17,.09,true);
     const compass=group803(h,.38,.64,.39,'orbe803:attached observatory compass');
     compass.rotation.y=.27;ring(compass,a,0,0,0,.22,.22,.16);ball(compass,d,0,0,.025,.17,.17,.08);
     for(let j=0;j<4;j++){const t=j*Math.PI/2;gem(compass,e,Math.sin(t)*.067,Math.cos(t)*.067,.08,.040,.058,.027).rotation.z=-t;}
     gem(compass,l,0,0,.105,.057,.103,.028,true);
   }else if(k==='void'){
     const q=[[-.13,.21],[-.26,.09],[-.21,-.14],[-.04,-.24],[.17,-.18],[.20,-.01],[.04,-.12],[-.09,-.04],[-.09,.09],[.06,.18]];
     relief(h,key+'/void-crescent',a,q,-.29,.63,.48,1.1,.05);rimGem(h,d,a,l,.26,.60,.48,.16);
   }else if(k==='time'){
     clock(h,key+'/hatclock',pal,-.28,.65,.48,.84);gem(h,l,.30,.64,.47,.18,.22,.12,true);
   }else {
     const crystals=group803(h,0,.64,.44);for(let j=-1;j<=1;j++){const m=gem(crystals,j===0?l:a,j*.225,0,0,j===0?.26:.19,j===0?.42:.29,.19,j===0);m.rotation.z=-j*.23;}
     for(const s of S){const branch=group803(h,s*.57,.62,-.12);branch.rotation.z=-s*.36;gem(branch,d,0,.02,0,.20,.41,.25);gem(branch,a,0,.035,.09,.14,.32,.11,true);}
   }
   if(evo){gem(h,'#c69dff',.0,.65,.56,.16,.23,.105,true);}
   function rimGem(p,d,a,l,x,y,z,size){ball(p,d,x,y,z,size*1.8,size*1.9,.09);ring(p,a,x,y,z+.06,size*1.75,size*1.75,.12);gem(p,l,x,y,z+.10,size,size*.99,.09,true);}
 }
 function clean(rig){
   if(!Array.isArray(rig.arms)||rig.arms.length<2)rig.arms=S.map(s=>group803(rig.body,s*.57,.95,0,'orbe803:native arm'));
   const keep=[rig.head,rig.gun,...rig.arms].filter(Boolean);
   const ancestor=(obj,target)=>{for(let p=target;p;p=p.parent)if(p===obj)return true;return false};
   for(const n of [...rig.body.children])if(!keep.some(k=>ancestor(n,k)))rig.body.remove(n);
   for(const n of [...rig.head.children])rig.head.remove(n);
   for(const arm of rig.arms)for(const n of [...arm.children])if(!ancestor(n,rig.gun))arm.remove(n);
   if(!rig.orbit||rig.orbit.parent!==rig.gun)rig.orbit=group803(rig.gun,0,1.16,0,'orbe803:staff crown');
   for(const n of [...rig.gun.children])if(n!==rig.orbit)rig.gun.remove(n);
   rig.orbit.clear();rig.orbit.position.set(0,1.15,0);rig.orbit.scale.setScalar(1);
   // No hidden legacy outfit or secret decorations remain in Box3.
   if(rig.secret){rig.secret.removeFromParent();rig.secret=null;}
 }
 function robe(rig,pal,key,evolved){
   const {body}=rig,c=pal.c,d=pal.deep,a=pal.trim,e=pal.edge,l=pal.magic,k=pal.kind;
   const skirt=group803(body,0,0,0,'orbe803:robe');
   // Human-scale base is unchanged; the robe and tucked boots rest near the
   // floor with only Orbe's small intentional gameplay bob.
   loft(skirt,key+'/robe',[[-.015,0,0,.46,.34,0],[.04,0,0,.67,.48,.7,.055],[.14,0,0,.65,.47,0,.055],[.39,0,.005,.53,.40,0,.035],[.65,0,0,.46,.37,0,.03],[.86,0,0,.49,.40,0,.02],[1.10,0,0,.44,.37,0],[1.23,0,0,.30,.27,0],[1.26,0,0,.02,.02]],pal,{sections:k==='ice'?24:48,flutes:k==='ghost'?7:9,wave:k==='ghost'?.12:.04});
   const back=group803(body,0,0,0,'orbe803:wraparound cape');cape(back,key+'/cape',pal,k==='ice'?.75:k==='scope'?.73:.71,k==='ghost'?.88:.94);
   for(const s of S){
     const seam=group803(body);curve(seam,key+'/lapel'+s,a,[[s*.32,1.16,.29],[s*.27,.98,.385],[s*.10,.80,.408],[s*.055,.58,.415]],.025);
     curve(seam,key+'/cape-edge'+s,a,[[s*.36,1.15,-.12],[s*.48,.94,-.31],[s*.55,.57,-.43],[s*.57,.27,-.47]],.018);
     ball(body,d,s*.30,.005,.16,.42,.20,.48);
     ball(body,c,s*.30,.012,.24,.37,.16,.40);
     // Actual shoes are underneath the skirt, not floating effects.
     ball(body,a,s*.30,-.022,.31,.37,.065,.30); 
     const arm=rig.arms[s===-1?0:1];const hand=group803(arm,0,0,0,'orbe803:mage sleeve');
     ball(hand,d,s*.04,-.07,0,.50,.55,.49);ball(hand,c,s*.10,-.16,.055,.47,.51,.46).rotation.z=s*.25;
     ball(hand,c,s*.17,-.30,.13,.40,.36,.40);ball(hand,a,s*.18,-.33,.15,.40,.13,.43).rotation.z=s*.33;
     ball(hand,pal.shade,s*.20,-.40,.185,.33,.30,.35);for(let j=-1;j<=1;j++)ball(hand,pal.shade,s*.20+j*.075,-.43,.30,.10,.13,.105);
     if(k==='ice'||evolved){gem(hand,evoColor(evolved,a),s*.15,-.15,.27,.17,.22,.13);gem(hand,l,s*.15,-.15,.34,.085,.13,.07,true);}
   }
   // Joined collar, belt, medallion and appropriate theme-specific garment.
   ball(body,d,0,1.16,.02,.93,.25,.74);ball(body,c,0,1.19,.025,.86,.18,.66);
   const belt=disk(body,d,0,.59,0,.98,.13,.83);box(body,a,0,.61,.435,.24,.22,.13);gem(body,l,0,.62,.52,.16,.20,.10,true);
   if(k==='sun'){
     for(let j=-2;j<=2;j++){const m=gem(body,a,j*.19,.21+.018*Math.abs(j),.46,.13,.21,.077);m.rotation.z=j*.10;}
     crest(body,key+'/sun-chest',a,0,1.04,.43,.35);ball(body,l,0,1.04,.50,.13,.13,.06,true);
   }else if(k==='ghost'){
     for(let j=-2;j<=2;j++)gem(body,e,j*.18,.20,.43,.095,.21,.082,false);
   }else if(k==='scope'){
     crest(body,key+'/scope-chest',a,0,1.02,.44,.34,'star');gem(body,l,0,1.03,.49,.12,.15,.08,true);
     const stars=group803(back,0,.55,-.49);stars.rotation.y=Math.PI;
     const coords=[[-.31,.20],[-.11,.09],[.08,.22],[.27,.02],[.16,-.23],[-.16,-.28]];
     for(let i=1;i<coords.length;i++)rod(stars,a,[coords[i-1][0],coords[i-1][1],.01],[coords[i][0],coords[i][1],.01],.018);
     coords.forEach(([x,y],i)=>gem(stars,i%2?a:l,x,y,.03,.065,.085,.05,i%2===0));
     const chart=group803(body,-.42,.63,-.20);chart.rotation.z=-.20;disk(chart,d,0,0,0,.21,.47,.23);disk(chart,e,0,0,.015,.165,.41,.18);disk(chart,a,0,.21,0,.23,.08,.23);
   }else if(k==='void'){
     const v=group803(body,0,.94,.433);ring(v,a,0,0,0,.42,.42,.16);ball(v,d,0,0,.03,.30,.31,.13);ring(v,l,0,0,.10,.245,.245,.09,true);
     for(const s of S){curve(back,key+'/void-hem'+s,a,[[s*.14,1.02,-.36],[s*.33,.82,-.45],[s*.46,.53,-.50],[s*.50,.29,-.53]],.026);}
   }else if(k==='time'){
     clock(body,key+'/chest-clock',pal,0,.76,.49,.64);
     const pocket=group803(body,.37,.67,.28);box(pocket,a,0,0,0,.19,.31,.14);box(pocket,d,0,0,.075,.14,.25,.06);curve(pocket,key+'/clock-chain',a,[[.065,.07,.095],[.22,-.02,.075],[.17,-.20,.04],[.02,-.14,.075]],.016);
     for(let i=0;i<3;i++){const x=(i-1)*.24;gem(back,a,x,.42,-.565,.10,.16,.055);}
   }else{
     for(const s of S){
       const mantle=group803(body,s*.44,1.03,.05);mantle.rotation.z=-s*.19;gem(mantle,d,0,0,0,.44,.46,.48);gem(mantle,a,0,.08,.13,.38,.36,.30);
       gem(mantle,l,0,.10,.29,.18,.19,.09,true);
       for(let j=0;j<3;j++){const q=gem(back,j%2?e:a,s*(.16+j*.13),.88-j*.19,-.45,.19,.35,.12,j===1);q.rotation.z=-s*.18;}
     }
     gem(body,a,0,.99,.43,.33,.42,.15);gem(body,l,0,.99,.53,.18,.25,.10,true);
   }
   if(evolved){for(const s of S){const detail=curve(body,key+'/evo-stitched'+s,'#c294ff',[[s*.32,.94,.38],[s*.37,.85,.41],[s*.33,.74,.40],[s*.22,.68,.44]],.021,true);};gem(body,'#dfb6ff',0,.78,.48,.11,.17,.085,true);}
   function evoColor(e,c){return e?'#d4abff':c;}
   return back;
 }
 function staff(rig,pal,key,evolved){
   const {gun,orbit}=rig,k=pal.kind,c=pal.c,d=pal.deep,a=pal.trim,e=pal.edge,l=pal.magic;
   // Shorter, held staff is native gun pivot; top fits below the wizard cap.
   disk(gun,d,0,.28,0,.16,1.61,.16);disk(gun,c,0,.26,0,.12,1.39,.12);
   for(const y of [-.44,-.13,.19,.60,.96])disk(gun,a,0,y,0,.205,.073,.205);
   gem(gun,a,0,-.50,0,.19,.23,.19);ball(gun,pal.shade,-.02,-.01,.10,.21,.26,.21);
   orbit.position.y=1.15;
   let move=()=>{};
   if(k==='sun'){
     const crown=group803(orbit);ring(crown,a,0,.03,0,.72,.72,.35);ball(crown,d,0,.03,0,.48,.48,.25);ball(crown,l,0,.03,.15,.38,.38,.10,true);
     for(let j=0;j<8;j++){const t=j*TAU/8,m=gem(crown,j%2?a:e,Math.sin(t)*.37,.03+Math.cos(t)*.37,0,.14,.24,.15);m.rotation.z=-t;}
     disk(crown,a,0,-.30,0,.20,.13,.20);move=t=>{crown.rotation.z=.11*Math.sin(t*1.5);};
   }else if(k==='ghost'){
     const lamp=group803(orbit,0,.02,0);disk(lamp,d,0,-.26,0,.48,.14,.48);disk(lamp,a,0,-.18,0,.45,.075,.45);disk(lamp,a,0,.27,0,.46,.07,.46);
     for(let j=0;j<4;j++){const t=(j+.5)*TAU/4;rod(lamp,d,[Math.sin(t)*.23,-.18,Math.cos(t)*.23],[Math.sin(t)*.19,.27,Math.cos(t)*.19],.061);}
     const w=ball(lamp,l,0,.027,0,.31,.42,.31,true);w.userData.orbeMoving=true;disk(lamp,d,0,.37,0,.31,.16,.31);gem(lamp,e,0,.48,0,.16,.15,.16,true);move=t=>{w.scale.y=.42*(1+.08*Math.sin(t*3));};
   }else if(k==='scope'){
     const brace=group803(orbit,0,.02,0),scope=group803(brace,0,.12,0);scope.rotation.z=.50;scope.rotation.x=.35;
     disk(brace,a,0,-.2,0,.24,.29,.24);ring(brace,a,0,0,0,.58,.58,.42);
     disk(scope,d,0,.03,0,.34,.58,.34);disk(scope,c,0,.09,0,.28,.49,.28);
     disk(scope,a,0,.31,0,.42,.15,.42);disk(scope,d,0,.40,0,.43,.08,.43);disk(scope,l,0,.451,0,.34,.05,.34,true);
     disk(scope,a,0,-.27,0,.29,.11,.29);disk(scope,l,0,-.335,0,.18,.026,.18,true);
     move=t=>{scope.rotation.z=.47+.09*Math.sin(t*1.7);};
   }else if(k==='void'){
     const frame=group803(orbit,0,.065,0);ring(frame,a,0,0,0,.80,.80,.52);ring(frame,d,0,0,0,.69,.69,.66).rotation.y=.9;
     const center=ball(frame,'#120e23',0,0,0,.43,.43,.43),diskRing=ring(frame,l,0,0,0,.63,.63,.42,true);center.userData.orbeMoving=true;diskRing.userData.orbeMoving=true;diskRing.rotation.x=.65;
     for(const s of S)rod(frame,a,[s*.23,-.29,0],[s*.12,-.41,0],.074);move=t=>{diskRing.rotation.z=t*.38;diskRing.rotation.y=.40*Math.sin(t*1.8);center.scale.setScalar(.42+.025*Math.sin(t*2.4));};
   }else if(k==='time'){
     const hourglass=group803(orbit,0,.09,0);
     disk(hourglass,d,0,-.36,0,.51,.095,.51);disk(hourglass,a,0,-.30,0,.49,.065,.49);disk(hourglass,d,0,.36,0,.51,.095,.51);disk(hourglass,a,0,.30,0,.49,.065,.49);
     for(const x of [-.22,.22])for(const z of [-.13,.13])rod(hourglass,a,[x,-.31,z],[x,.31,z],.062);
     const glassGeo=GEO.get('hourglass')||(()=>{const g=new T.LatheGeometry([new T.Vector2(.15,-.25),new T.Vector2(.16,-.17),new T.Vector2(.05,-.05),new T.Vector2(.032,0),new T.Vector2(.05,.05),new T.Vector2(.16,.17),new T.Vector2(.15,.25)],28);GEO.set('hourglass',g);return g;})();
     const glassMat=MAT.get('hourglass')||(()=>{const m=new T.MeshStandardMaterial({color:'#c8e9dd',transparent:true,opacity:.22,depthWrite:false,roughness:.25});MAT.set('hourglass',m);return m;})();const glass=new T.Mesh(glassGeo,glassMat);hourglass.add(glass);
     const sandTop=mesh(hourglass,'tip',l,0,.17,0,.265,.15,.265,true);sandTop.rotation.z=Math.PI;
     const sandBottom=mesh(hourglass,'tip','#ffd087',0,-.19,0,.265,.14,.265,true);
     const gear=crest(hourglass,key+'/gear',a,0,-.37,.19,.30);move=t=>{const f=.5+.17*Math.sin(t*.8);sandTop.scale.y=.12+f*.10;sandBottom.scale.y=.10+(1-f)*.14;};
   }else{
     const crystal=group803(orbit,0,.08,0);
     for(const s of S){rod(crystal,a,[s*.13,-.30,0],[s*.30,.12,0],.080);gem(crystal,e,s*.30,.17,0,.18,.36,.16);}
     gem(crystal,d,0,.02,0,.48,.72,.45);const core=gem(crystal,l,0,.065,.045,.32,.53,.31,true);core.userData.orbeMoving=true;ring(crystal,a,0,-.15,.02,.54,.36,.30);
     for(let j=0;j<3;j++){const t=j*TAU/3;gem(crystal,a,Math.cos(t)*.19,-.19,Math.sin(t)*.19,.13,.28,.13);}
     move=t=>{core.rotation.y=.45*Math.sin(t*2);};
   }
   if(evolved){gem(gun,'#c7a2ff',0,.82,.10,.16,.25,.10,true);}
   return move;
 }
 // Batching keeps detailed outfits practical: rigid geometry within each
 // existing joint is fused into a shared vertex-coloured buffer. A movable
 // centerpiece or cape remains on its own joint, so animations still work.
 function batch(rig,key){
   const parents=[];rig.a.traverse(n=>{if(n.isGroup&&n.children.some(q=>OWN.has(q)))parents.push(n)});
   const v=new T.Vector3(),n=new T.Vector3(),nm=new T.Matrix3();
   for(let i=0;i<parents.length;i++){
     const p=parents[i],buckets=new Map();
     for(const m of p.children){if(!OWN.has(m)||!m.visible||m.userData.orbeMoving||m.material.transparent||m.geometry.attributes.color||!m.geometry.attributes.normal)continue;
       const k=m.material.isMeshBasicMaterial?'lit':'solid';if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(m);}
     for(const [k,list] of buckets){if(list.length<3)continue;const id=key+'/'+i+'/'+k;let geo=BATCH.get(id);if(!geo){const xyz=[],nor=[],col=[];for(const m of list){m.updateMatrix();nm.getNormalMatrix(m.matrix);const a=m.geometry.attributes.position,b=m.geometry.attributes.normal,index=m.geometry.index,c=m.material.color,count=index?index.count:a.count;for(let j=0;j<count;j++){const x=index?index.getX(j):j;v.fromBufferAttribute(a,x).applyMatrix4(m.matrix);n.fromBufferAttribute(b,x).applyMatrix3(nm).normalize();xyz.push(v.x,v.y,v.z);nor.push(n.x,n.y,n.z);col.push(c.r,c.g,c.b);}}
       geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeBoundingSphere();BATCH.set(id,geo);}
       let m=MAT.get('batch/'+k);if(!m){m=k==='lit'?new T.MeshBasicMaterial({vertexColors:true}):new T.MeshStandardMaterial({vertexColors:true,roughness:.67,metalness:.055});MAT.set('batch/'+k,m)}list.forEach(q=>p.remove(q));const o=new T.Mesh(geo,m);o.name='orbe803:batched static detail';p.add(o);}
   }
 }
 function apply(rig,id,skin=0,matchStyle=false,evolved=false){
   const pal=palette[skin];if(id!==4||!pal||!rig?.a||!rig.head||!rig.body||!rig.gun)return false;if(rig.skin803Orbe)return true;
   clean(rig);const p={...pal},key='orbe803/'+skin+'/'+Number(evolved);
   const h=group803(rig.head,0,0,0,'orbe803:recognisable face');face(h,p,evolved,key);
   const hat=group803(rig.head,0,0,-.02,'orbe803:continuous wizard hat');loft(hat,key+'/hat',profiles[p.kind],p,{sections:p.kind==='ice'?12:48,flutes:p.kind==='ghost'?7:9,wave:p.kind==='ghost'?.13:.045});
   decorateHat(hat,p,key,evolved);
   const cloak=robe(rig,p,key,evolved),motion=staff(rig,p,key,evolved);
   // Keep all gameplay motion on original joints. Match idle visual is a
   // small ground-hugging mage drift instead of the old excessive elevation.
   rig.skinMotion800=(t,actor)=>{const cast=clamp(Number(actor?.casting)||0,0,1);cloak.rotation.x=.02*Math.sin(t*2.6)+cast*.075;motion(t,actor);};
   // 8.0.2's actual studio invokes animate701, not skinMotion800; bridge
   // only this Orbe model so the staff stays animated in the wardrobe too.
   const legacyAnim=rig.animate701;rig.animate701=t=>{legacyAnim?.(t);if(!matchStyle){rig.orbit.rotation.y=t*.42;rig.skinMotion800(t,null);}};
   const prior=rig.detailMotion800;rig.detailMotion800=(t,actor)=>{prior?.(t,actor);if(matchStyle&&actor?.hero===4&&Number.isFinite(rig.body.position.y)){rig.body.position.y-=.075+.060*Math.sin(t*4);} };
   // Keep moving meshes separate when batching.
   rig.a.traverse(o=>{if(o.isMesh&&OWN.has(o)&&(o.parent?.name==='orbe803:staff crown'||o.geometry===GEO.get('tip')||o.material.transparent))o.userData.orbeMoving=true;});
   // Staff animation uses actual component pivots; only bake static groups
   // both in the arena and in the real lobby preview, preserving moving joints.
   rig.skin803Orbe=true;rig.skinDesign803=p.name+' • mago astral, chapéu e cajado';batch(rig,key+'/'+Number(!!matchStyle||rig.a.parent?.isGroup));
   return true;
 }
 return {apply};
})();
