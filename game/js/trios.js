'use strict';
// Catálogo de narrativa, independente dos modos/partidas e sem efeito nos atributos.
A.trios=Object.freeze([
 {key:'classicos',name:'Trio Clássico',theme:'Os primeiros guardiões de AIRA',color:'#f6b84f',members:[0,2,15],next:[]},
 {key:'heroicos',name:'Guardiões Heroicos',theme:'Os três protetores veteranos',color:'#fa9864',members:[7,8,11],next:[]},
 {key:'oficina',name:'Oficina de Órion',theme:'Circuitos, ferramentas e máquinas',color:'#53d9db',members:[1,13,22],next:[]},
 {key:'frequencia',name:'Frequência Invertida',theme:'Sinal, terminais e circuitos irmãos',color:'#bb91ff',members:[23,24,34],next:[]},
 {key:'numerais',name:'Os Numerais',theme:'Irmãos e símbolos numéricos',color:'#84c6ff',members:[20,21],next:['Um terceiro Xunk inspirado em um número']},
 {key:'napolitano',name:'Família Napolitana',theme:'Misturas, bebidas e laços de família',color:'#ffa2cd',members:[17,18,39],next:[]},
 {key:'atelie',name:'Ateliê das Ilhas',theme:'Desenho, costura e caminhos restaurados',color:'#fce085',members:[6,27],next:['Um Xunk artesão de outra técnica de criação']},
 {key:'forja',name:'Forja Solar',theme:'Fogo, brasas e raios solares',color:'#ff7656',members:[3,5,19],next:[]},
 {key:'astral',name:'Observatório Astral',theme:'Tempo, luz e dimensões',color:'#a8a0ff',members:[4,12,33],next:[]},
 {key:'bosque',name:'Guardiões do Bosque',theme:'Natureza, proteção e luz da floresta',color:'#97e484',members:[16,30,31],next:[]},
 {key:'mares',name:'Corrente das Marés',theme:'Água, bolhas e recifes',color:'#54c7f7',members:[14,25,32],next:[]},
 {key:'ventos',name:'Mensageiros do Vento',theme:'Pilotos, voo e ilhas suspensas',color:'#b7edff',members:[10,29],next:['Um viajante do céu ou piloto das ilhas']},
 {key:'brinquedos',name:'Encanto dos Brinquedos',theme:'Objetos animados e companheiros alegres',color:'#ffd197',members:[9,26],next:['Um brinquedo que ganhou vida']},
 {key:'essencias',name:'Relíquias das Essências',theme:'Artefatos, última luz e memórias preservadas',color:'#adff9a',members:[37,38,40],next:[]},
 {key:'musica',name:'Ritmo da Arena',theme:'Música, instrumentos e batidas',color:'#ee81bc',members:[28],next:['Um Xunk de cordas','Um Xunk de sopro ou teclado']}
].map(t=>Object.freeze({...t,members:Object.freeze(t.members),next:Object.freeze(t.next)})));
A.trioOf=id=>A.trios.find(t=>t.members.includes(id))||null;
A.trioLinks={6:'Parceiro de Zíper no ateliê; traça rotas e mapas.',27:'Parceira de Grol; une caminhos com agulha e linha.',20:'Irmão de Seven.',21:'Irmão de Six.',23:'Irmão de CD.',24:'Irmão de DC.',13:'Saiu da oficina de Bita.',1:'Mecânica da oficina de Órion, de onde Zapp saiu.',37:'Aliado de Íris na preservação das essências das ilhas.',38:'Aliada de Coletor na preservação das lembranças.',40:'Um espírito acolhido por Coletor e Íris para preservar as almas perdidas.',17:'Irmão de Jey e Protein.',18:'Irmão de Wey e Protein.',39:'Irmão de Jey e Wey.',15:'Irmão de SHV, do trio Frequência Invertida.',34:'Irmão de VHS, que pertence ao Trio Clássico.'};
A.trioSummary=()=>({groups:A.trios.length,complete:A.trios.filter(t=>t.members.filter(id=>A.heroes[id]).length===3).length,missing:A.trios.reduce((n,t)=>n+3-t.members.filter(id=>A.heroes[id]).length,0),members:A.trios.flatMap(t=>t.members).filter(id=>A.heroes[id]).length});
function triosMenu(){
 const stats=A.trioSummary(),profileState=typeof profile==='undefined'?null:profile;
 const cards=A.trios.map(t=>{
   const members=t.members.filter(id=>A.heroes[id]),missing=3-members.length;
   const rows=members.map(id=>{const h=A.heroes[id],own=profileState?.items?.includes('hero:'+id),status=h.maintenance?'Em manutenção':own?'Na coleção':A.rarities[h.rarity];
    return '<div class="trio-member"><span class="trio-badge" style="--hero:'+h.color+'">'+h.name.slice(0,2).toUpperCase()+'</span><div><b>'+h.name+'</b><small>'+status+'</small>'+(A.trioLinks[id]?'<em>'+A.trioLinks[id]+'</em>':'')+'</div>'+(own?button('heroes:'+id,'Ver','trio-view'):'')+'</div>'}).join('')
   const slots=Array.from({length:missing},(_,i)=>'<div class="trio-member trio-vacant"><span class="trio-badge">?</span><div><b>Vaga aberta</b><small>'+(t.next[i]||'Novo Xunk a definir')+'</small></div></div>').join('')
   return '<article class="trio-card" style="--trio:'+t.color+'"><header><div><h3>'+t.name+'</h3><p>'+t.theme+'</p></div><span class="trio-state '+(missing?'':'complete')+'">'+(3-missing)+'/3</span></header>'+rows+slots+'</article>'
 }).join('')
 panel('trios','Trios dos Xunks','<div class="trio-hero"><div><small>UNIVERSO AIRA • CATÁLOGO</small><h2>Trios e histórias</h2><p>Os grupos temáticos dos Xunks públicos, organizados por história, família e afinidade. Vagas abertas aguardam novos personagens. AIRA Universe conta seus encontros.</p></div><div class="trio-numbers"><div><b>'+stats.members+'</b><small>Xunks</small></div><div><b>'+stats.complete+'/'+stats.groups+'</b><small>Trios completos</small></div><div><b>'+stats.missing+'</b><small>Vagas</small></div></div></div><div class="trio-grid">'+cards+'</div>'+button('universe702','Ler AIRA Universe','btn')+button('heroes','Voltar aos Xunks','btn hot'))
}
