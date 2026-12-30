'use strict'
A.heroes.push({
 id:17,name:'Wey',rarity:3,role:'Controle',hp:4700,speed:5.25,damage:450,delay:.54,range:14,count:3,
 attack:'Arco-íris',superName:'Trilha napolitana',price:750,color:'#ff659a',coat:'#753d34',superColor:'#ff73bf',skin:'Milk-shake',
 bio:'Uma caixinha de suco napolitano que sonhava em pintar o céu. Seu canudo mistura morango, baunilha e chocolate.',
 special:'Por 10 s, deixa uma trilha de suco que causa 240 de dano a cada meio segundo. A trilha permanece até Wey ser derrotado ou usar outro Super.'
})
A.basicInfo.push('Lança três jatos líquidos em leque, um de cada sabor. Cada jato causa 390 de dano.')
A.superInfo.push(A.heroes[17].special)
A.titles.push('Três sabores')
A.collections.push(['Piquenique','Geladeira turbo','Feitiço de cacau','Rei do sorvete'])
A.heroes.push({id:18,name:'Jey',rarity:4,role:'Algoz',hp:4400,speed:6.7,damage:560,delay:.48,range:12,count:2,attack:'Pulso Sombrio',superName:'Leite do Caos',price:3500,color:'#a855f7',coat:'#20152f',superColor:'#c084fc',skin:'Eclipse de Jey',bio:'Irmão de Wey, domina a energia sombria. Após eliminar um rival, ganha 15% de velocidade por 3 segundos.',special:'Transforma-se por 7 s: ataques em área de 1680 de dano, +25% velocidade e 30% redução de dano.'})
A.basicInfo.push('Duas ondas violetas de 620 de dano cada.')
A.superInfo.push(A.heroes[18].special)
A.titles.push('Pulso das sombras')
A.collections.push(['Viajante','Neon','Feiticeiro','Rei das sombras'])
A.flavors=['#ff4686','#fff0ae','#8c4526']
for(const h of A.heroes)h.speed=Math.round(h.speed*7.8)/10
A.skinColors.push('#50fff5')
const oldLooks=A.looks
A.looks=id=>[...oldLooks(id),{key:'secret:'+id,id,i:8,name:['Asas do vazio','Dinastia de jade','Flor de sangue','Noite elétrica','Cristal do norte','Ícaro','Símbolo proibido','Senhor das almas','Raijin','Fortaleza boreal','Arara cósmica','Rei da pista','Ampulheta rubra','Céu partido','Geada eterna','Sinal de Órion','Presas imperiais','Cascata de calda','Abismo violeta'][id],color:A.skinColors[8],tier:'Secreta',price:2400}]
A.skinColors[9]='#ffcc55'
const previousLooks=A.looks
A.looks=id=>[...previousLooks(id),...(id===11?[{key:'eclipse:11',id:11,i:9,name:'Eclipse Branco',tier:'Lendária',color:'#ffcc55',price:1500}]:[])]
A.heroes.push({id:19,name:'Foster',rarity:4,role:'Controle',hp:5600,speed:5.4,damage:1300,delay:.36,range:13,count:1,attack:'Faísca Rebelde',superName:'Incêndio Total',price:3500,color:'#ff5722',coat:'#bd8245',superColor:'#ff7020',skin:'Zero Grau',bio:'Um palito de fósforo vivo, explosivo e temperamental.',special:'Área de incêndio por 5 s, causando 650 de dano por segundo.'})
A.basicInfo.push('Dispara uma chama de 1300 de dano e queima por 3 s, causando 200 por segundo.')
A.superInfo.push(A.heroes[19].special);A.titles.push('Inferno Vivo');A.collections.push([])
const fosterLooks=A.looks;
A.fosterColors=['#ff5722','#55dfff','#ff9933','#79ff35','#ffdb55','#b34aff','#ff7738'];
A.looks=id=>id!==19?fosterLooks(id):['Original','Zero Grau','Vulcânico','Radioativo','Imperador','Infernal','Palito Queimado'].map((name,i)=>({key:(i===0?'base':'foster'+i)+':19',id,i,name,tier:['Original','Rara','Épica','Mítica','Lendária','Secreta','Lendária'][i],color:A.fosterColors[i],price:[0,260,450,700,1050,2400,2900][i],currency:'coins'}));
A.looksAll=A.heroes.flatMap(h=>A.looks(h.id))
A.wakes=[
 ['Esquadrilha de elite','Onze raios que também incendeiam.'],
 ['Fortaleza','Escudo por 5 s. Protege aliados em 5 m por 2 s.'],
 ['Renascimento','Cura 3.000 PV em 9 m e remove veneno e fogo.'],
 ['Caldeira','Explosão em 7 m que incendeia os alvos.'],
 ['Dobra espacial','Salta até 8 m e causa 1.150 de dano na chegada.'],
 ['Sol duplo','36 raios em círculo que empurram os inimigos.'],
 ['Chuva de grafite','Cinco lápis mais largos em leque.'],
 ['Miasma','Névoa em 8 m que também desacelera.'],
 ['Tempestade elemental','24 projéteis alternando os quatro elementos.'],
 ['Muralha','Cinco portas que duram 8 s.'],
 ['Ovos gigantes','14 ovos com maior alcance de explosão e dano.'],
 ['Pista livre','Corrida de 7 s que empurra os rivais atingidos.'],
 ['Linha do tempo','Ao voltar, restaura o FIX e ganha 2 s de escudo.'],
 ['Tempestade elétrica','Campo maior, com 12 pulsos em 6 s.'],
 ['Maré alta','Aprisiona por 3 s num raio de 7 m.'],
 ['Sinal triplo','Cria três clones que disparam por 9 s.'],
 ['Gula','Engole de mais longe e recupera até 1.400 PV.'],
 ['Calda pegajosa','Trilha mais larga que desacelera e causa 360 de dano por pulso.'],['Caos absoluto','Transformação monstruosa por 10 segundos.'],['Inferno Vivo','Área 40% maior e rastro de fogo durante 5 segundos.']
]
A.modes.push(...[
 ['Caçador de recompensas','Abata alvos valiosos. Cada eliminação aumenta a recompensa pela sua cabeça. Faça 18 pontos.',18,'coin'],
 ['Rei da arena','Um gigante contra cinco. O rei vence se resistir 90 s ou fizer 12 abates. Os caçadores precisam derrubá-lo.',12,'crown'],
 ['Invasão','Até três aliados enfrentam 20 ondas. Se todos caírem ao mesmo tempo, a invasão vence.',20,'heroes'],
 ['Guerra territorial','Domine os três fortes. Cada forte da sua equipe rende um ponto por segundo. Meta de 65.',65,'flag'],
 ['Roubo de poderes','Cada abate substitui seu Super pelo da vítima até morrer ou roubar outro. Faça 10 abates.',10,'bolt'],
 ['Apocalipse','O chão racha e desaba por setores. Último sobrevivente vence.',1,'skull']
].map(([name,info,goal,icon])=>({name,info,goal,icon})))
// Slot 9 pertence ao editor de arenas.
A.maps[10]={name:'SORTEP • Dojô do portal',theme:'castle',ground:'#CF8063',edge:'#632E4A',base:'#702948',cap:'#ffcb68',blocks:[],features:[{type:5,x:-9,z:0},{type:5,x:9,z:0}]}
A.maps[11]={name:'SORTEP • Ruínas do portal',theme:'ruin',ground:'#58978B',edge:'#203E50',base:'#314763',cap:'#90ECD4',blocks:[],features:[{type:3,x:-6,z:0},{type:3,x:6,z:0},{type:4,x:0,z:6},{type:4,x:0,z:-6}]}
for(const i of [10,11])for(const d of [1,-1])for(const [x,z,w,h] of (i===10?[[5,-4,1,5],[10,4,5,1],[2,7,5,1],[13,-4,2,2]]:[[3,3,4,1],[7,-4,2,4],[12,2,1,4],[3,-7,4,1],[11,-7,3,1]]))A.maps[i].blocks.push({x:x*d,z:z*d,w,h})

