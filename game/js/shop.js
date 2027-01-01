'use strict'
// AIRA 8.0.0 • One catalog of skin prices in Vandais. Existing reward-only
// availability, keys, earned inventory and non-skin prices stay unchanged.
A.skinPrices800=Object.freeze({'Comum':100,'Rara':250,'Super-rara':400,'Épica':600,'Mítica':850,'Lendária':1100,'Secreta':1500});
A.skinPrices704=A.skinPrices800;
A.passExclusiveSkins800=Object.freeze(['exclusive:1','limited:2','limited:3']);
const originalLooks704=A.looks, skinCatalog704=new Map();
A.looks=id=>{
 if(!skinCatalog704.has(id)){
  const looks=originalLooks704(id).map(l=>{
   const passOnly=A.passExclusiveSkins800.includes(l.key);
   const tier=passOnly?'Mega Rara':l.tier;
   const price=A.skinPrices800[tier];
   const purchasable=l.i>0&&l.price>0&&!l.event611&&!passOnly&&tier!=='Mega Rara'&&!A.isRetiredHero(l.id)&&Number.isSafeInteger(price);
   return {...l,tier,price:purchasable?price:0,currency:purchasable?'gems':l.currency,passOnly800:passOnly,purchasable800:purchasable};
  });
  skinCatalog704.set(id,looks);
 }
 return skinCatalog704.get(id);
};
A.skinPurchasable800=l=>!!(l?.purchasable800&&!l.passOnly800&&!l.event611&&l.tier!=='Mega Rara'&&!A.isRetiredHero(l.id));
// Shop, daily deals, purchase, preview and owner controls share the same
// mutable look definitions instead of separately creating stale prices.
A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
A.offers=[
 ['gems:250',1250,'xp'],['gems:500',2500,'xp'],['coins:1600',100,'gems'],['coins:4000',220,'gems'],
 ['avatar:ball',140],['avatar:swords',180],['avatar:flag',90],['avatar:heart',120],['avatar:trophy',230],
 ['emote:skull',150],['emote:crystal',240],['emote:ball',170],['emote:swords',250],['emote:flag',110],
 ['effect:2',190],['effect:3',295],['effect:4',325],['effect:5',440],
 ['gems:20',100,'xp'],['gems:100',500,'xp'],['coins:500',35,'gems'],['avatar:skull',100],['emote:bolt',120],['effect:1',45,'gems'],
 ...A.rosterHeroes().filter(h=>h.price&&!h.origin).map(h=>['hero:'+h.id,h.price,h.currency||(h.rarity>=6?'gems':'coins')]),
 ...A.looksAll.filter(A.skinPurchasable800).map(l=>[l.key,l.price,'gems'])
]
A.impacts=[
 {name:'Padrão',color:'#ffec9b',icon:'star'},
 {name:'Neon',color:'#ff72f6',icon:'bolt'},
 {name:'Nevasca',color:'#93edff',icon:'crystal'},
 {name:'Meteoro',color:'#ff742b',icon:'star'},
 {name:'Natureza',color:'#7aff77',icon:'heart'},
 {name:'Supernova',color:'#bd89ff',icon:'crown'}
]
A.emotes={star:'★',bolt:'ϟ',heart:'♥',crown:'♛',skull:'☠',crystal:'♦',ball:'⚽',swords:'⚔',flag:'⚑'}
A.labels={swords:'Duelo',flag:'Bandeira',ball:'Futebol',trophy:'Campeão',crown:'Coroa',skull:'Caveira',heart:'Amor',bolt:'Raio',crystal:'Cristal',star:'Estrela',fox:'Finn'}
// Cosméticos de coleção. IDs estáveis, preservando o inventário das versões antigas.
Object.assign(A.labels,{
 auroraAvatar:'Guardião Aurora',astronautAvatar:'Astro Viajante',lanternAvatar:'Faroleiro',dragonAvatar:'Dragão Rubi',prismAvatar:'Prisma Celeste',foxAvatar:'Finn Dourado',
 happyEmote:'Euforia',sleepEmote:'Soneca',rageEmote:'Fúria',partyEmote:'Festa de Aira',wowEmote:'Espanto Cósmico',ggEmote:'Boa Jogada',
 auroraImpact:'Aurora',rippleImpact:'Maré',petalImpact:'Florada',drakeImpact:'Fogo Dracônico',cometImpact:'Cometa',prismImpact:'Prisma'
});
Object.assign(A.emotes,{happyEmote:'😄',sleepEmote:'💤',rageEmote:'😤',partyEmote:'🎉',wowEmote:'😲',ggEmote:'GG'});
A.customCosmeticColors={auroraAvatar:'#80f8cc',astronautAvatar:'#9fcfff',lanternAvatar:'#ffca68',dragonAvatar:'#ff6c66',prismAvatar:'#a79bff',foxAvatar:'#ffc855',happyEmote:'#ffdb65',sleepEmote:'#8fc8ff',rageEmote:'#ff7b7b',partyEmote:'#ae82ff',wowEmote:'#80eaff',ggEmote:'#b7ff8a'};
A.impacts.push(
 {name:'Aurora',color:'#6effdc',icon:'auroraImpact',accent:'#aa75ff'},
 {name:'Maré',color:'#54ddff',icon:'rippleImpact',accent:'#dffaff'},
 {name:'Florada',color:'#f899df',icon:'petalImpact',accent:'#a7f779'},
 {name:'Fogo Dracônico',color:'#ff6b43',icon:'drakeImpact',accent:'#ffed84'},
 {name:'Cometa',color:'#86a7ff',icon:'cometImpact',accent:'#e7f5ff'},
 {name:'Prisma',color:'#e6b5ff',icon:'prismImpact',accent:'#76ffe5'}
);
A.offers.push(
 ['avatar:auroraAvatar',260],['avatar:astronautAvatar',330],['avatar:lanternAvatar',285],
 ['emote:happyEmote',190],['emote:sleepEmote',215],['emote:rageEmote',240],
 ['effect:6',440],['effect:7',480],['effect:8',520]
);


