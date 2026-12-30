'use strict';
// AIRA Talk 02 — new arena mechanics and mobile reactor objective, shared by
// offline, P2P and dedicated play. Browser-only visual work occurs on demand.
if(!A.pulsoModes){
A.pulsoModes=true;
const station=16,forest=17,reactorMode=19,halfGap=4.3,bridgeW=3.8,sideStart=13.4,period=12;
const block=(x,z,w,h)=>({x,z,w,h}),bush=(x,z)=>({x,z,type:3});
A.maps[station]={name:'Estação Suspensa',theme:'neon',ground:'#617e9a',edge:'#182c46',base:'#314259',cap:'#f6c95c',blocks:[block(-17,-5,1.5,8),block(17,5,1.5,8),block(-13,9,5,1.4),block(13,-9,5,1.4),block(-27,-11,5,1.4),block(27,11,5,1.4)],features:[bush(-23,-7),bush(-23,8),bush(23,7),bush(23,-8),bush(-9,-12),bush(9,12)]};
const grove=[{x:-10,z:-6,r:7},{x:10,z:6,r:7}];
A.maps[forest]={name:'Bosque Biolume',theme:'tree',ground:'#408578',edge:'#193d53',base:'#316052',cap:'#a4eff7',blocks:[block(-14,3,2,7),block(14,-3,2,7),block(0,-9,7,1.6),block(0,9,7,1.6),block(-24,-9,4,2),block(24,9,4,2)],features:[bush(-10,-6),bush(-9,-5),bush(-11,-7),bush(10,6),bush(9,5),bush(11,7),bush(-20,0),bush(20,0),bush(3,-14),bush(-3,14),bush(-7,7),bush(7,-7)]};
A.modes[reactorMode]={name:'Núcleo em Movimento',icon:'bolt',goal:100,info:'3 contra 3 • Aproxime-se do núcleo para empurrá-lo. Disputa congela o avanço. Leve-o à base rival em 150 s; empate no centro ativa morte súbita.'};
A.pulsoClearings=grove;
A.maps[18]={name:'Porto de Âmbar',theme:'neon',ground:'#87654e',edge:'#342642',base:'#544059',cap:'#ffbe58',blocks:[],features:[]}
A.maps[19]={name:'Jardim de Vidro',theme:'tree',ground:'#39676c',edge:'#172850',base:'#27627f',cap:'#92f5ef',blocks:[],features:[]}
for(let sign of [-1,1]){
 const m=A.maps[18],g=A.maps[19]
 m.blocks.push(block(sign*21,-8,2,7),block(sign*21,8,2,7),block(sign*13,0,2,6),block(sign*6,sign*7,7,2),block(sign*9,-sign*12,6,2))
 g.blocks.push(block(sign*22,sign*5,6,2),block(sign*18,-sign*8,2,8),block(sign*11,sign*9,6,2),block(sign*8,sign*3,3,2),block(sign*4,-sign*3,3,2),block(0,sign*11,2,4))
 for(let j=0;j<4;j++){m.features.push(bush(sign*(13+j),7),bush(sign*(13+j),-7));g.features.push(bush(sign*(10+j),-sign*6),bush(sign*(17+j),sign*11))}
}
// Install the final authored maps only after all special arenas are registered.
A.installArenaLayouts800();
A.modes[20]={name:'Caça à Coroa',icon:'trophy',goal:16,info:'3 contra 3 • Capitão vale 3 pontos. Os demais valem 1. A coroa passa ao próximo aliado.'}
A.modes[21]={name:'Revanche',icon:'bolt',goal:14,info:'3 contra 3 • Eliminações valem 1. Derrube quem eliminou você para ganhar mais 2.'}
const beforeKO=A.onKO
A.onKO=(s,v,p)=>{
 beforeKO(s,v,p)
 if(![20,21].includes(s.mode)||!p||p.team===v.team||s.winner!=null)return
 const crowned=s.mode===20&&v.captain683
 const bonus=crowned||s.mode===21&&p.revenge683===v.id
 A.credit611(p,bonus?3:1);s.score[p.team]+=bonus?3:1
 if(crowned){
 const team=s.players.filter(a=>a.team===v.team&&!a.bench)
 v.captain683=false;team[(team.indexOf(v)+1)%team.length].captain683=true
 }
 if(s.mode===21){v.revenge683=p.id;if(bonus)p.revenge683=null}
 if(bonus)A.fx(s,p,'#ffbf2a',3)
 if(s.score[p.team]>=A.mode(s.mode).goal)s.winner=p.team
}

const oldArena=A.sinalArena,oldCreate=A.create,oldMove=A.move,oldBlocked=A.blocked,oldRoute=A.route,oldTick=A.sinalTick,oldGoals=A.newGoals,oldBush=A.updateBushVision,oldRender=A.sinalRender;
A.sinalArena=mode=>{if(mode===20)return 18;if(mode===21)return 19;if(A.large(mode))return oldArena(mode);const choices=mode===reactorMode?[0,1,2,3,4,5,6,7,8,13,16,17]:[0,1,2,3,4,5,6,7,8,13,14,15,16,17,18,19];return choices[Math.floor(Math.random()*choices.length)];};
const isStation=s=>s.map===station&&!A.large(s.mode),isForest=s=>s.map===forest&&!A.large(s.mode);
const bridgeAt=t=>{const cycle=Math.floor(t/period),phase=t%period,u=A.clamp((phase-10)/2,0,1),k=cycle%2?1-u:u;return [-7+4*k,7-4*k]};
const bridges=s=>s.pulsoBridges||bridgeAt(s.t||0).map((z,id)=>({id,z}));
const safe=(s,x,z,r=.48)=>!isStation(s)||Math.abs(x)>=halfGap+r||Math.abs(z)>=sideStart+r||bridges(s).some(b=>Math.abs(z-b.z)<=bridgeW/2-r);
const safeLand=(s,p)=>{if(safe(s,p.x,p.z))return;const side=p.x<0?-1:1;p.x=side*(halfGap+1);A.land(s,p)};
const lightPhase=t=>Math.floor(t/9)%2;
A.create=(...args)=>{const s=oldCreate(...args);
 if([20,21].includes(s.mode)){s.left=150;s.score=[0,0];if(s.mode===20)for(const team of [0,1])s.players.find(p=>p.team===team).captain683=true}
 if(isStation(s)){s.pulsoBridges=bridgeAt(0).map((z,id)=>({id,z}));for(const p of s.players)safeLand(s,p);for(const q of [...s.spots,...(s.tiles||[]),...(s.forts||[])])if(!safe(s,q.x,q.z,.65))q.z=bridges(s).reduce((best,b)=>Math.abs(b.z-q.z)<Math.abs(best-q.z)?b.z:best,bridges(s)[0].z);if(s.mode===2)s.ball.z=s.pulsoBridges[0].z;}
 if(isForest(s))s.pulsoLight=0;
 // The Pico ridge already spans the center. Put the opening ball on its open detour.
 if(s.map===15&&s.mode===2&&A.solid(s,s.ball.x,s.ball.z,.35))s.ball.z=15.6;
 if(s.mode===reactorMode){s.left=150;s.reactor={x:0,z:0,r:5.5,end:27,direction:0,velocity:0,blue:0,red:0,sudden:false};s.walls=A.wallList(s).filter(b=>Math.abs(b.z)>b.h/2+2.1);if(s.map===14){s.reactor.z=-8;s.reactor.r=5.5;}if(s.map===15)s.walls=s.walls.filter(b=>!b.sinalPeak);}
 return s;
};
A.move=(s,p,dx,dz,r=.48)=>{if(!isStation(s))return oldMove(s,p,dx,dz,r);if(p.flight||safe(s,p.x+dx,p.z,r))oldMove(s,p,dx,0,r);if(p.flight||safe(s,p.x,p.z+dz,r))oldMove(s,p,0,dz,r)};
A.blocked=(map,x,z,r)=>oldBlocked(map,x,z,r)||(map===station&&Math.abs(x)<halfGap+r&&Math.abs(z)<sideStart+r);
A.route=(s,p,g)=>{if(!isStation(s)||Math.sign(p.x)===Math.sign(g.x)&&Math.abs(p.x)>halfGap&&Math.abs(g.x)>halfGap)return oldRoute(s,p,g);
 if(Math.abs(g.x)<halfGap+.6&&!safe(s,g.x,g.z,.55)){const side=Math.sign(p.x||1);return oldRoute(s,p,{x:side*(halfGap+.85),z:g.z});}
 if(Math.abs(p.x)<=halfGap+.6&&safe(s,p.x,p.z)){const near=bridges(s).find(b=>Math.abs(p.z-b.z)<bridgeW/2);if(near)return {x:(g.x>=0?1:-1)*(halfGap+1.2),z:near.z};}
 const lanes=[...bridges(s).map(b=>b.z),-16,16],z=lanes.sort((a,b)=>Math.abs(a-p.z)+Math.abs(a-g.z)-Math.abs(b-p.z)-Math.abs(b-g.z))[0];
 if(Math.abs(p.z-z)>1.05&&Math.abs(p.x)>halfGap+.4)return oldRoute(s,p,{x:Math.sign(p.x||1)*(halfGap+1.1),z});
 return {x:Math.sign(g.x||1)*(halfGap+1.2),z};
};
A.sinalTick=(s,dt)=>{oldTick(s,dt);
 if(isStation(s)){const wanted=bridgeAt(s.t),list=bridges(s),phase=s.t%period;s.pulsoWarning=phase>=8&&phase<10;s.pulsoMoving=phase>=10;
  for(let i=0;i<list.length;i++){const b=list[i],prev=b.z,dz=wanted[i]-prev;if(Math.abs(dz)<1e-5)continue;
   for(const p of s.players)if(!p.dead&&!p.flight&&Math.abs(p.x)<halfGap+.35&&Math.abs(p.z-prev)<bridgeW/2+.25)p.z+=dz;
   if(s.mode===2&&s.ball.owner<0&&Math.abs(s.ball.x)<halfGap&&Math.abs(s.ball.z-prev)<bridgeW/2)s.ball.z+=dz;
   b.z=wanted[i];
  }
  for(const p of s.players)if(!p.dead&&!p.flight&&!p.sinalFlight)safeLand(s,p);
  if(s.mode===2&&s.ball.owner<0&&Math.hypot(s.ball.vx,s.ball.vz)<.8&&!safe(s,s.ball.x,s.ball.z,.3))s.ball.z=list.reduce((z,b)=>Math.abs(b.z-s.ball.z)<Math.abs(z-s.ball.z)?b.z:z,list[0].z);
 }
 if(isForest(s))s.pulsoLight=lightPhase(s.t);
};
A.updateBushVision=s=>{oldBush(s);if(!isForest(s))return;const lit=grove[s.pulsoLight??lightPhase(s.t)];
 for(const p of s.players)if(p.hidden&&A.dist(p,lit)<=lit.r){for(const q of s.players)if(q.team!==p.team&&!q.dead&&!q.bag&&!q.bench&&!q.flight&&A.dist(q,p)<=15&&A.clear(s,q,p,.04)&&!(p.bushWitnesses||[]).includes(q.id))(p.bushWitnesses??=[]).push(q.id);}
};
A.pulsoGoal=(s,dt)=>{const r=s.reactor;if(!r)return;
 const alive=s.players.filter(p=>!p.dead&&!p.bag&&!p.flight&&!p.sinalFlight&&!p.bench&&!(p.snFlightUntil>s.t)&&A.dist(p,r)<=r.r&&A.clear(s,p,r,.12));
 r.blue=alive.filter(p=>p.team===0).length;r.red=alive.filter(p=>p.team===1).length;
 const direction=r.blue&&!r.red?1:r.red&&!r.blue?-1:0;
 if(!direction){r.velocity=0;r.direction=0}else{const n=direction===1?r.blue:r.red,max=Math.min(2.9,1.4+.55*n);
  if(r.direction!==direction)r.velocity=0;
  r.direction=direction;r.velocity=Math.min(max,r.velocity+dt*1.8);const before=r.x;r.x=A.clamp(r.x+direction*r.velocity*dt,-r.end,r.end);
  for(const p of alive)A.credit611(p,Math.abs(r.x-before));
  if(r.sudden&&Math.abs(r.x-before)>1e-7){s.winner=direction===1?0:1;return}
 }
 s.score[0]=Math.round(Math.max(0,r.x)/r.end*100);s.score[1]=Math.round(Math.max(0,-r.x)/r.end*100);
 if(Math.abs(r.x)>=r.end-1e-6){s.winner=r.x>0?0:1;return}
 if(r.sudden){s.left=Math.max(0,s.left-dt);if(!s.left)s.winner=-1;return}
 s.left=Math.max(0,s.left-dt);
 if(s.left<=1e-7){if(Math.abs(r.x)>1e-6)s.winner=r.x>0?0:1;else{r.x=0;r.sudden=true;s.left=15;}}
};
A.newGoals=(s,dt)=>[20,21].includes(s.mode)?(()=>{s.left=Math.max(0,s.left-dt);if(s.left===0&&s.winner==null)s.winner=s.score[0]===s.score[1]?-1:+(s.score[1]>s.score[0])})():s.mode===reactorMode?A.pulsoGoal(s,dt):oldGoals(s,dt);
A.sinalRender=(s,sc)=>{oldRender?.(s,sc);
 if(sc&&s.mode===20){
 const crowns=sc.userData.crowns683??=[0,1].map(()=>{const g=group(sc);shape(g,'cyl','#ffb734',0,0,0,.96,.22,.96,true);for(let i=0;i<5;i++)shape(g,'gem','#fff172',Math.cos(i*1.257)*.39,.16,Math.sin(i*1.257)*.39,.27,.55,.27,true);return g})
 crowns.forEach((g,i)=>{const p=s.players.find(a=>a.team===i&&a.captain683);g.visible=!!p&&!p.dead&&!p.hidden;if(p)g.position.set(p.x,3.1+.12*Math.sin(s.t*4),p.z);g.rotation.y=s.t})
 }if(!sc||(!isStation(s)&&!isForest(s)&&s.mode!==reactorMode))return;
 const make=(g,c,x,y,z,w,h,d,flat=false)=>shape(g,'box',c,x,y,z,w,h,d,flat);
 let cache=sc.userData.pulso;
 if(!cache){const root=group(sc);cache=sc.userData.pulso={root};
  if(isStation(s)){make(root,'#141e3d',0,.03,0,halfGap*2,.06,sideStart*2,true);
   for(const sign of [-1,1]){make(root,'#91b6ce',sign*halfGap,.06,0,.19,.09,sideStart*2,true);make(root,'#d3af62',0,.07,sign*15.8,halfGap*2,.16,5);}
   cache.bridges=[0,1].map(i=>{const g=group(root,0,.11,bridges(s)[i].z);make(g,'#6f859d',0,.07,0,halfGap*2+.35,.18,bridgeW);for(const edge of [-1,1])make(g,'#eed373',0,.17,edge*(bridgeW/2-.1),halfGap*2+.35,.13,.16);
    for(let j=-3;j<=3;j++)make(g,'#c1d0d5',j*1.1,.18,0,.07,.06,bridgeW-.25);const warning=group(g);for(const side of [-1,1])make(warning,'#ffb42d',side*(halfGap-.3),.31,0,.45,.1,bridgeW,true);return {g,warning};});
  }
  if(isForest(s)){cache.lights=grove.map((q,i)=>{const g=group(root,q.x,.08,q.z);ring(g,q.r,i?'#71f3bb':'#84e7ff',.45,.3);const cap=group(g);for(let j=0;j<12;j++){const a=Math.PI*j/6;shape(cap,'gem',i?'#e6ff8d':'#b8f4ff',Math.cos(a)*q.r,.22,Math.sin(a)*q.r,.22,.38,.22,true);}return g});}
  if(s.mode===reactorMode&&s.reactor){const r=s.reactor;make(root,'#9eaac2',0,.075,r.z,2*r.end,.035,.21,true);for(const side of [-1,1]){const col=side<0?'#4fcfff':'#ff687a';make(root,col,side*r.end,.1,r.z,.8,.08,9,true);for(let i=-2;i<=2;i++)make(root,col,side*r.end,.42,r.z+i*2,.25,.68,.25);}
   const g=cache.reactor=group(root,r.x,0,r.z);shape(g,'cyl','#20364b',0,.3,0,2.65,.6,2.65);shape(g,'cyl','#6e8dab',0,.78,0,2.25,.45,2.25);shape(g,'gem','#87f4fc',0,1.55,0,1.25,1.7,1.25,true);
   for(let j=0;j<6;j++){const a=j*Math.PI/3;shape(g,'box','#c8e2f4',Math.cos(a)*1.05,.75,Math.sin(a)*1.05,.25,.8,.25);}
   cache.status=[0,1,2].map(n=>ring(g,r.r,['#54d6ff','#ff6572','#ffdc74'][n],.65,.2));
  }
 }
 if(isStation(s))cache.bridges.forEach(({g,warning},i)=>{g.position.z=bridges(s)[i].z;warning.visible=!!s.pulsoWarning&&Math.floor(s.t*5)%2===0});
 if(isForest(s))cache.lights.forEach((g,i)=>{g.visible=i===(s.pulsoLight??lightPhase(s.t));g.scale.y=1;});
 if(cache.reactor&&s.reactor){const r=s.reactor;cache.reactor.position.x=r.x;cache.reactor.position.z=r.z;cache.status.forEach((disc,i)=>disc.visible=i===(r.direction>0?0:r.direction<0?1:2));}
};
}
