'use strict';
// AIRA Talk 02 – Pulso da Fronteira. Shared authoritative mechanics; no DOM.
if(!A.pulsoHero){
 const ids=[29,30,31,32,33];
 A.pulsoHero=id=>ids.includes(id);
 const data=[
  {id:29,name:'Nimbo',rarity:3,role:'Algoz',hp:4400,speed:6.75,damage:720,delay:.64,range:12.5,count:2,attack:'Rajada Cruzada',superName:'Corredor de Vento',special:'Avança rapidamente e deixa uma corrente de vento por 4 s. Aliados na corrente recebem velocidade extra.',price:1900,color:'#70d9ff',coat:'#2474ac',superColor:'#8aefff',skin:'Tempestade',bio:'Piloto das nuvens, Nimbo costura o campo com jatos de vento e abre atalhos para a equipe.'},
  {id:30,name:'Tatuí',rarity:4,role:'Tanque',hp:7100,speed:5.25,damage:1360,delay:.71,range:3.9,count:1,attack:'Pancada de Casco',superName:'Rolamento Roxo',special:'Enrola-se em uma bola e rola até 8 m. Ao cabecear um rival, causa dano, empurra até 6 m, acompanha o alvo para lutar de perto e ergue uma barreira atrás dele por 4 s se houver espaço livre. Se não acertar, a barreira nasce à frente de Tatuí.',price:3500,color:'#a782ef',coat:'#674ca5',superColor:'#d2a5ff',skin:'Obsidiana',bio:'A carapaça de Tatuí é seu orgulho. Ele desafia rivais de perto e protege a equipe com seu escudo.'},
  {id:31,name:'Lúmina',rarity:5,role:'Suporte',hp:4600,speed:5.9,damage:980,delay:.69,range:13,count:1,attack:'Faísca Guiada',superName:'Farol Vivo',special:'Instala um farol destrutível com 2100 PV por 5 s. Cura aliados próximos e ilumina rivais visíveis, nunca através de muros.',price:4500,color:'#ffdd8a',coat:'#8762b8',superColor:'#ffe38d',skin:'Nebulosa',bio:'Lúmina leva a luz da floresta para as arenas. Sua lanterna ajuda companheiros e afasta rivais.'}
 ];
 data.push({id:32,name:'Coral',rarity:3,role:'Suporte',hp:4900,speed:5.95,damage:590,delay:.77,range:11,count:3,attack:'Leque de Maré',superName:'Onda Viva',special:'Restaura 1700 PV de aliados e de Coral num raio de 8 metros.',price:1900,color:'#ff8176',coat:'#188e9e',superColor:'#63ffdb',skin:'Abissal',bio:'Guardiã dos recifes de Âmbar. Sua voz acalma as marés.'},
 {id:33,name:'Prisma',rarity:4,role:'Tiro Preciso',hp:4450,speed:6.35,damage:1140,delay:.64,range:14,count:1,attack:'Facho Polar',superName:'Refração',special:'Libera 14 raios de 900 de dano em círculo, atravessando até 10 metros.',price:2600,color:'#a685ff',coat:'#292970',superColor:'#99ecff',skin:'Aurora',bio:'Um cristal do Jardim de Vidro que aprendeu a dobrar a luz.'});
 A.heroes.push(...data);
 A.basicInfo[32]='Três gotas em leque. Cada uma causa 590 de dano.';
 A.basicInfo[33]='Feixe preciso de 1140 de dano a longa distância.';
 A.basicInfo[29]='Dois jatos de 720 em sequência. Acertar ambos marca o rival por 5 s. O próximo ataque que atinge o marcado rebate vento em outro rival próximo.';
 A.basicInfo[30]='Golpe em arco de 1360 a curta distância. A cada 3 ataques acertados, recebe uma placa que absorve até 35% do dano por 3,5 s.';
 A.basicInfo[31]='Faísca de 980 de dano. Cura até 360 PV do primeiro aliado ferido atravessado, sem gastar a faísca.';
 const skinData={
 32:[['Original','#ff8176'],['Abissal','#4076ee'],['Manga','#ffb43a'],['Lagoa','#17e4a2']],
 33:[['Original','#a685ff'],['Aurora','#6dffe8'],['Rubí','#fa425e'],['Solar','#ffd943'],['Geodo Lunar','#b28bff'],['Diamante Real','#b0ebf9']],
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
 A.looks=id=>!A.pulsoHero(id)?oldLooks(id):skinData[id].map(([name,color],i)=>({id,i,key:(i?'pulso'+i:'base')+':'+id,name,color,tier:['Original','Rara','Épica','Mítica','Épica','Lendária'][i],price:[0,350,750,1500,750,2900][i],currency:'coins'}));
 A.looksAll=A.heroes.flatMap(h=>A.looks(h.id));
 const prevSpawn=A.spawn;
 A.spawn=(s,p)=>{prevSpawn(s,p);Object.assign(p,{pulsoDash:null,tatuiRollUntil:0,tatuiRollDistance:0,pulsoArmHits:0,pulsoPlate:0,pulsoPlateUntil:0,pulsoMark:null,pulsoMarkUntil:0,pulsoJetHits:null,pulsoGangeUntil:0});};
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
       if(id===30){p.tatuiRollUntil=0;p.tatuiRollDistance=0;}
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
     const ticket={},range=h.range+(mod?.reach||0),damage=scaled(s,p,h.damage*(mod?.damage||1));let landed=false;
     impact(s,p,color,range,{dcPhase:1,angle,time:.42});
     for(const v of [...A.targets(s,p),...(s.boxes||[])])if(rival(s,p,v)&&A.dist(v,p)<=range+(v.vault?1:0)&&arc(p,v,angle)&&A.attackClear(s,p,v)){
       const hit=actualHit(s,p,v,damage,ticket);if(hit&&!v.vault&&!v.box&&!v.pulsoFarol)landed=true;
     }
     if(s.mode===9&&A.dist(p,s.target)<=range&&arc(p,s.target,angle)&&A.attackClear(s,p,s.target))A.droneHit(s,p);
     if(landed&&p.hero===30){
       p.pulsoArmHits=(p.pulsoArmHits||0)+1;
       if(p.pulsoArmHits>=3){p.pulsoArmHits=0;p.pulsoPlate=950;p.pulsoPlateUntil=s.t+3.5;impact(s,p,'#dfbbff',1.55);}
     }
     return;
   }
   shot('pulsoSpark',h.damage,21,h.range*(gange?1.2:1),.25,{pulsoHeal:gange?500:360,pulsoHealed:false,ticket:{}});
 };
 A.pulsoMitigate=(s,p,k,damage)=>{
   if(k&&p.hero===37&&p.collectorEssence?.hero===30){const st=p.collectorEssence.state;if(st.pulsoPlateUntil>s.t&&st.pulsoPlate>0){const take=Math.min(damage*.35*.45,st.pulsoPlate*.45);st.pulsoPlate-=take/.45;damage-=take;}}
   if(k&&p.hero===30&&p.pulsoPlateUntil>s.t&&p.pulsoPlate>0){const take=Math.min(damage*.35,p.pulsoPlate);p.pulsoPlate-=take;damage-=take;if(p.evolved){const m=p.trait701??={};m.stored=Math.min(810,(m.stored||0)+take)}if(p.pulsoPlate<=0)p.pulsoPlateUntil=0;}
   return damage;
 };
 A.tatuiKnockback710=(s,v,angle,reach=6)=>{
   const dx=Math.cos(angle),dz=Math.sin(angle),radius=.48;
   for(let remaining=reach;remaining>1e-6;){
     const step=Math.min(.12,remaining),nx=A.clamp(v.x+dx*step,-s.W+radius,s.W-radius),nz=A.clamp(v.z+dz*step,-s.H+radius,s.H-radius);
     if(Math.hypot(nx-v.x,nz-v.z)<step*.98||A.solid(s,nx,nz,radius))break;
     v.x=nx;v.z=nz;remaining-=step;
   }
 };
 // Follow the actual displaced rival in small collision-tested increments.
 // The original charge reach stays unchanged; this is the post-impact follow-up.
 A.tatuiFollow920=(s,p,v,angle)=>{
   const radius=.48,dx=Math.cos(angle),dz=Math.sin(angle);
   const goal={x:A.clamp(v.x-dx*1.3,-s.W+radius,s.W-radius),z:A.clamp(v.z-dz*1.3,-s.H+radius,s.H-radius)};
   const length=A.dist(p,goal);if(length<=.07||!Number.isFinite(length))return;
   const steps=Math.ceil(length/.10),sx=(goal.x-p.x)/steps,sz=(goal.z-p.z)/steps;
   for(let i=0;i<steps;i++){
     const nx=p.x+sx,nz=p.z+sz;
     if(A.solid(s,nx,nz,radius)||Math.hypot(nx-v.x,nz-v.z)<1.15)break;
     p.x=nx;p.z=nz;
   }
 };
 // Reserve the whole rectangle before inserting the solid barrier. No player
 // or ball is forcibly relocated by a barrier spawned on top of them.
 A.tatuiBarrier920=(s,p,target,angle,boost,color)=>{
   const dx=Math.cos(angle),dz=Math.sin(angle),across=Math.abs(dx)>=Math.abs(dz),wide=boost?5.4:3.6,life=boost?6:4;
   const w=across?.46:wide,h=across?wide:.46,anchor=target||p;
   const overlaps=(x,z,b,pad=0)=>Math.abs(x-b.x)<w*.5+b.w*.5+pad&&Math.abs(z-b.z)<h*.5+b.h*.5+pad;
   const occupants=[...(s.players||[]).filter(v=>!v.dead&&!v.bench&&!v.bag),...(s.mode===2&&s.ball.owner<0?[s.ball]:[])];
   const free=(x,z)=>Math.abs(x)+w*.5<s.W-.025&&Math.abs(z)+h*.5<s.H-.025&&
     ![...A.wallList(s),...(s.doors||[])].some(b=>overlaps(x,z,b,.035))&&
     !occupants.some(v=>Math.abs(x-v.x)<w*.5+.49&&Math.abs(z-v.z)<h*.5+.49);
   const offsets=target?[1.20,1.42,1.65,1.90]:[1.50,1.72,1.95,2.20];
   for(const d of offsets){
     const x=anchor.x+dx*d,z=anchor.z+dz*d;
     if(!free(x,z)||!A.clear(s,anchor,{x,z},.12))continue;
     const wall={id:++s.seq,owner:p.id,team:p.team,pulsoBarrier:true,color,w,h,life,duration:life,snHits:boost?7:5,x,z};
     s.doors.push(wall);impact(s,wall,color,1.5);return wall;
   }
   // Geometry, sideline or another actor blocks this placement; no teleport.
   return null;
 };
 A.pulsoDashTick=(s,p,dt)=>{
   const q=p.pulsoDash;if(!q)return false;
   if(p.dead||p.bag||p.stun||p.deaths!==q.death){p.pulsoDash=null;if(q.kind===30)p.tatuiRollUntil=0;return false;}
   const dist=Math.min(q.remaining,q.speed*dt),dx=Math.cos(q.angle),dz=Math.sin(q.angle);
   const steps=Math.max(1,Math.ceil(dist/.18));let stop=false,hitTarget=null;
   p.walk=true;p.angle=q.angle;p.vx=dx*q.speed;p.vz=dz*q.speed;
   for(let i=0;i<steps;i++){
     const before={x:p.x,z:p.z},step=dist/steps;
     if(q.kind===30){
       const nx=A.clamp(p.x+dx*step,-s.W+.48,s.W-.48),nz=A.clamp(p.z+dz*step,-s.H+.48,s.H-.48);
       if(Math.hypot(nx-p.x,nz-p.z)<step*.98||A.solid(s,nx,nz,.48)){stop=true;break;}
       p.x=nx;p.z=nz;p.tatuiRollDistance=(p.tatuiRollDistance||0)+step;
     }else A.move(s,p,dx*step,dz*step);
     if(A.dist(p,before)<step*.6){stop=true;break;}
     if(q.kind===30){
       const v=s.players.filter(v=>rival(s,p,v)&&A.dist(v,p)<1.18&&arc(p,v,q.angle,0)&&A.clear(s,p,v,.05)).sort((a,b)=>A.dist(a,p)-A.dist(b,p)||a.id-b.id)[0];
       if(v){A.hit(s,v,p,q.boost?2000:1600);if(!v.dead){A.tatuiKnockback710(s,v,q.angle,6);A.tatuiFollow920(s,p,v,q.angle);hitTarget=v;}impact(s,v,'#dab6ff',1.2);stop=true;break;}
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
     A.tatuiBarrier920(s,p,hitTarget,q.angle,q.boost,q.color);
     p.tatuiRollUntil=s.t+.15;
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
   const key=String(owner.collectorEcho?A.attackSourceKey(owner):owner.shvActor?'clone:'+owner.shvCloneId:owner.id),marks=v.pulsoMark??={},mark=marks[key];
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
   const ally=s.players.find(v=>v.id!==owner.id&&v.team===owner.team&&alive(v)&&!v.poison&&v.hp<v.max&&A.shotAtHeight(s,b,v)&&A.dist(b,v)<b.r+.55);
   if(ally&&heal(ally,b.pulsoHeal,owner)){b.pulsoHealed=true;impact(s,ally,'#a4ffc7',.9);}
 };
 A.pulsoFarolHit=(s,q,p,damage,ticket)=>{
   if(!p||p.team===q.team||q.life<=0||q.dead||!(damage>0))return;
   const d=Math.min(q.hp,damage*(1+.035*(p.level-1))*(1+.1*(p.cubes||0)));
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

// SHV — irmão de VHS. Projéteis e cópias reais, sem recursão.
A.shvId=34;
A.trioLivre702=Object.freeze([11,8,7]);
A.maintenanceHeroes=Object.freeze([]);
A.isMaintenanceHero=id=>A.maintenanceHeroes.includes(id);
// IDs are never reused: TOL remains only as a historical record/rig.
A.retiredHeroes=Object.freeze([35]);
A.isRetiredHero=id=>A.retiredHeroes.includes(id);
A.secretHeroId=36;
A.isSecretHero=id=>id===A.secretHeroId;
A.ownsSecretHero=p=>!!p?.items?.includes('hero:'+A.secretHeroId);
A.rosterHeroes=p=>A.heroes.filter(h=>!A.isRetiredHero(h.id)&&(!A.isSecretHero(h.id)||A.ownsSecretHero(p)));
A.canUseHero=(p,id)=>A.playableHero(id)&&(!A.isSecretHero(id)||A.ownsSecretHero(p));
A.canJoinHero=(m,id=m?.hero)=>A.playableHero(id)&&(!A.isSecretHero(id)||m?.secretEntitlement===true);
A.botHero=id=>A.playableHero(id)&&!A.isSecretHero(id);
A.grantFelix=p=>{if(!Array.isArray(p?.items)||A.ownsSecretHero(p))return false;p.items.push('hero:'+A.secretHeroId);return true;};
A.isSecretItem=key=>{
 const [kind,raw]=String(key).split(':'),id=Number(raw);
 return A.isSecretHero(id)&&(['hero','gear','gange'].includes(kind)||A.looks(id).some(l=>l.key===key));
};
A.isRetiredItem=key=>{
 const [kind,raw]=String(key).split(':'),id=Number(raw);
 return A.isRetiredHero(id)&&(['hero','gear','gange'].includes(kind)||A.looks(id).some(l=>l.key===key));
};
A.playableHero=id=>Number.isInteger(id)&&!!A.heroes[id]&&!A.isMaintenanceHero(id)&&!A.isRetiredHero(id);
for(const id of A.maintenanceHeroes)A.heroes[id].maintenance=true;
A.heroes.push({id:34,name:'SHV',rarity:4,role:'Controle',hp:4800,speed:5.85,damage:820,delay:.86,range:7,count:1,attack:'Sinal Cruzado',superName:'Espelho de Frequência',special:'Cria duas cópias do último Xunk atingido, cada uma com 1 PV, que lutam ao seu lado por 8 segundos. É preciso acertar um Xunk primeiro. Não copia Fantom (posse corporal).',price:3500,color:'#55e9f7',coat:'#24365b',superColor:'#d9fca1',skin:'Vaporwave',bio:'O irmão de VHS sintoniza as frequências dos adversários, copiando sua silhueta e lançando foguetes de sinal.'});
A.basicInfo[34]='Dispara um sinal frontal de 820 de dano até 7 m, que deixa o Xunk atingido lento por 1,7 s. Ao acertar, lança dois foguetes laterais teleguiados, cada um com 410 de dano e alcance total de 7 m, sem repetir seu efeito.';
A.superInfo[34]=A.heroes[34].special;A.titles[34]='Sinal Espelhado';A.collections[34]=[];A.wakes[34]=['Frequência Máxima','As duas cópias permanecem por 11 segundos; cada uma continua com 1 PV.'];
A.gear56[34]=['Reinício','Recupera 600 PV e reforça o próximo sinal.',a=>a.heal(a.p,600)];A.basicGear65[34]=['Sinal 15% mais forte.',{damage:1.15}];
const shvOldLooks=A.looks;
A.looks=id=>id!==34?shvOldLooks(id):[
 ['Original','#55e9f7',0,'Original'],['Vaporwave','#ff72de',350,'Rara'],['Estação Polar','#aeefff',750,'Épica'],['Corsário de Ondas','#f3c04b',1500,'Mítica'],['Arcade Neon','#8eff53',2200,'Lendária'],['Imperador do Sinal','#ff7b3b',2900,'Lendária']
].map(([name,color,price,tier],i)=>({id,i,key:(i?'shv'+i:'base')+':34',name,color,price,tier,currency:'coins'}));
A.looksAll=A.heroes.flatMap(h=>A.looks(h.id));
const shvSpawn=A.spawn;A.spawn=(s,p)=>{shvSpawn(s,p);p.shvLast=null;};
const shvClean=(s,p,v)=>v&&!v.dead&&!v.bag&&!v.flight&&!v.bench&&v.team!==p.team&&!(v.shield>0)&&!(v.spawnShield>0)&&!v.dash&&!(v.snGhostUntil>s.t)&&!(v.snFlightUntil>s.t);
// A local 1-PV clone cannot take control of another player's body.
A.shvCopyOK=id=>A.playableHero(id)&&id!==A.fantomId;
const shvColor=p=>A.looks(34)[p.hero===34?p.skin:0]?.color||'#55e9f7';
const shvScaled=(s,p,n)=>n*(p.boss?1.5:A.survival(s.mode)?.56:1);
A.shvCast=(s,p,power,u={},boost=false)=>{
 const color=shvColor(p);
 if(!power){
   const h=A.heroes[34],speed=21;
   s.shots.push({id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:Math.cos(p.angle)*speed,vz:Math.sin(p.angle)*speed,r:.27,damage:shvScaled(s,p,h.damage),life:h.range/speed,color,shvMain:true,ticket:{}});
   return true;
 }
 if(!A.shvCopyOK(p.shvLast?.hero))return false;
 const last=p.shvLast,hero=last.hero,skin=A.looks(hero).some(l=>l.i===last.skin)?last.skin:0;
 s.clones=s.clones.filter(c=>!c.shvClone||c.owner!==p.id);
 for(const side of [-1,1]){
   const q={x:p.x,z:p.z,id:++s.seq,owner:p.id,team:p.team,shvClone:true,copyHero:hero,copySkin:skin,hero,skin,form:last.form||0,fix:hero===26||hero===A.meyId?1:3,reload:0,shotIndex:0,deaths:0,hp:1,max:1,dead:0,shield:0,flight:0,bag:0,life:boost?11:8,cd:.25,side,angle:p.angle,color};
   A.move(s,q,-Math.sin(p.angle)*side*1.55,Math.cos(p.angle)*side*1.55);A.land(s,q);s.clones.push(q);
 }
 return true;
};
A.shvOnHit=(s,p,v,b,before,damageBefore)=>{
 if(!b.shvMain||v.box||v.vault||v.shvClone||v.pulsoFarol||!s.players.includes(v)||(v.hp>=before&&p.damage<=damageBefore))return;
 if(!v.dead)v.slow=Math.max(v.slow||0,b.shvRocketBoost?2.2:1.7);
 if(A.shvCopyOK(v.hero))p.shvLast={hero:v.hero,skin:v.skin||0,form:v.form||0};
 // Each successful main signal produces exactly two delayed secondary rockets.
 // Spawn at the shooter's shoulders, not inside the victim, and account for 7 m travel.
 const a=Math.atan2(v.z-p.z,v.x-p.x),speed=19,color=shvColor(p);
 for(const side of [-1,1]){
   const angle=a+side*.25,x=A.clamp(p.x-Math.sin(a)*side*.8,-s.W+.3,s.W-.3),z=A.clamp(p.z+Math.cos(a)*side*.8,-s.H+.3,s.H-.3);
   (s.shvPending??=[]).push({id:++s.seq,owner:p.id,x,z,vx:Math.cos(angle)*speed,vz:Math.sin(angle)*speed,r:.29,life:7/speed,damage:shvScaled(s,p,410*(b.shvRocketBoost||1)),shvRocket:true,...A.shvSourceFields(b),target:v.id,targetDeath:v.deaths,aiVolley:b.aiVolley??('shv:'+b.id),color,ticket:null});
 }
};
A.shvSteer=(s,b,dt)=>{
 const owner=s.players[b.owner];if(!owner)return;
 let v=s.players.find(v=>v.id===b.target&&v.deaths===b.targetDeath&&shvClean(s,owner,v));
 if(!v){v=s.players.filter(v=>shvClean(s,owner,v)&&A.dist(b,v)<=Math.hypot(b.vx,b.vz)*b.life+.5&&A.clear(s,b,v,.1)).sort((a,c)=>A.dist(b,a)-A.dist(b,c))[0];if(v){b.target=v.id;b.targetDeath=v.deaths;}}
 if(!v)return;
 const speed=Math.hypot(b.vx,b.vz),old=Math.atan2(b.vz,b.vx),dest=Math.atan2(v.z-b.z,v.x-b.x),delta=Math.atan2(Math.sin(dest-old),Math.cos(dest-old)),a=old+A.clamp(delta,-13*dt,13*dt);
 b.vx=Math.cos(a)*speed;b.vz=Math.sin(a)*speed;
};
A.shvCloneHit=(s,q,p,damage,ticket)=>{
 if(q.life<=0||q.dead||!p||p.team===q.team||!(damage>0))return;
 q.hp=0;q.dead=1;q.life=0;p.damage+=1;A.credit(s,p,ticket);A.fx(s,q,'#aaffef',1.25);
};
// Copies are independent actors with the original Xunk's state, but share the
// real owner's combat credit. All emitted objects name a valid real player in
// their owner field, and carry the clone identity separately for return paths.
const shvCreditFields=new Set(['damage','healing','kills','streak','combo','chain','bounty','stolen']);
A.shvActor=(s,q)=>{
 const owner=s.players.find(p=>p.id===q.owner);if(!owner)return null;
 return new Proxy(q,{
  get(t,k){if(k==='id')return owner.id;if(k==='shvActor')return true;if(k==='shvCloneId')return q.id;if(k==='hero')return q.copyHero;if(k==='skin')return q.copySkin;if(k==='bot')return true;if(k==='level'||k==='talent'||k==='effect')return owner[k];if(k==='ult')return t.ult??7;if(k==='energy'||k==='charge')return t[k]??0;if(k==='gange'||k==='armed')return false;if(shvCreditFields.has(k))return owner[k];return t[k];},
  set(t,k,v){if(shvCreditFields.has(k))owner[k]=v;else if(k!=='id')t[k]=v;return true}
 });
};
A.shvSourceFields=o=>o?.shvCloneId==null?{}:{shvCloneId:o.shvCloneId,shvCopyHero:o.shvCopyHero??o.hero,shvCopySkin:o.shvCopySkin??o.skin,shvOriginX:o.shvOriginX??o.x,shvOriginZ:o.shvOriginZ??o.z};
A.attackSourceKey=o=>o?.shvCloneId!=null?'c'+o.shvCloneId:String(o?.owner??o?.id);
A.attackActor=(s,b,live=false)=>{
 const owner=s.players.find(p=>p.id===b.owner);if(!owner)return null;if(b.shvCloneId==null)return owner;
 const q=s.clones.find(v=>v.shvClone&&v.id===b.shvCloneId&&v.life>0&&v.hp>0&&!v.dead);
 if(q)return A.shvActor(s,q);
 if(live||!A.playableHero(b.shvCopyHero))return null;
 // A projectile already launched may finish in flight; returning weapons and
 // deployed structures require a live clone instead.
 return A.shvActor(s,{id:b.shvCloneId,owner:b.owner,team:owner.team,copyHero:b.shvCopyHero,copySkin:b.shvCopySkin||0,x:b.shvOriginX??b.x,z:b.shvOriginZ??b.z,hp:1,max:1,dead:0,deaths:0,form:0,bot:true});
};
A.shvTagBasic=(s,p,firstShot,firstDrop)=>{
 const src=A.shvSourceFields(p),created=[...s.shots.slice(firstShot),...s.drops.slice(firstDrop)];
 const until=s.t+Math.max(.5,...created.map(b=>(b.life||0)+(b.pulsoDelay||0)))+.65;
 for(const b of created)if(b.owner===p.id)Object.assign(b,src,{aiVolley:'clone:'+p.shvCloneId+':'+p.shotIndex,aiVolleyUntil:until});
};
A.shvCloneTick=(s,q,dt)=>{
 const master=s.players[q.owner];if(!master||master.dead||q.hp<=0||(q.life-=dt)<=0)return false;
 const p=A.shvActor(s,q);if(!p)return false;
 const range=A.form(p).range,target=s.players.filter(v=>shvClean(s,p,v)&&(A.clear(s,p,v,.14)||[6,20,21,24,25,A.tolId,A.margotId,A.fumId].includes(p.hero))).sort((a,b)=>A.dist(a,p)-A.dist(b,p))[0];
 let dest={x:master.x-Math.sin(master.angle)*q.side*1.9,z:master.z+Math.cos(master.angle)*q.side*1.9};
 if(target&&A.dist(target,p)>Math.max(1.2,range*.60)&&A.dist(master,p)<10){const a=Math.atan2(target.z-p.z,target.x-p.x);dest={x:target.x-Math.cos(a)*Math.max(1.1,range*.52),z:target.z-Math.sin(a)*Math.max(1.1,range*.52)};}
 const d=A.dist(p,dest);if(d>.55)A.move(s,p,(dest.x-p.x)/d*Math.min(d,dt*4.3),(dest.z-p.z)/d*Math.min(d,dt*4.3));
 p.cd=Math.max(0,p.cd-dt);
 if(p.hero===A.meyId){p.fix=Math.min(p.fix,1);}
 if(p.hero===26){p.fix=s.shots.some(b=>b.orbit&&b.shvCloneId===q.id)?0:1;p.reload=0;}
 else if(p.fix<3){p.reload+=dt/A.fixTime(p);if(p.reload>=1-1e-9){p.fix++;p.reload=p.fix<3?Math.max(0,p.reload-1):0;}}
 if(!target||p.cd>0)return true;
 p.angle=Math.atan2(target.z-p.z,target.x-p.x);
 // KITAA's marked-target second press is part of the basic attack, not a Super.
 if(p.hero===22&&p.remoteTarget!=null){const marked=s.players.find(v=>v.id===p.remoteTarget&&!v.dead&&v.deaths===p.remoteDeath);if(marked){p.remoteTarget=null;A.hit(s,marked,p,A.ownerControls?.kitaa?.remote??1500);A.fx(s,marked,A.looks(22)[p.skin]?.color||A.heroes[22].color,3);p.cd=A.heroes[22].delay;return true;}p.remoteTarget=null;}
 if(p.fix>0&&A.dist(target,p)<=range+.05)A.fireBasic(s,p,{a:p.angle,distance:A.dist(p,target),fire:true});
 return true;
};

// TOL — an actual school-glue squeeze bottle; the normal glob lands and
// dries into a temporary adhesive puddle. No portals or airborne victim state.
A.tolId=35;
A.heroes.push({id:35,name:'TOL',rarity:4,role:'Controle',hp:4650,speed:5.65,damage:1060,delay:1.06,range:12,count:1,attack:'Cola Escolar',superName:'Lago de Cola',special:'Lança uma grande poça adesiva a até 12 m, causando 1500 de dano no impacto e deixando os adversários lentos por 6 segundos enquanto estiverem nela.',price:2500,color:'#fff5df',coat:'#2676d6',superColor:'#ffcb73',skin:'Cola Neon',bio:'Um frasquinho de cola escolar que adora grudar tudo o que encontra pelo caminho.'});
A.basicInfo[35]='Lança uma gota de cola: 1060 de dano no impacto em raio de 1,2 m. Deixa uma poça por 3 s que desacelera rivais enquanto pisam nela.';
A.superInfo[35]=A.heroes[35].special;A.titles[35]='Grudou!';A.collections[35]=[];A.wakes[35]=['Cola Industrial','O Lago de Cola fica 30% maior, causa 20% mais dano no impacto e dura 8 s.'];
const tolOldLooks=A.looks;
A.looks=id=>id!==35?tolOldLooks(id):[['Original','#fff5df',0,'Original'],['Cola Neon','#9dff68',350,'Rara'],['Mel Cósmico','#ffa83f',750,'Épica'],['Professor TOL','#61c6ff',850,'Épica'],['Cola espacial','#b989ff',1500,'Mítica'],['Mestre das Artes','#f476a6',2000,'Lendária']].map(([name,color,price,tier],i)=>({id,i,key:(i?'tol'+i:'base')+':35',name,color,price,tier,currency:'coins'}));
A.heroes[35].retired=true;
A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
A.tolCast=(s,p,power,u={},boost=false,mod=null)=>{
 const h=A.heroes[35],color=A.looks(35)[p.hero===35?p.skin:0]?.color||h.color;
 if(power&&p.shvActor)return false;
 const q=A.landing({...p,hero:35},{a:p.angle,distance:Number.isFinite(u.distance)?u.distance:h.range},s);
 A.land(s,q);
 const radius=power?3.1*(boost?1.3:1):1.2,damage=(power?1500*(boost?1.2:1):h.damage)*(A.survival(s.mode)?.56:1);
 s.drops.push({...q,fromX:p.x,fromZ:p.z,id:++s.seq,owner:p.id,life:power?.67:.55,duration:power?.67:.55,r:radius,damage,color,tolGlue:true,power,glueLife:power?(boost?8:6):3,glueRadius:power?radius:1.7*(mod?.glueSize||1),ticket:{},...A.shvSourceFields(p)});return true;
};
A.tolImpact=(s,p,d)=>{
 if(!p)return false;
 if(s.mode===9&&A.dist(d,s.target)<d.r)A.droneHit(s,p);
 for(const v of [...A.targets(s,p),...(s.boxes||[])])if(v.team!==p.team&&!v.dead&&A.dist(d,v)<=d.r+(v.vault?1.2:0)&&A.attackClear(s,d,v,.14,p.team))A.hit(s,v,p,d.damage,d.ticket);
 for(const q of s.clones)if(!q.shvClone&&!q.pulsoFarol&&!q.meyClone&&q.life>0&&s.players[q.owner]?.team!==p.team&&A.dist(d,q)<=d.r&&A.attackClear(s,d,q,.14,p.team)){if(q.cannon||q.terminal||q.genteNode){q.hp-=d.damage;if(q.hp<=0)q.life=0;}else q.life=0;}
 if(d.shvCloneId==null||A.attackActor(s,d,true)){
  const fields=s.storms.filter(b=>b.tolGlue&&A.attackSourceKey(b)===A.attackSourceKey(d));if(fields.length>=6)s.storms=s.storms.filter(b=>b!==fields[0]);
  s.storms.push({id:++s.seq,x:d.x,z:d.z,owner:d.owner,team:p.team,tolGlue:true,life:d.glueLife,duration:d.glueLife,r:d.glueRadius,color:d.color,power:d.power,...A.shvSourceFields(d)});
 }
 A.fx(s,d,d.color,d.r);return false;
};
A.tolGlueTick=(s,b,dt)=>{
 const p=A.attackActor(s,b,b.shvCloneId!=null);if(!p)return false;b.life-=dt;if(b.life<=0)return false;
 for(const v of s.players)if(v.team!==b.team&&!v.dead&&!v.bench&&!v.bag&&!v.flight&&!v.sinalFlight&&A.lift(s,v)<.55&&!v.shield&&!v.spawnShield&&A.dist(b,v)<=b.r&&A.clear(s,b,v))v.slow=Math.max(v.slow||0,.25);
 return true;
};

// Secret Xunk 36 — awarded exclusively by the event. The public roster and
// all generic reward pools deliberately exclude this stable ID.
A.heroes.push({id:36,name:'Félix',rarity:5,role:'Controle',hp:4800,speed:6.0,damage:980,delay:.76,range:13,count:1,attack:'Cometa Astral',superName:'Constelação Viva',special:'Projeta uma constelação a até 10 m. Após 0,7 s, pulsa três vezes a cada 0,8 s, causando 620 de dano por pulso e desacelerando os rivais atingidos. O pulso final causa 900.',price:0,origin:'secret-event',secret:true,color:'#78e8ff',coat:'#372d88',superColor:'#ffd77a',skin:'Eclipse',bio:'Um viajante cósmico que guarda as estrelas perdidas de AIRA. Sua luz conecta constelações e abre caminhos desconhecidos.'});
A.basicInfo[36]='Dispara um cometa de 980 de dano. Ao acertar um rival, deixa uma estrela no local; ela explode após 0,55 s por 420 de dano em um raio de 1,6 m. É possível fugir da explosão.';
A.superInfo[36]=A.heroes[36].special;A.titles[36]='Além das Estrelas';A.collections[36]=[];A.wakes[36]=['Universo Infinito','A Constelação ganha 35% de raio, um pulso adicional e o último impacto causa 1050 de dano.'];
const felixOldLooks=A.looks;
A.looks=id=>id!==36?felixOldLooks(id):[['Original','#78e8ff',0,'Original'],['Eclipse','#e8bafb',450,'Rara'],['Guardião Solar','#ffd575',850,'Épica'],['Nebulosa Real','#9ff9dd',1600,'Mítica'],['Astronauta de Cristal','#d1eaff',2400,'Lendária']].map(([name,color,price,tier],i)=>({id,i,key:(i?'felix'+i:'base')+':36',name,color,price,tier,currency:'coins'}));
A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
A.findLook=(key,p)=>A.looksAll.find(l=>l.key===key)||(A.ownsSecretHero(p)&&A.isSecretItem(key)?A.looks(36).find(l=>l.key===key):undefined);
A.felixCast=(s,p,power,u={},boost=false)=>{
 const h=A.heroes[36],color=A.looks(36)[p.hero===36?p.skin:0]?.color||h.color,scale=A.survival(s.mode)?.56:1;
 if(power){
   if(p.shvActor)return false;
   const reach=A.clamp(Number.isFinite(u.distance)?u.distance:8,0,10),q={x:A.clamp(p.x+Math.cos(p.angle)*reach,-s.W+.7,s.W-.7),z:A.clamp(p.z+Math.sin(p.angle)*reach,-s.H+.7,s.H-.7)};
   A.land(s,q);s.storms.push({...q,id:++s.seq,owner:p.id,team:p.team,felixField:true,color,life:boost?3.25:2.45,duration:boost?3.25:2.45,r:3.2*(boost?1.35:1),next:.7,left:boost?4:3,damage:620*scale,finalDamage:(boost?1050:900)*scale});return true;
 }
 const speed=19;s.shots.push({id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:Math.cos(p.angle)*speed,vz:Math.sin(p.angle)*speed,r:.29,life:h.range/speed,damage:h.damage*scale,felixComet:true,color,echoDamage:420*scale,echoRadius:1.6,ticket:{},...A.shvSourceFields(p)});return true;
};
A.felixOnHit=(s,p,v,b,before,score)=>{
 if(!b.felixComet||v.box||v.vault||v.shvClone||v.pulsoFarol||(v.hp>=before&&p.damage<=score))return;
 s.drops.push({id:++s.seq,owner:p.id,x:v.x,z:v.z,fromX:v.x,fromZ:v.z,r:b.echoRadius,damage:b.echoDamage,life:.55,duration:.55,felixEcho:true,...(p.evolved?{lock701:v.id,life701:v.deaths}:{}),color:b.color,ticket:{},...A.shvSourceFields(b)});
};
A.felixEchoImpact=(s,p,b)=>{
 if(!p)return false;if(p.evolved)A.evoEcho701(s,p,b)
 for(const v of [...A.targets(s,p),...(s.boxes||[])])if(v.team!==p.team&&!v.dead&&A.dist(v,b)<=b.r+(v.vault?1:0)&&A.clear(s,b,v)){const hp=v.hp;A.hit(s,v,p,b.damage,b.ticket);if(p.evolved&&v.hp<hp)A.evoEchoHeal701(s,p,b)}
 if(s.mode===9&&A.dist(s.target,b)<=b.r)A.droneHit(s,p);
 A.fx(s,b,b.color,b.r);return false;
};
A.felixFieldTick=(s,b,dt)=>{
 const p=A.attackActor(s,b);if(!p)return false;
 b.life-=dt;b.next-=dt;
 while(b.next<=1e-8&&b.left>0){b.next+=.8;b.left--;const damage=b.left===0?b.finalDamage:b.damage,ticket={};
   for(const v of [...A.targets(s,p),...(s.boxes||[])])if(v.team!==b.team&&!v.dead&&A.dist(v,b)<=b.r+(v.vault?1:0)&&A.clear(s,b,v)){const hp=v.hp;A.hit(s,v,p,damage,ticket);if(v.hp<hp&&!v.box&&!v.vault)v.slow=Math.max(v.slow||0,.8);}
   A.fx(s,b,b.left?b.color:'#ffdc79',b.r);
 }
 return b.left>0&&b.life>0;
};

// Coletor 37: genuine basic powers routed through the existing shared cast
// dispatcher. Borrowed effects originate from the real player, keep their
// own state and have a separate source identity for connected structures.
A.collectorId=37;
A.heroes.push({id:37,name:'Coletor',rarity:6,role:'Controle',hp:5300,speed:5.85,damage:820,delay:.88,range:12,count:1,attack:'Essência Roubada',superName:'Núcleo de Fusão',special:'Lança uma explosão de 1350 de dano em um raio de 3,8 m a até 10 m. Se possui essência, dispara também um ataque do Xunk coletado e fortalece as cópias por 5 s.',price:7000,currency:'coins',color:'#adff9a',coat:'#332e6a',superColor:'#f6ce69',skin:'Relicário',bio:'Um colecionador de essências perdidas. Elimine um Xunk rival para fundir a habilidade básica dele com o seu disparo.'});
A.basicInfo[37]='Disparo de 820 de dano. Ao eliminar de fato um Xunk inimigo, absorve seu ataque básico real: o próximo ataque combina os dois poderes, com a essência causando 45% do dano original. Guarda apenas a última essência até morrer. Não coleta outro Coletor, clones, caixas ou chefes. A essência de Fantom permite atravessar paredes (máximo de 4 s consecutivos no interior, senão morre) e possuir um rival ao tocá-lo e pressionar o ataque; a expulsão custa 15% dos PV máximos e concede escudo de 2 s.';
A.superInfo[37]=A.heroes[37].special;A.titles[37]='Mestre das Essências';A.collections[37]=[];A.wakes[37]=['Fusão Ascendente','A explosão causa 1700 de dano num raio de 5 m e a essência fica com 80% de dano durante 7 s (Super normal: 65% por 5 s).'];
const collectorLooks=A.looks;
A.looks=id=>id!==37?collectorLooks(id):[['Original','#adff9a',0,'Original'],['Relicário','#efca8b',100,'Comum'],['Sentinela Abissal','#65dfff',250,'Rara'],['Arquivista Supremo','#f4afff',600,'Épica']].map(([name,color,price,tier],i)=>({id,i,key:(i?'collector'+i:'base')+':37',name,color,price,tier,currency:'coins'}));
A.looksAll=A.rosterHeroes().flatMap(h=>A.looks(h.id));
const collectorPrevSpawn=A.spawn;
A.spawn=(s,p)=>{collectorPrevSpawn(s,p);if(p.hero===37){p.collectorEssence=null;p.collectorBoostUntil=0;p.collectorBoostScale=.45;p.collectorGeneration=(p.collectorGeneration||0)+1;}};
const collectorCopyOK=id=>A.playableHero(id)&&id!==37;
A.collectorCapture=(s,v,k)=>{
 if(!k||!s.players.includes(v)||v.boss||v.horde||v.bench||v.box||v.vault||v.shvClone||v.pulsoFarol)return false;
 const p=s.players.find(q=>q.id===k.id);
 if(!p||p.hero!==37||p.dead||k.shvActor||v.id===p.id||v.team===p.team||!collectorCopyOK(v.hero))return false;
 const wasFantom=p.collectorEssence?.hero===A.fantomId;
 const generation=(p.collectorGeneration||0)+1;p.collectorGeneration=generation;
 p.collectorEssence={hero:v.hero,skin:v.skin||0,form:v.form||0,generation,state:{fix:3,shotIndex:0,cd:0,remoteTarget:null,pulsoJetHits:null,pulsoMark:null}};
 if(wasFantom&&v.hero!==A.fantomId)A.land(s,p);
 A.fx(s,p,A.heroes[v.hero].color,2.2);return true;
};
// Only credit counters flow back into the actual killer, not borrowed
// cooldowns, forms, ammo, movements or meta state.
const collectorCredit=new Set(['damage','healing','kills','streak','combo','chain','bounty','stolen','charge']);
const collectorRead=new Set(['id','team','x','z','angle','hp','max','dead','deaths','level','talent','effect','cubes','ultra','boss','horde','storyDamage','name','bot']);
A.collectorActor=(s,p,info,scale,live=false)=>{
 if(!p||!collectorCopyOK(info.hero)||(live&&(p.dead||p.collectorEssence?.generation!==info.generation)))return null;
 const current=p.collectorEssence?.generation===info.generation?p.collectorEssence:null;
 const state=current?.state||{fix:3,shotIndex:0,cd:0};
 return new Proxy(state,{
  get(t,k){
   if(k==='collectorEcho')return true;if(k==='collectorHero')return info.hero;if(k==='collectorSkin')return info.skin||0;if(k==='collectorForm')return info.form||0;if(k==='collectorGen')return info.generation;if(k==='collectorScale')return scale;
   if(k==='hero')return info.hero;if(k==='skin')return info.skin||0;if(k==='form')return info.form||0;if(k==='shvActor')return false;
   if(k==='gearReady65'||k==='gange'||k==='armed')return 0;
   if(collectorRead.has(k)||collectorCredit.has(k))return p[k];
   return t[k];
  },
  set(t,k,v){if(collectorCredit.has(k))p[k]=v;else if(k==='hp')p.hp=v;else if(!collectorRead.has(k))t[k]=v;return true;}
 });
};
A.collectorFields=o=>o?.collectorGen==null?{}:{collectorHero:o.collectorHero,collectorSkin:o.collectorSkin||0,collectorForm:o.collectorForm||0,collectorGen:o.collectorGen,collectorScale:o.collectorScale||.45,collectorDeath:o.collectorDeath??o.deaths};
const oldCollectorFields=A.shvSourceFields,oldCollectorKey=A.attackSourceKey,oldCollectorActor=A.attackActor;
A.shvSourceFields=o=>({...oldCollectorFields(o),...A.collectorFields(o)});
A.attackSourceKey=o=>o?.collectorGen!=null?'essence:'+String(o.owner??o.id)+':'+o.collectorGen:oldCollectorKey(o);
A.attackActor=(s,b,live=false)=>{
 if(b.collectorGen==null)return oldCollectorActor(s,b,live);
 const p=s.players.find(v=>v.id===b.owner);
 if(!p||p.hero!==37||(live&&(p.dead||p.deaths!==b.collectorDeath)))return null;
 return A.collectorActor(s,p,{hero:b.collectorHero,skin:b.collectorSkin,form:b.collectorForm,generation:b.collectorGen},b.collectorScale,live);
};
A.collectorBorrow=(s,p,u,scale)=>{
 const info=p.collectorEssence;if(!info||!collectorCopyOK(info.hero)||p.shvActor||p.collectorEcho)return false;
 // Fantom contact is handled on the real Coletor basic-attack path. A Super
 // continues to produce its native explosion without remotely possessing.
 
 const actor=A.collectorActor(s,p,info,scale,true);if(!actor)return false;
 const state=info.state;
 // Keep FIX-dependent mechanics (DC/Valdete) and marked follow-up KITAA.
 if(!Number.isFinite(state.fix)||state.fix<=0)state.fix=3;
 if(info.hero===22&&state.remoteTarget!=null){const v=s.players.find(q=>q.id===state.remoteTarget&&!q.dead&&q.deaths===state.remoteDeath&&q.team!==p.team);state.remoteTarget=null;
   if(v){A.hit(s,v,actor,A.ownerControls?.kitaa?.remote??1500,{});A.fx(s,v,A.heroes[22].color,2);return true;}}
 const seq=s.seq;
 const ready={...u,a:p.angle,distance:Number.isFinite(u.distance)?u.distance:A.form(actor).range,fantomContact705:false};
 A.fireBasic(s,actor,ready);
 const fields={collectorHero:info.hero,collectorSkin:info.skin,collectorForm:info.form,collectorGen:info.generation,collectorScale:scale,collectorDeath:p.deaths};
 for(const list of [s.shots,s.drops,s.storms,s.clones])for(const b of list)if(b.owner===p.id&&b.id>seq&&!b.collectorGen)Object.assign(b,fields);
 return true;
};
A.collectorCast=(s,p,power,u={},boost=false)=>{
 const h=A.heroes[37],color=A.looks(37)[p.hero===37?p.skin:0]?.color||h.color,modeScale=A.survival(s.mode)?.56:1;
 if(power){
  if(p.shvActor)return false;
  const distance=A.clamp(Number.isFinite(u.distance)?u.distance:8,0,10);
  const q={x:A.clamp(p.x+Math.cos(p.angle)*distance,-s.W+.6,s.W-.6),z:A.clamp(p.z+Math.sin(p.angle)*distance,-s.H+.6,s.H-.6)};
  A.land(s,q);s.drops.push({...q,fromX:p.x,fromZ:p.z,id:++s.seq,owner:p.id,life:.42,duration:.42,r:boost?5:3.8,damage:(boost?1700:1350)*modeScale,color:h.superColor,collectorBurst:true,ticket:{}});
  if(p.hero===37&&p.collectorEssence){p.collectorBoostUntil=s.t+(boost?7:5);p.collectorBoostScale=boost?.8:.65;A.collectorBorrow(s,p,u,p.collectorBoostScale);}
  return true;
 }
 const speed=20;s.shots.push({id:++s.seq,owner:p.id,x:p.x,z:p.z,vx:Math.cos(p.angle)*speed,vz:Math.sin(p.angle)*speed,r:.31,life:h.range/speed,damage:h.damage*modeScale,collectorBolt:true,color,ticket:{},...A.shvSourceFields(p)});
 return true;
};
A.collectorBurstImpact=(s,p,d)=>{
 if(!p)return false;
 for(const v of [...A.targets(s,p),...(s.boxes||[])])if(v.team!==p.team&&!v.dead&&A.dist(d,v)<=d.r+(v.vault?1.2:0)&&A.attackClear(s,d,v,.14,p.team))A.hit(s,v,p,d.damage,d.ticket);
 if(s.mode===9&&A.dist(s.target,d)<d.r)A.droneHit(s,p);
 A.fx(s,d,d.color,d.r);Object.assign(s.fx.at(-1),{dcPhase:3,time:.7});return false;
};

// Accessory audit: each accepted basic consumes its own, documented modifier;
// the button itself never applies extraneous damage/healing. Existing genuinely
// basic modifiers stay intact. New Xunks get bespoke modifiers, not "Impulso".
const themedGear={
 27:['Costura Longa','A agulha percorre 25% a mais antes de retornar, com 35% mais largura.',{needle:1.25,size:1.35}],
 28:['Batida Larga','As próximas três notas ficam 55% maiores e causam 10% mais dano.',{size:1.55,damage:1.1}],
 29:['Bocais Gêmeos','Os dois jatos ficam 45% mais largos e têm 15% mais alcance.',{size:1.45,range:1.15}],
 30:['Casco de Impacto','Próxima pancada alcança 1,1 m a mais e causa 15% mais dano.',{reach:1.1,damage:1.15}],
 31:['Facho Curativo','Faísca cura 50% a mais e alcança 20% mais longe.',{sparkHeal:1.5,range:1.2}],
 32:['Maré Cheia','As três gotas ficam 35% maiores e viajam 25% mais longe.',{size:1.35,range:1.25}],
 33:['Prisma Polido','O facho viaja 40% mais rápido e 25% mais longe.',{speed:1.4,range:1.25}],
 34:['Sinal Teleguiado','Os dois foguetes seguintes causam 25% mais dano e a lentidão do sinal dura 2,2 s.',{shvRocket:1.25}],
 35:['Cola Extra','A próxima poça fica 35% maior e o impacto causa 15% mais dano.',{glueSize:1.35,damage:1.15}],
 36:['Cauda de Luz','A estrela deixada pelo próximo cometa fica 35% maior e causa 20% mais dano.',{felixEcho:1.2,felixRadius:1.35}],
 37:['Fragmento Raro','O próximo disparo próprio fica 35% maior e causa 20% mais dano. A essência continua separada.',{size:1.35,damage:1.2}]
};
for(const [idString,[name,text,mod]] of Object.entries(themedGear)){const id=Number(idString);A.gear56[id]=[name,text,()=>{}];A.basicGear65[id]=[text,mod];}
for(const h of A.heroes){
 const id=h.id,[text]=A.basicGear65[id];
 A.gear56[id]=[A.gear56[id][0],'Próximo ataque básico em até 8 s • '+text,()=>{}];
}
A.useGear56=(s,p)=>{if(p.hasGear)A.fx(s,p,A.heroes[p.hero].color,1.65);};
A.wakes[22]=['Canhão Reforçado','Canhão tem 25% mais PV, 20% mais alcance e ataca 15% mais rápido.'];
// Align UI descriptions with the existing actual boosted Super values.
A.wakes[4]=['Dobra espacial','Portal de 6 m de raio e explosão final de 1.500 de dano.'];
A.wakes[14]=['Maré Alta','Bolha maior, alcance de 12 m e aprisionamento por 2,1 s.'];
A.wakes[22]=['Canhão Reforçado','Canhão tem 25% mais PV, 20% mais alcance e intervalo entre ataques 15% menor.'];
