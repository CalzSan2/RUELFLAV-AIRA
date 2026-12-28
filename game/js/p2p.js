'use strict'
// Salas no Render usam WebSocket, sem depender do WebRTC.
const peerKey=code=>'ruelflav-p689r1-'+code.toLowerCase().replace('.','-')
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
 const now=performance.now(),next=AiraSnapshots.normalize(game),frame=s.netFrame=(s.netFrame||0)+1;
 const ack=s.netAcks||{};
 const full={type:'state',game:next,frame,ack};
 const keyframe=!s.netTxBase||now-s.netTxBase.time>=1000||game.winner!==null||s.netTxBase.game.players.length!==next.players.length;
 if(keyframe)s.netTxBase={frame,game:next,time:now};
 const base=s.netTxBase;
 const rawFull=JSON.stringify(full);
 const rawDelta=keyframe?null:JSON.stringify(AiraSnapshots.delta(base,next,frame,ack));
 for(const ch of s.channels.values()){
   if(!ch.open||(game.winner===null&&(ch.dataChannel?.bufferedAmount||0)>32768))continue;
   const useDelta=!keyframe&&ch.netBase===base.frame&&rawDelta.length<rawFull.length;
   if(ch.send(useDelta?rawDelta:rawFull)!==false){
     // If this link missed the baseline, use its own full snapshot now and
     // continue full snapshots until the next shared keyframe.
     if(!useDelta)ch.netBase=frame;
   }
 }
}
function openRoom(host,code,watch=false,cup=null,automatic=false,ecos=null){
 if(room?.done)disconnectRoom()
 if(room)return
 if(ecos&&(!A.ecosValid(ecos,mode)||!A.ecosSame(ecos,A.ecosDesc(profile))||host&&A.ecosState(profile).pending))return ecosMenu();

 if(!window.Peer)throw Error('Use um navegador com suporte a WebRTC.')
 online=true
 const s=room={automatic,ecos,topo:ecos?false:topoMode,party:!automatic&&!watch&&!cup, cup,host,code,mode,map,watch,chat:[],rules:ecos?{ranked:false,rapid:false,power:false,noSuper:false}:{ranked,...rules},me:host?0:null,status:'Conectando…',members:[],channels:new Map(),inputs:{},live:false}
 panel('room',host?'Criando sala':'Entrando na sala','<h2>'+code+'</h2><p>Conectando à rede online…</p>'+button('cancel','Cancelar','btn red'),false)
 s.timer=setTimeout(()=>failRoom(s,'Sem resposta. Verifique a internet e o código da sala.'),24000)
 const id=host?peerKey(code):'aira-guest-'+makeCode().slice(5).replace('.','')+'-'+Date.now()
 try{s.peer=new window.Peer(id,{secure:true,debug:0})}catch{return failRoom(s,'Não foi possível iniciar o WebRTC.')}
 const peer=s.peer
 s.renderNet=false;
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
   if(room!==s||s.peerOpened)return
   s.peerOpened=true;
   if(s.renderNet){
     if(!peer.dedicated)return failRoom(s,'Servidor antigo. Publique a atualização no Render.');
     if(s.matchActive&&s.matchId){peer.direct({kind:'battleResume',matchId:s.matchId});return;}
   }
   if(host){
     clearTimeout(s.timer);s.status='Sala aberta • Envie este código aos amigos'
     s.members=[{...safeMember(A.member(profile)),id:0,key:0,ready:s.automatic,ecosEligible:ecosPartyEligible(s)}]
     waiting(s)
   }else{
     if(s.renderNet){peer.direct({kind:'battleLookup',code:s.code,watch:s.watch,member:A.member(profile)});return;}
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
   if(s.cup?.bracket&&ch.slot<4&&!s.cup.complete&&(s.live||s.cup.winners.length))return failRoom(s,'Um participante saiu das eliminatórias.')
   if(s.live){
     if(ch.slot<A.capacity(s.mode)){const p=activeGame.players[ch.slot];p.bot=true;toast(p.name+' saiu. Um bot assumiu.')}
   }else{
     s.members=s.members.filter(m=>m.key!==id)
     for(const m of s.members)m.ready=false
     publish(s)
   }
 }
 ch.on('close',drop);ch.on('error',drop)
 ch.on('open',()=>{if(!s.host)sendPacket(ch,{type:'hello',watch:s.watch,member:A.member(profile),ecos:s.ecos,ecosEligible:ecosPartyEligible(s),rejoin:topoToken()})})
 ch.on('data',raw=>{
   if(room!==s||closed||typeof raw!=='string'||raw.length>(s.host?1800:700000))return
   try{
     const d=JSON.parse(raw)
     if(s.renderNet&&['state','stateDelta','input'].includes(d.type))return;
     if(s.host){
       if(id===null){
         if(d.type!=='hello')return
         if(s.ecos&&(!A.ecosValid(s.ecos,s.mode)||d.watch||!A.ecosSame(s.ecos,d.ecosEligible||d.ecos))||!s.ecos&&d.ecos)return rejectPeer(ch,'Evento incompatível. Confira a etapa do Ecos do Núcleo.');
         if(s.ecos&&s.party&&!s.live&&s.members.length>=3)return rejectPeer(ch,'Equipe do evento cheia.');
         if(s.spinning)return rejectPeer(ch,'Sorteio em andamento');
         if(s.party&&s.rules.ranked&&!d.watch&&s.members.length>=3)return rejectPeer(ch,'Equipe ranqueada cheia');
         if(s.renderNet&&s.matchActive)return rejectPeer(ch,'Partida em andamento. Use o código para reconectar.');
         if(s.live&&!d.watch){const m=s.members.find(m=>m.rejoin===d.rejoin&&m.accountId===d.member?.accountId);if(!m)return rejectPeer(ch,'Partida em andamento.');id=m.key;const old=s.channels.get(id);if(old&&old!==ch){s.channels.delete(id);old.close()}s.channels.set(id,ch);ch.slot=m.id;activeGame.players[m.id].bot=false;ch.last=performance.now();return;}
         if(s.members.filter(m=>d.watch?m.id>=A.capacity(s.mode):m.id<A.capacity(s.mode)).length>=(d.watch?2:s.cup?.bracket?4:s.mode===17?5:s.mode===12?3:A.capacity(s.mode)))return rejectPeer(ch,'Sala cheia')
         const member=safeMember(d.member);if(s.ecos&&(!member.accountId||s.members.some(m=>m.accountId===member.accountId)))return rejectPeer(ch,'Conta inválida ou já presente na equipe.');
         const limit=A.capacity(s.mode)
         id=Array.from({length:limit+1},(_,i)=>i+1).find(v=>!s.channels.has(v))
         const slots=d.watch?[limit,limit+1]:s.mode===16?Array.from({length:limit},(_,i)=>i):s.mode===17?[0,1,2,3,4]:A.powerMode(s.mode)?Array.from({length:limit},(_,i)=>i):[0,1,2,3,4,5]
         const slot=(s.party&&(s.rules.ranked||s.ecos)&&!d.watch?[0,2,4]:slots).find(i=>!s.members.some(m=>m.id===i))
         s.members.push({...member,rejoin:d.rejoin,key:id,id:slot,ready:s.automatic,ecosEligible:d.ecosEligible||d.ecos||null});s.channels.set(id,ch);ch.slot=slot
         if(s.live)sendLobby(s,s.members.at(-1));else publish(s)
       }else if(!s.live&&d.type==='ecosStatus'){
 const m=s.members.find(v=>v.key===id);if(m){const q=d.eligible;m.ecosEligible=q&&A.ecosValid(q,A.ecosConfig.modes[q.stage])?{id:q.id,stage:q.stage}:null;m.ready=false;if(!s.resultOpen)publish(s)}
 }else if(!s.live&&d.type==='member'){
 const m=s.members.find(v=>v.key===id);if(m){Object.assign(m,safeMember(d.member),{ready:false});publish(s)}
 }else if(!s.live&&d.type==='social'){
         relaySocial(s,s.members.find(v=>v.key===id),d)
       }else if(!s.live&&d.type==='chat'){
         if(!ch.posted||Date.now()-ch.posted>200){addChat(s,s.members.find(v=>v.key===id),d.text);ch.posted=Date.now()}
       }else if(!s.live&&['ready','swap','rematch'].includes(d.type))lobbyAction(s,id,d.type)
       else if(s.live&&ch.slot<A.capacity(s.mode)&&d.type==='input'){
         ch.last=performance.now()
         s.inputs[ch.slot]=A.controls(d.u)
         if(Number.isSafeInteger(d.seq)&&d.seq>=0)(s.netPendingAcks??={})[ch.slot]=d.seq
       }
       return
     }
     if(d.type==='draft54'&&!s.live&&s.rules.ranked){draft54(s);return}
     if(d.type==='rankSpin'&&!s.live){showRankSpin(s,d.mode,d.map);return}
     if(d.type==='social'){receiveSocial(s,d);return}
     if(d.type==='chat'){addChat(s,d,d.text);return}
     if(d.type==='error')return failRoom(s,String(d.msg).slice(0,75))
     if(d.type==='lobby'&&!s.live){
       if(d.ecos&&(!A.ecosValid(d.ecos,d.mode)||s.watch||d.rules?.ranked||d.rules?.rapid||d.rules?.power||d.rules?.noSuper)||!d.party&&!A.ecosSame(s.ecos,d.ecos))return failRoom(s,'Etapa do evento incompatível.');
       const switched=!A.ecosSame(s.ecos,d.ecos);
       if(!s.entered&&d.ecos&&!A.ecosSame(d.ecos,ecosPartyEligible(s)))return failRoom(s,'Você precisa estar na mesma etapa do evento.');
       s.ecos=d.ecos||null;
       s.automatic=!!d.automatic;s.cup=readCup(d.cup);s.party=!!d.party&&!s.watch&&!s.cup
       if(d.map===9)installMap(d.arenaCode)
       s.rules={ranked:!!d.rules?.ranked,rapid:!!d.rules?.rapid,power:!!d.rules?.power,noSuper:!!d.rules?.noSuper}
       if(!Number.isInteger(d.mode)||!A.modes[d.mode]||!Number.isInteger(d.map)||!A.maps[d.map]||!Array.isArray(d.members)||d.members.length>A.capacity(d.mode)+2||(d.mode===16)!==(d.map===12))throw Error()
       const ids=new Set()
       const members=d.members.map(m=>{
         if(!Number.isInteger(m.id)||m.id<0||m.id>=A.capacity(d.mode)+2||ids.has(m.id))throw Error()
         ids.add(m.id);return {...safeMember(m),id:m.id,ready:!!m.ready,ecosEligible:m.ecosEligible||null}
       })
       if(!ids.has(d.me)||s.watch!==(d.me>=A.capacity(d.mode)))throw Error()
       clearTimeout(s.timer)
       Object.assign(s,{me:d.me,mode:d.mode,map:d.map,members,status:'Conectado • P2P'})
       waiting(s);if(switched)ecosPartyStatus(s)
     }else if((d.type==='state'||d.type==='stateDelta')&&s.me!==null){
       if(Number.isSafeInteger(d.frame)&&d.frame<=(s.netRxFrame||0))return;
       const g=AiraSnapshots.decode(s.netRxBase,d);
       if(!g)return; // a new full snapshot will restore a missed baseline
       if(!validState(s,g)||g.series&&(!s.rules.ranked||!Array.isArray(g.series.score)||g.series.score.length!==2||!g.series.score.every(x=>x===0||x===1)))throw Error();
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
 return A.ecosGameValid(g,s.ecos)&&g?.map===s.map&&g.mode===s.mode&&Array.isArray(g.players)&&g.players.length===A.capacity(s.mode)&&g.W===A.bounds(s.mode).W&&g.H===A.bounds(s.mode).H&&
   g.players.every((p,i)=>pt(p)&&p.id===i&&A.playableHero(p.hero)&&A.looks(p.hero).some(l=>l.i===p.skin)&&
     p.team===(s.cup?.bracket?cupPair(s.cup).indexOf(i):A.team(s.mode,i))&&cleanName(p.name)===p.name&&
     [p.kills,p.deaths].every(n=>Number.isInteger(n)&&n>=0&&n<10000)&&
     [p.hp,p.max,p.damage,p.healing,p.angle,p.charge,p.gear,p.ultra].every(Number.isFinite)&&
     (!A.forms[p.hero]||Number.isInteger(p.form)&&A.forms[p.hero][p.form]))&&
   Array.isArray(g.ribbons)&&g.ribbons.length<=A.capacity(s.mode)&&g.ribbons.every(r=>Array.isArray(r.points)&&r.points.length<400&&r.points.every(pt)&&Number.isFinite(r.until))&&
   [g.fx,g.shots,g.drops,g.doors,g.pair,g.bases,g.tiles||[],g.storms,g.clones].every(arr=>Array.isArray(arr)&&arr.length<400&&arr.every(pt))&&
   [g.drops,g.shots,g.storms,g.clones].every(list=>list.every(o=>Number.isInteger(o.owner)&&g.players[o.owner]))&&
   (g.winner===null||Number.isInteger(g.winner)&&g.winner>=-1&&g.winner<A.capacity(s.mode))&&
   Array.isArray(g.score)&&Array.isArray(g.hold)&&pt(g.ball)&&pt(g.target)&&(s.mode!==4||g.tiles.length===24)
}
function sendLobby(s,m){
 sendPacket(s.channels.get(m.key),{type:'lobby',party:s.party,automatic:s.automatic,cup:s.cup,ecos:s.ecos,members:s.members.map(({rejoin,...m})=>m),mode:s.mode,map:s.map,arenaCode:A.maps[s.map]?.code,rules:s.rules,me:m.id})
}
function publish(s){
 if(s!==room||s.live||s.matchActive||s.dedicatedPending)return
 if(s.resultOpen)return;
 if(s.ecos&&!A.ecosValid(s.ecos,s.mode))return failRoom(s,'Evento ou etapa indisponível.');
 if(s.ecos)s.members[0].ecosEligible=ecosPartyEligible(s);
 for(const m of s.members)if(m.key!==0)sendLobby(s,m)
 s.me=s.members[0].id
 waiting(s)
 const players=s.members.filter(m=>m.id<A.capacity(s.mode))
 if(!s.spinning&&!s.matchActive&&!s.dedicatedPending&&players.length>=(s.cup?.bracket?4:2)&&players.every(m=>m.ready&&(!s.ecos||A.ecosSame(s.ecos,m.ecosEligible)))&&(!s.ecos||ecosPartyCanReady(s))){
   if(!s.rankDrawn){if(s.rules.ranked)return spinRanked(s);s.spinning=true;s.map=s.mode===16?12:A.sinalArena(s.mode);map=s.map;for(const ch of s.channels.values())sendPacket(ch,{type:"rankSpin",mode:s.mode,map:s.map});showRankSpin(s,s.mode,s.map,()=>{s.rankDrawn=true;publish(s)});return;}
   s.rankDrawn=false;
   if(s.rules.ranked)return draft54(s);
   const roster=[]
   for(const m of s.members){
     if(m.id<A.capacity(s.mode))roster[m.id]=m
     const ch=s.channels.get(m.key)
     if(ch)ch.slot=m.id
   }
   if(s.renderNet)return requestDedicated(s);
   const game=A.configure(A.create(s.mode,s.map,roster),s.rules)
   game.topo=!!s.topo;game.code=s.code;if(s.ecos&&!A.ecosTag(game,s.ecos))return failRoom(s,'Evento encerrado.');
   if(s.cup?.bracket)prepareDuel(game,s.cup)
   startPeer(s,game)
 }
}
function lobbyAction(s,key,cmd){
 if(s.live||s.spinning)return
 const m=s.members.find(v=>v.key===key)
 if(!m||m.id>=A.capacity(s.mode))return
 if(cmd==='rematch')m.ready=true
 if(cmd==='ready'){if(!m.ready&&s.ecos&&(!A.ecosSame(s.ecos,m.ecosEligible)||key===0&&!ecosPartyCommit(s)))return toast('A etapa do evento não corresponde à sua tentativa.');m.ready=!m.ready}
 if(cmd==='swap'&&!s.ecos&&!(s.party&&s.rules.ranked)&&!m.ready&&![1,12,15,16].includes(s.mode)&&!s.cup){
   const count=s.mode===7?3:2
   for(let i=1;i<count;i++){
     const empty=[0,1,2,3,4,5].find(x=>A.team(s.mode,x)===(m.id+i)%count&&!s.members.some(v=>v.id===x))
     if(empty!==undefined){m.id=empty;break}
   }
 }
 publish(s)
}
function startPeer(s,game){
 clearInterval(s.tick);s.spinning=false;s.done=s.resultOpen=false;s.inputs={};s.netPendingAcks={};s.netAcks={};s.netInputs=[];s.netAck=null;s.netRTT=null;s.netTxBase=null;s.lastSnapshotAt=0;s.snapshotGap=0;s.live=true;mode=s.mode;map=s.map;ranked=!!s.rules?.ranked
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
     quickTap=dodgeTap=wakeTap=gearTap=ultraTap=passClick=clicked=cast=false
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
     A.step(game,s.inputs,1/60);Object.assign(s.netAcks,s.netPendingAcks);accum-=1/60;quickTap=dodgeTap=wakeTap=gearTap=ultraTap=passClick=clicked=cast=false
   }
   accum=Math.min(accum,1/60);
   if(now-sent>=(s.renderNet?Math.max(A.large(game.mode)?67:50,Math.ceil(s.channels.size*1000/85))-5:Math.max(A.large(game.mode)?70:50,Math.ceil(s.channels.size*1000/(90)))-4)||game.winner!==null){
     sent=now
     broadcastGame(s,game)
     if(game.winner!==null)finishPeer(s,game)
   }
 },s.host?1000/60:1000/30)
}
function finishPeer(s,game){
 if(s.done||advance54(game,s))return
 topoClear();s.done=true;s.live=false;s.matchActive=false;s.resultOpen=true;clearInterval(s.tick)
 for(const m of s.members){m.ready=false;if(s.ecos)m.ecosEligible=null}
 const watch=s.watch||s.bench,me=game.players[watch?game.duel?.[0]??0:s.me]
 let loot={xp:90,coins:30,trophies:0}
 if(!watch){
   loot=A.finish(profile,game,me);topoScore(game,loot).catch(e=>toast(e.message))
 }
 recordMatch(s,game)
 if(s.host&&s.departed?.size)s.members=s.members.filter(m=>!s.departed.has(m.key));
 finishScene(game,me,()=>report(game,me,loot,watch))
}
window.addEventListener('pagehide',()=>disconnectRoom())