// A superfície passa de 38 × 22 para 66 × 38 metros. Os corredores centrais continuam transitáveis.
A.scaleX=A.W/19
A.scaleZ=A.H/11
for(const map of A.maps){
 if(!map)continue
 for(const b of map.blocks){b.x*=A.scaleX;b.z*=A.scaleZ;b.w*=1.42;b.h*=1.42}
 for(const q of map.features||[]){q.x*=A.scaleX;q.z*=A.scaleZ}
}

A.modes[18]={name:'Cofre',icon:'chest',goal:100000,info:'3 contra 3 • Proteja seu cofre de 100.000 PV e destrua o rival primeiro.'}
A.modes[17]={name:'Robozão',icon:'bolt',goal:0,info:'Equipe de 5 • +1 troféu a cada 10 s • Mega Robô evolui a cada 30 s.'}
A.modes[16]={name:'Ruínas',icon:'skull',goal:1,info:'Battle Royale • 30 jogadores. Fuja da névoa e seja o último de pé!'}
A.ruinNames='Íris Atlas Néon Cora Ícaro Jade Kira Lume Nilo Runa Yuri Bruma Maia Lira Otto Astro Nami Zico Nia Vega Zero Ravi Noa Kiwi Bia Thor Riko Juno Zuri Paco'.split(' ')
A.ruinSpawns=Array.from({length:30},(_,i)=>({x:(i%6-2.5)*31,z:(Math.floor(i/6)-2)*26}))
// Pátios ligados por corredores, com o altar central livre para o último círculo.
A.maps[12]=(()=>{
 const blocks=[],features=[],cells=new Map()
 function wall(x,z,w,h){
   if(Math.abs(x)<w/2+6&&Math.abs(z)<h/2+6)return
   const b={x,z,w,h};blocks.push(b)
   for(let i=Math.floor((x-w/2-3)/12);i<=Math.floor((x+w/2+3)/12);i++)
   for(let j=Math.floor((z-h/2-3)/12);j<=Math.floor((z+h/2+3)/12);j++){
     const key=i*100+j
     if(!cells.has(key))cells.set(key,[])
     cells.get(key).push(b)
   }
 }
 A.ruinSpawns.forEach(({x,z},i)=>{
   const a=i%2?-1:1,b=Math.floor(i/6)%2?-1:1
   const court=(i*7+Math.floor(i/6))%4
   if(court===0){
     for(const d of [-1,1]){wall(x+d*9,z+6,2.5,2.5);wall(x+d*9,z-6,2.5,2.5)}
     wall(x,z-b*9,8,1.8)
   }else if(court===1){
     wall(x+a*9,z,2,10);wall(x-a*9,z,2,5)
     wall(x-a*6,z-b*7,8,2);wall(x,z+b*8,2.8,2.8)
   }else{
     wall(x+a*8,z+b*6,8,1.8);wall(x+a*11,z+b*2,2,6)
     wall(x-a*7,z-b*5,2.8,2.8);wall(x-a*8,z+b*7,5.8,1.8)
     wall(x+a*4,z-b*8,2,4)
   }
   if(i%3!==1)features.push({type:3,x:x-a*5,z:z+b*4})
   if(i%2===0)wall(x-a*4,z+b*10,3,1.5)
 })
 for(const x of [-1,1])for(const z of [-1,1])wall(7*x,7*z,2.5,2.5)
 const near=(x,z,r)=>r>3?blocks:cells.get(Math.floor(x/12)*100+Math.floor(z/12))||[]
 return {name:'Templo do Sol',theme:'temple',ground:'#4b9183',edge:'#143c49',base:'#384162',cap:'#f5c67c',blocks,features,near}
})()


