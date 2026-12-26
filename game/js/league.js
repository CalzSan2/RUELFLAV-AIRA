'use strict'
A.divisions=['Bronze','Prata','Ouro','Diamante','Mítico','Lendário']
A.division=p=>Math.min(5,Math.floor(p.ladder/200))
A.titles=['Ás do céu','Engrenagem viva','Raiz forte','Chama eterna','Além do espaço','Sol do deserto','Traço perfeito','Mestre do veneno','Quatro forças','Inabalável','Asas livres','Raio vermelho','Contra o tempo','Alta voltagem','Intocável','Fora do ar','Fome sem fim']
A.train=(p,id)=>p.training[id]??={level:1,mastery:0,talent:0,gadget:0}
A.cost=l=>60+35*l
A.upgrade=(p,id)=>{
 const a=A.train(p,id),cost=A.cost(a.level)
 if(!p.items.includes('hero:'+id))throw Error('Desbloqueie o Xunk primeiro')
 if(a.level>=11)throw Error('Nível máximo')
 if(p.coins<cost)throw Error('Moedas insuficientes')
 p.coins-=cost;a.level++
}
A.heal=(p,n,source=p)=>{
 if(p.poison||p.dead)return
 const amount=Math.min(p.max-p.hp,n)
 p.hp+=amount;source.healing+=amount
}
A.mvp=s=>s.players.filter(p=>!p.bench).sort((a,b)=>A.value(b)-A.value(a))[0]
A.value=p=>p.damage+.8*p.healing+p.kills*900-120*p.deaths
A.award=(p,s,v)=>{
 const a=A.train(p,v.hero),won=s.winner===v.team,draw=s.winner===-1
 const mastery=(won?40:22)+Math.min(v.kills,8)*3
 const delta=s.ranked?(draw?0:won?32:-Math.min(18,p.ladder)):0
 p.ladder+=delta
 const title=a.mastery<300&&a.mastery+mastery>=300
 a.mastery+=mastery
 return {mastery,delta,title}
}
A.configure=(s,r={})=>{
 s.ranked=!!r.ranked;s.rapid=!s.ranked&&!!r.rapid;s.noSuper=!s.ranked&&!!r.noSuper
 s.power=!s.ranked&&!!r.power
 if(s.power)for(const v of s.players)v.charge=100
 if(s.ranked)for(const p of s.players){
   if(p.boss||p.horde)continue
   p.level=11;p.hp=p.max=Math.round(A.heroes[p.hero].hp*1.35)
 }
 return s
}
A.push=(s,p,a,len)=>{
 for(let i=0;i<Math.ceil(len/.18);i++)A.move(s,p,Math.cos(a)*.18,Math.sin(a)*.18)
}
A.extraSuper=(s,p,id=p.hero,boost=false)=>{
 const foes=s.players.filter(v=>p.team!==v.team&&!v.dead&&!v.flight&&!v.shield&&!v.bag)
 const near=(arr,q)=>arr.sort((a,b)=>A.dist(a,q)-A.dist(b,q))[0]
 switch(id){
 case 11:p.rushBoost=boost;p.rush=boost?7:5;p.rushHits={};break
 case 12:{
   const q=p.memory[0]
   if(q){p.x=q.x;p.z=q.z;A.land(s,p);A.heal(p,Math.max(0,q.hp-p.hp));p.fix=Math.max(p.fix,q.fix)}
   if(boost){p.fix=3;p.cd=0}
   p.shield=boost?2:.55;A.fx(s,p,'#fff385',2);break
 }
 case 13:
   s.storms.push({x:A.clamp(p.x+4*Math.cos(p.angle),-s.W+1,s.W-1),z:A.clamp(p.z+4*Math.sin(p.angle),-s.H+1,s.H-1),owner:p.id,r:boost?5:3.6,life:boost?6:4,next:0,id:++s.seq})
   break
 case 14:
   for(const v of foes)if(A.dist(p,v)<=(boost?7:5)){v.stun=boost?3:2.2;A.fx(s,v,'#66fafa')}
   break
 case 15:
   for(const i of (boost?[-1,0,1]:[-1,1])){
     const q={x:p.x,z:p.z,life:boost?9:8,cd:.12,side:i,owner:p.id,id:++s.seq}
     A.move(s,q,-1.6*i*Math.sin(p.angle),1.6*i*Math.cos(p.angle));A.land(s,q)
     s.clones.push(q)
   }
   break
 case 16:{
   const prey=near(foes.filter(v=>A.dist(p,v)<(boost?6.4:4.8)&&A.clear(s,p,v)&&Math.cos(Math.atan2(v.z-p.z,v.x-p.x)-p.angle)>.24),p)
   if(p.hero===16)p.dentBite={at:s.t,target:prey?.id??-1,x:prey?.x??p.x,z:prey?.z??p.z};
   if(prey){
     if(boost)A.heal(p,1400)
     prey.bag=1.2;prey.eatenBy=p.id;prey.vx=prey.vz=0
     if(s.ball.owner===prey.id)s.ball.owner=-1
   }
   break
 }
 }
}
A.actionPower=(s,p,u)=>{
 if(u.gear&&!p.gear){
   p.gear=16
   A.useGear56(s,p)
 }
 if(u.ultra&&p.charge>=100&&!p.ultra){
   p.charge=0;p.ultra=7;p.fix=3;p.cd=0
   A.fx(s,p,'#ff58db',3)
 }
}
A.tickExtra=(s,p,dt)=>{
 if(!p.ultra)p.charge=Math.min(100,p.charge+dt*2.6)
 if((p.hero===12||p.stolen===12)&&(!p.memory.length||s.t>=p.remember)){
   p.remember=s.t+.099
   p.memory.push({x:p.x,z:p.z,hp:p.hp,fix:p.fix,t:s.t})
   while(p.memory.length>1&&p.memory[1].t<=s.t-4)p.memory.shift()
 }
 if(p.bag>0){
   const k=s.players[p.eatenBy]
   p.x=k.x;p.z=k.z;p.bag=Math.max(0,p.bag-dt)
   if(k.dead||!p.bag){
     p.bag=0;A.push(s,p,k.angle,k.dead?1:4.2);A.land(s,p)
     if(!k.dead)A.hit(s,p,k,1650)
   }
   return
 }
 if(p.rush){
   for(const v of A.targets(s,p))if(!v.dead&&!v.bag&&p.team!==v.team&&A.dist(p,v)<1.93&&!(p.rushHits[v.id]>s.t)){
     A.hit(s,v,p,920);if(p.rushBoost&&!v.shield)A.push(s,v,p.angle,1.8);p.rushHits[v.id]=s.t+.68;A.fx(s,v,'#ff8227')
   }
 }
 p.hidden=false
 if(!p.flight)for(const q of s.bushes||A.maps[s.map].features||[]){
   if(Math.abs(q.x-p.x)>1.2||Math.abs(q.z-p.z)>1.2)continue
   const d=A.dist(p,q)
   if(d>1.19)continue
   switch(q.type){
   case 2:p.slow=Math.max(.16,p.slow);break
   case 3:p.hidden=true;break
   case 4:if(!p.padCD){
     p.padCD=1;p.haste=1
     A.push(s,p,p.walk?Math.atan2(p.vz,p.vx):p.angle,4);A.fx(s,p,'#ffdc49')
   }break
   case 5:if(!p.portalCD){
     const other=A.maps[s.map].features.find(o=>o.type===5&&o!==q)
     if(other){p.portalCD=1.5;p.x=other.x;p.z=other.z;A.fx(s,p,'#cc7aff',1.8)}
   }break
   case 6:if(!p.trapCD){p.trapCD=1.4;A.hit(s,p,null,660);A.fx(s,p,'#ff4361')}break
   }
 }
}
A.tickWorld=(s,dt)=>{
 s.storms=s.storms.filter(b=>{
   const p=s.players[b.owner]
   if(b.superKind)return A.tickReworkedField(s,b,p,dt);
   if(b.valPool){b.life-=dt;b.next=(b.next||0)-dt;const owner=s.players.find(p=>p.id===b.owner);if(owner&&b.next<=0&&b.life>0){b.next=.6;for(const v of s.players)if(!v.dead&&v.team!==owner.team&&A.dist(v,b)<=b.r&&!v.shield&&!v.spawnShield&&!v.dash&&!v.flight&&!v.bag){v.slow=Math.max(v.slow||0,.8);if(b.valPhase===1){const dist=A.dist(v,b);if(dist>.7)A.push(s,v,Math.atan2(b.z-v.z,b.x-v.x),Math.min(.55,dist-.7));}}}return b.life>0;}
   if(b.collapse){const step=Math.min(dt,b.life);b.life-=step;const targets=A.targets(s,p).filter(v=>!v.dead&&!v.bag&&!v.flight&&!v.shield&&v.team!==p.team&&A.dist(v,b)<=b.r&&A.clear(s,b,v));for(const v of targets){const d=A.dist(v,b);if(d>.65){const pull=Math.min(d-.65,step*4.5);A.move(s,v,(b.x-v.x)/d*pull,(b.z-v.z)/d*pull);}}if(b.life>1e-8)return true;for(const v of targets)A.hit(s,v,p,3200);A.fx(s,b,b.color,b.r);return false;}
   if(b.numeral===7){const step=Math.min(dt,b.life);b.life-=step;b.next-=step;while(b.next<=1e-8){b.next+=.25;for(const v of A.targets(s,p))if(!v.dead&&v.team!==p.team&&!A.brothers(v,p)&&A.dist(v,b)<=b.r){A.hit(s,v,p,b.trap?150:100);if(b.trap)v.slow=Math.max(v.slow||0,.45);}}return b.life>1e-8;}
   if(b.foster){
     const step=Math.min(dt,b.life);b.life-=step;
     if(b.boost&&!p.dead&&(!b.trail.length||A.dist(p,b.trail.at(-1))>.8))b.trail.push({x:p.x,z:p.z});
     for(const v of A.targets(s,p))if(!v.dead&&v.team!==p.team&&(A.dist(v,b)<=b.r||b.trail.some(q=>A.dist(q,v)<1.1)))A.hit(s,v,p,650*step);
     return b.life>1e-8;
   }
   if(b.astral){
     const step=Math.min(dt,b.life);b.life-=step;b.next-=step;
     const targets=()=>A.targets(s,p).filter(v=>!v.dead&&!v.bag&&!v.flight&&!v.shield&&!v.dash&&v.team!==p.team&&A.dist(v,b)<=b.r&&A.clear(s,b,v));
     for(const v of targets()){
       const d=A.dist(v,b);v.astralSlowUntil=s.t+.12;
       if(d>.65){const pull=Math.min(d-.65,step*3.8);A.move(s,v,(b.x-v.x)/d*pull,(b.z-v.z)/d*pull);}
     }
     while(b.next<=1e-8&&b.ticks<6){b.next+=.5;b.ticks++;for(const v of targets())A.hit(s,v,p,200);}
     if(b.life>1e-8)return true;
     for(const v of targets()){A.hit(s,v,p,b.boost?1500:1200);if(!v.dead)A.push(s,v,Math.atan2(v.z-b.z,v.x-b.x),2.5);}
     A.fx(s,b,A.astralColors[b.skin]||A.astralColors[0],b.r);return false;
   }
   if((b.next-=dt)<=0){
     b.next+=.5
     for(const v of A.targets(s,p))if(v.team!==p.team&&A.dist(v,b)<b.r)A.hit(s,v,p,430)
     if(s.mode===9&&A.dist(s.target,b)<b.r)A.droneHit(s,p)
     A.fx(s,b,'#7af6fd',b.r)
   }
   return (b.life-=dt)>1e-6
 })
 s.clones=s.clones.filter(q=>{
   const p=s.players[q.owner]
   if(q.terminal||q.genteNode)return true;
   if(q.cannon){if(q.life<=0||q.hp<=0)return false;const target=A.targets(s,p).filter(v=>!v.dead&&!v.bag&&!v.flight&&v.team!==p.team&&A.dist(q,v)<=(A.ownerControls?.kitaa?.range??7)).sort((a,b)=>A.dist(q,a)-A.dist(q,b))[0];q.cd=Math.max(0,q.cd-dt);if(target&&q.cd<=0){q.cd=A.ownerControls?.kitaa?.interval??1.5;s.drops.push({id:++s.seq,owner:p.id,x:target.x,z:target.z,fromX:q.x,fromZ:q.z,life:.65,duration:.65,r:1.45,damage:A.ownerControls?.kitaa?.damage??800,color:A.looks(22)[q.skin]?.color||'#bd65ff',cannon:true,skin:q.skin});}return true;}
   if(p.dead||(q.life-=dt)<=0)return false
   const target=A.targets(s,p).filter(v=>!v.dead&&!v.bag&&!v.flight&&v.team!==p.team&&A.clear(s,q,v)).sort((a,b)=>A.dist(q,a)-A.dist(q,b))[0]
   const dest=p.angle+(q.side===0?Math.PI:q.side*1.57)
   A.move(s,q,A.clamp(p.x+2*Math.cos(dest)-q.x,-dt*5,dt*5),A.clamp(p.z+2*Math.sin(dest)-q.z,-dt*5,dt*5))
   if((q.cd-=dt)<=0&&target&&A.dist(q,target)<13){
     q.cd=.86;const a=Math.atan2(target.z-q.z,target.x-q.x)
     s.shots.push({id:++s.seq,owner:p.id,x:q.x,z:q.z,vx:16*Math.cos(a),vz:16*Math.sin(a),life:.87,r:.19,damage:340,color:'#ff7be3'})
   }
   return true
 })
}


