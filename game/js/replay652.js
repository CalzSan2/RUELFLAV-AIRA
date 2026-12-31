'use strict'
// Local presentation only. Hold a few seconds of poses, never record video or send replay data.
const replay652=(()=>{
 let frames=[],highlight=null,lastGoal='',lastKO=-1,clip=null,player=null,archiveFrames=[],archiveSize=0,archiveEvery=.28,highlights=[],archiveOwner=null
 const sources=['players','shots','fx','storms','drops','doors','clones','boxes','cubes','tiles','vaults','walls','floor','sinalPassages','sinalBridges','pulsoBridges']
 const copy=o=>({...o})
 function reset(){
  close()
  frames=[];lastGoal='';lastKO=-1;highlight=clip=null;archiveFrames=[];archiveSize=0;archiveEvery=.28;highlights=[];archiveOwner=profile.accountId||'local'
 }
 function sample(s){
  // Full real rendering state, stripped of identity, input and simulation internals.
  const excluded=new Set(['accountId','clanId','clan','entry','rejoin','pid','email','password','brain','memory','ticket','returnTicket','rushHits','queued','inputs','chat','token','secretEntitlement','net','profile','sourceKey','sessionToken','auth','authToken']);
  const out=JSON.parse(JSON.stringify(s,(k,v)=>excluded.has(k)?undefined:typeof v==='number'&&!Number.isInteger(v)?Math.round(v*1000)/1000:v));
  for(const p of out.players)p.name='Xunk '+(p.id+1)+' · '+(A.heroes[p.hero]?.name||'');
  return out;
 }
 function archiveRecord(s,final=false){
  const last=archiveFrames.at(-1);
  if(last&&s.t<=last.t)return;
  if(last&&s.t-last.t<archiveEvery&&!final)return;
  const state=sample(s),bytes=JSON.stringify(state).length;
  archiveFrames.push(state);archiveSize+=bytes;
  // Preserve the entire timeline by reducing older and future sampling density.
  while(archiveFrames.length>1150||archiveSize>13*1024*1024){
   if(archiveFrames.length<3)break;
   const end=archiveFrames.at(-1);
   archiveFrames=archiveFrames.filter((_,i)=>i%2===0);
   if(archiveFrames.at(-1)!==end)archiveFrames.push(end);
   archiveEvery*=2;archiveSize=archiveFrames.reduce((n,f)=>n+JSON.stringify(f).length,0);
  }
 }
 function record(s,final=false){
  if(!renderer||s.practice||s.teamPractice||s.story!=null||s.penalties||s.t<0)return
  archiveRecord(s,final)
  const last=frames[frames.length-1],goalKey=s.mode===2&&s.goalPause>0?s.score.join('-'):''
  const goal=goalKey&&lastGoal!==goalKey&&s.players[s.goalScorer]
  const ko=s.lastKO&&s.lastKO.t>lastKO&&s.lastKO
  if(last&&s.t<=last.t&&!final)return
  if(last&&s.t-last.t<.065&&!goal&&!ko&&!final)return
  if(last&&last.t===s.t)frames.pop()
  if(last&&s.t<last.t)return
  const frame=archiveFrames.at(-1)?.t===s.t?archiveFrames.at(-1):sample(s)
  frames.push(frame)
  while(frames.length>65||frames[0].t<s.t-4.1)frames.shift()
  if(ko)lastKO=ko.t
  if(goal)lastGoal=goalKey
  if(goal||ko){const item={kind:goal?'goal':'ko',title:goal?'Gol':'Abate',at:s.t,id:goal?s.goalScorer:(ko.by>=0?ko.by:ko.id),victim:goal?null:ko.id,point:copy(goal?(s.goalBall||s.ball):ko)};highlights.push(item);if(highlights.length>12){const i=highlights.findIndex(h=>h.kind==='ko');highlights.splice(i>=0?i:0,1)}}
  if(goal||ko&&highlight?.kind!=='goal'){
   const id=goal?goal.id:ko.by>=0?ko.by:ko.id
   const victim=goal?null:ko.id
   highlight={kind:goal?'goal':'ko',at:s.t,id,victim,point:goal?copy(s.goalBall||s.ball):copy(ko),
    frames:frames.filter(f=>f.t>=s.t-3.45)}
  }else if(highlight&&s.t-highlight.at<.72)highlight.frames.push(frame)
 }
 function finish(s,me){
  record(s,true)
  const id=Date.now().toString()+'-'+Math.random().toString(36).slice(2,7);
  if(archiveFrames.length>1){
   const archive={id,frames:archiveFrames,highlights:highlights.slice(),meta:{date:Date.now(),mode:A.mode(s.mode,s.day).name,map:A.maps[s.map]?.name||'Arena',result:s.spectatorLocal||room?.watch?'Assistida':s.winner===-1?'Empate':s.winner===me.team?'Vitória':'Derrota',player:me.id}};
   arenaLab6812.store(archive,archiveOwner).catch(()=>toast('Replay não salvo: armazenamento local indisponível.'));
  }
  archiveFrames=[];archiveSize=0;
  clip=highlight?.frames.length>1?highlight:{kind:'end',id:me.id,at:frames.at(-1)?.t,frames}
  frames=[];highlight=null
  if(!renderer||clip.frames.length<2||clip.frames.at(-1).t-clip.frames[0].t<.18){clip=null;return ''}
  const f=clip.frames.at(-1)
  clip.start=clip.frames[0].t;clip.length=f.t-clip.start
  const name=id=>cleanName(f.players[id]?.name||'')
  clip.title=clip.kind==='goal'?'Último gol':clip.kind==='ko'?'Último abate':'Reta final'
  clip.label=clip.kind==='goal'?name(clip.id)+'  •  '+f.score.join(' × '):clip.kind==='ko'&&clip.id!==clip.victim?name(clip.id)+'  ›  '+name(clip.victim):name(clip.id)
  return button('replay652','▶　Rever lance  ·  '+clip.title,'btn replayBtn652')
 }
 const clamp=n=>Math.min(1,Math.max(0,n))
 const lerp=(a,b,u)=>a+(b-a)*u
 function blend(p,q,v){
  if(!q||p.dead!==q.dead||Math.hypot(q.x-p.x,q.z-p.z)>5)return {...p}
  const o={...p,x:lerp(p.x,q.x,v),z:lerp(p.z,q.z,v)}
  if(Number.isFinite(q.angle+p.angle))o.angle=p.angle+Math.atan2(Math.sin(q.angle-p.angle),Math.cos(q.angle-p.angle))*v
  for(const k of ['time','life','flash','casting','dash'])if(Number.isFinite(p[k]+q[k])&&q[k]<=p[k])o[k]=lerp(p[k],q[k],v)
  return o
 }
 function frameAt(t){
  const fs=clip.frames
  let lo=0,hi=fs.length-1;while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(fs[mid].t<=t)lo=mid;else hi=mid-1}const i=lo
  const a=fs[i],b=fs[i+1]||a,v=b.t===a.t?0:clamp((t-a.t)/(b.t-a.t))
  const out={...a,t,ball:blend(a.ball,b.ball,v),players:a.players.map((p,j)=>blend(p,b.players[j],v))}
  for(const key of ['shots','fx','drops']){
   const to=new Map((b[key]||[]).map(o=>[o.id,o]))
   out[key]=(a[key]||[]).map(o=>blend(o,to.get(o.id),v))
  }
  return out
 }
 function lens(f,me,u){
  const goal=clip.kind==='goal',victim=f.players[clip.victim]
  const lock=goal?(f.players[f.ball.owner]||f.ball):victim||me
  const target=(lock.dead?clip.point:lock)||me
  const distance=Math.hypot(me.x-target.x,me.z-target.z)
  const mix=goal?.84:.5
  const x=viewCenter.x=lerp(me.x,target.x,mix),z=viewCenter.z=lerp(me.z,target.z,mix)
  const top=player.high
  const yaw=top?0:(goal?(clip.point.x>0?-1:1):1)*(.17+.62*u)
  const span=top?28:Math.min(36,Math.max(13,10+distance*(goal?1.8:1.2)))-1.15*Math.exp(-(((f.t-clip.at)/.48)**2))
  floorScale=Math.min(innerWidth/span,innerHeight/(span*.68))
  camera.right=innerWidth/(2*floorScale);camera.left=-camera.right
  camera.top=innerHeight/(2*floorScale);camera.bottom=-camera.top
  camera.position.set(x+Math.sin(yaw)*24,top?53:19+5*Math.cos(u*Math.PI),z+Math.cos(yaw)*(top?10:24))
  camera.lookAt(x,.85,z);camera.updateProjectionMatrix()
 }
 function close(){
  if(!player)return
  const {box,raf}=player;player=null;cancelAnimationFrame(raf)
  el('game').insertBefore(el('field'),el('hud'))
  box.close();box.remove()
 }
 function openArchive(archive,highlightIndex){
  if(activeGame||player||page!=='arenaLabReplays'||!archive?.frames||archive.frames.length<2)return;
  const h=highlightIndex==null?null:archive.highlights?.[highlightIndex];
  if(highlightIndex!=null&&!h)return;
  let frames=archive.frames;
  if(h){const a=h.at-4,b=h.at+2;let start=frames.findIndex(f=>f.t>=a);if(start<0)start=0;let end=frames.findIndex(f=>f.t>b);if(end<0)end=frames.length;frames=frames.slice(Math.max(0,start-1),Math.min(frames.length,end+1));if(frames.length<2)frames=archive.frames}
  const first=frames[0],last=frames.at(-1);
  clip={kind:h?.kind||'end',at:h?.at||first.t,id:h?.id??archive.meta.player,victim:h?.victim,point:h?.point,frames,start:first.t,length:last.t-first.t,title:h?.title||'Partida completa',label:archive.meta.mode+' • '+archive.meta.map};
  if(clip.length<=0)return;
  resetMotion();arena(first);open(true);
 }
 function open(fromArchive=false){
  if(!clip||player||page!==(fromArchive?'arenaLabReplays':'result')||activeGame)return
  const box=document.createElement('dialog')
  box.id='replay652'
  box.innerHTML='<header><div><small>◉　REPLAY　 /　 '+esc25(clip.title)+'</small><h2>'+esc25(clip.label)+'</h2></div><button class="btn" id="back652">Voltar　×</button></header><footer><div class="slider652"><i id="mark652" title="Momento do lance"></i><input id="seek652" type="range" aria-label="Posição do replay" min="0" max="1000" value="0"></div><div><button class="btn" id="back5Talk">−5 s</button><button class="btn" id="forward5Talk">+5 s</button><button class="btn hot" id="play652">Pausar</button><strong id="time652"></strong><button class="btn" id="speed652">0,5×</button><button class="btn" id="angle652"></button></div></footer>'
  document.body.append(box);box.prepend(el('field'))
  el('mark652').hidden=clip.kind==='end'
  el('mark652').style.left=(100*clamp((clip.at-clip.start)/clip.length))+'%'
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const v=player={box,high:reduced,paused:false,speed:fromArchive?1:.5,elapsed:0,last:performance.now(),dirty:true}
  const seek=el('seek652'),play=el('play652'),angle=el('angle652'),speed=el('speed652')
  const label=()=>{play.textContent=v.elapsed>=clip.length?'Repetir':v.paused?'Continuar':'Pausar';angle.textContent=v.high?'Câmera aérea':'Câmera orbital'}
  box.oncancel=e=>{e.preventDefault();close()}
  el('back652').onclick=close
  box.addEventListener('pointerdown',e=>{if(e.target===box)el('play652').click()})
  play.onclick=()=>{
    if(v.elapsed>=clip.length){v.elapsed=0;v.paused=false}
    else v.paused=!v.paused
    label()
  }
  angle.onclick=()=>{v.high=!v.high;v.dirty=true;label()}
  speed.onclick=()=>{v.speed=v.speed===1?.25:v.speed*2;speed.textContent=String(v.speed).replace('.',',')+'×'}
  el("back5Talk").onclick=()=>{v.elapsed=Math.max(0,v.elapsed-5);v.dirty=true;label()};el("forward5Talk").onclick=()=>{v.elapsed=Math.min(clip.length,v.elapsed+5);v.dirty=true;label()};
  seek.oninput=()=>{v.elapsed=clip.length*seek.value/1000;v.dirty=true;label()}
  box.showModal();label()
  function tick(now){
   if(player!==v)return
   if(page!==(fromArchive?'arenaLabReplays':'result')||activeGame||!box.open)return close()
   const dt=Math.max(0,Math.min(.12,(now-v.last)*.001));v.last=now
   if(!v.paused||v.dirty||v.width!==innerWidth||v.height!==innerHeight){
    if(!v.paused)v.elapsed=Math.min(clip.length,v.elapsed+dt*v.speed)
    v.dirty=false
    const u=v.elapsed/clip.length,f=frameAt(clip.start+v.elapsed)
    const me=f.players[clip.id]||f.players[0]
    if(v.width!==innerWidth||v.height!==innerHeight){resize();v.width=innerWidth;v.height=innerHeight}
    lens(f,me,u)
    motion.time=f.t;motion.frame=performance.now()-1000*dt*v.speed
    try{render(f,me,{},false,true)}catch(err){console.error(err);close();toast('Não foi possível reproduzir este lance.');return}
    seek.value=Math.round(u*1000);el('time652').textContent=v.elapsed.toFixed(1)+' / '+clip.length.toFixed(1)+' s'
    if(v.elapsed>=clip.length){v.paused=true;label()}
   }
   v.raf=requestAnimationFrame(tick)
  }
  v.raf=requestAnimationFrame(tick)
 }
 window.addEventListener('keydown',e=>{
  if(!player)return
  if(e.key==='Escape'){e.preventDefault();close()}
  else if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();el('play652').click()}
  e.stopImmediatePropagation()
 },true)
 return {open,openArchive,close,reset,record,finish}
})()
