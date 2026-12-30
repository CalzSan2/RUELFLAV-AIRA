'use strict'
globalThis.A = {
  rarities:['Comum','Raro','Super-raro','Épico','Mítico','Lendário','Heroico'],
  colors:['#92eb90','#55ccff','#7391ff','#e58cff','#ff778c','#ffcf49','#ff9364'],
  heroes:[
    ['Finn','Piloto das ilhas flutuantes, encontrou um motor de tempestade num dirigível perdido.',4200,5.8,720,.36,16,1,'Raio celeste','Rajada de sete raios',0,'#ff7220','#185bdd','Aurora'],
    ['Bita','A mecânica de Órion construiu o próprio corpo de aço para explorar novas luas.',6300,4.6,640,.64,9,3,'Dispersor triplo','Instala um canhão que recupera 120 PV por segundo dos Xunks na zona até ser destruído.',280,'#19ded4','#374468','Cobre'],
    ['Pipa','Guardiã saltitante da floresta, carrega a última semente de uma árvore ancestral.',4300,6.3,820,.24,14,1,'Sementes velozes','Cura de 2.400 em área',420,'#fe8ec2','#9d39dd','Menta'],
    ['Brasa','Um pequeno dragão que fugiu da forja real para disputar os torneios do céu.',4800,5.1,380,.55,11,4,'Chamas em leque','Explosão ao redor',680,'#fa4341','#852036','Geada'],
    ['Orbe','Mago astral de chapéu e cajado que aprendeu a dobrar distâncias entre dois mundos.',3400,5.6,1050,.66,20,1,'Pulso astral','Portal de 3 s: atrai rivais em 5 m, reduz velocidade em 60%, causa 400 de dano por segundo e explode por 1.200 de dano.',950,'#7742ed','#321d78','Solar'],
    ['Zênite','A leoa coroada das dunas guarda um sol pulsante entre as patas.',5100,5.3,530,.44,15,2,'Raios gêmeos','Tempestade circular',1250,'#ffc629','#e35c1c','Eclipse'],
    ['Grol','Um lápis que ganhou vida no caderno de um cartógrafo. Ataca por cima dos muros e desenha rotas de fuga para a equipe.',4100,5.35,1350,.86,11,1,'Chuva de grafite','Três lápis em leque',560,'#ffbf22','#214ac4','Aquarela'],
    ['Jone Pikes','Nas ilhas suspensas, Jone Pikes aprendeu a condensar veneno nas mãos. Seu veneno fere rivais e vira um antídoto restaurador para os aliados.',4700,6.1,1320,.52,3.8,1,'Toque tóxico','Projétil perfurante: 1.600 de dano aos rivais e 800 de cura aos aliados, com efeito contínuo por 2 s.',1900,'#bd66ff','#31184c','Corvo'],
    ['Ktrak Calzsan','Guardião do boné branco. Domina quatro elementos e combina suas forças para proteger as ilhas de Aira.',4950,5.9,760,.48,15,1,'Quatro elementos','Dispara um círculo de 16 projéteis que alternam os quatro efeitos elementais.',1900,'#ff5e28','#cb1829','Ronin'],
    ['Hub Hub','A porta de uma fábrica de brinquedos ganhou pernas. Agora protege quem estiver atrás dela.',7900,4.85,1450,.68,3.7,1,'Portada','Ergue três portas à frente. Elas bloqueiam movimento e tiros por 5 segundos.',880,'#f89922','#2370cd','Cofre'],
    ['Kel','O carteiro de penas das Ilhas do Vento largou a mochila para defender seu ninho. Onde ele passa, chove ovo!',4100,6,810,.53,14,1,'Ovada','Voa por 5 segundos sem receber dano. Solta um ovo a cada meio segundo, totalizando 10 impactos de 570 em área.',1250,'#ffcd30','#139eab','Tucano'],
    ['Laranja Player','O corredor de jaqueta preta e vermelha transforma velocidade em golpes de impacto. Troque de marcha com Q.',4800,6.8,970,.38,4.1,1,'Marcha dupla','Acelera por 5 s. Atinge os rivais no caminho com 920 de dano e atravessa o espaço entre eles.',1900,'#ff4828','#171621','Drift'],
    ['Tik Tak','Um relógio de bolso que se perdeu no tempo. Guarda quatro segundos do próprio passado.',4300,5.45,770,.48,16,1,'Ponteiro','Volta à posição, vida e FIX de quatro segundos atrás, sem perder vida ou cargas. No início, usa a lembrança mais antiga.',1250,'#ffcb37','#28559f','Cuco'],
    ['Zapp','A tomada que escapou da oficina de Bita encontrou uma nova fonte de energia nas tempestades.',4500,5.6,600,.62,13,2,'Contato de Raios','Instala um relé de descargas que conecta rivais próximos.',650,'#ffe436','#292478','Alta tensão'],
    ['Bolho','Uma bolha de sabão que coleciona reflexos do céu e prende quem tenta estourá-la.',3900,5.95,705,.46,14,1,'Espuma','Aprisiona os rivais a até 5 m em bolhas por 2,2 s. Eles ficam sem se mover ou atacar.',680,'#63ebff','#775bef','Axolote'],
    ['VHS','Uma TV de tubo que só sintoniza batalhas. Seus ecos confundem a mira dos rivais.',4400,5.6,610,.41,15,1,'Ruído','Invoca dois clones por 8 s. Cada um dispara cópias de 340 de dano e pode absorver um tiro.',950,'#9b70ef','#222654','Canal 8'],
    ['Dentão','Uma planta carnívora que trocou o vaso pelo campo de batalha e nunca recusa um lanche.',7200,5.2,1320,.67,3.6,1,'Mordida','Engole um rival à frente por 1,2 s e o cospe na direção da mira, empurrando e causando 1.650 de dano.',950,'#8cdd35','#da215a','Orquídea']
  ].map(([name,bio,hp,speed,damage,delay,range,count,attack,special,price,color,coat,skin],id)=>({id,rarity:id>=11?[6,5,3,3,4,4][id-11]:id===10?5:id===9?4:id>=7?6:id===6?3:id,role:['Tiro Preciso','Tanque','Suporte','Destruidor','Tiro Preciso','Destruidor','Detonador','Algoz','Controle','Tanque','Tiro Preciso','Algoz','Tiro Preciso','Controle','Controle','Controle','Tanque'][id],
    superName:['Esquadrilha','Blindagem','Primavera','Erupção','Colapso Astral','Sol nascente','Traço triplo','Névoa violeta','Convergência','Tranca tripla','Revoada','Velocidade máxima','Rebobinar','Curto-circuito','Prisão de sabão','Interferência','Bom apetite'][id],
    superColor:['#00edff','#418aff','#54ff7b','#ff602f','#cf73ff','#ffda24','#ff9a23','#cc6aff','#fff0a4','#6ff9fa','#fff07d','#ff412f','#ffd44c','#55deff','#a0fffb','#fc49e8','#aaff36'][id],
    name,bio,hp,speed,damage,delay,range,count,attack,special,price,color,coat,skin})),
  clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),
  dist:(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
}

