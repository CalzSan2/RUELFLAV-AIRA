'use strict'
// A contagem pertence à conta e ao Xunk. A forma original continua disponível.
// Família Napolitana. O ID é permanente para não deslocar os itens já salvos.
A.proteinId=39
A.heroes.push({id:39,name:'Protein',rarity:3,role:'Suporte',hp:6400,speed:5.45,damage:850,delay:.46,range:10,count:1,attack:'Colherada',superName:'Bate o Pote',special:'Bate a tampa no chão. Aliados a até 5 m e Protein recebem 950 de armadura por 4 s. A onda causa 1150 de dano e empurra os rivais.',price:2200,color:'#5bffbf',coat:'#132648',superColor:'#74fadb',skin:'Framboesa',bio:'Irmão de Jey e Wey, este frasco de creatina treina com uma colher dosadora. Quando os irmãos discutem, ele dá uma batida na tampa e separa a briga.'})
A.basicInfo[39]='Lança uma dose de 850 de dano. Após dois acertos em rivais, a próxima dose causa 1450 de dano e empurra o alvo. A sequência expira após 5 s sem acerto.'
A.superInfo[39]=A.heroes[39].special
A.titles[39]='Peso pesado'
A.collections[39]=[]
A.wakes[39]=['Série máxima','O raio sobe para 7 m, a armadura para 1400 e a onda também acelera aliados por 3 s.']
A.gear56[39]=['Dosador duplo','Próximo ataque básico em até 8 s • Reforça a próxima colherada e aumenta o alcance em 30%.',()=>{}]
A.basicGear65[39]=['Reforça a próxima colherada e aumenta o alcance em 30%.',{scoop702:true,range:1.3}]
A.proteinTones702=['#64ffbe','#ff5882','#ffd25c','#4fe6ff','#ff56d6','#eb4555']
const beforeProtein702=A.looks
A.looks=id=>id!==39?beforeProtein702(id):['Original','Framboesa','Peso de Ouro','Fossa Abissal','DJ Neon','Ronin Carmesim'].map((name,i)=>({name,id,i,key:(i?'pote'+i:'base')+':39',price:[0,700,1550,1150,1950,2800][i],color:A.proteinTones702[i],tier:['Original','Rara','Épica','Épica','Mítica','Lendária'][i]}))
A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id))
A.proteinCast702=(s,p,power,boost=false,gear=false)=>{
 const tint=A.proteinTones702[p.skin]||A.proteinTones702[0]
 if(!power){
  const charged=p.doseUntil702>s.t&&p.doses702>=2,heavy=!!(gear||charged)
  if(charged)p.doses702=0
  const speed=heavy?22:19
  s.shots.push({id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:speed*Math.cos(p.angle),vz:speed*Math.sin(p.angle),r:heavy?.38:.235,life:10/speed,damage:(heavy?1450:850)*(A.survival(s.mode)?.56:1),color:tint,ticket:{dose702:true,heavy},life702:p.deaths,...A.shvSourceFields(p)})
  return true
 }
 const r=boost?7:5
 A.fx(s,p,tint,r)
 for(const v of [...s.players,...(s.boxes||[])]){
  if(v.bench||v.dead||v.bag||v.flight||A.dist(p,v)>r||v!==p&&!A.clear(s,p,v))continue
  if(v.team===p.team){
   v.armor67=Math.max(v.armorUntil>s.t?v.armor67||0:0,boost?1400:950)
   v.armorUntil=Math.max(v.armorUntil||0,s.t+4)
   if(boost)v.haste=Math.max(v.haste||0,3)
   A.fx(s,v,tint,1.55)
  }else{
   const before=v.hp
   A.hit(s,v,p,1150*(A.survival(s.mode)?.56:1))
   if(!v.box&&v.hp<before&&!v.dead)A.push(s,v,Math.atan2(v.z-p.z,v.x-p.x),2.4)
  }
 }
 return true
}
A.doseHit702=(s,p,v,b)=>{
 if(!s.players.includes(v))return
 if(b.ticket.heavy){
  if(!v.dead)A.push(s,v,Math.atan2(b.vz,b.vx),1.55)
  A.fx(s,v,b.color,1.7)
 }else if(p.hero===39&&!p.dead&&b.life702===p.deaths&&!p.shvActor){
  p.doses702=p.doseUntil702>s.t?Math.min(2,(p.doses702||0)+1):1
  p.doseUntil702=s.t+5
  if(p.doses702===2)A.fx(s,p,b.color,1.5)
 }
}
// Fantom • permanent ID: 40. Keep all existing saved item IDs.
A.fantomId=40;
A.heroes.push({id:40,name:'Fantom',rarity:5,role:'Controle',hp:4200,speed:5.9,damage:300,delay:.95,range:10,count:1,attack:'Rajada e Possessão',superName:'Eco do Além',special:'Liberta um anel espectral de 6 m: 1.200 de dano e lentidão por 2 s nos rivais expostos. Quatro possessões ou sete acertos de rajada carregam o Super (podem ser combinados).',price:4500,currency:'coins',color:'#b9e7ff',coat:'#30245f',superColor:'#c685ff',skin:'Assombração Lunar',bio:'Um antigo boneco de ventríloquo ganhou vida sob uma cruz de marionete, sustentado por fios espectrais. Flutua por paredes e toma emprestado os corpos dos rivais, mas o elo dura apenas quinze segundos.'});
A.basicInfo[40]='Atravessa paredes e rivais ao caminhar, mas morre se ficar 4 s seguidos dentro de uma parede. O ataque lança uma rajada de 300 de dano até 10 m, bloqueada por paredes. Ao apertar ataque enquanto estiver passando por um rival, em vez da rajada possui seu corpo sem causar dano. Use o ataque e o Super dele. Os danos recebidos atingem os PV da vítima e não os de Fantom; não há limite de hits. A posse dura até 15 s, ou termina se o corpo for eliminado. Ao sair, Fantom perde 15% dos próprios PV máximos e congela a vítima por 2 s. Ao sair, ganha escudo de 2 s contra ataques inimigos. Use esquiva para sair antes, com a mesma penalidade.';
A.superInfo[40]=A.heroes[40].special;A.titles[40]='Voz do Além';A.collections[40]=[];
A.wakes[40]=['Eco Infinito','Eco do Além tem mais 1,5 m de raio e 50% a mais de lentidão.'];
A.gear56[40]=['Âncora Fantasma','Próxima possessão em até 8 s pode ser ativada a 1,5 m.',()=>{}];
A.basicGear65[40]=['Próxima possessão em até 8 s pode ser ativada a 1,5 m.',{fantomReach:.4}];
const fantomLooks705=A.looks;
A.looks=id=>id!==40?fantomLooks705(id):[
 ['Original','#b9e7ff',0,'Original'],['Assombração Lunar','#a9f5ba',1200,'Rara'],['Fogo-Fátuo','#ff9f69',2500,'Épica'],['Espectro Abissal','#f794ff',4500,'Mítica'],['Imperador do Além','#ffe192',8000,'Lendária']
].map(([name,color,price,tier],i)=>({name,id,i,key:(i?'fantom'+i:'base')+':40',color,price,tier,currency:'coins'}));
A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));

