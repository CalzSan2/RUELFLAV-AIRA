'use strict';
// AIRA 8.0.0 • Ateliê de visuais. Every purchased key keeps its identity.
// The named recipes below dress the actual articulated Xunk, never replace its
// mechanics, hitboxes, input or profile. All new parts are wearable/attached.
const skin800=(()=>{
 const tiers={'Original':0,'Comum':1,'Rara':2,'Super-rara':2.5,'Épica':3,'Mítica':4,'Lendária':5,'Secreta':6,'Mega Rara':7};
 // Family = silhouette/costume/prop construction, each named variant has a
 // handcrafted palette and motif. No free floating spheres as a rarity trick.
 // Tuple: family / cloth or enamel / accent / luminous trim / deep contrast.
 const R=(family,c,a,g,d='#26314b')=>({family,c,a,g,d});
 const recipe={
 0:{1:R('aurora','#245a8b','#a9dfde','#a2fff0'),2:R('star','#324778','#ffd269','#f7ffff'),4:R('racer','#df592d','#ffdc8c','#fff0cd'),5:R('diver','#174a69','#57cbd8','#b3fff1'),6:R('pilot','#284c8f','#cbe9ed','#69f5ff'),7:R('redFox','#a62640','#ffbd55','#fff596'),8:R('void','#221b3e','#ae6ce7','#41ffee')},
 1:{1:R('industrial','#a66538','#e3b46c','#81e9f2'),2:R('satellite','#2a3670','#aee0fb','#ffe17e'),4:R('media','#392754','#ff8adf','#e6b7ff'),5:R('arcade','#411f74','#ffde54','#a5ff86'),6:R('rail','#55282a','#cda64d','#ffaa6c'),7:R('astronaut','#2b548c','#e0edf6','#6deffc'),8:R('jade','#155c4f','#ffc96d','#b9ffe3')},
 2:{1:R('herb','#4fbc91','#d9fff0','#ffe6a5'),3:R('moon','#4b3d89','#c0d9fd','#efffff'),4:R('gardener','#4f944d','#f4b14a','#fff1b9'),5:R('bee','#e8a027','#43394b','#fff1a4'),6:R('sakura','#b94576','#fbc4d1','#fff2ec'),7:R('mushroom','#245fbb','#c2e1ff','#85efff'),8:R('blood','#741c3e','#f04268','#ffd3ce')},
 3:{1:R('frost','#437abd','#b7f4ff','#e1ffff'),3:R('magma','#722831','#fd9139','#ffe069'),4:R('pepper','#b13d30','#70b63a','#ffd88b'),5:R('dinosaur','#47854a','#e8c76d','#d9ff95'),6:R('storm','#4554a3','#f2d16e','#b3eeff'),7:R('dragon','#217d65','#e2d184','#9effd4'),8:R('electricDragon','#221b50','#966ce6','#6dfff5')},
 4:{1:R('solar','#a95a2a','#ffdc7d','#fff6bf'),4:R('ghost','#bccbdc','#7486b1','#dffbff'),5:R('telescope','#425078','#e4ba65','#8ee5ff'),6:R('void','#251535','#a45bf0','#ed8cff'),7:R('time','#533027','#dcb05b','#8ffdeb'),8:R('crystal','#3b64a0','#bbfaff','#eefbff')},
 5:{1:R('eclipse','#6c243c','#e5b252','#ffef91'),2:R('star','#283b7d','#79baff','#ffeeb8'),4:R('scarab','#206d6d','#ddc279','#90faff'),5:R('gladiator','#93382e','#e9c477','#fff1b8'),6:R('pharaoh','#244d80','#f5ba52','#aefaff'),7:R('solar','#9c431c','#ffda50','#fff7b4'),8:R('icarus','#c37e29','#f5e8be','#fff9dd')},
 6:{1:R('paint','#dd68a3','#66c7e6','#fff1d7'),4:R('crayon','#c64a5d','#f0b7a0','#ffeec8'),5:R('ink','#273f6a','#d7b77a','#d8eeff'),6:R('brush','#86513d','#6ee6c5','#fff1b5'),7:R('architect','#ba8034','#396fa0','#baedff'),8:R('rune','#3c2768','#b46fff','#80ffe9')},
 7:{1:R('raven','#34264c','#a6b7e9','#e2f0ff'),4:R('dj','#292248','#47e6d3','#d7fffa'),5:R('graffiti','#137d83','#ffd257','#ff8cc2'),6:R('cobra','#285b47','#c5e75c','#b8ffd2'),7:R('mafia','#4c244e','#d6b06a','#ffe0ec'),8:R('soul','#201a3e','#78cfff','#c2f9ff')},
 8:{1:R('ronin','#681d34','#f6c6a5','#fff1cf'),4:R('martial','#e5dfcc','#45825b','#fff6dc'),5:R('surf','#236b8c','#ffce4d','#99ffea'),6:R('monk','#59585b','#cc9261','#ffeac5'),7:R('wind','#315477','#89deca','#dcfff5'),8:R('storm','#32519d','#ffde55','#fff8c9')},
 9:{1:R('safe','#405977','#d0e0db','#91f8ef'),4:R('booth','#c83646','#f8d19a','#fff2d3'),5:R('fridge','#94cdd6','#eaffff','#71e5ff'),6:R('sarcophagus','#674629','#edc56b','#9de8ed'),7:R('castle','#5b647c','#cbb177','#afe8ff'),8:R('boreal','#39537d','#9decdf','#a8fff5')},
 10:{1:R('toucan','#342940','#ff9f35','#ffe6a6'),4:R('delivery','#3568a4','#f6b748','#ffecd0'),5:R('penguin','#29374f','#f0e9dd','#98e4fa'),6:R('peacock','#226b75','#a6cf62','#85deed'),7:R('phoenix','#a73d2e','#ffcf54','#fff2a6'),8:R('macaw','#2d467a','#e951a9','#79fff1')},
 11:{1:R('drift','#17465d','#45dcdf','#c8fffa'),4:R('street','#373142','#fc7544','#ffda9f'),5:R('motocross','#25447a','#6cdfed','#f1f8fd'),6:R('speed','#9c273f','#ff8b6f','#fff2b7'),7:R('racer','#54243b','#ffce58','#fff2ad'),8:R('champion','#1c314f','#ffca4b','#afffff'),9:R('eclipse','#24263b','#dce6ec','#b69aff')},
 12:{1:R('cuckoo','#715039','#e4c58a','#b4e8e5'),4:R('alarm','#c25c31','#ffdb81','#fff0b4'),5:R('chrono','#335a9a','#9febff','#fff6c1'),6:R('hourglass','#71412e','#f2bf68','#fff3aa'),7:R('midnight','#2c2761','#b8bdff','#e4ebff'),8:R('hourglass','#6f203e','#ff7492','#ffd2b0')},
 13:{1:R('electric','#484774','#f9d84b','#abedff'),4:R('worker','#374d81','#e4b342','#fff4bb'),5:R('coil','#36598a','#5edff8','#dfebff'),6:R('plasma','#633c96','#ec69cc','#9efffe'),7:R('thunder','#37418a','#e9bb4c','#cbfcff'),8:R('nightstorm','#282e62','#b9e8ff','#f5ffff')},
 14:{1:R('axolotl','#cd7fb5','#ffc7db','#edfff5'),4:R('bath','#659ed5','#e9ffff','#d9f8ff'),5:R('submarine','#205b92','#f4c444','#aff8ff'),6:R('jelly','#6e5bb6','#bedfff','#cbfff6'),7:R('pearl','#297b88','#fae3cf','#fff9e7'),8:R('frost','#2e559e','#b6eaff','#e4ffff')},
 15:{1:R('television','#4a4666','#a6c6e8','#e8f1ff'),4:R('retro','#805444','#e9b17d','#e4edc1'),5:R('cassette','#7e376f','#ecc0a7','#9cf5ed'),6:R('pirate','#34344d','#eba651','#a2fcf2'),7:R('hologram','#38417c','#4fd9ed','#f2adff'),8:R('signal','#2c315a','#b38cff','#b1ffff')},
 16:{1:R('orchid','#8e427f','#f5b9dc','#fff2d1'),4:R('cactus','#4b8544','#d7c277','#fff1d3'),5:R('spring','#448858','#ffb1d0','#fff6b9'),6:R('thorn','#54445f','#b9d66c','#e3ffb7'),7:R('carnivore','#772f4d','#ffbf6b','#d1ff96'),8:R('fang','#4d2046','#eaaf61','#fff5ca')},
 17:{1:R('milk','#98587c','#f9d8c6','#fff5df'),4:R('picnic','#a63748','#dbe776','#fff2ca'),5:R('fridge','#3977a4','#83edee','#d8ffff'),6:R('cocoa','#664052','#d49c68','#ffe4b4'),7:R('icecream','#a33f62','#fcbabe','#fff3e2'),8:R('syrup','#673b38','#f5c378','#ffe9b0')},
 18:{1:R('eclipse','#49325f','#afa4d7','#e5d7ff'),4:R('traveler','#63644d','#c8ad67','#ffeec2'),5:R('cyber','#284875','#52e7e9','#e2dcff'),6:R('wizard','#613955','#eab36c','#f7ceff'),7:R('shadow','#322039','#c15cf1','#e7baff'),8:R('void','#19172e','#b56ce7','#94edff')},
 19:{1:R('frost','#2e668a','#b8ebff','#efffff'),2:R('magma','#8d392b','#ffad49','#fff3b0'),3:R('toxic','#4e612f','#a6f457','#e6ffb0'),4:R('emperor','#712b31','#ffc76b','#fff1a9'),5:R('infernal','#521e33','#ff684e','#ffcf74'),6:R('burnt','#25262d','#a78f80','#ffac6b')},
 20:{1:R('ice','#3271a2','#d5f6ff','#aeefff'),2:R('samurai','#533f83','#e376d7','#67ffeb'),3:R('abyss','#26465c','#6bccd9','#b6f5ff'),4:R('solar','#954928','#ffe061','#fff8bc')},
 21:{1:R('wasp','#3b4741','#e8e33d','#fff5ac'),2:R('moon','#53638c','#c2ddf6','#f5fbff'),3:R('emperor','#8a273e','#ff8263','#ffda9b'),4:R('dragon','#267b72','#bbdf9e','#8affec')},
 22:{1:R('abyss','#513047','#f36b9a','#f6d2ff'),2:R('cyber','#194a66','#5dd6e8','#b9fff9'),3:R('void','#2a214b','#9877ff','#eeb6ff'),4:R('chaos','#4d2c48','#ffc25c','#fff6b9')},
 23:{1:R('toxic','#43653c','#a4ff46','#e3ffc3'),2:R('demon','#6e2940','#ff7655','#ffe2ba'),3:R('galaxy','#4d477c','#a8b9ff','#caffff'),4:R('chaos','#6e3a44','#ffca6e','#fff0b8'),5:R('ice','#31739d','#b8faff','#f4ffff'),6:R('paper','#a98b66','#fff0c7','#bb6943')},
 24:{1:R('glitch','#385a56','#c4ff59','#f7ffcb'),2:R('arcade','#593b84','#ff80b8','#affcef'),3:R('cyber','#2c5c83','#62e7ff','#d7ffff'),4:R('galaxy','#3d367b','#b491ff','#b8ffff'),5:R('paper','#bb9572','#fff0c8','#63564a')},
 25:{1:R('tropic','#d47746','#ffe989','#99ebc4'),2:R('mermaid','#237f78','#b0f1d5','#f8e3d7'),3:R('imperial','#744a9b','#d6c1ff','#ffe7ae'),4:R('seaQueen','#2d858d','#f8d68f','#cbfff4'),5:R('paper','#b38b6b','#fff0c7','#6a746a')},
 26:{1:R('neon','#274f5e','#7affad','#b9fff7'),2:R('beach','#d5864b','#fdeb92','#8de7eb'),3:R('disco','#5c4c9b','#d0b4f7','#9af7ff'),4:R('vibe','#945b2a','#ffe47c','#fef7d2'),5:R('paper','#b38d73','#fff1c9','#71827c')},
 27:{1:R('neon','#394d65','#8afff7','#c0f7ff'),2:R('aurora','#5061a0','#e0b4f6','#bdfde8'),3:R('imperial','#764d4b','#ffe0a0','#fff1c9'),4:R('seamstress','#a2794c','#ead0aa','#f5f0d9'),5:R('corsair','#325769','#c1cfd7','#f7d78e')},
 28:{1:R('carnival','#8b3f68','#f6ba55','#8cffee'),2:R('aurora','#316b87','#b6e9d8','#dcffff'),3:R('imperial','#754638','#f6c563','#fff1c2')},
 29:{1:R('storm','#354d7a','#b9b8eb','#c8f9ff'),2:R('pilot','#b76c32','#f6ce66','#fff0ae'),3:R('skyCaptain','#315b91','#e5d497','#b0ffff')},
 30:{1:R('obsidian','#42384b','#a789c7','#d7bfff'),2:R('jade','#2e765b','#e7c17b','#9dffe5'),3:R('magma','#803a36','#ff9746','#fff0b5')},
 31:{1:R('galaxy','#4c397c','#ac9bdf','#9bfaff'),2:R('garden','#4c805d','#efc9a1','#c5faff'),3:R('eclipse','#41345f','#f6d0a4','#ffffdf')},
 32:{1:R('abyss','#28557a','#78bfdf','#eaffff'),2:R('tropic','#bf793f','#ffe095','#b3f5b7'),3:R('lagoon','#276d72','#8be3d0','#f5fff1')},
 33:{1:R('aurora','#475f86','#a5dddc','#e4faff'),2:R('ruby','#8d3249','#ef93ac','#ffd2ba'),3:R('solar','#a66a36','#ffd16e','#fff9c2'),4:R('geode','#605278','#ceb4e8','#e5faff'),5:R('diamond','#3a79a7','#e5f8ff','#b3fff9')},
 34:{1:R('vapor','#634980','#f29be2','#a1f6ec'),2:R('polar','#35678f','#e2eef6','#b7ffff'),3:R('corsair','#3f4c68','#e4ae71','#b2fff2'),4:R('arcade','#42256e','#ff77b7','#98fef5'),5:R('signal','#30365f','#ffd274','#d6ffff')},
 35:{1:R('neon','#4c6e55','#c3ee6a','#ebffd7'),2:R('syrup','#b16e3c','#ffcc74','#ffefe0'),3:R('teacher','#395784','#eee6d6','#9ff9ff'),4:R('galaxy','#57457d','#c1a6f6','#b2fff0'),5:R('paint','#ae4c8b','#c0e6db','#fff4cc')},
 36:{1:R('eclipse','#594e83','#e8e4f1','#f1d6ff'),2:R('solar','#ab602e','#ffd87a','#fff7b9'),3:R('galaxy','#3f4d95','#a9b5fa','#cfffff'),4:R('astronaut','#456b89','#e1f2f5','#b8ffff')},
 38:{1:R('mothQueen','#512e70','#ffd378','#ffa9e5')},
 39:{1:R('berry','#aa4267','#f4b9c7','#ffe9e4'),2:R('weight','#7f5a2f','#eacf6f','#fff3c1'),3:R('abyss','#275876','#69dbe7','#c6fbff'),4:R('dj','#52347e','#f389ea','#aaeeff'),5:R('ronin','#7d203c','#fda968','#fff1c7')},
 40:{1:R('moon','#496b6b','#bde9d0','#edfff7'),2:R('willowisp','#6d3b56','#ffa77b','#ffdf9e'),3:R('specter','#3f2954','#b282e8','#d8f9ff'),4:R('afterlife','#653449','#eec87b','#fff5ce')}
 };
 // Every theme uses distinct hat/armor/body prop functions, with variations for
 // shape semantics rather than a procedural scatter of unrelated decorations.
 const families={
 aurora:['tiara','tunic','ribbon','prism','wave'],star:['helmet','space','starWing','star','star'],racer:['race','jacket','motor','cannon','stripe'],diver:['dive','space','tank','pressure','wave'],pilot:['pilot','jacket','motor','cannon','wing'],comet:['crest','armor','flameWing','flare','star'],void:['hood','cloak','voidWing','void','eclipse'],
 industrial:['hardhat','utility','tank','tool','bolt'],satellite:['helmet','space','dish','satellite','star'],media:['headphones','utility','speaker','pulse','note'],arcade:['visor','tech','arcade','cannon','pixel'],rail:['engineer','utility','boiler','rail','stripe'],astronaut:['dive','space','satellite','pressure','star'],jade:['dragon','armor','jadeWing','prism','leaf'],herb:['leaf','apron','petal','flower','leaf'],moon:['moon','cloak','moonWing','moon','eclipse'],gardener:['straw','apron','basket','flower','leaf'],bee:['antenna','dress','insect','honey','hex'],sakura:['flower','kimono','petal','flower','petal'],mushroom:['mushroom','dress','petal','spore','dot'],blood:['flower','armor','thorn','thorn','petal'],
 frost:['ice','fur','iceWing','prism','flake'],magma:['horn','armor','flameWing','flare','flame'],pepper:['leaf','tunic','ribbon','flare','leaf'],dinosaur:['dino','scale','dinoTail','claw','scale'],storm:['lightning','armor','stormWing','coil','bolt'],dragon:['dragon','scale','dragonWing','claw','scale'],nightstorm:['lightning','tech','stormWing','coil','bolt'],electricDragon:['dragon','scale','dragonWing','claw','bolt'],redFox:['foxGoggle','armor','flameWing','flare','star'],seaQueen:['seaCrown','dress','shellWing','trident','wave'],solar:['solar','armor','sunWing','solar','sun'],ghost:['hood','cloak','ribbon','lantern','eclipse'],telescope:['scope','cloak','dish','telescope','star'],time:['wheel','cloak','clock','clock','dial'],crystal:['ice','armor','iceWing','prism','gem'],
 eclipse:['moon','jacket','moonWing','moon','eclipse'],scarab:['scarab','scale','insect','claw','hex'],gladiator:['gladiator','armor','shield','blade','crest'],pharaoh:['pharaoh','tunic','royalCape','staff','sun'],icarus:['feather','armor','featherWing','flare','wing'],paint:['beret','apron','paintKit','brush','paint'],crayon:['beret','tunic','ribbon','brush','paint'],ink:['hat','cloak','book','pen','rune'],brush:['beret','apron','paintKit','brush','paint'],architect:['hardhat','utility','toolbox','tool','measure'],rune:['rune','cloak','book','staff','rune'],raven:['feather','cloak','featherWing','blade','wing'],dj:['headphones','jacket','speaker','pulse','note'],graffiti:['cap','jacket','paintKit','spray','paint'],cobra:['cobra','scale','cobraTail','claw','scale'],mafia:['hat','suit','longCoat','cannon','crest'],soul:['horn','cloak','voidWing','lantern','eclipse'],
 ronin:['samurai','kimono','longCoat','blade','crest'],martial:['band','kimono','ribbon','gauntlet','stripe'],surf:['goggle','jacket','board','wave','wave'],monk:['band','robe','beads','staff','crest'],wind:['feather','robe','featherWing','staff','wing'],safe:['visor','tech','safe','tool','dial'],booth:['cap','utility','boxPack','tool','stripe'],fridge:['visor','utility','tank','pressure','flake'],sarcophagus:['pharaoh','armor','royalCape','staff','sun'],castle:['battlement','armor','shield','cannon','crest'],boreal:['ice','armor','iceWing','prism','flake'],toucan:['beak','tunic','featherWing','claw','wing'],delivery:['cap','jacket','parcel','tool','stripe'],penguin:['goggle','fur','flipper','pressure','flake'],peacock:['feather','dress','fan','prism','wing'],phoenix:['crest','scale','flameWing','flare','flame'],macaw:['feather','tunic','featherWing','star','wing'],
 drift:['race','jacket','motor','gauntlet','stripe'],street:['cap','jacket','parcel','gauntlet','stripe'],motocross:['race','armor','motor','gauntlet','stripe'],speed:['lightning','jacket','stormWing','gauntlet','bolt'],champion:['crown','armor','royalCape','gauntlet','crest'],cuckoo:['clockHat','utility','clock','clock','dial'],alarm:['clockHat','utility','clock','clock','dial'],chrono:['visor','tech','clock','clock','dial'],hourglass:['hourglass','robe','hourglass','hourglass','dial'],midnight:['moon','robe','clock','moon','eclipse'],electric:['hardhat','utility','coil','coil','bolt'],worker:['hardhat','utility','toolbox','tool','bolt'],coil:['antenna','tech','coil','coil','bolt'],plasma:['visor','tech','plasma','plasma','bolt'],thunder:['lightning','armor','stormWing','staff','bolt'],axolotl:['gill','dress','gillWing','wave','wave'],bath:['bathcap','tunic','tank','foam','dot'],submarine:['dive','utility','tank','pressure','dial'],jelly:['jelly','dress','gillWing','wave','dot'],pearl:['shell','dress','shellWing','pearl','wave'],
 television:['visor','utility','dish','pulse','pixel'],retro:['antenna','utility','speaker','pulse','pixel'],cassette:['headphones','jacket','cassette','pulse','pixel'],pirate:['pirate','coat','sail','blade','crest'],hologram:['visor','tech','holoWing','prism','pixel'],signal:['crown','tech','dish','satellite','bolt'],orchid:['flower','dress','petal','flower','petal'],cactus:['leaf','scale','thorn','thorn','scale'],spring:['flower','apron','petal','flower','petal'],thorn:['thorn','scale','thorn','claw','scale'],carnivore:['fang','scale','thorn','claw','scale'],fang:['crown','armor','dragonWing','claw','crest'],milk:['straw','apron','parcel','foam','dot'],picnic:['straw','apron','basket','foam','stripe'],cocoa:['wizard','robe','book','staff','dot'],icecream:['whip','dress','petal','spore','dot'],syrup:['whip','coat','ribbon','honey','wave'],traveler:['cap','coat','parcel','tool','crest'],cyber:['visor','tech','motor','cannon','pixel'],wizard:['wizard','robe','book','staff','rune'],shadow:['hood','cloak','longCoat','blade','eclipse'],toxic:['hazmat','space','tank','spray','hex'],emperor:['crown','armor','royalCape','staff','crest'],infernal:['horn','armor','flameWing','flare','flame'],burnt:['ember','scale','flameWing','flare','flame'],ice:['ice','armor','iceWing','prism','flake'],samurai:['samurai','armor','longCoat','blade','crest'],abyss:['dive','armor','gillWing','pressure','wave'],wasp:['antenna','armor','insect','claw','hex'],chaos:['horn','armor','voidWing','void','rune'],demon:['horn','armor','dragonWing','flare','flame'],galaxy:['star','cloak','starWing','star','star'],paper:['origami','origami','paperWing','paper','fold'],glitch:['visor','tech','holoWing','pulse','pixel'],tropic:['flower','dress','petal','wave','petal'],mermaid:['shell','dress','shellWing','pearl','wave'],imperial:['crown','coat','royalCape','staff','crest'],ocean:['shell','armor','shellWing','trident','wave'],neon:['visor','jacket','holoWing','pulse','pixel'],beach:['goggle','shirt','board','wave','wave'],disco:['goggle','jacket','fan','disco','note'],vibe:['crown','jacket','fan','disco','sun'],seamstress:['straw','apron','toolbox','needle','fold'],corsair:['pirate','coat','sail','blade','crest'],carnival:['feather','dress','fan','pulse','note'],skyCaptain:['pilot','coat','featherWing','cannon','wing'],obsidian:['ice','scale','dinoTail','prism','gem'],garden:['flower','dress','petal','flower','leaf'],lagoon:['gill','dress','gillWing','pearl','wave'],ruby:['ice','armor','iceWing','prism','gem'],geode:['ice','scale','jadeWing','prism','gem'],diamond:['crystalCrown','armor','iceWing','prism','gem'],vapor:['headphones','jacket','holoWing','pulse','note'],polar:['goggle','fur','tank','pressure','flake'],teacher:['hat','suit','book','pen','measure'],mothQueen:['crystalCrown','dress','mothWing','prism','crest'],berry:['leaf','apron','parcel','foam','petal'],weight:['helmet','armor','weight','gauntlet','crest'],willowisp:['ember','coat','flameWing','lantern','flame'],specter:['hood','cloak','voidWing','lantern','rune'],afterlife:['crown','coat','royalCape','staff','crest']};
 const geos=new Map(),mats=new Map(),batchGeos=new Map(),TAU=Math.PI*2;
 const mix=(x,y,t)=>'#'+new T.Color(x).lerp(new T.Color(y),t).getHexString(),bright=(x,t=.25)=>mix(x,'#ffffff',t),shade=(x,t=.28)=>mix(x,'#17132c',t);
 const geometry=(k)=>{if(geos.has(k))return geos.get(k);let g;
  if(k==='ball')g=new T.SphereGeometry(.5,16,12);else if(k==='box')g=new T.BoxGeometry(1,1,1);else if(k==='hex')g=new T.CylinderGeometry(.5,.5,1,6);else if(k==='ring')g=new T.TorusGeometry(.44,.075,8,24);else if(k==='disk')g=new T.CylinderGeometry(.5,.5,1,24);else if(k==='gem')g=new T.OctahedronGeometry(.55);else if(k==='tip')g=new T.ConeGeometry(.5,1,9);else if(k==='cap')g=new T.SphereGeometry(.5,20,12,0,TAU,0,Math.PI*.60);
  else if(k==='shell')g=new T.SphereGeometry(.5,16,12,Math.PI*.78,Math.PI*1.44,0,Math.PI*.94);
  else if(k==='gear'){const sh=new T.Shape();for(let j=0;j<32;j++){const a=j*TAU/32,r=j%4<2?.53:.43;const x=r*Math.cos(a),y=r*Math.sin(a);j?sh.lineTo(x,y):sh.moveTo(x,y)}sh.closePath();const hole=new T.Path();hole.absarc(0,0,.18,0,TAU,true);sh.holes.push(hole);g=new T.ExtrudeGeometry(sh,{depth:.13,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:8});}
  else if(k==='belt')g=new T.CylinderGeometry(.49,.5,1,16);else if(k==='plate'){const sh=new T.Shape();sh.moveTo(-.48,.30);sh.quadraticCurveTo(-.44,.5,0,.48);sh.quadraticCurveTo(.44,.5,.48,.3);sh.lineTo(.41,-.30);sh.lineTo(0,-.52);sh.lineTo(-.41,-.3);sh.closePath();g=new T.ExtrudeGeometry(sh,{depth:.10,bevelEnabled:true,bevelSize:.028,bevelThickness:.025,bevelSegments:1,curveSegments:4});}
  else if(k==='cape'){const p=[],ix=[];for(let i=0;i<=10;i++){const v=i/10;for(let j=0;j<=8;j++){const u=j/8*2-1;p.push(u*(.26+.33*v),-v,-.09-.17*v+.12*u*u+.035*Math.cos(u*15)*v);const b=i*9+j;if(i&&j)ix.push(b-10,b-9,b,b-10,b,b-1)}}g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();}
  else if(k.startsWith('wing/')){const typ=k.slice(5),q=new T.Shape();q.moveTo(0,0);
   if(typ==='dragon'||typ==='thorn'){q.quadraticCurveTo(.25,.57,.86,.75);q.quadraticCurveTo(.73,.37,1.03,.05);q.quadraticCurveTo(.78,.11,.70,-.33);q.quadraticCurveTo(.48,-.08,.36,-.47);q.quadraticCurveTo(.20,-.13,0,0)}
   else if(typ==='insect'||typ==='moth'){q.bezierCurveTo(.04,.65,.64,.91,1.04,.5);q.bezierCurveTo(1.27,.08,.82,-.23,.61,-.36);q.quadraticCurveTo(.77,-.66,.38,-.60);q.quadraticCurveTo(.07,-.29,0,0)}
   else if(typ==='shell'||typ==='petal'){q.bezierCurveTo(.10,.65,.65,.77,.85,.54);q.bezierCurveTo(1.15,.23,.81,-.36,.54,-.45);q.quadraticCurveTo(.14,-.37,0,0)}
   else if(typ==='paper'||typ==='ice'||typ==='star'||typ==='holo'){q.lineTo(.38,.65);q.lineTo(1.08,.43);q.lineTo(.76,.18);q.lineTo(1.03,-.17);q.lineTo(.57,-.21);q.lineTo(.42,-.50);q.lineTo(0,0)}
   else if(typ==='flame'||typ==='storm'){q.quadraticCurveTo(.38,.45,.55,.86);q.quadraticCurveTo(.82,.62,.87,.29);q.lineTo(1.10,.49);q.quadraticCurveTo(1.15,-.08,.62,-.18);q.lineTo(.76,-.45);q.quadraticCurveTo(.28,-.47,0,0)}
   else {q.bezierCurveTo(.18,.59,.63,.94,.97,.69);q.quadraticCurveTo(1.13,.36,.88,.20);q.lineTo(.99,.02);q.lineTo(.68,.05);q.lineTo(.68,-.25);q.lineTo(.46,-.09);q.lineTo(.31,-.42);q.quadraticCurveTo(.14,-.24,0,0)}
   q.closePath();g=new T.ExtrudeGeometry(q,{depth:.055,bevelEnabled:true,bevelSize:.026,bevelThickness:.019,bevelSegments:1,curveSegments:6});}
  else g=new T.BoxGeometry(1,1,1);g.computeBoundingBox();geos.set(k,g);return g;};
 const material=(c,lit=false,cloth=false)=>{const key=c+'/'+lit+'/'+cloth;if(!mats.has(key))mats.set(key,lit?new T.MeshBasicMaterial({color:c,side:T.DoubleSide}):new T.MeshStandardMaterial({color:c,roughness:cloth?.84:.43,metalness:cloth?.015:.20,side:T.DoubleSide}));return mats.get(key);};
 function part(par,k,c,x,y,z,w,h=w,d=w,r=0,lit=false,cloth=false){const o=new T.Mesh(geometry(k),material(c,lit,cloth));o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.z=r;o.userData.skinPart800=true;par.add(o);return o}
 const g=(p,x=0,y=0,z=0)=>{const o=new T.Group();o.userData.skinGroup800=true;p.add(o);o.position.set(x,y,z);return o;};
 const side=fn=>[-1,1].forEach(fn),pair=(par,k,c,y,z,w,h,d,x=.5,r=.0)=>side(s=>part(par,k,c,s*x,y,z,w,h,d,s*r));
 function bar(par,c,x1,y1,z1,x2,y2,z2,width,lit=false){const a=new T.Vector3(x1,y1,z1),b=new T.Vector3(x2,y2,z2),p=part(par,'disk',c,(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,width,a.distanceTo(b),width,0,lit);p.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());return p;}
 function emblem(par,typ,c,accent,x=0,y=0,z=.055,k=1){const e=g(par,x,y,z);e.scale.setScalar(k);
  const P=(kind,col,x,y,w,h=w,r=0)=>part(e,kind,col,x,y,0,w,h,.045,r,true);
  switch(typ){
   case 'bolt':P('box',accent,.035,.12,.09,.23,.42);P('box',c,-.04,0,.18,.08);P('box',accent,-.035,-.12,.09,.23,.42);break;
   case 'star':case 'sun':P('gem',accent,0,0,.20,.20);for(let i=0;i<5;i++){const a=i*TAU/5;P('tip',c,Math.sin(a)*.15,Math.cos(a)*.15,.085,.16,-a)}break;
   case 'petal':case 'leaf':case 'paint':P('ball',accent,0,0,.15);for(let i=0;i<4;i++){const a=i*TAU/4;P('ball',c,Math.sin(a)*.12,Math.cos(a)*.12,.13,.19,-a)}break;
   case 'dial':case 'eclipse':P('ring',c,0,0,.37);P('box',accent,0,.058,.028,.16,-.35);P('box',accent,.04,-.04,.028,.14,-1.0);break;
   case 'wave':P('gem',accent,-.10,-.015,.21,.18,.75);P('gem',c,.08,.035,.21,.18,.75);break;
   case 'pixel':case 'measure':P('box',c,0,0,.30,.18);P('box',accent,-.08,.095,.06,.065);P('box',accent,.08,-.095,.06,.065);break;
   case 'wing':case 'crest':case 'scale':P('gem',c,0,.015,.18,.30);side(s=>P('gem',accent,s*.14,.02,.12,.23,s*.66));break;
   case 'flame':P('tip',c,0,.07,.26,.38);P('gem',accent,0,-.045,.16,.22);break;
   case 'flake':P('gem',accent,0,0,.12);for(let i=0;i<3;i++)P('box',c,0,0,.035,.36,i*Math.PI/3);break;
   default:P(typ==='hex'?'hex':'gem',c,0,0,.31,.25);P('gem',accent,0,0,.16,.15);break;
  }return e;
 }
 // Fitted headwear uses normalized continuous 3D profiles around the
 // sculpted cranial volume. Face apertures are actual open geometry.
 const fitGeos=new Map();
 function fittedShell(name,rows,square=false){
  if(fitGeos.has(name))return fitGeos.get(name);
  const p=[],ix=[],N=32,thick=.045;
  for(let surface=0;surface<2;surface++)for(const [y,rx,rz,open=0,offset=0,lean=0] of rows)for(let j=0;j<=N;j++){
   const a=open+(TAU-2*open)*j/N,rr=surface?Math.max(.001,rx-thick):rx,zz=surface?Math.max(.001,rz-thick):rz;
   const sx=Math.sin(a),cz=Math.cos(a),pow=square?.55:1;p.push(Math.sign(sx)*Math.pow(Math.abs(sx),pow)*rr+lean,y,Math.sign(cz)*Math.pow(Math.abs(cz),pow)*zz+offset);
  }
  const stride=N+1,block=rows.length*stride;
  for(let surf=0;surf<2;surf++)for(let j=0;j<rows.length-1;j++)for(let z=0;z<N;z++){
   const a=surf*block+j*stride+z,b=a+stride;if(surf)ix.push(a,b,a+1,b,b+1,a+1);else ix.push(a,a+1,b,a+1,b+1,b);
  }
  // Seam thickness is visible from profile and back: no hollow paper cut.
  for(let j=0;j<rows.length-1;j++)for(const z of [0,N]){const a=j*stride+z,b=a+stride;ix.push(a,b,a+block,b,b+block,a+block);}
  for(const row of [0,rows.length-1])for(let z=0;z<N;z++){const a=row*stride+z;ix.push(a,a+1,a+block,a+1,a+1+block,a+block);}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(ix);geo.computeVertexNormals();geo.computeBoundingBox();fitGeos.set(name,geo);return geo;
 }
 function fittedBrim(name,start,end,inner,outer,drop=0,square=false){
  if(fitGeos.has(name))return fitGeos.get(name);const p=[],ix=[],N=30;
  for(let surface=0;surface<2;surface++)for(let r=0;r<2;r++)for(let j=0;j<=N;j++){
   const a=start+(end-start)*j/N,v=r?outer:inner;
   const sx=Math.sin(a),cz=Math.cos(a),pow=square&&!r?.60:1;p.push(Math.sign(sx)*Math.pow(Math.abs(sx),pow)*v,-(r?drop*Math.max(0,cz):0)-(surface?.045:0),Math.sign(cz)*Math.pow(Math.abs(cz),pow)*v);
  }
  const stride=N+1,block=2*stride;
  for(let j=0;j<N;j++){const a=j,b=a+stride,c=a+block,d=b+block;ix.push(a,b,a+1,a+1,b,b+1,c,c+1,d,c+1,d+1,d,a,a+1,c,a+1,c+1,c,b,d,b+1,b+1,d,d+1);}
  for(const j of [0,N]){const a=j,b=a+stride,c=a+block,d=b+block;ix.push(a,c,b,b,c,d);}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(ix);geo.computeVertexNormals();geo.computeBoundingBox();fitGeos.set(name,geo);return geo;
 }
 function fitMesh(p,geo,col,x=0,y=0,z=0,cloth=false){const m=new T.Mesh(geo,material(col,false,cloth));m.position.set(x,y,z);m.userData.skinPart800=true;p.add(m);return m;}
 const halfArc=(r,from,to,n=24)=>Array.from({length:n+1},(_,i)=>{const t=from+(to-from)*i/n;return [Math.cos(t)*r,Math.sin(t)*r,0];});
 function arcMesh(p,key,pts,c,r=.033){let geo=fitGeos.get(key);if(!geo){geo=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),Math.max(16,pts.length*2),r,8,false);fitGeos.set(key,geo);}return fitMesh(p,geo,c);}
 function fittedGear(head,fit,hat,spec,L,id){
  const {c,a,g:gl,d}=spec,F=g(head,0,fit.y,fit.z);F.name='skin800/fitted '+hat;F.scale.set(fit.rx,fit.ry,fit.rz);
  const wrap=(rows)=>{
   if(!fit.square)return rows;
   // Square TV/carton/plug headwear maintains its enclosure above the upper
   // corners, then tapers. Smooth round shapes retain their original fit.
   return rows.map(([y,rx,rz,o=0,z=0,lean=0])=>y>=.32&&y<=1.10?[y,Math.max(rx,1.10),Math.max(rz,1.10),o,z,lean]:[y,rx,rz,o,z,lean]);
  };
  const shell=(key,rows,col=c,cloth=true)=>fitMesh(F,fittedShell(key+(fit.square?'-square':''),wrap(rows),fit.square),col,0,0,0,cloth);
  const brim=(key,from,to,ri,ro,y,col=c,drop=.01)=>fitMesh(F,fittedBrim(key+(fit.square?'-square':''),from,to,ri,ro,drop,fit.square),col,0,y,0,true);
  const crest=(y=1.01,z=.47)=>part(F,'gem',a,0,y,z,.24,.24,.11,0,L>=5);
  const full=['hood','pharaoh','monk'].includes(hat),helmet=['helmet','pilot','race','dive','hazmat','visor','goggle','hardhat','samurai','gladiator'].includes(hat);
  const cap=['cap','engineer','hat','straw','beret','pirate','bathcap','clockHat','wheel','hourglass','wizard','mushroom','jelly'].includes(hat);
  const jewelry=['crown','crystalCrown','tiara','rune','band','headphones'].includes(hat);
  if(full){
   // Side/back fabric reaches the neck and curves over the brow, leaving a
   // wide continuous front opening from jaw to forehead.
   const rows=[[-.98,1.05,1.07,1.08,-.06],[-.68,1.15,1.12,1.01,-.06],[-.15,1.15,1.17,1.0,-.03],[.36,1.13,1.11,1.06,-.035],[.82,.87,.90,.73,-.08],[1.14,.58,.63,.32,-.12],[1.36,.13,.19,0,-.18],[1.40,.015,.015,0,-.19]];
   shell('hood801',rows,c);for(const s of [-1,1]){
    const pts=rows.map(([y,rx,rz,o,z])=>[s*Math.sin(o)*rx,y,Math.cos(o)*rz+z]);arcMesh(F,'hood801-edge'+s,pts,a,.049);
    if(hat==='pharaoh')for(let j=0;j<3;j++)arcMesh(F,'pharaoh801'+s+j,[[s*.92,-.65+j*.27,.30],[s*1.10,-.60+j*.27,-.11],[s*.93,-.57+j*.27,-.50]],j%2?a:d,.062);
   }
   if(hat!=='monk'&&L>=4)crest(1.04,.56);return true;
  }
  if(helmet){
   const rows=hat==='hardhat'?[ [.32,1.13,1.15,0],[.46,1.12,1.14,0],[.76,.91,.98,0],[1.0,.58,.70,0],[1.17,.02,.02,0] ]:hat==='goggle'?[ [.40,1.025,1.04,0],[.70,.83,.90,0],[1.06,.13,.14,0],[1.09,.01,.01,0] ]:[[-.62,.96,1.00,1.1,-.05],[-.43,1.09,1.07,1.12,-.045],[.03,1.10,1.12,1.06,-.03],[.43,1.11,1.13,.98,-.02],[.70,.96,.98,.57,-.03],[1.04,.51,.54,0,-.035],[1.15,.02,.02,0,-.035]];
   // Robot, clock, carton and door heads have flatter upper cross-sections.
   // Expanded fitting dimensions follow their native squarer shape.
   const fittedRows=fit.square?[...rows.filter(v=>v[0]<.96),[1.08,1.11,1.11,0,-.025],[1.25,.57,.60,0,-.03],[1.33,.015,.015,0,-.03]]:rows;
   shell('helmet801-'+hat,fittedRows,c,false);
   if(hat==='hardhat'){brim('hardhat801-brim',-Math.PI,Math.PI,.96,1.27,.34,a,.12);part(F,'box',a,0,.83,.15,.15,.23,.91);}
   else if(hat!=='goggle'){
    for(const s of [-1,1]){
     const pts=wrap(fittedRows).map(([y,rx,rz,o=0,z=0])=>[s*Math.pow(Math.sin(o),fit.square?.55:1)*rx,y,Math.pow(Math.cos(o),fit.square?.55:1)*rz+z]);arcMesh(F,'helmet801-'+hat+s+(fit.square?'-square':''),pts,a,.041);
     const pad=part(F,'ball',d,s*1.01,-.15,-.10,.26,.59,.52);part(F,'disk',a,s*1.10,-.15,-.10,.40,.12,.40).rotation.z=Math.PI/2;
    }
   }
   if(hat==='dive'||hat==='hazmat'){
    // A real aperture frame follows the face surface, not a solid dark lid.
    const pts=Array.from({length:33},(_,j)=>{const t=j*TAU/32;return [.78*Math.sin(t),.05+.72*Math.cos(t),.91+.10*Math.cos(t)];});arcMesh(F,'dive801',pts,a,.060);
    for(const s of [-1,1])part(F,'box',d,s*.83,-.28,.60,.17,.18,.24);
   }else if(hat==='pilot'||hat==='race'||hat==='visor'){
    // Brow shield/goggles are narrow rails above eyes. No second opaque mask.
    const pts=[[-.70,.48,.73],[-.42,.60,.89],[0,.62,1.01],[.42,.60,.89],[.70,.48,.73]];
    arcMesh(F,'brow801',pts,a,.075);if(hat==='race')brim('race801-bill',-1.04,1.04,.83,1.34,.64,c,.07);
   }else if(hat==='samurai'||hat==='gladiator')brim('samurai801-bill',-1.28,1.28,.84,1.32,.52,a,.08);
   if(hat!=='goggle'&&hat!=='hardhat'&&L>=4)crest(1.02,.53);return true;
  }
  if(cap){
   let rows=[[.36,1.04,1.06,0],[.56,1.06,1.08,0],[.81,.89,.95,0],[1.07,.45,.51,0],[1.13,.02,.02,0]];
   if(hat==='wizard')rows=[[.43,1.12,1.13,0],[.64,1.07,1.08,0],[1.07,.75,.80,0,-.09],[1.50,.46,.43,0,-.19,.12],[1.89,.17,.19,0,-.29,.24],[2.06,.01,.01,0,-.38,.35]];
   if(hat==='hat'||hat==='pirate')rows=[[.39,1.06,1.08,0],[.60,1.05,1.06,0],[1.05,.92,.95,0],[1.20,.80,.91,0],[1.24,.42,.58,0],[1.25,.01,.01,0]];
   if(hat==='beret'||hat==='mushroom'||hat==='jelly')rows=[[.38,1.02,1.03,0],[.52,1.24,1.25,0],[.74,1.26,1.24,0],[1.03,.94,.95,0],[1.14,.08,.10,0]];
   if(fit.square){
    if(hat==='wizard')rows=[[.46,1.14,1.14,0],[.75,1.12,1.12,0],[1.10,1.11,1.11,0],[1.31,.72,.74,0,-.09],[1.68,.36,.39,0,-.18,.12],[1.98,.17,.19,0,-.28,.24],[2.10,.01,.01,0,-.38,.35]];
    else rows=[...rows.filter(v=>v[0]<.96),[1.07,1.10,1.10,0],[1.29,.56,.59,0],[1.35,.01,.01,0]];
   }
   shell('cap801-'+hat,rows,c,true);
   if(hat==='wizard'||hat==='hat'||hat==='pirate'||hat==='straw'){brim('brim801-'+hat,-Math.PI,Math.PI,1.00,hat==='wizard'?1.58:hat==='straw'?1.68:1.43,.43,hat==='straw'?c:d,.05);shell('band801',[ [.49,1.13,1.14,0],[.65,1.09,1.10,0]],a,true);}
   if(hat==='cap'||hat==='engineer')brim('cap801-bill',-1.03,1.03,.78,1.52,.38,c,.12);
   if(hat==='beret')part(F,'ball',a,.18,1.14,-.12,.10,.11,.10);
   if(hat==='mushroom'){for(let j=0;j<5;j++){const q=j*TAU/5;part(F,'ball',a,Math.sin(q)*.78,.94,Math.cos(q)*.74,.22,.07,.23);}}
   if(hat==='clockHat'||hat==='wheel'||hat==='hourglass')part(F,hat==='hourglass'?'gem':'gear',a,0,.79,1.01,.46,.49,.20);
   if(hat==='wizard')part(F,'gem',gl,.13,.90,.86,.20,.27,.10,0,L>=5);
   return true;
  }
  if(jewelry){
   if(hat==='headphones'){
    arcMesh(F,'phones801',halfArc(1.07,0,Math.PI),d,.098);
    for(const s of [-1,1]){part(F,'ball',d,s*1.04,-.02,-.03,.33,.67,.66);part(F,'disk',a,s*1.18,-.02,-.03,.47,.14,.47).rotation.z=Math.PI/2;}
   }else if(hat==='band'){shell('headband801',[[.32,1.04,1.07,0],[.50,1.02,1.04,0]],c);for(const s of [-1,1])part(F,'box',a,s*.16,.09,-1.00,.17,.57,.08,s*.22,false,true);}
   else{shell('crown801',[[.53,1.015,1.04,0],[.70,.97,1.00,0]],a,false);for(let j=-2;j<=2;j++){const q=j*.34;part(F,'gem',a,Math.sin(q)*.86,.83+(2-Math.abs(j))*.10,Math.cos(q)*.82,.19,.44,.13,0,L>=6);}part(F,'gem',gl,0,.82,1.00,.22,.27,.11,0,L>=5);}
   return true;
  }
  head.remove(F);return false;
 }
 // Premium skins are true replacement sculpt shells, not ornaments on the
 // standard face. Preserve joint identity and the readable species cues.
 const species=['fox','robot','rabbit','dragon','mage','lion','pencil','human','human','door','bird','human','clock','plug','bubble','tv','plant','carton','carton','matchstick','six','seven','mono','machine','disc','woman','smile','zip','drum','cloud','armadillo','lamp','fish','crystal','tv','carton','star','collector','moth','tub','phantom'];
 function reshape(rig,spec,L,id){
  if(L<3)return;
  const family=spec.family,type=species[id]||'mage',f=families[family]||families.aurora,[hat,suit,back,weapon,mark]=f,{c,a,g:gl,d}=spec;
  const leg=L>=5,secret=L>=6,mega=L>=7,human=type==='human'||type==='woman';
  const baseH=rig.head,baseBody=rig.body;
  // Head joint remains as-is. The original meshes are retired visually, only
  // intrinsically articulated jaws / puppet strings survive as needed.
  const keep=new Set([rig.jaws?.upper,rig.jaws?.lower,rig.puppet705?.jaw]);
  // DC's two actual upright arms originate from the head. Never retire or
  // duplicate those articulated groups when changing the skin's face.
  if(id===23)for(const arm of rig.arms||[]){let node=arm;while(node&&node.parent!==baseH&&node!==baseH)node=node.parent;if(node?.parent===baseH)keep.add(node);}
  for(const old of baseH.children)if(!keep.has(old))old.visible=false;
  if(rig.jaws?.upper&&rig.jaws?.lower){for(const jaw of [rig.jaws.upper,rig.jaws.lower]){for(const old of jaw.children)old.visible=false;}}
  const H=g(baseH);H.name='skin800/new sculpted head';
  const C=shade(c,.17),M=bright(a,.18),P=bright(c,.32),ink='#182138',ivory='#fff5dc',skinT=id===7?'#b36b4a':id===8?'#bc764f':id===11?'#b8724d':'#af794e';
  const width=human?.99:type==='matchstick'?.73:type==='door'?1.38:type==='pencil'?1.08:type==='tub'?1.30:1.22;
  const high=human?1.13:type==='door'?1.79:type==='carton'?1.54:type==='pencil'?1.54:type==='matchstick'?1.20:type==='tub'?1.03:1.15;
  const dep=type==='door'?.62:type==='carton'?.83:human?.98:1.0;
  const boxFace=['robot','door','tv','machine','carton','zip','plug','tub','disc'].includes(type),faceted=['ice','frost','crystal','geode','diamond','obsidian','paper','rune','void','chaos','nightstorm','specter','afterlife','jade','ruby'].includes(family),armored=['pilot','racer','race','motocross','astronaut','diver','polar','submarine','cyber','arcade','industrial','sarcophagus','castle','boreal','hologram','satellite','plasma','signal'].includes(family);
  const bodyKind=faceted?'hex':boxFace?'box':'ball';
  if(id!==36)rig.skinFit800={rx:type==='dragon'?.655:type==='plant'?.65:width*.57,ry:type==='dragon'?.60:high*.54,rz:type==='dragon'?.55:dep*.59,y:.02,z:-.025,square:boxFace||type==='pencil'};
  const B=(kind,col,x,y,z,w,h=w,z0=w,r=0,lit=false)=>part(H,kind,col,x,y,z,w,h,z0,r,lit);
  const eye=(x,y,z,w=.24,h=.28,iris=ink,slit=false)=>{
   if(id===36){B('ball',d,x,y,z,w*1.22,h*1.12,.14);B(slit?'box':'ball',ivory,x,y,z+.07,w,h,.11);B(slit?'box':'ball',iris,x,y,z+.125,w*.55,h*.73,.05,0,slit);B('ball',ivory,x-.035,y+.06,z+.153,w*.20,w*.20,.028,0,true);return;}
   H.updateWorldMatrix(true,true);
   const o=H.localToWorld(new T.Vector3(x,y,3)),v=H.localToWorld(new T.Vector3(x,y,-3)).sub(o).normalize();
   const cast=new T.Raycaster(o,v);const hit=cast.intersectObjects(H.children.filter(q=>q.isMesh&&q.visible&&!q.userData.skinEye800),false)[0];
   if(hit){const placed=H.worldToLocal(hit.point.clone()).z; if(Number.isFinite(placed)&&placed>.12&&placed<1.40)z=placed;}
   const eyePart=(kind,col,xx,yy,zz,ww,hh,dd,lit=false)=>{const m=B(kind,col,xx,yy,zz,ww,hh,dd,0,lit);m.userData.skinEye800=true;return m;};
   eyePart('ball',d,x,y,z-.010,w*1.18,h*1.12,.095);
   if(slit&&boxFace){eyePart('box',iris,x,y,z+.037,w*.72,h*.82,.031,true);eyePart('box',ivory,x-w*.16,y+h*.19,z+.059,w*.16,h*.18,.018,true);}
   else{eyePart('ball',ivory,x,y,z+.030,w,h,.065);eyePart('ball',iris,x,y,z+.065,w*.52,h*.72,.034,slit);eyePart('ball',ink,x,y,z+.080,w*.29,h*.46,.028);eyePart('ball',ivory,x-w*.14,y+h*.20,z+.096,w*.19,w*.19,.018,true);}
  };
  const eyePair=(y=.08,z=dep*.50,w=.26,h=.29,iris=ink,slit=false)=>side(s=>eye(s*width*.205,y,z,w,h,iris,slit));
  // Original head is substituted by a theme-specific silhouette. Armor masks
  // have face apertures; animal muzzles, numerals and clock dial remain legible.
  if(type==='plant'&&rig.jaws?.upper){
   // New fern monster / crystalline carnivore mouth attached to ACTUAL jaws.
   B('ball',d,0,.20,-.10,1.30,1.13,.91);B('ball',c,0,.28,-.025,1.25,.96,.95);eyePair(.31,.46,.27,.30,gl,secret);
   for(const [name,jaw] of Object.entries(rig.jaws)){const upper=name==='upper';part(jaw,'ball',c,0,upper?.12:-.12,.16,1.24,.46,.86);part(jaw,'ball',d,0,upper?-.045:.055,.36,1.04,.20,.57);for(let i=-2;i<=2;i++){const fang=part(jaw,'tip',ivory,i*.195,upper?-.20:.20,.57,.13,.27,.13,upper?Math.PI:0);if(secret)fang.material=material(M,true)}}
   side(s=>{B('tip',a,s*.51,.42,-.08,.29,.57,.30,-s*.45);B('ball',a,s*.56,.07,-.04,.34,.62,.45,s*.38)});
  }else if(type==='dragon'){
   // A dragon is a dragon in every tier: swept back horns, projecting
   // reptilian muzzle, cheek scales, nostrils and angular slit eyes.
   B('ball',d,0,.02,-.10,1.30,1.14,1.08);B('ball',c,0,.03,.015,1.16,1.08,1.0);
   B('ball',shade(c,.25),0,-.19,.55,.91,.42,1.02);B('ball',bright(c,.18),0,-.315,.66,.82,.28,.76);
   B('ball',c,0,-.115,.87,.72,.38,.49);side(s=>{B('ball',d,s*.19,-.050,1.07,.12,.085,.06);B('tip',ivory,s*.30,-.295,.93,.125,.23,.13,Math.PI);B('tip',a,s*.58,.0,-.04,.24,.38,.29,-s*1.05);for(let j=0;j<3;j++)B('gem',j===1?gl:a,s*(.52-j*.04),.12-j*.15,.36,.125,.19,.12,s*.34,j===1&&leg);eye(s*.29,.145,.52,.23,.23,gl,true);B('ball',c,s*.29,.30,.48,.41,.19,.23,-s*.30);const horn=B('tip',a,s*.43,.57,-.20,.30,.68,.29,-s*.65);horn.rotation.x=-.68;const hornTip=B('tip',gl,s*.61,.77,-.40,.13,.27,.13,-s*.70,leg);hornTip.rotation.x=-.60;});
   for(let j=0;j<3;j++)B('gem',j%2?gl:a,0,.47+j*.08,-.05-j*.18,.17,.29,.22,0,j%2===1&&leg);
  }else if(type==='mage'){
   B('ball',shade(d,.58),0,.015,-.025,1.15,1.07,1.01);
   for(const s of [-1,1]){B('ball',gl,s*.23,.11,.455,.23,.32,.10,0,true);B('ball',ivory,s*.23-.04,.18,.511,.07,.075,.027,0,true);B('box',a,s*.23,.31,.46,.28,.07,.08,-s*.22);}
   B('gem',a,0,.39,.47,.17,.23,.09,0,L>=5);
  }else if(type==='woman'){
   // Open expression, sculpted long hair, jewelry and a narrow bodice.
   const sea=family==='seaQueen'||family==='mermaid',hair=sea?'#166878':shade(c,.50);const face='#ca976e';
   B('ball',hair,0,.06,-.10,1.16,1.24,1.06);B('ball',face,0,-.025,.15,.91,.91,.83);eyePair(.04,.59,.215,.28,sea?'#145d69':ink);B('ball',face,0,-.056,.62,.13,.12,.13);B('ball','#9f4f67',0,-.22,.56,.21,.075,.055);B('ball','#e9af8d',0,-.19,.58,.12,.045,.035);side(q=>{B('ball',face,q*.47,-.08,.12,.16,.22,.18);B('ball','#e9b86d',q*.49,-.23,.18,.12,.13,.09);B('gem',gl,q*.49,-.34,.20,.10,.19,.10,0,leg);B('ball',hair,q*.29,.35,.40,.54,.40,.28,q*.55);for(let j=0;j<4;j++){const hs=B('ball',j%2?bright(hair,.14):hair,q*(.46+.055*j),.02-j*.25,-.12-.055*j,.32,.73-j*.04,.37,q*(.20+j*.15));hs.rotation.x=-.16+j*.13;}});
   B('gem',a,0,.32,.60,.12,.18,.08,0,leg);
  }else if(human){
   const mask=['race','motocross','astronaut','diver','submarine','cyber','arcade','industrial','hologram','plasma','signal','hazmat','samurai','ronin'].includes(family);
   B('ball',d,0,.01,-.04,width*1.08,high*1.03,dep*1.02);B('ball',mask?c:skinT,0,-.02,.055,width,high*.92,dep);
   if(mask){B('ball',skinT,0,.005,.10,width*.96,high*.91,dep*.97);eyePair(.045,.56,.245,.28,ink);B('ball',skinT,0,-.075,.64,.16,.12,.16);B('box',shade(skinT,.34),0,-.24,.58,.21,.045,.04);side(s=>B('box',d,s*.21,.235,.6,.29,.07,.06,s*.17));}
   else{B('ball',shade(c,.48),0,.28,-.10,width*1.13,.79,dep*1.06);eyePair(.025,.53,.245,.29,ink);B('ball',skinT,0,-.074,.578,.16,.12,.16);B('box',shade(skinT,.34),0,-.24,.525,.21,.045,.04);side(s=>{B('ball',skinT,s*.51,-.05,0,.15,.23,.19);B('box',d,s*.21,.22,.58,.29,.07,.06,s*.17)});const hair=id===11&&family==='eclipse'?'#edf0ff':shade(c,.52);for(let j=-2;j<=2;j++)B('ball',hair,j*.17,.42+Math.abs(j)*-.035,-.03,.30,.36,.45,-j*.11);if(type==='woman')side(s=>{for(let j=0;j<3;j++)B('ball',hair,s*(.44+j*.035),.06-j*.19,-.13,.28,.55,.40,s*.20);});}
  }else if(type==='door'||type==='carton'||type==='pencil'||type==='tub'||type==='matchstick'){
   const kind=type==='pencil'?'hex':type==='tub'?'disk':type==='matchstick'?'ball':'box';
   B(kind,d,0,0,0,width*1.05,high*1.02,dep*1.04);B(kind,c,0,.015,.035,width*.92,high*.91,dep*.93);
   if(type==='door'||type==='carton'){B('plate',a,0,.07,dep*.48,width*.79,high*.78,.52);B('plate',c,0,.10,dep*.55,width*.67,high*.66,.43);}
   if(type==='pencil'){B('tip',a,0,.83,0,width,.56,dep);B('tip',d,0,1.04,0,.30,.32,.30);B('disk',a,0,-.66,0,width*1.02,.17,dep*1.03);}
   if(type==='tub'){B('disk',a,0,.49,0,width*1.07,.14,dep*1.06);B('disk',d,0,.57,0,width*.91,.12,dep*.94);}
   if(type==='matchstick'){B('tip',c,0,.68,-.06,.66,.73,.63,-.13);B('tip',a,.10,.58,.08,.31,.54,.31,-.37,leg);}
   if(type==='carton'){side(s=>{B('box',a,0,.69,s*.20,width,.13,.54,0).rotation.x=s*.39});if(!['wizard','hood','hat','straw','pirate'].includes(hat))bar(H,a,-.36,.70,-.02,-.36,1.13,-.02,.13);}
   eyePair(.10,dep*.63,.25,id===18?.20:.27,gl,secret||id===18);B('box',d,0,-.19,dep*.63,.30,.085,.065);if(type==='door')B('ball',a,width*.34,-.22,dep*.62,.17,.18,.14);
   if(type==='tub'||type==='carton'){emblem(H,mark,a,gl,0,-.42,dep*.59,.81);}
  }else if(type==='clock'||type==='disc'||type==='six'||type==='seven'||type==='mono'||type==='star'||type==='crystal'||type==='lamp'){
   const kind=type==='crystal'?'gem':type==='clock'||type==='disc'?'disk':faceted?'hex':'ball';const base=B(kind,d,0,0,0,width*1.08,high*1.07,dep);if(kind==='disk')base.rotation.x=Math.PI/2;
   const face=B(kind,c,0,.04,.07,width*.94,high*.93,dep*.90);if(kind==='disk')face.rotation.x=Math.PI/2;
   if(type==='clock'||type==='disc'){B('ring',a,0,.02,.51,width*.92,high*.86,.35);for(let j=0;j<8;j++){const t=j*TAU/8;B('box',a,Math.sin(t)*.40,.03+Math.cos(t)*.39,.60,.06,.12,.045,-t)}B('box',gl,-.03,.18,.64,.04,.29,.05,.35,true);B('box',gl,.15,.02,.64,.04,.27,.05,-1.2,true);eyePair(-.10,.65,.16,.19,ink,false);}
   else if(type==='six'||type==='seven'){const segments=type==='six'?[0,1,3,4,5,6]:[0,2,5];const coords=[[0,.35,0],[ -.27,.15,1],[.27,.15,1],[0,0,0],[-.27,-.21,1],[.27,-.21,1],[0,-.41,0]];for(const i of segments){const [x,y,vertical]=coords[i];B('box',gl,x,y,.65,vertical?.095:.45,vertical?.34:.095,.08,0,true)}side(s=>B('gem',a,s*.48,.18,.48,.13,.24,.12));}
   else if(type==='mono'){eye(0,.04,.58,.50,.56,gl,true);side(s=>B('gem',a,s*.43,.05,.18,.22,.63,.35,s*.24));}
   else if(type==='crystal'){side(s=>{B('gem',a,s*.48,.10,.04,.37,.77,.45,s*.23);B('gem',gl,s*.48,.22,.20,.17,.55,.14,s*.23,true)});eyePair(.03,.58,.25,.30,gl,true);}
   else{eyePair(.08,.58,.23,.26,gl,secret);B('box',d,0,-.19,.56,.23,.06,.05);if(type==='star'){for(let j=0;j<5;j++){const t=j*TAU/5;B('tip',a,Math.sin(t)*.48,Math.cos(t)*.48,-.04,.30,.43,.27,-t)}}}
  }else if(boxFace||armored&&['cloud','zip','drum'].includes(type)){
   const kind=family==='paper'?'hex':faceted?'gem':'box';B(kind,d,0,.015,-.03,width*1.12,high*1.03,dep*1.10);B('plate',c,0,.09,.33,width*1.04,high*.88,.80);B('plate',a,0,.10,.45,width*.87,high*.74,.64);B('plate',d,0,.11,.52,width*.77,high*.62,.50);B('box',ink,0,.11,.63,width*.70,.32,.08);eyePair(.12,.70,.22,.22,gl,true);B('box',gl,0,-.21,.66,.25,.065,.05,0,true);
   side(s=>B('ball',c,s*width*.55,.05,0,.27,.48,.55));if(type==='plug')side(s=>B('box',a,s*.25,.65,-.06,.20,.46,.20));if(type==='zip'){for(let j=-1;j<=1;j++)B('box',a,0,-.34+j*.08,.66,.15,.045,.05);}
  }else if(type==='phantom'){
   B('ball',d,0,.02,-.12,1.34,1.21,1.0);B(faceted?'gem':'ball',c,0,.045,.035,1.21,1.20,.96);B('plate',a,0,.03,.43,.91,.98,.55);B('plate',family==='afterlife'?'#fff0ca':P,0,.035,.53,.81,.88,.42);eyePair(.11,.64,.31,.18,gl,true);B('gem',d,0,-.13,.66,.12,.23,.07);side(s=>B('box',a,s*.31,-.20,.63,.07,.36,.06,-s*.45));
   if(rig.puppet705?.controller&&leg){const ctl=g(rig.puppet705.controller,0,.10,0);side(s=>part(ctl,'wing/'+(secret?'ice':'feather'),a,s*.22,0,0,s*.65,.60,.45));part(ctl,'gem',gl,0,.28,.16,.29,.40,.22,0,true);}
  }else{
   // Sculpted species heads: broad face silhouette, new mask material and
   // meaningful anatomy (fox muzzle, rabbit ears, dragon teeth, beak, gills).
   B(faceted?'gem':'ball',d,0,.00,-.07,width*1.10,high*1.10,dep*1.10);B(faceted?'hex':'ball',c,0,.04,.01,width,high,dep);
   const visor=['cyber','arcade','industrial','hologram','plasma','signal','hazmat'].includes(family);
   if(visor){B('plate',a,0,.08,.42,width*.83,high*.61,.68);B('plate',d,0,.10,.50,width*.72,high*.50,.50);eyePair(.125,.61,.23,.16,gl,true);}
   else{B('ball',type==='fox'||type==='lion'?ivory:P,0,-.14,.38,width*.83,high*.58,.51);eyePair(.09,.54,.26,.29,ink,false);}
   if(type==='fox'||type==='lion'||type==='dragon'||type==='armadillo'||type==='rabbit'){
    B('ball',ivory,0,-.22,type==='fox'?.67:.53,width*(type==='fox'?.54:.62),.35,type==='fox'?.74:.48);B('ball',d,0,-.145,type==='fox'?.99:.78,type==='fox'?.19:.25,.16,.19);B('box',d,0,-.29,type==='fox'?.94:.72,.22,.04,.045);
    if(type==='dragon')side(s=>B('tip',ivory,s*.25,-.32,.72,.13,.21,.13,Math.PI));
    side(s=>{const hh=type==='rabbit'?1.08:type==='fox'?.64:type==='dragon'?.55:.40;const y=type==='rabbit'?.78:.56,w=type==='lion'?.43:.34;B(type==='dragon'||type==='fox'?'tip':'ball',type==='dragon'?a:c,s*.43,y,-.04,w,hh,w,-s*(type==='rabbit'?.21:.36));B(type==='dragon'?'tip':'ball',type==='dragon'?gl:P,s*.43,y+.035,.09,w*.54,hh*.67,w*.54,-s*.28,secret&&type==='dragon');});
    if(type==='lion')side(s=>{for(let j=0;j<3;j++)B('ball',a,s*(.51+.07*j),.29-j*.25,-.08,.37,.50,.47,s*.42)});
   }else if(type==='bird'){B('gem',a,0,-.10,.59,.46,.32,.44,0);B('gem',M,0,-.03,.79,.34,.21,.30);for(let j=-1;j<=1;j++)B('ball',a,j*.15,.56+Math.abs(j)*-.05,-.11,.22,.44,.22,-j*.32);}
   else if(type==='fish'||type==='bubble'||type==='moth'){side(s=>{for(let j=0;j<(type==='moth'?2:3);j++)B('ball',a,s*(.57+j*.06),.22-j*.17,-.08,.21,.50,.29,-s*(.50-j*.15));if(type==='moth'){bar(H,d,s*.28,.46,0,s*.47,.88,0,.07);B('ball',gl,s*.47,.91,.03,.19,.22,.18,0,true);}});B('ball',a,0,-.205,.59,.24,.12,.09);}
   else if(type==='smile'){B('ball',a,0,-.23,.58,.47,.18,.09);for(let j=-1;j<=1;j++)B('box',ivory,j*.12,-.21,.64,.10,.055,.05);}
   else {B('box',d,0,-.23,.57,.25,.06,.045);if(type==='mage')B('gem',gl,0,.39,.48,.19,.26,.12,0,true);}
  }
  // New torso silhouette replaces the old central surface. Do not hide actual
  // arms/legs or the shared articulated weapon pivot. Motion800 prepares any
  // legacy limbs before this step.
  const cy=human&&id!==25?1.41:Math.max(.58,Math.min(.97,baseH.position.y-.63));
  const bw=human&&id!==25?.85:type==='tub'?1.23:['robot','door','plant','machine','carton','tv','disc'].includes(type)?1.12:.97;
  for(const old of baseBody.children){if(!old.isMesh||old===rig.energy||old.userData?.skinPart800)continue;if(Math.abs(old.position.x)<bw*.43&&old.position.y<baseH.position.y+.1)old.visible=false;}
  const torso=g(baseBody,0,cy,0);torso.name='skin800/replacement sculpted torso';const metal=['armor','tech','space','scale','utility'].includes(suit);
  const long=human&&id!==25?1.19:.81;
  part(torso,metal?'plate':family==='paper'?'hex':'ball',d,0,-.045,-.035,bw*1.07,long,.86,0,false,!metal);
  part(torso,metal?'plate':'ball',c,0,.04,.04,bw*.91,long*.88,.76,0,false,!metal);
  // Distinct full outfit, outer shoulder geometry and neck on tall humanoids.
  if(human&&id!==25)part(torso,'disk',a,0,.55,.01,.31,.20,.32,0,false,!metal);
  if(['dress','robe','cloak','kimono','coat','origami'].includes(suit)){part(torso,family==='paper'?'hex':'tip',c,0,-.40,-.05,bw*1.28,.55,.89,Math.PI,false,true);part(torso,'belt',a,0,-.28,.02,bw*.92,.12,.72,0,false,true);}
  side(s=>{if(type==='woman')return;part(torso,metal?'gem':'ball',c,s*bw*.52,.25,.0,.40,.44,.50,s*.20,false,!metal);if(leg)part(torso,metal?'plate':'ball',a,s*bw*.54,.27,.12,.32,.34,.60,s*.20);});
  // For legendary replacement armors, change the shape/color of visible limb
  // coverings too, not merely a backpack around the same naked character.
  for(const arm of rig.arms||[]){if(!arm?.isObject3D||id===23)continue;const shell=g(arm,0,-.15,.02);shell.name='skin800/replacement sleeve';part(shell,metal?'plate':'ball',c,0,-.08,.03,.32,.42,.47,0,false,!metal);part(shell,'disk',a,0,-.25,.06,.31,.09,.33);}
  // Legacy direct gun visuals are replaced, while the animated pivot and any
  // attached hand remain alive. The new themed prop is built by outfit().
  if(rig.gun&&id!==40&&id!==36){for(const q of rig.gun.children)q.visible=false;}
  else if(rig.gun&&id!==40){for(const q of rig.gun.children)if(q.isMesh)q.visible=false;}
  rig.skinReshaped800=true;
 }
 function outfit(rig,spec,L,id,compact){const {c,a,g:gl,d}=spec,cloth=shade(c,.1),metal=bright(a,.15);const [hat,suit,back,weapon,mark]=families[spec.family]||families.aurora;
  // Fixed local envelope from real humanoid/machine/toy anatomy. Face is never
  // blocked: headwear surrounds top/sides/back; jaw and eyes remain readable.
  const heroic=[7,8,11].includes(id),tall=[6,9,12,15,17,18,19,20,21,24,39].includes(id),faceY=rig.head.position.y;
  const hw=rig.skinFit800?.rx??(heroic?.55:id===25?.51:id===19?.43:id===6?.60:[1,9,12,15,17,18,24,34,39].includes(id)?.73:.66);
  const hy=rig.skinFit800?rig.skinFit800.y+rig.skinFit800.ry*.70:heroic?.59:id===6?.61:id===9?.70:id===17?.77:id===19?.47:id===39?.45:.53;
  const hz=rig.skinFit800?.rz??(heroic?.52:id===9?.34:[1,12,15,17,18,24,34,39].includes(id)?.57:.57);
  const cy=heroic?1.44:Math.max(.64,Math.min(1.02,faceY-.60)),bw=heroic?.92:id===39?1.28:[1,5,9,12,14,15,16,17,18,30,34].includes(id)?1.13:.94;
  const front=heroic?.36:[9,12,15,17,18,39].includes(id)?.46:.45;
  const fit=g(rig.body,0,cy,front),top=g(rig.head,0,hy,-.04),rear=g(rig.body,0,cy+.30,-.45);
  fit.name='skin800/costume frontal';top.name='skin800/headgear';rear.name='skin800/attached equipment';
  const motions=[];const addMotion=(fn,...nodes)=>{for(const n of nodes)if(n)n.userData.skinMoving800=true;motions.push(fn);};const myth=L>=4,leg=L>=5,secret=L>=6,mega=L>=7;
  // 1: tasteful trim only. 2: one recognizable head piece and one insignia.
  if(L===1){part(fit,'plate',cloth,0,-.03,.03,.26,.25,.18);emblem(fit,mark,a,gl,0,-.03,.095,.60);return motions}
  // Hat/helmet silhouettes: no geometry crosses the center face below the brow.
  const brow=(col=c,w=hw*1.95)=>{part(top,'disk',d,0,-.035,.04,w+.05,.09,hz*1.9);part(top,'cap',col,0,.06,-.015,w,.48,hz*2.05,0,false,true);part(top,'disk',a,0,.01,.03,w,.075,hz*1.98);};
  const crown=(variant='gold')=>{part(top,'disk',d,0,.025,0,hw*1.83,.12,hz*1.8);part(top,'disk',a,0,.085,0,hw*1.78,.09,hz*1.77);for(let j=-2;j<=2;j++){const x=j*hw*.31,y=.19+(.26-Math.abs(j)*.07);part(top,'gem',secret?gl:a,x,y,hz*.38,.17,.40-Math.abs(j)*.045,.18,0,secret);if(leg&&j%2===0)part(top,'gem',d,x,y-.085,hz*.54,.09,.13,.07)}part(top,'gem',gl,0,.13,hz*.89,.17,.24,.11,0,leg);};
  const fitted=rig.skinFit800&&fittedGear(rig.head,rig.skinFit800,hat,spec,L,id);
  if(!fitted)switch(hat){
   case 'dragon':if(id===3){part(top,'gem',gl,0,-.04,.34,.18,.22,.10,0,leg);break;}else{side(q=>part(top,'tip',a,q*.43,.22,-.14,.29,.57,.25,-q*.50));break;}
   case 'foxGoggle':{side(q=>{part(top,'ring',d,q*.27,-.23,.48,.37,.29,.11);part(top,'ball',a,q*.27,-.23,.57,.29,.21,.06);part(top,'box',gl,q*.27,-.18,.61,.16,.035,.022,0,true);});part(top,'box',d,0,-.23,.52,.19,.07,.06);break;}
   case 'seaCrown':{part(top,'disk',a,0,.025,-.04,1.02,.09,.93);for(let j=-2;j<=2;j++){const q=j*.20;part(top,'tip',a,q,.145+(2-Math.abs(j))*.075,.30,.17,.24+(2-Math.abs(j))*.09,.14,-j*.15);part(top,'ball',gl,q,.075,.39,.12,.12,.07,0,true);}part(top,'gem',gl,0,.34,.34,.18,.27,.11,0,true);break;}

   case 'pilot':case 'race':case 'goggle':case 'dive':case 'helmet':case 'hazmat':case 'visor':case 'hardhat':{
    const dome=part(top,'cap',c,0,.025,-.025,hw*2.07,.68,hz*2.10);part(top,'disk',a,0,-.006,-.015,hw*2.10,.075,hz*2.14);
    if(['race','hardhat','hazmat'].includes(hat))part(top,'box',a,0,.19,0,.18,.28,hz*1.70); // stripe on dome
    if(hat==='hardhat'){part(top,'disk',a,0,-.08,.12,hw*2.26,.09,hz*2.15);part(top,'box',gl,0,.05,hz*.9,.23,.12,.08,0,true)}
    if(['pilot','goggle','race','dive','visor'].includes(hat))side(s=>{const p=part(top,'ring',d,s*hw*.47,.015,hz*.82,.43,.30,.24);part(top,'ball',a,s*hw*.47,.015,hz*.9,.35,.23,.12,0,false);part(top,'box',gl,s*hw*.47,.05,hz*.97,.17,.055,.025,0,true);});
    if(myth||hat==='dive'||hat==='hazmat')side(s=>{part(rig.head,'ball',d,s*hw*.98,.03,-.055,.29,.51,.56);part(rig.head,'disk',a,s*hw*1.12,.03,-.055,.36,.10,.36).rotation.z=Math.PI/2;part(rig.head,'gem',gl,s*hw*1.18,.03,-.055,.12,.14,.12,0,true);});
    if(hat==='pilot'||hat==='race')part(top,'box',c,0,-.06,hz*.58,hw*1.38,.09,hz*.74);
    if(hat==='dive'&&leg){const shell=part(rig.head,'ring',a,0,.04,hz*.90,hw*2.13,hy*2.05,.6);shell.rotation.y=0;}
    break;}
   case 'cap':case 'engineer':case 'hat':case 'straw':case 'beret':case 'bathcap':case 'pirate':{
    if(hat==='beret'){part(top,'ball',c,0,.11,-.05,hw*2.12,.50,hz*2.18, -.14,false,true);part(top,'ball',a,.13,.36,-.06,.10,.10,.10)}
    else if(hat==='pirate'){part(top,'ball',d,0,.14,-.02,hw*2.06,.55,hz*1.95);side(s=>{const brim=part(top,'plate',a,s*hw*.52,.14,.22,hw*1.06,.46,.74,s*.35);part(top,'gem',gl,s*hw*.77,.21,.33,.11,.20,.11);});emblem(top,mark,gl,a,0,.26,hz*.90,.8)}
    else if(hat==='hat'){part(top,'disk',d,0,-.04,.02,hw*2.24,.09,hz*2.0);part(top,'disk',c,0,.20,-.04,hw*1.41,.47,hz*1.45,0,false,true);part(top,'disk',a,0,.0,-.04,hw*1.47,.105,hz*1.49)}
    else{brow(c);part(top,'disk',hat==='straw'?a:d,0,-.035,.05,hw*(hat==='straw'?2.5:2.07),.075,hz*2.2);if(hat==='cap'||hat==='engineer')part(top,'box',c,0,-.07,hz*.74,hw*1.66,.09,hz*.85);}
    break;}
   case 'hood':case 'wizard':case 'pharaoh':case 'monk':case 'band':case 'moon':case 'wheel':case 'clockHat':case 'hourglass':{
    if(hat==='wizard'){part(top,'disk',d,0,-.05,0,hw*2.42,.12,hz*2.20);part(top,'tip',c,0,.39,-.09,hw*1.7,.87,hz*1.55,-.16,false,true);part(top,'disk',a,0,.04,0,hw*1.64,.10,hz*1.53);part(top,'gem',gl,.13,.30,.40,.13,.23,.10,0,leg)}
    else if(hat==='moon'){part(top,'gem',a,0,.22,.08,.48,.60,.18);part(top,'ring',gl,0,.24,.15,.43,.45,.13,.3,leg);part(top,'ball',c,0,.24,.15,.26,.31,.14);}
    else if(hat==='clockHat'||hat==='wheel'||hat==='hourglass'){brow(c);const p=part(top,hat==='hourglass'?'gem':'gear',a,0,.29,.22,.40,.45,.31,0,false);if(hat!=='hourglass')addMotion(t=>p.rotation.z=t*.48,p);else part(top,'gem',gl,0,.29,.35,.20,.23,.16,0,true)}
    else if(hat==='band'){part(top,'disk',c,0,-.12,.01,hw*2.05,.16,hz*2.02,0,false,true);emblem(top,mark,a,gl,0,-.12,hz*.94,.65);side(s=>part(top,'box',a,s*.14,-.09,-hz*.95,.15,.69,.08,s*.35,false,true))}
    else {const shell=part(rig.head,'shell',c,0,.18,-.12,hw*2.28,hy*2.03,hz*2.18,0,false,true);shell.rotation.y=0; // open center face, cloth wraps back/sides
      side(s=>{part(rig.head,'ball',a,s*hw*.80,.22,-.08,.20,.82,.76,s*.17,false,true);if(hat==='pharaoh')for(let i=0;i<3;i++)part(rig.head,'box',i%2?d:a,s*hw*.85,.23-i*.18,.17,.22,.11,.37,s*.1);});part(top,'gem',a,0,.20,.35,.26,.35,.16);if(myth)emblem(top,mark,gl,a,0,.18,.46,.72);}
    break;}
   case 'origami':{
    part(top,'plate',c,0,.14,-.09,hw*1.68,.48,.70);side(s=>{const fold=part(top,'wing/paper',a,s*hw*.42,.14,-.18,.64,.58,.62,s*.38);fold.scale.x*=s;part(top,'box',d,s*.30,.20,.12,.035,.41,.045,-s*.66);});part(top,'gem',gl,0,.21,.24,.18,.24,.08,0,true);break;}
   case 'crown':case 'crystalCrown':case 'tiara':case 'solar':case 'battlement':case 'rune':{
    if(hat==='battlement'){part(top,'box',c,0,.10,0,hw*1.92,.33,hz*1.74);for(const x of [-.52,0,.52])part(top,'box',a,x*hw/.66,.37,.08,.26,.32,hz*1.42);part(top,'box',gl,0,.10,hz*.91,.21,.14,.045,0,true);}
    else if(hat==='tiara'){part(top,'disk',a,0,.01,0,hw*1.87,.085,hz*1.74);part(top,'gem',gl,0,.20,hz*.74,.27,.48,.15,0,leg);side(s=>part(top,'gem',a,s*hw*.43,.12,hz*.65,.16,.31,.13,s*.35))}
    else if(hat==='solar'){const disc=part(top,'ring',a,0,.28,-.22,hw*1.52,.98,.25);const core=part(top,'gem',gl,0,.26,-.13,.23,.38,.20,0,true);for(let i=0;i<5;i++){const q=(i-2)*.43;part(top,'tip',a,Math.sin(q)*.46,.30+Math.cos(q)*.43,-.25,.15,.32,.15,-q)}if(leg)addMotion(t=>{disc.rotation.z=t*.28;core.scale.y=.38*(.9+.1*Math.sin(t*4))},disc,core);}
    else crown(hat);break;}
   case 'leaf':case 'flower':case 'whip':case 'mushroom':case 'jelly':case 'bathcap':case 'shell':{
    if(hat==='mushroom'){part(top,'cap',c,0,.04,.0,hw*2.65,.83,hz*2.45,0,false,true);part(top,'disk',a,0,-.04,0,hw*2.55,.08,hz*2.30);for(let i=0;i<5;i++){const q=i*TAU/5;part(top,'ball',a,Math.sin(q)*hw*.68,.22+.08*Math.sin(q*2),Math.cos(q)*hz*.85,.17,.10,.18)}}
    else if(hat==='jelly'){part(top,'cap',c,0,.03,0,hw*2.32,.78,hz*2.2);side(s=>{for(let i=0;i<2;i++){const n=part(rig.head,'ball',a,s*(hw+.09+i*.10),.16-i*.13,-.12+i*.08,.13,.55-i*.11,.16,s*.25);addMotion(t=>n.rotation.z=s*(.23+.12*Math.sin(3*t+i)),n);}})}
    else if(hat==='whip'){for(let i=0;i<4;i++)part(top,'ball',i%2?a:c,0,.08+i*.13,0,hw*1.68-i*.19,.29,hz*1.65-i*.14);part(top,'gem',gl,.03,.57,.02,.11,.25,.12,.1,true)}
    else if(hat==='shell'){const fan=part(top,'wing/shell',a,0,.05,-.10,.73,.82,.55);fan.rotation.z=.40;part(top,'ball',gl,.13,.20,.30,.20,.18,.18,0,leg)}
    else{const sprout=g(top,0,.09,.05);for(let j=0;j<(hat==='leaf'?3:5);j++){const a0=(j-(hat==='leaf'?1:2))*.54;part(sprout,'ball',j%2?a:c,Math.sin(a0)*.27,.18+Math.cos(a0)*.03,.02,.23,.52,.19,-a0,false,true);}part(sprout,'gem',gl,0,.12,.15,.18,.21,.12,0,L>=3);if(myth)addMotion(t=>sprout.rotation.z=.09*Math.sin(t*2.3));}
    break;}
   case 'antenna':case 'gill':case 'headphones':case 'beak':case 'scarab':case 'scope':{
    side(s=>{if(hat==='antenna'||hat==='scarab'){bar(top,d,s*hw*.44,.07,-.06,s*hw*.67,.47,-.02,.09);part(top,'ball',a,s*hw*.67,.48,-.02,.21,.23,.21);}
     else if(hat==='gill'){for(let i=0;i<3;i++)part(rig.head,'ball',i%2?a:c,s*(hw+.08),.27-i*.19,-.14,.23,.55,.24,s*(-.6+i*.2));}
     else{part(rig.head,'ball',d,s*hw*.99,.02,-.02,.31,.48,.54);part(rig.head,'disk',a,s*hw*1.18,.02,-.02,.39,.10,.39).rotation.z=Math.PI/2;part(rig.head,'ring',gl,s*hw*1.23,.02,-.02,.23,.23,.18,0,leg).rotation.y=Math.PI/2;}});
    if(hat==='headphones')part(top,'disk',d,0,-.02,0,hw*2.07,.105,hz*1.75);
    if(hat==='scope')part(top,'disk',a,hw*.37,.22,.14,.35,.59,.35).rotation.x=Math.PI/2;
    if(hat==='beak')part(top,'gem',a,0,.16,.20,.33,.38,.19,0,false);break;}
   // Horns, crests, feathers, crystalline shards and jagged head plates.
   default:{if(id===3&&L>=3)break;const feather=['crest','feather','lightning','ember'].includes(hat)&&id!==0&&id!==3,crystal=['ice','origami','thorn'].includes(hat),sam=hat==='samurai'||hat==='gladiator';
    if(sam){brow(d);part(top,'box',a,0,-.02,hz*.77,hw*1.8,.17,.15);}
    side(s=>{if(feather){for(let j=0;j<(leg?3:2);j++)part(top,'ball',j%2?a:c,s*(hw*.25+j*.11),.23+j*.085,-.08-j*.07,.22,.60+j*.06,.20,-s*(.36+j*.16));}
     else if(crystal){for(let j=0;j<(secret?3:2);j++)part(top,'gem',j%2?a:c,s*(hw*.33+j*.11),.22+j*.065,-.03,.25,.56+j*.07,.25,-s*(.28+j*.17),leg&&j%2===1);}
     else{part(top,'tip',d,s*hw*.62,.21,-.06,.33,.64,.34,-s*.35);part(top,'tip',a,s*hw*.62,.27,-.06,.24,.52,.24,-s*.35,leg&&hat==='dragon');if(myth)part(top,'ball',c,s*hw*.67,.06,-.02,.40,.22,.35);}}
    );if(myth)part(top,'gem',gl,0,.10,hz*.73,.24,.30,.12,0,true);
    if(hat==='cobra')part(top,'plate',c,0,.10,-.33,hw*2.23,.65,.9);break;}
  }
  if(L===2){part(fit,'plate',d,0,-.045,.025,.33,.33,.45);emblem(fit,mark,a,gl,0,-.045,.11,.76);return motions;}
  // Epic+ costume wraps the torso. Coats, armor, dresses and utility suits use
  // different silhouettes; no uniform armor rings copy-pasted onto faces.
  const coat=['coat','longCoat','suit','jacket','kimono','robe','cloak','shirt','fur'].includes(suit),soft=coat||['dress','apron','tunic','origami'].includes(suit);
  const shellSpec=['armor','tech','space','scale','utility'].includes(suit);
  if(shellSpec){
   const mid=g(rig.body,0,cy,.02);part(mid,suit==='scale'?'ball':'plate',d,0,0,.14,bw*.92,.80,.87);part(mid,'plate',c,0,.055,.38,bw*.81,.66,.58);part(mid,'plate',a,0,.06,.45,bw*.52,.50,.44,0,false);part(mid,'plate',c,0,.08,.51,bw*.44,.41,.43);
   side(s=>{part(mid,suit==='scale'?'gem':'plate',c,s*bw*.47,.22,-.02,.37,.44,.75,s*.21);part(mid,'box',a,s*bw*.47,.22,.22,.28,.085,.10,s*.21);if(leg)part(mid,'gem',gl,s*bw*.49,.24,.29,.10,.14,.08,0,true);});
   if(suit==='tech'||suit==='space')for(let i=-1;i<=1;i++)part(mid,'box',i===0?gl:a,i*.18,-.22,.48,.09,.065,.10,0,i===0);
   if(suit==='scale')for(let i=-1;i<=1;i++)part(mid,'gem',shade(c,.34),i*.21,-.17,.48,.19,.22,.12);
  }else if(['dress','apron','tunic','origami'].includes(suit)){
   const mid=g(rig.body,0,cy,.02);part(mid,'ball',c,0,0,.08,bw*.91,.73,.65,0,false,true);part(mid,'plate',a,0,.02,.40,bw*.55,.52,.50,0,false,true);part(mid,'plate',c,0,.06,.465,bw*.44,.42,.40,0,false,true);
   const skirt=part(mid,suit==='origami'?'hex':'tip',c,0,-.40,0,bw*1.24,.57,.73,Math.PI,false,true);skirt.rotation.z=Math.PI;part(mid,'belt',a,0,-.23,0,bw*.91,.10,.68,0,false,true);
   if(suit==='dress'&&id!==25)side(s=>{part(mid,'ball',a,s*bw*.48,.16,-.04,.31,.32,.38,0,false,true);});if(id===25){side(q=>{part(mid,'ball',a,q*.22,.11,.40,.37,.28,.22,q*.27);const fin=part(mid,'wing/shell',c,q*.28,-.30,.08,.82,.48,.42,q*.23);fin.scale.x*=q;});}
   if(suit==='apron')side(s=>part(mid,'box',a,s*bw*.31,.27,.37,.12,.53,.075,s*.16,false,true));
   if(suit==='origami')side(s=>part(mid,'box',d,s*bw*.32,-.35,.39,.033,.31,.04,s*.30,false,true));
  }else if(coat){
   const mid=g(rig.body,0,cy,.02);part(mid,'ball',c,0,.01,.02,bw*.92,.91,.70,0,false,true);part(mid,'plate',d,0,-.03,.36,bw*.58,.70,.42,0,false,true);
   side(s=>{part(mid,'plate',c,s*bw*.24,-.02,.42,bw*.44,.74,.46,-s*.10,false,true);part(mid,'box',a,s*bw*.21,.18,.49,.095,.52,.065,-s*.30,false,true);part(mid,'ball',c,s*bw*.49,.19,.02,.35,.37,.49,s*.2,false,true);});
   if(suit==='kimono'||suit==='robe'){part(mid,'belt',a,0,-.265,0,bw*.95,.19,.79,0,false,true);side(s=>part(mid,'plate',c,s*bw*.29,-.42,.07,.42,.59,.87,s*.22,false,true));}
   if(suit==='fur')part(mid,'ball',a,0,.37,.02,bw*1.05,.24,.74,0,false,true);
   if(suit==='suit')part(mid,'gem',a,0,.18,.51,.14,.36,.08,0,false,true);
  }
  emblem(fit,mark,leg?gl:a,metal,0,.05,.10,leg?1.1:.92);
  if(leg){const waist=g(rig.body,0,cy-.32,.0);part(waist,'belt',d,0,0,0,bw*.94,.13,.74);part(waist,'plate',a,0,0,front+.04,.28,.20,.40);}
  // A prop replacement sits on the existing gun/wand pivot; high-rarity
  // equipment is intentionally a different object, not just a tint of a gun.
  if(rig.gun&&id!==40){
   const prop=g(rig.gun,0,0,.28);prop.name='skin800/equipment/'+weapon;
   if(L>=4&&rig.gun.children.length>1){for(const child of rig.gun.children){if(child!==prop&&child.isMesh&&!child.userData?.toonOutline711&&child.geometry?.type!=='RingGeometry')child.visible=false;}}
   const core=(kind='gem',x=0,y=0,z=.39,w=.22,h=.29,d0=.22)=>{const m=part(prop,kind,gl,x,y,z,w,h,d0,0,leg);if(leg)addMotion(t=>{m.scale.y=h*(.90+.10*Math.sin(t*4));},m);return m;};
   switch(weapon){
    case 'blade':case 'trident':case 'staff':case 'pen':case 'brush':case 'needle':case 'paper':{
     const long=weapon==='trident'||weapon==='staff';bar(prop,d,0,-.32,.02,0,long?.60:.43,.12,.13);part(prop,'ball',a,0,-.32,.02,.18,.14,.18);
     if(weapon==='trident'){side(s=>{bar(prop,a,0,.33,.10,s*.21,.41,.10,.09);part(prop,'tip',a,s*.21,.56,.10,.16,.37,.16);});part(prop,'tip',gl,0,.68,.12,.19,.38,.19,0,leg)}
     else if(weapon==='staff'){part(prop,'ring',a,0,.56,.12,.55,.55,.22);core('gem',0,.56,.15,.22,.35,.20)}
     else if(weapon==='blade'||weapon==='paper'){part(prop,'box',a,0,.0,.13,.39,.12,.16);part(prop,weapon==='paper'?'plate':'gem',weapon==='paper'?a:c,0,.36,.13,.29,.78,.14);part(prop,'gem',gl,0,.38,.22,.11,.66,.09,0,leg);}
     else {part(prop,'disk',c,0,.23,.09,.18,.58,.18);part(prop,weapon==='brush'?'ball':'tip',a,0,.58,.10,.24,.39,.24);core('gem',0,.68,.18,.09,.18,.08)}break;}
    case 'claw':case 'gauntlet':case 'thorn':{part(prop,'ball',d,0,0,.11,.54,.50,.66);part(prop,'plate',c,0,.08,.27,.47,.41,.65);for(let j=-1;j<=1;j++)part(prop,'tip',a,j*.16,.10,.45,.13,.36,.13,j*.18).rotation.x=1.28;core('gem',0,.19,.38,.14,.21,.12);break;}
    case 'flower':case 'spore':case 'pearl':case 'foam':case 'honey':{bar(prop,d,0,-.32,0,0,.30,.09,.10);part(prop,'ball',c,0,.30,.12,.47,.50,.44);for(let j=0;j<5;j++){const a0=j*TAU/5;part(prop,'ball',a,.20*Math.sin(a0),.30+.21*Math.cos(a0),.27,.19,.23,.14,-a0)}core('ball',0,.30,.38,.23,.23,.17);break;}
    case 'clock':case 'hourglass':case 'satellite':case 'moon':case 'disco':case 'solar':{
     part(prop,'ball',d,0,.03,.10,.65,.58,.47);const wheel=part(prop,weapon==='clock'?'gear':'ring',a,0,.07,.33,.47,.48,.45);const ct=core(weapon==='hourglass'?'gem':'ball',0,.07,.36,.27,.34,.20);if(myth)addMotion(t=>{wheel.rotation.z=t*(weapon==='clock'?.65:.26);ct.rotation.y=t*.4},wheel,ct);break;}
    case 'lantern':case 'void':case 'star':case 'prism':case 'flare':case 'wave':{part(prop,'plate',d,0,0,.05,.48,.50,.67);side(s=>part(prop,'tip',a,s*.24,.09,.26,.18,.55,.18,-s*.45));part(prop,'ring',c,0,0,.25,.57,.57,.37);core(weapon==='wave'||weapon==='void'?'ball':'gem',0,0,.34,.31,.42,.28);break;}
    default:{part(prop,'box',d,0,0,.08,.48,.47,.50);part(prop,'plate',c,0,.08,.28,.50,.45,.70);part(prop,'disk',a,0,0,.46,.44,.14,.44).rotation.x=Math.PI/2;part(prop,'disk',d,0,0,.55,.33,.12,.33).rotation.x=Math.PI/2;core('ball',0,0,.62,.20,.20,.13);if(weapon==='rail'||weapon==='coil')side(s=>part(prop,'disk',a,s*.16,.18,.18,.14,.54,.14).rotation.x=Math.PI/2);break;}
   }
  }
  // Epic costumes have deliberately readable complementary piping and a
  // dedicated insignia. Mythic+ adds moving illuminated trim integrated into
  // the costume's construction, not disconnected decorations.
  if(L>=3){
   const trim=g(rig.body,0,cy,front+.095);
   side(q=>{
    for(let j=0;j<(leg?3:2);j++){
     const yy=.22-j*.18,xx=q*(bw*.33+j*.019);
     part(trim,'box',d,xx,yy,0,.15,.135,.036,q*.30);
     part(trim,'gem',j===0?a:gl,xx,yy,.024,.098,.14,.035,q*.30,j>0&&myth);
    }
    if(myth){const seam=bar(trim,a,q*bw*.38,.24,0,q*bw*.40,-.27,0,.035);seam.name='skin800/embroidered edge';}
   });
   if(myth){const sign=g(fit,0,.04,.16);const ins=emblem(sign,mark,gl,a,0,0,.022,leg?1.18:1.02);addMotion(t=>{sign.scale.setScalar(1+.055*Math.sin(t*3.2));ins.rotation.z=.065*Math.sin(t*2);},sign);}
   if(leg&&rig.gun){const rune=g(rig.gun,0,.24,.38);const disk=part(rune,'ring',a,0,0,0,.37,.37,.09);const inner=emblem(rune,mark,gl,a,0,0,.065,.90);addMotion(t=>{disk.rotation.z=t*.72;inner.rotation.z=-t*.5;},disk,inner);}
  }
  if(!myth)return motions;
  // High tiers add one cohesive back silhouette. Capes, functional-looking
  // packs, fans, wings and ceremonial plates have entirely different shapes.
  if(['longCoat','royalCape','ribbon','sail','board'].includes(back)){
   const cape=g(rear,0,.12,-.04);cape.name='skin800/cloth';const w=back==='sail'?1.18:1.0,h=heroic?1.34:leg?1.12:.86;part(cape,'cape',d,0,0,0,w,h,1,0,false,true);part(cape,'cape',c,0,-.036,-.045,w*.90,h*.93,.92,0,false,true);
   side(s=>bar(cape,a,s*.27,-.025,-.01,s*.48,-h*.84,-.23,.045));if(leg)emblem(cape,mark,a,gl,0,-.51,-.24,1.12).rotation.y=Math.PI;
   addMotion((t,p)=>{cape.rotation.x=.12+Math.sin(t*2.6+(p?.walk?1:0))*(p?.walk?.20:.085);cape.rotation.z=.10*Math.sin(t*2.0);});
  }else if(['starWing','flameWing','voidWing','jadeWing','moonWing','iceWing','dragonWing','stormWing','sunWing','featherWing','gillWing','shellWing','holoWing','paperWing','mothWing','petal','insect','thorn','fan','flipper','dinoTail','cobraTail'].includes(back)){
   const type=back.includes('dragon')||back==='dinoTail'?'dragon':back.includes('ice')?'ice':back.includes('flame')?'flame':back.includes('storm')?'storm':back.includes('moth')?'moth':back==='insect'?'insect':back.includes('holo')?'holo':back.includes('paper')?'paper':back==='petal'?'petal':back.includes('shell')?'shell':back==='thorn'||back==='cobraTail'?'thorn':back.includes('star')?'star':'feather';
   const span=mega?1.22:secret?1.08:leg?.99:.79;
   side(s=>{const wing=g(rear,s*bw*.34,.03,-.035);wing.name='skin800/wing/'+type;wing.scale.x=s;const h=type==='moth'?1.14:.92;
    part(wing,'wing/'+type,d,0,0,0,span,span*h,.95);part(wing,'wing/'+type,c,.03,-.02,-.035,span*.92,span*h*.89,.77);const edge=part(wing,'wing/'+type,a,.04,-.012,-.068,span*.76,span*h*.73,.54,0,false);if(secret||mega){part(wing,'gem',gl,.49*span,.28*span,-.10,.22,.43,.13,-.36,true);bar(wing,gl,.12,.04,-.07,.59*span,.35*span,-.08,.036,true);}
    addMotion((t,p)=>{const flutter=type==='moth'||type==='insect'?Math.sin(t*(p?.walk?8:4.5))*.19:Math.sin(t*2.7)*.11;wing.rotation.y=s*(-.18+flutter+(p?.casting?.11:0));wing.rotation.z=s*.09*Math.sin(t*2.5);});
   });
   if(back==='fan'){for(let j=0;j<5;j++){const k=(j-2)*.35;part(rear,'ball',j%2?a:c,Math.sin(k)*.65,.30+Math.cos(k)*.45,-.08,.22,.80,.20,-k);}}
  }else if(['clock','hourglass','dish','speaker','cassette','arcade','plasma','coil','motor','safe','tank','boiler','satellite','toolbox','paintKit','book','basket','parcel','boxPack','shield','weight','beads'].includes(back)){
   const pack=g(rear,0,-.18,-.06);pack.name='skin800/equipment back';part(pack,back==='tank'||back==='boiler'?'ball':'plate',d,0,0,0,.91,.93,1.10);part(pack,'plate',c,0,.04,-.09,.78,.75,.96);pack.rotation.y=Math.PI;
   if(back==='clock'||back==='hourglass'||back==='coil'||back==='dish'||back==='speaker'||back==='plasma'||back==='satellite'){const turn=part(pack,back==='clock'?'gear':'ring',a,0,.11,.20,.56,.56,.60);part(pack,back==='hourglass'?'gem':'ball',gl,0,.10,.29,.25,.37,.18,0,leg);addMotion(t=>turn.rotation.z=t*(back==='clock'?.40:.8),turn);}
   else if(back==='motor'||back==='tank'||back==='boiler'){side(s=>{part(pack,'disk',a,s*.39,.02,0,.28,.69,.28);part(pack,'gem',gl,s*.39,-.34,.03,.16,.33,.16,0,true)});}
   else {for(let j=0;j<3;j++)part(pack,'box',j===1?gl:a,0,.19-j*.16,.23,.44,.085,.05,0,j===1&&leg);}
  }
  if(leg){
   // Layered cuffs and actual tailored boots attach to the existing locomotion
   // joints. Avoid covering hands or moving game hitboxes.
   const legs=rig.legs||[];for(let i=0;i<Math.min(2,legs.length);i++){const legPart=g(legs[i]),legY=heroic?-.40:-.27;part(legPart,'ball',d,0,legY,.12,.42,.26,.53);part(legPart,'plate',c,0,legY+.09,.28,.33,.25,.31);part(legPart,'box',a,0,legY-.045,.38,.35,.08,.11);}
   const arms=rig.arms||[];for(let i=0;i<Math.min(2,arms.length);i++){const cuff=g(arms[i],0,-.20,0);part(cuff,'disk',d,0,0,.06,.30,.14,.32);part(cuff,'disk',a,0,-.015,.06,.31,.075,.33);if(secret)part(cuff,'gem',gl,0,.03,.24,.12,.18,.12,0,true);}
   if(secret){const gem=part(fit,'gem',gl,0,.17,.16,.15,.23,.11,0,true);addMotion((t,p)=>{gem.scale.x=.15*(1+.10*Math.sin(t*3));gem.rotation.y=.18*Math.sin(t*2);},gem);}
  }
  return motions;
 }
 // Geometry batching reduces arena draw calls; all moving pivots remain
 // independent. Shared vertex-color buffers are keyed by stable recipe.
 function batchStatic(rig,key){
  const parents=[];rig.a.traverse(o=>{if(o.userData.skinGroup800)parents.push(o)});
  const v=new T.Vector3(),n=new T.Vector3(),normal=new T.Matrix3();
  for(let i=0;i<parents.length;i++){
   const parent=parents[i],buckets=new Map();
   for(const q of parent.children){if(!q.isMesh||!q.userData.skinPart800||q.userData.skinMoving800||!q.visible||!q.geometry.attributes.normal)continue;const k=q.material.isMeshBasicMaterial?'lit':q.material.roughness>.70?'cloth':'solid';if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(q);}
   for(const [k,parts] of buckets){if(parts.length<3)continue;const id=key+'/'+i+'/'+k;let geo=batchGeos.get(id);
    if(!geo){const coords=[],normals=[],colors=[];for(const q of parts){q.updateMatrix();normal.getNormalMatrix(q.matrix);const p=q.geometry.attributes.position,norm=q.geometry.attributes.normal,index=q.geometry.index,col=q.material.color;const count=index?index.count:p.count;for(let j=0;j<count;j++){const a=index?index.getX(j):j;v.fromBufferAttribute(p,a).applyMatrix4(q.matrix);n.fromBufferAttribute(norm,a).applyMatrix3(normal).normalize();coords.push(v.x,v.y,v.z);normals.push(n.x,n.y,n.z);colors.push(col.r,col.g,col.b);}}geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(coords,3));geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeBoundingBox();geo.computeBoundingSphere();if(batchGeos.size<1800)batchGeos.set(id,geo);}
    let mat=mats.get('batch/'+k);if(!mat){mat=k==='lit'?new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}):new T.MeshStandardMaterial({vertexColors:true,roughness:k==='cloth'?.84:.43,metalness:k==='cloth'?.015:.20,side:T.DoubleSide});mats.set('batch/'+k,mat);}
    const mesh=new T.Mesh(geo,mat);mesh.name='skin800/merged attached '+k;if(batchGeos.get(id)!==geo)mesh.userData.owned88=true;parts.forEach(q=>parent.remove(q));parent.add(mesh);
   }
  }
 }
 function apply(rig,id,skin,matchStyle=false,evolved=false){
  if(!rig?.a||!rig.body||!rig.head||!skin||id===37||id===8&&skin===8||id===11&&skin===9||rig.skin800)return rig;
  const look=A.looks(id).find(l=>l.i===skin),L=tiers[look?.tier]||0;if(!L)return rig;
  const spec=recipe[id]?.[skin];if(!spec)return rig;
  // Replace the old loose decorative accessories, not a Xunk's face or
  // its original anatomical parts. For example Brasa Noite Elétrica no
  // longer has its previous colored floating cubes beside the body.
  if(L>=5&&rig.secret)rig.secret.visible=false;
  if(skin===8&&[0,3,6].includes(id))for(const n of rig.head.children){if(n.isMesh&&Math.abs(n.position.x)<.02&&n.position.y>.90&&Math.abs(n.position.z-.38)<.04&&Math.abs(n.scale.y-.79)<.05)n.visible=false;}
  reshape(rig,spec,L,id);
  const motions=outfit(rig,spec,L,id,!!matchStyle);
  if(matchStyle||rig.a.parent?.isGroup)batchStatic(rig,id+'/'+skin+'/'+L+'/'+Number(evolved));
  rig.skin800={id,skin,tier:look.tier,name:look.name,theme:spec.family};
  rig.skinMotion800=(t,p)=>{for(const fn of motions)fn(Number.isFinite(t)?t:0,p);};
  rig.skinMotion800(0,null);return rig;
 }
 return {apply,recipe,families,tiers};
})();
