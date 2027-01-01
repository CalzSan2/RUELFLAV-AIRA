'use strict'
let marketPage=0
function clockText(){
 const mins=Math.max(0,Math.min(43200,Math.ceil((A.calendar().end-Date.now())/60000)))
 return Math.floor(mins/1440)+' d '+Math.floor(mins/60%24)+' h '+mins%60+' min'
}
function refreshCalendar(){
 const day=profile.day.period,n=profile.season.period
 A.roll(profile)
 if(day!==profile.day.period||n!==profile.season.period){
   A.save('profile',profile)
   if(!activeGame)home()
   if(n!==profile.season.period)passPage=0
   if(page==='daily701')showDaily701(0)
   else if(page==='chest'&&n!==profile.season.period){chestIndex=0;pass()}
   else if(['shop','pass','missions','center'].includes(page))pages[page]()
 }
 if(el('shopClock54'))el('shopClock54').textContent=clock54()
 if(el('seasonClock'))el('seasonClock').textContent=clockText()
 if(el('rankClock901'))el('rankClock901').textContent=clockText()
}
window.addEventListener('airaMenusReady',()=>setInterval(refreshCalendar,1000),{once:true})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshCalendar()})
function shop(){
 const p=A.roll(profile)
 if(!Number.isInteger(marketPage)||marketPage<0||marketPage>5)marketPage=0
 const cash=(n,c='coins')=>(c==='xp'?icon('star'):icon(c==='gems'?'gem':'coin'))+' '+n.toLocaleString('pt-BR')+(c==='xp'?' XP':c==='gems'?' Vandais':'')
 const tabs=['Destaques','Xunks','Pacotes','Estilo','Trocas','Roupas'].map((label,i)=>button('market:'+i,icon(['star','heroes','chest','wardrobe','gem','wardrobe'][i])+label,active(i===marketPage,'tab611'))).join('')
 const buy=(key,n,c='coins',action='buy',old=0)=>button('order611:'+action+':'+key,cash(n,c)+(old?' <s>'+old.toLocaleString('pt-BR')+'</s>':''),'price611')
 const packCash=cost=>Object.entries(cost).filter(([_,n])=>n>0).map(([c,n])=>cash(n,c)).join(' + ')||'0';
 const heading=(title,sub='')=>'<div class="shelfTitle611"><h2>'+title+'</h2><small>'+sub+'</small></div>'
 const shelf=(cards,cl='')=>'<div class="stock611 '+cl+'">'+cards.join('')+'</div>'
 const item=(art,label,name,sub,action,color='#ffdc8f',cls='')=>'<article class="item611 '+cls+'" style="--tone:'+color+'">'+art+'<div class="info611"><small>'+label+'</small><h3>'+esc25(name)+'</h3>'+(sub?'<p>'+esc25(sub)+'</p>':'')+action+'</div></article>'
 const pack=(id,lead=false)=>{
  const kit=A.kit(p,id),full=!kit.keys.length
  const desc=(full?A.kits[id].keys.filter(k=>!A.looksAll.some(l=>l.key===k)):kit.keys).map(A.item).join(' + ')
  return item(gallery610.art(kit.hero,0,'#d68bff'),full?'Pacote completo':(lead?'Oferta do dia　':'Pacote　')+'−25%',kit.name,desc,full?button('wardrobe:'+kit.hero,'Ver coleção','view611'):button('order611:kit:'+id,packCash(kit.price)+' <s>'+packCash(kit.full)+'</s>','price611'),'#ffcdf6',lead?'big611':'')
 }
 let html=''
 if(marketPage===0){
  const got=p.giftDay===p.day.period
  const gift=item('<div class="freeChest611">'+chestArt(6,got)+'</div>',got?'Recebido hoje':'Grátis • Todo dia','Presente diário','75 de ouro, 10 Vandais e 50 XP',got?button('giftReceipt','✓ Ver recibo','view611',!p.giftReceipt):button('gift','Resgatar agora','price611'),'#a3ffe2','gift611')
  const first=(p.day.period+A.storeSeed(p,'kit'))%A.kits.length
  const best=A.kits.map((_,i)=>(first+i)%A.kits.length).find(i=>A.kit(p,i).keys.length)
  html='<div class="lead611">'+pack(best??first,true)+gift+'</div>'+offer701()
  html+='<section class="fashionDoor916"><div class="fashionDoorArt916">'+icon('wardrobe')+'</div><div><small>COLEÇÃO DE HOJE</small><h2>Loja de roupas</h2><p>Dez skins em destaque. Novas ofertas todos os dias à meia-noite.</p>'+button('market:5','ABRIR LOJA DE ROUPAS →','price611')+'</div></section>'
 }else if(marketPage===1){
  const catalog=A.rosterHeroes().filter(h=>!h.origin&&!h.event611).sort((a,b)=>Number(has('hero:'+a.id))-Number(has('hero:'+b.id)))
  html='<div class="find611"><input type="search" id="query611" aria-label="Buscar Xunk" placeholder="Buscar Xunk ou classe"><select id="tierShop611" aria-label="Raridade"><option value="">Todas as raridades</option>'+A.rarities.map(r=>'<option>'+r+'</option>').join('')+'</select><label><input type="checkbox" id="unowned611"> Faltam na coleção</label></div>'
  html+=shelf(catalog.map(h=>{
   const key='hero:'+h.id,on=p.hero===h.id,own=has(key),tone=A.colors[h.rarity]
   const art=button('focus:'+h.id,gallery610.art(h.id,p.skins[h.id],tone),'inspect611')
   const action=A.isMaintenanceHero(h.id)?button('focus:'+h.id,'Em manutenção','view611',true):own?button('select:'+h.id,on?'✓ Em uso':'Selecionar','view611',on):h.story?button('story','História • '+h.story,'view611'):buy(key,h.price,h.currency||(h.rarity>=6?'gems':'coins'))
   return item(art,A.rarities[h.rarity]+' • '+h.role,h.name,'',action,tone).replace('<article ','<article data-hero="'+h.id+'" ')
  }),'stockH611')+'<p hidden id="none611">Nenhum Xunk encontrado com estes filtros.</p>'
 }else if(marketPage===2){
  html=heading('Pacotes de Xunks','Você paga somente pelos itens que faltam, com 25% de desconto.')+shelf(A.kits.map((_,id)=>pack(id)))
 }else if(marketPage===3){
  html='<div class="styleLinks611">'+button('extras','Edições especiais','view611')+button('wardrobe','Abrir vestiário','view611')+'</div>'
  for(const [type,label] of [['effect','Impactos'],['avatar','Avatares'],['emote','Emotes']]){
   const keys=new Set([...A.offers.map(o=>o[0]),...p.items,'effect:0'])
   html+=heading(label)+shelf([...keys].filter(k=>k.startsWith(type+':')).map(k=>{
    const id=k.split(':')[1],fx=type==='effect'?A.impacts[id]:null,offer=A.offers.find(o=>o[0]===k),on=String(p[type])===id
    const art=id==='fox'?gallery610.art(0,0):'<div class="symbol611">'+(type==='emote'&&!A.customCosmeticColors[id]?A.emotes[id]:icon(fx?.icon||id))+'</div>'
    return item(art,'',fx?.name||A.labels[id]||id,'',has(k)||k==='effect:0'?button('equip:'+k,on?'✓ Em uso':'Equipar','view611',on):buy(...offer),fx?.color||A.customCosmeticColors[id]||'#8cddff')
   }),'cos611')
  }
 }else if(marketPage===5){
  const offers=A.dailyLooks(p.day.period),ownedCount=offers.filter(l=>has(l.key)).length;
  html='<section class="fashionHead916"><div><small>VITRINE DIÁRIA • '+offers.length+' SKINS</small><h2>Loja de roupas</h2><p>Algumas peças ficam, outras chegam amanhã. Ofertas iguais para todos.</p></div><div><strong>'+ownedCount+'/'+offers.length+'</strong><small>NA SUA COLEÇÃO</small></div></section>';
  html+=shelf(offers.map(l=>{
   const offer=A.skinOffer916(l.key,p.day.period),hero=A.heroes[l.id],own=has(l.key),heroOwned=has('hero:'+l.id),color=gallery610.tones[l.tier]||l.color;
   const action=own?button('outfit610:'+l.id+':'+l.i,'✓ Adquirida','view611'):!heroOwned?button('focus:'+l.id,'Desbloquear Xunk','view611'):buy(l.key,offer.price,'gems','deal',offer.discount?offer.original:0);
   const art=gallery610.art(l.id,l.i,color)+(offer.discount&&!own?'<span class="fashionPromo916">−'+offer.discount+'%</span>':'');
   return item(art,hero.name+' • '+l.tier,l.name,!heroOwned&&!own?'Requer '+hero.name+' · '+offer.price.toLocaleString('pt-BR')+' Vandais':'',action,color,'fashionCard916');
  }),'fashionGrid916')+button('market:0','‹ Voltar aos destaques','view611');
 }else{
  html=heading('Trocas','Saldo disponível • '+A.availableXP(p).toLocaleString('pt-BR')+' XP')+'<p>Trocar XP preserva o nível da conta e o progresso do passe.</p>'
  html+=shelf(A.offers.filter(([k])=>/^(gems|coins):/.test(k)).sort((a,b)=>a[2].localeCompare(b[2])||a[1]-b[1]).map(([k,n,c])=>item('<div class="symbol611">'+icon(c==='xp'?'gem':'coin')+'</div>','Receba',A.item(k),'',buy(k,n,c),c==='xp'?'#89ffe7':'#ffd967')))
 }
 panel('shop','Loja','<section class="store611"><nav>'+tabs+'<div><small>RENOVAÇÃO</small><b id="shopClock54">'+clock54()+'</b></div></nav>'+html+'</section>')
 if(marketPage===1){
  const norm=t=>String(t).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
  const filter=()=>{
   const term=norm(el('query611').value),tier=el('tierShop611').value
   let found=0
   for(const card of document.querySelectorAll('.stockH611 article')){
    const h=A.heroes[card.dataset.hero]
    card.hidden=!norm(h.name+' '+h.role).includes(term)||!!tier&&A.rarities[h.rarity]!==tier||el('unowned611').checked&&has('hero:'+h.id)
    if(!card.hidden)found++
   }
   el('none611').hidden=found>0
  }
  for(const k of ['query611','tierShop611','unowned611'])el(k).oninput=filter
 }
}
function confirm611(value){
 if(page!=='shop'||document.querySelector('.receipt611'))return
 const [action,...parts]=value.split(':'),key=parts.join(':'),p=profile
 const kit=action==='kit'?A.kit(p,+key):null
 const daily=action==='deal'?A.skinOffer916(key,p.day.period):null
 const look=daily?.look;
 if(look&&(!has('hero:'+look.id)||has(key)))return toast('Desbloqueie o Xunk e confira o estoque atual.');
 const offer=action==='buy'?A.offers.find(x=>x[0]===key):null
 if(!offer&&!look&&!kit)return
 const cost=kit?kit.price:look?{gems:daily.price}:{[offer[2]||'coins']:offer[1]};
 const charges=Object.entries(cost).filter(([_,price])=>price>0).map(([c,price])=>({price,current:c==='xp'?A.availableXP(p):p[c],unit:c==='xp'?'XP':c==='gems'?'Vandais':'ouro'}));
 const insufficient=charges.some(x=>x.current<x.price);
 const totals=charges.map(({price,current,unit})=>'<div><span>Preço • '+unit+'</span><b>'+price.toLocaleString('pt-BR')+' '+unit+'</b></div><div><span>'+(current<price?'Faltam':'Saldo após a compra')+'</span><b>'+Math.abs(current-price).toLocaleString('pt-BR')+' '+unit+'</b></div>').join('');
 const label=kit?kit.name:A.item(key)
 const desc=kit?kit.keys.map(A.item).join(' + '):look&&!has('hero:'+look.id)?'Apenas a skin. O Xunk é vendido à parte.':''
 const d=document.createElement('dialog')
 d.className='receipt611'
 d.innerHTML='<small>CONFIRMAR '+(/^(coins|gems):/.test(key)?'TROCA':'COMPRA')+'</small><h2>'+esc25(label)+'</h2><p>'+esc25(desc)+'</p>'+totals+'<footer><button type="button">Voltar</button><button type="button" '+(insufficient?'disabled':'')+'>'+(insufficient?'Saldo insuficiente':'Confirmar')+'</button></footer>'

 document.body.append(d)
 d.addEventListener('close',()=>d.remove(),{once:true})
 d.querySelector('button').onclick=()=>d.close()
 d.onkeydown=e=>e.stopPropagation()
 d.querySelector('button:last-child').onclick=async()=>{
  d.close()
  if(page!=='shop')return
  if(daily){const current=A.skinOffer916(key);if(!current||current.price!==daily.price||A.day()!==p.day.period){shop();return toast('A loja renovou. Confira o preço atual.')}}
  try{await change(action,kit?+key:key)}catch(err){toast(err.message)}
 }
 d.showModal()
}

