'use strict';
// AIRA • Jornada. Dados separados do inventário; sem redefinir saves, eventos ou economia.
(()=>{
 const num=(n,max=1000000000)=>Math.min(max,Math.max(0,Math.floor(Number(n)||0)));
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const week=day=>Math.floor((day+3)/7);
 const playlistModes=[1,2,3,5,7,8,13,18,19,20,22,24];
 const validMode=n=>Number.isInteger(+n)&&+n>=0&&!!A.modes[+n];
 const validHero=n=>Number.isInteger(+n)&&+n>=0&&!!A.heroes[+n]&&!A.isRetiredHero(+n);
 const state=p=>p.progression6812??={stats:{hero:{},mode:{},season:{}},peers:{},clans:{},masterClaims:{},clanClaims:{},circuit:{}};
 A.journeyState=state;
 const currentWeek=(now=Date.now())=>week(Math.floor((now-10800000)/86400000));
 const noRewards=s=>!!(s.practice||s.teamPractice||s.labTraining||s.labObserve6812||s.spectatorLocal||s.school60||s.penaltyPractice);
 const eligible=(s,v)=>!!s&&!!v&&s.winner!=null&&!noRewards(s)&&s.story==null&&!s.ecos&&!v.bench&&!v.bot&&validHero(v.hero)&&validMode(s.mode);
 const roundStats=(s,v)=>({played:1,wins:+(s.winner===v.team),kills:num(v.kills,500),points:num(v.kills,500)+(s.winner===v.team?10:s.winner===-1?3:0)});
 function add(o,k,d){const row=o[k]??={played:0,wins:0,kills:0,points:0};for(const x of Object.keys(d))row[x]=num(num(row[x])+d[x]);}
 function tally(stats,s,v,season){const d=roundStats(s,v);add(stats.hero,v.hero,d);add(stats.mode,s.mode,d);add(stats.season,season,d);for(const k of Object.keys(stats.season).sort((a,b)=>+b-+a).slice(6))delete stats.season[k]}
 const stats=()=>({hero:{},mode:{},season:{}});
 const levels=[{goal:500,coins:300},{goal:1000,coins:500,chests:1},{goal:2000,gems:80,chests:1},{goal:2300,coins:900,xp:250},{goal:4000,gems:180,chests:2},{goal:6500,coins:1200,chests:2,final:true}];
 // Troféus de classe são uma unidade de progressão da maestria do Xunk.
 // Não são recuperados do saldo global (que não guarda o histórico por Xunk).
 // 650 pontos = 100 troféus de classe, inclusive para perfis existentes.
 const classLevels704=Object.freeze(Array.from({length:10},(_,i)=>Object.freeze({rank:i+1,points:(i+1)*650,trophies:(i+1)*100})));
 A.masterClassLevels704=classLevels704;
 A.masterClass704=(p,id)=>{
   const points=validHero(id)?num(p?.training?.[id]?.mastery):0;
   const trophies=Math.floor(points*2/13),rank=Math.min(10,Math.floor(points/650));
   const next=classLevels704[rank]||null;
   return {points,trophies,rank,next,remaining:next?next.points-points:0};
 };
 A.masterAvatar702=id=>'masterAvatar'+id;
 // Títulos antigos eram liberados automaticamente aos 300 pontos. A migração
 // ocorre uma vez, para não retirar títulos conquistados antes da atualização.
 A.migrateMaster702=p=>{
   if(p.masterTitlesVersion702===1)return false;
   const old=new Set(Array.isArray(p.masterTitles702)?p.masterTitles702:[]);
   for(const h of A.heroes)if(validHero(h.id)&&(p.items.includes('hero:'+h.id)||p.heroicoReview702?.archived?.includes(h.id))&&(num(p.training?.[h.id]?.mastery)>=300||p.title===h.id))old.add(h.id);
   p.masterTitles702=[...old];p.masterTitlesVersion702=1;return true;
 };
 A.masterTitle702=(p,id)=>validHero(id)&&p.items.includes('hero:'+id)&&(p.masterTitles702?.includes(id)||p.masterTitlesVersion702!==1&&num(p.training?.[id]?.mastery)>=300);
 A.masterFinal702=(p,id)=>Array.isArray(p.masterFinal702)&&p.masterFinal702.includes(id);
 for(const h of A.heroes)if(validHero(h.id))A.labels[A.masterAvatar702(h.id)]='de maestria '+h.name;
 const previousAward=A.award;
 A.award=(p,s,v)=>{
   if(!noRewards(s)&&v&&!v.bot&&!v.bench)A.migrateMaster702(p);
   const medal=previousAward(p,s,v);
   // O novo título é concedido no resgate final, não no meio de uma partida.
   return {...medal,title:false};
 };
 A.masterLevels6812=levels;
 function give(p,r){for(const [field,value] of [['coins',r.coins],['gems',r.gems],['ruinChests',r.chests],['xp',r.xp],['passXP',r.xp]])if(value)p[field]=(Number(p[field])||0)+value;}
 function rewardName(r){return [r.coins&&r.coins+' ouro',r.gems&&r.gems+' Vandais',r.chests&&r.chests+' Baú(s) RVM',r.xp&&r.xp+' XP',r.final&&'Avatar + título do Xunk'].filter(Boolean).join(' + ')}
 A.claimMaster6812=(p,id,t)=>{
   if(!validHero(id)||!p.items.includes('hero:'+id)||!Number.isInteger(t)||!levels[t]||num(p.training?.[id]?.mastery)<levels[t].goal)return false;
   A.migrateMaster702(p);
   const d=state(p).masterClaims[id]??=[],level=levels[t];
   const newClaim=!d.includes(t),final=!!level.final&&!A.masterFinal702(p,id);
   if(!newClaim&&!final)return false;
   if(newClaim){d.push(t);give(p,level)}
   if(final){
     (p.masterFinal702??=[]).push(id);
     if(!p.masterTitles702.includes(id))p.masterTitles702.push(id);
     const key='avatar:'+A.masterAvatar702(id);
     if(!p.items.includes(key))p.items.push(key);
   }
   return true;
 };
 const clanMissions=[{goal:6,personal:1,key:'games',name:'Unidos em campo',coins:250},{goal:12,personal:2,key:'wins',name:'Uma bandeira, muitas vitórias',chests:1},{goal:40,personal:5,key:'kills',name:'Força coletiva',xp:350,coins:350}];
 A.clanMissions6812=clanMissions;
 const clanFor=p=>{
   if(!p.clan||!A.clanIdValid(p.clanId)||!A.playerIdValid(p.accountId))return null;
   const root=state(p).clans, c=root[p.clanId]??={members:{}};
   const self=c.members[p.accountId]??={xp:0,week:0,games:0,wins:0,kills:0};
   if(self.week!==currentWeek()){Object.assign(self,{week:currentWeek(),games:0,wins:0,kills:0})}
   return {c,self,roster:p.clanData?.[p.clanId]?.members||{}}
 };
 A.clanSummary6812=p=>{
   const d=clanFor(p);if(!d)return null;
   const rows=Object.entries(d.c.members).filter(([id])=>id===p.accountId||Object.hasOwn(d.roster,id));
   const total={xp:0,games:0,wins:0,kills:0};
   for(const [id,r] of rows){total.xp+=num(r.xp);if(r.week===currentWeek())for(const k of ['games','wins','kills'])total[k]+=num(r[k]);}
   const level=1+Math.floor(total.xp/1000);
   return {...d,total,level,synced:rows.length}
 };
 A.mergeClan6812=(p,id,incoming)=>{
   const d=clanFor(p);if(!d||id===p.accountId||!A.playerIdValid(id)||!Object.hasOwn(d.roster,id)||!incoming||typeof incoming!=='object')return false;
   if(!Number.isInteger(incoming.week)||incoming.week>currentWeek()||incoming.week<currentWeek()-1)return false;
   const r=d.c.members[id]??={xp:0,week:0,games:0,wins:0,kills:0};let changed=false;
   const xp=num(incoming.xp,10000000);if(xp>r.xp){r.xp=xp;changed=true}
   if(incoming.week===currentWeek()){
     if(r.week!==incoming.week){Object.assign(r,{week:incoming.week,games:0,wins:0,kills:0});changed=true;}
     const g=num(incoming.games,2000),w=Math.min(g,num(incoming.wins,2000)),kills=num(incoming.kills,50000);
     for(const [k,n] of Object.entries({games:g,wins:w,kills}))if(n>r[k]){r[k]=n;changed=true}
   }return changed;
 };
 A.claimClan6812=(p,t)=>{
   const d=A.clanSummary6812(p),m=clanMissions[t];if(!d||!Number.isInteger(t)||!m||d.total[m.key]<m.goal||d.self[m.key]<m.personal)return false;
   const key=currentWeek()+':'+t,claims=state(p).clanClaims;if(claims[key])return false;claims[key]=p.clanId;give(p,m);return true;
 };
 const tracks=[
   {mode:2,maps:[0,3,13]},{mode:3,maps:[1,4,14]},{mode:5,maps:[2,5,15]},{mode:18,maps:[6,7,16]},{mode:19,maps:[0,8,17]},{mode:13,maps:[2,4,18]}
 ];
 A.weekCircuit6812=(now=Date.now())=>{const id=currentWeek(now),t=tracks[((id%tracks.length)+tracks.length)%tracks.length];return {id,mode:t.mode,maps:t.maps.filter(i=>A.maps[i]),end:((id+1)*7-3)*86400000+10800000}};
 // Circuito semanal encerrado. Consulte o histórico sem criar entradas novas.
 A.circuitProgress6812=(p,id=currentWeek())=>p.progression6812?.circuit?.[id]||{games:0,wins:0,maps:[],claimed:false};
 A.claimCircuit6812=()=>false;
 const seen=new WeakMap(),baseFinish=A.finish;
 A.finish=(p,s,v)=>{
   if(noRewards(s))return {xp:0,coins:0,trophies:0};
   const loot=baseFinish(p,s,v);
   if(!eligible(s,v))return loot;
   let receipts=seen.get(s);if(!receipts){receipts=new WeakSet;seen.set(s,receipts)}if(receipts.has(p))return loot;receipts.add(p);
   const d=state(p);tally(d.stats,s,v,p.season.period);
   const won=s.winner===v.team;
   // Novo progresso só em partidas válidas; preserva os acumuladores e resgates antigos.
   for(const scope of ['day','week','season']){
     const o=p[scope];if(!o)continue;
     o.journeyHeroes??=[];o.journeyModes??=[];o.journeyMaps??=[];
     for(const [key,value] of [['journeyHeroes',v.hero],['journeyModes',s.mode],['journeyMaps',s.map]])if(Number.isInteger(value)&&!o[key].includes(value))o[key].push(value);
     o.journeyHeroCount=o.journeyHeroes.length;o.journeyModeCount=o.journeyModes.length;o.journeyMapCount=o.journeyMaps.length;
     o.journeyObjective=num(o.journeyObjective)+num(v.objective611,2000);o.journeyDraw=num(o.journeyDraw)+(s.winner===-1?1:0);
   }
   const c=clanFor(p);
   if(c){c.self.xp=num(c.self.xp)+(won?65:35)+Math.min(20,num(v.kills))*3;c.self.games++;c.self.wins+=+won;c.self.kills+=num(v.kills,500);if(typeof notifyMember57==='function'&&typeof profile!=='undefined'&&p===profile)syncProgressClan();}
   return loot;
 };
 const baseTasks=A.tasks;
 A.tasks=(hero,day=A.day())=>{
   const base=baseTasks(hero,day).map(t=>{const match=/^mode(\d+)$/.exec(t.key);if(!match||playlistModes.includes(+match[1]))return t;const n=playlistModes[((day%playlistModes.length)+playlistModes.length)%playlistModes.length];return {...t,key:'mode'+n,name:'Jogue '+A.mode(n).name};}),daily=[
     ['Experimente 2 Xunks diferentes','journeyHeroCount',2,180],['Visite 2 arenas diferentes','journeyMapCount',2,180],['Jogue 2 modos diferentes','journeyModeCount',2,180],['Contribua com 3 ações de objetivo','journeyObjective',3,200],
     ['Termine uma partida sem cair (vitória)','flawless',1,200],['Recupere 2.000 PV','heals',2000,190]
   ],weekly=[
     ['Use 5 Xunks diferentes','journeyHeroCount',5,450],['Jogue 5 modos diferentes','journeyModeCount',5,450],['Visite 6 arenas diferentes','journeyMapCount',6,420],['Faça 15 ações de objetivo','journeyObjective',15,500],
     ['Vença 3 partidas sem cair','flawless',3,400],['Recupere 12.000 PV','heals',12000,480]
   ];
   const make=([name,key,goal,coins],scope)=>({type:scope==='day'?'Diária • Jornada':'Semanal • Jornada',name,key,goal,coins,scope,id:'journey6812-'+scope+'-'+key+'-'+goal});
   const at=(list,n)=>list[((n%list.length)+list.length)%list.length];
   return [...base,make(at(daily,day),'day'),make(at(daily,day+3),'day'),make(at(weekly,week(day)),'week'),make(at(weekly,week(day)+2),'week'),make(at(weekly,week(day)+4),'week')];
 };
 // UI/peer hooks are loaded only in the game browser; pure functions above run in tests.
 if(typeof window==='undefined'||typeof pages==='undefined')return;
 if(A.migrateMaster702(profile))A.save('profile',profile);
 function syncProgressClan(request=false,target=null){
   const d=clanFor(profile);if(!d)return;
   const ids=target?[target]:Object.keys(d.roster).filter(id=>id!==profile.accountId);
   for(const id of ids)if(A.playerIdValid(id)&&Object.hasOwn(d.roster,id))notifyMember57(id,{kind:request?'journeyClanAsk':'journeyClan',progress:{...d.self}});
 }
 const priorPacket=clanPacket57;
 clanPacket57=function(d){
   if(!['journeyClan','journeyClanAsk'].includes(d.kind))return priorPacket(d);
   if(!profile.clan||d.clanId!==profile.clanId||!Object.hasOwn(clanFor(profile)?.roster||{},d.from))return false;
   if(A.mergeClan6812(profile,d.from,d.progress)){A.save('profile',profile);if(page==='clanJourney6812')clanPage()}
   if(d.kind==='journeyClanAsk')syncProgressClan(false,d.from);return true;
 };
 const priorRecord=recordMatch,seenPeer=new WeakSet();
 recordMatch=function(s,g){
   if(!seenPeer.has(g)){seenPeer.add(g);const d=state(profile),season=profile.season.period;
     for(const m of s.members||[]){const v=g.players[m.id];if(m.accountId===profile.accountId||!A.playerIdValid(m.accountId)||!eligible(g,v))continue;
       const peer=d.peers[m.accountId]??={name:'',last:0,stats:stats()};peer.name=cleanName(m.name);peer.last=Date.now();tally(peer.stats,g,v,season);
     }
     for(const [id] of Object.entries(d.peers).sort((a,b)=>b[1].last-a[1].last).slice(100))delete d.peers[id];
   }return priorRecord(s,g);
 };
 const card=(label,n,goal,award,action,enabled,claimed)=>'<article class="journeyCard6812"><small>'+esc(label)+'</small><h3>'+num(n).toLocaleString('pt-BR')+' / '+goal+'</h3>'+progress(Math.min(n,goal),goal)+'<footer><b>'+esc(rewardName(award))+'</b>'+button(action,claimed?'✓ Recebido':enabled?'Resgatar':'Em curso','btn hot',claimed||!enabled)+'</footer></article>';
 const section=(title,sub,html)=>'<section class="journey6812"><header><small>JORNADA • AIRA</small><h2>'+esc(title)+'</h2><p>'+esc(sub)+'</p></header>'+html+'</section>';
 const nav='<div class="journeyNav6812">'+[['journeyRank6812','Rankings'],['journeyClan6812','Nível do clã']].map(([k,n])=>button(k,n,'btn')).join('')+'</div>';
 function save(){A.save('profile',profile);home()}
 let rankKind='hero',rankValue=String(profile.hero),rankNet=false,rankRequest=0;
 function masterPage(){
   const masterId=profile.hero;
   const h=A.heroes[masterId],m=num(profile.training?.[masterId]?.mastery),claims=state(profile).masterClaims[masterId]||[];
   const final=A.masterFinal702(profile,masterId),max=levels.at(-1).goal,format=n=>n.toLocaleString('pt-BR');
   const oldTrack=document.querySelector('.masterTrack703'),oldScroll=oldTrack?.scrollLeft??0;
   const ranks=['Bronze','Prata','Ouro','Diamante','Mítico','Lenda'];
   const colors=['#eea16c','#b5d5f5','#ffd269','#62e7ff','#d498ff','#ffac48'];
   const next=levels.findIndex(r=>m<r.goal),stage=next<0?levels.length:next;
   const eligible=i=>m>=levels[i].goal,received=i=>claims.includes(i)&&(!levels[i].final||final);
   const rewards=(r,i)=>{
     const row=(symbol,value,label)=>'<span class="masterLoot703">'+icon(symbol)+'<b>'+format(value)+'</b><small>'+label+'</small></span>';
     const oldFinal=r.final&&claims.includes(i);
     return (oldFinal?'':[
       r.coins&&row('coin',r.coins,'Ouro'),r.gems&&row('gem',r.gems,'Vandais'),
       r.chests&&row('chest',r.chests,'Baú RVM'),r.xp&&row('star',r.xp,'XP')].filter(Boolean).join(''))+
       (r.final?'<span class="masterLoot703 masterExclusive703">'+icon(A.masterAvatar702(h.id))+'<b>Avatar</b><small>+ título</small></span>':'');
   };
   const medal=(i)=>'<span class="masterMedalArt703"><svg viewBox="0 0 64 64" aria-hidden="true"><path class="masterShield703" d="M32 3 55 15 55 43 32 61 9 43 9 15Z"/><path fill="none" stroke="currentColor" stroke-width="2.2" opacity=".8" d="M32 9 49 19 49 40 32 53 15 40 15 19Z"/><path fill="currentColor" d="'+(i===5?'M16 21 24 29 32 15 40 29 48 21 44 43H20Z':'M32 14 37 24 48 26 40 34 42 46 32 40 22 46 24 34 16 26 27 24Z')+'"/><text x="32" y="56" text-anchor="middle" fill="currentColor" font-size="7" font-weight="900">'+['I','II','III','IV','V','VI'][i]+'</text></svg></span>';
   const cards=levels.map((r,i)=>{
     const got=received(i),ready=eligible(i),start=levels[i-1]?.goal||0,pct=Math.max(0,Math.min(100,100*(m-start)/(r.goal-start)));
     const stateLabel=got?'RECEBIDO':ready?'DISPONÍVEL':i===next?'EM PROGRESSO':'BLOQUEADO';
     return '<article class="masterTier703 '+(got?'got703':ready?'ready703':i===next?'next703':'locked703')+(r.final?' final703':'')+'" style="--tier:'+colors[i]+';--tier-progress:'+pct.toFixed(1)+'%"><div class="masterTrackNode703">'+medal(i)+'<span>'+ranks[i]+'</span></div><div class="masterRewardCard703"><small class="masterState703">'+stateLabel+'</small><h3>'+format(r.goal)+' <small>PTS</small></h3><div class="masterMini703"><i></i></div><div class="masterLootGrid703">'+rewards(r,i)+'</div>'+button('journeyMasterClaim6812:'+i,got?'✓ Recebido':ready?'Resgatar':'🔒 Bloqueado','masterClaim703 '+(ready&&!got?'masterReadyBtn703':''),got||!ready)+'</div></article>';
   }).join('');
   const heroArt=xunkPortrait(h.id,profile.skins[h.id]||0,A.evolved?.(profile,h.id));
   const banner='<header class="masterBanner703" style="--hero-tone:'+h.color+'"><div class="masterHero703">'+heroArt+'</div><div class="masterInfo703"><span class="masterEyebrow703">PROGRESSÃO INDIVIDUAL • CAMINHO DA LENDA</span><h2>'+esc(h.name)+'</h2>'+'<div class="masterOverall703"><div><b>'+format(m)+' <small>PONTOS</small></b><span>'+format(max)+' · META FINAL</span></div><div class="masterOverallBar703"><i style="width:'+Math.min(100,m/max*100).toFixed(1)+'%"></i></div><p>'+(next<0?'Todos os patamares alcançados.':format(Math.max(0,levels[next].goal-m))+' pontos até '+ranks[next])+' • '+levels.filter((_,i)=>received(i)).length+'/6 recompensas recebidas</p></div></div><div class="masterRankBadge703" style="--tier:'+colors[Math.max(0,stage-1)]+'">'+medal(Math.max(0,stage-1))+'<small>'+(stage?ranks[stage-1]:'ASPIRANTE')+'</small><b>'+stage+' / 6</b></div></header>';
   const finalPrize='<footer class="masterPrize703"><div class="masterPrizeIcon703">'+icon(A.masterAvatar702(h.id))+'</div><div><small>PRÊMIO EXCLUSIVO • '+format(max)+' PONTOS</small><h3>'+esc(A.titles[h.id]||h.name)+'</h3><p>Avatar de '+esc(h.name)+' + seu título de maestria.</p></div><div class="masterPrizeActions703">'+(final?button('equip:avatar:'+A.masterAvatar702(h.id),profile.avatar===A.masterAvatar702(h.id)?'✓ Avatar em uso':'Equipar avatar','btn',profile.avatar===A.masterAvatar702(h.id))+button('title:'+h.id,profile.title===h.id?'✓ Título em uso':'Equipar título','btn hot',profile.title===h.id):'<span>🔒 Complete o último patamar e resgate.</span>')+'</div></footer>';
   const classProgress=A.masterClass704(profile,h.id);
   const classCards=classLevels704.map(c=>{
     const reached=classProgress.rank>=c.rank,current=classProgress.rank===c.rank,next=classProgress.next?.rank===c.rank;
     return '<li class="masterClassStep704 '+(reached?'achieved704':next?'next704':'locked704')+(current?' current704':'')+'"'+(current?' aria-current="step"':'')+'><b>'+c.rank+'</b><span>'+format(c.trophies)+' trof.</span><small>'+format(c.points)+' pts</small></li>';
   }).join('');
   const classTrack='<section class="masterClass704" aria-label="Classes e troféus de maestria do Xunk"><header><div class="masterClassMedal704">'+icon('trophy')+'</div><div class="masterClassHead704"><small>CLASSES DO XUNK • '+esc(h.name)+'</small><h3>'+(classProgress.rank?'Classe '+classProgress.rank+' / 10':'Aspirante • Classe 1 a seguir')+'</h3><span>'+(classProgress.next?format(classProgress.remaining)+' pts até a Classe '+classProgress.next.rank:'Classe máxima alcançada!')+'</span></div><div class="masterClassTrophies704"><small>TROFÉUS DE MAESTRIA</small><strong>'+format(classProgress.trophies)+'</strong><span>Meta de classe 10: 1.000</span></div></header><ol class="masterClassSteps704" aria-label="Metas das dez classes">'+classCards+'</ol><p>650 pontos de maestria = 100 troféus de classe. São o mesmo progresso individual, não outro requisito nem o saldo geral de troféus.</p></section>';
   panel('journeyMaster6812','Maestria dos Xunks','<section class="masteryPanel703">'+banner+classTrack+'<div class="masterTrackHeader703"><h3>Trilha de recompensas</h3><span>Progresso permanente • 6 patamares</span></div><div class="masterTrack703" role="region" aria-label="Trilha da maestria" tabindex="0">'+cards+'</div>'+finalPrize+'</section>');
   const track=document.querySelector('.masterTrack703');if(track)track.scrollLeft=oldScroll;
 }
 function clanPage(){
   const d=A.clanSummary6812(profile),fmt=n=>Math.max(0,Math.floor(Number(n)||0)).toLocaleString('pt-BR');
   if(!d)return panel('clanJourney6812','Nível do clã','<section class="clanJourney703"><div class="clanEmptyJourney703"><span>'+icon('crown')+'</span><small>JORNADA COLETIVA</small><h2>Uma bandeira para conquistar.</h2><p>Crie ou entre em um clã para somar XP com os membros e resgatar recompensas semanais.</p>'+button('club','Abrir Comunidade','btn hot')+button('journeyRank6812','Rankings','btn')+'</div></section>');
   const claims=state(profile).clanClaims,xp=d.total.xp%1000,nextXP=1000-xp;
   const stat=(sym,label,value,caption)=>'<article class="clanProgressStat703">'+icon(sym)+'<div><small>'+label+'</small><strong>'+fmt(value)+'</strong><span>'+caption+'</span></div></article>';
   const header='<header class="clanProgressBanner703"><div class="clanLevelBadge703">'+icon('crown')+'<small>NÍVEL</small><strong>'+fmt(d.level)+'</strong></div><div class="clanProgressInfo703"><span class="clanEyebrow703">JORNADA DO CLÃ • UMA SÓ BANDEIRA</span><h2>'+esc(profile.clan)+'</h2><b>'+fmt(d.total.xp)+' XP coletivo</b><div class="clanXP703"><i style="width:'+Math.min(100,xp/10).toFixed(1)+'%"></i></div><small>'+fmt(xp)+' / 1.000 XP no nível • '+fmt(nextXP)+' para o próximo nível</small></div><div class="clanSync703"><small>CONTRIBUIÇÕES CONHECIDAS</small><strong>'+fmt(d.synced)+'</strong><span>'+fmt(d.self.xp)+' XP próprio</span>'+button('journeyClanSync6812','Sincronizar membros','btn hot')+'</div></header>';
   const stats='<div class="clanProgressStats703">'+stat('flag','PARTIDAS',d.total.games,'nesta semana')+stat('trophy','VITÓRIAS',d.total.wins,'nesta semana')+stat('swords','ABATES',d.total.kills,'nesta semana')+'</div>';
   const missions=clanMissions.map((m,i)=>{
     const n=d.total[m.key],personal=d.self[m.key],done=!!claims[currentWeek()+':'+i],ready=n>=m.goal&&personal>=m.personal;
     const p=(v,t)=>Math.min(100,v/t*100).toFixed(1)+'%';
     const prize='<div class="clanMissionLoot703">'+[
       m.coins&&icon('coin')+'<b>'+fmt(m.coins)+' ouro</b>',
       m.chests&&icon('chest')+'<b>'+fmt(m.chests)+' Baú RVM</b>',
       m.xp&&icon('star')+'<b>'+fmt(m.xp)+' XP</b>'
     ].filter(Boolean).map(t=>'<span>'+t+'</span>').join('')+'</div>';
     return '<article class="clanMission703 '+(done?'claimed703':ready?'ready703':'')+'"><header><span>'+icon(['flag','trophy','swords'][i])+'</span><div><small>MISSÃO '+String(i+1).padStart(2,'0')+'</small><h4>'+esc(m.name)+'</h4></div><b>'+(done?'RECEBIDO':ready?'PRONTO':'EM CURSO')+'</b></header><div class="clanMissionMetric703"><div><small>META DO CLÃ</small><strong>'+fmt(n)+' / '+fmt(m.goal)+'</strong></div><div class="clanMissionBar703"><i style="width:'+p(n,m.goal)+'"></i></div></div><div class="clanMissionMetric703"><div><small>SUA CONTRIBUIÇÃO</small><strong>'+fmt(personal)+' / '+fmt(m.personal)+'</strong></div><div class="clanMissionBar703 self703"><i style="width:'+p(personal,m.personal)+'"></i></div></div>'+prize+button('journeyClanClaim6812:'+i,done?'✓ Recebido':ready?'Resgatar':'Em curso','btn '+(ready&&!done?'hot':''),done||!ready)+'</article>';
   }).join('');
   panel('clanJourney6812','Nível do clã','<section class="clanJourney703">'+header+stats+'<div class="clanMissionHeader703"><div><small>SEMANA ATUAL</small><h3>Missões coletivas</h3></div>'+button('journeyRank6812','Ver rankings','btn')+'</div><div class="clanMissionGrid703">'+missions+'</div><footer class="clanProgressNote703"><p>Reinício na segunda-feira às 0h de Brasília. Um resgate por conta e objetivo a cada semana, mesmo ao trocar de clã.</p><small>Contribuições de membros conectados e histórico sincronizado P2P. Não é uma classificação global verificada.</small></footer></section>');
 }
 function observedRows(kind,value){
   const d=state(profile),rows=[];
   const take=(id,name,st)=>{const r=st[kind]?.[value];if(r?.played)rows.push({pid:id,nickname:name,...r})};
   take(profile.accountId,profile.name,d.stats);for(const [id,p] of Object.entries(d.peers))take(id,p.name,p.stats);
   return rows.sort((a,b)=>b.points-a.points||b.wins-a.wins||b.kills-a.kills||a.pid.localeCompare(b.pid)).map((r,i)=>({...r,position_no:i+1}));
 }
 function rowHTML(rows){return rows.map((r,i)=>'<article class="journeyRankRow6812"><b>#'+num(r.position_no||i+1)+'</b><div><strong>'+esc(r.nickname)+(r.pid===profile.accountId?' • Você':'')+'</strong><small>'+num(r.wins)+' vit. • '+num(r.played)+' partidas • '+num(r.kills)+' abates</small></div><b>'+num(r.points).toLocaleString('pt-BR')+' pts</b></article>').join('')||'<p>Sem partidas registradas nesta categoria desde a atualização.</p>'}
 async function rankPage(){
   const token=++rankRequest,options=rankKind==='hero'?A.collectionHeroes(profile).map(h=>[String(h.id),h.name]):rankKind==='mode'?playlistModes.filter(i=>A.modes[i]).map(i=>[String(i),A.mode(i).name]):[[String(profile.season.period),'Temporada '+profile.season.period],...Object.keys(state(profile).stats.season).filter(k=>k!==String(profile.season.period)).map(k=>[k,'Temporada '+k])];
   if(!options.some(([v])=>v===rankValue))rankValue=options[0][0];const local=observedRows(rankKind,rankValue);
   const controls='<div class="journeyNav6812">'+['hero','mode','season'].map((k,i)=>button('journeyRankKind6812:'+k,['Por Xunk','Por modo','Por temporada'][i],active(rankKind===k,'btn'))).join('')+'<select id="journeyRankValue6812">'+options.map(([v,n])=>'<option value="'+esc(v)+'"'+(v===rankValue?' selected':'')+'>'+esc(n)+'</option>').join('')+'</select>'+button('journeyRankNet6812',rankNet?'Ver histórico observado':'Consultar ranking online','btn',!!window.localAira||!window.airaDB)+'</div>';
   panel('journeyRank6812','Rankings',section('Classificação por pontos','10 pontos por vitória, 3 por empate e 1 por abate. Contagem nova a partir desta atualização; histórico antigo de troféus permanece.',nav+controls+'<small id="journeyRankScope6812">Histórico observado neste perfil: você e participantes P2P registrados. Não é o ranking global.</small><div class="journeyRankList6812" id="journeyRankRows6812">'+rowHTML(local)+'</div>'+button('players57','Ranking de troféus existente','btn')));
   el('journeyRankValue6812').onchange=e=>{rankValue=e.target.value;rankPage()};
   if(rankNet&&!window.localAira&&window.airaDB){
     el('journeyRankScope6812').textContent='Consultando classificação online…';
     try{const r=await Promise.race([window.airaDB.rpc('aira_progress_rank_v1',{rank_kind:rankKind,filter_id:+rankValue}),new Promise(resolve=>setTimeout(()=>resolve({error:true}),6000))]);if(token!==rankRequest||page!=='journeyRank6812')return;
       if(r.error||!Array.isArray(r.data))throw Error('Não disponível');
       el('journeyRankScope6812').textContent='Ranking online • registros de perfil enviados ao AIRA, não validação competitiva de servidor.';
       el('journeyRankRows6812').innerHTML=rowHTML(r.data.slice(0,50));
     }catch{if(token===rankRequest&&page==='journeyRank6812')el('journeyRankScope6812').textContent='Ranking online indisponível. Histórico observado neste perfil; instale a migração opcional do jogo.'}
   }
 }
 pages.journeyMaster6812=masterPage;pages.journeyRank6812=rankPage;pages.journeyClan6812=clanPage;
 function appendNav(selector,buttons=nav){const node=document.querySelector(selector);if(node&&!node.querySelector('.journeyNav6812'))node.insertAdjacentHTML('afterbegin',buttons)}
 const origCenter=center;center=function(...a){const r=origCenter(...a);appendNav('#modal .content');return r};pages.center=center;
 const origAccount=account;account=function(...a){const r=origAccount(...a);appendNav('#modal .page58');return r};pages.profile=account;
 missions=function(){
   const p=A.roll(profile),tasks=A.tasks(p.hero,p.day.period),f=filters58.missions,done=t=>p[t.scope].claims.includes(t.id);
   const ready=tasks.filter(ready58),daily=tasks.filter(t=>t.scope==='day'),weekly=tasks.filter(t=>t.scope==='week');
   const metric=t=>Math.min(t.goal,num(p[t.scope][t.key]));
   const count=arr=>arr.filter(t=>done(t)||ready58(t)).length;
   const shown=tasks.filter(t=>!f||[false,t.scope==='day',t.scope==='week',!['day','week'].includes(t.scope),ready58(t)][f]).sort((a,b)=>Number(ready58(b))-Number(ready58(a))||Number(done(a))-Number(done(b)));
   const cards=shown.map(t=>{const n=metric(t),ok=ready58(t),claimed=done(t),badge=claimed?'RECEBIDO':ok?'PRONTO PARA RESGATE':'EM CURSO';return '<article class="journeyQuest6812 '+(claimed?'claimed':ok?'ready':'')+'"><div class="journeyQuestTop6812"><span>'+esc(t.type)+'</span><b>'+badge+'</b></div><h3>'+esc(t.name)+'</h3><div class="journeyQuestProgress6812"><b>'+n.toLocaleString('pt-BR')+' / '+t.goal.toLocaleString('pt-BR')+'</b><span>'+Math.floor(100*n/t.goal)+'%</span></div>'+progress(n,t.goal)+'<footer><div>'+icon('coin')+' <b>'+t.coins+'</b> ouro <span>• 50 XP</span></div>'+button('claim:'+t.id,claimed?'✓ Recebido':ok?'Resgatar':'Em curso','btn hot',!ok)+'</footer></article>'}).join('');
   panel('missions','Missões',section('Centro de desafios','Diárias renovam à 0h. Semanais renovam na segunda-feira, horário de Brasília.',nav+'<div class="journeySummary6812"><div><small>DIÁRIAS</small><h2>'+count(daily)+' / '+daily.length+'</h2>'+progress(count(daily),daily.length)+'</div><div><small>SEMANAIS</small><h2>'+count(weekly)+' / '+weekly.length+'</h2>'+progress(count(weekly),weekly.length)+'</div><div><small>RECOMPENSAS PRONTAS</small><h2>'+ready.length+'</h2>'+button('claimAll58','Resgatar tudo','btn hot',!ready.length)+'</div></div>'+tabs58('missions',['Todas','Diárias','Semanais','Outras','Prontas'])+'<div class="journeyGrid6812">'+(cards||'<p>Sem desafios nesta aba.</p>')+'</div>'));
 };pages.missions=missions;
 const origClub=club;club=function(...a){const r=origClub(...a);appendNav('#modal .clanView57','<div class="journeyNav6812">'+button('journeyClan6812','Níveis e missões do clã','btn hot')+button('journeyRank6812','Rankings','btn')+'</div>');return r};pages.club=club;
 const origTraining=training;training=function(...a){const r=origTraining(...a);const node=document.querySelector('#modal .master57');node?.insertAdjacentHTML('beforeend',button('journeyMasterFor6812','Maestria do Xunk selecionado no lobby','btn'));return r};
 // The shortcut creates a normal room; after connection, show the existing
 // Friends page, so the user can choose the recipient explicitly.
 const origWaiting=waiting;waiting=function(s){
   const r=origWaiting(s);
   if(s===room&&s.host&&s.party&&s.entered&&!s.live&&s.inviteFromLobby702){
     delete s.inviteFromLobby702;
     socialStart25();friendsMenu();
     if(friendTab57!=='people'){friendTab57='people';friendsMenu()}
   }
   return r;
 };
 const origClick=click;click=async function(cmd){
   const [key,v]=cmd.split(':');
   if(key==='inviteLobby702'){
     if(room||activeGame||queueRun||soloRankSpin)return toast('Aguarde a sala ou a partida atual.');
     topoMode=false;openRoom(true,makeCode());if(room?.host)room.inviteFromLobby702=true;return;
   }
   if(key==='journeyMasterFor6812')return masterPage();
   if(key==='journeyMasterClaim6812'){if(A.claimMaster6812(profile,profile.hero,+v)){save();toast('Recompensa de maestria recebida!')}return masterPage()}
   if(key==='journeyClanClaim6812'){if(A.claimClan6812(profile,+v)){save();toast('Recompensa do clã recebida!')}return clanPage()}
   if(key==='journeyClanSync6812'){syncProgressClan(true);toast('Solicitação enviada aos membros online.');return clanPage()}
   if(['journeyWeek6812','journeyWeekPlay6812','journeyWeekClaim6812'].includes(key))return toast('O Circuito semanal foi encerrado.');
   if(key==='journeyRankKind6812'&&['hero','mode','season'].includes(v)){rankKind=v;rankValue=rankKind==='hero'?String(profile.hero):rankKind==='season'?String(profile.season.period):String(mode);return rankPage()}
   if(key==='journeyRankNet6812'){rankNet=!rankNet;return rankPage()}
   return origClick(cmd)
 };
})();