// Rotas espelhadas, cursos de água e ilhas de cobertura por arena.
for(const i of [0,1,2,3,4,5,6,7,8,10,11,12]){
 const m=A.maps[i],wide=i===12,tiles=m.features??=[]
 let seed=971+i*1039
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const free=(x,z,r)=>!A.blocked(i,x,z,r)&&!tiles.some(t=>Math.abs(x-t.x)<r+.8&&Math.abs(z-t.z)<r+.8)
 const safe=(x,z)=>wide?Math.hypot(x,z)>7&&!A.ruinSpawns.some(q=>Math.hypot(x-q.x,z-q.z)<3.2):
   Math.abs(z)>1.8&&!(Math.abs(x)>18&&Math.abs(Math.abs(z)-13.4)<2.3)&&Math.hypot(x,z)>4
 if(!wide){
   // Coberturas laterais, mantendo a linha de gol, os portais e o eixo do meio.
   let count=0
   for(let n=0;n<240&&count<7;n++){
     const x=Math.floor(rnd()*26)+2,z=(rnd()<.5?-1:1)*(4+Math.floor(rnd()*12))
     const [w,h]=[[4,1.5],[1.6,4],[2.6,2.6],[3,1.5]][(i+count)%4]
     if(!safe(x,z)||x>18&&Math.abs(Math.abs(z)-13.4)<3.5||!free(x,z,Math.max(w,h)/2+1.65))continue
     for(const d of [-1,1])m.blocks.push({x:x*d,z:z*d,w,h})
     count++
   }
 }
 for(const type of [2,3]){
   const goal=wide?(type===2?34:45):type===2?4+i%3:9+i%4
   let made=0
   for(let n=0;n<goal*70&&made<goal;n++){
     const x=2+Math.floor(rnd()*(wide?85:27)),z=(rnd()<.5?-1:1)*(3+Math.floor(rnd()*(wide?54:12)))
     const line=(made+i)%3,dx=line===1?0:1.88,dz=line===1?1.88:0
     const patch=[[0,0],[dx,dz],...(type===2||wide?[[0,1.88],[1.88,1.88],[1.88,0]]:line===2?[[0,1.88]]:[])]
     const points=[]
     for(const [a,b] of patch)for(const s of [-1,1]){
       const X=s*(x+a),Z=s*(z+b)
       if(points.some(t=>t.x===X&&t.z===Z))continue
       if(safe(X,Z)&&free(X,Z,1.02))points.push({type,x:X,z:Z})
     }
     if(points.length<(type===2?7:4))continue
     tiles.push(...points);made++
   }
 }
}

