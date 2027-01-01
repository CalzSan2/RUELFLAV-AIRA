'use strict';
// The lobby leader chooses the room settings; all online combat belongs to the server.
function requestDedicated(s,bans=[]){
 if(s!==room||s.dedicatedPending)return;
 if(!s.peer?.dedicated)return failRoom(s,'Atualize o servidor Render antes de jogar online.');
 const roster=s.members.map(m=>({slot:m.id,footballSlot908:s.mode===25?m.footballSlot908:null,watch:m.id>=A.capacity(s.mode),peer:m.key===0?s.peer.id:s.channels.get(m.key)?.peer}));
 if(roster.some(m=>!m.peer))return failRoom(s,'Um jogador saiu antes da partida.');
 s.dedicatedPending=true;s.spinning=true;
 if(!s.peer.direct({kind:'battleStart',code:s.code,mode:s.mode,map:s.map,arenaCode:A.maps[s.map]?.code,rules:s.rules,cup:s.cup,topo:!!s.topo,ecos:s.ecos,party:!!s.party,flareReplay916:!!s.flareReplay916,bans,roster,member:s.members.find(m=>m.key===0)}))
   return failRoom(s,'Sem conexão com o servidor dedicado.');
 panel('room','Servidor dedicado','<div class="matchHero"><div class="matchRadar"></div><h2>Preparando a arena…</h2><p>O Render vai simular a batalha para todos os jogadores.</p></div>',false);
 clearTimeout(s.timer);s.timer=setTimeout(()=>{if(s.dedicatedPending)failRoom(s,'O servidor não iniciou a partida. Tente novamente.')},18000);
}
function openLobbyUplink(s){
 if(s!==room||s.host||s.uplink||s.matchActive)return;
 s.uplink=s.peer.connect(peerKey(s.code),{reliable:true,serialization:'raw'});
 bindChannel(s,s.uplink);
}
function dedicatedDisconnected(s){
 if(s!==room||!s.matchActive)return;
 s.lobbyLost=true;
 topoBlocked=true;clearInput();topoOverlay('Conexão com o Render perdida.','Reconectar',topoReconnect);
 clearTimeout(s.reconnectTimer);
 s.reconnectTimer=setTimeout(()=>{if(s===room&&s.matchActive&&!s.peer.open)s.peer.reconnect()},1200);
}
function onDedicatedPacket(s,d){
 if(s!==room)return;
 if(d.kind==='battleMissing'){if(s.friendWatch904)return failRoom(s,'A partida do amigo não está mais disponível.');if(!s.host&&!s.matchActive)openLobbyUplink(s);return;}
 if(d.kind==='battleError'){
   topoClear();return failRoom(s,String(d.message||'Erro no servidor dedicado.').slice(0,180));
 }
 if(d.kind==='battleJoined'){
   const fresh=s.matchId!==d.matchId;
   if(!A.ecosSame(s.ecos,d.ecos)||s.ecos&&(!A.ecosValid(s.ecos,d.mode)||!A.ecosSame(s.ecos,A.ecosDesc(profile,Date.now(),s.ecos.id)))||typeof d.matchId!=='string'||!A.activeMode(d.mode)||!Number.isInteger(d.me))return failRoom(s,'Resposta de sala inválida.');
   if(d.map===9)try{installMap(d.arenaCode)}catch{return failRoom(s,'Arena personalizada inválida.')}
   if(d.mode===25&&(d.map!==22||d.me<0||d.me>23))return failRoom(s,'Sala de futebol inválida.');
   if(s.friendWatch904&&(!d.watch||d.me<A.capacity(d.mode)))return failRoom(s,'A partida não está disponível como espectador.');
   if(!A.maps[d.map])return failRoom(s,'Arena indisponível.');
   if(s.privateTrial)interruptPrivateTrial651(s);
   clearTimeout(s.timer);clearTimeout(s.reconnectTimer);
   if(fresh){
     s.netRxFrame=0;s.netRxBase=null;s.finishedRound=0;s.dedicatedRound=0;s.netInputSeq=0;
     s.departed=new Set();
     s.cup=readCup(d.cup);
   }
   // Retain lobby keys while the original leader is online; server owns slots and names.
   const previous=s.members||[];
   s.members=(d.members||[]).map(m=>({...safeMember(m),color610:previous.find(x=>x.id===m.id)?.color610,id:m.id,ready:!!m.ready,key:previous.find(x=>x.id===m.id)?.key,rejoin:previous.find(x=>x.id===m.id)?.rejoin}));
   Object.assign(s,{matchId:d.matchId,dedicated:true,matchActive:true,dedicatedPending:false,mode:d.mode,map:d.map,me:d.me,watch:!!d.watch,topo:!!d.topo,rules:{...d.rules},status:'Servidor dedicado conectado'});
   if(!s.host&&!s.uplink?.open)s.lobbyLost=true;
   s.peer.matchId=d.matchId;
   s.netInputs=[];s.netAck=null;s.netRTT=null;
   topoClear();return;
 }
 if(d.kind!=='battleState'||!s.dedicated||d.matchId!==s.matchId)return;
 if(!Number.isSafeInteger(d.frame)||!Number.isInteger(d.round)||d.frame<=(s.netRxFrame||0)||d.round<(s.dedicatedRound||0)||d.round<=(s.finishedRound||0))return;
 let g;
 try{
   g=AiraSnapshots.decode(s.netRxBase,d);
   if(!g)return;
   if(!!g.tournament907!==!!s.cup?.tournament907||g.tournament907&&!A.tournament907.validGame(g,s.cup.tournament907)||!AiraSnapshots.footballState804(g)||g.mode===25&&g.footballMatch804!==s.matchId||!!g.teamPractice!==!!s.rules.teamPractice||A.teamHeroConflicts(g.mode,g.players||[]).length||!A.ecosGameValid(g,s.ecos)||g.mode!==s.mode||g.map!==s.map||!Array.isArray(g.players)||g.players.length!==A.matchCapacity904(s.mode)||!A.keeperRoster904(g)||g.players.some((p,i)=>p.id!==i||!A.heroes[p.hero]||!Number.isFinite(p.x)||!Number.isFinite(p.z)))throw Error('Estado inválido');
 }catch(e){console.warn('AIRA invalid state',e);return;}
 const received=performance.now(),newRound=d.round!==s.dedicatedRound;
 if(s.live&&!newRound&&activeGame){
   if(g.walls&&AiraSnapshots.equal(activeGame.walls,g.walls))g.walls=activeGame.walls;
   if(g.bushes&&AiraSnapshots.equal(activeGame.bushes,g.bushes))g.bushes=activeGame.bushes;
 }
 if(d.type==='state'){
   const baseline=structuredClone(g);
   if(g.walls)baseline.walls=g.walls;if(g.bushes)baseline.bushes=g.bushes;
   s.netRxBase={frame:d.frame,game:baseline};
 }
 s.netRxFrame=d.frame;
 if(newRound||!s.live)startDedicatedClient(s,g,d.round);
 else activeGame=g;
 if(s.lastSnapshotAt){const gap=received-s.lastSnapshotAt;s.snapshotGap=s.snapshotGap?s.snapshotGap*.85+gap*.15:gap;}
 s.lastSnapshotAt=received;s.last=received;
 const ack=d.ack?.[s.me];
 if(Number.isSafeInteger(ack)&&ack!==s.netAck){
   s.netAck=ack;
   const entry=s.netInputs?.find(x=>x.seq===ack);
   if(entry){const rtt=received-entry.time;s.netRTT=s.netRTT==null?rtt:s.netRTT*.85+rtt*.15;}
 }
 if(g.winner!==null){
   s.finishedRound=d.round;
   finishPeer(s,g);
 }
}
function startDedicatedClient(s,g,round){
 clearInterval(s.tick);
 s.dedicatedRound=round;s.spinning=false;s.done=false;s.resultOpen=false;s.live=true;s.matchActive=true;
 s.netInputs=[];s.netAck=null;s.netRTT=null;s.lastSnapshotAt=0;s.snapshotGap=0;
 s.footballMatch804=g.mode===25?s.matchId:null;
 s.bench=!!g.players[s.me]?.bench;mode=s.mode;map=s.map;ranked=!!s.rules.ranked;
 startGame(g,s.watch||s.bench?g.duel?.[0]??0:s.me);
 s.last=performance.now();topoClear();
 s.tick=setInterval(()=>{
   if(room!==s||s.done||!s.live)return;
   const now=performance.now();
   if(now-s.last>5000){
     if(!topoBlocked){topoBlocked=true;clearInput();topoOverlay('O servidor não respondeu.','Reconectar',topoReconnect);}
     return;
   }
   if(s.watch||s.bench||!s.peer.open)return;
   const u=topoBlocked||paused||!el('lineup').hidden?{}:input();
   const seq=(s.netInputSeq||0)+1;
   if(!s.peer.direct({kind:'battleInput',matchId:s.matchId,round:s.dedicatedRound,seq,u}))return;
   s.netInputSeq=seq;s.netInputs.push({seq,time:now,u:{...u}});
   if(s.netInputs.length>120)s.netInputs.shift();
   quickTap=dodgeTap=wakeTap=gearTap=ultraTap=passClick=clicked=cast=false;
 },1000/30);
}
