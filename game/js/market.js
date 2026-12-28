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
window.addEventListener('airaMenusReady',()=>setInterval(refreshCalendar,1000),{once:true})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshCalendar()})
function shop(){
 const p=A.roll(profile)
 const tabs=['Destaques','Xunks','Pacotes','Estilo','Moedas e XP','Cassino AIRA'].map((t,i)=>button('market:'+i,t,active(i===marketPage,'tab'))).join('')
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
 let html=''
 if(marketPage===0){
   const got=p.giftDay===p.day.period
   html='<div class="storeLead">'+pack((p.day.period+A.storeSeed(p,"kit"))%A.kits.length,true)+card('#6affe3',chestArt(6,got),'Todo dia • 00h de Brasília','Presente diário','<p>75 moedas + 10 Vandais + 50 XP</p>',got&&p.giftReceipt?.day===p.day.period?button('giftReceipt','Presente recebido • Ver','btn hot'):button('gift',got?'Resgatado':'Resgatar grátis','btn hot',got),'dailyGift')+'</div><div class="casinoLead"><div><small>SORTEIO VIRTUAL • 15% PRÊMIO</small><h3>Cassino AIRA</h3><p>50 Vandais por giro • 15% prêmio e 85% sem prêmio.</p></div>'+button('market:5','Ver roleta e chances','btn hot')+'</div>'

   html+=head('Ofertas do dia','Novas skins à meia-noite de Brasília')+shelf(A.dailyLooks(p.day.period,p).map(l=>{
     const owned=has(l.key),unlocked=has('hero:'+l.id)
     return card(l.color,art(l.id,l.i),A.heroes[l.id].name+' • −30%',l.name,unlocked?'':'<p>Xunk vendido à parte</p>',owned?button('wardrobe:'+l.id,'Ver skin'):button('deal:'+l.key,cost(Math.floor(l.price*7/10))+' <s>'+l.price+'</s>','btn hot'))
   }))+'<div class="tabs">'+button('extras',icon('star')+' Edições especiais','btn hot')+button('wardrobe',icon('wardrobe')+' Ver todas as skins')+'</div>'
 }else if(marketPage===1){
   html=shelf(A.rosterHeroes().filter(h=>!h.origin).sort((a,b)=>Number(has('hero:'+a.id))-Number(has('hero:'+b.id))).map(h=>{
     const key='hero:'+h.id,on=p.hero===h.id
     return card(A.colors[h.rarity],button('focus:'+h.id,xunkPortrait(h.id,p.skins[h.id]),'viewXunk'),A.rarities[h.rarity],h.name,'<p>'+h.role+'</p>',h.maintenance?button('focus:'+h.id,'EM MANUTENÇÃO','btn',true):has(key)?button('select:'+h.id,on?'Em uso':'Selecionar','btn',on):h.story?button("story","História • "+h.story):pay(key,h.price,h.currency||(h.rarity>=6?'gems':'coins')))
   }))
 }else if(marketPage===2){
   html=head('Pacotes de Xunks','25% de desconto só nos itens que faltam na coleção')+shelf(A.kits.map((_,i)=>pack(i)),'kitGrid')
 }else if(marketPage===3){
   html=button('extras','Skins secretas, entradas e músicas','btn hot')
   for(const [type,label] of [['effect','Impactos'],['avatar','Avatares'],['emote','Emotes']]){
     const keys=new Set([...A.offers.map(o=>o[0]),...p.items,'effect:0'])
     html+=head(label,'')+shelf([...keys].filter(k=>k.startsWith(type+':')).map(k=>{
       const id=k.split(':')[1],fx=type==='effect'?A.impacts[id]:null,offer=A.offers.find(o=>o[0]===k),on=String(p[type])===id
       const img=type==='emote'&&!A.customCosmeticColors[id]?A.emotes[id]:id==='fox'?art(0):icon(fx?.icon||id)
       return card(fx?.color||A.customCosmeticColors[id]||'#6cd8ff',img,'',fx?.name||A.labels[id],'',has(k)||k==='effect:0'?button('equip:'+k,on?'Em uso':'Equipar','btn',on):pay(...offer),'cosmetic')
     }),'cosmetics')
   }
 }else if(marketPage===5){
   html=cassinoAira(p)
 }else{
   html=head('Trocas','Seu nível e progresso no passe serão mantidos.')+'<b>'+A.availableXP(p)+' XP disponíveis para troca</b>'+shelf(A.offers.filter(([k])=>/^(gems|coins):/.test(k)).sort((a,b)=>a[2].localeCompare(b[2])||a[1]-b[1]).map(([k,n,c])=>card(c==='xp'?'#70ffc8':'#ffce48',icon(c==='xp'?'gem':'coin'),'Receba',A.item(k),'',pay(k,n,c))))
 }
 panel('shop','Loja','<section class="shop59"><header><div><small>VITRINE PESSOAL</small><h2>Para '+esc25(p.name)+'</h2></div><div><b id="shopClock54">'+clock54()+'</b><small>À meia-noite de Brasília</small></div></header><nav class="marketNav">'+tabs+'</nav>'+html+'</section>')
}