for(const [id,name,color,coat,damage,attack,superName,special] of [[20,'Six','#21e5ff','#12365b',1250,'Queda do Seis','Impacto Gravitacional','Um 6 colossal cai do céu: 2250 de dano (+350 no centro), atordoa por 1,1 s e aplica lentidão por 2,2 s.'],[21,'Seven','#ffae38','#592044',1100,'Selo Sete','Domínio do Sete','Selo gigante por 5 s: 600 de dano por segundo e lentidão.']]){
 A.heroes.push({id,name,color,coat,damage,attack,superName,special,rarity:4,role:'Detonador',hp:4600,speed:5.3,delay:.9,range:14,count:1,price:3500,superColor:color,skin:'Neon',bio:'Irmãos numerais: não causam dano um ao outro quando estão a até 6 m.'});
 A.basicInfo.push(id===20?'Um número 6 sobe e despenca verticalmente: 1250 de dano (+350 no centro), raio de 2,15 m.':'Lança um 7 que causa 1100 de dano e deixa um selo por 2 s (400 de dano/s).');A.superInfo.push(special);A.titles.push(name+' • Elo fraterno');A.collections.push(['Patrulha','Máquina','Arcano','Imperial']);A.wakes.push(['Elo supremo','Explosões ampliadas.']);
}
const twinLooks=A.looks;A.looks=id=>id<20?twinLooks(id):(id===20?['Original','Glacial','Samurai Neon','Rei Abissal','Solar Supremo']:['Original','Vespa Tática','Fantasma Lunar','Imperador Rubi','Dragão Celestial']).map((name,i)=>({key:(i?'numeral'+i:'base')+':'+id,id,i,name,tier:['Original','Rara','Épica','Mítica','Lendária'][i],color:(id===20?['#21e5ff','#a8edff','#fa42ce','#916aff','#ffcf48']:['#ffae38','#e7ff39','#b6c9ff','#ff365b','#39ffbc'])[i],price:[0,350,750,1500,2900][i],currency:'coins'}));A.looksAll=A.heroes.flatMap(h=>A.looks(h.id));
A.brothers=(p,k)=>!!k&&((p.hero===20&&k.hero===21)||(p.hero===21&&k.hero===20))&&A.dist(p,k)<=6;
const oldFix=A.fixTime;A.fixTime=p=>p.hero>=20?.98:oldFix(p);