// Dedé • permanent ID 41, ranked season reward. Never sold or auto-granted.
A.dedeId=41;
A.heroes.push({id:41,name:'Dedé',rarity:6,role:'Algoz',hp:5100,speed:6.25,damage:520,delay:.62,range:11,count:2,attack:'Toque Duplo',superName:'Projeção Astral',special:'Liberta a alma invulnerável por 10 s, capaz de atacar. O corpo fica imóvel e vulnerável; se for eliminado, Dedé morre. Evoluído: corpo invulnerável nos primeiros 5 s.',price:0,origin:'ranked901',rankOnly901:true,color:'#ffb775',coat:'#254e80',superColor:'#ffd259',skin:'Original',bio:'Uma mão viva que decidiu caminhar sobre dois dedos. Dedé bate o chão como quem toca uma bateria: a habilidade veio do treino, não da sorte. Um troféu vivo da Ranqueada.'});
A.basicInfo[41]='Dois toques rasteiros de 520 de dano a até 11 m. A cada terceiro ataque sai um leque mais amplo de três ondas de 430. Acerte duas ondas do mesmo toque no mesmo rival para desacelerá-lo e ganhar velocidade por um instante. Apenas 1 crédito de Super por FIX.';A.superInfo[41]=A.heroes[41].special;A.titles[41]='Dois passos à frente';A.collections[41]=[];
A.wakes[41]=['Passada de Ouro','Projeção Astral mantém 10 s e a alma ganha 15% de velocidade.'];
A.gear56[41]=['Compasso ligeiro','Próximo ataque em até 8 s: pulso triplo imediato e alcance 15% maior.',()=>{}];A.basicGear65[41]=['Pulso triplo imediato e alcance 15% maior.',{dedeRhythm:true,range:1.15}];
const dedeLooks901=A.looks;A.looks=id=>id!==41?dedeLooks901(id):[
 ['Original','#ffb775',0,'Original'],['Dedé Faixa Vermelha','#ff7761',250,'Rara'],['Dedé Glacial','#65deff',600,'Épica'],['Dedé Circuito Neon','#4affbd',600,'Épica'],['Dedé Ronin da Lua','#cbb4ff',850,'Mítica'],['Dedé Imperador Solar','#ffe07c',1100,'Lendária']
].map(([name,color,price,tier],i)=>({name,id:41,i,key:(i?'dede'+i:'base')+':41',price,color,tier,currency:'gems'}));
A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));

