'use strict'
// Wide illustrated cards. Render the equipped 3D skin and frame the head from actual rig bounds.
const gallery610=(()=>{
 const cache=new Map(),tones={Original:'#bcd2dc',Comum:'#82ecb8',Rara:'#5fd8ff','Épica':'#c594ff','Mítica':'#ff7397','Lendária':'#ffcf61',Secreta:'#99f6e1','Mega Rara':'#ff94d7'}
 const framing=[
 [1.55,-2],[1.65,-13],[1.74,-15],[1.64,-8],[1.58,-30],[1.45,0],[1.84,-9],[2.46,18],[2.5,24],
 [1.60,7],[1.72,-9],[2.55,27,5],[1.48,-3],[1.65,-14],[1.47,0],[1.59,-11],[1.37,0],[1.9,-17],
 [1.66,-10],[2.04,-10],[1.54,5],[1.98,-2],[1.37,6],[1.41,-5],[1.62,-9],[1.45,-6],[1.43,0],
 [1.87,-40,8],[1.38,-9,-6],[1.45,0],[1.42,0],[1.54,-9],[1.51,-4],[1.61,-12],[1.66,-10],null,[1.46,-4],[1.48,-4]]
 function art(id,skin=0,tint,evolved=false){
  const col=tint||A.colors[A.heroes[id].rarity]||tones.Rara
  const [zoom,lift,shift=0]=framing[id]||[1.46,0]
  const alt=esc25(A.heroes[id].name)
  const view=!evolved&&!skin&&!A.trioLivre702.includes(id)&&framing[id]&&id!==A.secretHeroId?'<img class="rig610" data-rig="'+id+'" alt="'+alt+'" src="assets/retratos610/'+id+'.webp">':'<canvas data-art="'+id+'" data-skin="'+skin+'" data-illustrated '+(evolved?'data-evo701 ':'')+'aria-label="'+alt+'"></canvas>'
  return '<div class="art610" style="--tint:'+col+';--zoom:'+zoom+';--lift:'+lift+'%;--shift:'+shift+'%">'+view+'</div>'
 }
 function draw(c,id,skin=0){
  const evolved=c.hasAttribute('data-evo701'),key=id+'/'+skin+'/'+evolved
  c.width=432;c.height=296
  const ctx=c.getContext('2d'),hit=cache.get(key)
  if(hit){ctx.drawImage(hit,0,0);cache.delete(key);cache.set(key,hit);return}
  const sc=scene3()
  try{
   const r=portraitRenderer??=new T.WebGLRenderer({alpha:true,antialias:true})
   const o=model(sc,id,skin,false,evolved),angle=(id%2?-.32:.32)
   o.a.rotation.y=angle;o.a.rotation.z=(id%2?.04:-.04)
   o.head.rotation.y=-angle*.36
   if(o.gun!==o.body)o.gun.rotation.x-=.18
   const bounds=new T.Box3().setFromObject(o.a),face=new T.Box3().setFromObject(o.head)
   const top=bounds.max.y,hh=top-bounds.min.y
   const size=evolved?hh*.93:Math.max(hh*.692,Math.min(hh*.91,(face.max.y-face.min.y)*1.11))
   const center=top-size*(evolved?.47:.43),left=face.getCenter(new T.Vector3()).x
   const cam=new T.OrthographicCamera(-size*216/296,size*216/296,size/2,-size/2,.1,80)
   cam.position.set(left,center+.32,10);cam.lookAt(left,center,0)
   const rim=new T.DirectionalLight(0xb9eaff,3.9);rim.position.set(3,4,-3);sc.add(rim)
   const warm=new T.DirectionalLight(0xffcc91,.69);warm.position.set(3,2,4);sc.add(warm)
   r.setSize(432,296,false);r.render(sc,cam)
   ctx.filter='saturate(1.23) contrast(1.07)';ctx.drawImage(r.domElement,0,0);ctx.filter='none'
   ctx.globalCompositeOperation='source-in';ctx.fillStyle='#ffeeca';ctx.fillRect(0,0,432,296);ctx.globalCompositeOperation='source-over'
   const outline=document.createElement('canvas');outline.width=432;outline.height=296
   outline.getContext('2d').drawImage(c,0,0);ctx.clearRect(0,0,432,296)
   for(let i=0;i<8;i++)ctx.drawImage(outline,3.5*Math.cos(i*.785),3.5*Math.sin(i*.785))
   ctx.drawImage(r.domElement,0,0)
   const copy=outline.getContext('2d');copy.clearRect(0,0,432,296);copy.drawImage(c,0,0)
   if(cache.size>=48)cache.delete(cache.keys().next().value)
   cache.set(key,outline)
  }catch(e){portrait(c,id,skin)}
  finally{sc.traverse(m=>{m.skeleton?.dispose();if(m.userData.owned88)m.geometry?.dispose();if(m.geometry?.type==='RingGeometry'){m.geometry.dispose();m.material.dispose()}})}
 }
 return {draw,art,tones}
})()

