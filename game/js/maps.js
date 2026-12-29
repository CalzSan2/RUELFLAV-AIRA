'use strict'
// Coordinates are in metres. Rectangular blocks use centre, width and depth.
A.W=33
A.H=19
A.maps=[
 ['Bosque Celeste','#8fce63','#57964d','#a36338','#ffc578','tree'],
 ['Circuito Neon','#536caf','#344d8f','#243377','#27ecff','neon'],
 ['Vila Fantasma','#c89a77','#a5795f','#7d4857','#ee905d','ruin'],
 ['Dunas do Sol','#efbe67','#d8964b','#c36438','#ffde80','cactus'],
 ['Lago de Cristal','#94def1','#569ad4','#437ebe','#e7ffff','ice'],
 ['Órbita 7','#696299','#39345b','#302e52','#c28bff','space'],
 ['Forte Real','#99ac82','#627967','#686285','#d6cbcf','castle'],
 ['Jardim Lunar','#ad86d8','#6d5793','#5b3b84','#fface9','tree'],
 ['Oásis do Eclipse','#ef9075','#9c4958','#9b4161','#ffcf34','cactus']
].map(([name,ground,edge,base,cap,theme],i)=>{
 const blocks=[]
 function mirror(x,z,w,h){for(const s of [1,-1]) blocks.push({x:x*s,z:z*s,w,h})}
 mirror(3+i%3,3.2,3.2,1.15)
 mirror(6.8,-2.8,1.25,3.5+i%2)
 mirror(10.3,4.5-i%3*.6,2.6,1.6)
 mirror(1.3,-6.2,3+i%2*1.5,1.2)
 if(i%2)mirror(10,-6,2,1.2)
 if(i%3===2)mirror(3,-2.5,1.3,1.2)
 mirror(14,-3.4,1.4,4)
 mirror(12,7.7,3.4,1.35)
 mirror(4.8,-9,2.7,1.15)
 if(i%2)mirror(15,4.7,1.6,1.8)
 return {name,ground,edge,base,cap,theme,blocks}
})
A.modes=[
 ['Correio do céu','Pegue uma encomenda na sua base e entregue no alvo dourado. Faça 15 entregas.',15,'star'],
 ['Sobrevivência solo','Fique por último na arena. Fuja da névoa!',1,'skull'],
 ['Bola explosiva','Marque gols em 2 minutos. Empate: prorrogação de 1 minuto com gol decisivo, depois pênaltis.',3,'ball'],
 ['Mata-mata','3 contra 3. Sem retorno até a próxima rodada. Vença duas rodadas.',2,'swords'],
 ['Mosaico','Pinte o chão. Cada ladrilho da sua cor vale 1 ponto a cada 4 s. Faça 200.',200,'crystal'],
 ['Circuito duplo','Ativem os dois terminais juntos por 2 s. Fechem 4 circuitos.',4,'bolt'],
 ['Eclipse','A cada pulso, cada aliado no abrigo marca 1 ponto. Alcance 12.',12,'crown'],
 ['Sobrevivência duo','Três duplas. Fique perto do aliado caído por 2 s para reanimá-lo.',1,'friends'],
 ['Sobrevivência trio','Dois trios. Salve aliados antes que a névoa feche.',1,'heroes'],
 ['Caça aos drones','Atinja o drone antes dos rivais. Cada acerto o teleporta. Faça 20 pontos.',20,'flag']
].map(([name,info,goal,icon])=>({name,info,goal,icon}))
A.activeMode=id=>[1,2,3,5,7,8,13,18,19,20,22,24].includes(id);
A.activeRankedMode=id=>[2,3,5,13,18,19].includes(id);
A.teamMode=id=>A.activeMode(id)&&id!==1;
A.survival=mode=>[1,7,8,15,16].includes(mode)
A.team=(mode,id)=>mode===17?+(id>=5):mode===11?+(id===1):mode===12?+(id>=3):mode===1||mode===15||mode===16?id:mode===7||mode===8?id%5:id%2
// A cobrança pode passar das traves. O goleiro continua limitado à boca do gol.
A.penaltyAim=(x,y,keeper=false)=>({x:A.clamp(x,keeper?-1:-1.65,keeper?1:1.65),y:A.clamp(y,-1,keeper?1:1.65)});
A.penaltyOnTarget=shot=>Math.abs(shot.x*2.8)+.23<=3.14&&1.57+shot.y*1.29+.23<=3.18;
A.controls=u=>{
 const num=(x,n)=>Number.isFinite(x)?A.clamp(x,-n,n):0
 const pick=u?.pen61
 if(pick&&Number.isSafeInteger(pick.turn)&&pick.turn>0){
   const pen61={turn:pick.turn}
   if(Number.isFinite(pick.x)&&Number.isFinite(pick.y)){Object.assign(pen61,A.penaltyAim(pick.x,pick.y))}
   return {pen61}
 }
 return {pitch:Number.isFinite(u?.pitch)?A.clamp(u.pitch,-.73,1.17):undefined,jump:!!u?.jump,dodge:!!u?.dodge,wake:!!u?.wake,gear:!!u?.gear,ultra:!!u?.ultra,pass:!!u?.pass,form:Number.isInteger(u?.form)?u.form:undefined,x:num(u?.x,1),z:num(u?.z,1),a:num(u?.a,10),distance:num(u?.distance,30),aiming:!!u?.aiming,fire:!!u?.fire,special:!!u?.special,superAuto:!!u?.special&&!!u?.superAuto,mood:!!u?.mood}
}
A.blocked=(map,x,z,r)=>(A.maps[map].near?.(x,z,r)??A.maps[map].blocks).some(b=>Math.abs(x-b.x)<b.w/2+r && Math.abs(z-b.z)<b.h/2+r)
A.wallList=s=>s.walls??=A.maps[s.map].blocks.map((b,i)=>({...b,id:i}));
A.breakWalls=(s,q,r)=>{s.walls=A.wallList(s).filter(b=>{if(Math.hypot(Math.max(0,Math.abs(q.x-b.x)-b.w/2),Math.max(0,Math.abs(q.z-b.z)-b.h/2))>r)return true;A.fx(s,b,"#d9b48a",2);return false;});};
A.solid=(s,x,z,r)=>A.wallList(s).some(b=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.h/2+r)||!!s.doors?.some(b=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.h/2+r)

