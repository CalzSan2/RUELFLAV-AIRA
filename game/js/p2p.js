'use strict'
// Salas no Render usam WebSocket, sem depender do WebRTC.
const AIRA_PROTOCOL800=92000;
const peerKey=code=>'ruelflav-p705r1-'+code.toLowerCase().replace('.','-')
function disconnectRoom(s=room){
 if(!s||s!==room)return
 room=null
 if(!s.host){loadIsland();if(!A.maps[map])map=0}
 clearTimeout(s.timer);clearTimeout(s.reconnectTimer);clearInterval(s.tick)
 s.peer?.destroy()
}
function failRoom(s,msg){
 if(s!==room)return
 disconnectRoom(s)
 if(activeGame)resetGame()
 else home()
 networkMenu();toast(msg)
}
function sendPacket(ch,packet){
 if(!ch?.open)return
 if(packet.type==='state'&&packet.game.winner===null&&ch.dataChannel?.bufferedAmount>160000)return
 ch.send(JSON.stringify(packet))
}
function broadcastGame(s,game){
 const links=[...s.channels.values()].filter(ch=>ch.open&&(game.winner!==null||(ch.dataChannel?.bufferedAmount||0)<=32768));
 if(!links.length)return; // No snapshots/JSON work while every link is congested.
 const now=performance.now(),next=AiraSnapshots.normalize(game),frame=s.netFrame=(s.netFrame||0)+1;
 const ack=s.netAcks||{};
 const full={type:'state',game:next,frame,ack};
 const keyframe=!s.netTxBase||now-s.netTxBase.time>=1000||game.winner!==null||s.netTxBase.game.players.length!==next.players.length||game.mode===25&&s.netTxBase.game.defFootball804?.replay?.id!==next.defFootball804?.replay?.id;
 if(keyframe)s.netTxBase={frame,game:next,time:now};
 const base=s.netTxBase;
 let rawFull,rawDelta;
 for(const ch of links){
   const eligible=!keyframe&&ch.netBase===base.frame;
   if(eligible&&rawDelta===undefined)rawDelta=JSON.stringify(AiraSnapshots.delta(base,next,frame,ack));
   const useDelta=eligible&&rawDelta.length<(s.netFullSize||0);
   if(!useDelta&&rawFull===undefined){rawFull=JSON.stringify(full);s.netFullSize=rawFull.length;}
   if(ch.send(useDelta?rawDelta:rawFull)!==false){
     // If this link missed the baseline, use its own full snapshot now and
     // continue full snapshots until the next shared keyframe.
     if(!useDelta)ch.netBase=frame;
   }
 }
}
function openRoom(host,code,watch=false,cup=null,automatic=false,ecos=null,friendWatch904=null,flareReplay916=false){
 if(room?.done)disconnectRoom()
 if(room)return
 if(host&&!automatic&&!watch&&!A.teamMode(mode)){if(ecos||cup)return toast('Modo indisponível.');mode=A.rotationDefault916(mode,true);map=A.sportsMap(mode,0);ranked=false;}
 if(host&&!automatic&&!watch&&!ranked&&!ecos&&!cup&&!flareReplay916&&!A.rotationOpen916(mode)){mode=A.rotationDefault916(mode,true);map=A.sportsMap(mode,0);}
 if(host&&!A.activeMode(mode))return toast('Modo indisponível.');
 if(ecos&&(!A.ecosValid(ecos,mode)||!A.ecosCanJoin(ecos,A.ecosEligible(profile,code,Date.now(),ecos.id))||host&&A.ecosState(profile,ecos.id)?.pending))return ecosMenu();

 if(!window.Peer)throw Error('Use um navegador com suporte a WebRTC.')
 online=true
 const s=room={automatic,ecos,flareReplay916:!!flareReplay916&&A.open611(),friendWatch904:watch&&A.playerIdValid(friendWatch904)?friendWatch904:null,topo:ecos?false:topoMode,party:!automatic&&!watch&&!cup, cup,host,code,mode,map,watch,chat:[],rules:cup?.tournament907||ecos?{ranked:false,rapid:false,power:false,noSuper:false}:{ranked,...rules,power:false},me:host?0:null,status:'Conectando…',members:[],channels:new Map(),inputs:{},live:false}
 panel('room',host?'Criando sala':'Entrando na sala','<h2>'+code+'</h2><p>Conectando à rede online…</p>'+button('cancel','Cancelar','btn red'),false)
 s.timer=setTimeout(()=>failRoom(s,'Sem resposta. Verifique a internet e o código da sala.'),24000)
 const id=host?peerKey(code):'aira-guest-'+makeCode().slice(5).replace('.','')+'-'+Date.now()
 try{s.peer=new (window.AIRA_DEDICATED804&&window.AIRA_RENDER_URL&&window.AiraRenderPeer||window.Peer)(id,{secure:true,debug:0})}catch{return failRoom(s,'Não foi possível iniciar o WebRTC.')}
 const peer=s.peer
 s.renderNet=!!(window.AIRA_DEDICATED804&&window.AIRA_RENDER_URL&&window.AiraRenderPeer);
 peer.on('error',e=>{
   if(room!==s||s.live||s.matchActive)return
   if(host&&s.members.length&&['webrtc','peer-unavailable','connection-closed'].includes(e.type)){toast('Um jogador não conseguiu entrar.');return}
   const label={'unavailable-id':'Este código já existe. Crie outra sala.','peer-unavailable':'Sala não encontrada. Confira o código.','webrtc':'A rede não permitiu a conexão direta.'}
   failRoom(s,label[e.type]||'Não foi possível conectar à rede P2P. Confira sua internet.')
 })
 peer.on('disconnected',()=>{
   if(room!==s)return;
   if(s.matchActive)return dedicatedDisconnected(s);
   if(s.resultOpen){s.lobbyLost=true;return;}
   if(!peer.destroyed)setTimeout(()=>{if(room===s&&peer.disconnected&&!peer.destroyed)peer.reconnect()},1800)
 })
 if(s.renderNet)peer.on('battle',d=>onDedicatedPacket(s,d));
 peer.on('connection',ch=>{
   if(room!==s||!host){ch.close();return}
   bindChannel(s,ch)
 })
 peer.on('open',()=>{
   if(room!==s)return
   if(s.renderNet&&s.matchActive&&s.matchId){peer.direct({kind:'battleResume',matchId:s.matchId});return;}
   if(s.peerOpened)return;
   s.peerOpened=true;
   if(s.renderNet){
     if(!peer.dedicated)return failRoom(s,'Servidor antigo. Publique a atualização no Render.');
     if(s.matchActive&&s.matchId){peer.direct({kind:'battleResume',matchId:s.matchId});return;}
   }
   if(host){
     clearTimeout(s.timer);s.status='Sala aberta • Envie este código aos amigos'
     s.members=[{...safeMember(A.member(profile)),id:0,key:0,ready:s.automatic,ecosEligible:ecosPartyEligible(s),ecosOptions:ecosOptions702(s),ecosPending:!!A.ecosState(profile,s.ecos?.id||selectedChallenge702())?.pending}]
     waiting(s)
   }else{
     if(s.renderNet){peer.direct({kind:'battleLookup',code:s.code,watch:s.watch,member:A.member(profile),...(s.friendWatch904?{watchFriend904:s.friendWatch904}:{})});return;}
     s.uplink=peer.connect(peerKey(code),{reliable:true,serialization:'binary'})
     bindChannel(s,s.uplink)
   }
 })
}
function rejectPeer(ch,msg){
 sendPacket(ch,{type:'error',msg});setTimeout(()=>ch.close(),350)
}
function bindChannel(s,ch){
 let id=null,closed=false
 const timeout=setTimeout(()=>{if(!s.live&&id===null&&s.host)ch.close()},16000)
 const drop=()=>{
   clearTimeout(timeout)
   if(closed||s!==room)return
   closed=true
   if(s.renderNet&&(s.matchActive||s.dedicatedPending||s.resultOpen)) {
     if(!s.host)s.lobbyLost=true;
     else if(id!==null){s.channels.delete(id);(s.departed??=new Set()).add(id);if(!s.matchActive&&!s.dedicatedPending)s.members=s.members.filter(m=>m.key!==id);}
     return;
   }
   if(!s.host){if(s.live){topoBlocked=true;topoOverlay('Conexão perdida.','Reconectar',topoReconnect);return}return failRoom(s,'O anfitrião saiu ou a conexão foi perdida.')}
   if(id===null)return
   s.channels.delete(id);delete s.inputs[ch.slot]
   if(s.draft611){clearTimeout(s.draft611.timer);s.draft611=null;draftState611=null;s.spinning=false;selection54=null;closePanel()}
   if(s.cup?.bracket&&ch.slot<4&&!s.cup.complete&&(s.live||s.cup.winners.length))return failRoom(s,'Um participante saiu das eliminatórias.')
   if(s.live){
     if(ch.slot<A.capacity(s.mode)){const p=activeGame.players[ch.slot];A.clearWeyTrail805?.(activeGame,p);p.bot=true;toast(p.name+' saiu. Um bot assumiu.')}
   }else{
     s.members=s.members.filter(m=>m.key!==id)
     for(const m of s.members)m.ready=false
     publish(s)
   }
 }
 ch.on('close',drop);ch.on('error',drop)
 ch.on('open',()=>{if(!s.host)sendPacket(ch,{type:'hello',protocol800:AIRA_PROTOCOL800,watch:s.watch,member:A.member(profile),...(s.friendWatch904?{watchFriend904:s.friendWatch904}:{}),ecos:s.ecos,ecosEligible:ecosPartyEligible(s),ecosOptions:ecosOptions702(s),ecosPending:!!A.ecosState(profile,s.ecos?.id||selectedChallenge702())?.pending,rejoin:topoToken()})})
 ch.on('data',raw=>{
   if(room!==s||closed||typeof raw!=='string'||raw.length>(s.host?1800:700000))return
   try{
     const d=JSON.parse(raw)
     if(s.renderNet&&['state','stateDelta','input'].includes(d.type))return;
     if(s.host){
       if(id===null){
         if(d.type!=='hello')return
         if(d.watchFriend904!==undefined){
           const target=A.playerIdValid(d.watchFriend904)&&s.members.find(m=>m.accountId===d.watchFriend904&&m.id<A.capacity(s.mode));
           if(!d.watch||!s.live||!activeGame||activeGame.winner!==null||!target||target.key!==0&&!s.channels.get(target.key)?.open)return rejectPeer(ch,'A partida do amigo não está mais disponível.');
         }
         if(d.protocol800!==AIRA_PROTOCOL800)return rejectPeer(ch,'Versão diferente. Feche e abra o AIRA para atualizar.');
         if(s.ecos){
           const eligible=memberEcos702({ecosEligible:d.ecosEligible||d.ecos,ecosOptions:cleanEcosOptions702(d.ecosOptions)},s.ecos);
           if(!A.ecosValid(s.ecos,s.mode)||d.watch)return rejectPeer(ch,'Evento incompatível.');
           if(!A.ecosCanJoin(s.ecos,eligible)){
             if(eligible?.id!==s.ecos.id||!ecosOnlyHelpers710(s)||!ecosAlign710(s,eligible))return rejectPeer(ch,'Evento incompatível. Confira a etapa.');
           }
         }else if(d.ecos)return rejectPeer(ch,'Evento incompatível.');
         if(s.ecos&&s.party&&!s.live&&s.members.length>=3)return rejectPeer(ch,'Equipe do evento cheia.');
         if(s.spinning)return rejectPeer(ch,'Sorteio em andamento');

         if(s.renderNet&&s.matchActive)return rejectPeer(ch,'Partida em andamento. Use o código para reconectar.');
         if(s.live&&!d.watch){const m=s.members.find(m=>m.rejoin===d.rejoin&&m.accountId===d.member?.accountId);if(!m)return rejectPeer(ch,'Partida em andamento.');id=m.key;const old=s.channels.get(id);if(old&&old!==ch){s.channels.delete(id);old.close()}s.channels.set(id,ch);ch.slot=m.id;activeGame.players[m.id].bot=false;ch.last=performance.now();return;}
         if(s.members.filter(m=>d.watch?m.id>=A.capacity(s.mode):m.id<A.capacity(s.mode)).length>=(d.watch?2:s.cup?.bracket?4:s.mode===17?5:s.mode===12?3:A.capacity(s.mode)))return rejectPeer(ch,'Sala cheia')
         const member=safeMember(d.member);if(s.cup?.tournament907&&!d.watch){const r=s.cup.tournament907;if(!member.accountId||s.members.some(m=>m.accountId===member.accountId)||r.members.length&&!r.members.includes(member.accountId))return rejectPeer(ch,'Equipe da Copa inválida ou já definida.');}
         if((s.ecos||s.mode===25)&&(!member.accountId||s.members.some(m=>m.accountId===member.accountId)))return rejectPeer(ch,'Conta inválida ou já presente na equipe.');
         const limit=A.capacity(s.mode)
         id=Array.from({length:limit+1},(_,i)=>i+1).find(v=>!s.channels.has(v))
         const slot=A.roomJoinSlot702(s,member.accountId,d.watch)
         if(slot===undefined)return rejectPeer(ch,'Sala cheia')
         if(s.mode===25&&!d.watch){const wanted=member.footballSlot908;member.footballSlot908=A.footballFreeSlot908(s.members,slot,wanted);}
         s.members.push({...member,rejoin:d.rejoin,key:id,id:slot,ready:s.automatic,ecosEligible:s.ecos?memberEcos702({ecosEligible:d.ecosEligible||d.ecos,ecosOptions:cleanEcosOptions702(d.ecosOptions)},s.ecos):d.ecosEligible||d.ecos||null,ecosOptions:cleanEcosOptions702(d.ecosOptions),ecosPending:d.ecosPending===true});s.channels.set(id,ch);ch.slot=slot
         if(!d.watch)s.invitedTeam702?.delete(member.accountId)
         if(s.live)sendLobby(s,s.members.at(-1));else publish(s)
       }else if(!s.live&&d.type==='practiceIdle'){
         // Unlike a ready toggle, repeated practice messages cannot mark someone ready.
         if(!s.spinning&&!s.draft611&&!s.matchActive&&!s.dedicatedPending&&!s.resultOpen){
           const m=s.members.find(v=>v.key===id);if(m&&m.id<A.capacity(s.mode)){m.ready=false;publish(s)}
         }
       }else if(!s.live&&s.draft611){
         if(d.type==='ban611'||d.type==='repick611')draftVote611(s.draft611,s.members.find(m=>m.key===id)?.id,d)
       }else if(!s.live&&d.type==='ecosStatus'){
 const m=s.members.find(v=>v.key===id);if(m){const q=d.eligible;m.ecosEligible=q&&A.ecosValid(q,A.ecosMode(q))?{id:q.id,stage:q.stage,...(q.replay===true?{replay:true}:{})}:null;m.ecosOptions=cleanEcosOptions702(d.options);m.ecosPending=d.pending===true;m.ready=false;if(!s.resultOpen)publish(s)}
 }else if(!s.live&&d.type==='member'){
 const m=s.members.find(v=>v.key===id);if(m){const change=safeMember(d.member);if(s.mode===25&&m.id<22){if(!A.footballSlotValid908(change.footballSlot908))change.footballSlot908=m.footballSlot908;if(A.footballTaken908(s.members,m.id,change.footballSlot908)){sendPacket(ch,{type:'footballSlotConflict908',msg:'Posição ocupada por outro jogador. Escolha outra vaga.'});return;}}if(A.teamHeroTaken(s.mode,s.members,m.id,change.hero)){sendPacket(ch,{type:'heroConflict',hero:m.hero,rejected:change.hero,msg:'Esse Xunk já está no seu time.'});return}Object.assign(m,change,{ready:false});publish(s)}
 }else if(!s.live&&d.type==='social'){
         relaySocial(s,s.members.find(v=>v.key===id),d)
       }else if(!s.live&&d.type==='chat'){
         if(!ch.posted||Date.now()-ch.posted>200){addChat(s,s.members.find(v=>v.key===id),d.text);ch.posted=Date.now()}
       }else if(!s.live&&['ready','swap','rematch'].includes(d.type))lobbyAction(s,id,d.type,d.target)
       else if(s.live&&ch.slot<A.capacity(s.mode)&&d.type==='input'){
         ch.last=performance.now()
         s.inputs[ch.slot]=A.controls(d.u)
         if(Number.isSafeInteger(d.seq)&&d.seq>=0)(s.netPendingAcks??={})[ch.slot]=d.seq
       }
       return
     }
     if(d.type==='draft611'&&!s.live&&s.rules.ranked){draftPage611(s,d);return}
     if(d.type==='rankSpin'&&!s.live){showRankSpin(s,d.mode,d.map);return}
     if(d.type==='social'){receiveSocial(s,d);return}
     if(d.type==='chat'){addChat(s,d,d.text);return}
     if(d.type==='footballSlotConflict908'){toast(String(d.msg||'Posição ocupada').slice(0,100));footballPositionPage908('room');return;}
     if(d.type==='heroConflict'){if(Number.isInteger(d.rejected)&&profile.hero===d.rejected&&Number.isInteger(d.hero)&&A.canUseHero(profile,d.hero)){profile.hero=d.hero;A.save('profile',profile);home()}toast(String(d.msg||'Xunk já selecionado').slice(0,80));return;}
     if(d.type==='error')return failRoom(s,String(d.msg).slice(0,75))
     if(d.type==='lobby'&&!s.live){
       if(d.protocol800!==AIRA_PROTOCOL800)return failRoom(s,'Versão diferente. Peça ao anfitrião para atualizar.');
       if(d.ecos&&(!A.ecosValid(d.ecos,d.mode)||s.watch||d.rules?.ranked||d.rules?.rapid||d.rules?.power||d.rules?.noSuper)||!d.party&&!A.ecosSame(s.ecos,d.ecos))return failRoom(s,'Etapa do evento incompatível.');
       const switched=!A.ecosSame(s.ecos,d.ecos);
       if(!s.entered&&d.ecos&&!A.ecosCanJoin(d.ecos,A.ecosEligible(profile,s.code,Date.now(),d.ecos.id)))return failRoom(s,'Você precisa estar na mesma etapa do evento.');
       s.ecos=d.ecos||null;if(s.ecos)selectedEcos702=s.ecos.id;
       s.automatic=!!d.automatic;s.flareReplay916=!!d.flareReplay916&&A.open611();s.cup=readCup(d.cup);if(d.cup?.tournament907&&(!s.cup?.tournament907||d.mode!==2||d.rules?.ranked||d.rules?.rapid||d.rules?.noSuper))throw Error();if(s.cup?.tournament907&&!s.watch){const r=s.cup.tournament907,q=A.tournament907.validRun(profile.tournament907Run);if(['poor','blocked'].includes(A.tournament907.entryState(profile,r))||r.results.length&&(!q||!A.tournament907.same(q,r)))return failRoom(s,'Conclua sua Copa atual ou entre na etapa correta.');}s.party=!!d.party&&!s.watch&&!s.cup
       if(d.map===9)installMap(d.arenaCode)
       s.rules={ranked:!!d.rules?.ranked,rapid:!!d.rules?.rapid,power:false,noSuper:!!d.rules?.noSuper,teamPractice:!!d.rules?.teamPractice}
       if(d.mode===16||d.topo||!Number.isInteger(d.mode)||!A.activeMode(d.mode)||d.party&&!A.teamMode(d.mode)||!Number.isInteger(d.map)||!A.maps[d.map]||!A.arenaAllowed920(d.mode,d.map)||d.mode===25&&(d.map!==22||s.rules.ranked||s.rules.rapid||s.rules.noSuper||s.cup||s.ecos)||d.mode!==25&&d.map===22||!Array.isArray(d.members)||d.members.length>A.capacity(d.mode)+2||(d.mode===16)!==(d.map===12))throw Error()
       const ids=new Set()
       const members=d.members.map(m=>{
         if(!Number.isInteger(m.id)||m.id<0||m.id>=A.capacity(d.mode)+2||ids.has(m.id))throw Error()
         ids.add(m.id);return {...safeMember(m),id:m.id,ready:!!m.ready,color610:[0,1,2,3,4].includes(m.color610)?m.color610:undefined,wants610:[0,1,2,3,4].includes(m.wants610)?m.wants610:undefined,ecosEligible:m.ecosEligible||null,ecosOptions:cleanEcosOptions702(m.ecosOptions),ecosPending:m.ecosPending===true}
       })
       if(d.mode===25&&members.some(m=>m.id<22&&(!A.footballSlotValid908(m.footballSlot908)||A.footballTaken908(members,m.id,m.footballSlot908))))throw Error();
       if(!ids.has(d.me)||s.watch!==(d.me>=A.capacity(d.mode)))throw Error()
       clearTimeout(s.timer)
       Object.assign(s,{me:d.me,mode:d.mode,map:d.map,members,status:'Conectado • P2P'})
       waiting(s);if(switched)ecosPartyStatus(s)
     }else if((d.type==='state'||d.type==='stateDelta')&&s.me!==null){
       if(Number.isSafeInteger(d.frame)&&d.frame<=(s.netRxFrame||0))return;
       const g=AiraSnapshots.decode(s.netRxBase,d);
       if(!g)return; // a new full snapshot will restore a missed baseline
       if(!validState(s,g)||g.mode===25&&(!AiraSnapshots.footballId804(g.footballMatch804)||s.live&&s.footballMatch804!==g.footballMatch804)||g.series&&(!s.rules.ranked||!Array.isArray(g.series.score)||g.series.score.length!==2||!g.series.score.every(x=>x===0||x===1)))throw Error();
       const received=performance.now();
       if(s.lastSnapshotAt&&s.live){const gap=received-s.lastSnapshotAt;s.snapshotGap=s.snapshotGap?0.85*s.snapshotGap+0.15*gap:gap;}
       s.lastSnapshotAt=received;
       // Retain immutable geometry across snapshots to avoid rebuilding the spatial grid.
       const previousGame=s.live?activeGame:null;
       if(previousGame&&g.walls&&AiraSnapshots.equal(previousGame.walls,g.walls))g.walls=previousGame.walls;
       if(previousGame&&g.bushes&&AiraSnapshots.equal(previousGame.bushes,g.bushes))g.bushes=previousGame.bushes;
       if(d.type==='state'&&Number.isSafeInteger(d.frame)){const baseline=structuredClone(g);if(g.walls)baseline.walls=g.walls;if(g.bushes)baseline.bushes=g.bushes;s.netRxBase={frame:d.frame,game:baseline};}
       if(Number.isSafeInteger(d.frame))s.netRxFrame=d.frame;
       const ack=d.ack?.[s.me];
       if(Number.isSafeInteger(ack)&&ack!==s.netAck){
         s.netAck=ack;
         const entry=s.netInputs?.find(x=>x.seq===ack);
         if(entry){const rtt=received-entry.time;s.netRTT=s.netRTT==null?rtt:s.netRTT*.85+rtt*.15;}
       }
       g.ranked=s.rules.ranked;
       if(!s.live)startPeer(s,g);
       else activeGame=g;
       s.last=received;
       if(g.winner!==null)finishPeer(s,g);

     }
   }catch{ch.close();drop()}
 })
}
function validState(s,g){
 const pt=p=>Number.isFinite(p.x)&&Number.isFinite(p.z)
 return !!g&&(!g.tournament907&&!s.cup?.tournament907||!!g.tournament907&&!!s.cup?.tournament907&&A.tournament907.validGame(g,s.cup.tournament907))&&AiraSnapshots.footballState804(g)&&!g.power&&!g.loot67?.length&&!!g.teamPractice===!!s.rules.teamPractice&&!A.teamHeroConflicts(g.mode,g.players||[]).length&&A.ecosGameValid(g,s.ecos)&&g?.map===s.map&&g.mode===s.mode&&Array.isArray(g.players)&&g.players.length===A.matchCapacity904(s.mode)&&A.keeperRoster904(g)&&g.W===A.bounds(s.mode).W&&g.H===A.bounds(s.mode).H&&
   g.players.every((p,i)=>pt(p)&&p.id===i&&A.playableHero(p.hero)&&A.looks(p.hero).some(l=>l.i===p.skin)&&
     p.team===(s.cup?.bracket?cupPair(s.cup).indexOf(i):A.team(s.mode,i))&&cleanName(p.name)===p.name&&
     [p.kills,p.deaths].every(n=>Number.isInteger(n)&&n>=0&&n<10000)&&
     [p.hp,p.max,p.damage,p.healing,p.angle,p.charge,p.gear,p.ultra].every(Number.isFinite)&&p.charge===0&&p.ultra===0&&
     (!A.forms[p.hero]||Number.isInteger(p.form)&&A.forms[p.hero][p.form]))&&
   Array.isArray(g.ribbons)&&g.ribbons.length<=A.capacity(s.mode)&&g.ribbons.every(r=>Array.isArray(r.points)&&r.points.length<400&&r.points.every(pt)&&Number.isFinite(r.until))&&
   [g.fx,g.shots,g.drops,g.doors,g.pair,g.bases,g.tiles||[],g.storms,g.clones].every(arr=>Array.isArray(arr)&&arr.length<400&&arr.every(pt))&&
   [g.drops,g.shots,g.storms,g.clones].every(list=>list.every(o=>Number.isInteger(o.owner)&&g.players[o.owner]))&&
   (g.winner===null||Number.isInteger(g.winner)&&g.winner>=-1&&g.winner<A.capacity(s.mode))&&
   Array.isArray(g.score)&&Array.isArray(g.hold)&&pt(g.ball)&&pt(g.target)&&(s.mode!==4||g.tiles.length===24)
}
function sendLobby(s,m){
 sendPacket(s.channels.get(m.key),{type:'lobby',protocol800:AIRA_PROTOCOL800,party:s.party,automatic:s.automatic,flareReplay916:!!s.flareReplay916,cup:s.cup,ecos:s.ecos,members:s.members.map(({rejoin,...m})=>m),mode:s.mode,map:s.map,arenaCode:A.maps[s.map]?.code,rules:s.rules,me:m.id})
}
function publish(s){
 if(s!==room||s.live||s.matchActive||s.dedicatedPending)return
 if(s.resultOpen||s.draft611)return;
 if(s.mode===25){if(s.ecos||s.cup||s.rules.ranked)return failRoom(s,'Futebol Definitivo é um modo independente.');s.rules.rapid=false;s.rules.noSuper=false;s.map=22;}
 if(!A.activeMode(s.mode)||s.party&&!A.teamMode(s.mode))return failRoom(s,'Modo indisponível nesta versão.');
 if(s.ecos&&!A.ecosValid(s.ecos,s.mode))return failRoom(s,'Evento ou etapa indisponível.');
 if(s.ecos){s.members[0].ecosEligible=ecosPartyEligible(s);s.members[0].ecosPending=!!A.ecosState(profile,s.ecos.id)?.pending;s.members[0].ecosOptions=ecosOptions702(s);ecosSyncHelperStage710(s);}
 if(s.cup?.tournament907){const r=s.cup.tournament907,team=s.members.filter(m=>m.id<A.capacity(2));if(s.mode!==2||team.length>3||team.some(m=>m.id%2!==0)||r.members.length&&team.some(m=>!r.members.includes(m.accountId)))return failRoom(s,'Equipe da Copa inválida.');if(A.tournament907.derive(r).status!=='active'){s.cup.complete=true;waiting(s);return;}if(!r.members.length&&team.length>=2&&team.every(m=>m.ready&&A.playerIdValid(m.accountId))){r.members=team.map(m=>m.accountId).sort();}}
 if(s.mode===25)A.footballResolveMembers908(s.members);
 for(const m of A.teamHeroConflicts(s.mode,s.members))m.ready=false;
 for(const m of s.members)if(m.key!==0)sendLobby(s,m)
 s.me=s.members[0].id
 waiting(s)
 const players=s.members.filter(m=>m.id<A.capacity(s.mode))
 if(!s.privateTrial&&!A.teamHeroConflicts(s.mode,players).length&&!s.spinning&&!s.matchActive&&!s.dedicatedPending&&players.length>=(s.cup?.bracket?4:2)&&(!s.cup?.tournament907||s.cup.tournament907.members.length===players.length&&s.cup.tournament907.members.every(id=>players.some(m=>m.accountId===id)))&&players.every(m=>m.ready&&(!s.ecos||A.ecosCanJoin(s.ecos,m.ecosEligible)))&&(!s.ecos||ecosPartyCanReady(s))){
   if(!s.rankDrawn){if(!s.automatic&&!s.rules.ranked&&!s.cup&&!s.ecos&&!s.rules.teamPractice&&!(s.flareReplay916&&A.open611())&&!A.rotationOpen916(s.mode)){s.members.forEach(m=>m.ready=false);for(const m of s.members)if(m.key!==0)sendLobby(s,m);waiting(s);return toast('O modo saiu da rotação. Escolha outro modo para a equipe.');}if(s.rules.ranked)return spinRanked(s);s.spinning=true;s.map=s.mode===16?12:A.sinalArena(s.mode);map=s.map;for(const ch of s.channels.values())sendPacket(ch,{type:"rankSpin",mode:s.mode,map:s.map});showRankSpin(s,s.mode,s.map,()=>{s.rankDrawn=true;publish(s)});return;}
   s.rankDrawn=false;
   if(s.rules.ranked)return draft54(s);
   const roster=[]
   for(const m of s.members){
     if(m.id<A.capacity(s.mode))roster[m.id]=s.rules.teamPractice?{...m,evolved:A.trialForm701(s.rules,m)}:m
     const ch=s.channels.get(m.key)
     if(ch)ch.slot=m.id
   }
   if(s.renderNet)return requestDedicated(s);
   const game=A.configure(A.create(s.mode,s.map,roster,false,A.day(),[],{teamPractice:!!s.rules.teamPractice}),s.rules)
   if(game.mode===25)game.footballMatch804=crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('').replace(/^(........)(....)(....)(....)(............)$/,'$1-$2-$3-$4-$5');
   game.teamPractice=!!s.rules.teamPractice;game.topo=!!s.topo;game.code=s.code;if(s.ecos&&!A.ecosTag(game,s.ecos))return failRoom(s,'Evento encerrado.');
   if(s.cup?.tournament907&&!A.tournament907.tag(s.cup.tournament907,game))return failRoom(s,'Etapa da Copa inválida.');
   if(s.cup?.bracket)prepareDuel(game,s.cup)
   startPeer(s,game)
 }
}
function lobbyAction(s,key,cmd,target){
 if(s.live||s.spinning||s.draft611||key===0&&s.privateTrial&&['ready','rematch'].includes(cmd))return
 const m=s.members.find(v=>v.key===key)
 if(!m||m.id>=A.capacity(s.mode))return
 if((cmd==='ready'&&!m.ready||cmd==='rematch')&&A.teamHeroTaken(s.mode,s.members,m.id,m.hero)){if(key===0)toast('Escolha um Xunk diferente do aliado.');else sendPacket(s.channels.get(key),{type:'heroConflict',msg:'Escolha um Xunk diferente do aliado.'});return;}
 if(cmd==='rematch')m.ready=true
 if(cmd==='ready'){if(!m.ready&&s.ecos&&(!A.ecosCanJoin(s.ecos,m.ecosEligible)||key===0&&!ecosPartyCommit(s)))return toast('A etapa do evento não corresponde à sua tentativa.');m.ready=!m.ready}
 if(cmd==='swap'&&!A.switch610(s,m,target))return
 if(m.ready)delete m.wants610
 publish(s)
}
function startPeer(s,game){
 clearInterval(s.tick);s.spinning=false;s.done=s.resultOpen=false;s.inputs={};s.netPendingAcks={};s.netAcks={};s.netInputs=[];s.netAck=null;s.netRTT=null;s.netTxBase=null;s.lastSnapshotAt=0;s.snapshotGap=0;s.live=true;mode=s.mode;map=s.map;ranked=!!s.rules?.ranked
 s.footballMatch804=game.mode===25?game.footballMatch804:null;
 s.bench=!!game.players[s.me]?.bench
 startGame(game,s.watch||s.bench?game.duel?.[0]??0:s.me)
 let prev=performance.now(),accum=0,sent=0
 s.last=prev
 s.tick=setInterval(()=>{
   if(room!==s||s.done)return
   const now=performance.now(),u=topoBlocked||paused||s.bench||!el('lineup').hidden?{}:input()
   if(!s.host){
     if(now-s.last>15000){if(!topoBlocked){topoBlocked=true;topoOverlay('Conexão perdida.','Reconectar',topoReconnect)}return}
     if(s.watch)return
     if(!s.uplink?.open||(s.uplink.dataChannel?.bufferedAmount||0)>32768)return;
     // Render is independent of WebRTC; only the fallback needs it.

     const seq=s.netInputSeq=(s.netInputSeq||0)+1;
     sendPacket(s.uplink,{type:'input',u,seq});
     {s.netInputs.push({seq,time:now,u:{...u}});if(s.netInputs.length>120)s.netInputs.shift();}
     dribbleTap911=false;quickTap=dodgeTap=wakeTap=gearTap=ultraTap=passClick=clicked=cast=false
     return
   }
   if(game.countdown>0){
     game.countdown=Math.max(0,(lineupUntil-now)/1000);prev=now
     if(now-sent>=150||!game.countdown){
       sent=now
       broadcastGame(s,game)
     }
     return
   }
   accum+=Math.min(.16,(now-prev)/1000);prev=now
   s.inputs[s.me]=u
   for(const ch of s.channels.values())if(now-ch.last>550)s.inputs[ch.slot]={}
   let steps=0;while(accum>=1/60&&steps++<5){
     A.step(game,s.inputs,1/60);Object.assign(s.netAcks,s.netPendingAcks);accum-=1/60;dribbleTap911=false;quickTap=dodgeTap=wakeTap=gearTap=ultraTap=passClick=clicked=cast=false
   }
   accum=Math.min(accum,1/60);
   if(now-sent>=(s.renderNet?Math.max(A.large(game.mode)?67:50,Math.ceil(s.channels.size*1000/85))-5:Math.max(game.mode===25?85:A.large(game.mode)?70:50,Math.min(game.mode===25?125:Infinity,Math.ceil(s.channels.size*1000/(90))))-4)||game.winner!==null){
     sent=now
     broadcastGame(s,game)
     if(game.winner!==null)finishPeer(s,game)
   }
 },s.host?1000/60:1000/30)
}
function finishPeer(s,game){
 if(s.done||advance54(game,s))return
 topoClear();s.done=true;s.live=false;s.matchActive=false;s.resultOpen=true;clearInterval(s.tick)
 for(const m of s.members){m.ready=false;if(s.ecos){m.ecosEligible=null;m.ecosOptions=[];m.ecosPending=true}}
 // The only result source is the host simulation (P2P) or server-owned
 // final state. Receipt prevents a retry/rejoin from paying twice locally.
 const observer=s.watch||s.bench,me=game.players[observer?game.duel?.[0]??0:s.me]
 const alreadyPaid=!observer&&!game.teamPractice&&game.mode===25&&!AiraSnapshots.footballReceipt804(profile,game,s.footballMatch804);
 const watch=observer||alreadyPaid;
 let loot={xp:90,coins:30,trophies:0}
 if(!watch&&!game.teamPractice){
   loot=A.finish(profile,game,me)
   if(game.mode===25)A.save('profile',profile);
 }else if(game.teamPractice)loot={xp:0,coins:0,trophies:0};
 if(!s.watch&&!game.teamPractice&&!alreadyPaid)recordMatch(s,game)
 if(s.host&&s.departed?.size)s.members=s.members.filter(m=>!s.departed.has(m.key));
 finishScene(game,me,()=>report(game,me,loot,watch))
}
window.addEventListener('pagehide',()=>disconnectRoom())

