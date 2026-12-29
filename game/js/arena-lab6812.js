'use strict';
// Browser-local match archive. Never synced with the account server.
const arenaLab6812=(()=>{
 const catalog=[
  {id:'stars',name:'Constelação',color:'#ffd36d',key:'games',goal:3,desc:'Estrelas douradas'},
  {id:'tidal',name:'Onda Lunar',color:'#70f3ff',key:'kills',goal:10,desc:'Ondas turquesa'},
  {id:'ember',name:'Chama Solar',color:'#ff9862',key:'supers',goal:15,desc:'Faíscas solares'},
  {id:'violet',name:'Portal Violeta',color:'#d0a1ff',key:'wins',goal:5,desc:'Anéis de luz violeta'}
 ];
 const unlocked=(p,id)=>!id||catalog.some(c=>c.id===id&&(Number(p.all?.[c.key])||0)>=c.goal);
 const named=id=>catalog.find(c=>c.id===id);
 const loadout=(p,k)=>unlocked(p,p.castCosmetics?.[k])?(p.castCosmetics?.[k]||''):'';
 let dbPromise=null;
 const db=()=>dbPromise??=new Promise((resolve,reject)=>{const r=indexedDB.open('aira-local-replays-6812',1);r.onupgradeneeded=()=>{r.result.createObjectStore('matches',{keyPath:'key'}).createIndex('account','account')};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
 const req=(r)=>new Promise((a,b)=>{r.onsuccess=()=>a(r.result);r.onerror=()=>b(r.error)});
 const account=()=>profile.accountId||'local';
 async function store(archive,owner=account()){
   if(!archive||archive.frames.length<2)return;
   const plain=new Blob([JSON.stringify(archive)],{type:'application/json'}),compressed=typeof CompressionStream==='function';
   const blob=compressed?await new Response(plain.stream().pipeThrough(new CompressionStream('gzip'))).blob():plain;
   if(blob.size>22*1024*1024)throw Error('Replay grande demais');
   const key=owner+':'+archive.id,d=await db(),tx=d.transaction('matches','readwrite'),o=tx.objectStore('matches');
   await req(o.put({key,account:owner,id:archive.id,meta:{...archive.meta,highlights:archive.highlights,seconds:archive.frames.at(-1).t-archive.frames[0].t},blob,compressed}));
   const all=await req(o.index('account').getAll(owner));all.sort((a,b)=>b.id.localeCompare(a.id));
   let total=0;
   for(const [i,r] of all.entries()){total+=r.blob.size;if(i>=4||total>32*1024*1024)await req(o.delete(r.key))}
   if(page==='arenaLabReplays')replays();
 }
 async function list(owner=account()){const d=await db(),arr=await req(d.transaction('matches').objectStore('matches').index('account').getAll(owner));return arr.sort((a,b)=>b.id.localeCompare(a.id))}
 async function read(key,owner=account()){if(!key.startsWith(owner+':'))return null;const d=await db(),r=await req(d.transaction('matches').objectStore('matches').get(key));if(!r||r.account!==owner)return null;const stream=r.compressed?r.blob.stream().pipeThrough(new DecompressionStream('gzip')):r.blob.stream();return JSON.parse(await new Response(stream).text())}
 async function remove(key){const owner=account();if(!key.startsWith(owner+':'))return;const d=await db();await req(d.transaction('matches','readwrite').objectStore('matches').delete(key));if(page==='arenaLabReplays')replays()}
 const num=n=>Math.max(0,Math.round(Number(n)||0)).toLocaleString('pt-BR');
 const time=n=>Math.floor(Math.max(0,n)/60)+':'+String(Math.floor(Math.max(0,n)%60)).padStart(2,'0');
 function menu(){
  panel('arenaLab','CENTRAL DE ARENA','<section class="lab6812"><h2>Treine, assista, reveja</h2><p>Seu desempenho e seus melhores lances. Sem mudar as regras de batalha.</p><div class="labGrid6812">'+
    button('arenaLabTraining','<b>🎯 Treinamento</b><span>Bonecos e estatísticas de dano</span>','labCard6812')+
    button('arenaLabReplays','<b>▶ Replays</b><span>Partidas completas e melhores momentos neste PC</span>','labCard6812')+
    button('arenaLabSpectator','<b>◉ Espectador</b><span>Assista uma sala por código ou bots locais</span>','labCard6812')+
    button('arenaLabCosmetics','<b>✦ Efeitos especiais</b><span>Desbloqueie e equipe visuais de ataque e Super</span>','labCard6812')+'</div></section>');
 }
 function trainingMenu(){
  const hero=profile.hero;
  panel('arenaLabTraining','Laboratório de combate','<section class="lab6812"><h2>Teste qualquer carga de golpes</h2><p>Três bonecos de treino com vida alta, reaparecimento e distâncias diferentes. Sem ganhos de perfil. Esc abre a seleção de Xunk, nível e skin. Em equipe, abre o treino da sala.</p>'+button('arenaLabTrain:'+hero,'Iniciar treino com '+esc25(A.heroes[hero].name),'btn hot')+button('arenaLab','Voltar')+'</section>');
 }
 function spectatorMenu(){
  panel('arenaLabSpectator','Espectador','<section class="lab6812"><h2>AO VIVO • Sala privada</h2><p>Peça o código da sala ao anfitrião. É necessário que a partida permita espectadores; conexão depende da rede. Não há recompensas ou comandos de jogador.</p><label>Código da sala<input id="labRoom6812" maxlength="14" placeholder="AIRA-XXX.XXX" autocomplete="off"></label>'+button('arenaLabWatch','Assistir sala','btn hot')+'<hr><h2>SIMULAÇÃO LOCAL</h2><p>Assista partidas de bots sem internet. Tab troca o Xunk observado, Esc sai da simulação.</p><div class="labGrid6812">'+[2,3,22,24].map(id=>button('arenaLabBots:'+id,esc25(A.mode(id).name),'btn')).join('')+'</div>'+button('arenaLab','Voltar')+'</section>');
 }
 async function replays(){
  const owner=account();panel('arenaLabReplays','Replays locais','<section class="lab6812"><h2>Arquivo de partidas</h2><p>Registra cenas 3D reais de até quatro partidas concluídas neste navegador. Pênaltis 3D não são reproduzidos; lances do tempo normal permanecem disponíveis. Não grava voz/chat, nem envia para a nuvem.</p><div id="labReplays6812">Carregando...</div>'+button('arenaLab','Voltar')+'</section>');
  try{const records=await list(owner);if(page!=='arenaLabReplays'||owner!==account())return;
   el('labReplays6812').innerHTML=records.length?records.map(r=>{const m=r.meta,key=r.key;return '<article class="labReplay6812"><h3>'+esc25(m.mode)+' • '+esc25(m.map)+'</h3><p>'+esc25(m.result)+' • '+time(m.seconds)+' • '+esc25(new Date(m.date).toLocaleString('pt-BR'))+'</p><div>'+button('arenaLabPlay:'+key,'Partida completa','btn hot')+(m.highlights||[]).map((h,i)=>button('arenaLabHighlight:'+key+'~'+i,esc25(h.title)+' • '+time(h.at),'btn')).join('')+button('arenaLabDelete:'+key,'Excluir','btn red')+'</div></article>'}).join(''):'<p>Nenhum replay salvo. Termine uma partida para começar seu arquivo.</p>';
  }catch{if(page==='arenaLabReplays'&&el('labReplays6812'))el('labReplays6812').textContent='O armazenamento local está indisponível neste navegador.'}
 }
 function cosmetics(){
  const p=profile,labels={games:'partidas completas',kills:'abates',supers:'Supers usados',wins:'vitórias'};
  const section=k=>'<h3>'+(k==='attack'?'Ataque básico':'Super')+'</h3><div class="labGrid6812">'+button('arenaLabEquip:'+k+'~','Padrão'+(loadout(p,k)?'':' ✓'),'btn')+catalog.map(c=>{const ready=unlocked(p,c.id),chosen=loadout(p,k)===c.id;return '<div class="labCard6812"><b style="color:'+c.color+'">✦ '+c.name+'</b><span>'+c.desc+'</span><small>'+num(p.all?.[c.key])+' / '+c.goal+' '+labels[c.key]+'</small>'+button('arenaLabEquip:'+k+'~'+c.id,chosen?'✓ Equipado':ready?'Equipar':'Bloqueado','btn',!ready||chosen)+'</div>'}).join('')+'</div>';
  panel('arenaLabCosmetics','Efeitos especiais','<section class="lab6812"><p>Desbloqueios por desempenho da conta. Escolha independente da skin e dos impactos. Efeitos são cosméticos pessoais: só aparecem na sua tela, sem alteração de dano, alcance ou colisão.</p>'+section('attack')+section('super')+button('arenaLab','Voltar')+'</section>');
 }
 function setupTraining(s){
  if(!s.practice||s.school60||s.penaltyPractice)return;
  const human=s.players[0],base=s.players[1];
  if(!human||!base)return;
  s.labTraining=true;
  // Reuse legal actor rigs, combat, hit boxes and respawning.
  for(let i=1;i<=3;i++){const d=i===1?base:JSON.parse(JSON.stringify(base));if(i>1)s.players.push(d);
   Object.assign(d,{id:i,team:1,name:'Boneco '+i,hero:1,skin:0,bot:true,max:100000,hp:100000,brain:null});
   A.spawn(s,d);Object.assign(d,{x:2.5+(i-1)*5,z:(i-2)*4,angle:Math.PI,spawnShield:0,rest:999});A.land(s,d);
  }
  s.walls=[];s.bushes=[];s.boxes=[];s.cubes=[];
  return s;
 }
 let label=null,stats=null;
 function start(s,id){stats=null;label?.remove();label=null;if(s.practice||s.teamPractice)stats={t:s.t,damage:s.players[id]?.damage||0,shots:0,casts:s.players[id]?.casts||0,lastShot:s.players[id]?.shotIndex||0,next:0};}
 function reset(){label?.remove();label=null;stats=null}
 function step(s,id){
   if(s.spectatorLocal&&s.winner===null)return makeLabel('SIMULAÇÃO LOCAL • Tab troca o jogador • Esc sai',s.t);
   if(s.labTraining){for(const d of s.players.slice(1)){if(!d.dead)d.rest=999;else if(d.dead<=.05){A.spawn(s,d);Object.assign(d,{x:2.5+(d.id-1)*5,z:(d.id-2)*4,rest:999});A.land(s,d)}}}
   if(!(s.labTraining||s.teamPractice)||!stats)return;
   const p=s.players[id];if(!p)return;
   const incoming=Number(p.damage)||0;const current=Number(p.shotIndex)||0;
   // Hit batches are derived from real damage changes, not fictional accuracy.
   if(current>stats.lastShot)stats.shots+=current-stats.lastShot;stats.lastShot=current;
   if(s.t<stats.next)return;stats.next=s.t+.25;
   const elapsed=Math.max(0,s.t-stats.t),damage=Math.max(0,incoming-stats.damage),dps=elapsed?damage/elapsed:0;
   makeLabel('TREINO '+(s.teamPractice?'EM EQUIPE':'LIVRE')+' • Dano '+num(damage)+' • DPS '+num(dps)+' • Ataques '+num(stats.shots)+' • Supers '+num(p.casts-stats.casts)+' • '+time(elapsed),s.t);
 }
 function makeLabel(text,t){if(!label){label=document.createElement('div');label.className='labHud6812';document.body.append(label)}if(label.textContent!==text)label.textContent=text;}
 function resetDummies(){if(!activeGame?.labTraining||!paused||room)return;const s=activeGame;for(const d of s.players.slice(1)){A.spawn(s,d);Object.assign(d,{x:2.5+(d.id-1)*5,z:(d.id-2)*4,rest:999});A.land(s,d)}toast('Bonecos reposicionados') }
 function restartStats(){if(activeGame&&(activeGame.labTraining||activeGame.teamPractice)){start(activeGame,myId);step(activeGame,myId);toast('Estatísticas zeradas');}}
 function castVisual(s,p,o,object,t){
  if(p.id!==myId||room?.watch||room?.bench||s.spectatorLocal||!o.a.visible)return;
  const superAge=t-(p.cast54?.at??-99),isSuper=superAge>=0&&superAge<.66,attackAge=.48-(p.casting||0);
  if(!isSuper&&!(p.casting>0))return;
  const k=isSuper?'super':'attack',c=named(loadout(profile,k));if(!c)return;
  const u=A.clamp((isSuper?superAge/.66:attackAge/.48),0,1),count=settings.quality==='Baixa'?4:8;
  const r=isSuper?.45+u*1.9:.35+u*.85,baseY=isSuper?.15:.75;
  for(let i=0;i<count;i++){
   const a=isSuper?i*Math.PI*2/count+t*2:p.angle+(i-(count-1)/2)*.15;
   const kind=c.id==='stars'?'gem':c.id==='tidal'?'orb':c.id==='ember'?'cone':'cyl';
   const m=object('castCosmetic6812:'+p.id+':'+k+':'+c.id+':'+i,kind,c.color,p.x+Math.cos(a)*r,baseY+Math.sin(u*Math.PI)*(.25+i%2*.15),p.z+Math.sin(a)*r,.17*(1-u)+.04,true);
   m.rotation.y=a;if(c.id==='violet')m.scale.y*=.25;else if(c.id==='ember')m.scale.y*=1.7;
  }
 }
 async function action(k,v){
  if(!k.startsWith('arenaLab'))return false;
  try{
   if(k==='arenaLab')menu();else if(k==='arenaLabTraining')trainingMenu();else if(k==='arenaLabReplays')await replays();else if(k==='arenaLabSpectator')spectatorMenu();else if(k==='arenaLabCosmetics')cosmetics();
   else if(k==='arenaLabTrain'){if(activeGame||room&&!room.party)return toast('Saia da partida ou sala antes do treino');const id=Number(v);playTrial651(id,profile.skins[id]||0,map)}
   else if(k==='arenaLabWatch'){if(room||activeGame)return toast('Saia da sala antes de assistir');openRoom(false,parseCode(el('labRoom6812').value),true)}
   else if(k==='arenaLabBots'){if(room||activeGame)return toast('Saia da equipe ou partida');const id=Number(v);if(![2,3,22,24].includes(id))return;online=false;const s=A.create(id,A.sportsMap(id,Math.floor(Math.random()*9)),[],false);s.spectatorLocal=true;startGame(s,s.players[0].id)}
   else if(k==='arenaLabEquip'){const [type,id]=v.split('~');if(!['attack','super'].includes(type)||!unlocked(profile,id))return toast('Efeito bloqueado');(profile.castCosmetics??={})[type]=id;A.save('profile',profile);cosmetics()}
   else if(k==='arenaLabPlay'||k==='arenaLabHighlight'){const [key,i]=v.split('~');const archive=await read(key);if(page!=='arenaLabReplays'||!archive)return;replay652.openArchive(archive,k==='arenaLabHighlight'?Number(i):null)}
   else if(k==='arenaLabDelete'){await remove(v);toast('Replay excluído')}
   else if(k==='arenaLabResetStats')restartStats();else if(k==='arenaLabResetDummies')resetDummies();
  }catch(e){console.warn('Arena Lab',e);toast(e.message||'Não foi possível concluir')}
  return true;
 }
 return {menu,action,store,list,read,remove,setupTraining,start,reset,step,castVisual,unlocked};
})();