A.capacity=mode=>mode===24?2:mode===17?18:mode===16?30:mode===1||mode===7?10:mode===8?15:6
A.bounds=mode=>A.large(mode)?{W:95,H:66}:{W:A.W,H:A.H}


A.large=mode=>[1,7,8,16].includes(mode);
A.powerMode=mode=>[1,7,8].includes(mode);
const wallCache=new WeakMap();
A.solid=(s,x,z,r)=>{const walls=A.wallList(s);let grid=wallCache.get(walls);if(!grid){grid=new Map();for(const b of walls)for(let i=Math.floor((b.x-b.w/2-3)/8);i<=Math.floor((b.x+b.w/2+3)/8);i++)for(let j=Math.floor((b.z-b.h/2-3)/8);j<=Math.floor((b.z+b.h/2+3)/8);j++){const k=i+','+j;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(b)}wallCache.set(walls,grid)}return (r>3?walls:grid.get(Math.floor(x/8)+','+Math.floor(z/8))||[]).some(b=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.h/2+r)||!!s.doors?.some(b=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.h/2+r)};
A.modes[7].info='Cinco duplas. Reanime seu aliado em 2 s.';A.modes[8].info='Cinco trios. Salve seus aliados.';A.modes[1].info='10 jogadores. Seja o último vivo!';

// Jump timing is authoritative. Snapshots only need the takeoff time.
A.lift=(s,p)=>{
 if(!p||p.dead||p.bag||p.flight||p.snFlightUntil>s.t||p.jumpAt==null)return 0
 const f=(s.t-p.jumpAt)/.69
 return f>0&&f<1?4.8*f*(1-f):0
}

