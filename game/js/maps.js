'use strict'
// Coordinates are in metres. Rectangular blocks use centre, width and depth.
A.W=33
A.H=19
// Labels for terrain in the existing HUD and Canvas fallback.
const tileGlyph=['','','≈','♣','↑','◎','!'];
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
 ['Bola explosiva','3 jogadores e 1 goleiro bot por equipe. 5 minutos; empate: prorrogação de 1:30 com gol de ouro, depois pênaltis.',3,'ball'],
 ['Mata-mata','3 contra 3. Sem retorno até a próxima rodada. Vença duas rodadas.',2,'swords'],
 ['Mosaico','Pinte o chão. Cada ladrilho da sua cor vale 1 ponto a cada 4 s. Faça 200.',200,'crystal'],
 ['Circuito duplo','Ativem os dois terminais juntos por 2 s. Fechem 4 circuitos.',4,'bolt'],
 ['Eclipse','A cada pulso, cada aliado no abrigo marca 1 ponto. Alcance 12.',12,'crown'],
 ['Sobrevivência duo','Cinco duplas. Renasça em 14 s enquanto um aliado estiver vivo.',1,'friends'],
 ['Sobrevivência trio','Cinco trios. Renasça em 14 s enquanto um aliado estiver vivo.',1,'heroes'],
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
 return {spectateAlly917:Number.isInteger(u?.spectateAlly917)&&u.spectateAlly917>=0&&u.spectateAlly917<32?u.spectateAlly917:undefined,fireEpoch906:Number.isSafeInteger(u?.fireEpoch906)&&u.fireEpoch906>0?u.fireEpoch906:undefined,fireSeq906:Number.isSafeInteger(u?.fireSeq906)&&u.fireSeq906>=0?u.fireSeq906:undefined,fireCount906:Number.isSafeInteger(u?.fireCount906)?A.clamp(u.fireCount906,0,3):0,pitch:Number.isFinite(u?.pitch)?A.clamp(u.pitch,-.73,1.17):undefined,jump:!!u?.jump,dodge:!!u?.dodge,sprint:!!u?.sprint,dribble:!!u?.dribble,wake:!!u?.wake,gear:!!u?.gear,pass:!!u?.pass,footballHold:!!u?.footballHold,form:Number.isInteger(u?.form)?u.form:undefined,x:num(u?.x,1),z:num(u?.z,1),a:num(u?.a,10),distance:num(u?.distance,30),aiming:!!u?.aiming,fire:!!u?.fire,special:!!u?.special,superAuto:!!u?.special&&!!u?.superAuto,mood:!!u?.mood}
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
A.solid=(s,x,z,r,attackTeam=null)=>{const walls=A.wallList(s);let grid=wallCache.get(walls);if(!grid){grid=new Map();for(const b of walls)for(let i=Math.floor((b.x-b.w/2-3)/8);i<=Math.floor((b.x+b.w/2+3)/8);i++)for(let j=Math.floor((b.z-b.h/2-3)/8);j<=Math.floor((b.z+b.h/2+3)/8);j++){const k=i+','+j;if(!grid.has(k))grid.set(k,[]);grid.get(k).push(b)}wallCache.set(walls,grid)}return (r>3?walls:grid.get(Math.floor(x/8)+','+Math.floor(z/8))||[]).some(b=>Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.h/2+r)||!!s.doors?.some(b=>!(attackTeam!=null&&b.pulsoBarrier&&b.team===attackTeam)&&Math.abs(x-b.x)<b.w/2+r&&Math.abs(z-b.z)<b.h/2+r)};
A.modes[7].info='Cinco duplas. Retorno automático em 14 s se um aliado estiver vivo.';A.modes[8].info='Cinco trios. Retorno automático em 14 s se um aliado estiver vivo.';A.modes[1].info='10 jogadores. Seja o último vivo!';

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
 return s.cup?.tournament907||s.ecos?[0,2,4]:s.party&&s.rules?.ranked?[0,2,4,1,3,5]:Array.from({length:n},(_,i)=>i)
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

