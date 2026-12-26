'use strict'
let observedRuin=0
function ruinTarget(s,next=false){
 const living=s.players.filter(p=>!p.dead)
 if(!living.length)return myId
 const i=living.findIndex(p=>p.id===observedRuin)
 if(next||i===-1)observedRuin=living[(i+1)%living.length].id
 return observedRuin
}
function inView(p){
 return Math.abs(p.x-viewCenter.x)<innerWidth/(2*floorScale)+4&&Math.abs(p.z-viewCenter.z)<innerHeight/(2*floorScale*tilt)+6
}
function ruinStatus(s,me,msg,c,w,h){
 const local=s.players[myId]
 if(room?.watch||local.dead)return (room?.watch?'Espectador':local.place+'º lugar')+' • Assistindo a '+cleanName(me.name)+' • Tab para trocar'
 const dist=Math.hypot(me.x,me.z),gap=s.radius-dist
 if(gap<8&&dist>1){
   const angle=Math.atan2(-me.z*tilt,-me.x)
   c.save();c.translate(w/2+(me.x-viewCenter.x)*floorScale,h/2+(me.z-viewCenter.z)*floorScale*tilt)
   c.rotate(angle);c.translate(Math.min(102,h*.16),0)
   c.beginPath();c.moveTo(14,0);c.lineTo(-9,-11);c.lineTo(-4,0);c.lineTo(-9,11);c.closePath()
   c.strokeStyle='#331840';c.lineWidth=4;c.stroke();c.fillStyle=gap<0?'#ff6371':'#fff27c';c.fill();c.restore()
   return gap<0?'FORA DA SAFE • Volte '+Math.ceil(-gap)+' m para a zona segura!':'A névoa está perto • Siga a seta!'
 }
 return msg
}
function paintTemple(tile,s,m){
 tile.width=2850;tile.height=1980
 const c=tile.getContext('2d')
 c.scale(15,15);c.translate(s.W,s.H)
 c.fillStyle=m.ground;c.fillRect(-s.W,-s.H,2*s.W,2*s.H)
 for(let x=-96;x<96;x+=3)for(let z=-66;z<66;z+=3){
   c.fillStyle=Math.random()>.5?'#98ffc922':'#12355016';c.fillRect(x,z,2.96,2.96)
 }
 // Caminhos de pedra desgastados entre os pátios.
 c.save();c.lineWidth=4.2;c.strokeStyle='#e5ce8338'
 c.beginPath()
 for(let i=-2;i<=2;i++){c.moveTo(-95,i*26);c.lineTo(95,i*26)}
 for(let i=-2.5;i<=2.5;i++){c.moveTo(i*31,-66);c.lineTo(i*31,66)}
 c.stroke();c.restore()
 for(let j=0;j<500;j++){
   let x=Math.random()*190-95,z=Math.random()*132-66
   c.strokeStyle='#154d503d';c.lineWidth=.085;c.beginPath();c.moveTo(x,z)
   for(let i=0;i<4;i++){x+=Math.random()*.85;z+=Math.random()-.6;c.lineTo(x,z)}
   c.stroke()
 }
 c.lineWidth=.22;c.strokeStyle='#ffe19752'
 for(const p of [...A.ruinSpawns,{x:0,z:0}]){
   c.save();c.translate(p.x,p.z)
   if(!p.x)c.scale(2.4,2.4)
   c.fillStyle='#24376149'
   c.beginPath();c.arc(0,0,4.5,0,2*Math.PI);c.fill();c.stroke()
   c.rotate(Math.PI/4)
   for(let i=0;i<2;i++){c.strokeRect(-3,-3,6,6);c.rotate(Math.PI/4)}
   c.fillStyle='#ffdf82a8'
   for(let i=0;i<8;i++){c.fillRect(-.13,1.4,.26,1);c.rotate(Math.PI/4)}
   c.restore()
 }
 for(const b of m.blocks){
   c.fillStyle='#112c4866';c.fillRect(b.x-b.w/2+.43,b.z-b.h/2+.52,b.w,b.h)
 }
 for(let i=0;i<6200;i++){
   c.fillStyle=i%4?'#14494051':'#eaff977a'
   c.fillRect(Math.random()*190-95,Math.random()*132-66,.24,.13)
 }
}

function ruinBanner(){
 return button('ruins','<div><small>EVENTO　 /　 BATTLE ROYALE</small><h2>Ruínas</h2><span>30 jogadores • Templo do Sol</span></div><div class="ruinPrize">'+icon('trophy')+'200 '+icon('gem')+'100 '+chestArt(9)+'5</div>'+icon('next'),'ruinBanner')
}
function ruinChestButton(){
 return profile.ruinChests?button('ruinVault','Abrir baús de Ruínas • '+profile.ruinChests+' disponíveis','btn hot'):''
}
function ruinMenu(){
 const stats=profile.all
 panel('ruins','Evento • Battle Royale','<div class="temple"><section><small>TEMPLO DO SOL　 /　 SOLO</small><h1>Ruínas</h1><p>30 jogadores entram. Só um vence. Use as muralhas para se proteger e siga a seta antes que a névoa alcance você.</p><div class="ruinPrize">'+icon('trophy')+'200 troféus '+icon('gem')+'100 Vandais '+chestArt(9)+'5 baús RVM</div><small>POR VITÓRIA</small></section><div class="relic">'+icon('skull')+'</div></div>'+
 '<div class="row"><div><h3>Seu histórico</h3>'+(stats.ruins||0)+' partidas　•　'+(stats.ruinWins||0)+' vitórias　•　'+(stats.ruinKills||0)+' abates</div>'+ruinChestButton()+'</div>'+
 '<div class="row"><div><h3>Arena 10× maior • 190 × 132 m</h3><p>Jogue contra bots ou crie uma sala P2P. As vagas livres são preenchidas por bots.</p></div>'+button('eventSelect:net','Sala P2P')+button('eventSelect:solo','Jogar agora','btn hot')+'</div>')
}
function ruinVault(showReward=false){
 const p=profile,c=p.ruinChest&&(showReward||!p.ruinChest.reward)?p.ruinChest:{stage:1}
 const r=c.reward
 panel('ruinVault','Ruínas • Baús RVM','<div class="vault"><h2>'+(r?'Recompensa recebida!':'Estágio '+c.stage+' de 10')+'</h2><small>'+p.ruinChests+' baús disponíveis</small>'+
 button('ruinRoll',chestArt(c.stage,!!r),'bigChest',!!r)+
 (r?'<div class="prize">'+icon('coin')+r.coins+' moedas '+icon('gem')+r.gems+' Vandais • '+r.xp+' XP</div>'+skinPrize(r.skin)+(p.ruinChests?button('ruinVault','Próximo baú','btn hot'):button('ruins','Voltar ao evento','btn hot')):
 '<p>O baú pode melhorar até o estágio 10. Clique para tentar a sorte!</p>'+button('ruinRoll','Abrir baú','btn hot'))+'</div>')
}

