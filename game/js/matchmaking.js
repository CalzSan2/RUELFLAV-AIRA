'use strict';
let queueRun=null;
function onlineHub(){
 if(window.localAira)return teamMenu()
 if(room?.party&&room.entered&&!room.live)return roomDetails(room);
 panel('network','Central Online','<section class="matchHero"><small>SUPABASE REALTIME • MULTIPLAYER</small><h2>Encontre sua próxima partida</h2><p>Entre na fila e encontre outro jogador real automaticamente. Bots completam as vagas.</p><div class="matchMode"><b>'+A.mode(mode).name+'</b><span>'+(ranked?'Ranqueada':'Casual')+'</span>'+button('modes','Trocar modo')+'</div>'+button('matchsearch','BUSCAR PARTIDA','btn hot matchGo')+'</section><div class="matchServices">'+button('friends','👥 Amigos','btn')+button('profile','👤 Meu perfil','btn')+button('donations','🎁 Doações','btn')+button('club','🏆 Clube','btn')+'</div><section class="matchHero"><h3>Jogue com amigos</h3>'+button('team','CRIAR OU ENTRAR EM EQUIPE','btn hot')+'</section><small>Os serviços sociais existentes podem exigir conexão com o destinatário. A fila busca jogadores do mesmo modo.</small>');
}
async function stopQueue(){const q=queueRun;queueRun=null;if(q){clearTimeout(q.timer);await window.airaDB.rpc('aira_queue_leave');}}
async function cancelMatchSearch(){const event=queueRun?.bucket==='topo-v1';await stopQueue();if(event){topoMode=false;return topoMenu()}return onlineHub()}
async function searchMatch(){if(window.localAira)return teamMenu();if(queueRun||room)return;online=true;const q=queueRun={code:makeCode(),start:Date.now(),bucket:topoMode?'topo-v1':[mode,ranked?1:0,rules.rapid?1:0,rules.power?1:0,rules.noSuper?1:0].join('-')};
 const tick=async()=>{if(queueRun!==q)return;if(page!=='matchqueue'){await stopQueue();return;}const seconds=Math.floor((Date.now()-q.start)/1000);if(seconds>=90){await cancelMatchSearch();toast('Nenhum jogador encontrado. Tente novamente ou jogue com bots.');return;}panel('matchqueue','Buscando jogadores','<section class="matchHero"><div class="matchRadar"></div><h2>Procurando adversários…</h2><p>'+(q.bucket==='topo-v1'?'De Olho no Topo':A.mode(mode).name)+' • '+seconds+' s / 90 s</p><p>Aguardando outro jogador real</p>'+button('matchcancel','Cancelar busca','btn red')+'</section>',false);try{const {data,error}=await window.airaDB.rpc('aira_match',{b:q.bucket,c:q.code});if(queueRun!==q)return;if(error)throw error;if(data){queueRun=null;setTimeout(()=>window.airaDB.rpc('aira_queue_leave'),15000);openRoom(data.host,data.code,false,null,true);return;}q.timer=setTimeout(tick,2500);}catch(e){if(queueRun!==q)return;await cancelMatchSearch();toast('Fila indisponível: '+e.message);}};
 panel('matchqueue','Buscando jogadores','<p>Conectando à fila…</p>'+button('matchcancel','Cancelar','btn red'),false);tick();}

function teamMenu(){
 if(room){if(room.live)return toast('Você já está em partida.');if(room.entered)return roomDetails(room);return toast('Aguarde a conexão da sala.');}
 if(queueRun)return toast('Cancele a busca antes de criar uma equipe.');
 topoMode=false;online=true;
 panel('team','Equipe online','<section class="matchHero"><small>'+(window.localAira?'SALA P2P':'SUPABASE REALTIME')+'</small><h2>Jogue com seus amigos</h2><p>Crie uma sala privada e compartilhe o código com seus amigos.</p>'+button('peer','CRIAR SALA','btn hot matchGo')+'</section><section class="matchHero"><h3>Entrar em uma equipe</h3><input id="roomcode" maxlength="14" placeholder="AIRA-XXX.XXX"><div class="row">'+button('join','Entrar na sala','btn hot')+button('watch','Assistir')+'</div></section>'+(window.localAira?'':button('network','Voltar à Central Online')));
}
