'use strict'
const shard701='<svg class="shard701" viewBox="0 0 64 72" aria-hidden="true"><path d="M32 2 58 21 48 53 32 70 12 53 5 25Z" fill="#371474" stroke="#edd8ff" stroke-width="3"/><path fill="#f7e5ff" d="M32 4 8 25 25 20Z"/><path fill="#bd72ff" d="M32 4 25 20 46 23Z"/><path fill="#79efff" d="M32 4 46 23 56 21Z"/><path fill="#a03dff" d="M8 25 25 20 16 49Z"/><path fill="#651ce2" d="M25 20 46 23 32 66 16 49Z"/><path fill="#e684ff" d="M46 23 56 21 46 50 32 66Z"/><path fill="#4713a5" d="M16 49 35 49 32 66Z"/><path fill="#fff" d="M33 20 36 31 45 35 35 37 30 50 28 38 20 35 29 31Z"/><path fill="#abffff" d="M8 11 10 17 16 18 10 20 8 27 6 20 0 18 6 16Z"/></svg>'
function meter701(n){
 return '<span class="meter701" aria-label="'+n+' de 6 fragmentos">'+Array.from({length:6},(_,i)=>'<i class="'+(i<n?'on':'')+'"></i>').join('')+'</span>'
}
function portrait701(id,skin){
 const n=A.evoCount(profile,id),on=A.evolved(profile,id)
 const name=esc25(A.heroes[id].name);
 return '<div class="art710"><img loading="lazy" decoding="async" src="assets/retratos710/'+id+'.webp" alt="'+name+'"><span class="artName710" aria-hidden="true">'+name+'</span></div>'+(A.evoEligible(profile,id)?'<span class="badge701" data-do="evolution701:'+id+'">'+shard701+(n===6?'6/6':n+'/6')+'</span>'+meter701(n):'')
}
function evoLink701(id){
 if(!A.evoEligible(profile,id))return ''
 const n=A.evoCount(profile,id)
 return button('evolution701:'+id,shard701+'<span><b>'+(n===6?'Evolução • '+A.evoForms[id][0]:'Evolução de '+esc25(A.heroes[id].name))+'</b>'+meter701(n)+'</span><strong>'+(n===6?(A.evolved(profile,id)?'Ativa':'Ativar'):n+' / 6')+'　›</strong>','link701')
}
function offer701(){
 return '<section class="offer701">'+shard701+'<div><small>EVOLUÇÃO　•　'+(profile.wild701||0)+' NA CONTA</small><h3>Fragmento universal</h3><p>Escolha o Xunk depois da compra, em Meus Xunks.</p></div>'+button('wildBuy701','+1　'+icon('gem')+' '+A.evoPrice.toLocaleString('pt-BR'),'price611',!A.evoPool(profile).length)+'</section>'
}
function dailyBar701(){
 const d=A.dailyVault(profile),wins=A.dailyWins702(profile,d),available=d.boxes.filter((c,i)=>!c.reward&&A.dailyUnlocked702(profile,i,d)).length
 return '<section class="daily701" aria-label="Baús diários"><div><b>RVM DIÁRIO　'+wins+'/5 VITÓRIAS</b><span>'+available+' para abrir • Renova às 00h</span></div><nav>'+d.boxes.map((c,i)=>{
  const locked=!A.dailyUnlocked702(profile,i,d),label='Baú diário '+(i+1)+(c.reward?', ver recompensa':locked?', bloqueado: vença partidas':', abrir')
  return button('daily701:'+i,chestArt(c.stage,!!c.reward)+(c.reward?'<i>✓</i>':locked?'<i>🔒</i>':c.stage>1?'<i>'+c.stage+'</i>':''),'dailyBox701'+(c.reward?' taken':locked?' locked':''),locked).replace('<button ','<button aria-label="'+label+'" title="'+label+'" ')
 }).join('')+'</nav></section>'
}
let currentDaily701=0,currentEvo701=0
function showDaily701(i){
 const d=A.dailyVault(profile)
 if(!Number.isInteger(i)||!d.boxes[i])return
 if(!A.dailyUnlocked702(profile,i,d))return toast('Vença uma partida para liberar o próximo baú.')
 currentDaily701=i
 panel('daily701','Baú RVM diário',vaultPage64(d.boxes[i],false,i))
}
function fragmentPrize701(f){
 if(!f||!A.heroes[f.hero])return ''
 const name=esc25(A.heroes[f.hero].name)
 return button('evolution701:'+f.hero,shard701+'<span><b>+1 Fragmento de evolução</b><strong>'+name+'　'+f.count+'/6'+(f.count===6?' • Evoluiu!':'')+'</strong></span>','prize701')
}
function showEvolution701(id,unlocked=false){
 if(!A.evoEligible(profile,id))return
 currentEvo701=id
 const [title,,color,basic,special]=A.evoForms[id],h=A.heroes[id],n=A.evoCount(profile,id),done=n===6,active=A.evolved(profile,id),stock=profile.wild701||0
 const [ability,description]=A.traits701[id]
 const action=done?button('switch701:'+id,active?'Usar forma clássica':'Ativar evolução','primary701'):
  button('wildUse701:'+id,'Aplicar 1 universal','primary701',!stock)+button('wildBuy701',icon('gem')+' '+A.evoPrice.toLocaleString('pt-BR')+'　Comprar 1','second701')
 const preview='<div class="preview701"><span>'+(done?active?'EVOLUÇÃO ATIVA':'FORMA DESBLOQUEADA':'PRÉVIA 3D')+'</span><canvas id="turn701" title="Arraste para girar"></canvas><h2>'+h.name+'</h2><strong>'+title+'</strong></div>'
 const slot='<header>'+shard701+'<div><small>FRAGMENTOS DE '+esc25(h.name.toUpperCase())+'</small>'+meter701(n)+'</div><b>'+n+'/6</b></header>'
 const tips=done&&id===A.fantomId?'A travessia e o contato melhorados ficam ativos enquanto a forma evoluída estiver equipada.':done?'Com o último losango dourado, o próximo ataque ativa a técnica. Alterne de forma sem perder o progresso.':'Cada baú RVM tem 10% de chance de dar 1 fragmento para um Xunk disponível. O sexto ativa a evolução.'
 panel('evolution701','Evolução do Xunk','<section class="forge701 '+(unlocked?'unlocked701':'')+'" style="--shine:'+color+'">'+preview+'<div class="powers701">'+slot+'<p>'+tips+'</p><article class="ability701"><small>ESPECIALIDADE　•　'+ability+'</small><div>'+description+'</div></article><article><small>'+(id===A.fantomId?'PASSIVA':'A CADA 3 ATAQUES')+' • '+esc25(h.attack)+'</small><div>'+A.evoBasics[basic]+'</div></article><article><small>SUPER • '+esc25(h.superName)+'</small><div>'+A.evoSupers[special]+'</div></article><p>'+shard701+' Fragmentos universais disponíveis　<b>'+stock+'</b></p><footer>'+action+'</footer><footer>'+button('heroes:'+id,'‹ Meus Xunks','quiet701')+button('testEvo701:'+id,'Testar no treino','quiet701',!!room&&!privateTrialAllowed651(room))+'</footer></div></section>')
 turntable(el('turn701'),id,profile.skins[id]||0,null,true)
 if(unlocked)tone(660,.48,false,1500)
}
function confirmWild701(use,id){
 if(document.querySelector('dialog[open]'))return
 const p=profile,from=page,d=document.createElement('dialog'),cost=A.evoPrice
 const ok=use?p.wild701>0:p.gems>=cost
 d.className='receipt611 confirm701'
 d.innerHTML=shard701+'<small>'+(use?'APLICAR FRAGMENTO':'CONFIRMAR COMPRA')+'</small><h2>'+(use?esc25(A.heroes[id].name):'Fragmento universal')+'</h2><p>'+(use?'Um universal será vinculado a este Xunk. Essa escolha é permanente.':'Você receberá 1 universal para usar em Meus Xunks. O saldo será descontado em Vandais.')+'</p><div><span>'+(use?'Evolução':'Preço')+'</span><b>'+(use?A.evoCount(p,id)+' → '+(A.evoCount(p,id)+1)+' de 6':cost.toLocaleString('pt-BR')+' Vandais')+'</b></div>'+(use?'':'<div><span>'+(ok?'Saldo após a compra':'Faltam')+'</span><b>'+Math.abs(p.gems-cost).toLocaleString('pt-BR')+' Vandais</b></div>')+'<footer><button type="button">Voltar</button><button type="button" '+(ok?'':'disabled')+'>'+(ok?'Confirmar':'Saldo insuficiente')+'</button></footer>'
 document.body.append(d)
 d.onclose=()=>d.remove()
 d.onkeydown=e=>e.stopPropagation()
 d.querySelector('button').onclick=()=>d.close()
 d.querySelector('button:last-child').onclick=e=>{
  if(!d.open||page!==from||profile!==p||activeGame)return d.close()
  e.currentTarget.disabled=true
  d.close()
  try{
   if(use)A.useWild(p,id)
   else A.buyWild(p)
   A.save('profile',p)
   if(use&&A.evolved(p,id))syncPartyMember()
   home()
   if(from==='shop')shop()
   else showEvolution701(id,use&&A.evolved(p,id))
   toast(use?(A.evolved(p,id)?A.heroes[id].name+' evoluiu!':'Fragmento aplicado!'):'Você recebeu 1 fragmento universal.')
  }catch(e){toast(e.message)}
 }
 d.showModal()
}
function actions701(k,v){
 if(!['evolution701','daily701','dailyRoll701','dailySeal701','wildBuy701','wildUse701','switch701','testEvo701'].includes(k))return false
 if(activeGame)return true
 const id=+v
 if(k==='daily701')showDaily701(id)
 else if(k==='dailyRoll701'||k==='dailySeal701'){
  if(chestBusy||page!=='daily701')return true
  const [day,index]=v.split(':').map(Number)
  if(index!==currentDaily701)return true
  chestBusy=true
  try{
   A.rollDaily(profile,day,index,k==='dailySeal701')
   A.save('profile',profile)
   const c=profile.rvm701.boxes[index]
   if(c.reward?.fragment?.count===6)syncPartyMember()
   home();showDaily701(index)
   tone(330,.25,false,c.reward?1280:480+c.stage*54)
  }catch(e){toast(e.message)}finally{chestBusy=false}
 }else if(k==='evolution701')showEvolution701(id)
 else if(k==='wildBuy701'&&(page==='evolution701'||page==='shop'))confirmWild701(false,currentEvo701)
 else if(page==='evolution701'&&id===currentEvo701&&A.evoEligible(profile,id)){
  if(k==='wildUse701')confirmWild701(true,id)
  if(k==='switch701'){
   A.chooseEvolution(profile,id,!A.evolved(profile,id))
   A.save('profile',profile);syncPartyMember();home();showEvolution701(id)
  }
  if(k==='testEvo701'&&(!room||privateTrialAllowed651(room)))playTrial651(id,profile.skins[id]||0,map,undefined,undefined,true)
 }
 return true
}