function closeShopReward(){
 const overlay=document.getElementById('shopRewardReveal');
 if(!overlay)return;
 overlay.remove();window.removeEventListener('keydown',shopRewardKey,true);
 document.querySelector('.content button:not([disabled])')?.focus({preventScroll:true})
}
function shopRewardKey(e){
 if(!document.getElementById('shopRewardReveal'))return;
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeShopReward()}
 else if(e.key==='Tab'){e.preventDefault();e.stopImmediatePropagation();const buttons=[...document.querySelectorAll('#shopRewardReveal button')],i=buttons.indexOf(document.activeElement);buttons[(i+(e.shiftKey?-1:1)+buttons.length)%buttons.length]?.focus()}
}
function showShopReward(kind,r,animate=true){
 if(kind!=='gift'||!r)return
 closeShopReward()
 const overlay=document.createElement('section')
 overlay.id='shopRewardReveal'
 overlay.className='shopRewardReveal'+(animate?' animatedReward':'')
 overlay.setAttribute('role','dialog')
 overlay.setAttribute('aria-modal','true')
 overlay.setAttribute('aria-labelledby','shopRewardTitle')
 const items=[['coin','+'+r.coins,'Moedas'],['gem','+'+r.gems,'Vandais'],['star','+'+r.xp,'XP'],['pass','+'+r.passXP,'XP do passe']].map(([id,n,label],i)=>'<div class="shopRewardItem" style="--delay:'+i*.12+'s">'+icon(id)+'<b>'+n+'</b><small>'+label+'</small></div>').join('')
 overlay.innerHTML='<div class="shopRewardBox"><small class="shopRewardKicker">PRESENTE DIÁRIO</small><h2 id="shopRewardTitle">Presente recebido!</h2><div class="giftRevealChest">'+chestArt(6,true)+'</div><div class="shopRewardItems">'+items+'</div><p>Volte depois da meia-noite de Brasília.</p><button type="button" class="btn hot">Continuar</button></div>'
 document.body.append(overlay)
 overlay.querySelector('button').addEventListener('click',closeShopReward,{once:true})
 overlay.querySelector('button').focus()
 window.addEventListener('keydown',shopRewardKey,true)
}