// AIRA Universe • coleção de estilo, preços em ouro, nenhum bônus de combate.
A.styleEmotes703=[
 ['wink703','Piscadela','😉','#ffca64',160],['laugh703','Gargalhada','😂','#ffe189',180],['angry703','Fúria Ardente','😡','#ff795d',200],
 ['sad703','Choro Lunar','😢','#8dbeff',150],['think703','Pensativo','🤔','#c5bbff',180],['shock703','Que susto!','😱','#83eddf',190],
 ['cool703','Estilo Neon','😎','#71e4ff',240],['cheer703','Bora, equipe!','🙌','#f8c76e',160],['love703','Carinho','😍','#ff92c2',220],
 ['zap703','Energia Máxima','⚡','#f8e65c',210],['fox703','Esperteza da Raposa','🦊','#ffa75a',280],['dragon703','Sopro de Brasa','🐉','#f87961',290],
 ['pencil703','Traço Perfeito','✏️','#ffdc78',210],['shield703','Proteção','🛡️','#83c8ff',240],['star703','Estrela Brilhante','🌟','#ffe982',230],
 ['moon703','Boa Noite','🌙','#a4b5fb',190],['victory703','Vitória!','🏆','#ffcf58',260],['wave703','Salve!','👋','#ffbf86',150],
 ['fire703','Pegando Fogo','🔥','#ff884d',220],['peace703','Na Paz','✌️','#a0f1cb',180]
];
A.styleAvatars703=[
 ['space703','Explorador Cósmico','orbit','#8cafff',380],['island703','Ilha Flutuante','island','#97efba',300],
 ['mask703','Máscara de Órion','mask','#b09dff',340],['wings703','Asas do Céu','wings','#b0e9ff',330],
 ['forge703','Brasa da Forja','forge','#ff8862',340],['crystal703','Cristal da Aurora','crystal','#ffb3ff',360],
 ['compass703','Bússola de Aira','compass','#ffd16d',280],['ocean703','Guardião das Marés','ocean','#79e2ff',320],
 ['bloom703','Semente Ancestral','bloom','#9df891',280],['tech703','Sinal Digital','tech','#84fff0',340],
 ['relic703','Relíquia Perdida','relic','#f7d998',390],['evo703','Centelha da Evolução','evo','#cf92ff',420]
];
for(const [id,label,emote,color,price] of A.styleEmotes703){A.labels[id]=label;A.emotes[id]=emote;A.customCosmeticColors[id]=color;A.offers.push(['emote:'+id,price]);}
for(const [id,label,symbol,color,price] of A.styleAvatars703){A.labels[id]=label;A.customCosmeticColors[id]=color;A.offers.push(['avatar:'+id,price]);}
// Impactos adicionais (IDs de inventário 12–31). Somente cosméticos: a
// animação não modifica alcance, dano, recarga, colisão ou regras de partida.
const impactoNovos702=[
 ['Raio de Aço','#72e4ff','#f5fbff','steelImpact702',280,10],
 ['Eclipse Lunar','#a2b8ff','#332d78','eclipseImpact702',350,10],
 ['Cristal Polar','#75efff','#e6fdff','polarImpact702',320,8],
 ['Fênix Dourada','#ff963b','#ffec9b','phoenixImpact702',620,10],
 ['Confete Cósmico','#ff70bd','#83efff','confettiImpact702',240,12],
 ['Ondas Sônicas','#74bcff','#edc9ff','soundImpact702',310,12],
 ['Tempestade de Areia','#dca66a','#fff0b3','sandImpact702',260,10],
 ['Borboletas de Luz','#e9a7ff','#91ffd3','butterflyImpact702',420,8],
 ['Chuva de Estrelas','#ffdb64','#fff8d3','starRainImpact702',380,10],
 ['Portal Espectral','#9175ff','#65f0ff','portalImpact702',530,12],
 ['Engrenagens','#c4cbdc','#ffce69','gearImpact702',300,10],
 ['Retrô Pixel','#6dff8c','#ff72c6','pixelImpact702',250,12],
 ['Tinta Viva','#ff5fa4','#71e5fc','paintImpact702',280,10],
 ['Espinhos de Rubi','#ff345d','#ffc4b8','rubyImpact702',410,8],
 ['Coração Pulsante','#fb5277','#ffd8ec','heartImpact702',270,12],
 ['Ampulheta','#fcbe68','#fbf4ba','hourglassImpact702',380,10],
 ['Brisa de Papel','#dce3f6','#febd8d','paperImpact702',260,8],
 ['Glitch Quântico','#79ffef','#ea67ff','glitchImpact702',470,10],
 ['Coroa Celeste','#f9ce59','#fff5db','crownImpact702',600,10],
 ['Singularidade','#6f52f3','#d1b8ff','singularityImpact702',640,12]
];
for(const [index,[name,color,accent,icon,price,count]] of impactoNovos702.entries()){
 const id=12+index;A.impacts.push({name,color,accent,icon,count});A.offers.push(['effect:'+id,price,'coins']);
 A.labels[icon]=name;
}
// Shared procedural layout for both renderers. Stable per hit and frame;
// callback avoids building an array of particles per effect. Low graphics
// uses at most six particles; normal/high at most twelve.
A.impactParticles702=(f,t,low,emit)=>{
 const id=Number(f.style),d=A.impacts[id];if(id<12||id>31||!d?.count)return false;
 t=A.clamp(t,0,1);const fade=Math.max(.015,1-t),n=low?Math.max(4,Math.floor(d.count/4)*2):d.count;
 const radius=Math.min(3,Math.max(.2,Number(f.n)||1.15)),spread=(1-fade*fade)*radius;
 const seed=(Number(f.id)||0)*2.399963,pi=Math.PI;
 for(let i=0;i<n;i++){
   const a=i*2*pi/n,ca=Math.cos(a),sa=Math.sin(a),dir=i%2?1:-1,u=Math.floor(i/2)/Math.max(1,n/2-1),C=i%2?d.accent:d.color;
   let k='gem',color=C,x=0,y=.55,z=0,sx=.25*fade,sy=.25*fade,sz=.25*fade,rx=0,ry=a,rz=0;
   switch(id){
     case 12:{ // Lightning forks shoot upward in a staggered zigzag.
       const q=(i%3-1)*.17*radius,az=seed+Math.floor(i/3)*2.1;
       k='box'; x=Math.cos(az)*spread*u+q;z=Math.sin(az)*spread*u-q;y=.42+.21*i+.45*t;
       sx=.09*fade;sy=.64*fade;sz=.15*fade;rz=dir*.7;ry=az;break;
     }
     case 13:{ // Moon centre and orbiting crescent.
       const az=seed+a+t*3.5,rr=.43+spread*.4;k=i===0?'orb':'orb';
       if(i===0){color=d.accent;y=.8;sx=sy=sz=(.35+.15*Math.sin(pi*t))*fade}
       else{x=Math.cos(az)*rr;z=Math.sin(az)*rr*.55;y=.72+Math.sin(az)*.46;sx=.15*fade;sy=.28*fade;sz=.28*fade;ry=az}
       break;
     }
     case 14:{ // Ice crystals emerge and tilt outward like a frozen bloom.
       x=ca*spread*.72;z=sa*spread*.72;y=.26+Math.sin(pi*t)*.68;
       sx=.16*fade;sy=(.9+.4*(i%3))*fade;sz=.16*fade;rx=sa*.5;rz=-ca*.5;break;
     }
     case 15:{ // Flame wings fan outward in mirrored arcs.
       const side=dir,b=u*pi*.65+t*.45;k='cone';x=side*spread*(.45+u*.88);z=(u-.5)*spread*.42;
       y=.48+Math.sin(b)*1.12; sx=.25*fade;sy=.88*fade;sz=.25*fade;rz=-side*(.35+b*.48);ry=seed;break;
     }
     case 16:{ // Multicolour paper pieces arc out and tumble.
       const hue=['#ff70bd','#83efff','#ffdb66','#83ffa8','#cb87ff'];color=hue[i%hue.length];k='box';
       x=Math.cos(a+seed)*spread*(.7+i%3*.26);z=Math.sin(a+seed)*spread*(.7+i%3*.26);y=.25+Math.sin(pi*t)*(.5+i%4*.32);
       sx=.28*fade;sy=.11*fade;sz=.47*fade;rx=t*(8+i%3);ry=a+9*t;rz=dir*t*7;break;
     }
     case 17:{ // Dashed dual sonic wave, near-ground circular crescents.
       const rr=spread*(i%2?.62:1.18),az=a+t*.3;k='box';x=Math.cos(az)*rr;z=Math.sin(az)*rr;y=.16+(i%2)*.13;
       sx=.07*fade;sy=.07*fade;sz=.68*fade;ry=-az;break;
     }
     case 18:{ // Sand coils hug the ground and lift into a dust funnel.
       const az=a+seed+t*5.5,rr=spread*(.35+u*.9);k='orb';x=Math.cos(az)*rr;z=Math.sin(az)*rr;y=.10+u*.68+t*.38;
       sx=(.12+u*.18)*fade;sy=.11*fade;sz=.27*fade;ry=az;break;
     }
     case 19:{ // Paired wings flutter, ascending on a sinusoidal arc.
       const az=Math.floor(i/2)*4.2+seed+t*1.9,rr=spread*.72;
       k='orb';x=Math.cos(az)*rr+dir*.12;z=Math.sin(az)*rr;y=.52+t*1.36+u*.14;
       sx=.29*fade;sy=.08*fade;sz=.40*fade;rx=dir*Math.sin(t*21+u*4)*1.2;ry=az;rz=dir*.3;break;
     }
     case 20:{ // Golden sparks descend from above, with fading vertical streaks.
       const az=seed+a; x=Math.cos(az)*radius*(.42+u*.44);z=Math.sin(az)*radius*(.42+u*.44);y=2.45-t*1.95+u*.25;
       k=i%3===0?'box':'gem';sx=.13*fade;sy=(i%3===0?.8:.37)*fade;sz=.14*fade;ry=t*5+a;break;
     }
     case 21:{ // Vertical gateway expands and rotates in world space.
       const az=a+t*2.6,rr=(.24+spread)*.96;k='gem';x=Math.cos(az)*rr;y=1.02+Math.sin(az)*rr*.70;z=.17*Math.sin(az);
       sx=.15*fade;sy=.39*fade;sz=.19*fade;rz=az;ry=2*t;break;
     }
     case 22:{ // Clockwork teeth interlock around a spinning horizontal gear.
       const az=a+seed+t*4,rr=.25+spread*.79;k='box';x=Math.cos(az)*rr;z=Math.sin(az)*rr;y=.34+.03*Math.sin(az);
       sx=(i%2?.29:.43)*fade;sy=.18*fade;sz=.25*fade;ry=-az;break;
     }
     case 23:{ // Pixel fragments snap into an expanding square lattice.
       const xx=(i%4)-1.5,zz=Math.floor(i/4)-1.2,step=Math.floor(t*6)/5;
       k='box';x=xx*radius*.52*step;z=zz*radius*.55*step;y=.25+((i%3)+1)*.17*step;
       color=['#6dff8c','#ff72c6','#7c9cff','#fff19c'][i%4];sx=sy=sz=(.28+.08*(i%3))*fade;ry=0;break;
     }
     case 24:{ // Low splatter droplets form irregular, flattened puddle marks.
       const az=a+seed,rr=spread*(.38+(i%4)*.24);k='orb';x=Math.cos(az)*rr;z=Math.sin(az)*rr;y=.07+.18*Math.sin(pi*t)*(i%3);
       sx=(.38+.13*(i%3))*fade;sy=.07*fade;sz=(.29+.15*(i%2))*fade;ry=az;break;
     }
     case 25:{ // Ruby spikes explode outward from an exposed crystalline core.
       k='cone';x=ca*spread*.64;z=sa*spread*.64;y=.34+Math.sin(pi*t)*.48;
       sx=.22*fade;sy=(.82+i%2*.3)*fade;sz=.20*fade;rx=sa*1.03;rz=-ca*1.03;break;
     }
     case 26:{ // The heart outline beats twice while expanding.
       const rr=(.5+spread*.55)*(1+.16*Math.sin(t*pi*4));k='orb';
       x=rr*Math.pow(sa,3);y=1.1+rr*(13*ca-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/21;z=.12;
       sx=sy=sz=.23*fade;break;
     }
     case 27:{ // Hourglass: falling sand between two hexagonal caps.
       if(i===0||i===1){k='cyl';x=0;z=0;y=i?1.95:.17;sx=sz=(.45+spread*.36)*fade;sy=.12*fade}
       else{k='gem';x=ca*(.14+Math.abs(t-.5)*.38);z=sa*(.14+Math.abs(t-.5)*.38);y=1.9-1.5*t+(i%3)*.08;sx=sy=sz=.10*fade}
       break;
     }
     case 28:{ // Loose paper slips glide sideways and turn end-over-end.
       const az=seed+dir*.35+u*.7,kite=spread*(1.1+u*.35);
       k='box';x=Math.cos(az)*kite;z=Math.sin(az)*kite;y=.42+Math.sin(t*pi)*.9+u*.4;
       sx=.34*fade;sy=.055*fade;sz=.53*fade;rx=dir*t*9;ry=az+t*5;rz=t*3;break;
     }
     case 29:{ // Deterministic glitch bars jitter in discrete screen-like layers.
       const phase=Math.floor(t*9),j=Math.sin((i+1)*79+phase*13+seed)*.22;k='box';
       x=dir*spread*.62+j;z=(u-.5)*spread+Math.cos(i*4+phase)*.2;y=.27+u*1.35;
       sx=(.55+i%3*.11)*fade;sy=.09*fade;sz=.12*fade;ry=i%3*.12;break;
     }
     case 30:{ // A floating royal crown: gold rim and upward points.
       const az=a+seed+t*.55,rr=.36+spread*.50;k=i%2?'cone':'box';x=Math.cos(az)*rr;z=Math.sin(az)*rr;
       y=.60+t*.78+(i%2?.30:0);sx=.22*fade;sy=(i%2?.72:.16)*fade;sz=.24*fade;ry=-az;break;
     }
     case 31:{ // A violet black-hole vortex converges rather than expanding.
       const az=a+seed+t*6.8,rr=(.12+radius*1.25*fade)*(i%2?.55:1);
       k=i===0?'orb':'gem';if(i===0){color='#38256c';y=.65;sx=sy=sz=(.22+.62*t)*fade}
       else{x=Math.cos(az)*rr;z=Math.sin(az)*rr;y=.60+Math.sin(az)*.24+t*.40;sx=.14*fade;sy=.27*fade;sz=.49*fade;ry=Math.PI/2-az;rx=t*3}
       break;
     }
   }
   emit(i,k,color,x,y,z,Math.max(.004,sx),Math.max(.004,sy),Math.max(.004,sz),rx,ry,rz);
 }
 return true;
};

A.dailyGiftReward=Object.freeze({coins:75,gems:10,xp:50,passXP:50});
A.item=key=>{
 let [k,n]=key.split(':'),h=A.heroes[n]
 if(k==='fragments')return n+' fragmentos universais';
 const look=A.looksAll.find(l=>l.key===key)||((A.isSecretItem(key)||A.isRetiredItem(key))?A.looks(Number(n)).find(l=>l.key===key):null)
 if(look)return h.name+' • '+look.name
 return {coins:n+' moedas',gems:n+' Vandais',avatar:'Avatar '+A.labels[n],emote:'Emote '+A.labels[n],effect:'Impacto '+A.impacts[n]?.name,hero:h?.name,gear:'Acessório • '+h?.name,gange:'Gange • '+h?.name,skin:h?.name+' • '+h?.skin,exclusive:h?.name+' • Estelar',limited:h?.name+' • '+(n==='2'?'Luar':'Magma')}[k]
}
A.give=(p,key)=>{
 if(A.isRetiredItem(key)||A.isSecretItem(key))return false;
 let [k,n]=key.split(':')
 if(k==='fragments'){const count=Number(n);if(!Number.isSafeInteger(count)||count<1||count>6)return false;p.wild701=(Number.isSafeInteger(p.wild701)?p.wild701:0)+count;}
 else if(k==='coins'||k==='gems')p[k]+=Number(n)
 else if(!p.items.includes(key))p.items.push(key)
 else p.coins+=100
}
A.kits=[
 {name:'Voo inaugural',keys:['skin:0','emote:bolt','avatar:flag'],hero:0,skin:1},
 {name:'Oficina da Bita',keys:['hero:1','skin:1','effect:3'],hero:1,skin:1},
 {name:'Ateliê do Grol',keys:['hero:6','witch:6','emote:crystal'],hero:6,skin:6},
 {name:'Jardim da Pipa',keys:['hero:2','skin:2','effect:4'],hero:2,skin:1},
 {name:'Fênix de Kel',keys:['hero:10','royal:10','avatar:trophy'],hero:10,skin:7},
 {name:'Fortaleza',keys:['hero:9','royal:9','emote:swords'],hero:9,skin:7}
]
A.kit=(p,id)=>{
 const kit=A.kits[id]
 if(!kit)return null
 const keys=kit.keys.filter(k=>!p.items.includes(k)&&!A.looksAll.some(l=>l.key===k))
 // Keep the original non-skin pack prices in gold; only the skin component
 // switches to Vandais. The discount applies per currency, never converts.
 const full={coins:0,gems:0}
 for(const key of keys){
  const l=A.looksAll.find(v=>v.key===key),offer=A.offers.find(o=>o[0]===key);
  if(l&&!A.skinPurchasable800(l)||!offer)return null;
  if(l)full.gems+=l.price;else full.coins+=offer[1];
 }
 const price=Object.fromEntries(Object.entries(full).map(([c,n])=>[c,Math.floor(n*.75)]));
 return {...kit,keys,full,price}

}
A.collectionHeroes=p=>A.rosterHeroes(p).filter(h=>p.items.includes('hero:'+h.id));
A.canSeeXunk=(p,id)=>!!A.heroes[id]&&!A.isRetiredHero(id)&&(!A.heroes[id].origin||p.items.includes('hero:'+id));
A.storeSeed=(p,tag)=>{
 let h=2166136261
 for(const ch of (p?.accountId||'local')+':'+tag)h=Math.imul(h^ch.charCodeAt(0),16777619)
 return (h^(h>>>16))>>>0
}
A.sortepDaily=()=>[];
A.sortepPack=(p,id)=>{
 if(!A.sortepDaily(p.day.period,p).includes(id))return null;
 const h=A.heroes[id],skin=A.looks(id).find(l=>l.i===1);
 const currency=h.rarity>=6?'gems':'coins',price=Math.max(1,Math.floor(h.price*.85));
 return {id,h,skin,currency,price,owned:p.items.includes('hero:'+id)};
};
// Ten public shop slots; advance five positions each Brasília day so half
// of yesterday's collection remains. The catalog/order never depends on a profile.
A.skinHash916=value=>{
 let h=2166136261;
 for(const ch of String(value))h=Math.imul(h^ch.charCodeAt(0),16777619);
 return (h^(h>>>16))>>>0;
};
A.dailyLooks=(day=A.day())=>{
 const pool=A.looksAll.filter(l=>A.playableHero(l.id)&&A.skinPurchasable800(l)&&l.price>0&&!A.heroes[l.id].origin&&!A.isSecretHero(l.id))
   .sort((a,b)=>A.skinHash916('fashion/'+a.key)-A.skinHash916('fashion/'+b.key)||a.key.localeCompare(b.key));
 if(!pool.length)return [];
 const offset=((day*5)%pool.length+pool.length)%pool.length;
 return Array.from({length:Math.min(10,pool.length)},(_,i)=>pool[(offset+i)%pool.length]);
};
A.skinOffer916=(key,day=A.day())=>{
 const l=A.dailyLooks(day).find(v=>v.key===key);
 if(!l)return null;
 const hash=A.skinHash916(day+'/'+key+'/promo'),discount=hash%4===0?[15,20,25,30][Math.floor(hash/4)%4]:0;
 return {look:l,discount,price:Math.max(1,Math.floor(l.price*(100-discount)/100)),original:l.price};
};
A.powerPrice=6000;
A.gearPrice=2000;
A.passReward702=(p,id)=>{const key=A.passForProfile702(p)[Math.floor(id/2)][id%2];return id%2&&A.looksAll.some(l=>l.key===key)&&p.items.includes(key)?'gems:500':key};
A.change=(p,action,value)=>{
 A.roll(p)
 const owns=k=>p.items.includes(k)
 const pay=(n,c='coins')=>{if(p[c]<n)throw Error('Saldo insuficiente');p[c]-=n}
 const check=(ok)=>{if(!ok)throw Error('Ainda indisponível')}
 switch(action){
   case 'gift':{
     check(p.giftDay!==p.day.period)
     const r=A.dailyGiftReward
     for(const key of Object.keys(r))p[key]+=r[key];
     p.giftDay=p.day.period;
     p.giftReceipt={day:p.day.period,...r};
     break
   }

   case 'kit':{
     const kit=A.kit(p,value)
     check(Number.isInteger(value)&&kit?.keys.length)
     check(Object.entries(kit.price).every(([c,n])=>Number.isSafeInteger(n)&&n>=0&&p[c]>=n));
     for(const [c,n] of Object.entries(kit.price))pay(n,c);
     for(const key of kit.keys)A.give(p,key)
     break
   }
   case 'sortepPack':{
     // The ID and date come from the same authoritative local game calendar as daily gifts.
     const pack=A.sortepPack(p,value);
     check(Number.isInteger(value)&&pack&&!pack.owned);
     pay(pack.price,pack.currency);
     A.give(p,'hero:'+value);
     if(pack.skin&&!owns(pack.skin.key))A.give(p,pack.skin.key);
     break;
   }
   case 'deal':{
     const offer=A.skinOffer916(value,p.day.period);
     check(offer&&owns('hero:'+offer.look.id)&&!owns(value));
     pay(offer.price,'gems');A.give(p,value);break
   }
   case 'seal64':A.openChest(p,value,true);break
   case 'chest':A.openChest(p,value);break
   case 'name': check(typeof value==='string'&&/^[\p{L}\d _-]{1,16}$/u.test(value)&&value.trim());p.name=value.trim();break
   case 'select':if(A.isRetiredHero(value))throw Error('Xunk retirado do jogo');if(A.isMaintenanceHero(value))throw Error('Xunk em manutenção');check(A.playableHero(value)&&owns('hero:'+value));p.hero=value;break
   case 'equip':{
     check(typeof value==='string');if(A.isRetiredItem(value))throw Error('Xunk retirado do jogo')
     let [k,n]=value.split(':')
     check(owns(value)||value.startsWith('base:')||value==='effect:0')
     if(['avatar','emote','effect'].includes(k))p[k]=k==='effect'?+n:n
     else {const look=A.findLook(value,p);if(A.isMaintenanceHero(+n))throw Error('Xunk em manutenção');check(look&&owns('hero:'+n));p.skins[n]=look.i;p.hero=+n}
     break
   }
   case 'buy':{
     if(/^hero:\d+$/.test(String(value))&&A.isRankHero901(+String(value).split(':')[1]))throw Error('Xunk exclusivo da Ranqueada');
     if(A.isRetiredItem(value))throw Error('Xunk retirado do jogo');
     if(A.isSecretItem(value)){
       check(A.ownsSecretHero(p)&&value!=='hero:36'&&!owns(value));
       const look=A.findLook(value,p),power=/^(gear|gange):36$/.test(value);
       check(power);
       pay(power?(value.startsWith('gear:')?A.gearPrice:A.powerPrice):look.price,power?'coins':'gems');p.items.push(value);break;
     }
     const itemId=Number(String(value).split(':')[1]);if(A.isMaintenanceHero(itemId)&&(/^(hero|gear|gange):/.test(value)||A.looksAll.some(l=>l.key===value&&l.id===itemId)))throw Error('Xunk em manutenção');
     if(typeof value==='string'&&/^(gear|gange):(0|[1-9]\d*)$/.test(value)){
       const id=Number(value.split(':')[1])
       check(A.heroes[id]&&owns('hero:'+id)&&!owns(value))
       pay(value.startsWith('gear:')?A.gearPrice:A.powerPrice);A.give(p,value);break
     }
     const look=A.looksAll.find(l=>l.key===value);
     if(look){throw Error('Skins à venda somente na Loja de Roupas');}
     if(/^hero:\d+$/.test(value))check(!A.heroes[+value.split(':')[1]]?.origin);
     let offer=A.offers.find(a=>a[0]===value)
     check(offer&&!owns(value))
     if(offer[2]==='xp'){
       if(p.xp-p.spentXP<offer[1])throw Error('XP disponível insuficiente')
       p.spentXP+=offer[1]
     }else pay(offer[1],offer[2])
     A.give(p,value);
     if(/^hero:(7|8|11)$/.test(value)){
       const id=Number(value.split(':')[1]);
       (p.heroicoPurchases702??={})[id]={price:offer[1],currency:offer[2]||'coins',at:Date.now()};
       if(p.heroicoReview702?.archived)p.heroicoReview702.archived=p.heroicoReview702.archived.filter(x=>x!==id);
     }
     break
   }
   case 'premium':check(!p.premium);pay(A.premiumPrice,'gems');p.premium=true;break
   case 'pass':{
     check(Number.isInteger(value)&&value>=0&&value<A.pass.length*2&&!p.passClaims.includes(value))
     const tier=Math.floor(value/2)
     check((value%2===0||p.premium)&&tier<A.tier(p))
     A.give(p,A.passReward702(p,value));if(value===1)p.premiumFragments702Season=p.season.period;p.passClaims.push(value);break
   }
   case 'claim':{
     let m=A.tasks(p.hero,p.day.period).find(t=>t.id===value)
     check(m&&p[m.scope][m.key]>=m.goal&&!p[m.scope].claims.includes(value))
     p[m.scope].claims.push(value);p.coins+=m.coins;p.xp+=50;p.passXP+=50

     break
   }
   default:throw Error('Ação inválida')
 }
 return p
}

// A campaign is credited once in the champion ledger by tournament907.record.
A.cupChampionships917=p=>new Set((Array.isArray(p?.tournament907Champions)?p.tournament907Champions:[])
 .map(c=>c?.id).filter(id=>typeof id==='string'&&/^[a-f0-9]{24,36}$/i.test(id)).map(id=>id.toLowerCase())).size;

// Only aggregate collection counts and public balances leave this player.
A.stats610=p=>{
 const keys=new Set(p.items||[]),heroes=A.rosterHeroes(p)
 const count=k=>heroes.filter(h=>keys.has(k+':'+h.id)).length
 return {pid:p.accountId,nickname:p.name,clan:p.clan,hero:p.hero,
   avatar:typeof p.avatar==='string'?p.avatar:null,title:Number.isInteger(p.title)?p.title:null,
   level:A.level(p),skin:p.skins?.[p.hero]??0,evolved:A.evolved(p,p.hero),kills:p.all?.kills||0,
   trophies:p.trophies,wins:p.all?.wins||0,played:p.all?.games||0,cupWins:A.cupChampionships917(p),
   xunks:count('hero'),skins:heroes.flatMap(h=>A.looks(h.id)).filter(l=>l.i&&keys.has(l.key)).length,
   gear:count('gear'),ganges:count('gange'),coins:p.coins,gems:p.gems,xp:A.availableXP(p),passXP:p.passXP||0,chests:p.ruinChests||0}
}
