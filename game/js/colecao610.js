'use strict'
// Wide illustrated cards. Render the equipped 3D skin and frame the head from actual rig bounds.
const gallery610=(()=>{
 const cache=new Map(),tones={Original:'#bcd2dc',Comum:'#82ecb8',Rara:'#5fd8ff','Super-rara':'#6ca4ff','Épica':'#c594ff','Mítica':'#ff7397','Lendária':'#ffcf61',Secreta:'#99f6e1','Mega Rara':'#ff94d7'}
 const framing=[
 [1.55,-2],[1.65,-13],[1.74,-15],[1.64,-8],[1.58,-30],[1.45,0],[1.84,-9],[2.46,18],[2.5,24],
 [1.60,7],[1.72,-9],[2.55,27,5],[1.48,-3],[1.65,-14],[1.47,0],[1.59,-11],[1.37,0],[1.9,-17],
 [1.66,-10],[2.04,-10],[1.54,5],[1.98,-2],[1.37,6],[1.41,-5],[1.62,-9],[1.45,-6],[1.43,0],
 [1.87,-40,8],[1.38,-9,-6],[1.45,0],[1.42,0],[1.54,-9],[1.51,-4],[1.61,-12],[1.66,-10],null,[1.46,-4],[1.48,-4]]
 // Pre-rendered through this same gallery, using the exact game model.
 // All ordinary variants are current; special/evolved/new ones render live.
 // Put a newly remodeled ID here until its snapshots have been regenerated.
 const livePortraitIds702=new Set([7])
 const staticPortraitKeys702=new Set('0-0 0-1 0-2 0-4 0-5 0-6 0-7 0-8 1-1 1-2 1-4 1-5 1-6 1-7 1-8 2-1 2-3 2-4 2-5 2-6 2-7 2-8 3-0 3-1 3-3 3-4 3-5 3-6 3-7 3-8 4-1 4-4 4-5 4-6 4-7 4-8 5-1 5-2 5-4 5-5 5-6 5-7 5-8 6-0 6-1 6-4 6-5 6-6 6-7 6-8 7-0 7-1 7-4 7-5 7-6 7-7 7-8 8-0 8-1 8-4 8-5 8-6 8-7 8-8 9-1 9-4 9-5 9-6 9-7 9-8 10-1 10-4 10-5 10-6 10-7 10-8 11-0 11-1 11-4 11-5 11-6 11-7 11-8 11-9 12-1 12-4 12-5 12-6 12-7 12-8 13-1 13-4 13-5 13-6 13-7 13-8 14-1 14-4 14-5 14-6 14-7 14-8 15-1 15-4 15-5 15-6 15-7 15-8 16-1 16-4 16-5 16-6 16-7 16-8 17-1 17-4 17-5 17-6 17-7 17-8 18-1 18-4 18-5 18-6 18-7 18-8 19-1 19-2 19-3 19-4 19-5 19-6 20-1 20-2 20-3 20-4 21-1 21-2 21-3 21-4 22-1 22-2 22-3 22-4 23-1 23-2 23-3 23-4 23-5 23-6 24-1 24-2 24-3 24-4 24-5 25-1 25-2 25-3 25-4 25-5 26-1 26-2 26-3 26-4 26-5 27-1 27-2 27-3 27-4 27-5 28-1 28-2 28-3 29-1 29-2 29-3 30-1 30-2 30-3 31-1 31-2 31-3 32-1 32-2 32-3 33-1 33-2 33-3 33-4 33-5 34-1 34-2 34-3 34-4 34-5 37-1 37-2 37-3 38-0 38-1 39-0 39-1 39-2 39-3 39-4 39-5'.split(' '))
 function art(id,skin=0,tint,evolved=false){
  const col=tint||A.colors[A.heroes[id].rarity]||tones.Rara
  const [zoom,lift,shift=0]=!skin?[1,0]:[1,0]
  const alt=esc25(A.heroes[id].name)
  const key=id+'-'+skin
  const oldStatic=!skin&&!A.trioLivre702.includes(id)&&framing[id]
  // Actual new outfit renders are generated lazily instead of stale 7.x art.
  const src=!skin&&!evolved&&id>=0&&(id<=41||id>=47&&id<=58)&&id!==35?'assets/retratos710/'+id+'.webp'+(id>=54&&id<=58?'?v=91900':id===47?'?v=91203':''):'';
  const view=src?'<img loading="lazy" decoding="async" class="rig610" data-rig="'+id+'" data-skin="'+skin+'" alt="'+alt+'" src="'+src+'">':'<canvas data-art="'+id+'" data-skin="'+skin+'" data-illustrated '+(evolved?'data-evo701 ':'')+'aria-label="'+alt+'"></canvas>'
  return '<div class="art610" style="--tint:'+col+';--zoom:'+zoom+';--lift:'+lift+'%;--shift:'+shift+'%">'+view+'</div>'
 }
 function draw(c,id,skin=0){
  const evolved=c.hasAttribute('data-evo701'),key=portraitKey702(id,skin,evolved)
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
   const size=Math.max(hh*1.06,(bounds.max.x-bounds.min.x)*.8)
   const center=(bounds.max.y+bounds.min.y)*.5,left=bounds.getCenter(new T.Vector3()).x
   const cam=new T.OrthographicCamera(-size*216/296,size*216/296,size/2,-size/2,.1,80)
   cam.position.set(left,center+.32,10);cam.lookAt(left,center,0)
   const rim=new T.DirectionalLight(0xb9eaff,.7);rim.position.set(3,4,-3);sc.add(rim)
   const warm=new T.DirectionalLight(0xffcc91,.69);warm.position.set(3,2,4);sc.add(warm)
   r.setSize(432,296,false);r.render(sc,cam)
   ctx.filter='saturate(1.23) contrast(1.07)';ctx.drawImage(r.domElement,0,0);ctx.filter='none'
   ctx.globalCompositeOperation='source-in';ctx.fillStyle='#ffeeca';ctx.fillRect(0,0,432,296);ctx.globalCompositeOperation='source-over'
   const outline=document.createElement('canvas');outline.width=432;outline.height=296
   outline.getContext('2d').drawImage(c,0,0);ctx.clearRect(0,0,432,296)
   for(let i=0;i<8;i++)ctx.drawImage(outline,3.5*Math.cos(i*.785),3.5*Math.sin(i*.785))
   ctx.drawImage(r.domElement,0,0)
   const copy=outline.getContext('2d');copy.clearRect(0,0,432,296);copy.drawImage(c,0,0)
   if(cache.size>=64)cache.delete(cache.keys().next().value)
   cache.set(key,outline)
  }catch(e){portrait(c,id,skin)}
  finally{sc.traverse(m=>{m.skeleton?.dispose();if(m.userData.owned88)m.geometry?.dispose();if(m.geometry?.type==='RingGeometry'){m.geometry.dispose();m.material.dispose()}})}
 }
 return {draw,art,tones,cached:(id,skin,evolved)=>cache.has(portraitKey702(id,skin,evolved)),clear:()=>cache.clear()}
})()

