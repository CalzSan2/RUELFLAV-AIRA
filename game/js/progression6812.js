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
 const levels=[{goal:150,coins:150},{goal:300,coins:300},{goal:700,chests:1},{goal:1200,coins:650},{goal:2200,gems:30},{goal:4000,chests:2}];
 A.masterLevels6812=levels;
 function give(p,r){for(const [field,value] of [['coins',r.coins],['gems',r.gems],['ruinChests',r.chests],['xp',r.xp],['passXP',r.xp]])if(value)p[field]=(Number(p[field])||0)+value;}
 function rewardName(r){return [r.coins&&r.coins+' ouro',r.gems&&r.gems+' Vandais',r.chests&&r.chests+' Baú(s) RVM',r.xp&&r.xp+' XP'].filter(Boolean).join(' + ')}
 A.claimMaster6812=(p,id,t)=>{
   if(!validHero(id)||!p.items.includes('hero:'+id)||!Number.isInteger(t)||!levels[t]||num(p.training?.[id]?.mastery)<levels[t].goal)return false;
   const d=state(p).masterClaims[id]??=[];if(d.includes(t))return false;d.push(t);give(p,levels[t]);return true;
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
 const circuitState=(p,id=currentWeek())=>{const d=state(p).circuit;if(!d[id])d[id]={games:0,wins:0,maps:[],claimed:false};return d[id]};
 A.circuitProgress6812=circuitState;
 A.claimCircuit6812=p=>{const d=circuitState(p);if(d.claimed||d.games<3||d.maps.length<2)return false;d.claimed=true;give(p,{coins:350,xp:250,chests:1});return true};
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
   const e=A.weekCircuit6812();if(s.mode===e.mode&&e.maps.includes(s.map)){
     const r=circuitState(p,e.id);r.games++;r.wins+=+won;if(!r.maps.includes(s.map))r.maps.push(s.map);
   }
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
 const nav='<div class="journeyNav6812">'+[['journeyMaster6812','Maestria'],['journeyRank6812','Rankings'],['journeyWeek6812','Circuito semanal'],['journeyClan6812','Nível do clã']].map(([k,n])=>button(k,n,'btn')).join('')+'</div>';
 function save(){A.save('profile',profile);home()}
 let masterId=profile.hero,rankKind='hero',rankValue=String(profile.hero),rankNet=false,rankRequest=0;
 function masterPage(){
   if(!A.collectionHeroes(profile).some(h=>h.id===masterId))masterId=profile.hero;
   const h=A.heroes[masterId],m=num(profile.training?.[masterId]?.mastery),claims=state(profile).masterClaims[masterId]||[];
   panel('journeyMaster6812','Maestria dos Xunks',section(h.name,'Maestria individual • títulos existentes continuam aos 300 pontos. Recompensas são cosméticas ou recursos, sem alterar poderes.',nav+'<div class="journeyHero6812">'+xunkPortrait(h.id,profile.skins[h.id]||0)+'<div><label for="journeyHero6812">Escolha seu Xunk</label><select id="journeyHero6812">'+A.collectionHeroes(profile).map(x=>'<option value="'+x.id+'"'+(x.id===h.id?' selected':'')+'>'+esc(x.name)+'</option>').join('')+'</select><h3>'+m.toLocaleString('pt-BR')+' pontos de maestria</h3></div></div><div class="journeyGrid6812">'+levels.map((r,i)=>card(['Bronze','Prata','Ouro','Diamante','Mítico','Lenda'][i],m,r.goal,r,'journeyMasterClaim6812:'+i,m>=r.goal,claims.includes(i))).join('')+'</div>'));
   el('journeyHero6812').onchange=e=>{masterId=+e.target.value;masterPage()};
 }
 function clanPage(){
   const d=A.clanSummary6812(profile);if(!d)return panel('clanJourney6812','Nível do clã',section('Crie ou entre em um clã','O progresso coletivo é calculado a partir das contribuições recebidas dos membros atuais.',nav+button('club','Abrir Comunidade','btn hot')));
   const claims=state(profile).clanClaims;
   panel('clanJourney6812','Nível do clã',section(profile.clan,'Contribuições compartilhadas P2P entre membros conectados. Não é uma classificação global verificada; sincronize quando seus colegas estiverem online.',nav+'<div class="journeyLevel6812"><div><small>NÍVEL DO CLÃ</small><h2>'+d.level+'</h2></div><div><b>'+d.total.xp.toLocaleString('pt-BR')+' XP coletivo</b>'+progress(d.total.xp%1000,1000)+'<small>'+d.synced+' contribuições locais/recebidas • '+d.self.xp+' XP próprio</small></div>'+button('journeyClanSync6812','Sincronizar membros','btn hot')+'</div><div class="journeyGrid6812">'+clanMissions.map((m,i)=>card(m.name+' • Sua meta: '+m.personal+' ('+d.self[m.key]+')',d.total[m.key],m.goal,m,'journeyClanClaim6812:'+i,d.total[m.key]>=m.goal&&d.self[m.key]>=m.personal,!!claims[currentWeek()+':'+i])).join('')+'</div><small>Missões reiniciam segunda-feira às 0h de Brasília. Um resgate por conta/objetivo a cada semana, mesmo ao trocar de clã.</small>'));
 }
 function weekPage(){
   const e=A.weekCircuit6812(),r=circuitState(profile,e.id);
   panel('journeyWeek6812','Circuito semanal',section('Circuito • '+A.mode(e.mode).name,'Evento independente. Partidas do modo e arenas da semana contam também em equipe; solo sorteia dentro da rota. Não interrompe os eventos exclusivos.',nav+'<div class="journeyLevel6812"><div><small>ROTA DA SEMANA</small><h3>'+A.mode(e.mode).name+'</h3></div><div>'+e.maps.map(i=>'<span class="journeyMap6812">'+esc(A.maps[i].name)+'</span>').join('')+'</div>'+button('journeyWeekPlay6812',room?.party?'Selecionar modo semanal (equipe)':'Jogar circuito (solo)','btn hot',!!room?.party&&!room.host)+'</div><div class="journeyGrid6812">'+card('Complete 3 partidas e visite 2 arenas • '+r.maps.length+'/2 arenas',r.games,3,{coins:350,xp:250,chests:1},'journeyWeekClaim6812',r.games>=3&&r.maps.length>=2,r.claimed)+'</div><small>Virada: '+new Date(e.end).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})+' (Brasília).</small>'));
 }
 function weekPlay(){
   if(room?.party&&!room.live&&!room.ecos){if(!room.host)return toast('Somente o líder escolhe o modo.');return click('mode:'+A.weekCircuit6812().mode)}
   if(room||activeGame||queueRun||soloRankSpin)return toast('Saia da sala ou partida antes de iniciar o circuito.');
   const e=A.weekCircuit6812(),r=circuitState(profile,e.id),remaining=e.maps.filter(i=>!r.maps.includes(i)),pool=remaining.length?remaining:e.maps,chosen=pool[Math.floor(Math.random()*pool.length)];
   if(!Number.isInteger(chosen))return toast('Arena indisponível.');
   online=false;ranked=false;topoMode=false;mode=e.mode;soloRankSpin=true;showRankSpin(null,mode,chosen,()=>{soloRankSpin=false;if(A.weekCircuit6812().id!==e.id)return weekPage();map=chosen;const g=A.configure(A.create(mode,map,[A.member(profile)]),{});g.weekCircuit6812=e.id;startGame(g,0)});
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
 pages.journeyMaster6812=masterPage;pages.journeyRank6812=rankPage;pages.journeyWeek6812=weekPage;pages.journeyClan6812=clanPage;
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
 const origModes=modes;modes=function(...a){const r=origModes(...a);if(!modeGroup||modeGroup==='Eventos'){const tile=document.querySelector('#modal .modes59 .filters54');tile?.insertAdjacentHTML('afterend','<div class="journeyNav6812">'+button('journeyWeek6812','Circuito semanal • '+A.mode(A.weekCircuit6812().mode).name,'btn hot')+'</div>')}return r};pages.modes=modes;
 const origTraining=training;training=function(...a){const r=origTraining(...a);const node=document.querySelector('#modal .master57');node?.insertAdjacentHTML('beforeend',button('journeyMasterFor6812:'+trainingId,'Ver patamares e recompensas','btn'));return r};
 const origClick=click;click=async function(cmd){
   const [key,v]=cmd.split(':');
   if(key==='journeyMasterFor6812'){masterId=+v;return masterPage()}
   if(key==='journeyMasterClaim6812'){if(A.claimMaster6812(profile,masterId,+v)){save();toast('Recompensa de maestria recebida!')}return masterPage()}
   if(key==='journeyClanClaim6812'){if(A.claimClan6812(profile,+v)){save();toast('Recompensa do clã recebida!')}return clanPage()}
   if(key==='journeyClanSync6812'){syncProgressClan(true);toast('Solicitação enviada aos membros online.');return clanPage()}
   if(key==='journeyWeekPlay6812')return weekPlay();
   if(key==='journeyWeekClaim6812'){if(A.claimCircuit6812(profile)){save();toast('Recompensa do circuito recebida!')}return weekPage()}
   if(key==='journeyRankKind6812'&&['hero','mode','season'].includes(v)){rankKind=v;rankValue=rankKind==='hero'?String(profile.hero):rankKind==='season'?String(profile.season.period):String(mode);return rankPage()}
   if(key==='journeyRankNet6812'){rankNet=!rankNet;return rankPage()}
   return origClick(cmd)
 };
})();