A.overtimeTransition=(state,s)=>{if(!s||s.mode!==2||s.penalties||s.footballPhase!=='golden'||s.winner!==null||state.overtimeSeen)return false;state.overtimeSeen=true;return true;};

// A sala e o host usam as mesmas vagas. Reservas de chefes, monstros e torneios ficam fora.
A.roomSlots610=s=>{
 const n=s.cup?.bracket?4:s.mode===12?3:s.mode===17?5:A.capacity(s.mode)
 return s.ecos?[0,2,4]:s.party&&s.rules?.ranked?[0,2,4,1,3,5]:Array.from({length:n},(_,i)=>i)
}
// Explicit social invitations prefer the inviting leader's current side. The
// host keeps the invite list; a join packet cannot override capacity or team rules.
A.roomJoinSlot702=(s,accountId,watch=false)=>{
 const limit=A.capacity(s.mode),slots=watch?[limit,limit+1]:A.roomSlots610(s)
 const free=slots.filter(slot=>!s.members.some(m=>m.id===slot))
 if(!watch&&s.party&&!s.automatic&&!s.cup&&s.invitedTeam702?.has(accountId)){
   const leader=s.members.find(m=>m.key===0)
   if(leader&&slots.includes(leader.id)){
     const ally=free.find(slot=>A.team(s.mode,slot)===A.team(s.mode,leader.id))
     if(ally!==undefined)return ally
   }
 }
 return free[0]
}
A.roomTeams610=s=>s.cup||s.ecos||s.party&&s.rules?.ranked||[1,12,15,16,17].includes(s.mode)?[]:
 [...new Set(A.roomSlots610(s).map(slot=>A.team(s.mode,slot)))]
A.switch610=(s,m,target)=>{
 const slots=A.roomSlots610(s),teams=A.roomTeams610(s),old=A.team(s.mode,m.id)
 if(!slots.includes(m.id))return false
 if(!teams.length){
  const n=target===undefined?((m.color610??0)+1)%5:target
  if(!Number.isInteger(n)||n<0||n>4)return false
  m.color610=n;return true
 }
 const empty=t=>slots.find(slot=>A.team(s.mode,slot)===t&&!s.members.some(q=>q.id===slot))
 if(target===undefined){
  const options=teams.map((_,i)=>teams[(teams.indexOf(old)+1+i)%teams.length]).filter(x=>x!==old)
  target=options.find(t=>empty(t)!==undefined)??options[0]
 }
 if(!teams.includes(target))return false
 if(old===target){delete m.wants610;return true}
 const dest=empty(target),other=dest===undefined?s.members.find(q=>slots.includes(q.id)&&A.team(s.mode,q.id)===target&&q.wants610===old):null
 if(dest===undefined&&!other){m.wants610=target;m.ready=false;return true}
 const seat=(q,id)=>{
  q.id=id;q.ready=false;delete q.wants610;delete q.color610
  const ch=s.channels?.get(q.key);if(ch)ch.slot=id
 }
 const prev=m.id
 seat(m,other?other.id:dest)
 if(other)seat(other,prev)
 return true
}
A.arrange610=(s,mode,ranked)=>{
 const limit=A.capacity(s.mode),players=s.members.filter(m=>m.id<limit),fans=s.members.filter(m=>m.id>=limit)
 const slots=A.roomSlots610({...s,mode,rules:{...s.rules,ranked}})
 if(players.length>slots.length)return false
 const keep=ranked&&!s.rules.ranked?new Set():new Set(players.map(m=>m.id).filter(id=>slots.includes(id)))
 const free=slots.filter(id=>!keep.has(id))
 s.mode=mode;s.rules.ranked=ranked
 for(const m of s.members){
  if(fans.includes(m))m.id=A.capacity(mode)+fans.indexOf(m)
  else if(!keep.has(m.id))m.id=free.shift()
  delete m.wants610
  if(A.roomTeams610(s).length)delete m.color610
  m.ready=false
  const ch=s.channels?.get(m.key);if(ch)ch.slot=m.id
 }
 return true
}