A.evoPrice=2000
A.evoLimit=6
A.anoNovo702=p=>{
 if(p.presente2027)return false
 p.wild701=(Number.isSafeInteger(p.wild701)?p.wild701:0)+6
 p.presente2027=true
 return true
}
// Só o treino em equipe lê a preferência temporária enviada com a vaga.
A.trialForm701=(rules,m)=>rules?.teamPractice&&!rules.ranked&&typeof m.trial701==='boolean'&&A.traits701[m.hero]?m.trial701:m.evolved===true
A.evoCount=(p,id)=>Math.min(6,Math.max(0,Math.floor(Number(p.fragments701?.[id])||0)))
A.evoEligible=(p,id)=>Number.isInteger(id)&&!!A.evoForms[id]&&p.items.includes('hero:'+id)&&A.canUseHero(p,id)
A.evolved=(p,id)=>A.evoCount(p,id)===6&&A.evoEligible(p,id)&&p.base701?.[id]!==true
A.evoPool=p=>A.heroes.filter(h=>A.evoEligible(p,h.id)&&A.evoCount(p,h.id)<6)
A.addFragment=(p,id)=>{
 if(!A.evoEligible(p,id)||A.evoCount(p,id)>=6)throw Error('Este Xunk não pode receber outro fragmento.')
 const count=A.evoCount(p,id)+1
 ;(p.fragments701??={})[id]=count
 if(count===6&&p.base701)delete p.base701[id]
 return {hero:id,count}
}
A.rollFragment=(p,random=Math.random)=>{
 if(random()>=.10)return
 const pool=A.evoPool(p)
 if(pool.length)return A.addFragment(p,pool[Math.floor(random()*pool.length)].id)
}
A.buyWild=p=>{
 if(!Number.isSafeInteger(p.gems)||p.gems<A.evoPrice)throw Error('Vandais insuficientes.')
 if(!A.evoPool(p).length)throw Error('Nenhum Xunk disponível para evoluir.')
 p.gems-=A.evoPrice
 p.wild701=(p.wild701||0)+1
}
A.useWild=(p,id)=>{
 if(!Number.isSafeInteger(p.wild701)||p.wild701<1)throw Error('Sem fragmentos universais.')
 const part=A.addFragment(p,id)
 p.wild701--
 return part
}
A.chooseEvolution=(p,id,on)=>{
 if(!A.evoEligible(p,id)||A.evoCount(p,id)!==6)throw Error('Junte seis fragmentos primeiro.')
 ;(p.base701??={})[id]=!on
}
A.dailyVault=(p,now=Date.now())=>{
 const day=Math.floor((now-10800000)/86400000)
 if(!p.rvm701||day>p.rvm701.day)p.rvm701={day,boxes:Array.from({length:5},()=>({stage:1}))}
 return p.rvm701
}
// One daily victory unlocks one chest. Preserve chests already claimed or started
// under 7.0.1; they consume today's slots rather than being revoked.
A.dailyWins702=(p,d=A.dailyVault(p))=>p.day?.period===d.day?Math.min(5,Math.max(0,Math.floor(Number(p.day.wins)||0))):0
A.dailyStarted702=c=>!!(c.reward||c.sealed||c.stage>1)
A.dailyUnlocked702=(p,index,d=A.dailyVault(p))=>{
 const c=d.boxes[index];if(!c)return false
 if(A.dailyStarted702(c))return true
 const remaining=Math.max(0,A.dailyWins702(p,d)-d.boxes.filter(A.dailyStarted702).length)
 return d.boxes.slice(0,index+1).filter(b=>!A.dailyStarted702(b)).length<=remaining
}
A.rollDaily=(p,day,index,seal=false,now=Date.now())=>{
 A.roll(p,now)
 const vault=A.dailyVault(p,now)
 if(vault.day!==day||!Number.isInteger(index)||index<0||index>=5)throw Error('Escolha um baú de hoje.')
 if(!A.dailyUnlocked702(p,index,vault))throw Error('Vença mais uma partida para liberar o próximo baú.')
 return A.rollChest(p,vault.boxes[index],seal)
}
// O golpe adicional sai a cada terceiro disparo. O segundo poder acompanha o Super nativo.
// Forma, motivo visual, cor, técnica básica, técnica de Super.
A.evoForms=[
 ['Ás da Aurora','plume','#53eaff','wing','squad'],
 ['Sentinela Polar','antenna','#6affdb','wave','refuge'],
 ['Jardim Lunar','flower','#ff89db','seed','spring'],
 ['Caldeira Real','horn','#ff6641','ember','volcano'],
 ['Horizonte Violeta','halo','#af88ff','vacuum','eclipse'],
 ['Coroa do Meio-dia','sun','#ffe77c','fork','dawn'],
 ['Calígrafo Astral','nib','#ffbe61','ink','script'],
 ['Cobra Real','horn','#a0ff63','venom','eclipse'],
 ['Quinto Elemento','sun','#67ffe1','fork','cyclone'],
 ['Portão da Cidadela','tower','#53e5ff','slam','fort'],
 ['Falcão da Alvorada','plume','#ffdf65','egg','sky'],
 ['Pulso Vermelho','bolt','#ff644b','dash','relay'],
 ['Guardião das Horas','halo','#7afdf4','clock','reset'],
 ['Voltagem Máxima','bolt','#72eaff','chain','relay'],
 ['Maré de Cristal','bubble','#5ef5ff','bubble','tide'],
 ['Canal Fantasma','antenna','#d396ff','static','glitch'],
 ['Presa Ancestral','horn','#b9ff5d','bite','hunt'],
 ['Nevasca Napolitana','bubble','#ff91ce','frost','dessert'],
 ['Monarca do Caos','horn','#db6dff','drain','night'],
 ['Fênix Carmesim','flame','#ff6936','blaze','phoenix'],
 ['Satélite Abissal','halo','#6d95ff','fall','eclipse'],
 ['Sétimo Selo','sun','#ffd66b','seal','fort'],
 ['Olho do Arsenal','tower','#ff74be','mine','squad'],
 ['Ruptura Dimensional','bolt','#ff4b9b','slam','night'],
 ['Sintonia Orbital','halo','#8cfff8','chain','glitch'],
 ['Imperatriz das Águas','flower','#5ee0ff','wave','tide'],
 ['Órbita Dourada','sun','#ffcb39','arc','dawn'],
 ['Costura Celeste','nib','#ff92eb','thread','script'],
 ['Maestro Estelar','antenna','#ffc952','rhythm','encore'],
 ['Tempestade Alada','plume','#acdeff','gust','cyclone'],
 ['Bastião de Ametista','tower','#c883ff','shell','hunt'],
 ['Farol da Manhã','flower','#fff5ab','seed','dawn'],
 ['Recife Encantado','bubble','#ff887d','bubble','spring'],
 ['Espectro Infinito','nib','#8affee','prism','refraction'],
 ['Frequência Ômega','antenna','#70f8cc','static','relay'],
 null,
 ['Leão das Estrelas','flame','#ffdc85','fork','sky'],
 ['Arquivo de Almas','horn','#b3a4ff','drain','reset'],
 ['Rainha Boreal','plume','#ff99e7','prism','squad'],
 ['Colosso de Titânio','tower','#70ffe0','slam','refuge'],
 ['Senhor das Almas','halo','#8bffe8','phantom','requiem'],
 ['Ritmo Imbatível','rhythm','#ca90ff','dedeBeat','dedeEcho']
]
A.evoBasics={
 wing:'Dois raios laterais cruzam a mira e ricocheteiam nas paredes.',
 wave:'Uma onda atravessa rivais e reduz a velocidade deles.',
 seed:'Uma semente floresce na mira e cura aliados em 340 PV.',
 ember:'Duas brasas saltam pelas paredes e queimam os rivais.',
 vacuum:'Um poço na mira puxa os rivais para o centro.',
 fork:'Um leque de três dardos atravessa a primeira linha inimiga.',
 ink:'Dois pingos de tinta caem dos lados do alvo após meio segundo.',
 venom:'Um par de presas impede a cura dos rivais por 2 s.',
 slam:'Uma onda circular ao redor do Xunk afasta os rivais.',
 egg:'Ovos caem em sequência na direção da mira.',
 dash:'Ganhe velocidade e lance uma lâmina que atravessa rivais.',
 clock:'O ponteiro atrasa os rivais e acelera sua recarga de FIX.',
 chain:'Uma descarga salta do adversário mais próximo para outro.',
 bubble:'Dois jatos congelantes ricocheteiam e deixam lentidão.',
 static:'Três pulsos sucessivos atravessam a primeira linha.',
 bite:'Uma mordida em área rouba 210 PV por rival atingido.',
 frost:'Uma poça gelada na mira causa dano e lentidão.',
 drain:'Um pulso puxa os rivais próximos e rouba 180 PV de cada um.',
 blaze:'Duas labaredas laterais ricocheteiam e incendeiam por 2 s.',
 fall:'Um meteoro na mira puxa inimigos e causa 460 de dano.',
 seal:'Um selo na mira atordoa por 0,4 s após um breve aviso.',
 mine:'Uma carga na mira explode após 0,7 s e afasta rivais.',
 arc:'Quatro faíscas ricocheteiam em direções opostas.',
 thread:'Uma agulha atravessa os rivais e os puxa na sua direção.',
 rhythm:'Uma batida cura 230 PV e acelera os aliados próximos.',
 gust:'Uma rajada perfurante empurra os adversários.',
 shell:'Ganhe proteção por 0,8 s e lance estilhaços ao redor.',
 prism:'Três feixes refletem nas paredes e saem em leque.',
 dedeBeat:'Dois toques certeiros no mesmo alvo devolvem 1 FIX a cada 3,5 s.',
 phantom:'Ao possuir um rival, ativa temporariamente a evolução completa do Xunk possuído.'
}
A.evoSupers={
 squad:'Duas ondas extras de cinco disparos varrem a direção da mira.',
 refuge:'Uma aura móvel protege aliados próximos por 3 s.',
 spring:'Um jardim na mira cura 300 PV e remove queimadura e veneno a cada pulso.',
 volcano:'Três erupções avançam pela arena e deixam os rivais em chamas.',
 eclipse:'Uma singularidade atrai os rivais três vezes e explode no final.',
 dawn:'Um anel de luz repele inimigos e cura seus aliados próximos.',
 script:'Quatro impactos percorrem a linha da mira e reduzem a velocidade dos alvos.',
 fort:'Você e aliados próximos ganham 700 de armadura por 5 s.',
 sky:'Três chuvas de estrelas acompanham seu movimento e atingem o chão.',
 reset:'Recupere os FIX, limpe veneno e queimadura e ganhe velocidade por 3 s.',
 relay:'Quatro descargas buscam o rival visível mais próximo em um raio de 8 m.',
 tide:'Duas ondas de pressão empurram rivais para longe do ponto marcado.',
 glitch:'Crie um campo na mira que bloqueia novos ataques por instantes a cada pulso.',
 hunt:'Ganhe velocidade por 4 s e drene vida dos adversários ao redor por três pulsos.',
 dessert:'Quatro ondas de frio acompanham você e retardam os rivais.',
 night:'Uma explosão ao redor de você puxa rivais e recupera 300 PV por alvo.',
 phoenix:'Uma coroa de fogo segue você por quatro pulsos. Cada rival atingido também pega fogo.',
 encore:'Três batidas ao redor de você aceleram e curam aliados e ferem rivais.',
 cyclone:'Três espirais de projéteis empurram os adversários para longe.',
 refraction:'Uma estrela de doze raios ricocheteia pelas paredes.',
 dedeEcho:'O pisão gera 500 de armadura por 3 s e um eco de 450 de dano na posição inicial, sem duplicar o dano do pouso.',
 requiem:'Usa o ataque, o Super, o visual e as habilidades evoluídas do corpo possuído. A vítima recupera sua forma anterior ao sair.'
}

