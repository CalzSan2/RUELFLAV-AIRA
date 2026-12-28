'use strict'
A.offers=[
 ['gems:250',1250,'xp'],['gems:500',2500,'xp'],['coins:1600',100,'gems'],['coins:4000',220,'gems'],
 ['avatar:ball',140],['avatar:swords',180],['avatar:flag',90],['avatar:heart',120],['avatar:trophy',230],
 ['emote:skull',150],['emote:crystal',240],['emote:ball',170],['emote:swords',250],['emote:flag',110],
 ['effect:2',190],['effect:3',295],['effect:4',325],['effect:5',440],
 ['gems:20',100,'xp'],['gems:100',500,'xp'],['coins:500',35,'gems'],['avatar:skull',100],['emote:bolt',120],['effect:1',45,'gems'],
 ...A.rosterHeroes().filter(h=>h.price&&!h.origin).map(h=>['hero:'+h.id,h.price,h.currency||(h.rarity>=6?'gems':'coins')]),
 ...A.looksAll.filter(l=>l.price).map(l=>[l.key,l.price,l.currency||'coins'])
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
// Roleta puramente fictícia: apenas Vandais virtuais obtidos dentro do jogo.
// Não há compra com dinheiro real, conversão, saque ou retorno de moeda.
// Remove itens já obtidos antes de mostrar/calcular as probabilidades.
A.casinoPrice=50;
A.casinoPrizes=Object.freeze([
 ['avatar:dragonAvatar',4,'#f16e78'],['emote:partyEmote',4,'#ac82ef'],['effect:9',4,'#ffab65'],
 ['avatar:prismAvatar',3,'#90aaff'],['emote:wowEmote',3,'#55d4df'],['effect:10',3,'#e2c4ff'],
 ['avatar:foxAvatar',2,'#f8ce68'],['emote:ggEmote',2,'#94d78f'],['effect:11',2,'#bcb0f9']
].map(([key,weight,color])=>Object.freeze({key,weight,color})));
// Os grupos têm pesos condicionais à vitória. A chance de vitória permanece
// exatamente 15/100 mesmo se o inventário de cosméticos, Xunks ou skins completar.
A.casinoWinPercent=15;
A.casinoGroups=p=>{
 const owns=key=>p.items.includes(key),playable=id=>A.playableHero(id)&&!A.isMaintenanceHero(id);
 const shopKeys=new Set(A.offers.map(o=>o[0]));
 const cosmetics=[...new Set([...A.casinoPrizes.map(r=>r.key),...A.offers.map(r=>r[0]).filter(k=>/^(avatar|emote|effect):/.test(k))])].filter(k=>!owns(k));
 const skins=A.looksAll.filter(l=>l.i>0&&l.price>0&&shopKeys.has(l.key)&&playable(l.id)&&owns('hero:'+l.id)&&!owns(l.key)).map(l=>l.key);
 const heroes=A.heroes.filter(h=>h.price>0&&!h.origin&&!h.story&&playable(h.id)&&shopKeys.has('hero:'+h.id)&&!owns('hero:'+h.id)).map(h=>'hero:'+h.id);
 return [
 {id:'coins',label:'Moedas (250, 500 ou 1.000)',color:'#e8bd65',weight:32,keys:['coins:250','coins:500','coins:1000']},
 {id:'xp',label:'XP (150, 350 ou 600)',color:'#74c4f7',weight:22,keys:['xp:150','xp:350','xp:600']},
 {id:'chest',label:'Baú RVM (1 ou 2)',color:'#cfad82',weight:12,keys:['chest:1','chest:2']},
 {id:'cosmetic',label:'Cosmético novo',color:'#e084bd',weight:14,keys:cosmetics},
 {id:'skin',label:'Skin nova para Xunk adquirido',color:'#8e91f4',weight:13,keys:[...new Set(skins)]},
 {id:'hero',label:'Novo Xunk disponível',color:'#74d3a5',weight:7,keys:[...new Set(heroes)]}
 ].filter(g=>g.keys.length);
};
A.casinoOdds=p=>{
 const groups=A.casinoGroups(p),sum=groups.reduce((n,r)=>n+r.weight,0),total=100*sum;
 const result=[{id:'miss',label:'Sem prêmio',color:'#59677e',keys:[],weight:85*sum},...groups.map(g=>({...g,weight:g.weight*15}))];
 return result.map(r=>({...r,total,percent:r.weight/total*100}));
};
A.casinoRandomInt=max=>{
 if(!Number.isInteger(max)||max<1)throw Error('Sorteio indisponível');
 if(globalThis.crypto?.getRandomValues){
   const n=new Uint32Array(1),limit=0x100000000-(0x100000000%max);
   do{globalThis.crypto.getRandomValues(n)}while(n[0]>=limit);
   return n[0]%max;
 }
 return Math.floor(Math.random()*max);
};
A.casinoPick=(pool,n)=>{
 const total=pool.reduce((v,r)=>v+r.weight,0);
 if(!Number.isInteger(n)||n<0||n>=total)throw Error('Sorteio inválido');
 let offset=0;
 for(const r of pool){if(n<offset+r.weight)return {...r,total,angle:(offset+r.weight/2)/total*360};offset+=r.weight}
 throw Error('Sorteio inválido');
};
A.casinoPrizeName=key=>!key?'Sem prêmio':key.startsWith('xp:')?key.split(':')[1]+' XP + progresso de passe':key.startsWith('chest:')?(key==='chest:1'?'1 Baú RVM':'2 Baús RVM'):A.item(key);
A.casinoGrant=(p,key)=>{
 if(!key)return;
 if(A.isSecretItem(key))throw Error('Item indisponível');if(A.isRetiredItem(key))throw Error('Xunk retirado do jogo');
 const [kind,n]=key.split(':'),amount=Number(n);
 if(kind==='coins'){p.coins+=amount;return}
 if(kind==='xp'){p.xp+=amount;p.passXP+=amount;return}
 if(kind==='chest'){p.ruinChests=(p.ruinChests||0)+amount;return}
 // Nunca converta duplicata em moedas. O pool seleciona só itens elegíveis.
 if(p.items.includes(key))throw Error('Item já adquirido');
 p.items.push(key)
};
A.dailyGiftReward=Object.freeze({coins:75,gems:10,xp:50,passXP:50});
A.item=key=>{
 let [k,n]=key.split(':'),h=A.heroes[n]
 const look=A.looksAll.find(l=>l.key===key)||((A.isSecretItem(key)||A.isRetiredItem(key))?A.looks(Number(n)).find(l=>l.key===key):null)
 if(look)return h.name+' • '+look.name
 return {coins:n+' moedas',gems:n+' Vandais',avatar:'Avatar '+A.labels[n],emote:'Emote '+A.labels[n],effect:'Impacto '+A.impacts[n]?.name,hero:h?.name,gear:'Acessório • '+h?.name,gange:'Gange • '+h?.name,skin:h?.name+' • '+h?.skin,exclusive:h?.name+' • Estelar',limited:h?.name+' • '+(n==='2'?'Luar':'Magma')}[k]
}
A.give=(p,key)=>{
 if(A.isRetiredItem(key)||A.isSecretItem(key))return false;
 let [k,n]=key.split(':')
 if(k==='coins'||k==='gems')p[k]+=Number(n)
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
 const keys=kit.keys.filter(k=>!p.items.includes(k))
 const full=keys.reduce((n,k)=>n+A.offers.find(o=>o[0]===k)[1],0)
 return {...kit,keys,full,price:Math.floor(full*.75)}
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
A.dailyLooks=(day,p)=>{
 const pool=A.looksAll.filter(l=>A.playableHero(l.id)&&l.price>0&&l.currency!=='gems'&&!A.heroes[l.id].origin)
 return [0,1,2].map(i=>pool[(A.storeSeed(p,"skin")+day*11+i*(1+A.storeSeed(p,"style")%Math.floor((pool.length-1)/2)))%pool.length])
}
A.powerPrice=6000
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
   case 'casino':{
     const pool=A.casinoOdds(p),total=pool.reduce((n,r)=>n+r.weight,0);
     if(!Number.isSafeInteger(p.coins)||p.coins<A.casinoPrice)throw Error('Ouro insuficiente');
     if(p.casinoHistory!=null&&!Array.isArray(p.casinoHistory))throw Error('Histórico indisponível');
     // Uma ação, uma cobrança, apenas com ouro virtual. O resultado é
     // escolhido antes do débito e persistido mesmo se a animação for fechada.
     const draw=A.casinoPick(pool,A.casinoRandomInt(total)),won=draw.id!=='miss';
     const key=won?draw.keys[A.casinoRandomInt(draw.keys.length)]:null;
     if(won&&!key)throw Error('Prêmio indisponível');
     const before=p.coins;
     const receipt={version:3,currency:'coins',won,key,group:draw.id,label:draw.label,color:draw.color,weight:draw.weight,total,angle:draw.angle,cost:A.casinoPrice,day:p.day.period,at:Date.now(),
       before,after:before-A.casinoPrice,winPercent:A.casinoWinPercent,pool:pool.map(({id,label,color,weight})=>({id,label,color,weight}))};
     p.coins-=A.casinoPrice;
     try{if(won)A.casinoGrant(p,key)}catch(error){p.coins=before;throw error}
     receipt.after=p.coins;
     p.casinoReceipt=receipt;(p.casinoHistory??=[]).push(receipt);
     break
   }
   case 'kit':{
     const kit=A.kit(p,value)
     check(Number.isInteger(value)&&kit?.keys.length)
     pay(kit.price)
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
     const look=A.dailyLooks(p.day.period,p).find(l=>l.key===value)
     check(look&&!owns(value))
     pay(Math.floor(look.price*7/10));A.give(p,value);break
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
     if(A.isRetiredItem(value))throw Error('Xunk retirado do jogo');
     if(A.isSecretItem(value)){
       check(A.ownsSecretHero(p)&&value!=='hero:36'&&!owns(value));
       const look=A.findLook(value,p),power=/^(gear|gange):36$/.test(value);
       check(power||look?.i>0&&look.price>0);
       pay(power?A.powerPrice:look.price,power?'coins':look.currency);p.items.push(value);break;
     }
     const itemId=Number(String(value).split(':')[1]);if(A.isMaintenanceHero(itemId)&&(/^(hero|gear|gange):/.test(value)||A.looksAll.some(l=>l.key===value&&l.id===itemId)))throw Error('Xunk em manutenção');
     if(typeof value==='string'&&/^(gear|gange):(0|[1-9]\d*)$/.test(value)){
       const id=Number(value.split(':')[1])
       check(A.heroes[id]&&owns('hero:'+id)&&!owns(value))
       pay(A.powerPrice);A.give(p,value);break
     }
     const look=A.looksAll.find(l=>l.key===value);
     if(look&&A.heroes[look.id].origin)check(owns('hero:'+look.id));
     if(/^hero:\d+$/.test(value))check(!A.heroes[+value.split(':')[1]]?.origin);
     let offer=A.offers.find(a=>a[0]===value)
     check(offer&&!owns(value))
     if(offer[2]==='xp'){
       if(p.xp-p.spentXP<offer[1])throw Error('XP disponível insuficiente')
       p.spentXP+=offer[1]
     }else pay(offer[1],offer[2])
     A.give(p,value);break
   }
   case 'premium':check(!p.premium);pay(A.premiumPrice,'gems');p.premium=true;break
   case 'pass':{
     check(Number.isInteger(value)&&value>=0&&value<A.pass.length*2&&!p.passClaims.includes(value))
     const tier=Math.floor(value/2)
     check((value%2===0||p.premium)&&tier<A.tier(p))
     A.give(p,A.pass[tier][value%2]);p.passClaims.push(value);break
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

// Only aggregate collection counts and public balances leave this player.
A.stats610=p=>{
 const keys=new Set(p.items||[]),heroes=A.rosterHeroes(p)
 const count=k=>heroes.filter(h=>keys.has(k+':'+h.id)).length
 return {pid:p.accountId,nickname:p.name,clan:p.clan,hero:p.hero,trophies:p.trophies,wins:p.all?.wins||0,played:p.all?.games||0,
   xunks:count('hero'),skins:heroes.flatMap(h=>A.looks(h.id)).filter(l=>l.i&&keys.has(l.key)).length,
   gear:count('gear'),ganges:count('gange'),coins:p.coins,gems:p.gems,xp:A.availableXP(p),passXP:p.passXP||0,chests:p.ruinChests||0}
}
