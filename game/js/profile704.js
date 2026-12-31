'use strict';
// AIRA profile redesign — existing profile state/actions, presentation only.
(()=>{
 const e=esc25,fmt=n=>Number.isFinite(Number(n))?Math.max(0,Number(n)).toLocaleString('pt-BR'):'0';
 const pct=(n,d)=>Math.round(100*(Number(n)||0)/Math.max(1,Number(d)||0));
 const headings=[
  ['Resumo','trophy'],['Personalizar','gear'],['Conquistas','star'],['Histórico','flag']
 ];
 function metrics(p){
  const a=p.all||{};
  return [['Troféus',fmt(p.trophies),'trophy','#f9ce6f'],['Partidas',fmt(a.games),'swords','#70bfff'],['Vitórias',fmt(a.wins),'crown','#7ce9b1'],['Abates',fmt(a.kills),'skull','#f5a18c'],['Aproveitamento',pct(a.wins,a.games)+'%','bolt','#bfb0ff'],['Xunks',fmt(A.collectionHeroes(p).length)+' / '+fmt(A.rosterHeroes(p).length),'friends','#8be2ee']];
 }
 function head(p){
  const h=A.heroes[p.hero]||A.heroes[0],lv=A.level(p),xp=Math.max(0,Number(p.xp)||0)%300;
  const avatar=p.avatar==='fox'?'':icon(p.avatar);
  return '<section class="profileHero704 banner'+Number(p.banner||0)+'"><div class="profileHeroCopy704"><div class="profileKicker704">◆ PERFIL DE JOGADOR <span>'+e(A.divisions[A.division(p)]||'Bronze')+'</span></div><div class="profileWho704"><div class="profileAvatar704 avatar '+e(p.avatar)+' frame'+Number(p.frame||0)+'">'+avatar+'<b>'+lv+'</b></div><div><small>NÍVEL '+lv+' • '+e(profileBadge(p))+'</small><h2>'+e(p.name)+'</h2><div class="profileID704"><code>'+e(p.accountId)+'</code>'+button('copy57','Copiar ID','btn profileCopy704')+'</div><p>'+icon('friends')+' '+e(p.clan||'Sem clã')+'</p></div></div><div class="profileXP704"><span><b>Nível '+lv+'</b><small>'+fmt(xp)+' / 300 XP</small></span>'+progress(xp,300)+'</div></div><div class="profileShowcase704"><div class="profileHalo704"></div><canvas id="profile58" aria-label="Visual de '+e(h.name)+'"></canvas><div class="profileXunk704"><small>XUNK EQUIPADO</small><b>'+e(h.name)+'</b><span>'+e(A.rarities[h.rarity])+'</span></div></div></section>';
 }
 function tabs(tab){
  return '<nav class="tabs58 profileTabs704" aria-label="Seções do perfil">'+headings.map(([name,glyph],i)=>button('filter58:profile:'+i,icon(glyph)+name,tab===i?'selected':'').replace('<button','<button aria-pressed="'+(tab===i)+'"')).join('')+'</nav>';
 }
 function recent901(p){
  const recent=(p.log||[]).slice(0,10),wins=recent.filter(x=>x.result==='Vitória').length,ko=recent.reduce((n,x)=>n+(+x.kills||0),0);
  return '<section class="profileRecent901"><header><div><h3>Partidas recentes</h3><p>'+recent.length+(recent.length===1?' partida':' partidas')+' • '+wins+(wins===1?' vitória':' vitórias')+' • '+ko+(ko===1?' abate':' abates')+'</p></div>'+button('filter58:profile:3','Ver histórico','btn')+'</header><div class="profileRecentTrack901">'+(recent.map(x=>'<i class="'+(x.result==='Vitória'?'win':x.result==='Empate'?'draw':'loss')+'" aria-label="'+e(x.result)+'">'+(x.result==='Vitória'?'V':x.result==='Empate'?'E':'D')+'</i>').join('')||'<p>Nenhuma partida registrada.</p>')+'</div></section>';
 }
 function summary(p){
  return '<div class="profileTitle704"><div><small>SEU DESEMPENHO</small><h3>Estatísticas do jogador</h3></div></div><div class="profileStats704">'+metrics(p).map(([title,value,glyph,tone])=>'<article style="--stat-tone:'+tone+'"><span class="profileStatIcon704">'+icon(glyph)+'</span><div><small>'+title+'</small><strong>'+value+'</strong></div></article>').join('')+'</div>'+recent901(p)+'<div class="profileLinks704">'+button('trophyRoom907',icon('trophy')+' Sala de troféus','btn hot')+''+progressLink65()+button('players57',icon('trophy')+' Ranking de jogadores','btn hot')+button('journeyRank6812',icon('star')+' Classificação por pontos','btn')+'</div>';
 }
 function cosmetics(p){
  const items=[...new Set([...p.items,'effect:0'])];
  const groups=[['avatar','Avatares','friends'],['emote','Emotes','star'],['effect','Impactos','bolt']];
  return '<div class="profileEdit704"><div><small>IDENTIDADE DO JOGADOR</small><h3>Nome e estilo</h3></div><div class="profileRename704"><label for="nickname">Nome de jogador</label><div><input id="nickname" maxlength="16" value="'+e(p.name)+'">'+button('rename','Salvar nome','btn hot')+'</div></div>'+button('identity',icon('crown')+' Títulos e visual','btn')+'</div>'+groups.map(([kind,label,glyph])=>{
   const list=items.filter(k=>k.startsWith(kind+':'));
   return '<section class="profileCosmetics704"><h3>'+icon(glyph)+' '+label+' <small>'+list.length+'</small></h3><div class="profileCosmeticGrid704">'+list.map(k=>{
    const [type,n]=k.split(':'),chosen=String(p[type])===n;
    const glyph=type==='effect'?(A.impacts[n]?.icon||'bolt'):A.labels[n]?n:'bolt';
    const name=k==='effect:0'?'Impacto padrão':A.item(k);
    return button('equip:'+k,'<span>'+icon(glyph)+'</span><b>'+e(name||n)+'</b><small>'+(chosen?'✓ Equipado':'Equipar')+'</small>','profileCosmetic704 '+(chosen?'selected':'')).replace('<button','<button aria-pressed="'+chosen+'"');
   }).join('')+'</div></section>';
  }).join('');
 }
 // As conquistas usam exatamente os contadores cumulativos de A.recordProgress.
 // Apenas leitura do perfil: atingir a meta libera a medalha automaticamente.
 const medalUnits903=Object.freeze({
  games:['partida','partidas'],kills:['abate','abates'],wins:['vitória','vitórias'],
  series:['vitória no Mata-Mata','vitórias no Mata-Mata'],mode24:['duelo 1x1','duelos 1x1'],
  duelWin:['vitória em duelo 1x1','vitórias em duelo 1x1'],flawless:['vitória sem morrer','vitórias sem morrer'],
  damage:['ponto de dano','pontos de dano'],supers:['Super','Supers'],football:['vitória na Bola Explosiva','vitórias na Bola Explosiva']
 });
 function medalInfo903(p,index){
  const row=A.medals[index];if(!row)return null;
  const [name,key,goal]=row;
  const total=Math.max(0,Math.floor(Number(p?.all?.[key])||0)),value=Math.min(total,goal),remaining=Math.max(0,goal-total);
  const amount=fmt(goal),plural=goal!==1,unit=medalUnits903[key]||['ponto','pontos'];
  const required={
   games:'Conclua '+amount+' '+(plural?'partidas':'partida')+' em qualquer modo que registre progresso.',
   kills:'Elimine '+amount+' '+(plural?'adversários':'adversário')+' em partidas válidas.',
   wins:'Vença '+amount+' '+(plural?'partidas':'partida')+' em qualquer modo que registre progresso.',
   series:'Vença '+amount+' '+(plural?'partidas':'partida')+' completas no modo Mata-Mata.',
   mode24:'Conclua '+amount+' '+(plural?'partidas':'partida')+' de Duelo 1x1. Não é preciso vencer.',
   duelWin:'Vença '+amount+' '+(plural?'partidas':'partida')+' no Duelo 1x1.',
   flawless:'Vença '+amount+' partidas sem ser eliminado nenhuma vez em cada uma.',
   damage:'Cause '+amount+' de dano acumulado aos adversários em partidas válidas.',
   supers:'Use o Super '+amount+' '+(plural?'vezes':'vez')+' em partidas válidas.',
   football:'Vença '+amount+' partidas na Bola Explosiva clássica. Não precisa chegar à prorrogação; Futebol 11 contra 11 não conta.'
  }[key]||'Alcance '+amount+' no contador desta conquista.';
  return {name,key,goal,total,value,remaining,done:remaining===0,required,unit:unit[remaining===1?0:1]};
 }
 function medalCard903(p,index){
  const m=medalInfo903(p,index);if(!m)return '';
  return '<details class="profileMedalCard903 '+(m.done?'complete':'locked903')+'"><summary title="Ver requisitos: '+e(m.name)+'"><span class="profileMedalIcon704">'+icon(m.done?'trophy':'star')+'</span><span class="profileMedalCopy903"><b>'+e(m.name)+'</b><small>'+fmt(m.value)+' / '+fmt(m.goal)+' · '+(m.done?'Conquistada':'Bloqueada')+'</small>'+progress(m.value,m.goal)+'</span><span class="profileMedalMore903" aria-hidden="true"></span></summary><div class="profileMedalDetail903"><strong>Como conquistar</strong><p>'+e(m.required)+'</p><div class="profileMedalNumbers903"><span>Progresso <b>'+fmt(m.value)+' / '+fmt(m.goal)+'</b></span><span>'+ (m.done?'Meta atingida <b>100%</b>':'Faltam <b>'+fmt(m.remaining)+' '+e(m.unit)+'</b>')+'</span></div><p class="profileMedalState903">'+(m.done?'Conquista desbloqueada automaticamente. Não há resgate separado.':'Ao atingir a meta, a conquista será desbloqueada automaticamente. Treinos não contam.')+'</p></div></details>';
 }
 A.medalInfo903=medalInfo903;
 A.medalCard903=medalCard903;
 function medals(p){
  const earned=A.medals.filter((_,i)=>medalInfo903(p,i).done).length;
  return '<div class="profileTitle704"><div><small>JORNADA</small><h3>Conquistas</h3><p class="profileMedalTip903">Toque em uma conquista para ver o requisito e o progresso.</p></div><b>'+earned+' / '+A.medals.length+' concluídas</b></div><div class="profileMedals704">'+A.medals.map((_,i)=>medalCard903(p,i)).join('')+'</div>';
 }
 function history(p){
  const rows=(p.log||[]).map(r=>{
   const result=String(r.result||'Partida'),win=/vit[oó]ria/i.test(result),loss=/derrota/i.test(result),tone=win?'win':loss?'loss':'draw';
   return '<article class="profileMatch704 '+tone+'"><div class="profileMatchResult704">'+icon(win?'trophy':loss?'skull':'flag')+'<b>'+e(result)+'</b></div><div><strong>'+e(r.mode||'Partida')+'</strong><small>'+e(r.map||'Arena')+' • '+e(A.heroes[r.hero]?.name||'Xunk')+'</small></div><div class="profileMatchKills704"><strong>'+fmt(r.kills)+'</strong><small>Abates</small></div></article>';
  }).join('');
  return '<div class="profileTitle704"><div><small>SUAS PARTIDAS</small><h3>Histórico de batalhas</h3></div>'+button('arenaLabReplays','▶ Replays e melhores momentos','btn hot')+'</div><div class="profileHistory704">'+(rows||'<div class="profileEmpty704">'+icon('flag')+'<b>Seu histórico começa na arena.</b><span>Conclua sua primeira partida.</span></div>')+'</div>';
 }
 function showProfile(){
  rankStyle901();
  const p=profile,tab=Number(filters58.profile)||0;
  const content=[summary,cosmetics,medals,history][Math.max(0,Math.min(3,tab))](p);
  panel('profile','Perfil','<section class="page58 profile704">'+head(p)+tabs(tab)+'<div class="profileBody704">'+content+'</div></section>');
  turntable(el('profile58'),p.hero,p.skins[p.hero]||0);
 }
 account=showProfile;pages.profile=showProfile;
 A.profileDesign704={metrics,pct};
 const style=document.createElement('style');
 style.textContent=`
 .profile704{display:grid;gap:1rem;line-height:1.4;color:#e7efff}.profile704 *{box-sizing:border-box}
 .profileHero704{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(150px,.65fr);gap:1rem;align-items:stretch;padding:1.15rem;min-height:10rem;overflow:hidden;border:1px solid #7f99d4;border-radius:1rem;background:radial-gradient(ellipse at 86% 20%,#7251a56d,transparent 65%),linear-gradient(130deg,#102f50,#20294b 70%,#161c3c)}
 .profileHero704.banner1{background:radial-gradient(ellipse at 86% 25%,#d2784b66,transparent 64%),linear-gradient(130deg,#502d31,#342445 80%,#161c3c)}
 .profileHero704.banner2{background:radial-gradient(ellipse at 86% 25%,#74dba363,transparent 64%),linear-gradient(130deg,#164539,#213c50 80%,#161c3c)}
 .profileHero704.banner3{background:radial-gradient(ellipse at 86% 25%,#c586e96e,transparent 64%),linear-gradient(130deg,#24254f,#492653 80%,#161c3c)}
 .profileHero704:before{content:"";position:absolute;inset:0;background:linear-gradient(#80a5ec0b 1px,transparent 1px),linear-gradient(90deg,#80a5ec0b 1px,transparent 1px);background-size:24px 24px;z-index:-1;pointer-events:none}
 .profileHeroCopy704{display:grid;gap:.65rem;min-width:0;align-content:center}
 .profileKicker704{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;color:#bcd5f9;font:900 .7rem Nunito;letter-spacing:.08em}.profileKicker704 span{color:#fbe0a4;border:1px solid #cba7697a;border-radius:2rem;background:#17203c;padding:.2rem .55rem;letter-spacing:.02em}
 .profileWho704{display:flex;align-items:center;gap:1rem;min-width:0}.profileWho704>div:nth-child(2){min-width:0;flex:1}
 .profile704 .profileAvatar704{position:relative;flex:none;left:auto;top:auto;overflow:visible;height:4.9rem;width:4.9rem;box-shadow:0 .15rem .55rem #020e24a0,inset 0 0 0 .13rem #ffe5a0;border:2px solid #ffdf9b;border-radius:.8rem}.profile704 .profileAvatar704 .icon{width:2.9rem;height:2.9rem}
 .profileAvatar704 b{position:absolute;right:-.32rem;bottom:-.33rem;color:#ffedb8;background:#122a4b;border:1px solid #efcb82;border-radius:.5rem;min-width:1.62rem;padding:.15rem .28rem;font:900 .85rem Nunito;text-align:center}
 .profileWho704 small{color:#c8d8f6;font-size:.7rem;font-weight:900;letter-spacing:.04em}.profileWho704 h2{color:#fff0bf;font:500 clamp(1.45rem,3.2vw,2.1rem)/1.08 Lucky,Impact,sans-serif;margin:.15rem 0;overflow-wrap:anywhere;text-shadow:0 .13rem #06203c}.profileWho704 p{margin:.3rem 0 0;color:#b9dcff;font-size:.8rem;display:flex;align-items:center;gap:.3rem}.profileWho704 p .icon{width:1rem;height:1rem}
 .profileID704{display:flex;gap:.42rem;align-items:center;flex-wrap:wrap}.profileID704 code{color:#d6e6ff;user-select:text;letter-spacing:.035em;font-size:.76rem;overflow-wrap:anywhere}.profileCopy704{font-size:.68rem!important;padding:.24rem .48rem!important;min-height:unset!important}
 .profileXP704{padding:.52rem .7rem;border:1px solid #aac8f53e;border-radius:.5rem;background:#0a1834a8;display:grid;gap:.38rem}.profileXP704>span{display:flex;align-items:center;justify-content:space-between;font-size:.69rem;color:#bbd4f8}.profileXP704 b{color:#86e7e3}.profile704 progress{display:block;width:100%;height:.52rem;accent-color:#59d8da}
 .profileShowcase704{position:relative;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:.35rem;gap:.3rem;border:1px solid #a1b9ec2a;background:#111a3d52;border-radius:.8rem;overflow:hidden}.profileHalo704{position:absolute;width:7.7rem;height:7.7rem;top:.1rem;border-radius:50%;border:1px dashed #afd2ff62;box-shadow:inset 0 0 1rem #97bcff2b;pointer-events:none}.profileHalo704:after{content:"";position:absolute;inset:.7rem;border:1px solid #9fc1fc40;border-radius:50%}
 .profileShowcase704 canvas{position:relative;display:block;width:min(100%,12.5rem);height:auto;aspect-ratio:1;flex:none;cursor:grab;touch-action:none;z-index:1}.profileXunk704{position:relative;z-index:2;pointer-events:none;width:100%;border:1px solid #9bb7f332;border-radius:.4rem;background:#111f3aee;padding:.26rem .42rem;text-align:center;display:grid;grid-template-columns:1fr auto;align-items:center;gap:0 .2rem}.profileXunk704 small{grid-column:1/-1;font-size:.57rem;color:#b6cffa;letter-spacing:.1em}.profileXunk704 b{color:#ffe3a2;font-size:.8rem;overflow-wrap:anywhere}.profileXunk704 span{font-size:.65rem;color:#abbdeb}
 .profile704 .profileTabs704{gap:.45rem}.profile704 .profileTabs704 button{display:flex;align-items:center;justify-content:center;gap:.35rem;padding:.58rem .3rem;font-size:.84rem;border:1px solid #779bd96a;background:#182d4e;color:#c4dbfa}.profile704 .profileTabs704 button .icon{width:1.1rem;height:1.1rem}.profile704 .profileTabs704 .selected{background:#f8d477;color:#152344;box-shadow:0 2px #a17a2d}
 .profileBody704{display:grid;gap:.75rem}.profileTitle704{display:flex;align-items:center;justify-content:space-between;gap:.6rem;flex-wrap:wrap}.profileTitle704 small,.profileEdit704 small{font-size:.64rem;color:#9ec4f2;letter-spacing:.1em;font-weight:900}.profileTitle704 h3,.profileEdit704 h3{margin:.08rem 0;font-size:1.12rem;color:#fff;font-weight:900}.profileTitle704>b{font-size:.8rem;color:#f5d88e}
 .profileStats704{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.65rem}.profileStats704 article{display:grid;grid-template-columns:2.5rem minmax(0,1fr);align-items:center;gap:.65rem;padding:.75rem;background:linear-gradient(125deg,#1a3558,#142640);border:1px solid #6e98d74c;border-left:3px solid var(--stat-tone);border-radius:.65rem;min-width:0}
 .profileStatIcon704{height:2.5rem;border-radius:.6rem;background:#0e203c;border:1px solid #acc9f334;display:grid;place-items:center;color:var(--stat-tone)}.profileStatIcon704 .icon{width:1.7rem;height:1.7rem}.profileStats704 small{display:block;color:#b9cde9;font-size:.74rem}.profileStats704 strong{display:block;color:var(--stat-tone);font:900 1.4rem/1.25 Nunito;overflow-wrap:anywhere}
 .profileLinks704{display:flex;gap:.6rem;flex-wrap:wrap}.profileLinks704>.btn{flex:1;min-width:12rem}
 .profileEdit704{display:flex;gap:.7rem;align-items:center;flex-wrap:wrap;padding:.75rem;border:1px solid #7296d267;border-radius:.65rem;background:#182d4c}.profileRename704{flex:1;min-width:12rem}.profileRename704 label{display:block;font-size:.73rem;color:#a9c9f2;margin-bottom:.25rem}.profileRename704>div{display:flex;gap:.28rem}.profileRename704 input{min-width:0;flex:1;font:900 .88rem Nunito;color:white;background:#0f203d;border:1px solid #7a9fd56b;border-radius:.45rem;padding:.45rem}.profileRename704 .btn{white-space:nowrap}
 .profileCosmetics704 h3{display:flex;align-items:center;gap:.35rem;color:#e0eeff;margin:.15rem 0 .4rem;font-size:.95rem}.profileCosmetics704 h3>small{font-size:.7rem;color:#b4d4ee;border-radius:.8rem;background:#30466a;padding:.04rem .35rem}.profileCosmeticGrid704{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.45rem}.profileCosmetic704{display:grid;gap:.28rem;justify-items:center;align-content:center;padding:.65rem .35rem;border:1px solid #708fc957;border-radius:.6rem;color:#d4e5ff;background:#162a45;min-width:0;text-align:center}.profileCosmetic704 span{padding:.35rem;background:#0d1e3b;border-radius:.52rem}.profileCosmetic704 .icon{width:1.8rem;height:1.8rem}.profileCosmetic704 b{font-size:.76rem;overflow-wrap:anywhere}.profileCosmetic704 small{color:#c3d5ee;font-size:.66rem}.profileCosmetic704.selected{border-color:#f9d67e;background:#3d3851}.profileCosmetic704.selected small{color:#ffe2a2}
 .profileMedals704{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem}.profileMedals704 article{display:grid;grid-template-columns:2.35rem minmax(0,1fr);align-items:center;gap:.62rem;background:#172e4c;border:1px solid #7591c456;border-radius:.62rem;padding:.65rem}.profileMedalIcon704{height:2.35rem;background:#10203b;display:grid;place-items:center;border-radius:.55rem;color:#b7c9ec}.profileMedalIcon704 .icon{width:1.55rem;height:1.55rem}.profileMedals704 h4{margin:0 0 .25rem;color:#fff;font-size:.85rem}.profileMedals704 small{display:block;color:#c0d7f3;font-size:.72rem;margin-bottom:.25rem}.profileMedals704 .complete{border-color:#83dca2;background:#1d473f}.profileMedals704 .complete .profileMedalIcon704{color:#f9d585}
 .profileMedals704{align-items:start}.profileMedalTip903{font-size:.74rem;color:#b6cff3;margin:.25rem 0 0}
 .profileMedals704 .profileMedalCard903,.journey65 .profileMedalCard903{margin:0;min-width:0;padding:0;background:#172e4c;border:1px solid #7591c456;border-radius:.62rem;overflow:hidden;color:#e7efff}
 .profileMedals704 .profileMedalCard903.complete,.journey65 .profileMedalCard903.complete{border-color:#83dca2;background:#1d473f}
 .profileMedalCard903 summary{display:grid;grid-template-columns:2.35rem minmax(0,1fr) 1rem;align-items:center;gap:.62rem;cursor:pointer;list-style:none;padding:.65rem;text-align:left;min-width:0;color:inherit;letter-spacing:normal}
 .profileMedalCard903 summary::-webkit-details-marker{display:none}.profileMedalCard903 summary::marker{content:''}
 .profileMedalCard903 summary:hover{background:#a6cfff12}.profileMedalCard903 summary:focus-visible{outline:2px solid #ffdf8b;outline-offset:-2px}
 .profileMedalCopy903{display:block;min-width:0}.profileMedalCopy903>b{font-size:.85rem;display:block;color:#fff;margin-bottom:.25rem;overflow-wrap:anywhere}.profileMedalCard903 small{display:block;color:#c0d7f3;font-size:.72rem;margin-bottom:.25rem;letter-spacing:normal}
 .profileMedalCard903 progress{width:100%;display:block;height:.52rem;accent-color:#59d8da}
 .profileMedalMore903{color:#f6d78d;text-align:center;font-size:1.1rem;font-weight:bold}.profileMedalMore903:before{content:'+'}.profileMedalCard903[open] .profileMedalMore903:before{content:'−'}
 .profileMedalCard903[open]>summary{border-bottom:1px solid #a0c6f047;background:#a6cfff0b}
 .profileMedalDetail903{display:grid;gap:.4rem;padding:.65rem;color:#d0e4ff;text-align:left}.profileMedalDetail903 strong{font-size:.82rem;color:#ffe1a1}.profileMedalDetail903 p{margin:0;font-size:.77rem;line-height:1.4;overflow-wrap:anywhere}
 .profileMedalNumbers903{display:grid;gap:.3rem;padding:.4rem .5rem;background:#0c1b34a6;border-radius:.45rem;font-size:.7rem}.profileMedalNumbers903 span{display:flex;align-items:center;justify-content:space-between;gap:.3rem}.profileMedalNumbers903 b{color:#8deacb;text-align:right;overflow-wrap:anywhere}
 .profileMedalDetail903 .profileMedalState903{font-size:.69rem;color:#afc9ec}
 @media(max-width:560px){.profileMedalTip903{font-size:11px}.profileMedalCard903 summary{grid-template-columns:26px minmax(0,1fr) 14px;padding:7px;gap:7px}.profileMedalCopy903>b{font-size:12px}.profileMedalCard903 small{font-size:11px}.profileMedalDetail903{padding:7px}.profileMedalDetail903 p,.profileMedalNumbers903{font-size:11px}.profileMedalDetail903 strong{font-size:12px}}
 .profileHistory704{display:grid;gap:.45rem}.profileMatch704{display:grid;grid-template-columns:minmax(6rem,.65fr) minmax(0,1.6fr) auto;align-items:center;gap:.65rem;border:1px solid #7f9cc355;border-left:3px solid #91b8f6;background:#182e4a;padding:.6rem .75rem;border-radius:.57rem}.profileMatch704.win{border-left-color:#7ee6a3}.profileMatch704.loss{border-left-color:#fa8c99}.profileMatchResult704{display:flex;align-items:center;gap:.3rem;color:#d5e4ff}.profileMatchResult704 .icon{width:1.35rem;height:1.35rem}.profileMatch704.win .profileMatchResult704{color:#a0f3ba}.profileMatch704.loss .profileMatchResult704{color:#ffa4a8}.profileMatch704 strong{display:block;color:#f0f5ff;font-size:.9rem;overflow-wrap:anywhere}.profileMatch704 small{display:block;font-size:.72rem;color:#bcd2ed}.profileMatchKills704{text-align:right}.profileEmpty704{display:grid;justify-items:center;gap:.35rem;border:1px dashed #7490c26c;border-radius:.7rem;background:#142743;padding:1rem;color:#c5d7ef}.profileEmpty704 .icon{width:2rem;height:2rem;color:#e7cb7c}
 .profile610 .publicMissing710{min-height:3rem;display:grid;place-items:center;text-align:center;color:#c1d2e8;font-size:.72rem}
 .profile610 .profileAvatar704.neutral710{background:#1c3556;border-color:#8bb2e2;box-shadow:none}
 .profile610 .profileWho704 p{overflow-wrap:anywhere}.profile610 .profileStats704{margin-bottom:.2rem}
 /* Public player card receives matching visual treatment, without touching data. */
 #modal .profile610 section{background:radial-gradient(ellipse at 15% 10%,#597ab05e,transparent 60%),linear-gradient(120deg,#163b57,#252b4e);border:1px solid #829fd4;box-shadow:0 .22rem .7rem #0613297a}
 #modal .profile610 section h2{font:500 1.6rem/1.2 Lucky,Impact,sans-serif;color:#ffefb8;text-shadow:0 .15rem #12203b}#modal .profile610 section small{color:#c3d9f9;letter-spacing:.06em}#modal .profile610 .stat610>div{background:linear-gradient(125deg,#1c3c5b,#182a45);border:1px solid #7090bf68;border-left:3px solid #7ecce3}#modal .profile610 .stat610>div:nth-child(n+9){border-left-color:#ecc977}
 @media(max-width:720px){.profileStats704{grid-template-columns:repeat(2,minmax(0,1fr))}.profileMedals704{grid-template-columns:repeat(2,minmax(0,1fr))}.profileCosmeticGrid704{grid-template-columns:repeat(3,minmax(0,1fr))}}
 @media(max-width:560px){
 #modal .panel:has(.profile704),#modal .panel:has(.profile610){width:96vw;max-height:94dvh}
 #modal .panel:has(.profile704)>header,#modal .panel:has(.profile610)>header{padding:8px 10px}
 #modal .panel:has(.profile704)>header h1,#modal .panel:has(.profile610)>header h1{font-size:16px;line-height:1.15}
 #modal .panel:has(.profile704)>.content,#modal .panel:has(.profile610)>.content{padding:10px}
 .profile704{gap:10px}.profileHero704{grid-template-columns:minmax(0,1fr) minmax(105px,.65fr);min-height:unset;padding:10px;gap:8px}.profileHeroCopy704{gap:7px}.profileKicker704{font-size:9px;gap:4px}.profileKicker704 span{padding:2px 4px}
 .profileWho704{gap:7px}.profile704 .profileAvatar704{width:37px;height:37px;border-radius:6px}.profileAvatar704 b{font-size:10px;padding:1px 3px;min-width:17px;right:-4px;bottom:-4px}.profile704 .profileAvatar704 .icon{width:23px;height:23px}.profileWho704 small{font-size:9px}.profileWho704 h2{font-size:17px;margin:3px 0}.profileWho704 p{font-size:11px;gap:4px}.profileWho704 p .icon{width:12px;height:12px}
 .profileID704{gap:3px}.profileID704 code{font-size:9px;letter-spacing:0}.profileCopy704{font-size:9px!important;padding:2px 5px!important}.profileXP704{padding:6px;gap:4px}.profileXP704>span{font-size:10px}.profile704 progress{height:6px}
 .profileShowcase704{min-height:0;padding:3px}.profileShowcase704 canvas{width:min(100%,9rem);height:auto;aspect-ratio:1}.profileHalo704{width:76px;height:76px;top:8px}.profileXunk704{padding:3px;grid-template-columns:1fr;gap:1px}.profileXunk704 small{font-size:7px}.profileXunk704 b{font-size:11px}.profileXunk704 span{font-size:9px}
 .profile704 .profileTabs704{gap:4px}.profile704 .profileTabs704 button{font-size:10px;gap:4px;padding:6px 2px}.profile704 .profileTabs704 button .icon{width:12px;height:12px}
 .profileBody704{gap:8px}.profileTitle704 small,.profileEdit704 small{font-size:9px}.profileTitle704 h3,.profileEdit704 h3{font-size:16px}.profileTitle704>b{font-size:11px}
 .profileStats704{gap:6px}.profileStats704 article{grid-template-columns:25px minmax(0,1fr);gap:6px;padding:8px}.profileStatIcon704{height:25px}.profileStatIcon704 .icon{width:18px;height:18px}.profileStats704 small{font-size:11px}.profileStats704 strong{font-size:17px}
 .profileLinks704{gap:6px}.profileLinks704>.btn{min-width:46%;font-size:11px;padding:8px}
 .profileEdit704{padding:8px;gap:8px}.profileRename704{min-width:145px}.profileRename704 label{font-size:11px}.profileRename704>div{gap:4px}.profileRename704 input{font-size:12px;padding:6px}.profileEdit704 .btn,.profileTitle704 .btn{font-size:11px;padding:6px}
 .profileCosmetics704 h3{font-size:14px;gap:5px;margin:4px 0}.profileCosmetics704 h3 .icon{height:14px;width:14px}.profileCosmetics704 h3>small{font-size:10px;padding:1px 4px}.profileCosmeticGrid704{gap:5px}.profileCosmetic704{padding:7px 4px;gap:4px}.profileCosmetic704 span{padding:4px}.profileCosmetic704 .icon{width:22px;height:22px}.profileCosmetic704 b{font-size:11px}.profileCosmetic704 small{font-size:10px}
 .profileMedals704{gap:6px;grid-template-columns:minmax(0,1fr)}.profileMedals704 article{grid-template-columns:26px minmax(0,1fr);gap:7px;padding:7px}.profileMedalIcon704{height:26px}.profileMedalIcon704 .icon{width:18px;height:18px}.profileMedals704 h4{font-size:12px}.profileMedals704 small{font-size:11px}
 .profileMatch704{grid-template-columns:70px minmax(0,1fr) auto;gap:6px;padding:8px}.profileMatchResult704{font-size:11px;gap:3px}.profileMatchResult704 .icon{width:14px;height:14px}.profileMatch704 strong{font-size:12px}.profileMatch704 small{font-size:10px}.profileEmpty704{font-size:12px;padding:12px;gap:4px}
 #modal .profile610 h2{font-size:17px!important}#modal .profile610 small{font-size:10px}#modal .profile610 .stat610{gap:6px}#modal .profile610 .stat610>div{padding:8px}#modal .profile610 .stat610 b{font-size:16px}
 }
 `;
 document.head.append(style);
})();