let closetFilter610='Todas',closetOwned610=false,closetAll610=false
const tiers610=['Todas','Original','Comum','Rara','Super-rara','Épica','Mítica','Lendária','Secreta','Mega Rara']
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
   const text=equipped?'✓ Em uso':unlocked?'✓ Desbloqueada':!has('hero:'+v.id)?'Xunk bloqueado':v.event611?'Guardiões da Luz':v.passOnly800?'Skin do Passe':A.skinPurchasable800(v)?(A.skinOffer916(v.key)?'Na Loja de Roupas':'Aguarde a rotação'):v.key.startsWith('secret:')?'Recompensa':'Passe'
   return button('outfit610:'+v.id+':'+v.i,gallery610.art(v.id,v.i,color)+'<div class="caption610"><small style="color:'+color+'">'+v.tier+(closetAll610?' • '+esc25(A.heroes[v.id].name):'')+'</small><b>'+esc25(v.name)+'</b><em class="'+(unlocked?'owned':'')+'">'+text+'</em></div>',active(v.id===l.id&&v.i===l.i,'skin57 pic610'))
 }).join('')
 return heading+'<div class="chips610">'+filters+button('owned610',(closetOwned610?'✓ ':'')+'Só desbloqueadas',active(closetOwned610,'chip610 only610'))+'</div><div class="looks57">'+(cards||'<p class="empty610">Nenhuma skin com esses filtros. '+button('reset610','Limpar filtros','soft57')+'</p>')+'</div>'
}
// Model fallback if the static portrait did not download.
document.addEventListener('error',e=>{
 const img=e.target
 if(!img.matches?.('img.rig610')||!img.isConnected)return
 const c=document.createElement('canvas');c.setAttribute('aria-label',img.alt)
 c.dataset.art=img.dataset.rig;c.dataset.skin=img.dataset.skin||'0';c.setAttribute('data-illustrated','')
 img.replaceWith(c);portraitObserver56.observe(c)
},true)
