'use strict'
let ranked=false,trainingId=0
const rules={rapid:false,noSuper:false,power:false}
const rankColors=['#efa15e','#c4e1fd','#ffcf38','#48f4ff','#fe728c','#d995ff']
function center(){
 const tier=A.division(profile)
 panel('center','Central Aira','<div class="league"><div><small>LIGA • '+profile.ladder+' PONTOS</small><h2 style="color:'+rankColors[tier]+'">'+A.divisions[tier]+'</h2>'+progress(tier===5?200:profile.ladder%200,200)+'</div>'+button('ranking',ranked?'Ranqueada ✓':'Ativar ranqueada','btn hot')+'</div><small>'+A.divisions.join('  •  ')+'</small><p>Na ranqueada todos jogam no nível 11 em arenas oficiais. Vitória +32, derrota −18. A classificação fica neste dispositivo e vale contra bots ou em salas P2P.</p><div class="centralGrid">'+[
 ['story','flag','A origem de Aira','30 fases e seis chefes'],['club','crown','Comunidade','Clãs, ranking e torneios'],['extras','star','Colecionáveis','Skins, entradas e músicas'],
 ['build:'+profile.hero,'bolt','Evolução','Níveis, maestria e ULTRAFIX'],
 ['editor','flag','Criar arena','Desenhar, importar e compartilhar'],
 ['jukebox','star','Rádio Aira','Músicas e pacotes'],
 ['identity','crown','Identidade','Títulos, banners e molduras'],
 ['network','friends','Multijogador','Salas, chat e espectadores'],
 ['modes','swords','Modos','Escolher modo • arena aleatória']
 ].map(([cmd,i,title,desc])=>button(cmd,icon(i)+'<div><h3>'+title+'</h3><small>'+desc+'</small></div>','station')).join('')+'</div>')
}
function training(){
 if(!A.canSeeXunk(profile,trainingId))trainingId=profile.hero;
 const h=A.heroes[trainingId],a=A.train(profile,h.id),own=has('hero:'+h.id),bonus=Math.round(3.5*(a.level-1)*10)/10
 panel('training','Evolução','<div class="tabs">'+A.collectionHeroes(profile).map(c=>button('build:'+c.id,c.name,active(c.id===h.id,'tab'))).join('')+'</div>'+
 '<div class="league"><div class="face">'+art(h.id,profile.skins[h.id])+'</div><div><h2>'+h.name+' • Nv. '+a.level+'</h2><small>+'+bonus+'% de vida e dano • '+a.mastery+' de maestria</small>'+progress(a.mastery,300)+'<b>'+(a.mastery>=300?'Título conquistado':'300 pontos para o título')+' • '+A.titles[h.id]+'</b></div>'+
 (own?button('upgrade',a.level===11?'Nível máximo':icon('coin')+' Evoluir • '+A.cost(a.level),'btn hot',a.level===11):button('focus:'+h.id,'Ver Xunk'))+'</div>'+
 '<h3>Passiva • escolha uma</h3><div class="picks">'+button('talent:0','Recarga • +12% de FIX',active(!a.talent,'tab'))+button('talent:1','Fúria • +18% de dano abaixo de meia vida',active(!!a.talent,'tab'))+'</div>'+
 '<h3>Acessório • '+settings.keys.gear+' • Recarga de 16 s</h3><div class="picks">'+button('gadget:0','Turbo • +1 FIX e velocidade por 2,6 s',active(!a.gadget,'tab'))+button('gadget:1','Kit de cura • recupera 26% da vida',active(!!a.gadget,'tab'))+'</div>'+
 '<div class="ultraHelp"><h3>'+settings.keys.ultra+' • ULTRAFIX</h3>Carrega com o tempo e o dano causado. Durante 7 s você corre e atira mais rápido, causa 32% de dano extra e recebe 25% a menos.</div>')
}
function identity(){
 const p=profile
 const unlocked=A.collectionHeroes(p).filter(h=>A.train(p,h.id).mastery>=300)
 panel('identity','Identidade','<div class="sample banner'+p.banner+' frame'+p.frame+'"><h2>'+p.name+'</h2>'+profileBadge(p)+'</div><h3>Banner</h3><div class="tabs">'+['Oceano','Vulcão','Aurora','Galáxia'].map((n,i)=>button('banner:'+i,n,'tab banner'+i)).join('')+'</div><h3>Moldura</h3><div class="tabs">'+['Clássica','Ouro','Platina','Neon'].map((n,i)=>button('frame:'+i,n,active(i===p.frame,'tab'))).join('')+'</div><h3>Títulos</h3><small>Alcance 300 de maestria com cada Xunk para liberar seu título.</small><div class="tabs">'+button('title:-1','Divisão',active(p.title===-1,'tab'))+unlocked.map(h=>button('title:'+h.id,A.titles[h.id],active(h.id===p.title,'tab'))).join('')+'</div>'+button('center','Central Aira'))
}
function profileBadge(p){return A.titles[p.title]||A.divisions[A.division(p)]}
function report(s,me,loot,watch=false){
 const best=(s.mode===16?s.players[s.winner]:null)||A.mvp(s),victory=s.winner===me.team,draw=s.winner===-1
 const medal=watch?{mastery:0,delta:0}:A.award(profile,s,me)
 const title=s.mode===17?'Sobrevivência • '+Math.floor(s.t)+'s • Fúria '+s.wave:watch?'Fim de partida':draw?'Empate':victory?'Vitória!':'Derrota'
 const pose=watch?best:me
 if(!watch)A.save('profile',profile)
 resetGame();tone(410,.65,false,victory?1060:119)
 const ranking=s.players.filter(v=>!v.bench)
 if(s.mode===16)ranking.sort((a,b)=>a.place-b.place)
 const rows=ranking.map(v=>'<div class="statLine '+(v===best?'goldRow':'')+'"><span>'+(s.mode===16?v.place+'º ':v===best?'★ ':'')+cleanName(v.name)+(v===me&&!watch?' • Você':'')+'</span><span>'+A.heroes[v.hero].name+'</span><b>'+Number(v.kills)+' / '+Number(v.deaths)+'</b><b>'+Math.round(v.damage)+'</b><b>'+Math.round(v.healing)+'</b></div>').join('')
 panel('result',title+(s.series?' • Série '+s.series.score.join(' × '):'')+(s.mode===16&&!watch?' • '+me.place+'º lugar':''),seriesPanel()+'<div class="podium"><canvas id="celebrate"></canvas><div><small>'+A.mode(s.mode).name+' • '+A.maps[s.map].name+'</small><h2>★ Destaque • '+cleanName(best.name)+'</h2>'+
 (watch?'Espectador':loot.chests?'+200 troféus • +100 Vandais • +5 baús RVM • +'+loot.xp+' XP • +'+loot.coins+' moedas':'+'+loot.xp+' XP • +'+loot.coins+' moedas • +'+medal.mastery+' de maestria'+(s.ranked?' • Liga '+(medal.delta>=0?'+':'')+medal.delta:'')+(loot.trophies?' • '+(loot.trophies>0?'+':'')+loot.trophies+' troféus':'')+(medal.title?'<p>Título conquistado • '+A.titles[me.hero]+'</p>':''))+'</div></div>'+
 (loot.chests&&!room?ruinChestButton():'')+'<div><div class="statLine"><span>Jogador</span><span>Xunk</span><b>Abates / Quedas</b><b>Dano</b><b>Cura</b></div>'+rows+'</div><div class="line">'+button('close','Menu principal')+(room?button('rematch',room.cup?.complete?'Ver campeões':room.cup?.bracket?'Continuar torneio':watch?'Voltar à sala':'Revanche','btn hot'):button('again','Jogar novamente','btn hot'))+'</div>')
 turntable(el('celebrate'),pose.hero,pose.skin,watch||victory)
}
function launchOffline(){
 if(ranked){if(soloRankSpin)return;soloRankSpin=true;const pick=rankPick();showRankSpin(null,pick.mode,pick.map,()=>{soloRankSpin=false;mode=pick.mode;map=pick.map;draft54(null)});return}
 if(soloRankSpin)return;soloRankSpin=true;const chosen=mode===16?12:Math.floor(Math.random()*9);showRankSpin(null,mode,chosen,()=>{soloRankSpin=false;map=chosen;startGame(A.configure(A.create(mode,map,[A.member(profile)]),{ranked}),0)})
}
function extraAction(k,v){
 const n=Number(v)
 if(['brush','undo','clearMap','copyMap','useMap','readMap'].includes(k))return doMap(k,v)
 if(k==='build'){if(!A.canSeeXunk(profile,n))return toast('Xunk exclusivo de pacote da loja');trainingId=n;return training()}
 if(['talent','gadget','upgrade'].includes(k)){
   if(k==='upgrade')A.upgrade(profile,trainingId)
   else A.train(profile,trainingId)[k]=n
   A.save('profile',profile);home();return training()
 }
 if(['title','banner','frame'].includes(k)){if(k==='title'&&n!==-1&&(!A.heroes[n]||A.train(profile,n).mastery<300))return;profile[k]=n;A.save('profile',profile);home();return identity()}
 if(k==='ranking'){
   return selectRanked(!ranked)
 }
 if(k==='track')return chooseSong(n)
 if(k==='skip')return chooseSong(songIndex+n)
 if(k==='shuffle'){shuffle=!shuffle;return jukebox()}
 if(k==='musicPause'){playing=!playing;return jukebox()}
 if(k==='rule'){rules[v]=!rules[v];return networkMenu()}
 return networkAction(k,v)
}

