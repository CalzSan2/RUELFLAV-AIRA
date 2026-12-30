'use strict'
A.chapters=[
 ['A bússola partida','dojo','Uma ilha caiu para cima. Finn seguiu o rastro enquanto as outras ilhas começavam a tremer.'],
 ['O pacto das ruínas','ruinas','A mensagem veio de outro céu. Atrás do portal, alguém batia três vezes e esperava resposta.'],
 ['Do outro lado','castelo','O reino perdeu as cores. Cada golpe dado em Aira acendia uma janela do castelo.'],
 ['Um segundo eterno','espaco','Tik Tak guardou o último segundo antes da colisão. Agora o instante está se partindo.'],
 ['A forja sem sol','vulcao','Abaixo das ilhas, uma fornalha queima as lembranças dos Xunks para alimentar o portal.'],
 ['O nome do céu','ruinas','Dois mundos disputam a mesma fonte. Só resta uma tentativa de separá-los sem apagar ninguém.']
]
// Nome, modo, mapa, interlocutor, fala, resposta de Finn.
A.story=[
 ['Correio perdido',0,0,1,'Finn, esta carta foi escrita amanhã. É sua letra!','Leve o motor para o correio. Vou procurar a outra metade.'],
 ['Três batidas',9,10,11,'O drone repete as batidas da porta do meu mundo.','Vamos acertar a sequência antes que ele fuja.'],
 ['A cor que faltava',4,7,2,'Onde pisamos, a ilha se lembra da própria cor.','Então vamos pintar um caminho para casa.'],
 ['Premiado',10,3,5,'Tem uma recompensa absurda pelo seu motor.','Vou seguir as moedas até quem pagou.'],
 ['A mão do mar',11,11,14,'Roubei o motor para impedir que o mar desabasse.','Me solte, Bolho. Podemos segurar o céu juntos.'],
 ['Dois faróis',5,11,6,'Desenhei um segundo farol. Os dois precisam brilhar juntos.','Vou ao primeiro. Proteja a outra ponta.'],
 ['Dojô suspenso',2,10,11,'Na minha terra a chave de um portal é redonda.','Acho que sei onde encaixá-la.'],
 ['A senha',3,6,7,'Orbe ouve tudo. Só a última equipe em pé pode falar.','Vamos ganhar tempo para Jone decifrar a mensagem.'],
 ['Fronteiras',13,11,9,'Guarde os três selos ou o portal vai arrancar minhas dobradiças!','Cada bandeira segura um pedaço da ponte.'],
 ['O guarda de metal',11,1,1,'Minhas máquinas esqueceram a ordem de parar.','Vou desligar o comandante. Salve as pequenas.'],
 ['O outro céu',6,10,11,'Entre dois pulsos dá para ouvir o meu bairro inteiro.','Fique na luz. Ninguém vai ficar para trás.'],
 ['Ecos',14,11,15,'Gravei os poderes dos guardas. Eles passam de mão em mão.','Vou usar o próprio sinal deles para abrir a muralha.'],
 ['Campo minado',15,6,17,'O castelo cai de fora para dentro. Não pare!','Vou procurar a última pedra firme.'],
 ['O mensageiro',0,10,8,'A resposta de amanhã está nestes fragmentos.','Entrego cada um. Mantenha a passagem aberta.'],
 ['O duelo de Wey',11,11,17,'Se quer que eu atravesse, prove que seu mundo aguenta meu arco-íris.','Lute comigo hoje. Amanhã lutaremos lado a lado.'],
 ['Horas quebradas',9,5,12,'Os ponteiros viraram drones. Acerte-os para voltar a andar.','Engraçado. Sempre achei que tempo era coisa de esperar.'],
 ['Dois sóis',5,8,5,'Uma estrela para cada mundo. Nenhuma acende sozinha.','Você segura o norte, eu fico no sul.'],
 ['Taxa de passagem',10,7,15,'Cada abate compra um segundo. Quanto vale a sua pressa?','O bastante para atravessar antes de você.'],
 ['Reflexos',14,4,12,'O relógio reconhece o poder de quem o construiu.','Vou pegar uma habilidade emprestada.'],
 ['O minuto zero',11,5,12,'Se o tempo voltar a correr, as ilhas vão colidir.','Se ele não voltar, nunca poderemos mudar isso.'],
 ['Cinzas',13,8,3,'Três válvulas aliviam a pressão do núcleo.','Deixe as pontes comigo, Brasa.'],
 ['Lava em jogo',2,3,3,'O núcleo está quente demais para carregar longe.','Passe rápido. A saída é do outro lado.'],
 ['A última tinta',4,1,6,'Desenhei uma rota de fuga, mas apagaram o mapa.','Pinte outra vez. Eu cubro as bordas.'],
 ['O abismo',15,8,10,'Não consigo voar com tanta fumaça. Tem chão aí?','Por enquanto. Siga minha luz.'],
 ['O preço da chama',11,8,3,'Vou explodir a forja antes que ela apague meu nome!','Aguente mais um pouco. Encontrei o registro de emergência.'],
 ['Sinal de volta',6,11,7,'Orbe não quer destruir Aira. Ele quer morar aqui.','Vamos mostrar a ele que ainda existe outra saída.'],
 ['A resistência',3,10,8,'Aguente duas rodadas enquanto firmo as ilhas.','Água, terra, fogo e ar. Falta só um piloto.'],
 ['Nome roubado',14,5,17,'Ouvi alguém chamar por Finn dentro do motor.','A carta de amanhã. Eu mesmo a coloquei lá.'],
 ['Última ponte',13,11,11,'O portal aguenta mais uma corrida. Vai comigo?','Você puxa as estrelas. Eu seguro os três selos.'],
 ['A origem de Aira',11,10,4,'Eu era a primeira ilha. Deram meu nome ao vento e me esqueceram.','Orbe, escute. Não precisamos roubar um céu para dividir o outro.']
]
A.storyGame=(p,i)=>{
 const [,mode,mapId,speaker]=A.story[i]
 const roster=[A.member(p)]
 const boss=mode===11
 if(boss)roster[1]={name:A.heroes[speaker].name,hero:speaker}
 const s=A.create(mode,mapId,roster,false,A.day(),[],{story:true})
 s.story=i
 if(!p.memories?.includes(i))s.fragment={...s.spots[1+(i*5%8)],found:false}
 if(boss){
   const v=s.players[1];v.bot=true;v.max=v.hp=21500+i*900
 }
 if(mode===0)s.meta=5
 if(mode===4)s.meta=104
 if(mode===9)s.meta=10
 for(const v of s.players){
   if(v.team!==0)v.storyDamage=.52+i*.016
   else if(v.id===0){v.max=v.hp=Math.round(v.max*1.25)}
 }
 return s
}
A.storyPrize=(p,i)=>{
 if(i!==(p.chapter||0))return ''
 p.chapter=i+1
 const boss=i%5===4,n=boss?500:140
 p.coins+=n;p.gems+=boss?120:25
 let extra=''
 for(const key of ({4:['skin:0'],9:['skin:11'],14:['hero:17'],19:['gems:350'],24:['secret:17'],29:['hero:4','secret:0']}[i]||[])){
   extra+=' • '+(p.items.includes(key)?'100 moedas':A.item(key));A.give(p,key)
 }
 return '+'+n+' moedas • +'+(boss?120:25)+' Vandais'+extra
}
let storyChapter=0
function storyMenu(){
 const at=profile.chapter||0,part=A.chapters[storyChapter]
 const tiles=A.story.slice(storyChapter*5,storyChapter*5+5).map(([title,m,mid,id],j)=>{
   const i=storyChapter*5+j
   return button('scene:'+i,'<span>'+String(i+1).padStart(2,'0')+'</span>'+xunkPortrait(id,0)+'<h3>'+title+'</h3><small>'+(i>at?'Bloqueada':i<at?(profile.memories?.includes(i)?'✓ ◆ Memória':'✓ Concluída'):A.modes[m].name)+'</small>',active(i===at,'episode'),i>at)
 }).join('')
 panel('story','A origem de Aira','<div class="bookHero" style="--scene:url(assets/sortep/'+part[1]+'-ai.png)"><small>AIRA　 •　'+at+' / 30 FASES　 •　'+(profile.memories?.length||0)+' / 30 MEMÓRIAS</small><h2>'+part[0]+'</h2><p>'+part[2]+'</p>'+progress(at,30)+'</div>'+progressLink65()+'<div class="tabs">'+A.chapters.map((_,i)=>button('chapter:'+i,'Cap. '+(i+1),active(i===storyChapter,'tab'))).join('')+'</div><div class="episodes">'+tiles+'</div><div class="line"><small>Fase 15 • Wey　 /　 Fase 20 • 350 Vandais extras　 /　 Fase 30 • Orbe</small>'+button('scene:'+Math.min(at,29),at<30?'Continuar':'Rever final','btn hot')+'</div>')
}
function cutscene(i,beat=0){
 if(!A.story[i]||i>(profile.chapter||0))return
 const [title,modeId,mid,id,line,answer]=A.story[i],chapter=A.chapters[Math.floor(i/5)]
 const name=beat===0?A.heroes[id].name:beat===1?'Finn':'Epílogo'
 const dialogue=beat===0?line:beat===1?answer:'Finn escreveu a carta e a lançou na corrente de amanhã. Orbe voltou como guardião. Desde então, quando as ilhas se aproximam, os dois mundos jogam juntos.'
 panel('scene',title,'<div class="cut" style="--scene:url(assets/sortep/'+chapter[1]+'-ai.png)"><div class="cast '+(beat===1?'reverse':'')+'">'+art(0)+(id===11?'<img src="assets/sortep/laranja-2-punch.png">':art(id))+'</div><div class="script"><small>FASE '+(i+1)+' • '+A.maps[mid].name+'</small><h2>'+name+'</h2><p>'+dialogue+'</p></div></div><div class="line">'+button('story','Capítulos')+(beat===2?button('heroes','Ver Xunks','btn hot'):button('battle:'+i,'Jogar • '+A.modes[modeId].name,beat?'btn hot':'btn'))+(beat===0?button('reply:'+i,'Continuar →','btn hot'):'')+'</div><small>'+A.modes[modeId].info.replace(String(A.modes[modeId].goal),({0:5,4:104,9:10})[modeId]||A.modes[modeId].goal)+'</small>')
 tone(beat?392:262,.45,false,beat?587:330)
}
function storyReport(s,me){
 const i=s.story,won=s.winner===me.team
 let reward=won?A.storyPrize(profile,i):''
 if(won&&s.fragment?.found&&!profile.memories?.includes(i)){
   profile.memories??=[];profile.memories.push(i);profile.gems+=35
   reward+=' • Memória recuperada +35 Vandais'
 }
 A.save('profile',profile);resetGame()
 panel('result',won?'Fase concluída':'Outra tentativa','<div class="podium"><canvas id="celebrate"></canvas><div><small>FASE '+(i+1)+' / 30</small><h2>'+A.story[i][0]+'</h2><p>'+(reward||(won?'Você já recebeu a recompensa desta fase.':'Acerte 7 ataques básicos para usar o Super e 12 para preparar a Gange.'))+'</p>'+(won&&s.fragment?.found?'<small>'+A.secrets[Math.floor(i/5)]+'</small>':'')+'</div></div><div class="line">'+button('story','Capítulos')+button(!won?'battle:'+i:i===29?'ending':'scene:'+(i+1),!won?'Tentar de novo':i===29?'Epílogo':'Próxima fase','btn hot')+'</div>')
 turntable(el('celebrate'),me.hero,me.skin,won)
}

