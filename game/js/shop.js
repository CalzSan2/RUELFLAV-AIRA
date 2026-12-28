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
