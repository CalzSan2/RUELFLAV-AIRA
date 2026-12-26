'use strict'
let lookId=0,closetId=0
const xunkPrice=h=>h.story?'Fase '+h.story:h.price.toLocaleString('pt-BR')+(h.rarity>=6?' Vandais':' moedas')
function pickXunk(id){
 if(!A.canSeeXunk(profile,id))return toast('Xunk exclusivo de pacote da loja');
 closetId=id;lookId=profile.skins[id]||0;wardrobe()
}
function skinPrize(key){
 const l=A.looksAll.find(v=>v.key===key)
 if(!l)return ''
 return button('won:'+l.key,'<canvas data-art="'+l.id+'" data-skin="'+l.i+'"></canvas><div>Skin '+l.tier+'<h3>'+A.item(key)+'</h3></div>','wonSkin')
}
function wardrobe(){
 if(!A.canSeeXunk(profile,closetId)){closetId=profile.hero;lookId=profile.skins[closetId]||0;}
 const id=closetId,h=A.heroes[id],looks=A.looks(id),l=looks.find(v=>v.i===lookId)||looks[0]
 const own=has('hero:'+id),equipped=profile.hero===id&&(profile.skins[id]||0)===l.i
 const unlocked=v=>!v.i||has(v.key)
 const thumb=v=>'<canvas data-art="'+id+'" data-skin="'+v.i+'"></canvas>'
 const names=A.collectionHeroes(profile).map(c=>button('wardrobe:'+c.id,c.name,active(c.id===id,'tab'))).join('')
 const cards=looks.map(v=>button('look:'+v.i,
   '<span class="fabric" style="--rarity:'+v.color+'">'+thumb(v)+'<b>'+v.name+'</b><small>'+v.tier+'</small><i>'+(unlocked(v)?'✓':v.price?icon(v.currency==='gems'?'gem':'coin')+v.price:'RVM')+'</i></span>',active(v.i===l.i,'swatch'))).join('')
 let action=equipped?button('close','Em uso  ✓','btn hot'):!own&&h.story?button('story','História • fase '+h.story,'btn hot'):!own?button('buy:hero:'+id,'Comprar Xunk • '+xunkPrice(h),'btn hot'):
   unlocked(l)?button('equip:'+l.key,'Equipar','btn hot'):l.price?button('buy:'+l.key,icon(l.currency==='gems'?'gem':'coin')+' Comprar • '+l.price,'btn hot'):l.key.startsWith('secret:')?button('close','Skin secreta • obtenha em recompensas','btn'):button('pass','Disponível no passe')
 panel('wardrobe','Vestiário','<div class="closetTabs">'+names+'</div><div class="closet"><div class="runway" style="--rarity:'+l.color+'"><strong>'+l.tier+'</strong>'+'<canvas id="spin" title="Arraste para girar. Clique duas vezes para girar automaticamente."></canvas>'+'<small>'+h.name+'</small><h2>'+l.name+'</h2>'+(l.i===9?'<small>Skin animada • Manto e energia em movimento</small>':'')+(l.i===8?'<small>Voz e aura • Projéteis mais rápidos fora da liga</small>':'')+action+'</div><section><div class="collectionHead"><h3>Skins de '+h.name+'</h3><small>'+looks.filter(unlocked).length+' / '+looks.length+'</small></div><div class="swatches">'+cards+'</div></section></div>')
 turntable(el('spin'),id,l.i)
}

