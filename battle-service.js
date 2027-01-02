'use strict';
const {randomUUID}=require('node:crypto');
const {createEngine}=require('./battle-engine');
const codec=require('./game/js/net-snapshot');
const STEP=1/60,roomCode=/^AIRA-[A-Z0-9]{3}\.[A-Z0-9]{3}$/;
const roomPeer=code=>'ruelflav-p705r1-'+code.toLowerCase().replace('.','-');
const cleanName=n=>String(n||'').replace(/[^\p{L}\d _-]/gu,'').slice(0,16).trim()||'Jogador';
const flags=['jump','fire','special','superAuto','dodge','wake','gear','pass'];
const isOpen=ws=>ws?.readyState===1;

function member(A,m,verified=false,rankedOwned=[]){
 if(!Number.isInteger(m?.hero)||!A.heroes[m.hero])throw Error('Xunk inválido.');
 if(!A.playableHero(m.hero)||A.isSecretHero(m.hero)&&!verified||A.isRankHero901(m.hero)&&!rankedOwned.includes(m.hero))m={...m,hero:0,skin:0,level:1,evolved:false,gange:false,hasGear:false,talent:0,gadget:0};
 // Online already uses equalized character levels (see owner.js).
 return {footballSlot908:A.footballSlotValid908(m.footballSlot908)?m.footballSlot908:null,rankEntitlement901:A.isRankHero901(m.hero)&&rankedOwned.includes(m.hero),secretEntitlement:A.isSecretHero(m.hero)&&verified===true,accountId:A.playerIdValid(m.accountId)?m.accountId:'',clanId:A.clanIdValid(m.clanId)?m.clanId:'',clan:m.clan?cleanName(m.clan):'',entry:[1,2,3].includes(m.entry)?m.entry:0,level:1,talent:0,gadget:0,name:cleanName(m.name),hero:m.hero,evolved:m.evolved===true&&!!A.evoForms[m.hero],gange:m.gange===true,hasGear:m.hasGear===true,skin:A.looks(m.hero).some(l=>l.i===m.skin)?m.skin:0,emote:typeof m.emote==='string'&&Object.hasOwn(A.emotes,m.emote)?m.emote:'star',effect:Number.isInteger(m.effect)&&A.impacts[m.effect]?m.effect:0};
}
function readCup(c,A){
 if(!c)return null;
 if(c.tournament907){const r=A.tournament907.validRun(c.tournament907);if(!r||r.kind!=='team'||A.tournament907.derive(r).status!=='active')throw Error('Copa inválida.');return {name:'Copa AIRA',length:3,bracket:false,score:[0,0],winners:[],complete:false,tournament907:r};}
 if(![3,5].includes(c.length)||!Array.isArray(c.score)||c.score.length!==2||c.score.some(n=>!Number.isInteger(n)||n<0||n>3))throw Error('Torneio inválido.');
 const winners=c.winners||[];
 if(!Array.isArray(winners)||winners.length>2||winners.some(n=>!Number.isInteger(n)||n<0||n>3))throw Error('Eliminatórias inválidas.');
 if(c.complete)throw Error('Torneio encerrado.');
 return {name:cleanName(c.name),length:c.length,bracket:!!c.bracket,score:c.score.slice(),winners:winners.slice(),complete:false};
}
function prepareDuel(A,g,c){
 if(!c?.bracket)return;
 g.duel=c.winners.length===0?[0,1]:c.winners.length===1?[2,3]:c.winners.slice(0,2);
 for(const p of g.players){p.team=g.duel.indexOf(p.id);p.bench=p.team<0;if(p.bench){p.dead=99;p.hp=0;}else A.spawn(g,p);}
}
function createBattleService({peers,send,now=()=>performance.now(),wallNow=()=>Date.now(),maxMatches=2,log=console}){
 const matches=new Map(),rooms=new Map();
 function error(ws,message){send(ws,{kind:'battleError',message});}
 function publicMembers(m){return [...m.participants.values()].map(p=>({...p.member,id:p.slot,ready:true}));}
 function metadata(m,p){return {kind:'battleJoined',matchId:m.id,code:m.code,me:p.slot,watch:p.watch,mode:m.mode,map:m.map,rules:m.rules,cup:m.cup,topo:m.topo,ecos:m.ecos,arenaCode:m.arenaCode,members:publicMembers(m),round:m.round};}
 function fullPacket(m,frame=m.frame){
   return {kind:'battleState',matchId:m.id,round:m.round,type:'state',frame,game:codec.normalize(m.game),ack:m.acks};
 }
 function attach(m,p,ws){
   if(p.ws&&p.ws!==ws&&isOpen(p.ws))throw Error('Esta conta já está na partida.');
   if(ws.battleId&&ws.battleId!==m.id){
     const prior=matches.get(ws.battleId);if(prior&&!prior.ended)throw Error('Você já está em partida.');detach(ws);
   }
   p.ws=ws;p.peerId=ws.airaId;p.last=-1;p.input={};p.pulse={};p.lastAt=now();p.base=null;delete m.acks[p.slot];ws.battleId=m.id;
   if(!p.watch&&!m.game.players[p.slot].bench)m.game.players[p.slot].bot=false;
   m.emptySince=null;
   send(ws,metadata(m,p));
   // A fresh independent snapshot permits recovery during a match or between rounds.
   const packet=fullPacket(m,++m.frame);send(ws,packet);p.base=packet.frame;m.base=null;
 }
 function beginRound(m,prior=null){
   const A=m.engine.A,roster=[];
   if(prior){for(const player of prior.players)roster[player.id]=player;}
   else for(const p of m.participants.values())if(!p.watch)roster[p.slot]=p.member;
   const humanSlots=new Set([...m.participants.values()].filter(p=>!p.watch).map(p=>p.slot));
   const botSeats=prior?prior.players.filter(p=>!humanSlots.has(p.id)).map(p=>p.id):[];
   const g=A.configure(A.create(m.mode,m.map,roster,false,A.day(),m.bans,{botSeats,teamPractice:!!m.rules.teamPractice}),m.rules);
   if(prior)g.players.forEach((p,i)=>{p.bot=prior.players[i].bot;});
   for(const p of m.participants.values())if(!p.watch)g.players[p.slot].bot=!isOpen(p.ws);
   if(m.series)g.series={score:m.series.slice(),bans:m.bans.slice(),rankId901:m.id};
   if(m.mode===25)g.footballMatch804=m.id;
   if(m.cup?.tournament907&&!A.tournament907.tag(m.cup.tournament907,g))throw Error('Etapa da Copa inválida.');
   g.teamPractice=!!m.rules.teamPractice;g.code=m.code;g.topo=m.topo;if(m.ecos&&!A.ecosTag(g,m.ecos,wallNow()))throw Error('Evento encerrado.');g.countdown=5;prepareDuel(A,g,m.cup);
   m.game=g;m.round++;m.phase='countdown';m.until=now()+5000;m.prev=now();m.acc=0;m.lastSent=-Infinity;m.base=null;m.acks={};m.nextAt=0;
   for(const p of m.participants.values()){p.base=null;p.input={};p.pulse={};p.lastAt=now();}
 }
 function start(ws,msg){
   const code=msg.code;
   if(typeof code!=='string'||!roomCode.test(code)||ws.airaId!==roomPeer(code))throw Error('Somente o líder da sala pode iniciar.');
   const existing=rooms.get(code);
   if(existing&&!existing.ended)throw Error('A sala já está em partida.');
   if([...matches.values()].filter(m=>!m.ended).length>=maxMatches)throw Error('Servidor cheio. Tente novamente em instantes.');
   if(!Array.isArray(msg.roster)||msg.roster.length<2||msg.roster.length>32)throw Error('Equipe inválida.');
   const engine=createEngine(),A=engine.A,mode=msg.mode,map=msg.map;
   if(mode===16||msg.topo||!Number.isInteger(mode)||!A.activeMode(mode)||msg.party&&!A.teamMode(mode)||!Number.isInteger(map)||map<0||!A.maps[map]&&map!==9||(mode===16)!==(map===12))throw Error('Modo ou arena inválidos.');
   if((mode===25)!==(map===22)||!A.arenaAllowed920(mode,map))throw Error('Arena exclusiva de outro modo.');
   if(map===9)engine.installMap(msg.arenaCode);
   if(!A.maps[map])throw Error('Arena indisponível.');
   const rules={teamPractice:!!msg.rules?.teamPractice,ranked:!!msg.rules?.ranked,rapid:!!msg.rules?.rapid,power:false,noSuper:!!msg.rules?.noSuper};
   if(rules.ranked&&(!A.rankArenaAllowed920(mode,map)))throw Error('Arena ou modo fora da ranqueada.');
   const cup=readCup(msg.cup,A),ecos=msg.ecos||null;if(mode===25&&(rules.ranked||cup||ecos||rules.rapid||rules.noSuper))throw Error('Regras incompatíveis com Futebol Definitivo.');if(rules.teamPractice&&(!msg.party||rules.ranked||cup||ecos||[1,15,16].includes(mode)))throw Error('Treino de equipe inválido.');if(ecos&&(!A.ecosValid(ecos,mode,wallNow())||rules.ranked||rules.rapid||rules.power||rules.noSuper||cup||msg.topo||map===9))throw Error('Etapa do evento inválida ou encerrada.');
   if(!rules.ranked&&!cup&&!ecos&&!rules.teamPractice&&!(msg.flareReplay916===true&&A.open611(wallNow()))&&!A.rotationAllowed916(mode,wallNow(),120000))throw Error('Modo casual fora da rotação atual.');
   const capacity=A.capacity(mode),participants=new Map(),slots=new Set();
   const limit=cup?.tournament907?3:cup?.bracket?4:mode===17?5:mode===12?3:capacity;
   if(cup?.tournament907&&(mode!==2||rules.ranked||rules.rapid||rules.noSuper||rules.teamPractice||ecos))throw Error('Regras da Copa inválidas.');
   if(cup?.bracket&&mode!==3)throw Error('Modo de eliminatórias inválido.');
   for(const row of msg.roster){
     const socket=peers.get(row?.peer);
     if(!isOpen(socket)||!socket.userId||participants.has(socket.userId))throw Error('Um jogador saiu ou está em outra conta.');
     if(socket.battleId){const old=matches.get(socket.battleId);if(old&&!old.ended)throw Error('Um jogador já está em partida.');}
     const watch=!!row.watch,slot=row.slot;
     if(!Number.isInteger(slot)||slot<0||slots.has(slot)||(watch?slot<capacity||slot>=capacity+2:slot>=capacity)||(cup?.bracket&&!watch&&slot>=4)||(mode===17&&!watch&&slot>=5)||(mode===12&&!watch&&slot>=3))throw Error('Vaga inválida.');
     if(socket!==ws&&(socket.lobbyHost!==ws.airaId||!socket.lobbyMember||watch!==socket.lobbyWatch))throw Error('Jogador não pertence a esta sala.');
     const source=socket===ws?msg.member:socket.lobbyMember;
     const data=member(A,source,socket.secretEntitlement===true,socket.rankedOwned901||[]);
     if(data.hero===source.hero&&rules.teamPractice)data.evolved=A.trialForm701(rules,{...data,trial701:source.trial701});
     if(mode===25&&!watch&&row.footballSlot908!=null&&!A.footballSlotValid908(row.footballSlot908))throw Error('Posição inválida.');slots.add(slot);participants.set(socket.userId,{uid:socket.userId,peerId:socket.airaId,slot,watch,position908:mode===25&&A.footballSlotValid908(row.footballSlot908)?row.footballSlot908:null,member:data,ws:socket,last:-1,input:{},pulse:{},lastAt:now(),base:null});
   }
   const players=[...participants.values()].filter(p=>!p.watch);
   if(mode===25){const entries=players.map(p=>({id:p.slot,footballSlot908:p.position908??p.member.footballSlot908}));A.footballResolveMembers908(entries);for(const p of players)p.member.footballSlot908=entries.find(m=>m.id===p.slot).footballSlot908;}
   if(!participants.has(ws.userId)||participants.get(ws.userId).watch||players.length<(cup?.bracket?4:2)||players.length>limit)throw Error('Quantidade de jogadores inválida.');
   if(cup?.tournament907&&(players.some(p=>p.slot%2!==0)||JSON.stringify(players.map(p=>p.member.accountId).sort())!==JSON.stringify(cup.tournament907.members)))throw Error('Equipe da Copa inválida.');
   if(msg.party&&ecos&&(players.length>3||players.some(p=>p.slot%2!==0)))throw Error('Equipe ranqueada inválida.');
   if(!rules.ranked&&A.teamHeroConflicts(mode,players.map(p=>({...p.member,id:p.slot}))).length)throw Error('Xunk repetido no mesmo time.');
   const bans=rules.ranked?[...new Set(Array.isArray(msg.bans)?msg.bans:[])]:[];
   if(rules.ranked&&(bans.length!==6||msg.bans.length!==6||bans.some(id=>!A.banAllowed611(id))))throw Error('Banimentos inválidos.');
   const chosen=[];
   for(const p of players.slice().sort((a,b)=>a.slot-b.slot)){
    if(bans.includes(p.member.hero)||A.teamHeroTaken(mode,chosen,p.slot,p.member.hero))Object.assign(p.member,A.teamLoan(p.member,A.teamFallback(mode,[...chosen,...players.filter(q=>q.slot>p.slot).map(q=>({...q.member,id:q.slot}))],p.slot,bans)));
    chosen.push({...p.member,id:p.slot});
   }
   const m={id:randomUUID(),code,mode,map,rules,cup,ecos,topo:msg.topo===true,engine,arenaCode:map===9?msg.arenaCode:null,participants,bans,series:rules.ranked?[0,0]:null,round:0,frame:0,ended:false,emptySince:null,hostPeer:ws.airaId};
   beginRound(m);
   matches.set(m.id,m);rooms.set(code,m);
   for(const p of m.participants.values()){p.ws.battleId=m.id;send(p.ws,metadata(m,p));}
   broadcast(m,true);
   return m;
 }
 function broadcast(m,force=false){
   const time=now(),g=codec.normalize(m.game),frame=++m.frame;
   const key=force||!m.base||time-m.base.time>=1000||m.game.winner!==null||m.mode===25&&m.base.game.defFootball804?.replay?.id!==g.defFootball804?.replay?.id;
   if(key)m.base={frame,game:g,time};
   let full;const fullPacketText=()=>full??=JSON.stringify({kind:'battleState',matchId:m.id,round:m.round,type:'state',frame,game:g,ack:m.acks});
   const delta=key?null:JSON.stringify({kind:'battleState',matchId:m.id,round:m.round,...codec.delta(m.base,g,frame,m.acks)});
   for(const p of m.participants.values()){
     if(!isOpen(p.ws))continue;
     if(!force&&p.ws.bufferedAmount>32768)continue;
     const useDelta=delta&&p.base===m.base.frame;
     if(send(p.ws,useDelta?delta:fullPacketText())!==false&&!useDelta)p.base=frame;
   }
   m.lastSent=time;
 }
 function detach(ws){
   const m=matches.get(ws.battleId);delete ws.battleId;if(!m)return;
   const p=m.participants.get(ws.userId);if(!p||p.ws!==ws)return;
   p.ws=null;p.input={};p.pulse={};p.base=null;
   if(!p.watch&&!m.ended){m.engine.A.clearWeyTrail805?.(m.game,m.game.players[p.slot]);m.game.players[p.slot].bot=true;delete m.acks[p.slot];}
   if(![...m.participants.values()].some(p=>!p.watch&&isOpen(p.ws)))m.emptySince=now();
 }
 function lookup(ws,msg){
   const m=rooms.get(msg.code);
   if(!m||m.ended){send(ws,{kind:'battleMissing'});return;}
   const p=m.participants.get(ws.userId);
   if(msg.watchFriend904!==undefined){
     const friend=m.engine.A.playerIdValid(msg.watchFriend904)&&[...m.participants.values()].find(q=>!q.watch&&q.member.accountId===msg.watchFriend904&&isOpen(q.ws));
     if(!msg.watch||!friend||m.ecos||p&&!p.watch)throw Error('A partida do amigo não está disponível como espectador.');
   }
   if(p){attach(m,p,ws);return;}
   if(!msg.watch)throw Error('Partida em andamento. Entre como espectador.');
   const cap=m.engine.A.capacity(m.mode),slot=[cap,cap+1].find(i=>![...m.participants.values()].some(p=>p.slot===i&&isOpen(p.ws)));
   if(slot===undefined)throw Error('Vagas de espectador ocupadas.');
   for(const [uid,p] of m.participants)if(p.slot===slot&&!isOpen(p.ws))m.participants.delete(uid);
   const spectator={uid:ws.userId,slot,watch:true,member:member(m.engine.A,msg.member,ws.secretEntitlement===true,ws.rankedOwned901||[]),ws:null};
   m.participants.set(ws.userId,spectator);attach(m,spectator,ws);
 }
 function input(ws,msg){
   const m=matches.get(ws.battleId),p=m?.participants.get(ws.userId);
   if(!m||m.ended||m.id!==msg.matchId||msg.round!==m.round||p?.ws!==ws||p.watch||m.phase!=='running'||m.game.players[p.slot].bench)return;
   if(!Number.isSafeInteger(msg.seq)||msg.seq<0||msg.seq<=p.last)return;
   const u=m.engine.A.controls(msg.u);p.last=msg.seq;p.lastAt=now();p.input=u;
   for(const k of flags)if(u[k])p.pulse[k]=true;
 }
 function handle(ws,msg){
   if(!['battleStart','battleLookup','battleResume','battleInput','battleLeave'].includes(msg.kind))return false;
   if(msg.kind==='battleStart'){if(ws.lastStart!==undefined&&now()-ws.lastStart<1500)return true;ws.lastStart=now();}
   try{
     if(msg.kind==='battleStart')start(ws,msg);
     else if(msg.kind==='battleLookup')lookup(ws,msg);
     else if(msg.kind==='battleResume'){
       const m=matches.get(msg.matchId),p=m?.participants.get(ws.userId);
       if(!m||m.ended||!p)throw Error('A partida não está mais disponível.');
       attach(m,p,ws);
     }else if(msg.kind==='battleInput')input(ws,msg);
     else if(msg.kind==='battleLeave')detach(ws);
   }catch(e){log.warn?.('battle request rejected:',e.message);error(ws,e.message);}
   return true;
 }
 function finish(m,time){
   if(m.mode===25&&(!codec.footballState804(m.game)||m.game.footballMatch804!==m.id))throw Error('Resultado de futebol inválido.');
   broadcast(m,true);
   if(m.series){
     if(m.game.winner===0||m.game.winner===1)m.series[m.game.winner]++;
     if(Math.max(...m.series)<2){m.phase='between';m.until=time+6800;return;}
   }
   m.ended=true;m.phase='ended';m.expire=time+60000;
 }
 function tick(){
   const time=now();
   for(const m of matches.values()){
     try{
       if(m.ended){if(time>=m.expire){matches.delete(m.id);if(rooms.get(m.code)===m)rooms.delete(m.code);}continue;}
       if(m.emptySince!==null&&time-m.emptySince>30000){m.ended=true;m.expire=time;continue;}
       if(m.phase==='between'){if(time>=m.until){beginRound(m,m.game);broadcast(m,true);}continue;}
       if(m.phase==='countdown'){
         m.game.countdown=Math.max(0,(m.until-time)/1000);m.prev=time;
         if(time-m.lastSent>=100||!m.game.countdown)broadcast(m,!m.game.countdown);
         if(m.game.countdown>0)continue;
         m.phase='running';
       }
       m.acc+=Math.min(.15,(time-m.prev)/1000);m.prev=time;
       let steps=0;
       while(m.acc+1e-9>=STEP&&steps++<6&&m.game.winner===null){
         const inputs={};
         for(const p of m.participants.values()){
           if(p.watch||!isOpen(p.ws))continue;
           if(time-p.lastAt>550){p.input={};p.pulse={};}
           inputs[p.slot]={...p.input,...p.pulse};p.pulse={};
           if(p.last>=0)m.acks[p.slot]=p.last;
         }
         m.engine.A.step(m.game,inputs,STEP);m.acc-=STEP;
       }
       m.acc=Math.max(0,Math.min(m.acc,STEP*2));
       if(m.game.winner!==null){finish(m,time);continue;}
       const interval=m.mode===25?1000/15:m.engine.A.large(m.mode)?1000/18:1000/24;
       if(time-m.lastSent>=interval-8)broadcast(m);
     }catch(e){
       log.error?.('battle failed:',m.id,e.stack||e.message);
       for(const p of m.participants.values())if(isOpen(p.ws))error(p.ws,'A partida foi interrompida pelo servidor.');
       m.ended=true;m.expire=time+1000;
     }
   }
 }
 return {handle,detach,tick,matches,rooms,active:()=>[...matches.values()].filter(m=>!m.ended).length};
}
module.exports={createBattleService};
