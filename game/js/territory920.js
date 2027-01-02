'use strict';
// Guerra Territorial • one central circle, two independent presence meters.
(()=>{
 const MODE=13,DURATION=120,RADIUS=8;
 A.modes[MODE]={...A.modes[MODE],name:'Guerra territorial',goal:100,info:'O círculo central tem duas barras independentes. Cada equipe precisa somar 120 segundos com pelo menos um Xunk vivo na zona. Ambas avançam durante disputa; sair não perde progresso. Primeiro 100% vence.'};
 const occupied=(s,p)=>p&&!p.dead&&p.hp>0&&!p.bench&&!p.bag&&!p.flight&&!p.dedeSpecter909&&!(p.snFlightUntil>s.t)&&!p.voidPhase&&p.fantomHostBy==null&&!p.footballKnock911&&(p.team===0||p.team===1)&&Math.hypot(p.x-s.territory920.x,p.z-s.territory920.z)<=s.territory920.r+1e-8;
 A.territoryInside920=(s,p)=>!!s?.territory920&&occupied(s,p);
 A.territoryInit920=s=>{
   if(s.mode!==MODE)return null;
   const z=s.territory920={x:0,z:0,r:Math.min(RADIUS,s.W-2,s.H-2),goal:DURATION,seconds:[0,0],progress:[0,0],present:[false,false],overtime:false};
   s.score=[0,0];delete s.forts;
   // Remove only blocks whose actual rectangular footprint intersects the
   // central disc (plus a narrow entrance buffer). Static map assets remain
   // untouched in every other mode; renderer/collision use s.walls together.
   const r=z.r+.85,intersects=b=>Math.hypot(Math.max(0,Math.abs(b.x-z.x)-b.w/2),Math.max(0,Math.abs(b.z-z.z)-b.h/2))<=r;
   s.walls=A.wallList(s).filter(b=>!intersects(b));
   // No concealed campers inside the objective. Keep the rest of the arena.
   s.bushes=(s.bushes||A.maps[s.map].features||[]).filter(b=>b.type!==3||Math.hypot(b.x-z.x,b.z-z.z)>r+1.1);
   return z;
 };
 const init=A.initExpansion;A.initExpansion=s=>{init(s);if(s.mode===MODE&&!s.practice)A.territoryInit920(s);};
 const create=A.create;A.create=(...args)=>{const s=create(...args);if(s.mode===MODE&&!s.practice&&!s.territory920)A.territoryInit920(s);return s;};
 const prior=A.newGoals;
 A.newGoals=(s,dt)=>{
   if(s.mode!==MODE)return prior(s,dt);
   if(s.practice||s.winner!==null)return;
   const z=s.territory920||A.territoryInit920(s),on=[false,false],members=[[],[]];
   for(const p of s.players){if(occupied(s,p)){on[p.team]=true;members[p.team].push(p);}}
   z.present=on;
   if(z.overtime){if(on[0]!==on[1])s.winner=on[0]?0:1;return;}
   if(!(dt>0)||!Number.isFinite(dt))return;
   const remain=z.seconds.map((n,i)=>on[i]?Math.max(0,z.goal-n):Infinity),first=Math.min(...remain),elapsed=Math.min(dt,first);
   for(let team=0;team<2;team++)if(on[team]){
     z.seconds[team]=Math.min(z.goal,z.seconds[team]+elapsed);
     // Individual objective credit stays compatible with existing mastery;
     // teammates do not cause the team meter to increase any faster.
     for(const p of members[team])A.credit611(p,elapsed);
   }
   z.progress=z.seconds.map(n=>A.clamp(n/z.goal,0,1));
   s.score=z.progress.map(n=>Math.min(100,Math.floor(n*100+1e-7)));
   if(first<=dt+1e-8){
     const simultaneous=Number.isFinite(remain[0])&&Number.isFinite(remain[1])&&Math.abs(remain[0]-remain[1])<=1e-8;
     if(simultaneous){z.seconds=[z.goal,z.goal];z.progress=[1,1];s.score=[100,100];z.overtime=true;}
     else{const winner=remain[0]<remain[1]?0:1;z.seconds[winner]=z.goal;z.progress[winner]=1;s.score[winner]=100;s.winner=winner;}
   }
 };
 A.territoryHud920=(s,me)=>{
   const z=s?.territory920;if(!z)return null;
   const [blue,red]=z.present,progress=z.progress.map(n=>A.clamp(n,0,1)),score=progress.map(n=>Math.min(100,Math.floor(n*100+1e-7))+'%');
   const msg=z.overtime?'DESEMPATE • fique sozinho no círculo com sua equipe':blue&&red?'ZONA DISPUTADA • as duas equipes avançam':blue?'AZUL CAPTURANDO • a barra vermelha está parada':red?'VERMELHO CAPTURANDO • a barra azul está parada':'ZONA LIVRE • entre no círculo para avançar';
   return {title:'GUERRA TERRITORIAL'+(z.overtime?' • DESEMPATE':''),msg,clock:z.overtime?'DOMÍNIO EXCLUSIVO':'SEM LIMITE',score,progress};
 };
 A.territoryCanvas920=(c,s,X,Z,k,tilt=1)=>{
   const z=s.territory920;if(s.mode!==MODE||!z)return;
   const x=X(z.x,z.z),y=Z(z.z,z.x),r=k*z.r,ry=r*tilt;
   c.save();for(const side of [0,1]){
     const angle=side?-Math.PI/2:Math.PI/2;
     c.beginPath();c.moveTo(x,y);c.ellipse(x,y,r,ry,0,angle,angle+Math.PI);c.closePath();
     c.fillStyle=(side?'#ff5364':'#38b9ff')+(z.present[side]?'6c':'40');c.fill();c.lineWidth=3;c.strokeStyle=side?'#ff7684':'#7fe3ff';c.stroke();
   }
   c.beginPath();c.moveTo(x,y-ry);c.lineTo(x,y+ry);c.strokeStyle='#fff4b6';c.lineWidth=2;c.stroke();
   c.restore();
 };
 const render=A.sinalRender;A.sinalRender=(s,sc)=>{
   render?.(s,sc);if(!sc||s.mode!==MODE||!s.territory920)return;
   const z=s.territory920;let cache=sc.userData.territory920;
   if(!cache){
     const parent=group(sc),fills=[],edges=[];
     for(let side=0;side<2;side++){
       const a=side?-Math.PI/2:Math.PI/2,col=side?'#ff3657':'#27a7ff';
       const geo=new T.CircleGeometry(z.r,64,a,Math.PI),mat=new T.MeshBasicMaterial({color:col,transparent:true,opacity:.40,depthWrite:false,side:T.DoubleSide});
       const disc=new T.Mesh(geo,mat);disc.rotation.x=-Math.PI/2;disc.position.y=.031;disc.userData.owned88=true;disc.renderOrder=1;parent.add(disc);fills.push(mat);
       const borderGeo=new T.RingGeometry(z.r-.16,z.r,64,1,a,Math.PI),borderMat=new T.MeshBasicMaterial({color:side?'#ff92a0':'#8ce7ff',transparent:true,opacity:.91,depthWrite:false,side:T.DoubleSide});
       const edge=new T.Mesh(borderGeo,borderMat);edge.rotation.x=-Math.PI/2;edge.position.y=.045;edge.renderOrder=2;parent.add(edge);edges.push(borderMat);
     }
     const line=shape(parent,'box','#f9edd2',0,.049,0,.09,.013,z.r*2,true);line.renderOrder=2;
     cache=sc.userData.territory920={parent,fills,edges};
   }
   cache.parent.position.set(z.x,0,z.z);
   for(let i=0;i<2;i++){cache.fills[i].opacity=z.present[i]?.49:.29;cache.edges[i].opacity=z.overtime?.76+.22*Math.sin(s.t*6):z.present[i]?1:.73;}
 };
})();