// Acessório nativo de cada Xunk. As mesmas regras rodam no cliente e no servidor.
A.gear56=[
 ['Turbina','Avança 2,8 m e recupera 1 FIX.',a=>{a.dash(2.8);a.fix(1)}],
 ['Rebite','Reduz dano por 2,8 s e limpa lentidão.',a=>{a.guard(2.8);a.p.slow=0}],
 ['Pólen','Cura 850 PV da equipe em 5 m.',a=>a.team(5,v=>a.heal(v,850))],
 ['Fagulha','Queima os rivais a até 4 m com 750 de dano imediato.',a=>a.foes(4,v=>a.hit(v,750))],
 ['Dobra','Recua 3,5 m com 0,5 s de escudo.',a=>{a.shield(.5);a.dash(-3.5)}],
 ['Clarão','Empurra os inimigos em 5 m e causa 350 de dano.',a=>a.foes(5,v=>{a.push(v,2);a.hit(v,350)})],
 ['Apontador','Repõe 2 FIX e libera o próximo disparo.',a=>{a.fix(2);a.p.cd=0}],
 ['Peçonha','Bloqueia a cura dos rivais em 5 m por 2 s.',a=>a.foes(5,v=>{v.poison=2;v.poisoner=a.p.id})],
 ['Ciclo','Água cura 950 PV, Terra protege por 2,5 s, Fogo causa 650 em 4 m e Ar avança 4 m.',a=>[()=>a.heal(a.p,950),()=>a.guard(2.5),()=>a.foes(4,v=>a.hit(v,650)),()=>a.dash(4)][a.p.form||0]()],
 ['Tranca','Afasta inimigos próximos 3 m e ganha proteção por 1,6 s.',a=>{a.foes(3,v=>a.push(v,3));a.guard(1.6)}],
 ['Plumagem','Limpa fogo, veneno e lentidão e acelera por 2 s.',a=>{a.clean(a.p);a.speed(2)}],
 ['Arranque','Corre mais rápido por 4 s e zera a recarga da esquiva.',a=>{a.speed(4);a.p.dodge=0}],
 ['Rebobinar','Encerra a espera do ataque, restaura 1 FIX e 600 PV.',a=>{a.p.cd=0;a.fix(1);a.heal(a.p,600)}],
 ['Curto','Atordoa rivais em 3,5 m por 0,55 s.',a=>a.foes(3.5,v=>a.stun(v,.55))],
 ['Espuma','Escudo de 0,8 s para os aliados em 4 m.',a=>a.team(4,v=>a.buff(v,'shield',.8))],
 ['Estática','Revela e desacelera rivais em 6 m por 1,5 s.',a=>a.foes(6,v=>{a.slow(v,1.5);v.revealUntil=a.s.t+2})],
 ['Mordida','Drena 450 PV de cada rival em 3 m.',a=>a.foes(3,v=>a.drain(v,450))],
 ['Três sabores','Recupera 450 PV, 1 FIX e ganha velocidade por 1,5 s.',a=>{a.heal(a.p,450);a.fix(1);a.speed(1.5)}],
 ['Instinto','Avança 2 m e causa 550 de dano aos rivais em 2,8 m.',a=>{a.dash(2);a.foes(2.8,v=>a.hit(v,550))}],
 ['Pavio','Afasta rivais em 4 m e restaura 1 FIX.',a=>{a.foes(4,v=>a.push(v,2.5));a.fix(1)}],
 ['Gravidade','Atrai rivais em 6 m até 2,2 m em sua direção.',a=>a.foes(6,v=>a.push(v,-2.2))],
 ['Sétimo selo','Desacelera rivais em 7 m por 1,7 s.',a=>a.foes(7,v=>a.slow(v,1.7))],
 ['Controle','Revela o rival mais próximo em 12 m e causa 480 de dano.',a=>a.near(12,v=>{v.revealUntil=a.s.t+4;a.hit(v,480)})],
 ['Caos','Abaixo de 50% da vida cura 1200 PV. Acima, ganha 2 FIX.',a=>a.p.hp<a.p.max/2?a.heal(a.p,1200):a.fix(2)],
 ['Recarga','Alimenta o circuito com 22% de ULTRAFIX.',a=>a.power(22)],
 ['Ressaca','Recua 2 m e empurra inimigos em 4 m antes de sair.',a=>{a.foes(4,v=>a.push(v,2));a.dash(-2)}],
 ['Satélite','Causa 400 de dano e lentidão por 1 s em 4,5 m.',a=>a.foes(4.5,v=>{a.slow(v,1);a.hit(v,400)})],
 ['Corte duplo','Duas lâminas atingem o rival mais próximo em 5 m por 410 cada.',a=>a.near(5,v=>{a.hit(v,410);a.hit(v,410)})],
 ['Vórtice','Puxa rivais em 4,5 m e desacelera por 1 s.',a=>a.foes(4.5,v=>{a.push(v,-1.7);a.slow(v,1)})],
 ['Passo real','Avança 3,2 m e ganha proteção por 1,2 s.',a=>{a.dash(3.2);a.guard(1.2)}],
 ['Firewall','Limpa efeitos negativos e dá 1 s de escudo.',a=>{a.clean(a.p);a.shield(1)}],
 ['Granito','Proteção de 3,5 s em troca de 1 s de lentidão.',a=>{a.guard(3.5);a.slow(a.p,1)}],
 ['Ímã','Atrai o rival mais próximo em 7 m por até 3 m e causa 300 de dano.',a=>a.near(7,v=>{a.push(v,-3);a.hit(v,300)})],
 ['Falha','Avança 4,3 m e libera a esquiva.',a=>{a.dash(4.3);a.p.dodge=0}],
 ['Rugido','Desacelera rivais em 5 m por 2 s e acelera por 1,5 s.',a=>{a.foes(5,v=>a.slow(v,2));a.speed(1.5)}],
 ['Corrosão','Aplica 300 de dano e bloqueia cura por 1,5 s em 4 m.',a=>a.foes(4,v=>{v.poison=1.5;v.poisoner=a.p.id;a.hit(v,300)})],
 ['Rebote','Empurra inimigos em 4 m e limpa efeitos dos aliados próximos.',a=>{a.foes(4,v=>a.push(v,2));a.team(4,a.clean)}],
 ['Bateria','Repõe 1 FIX e 12% de ULTRAFIX.',a=>{a.fix(1);a.power(12)}],
 ['Geada','Congela o rival mais próximo em 6 m por 0,7 s.',a=>a.near(6,v=>a.stun(v,.7))],
 ['Cortina','Recua 3 m e desacelera o perseguidor em 5 m por 1,8 s.',a=>{a.near(5,v=>a.slow(v,1.8));a.dash(-3)}],
 ['Lua nova','Limpa efeitos negativos e cura 880 PV.',a=>{a.clean(a.p);a.heal(a.p,880)}],
 ['Núcleo','Arma o próximo disparo e reduz dano por 1,8 s.',a=>{a.p.snGroghReady=true;a.fix(1);a.guard(1.8)}],
 ['Bons ventos','Acelera aliados em 5 m por 2,5 s.',a=>a.team(5,v=>a.buff(v,'haste',2.5))],
 ['Raízes','Limpa efeitos e cura aliados em 4 m por 480 PV.',a=>a.team(4,v=>{a.clean(v);a.heal(v,480)})],
 ['Eclipse','Revela rivais em 9 m por 4 s e restaura 1 FIX.',a=>{a.foes(9,v=>v.revealUntil=a.s.t+4);a.fix(1)}],
 ['Combustão','Causa 600 ao rival mais próximo em 7 m ou 900 se estiver em chamas.',a=>a.near(7,v=>a.hit(v,v.burn?900:600))],
 ['Folhagem','Cura 620 PV e acelera aliados em 3,5 m por 1,4 s.',a=>a.team(3.5,v=>{a.heal(v,620);a.buff(v,'haste',1.4)})],
 ['Lama','Rivais a até 3,8 m sofrem lentidão por 3 s e são empurrados.',a=>a.foes(3.8,v=>{a.push(v,1.3);a.slow(v,3)})],
 ['Marreta','Atordoa em 2,8 m por 0,4 s e causa 490 de dano.',a=>a.foes(2.8,v=>{a.stun(v,.4);a.hit(v,490)})],
 ['Sangria','Drena até 720 PV do inimigo mais próximo em 6 m.',a=>a.near(6,v=>a.drain(v,720))],
 ['Salto quântico','Avança 2,5 m e limpa efeitos dos aliados em 3 m na chegada.',a=>{a.dash(2.5);a.team(3,a.clean)}],
 ['Máscara','Acelera por 2,7 s e ganha 10% de ULTRAFIX.',a=>{a.speed(2.7);a.power(10)}],
 ['Reflexo','Recupera até 2 FIX conforme a munição do rival mais próximo em 8 m.',a=>a.near(8,v=>a.fix(Math.min(2,Math.max(1,v.fix))))],
 ['Direto','Avança 1,5 m e empurra o alvo mais próximo em 3 m com 650 de dano.',a=>{a.dash(1.5);a.near(3,v=>{a.push(v,2);a.hit(v,650)})}]
]
A.useGear56=(s,p)=>{
 const buff=(v,key,t)=>v[key]=Math.max(v[key]||0,t)
 const targets=r=>s.players.filter(v=>!v.bench&&A.superVulnerable(v,p)&&A.dist(p,v)<=r&&A.clear(s,p,v))
 const hit=(v,n)=>A.hit(s,v,p,n),heal=(v,n)=>A.heal(v,n,p)
 const act={p,s,buff,hit,heal,clean:v=>{v.poison=v.burn=v.slow=0},guard:t=>buff(p,'guard',t),shield:t=>buff(p,'shield',t),speed:t=>buff(p,'haste',t),slow:(v,t)=>buff(v,'slow',t),stun:(v,t)=>buff(v,'stun',t),
   fix:n=>p.fix=Math.min(3,p.fix+n),power:n=>p.charge=Math.min(100,p.charge+n),
   dash:d=>A.push(s,p,p.angle+(d<0?Math.PI:0),Math.abs(d)),
   push:(v,d)=>{if(!v.boss)A.push(s,v,Math.atan2(v.z-p.z,v.x-p.x)+(d<0?Math.PI:0),d<0?Math.max(0,Math.min(-d,A.dist(p,v)-1)):d)},
   drain:(v,n)=>{const hp=v.hp;hit(v,n);heal(p,Math.min(n,Math.max(0,hp-v.hp)))},
   team:(r,f)=>s.players.filter(v=>v.team===p.team&&!v.bench&&!v.dead&&!v.bag&&A.dist(p,v)<=r).forEach(f),
   foes:(r,f)=>targets(r).forEach(f),near:(r,f)=>{const first=targets(r).sort((a,b)=>A.dist(p,a)-A.dist(p,b))[0];if(first)f(first)}
 }
 A.gear56[p.hero][2](act)
 A.fx(s,p,A.heroes[p.hero].color,1.8)
}
