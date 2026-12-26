'use strict'
// The school only ever runs on its own practice state. Progress belongs to the profile.
const academy60=(()=>{
 const root=document.createElement('section')
 root.id='academy60';root.hidden=true;root.setAttribute('aria-label','Academia Aira');document.body.append(root)
 let stage=-1,replay=false,anchor=null,clock=0,progress=0,shotAt=-1,resetAt=0,view=0,oldOnline=false
 const selectors=[
 ['.profile','Seu perfil','Seu ID AIRA identifica sua conta. Aqui você vê troféus, conquistas, histórico e personaliza sua identidade.'],
 ['.nav [data-do="heroes"]','Escolha o Xunk','Abra Xunks para selecionar um personagem, ler sobre o Super e evoluir atributos e talentos. Comece com Finn. Arraste o modelo do lobby para girar.'],
 ['[data-do="wardrobe"]','Vestiário','Experimente visuais, compare raridades e equipe uma skin da sua coleção. Ela muda a aparência do Xunk.'],
 ['.nav [data-do="shop"]','Loja pessoal','Resgate o presente diário. Compre Xunks, skins e pacotes com moedas ou Vandais. As ofertas mudam à meia-noite de Brasília.'],
 ['[data-do="missions"]','Missões','Veja o objetivo de cada missão e resgate os prêmios. As bolinhas vermelhas contam quantas recompensas estão prontas.'],
 ['[data-do="pass"]','Passe Aira','Ganhe XP para avançar pelos patamares. Abra os baús RVM e resgate a trilha grátis. A trilha premium exige Vandais. Confira o tempo restante.'],
 ['.feature56','História e eventos','Use as setas para alternar entre História, Ruínas e o evento semanal. Em Ruínas, fuja da névoa e permaneça na área segura.'],
 ['[data-do="team"]','Equipe e amigos','Abra Equipe para criar ou entrar em uma sala com código. Convide em Amigos pelo ID AIRA. Escolha seu Xunk e confirme Pronto antes da partida.'],
 ['[data-do="club"]','Comunidade','Crie ou procure um clã pelo ID AIRA-C. Em Doações, envie presentes. A Central reúne o ranking e outras atividades.'],
 ['[data-do="settings"]','Controles e ajuda','Ajuste gráficos, áudio e teclas. Em Ajuda, você pode repetir este treino. Consulte Notícias para acompanhar novidades.'],
 ['[data-do="modes"]','Modos de jogo','Selecione um modo e leia o objetivo. No Mata-Mata, espere a rodada acabar se cair. Na Ranqueada há sorteio, banimentos e uma série melhor de três.'],
 ['.connection','Onde jogar','Use Offline para treinar com bots ou Online para enfrentar outros jogadores. Em partidas valendo, Esc não abandona a equipe.'],
 ['[data-do="play"]','Tudo pronto!','Escolha seu modo e clique em Jogar quando quiser começar. Você já pode explorar o lobby.']
 ]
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
  s.school60=true;s.schoolBall=ball;s.bushes=[];s.walls=A.wallList(s).filter(b=>Math.abs(b.z)>6)
  const [me,q]=s.players
  Object.assign(q,{hp:50000,max:50000,team:ball?0:1})
  if(ball){
   me.x=s.W-9;q.x=s.W-5;q.z=-4
   Object.assign(s.ball,{owner:0,x:me.x,z:0});shotAt=-1
  }
  activeGame=s;myId=0;selectedForm=0;paused=false;acc=0
  document.body.classList.add('playing');el('home').hidden=true;el('game').hidden=false;el('lineup').hidden=true
  resetMotion();arena(s);resize();follow(me)
 }
 function lessons(){
  const k=settings.keys
  return [null,
  ['Mova o Finn',[k.up,k.left,k.down,k.right].join('  '),'Use as teclas para andar. A câmera acompanha você. Evite a água e use os arbustos para se esconder.'],
  ['Esquive','Shift','Aponte com o mouse ou escolha uma direção e aperte Shift. A esquiva leva 3 segundos para recarregar.'],
  ['Acerte a Bita','Mouse','Segure o botão esquerdo para mirar e solte para atirar. O direito usa mira rápida. Cada disparo consome uma barra de FIX.'],
  ['Carregue o Super','7 acertos','Acerte mais tiros. As três barras de FIX voltam sozinhas. Só ataques básicos que acertam um inimigo carregam o Super.'],
  [A.heroes[0].superName,k.special,'Aponte para a Bita e use o Super de Finn. Cada Xunk tem um Super diferente.'],
  [A.gear56[0][0],k.gear,'Use o acessório do Finn. Cada Xunk tem o seu. Veja no canto esquerdo quando ele estará pronto de novo.'],
  ['Ative o ULTRAFIX',k.ultra,'A barra roxa está cheia. Ative o ULTRAFIX para recuperar munição e acelerar a recarga.'],
  ['Prepare a Gange','12 acertos','Continue acertando a Bita. A Gange melhora o próximo Super. Você recebeu uma emprestada para o treino.'],
  ['Arme a Gange',k.wake,'Barra cheia! Ative a Gange antes de usar o próximo Super.'],
  ['Super melhorado',k.special,'Agora lance o Super com a Gange ativa. Nos Xunks com formas de luta, use '+k.form+' para alternar. Use '+k.mood+' para um emote.'],
  ['Passe a bola',k.pass,'Na Bola Explosiva, com a bola você só passa ou chuta. Toque para a Bita, sua aliada azul.'],
  ['Marque um gol','Mouse','Mire no meio do gol à direita, segure o botão esquerdo e solte. Se errar, a bola volta para você.']]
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
   if(n===8){p.energy=Math.max(7,p.energy);p.ult=Math.min(5,p.ult);p.fix=3}
   if(n===9){p.energy=12;p.ult=0}
   if(n===10){p.armed=true;p.ult=0}
   if(n===12){shotAt=-1;Object.assign(activeGame.ball,{owner:0,x:p.x,z:0,vx:0,vz:0,sender:-1})}
  }else if(a){
   if(activeGame?.school60)resetGame()
   el('home').hidden=false;el('home').inert=true;el('modal').inert=true;anchor=a[0]
  }
  root.innerHTML='<div class="spot60"></div><article aria-live="polite"><div class="bar60"><b>ACADEMIA AIRA</b><span>'+(n?('0'+n).slice(-2)+' / '+(total-1):'TREINO INICIAL')+'</span></div><progress value="'+n+'" max="'+(total-1)+'"></progress>'+
  (lesson?'<kbd>'+esc25(lesson[1])+'</kbd><h2>'+esc25(lesson[0])+'</h2><p>'+esc25(lesson[2])+'</p><strong id="coach60"></strong>':
   '<h2>'+(a?a[1]:'Seu primeiro treino')+'</h2><p>'+(a?a[2]:'Aprenda com o Finn, faça um gol e conheça o lobby. O treino salva cada etapa, sem gastar itens ou alterar troféus.')+'</p><footer>'+(n>firstTour?'<button id="back60">Voltar</button>':'')+'<button id="next60">'+(!n?'Entrar na arena':n===total-1?'Concluir treino':'Próximo')+' →</button></footer>')+'</article>'
  if(!lesson){
   el('next60').onclick=()=>go(n+1)
   if(el('back60'))el('back60').onclick=()=>go(n-1)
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
  return {a:u.a,distance:u.distance,x:walk?u.x:0,z:walk?u.z:0,dodge:n===2&&u.dodge,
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
