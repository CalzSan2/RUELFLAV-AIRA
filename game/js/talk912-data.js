'use strict';
(() => {
 const roster=[
 ['Lira','Controle',4400,5.8,680,12,'Fita Dupla','Lado B','Mariposa da rádio da ilha. Disco reto que volta, acertando uma vez na ida e uma na volta.','Cópia de luz repete os últimos três segundos de movimentos e disparos, com 50% do dano.','#9c64df','#242044','#56f4f1',4],
 ['Grampo','Controle',6100,5.45,780,10,'Alicate','Linha Direta','Caranguejo eletricista. Primeira pinça marca; segunda puxa o rival marcado.','Cabo de 13 m permanece 7 s. Aliados podem viajar de uma ponta à outra, mesmo carregando a fita.','#f05a28','#a63025','#ffe365',4],
 ['Mola','Tanque',6900,5.2,1280,12,'Punho Retrátil','Guarda Alta','Mola da garagem da ilha. Segure a mira de ataque para estender o alcance do punho.','Por 1,5 s reflete projéteis que chegam pela frente; flancos e costas continuam vulneráveis.','#f44344','#16334c','#f5c34f',4],
 ['Farol','Controle',4900,5.5,760,13,'Varredura','Vigia do Cais','Farol do porto. Dois acertos no mesmo rival revelam sua posição, inclusive no arbusto.','Instala um farol com feixe giratório; revela rivais que cruzam a luz por dois segundos.','#ffd774','#20354e','#ffe874',4],
 ['Caju','Suporte',4700,6,820,12,'Castanha de Tabela','Pomar','Entregador de frutas de skate. Castanha rebate uma vez no muro; acertar após a tabela deixa semente. Aliado coleta cura; rival pode negar.','Cria um pomar que cura aliados em pulsos.','#ffa52c','#288d59','#a9ef63',3]
 ];
 const first=42;
 if(A.heroes.length!==first)throw Error('Talk: IDs inesperados');
 const oldLooks=A.looks;
 roster.forEach(([name,role,hp,speed,damage,range,attack,superName,bio,special,color,coat,superColor,rarity],i)=>{
  const id=first+i;
  A.heroes.push({id,name,role,rarity,hp,speed,damage,range,delay:.55,count:1,attack,superName,bio,special,color,coat,superColor,skin:'Original',price:rarity===3?1900:3500});
  A.basicInfo[id]=bio; A.superInfo[id]=special; A.titles[id]=['No Ar','Liga Direta','De Volta ao Remetente','Vigia do Cais','Fruta Fresca'][i];A.collections[id]=[];
  A.wakes[id]=[superName,special];A.gear56[id]=['Impulso','Recupera 600 PV.',a=>a.heal(a.p,600)];A.basicGear65[id]=['Ataque +15% no próximo tiro',{damage:1.15}];
  A.evoForms[id]=[superName+' Ascendente','halo',superColor,'talkBasic','talkSuper'+id];
  A.traits701[id]=['Técnica ascendente',['Eco reforçado para 60% do dano.','O cabo dura 8 segundos.','A guarda reflete pela frente por 1,8 segundo.','Vigia do Cais dura 10 segundos.','Pomar tem raio de 5,8 metros.'][i]];
  A.evoBasics.talkBasic='Mantém o ataque original e seu balanceamento.';A.evoSupers['talkSuper'+id]=A.traits701[id][1];
 });
 A.talkHero=id=>Number.isInteger(id)&&id>=42&&id<=46;
 A.looks=id=>!A.talkHero(id)?oldLooks(id):[{id,i:0,key:'base:'+id,name:'Original',color:A.heroes[id].color,tier:'Original',price:0},...([42,43].includes(id)?[{id,i:1,key:'talkEvent:'+id,name:id===42?'DJ Meia-Noite':'Salva-Vidas',color:id===42?'#ef438b':'#ee4137',tier:'Secreta',price:0,event611:true}]:[])];
 A.looksAll=A.heroes.flatMap(h=>A.looks(h.id));
 A.trios=Object.freeze([...A.trios,Object.freeze({key:'radio',name:'Rádio da Ilha',theme:'Sinal Aberto',color:'#b66cff',members:[42,43],next:['Terceiro integrante da rádio']}),Object.freeze({key:'trioMare',name:'Trio da Maré',theme:'Defesa, visão e cura',color:'#78e5df',members:[44,45,46],next:[]})]);
 A.talkModes=[26,27]; A.modes[26]={name:'Frequência Pirata',icon:'bolt',goal:3,info:'3 × 3 • Pegue a fita, passe para aliados e entregue na antena acesa. Três transmissões vencem.'};
 A.modes[27]={name:'Corrida da Boia',icon:'flag',goal:2,info:'3 × 3 • Uma boia, três checkpoints em ordem e duas voltas. Quem carrega fica mais lento; passe aos aliados.'};
 const blocks=(a)=>a.map(([x,z,w,h])=>({x,z,w,h}));
 const map=(name,ground,base,cap,b)=>({name,ground,edge:'#14263b',base,cap,theme:'neon',blocks:blocks(b),features:[{type:3,x:-17,z:-10},{type:3,x:17,z:10},{type:3,x:-17,z:-12},{type:3,x:17,z:12}]});
 A.maps[23]=map('Telhados de Sintonia','#66517f','#26364e','#f6be61',[[-12,-10,8,2],[12,10,8,2],[-12,10,6,2],[12,-10,6,2]]);
 A.maps[24]=map('Doca Magnética','#31778b','#233e58','#f9ac58',[[-25,0,5,5],[25,0,5,5]]);
 A.maps[25]=map('Estúdio 13','#7d425e','#382a45','#ff7795',[[-19,-6,14,1.7],[-19,6,14,1.7],[19,-6,14,1.7],[19,6,14,1.7]]);
 A.maps[26]=map('Mercado Flutuante','#418ca8','#774d3e','#eebc76',[[-21,-12,9,4],[21,-12,9,4],[-28,9,5,2],[28,9,5,2]]);
 const active=A.activeMode;A.activeMode=id=>A.talkModes.includes(id)||active(id);
 const team=A.teamMode;A.teamMode=id=>A.talkModes.includes(id)||team(id);
 const mapFor=A.sinalArena;A.sinalArena=id=>id===26?[23,24,25][Math.floor(Math.random()*3)]:id===27?26:mapFor(id);
 const cast=A.castEvo;A.castEvo=(s,p,u,power)=>A.talkHero(p.hero)?undefined:cast(s,p,u,power);
})();
