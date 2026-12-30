'use strict'
// Tapered grass tufts. Seeded geometry and batched draws keep the same meadow on every client.
const meadow66=(()=>{
 const geometriesBySize=new Map()
 function tuft(n){
   if(geometriesBySize.has(n))return geometriesBySize.get(n)
   const pos=[],uv=[],index=[],attr=[]
   let seed=82660
   const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
   for(let j=0;j<n;j++){
     const a=j*2.39996,dx=Math.cos(a),dz=Math.sin(a),w=.072+.084*rand()
     const root=.22*rand(),lean=.08+rand()*.62,bladeH=.48+.48*rand(),shine=.5+.5*rand()
     const reed=j===0,stem=reed?1.07:bladeH
     const steps=reed?[0,.44,.8,.84,.95,1]:[0,.35,.68,1]
     const base=pos.length/3
     for(const [i,t] of steps.entries()){
       const bend=root+lean*t*t*(reed?.46:1)
       const width=reed?[.009,.008,.007,.029,.024,.001][i]:w*(1.04-t*t*.96)
       const twist=a+.25+t*.74
       for(const edge of [-1,1]){
         pos.push(dx*bend+edge*width*Math.cos(twist),t*stem,dz*bend+edge*width*Math.sin(twist))
         uv.push(edge,t);attr.push(shine,reed?1:0)
       }
       if(i){const p=base+2*i;index.push(p-2,p-1,p,p,p-1,p+1)}
     }
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   g.setAttribute('blade',new T.Float32BufferAttribute(attr,2))
   g.setIndex(index);geometriesBySize.set(n,g);return g
 }
 const vertexShader=`
   uniform float clock, playing;
   uniform vec2 focus;
   varying vec3 colorGrass;
   varying vec2 bladeUV;
   attribute vec2 blade;
   void main(){
     vec3 root=instanceMatrix[3].xyz;
     vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
     float h=position.y, phase=dot(root.xz,vec2(.77,.43));
     float wave=sin(clock*1.42+phase)+.41*sin(clock*2.1+phase*2.7+blade.x);
     p.xz+=vec2(.13,.065)*wave*h*h;
     vec2 eye=cameraPosition.xz,seg=focus-eye;
     // Lower the blades in the short corridor from the shoulder lens to its owner.
     float k=clamp(dot(root.xz-eye,seg)/max(.001,dot(seg,seg)),0.,1.);
     vec2 diff=root.xz-eye-seg*k;
     float bend=(1.-smoothstep(.54,1.95,length(diff)))*playing;
     p.y*=mix(1.,.27,bend);
     p.xz+=diff*.46*h*bend;
     float glow=clamp(h*.75+.32*uv.y,.0,1.);
     vec3 green=mix(vec3(.025,.115,.034),instanceColor,glow);
     green=mix(green,instanceColor*1.4+vec3(.18,.105,.018),pow(uv.y,6.)*.62);
     float seedHead=blade.y*smoothstep(.8,.86,uv.y);
     green=mix(green,vec3(.78,.57,.25),seedHead);
     colorGrass=green*(.84+.11*sin(phase*5.)+.06*wave);
     bladeUV=uv;
     gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`
 const fragmentShader=`
   varying vec3 colorGrass;
   varying vec2 bladeUV;
   void main(){
     float fold=abs(bladeUV.x);
     float glint=.16*(1.-smoothstep(0.,.19,fold));
     vec3 c=colorGrass*(.93+glint+.09*bladeUV.x);c=mix(c,c*.52,smoothstep(.83,1.,fold)*.75);
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`
 function create(sc,bush,m,rand){
   if(!bush.length)return
   const low=settings.quality==='Baixa',large=bush.length>105
   const n=low?9:large?13:17,edge=low||large?3:6
   const mat=materials.grass66??=new T.ShaderMaterial({
     side:T.DoubleSide,uniforms:{clock:{value:0},playing:{value:0},focus:{value:new T.Vector2()}},vertexShader,fragmentShader
   })
   sc.userData.grass66=mat.uniforms
   const o=new T.Object3D()
   const swatches=({ice:['#558d87','#b3d6b8'],cactus:['#8e873c','#d7bb64'],neon:['#0a7f74','#65ca83'],space:['#457591','#56d4ad']})[m.theme]||['#2e9149','#a3e46b']
   const root=new T.Color(swatches[0]),tip=new T.Color(swatches[1]),tint=new T.Color()
   // Cull spatial groups in the 30-player arena, even with hundreds of grass tiles.
   const buckets=new Map()
   for(const q of bush){
     const key=bush.length>16?Math.floor(q.x/22)+','+Math.floor(q.z/22):'all'
     if(!buckets.has(key))buckets.set(key,[])
     buckets.get(key).push(q)
   }
   for(const group of buckets.values()){
     const field=new T.InstancedMesh(tuft(low?7:large?8:10),mat,group.length*(n+edge))
     let j=0
     for(const q of group){
       const spin=rand()*6.283
       for(let i=0;i<n+edge;i++){
         const border=i>=n
         const angle=spin+2.39996*i,r=border?1.1+.21*rand():1.13*Math.sqrt((i+.5)/n)
         const size=.68+rand()*.48
         const h=border?.22+rand()*.46:2.3+rand()*.42-.52*Math.pow(r,4)
         o.position.set(q.x+r*Math.cos(angle),.008,q.z+r*Math.sin(angle))
         o.rotation.y=angle+rand();o.scale.set(size,h,size);o.updateMatrix()
         field.setMatrixAt(j,o.matrix)
         field.setColorAt(j++,tint.copy(root).lerp(tip,rand()*.75))
       }
     }
     field.computeBoundingSphere();field.boundingSphere.radius+=1
     sc.add(field)
   }
 }
 function frame(sc,s,me,playing){
   const grass=sc.userData.grass66
   if(!grass)return
   grass.clock.value=s.t;grass.focus.value.set(me.x,me.z)
   grass.playing.value=playing?1:0
 }
 return {create,frame}
})()