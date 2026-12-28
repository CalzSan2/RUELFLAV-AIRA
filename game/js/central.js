'use strict'
let ranked=false,trainingId=0
const rules={rapid:false,noSuper:false,power:false}
const rankColors=['#efa15e','#c4e1fd','#ffcf38','#48f4ff','#fe728c','#d995ff']
function center(){
 const tier=A.division(profile),recent=profile.log.slice(0,10)
 const wins=recent.filter(x=>x.result==='Vitória').length,ko=recent.reduce((n,x)=>n+(+x.kills||0),0)
 panel('center','Central Aira',progressLink65()+button('players57',icon('trophy')+' Ver jogadores • Ranking de troféus','btn hot')+'<div class="league"><div><small>LIGA • '+profile.ladder+' PONTOS</small><h2 style="color:'+rankColors[tier]+'">'+A.divisions[tier]+'</h2>'+progress(tier===5?200:profile.ladder%200,200)+'</div><div><small>RANQUEADA • MD3</small><h3>+32 por vitória  /  −18 por derrota</h3>Nível 11 para todos os participantes.</div></div><small>'+A.divisions.join('  •  ')+'</small><div class="stats56"><div><small>ÚLTIMAS '+recent.length+' PARTIDAS</small><h2>'+wins+' vitórias  ·  '+ko+' abates</h2><div>'+recent.map(x=>'<i class="'+(x.result==='Vitória'?'win56':x.result==='Empate'?'draw56':'loss56')+'">'+(x.result==='Vitória'?'V':x.result==='Empate'?'E':'D')+'</i>').join('')+'</div></div>'+button('editor',icon('flag')+'<div><h3>Criar arena</h3><small>Desenhar, importar e compartilhar</small></div>','station')+'</div>')
}
function training(){
 if(!A.canSeeXunk(profile,trainingId))trainingId=profile.hero;
 const h=A.heroes[trainingId],a=A.train(profile,h.id),own=has('hero:'+h.id),bonus=Math.round(3.5*(a.level-1)*10)/10
 const max=a.level===11,cost=A.cost(a.level),value=(n,level)=>Math.round(n*(1+.035*(level-1)))
 const stat=(key,n)=>'<div class="stat57"><small>'+key+'</small><b>'+value(n,a.level)+(max?'':' <em>→ '+value(n,a.level+1)+'</em>')+'</b></div>'
 const content='<div class="label57"><h3>'+h.name+'</h3><b>'+(max?'Nível máximo':'Nível '+a.level+' → '+(a.level+1))+'</b></div><div class="levels57">'+Array.from({length:11},(_,i)=>'<i class="'+(i<a.level?'lit':'')+'">'+(i+1)+'</i>').join('')+'</div><div class="stats57">'+stat('Vida',h.hp)+stat('Dano base',h.damage)+'<div class="stat57"><small>Bônus atual</small><b>+'+bonus+'%</b></div></div>'+
 '<section class="master57"><b>Maestria • '+a.mastery+' / 300</b>'+progress(a.mastery,300)+'<small>'+(a.mastery>=300?'Título conquistado':'Prêmio')+' • '+A.titles[h.id]+'</small></section>'+
 '<h3>Passiva equipada</h3><div class="traits57">'+button('talent:0','<b>Recarga</b><small>+12% de FIX</small>',active(!a.talent,'trait57'))+button('talent:1','<b>Fúria</b><small>+18% de dano com menos de 50% de vida</small>',active(!!a.talent,'trait57'))+'</div>'+
 gearCard651(h.id)+'<div class="move"><b>'+settings.keys.ultra+' • Sobrecarga</b><p>Durante 7 s você corre e atira mais rápido, causa 32% de dano extra e recebe 25% a menos.</p></div>'
 studio57('training',h.id,profile.skins[h.id]||0,content,button('upgrade',max?'Nível máximo':profile.coins<cost?'Faltam '+(cost-profile.coins)+' moedas':icon('coin')+' Evoluir • '+cost,'btn hot',!own||max||profile.coins<cost))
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
 const pose=best,replayButton=replay652.finish(s,me)
 if(!watch){A.save('profile',profile)}
 resetGame();tone(410,.65,false,victory?1060:119)
 const ranking=s.players.filter(v=>!v.bench)
 if(s.mode===16)ranking.sort((a,b)=>a.place-b.place)
 const rows=ranking.map(v=>'<div class="statLine '+(v===best?'goldRow':'')+(v.team===s.winner?' win610':'')+(v===me&&!watch?' self610':'')+'"><span>'+(s.mode===16?v.place+'º ':v===best?'★ ':'')+cleanName(v.name)+(v===me&&!watch?' • Você':'')+'</span><span>'+A.heroes[v.hero].name+'</span><b>'+Number(v.kills)+' / '+Number(v.deaths)+'</b><b>'+Math.round(v.damage)+'</b><b>'+Math.round(v.healing)+'</b></div>').join('')
 panel('result',title+(s.series?' • Série '+s.series.score.join(' × '):'')+(s.mode===16&&!watch?' • '+me.place+'º lugar':''),seriesPanel()+'<div class="podium result610"><canvas id="celebrate"></canvas><div><small>'+A.mode(s.mode).name+' • '+A.maps[s.map].name+'</small><h2>★ Destaque • '+cleanName(best.name)+'</h2>'+
 (watch?'Espectador':loot.chests?'+200 troféus • +100 Vandais • +5 baús RVM • +'+loot.xp+' XP • +'+loot.coins+' moedas':'+'+loot.xp+' XP • +'+loot.coins+' moedas • +'+medal.mastery+' de maestria'+(s.ranked?' • Liga '+(medal.delta>=0?'+':'')+medal.delta:'')+(loot.trophies?' • '+(loot.trophies>0?'+':'')+loot.trophies+' troféus':'')+(medal.title?'<p>Título conquistado • '+A.titles[me.hero]+'</p>':''))+'</div></div>'+
 replayButton+(loot.ecos?ecosResult(loot.ecos):s.ecos&&!A.ecosOpen()?'<p>Evento encerrado. Esta partida terminou fora do prazo.</p>':'')+(loot.chests&&!room?ruinChestButton():'')+'<div class="board610"><div class="statLine"><span>Jogador</span><span>Xunk</span><b>Abates / Quedas</b><b>Dano</b><b>Cura</b></div>'+rows+'</div><div class="line">'+button('close','Menu principal')+(s.ecos?button('ecosContinue','Continuar evento','btn hot'):room&&!room.lobbyLost?button('rematch',room.cup?.complete?'Ver campeões':room.cup?.bracket?'Continuar torneio':watch?'Voltar à sala':'Revanche','btn hot'):room?'':button('again','Jogar novamente','btn hot'))+'</div>')
 turntable(el('celebrate'),pose.hero,pose.skin,pose.team===s.winner)
}
function launchOffline(){
 if(ranked){if(soloRankSpin)return;soloRankSpin=true;const pick=rankPick();showRankSpin(null,pick.mode,pick.map,()=>{soloRankSpin=false;mode=pick.mode;map=pick.map;draft54(null)});return}
 if(soloRankSpin)return;soloRankSpin=true;const chosen=mode===16?12:ranked?Math.floor(Math.random()*9):A.sinalArena(mode);showRankSpin(null,mode,chosen,()=>{soloRankSpin=false;map=chosen;startGame(A.configure(A.create(mode,map,[A.member(profile)]),{ranked}),0)})
}
function extraAction(k,v){
 const n=Number(v)
 if(['brush','undo','clearMap','copyMap','useMap','readMap'].includes(k))return doMap(k,v)
 if(k==='build'){if(!A.canSeeXunk(profile,n))return toast('Xunk exclusivo de pacote da loja');trainingId=n;return training()}
 if(['talent','gadget','upgrade'].includes(k)){
   if(k==='upgrade')A.upgrade(profile,trainingId)
   else A.train(profile,trainingId)[k]=n
   A.save('profile',profile);if(profile.hero===trainingId)syncPartyMember();home();return training()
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


function journey65(){
 const total=A.story.length, at=Math.max(0,Math.min(total,Math.trunc(profile.chapter)||0))
 const percent=Math.round(100*at/total)
 return {at,total,percent}
}
function progressLink65(){
 const {at,total,percent}=journey65()
 return button('progress65','Progresso • '+percent+'%　'+(at===total?'História concluída':'Ver o que falta')+'  ›','btn path65')
}
function progress65(){
 const {at,total,percent}=journey65(),done=at===total,next=Math.min(total-1,at)
 const memory=new Set(A.story.map((_,i)=>i).filter(i=>profile.memories?.includes(i)))
 const missing=A.medals.filter(([,key,goal])=>(profile.all[key]||0)<goal)
 const medals=A.medals.length-missing.length
 const chapter=A.chapters[Math.floor(next/5)]
 const num=n=>String(n).padStart(2,'0')
 const hero='<section class="map65" style="--land:url(assets/sortep/'+chapter[1]+'-ai.png)"><div class="wheel65" style="--pc:'+percent+'%"><strong>'+percent+'%</strong></div><div><small>HISTÓRIA　 /　 '+at+' DE '+total+' FASES</small><h2>'+(done?'Você zerou Aira!':'Faltam '+(100-percent)+'% para zerar')+'</h2><p>'+(done?'Você venceu a última fase. Pode voltar para buscar as memórias.':'Vença '+(total-at===1?'a última fase.':'as '+(total-at)+' fases restantes em ordem.')+'<br>Próxima fase '+num(at+1)+' • '+A.story[next][0])+ '</p>'+button('scene:'+next,done?'Rever final':at?'Continuar história':'Começar história','btn hot')+'</div></section>'
 const chapters=A.chapters.map(([name],i)=>{
  const count=Math.min(5,Math.max(0,at-5*i)),lock=at<5*i,open=count<5&&!lock
  return button('chapter:'+i,'<small>CAP. '+num(i+1)+'　 ·　'+(lock?'Após a fase '+5*i:open?'Em curso':'✓ Concluído')+'</small><b>'+name+'</b>'+progress(count,5)+'<span>'+count+' / 5 fases</span>','chapter65 '+(open?'now65':''),lock)
 }).join('')
 const memories=A.story.map(([title],i)=>memory.has(i)?'':button('scene:'+i,num(i+1)+' • '+title,'btn',i>at)).join('')
 const achievements=missing.map(([name,key,goal])=>{
  const n=profile.all[key]||0
  return '<article class="quest58"><small>'+n+' / '+goal+'</small><h3>'+name+'</h3>'+progress(n,goal)+'<small>Restam '+(goal-n)+'</small></article>'
 }).join('')
 const extra='<h2>Extras opcionais</h2><p>Você pode zerar a história sem completar estes desafios.</p><details><summary>Memórias　'+memory.size+' / '+total+'</summary><p>Encontre o fragmento e vença a fase na mesma partida. Escolha uma fase disponível para recuperar a memória.</p>'+(memories||'Todas as memórias recuperadas!')+'</details><details><summary>Conquistas　'+medals+' / '+A.medals.length+'</summary><div class="cards58">'+(achievements||'Todas as conquistas desbloqueadas!')+'</div></details>'
 panel('progress65','Progresso de Aira','<div class="journey65">'+hero+'<h2>Capítulos</h2><div class="chapters65">'+chapters+'</div>'+extra+'</div>')
}