A.heroes.push({id:22,name:'KITAA (>O)',rarity:5,role:'Destruidor',hp:5200,speed:5.2,damage:1200,delay:.65,range:9,count:1,attack:'Detonador',superName:'Canhão Autônomo',special:'Canhão de 5200 HP, alcance 7 m, bombas de 800 a cada 1,5 s até ser destruído.',price:4500,color:'#bd65ff',coat:'#24213c',superColor:'#bd65ff',skin:'Abissal',bio:'Robô blindado que marca inimigos para detonação remota.'});
A.basicInfo.push('Disparo de 1200 a 9 m. Aperte novamente para detonar a última marca: 1500 de dano.');A.superInfo.push(A.heroes[22].special);A.titles.push('Canhão Autônomo');A.collections.push([]);A.wakes.push(['Singularidade','Canhão autônomo de suporte.']);
const priorChargeLooks=A.looks;A.looks=id=>id!==22?priorChargeLooks(id):['Original','Abissal','Cyber','Buraco Negro','Deus do Caos'].map((name,i)=>({key:(i?'collapse'+i:'base')+':22',id,i,name,tier:['Original','Rara','Épica','Mítica','Lendária'][i],color:['#bd65ff','#f13c83','#20eaff','#795bff','#ffd45a'][i],price:[0,350,750,1500,2900][i],currency:'coins'}));A.looksAll=A.heroes.flatMap(h=>A.looks(h.id));

// DC — O Caos Vivo
A.heroes.push({id:23,name:'DC',rarity:5,role:'Controle',hp:5600,speed:5.8,damage:1150,delay:.65,range:8,count:1,attack:'Trinca do Caos',superName:'Colapso de Fúria',special:'3 FIX: cheio = puxão (750); 2 = golpe (1150); 1 = explosão (1650). Super atrai rivais e explode (2200), recupera os 3 FIX. Fúria: +25% de dano abaixo de 30% da vida.',price:3500,color:'#ffca96',coat:'#65bda0',superColor:'#ff9869',skin:'Radioativo',bio:'Uma criatura de braços erguidos e folhas verdes que transforma o caos em energia.'});
A.basicInfo.push('Dispara uma esfera de 1150 de dano que desacelera por 1,7 s.');A.superInfo.push(A.heroes[23].special);A.titles.push('O Caos Vivo');A.collections.push([]);A.wakes.push(['Caos absoluto','Amplia a explosão para 7 m.']);
const dcPreviousLooks=A.looks;A.looks=id=>id!==23?dcPreviousLooks(id):['Original','Radioativo','Demoníaco','Galáctico','Rei do Caos','Congelado'].map((name,i)=>({key:(i?'dc'+i:'base')+':23',id,i,name,tier:['Original','Rara','Épica','Mítica','Lendária','Épica'][i],color:['#ffca96','#a5ff40','#f04c52','#9975ef','#ffd45a','#9beaff'][i],price:[0,350,750,1500,2900,750][i],currency:'coins'}));A.looksAll=A.heroes.flatMap(h=>A.looks(h.id));

