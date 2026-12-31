'use strict';
// Native models, event cards and match controls. No external game or remote assets.
function talkRig912(parent,id,skin=0,evolved=false){
 const a=group(parent),body=group(a),head=group(body,0,1.75,0),gun=group(body),legs=[];
 const palette=A.heroes[id],c=skin&&id===42?'#242038':skin&&id===43?'#f13c34':palette.color,dark=palette.coat;
 const O=(g,c,x,y,z,w,h,d,lit=false)=>shape(g,'orb',c,x,y,z,w,h,d,lit),C=(g,c,x,y,z,w,h,d)=>shape(g,'cyl',c,x,y,z,w,h,d),B=(g,c,x,y,z,w,h,d)=>shape(g,'box',c,x,y,z,w,h,d);
 const tor=(g,c,x,y,z,r,tube,rx=0,ry=0,rz=0)=>{const mesh=new T.Mesh(new T.TorusGeometry(r,tube,10,32),new T.MeshStandardMaterial({color:c,roughness:.37,metalness:.19}));mesh.userData.owned88=true;mesh.position.set(x,y,z);mesh.rotation.set(rx,ry,rz);g.add(mesh);return mesh;};
 const capsule=(g,c,x,y,z,w,h,d)=>{const q=O(g,c,x,y,z,w,h,d);return q;};
 const face=(x,y,z,s=.32)=>{O(head,'#10182f',x,y,z,s*1.18,s*1.36,.13);O(head,'#e2fcff',x,y,z+.08,s*.8,s,.11);O(head,id===46?'#282033':'#14d5dd',x+.015,y-.01,z+.14,s*.47,s*.66,.08,true);O(head,'#fff',x-.026,y+.07,z+.18,.08,.09,.04,true);};
 for(const x of [-.36,.36]){let l=group(a,x,.37,0);O(l,dark,0,0,0,.48,.59,.47);O(l,id===44||id===45?'#f45a31':id===46?'#38b7ac':c,0,-.25,.12,.63,.3,.77);legs.push(l);}
 if(id===42){
  O(body,c,0,.91,0,1.1,1.27,.8);O(head,c,0,0,0,1.4,1.24,1.12);O(head,'#11172a',0,-.03,.47,1.18,.8,.27);
  for(const x of [-.3,.3]){O(head,'#6cf9f1',x,.01,.63,.28,.39,.1,true);O(head,'#f9ffef',x-.03,.08,.69,.08,.12,.04,true);}
  O(head,'#59efd2',0,-.25,.64,.23,.065,.045,true);for(const side of [-1,1]){
   const wing=group(body,side*.75,1.15,-.27);wing.rotation.z=-side*.42;O(wing,skin?'#1b1727':'#694093',side*.32,.29,0,1.03,1.53,.27);O(wing,skin?'#ffcf36':'#49dddc',side*.34,.39,.16,.7,.79,.08);O(wing,skin?'#171529':'#3c2457',side*.34,.39,.21,.54,.63,.08);O(wing,c,side*.25,-.55,.01,.83,.73,.29);tor(wing,skin?'#e8bf29':'#55fbe6',side*.34,.39,.23,.28,.027);tor(wing,skin?'#e84b9c':'#49336e',side*.25,-.55,.18,.22,.036);O(wing,'#101d30',side*.25,-.55,.22,.16,.16,.07);O(wing,'#eaedc6',side*.12,.04,.21,.10,.12,.055);
   const ant=group(head,side*.29,.48,0);ant.rotation.z=side*-.32;C(ant,'#f0c542',0,.27,0,.075,.6,.075);O(ant,skin?'#fc4585':'#ffcf58',0,.6,0,.2,.2,.2);
   O(body,c,side*.62,.93,.25,.44,.49,.52);O(body,'#18213b',side*.75,.88,.48,.37,.36,.38);O(head,'#e6bd42',side*.66,.02,.04,.29,.72,.65);O(head,'#48ecd8',side*.79,.02,.06,.17,.43,.42);
  }B(body,'#f4c75d',0,.76,.43,.57,.36,.14);B(body,'#171b2d',0,.76,.52,.39,.19,.08);
  for(const x of [-.12,.12])O(body,'#fff0ae',x,.76,.58,.09,.09,.045,true);
  for(let i=0;i<7;i++)O(body,'#f6e5b8',(i-3)*.13,1.2,.41-.018*Math.abs(i-3),.16,.19,.18);
  for(const l of legs){B(l,'#e9bd48',0,-.18,.42,.48,.08,.1);B(l,'#6cf9f0',0,-.05,.39,.35,.08,.08);}
  const deck=group(body,.7,.91,.55);C(deck,'#ecb541',0,0,0,.48,.13,.48).rotation.x=Math.PI/2;tor(deck,'#5af5e8',0,0,.08,.2,.035);O(deck,'#27243c',0,0,.11,.17,.17,.08);
  if(skin){tor(head,'#f7479e',0,.07,-.02,.71,.07,0,0,0);for(let i=0;i<4;i++)B(head,i%2?'#ef548f':'#e9de54',-.12+i*.08,-.2,.69,.045,.08+i*.018,.035);}

 }else if(id===43){
  O(body,c,0,1.05,0,1.55,1.39,1.05);O(head,c,0,-.12,0,1.3,1.05,1);O(head,'#f4cc98',0,-.26,.48,.88,.34,.27);O(head,'#572627',0,-.28,.63,.46,.11,.07);B(head,'#fff7e2',0,-.25,.66,.24,.065,.065);for(const x of [-.31,.31])face(x,.08,.47);
  O(head,skin?'#f4e5cc':'#f6c34c',0,.42,0,1.45,.52,1.36);C(head,'#f1a944',0,.29,.07,1.54,.12,1.42);O(head,skin?'#e8343b':'#45d8ec',0,.39,.65,.32,.32,.12,true);
  for(const side of [-1,1]){for(let i=0;i<3;i++)O(body,'#c74b27',side*(.57+i*.16),.35+i*.14,-.25+i*.26,.37,.32,.53);
    O(body,c,side*.93,1.1,.05,.64,.79,.52);const claw=group(body,side*1.03,1.48,.12);O(claw,c,0,0,0,.62,.60,.51);for(const n of [-1,1]){const joint=group(claw,n*.19,.28,.04);joint.rotation.z=-n*.28;O(joint,skin?'#ef733b':'#e46524',0,.08,0,.34,.65,.4);const tip=shape(joint,'cone',skin?'#ffcf55':'#ff9a39',0,.4,0,.32,.41,.34);tip.rotation.z=n*.36;}tor(claw,'#224352',0,-.08,.24,.19,.055);O(claw,'#21bddc',0,-.08,.3,.28,.28,.10,true);
  for(let n=0;n<3;n++){const leg=O(body,'#ffa13d',side*(.72+n*.18),.2,-.42+n*.31,.35,.25,.50);leg.rotation.y=side*.3;O(body,'#273e50',side*(.7+n*.18),.31,-.39+n*.31,.29,.17,.35);}
}
  C(body,skin?'#fff2d3':'#fba844',0,1,-.56,.83,.23,.83).rotation.x=Math.PI/2;O(body,'#27354d',0,1,-.7,.37,.37,.12);for(let i=0;i<4;i++)tor(body,skin?'#f4e9cf':'#43b4cc',0,1,-.53-i*.07,.42,.045);if(skin){O(head,'#ec3237',.56,-.2,.48,.18,.18,.4);B(body,'#d9b43a',0,.84,.54,.85,.28,.16);B(body,'#fff4df',0,.86,.63,.15,.32,.1);tor(body,'#ffffff',-.52,.73,.39,.23,.12,0,0,0);tor(body,'#ef4540',-.52,.73,.42,.23,.08);}
  C(head,'#263743',0,.63,0,.075,.33,.075);O(head,'#38e7ef',0,.83,0,.18,.18,.18,true);
 }else if(id===44){
  C(body,'#c64636',0,.59,0,1.02,.23,.89);C(body,'#d39d3d',0,1.05,0,.57,1,.59);
  for(let i=0;i<5;i++){const coil=tor(body,i%2?'#d18b23':'#f1be40',0,.66+i*.17,0,.46,.095,Math.PI/2);coil.rotation.y=.07;}
  O(head,'#142738',0,-.1,0,1.32,1.15,.96);B(head,'#142738',0,-.1,.21,.96,.69,.62);O(head,'#112b40',0,-.1,.47,1.07,.68,.17);C(head,'#e64432',0,.52,0,1.34,.18,1.13);tor(head,'#d43c29',0,.72,0,.18,.065);
  for(const side of [-1,1]){face(side*.33,-.02,.43);O(body,'#172d45',side*.67,1.08,.08,.63,.38,.39);O(body,'#f74734',side*.88,1.12,.29,.75,.72,.68);O(body,'#da3425',side*.67,1.01,.52,.34,.39,.39);tor(body,'#e8ac34',side*.9,1.1,.59,.16,.045);C(body,'#f1bc44',side*.69,.92,.14,.44,.15,.43);}
 }else if(id===45){
  C(body,'#19354f',0,.87,0,1.1,1.0,.91);C(body,'#f5da9a',0,.62,0,1.12,.11,.93);C(body,'#c03e2e',0,.99,0,1.12,.075,.95);tor(body,'#f7ca48',0,.73,.48,.19,.06);C(head,'#fff1cb',0,-.1,0,1.22,.86,1.02);C(head,'#ed5234',0,-.44,0,1.26,.12,1.08);
  C(head,'#203347',0,.34,0,1.28,.39,1.08);for(let i=0;i<8;i++){const angle=i*Math.PI/4;const q=B(head,'#ffd46e',Math.sin(angle)*.51,.34,Math.cos(angle)*.47,.26,.27,.055);q.rotation.y=angle;}
  shape(head,'cone','#f65f3c',0,.71,0,1.65,.64,1.43);O(head,'#f6cb51',0,1.02,0,.24,.24,.24);for(const side of [-1,1]){face(side*.32,-.15,.51);O(body,'#18374e',side*.7,.98,.13,.48,.48,.5);O(body,'#f4c254',side*.77,.99,.38,.27,.29,.14);}
 }else{
  O(body,'#35a55d',0,.83,0,.98,.92,.76);O(head,'#f68e28',0,-.04,0,1.38,1.49,1.13);O(head,'#f9bf37',0,.42,0,1.19,.69,1.0);O(head,'#ffdb68',-.25,.49,.36,.46,.25,.16);O(head,'#92552a',0,.78,0,.44,.31,.34);for(const side of [-1,1]){const leaf=O(head,'#40aa56',side*.45,.65,0,.7,.24,.35);leaf.rotation.z=side*.25;face(side*.31,-.07,.5,.33);O(body,'#63bd57',side*.61,1.03,.14,.46,.46,.44);O(body,'#fff1c9',side*.79,1.08,.31,.4,.39,.39);}
  O(head,'#7c3f22',0,-.41,.51,.25,.11,.1);B(a,'#9a345d',0,.14,.06,1.48,.12,.67);O(a,'#d94b82',-.72,.17,.06,.43,.14,.67);O(a,'#d94b82',.72,.17,.06,.43,.14,.67);for(const x of [-.53,.53])for(const z of [-.24,.32]){const wheel=C(a,'#f3c25a',x,.04,z,.27,.12,.27);wheel.rotation.x=Math.PI/2;O(a,'#ad6937',x,.04,z+Math.sign(z)*.08,.12,.12,.04);}

 }
 if(evolved){C(body,'#f3c250',0,.47,0,1.18,.18,.95);for(let i=0;i<3;i++)O(head,palette.superColor,(i-1)*.36,.83+(.15*(i===1)),.29,.28,.28,.28,true);}
 const pose=(t,p={})=>{const phase=t*(p.walk?10:3),amp=p.walk?.34:.04;legs.forEach((l,i)=>l.rotation.x=Math.sin(phase+i*Math.PI)*amp);body.position.y=.045*Math.abs(Math.sin(phase));head.rotation.z=Math.sin(phase*.5)*.025;};
 gun.visible=false;return {a,body,head,gun,legs,detailMotion800:pose,animate701:t=>pose(t,{walk:true})};
}
function talkEventPanel912(id){
 const d=A.talkEvents.find(e=>e.id===id);if(!d)return;
 const e=A.talkEventState(profile,id),passed=A.day()-e.day,closed=passed>6;
 A.save('profile',profile);
 panel('talkEvent','Eventos • '+d.name,'<section class="page58"><div style="padding:20px;background:linear-gradient(120deg,#193b69,#492d75);border-radius:20px"><small>ESPECIAL • 7 DIAS</small><h2>'+d.name+'</h2><p>'+e.marks.length+' / 7 '+d.unit+' • '+(closed?'Encerrado':'Dia '+Math.min(7,1+Math.max(0,passed)))+'</p><div style="display:flex;flex-wrap:wrap;gap:8px">'+Array.from({length:7},(_,i)=>'<span style="padding:12px;border-radius:12px;background:'+(e.marks.includes(i)?'#317e9d':'#202840')+'">'+(e.marks.includes(i)?'✓':i<=passed?'Dia '+(i+1):'🔒')+'</span>').join('')+'</div></div><p>'+ (id==='radio'?'Passe a fita, pontue nas duas antenas e dê uma carona pelo cabo. Missões liberadas podem ser feitas até o fim do evento.':'Complete partidas, passe a boia e alcance checkpoints. Uma peça por missão liberada.')+'</p>'+d.rewards.map(([n,reward])=>'<div class="move"><b>'+n+' '+d.unit+' • '+reward+'</b><p>'+(e.claimed.includes(n)?'✓ Recebido':'Faltam '+Math.max(0,n-e.marks.length))+'</p></div>').join('')+button('mode:'+d.mode,'Selecionar '+A.mode(d.mode).name,'btn hot',closed)+'</section>');
}
function talkAction912(k,v){
 if(k==='talkEvent'){talkEventPanel912(v);return true;}
 if(k==='talkSuper'&&activeGame?.practice&&!activeGame.teamPractice&&!online){const p=activeGame.players[myId];p.talkInstantSuper=!p.talkInstantSuper;if(p.talkInstantSuper)p.ult=0;trialMenu651(p);return true;}
 return false;
}
const talkSlides912=slides88;slides88=()=>[...A.talkEvents.filter(e=>A.day()-A.talkEventState(profile,e.id).day<=6).map(e=>['talkEvent:'+e.id,'Evento • 7 dias',e.name,A.talkEventState(profile,e.id).marks.length+' / 7 '+e.unit,e.id==='radio'?'espaco-ai':'dojo-ai']),...talkSlides912()];
function talkTiles912(){return A.talkEvents.map(e=>button('talkEvent:'+e.id,'<div><small>EVENTO • 7 DIAS</small><h3>'+e.name+'</h3><p>'+A.talkEventState(profile,e.id).marks.length+'/7 '+e.unit+'</p></div>','tile54 t2')).join('')}
