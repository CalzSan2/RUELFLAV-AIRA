'use strict'
let ranked=false,trainingId=0
const rules={rapid:false,noSuper:false,power:false}
const rankColors=['#efa15e','#c4e1fd','#ffcf38','#48f4ff','#fe728c','#d995ff','#ffd77d']
let rankFocus901=null;
function rankBadge901(i){
 const crowns=['M32 16 42 28 39 43 25 43 22 28Z','M32 14 45 30 32 47 19 30Z','M15 29 23 34 32 18 41 34 49 29 44 44H20Z','M32 13 49 30 32 48 15 30Z M32 21 23 30 32 39 41 30Z','M32 9 38 24 53 25 42 35 46 50 32 41 18 50 22 35 11 25 26 24Z','M12 22 21 31 32 13 43 31 52 22 46 44H18Z','M10 17 22 29 32 10 42 29 54 17 48 45H16Z M22 34 32 26 42 34 32 42Z'];
 return '<svg class="rankBadge901" viewBox="0 0 64 64" aria-hidden="true"><path fill="#101b35" stroke="currentColor" stroke-width="2.5" d="M32 3 57 17V42L32 61 7 42V17Z"/><path fill="currentColor" opacity=".12" d="M32 8 52 20V40L32 55 12 40V20Z"/><path fill="none" stroke="currentColor" opacity=".65" d="M32 9 51 20V39L32 53 13 39V20Z"/><path fill="currentColor" fill-rule="evenodd" d="'+crowns[i%crowns.length]+'"/><path d="M23 49H41" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';
}
function rankLoot901(row){
 const fmt=n=>Math.max(0,Number(n)||0).toLocaleString('pt-BR');
 const chip=(glyph,qty,label)=>'<span class="rankLoot901">'+icon(glyph)+'<b>'+fmt(qty)+'</b><small>'+label+'</small></span>';
 const hero=Number.isInteger(row.hero)?A.heroes[row.hero]:null;
 return [row.xp&&chip('star',row.xp,'XP'),row.chests&&chip('chest',row.chests,row.chests===1?'Baú RVM':'Baús RVM'),row.coins&&chip('coin',row.coins,'Ouro'),row.gems&&chip('gem',row.gems,'Vandais'),hero&&'<span class="rankLoot901 rankSkinChip901">'+icon('friends')+'<b>'+esc25(hero.name)+'</b><small>Xunk exclusivo</small></span>'].filter(Boolean).join('');
}
function rankStyle901(){
 if(document.getElementById('rankStyle901'))return;
 const css=document.createElement('style');css.id='rankStyle901';css.textContent=`
 #modal .panel:has(.rankScreen901){width:min(1070px,96vw);max-height:95dvh}
 .rankScreen901{display:grid;gap:14px;color:#eaf3ff}.rankScreen901 *{box-sizing:border-box}
 .rankHero901{position:relative;isolation:isolate;display:grid;grid-template-columns:112px minmax(0,1fr) minmax(182px,.7fr);gap:16px;align-items:center;border:1px solid #799fd099;border-radius:14px;padding:16px;background:radial-gradient(ellipse at 18% 0%,#9867cc47,transparent 48%),linear-gradient(115deg,#111f3a,#193763 70%,#15233f);overflow:hidden}
 .rankHero901:before{content:"";position:absolute;inset:0;opacity:.26;z-index:-1;background:repeating-linear-gradient(130deg,transparent 0 26px,#b4d7ff21 27px 28px)}
 .rankHeroMark901{display:grid;place-items:center;color:var(--rank-tone);filter:drop-shadow(0 0 11px #89baff55)}.rankHeroMark901 .rankBadge901{width:98px;height:98px}
 .rankHeroCopy901 small,.rankSection901 small,.rankSelected901 small{color:#a7c8e9;font-weight:900;letter-spacing:.09em;font-size:10px}
 .rankHeroCopy901 h2{font:500 clamp(25px,3.6vw,40px)/1.05 Lucky,Impact,sans-serif;color:#eef7ff;margin:5px 0 7px;text-shadow:0 2px #08192e}.rankHeroCopy901 h2 em{font-style:normal;color:var(--rank-tone)}
 .rankHeroCopy901 p{font-size:12px;margin:7px 0;color:#c5ddf7}.rankProgress901{height:8px;border-radius:8px;background:#050d21a9;overflow:hidden;border:1px solid #9bb7db40}
 .rankProgress901 i{height:100%;display:block;background:linear-gradient(90deg,#6baeff,var(--rank-tone));border-radius:8px;box-shadow:0 0 8px var(--rank-tone)}
 .rankLaunch901{display:grid;gap:7px;align-self:stretch;align-content:center;padding:10px;border:1px solid #88b1dd45;border-radius:10px;background:#07172da8;text-align:center}
 .rankLaunch901 b{font-size:15px}.rankLaunch901 small{font-size:11px;line-height:1.35;color:#adc4e4}.rankLaunch901 .btn{width:100%;min-height:46px;font-size:13px}
 .rankSection901{display:flex;align-items:end;justify-content:space-between;gap:10px;flex-wrap:wrap}.rankSection901 h3{margin:3px 0;font-size:19px;color:#fff}.rankSection901 span{color:#c0d7f6;font-size:12px}
 .rankTrack901{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px}.rankNode901{display:grid;justify-items:center;gap:4px;text-align:center;border:1px solid #5175a65f;border-radius:10px;padding:9px 4px;background:linear-gradient(150deg,#19304f,#101d33);color:var(--rank-tone);min-width:0;cursor:pointer}.rankNode901 .rankBadge901{width:45px;height:45px}.rankNode901 b{font-size:13px;color:inherit}.rankNode901 span{color:#d1e4fc;font-size:11px}.rankNode901 small{font-size:9px;color:#bdd1ea;letter-spacing:.04em}.rankNode901.isActive901{border:2px solid var(--rank-tone);background:linear-gradient(155deg,#23456b,#192a48);padding:8px 3px;box-shadow:inset 0 0 20px #8db5ff12}.rankNode901.isReady901 small{color:#83ffbf}.rankNode901.isLocked901{opacity:.78}.rankNode901.isLocked901:hover{opacity:1}
 .rankSelected901{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;border:1px solid #5e86bca9;border-left:4px solid var(--rank-tone);border-radius:11px;padding:13px;background:linear-gradient(120deg,#1b3254,#16243e)}
 .rankSelected901 h3{margin:3px 0 8px;font-size:18px;color:var(--rank-tone)}.rankSelected901 p{font-size:11px;color:#c4d9f1;margin:7px 0 0}
 .rankLootRow901{display:flex;gap:8px;flex-wrap:wrap}.rankLoot901{display:grid;grid-template-columns:26px minmax(0,1fr);grid-template-rows:auto auto;align-items:center;gap:1px 7px;min-width:83px;border:1px solid #8aaee34d;border-radius:8px;padding:7px;background:#0e1e37}.rankLoot901 .icon{grid-row:1/3;color:#ffe19b;width:24px;height:24px}.rankLoot901 b{font-size:12px;line-height:1.15;color:#f1f6ff}.rankLoot901 small{font-size:9px;color:#c4d5ed;letter-spacing:0}
 .rankSkinChip901{border-color:#e6b75a8c;background:linear-gradient(135deg,#412d27,#1c243c);max-width:218px}.rankPrize901{display:grid;grid-template-columns:62px minmax(0,1fr);align-items:center;gap:10px;border:1px solid #dba95c80;border-radius:11px;padding:10px;background:linear-gradient(115deg,#4b3427,#222d48 52%,#16243f)}.rankPrize901 .rankBadge901{width:56px;color:#ffdb83}.rankPrize901 h3{color:#ffdf94;margin:3px 0;font-size:16px}.rankPrize901 p{margin:0;color:#e6d5c1;font-size:11px}.rankPrize901 small{color:#f7d680;font-size:10px;font-weight:900;letter-spacing:.1em}
 .rankSelected901 .btn{min-width:124px;min-height:42px}.rankEditor901{margin:9px 0}.rankEditor901 .icon{width:30px;height:30px}.rankEditor901 h3{margin:0;font-size:15px}.rankEditor901 small{color:#bcd2ef}.rankEditor901{display:flex;width:100%;gap:12px;align-items:center;text-align:left;justify-content:flex-start;padding:12px;border:1px solid #6a93c9;border-radius:10px;color:#e3f1ff;background:#173c5b}.rankEditor901:hover{background:#22587b}
 .profileRecent901{display:grid;gap:6px;padding:10px;background:#172d4d;border:1px solid #7299d366;border-radius:9px}.profileRecent901 header{display:flex;justify-content:space-between;align-items:center;gap:7px;flex-wrap:wrap}.profileRecent901 h3{margin:0;font-size:14px;color:#e7f4ff}.profileRecent901 p{margin:0;color:#c4d8ef;font-size:11px}.profileRecent901 .btn{font-size:11px;padding:6px 9px}.profileRecentTrack901{display:flex;gap:5px;flex-wrap:wrap}.profileRecentTrack901 i{font:900 11px Nunito,Arial;font-style:normal;display:grid;place-items:center;width:24px;height:24px;border-radius:5px;color:#eaf6ff;background:#3c5376;border:1px solid #91afd460}.profileRecentTrack901 i.win{background:#236849;border-color:#92e5ad}.profileRecentTrack901 i.loss{background:#86394a;border-color:#ee8e9c}
 @media(max-width:720px){.rankHero901{grid-template-columns:75px minmax(0,1fr);gap:9px;padding:10px}.rankHeroMark901 .rankBadge901{width:68px;height:68px}.rankLaunch901{grid-column:1/-1;grid-template-columns:minmax(0,1fr) minmax(0,1fr);text-align:left;padding:8px;align-items:center}.rankLaunch901 .btn{grid-column:2;grid-row:1/3;min-height:44px}.rankLaunch901 small{font-size:10px}.rankTrack901{grid-template-columns:repeat(3,minmax(0,1fr))}.rankSelected901{grid-template-columns:1fr;gap:8px}.rankSelected901 .btn{width:100%}.rankScreen901{gap:10px}.rankNode901 .rankBadge901{width:34px;height:34px}.rankNode901{padding:7px 4px}.rankNode901 b{font-size:12px}}
 @media(max-width:380px){.rankHero901{grid-template-columns:56px minmax(0,1fr)}.rankHeroMark901 .rankBadge901{width:53px;height:53px}.rankHeroCopy901 h2{font-size:22px}.rankLaunch901{grid-template-columns:1fr;text-align:center}.rankLaunch901 .btn{grid-column:1;grid-row:auto}.rankPrize901{grid-template-columns:44px 1fr}.rankPrize901 .rankBadge901{width:40px}.rankSelected901{padding:9px}.rankNode901 span{font-size:10px}}

 .rankTier901{display:grid;grid-template-rows:auto minmax(65px,1fr) auto;gap:6px;border-radius:11px;padding:6px;min-width:0;background:linear-gradient(160deg,#253653,#111e34);border:1px solid #6b8ab86a;position:relative}.rankTier901.isActive901{outline:2px solid var(--rank-tone);outline-offset:-2px}.rankTier901.isReady901{border-color:#8af0b8}.rankTier901 .rankNode901{width:100%;background:#152941;border:0;padding:7px 3px}.rankTier901.isReady901 .rankNode901 small{color:#83ffbf}.rankTier901.isLocked901 .rankNode901 small{color:#a5b6cb}.rankTier901>.btn{width:100%;font-size:11px;padding:7px 4px;min-height:36px;white-space:normal}.rankTierLoot901{display:grid;gap:4px;align-content:center}.rankTierLoot901 .rankLoot901{min-width:0;width:100%;grid-template-columns:20px minmax(0,1fr);padding:6px 4px;gap:1px 4px}.rankTierLoot901 .rankLoot901 .icon{width:19px;height:19px}.rankTierLoot901 .rankLoot901 b{font-size:11px;overflow-wrap:anywhere}.rankTierLoot901>.rankLoot901 small{font-size:9px}.rankTierLoot901>small{color:#b8cce8;font-size:10px;text-align:center}.rankPrizeHero901{height:76px;width:66px;display:grid;place-items:center;overflow:hidden}.rankPrizeHero901 img{max-height:100%;max-width:100%;object-fit:contain}.rankPrize901:has(.rankPrizeHero901){grid-template-columns:66px minmax(0,1fr)}
 @media(max-width:480px){.rankTrack901{grid-template-columns:repeat(2,minmax(0,1fr))}.rankTier901{gap:4px}.rankPrizeHero901{width:55px;height:62px}}
 `;document.head.append(css);
}
function center(){
 rankStyle901();
 const track=A.rankTrack901(profile),rows=track.rows||[],fmt=n=>Math.max(0,Number(n)||0).toLocaleString('pt-BR');
 const tier=A.division(profile),current=A.divisions[tier],tone=rankColors[tier],best=track.best,points=track.points;
 const next=track.next||rows.find(r=>!r.claimed&&best<r.goal),last=rows.at(-1),goal=last?.goal||5000;
 const cal=A.calendar(),season=Number(track.season?.period??track.season)||cal.period,seasonName=A.seasonName702(season);
 const remaining=Math.max(0,cal.end-Date.now()),days=Math.floor(remaining/86400000),hours=Math.floor(remaining/3600000)%24;
 const remainingText=days>0?days+' d '+hours+' h':Math.max(1,Math.ceil(remaining/3600000))+' h';
 let row=rows.find(r=>String(r.id)===String(rankFocus901));
 if(!row)row=rows.find(r=>r.available&&!r.claimed)||next||last;
 const at=rows.indexOf(row),claimCount=rows.filter(r=>r.claimed).length;
 const claimLabel=r=>r.claimed?'✓ Recebido':r.available?'Resgatar':r.unavailable||r.goal<=best?'Indisponível':'Bloqueado';
 const launched=ranked?'✓ Modo selecionado':'Selecionar modo';
 const header='<header class="rankHero901" style="--rank-tone:'+tone+'"><div class="rankHeroMark901">'+rankBadge901(tier)+'</div><div class="rankHeroCopy901"><small>TEMPORADA '+season+' • '+esc25(seasonName)+' • RESTAM <span id="rankClock901">'+remainingText+'</span></small><h2>Patente <em>'+esc25(current)+'</em></h2><div class="rankProgress901" role="progressbar" aria-label="Progresso da ranqueada" aria-valuemin="0" aria-valuemax="'+goal+'" aria-valuenow="'+Math.min(best,goal)+'"><i style="width:'+Math.min(100,100*best/goal)+'%"></i></div><p>'+fmt(points)+' pontos atuais • Recorde '+fmt(best)+' / '+fmt(goal)+(next?' • Próximo: '+esc25(next.name):' • Patente máxima')+'</p></div><div class="rankLaunch901"><b>Ranqueada 3 × 3</b><small>Roleta de modo e arena • 6 banimentos • Melhor de 3 • Nível 11 para todos</small>'+button('rankMode',launched,'btn hot')+'</div></header>';
 const cards=rows.map((r,i)=>{
  const c=rankColors[(i+1)%rankColors.length],ready=r.available&&!r.claimed;
  const medal=button('rankStage901:'+r.id,rankBadge901(i+1)+'<b>'+esc25(r.name)+'</b><span>'+fmt(r.goal)+' pts</span><small>'+(r.claimed?'✓ RECEBIDO':ready?'DISPONÍVEL':r.unavailable||r.goal<=best?'INDISPONÍVEL':'BLOQUEADO')+'</small>','rankNode901').replace('<button','<button aria-pressed="'+(r===row)+'"');
  return '<article class="rankTier901 '+(r===row?'isActive901 ':'')+(ready?'isReady901':'')+(!r.available&&!r.claimed?' isLocked901':'')+'" style="--rank-tone:'+c+'">'+medal+'<div class="rankTierLoot901">'+(rankLoot901(r)||'<small>Sem prêmio configurado</small>')+'</div>'+button('rankClaim901:'+r.id,claimLabel(r),'btn '+(ready?'hot':''),r.claimed||!r.available)+'</article>';
 }).join('');
 const details=row?'<article class="rankSelected901" style="--rank-tone:'+rankColors[(at+1)%rankColors.length]+'"><div><small>'+esc25(row.claimed?'RECOMPENSA RECEBIDA':row.available?'RECOMPENSA DISPONÍVEL':row.unavailable||row.goal<=best?'RECOMPENSA INDISPONÍVEL':'PATAMAR BLOQUEADO')+'</small><h3>'+esc25(row.name)+' • '+fmt(row.goal)+' pontos</h3><div class="rankLootRow901">'+(rankLoot901(row)||'<small>Sem prêmio configurado</small>')+'</div><p>'+(row.claimed?'Recompensa já resgatada.':row.available?'Você conquistou este patamar.':row.unavailable||row.goal<=best?'Nenhum prêmio novo nesta temporada.':'Faltam '+fmt(Math.max(0,row.goal-best))+' pontos de recorde.')+'</p></div>'+button('rankClaim901:'+row.id,claimLabel(row),'btn '+(row.available&&!row.claimed?'hot':''),row.claimed||!row.available)+'</article>':'';
 const exclusive=rows.find(r=>Number.isInteger(r.hero)),hero=exclusive&&A.heroes[exclusive.hero],alreadyOwn=!!exclusive&&profile.items.includes('hero:'+exclusive.hero);
 const rewardText=exclusive?.claimed||alreadyOwn?'Xunk já adquirido: permanece na sua coleção.':'Alcance a patente Campeão e resgate o Xunk. Não é vendido na loja.';
 const prize=hero?'<footer class="rankPrize901">'+(typeof xunkPortrait==='function'?'<div class="rankPrizeHero901">'+xunkPortrait(hero.id,0,false)+'</div>':rankBadge901(6))+'<div><small>XUNK EXCLUSIVO • '+fmt(exclusive.goal)+' PONTOS</small><h3>'+esc25(hero.name)+'</h3><p>'+rewardText+'</p>'+button('rankTest902:'+hero.id,'Testar no treino livre','btn hot')+'</div></footer>':'<footer class="rankPrize901">'+rankBadge901(6)+'<div><small>PATENTE CAMPEÃO • '+fmt(goal)+' PONTOS</small><h3>Campeão da temporada</h3><p>Prêmio exclusivo de Xunk depende da temporada. Os já conquistados continuam na coleção.</p></div></footer>';
  panel('center','Ranqueada','<section class="rankScreen901">'+header+'<div class="rankSection901"><div><small>TRILHA COMPETITIVA</small><h3>Passe da Ranqueada</h3></div><span>'+claimCount+' / '+rows.length+' resgatadas • Clique em uma patente</span></div><nav class="rankTrack901" aria-label="Passe da Ranqueada">'+cards+'</nav>'+details+prize+'</section>');
}
function training(){
 if(!A.canSeeXunk(profile,trainingId))trainingId=profile.hero;
 const h=A.heroes[trainingId],a=A.train(profile,h.id),own=has('hero:'+h.id),bonus=Math.round(3.5*(a.level-1)*10)/10
 const max=a.level===11,cost=A.cost(a.level),value=(n,level)=>Math.round(n*(1+.035*(level-1))),masterGoal=A.masterLevels6812?.at(-1)?.goal||6500
 const stat=(key,n)=>'<div class="stat57"><small>'+key+'</small><b>'+value(n,a.level)+(max?'':' <em>→ '+value(n,a.level+1)+'</em>')+'</b></div>'
 const content='<div class="label57"><h3>'+h.name+'</h3><b>'+(max?'Nível máximo':'Nível '+a.level+' → '+(a.level+1))+'</b></div><div class="levels57">'+Array.from({length:11},(_,i)=>'<i class="'+(i<a.level?'lit':'')+'">'+(i+1)+'</i>').join('')+'</div><div class="stats57">'+stat('Vida',h.hp)+stat('Dano base',h.damage)+'<div class="stat57"><small>Bônus atual</small><b>+'+bonus+'%</b></div></div>'+
 '<section class="master57"><b>Maestria • '+a.mastery.toLocaleString('pt-BR')+' / '+masterGoal.toLocaleString('pt-BR')+'</b>'+progress(Math.min(a.mastery,masterGoal),masterGoal)+'<small>'+(A.masterFinal702?.(profile,h.id)?'Avatar e título conquistados':'Prêmio final')+' • '+A.titles[h.id]+'</small></section>'+
 '<h3>Passiva equipada</h3><div class="traits57">'+button('talent:0','<b>Recarga</b><small>+12% de FIX</small>',active(!a.talent,'trait57'))+button('talent:1','<b>Fúria</b><small>+18% de dano com menos de 50% de vida</small>',active(!!a.talent,'trait57'))+'</div>'+
 gearCard651(h.id)
 studio57('training',h.id,profile.skins[h.id]||0,evoLink701(h.id)+content,button('upgrade',max?'Nível máximo':profile.coins<cost?'Faltam '+(cost-profile.coins)+' moedas':icon('coin')+' Evoluir • '+cost,'btn hot',!own||max||profile.coins<cost))
}
function identity(){
 const p=profile
 const unlocked=A.collectionHeroes(p).filter(h=>A.masterTitle702?.(p,h.id))
 panel('identity','Identidade','<div class="sample banner'+p.banner+' frame'+p.frame+'"><h2>'+p.name+'</h2>'+profileBadge(p)+'</div><h3>Banner</h3><div class="tabs">'+['Oceano','Vulcão','Aurora','Galáxia'].map((n,i)=>button('banner:'+i,n,'tab banner'+i)).join('')+'</div><h3>Moldura</h3><div class="tabs">'+['Clássica','Ouro','Platina','Neon'].map((n,i)=>button('frame:'+i,n,active(i===p.frame,'tab'))).join('')+'</div><h3>Títulos</h3><small>Resgate o prêmio final aos 6.500 pontos de maestria de cada Xunk. Títulos antigos já desbloqueados continuam disponíveis.</small><div class="tabs">'+button('title:-1','Divisão',active(p.title===-1,'tab'))+unlocked.map(h=>button('title:'+h.id,A.titles[h.id],active(h.id===p.title,'tab'))).join('')+'</div>'+button('center','Ranqueada'))
}
function profileBadge(p){return A.titles[p.title]||A.divisions[A.division(p)]}
function report(s,me,loot,watch=false){
 const best=(s.mode===16?s.players[s.winner]:null)||A.mvp(s),victory=s.winner===me.team,draw=s.winner===-1
 const medal=s.forfeitMedal916??(watch||s.teamPractice?{mastery:0,delta:0}:A.award(profile,s,me))
 const title=s.teamPractice?'Treino em equipe concluído':s.mode===17?'Sobrevivência • '+Math.floor(s.t)+'s • Fúria '+s.wave:watch?'Fim de partida':draw?'Empate':victory?'Vitória!':'Derrota'
 const pose=best,replayButton=replay652.finish(s,me)
 if(!watch&&!s.teamPractice){A.save('profile',profile)}
 resetGame();tone(410,.65,false,victory?1060:119)
 panel('result',title+(s.series?' • Série '+s.series.score.join(' × '):'')+(s.mode===16&&!watch?' • '+me.place+'º lugar':''),seriesPanel()+resultScreen611(s,me,best,loot,medal,watch)+(loot.flare611?button("flare611",loot.flare611,"btn hot"):"")+
 replayButton+(loot.tournament907?tournamentResult907(loot.tournament907):'')+(loot.ecos?ecosResult(loot.ecos):s.ecos&&!A.ecosOpen(Date.now(),s.ecos.id)?'<p>Evento encerrado. Esta partida terminou fora do prazo.</p>':'')+(loot.chests&&!room?ruinChestButton():'')+'<div class="line">'+button('close','Menu principal')+(s.tournament907?(room&&!room.lobbyLost?button('rematch',room.cup?.complete?'Ver Copa':'Continuar torneio','btn hot'):button('tournament907','Continuar torneio','btn hot')):s.ecos?button('ecosContinue','Continuar evento','btn hot'):room&&!room.lobbyLost?button('rematch',room.cup?.complete?'Ver campeões':room.cup?.bracket?'Continuar torneio':watch?'Voltar à sala':'Revanche','btn hot'):room?'':button('again','Jogar novamente','btn hot'))+'</div>')
 turntable(el('celebrate'),pose.hero,pose.skin,true)
}
function launchOffline(event916=false){
 if(!ranked&&!event916&&!A.rotationOpen916(mode)){rotationLobbyMode916();home();modes();return toast('O modo saiu da rotação.');}
 if(!A.activeMode(mode)){mode=2;map=0;ranked=false;return modes()}
 if(ranked){if(soloRankSpin)return;soloRankSpin=true;const pick=rankPick();showRankSpin(null,pick.mode,pick.map,()=>{soloRankSpin=false;mode=pick.mode;map=pick.map;draft54(null)});return}
 if(soloRankSpin)return;soloRankSpin=true;const selectedMode=mode,chosen=selectedMode===16?12:A.sinalArena(selectedMode);showRankSpin(null,selectedMode,chosen,()=>{soloRankSpin=false;mode=selectedMode;map=chosen;startGame(A.configure(A.create(selectedMode,map,[A.member(profile)]),{ranked:false}),0)})
}
function extraAction(k,v){
 const n=Number(v)
 if(['brush','undo','mirror702','sample702','redo702','clearMap','copyMap','useMap','readMap'].includes(k))return doMap(k,v)
 if(k==='build'){if(!xunkCanSee916(n))return toast('Xunk exclusivo de pacote da loja');trainingId=n;return openXunk916(n,'heroes')}
 if(['talent','gadget','upgrade'].includes(k)){
   if(k==='upgrade')A.upgrade(profile,trainingId)
   else A.train(profile,trainingId)[k]=n
   A.save('profile',profile);if(profile.hero===trainingId)syncPartyMember();home();return training()
 }
 if(['title','banner','frame'].includes(k)){if(k==='title'&&n!==-1&&(!A.heroes[n]||!A.masterTitle702?.(profile,n)))return;profile[k]=n;A.save('profile',profile);home();return identity()}
 if(k==='rankStage901'){if(page!=='center')return;const row=A.rankTrack901(profile).rows.find(r=>String(r.id)===v);if(row){rankFocus901=row.id;center()}return;}
 if(k==='rankTest902'){if(page!=='center'||!rankTrial902(n))return;return playTrial651(n,0,map);}
 if(k==='rankClaim901'){if(page!=='center')return;const row=A.rankTrack901(profile).rows.find(r=>String(r.id)===v);if(!row)return;const result=A.claimRank901(profile,row.id);if(!result)return center();rankFocus901=row.id;A.save('profile',profile);home();center();toast('Recompensa da Ranqueada recebida!');return;}
 if(k==='ranking'){
   return selectRanked(!ranked)
 }
 if(k==='score702'){settings.score702=true;playing=true;shuffle=false;settings.radioShuffle703=false;A.save('options',settings);syncScore702();stepScore702(radioMuted703());return jukebox()}
 if(k==='track')return chooseSong(n)
 if(k==='skip')return chooseSong(songIndex+n)
 if(k==='shuffle'){settings.score702=false;settings.song=songIndex;shuffle=!shuffle;settings.radioShuffle703=shuffle;A.save('options',settings);return jukebox()}
 if(k==='musicPause'){playing=!playing;if(playing){blocked702=false;error703=false}stepScore702(radioMuted703());return jukebox()}
 if(k==='rule'){if(['rapid','noSuper'].includes(v))rules[v]=!rules[v];return networkMenu()}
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
 // Preserve the achievement list and make every card inspectable, including completed ones.
 const achievements=A.medals.map((_,i)=>A.medalCard903(profile,i)).join('');
 const extra='<h2>Extras opcionais</h2><p>Você pode zerar a história sem completar estes desafios.</p><details><summary>Memórias　'+memory.size+' / '+total+'</summary><p>Encontre o fragmento e vença a fase na mesma partida. Escolha uma fase disponível para recuperar a memória.</p>'+(memories||'Todas as memórias recuperadas!')+'</details><details><summary>Conquistas　'+medals+' / '+A.medals.length+'</summary><div class="cards58">'+(achievements||'Todas as conquistas desbloqueadas!')+'</div></details>'
 panel('progress65','Progresso de Aira','<div class="journey65">'+hero+'<h2>Capítulos</h2><div class="chapters65">'+chapters+'</div>'+extra+'</div>')
}
