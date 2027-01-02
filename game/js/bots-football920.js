'use strict';
// Bola Explosiva 3x3 tactical coordinator. Same inputs, collision, speed,
// cooldowns, ammo and imperfect native combat aim as every other player.
(()=>{
 const native=A.think,mem=new WeakMap(),risk=(s,p)=>A.botPressure920?.(s,p)||0;
 const alive=p=>p&&!p.dead&&!p.bench&&!p.bag&&!p.flight&&!p.dedeSpecter909&&p.fantomHostBy==null&&!p.footballKnock911&&!p.voidPhase;
 const visible=(p,q)=>q===p||A.canSee(p,q);
 const field=p=>!A.keeper904(p);
 const point=(s,x,z)=>({x:A.clamp(x,-s.W+.8,s.W-.8),z:A.clamp(z,-s.H+.8,s.H-.8)});
 const angle=(a,b)=>Math.atan2(b.z-a.z,b.x-a.x);
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const form=p=>p.hero===A.blobId?A.form(p):A.forms[p.hero]?.[p.form]||A.heroes[p.hero];
 const segmentDistance=(a,b,q)=>{const dx=b.x-a.x,dz=b.z-a.z,t=A.clamp(((q.x-a.x)*dx+(q.z-a.z)*dz)/(dx*dx+dz*dz||1),0,1);return Math.hypot(q.x-a.x-dx*t,q.z-a.z-dz*t)};
 const space=(q,foes)=>Math.min(14,...foes.map(v=>distance(q,v)));
 const lane=(a,b,foes)=>Math.min(14,...foes.map(v=>segmentDistance(a,b,v)));
 const safe=(s,q)=>!A.solid(s,q.x,q.z,.52);
 const select=(s,opts,score)=>{let best=null,merit=-Infinity;for(const q of opts){if(!safe(s,q))continue;const n=score(q);if(n>merit){best=q;merit=n}}return best||opts[0]};
 function planState(s,p,owner,mates,goal){
   let state=mem.get(s);if(!state){state=[{},{}];mem.set(s,state)}const t=state[p.team];
   const owned=!!owner&&owner.team===p.team,ownerId=owned?owner.id:-1;
   if(!owned){t.owner=-1;t.raider=null;t.since=s.t;return t;}
   const candidates=mates.filter(q=>q!==owner&&q.bot&&q.hp>q.max*.25);
   if(t.owner!==ownerId){t.owner=ownerId;t.since=s.t;t.best=(p.team?-1:1)*owner.x;t.lastAdvance=s.t;t.raider=null;t.lastPick=0;}
   const progress=(p.team?-1:1)*owner.x;if(progress>t.best+.9){t.best=progress;t.lastAdvance=s.t;}
   if(!candidates.some(q=>q.id===t.raider)||s.t-(t.lastPick||0)>1.8){
      const score=q=>-distance(q,goal)*.7+Math.min(11,form(q).range)*.75+(q.hp/q.max)*4+q.fix*.8+(q.id===t.raider?3:0);
      const chosen=candidates.sort((a,b)=>score(b)-score(a)||a.id-b.id)[0];t.raider=chosen?.id??null;t.lastPick=s.t;
   }
   return t;
 }
 const motion=(s,p,g,base)=>{if(base.dodge&&p.hp>0)return {x:base.x||0,z:base.z||0};const w=A.route(s,p,g),dx=w.x-p.x,dz=w.z-p.z,len=Math.hypot(dx,dz);return {x:len>.45?dx/Math.max(len,1):0,z:len>.45?dz/Math.max(len,1):0}};
 const clearPass=(s,a,b)=>A.clear(s,a,b,.27);
 function aimEnemy(s,p,e,base,force=false){
   if(!e)return {...base,fire:false,special:false,botAimTarget:null};
   const f=form(p),d=distance(p,e),lob=[6,20,21,24,25,A.tolId,A.margotId,A.fumId].includes(p.hero),clear=lob||A.attackClear(s,p,e,.13,p.team),valid=!e.shield&&!e.spawnShield&&!e.dash&&visible(p,e)&&alive(e);
   const fire=valid&&clear&&d<f.range+.1&&!p.flight&&p.fix>0;
   const special=valid&&clear&&p.ult===0&&d<Math.min(8,f.range+1)&&!!base.special;
   return {...base,a:angle(p,e),distance:d,botAimTarget:e.id,fire:force?fire:fire&&!p.retreat,special};
 }
 function carry(s,p,owner,team,foes,goal,sign,state,base){
   // Strictly forward by default: only a desperate escape pass may retreat,
   // and never return to the same sender when a safe advancing lane exists.
   const urgency=risk(s,p),pressure=space(p,foes),gd=distance(p,goal),stalled=s.t-(state.lastAdvance||s.t)>2.2-urgency*.9,keeper=foes.find(A.keeper904),other=foes.filter(q=>q!==keeper);
   const half=A.footballGoal904.scoreHalfWidth-.35;
   const shots=[-.92,-.67,-.35,0,.35,.67,.92].map(f=>({x:goal.x,z:f*half})).filter(q=>clearPass(s,p,q)&&lane(p,q,other)>.62).map(q=>({q,length:distance(p,q),gap:keeper?segmentDistance(p,q,keeper):5,open:lane(p,q,other)})).sort((a,b)=>(b.gap*.95+b.open*.45-b.length*.055)-(a.gap*.95+a.open*.45-a.length*.055));
   const shot=shots[0],canShoot=!!shot&&shot.length<(keeper?17.3:19.2)+urgency*2&&(shot.gap>(gd<8?1.16:1.75)-urgency*.35||!keeper||gd<5.6||stalled&&shot.gap>1.1&&gd<12);
   const mateOptions=team.filter(q=>q!==p&&!A.keeper904(q)&&distance(p,q)>2.3&&distance(p,q)<20&&q.id!==state.raider).map(v=>{
     const q=A.passPoint(s,p,v),advance=sign*(q.x-p.x),room=space(q,foes),gap=lane(p,q,foes),gain=gd-distance(q,goal),returning=s.ball.sender===v.id;
     return {v,q,advance,room,gap,gain,returning,score:advance*.95+gain*.25+(room-pressure)*.75+Math.min(gap,5)*.55-distance(p,q)*.09-(returning?8:0)};
   }).filter(m=>clearPass(s,p,m.q)&&m.gap>.85&&m.room>2.0&&(!m.returning||m.advance>5)&&((m.advance>2.2&&m.gain>-.2)||(pressure<1.9&&m.advance>-1&&m.room>pressure+3.5))).sort((a,b)=>b.score-a.score||a.v.id-b.v.id);
   const pass=mateOptions[0];
   // Native action handler will perform the actual pass/kick; never move the ball here.
   p.footballBotCross803=null;p.footballPassTarget905=null;
   const clean={...base,botAimTarget:null,fire:false,pass:false,special:false,gear:false,dodge:false,footballHold:false};
   if(canShoot&&(!pass||gd<10.5+urgency*2.8||shot.gap>2.4-urgency*.3||pass.advance<4)){
     const miss=(Math.random()-.5)*(gd>12?.65:.34);
     return {...clean,x:0,z:0,a:angle(p,{x:shot.q.x,z:shot.q.z+miss}),distance:shot.length,fire:true};
   }
   if(pass&&(pass.advance>4.2&&pass.score>5||pressure<3.3&&pass.score>2||stalled&&pass.advance>2.2)){
     p.footballPassTarget905=pass.v.id;return {...clean,x:0,z:0,a:angle(p,pass.q),distance:distance(p,pass.q),pass:true};
   }
   if(stalled&&shot&&gd<14.5&&shot.gap>1.0&&pressure<3.5)return {...clean,x:0,z:0,a:angle(p,shot.q),distance:shot.length,fire:true};
   // Look for a forward running corridor instead of recycling sideways in the back corner.
   const forward=Math.min(s.W-.95,sign*p.x+5.5+urgency*2.2),zstep=stalled?6:4.0,opts=[p.z,p.z*.55,p.z-zstep,p.z+zstep,-Math.sign(p.z||1)*Math.min(7,s.H*.55),0].map(z=>point(s,sign*forward,z));
   const nearPost=point(s,sign*(s.W-4.0),A.clamp(p.z,-half*1.4,half*1.4));if(gd<7)opts.unshift(nearPost);
   const g=select(s,opts,q=>space(q,foes)*.92+Math.min(5,lane(p,q,foes))*.57+(gd-distance(q,goal))*.88-(clearPass(s,p,q)?0:2.0)-Math.abs(q.z)*.08);
   return {...clean,...motion(s,p,g,{...base,dodge:false}),a:angle(p,g),distance:distance(p,g)};
 }
 function raid(s,p,owner,foes,goal,sign,base){
   const keeper=foes.find(A.keeper904),f=form(p),radius=Math.max(1.1,Math.min(6.2,f.range*.70));
   // Keeper is a legal enemy target ONLY if it is currently visible. If not,
   // advance to a known attacking flank of the goal rather than tracking it.
   const side=owner.z>=0?-1:1,anchor=keeper||goal;
   const candidates=[point(s,anchor.x-sign*radius,anchor.z+side*2.2),point(s,anchor.x-sign*radius,anchor.z-side*2.8),point(s,anchor.x-sign*radius*.85,anchor.z),point(s,goal.x-sign*5.5,side*4.0)];
   const g=select(s,candidates,q=>-(keeper?Math.abs(distance(q,keeper)-radius):distance(q,goal)*.3)*1.4+(keeper&&A.attackClear(s,q,keeper,.12,p.team)?3:0)+space(q,foes)*.38-distance(p,q)*.07);
   let target=keeper;
   if(!target||distance(p,target)>f.range+.1){const nearer=foes.filter(q=>distance(p,q)<f.range+.1).sort((a,b)=>distance(p,a)-distance(p,b))[0];if(nearer)target=nearer;}
   const command=aimEnemy(s,p,target,base,p.hp>p.max*.22);
   return {...command,...motion(s,p,g,base),pass:false,footballHold:false};
 }
 function support(s,p,owner,foes,goal,sign,base){
   // Two lanes: carry the ball forward and offer one reachable diagonal outlet.
   const ahead=Math.min(s.W-2.8,sign*owner.x+(space(owner,foes)<3?4.0:7.0)+risk(s,p)*2);
   const flank=owner.z>=0?-1:1,w=Math.min(8,s.H*.6);
   const opts=[point(s,sign*ahead,flank*w),point(s,sign*ahead,owner.z+flank*4.0),point(s,sign*(ahead-2),flank*w*.66),point(s,sign*ahead,0)];
   const ideal=opts[0],g=select(s,opts,q=>space(q,foes)*.74+Math.min(6,lane(owner,q,foes))*1.07+(clearPass(s,owner,q)?2:-2)-distance(q,ideal)*.18-distance(p,q)*.06);
   const threat=foes.filter(q=>distance(owner,q)<7&&distance(p,q)<form(p).range+.2).sort((a,b)=>distance(owner,a)-distance(owner,b))[0];
   const cmd=aimEnemy(s,p,threat,base,p.hp>p.max*.3);
   return {...cmd,...motion(s,p,g,base),pass:false,footballHold:false};
 }
 function defend(s,p,team,foes,owner,b,sign,base){
   // Only the closest presses the ball; others occupy intercepting lanes
   // between the observed ball and our own goal instead of chasing as a pack.
   const target=owner&&visible(p,owner)?owner:point(s,b.x+(b.owner<0?(b.vx||0)*.20:0),b.z+(b.owner<0?(b.vz||0)*.20:0));
   const rank=team.slice().sort((a,b)=>distance(a,target)-distance(b,target)||a.id-b.id).indexOf(p);
   const side=target.z>=0?-1:1,emergency=sign*target.x< -s.W*.48,press=risk(s,p);
   const g=rank===0?point(s,target.x,target.z):rank===1?point(s,target.x-sign*(emergency?2.2:4.2-press*2),target.z*.50+side*2.8):point(s,target.x-sign*(emergency?4.5:8.0),target.z*.35-side*4.0);
   const e=foes.filter(v=>distance(v,p)<form(p).range+.2).sort((a,b)=>(distance(a,target)+distance(p,a)*.35)-(distance(b,target)+distance(p,b)*.35))[0];
   const cmd=aimEnemy(s,p,e,base,rank===0&&p.hp>p.max*.16);
   return {...cmd,...motion(s,p,g,base),pass:false,footballHold:false};
 }
 // On the full-size pitch the existing 4-3-3, offside, throw-in,
 // keeper and defender logic remain authoritative. Only a non-keeper
 // carrier circulating the ball unnecessarily in its own half is refined.
 function largeFootball(s,p,base){
   const f=s.defFootball804;if(!f||f.phase!=='play'||f.setPiece||s.ball.owner!==p.id||p.footballRole804==='GK'||base.fire||base.footballHold)return base;
   const d=A.footballDirection804(s,p.team),foes=s.players.filter(v=>v.team!==p.team&&alive(v)&&visible(p,v)),pressure=space(p,foes);
   if(d*p.x>-7+risk(s,p)*6||pressure<3-risk(s,p)*.6)return base; // retreat passes remain legal where genuinely pressured
   const old=s.players.find(v=>v.id===p.footballPassTarget805),gain=old?d*(old.x-p.x):0;
   if(base.pass&&gain>3.2)return base;
   const line=s.players.filter(v=>v.team!==p.team&&!v.bench&&!v.dead).map(v=>d*v.x).sort((a,b)=>b-a)[1]??s.W,limit=Math.max(0,d*s.ball.x,line);
   const opts=s.players.filter(v=>v!==p&&v.team===p.team&&alive(v)&&visible(p,v)&&v.footballRole804!=='GK'&&d*v.x<=limit+.10&&distance(p,v)>4&&distance(p,v)<28).map(v=>{
     const q=A.passPoint(s,p,v),advance=d*(v.x-p.x),gap=lane(p,q,foes),room=space(q,foes),back=v.id===p.footballLastPasser805&&s.t-(p.footballReceived805||0)<3;
     return {v,q,advance,gap,room,score:advance*.85+Math.min(6,gap)*.7+room*.55-distance(p,q)*.1-(back?7:0)};
   }).filter(m=>m.advance>5&&m.gap>1.1&&m.room>2.6&&clearPass(s,p,m.q)).sort((a,b)=>b.score-a.score);
   const next=opts[0];if(next){p.footballPassTarget805=next.v.id;p.footballThrough911=null;p.footballBotCross804=null;p.footballBotShot911=null;return {...base,x:0,z:0,a:angle(p,next.q),fire:false,footballHold:false,pass:true};}
   if(p.footballRole804==='DEF'||!base.pass&&base.x*d>.25)return base;
   p.footballPassTarget805=null;p.footballThrough911=null;p.footballBotCross804=null;p.footballBotShot911=null;
   const opts2=[p.z,p.z*.65,p.z+5,p.z-5].map(z=>point(s,p.x+d*(6+risk(s,p)*2),z)),target=select(s,opts2,q=>space(q,foes)+lane(p,q,foes)*.45-Math.abs(q.z)*.03);
   return {...base,...motion(s,p,target,base),a:angle(p,target),pass:false,fire:false,footballHold:false};
 }
 // Basketball: use the native shooting ranges, possession cooldowns and steal
 // rules. Stop needless backward recycling and offer a lead lane ahead.
 function basket(s,p,base){
   const owner=s.players.find(v=>v.id===s.ball.owner&&alive(v)),d=p.team?-1:1,hoop={x:d*(s.W-4.4),z:0};
   if(!owner||owner.team!==p.team||base.dodge||p.hp<p.max*.19)return base;
   const foes=s.players.filter(v=>v.team!==p.team&&alive(v)&&visible(p,v)),team=s.players.filter(v=>v.team===p.team&&alive(v)&&visible(p,v));
   if(owner===p){
     if(base.fire)return base;
     const pressure=space(p,foes),old=team.find(v=>v.id===p.basketPassTarget),gain=old?d*(old.x-p.x):0;
     if(base.pass&&(gain>2.6||pressure<2.2))return base;
     const opts=team.filter(v=>v!==p&&distance(p,v)>2.3&&distance(p,v)<19&&!(v.id===p.basketLastPasser&&s.t-(p.basketReceivedAt||0)<3.4)).map(v=>({v,advance:d*(v.x-p.x),gap:lane(p,v,foes),room:space(v,foes)})).filter(m=>m.advance>4.5&&m.gap>1.0&&m.room>2.2).sort((a,b)=>(b.advance*.9+b.room*.7)-(a.advance*.9+a.room*.7));
     const next=opts[0];
     if(next&&p.sportCD<=s.t&&s.t-s.sports.heldAt>.30&&(distance(p,hoop)>14||pressure<3.1)){p.basketPassTarget=next.v.id;return {...base,x:0,z:0,a:angle(p,next.v),distance:distance(p,next.v),pass:true,fire:false,special:false};}
     if(base.pass&&pressure>2.8&&distance(p,hoop)>10){p.basketPassTarget=null;const opts2=[p.z,p.z*.6,p.z+4,p.z-4].map(z=>point(s,p.x+d*(5+risk(s,p)*2),z)),target=select(s,opts2,q=>space(q,foes)+lane(p,q,foes)*.45+(distance(p,hoop)-distance(q,hoop))*.9);return {...base,...motion(s,p,target,base),a:angle(p,hoop),distance:distance(p,hoop),pass:false,fire:false,special:false};}
     return base;
   }
   if(base.fire||base.special||p.retreat)return base; // don't override active defense/attacks
   const runners=team.filter(v=>v!==owner).sort((a,b)=>distance(a,owner)-distance(b,owner)||a.id-b.id),rank=runners.indexOf(p),flank=owner.z>=0?-1:1;
   const advance=Math.min(d*hoop.x-3,d*owner.x+(rank===0?6.5:3.7)),wing=(rank===0?flank:-flank)*Math.min(s.H*.53,7),opts=[point(s,d*advance,wing),point(s,d*(advance-2),wing*.66),point(s,d*advance,owner.z+(rank===0?flank:-flank)*4)];
   const target=select(s,opts,q=>space(q,foes)*.75+lane(owner,q,foes)*.42-distance(p,q)*.08);
   return {...base,...motion(s,p,target,base)};
 }
 A.think=(s,p)=>{
   const base=native(s,p);
   if(!p.bot||!alive(p)||s.winner!==null||s.penalties||s.goalPause)return base;
   if(s.mode===25)return largeFootball(s,p,base);
   if(s.mode===22)return basket(s,p,base);
   if(s.mode!==2||!p.bot||!field(p)||!alive(p)||s.penalties||s.goalPause||s.breakTime||s.winner!==null)return base;
   const b=s.ball,owner=s.players.find(q=>q.id===b.owner&&alive(q)),sign=p.team?-1:1,goal={x:sign*(s.W+.16),z:0};
   const team=s.players.filter(q=>q.team===p.team&&field(q)&&alive(q)&&visible(p,q)),foes=s.players.filter(q=>q.team!==p.team&&alive(q)&&visible(p,q)&&!A.brothers(p,q)),state=planState(s,p,owner,team,goal);
   if(owner===p)return carry(s,p,owner,team,foes,goal,sign,state,base);
   // Keep native evasion and critically wounded retreat; no impossible reactions.
   if(base.dodge||p.hp<p.max*.16)return base;
   p.footballBotCross803=null;
   if(owner?.team===p.team){if(state.raider===p.id)return raid(s,p,owner,foes,goal,sign,base);return support(s,p,owner,foes,goal,sign,base);}
   return defend(s,p,team,foes,owner,b,sign,base);
 };
})();