// 8.0.0: authored arena plans, in final world metres. Every compact plan is
// 180° symmetric (equal opposing routes), each has its own silhouettes and
// tactical identity. Slot 9 remains the editor; special terrain rules stay in
// sinal / pulso-modes. Coordinates are independent of the match RNG.
A.installArenaLayouts800=()=>{
 const wall=(x,z,w,h,extra={})=>({x,z,w,h,...extra});
 const mirror=rows=>rows.flatMap(([x,z,w,h,meta])=>[wall(x,z,w,h,meta),wall(-x,-z,w,h,meta)]);
 const features=(rows,blocks)=>{const out=[];for(const [x,z,shape='line',type=3] of rows){const cells=shape==='vertical'?[[0,-1.85],[0,0],[0,1.85]]:shape==='square'?[[0,0],[1.85,0],[0,1.85],[1.85,1.85]]:shape==='L'?[[0,0],[1.85,0],[0,1.85]]:[[-1.85,0],[0,0],[1.85,0]];for(const [a,b] of cells)for(const d of [1,-1]){const X=(x+a)*d,Z=(z+b)*d;if(Math.abs(X)>30.2||Math.abs(Z)>16.8||blocks.some(v=>Math.abs(X-v.x)<v.w/2+1.1&&Math.abs(Z-v.z)<v.h/2+1.1)||out.some(v=>Math.hypot(X-v.x,Z-v.z)<1.75))continue;out.push({type,x:X,z:Z})}}return out};
 const set=(i,rows,bushes,extra=[],decor=[])=>{const m=A.maps[i],reserved=[];for(const x of [3.5,10,12.4*1.72,12.4*1.36*A.scaleX,29.5])for(const z of [0,5.8*1.34*A.scaleZ,-5.8*1.34*A.scaleZ])for(const d of [-1,1])reserved.push({x:d*x,z});const safe=b=>!reserved.some(p=>Math.abs(p.x-b.x)<b.w/2+.85&&Math.abs(p.z-b.z)<b.h/2+.85);m.blocks=[...mirror(rows).filter(safe),...extra];m.features=[...features(bushes,m.blocks),...decor];delete m.near;};
 // Bosque Celeste — three lanes with staggered hedge gates and sheltered flank pockets.
 set(0,[[5,5.3,6,1.5],[15,-5.8,1.5,6],[21,7.5,5,1.4],[8,-13.1,6,1.5],[18,13.7,1.6,3.4],[25,-8.2,2.4,2.4]],[[4,-8,'square'],[13,6.5,'vertical'],[21,-12,'line'],[24,3.9,'vertical'],[5,14,'line',2]]);
 // Circuito Neon — technical diagonal lanes, short offset barriers and rapid cutbacks.
 set(1,[[5,6.8,1.5,5.8],[12,10.8,7.4,1.5],[18,-5.2,6,1.4],[22,5.5,1.5,5.8],[7,-14.4,7,1.5],[23,-13,2.8,2.8]],[[6,-5.4,'line'],[13,4.4,'square'],[20,13,'line'],[25,-6,'vertical'],[16,-13.3,'line',2]]);
 // Vila Fantasma — broken little courtyard walls; alleys, not enclosed boxes.
 set(2,[[6,5.6,7,1.5],[10.1,8.4,1.5,4.1],[17,-7.7,1.5,6.4],[20.8,-11.6,6.2,1.5],[6,-13,4.2,2.4],[24,8.8,4.5,1.5]],[[4,-6.8,'L'],[13,12.7,'line'],[22,4.4,'square'],[13,-4.3,'vertical'],[25,-4.5,'vertical',2]]);
 // Dunas do Sol — broad firing distances, two dune ridges and isolated oases.
 set(3,[[6,8.7,8.5,1.5],[17,-6.8,7.8,1.5],[24,5.8,2.8,2.8],[6,-13.8,3.2,2.4],[19,13.4,4.8,1.6]],[[8,-5.8,'square'],[13,11.5,'line'],[22,-12.2,'L'],[23,9.8,'line'],[10,-15.6,'line',2]]);
 // Lago de Cristal — staggered stepping-stone cover, alternating north/south paths.
 set(4,[[4.5,5.8,2.6,2.6],[10.8,9.4,2.7,2.7],[17.2,5.8,2.9,2.9],[23,-8.4,4.8,1.5],[10.4,-12.3,7,1.5],[20,13.2,1.5,3.5]],[[5,-9.5,'line'],[13.8,4.7,'square'],[25,5.5,'vertical'],[19,-6.2,'vertical'],[6,13.8,'line',2]]);
 // Órbita 7 — orbital ring fragments around a free central atrium.
 set(5,[[6.1,7.4,7,1.5],[13,11.2,1.5,5.1],[18.2,-8.4,7.4,1.5],[22.6,-4.8,1.5,4.3],[24,10.4,3,2.8],[5,-14,4.8,1.5]],[[5,-5.8,'line'],[11.5,5.4,'square'],[23,5.8,'vertical'],[16.4,-13.3,'line'],[13,14.2,'line',2]]);
 // Forte Real — paired bastions and open gates; flanks can sweep the central lane.
 set(6,[[7,6,7,1.5],[10.9,9.3,1.5,5.3],[18,-6.6,1.5,7.2],[22,-10.2,6,1.5],[6,-14.2,6,1.5],[24,8.5,2.7,2.7]],[[5,-6.3,'square'],[15,12.5,'line'],[23,4.5,'vertical'],[13,-11,'line'],[25,-5,'vertical',2]]);
 // Jardim Lunar — crescents represented by open stepped hedges and flank gardens.
 set(7,[[4.6,7,4.2,1.5],[8.2,10,1.5,4],[12.4,13.2,5.8,1.5],[17.6,-7.5,5.8,1.5],[21,-10.5,1.5,4.6],[25,7.2,2.5,2.5]],[[5,-7,'L'],[13.7,6.4,'square'],[23,12.8,'line'],[22,-5.2,'square'],[7,-14.8,'line',2]]);
 // Oásis do Eclipse — diagonal two-stage chokepoints plus wide rim routes.
 set(8,[[5,6,5.4,1.5],[13.6,8.8,1.5,6.2],[20,-5.8,5.8,1.5],[24,-9.3,1.5,4.2],[8,-12.8,6.2,1.5],[22,13.4,3.2,2.6]],[[6,-6,'line'],[17,12,'L'],[24,4.7,'square'],[15,-12.5,'line'],[6,14.3,'line',2]]);
 // The old SORTEP map portals and jump pads remain where they were, in metres.
 for(const i of [10,11]){const decor=(A.maps[i].features||[]).filter(f=>f.type===4||f.type===5);if(i===10)set(i,[[7,6,6.5,1.5],[13,-7.5,1.5,6],[22,6.2,6,1.5],[7,-13.7,6,1.5],[22,-13,2.4,2.4]],[[4,-6,'line'],[15,10.5,'square'],[24,10.3,'vertical'],[16,-13,'line']],[],decor);else set(i,[[4,5.6,5.2,1.5],[10.2,11.6,6,1.5],[17,-6,1.5,5.2],[21.4,-10.2,6,1.5],[24,6.8,2.5,2.5]],[[4,-7,'square'],[15,5.2,'line'],[24,12.5,'line'],[12,-13,'vertical']],[],decor);}
 // Porto Ímã: keep exact rails and their complete sweep corridor free.
 set(13,[[18,8,6,1.5],[23,-6.6,1.5,5.4],[6,13.7,5,1.5],[24,13,2.6,2.6]],[[17,-11.7,'line'],[23,4.5,'vertical'],[6,-12.8,'line']], [wall(-10,-9,5,2.3,{sinalRail:1}),wall(10,9,5,2.3,{sinalRail:-1})]);
 // Jardim de Vidro ice: keep both bridges and landing mouths unobstructed.
 set(14,[[16,0,1.5,5.2],[21,12.7,5.6,1.5],[23,-12.8,4.4,1.5],[25,-3,1.5,4.2]],[[15,-13.2,'line'],[24,4.5,'square'],[19,3.5,'vertical']]);
 // Pico retains its unbreakable central ridge; two generous detours remain.
 set(15,[[10,7,5,1.5],[19,-7.5,1.5,6],[24,7.5,5.2,1.5],[12,-13.8,5.4,1.5]],[[8,-5.5,'square'],[16,12,'line'],[24,-11.7,'vertical']],[wall(0,0,2.1,25,{sinalPeak:true})]);
 // Estação: shifting bridges and outer roads need clear landing pockets near x=±5.
 set(16,[[13,5,1.6,5.2],[19,-8,5.6,1.5],[24,8,1.5,4.4],[15,14.5,5.6,1.4]],[[10,-9.8,'square'],[22,4.5,'line'],[25,-12.5,'line']]);
 // Bosque Biolume: two paired searchable forest clearings (reveal rule retained).
 set(17,[[7,9,6,1.3],[16,-9.5,1.5,5.2],[22,7,5,1.4],[7,-14.3,6,1.5],[23,-13.4,2.4,2.4]],[[10,6,'square'],[10,-7,'L'],[18,9,'square'],[24,3.5,'vertical'],[17,-12,'line']]);
 // Porto de Âmbar: two crane-shaped traces kept clear for the captain chase.
 set(18,[[6,7,8,1.5],[10.6,9.7,1.5,4],[17,-7,5.6,1.5],[20.5,-10,1.5,4.8],[24,6,2.8,2.8]],[[8,-6,'square'],[16,12.7,'line'],[24,11,'vertical'],[21,-5,'square']]);
 // Jardim de Vidro neon: separate pane clusters, no river mechanics here.
 set(19,[[5,5.3,2.8,2.8],[10,9,7.5,1.5],[16.6,-6.1,2.8,2.8],[22,-9.3,1.5,7],[23,7,5.8,1.5],[8,-13.4,5.6,1.5]],[[5,-7.5,'L'],[14,6.7,'square'],[24,12.5,'line'],[15,-12.4,'line']]);
 // Devices have marked entry and safe, offset exit points; no endpoint is
 // inside a bush, wall, goal mouth or spawn area. Opposite devices mirror.
 const devices=(id,type,points)=>{const m=A.maps[id];m.features=m.features.filter(q=>q.type!==type);for(const [i,[x,z,tx,tz]] of points.entries())m.features.push({type,x,z,tx,tz,device800:true,pair800:i%2,deviceId800:i});};
 // Portal pairs open strategic flanking routes, never dead-end traps.
 devices(1,5,[[-23,0,21,0],[23,0,-21,0]]);
 devices(5,5,[[-16,0,18,0],[16,0,-18,0]]);
 devices(10,5,[[-16,0,18.5,0],[16,0,-18.5,0]]);
 devices(19,5,[[-24,0,21.5,0],[24,0,-21.5,0]]);
 // Trampolines launch toward a clear lane rather than through the goal.
 devices(2,4,[[-22,-3,-13,-3],[22,3,13,3]]);
 devices(4,4,[[-4,-3,-14,-3],[4,3,14,3]]);
 devices(7,4,[[-23,-2,-14,-2],[23,2,14,2]]);
 devices(11,4,[[0,-14,0,-5],[0,14,0,5]]);
 devices(17,4,[[-24,-2,-14,-2],[24,2,14,2]]);
 // Dense, connected hiding groves rather than single disconnected grass tufts.
 for(const [id,cx,cz] of [[0,20,3.6],[2,14,-13.5],[7,17,3.5],[17,10,6]]){
  const m=A.maps[id];for(const d of [-1,1])for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
   const x=d*(cx+i*1.6),z=d*(cz+j*1.6);if(Math.abs(x)>29||Math.abs(z)>16.7||m.blocks.some(b=>Math.abs(x-b.x)<b.w/2+1.1&&Math.abs(z-b.z)<b.h/2+1.1)||m.features.some(q=>Math.hypot(q.x-x,q.z-z)<1.48))continue;m.features.push({type:3,x,z});
  }
 }
 const temple=A.largeLayout800(12,16);A.maps[12].blocks=temple.walls;A.maps[12].features=temple.bushes;delete A.maps[12].near;
};
// Survival seats are spread around a perimeter, with team mates in tangent
// pairs/trios. The five original teams and IDs are unchanged. Every seat has
// independent room to move; no random seat can be blocked by a wall.
A.survivalSeats800=mode=>Array.from({length:A.capacity(mode)},(_,id)=>{
 const count=mode===1?10:5,team=A.team(mode,id),member=mode===1?0:Math.floor(id/5),members=mode===1?1:mode===7?2:3;
 const a=Math.PI*2*team/count-Math.PI/2,offset=(member-(members-1)/2)*4;
 const x=80*Math.cos(a),z=51*Math.sin(a);const norm=Math.hypot(80*Math.sin(a),51*Math.cos(a));
 return {x:x-80*Math.sin(a)/norm*offset,z:z+51*Math.cos(a)/norm*offset};
});
// A larger, authored grid of open compounds. Each map has its own local
// building grammar. Opposite compounds rotate together; the central altar,
// access lanes and perimeter seats never receive walls or bushes.
A.largeLayout800=(map,mode)=>{
 const walls=[],bushes=[],reserved=mode===16?A.ruinSpawns:A.survivalSeats800(mode);
 const keep=(x,z,w=0,h=0)=>Math.abs(x)+w/2<87&&Math.abs(z)+h/2<60&&Math.hypot(x,z)>9+Math.hypot(w,h)/2&&!reserved.some(p=>Math.abs(p.x-x)<w/2+5.5&&Math.abs(p.z-z)<h/2+5.5);
 const specs=[
 [[-6,-4,8,1.6],[5,-6,1.6,7],[6,5,5.5,1.6],[-5,6,2.8,2.8]], // grove breaks
 [[-6,-6,1.6,7],[5,-4,7,1.6],[-5,5,6,1.6],[6,6,1.8,4]], // staggered bars
 [[-6,-5,9,1.6],[-10,-1,1.6,6],[5,6,8,1.6],[9,2,1.6,5]], // broken courtyard corners
 [[-6,-6,9,1.5],[6,6,8,1.5],[-6,5,3,3],[6,-5,3,3]], // open dune ridges
 [[-7,-5,3,3],[0,-6,3,3],[7,1,3,3],[1,6,3,3],[-7,5,3,3]], // islands
 [[-5,-6,7,1.5],[7,-3,1.5,6],[5,6,7,1.5],[-7,3,1.5,6]], // ring gaps
 [[-7,-6,9,1.5],[-11,-2,1.5,6],[7,6,9,1.5],[11,2,1.5,6]], // bastions
 [[-6,-7,6,1.5],[-10,-3,1.5,5],[5,5,6,1.5],[8,8,2.7,2.7]], // stepped crescents
 [[-5,-6,7,1.5],[5,-2,1.5,5],[-5,5,6,1.5],[7,6,1.5,4]], // compound gates
 [[-7,-6,6,1.7],[-10,-2,1.7,6],[7,6,6,1.7],[10,2,1.7,6],[-2,6,3,3]] // temple
 ];
 const pattern=specs[map===12?9:map%9]||specs[0];
 const anchors=map===12?[-62,-31,0,31,62].flatMap(x=>[13,39].map(z=>[x,z])):[-70,-42,-14,14,42,70].flatMap(x=>[14,42].map(z=>[x,z]));
 const addWall=(x,z,w,h)=>{if(!keep(x,z,w,h)||walls.some(b=>Math.abs(b.x-x)<(b.w+w)/2+.7&&Math.abs(b.z-z)<(b.h+h)/2+.7))return;walls.push({x,z,w,h,id:walls.length})};
 for(const [j,[X,Z]] of anchors.entries()){
  const flip=(j+map)%2?1:-1;
  for(const [u,v,w,h] of pattern){for(const d of [1,-1])addWall((X+u*flip)*d,(Z+v*flip)*d,w,h)}
 }
 // Hand-planted bush pockets on each compound's two edges, not filling lanes.
 for(const [j,[X,Z]] of anchors.entries())for(const [u,v,type] of [[-9,3,3],[9,-3,3],[2,-9,2]])for(const [a,b] of [[0,0],[1.86,0],[0,1.86],[1.86,1.86]])for(const d of [1,-1]){
  const x=(X+(u+a)*((j+map)%2?1:-1))*d,z=(Z+(v+b)*((j+map)%2?1:-1))*d;
  if(!keep(x,z,1.5,1.5)||walls.some(w=>Math.abs(w.x-x)<w.w/2+1.05&&Math.abs(w.z-z)<w.h/2+1.05)||bushes.some(q=>Math.hypot(q.x-x,q.z-z)<1.8))continue;
  bushes.push({type,x,z});
 }
 return {walls,bushes};
};

// Safe exit resolution is deterministic and checks runtime collision objects.
A.deviceExit800=(s,x,z)=>{for(let d=0;d<=4;d+=.65)for(let i=0;i<(d?16:1);i++){const X=x+d*Math.cos(i*Math.PI/8),Z=z+d*Math.sin(i*Math.PI/8);if(Math.abs(X)<s.W-1&&Math.abs(Z)<s.H-1&&!A.solid(s,X,Z,.7)&&!A.blocked(s.map,X,Z,.7)&&!(A.maps[s.map].features||[]).some(q=>(q.type===4||q.type===5)&&Math.hypot(q.x-X,q.z-Z)<1.5))return {x:X,z:Z}}return null};