// Event reward is independent of purchased universal fragments and never
// disappears at midnight or when the challenge closes.
function fragmentChestButton702(){
 const n=A.eventFragments702(profile);
 return n?button('fragmentChest702',chestArt(8,false)+'<strong>'+n+'</strong><small>FRAGMENTOS</small>','eventFragmentChest702'):'';
}
let fragmentPick702=null;
function fragmentBox702(id=null){
 const n=A.eventFragments702(profile);
 if(!n){fragmentPick702=null;closePanel();home();return toast('Todos os fragmentos do evento foram aplicados.')}
 if(activeGame)return;
 const pool=A.evoPool(profile);fragmentPick702=pool.some(h=>h.id===id)?id:null;
 const selected=pool.find(h=>h.id===fragmentPick702);
 const options=pool.map(h=>button('fragmentPick702:'+h.id,shard701+'<span><b>'+esc25(h.name)+'</b>'+meter701(A.evoCount(profile,h.id))+'</span><strong>'+A.evoCount(profile,h.id)+'/6</strong>','fragChoice702'+(h.id===fragmentPick702?' selected':''))).join('');
 panel('fragmentChest702','Baú da Ascensão','<section class="fragmentBox702"><header>'+chestArt(8,false)+'<div><small>RECOMPENSA DO EVENTO</small><h2>'+n+' fragmento'+(n===1?' restante':'s restantes')+'</h2><p>Escolha o Xunk. Aplique um fragmento por vez, sem gastar Vandais.</p></div></header><div class="fragGrid702">'+(options||'<p>Todos os Xunks desbloqueados já evoluíram. Seus fragmentos continuarão guardados.</p>')+'</div><footer>'+(selected?'<p>Aplicar 1 em <b>'+esc25(selected.name)+'</b>? '+A.evoCount(profile,selected.id)+' → '+(A.evoCount(profile,selected.id)+1)+'/6</p>'+button('fragmentApply702:'+selected.id,'Confirmar aplicação','btn hot'): '<p>Selecione um Xunk para continuar.</p>')+button('close','Voltar','btn')+'</footer></section>');
}
function fragmentAction702(k,v){
 if(k==='fragmentChest702'){fragmentBox702();return true}
 if(!['fragmentPick702','fragmentApply702'].includes(k))return false;
 if(activeGame||page!=='fragmentChest702')return true;
 const id=Number(v);if(k==='fragmentPick702'){fragmentBox702(id);return true}
 if(id!==fragmentPick702)return true;fragmentPick702=null;
 try{const part=A.useEventFragment702(profile,id);A.save('profile',profile);if(part.count===6)syncPartyMember();home();fragmentBox702();toast(part.count===6?A.heroes[id].name+' evoluiu!':'Fragmento aplicado em '+A.heroes[id].name)}catch(e){toast(e.message)}
 return true
}
