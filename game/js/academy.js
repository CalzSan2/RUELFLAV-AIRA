'use strict'
// The school only ever runs on its own practice state. Progress belongs to the profile.
const academy60=(()=>{
 const root=document.createElement('section')
 root.id='academy60';root.hidden=true;root.setAttribute('aria-label','Academia Aira');document.body.append(root)
 let stage=-1,replay=false,anchor=null,clock=0,progress=0,shotAt=-1,resetAt=0,view=0,oldOnline=false
 const selectors=[
 ['.profile','Seu perfil','Seu ID AIRA identifica sua conta. Aqui você vê troféus, conquistas, histórico e personaliza sua identidade.'],
 ['.nav [data-do="heroes"]','Escolha o Xunk','Abra Xunks para selecionar um personagem, ver a animação do Super e evoluir atributos e talentos. Comece com Finn. Arraste o modelo do lobby para girar.'],
 ['[data-do="wardrobe"]','Vestiário','Experimente visuais, compare raridades e equipe uma skin da sua coleção. Ela muda a aparência do Xunk.'],
 ['.nav [data-do="shop"]','Loja pessoal','Resgate o presente diário. Compre Xunks, skins e pacotes com moedas ou Vandais. As ofertas mudam à meia-noite de Brasília.'],
 ['[data-do="missions"]','Missões','Veja o objetivo de cada missão e resgate os prêmios. As bolinhas vermelhas contam quantas recompensas estão prontas.'],
 ['[data-do="pass"]','Passe Aira','Ganhe XP para avançar pelos patamares. Abra os baús RVM e resgate a trilha grátis. A trilha premium exige Vandais. Confira o tempo restante.'],
 ['.feature56','História e eventos','Use as setas para alternar entre História, Ruínas e os eventos disponíveis. '+(A.ecosOpen()?'No Ecos do Núcleo, vença três vezes em cada uma das quatro etapas antes da terceira derrota.':'Em Ruínas, fuja da névoa e fique na área segura.')],
 ['[data-do="team"]','Equipe e amigos','Abra Equipe para criar ou entrar em uma sala com código. Convide em Amigos pelo ID AIRA. Escolha seu Xunk e confirme Pronto antes da partida.'],
 ['[data-do="club"]','Comunidade','Crie ou procure um clã pelo ID AIRA-C. Em Doações, envie presentes. A Central reúne o ranking e outras atividades.'],
 ['[data-do="settings"]','Controles e ajuda','Ajuste gráficos, áudio e teclas. Em Ajuda, você pode repetir este treino. Consulte Notícias para acompanhar novidades.'],
 ['[data-do="modes"]','Modos de jogo','Selecione um modo e leia o objetivo. No Mata-Mata, espere a rodada acabar se cair. Na Ranqueada há sorteio, banimentos e uma série melhor de três.'],
 ['.connection','Onde jogar','Use Offline para treinar com bots ou Online para enfrentar outros jogadores. Em partidas valendo, Esc não abandona a equipe.'],
 ['[data-do="play"]','Tudo pronto!','Escolha seu modo e clique em Jogar quando quiser começar. Você já pode explorar o lobby.']
 ]
 const chapters=['Loja e moedas','Xunks e evolução','Elenco clássico','Passe e baús','Partidas e equipe']
 const course=[
 ['Entre na loja','Procure Loja na lateral do lobby. A página Destaques reúne seu presente e a seleção do dia.','Loja','Vestiário'],
 ['Presente diário','Em Destaques, procure Presente diário e use Resgatar grátis. A renovação acontece à meia-noite de Brasília.','Destaques','Pacotes'],
 ['Encontre a troca','Na barra da loja, escolha Moedas e XP. Você verá o saldo disponível e os pacotes.','Moedas e XP','Estilo'],
 ['Leia o preço','A parte de cima do cartão informa o que você recebe. O botão indica o que você paga. Para obter Vandais, qual preço deve procurar?','XP','Vandais'],
 ['Converta XP em Vandais','Escolha um pacote abaixo e toque no preço. Você está usando um saldo de treino.','xp'],
 ['Confira o saldo','O XP disponível diminui, mas seu nível e o avanço no passe permanecem iguais. Qual saldo diminuiu?','XP disponível','XP do passe'],
 ['Troque por moedas','Os outros cartões vendem moedas em troca de Vandais. Teste uma segunda compra com um novo saldo de treino.','coins'],
 ['Ofertas pessoais','Duas contas podem ver skins diferentes no mesmo dia. O relógio da vitrine indica quando os itens mudam.','Ver relógio','Criar nova conta'],
 ['Confira antes de comprar','Comprar uma skin avulsa não libera o personagem. Veja se o Xunk aparece na sua coleção antes de escolher a roupa.','Conferir Xunks','Comprar às cegas'],
 ['Pacotes','Abra Pacotes para comparar os itens restantes de um conjunto. Confira o preço e o símbolo da moeda no botão antes de gastar.','Pacotes','Perfil'],

 ['Seu primeiro Xunk','Finn começa desbloqueado. Em Xunks, toque no retrato para ler sobre o ataque e o Super antes de selecionar.','hero',0],
 ['Leia a função','O papel do Xunk ajuda a escolher a distância de combate. Com Hub Hub, aproxime-se para acertar portas de plástico.','hero',9],
 ['Ataque por cima','Com Grol, aponte para onde o inimigo vai estar. O lápis cai depois da mira. Experimente atacar por cima de um obstáculo.','hero',6],
 ['Voe com Kel','Passe sobre os alvos durante o voo para soltar ovos. Planeje onde vai aterrissar quando a imunidade acabar.','hero',10],
 ['Controle de caminho','Use o Super de Wey para deixar um rastro no caminho dos rivais e fechar uma passagem estreita.','hero',17],
 ['Alterne o alcance','Use a tecla de forma com Jone Pikes para trocar de alcance. Aproxime-se quando o rival estiver com pouca vida.','hero',7],
 ['Quatro elementos','Ktrak muda entre água, terra, fogo e ar. Veja a forma atual e a próxima no painel de comandos.','hero',8],
 ['Escolha a hora de correr','Com Laranja Player, preserve a velocidade para perseguir o alvo ou voltar para a cobertura.','hero',11],
 ['Evolução','Entre em Xunks, abra a ficha do personagem e procure Evolução. Compare o custo e o atributo que vai subir antes de confirmar.','Ficha do Xunk','Amigos'],
 ['Vista uma skin','Abra o Vestiário, escolha um Xunk desbloqueado e compare os visuais. Use Equipar em um que você já possui.','Vestiário','Missões'],

 ['Elenco clássico','Conheça os Xunks disponíveis em AIRA. Qual menu mostra o elenco?','Xunks','Passe'],
 ['Primeiras escolhas','Toque nos retratos para comparar ataques e Supers.','sn',0],
 ['Funções em equipe','Toque nos retratos para comparar ataques e Supers.','sn',3],
 ['Hora de avançar','Toque nos retratos para comparar ataques e Supers.','sn',6],
 ['Preparação do Super','Toque nos retratos para comparar ataques e Supers.','sn',9],
 ['Vitória em dupla','Toque nos retratos para comparar ataques e Supers.','sn',12],
 ['Escolha o terreno','Toque nos retratos para comparar ataques e Supers.','sn',15],
 ['Controle de área','Toque nos retratos para comparar ataques e Supers.','sn',18],
 ['Alcance dos golpes','Toque nos retratos para comparar ataques e Supers.','sn',21],
 ['Último trio','Veja os poderes de CD, Valdete e Gente Boa.','sn',24],

 ['Missões do dia','Procure o objetivo, acompanhe a contagem e resgate o prêmio ao concluir. A bolinha vermelha indica pendências.','Missões','Configurações'],
 ['Mais conquistas','Consulte seu perfil e veja quais metas de longo prazo estão perto da conclusão.','Perfil','Loja'],
 ['Patamares do passe','São 90 patamares de 900 XP. Se você já tem 800 XP no primeiro, quanto falta para liberar o próximo?','100 XP','900 XP'],
 ['Duas trilhas','A trilha grátis pode ser resgatada sem comprar o premium. A compra com Vandais libera a trilha premium da temporada.','Trilha grátis','Somente premium'],
 ['Virada de temporada','O passe dura 30 dias e o relógio é compartilhado por todas as contas. Resgate as recompensas antes da virada.','30 dias','30 partidas'],
 ['Baú RVM','No passe, escolha um patamar liberado e toque no baú. O conteúdo fica em segredo até a abertura.','Patamar liberado','Patamar bloqueado'],
 ['Use o selo','Cada baú recebe um selo. Ele garante um avanço sem risco de abertura. Teste no baú de treino.','seal'],
 ['Arrisque um estágio','Na tentativa normal, o baú pode avançar ou abrir imediatamente. Se quiser garantir o último avanço, guarde o selo até o estágio 9.','Guardar o selo','Usar dois selos'],
 ['Abra o baú','O estágio 10 é o máximo. Abra o exemplo para revelar os prêmios. O treino não adiciona itens à conta.','demo'],
 ['Skin de recompensa','Se surgir uma skin, confira o personagem e a raridade. Procure a peça no Vestiário quando o Xunk estiver disponível.','Vestiário','Ranking'],

 ['Sorteio de arena','Quando o mapa aparecer, procure seu número dourado. Compare sua saída com a dos rivais antes do início.','Número dourado','Número vermelho'],
 ['Painel da partida','Observe a barra superior para ver o placar e o tempo. O histórico à esquerda identifica quem eliminou quem.','Placar no alto','Placar na loja'],
 ['Minimapa','O quadro no alto à direita ajuda a encontrar a equipe. Inimigos escondidos podem sumir da sua visão.','Minimapa','Histórico de abates'],
 ['Esquiva com direção','Combine a tecla de movimento e Shift para escapar perpendicularmente à trajetória de um disparo.','Movimento + Shift','Emote'],
 ['Pênalti de ataque','Na cobrança, pressione o botão esquerdo, risque para um canto e solte. O goleiro não vê sua escolha antecipadamente.','Riscar e soltar','Segurar Shift'],
 ['Pênalti de defesa','Como goleiro, risque na direção em que quer saltar. Em Modos, abra Esportes para praticar os pênaltis em 3D.','Escolher o canto','Esperar o traço rival'],
 ['Sobrevivência','Em dupla ou trio, proteja o aliado caído e fique perto dele para reanimá-lo. No solo, priorize cobertura.','Ficar perto','Afastar-se'],
 ['Ruínas','Observe o limite da área segura e mude de posição antes que a névoa alcance você. Há baús de vitória no evento.','Ir à área segura','Seguir a névoa'],
 ['Convite para jogar','Abra Amigos e use o ID AIRA do jogador. Para entrar numa sala, use o código enviado pelo líder da equipe.','Código da sala','ID do clã'],
 ['Antes de dar Pronto','Escolha seu Xunk no lobby, confira o modo e confirme Pronto. Combine os papéis antes da busca.','Pronto','Sair da equipe']
 ]
 const more=selectors.length-1
 selectors.splice(more,0,...course.map(([title,description],i)=>[['.nav [data-do="shop"]','.nav [data-do="heroes"]','.nav [data-do="shop"]','[data-do="pass"]','[data-do="modes"]'][Math.floor(i/10)],title,description]))
 function demo64(i){
  const row=course[i]
  if(!row)return
  const [, ,kind,value]=row,button=el('next60'),area=document.createElement('section')
  area.className='lab64';button.closest('footer').before(area)
  const card=root.querySelector('article')
  card.querySelector('h2').insertAdjacentHTML('beforebegin','<small>'+chapters[Math.floor(i/10)].toUpperCase()+' · '+(i%10+1)+' / 10</small>')
  const finish=msg=>{button.disabled=false;area.querySelector('output').textContent=msg;place()}
  button.disabled=true
  area.innerHTML='<div></div><output aria-live="polite"></output>'
  const wrap=area.firstChild
  function add(label,act){
   const b=document.createElement('button');b.type='button';b.innerHTML=label;b.onclick=()=>act(b);wrap.append(b)
  }
  if(kind==='xp'||kind==='coins'){
   const xp=kind==='xp',currency=xp?'XP':'Vandais',items=A.offers.filter(([k,,c])=>k.startsWith(xp?'gems:':'coins:')&&c===(xp?'xp':'gems')).sort((a,b)=>a[1]-b[1]).slice(0,2)
   const trial=A.profile(),amount=items.at(-1)[1]
   Object.assign(trial,{xp:xp?amount:0,gems:xp?0:amount,coins:0,spentXP:0})
   wrap.innerHTML='<small>LOJA › MOEDAS E XP · SIMULAÇÃO</small><b>Saldo de treino • '+amount+' '+currency+'</b>'
   for(const [key,cost] of items)add('Receba '+A.item(key)+'<strong> Pagar '+cost+' '+currency+'</strong>',()=>{
    A.change(trial,'buy',key)
    wrap.querySelectorAll('button').forEach(b=>b.disabled=true)
    wrap.querySelector('b').textContent='Restam '+(xp?A.availableXP(trial):trial.gems)+' '+currency
    finish('Você recebeu '+A.item(key)+' no treino.')
   })
  }else if(kind==='sn'||kind==='hero'){
   const show=(id,b)=>{
    const h=A.heroes[id]
    wrap.querySelectorAll('button').forEach(v=>v.classList.toggle('chosen',v===b))
    finish((A.isMaintenanceHero(id)?'Em manutenção • ':'')+h.role+' · '+h.attack+' · Alcance '+h.range+'\nSuper • '+h.superName+'\n'+(A.superInfo[id]||h.special||''))
   }
   const group=kind==='sn'?[value,value+1,value+2]:[value]
   if(kind==='sn'){
    // Keep the existing course indices so saved progress can resume in place.
    const newcomer=[27,32,30,29,28,34,31,33][value/3]
    if(newcomer!=null)group.push(newcomer)
   }
   for(const id of group.filter(i=>A.heroes[i]&&!A.isSecretHero(i)&&!A.isRetiredHero(i)))add('<img src="'+portraitPath63(id,0)+'" alt="">'+esc25(A.heroes[id].name),b=>show(id,b))
   if(kind==='hero')show(value,wrap.firstChild)
   else area.querySelector('output').textContent='Escolha um dos Xunks.'
  }else if(kind==='seal'||kind==='demo'){
   const mock={stage:kind==='seal'?9:10},trial=A.profile()
   wrap.innerHTML='<b>Baú de treino · Estágio '+mock.stage+'</b>'
   add(kind==='seal'?'Usar selo +1':'Abrir baú',b=>{
    b.disabled=true
    A.rollChest(trial,mock,kind==='seal')
    wrap.querySelector('b').textContent='Baú de treino · Estágio '+mock.stage
    finish(mock.reward?mock.reward.coins+' moedas · '+mock.reward.gems+' Vandais · '+mock.reward.xp+' XP'+(mock.reward.skin?' · '+A.item(mock.reward.skin):''):'Estágio máximo! Agora é só abrir.')
   })
  }else{
   for(const answer of (i%3===1||i%5===0?[value,kind]:[kind,value]))add(answer,b=>{
    if(answer===kind){b.classList.add('chosen');finish('Acertou!');wrap.querySelectorAll('button').forEach(v=>v.disabled=v!==b)}
    else{b.disabled=true;area.querySelector('output').textContent='Tente novamente.'}
    place()
   })
  }
 }
 const firstTour=13,total=firstTour+selectors.length
 const running=()=>stage>=0
 const field=()=>stage>0&&stage<firstTour
 function persist(n){
  if(replay)return
  profile.academy60=n===total?'done':n
  A.save('profile',profile)
 }
 function start(again=false){
  if(running()||activeGame||room?.party||room?.live){toast('Saia da equipe ou partida para treinar.');return}
  replay=again;oldOnline=online;online=false;binding='';closePanel()
  document.body.classList.add('school60')
  el('home').inert=true;el('modal').inert=true
  root.hidden=false
  const n=again?0:profile.academy60
  go(Number.isInteger(n)&&n>0&&n<total?n:0)
 }
 function end(){
  persist(total);stage=-1;clearInput();online=oldOnline
  root.hidden=true;root.innerHTML='';anchor=null
  document.body.classList.remove('school60')
  if(activeGame?.school60)resetGame()
  el('home').inert=el('modal').inert=false;home()
  if(!replay)socialStart25()
  toast('Treino concluído! Repita em Configurações → Ajuda.')
 }
 function setup(ball){
  const s=A.create(ball?2:3,0,[{...A.member(profile,0),skin:0,level:1,gange:true},{hero:1,name:ball?'Aliada • Bita':'Alvo • Bita'}],true)
  s.school60=true;s.loot67=[];s.schoolBall=ball;s.bushes=[];s.walls=A.wallList(s).filter(b=>Math.abs(b.z)>6)
  const [me,q]=s.players
  Object.assign(q,{hp:50000,max:50000,team:ball?0:1})
  if(ball){
   me.x=s.W-9;q.x=s.W-5;q.z=-4
   Object.assign(s.ball,{owner:0,x:me.x,z:0});shotAt=-1
  }
  activeGame=s;myId=0;selectedForm=0;paused=false;acc=0
  document.body.classList.add('playing');el('home').hidden=true;el('game').hidden=false;el('lineup').hidden=true
  chase3.reset(me);resetMotion();arena(s);resize();follow(me)
 }
 function lessons(){
  const k=settings.keys
  return [null,
  ['Mova o Finn',[k.up,k.left,k.down,k.right].join('  '),'Use as teclas para andar. Espaço pula. A câmera clássica acompanha seu Xunk.'],
  ['Esquive','Shift','Aponte com o mouse ou escolha uma direção e aperte Shift. A esquiva leva 3 segundos para recarregar.'],
  ['Acerte a Bita','Mouse','Segure o botão esquerdo para mirar e solte para atacar. O botão direito faz um ataque rápido. As barras FIX recarregam sozinhas.'],
  ['Carregue o Super','7 acertos','Acerte mais tiros. Só ataques básicos que acertam um inimigo carregam o Super.'],
  [A.heroes[0].superName,k.special,'Aponte para a Bita e use o Super de Finn. Cada Xunk tem um Super diferente.'],
  [A.gear56[0][0],k.gear,'No treino, todos os acessórios são grátis. Use o do Finn. Nas partidas, compre o de cada Xunk em Xunks → Habilidades por 6.000 moedas.'],
  ['Ative a Sobrecarga',k.ultra,'A barra roxa está cheia. Ative a Sobrecarga para aumentar o dano e acelerar os disparos.'],
  ['Prepare a Gange','12 acertos','Continue acertando a Bita. A Gange melhora o próximo Super. Você recebeu uma emprestada para o treino.'],
  ['Arme a Gange',k.wake,'Barra cheia! Ative a Gange antes de usar o próximo Super.'],
  ['Super melhorado',k.special,'Agora lance o Super com a Gange ativa. Nos Xunks com formas de luta, use '+k.form+' para alternar. Use '+k.mood+' para um emote.'],
  ['Passe a bola',k.pass,'Na Bola Explosiva, com a bola você só passa ou chuta. Passe para a Bita, sua aliada azul. Você também pode usar o botão direito.'],
  ['Marque um gol','Mouse','Mire no meio do gol adversário, segure o botão esquerdo e solte. Se errar, a bola volta para você.']]
 }
 function go(n){
  if(n===total)return end()
  if(stage>=0&&stage!==n)tone(620,.12,false,920)
  stage=n;persist(n);anchor=null;progress=0;clock=0;resetAt=0;clearInput()
  root.className=field()?'drill60':n?'tour60':'intro60'
  const a=selectors[n-firstTour],lesson=lessons()[n]
  if(field()){
   if(!activeGame?.school60||!!activeGame.schoolBall!==(n>=11))setup(n>=11)
   const [p,q]=activeGame.players
   if(n===3){p.x=-3.5;p.z=0;p.dash=0;p.angle=0;follow(p)}
   if(n===4&&p.energy<1){p.energy=1;p.ult=6}
   if(n===5)p.ult=0
   if(n===7)p.charge=100
   if(n===8){p.energy=Math.max(7,p.energy);p.ult=Math.min(5,p.ult)}
   if(n===9){p.energy=12;p.ult=0}
   if(n===10){p.armed=true;p.ult=0}
   if(n===12){shotAt=-1;Object.assign(activeGame.ball,{owner:0,x:p.x,z:0,vx:0,vz:0,sender:-1})}
  }else if(a){
   if(activeGame?.school60)resetGame()
   el('home').hidden=false;el('home').inert=true;el('modal').inert=true;anchor=a[0]
  }
  root.innerHTML='<div class="spot60"></div><article aria-live="polite"><div class="bar60"><b>ACADEMIA AIRA</b><span>'+(n?('0'+n).slice(-2)+' / '+(total-1):'TREINO INICIAL')+'</span></div><progress value="'+n+'" max="'+(total-1)+'"></progress>'+
  (lesson?'<kbd>'+esc25(lesson[1])+'</kbd><h2>'+esc25(lesson[0])+'</h2><p>'+esc25(lesson[2])+'</p><strong id="coach60"></strong>':
   '<h2>'+(a?a[1]:'Seu primeiro treino')+'</h2><p>'+(a?a[2]:'75 etapas • Treine com o Finn, explore a loja e compare os Xunks do elenco. A Academia salva o progresso sem gastar seus itens.')+'</p><footer>'+(n>firstTour?'<button id="back60">Voltar</button>':'')+'<button id="next60">'+(!n?'Entrar na arena':n===total-1?'Concluir treino':'Próximo')+' →</button></footer>')+'</article>'
  if(!lesson){
   el('next60').onclick=()=>go(n+1)
   if(el('back60'))el('back60').onclick=()=>go(n-1)
   demo64(n-firstTour-more)
   if(replay&&!n){
    const menu=document.createElement('div');menu.className='jump64';menu.textContent='Revisar um capítulo'
    chapters.forEach((label,i)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>go(firstTour+more+10*i);menu.append(b)})
    root.querySelector('article').append(menu)
   }
   if(replay){
    const leave=document.createElement('button');leave.textContent='Encerrar revisão';leave.className='exit64';leave.onclick=end;root.querySelector('article').append(leave)
   }
   el('next60').focus({preventScroll:true})
  }
  place()
 }
 function place(){
  if(!anchor)return
  const target=el('home').querySelector(anchor),card=root.querySelector('article'),spot=root.querySelector('.spot60')
  const b=target?.getBoundingClientRect()
  spot.hidden=!b?.width
  if(!b?.width){card.style.top=card.style.left='50%';card.style.transform='translate(-50%,-50%)';return}
  Object.assign(spot.style,{left:b.left-5+'px',top:b.top-5+'px',width:b.width+10+'px',height:b.height+10+'px'})
  const w=card.offsetWidth,h=card.offsetHeight
  let x=b.right+24,y=b.top+(b.height-h)/2
  if(x+w>innerWidth-12)x=b.left-w-24
  if(x<12){x=(innerWidth-w)/2;y=b.top>h+25?b.top-h-20:b.bottom+20}
  card.style.transform='none';card.style.left=Math.max(10,x)+'px';card.style.top=Math.max(10,Math.min(innerHeight-h-12,y))+'px'
 }
 function filter(s,u){
  if(!s.school60)return u
  const n=stage,walk=n<=2
  return {jump:walk&&u.jump,a:u.a,distance:u.distance,x:walk?u.x:0,z:walk?u.z:0,dodge:n===2&&u.dodge,
   fire:[3,4,8,12].includes(n)&&u.fire,gear:n===6&&u.gear,ultra:n===7&&u.ultra,
   wake:n===9&&u.wake,special:(n===5||n===10)&&u.special,pass:n===11&&u.pass}
 }
 function tick(s,dt){
  if(!field()||!s.school60)return
  const [p,q]=s.players,b=s.ball,n=stage
  clock+=dt
  if(n<=2){p.x=A.clamp(p.x,-9,-1);p.z=A.clamp(p.z,-4,4)}
  if(n===1&&p.walk)progress+=Math.hypot(p.vx,p.vz)*dt
  if(n>=3&&n<=10){q.x=3.5;q.z=0;p.x=-3.5;p.z=0}
  if(n>=11){
   if(b.owner<0&&shotAt<0)shotAt=s.t
   if(shotAt>=0&&s.t-shotAt>1.35&&!s.goalPause){Object.assign(b,{x:p.x,z:0,vx:0,vz:0,owner:0,sender:-1});shotAt=-1}
  }
  const complete=[false,progress>=2,p.dodge>0,p.energy>0,p.ult===0,p.ult>0,p.gear>0,p.ultra>0,p.energy>=12,p.armed,!p.armed,b.owner===q.id,s.score[0]>0][n]
  if(complete&&!resetAt)resetAt=s.t+([2,5,10,11].includes(n)?.58:n===12?1.8:.22)
  const msg=resetAt?'✓  '+(n===12?'Gol do Finn!':'Concluído'):n===1?Math.min(100,Math.round(progress*50))+'%':n===4?(7-p.ult)+' / 7  •  Super':n===8?p.energy+' / 12  •  Gange':clock>7&&n===3?'Dica • clique com o botão direito':n===12&&shotAt>=0?'Bola em jogo…':''
  const label=el('coach60');if(label&&label.textContent!==msg)label.textContent=msg
  if(resetAt&&s.t>=resetAt)go(n+1)
 }
 window.addEventListener('resize',place)
 window.addEventListener('keydown',e=>{
  if(!running())return
  if(!field()||e.key==='Escape'){e.stopImmediatePropagation();if(e.key==='Escape')e.preventDefault()}
 },true)
 window.addEventListener('click',e=>{
  if(!running()||root.contains(e.target)||e.target===el('hud')||e.target===el('accountLogout'))return
  e.preventDefault();e.stopImmediatePropagation()
 },true)
 return {start,filter,tick,running,field,required:()=>profile.academy60!=='done'}
})()
