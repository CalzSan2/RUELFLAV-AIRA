'use strict';
let queueRun=null;
function onlineHub(){
 if(window.localAira)return teamMenu()
 if(room?.party&&room.entered&&!room.live)return roomDetails(room);
 panel('network','Central Online','<section class="matchHero"><small>P2P • CONEXÃO DIRETA</small><h2>Encontre sua próxima partida</h2><p>Entre na fila e encontre outro jogador real automaticamente. Bots completam as vagas.</p><div class="matchMode"><b>'+A.mode(mode).name+'</b><span>'+(ranked?'Ranqueada':'Casual')+'</span>'+button('modes','Trocar modo')+'</div>'+button('matchsearch','BUSCAR PARTIDA','btn hot matchGo')+'</section><section class="matchHero"><h3>Jogue com amigos</h3>'+button('team','CRIAR OU ENTRAR EM EQUIPE','btn hot')+button('arenaLabSpectator','Modo espectador')+'</section>');
}
async function stopQueue(){const q=queueRun;queueRun=null;if(q){clearTimeout(q.timer);await window.airaDB.rpc('aira_queue_leave');}}
async function cancelMatchSearch(){const ecos=queueRun?.ecos;await stopQueue();if(ecos)return ecosMenu('',ecos.id);return onlineHub()}
async function searchMatch(ecos=null){if(window.localAira)return teamMenu();if(queueRun||room)return;if(!A.activeMode(mode)){mode=2;map=0;return modes()}if(ecos&&!A.ecosValid(ecos,mode))return ecosMenu();online=true;const q=queueRun={code:makeCode(),start:Date.now(),ecos,bucket:ecos?(ecos.id+'-'+ecos.stage):['6811',mode,ranked?1:0,rules.rapid?1:0,rules.power?1:0,rules.noSuper?1:0].join('-')};
 const tick=async()=>{if(queueRun!==q)return;if(q.ecos&&!A.ecosValid(q.ecos,mode)){await cancelMatchSearch();return}if(page!=='matchqueue'){await stopQueue();return;}const seconds=Math.floor((Date.now()-q.start)/1000);if(seconds>=90){await cancelMatchSearch();toast('Nenhum jogador encontrado. Tente novamente ou jogue com bots.');return;}panel('matchqueue','Buscando jogadores','<section class="matchHero"><div class="matchRadar"></div><h2>Procurando adversários…</h2><p>'+(q.ecos?A.ecosName(q.ecos)+' • '+A.mode(mode).name:A.mode(mode).name)+' • '+seconds+' s / 90 s</p><p>Aguardando outro jogador real</p>'+button('matchcancel','Cancelar busca','btn red')+'</section>',false);try{const {data,error}=await window.airaDB.rpc('aira_match',{b:q.bucket,c:q.code});if(queueRun!==q)return;if(error)throw error;if(data){queueRun=null;setTimeout(()=>window.airaDB.rpc('aira_queue_leave'),15000);openRoom(data.host,data.code,false,null,true,q.ecos);return;}q.timer=setTimeout(tick,2500);}catch(e){if(queueRun!==q)return;await cancelMatchSearch();toast('Fila indisponível: '+e.message);}};
 panel('matchqueue','Buscando jogadores','<p>Conectando à fila…</p>'+button('matchcancel','Cancelar','btn red'),false);tick();}

function teamMenu(){
 if(room){if(room.live)return toast('Você já está em partida.');if(room.entered)return roomDetails(room);return toast('Aguarde a conexão da sala.');}
 if(queueRun)return toast('Cancele a busca antes de criar uma equipe.');
 topoMode=false;online=true;if(!A.teamMode(mode)){mode=2;map=0;ranked=false;}
 panel('team','Equipe','<div class="team56"><section><small>01  /  LIDERAR</small><h2>Criar equipe</h2><p>Compartilhe o código da sala. Cada jogador escolhe seu Xunk no lobby e marca Pronto.</p><div class="teamMode56">'+icon(ranked?'trophy':A.mode(mode).icon)+'<div><b>'+(ranked?'Ranqueada':A.mode(mode).name)+'</b><br>'+(ranked?'6 vagas • 3 × 3':A.capacity(mode)+' vagas')+'</div></div>'+button('peer','Criar sala','btn hot')+'</section><section><small>02  /  PARTICIPAR</small><h2>Entrar com código</h2><p>Use o código enviado pelo líder para jogar ou assistir.</p><input id="roomcode" maxlength="14" autocomplete="off" aria-label="Código da sala" placeholder="AIRA-XXX.XXX"><div>'+button('join','Entrar','btn hot')+button('watch','Assistir')+'</div>'+button('arenaLabSpectator','Modo espectador e bots')+'</section></div>');
}