function cosmeticArtAira(key){
 if(!key)return icon('flag');
 const [kind,id]=key.split(':');
 const symbols={coins:'coin',xp:'star',chest:'chest',hero:'heroes'};
 return icon(symbols[kind]||(kind==='effect'?A.impacts[id]?.icon||'star':kind==='avatar'||kind==='emote'?id:'wardrobe'))
}
function casinoGroupArt(id){return icon({miss:'flag',coins:'coin',xp:'star',chest:'chest',cosmetic:'crystal',skin:'wardrobe',hero:'heroes'}[id]||'star')}
function casinoWheelAira(pool,angle=null){
 const total=pool.reduce((n,r)=>n+r.weight,0);
 let at=0;const arcs=[],numbers=[];
 for(const [i,r] of pool.entries()){
   const a=at/total*360;at+=r.weight;const b=at/total*360;
   arcs.push(r.color+' '+a+'deg '+b+'deg');
   if(r.weight/total>=.065)numbers.push('<span style="--sector:'+((a+b)/2)+'deg">'+(i+1)+'</span>');
 }
 const bg=total?'conic-gradient('+arcs.join(',')+')':'#48505e';
 return '<div class="casinoWheelFrame"><div class="casinoPointer"></div><div class="casinoWheel'+(angle!==null?' casinoSpinning':'')+'" style="--wheel:'+bg+';--stop:'+(angle!==null?1440-angle:0)+'deg">'+numbers.join('')+'<b>AIRA</b></div></div>'
}
function cassinoAira(p){
 const pool=A.casinoOdds(p),last=p.casinoReceipt;
 const format=n=>n.toLocaleString('pt-BR',{maximumFractionDigits:2});
 const list=pool.map((r,i)=>'<article class="casinoOddsRow'+(r.id==='miss'?' casinoNoPrize':'')+'" style="--chance-color:'+r.color+'"><span>'+(i+1)+'</span>'+casinoGroupArt(r.id)+'<div><b>'+r.label+'</b><small>'+(r.keys.length?r.keys.length+' opções equiprováveis':'Sem item recebido')+'</small></div><strong class="casinoPercent">'+format(r.percent)+'%</strong></article>').join('');
 return '<section class="casinoAira"><header><div><small>SORTEIO VIRTUAL • RODADA ÚNICA</small><h2>Cassino AIRA</h2><p>Roleta fictícia • Sem dinheiro real, saque ou giro automático.</p></div><div class="casinoOddsHeadline"><b><strong>15%</strong> COM PRÊMIO</b><b><strong>85%</strong> SEM PRÊMIO</b></div></header><div class="casinoGrid"><div>'+casinoWheelAira(pool)+'<div class="casinoSpinInfo"><b>'+icon('gem')+' 50 Vandais por giro</b><small>Saldo: '+p.gems.toLocaleString('pt-BR')+' Vandais</small>'+button('casinoSpin',p.gems>=A.casinoPrice?'Girar uma vez • 50':'Vandais insuficientes','btn hot',p.gems<A.casinoPrice)+(last?button('casinoLast','Ver último resultado','btn'):'')+'</div></div><div class="casinoOdds"><h3>Chances desta rodada</h3>'+list+'</div></div><p class="casinoSafe">Cada giro usa 50 Vandais virtuais obtidos no jogo; não há compra com dinheiro real, saque ou giro automático. Pode não receber prêmio. A chance global é sempre 15% de prêmio e 85% sem prêmio. As chances individuais dentro dos 15% mudam com o inventário: apenas Xunks disponíveis, skins utilizáveis e cosméticos ainda não possuídos, além de moedas, XP e baús. Nenhuma duplicata de item permanente. Valores arredondados acima.</p></section>'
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
 if(!r)return;
 closeShopReward();
 const gift=kind==='gift',won=gift||r.won!==false,overlay=document.createElement('section');
 overlay.id='shopRewardReveal';overlay.className='shopRewardReveal'+(animate?' animatedReward':'')+(won?'':' noPrizeReveal');overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-labelledby','shopRewardTitle');
 const items=gift?[
 ['coin','+'+r.coins,'Moedas'],['gem','+'+r.gems,'Vandais'],['star','+'+r.xp,'XP'],['pass','+'+r.passXP,'XP do passe']
 ].map(([id,n,label],i)=>'<div class="shopRewardItem" style="--delay:'+i*.12+'s">'+icon(id)+'<b>'+n+'</b><small>'+label+'</small></div>').join(''):
 won?'<div class="shopRewardItem single">'+cosmeticArtAira(r.key)+'<b>'+A.casinoPrizeName(r.key)+'</b><small>Recebido no perfil</small></div>':'<div class="shopRewardItem single"><b>Sem prêmio nesta rodada</b><small>−'+r.cost+' Vandais virtuais</small></div>';
 const description=gift?'Recompensas adicionadas ao seu perfil. Volte depois da meia-noite de Brasília para o próximo presente.':won?'Giro de '+r.cost+' Vandais • Prêmio creditado. Nenhum resgate adicional necessário.':('Resultado sem prêmio • '+r.cost+' Vandais descontados. Saldo após o giro: '+r.after+' Vandais.');
 overlay.innerHTML='<div class="shopRewardBox"><small class="shopRewardKicker">'+(won?'RECOMPENSA CREDITADA':'RESULTADO REGISTRADO')+'</small><h2 id="shopRewardTitle">'+(gift?'Presente diário recebido!':won?'Prêmio recebido!':'Sem prêmio')+'</h2>'+(gift?'<div class="giftRevealChest">'+chestArt(6,true)+'</div>':animate&&r.pool?.length?casinoWheelAira(r.pool,r.angle):'')+'<div class="shopRewardItems">'+items+'</div><p>'+description+'</p><button type="button" class="btn hot">Continuar</button></div>';
 document.body.append(overlay);if(!gift&&won&&r.key?.startsWith('chest:')&&profile.ruinChests){const shortcut=document.createElement('button');shortcut.type='button';shortcut.className='btn';shortcut.textContent='Abrir baús RVM';shortcut.onclick=()=>{closeShopReward();ruinVault()};overlay.querySelector('.shopRewardBox').append(shortcut)}overlay.querySelector('button').addEventListener('click',closeShopReward,{once:true});overlay.querySelector('button').focus();window.addEventListener('keydown',shopRewardKey,true)
}
