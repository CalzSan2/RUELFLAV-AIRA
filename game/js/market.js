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
   if(page==='chest'&&n!==profile.season.period){chestIndex=0;pass()}
   else if(['shop','pass','missions'].includes(page))pages[page]()
 }
 if(el('shopClock54'))el('shopClock54').textContent=clock54()
 if(el('seasonClock'))el('seasonClock').textContent=clockText()
}
setInterval(refreshCalendar,1000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshCalendar()})
function shop(){
 const p=A.roll(profile)
 const tabs=['Destaques','Xunks','Pacotes','Estilo','Moedas e XP'].map((t,i)=>button('market:'+i,t,active(i===marketPage,'tab'))).join('')
 const cost=(n,c)=>c==='xp'?n+' XP':icon(c==='gems'?'gem':'coin')+' '+n
 const pay=(k,n,c)=>button('buy:'+k,cost(n,c),'btn hot')
 const shelf=(cards,cl='')=>'<div class="shelves '+cl+'">'+cards.join('')+'</div>'
 const head=(title,text)=>'<div class="marketHead"><h2>'+title+'</h2><small>'+text+'</small></div>'
 const card=(color,img,label,title,info,action,cls='merch')=>'<article class="'+cls+'" style="--accent:'+color+'"><div class="merchArt">'+img+'</div><div><small>'+label+'</small><h3>'+title+'</h3>'+info+action+'</div></article>'
 const pack=(id,lead=false)=>{
   const kit=A.kit(p,id),full=!kit.keys.length
   const details=(full?A.kits[id].keys:kit.keys).map(A.item).join(' + ')
   return card('#db87ff',art(kit.hero,kit.skin),full?'Coleção completa':'Pacote • −25%',kit.name,'<p>'+details+'</p>',button('kit:'+id,full?'Adquirido':cost(kit.price)+' <s>'+kit.full+'</s>','btn hot',full),lead?'cargo':'merch')
 }
 const packs=A.sortepDaily(p.day.period,p).map(id=>A.sortepPack(p,id)).filter(Boolean);
 const sortepShelf=()=>packs.length?head('SORTEP NIAK · Pacotes exclusivos','2 convidados por dia')+ '<div class="sortepPackGrid">'+packs.map(q=>'<article class="sortepPack" style="--accent:'+q.h.color+'"><div class="sortepPackArt">'+art(q.id,0)+'<span class="sortepPackTag">CROSSOVER</span></div><div class="sortepPackInfo"><small>Pacote exclusivo • '+A.rarities[q.h.rarity]+'</small><h3>'+q.h.name+'</h3><p>Xunk permanente + skin '+q.skin.name+'</p>'+button('sortepPack:'+q.id,q.owned?'Já adquirido':cost(q.price,q.currency),'btn hot',q.owned)+'</div></article>').join('')+'</div>':'';
 let html=''
 if(marketPage===0){
   const got=p.giftDay===p.day.period
   html='<div class="storeLead">'+pack((p.day.period+A.storeSeed(p,"kit"))%A.kits.length,true)+card('#6affe3',chestArt(6,got),'Todo dia • 00h de Brasília','Presente diário','<p>75 moedas + 10 Vandais + 50 XP</p>',button('gift',got?'Resgatado':'Resgatar grátis','btn hot',got),'dailyGift')+'</div>'
   html+=sortepShelf();
   html+=head('Ofertas do dia','Novas skins à meia-noite de Brasília')+shelf(A.dailyLooks(p.day.period,p).map(l=>{
     const owned=has(l.key),unlocked=has('hero:'+l.id)
     return card(l.color,art(l.id,l.i),A.heroes[l.id].name+' • −30%',l.name,unlocked?'':'<p>Xunk vendido à parte</p>',owned?button('wardrobe:'+l.id,'Ver skin'):button('deal:'+l.key,cost(Math.floor(l.price*7/10))+' <s>'+l.price+'</s>','btn hot'))
   }))+'<div class="tabs">'+button('extras',icon('star')+' Edições especiais','btn hot')+button('wardrobe',icon('wardrobe')+' Ver todas as skins')+'</div>'
 }else if(marketPage===1){
   html=button('galeria:27','Galeria SORTEP NIAK  ·  27 convidados','snLink54')+shelf(A.heroes.filter(h=>!h.origin).sort((a,b)=>Number(has('hero:'+a.id))-Number(has('hero:'+b.id))).map(h=>{
     const key='hero:'+h.id,on=p.hero===h.id
     return card(A.colors[h.rarity],button('focus:'+h.id,xunkPortrait(h.id,p.skins[h.id]),'viewXunk'),A.rarities[h.rarity],h.name,'<p>'+h.role+'</p>',has(key)?button('select:'+h.id,on?'Em uso':'Selecionar','btn',on):h.story?button("story","História • "+h.story):pay(key,h.price,h.rarity>=6?'gems':'coins'))
   }))
 }else if(marketPage===2){
   html=sortepShelf()+head('Pacotes de Xunks','25% de desconto só nos itens que faltam na coleção')+shelf(A.kits.map((_,i)=>pack(i)),'kitGrid')
 }else if(marketPage===3){
   html=button('extras','Skins secretas, entradas e músicas','btn hot')
   for(const [type,label] of [['effect','Impactos'],['avatar','Avatares'],['emote','Emotes']]){
     const keys=new Set([...A.offers.map(o=>o[0]),...p.items,'effect:0'])
     html+=head(label,'')+shelf([...keys].filter(k=>k.startsWith(type+':')).map(k=>{
       const id=k.split(':')[1],fx=type==='effect'?A.impacts[id]:null,offer=A.offers.find(o=>o[0]===k),on=String(p[type])===id
       const img=type==='emote'?A.emotes[id]:id==='fox'?art(0):icon(fx?.icon||id)
       return card(fx?.color||'#6cd8ff',img,'',fx?.name||A.labels[id],'',has(k)||k==='effect:0'?button('equip:'+k,on?'Em uso':'Equipar','btn',on):pay(...offer),'cosmetic')
     }),'cosmetics')
   }
 }else{
   html=head('Trocas','Seu nível e progresso no passe serão mantidos.')+'<b>'+A.availableXP(p)+' XP disponíveis para troca</b>'+shelf(A.offers.filter(([k])=>/^(gems|coins):/.test(k)).sort((a,b)=>a[2].localeCompare(b[2])||a[1]-b[1]).map(([k,n,c])=>card(c==='xp'?'#70ffc8':'#ffce48',icon(c==='xp'?'gem':'coin'),'Receba',A.item(k),'',pay(k,n,c))))
 }
 panel('shop','Loja','<section class="shop59"><header><div><small>VITRINE PESSOAL</small><h2>Para '+esc25(p.name)+'</h2></div><div><b id="shopClock54">'+clock54()+'</b><small>À meia-noite de Brasília</small></div></header><nav class="marketNav">'+tabs+'</nav>'+html+'</section>')
}