A.forms={
 11:[
 {name:'Arrancada',color:'#ff6435',range:4.1,damage:970,speed:21,effect:'dash',info:'Golpe em arco e impulso de 1,3 m.'},
 {name:'Cruzeiro',color:'#ffdb4c',range:16,damage:670,speed:24,effect:'speed',info:'Dispara uma onda veloz e ganha 10% de velocidade ao correr.'}
 ],
 7:[
  {name:'Perto',color:'#e572ff',range:3.8,damage:1320,speed:22,effect:'toxin',info:'Golpe em arco: 1.320 de dano e veneno nos rivais; 660 de cura e regeneração nos aliados por 2 s.'},
  {name:'Longe',color:'#9d54ff',range:17,damage:760,speed:18,effect:'toxin',info:'Projétil venenoso: 760 de dano nos rivais; 380 de cura e regeneração nos aliados por 2 s.'}
 ],
 8:[
  {name:'Água',color:'#28e6ff',range:15,damage:760,speed:18,effect:'water',info:'Reduz a velocidade do alvo em 48% por 1,7 s.'},
  {name:'Terra',color:'#edaa59',range:10,damage:1150,speed:12,effect:'earth',info:'Ao acertar, ganha 48% de resistência por 1,4 s.'},
  {name:'Fogo',color:'#ff591f',range:13,damage:730,speed:17,effect:'fire',info:'Incendeia o alvo por 2 s, causando 420 de dano extra.'},
  {name:'Ar',color:'#aeffdd',range:18,damage:660,speed:23,effect:'wind',info:'Empurra o alvo até 2,8 m, sem atravessar muros.'}
 ]
}
A.form=p=>p.hero===28&&!A.sinalHero?.(p.hero)&&A.snPower?{...A.heroes[28],range:A.snPower(p).range,color:A.snPower(p).color}:A.forms[p.hero]?.[p.form]||A.heroes[p.hero]
A.fixTime=p=>p.boss?.55:[.88,1.04,.74,1.05,1.1,.97,1.18,1.1,1.04,1.2,.9,.86,1,.94,.93,1,1.17,.98,.95,1.6][p.hero]
A.superInfo=[
 'Dispara sete raios de 990 de dano em leque na direção da mira.',
 'Bloqueia ataques por 3 segundos. A névoa ainda causa dano.',
 'Recupera até 2.400 PV para Pipa e aliados em um raio de 6 m. Veneno impede a cura.',
 'Atinge os rivais a menos de 5 m com uma explosão de 1.900 de dano.',
 'Teleporta até 5,3 m na mira, atravessa muros e bloqueia ataques por 1 s.',
 'Dispara 24 raios em círculo. Cada raio causa 1.500 de dano.',
 'Lança três lápis em direções diferentes. Cada um causa 1.940 de dano.'
]
A.superInfo.push(A.heroes[7].special,A.heroes[8].special,A.heroes[9].special,A.heroes[10].special,...A.heroes.slice(11).map(h=>h.special))
A.basicInfo=['Um tiro rápido e preciso.','Três disparos em leque.','Sementes de disparo rápido.','Quatro chamas a curta distância.','Pulso de longo alcance.','Dois raios paralelos.','O lápis cai na mira depois de 0,62 s e passa por cima de paredes.','Os dois modos envenenam rivais e curam aliados com metade do dano. O antídoto regenera por 2 s; veneno inimigo impede cura.','Cada elemento muda o efeito dos seus ataques.','Acerta todos os inimigos no arco à frente com uma porta de plástico.','Lança um ovo na direção da mira. Ao voar, substitui os disparos pela chuva de ovos.']
A.basicInfo.push('Um avanço curto ou uma onda de velocidade.','Lança um ponteiro preciso.','Dispara duas faíscas em leque.','Dispara uma bolha que desacelera o alvo.','Envia uma linha de interferência.','Morde os inimigos num arco à frente.')
A.skinTypes=['base','skin','exclusive','limited','sail','mecha','witch','royal']
A.skinTiers=['Original','Rara','Lendária','Mítica','Comum','Épica','Mítica','Lendária']
A.skinColors=['#d9efff','#65d8ff','#ffcd50','#ff829e','#80efac','#d999ff','#ff829e','#ffcd50']
// As chaves antigas continuam válidas nos perfis da temporada.
A.collections=[
 ['Rali das nuvens','Mergulho abissal','Ás de Aira','Cometa rubro'],
 ['Caixa de som','Fliperama','Locomotiva','Estação orbital'],
 ['Jardineira','Abelha rainha','Sakura','Cogumelo azul'],
 ['Pimenta','Dinossauro','Trovão','Dragão de jade'],
 ['Fantasma','Observatório','Buraco negro','Relógio eterno'],
 ['Escaravelho','Gladiadora','Oráculo do Nilo','Sol invicto'],
 ['Giz de cera','Caneta tinteiro','Pincel vivo','Arquiteto'],
 ['DJ Pikes','Grafiteiro','Rei das cobras','Máfia violeta'],
 ['Capoeira','Surfista','Monge de pedra','Avatar dos ventos'],
 ['Cabine inglesa','Geladeira','Sarcófago','Castelo ambulante'],
 ['Entregador','Pinguim','Pavão','Fênix'],
 ['Treino de rua','Motocross','Raio escarlate','Lenda da pista'],
 ['Despertador','Cronômetro','Ampulheta','Meia-noite'],
 ['Eletricista','Bobina','Plasma','Trovão real'],
 ['Banho de espuma','Submarino','Água-viva','Pérola do mar'],
 ['TV retrô','Cassete','Sinal pirata','Holograma'],
 ['Cacto','Primavera','Espinhos','Carnívora real']
]
A.looks=id=>{
 const names=['Original',A.heroes[id].skin,id===0?'Estelar':id===1?'Satélite':'Constelação',id===2?'Luar':'Magma',...A.collections[id]]
 return A.skinTypes.map((type,i)=>({key:type+':'+id,id,i,name:names[i],tier:A.skinTiers[i],color:A.skinColors[i],price:[0,260,0,0,180,450,700,1050][i]}))
   .filter(l=>l.i!==2&&l.i!==3||l.i===2&&[0,1,5].includes(id)||l.i===3&&[2,3].includes(id))
}
A.looksAll=A.heroes.flatMap(h=>A.looks(h.id))