let closetFilter610='Todas',closetOwned610=false,closetAll610=false
const tiers610=['Todas','Original','Comum','Rara','Épica','Mítica','Lendária','Secreta','Mega Rara']
function closetAction610(k,v){
 if(k==='outfit610'){
  const [id,index]=v.split(':').map(Number)
  if(!A.canSeeXunk(profile,id)||!A.looks(id).some(l=>l.i===index))return true
  closetId=id;lookId=index;wardrobe();return true
 }
 if(!['tier610','owned610','scope610'].includes(k))return false
 if(k==='tier610')closetFilter610=tiers610[Number(v)]||'Todas'
 if(k==='owned610')closetOwned610=!closetOwned610
 if(k==='scope610'){closetAll610=!closetAll610;closetFilter610='Todas'}
 wardrobe()
 const sc=document.querySelector('.details57');if(sc)sc.scrollTop=0
 return true
}
function closetCards610(id,l){
 const own=v=>v.i?has(v.key):has('hero:'+v.id)
 const list=A.looks(id)
 const all=A.rosterHeroes(profile).flatMap(h=>A.looks(h.id)).filter(v=>v.i)
 const unlock=all.filter(own)
 const scope=closetAll610?all:list
 const heading='<div class="gHeader610"><div><small>VESTIÁRIO　/　'+unlock.length+' DE '+all.length+' SKINS</small><h3>'+(closetAll610?'Minha coleção':'Skins de '+A.heroes[id].name)+'</h3></div>'+button('scope610',closetAll610?'Este Xunk':'Ver coleção','soft57')+'</div>'
 const filters=tiers610.map((tier,n)=>{
   const a=n?scope.filter(x=>x.tier===tier):scope
   if(!a.length&&tier!==closetFilter610)return ''
   return button('tier610:'+n,'<i style="--d:'+ (gallery610.tones[tier]||'#fff')+'"></i>'+tier+' <b>'+a.filter(own).length+'/'+a.length+'</b>',active(closetFilter610===tier,'chip610'))
 }).join('')
 const items=(closetAll610?all:list).filter(v=>(closetFilter610==='Todas'||v.tier===closetFilter610)&&(!closetOwned610||own(v)))
 items.sort((a,b)=>Number(own(b))-Number(own(a))||tiers610.indexOf(a.tier)-tiers610.indexOf(b.tier)||a.id-b.id)
 const cards=items.map(v=>{
   const color=gallery610.tones[v.tier]||v.color,unlocked=own(v),equipped=unlocked&&v.i===(profile.skins[v.id]||0)
   const text=equipped?'✓ Em uso':unlocked?'✓ Desbloqueada':!has('hero:'+v.id)?'Xunk bloqueado':v.event611?'Guardiões da Luz':v.price?icon(v.currency==='gems'?'gem':'coin')+v.price:v.key.startsWith('secret:')?'Recompensa':'Passe'
   return button('outfit610:'+v.id+':'+v.i,gallery610.art(v.id,v.i,color)+'<div class="caption610"><small style="color:'+color+'">'+v.tier+(closetAll610?' • '+esc25(A.heroes[v.id].name):'')+'</small><b>'+esc25(v.name)+'</b><em class="'+(unlocked?'owned':'')+'">'+text+'</em></div>',active(v.id===l.id&&v.i===l.i,'skin57 pic610'))
 }).join('')
 return heading+'<div class="chips610">'+filters+button('owned610',(closetOwned610?'✓ ':'')+'Só desbloqueadas',active(closetOwned610,'chip610 only610'))+'</div><div class="looks57">'+(cards||'<p class="empty610">Nenhuma skin com esses filtros. '+button('reset610','Limpar filtros','soft57')+'</p>')+'</div>'
}
// Model fallback if the static portrait did not download.
document.addEventListener('error',e=>{
 const img=e.target
 if(!img.matches?.('img.rig610')||!img.isConnected)return
 const c=document.createElement('canvas');c.setAttribute('aria-label',img.alt)
 img.replaceWith(c);gallery610.draw(c,Number(img.dataset.rig),0)
},true)