A.secrets=[
 'O motor de Finn nasceu de uma pedra que flutuava sem asas.',
 'Antes da primeira ilha, o céu e o fundo do mar eram vizinhos.',
 'A primeira porta entre os mundos foi aberta por Hub Hub.',
 'Tik Tak já tentou parar a colisão 29 vezes. Esta é a última.',
 'A forja usa nomes como combustível. Por isso os Xunks guardam apelidos.',
 'Aira era o nome que Orbe dava à brisa quando ainda era uma ilha.'
]
A.storyTick=s=>{
 const v=s.players[0],q=s.fragment
 if(q&&!q.found&&!v.dead&&A.dist(v,q)<1.28){q.found=true;A.fx(s,q,'#64ffda',3)}
 if(s.mode!==11)return
 const boss=s.players[1]
 if(!s.warning&&s.t>=(s.nextBlast||4)&&!v.dead){
   s.warning={x:v.x,z:v.z,r:2.35+s.story*.042,at:s.t+1.65}
 }
 if(s.warning&&s.t>=s.warning.at){
   const hit=s.warning
   A.fx(s,hit,A.heroes[boss.hero].superColor,hit.r)
   for(const p of s.players)if(!boss.dead&&!p.team&&A.dist(p,hit)<=hit.r)A.hit(s,p,boss,1190)
   s.warning=null;s.nextBlast=s.t+4
 }
}