A.astralColors={0:"#bd68ff",1:"#ff9c24",4:"#b8ffff",5:"#668cff",6:"#f34cff",7:"#ffdc78"};

A.balanceUnread=()=>{try{return localStorage.getItem('aira-news-7.0.8')!=='1'}catch{return true}};

// Taxonomia única dos Xunks. Vantagens são táticas, não multiplicadores de dano.
A.classes=Object.freeze({
 'Destruidor':'Alto dano e boa resistência. Forte contra Tanques e Algozes; cuidado com Tiro Preciso e Detonadores.',
 'Algoz':'Mobilidade para alcançar alvos frágeis. Forte contra Tiro Preciso e Detonadores; cuidado com Tanques e Destruidores.',
 'Tiro Preciso':'Longo alcance e pressão em mapas abertos. Evite aproximações de Algozes e Detonadores.',
 'Detonador':'Lança ataques por cima de obstáculos. Vulnerável à pressão de Tanques e Algozes.',
 'Tanque':'Muita vida para segurar a linha de frente. Forte contra Algozes; cuidado com Destruidores.',
 'Suporte':'Cura, protege ou fortalece aliados. Evite confrontos diretos contra classes ofensivas.',
 'Controle':'Domina espaço e nega rotas com habilidades em área; menos eficaz em duelos isolados.'
});