const dcPaperLooks=A.looks; A.looks=id=>id===23?[...dcPaperLooks(id),{key:"secret:23",id:23,i:6,name:"DC de Papel",tier:"Secreta",color:"#e7d5ad",price:0,currency:"coins"}]:dcPaperLooks(id); A.looksAll=A.heroes.flatMap(h=>A.looks(h.id));
A.heroes.push({id:24,name:'CD',rarity:5,role:'Detonador',hp:4800,speed:6.2,damage:850,delay:.55,range:10,count:1,attack:'Circuito Vivo',superName:'Inversão de Comandos',special:'Inverte movimento e mira por 1,5 s em 7 m. Sobrecarrega terminais (+50% dano).',price:3500,color:'#ff6551',coat:'#367bd1',superColor:'#45eaff',skin:'Glitch',bio:'Cada FIX instala um terminal que causa 850 de dano em um raio de 2,2 m. Terminais conectados também causam dano e carregam o Super.'});
A.basicInfo[23]='Três FIX: puxão, golpe frontal e explosão circular.';A.basicInfo.push('Lança pelo alto em 0,8 s, com alerta no chão. Até 3 terminais de 1800 HP por 6 s, conectados a até 7 m. Ligações: 850 de dano; interior: 420/s. Destruição: explosão de 650.');A.superInfo.push(A.heroes[24].special);A.titles.push('Programador do Caos');A.collections.push([]);A.wakes.push(['Interferência ampliada','Amplia a interferência para 9 m.']);
const cdLooks=A.looks;A.looks=id=>id!==24?cdLooks(id):['Original','Glitch','Arcade','Cibernético','Cósmico','CD de Papel'].map((name,i)=>({key:(i===5?'secret':i?'cd'+i:'base')+':24',id,i,name,tier:['Original','Rara','Épica','Mítica','Lendária','Secreta'][i],color:['#ff6551','#9dff51','#ef56c8','#54dfff','#8b79ff','#e7d5ad'][i],price:[0,350,750,1500,2900,0][i],currency:'coins'}));A.looksAll=A.heroes.flatMap(h=>A.looks(h.id));
A.heroes.push({id:25,name:'Valdete',rarity:4,role:'Detonador',hp:4600,speed:5.9,damage:1100,delay:.85,range:13,count:1,attack:'Maré Encantada',superName:'Tsunami Real',special:'Onda de 1800 de dano a 16 m, atravessa paredes, empurra e detona todas as poças (650 por poça, máximo 2 por alvo).',price:3500,color:'#83d9f5',coat:'#164d83',superColor:'#43dfff',skin:'Tropical',bio:'Rainha das Marés: conecte poças para provocar explosões em cadeia.'});
A.basicInfo[25]='3 FIX: Nascente cria poça; Redemoinho cria poça maior que puxa; Ruptura detona poças conectadas a até 6 m (850 por poça, máximo 2 por alvo). Impacto: 1100. Até 4 poças por 8 s.';A.superInfo[25]=A.heroes[25].special;A.titles[25]='Rainha das Marés';A.collections[25]=[];A.wakes[25]=['Maré Suprema','Onda mais larga.'];
const valLooks=A.looks;A.looks=id=>id!==25?valLooks(id):['Original','Tropical','Sereia','Imperial','Deusa dos Oceanos','Valdete de Papel'].map((name,i)=>({key:(i===5?'secret':i?'val'+i:'base')+':25',id,i,name,tier:['Original','Rara','Épica','Mítica','Lendária','Secreta'][i],color:['#83d9f5','#ff935b','#38e3bd','#a88aff','#ffd66b','#e7d5ad'][i],price:[0,350,750,1500,2900,0][i],currency:'coins'}));A.looksAll=A.heroes.flatMap(h=>A.looks(h.id));

A.heroes.push({id:26,name:'Gente Boa',rarity:5,role:'Controle',hp:5300,speed:6.1,damage:450,delay:.65,range:10,count:3,attack:'Órbita Tripla',superName:'Festa da Boa',price:3500,color:'#ffcf22',coat:'#202538',superColor:'#ffe76b',skin:'Neon',bio:'Um sorriso ambulante que transforma a energia dos rivais em ajuda para a equipe.',special:'Lança uma bola sobre paredes: impacto de 1100 e seis esferas de ricochete por 7 s, 450 de dano cada.'});
A.basicInfo[26]='Um FIX: lança três bumerangues em órbita, 450 de dano na ida e na volta. O FIX retorna somente quando todos voltarem.';A.superInfo[26]=A.heroes[26].special;A.titles[26]='Sempre na Boa';A.collections[26]=[];A.wakes[26]=['Boa Vibe Suprema','Aumenta o impacto do Super para 1400.'];
const genteLooks=A.looks;A.looks=id=>id!==26?genteLooks(id):['Original','Neon','Praiano','Disco','Rei da Boa Vibe','Gente Boa de Papel'].map((name,i)=>({key:(i===5?'secret':i?'gente'+i:'base')+':26',id,i,name,tier:['Original','Rara','Épica','Mítica','Lendária','Secreta'][i],color:['#ffcf22','#67ffb5','#ff9955','#dca4ff','#ffe68b','#e7d5ad'][i],price:[0,350,750,1500,2900,0][i],currency:'coins'}));A.looksAll=A.heroes.flatMap(h=>A.looks(h.id));

