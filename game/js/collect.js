'use strict'
const entries=['Clássica','Queda celeste','Giro orbital','Portal arcano']
function extras(){
 const entry=profile.entry||0
 const intro=entries.map((title,i)=>button('entry:'+i,title+'<br>'+(entry===i?'✓ Em uso':!i||has('entry:'+i)?'Equipar':'300 moedas'),active(entry===i,'tab'))).join('')
 panel('extras','Edições especiais','<h2>Entradas</h2><div class="tabs">'+intro+'</div><h2>Rádio AIRA</h2><p>As '+(typeof songs==='undefined'?14:songs.length)+' músicas originais estão disponíveis para todos.</p>'+button('jukebox','Abrir Rádio Aira','btn hot')+
 '<h2>Skins secretas</h2><small>Auras animadas, ataque com rastro de plasma e voz sintetizada se disponível no sistema. Fora da liga, os projéteis ficam 14% mais rápidos e vão 5% mais longe.</small><div class="shelves">'+A.collectionHeroes(profile).flatMap(h=>A.looks(h.id).filter(l=>l.i===8||l.tier==='Secreta').map(l=>({h,l}))).map(({h,l})=>'<div class="merch" style="--accent:#5cffff"><div class="merchArt">'+art(h.id,l.i)+'</div><div><small>'+h.name+'</small><h3>'+l.name+'</h3>'+button('specialLook:'+h.id+':'+l.i,has(l.key)?'Ver':A.skinPurchasable800(l)?icon('gem')+' '+l.price.toLocaleString('pt-BR')+' Vandais':'Exclusiva de recompensas','btn hot')+'</div></div>').join('')+'</div>')
}
function expansionAction(k,v){
 const i=+v
 if(k==='specialLook'){const [id,skin]=v.split(':').map(Number);if(!A.canSeeXunk(profile,id)||!A.looks(id).some(l=>l.i===skin))return true;closetId=id;lookId=skin;wardrobe()}
 else if(k==='secret'){closetId=i;lookId=A.looks(i).find(l=>l.tier==='Secreta')?.i||0;wardrobe()}
 else if(k==='ownTitle'){
   return true
 }else if(k==='album'){
   // Preserve any legacy unlock in inventory; no charges for removed packs.
   jukebox();return true
 }else if(k==='entry'){
   const key=k+':'+i,price=300
   if(!entries[i])return true
   if(!has(key)&&key!=='entry:0'){
     if(profile.coins<price)throw Error('Saldo insuficiente')
     profile.coins-=price;A.give(profile,key)
   }
   if(k==='entry')profile.entry=i
   saveClub();home();extras()
 }else return socialAction(k,v)
 return true
}
function homeWing(){
 return '<div class="wing">'+button('story','<div><small>HISTÓRIA　 •　'+(profile.chapter||0)+'/30</small><h3>A origem<br>de Aira</h3>'+progress(profile.chapter||0,30)+'</div><img src="assets/sortep/laranja-2-punch.png">','bookBtn')+button('club',icon('crown')+' Comunidade','btn')+button('extras',icon('star')+' Especiais','btn')+'</div>'
}

