'use strict'
let lookId=0,closetId=0
const xunkPrice=h=>h.story?'Fase '+h.story:h.price.toLocaleString('pt-BR')+((h.currency||(h.rarity>=6?'gems':'coins'))==='gems'?' Vandais':' moedas')
function pickXunk(id){
 if(!A.canSeeXunk(profile,id))return toast('Xunk exclusivo de pacote da loja');
 closetId=id;lookId=profile.skins[id]||0;wardrobe()
}
function skinPrize(key){
 const l=A.findLook(key,profile)
 if(!l)return ''
 return button('won:'+l.key,'<img class="prizeLook64" src="'+portraitPath63(l.id,l.i)+'" alt=""><div>Skin '+l.tier+'<h3>'+A.item(key)+'</h3></div>','wonSkin')
}
function wardrobe(){
 if(!A.canSeeXunk(profile,closetId)){closetId=profile.hero;lookId=profile.skins[closetId]||0;}
 const id=closetId,h=A.heroes[id],looks=A.looks(id),l=looks.find(v=>v.i===lookId)||looks[0]
 const own=has('hero:'+id),equipped=profile.hero===id&&(profile.skins[id]||0)===l.i
 const unlocked=v=>!v.i||has(v.key)
 const thumb=v=>'<canvas data-art="'+id+'" data-skin="'+v.i+'"></canvas>'
 const cards=looks.map(v=>button('look:'+v.i,
    '<div class="skinArt57" style="--dye:'+v.color+'">'+thumb(v)+'</div><b>'+v.name+'</b><small>'+v.tier+'</small><span>'+(v.i===(profile.skins[id]||0)?'✓ Em uso':unlocked(v)?'Na coleção':v.price?icon(v.currency==='gems'?'gem':'coin')+v.price:v.i===8?'Recompensa':'Passe')+'</span>',active(l.i===v.i,'skin57'))).join('')
 const action=A.isMaintenanceHero(id)?button('close','Xunk em manutenção • indisponível','btn',true):equipped?button('close','Em uso ✓','btn'):!own?h.story?button('story','História • fase '+h.story,'btn hot'):button('buy:hero:'+id,'Comprar Xunk • '+xunkPrice(h),'btn hot'):
   unlocked(l)?button('equip:'+l.key,'Equipar','btn hot'):l.price?button('buy:'+l.key,icon(l.currency==='gems'?'gem':'coin')+' Comprar • '+l.price,'btn hot'):l.key.startsWith('secret:')?button('close','Exclusiva de recompensas','btn',true):button('pass','Disponível no passe')
 const content='<div class="label57"><h3>Skins de '+h.name+'</h3><b>'+looks.filter(unlocked).length+' de '+looks.length+'</b></div><div class="looks57">'+cards+'</div>'
 studio57('wardrobe',id,l.i,content,action,l.name,l.tier,l.color)
}
function studio57(view,id,skin,html,buttons,title,sub,color){
 const h=A.heroes[id],a=A.train(profile,id)
 const nav=[['heroes','Xunks'],['wardrobe','Vestiário'],['build','Evolução']].map(([k,label])=>button(k+':'+id,label,'section57 '+(view===(k==='build'?'training':k)?'current':''))).join('')
 const opts=A.collectionHeroes(profile).map(c=>'<option value="'+c.id+'" '+(id===c.id?'selected':'')+'>'+c.name+(A.isMaintenanceHero(c.id)?' • Em manutenção':'')+'</option>').join('')
 const owned=A.collectionHeroes(profile)
 const picker=view==='wardrobe'?'<div class="closetPicker686"><button id="pickerTrigger686" type="button" aria-expanded="false" aria-controls="pickerList686"><span><small>ESCOLHER XUNK</small><b>'+esc25(h.name)+'</b></span><span aria-hidden="true">▾</span></button><div id="pickerList686" class="pickerList686" hidden><label for="pickerSearch686">Selecionar personagem</label><input type="search" id="pickerSearch686" placeholder="Buscar Xunk" autocomplete="off"><div role="listbox" aria-label="Xunks disponíveis" class="pickerOptions686">'+owned.map(c=>'<button type="button" role="option" aria-selected="'+(id===c.id)+'" data-closet-hero="'+c.id+'" style="--xunk-rarity:'+A.colors[c.rarity]+'"><span class="pickerMark686">'+esc25(c.name.slice(0,2).toUpperCase())+'</span><span><b>'+esc25(c.name)+'</b><small>'+esc25(A.rarities[c.rarity])+(A.isMaintenanceHero(c.id)?' · Em manutenção':'')+'</small></span>'+(id===c.id?'<span class="pickerCheck686">✓</span>':'')+'</button>').join('')+'</div><p id="pickerEmpty686" hidden>Nenhum Xunk encontrado.</p></div></div>':'<select id="picker57" aria-label="Trocar Xunk">'+opts+'</select>'
 const pane='<div class="studio57"><div class="top57">'+nav+picker+'</div><div class="split57"><section class="stage57" style="--tone57:'+(color||h.color)+'"><div class="cap57"><small>'+esc25(sub||A.rarities[h.rarity]+' • '+h.role)+'</small><b>Nv. '+a.level+'</b></div><div class="orbit57"><canvas id="stage57" title="Arraste para girar"></canvas></div><div class="heroLabel57">'+(A.canUseHero(profile,id)?'<button type="button" class="superDemo88" aria-label="Ver animação de '+esc25(h.superName)+'">▶ Ver Super</button>':'')+'<h2>'+esc25(title||h.name)+'</h2><small>'+(view==='wardrobe'?h.name+' • ':'')+'Arraste para girar</small></div><div class="buttons57">'+buttons+'</div></section><section class="details57">'+html+'</section></div></div>'
 const prior=page===view?document.querySelector('.details57')?.scrollTop||0:0
 panel(view,view==='wardrobe'?'Vestiário':view==='training'?'Evolução':'Meus Xunks',pane)
 if(view!=='wardrobe')el('picker57').onchange=e=>click((view==='training'?'build':view)+':'+e.target.value)
 else{
  const trigger=el('pickerTrigger686'),list=el('pickerList686'),search=el('pickerSearch686'),empty=el('pickerEmpty686'),options=Array.from(list.querySelectorAll('[data-closet-hero]'));
  const close=()=>{list.hidden=true;trigger.setAttribute('aria-expanded','false')};
  trigger.onclick=()=>{if(!list.hidden){close();return}list.hidden=false;trigger.setAttribute('aria-expanded','true');search.value='';options.forEach(o=>o.hidden=false);empty.hidden=true;search.focus()};
  search.oninput=()=>{const term=search.value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();for(const o of options)o.hidden=!o.textContent.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(term);empty.hidden=options.some(o=>!o.hidden)};
  for(const o of options)o.onclick=()=>{close();pickXunk(Number(o.dataset.closetHero))};
  list.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();trigger.focus()}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const visible=options.filter(o=>!o.hidden),i=visible.indexOf(document.activeElement);visible[(i+(e.key==='ArrowDown'?1:-1)+visible.length)%visible.length]?.focus()}};
 }
 turntable(el('stage57'),id,skin)
 const detail=document.querySelector('.details57')
 detail.scrollTop=prior
 const selected=detail.querySelector('.skin57.active,.xunkCard.active')
 if(selected){const b=selected.getBoundingClientRect(),l=detail.getBoundingClientRect();if(b.bottom>l.bottom||b.top<l.top)detail.scrollTop+=b.top-l.top-6}
}