// Supers reformulados: nomes, descrições e Ganges no mesmo cadastro usado pela coleção.
for(const [id,name,info,wake,detail] of [
 [3,'Fissura Vulcânica','Abre três fissuras na direção da mira. As erupções explodem em sequência após 0,60 / 0,85 / 1,10 s, quebram paredes e causam 1.900 de dano (uma vez por alvo).','Caldeira','Quatro erupções mais largas que incendeiam os inimigos.'],
 [7,'Agulha Venenosa','Agulha perfurante de até 11 m: 1.600 de dano e veneno nos inimigos; 800 de cura e antídoto nos aliados. Os dois efeitos duram 2 s. Paredes bloqueiam o projétil.','Miasma','Alcance de 14 m e lentidão nos inimigos atingidos.'],
 [13,'Relé de Tempestade','Lança um relé até 9 m, com aviso de 0,7 s. Por 4 s, solta oito descargas de 430 de dano que saltam entre até três inimigos próximos, sem atravessar paredes.','Tempestade em Rede','Relé até 11 m, alcance inicial de 5 m e duração de 6 s.'],
 [14,'Bolha Captora','Dispara uma grande bolha até 9 m. O primeiro inimigo atingido fica preso por 2 s, sem se mover nem atacar. Paredes e escudos bloqueiam a bolha.','Maré Alta','Bolha maior, alcance de 12 m e aprisionamento por 2,6 s.'],
 [19,'Rastro de Incêndio','Acende três trechos de fogo na direção da mira, com aviso antes da ignição. Cada trecho dura 5 s e causa 650 de dano por segundo, sem acumular dano nas sobreposições.','Inferno Vivo','Quatro trechos maiores de incêndio.'],
 [23,'Armadilha de Colapso','Marca uma área até 7 m. Após 0,55 s atrai os inimigos; 0,55 s depois explode causando 2.200 de dano e empurrando quem não escapou. Recupera os 3 FIX.','Caos Absoluto','Alcance de 9 m e área maior.'],
 [24,'Disco de Interferência','Arremessa um disco pelo alto até 10 m. Após 0,85 s, inverte os controles dos inimigos atingidos por 1,5 s e sobrecarrega os terminais por 3 s (+50% de dano).','Interferência ampliada','Disco alcança 13 m e interfere numa área maior.']
]){
 const h=A.heroes[id];h.superName=name;h.special=info;A.superInfo[id]=info;A.wakes[id]=[wake,detail];
}


A.snImages=[];A.snPowers=[];A.snById={}

// Bita and Zapp reworked mechanics, model/skins unchanged.
A.heroes[1].superName='Estação Vital';A.superInfo[1]=A.heroes[1].special='Instala um canhão destrutível de 4.200 PV até 7 m. A zona de 5 m recupera 120 PV por segundo dos rivais; permanece até ser destruído ou substituído.';
A.basicInfo[1]='Três projéteis em leque; 640 de dano por projétil.';A.wakes[1]=['Estação Reforçada','Canhão com 5.250 PV, alcance de instalação de 9 m e zona de 6 m. A cura permanece 120 PV/s.'];
A.heroes[13].attack='Circuito Duplo';A.heroes[13].superName='Relé em Cadeia';A.basicInfo[13]='Dois projéteis de 600. Acertar ambos no mesmo Xunk fecha o circuito: +220 de dano, lentidão de 0,75 s e arco de 420 a outro rival visível num raio de 4,5 m.';
A.superInfo[13]=A.heroes[13].special='Posiciona relé até 9 m. Cinco pulsos, um por segundo, atingem rivais numa área de 4,7 m por 560 de dano cada. Uma descarga extra de 300 pode saltar a um rival fora da zona, até 3,5 m do primeiro.';A.wakes[13]=['Rede Energizada','Relé alcança 11 m, raio de 5,6 m e seis pulsos em 6 s.'];