// O motor local e o servidor executam as mesmas técnicas. Os golpes extras
// não geram novos créditos de Super ou Gange por projétil adicional.
A.castEvo=(s,p,u,power=false)=>{
 if(p.hero===A.fantomId||p.hero===A.dedeId||!p.evolved||p.shvActor||p.collectorEcho||(!power&&p.shotIndex%3!==0))return
 const form=A.evoForms[p.hero],color=form[2],key=form[power?4:3],a=p.angle
 const scale=(A.survival(s.mode)?.56:1)*(p.hero===15?.75:1)
 const at=(distance,angle=a)=>({x:A.clamp(p.x+distance*Math.cos(angle),-s.W+.2,s.W-.2),z:A.clamp(p.z+distance*Math.sin(angle),-s.H+.2,s.H-.2)})
 const aim=at(A.clamp(Number.isFinite(u.distance)?u.distance:6,0,power?10:A.heroes[p.hero].range))
 const bolt=(angle,damage,kind='',bounce=false,delay=0,origin=p,range=12)=>{
  const speed=17
  s.shots.push({owner:p.id,id:++s.seq,x:origin.x,z:origin.z,vx:speed*Math.cos(angle),vz:speed*Math.sin(angle),r:.225,life:range/speed,color,damage:damage*scale,evoBolt:kind||'spark',bounce,pulsoDelay:delay,hits:{}})
 }
 const burst=(kind,point,r,damage,count=1,interval=.6,delay=.25,follow=false)=>{
  ;(s.evoZones??=[]).push({id:++s.seq,owner:p.id,death:p.deaths,kind,x:point.x,z:point.z,r,damage:damage*scale,left:count,interval,next:s.t+delay,follow,color})
 }
 const aura=(kind,r,dmg,n=1,dt=.7)=>burst(kind,p,r,dmg,n,dt,.03,true)
 const spokes=(n,damage,kind='',bounce=false,delay=0,offset=0)=>{
  for(let j=0;j<n;j++)bolt(a+offset+j*Math.PI*2/n,damage,kind,bounce,delay)
 }
 A.fx(s,p,color,1.25)
 switch(key){
 case 'wing':for(const sign of [-1,1])bolt(a-sign*.16,245,'',true,0,at(.62,a+sign*Math.PI/2),16);break
 case 'wave':bolt(a,330,'wave');break
 case 'seed':burst('seed',aim,3,200);break
 case 'ember':case 'blaze':case 'venom':case 'bubble':
  for(const sign of [-1,1])bolt(a+sign*(key==='blaze'?.24:.31),key==='blaze'?275:190,key,key!=='venom')
  break
 case 'vacuum':case 'fall':burst('pull',aim,3,key==='fall'?460:320,1,.6,.48);break
 case 'fork':case 'prism':for(const j of [-1,0,1])bolt(a+j*.26,185,key,key==='prism');break
 case 'ink':for(const sign of [-1,1])burst('ink',{x:aim.x-sign*1.65*Math.sin(a),z:aim.z+sign*1.65*Math.cos(a)},1.85,285,1,.6,.5);break
 case 'slam':aura('push',4.4,370);break
 case 'egg':for(let j=1;j<=3;j++)burst('egg',at(j*3),1.9,260,1,.6,j*.24);break
 case 'dash':p.haste=1.4;bolt(a,330,'fork');break
 case 'clock':p.reload=Math.min(.99,p.reload+.55);bolt(a,290,'wave',false,0,p,16);break
 case 'chain':aura('chain',9,270);break
 case 'static':for(let j=0;j<3;j++)bolt(a,145,'fork',false,j*.13);break
 case 'bite':aura('bite',3.8,340);break
 case 'frost':burst('slow',aim,2.8,300);break
 case 'drain':aura('drain',4.2,300);break
 case 'seal':burst('seal',aim,2.9,335,1,.6,.55);break
 case 'mine':burst('push',aim,3.4,495,1,.6,.7);break
 case 'arc':spokes(4,245,'',true);break
 case 'thread':bolt(a,365,'thread',false,0,p,13);break
 case 'rhythm':aura('rhythm',5,0);break
 case 'gust':bolt(a,350,'gust');break
 case 'shell':p.guard=Math.max(p.guard,.8);spokes(8,205);break
 case 'squad':for(const delay of [.2,.52])for(let j=-2;j<=2;j++)bolt(a+j*.19,210,'',false,delay,p,16);break
 case 'refuge':aura('refuge',4.6,0,5,.6);break
 case 'spring':burst('spring',aim,4,0,3,.8);break
 case 'volcano':case 'script':for(let j=1;j<=(key==='script'?4:3);j++)burst(key==='script'?'slow':'fire',at(j*3),2.2,440,1,.6,j*.25);break
 case 'eclipse':burst('gravity',aim,4,210,4,.53);break
 case 'dawn':aura('dawn',6,650);break
 case 'fort':aura('fort',5,0);break
 case 'sky':aura('sky',3.5,420,3,1.4);break
 case 'reset':p.fix=3;p.poison=p.burn=0;p.haste=3;break
 case 'relay':aura('relay',8,260,4,.68);break
 case 'tide':burst('push',aim,4.5,450,2,.75);break
 case 'glitch':burst('lock',aim,4.1,250,3,.85);break
 case 'hunt':p.haste=4;aura('bite',3.8,335,3,1.1);break
 case 'dessert':aura('slow',3.5,255,4,.85);break
 case 'night':aura('night',5,620);break
 case 'phoenix':aura('fire',3.6,265,4,.8);break
 case 'encore':aura('rhythm',5,270,3,.88);break
 case 'cyclone':for(let j=0;j<3;j++)spokes(7,190,'gust',false,j*.26,j*.3);break
 case 'refraction':spokes(12,300,'',true);break
 }
}
A.evoBoltHit=(s,b,p,v)=>{
 const kind=b.evoBolt,pass=['fork','wave','thread','gust'].includes(kind)
 b.hits[v.id]=true
 const hp=v.hp
 A.hit(s,v,p,b.damage)
 if(!v.dead&&!v.box&&!v.vault&&!v.shvClone&&!v.pulsoFarol&&!v.bitaCannon&&v.hp<hp){
  if(kind==='thread'||kind==='gust')A.push(s,v,Math.atan2(b.vz,b.vx)+(kind==='thread'?Math.PI:0),1.25)
  if(kind==='wave'||kind==='bubble')v.slow=Math.max(v.slow,1.25)
  if(kind==='venom'){v.poison=Math.max(v.poison,2);v.poisoner=p.id}
  if((kind==='ember'||kind==='blaze')&&v.burn<2){v.burn=2;v.burner=p.id;v.burnDps=145;v.snBlackFire=false}
 }
 return pass
}
A.tickEvo=s=>{
 if(!s.evoZones?.length)return
 s.evoZones=s.evoZones.filter(q=>{
  const p=s.players[q.owner],k=q.kind
  if(!p||p.dead||p.deaths!==q.death)return false
  if(q.follow){q.x=p.x;q.z=p.z}
  if(q.next>s.t)return true
  q.next+=q.interval
  A.fx(s,q,q.color,q.r)
  const inside=(v,from=q,r=q.r)=>!v.dead&&!v.bench&&!v.bag&&A.dist(from,v)<=r&&A.clear(s,from,v)
  for(const v of s.players)if(v.team===p.team&&inside(v)){
   if(k==='spring'){v.burn=v.poison=0;A.heal(v,300,p)}
   if(k==='seed'||k==='dawn')A.heal(v,k==='dawn'?510:340,p)
   if(k==='rhythm'){A.heal(v,230,p);v.haste=Math.max(v.haste,1.25)}
   if(k==='refuge')v.guard=Math.max(v.guard,.64)
   if(k==='fort'){v.armor67=Math.max(v.armor67||0,700);v.armorUntil=Math.max(v.armorUntil||0,s.t+5)}
  }
  if(q.damage){
   const vulnerable=v=>A.superVulnerable(v,p)&&!v.bench
   let targets=A.damageTargets(s,p).filter(v=>vulnerable(v)&&inside(v))
   if(k==='chain'||k==='relay'){
    const first=targets.sort((v,w)=>A.dist(q,v)-A.dist(q,w))[0]
    targets=first?[first]:[]
    if(first&&k==='chain'){
     const other=A.damageTargets(s,p).filter(v=>v!==first&&vulnerable(v)&&inside(v,first,5)).sort((v,w)=>A.dist(first,v)-A.dist(first,w))[0]
     if(other)targets.push(other)
    }
   }
   for(const v of targets){
    const before=v.hp
    A.hit(s,v,p,q.damage*(k==='gravity'&&q.left===1?3:1))
    if(v.hp>=before)continue
    if(!v.box&&['night','bite','drain'].includes(k))A.heal(p,k==='night'?300:k==='bite'?210:180,p)
    if(v.dead||v.box)continue
    if(k==='slow')v.slow=Math.max(v.slow,1.3)
    if(k==='seal')v.stun=Math.max(v.stun,.4)
    if(k==='lock')v.snAttackLock=Math.max(v.snAttackLock||0,s.t+.38)
    if(k==='fire'&&v.burn<1.4){v.burn=1.4;v.burner=p.id;v.burnDps=150;v.snBlackFire=false}
    const a=Math.atan2(v.z-q.z,v.x-q.x)
    if(k==='push'||k==='dawn')A.push(s,v,a,1.65)
    if(['drain','night','pull','gravity'].includes(k)&&(k!=='gravity'||q.left>1))A.push(s,v,a+Math.PI,Math.min(k==='gravity'?.86:1.8,Math.max(0,A.dist(v,q)-.5)))
   }
  }
  return --q.left>0
 })
}
