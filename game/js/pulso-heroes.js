'use strict';
// AIRA Talk 02 – Pulso da Fronteira. Shared authoritative mechanics; no DOM.
if(!A.pulsoHero){
 const ids=[29,30,31,32,33];
 A.pulsoHero=id=>ids.includes(id);
 const data=[
  {id:29,name:'Nimbo',rarity:3,role:'Algoz',hp:4400,speed:6.75,damage:720,delay:.64,range:12.5,count:2,attack:'Rajada Cruzada',superName:'Corredor de Vento',special:'Avança rapidamente e deixa uma corrente de vento por 4 s. Aliados na corrente recebem velocidade extra.',price:1900,color:'#70d9ff',coat:'#2474ac',superColor:'#8aefff',skin:'Tempestade',bio:'Piloto das nuvens, Nimbo costura o campo com jatos de vento e abre atalhos para a equipe.'},
  {id:30,name:'Tatuí',rarity:4,role:'Tanque',hp:7100,speed:5.25,damage:1360,delay:.71,range:3.9,count:1,attack:'Pancada de Casco',superName:'Rolamento Roxo',special:'Rola até 8 m, empurra o primeiro rival e ergue uma barreira à frente por 4 s.',price:3500,color:'#a782ef',coat:'#674ca5',superColor:'#d2a5ff',skin:'Obsidiana',bio:'A carapaça de Tatuí é seu orgulho. Ele desafia rivais de perto e protege a equipe com seu escudo.'},
  {id:31,name:'Lúmina',rarity:5,role:'Suporte',hp:4600,speed:5.9,damage:980,delay:.69,range:13,count:1,attack:'Faísca Guiada',superName:'Farol Vivo',special:'Instala um farol destrutível com 2100 PV por 5 s. Cura aliados próximos e ilumina rivais visíveis, nunca através de muros.',price:4500,color:'#ffdd8a',coat:'#8762b8',superColor:'#ffe38d',skin:'Nebulosa',bio:'Lúmina leva a luz da floresta para as arenas. Sua lanterna ajuda companheiros e afasta rivais.'}
 ];
 data.push({id:32,name:'Coral',rarity:3,role:'Suporte',hp:4900,speed:5.95,damage:590,delay:.77,range:11,count:3,attack:'Leque de Maré',superName:'Onda Viva',special:'Restaura 1700 PV de aliados e de Coral num raio de 8 metros.',price:1900,color:'#ff8176',coat:'#188e9e',superColor:'#63ffdb',skin:'Abissal',bio:'Guardiã dos recifes de Âmbar. Sua voz acalma as marés.'},
 {id:33,name:'Prisma',rarity:4,role:'Detonador',hp:4450,speed:6.35,damage:1140,delay:.64,range:14,count:1,attack:'Facho Polar',superName:'Refração',special:'Libera 14 raios de 900 de dano em círculo, atravessando até 10 metros.',price:2600,color:'#a685ff',coat:'#292970',superColor:'#99ecff',skin:'Aurora',bio:'Um cristal do Jardim de Vidro que aprendeu a dobrar a luz.'});
 A.heroes.push(...data);
 A.basicInfo[32]='Três gotas em leque. Cada uma causa 590 de dano.';
 A.basicInfo[33]='Feixe preciso de 1140 de dano a longa distância.';
 A.basicInfo[29]='Dois jatos de 720 em sequência. Acertar ambos marca o rival por 5 s. O próximo ataque que atinge o marcado rebate vento em outro rival próximo.';
 A.basicInfo[30]='Golpe em arco de 1360 a curta distância. A cada 3 ataques acertados, recebe uma placa que absorve até 35% do dano por 3,5 s.';
 A.basicInfo[31]='Faísca de 980 de dano. Cura até 360 PV do primeiro aliado ferido atravessado, sem gastar a faísca.';
 const skinData={
 32:[['Original','#ff8176'],['Abissal','#4076ee'],['Manga','#ffb43a'],['Lagoa','#17e4a2']],
 33:[['Original','#a685ff'],['Aurora','#6dffe8'],['Rubí','#fa425e'],['Solar','#ffd943']],
 29:[['Original','#70d9ff'],['Tempestade','#8d8aff'],['Piloto Solar','#ff9f43'],['Capitão Celeste','#8bf5db']],
 30:[['Original','#a782ef'],['Obsidiana','#778395'],['Guardião de Jade','#6fe4a4'],['Magma','#ff7546']],
 31:[['Original','#ffdd8a'],['Nebulosa','#bbaaff'],['Jardim Real','#93e8ae'],['Eclipse','#ffc862']]
 };
 for(const [id,title,wake,description] of [
 [32,'Guardiã do Recife','Maré Alta','A onda alcança 11 metros e recupera 2300 PV.'],
 [33,'Mil Reflexos','Espectro','O Super libera 20 raios com alcance de 13 metros.'],
 [29,'Além das Nuvens','Céu em Movimento','Após o Super reforçado, jatos mais largos por 7 segundos.'],
 [30,'Casco Inabalável','Casco Reforçado','Barreira maior e mais duradoura, por 6 segundos.'],
 [31,'Luz da Fronteira','Luz da Equipe','Farol cura mais; faísca cura mais e vai mais longe por 7 segundos.']
 ]){
  A.superInfo[id]=A.heroes[id].special;A.titles[id]=title;A.collections[id]=[];A.wakes[id]=[wake,description];
  A.gear56[id]=['Impulso','Recupera 600 PV e reforça o próximo ataque.',a=>a.heal(a.p,600)];
  A.basicGear65[id]=['Dano 15% maior no próximo ataque.',{damage:1.15}];
 }
 const oldLooks=A.looks;
 A.looks=id=>!A.pulsoHero(id)?oldLooks(id):skinData[id].map(([name,color],i)=>({id,i,key:(i?'pulso'+i:'base')+':'+id,name,color,tier:['Original','Rara','Épica','Mítica'][i],price:[0,350,750,1500][i],currency:'coins'}));
 A.looksAll=A.heroes.flatMap(h=>A.looks(h.id));
 const prevSpawn=A.spawn;
 A.spawn=(s,p)=>{prevSpawn(s,p);Object.assign(p,{pulsoDash:null,pulsoArmHits:0,pulsoPlate:0,pulsoPlateUntil:0,pulsoMark:null,pulsoMarkUntil:0,pulsoJetHits:null,pulsoGangeUntil:0});};
 const scaled=(s,p,damage)=>damage*(p.boss?1.5:A.survival(s.mode)?.56:1);
 const alive=v=>!v.dead&&!v.bag&&!v.flight&&!v.bench&&!(v.snFlightUntil>0)&&!(v.snGhostUntil>0);
 const rival=(s,p,v)=>alive(v)&&v.team!==p.team&&!(v.shield>0)&&!(v.spawnShield>0)&&!v.dash&&!A.brothers(v,p);
 const char=(s,p,id)=>A.looks(id)[p.hero===id?p.skin:0]?.color||A.heroes[id].color;
 const point=(s,p,angle,len)=>({x:A.clamp(p.x+Math.cos(angle)*len,-s.W+.6,s.W-.6),z:A.clamp(p.z+Math.sin(angle)*len,-s.H+.6,s.H-.6)});
 const heal=(p,n,source)=>{if(!alive(p)||p.hp>=p.max||p.poison)return false;const before=p.hp;A.heal(p,n,source);return p.hp>before;};
 const arc=(p,v,angle,min=.47)=>Math.cos(Math.atan2(v.z-p.z,v.x-p.x)-angle)>=min;
 const impact=(s,p,color,n,extra={})=>{A.fx(s,p,color,n);Object.assign(s.fx.at(-1),extra)};
 const actualHit=(s,p,v,damage,ticket)=>{const hp=v.hp,score=p.damage;A.hit(s,v,p,damage,ticket);return v.hp<hp||p.damage>score;};
 const segDistance=(v,a,b)=>{const dx=b.x-a.x,dz=b.z-a.z,f=A.clamp(((v.x-a.x)*dx+(v.z-a.z)*dz)/(dx*dx+dz*dz||1),0,1);return Math.hypot(v.x-a.x-dx*f,v.z-a.z-dz*f)};
 A.pulsoCast=(s,p,id,power,u={},boost=false,mod=null)=>{
   const h=A.heroes[id],angle=Number.isFinite(p.angle)?p.angle:0,color=char(s,p,id),gange=p.pulsoGangeUntil>s.t;
   const shot=(key,damage,speed,range,r,extra={})=>s.shots.push({id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:Math.cos(angle)*speed,vz:Math.sin(angle)*speed,r,life:range/speed,damage:scaled(s,p,damage),color,[key]:true,...extra});
   if(id===32||id===33){
    const coral=id===32
    if(power&&coral){
     let r=boost?11:8
     for(const ally of s.players)if(ally.team===p.team&&alive(ally)&&A.dist(p,ally)<=r){heal(ally,boost?2300:1700,p);A.fx(s,ally,'#5dfcc7',1.6)}
     A.fx(s,p,'#5dfcc7',r);return
    }
    const count=power?(boost?20:14):h.count,vel=power?19:coral?18:25,ticket={}
    for(let i=0;i<count;i++){
     const a=angle+(power?i*2*Math.PI/count:coral?(i-1)*.22:0)
     shot('refraction',power?900:h.damage*(mod?.damage||1),vel,power?(boost?13:10):h.range,power?.32:.27,{vx:Math.cos(a)*vel,vz:Math.sin(a)*vel,ticket,color:power?['#92f8ff','#fd84ee','#ffdc6b'][i%3]:color})
    }return
   }
   if(power){
     if(boost&&p.hero===id)p.pulsoGangeUntil=s.t+7;
     if(id===29||id===30){
       const len=A.clamp(Number.isFinite(u.distance)?u.distance:id===29?9:8,2,id===29?9:8);
       p.pulsoDash={kind:id,angle,len,remaining:len,speed:id===29?24:19,color,boost,fromX:p.x,fromZ:p.z,points:[{x:p.x,z:p.z}],death:p.deaths};
       return;
     }
     const q=point(s,p,angle,A.clamp(Number.isFinite(u.distance)?u.distance:5,1.4,9));
     // Move the lantern out of invalid positions and prevent deploying through walls.
     let place=q;
     if(!A.clear(s,p,q,.15))for(let d=A.dist(p,q)-.4;d>=0;d-=.4){const n=point(s,p,angle,d);if(A.clear(s,p,n,.15)&&!A.solid(s,n.x,n.z,.5)){place=n;break;}}
     A.land(s,place);
     if(A.solid(s,place.x,place.z,.48)||!A.clear(s,p,place,.12))place={x:p.x,z:p.z};
     s.clones=s.clones.filter(v=>!v.pulsoFarol||v.owner!==p.id);
     s.clones.push({...place,id:++s.seq,owner:p.id,team:p.team,pulsoFarol:true,hp:2100,max:2100,dead:0,shield:0,spawnShield:0,dash:0,cd:0,hidden:false,life:5,duration:5,r:4.8,color,boost,next:0});
     impact(s,place,color,2,{dcPhase:3,time:.7});return;
   }
   if(id===29){
     const cast=++s.seq,ticket={},width=gange?.43:.23,speed=21,range=h.range;
     shot('pulsoJet',h.damage,speed,range,width,{pulsoCast:cast,pulsoPart:0,pulsoDelay:0,ticket});
     shot('pulsoJet',h.damage,speed,range,width,{pulsoCast:cast,pulsoPart:1,pulsoDelay:.135,ticket});
     return;
   }
   if(id===30){
     const ticket={},range=h.range,damage=scaled(s,p,h.damage*(mod?.damage||1));let landed=false;
     impact(s,p,color,range,{dcPhase:1,angle,time:.42});
     for(const v of [...A.targets(s,p),...(s.boxes||[])])if(rival(s,p,v)&&A.dist(v,p)<=range+(v.vault?1:0)&&arc(p,v,angle)&&A.clear(s,p,v)){
       const hit=actualHit(s,p,v,damage,ticket);if(hit&&!v.vault&&!v.box&&!v.pulsoFarol)landed=true;
     }
     if(s.mode===9&&A.dist(p,s.target)<=range&&arc(p,s.target,angle)&&A.clear(s,p,s.target))A.droneHit(s,p);
     if(landed&&p.hero===30){
       p.pulsoArmHits=(p.pulsoArmHits||0)+1;
       if(p.pulsoArmHits>=3){p.pulsoArmHits=0;p.pulsoPlate=950;p.pulsoPlateUntil=s.t+3.5;impact(s,p,'#dfbbff',1.55);}
     }
     return;
   }
   shot('pulsoSpark',h.damage,21,h.range*(gange?1.2:1),.25,{pulsoHeal:gange?500:360,pulsoHealed:false,ticket:{}});
 };
 A.pulsoMitigate=(s,p,k,damage)=>{
   if(k&&p.hero===30&&p.pulsoPlateUntil>s.t&&p.pulsoPlate>0){const take=Math.min(damage*.35,p.pulsoPlate);p.pulsoPlate-=take;damage-=take;if(p.pulsoPlate<=0)p.pulsoPlateUntil=0;}
   return damage;
 };
 A.pulsoDashTick=(s,p,dt)=>{
   const q=p.pulsoDash;if(!q)return false;
   if(p.dead||p.bag||p.stun||p.deaths!==q.death){p.pulsoDash=null;return false;}
   const dist=Math.min(q.remaining,q.speed*dt),dx=Math.cos(q.angle),dz=Math.sin(q.angle);
   const steps=Math.max(1,Math.ceil(dist/.18));let stop=false;
   p.walk=true;p.angle=q.angle;p.vx=dx*q.speed;p.vz=dz*q.speed;
   for(let i=0;i<steps;i++){
     const before={x:p.x,z:p.z};A.move(s,p,dx*dist/steps,dz*dist/steps);
     if(A.dist(p,before)<dist/steps*.6){stop=true;break;}
     if(q.kind===30){
       const v=s.players.filter(v=>rival(s,p,v)&&A.dist(v,p)<1.18&&arc(p,v,q.angle,0)&&A.clear(s,p,v,.05)).sort((a,b)=>A.dist(a,p)-A.dist(b,p))[0];
       if(v){A.push(s,v,q.angle,2.5);impact(s,v,'#dab6ff',1.2);stop=true;break;}
     }
   }
   q.remaining=Math.max(0,q.remaining-dist);
   if(A.dist(p,q.points.at(-1))>.45)q.points.push({x:p.x,z:p.z});
   if(!stop&&q.remaining>1e-6)return true;
   if(A.dist(p,q.points.at(-1))>.04)q.points.push({x:p.x,z:p.z});
   if(q.kind===29){
     s.storms=s.storms.filter(v=>!v.pulsoCorridor||v.owner!==p.id);
     s.storms.push({id:++s.seq,owner:p.id,pulsoCorridor:true,team:p.team,x:(q.fromX+p.x)/2,z:(q.fromZ+p.z)/2,points:q.points,r:1.15,color:q.color,life:4,duration:4});
     impact(s,p,q.color,1.25);
   }else{
     const across=Math.abs(dx)>=Math.abs(dz),wide=q.boost?5.4:3.6,life=q.boost?6:4;
     const a=point(s,p,q.angle,1.5),wall={id:++s.seq,owner:p.id,team:p.team,pulsoBarrier:true,color:q.color,w:across?.46:wide,h:across?wide:.46,life,duration:life,snHits:q.boost?7:5};
     wall.x=A.clamp(a.x,-s.W+wall.w*.5,s.W-wall.w*.5);wall.z=A.clamp(a.z,-s.H+wall.h*.5,s.H-wall.h*.5);
     s.doors.push(wall);
     for(const v of [...s.players,...(s.mode===2?[s.ball]:[])])if(!v.dead&&A.solid(s,v.x,v.z,.48))A.land(s,v);
     impact(s,wall,q.color,1.5);
   }
   p.pulsoDash=null;p.vx=p.vz=0;p.walk=false;
   return true;
 };
 A.pulsoCorridorTick=(s,b,dt)=>{
   b.life-=dt;if(b.life<=1e-7)return false;
   for(const v of s.players)if(alive(v)&&v.team===b.team){
     const near=b.points.length===1?A.dist(v,b.points[0]):Math.min(...b.points.slice(1).map((p,i)=>segDistance(v,b.points[i],p)));
     if(near<=b.r)v.haste=Math.max(v.haste||0,.22);
   }
   return true;
 };
 A.pulsoJetHit=(s,b,owner,v)=>{
   if(!rival(s,owner,v))return;
   const landed=actualHit(s,owner,v,b.damage,b.ticket);
   if(!landed||v.box||v.vault||v.pulsoFarol)return;
   const key=String(owner.id),marks=v.pulsoMark??={},mark=marks[key];
   if(mark&&mark.until>s.t&&mark.cast!==b.pulsoCast){
     delete marks[key];v.pulsoMarkUntil=Math.max(0,...Object.values(marks).map(m=>m.until));
     const linked=s.players.filter(e=>e!==v&&rival(s,owner,e)&&A.dist(e,v)<=4.6&&A.clear(s,v,e,.08)).sort((a,c)=>A.dist(a,v)-A.dist(c,v))[0];
     if(linked){A.hit(s,linked,owner,scaled(s,owner,420),null);impact(s,linked,b.color,.7,{superLink:true,fromX:v.x,fromZ:v.z,time:.38});}
     else impact(s,v,b.color,1);
   }
   if(v.dead)return;
   const hits=v.pulsoJetHits??={},hitKey=key+':'+b.pulsoCast,entry=hits[hitKey]??={bits:0,until:s.t+1.6};
   entry.bits|=1<<b.pulsoPart;
   if(entry.bits===3){marks[key]={until:s.t+5,cast:b.pulsoCast};v.pulsoMarkUntil=Math.max(v.pulsoMarkUntil||0,s.t+5);delete hits[hitKey];impact(s,v,'#8aefff',1.15,{dcPhase:3,time:.45});}
 };
 A.pulsoSparkHeal=(s,b,owner)=>{
   if(b.pulsoHealed)return;
   const ally=s.players.find(v=>v!==owner&&v.team===owner.team&&alive(v)&&!v.poison&&v.hp<v.max&&A.shotAtHeight(s,b,v)&&A.dist(b,v)<b.r+.55);
   if(ally&&heal(ally,b.pulsoHeal,owner)){b.pulsoHealed=true;impact(s,ally,'#a4ffc7',.9);}
 };
 A.pulsoFarolHit=(s,q,p,damage,ticket)=>{
   if(!p||p.team===q.team||q.life<=0||q.dead||!(damage>0))return;
   const d=Math.min(q.hp,damage*(1+.035*(p.level-1))*(p.ultra?1.32:1)*(1+.1*(p.cubes||0)));
   q.hp-=d;p.damage+=d;A.credit(s,p,ticket);
   impact(s,q,q.color,.8);
   if(q.hp<=0){q.hp=0;q.dead=1;q.life=0;impact(s,q,'#ffe4a6',2,{dcPhase:3,time:.42});}
 };
 A.pulsoFarolTick=(s,b,dt)=>{
   if(b.hp<=0||b.dead||b.life<=0)return false;
   const source=s.players.find(p=>p.id===b.owner);if(!source)return false;
   const step=Math.min(b.life,dt);b.life-=step;b.next-=step;
   for(const v of s.players)if(v.team===b.team&&alive(v)&&A.dist(v,b)<=b.r&&A.clear(s,b,v,.08))heal(v,(b.boost?360:250)*step,source);
   if(b.next<=0){b.next+=.65;impact(s,b,b.color,b.r,{dcPhase:3,time:.55});}
   return b.life>1e-7;
 };
 A.pulsoFarolVision=s=>{
   const lamps=s.clones.filter(b=>b.pulsoFarol&&b.hp>0&&b.life>0);
   if(!lamps.length)return;
   for(const q of lamps){
     if(q.hp<=0)continue;
     const observers=s.players.filter(v=>v.team===q.team&&alive(v)&&A.dist(v,q)<=q.r&&A.clear(s,q,v,.05));
     if(!observers.length)continue;
     for(const v of s.players)if(v.team!==q.team&&v.hidden&&alive(v)&&A.dist(v,q)<=q.r&&A.clear(s,q,v,.05)){
       v.bushWitnesses??=[];
       for(const a of observers)if(A.clear(s,a,v,.04)&&!v.bushWitnesses.includes(a.id))v.bushWitnesses.push(a.id);
     }
   }
 };
 A.pulsoPlayerTick=(s,p)=>{
   if(p.pulsoPlateUntil<=s.t){p.pulsoPlate=0;p.pulsoPlateUntil=0;}
   if(p.pulsoMark){for(const [k,m] of Object.entries(p.pulsoMark))if(m.until<=s.t)delete p.pulsoMark[k];p.pulsoMarkUntil=Math.max(0,...Object.values(p.pulsoMark).map(m=>m.until));if(!p.pulsoMarkUntil)p.pulsoMark=null;}
   if(p.pulsoJetHits){for(const [k,m] of Object.entries(p.pulsoJetHits))if(m.until<=s.t)delete p.pulsoJetHits[k];if(!Object.keys(p.pulsoJetHits).length)p.pulsoJetHits=null;}
 };
}
