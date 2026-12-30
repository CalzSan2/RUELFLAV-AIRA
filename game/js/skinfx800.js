'use strict';
// AIRA 8 • Elimination finishers are visual-only. The authoritative KO flash
// carries a compact skin token; there is no extra attack, reward, RNG or packet.
(()=>{
 const eligible=new Set(['Mítica','Lendária','Secreta','Mega Rara']);
 // Primary motion + contrasting secondary motif, designed for each skin's theme.
 // The key is the actual hero/skin index, not a global skin slot or rarity color.
 const catalog={
  0:{2:['constellation','star'],6:['wings','comet'],7:['comet','eruption'],8:['vortex','wings']},
  1:{2:['orbit','grid'],6:['rail','spark'],7:['orbit','pillars'],8:['pillars','petals']},
  2:{3:['crescent','star'],6:['petals','spiral'],7:['mushroom','dew'],8:['thorn','petals']},
  3:{3:['eruption','stone'],6:['bolt','eruption'],7:['serpent','pillars'],8:['bolt','eclipse']},
  4:{6:['vortex','orbit'],7:['clock','hourglass'],8:['crystal','snow']},
  5:{2:['constellation','orbit'],6:['pyramid','rune'],7:['sunburst','crown'],8:['flight','sunburst']},
  6:{6:['ink','slash'],7:['grid','castle'],8:['rune','fracture']},
  7:{6:['serpent','fang'],7:['rail','crown'],8:['spirit','rune']},
  8:{6:['stone','orbit'],7:['wind','flight'],8:['bolt','gate']},
  9:{6:['gate','pyramid'],7:['castle','pillars'],8:['castle','snow']},
  10:{6:['fan','feather'],7:['phoenix','eruption'],8:['feather','constellation']},
  11:{6:['race','bolt'],7:['race','sunburst'],8:['drift','crown'],9:['eclipse','slash']},
  12:{6:['hourglass','dew'],7:['clock','eclipse'],8:['hourglass','fracture']},
  13:{6:['pulse','spiral'],7:['bolt','crown'],8:['fracture','bolt']},
  14:{6:['jelly','dew'],7:['pearl','wave'],8:['snow','pearl']},
  15:{6:['signal','fracture'],7:['glitch','pulse'],8:['signal','constellation']},
  16:{6:['thorn','stone'],7:['fang','petals'],8:['fang','crown']},
  17:{6:['ink','rune'],7:['mushroom','crown'],8:['cascade','ink']},
  18:{6:['rune','comet'],7:['spirit','crown'],8:['abyss','spiral']},
  19:{3:['pulse','hazard'],4:['crown','eruption'],5:['eruption','rune'],6:['ash','spark']},
  20:{3:['abyss','crown'],4:['sunburst','orbit']},
  21:{3:['crystal','crown'],4:['serpent','constellation']},
  22:{3:['vortex','grid'],4:['fracture','hazard']},
  23:{3:['constellation','pulse'],4:['collapse','crown'],6:['paper','collapse']},
  24:{3:['circuit','grid'],4:['orbit','signal'],5:['paper','circuit']},
  25:{3:['crown','wave'],4:['wave','pearl'],5:['paper','wave']},
  26:{3:['disco','pulse'],4:['orbit','crown'],5:['paper','disco']},
  27:{3:['stitch','crown'],5:['slash','wave']},
  28:{3:['music','crown']},
  29:{3:['cloud','flight']},
  30:{3:['stone','eruption']},
  31:{3:['eclipse','aurora']},
  32:{3:['lagoon','dew']},
  33:{3:['sunburst','crystal'],5:['diamond','crown']},
  34:{3:['signal','wave'],4:['arcade','glitch'],5:['signal','crown']},
  36:{3:['aurora','constellation'],4:['crystal','orbit']}, // only when legitimately equipped
  37:{3:['archive','rune']},
  38:{1:['aurora','wings']},
  39:{4:['equalizer','disco'],5:['ronin','slash']},
  40:{3:['spirit','puppet'],4:['puppet','crown']}
 };
 const patterns=['orbit','constellation','comet','wings','crystal','petals','bolt','slash','spiral','crown','vortex','wave','grid','star','flight','rune'];
 const accents={bolt:'#fff2a0',sunburst:'#fff6b4',eclipse:'#e0e5ff',crescent:'#f1f4ff',eruption:'#ffd084',phoenix:'#ffe0a0',snow:'#d6f9ff',serpent:'#aaff98',pearl:'#fff1dc',crown:'#ffe8a0',paper:'#f4e9cb',ash:'#d7d3ca',ink:'#f3a777',grid:'#b8faff',signal:'#c0ffff',aurora:'#adffdb',spirit:'#e6f9ff',puppet:'#f5d1ac',wave:'#b8ffff',petals:'#ffe4f2',dew:'#d1ffef',thorn:'#c9ffa6',diamond:'#eee5ff',crystal:'#e7f7ff',hazard:'#dfff5c'};
 const tiers={'Mítica':.88,'Lendária':1.03,'Secreta':1.12,'Mega Rara':1.2};
 const tau=Math.PI*2,clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
 const codeFor=(hero,skin)=>hero*256+skin;
 const hex=(s,f)=>/^#[a-f\d]{6}$/i.test(s||'')?s:f;
 const colorMix=(a,b,i)=>i%3===0?'#fff7e8':i%2?b:a;
 function descriptor(hero,skin){
   if(!Number.isInteger(hero)||!Number.isInteger(skin)||skin<=0||skin>=256||!A.heroes[hero]||A.isRetiredHero?.(hero))return null;
   const look=A.looks(hero).find(l=>l.i===skin);
   if(!look||!eligible.has(look.tier))return null;
   const code=codeFor(hero,skin),seed=(Math.imul(code+17,2654435761)>>>0);
   const pair=catalog[hero]?.[skin]||[patterns[seed%patterns.length],patterns[((seed>>>8)+5)%patterns.length]];
   return {code,hero,skin,tier:look.tier,name:look.name,primary:pair[0],secondary:pair[1],color:hex(look.color,A.heroes[hero].color),accent:accents[pair[0]]||hex(A.heroes[hero].superColor,'#ffedbc'),duration:tiers[look.tier],seed};
 }
 const descriptorCache=new Map();
 function byCode(code){if(!Number.isInteger(code)||code<1||code>=A.heroes.length*256)return null;let d=descriptorCache.get(code);if(!d){d=descriptor(Math.floor(code/256),code%256);if(d)descriptorCache.set(code,d)}return d}
 A.skinKODescriptor800=descriptor;
 // Snapshot the bush state before the normal KO resets hidden flags.
 A.skinKOContext800=p=>p.hidden?{team:p.team,witnesses:(p.bushWitnesses||[]).filter(Number.isInteger).slice(0,32)}:null;
 A.skinKO800=(s,f,v,k,sight)=>{
   if(!f||!k||k.id===v.id||k.team===v.team||!s.players.includes(v)||v.bench||v.horde||v.boss)return false;
   const source=s.players.find(p=>p.id===k.id);
   if(!source||source.bench||source.horde||source.boss)return false;
   // Copied attacks remain the original owner's cosmetic; no stolen skin perks.
   const equipped=source.fantomPossession?.base||source,d=descriptor(equipped.hero,equipped.skin);
   if(!d)return false;
   // A single marker upgrades the existing generic KO; no new sequence numbers.
   Object.assign(f,{skinKO800:d.code,time:d.duration,koSource800:source.id});
   if(sight){f.koHidden800=true;f.koTeam800=sight.team;f.koWitnesses800=sight.witnesses}
   return true;
 };
 A.skinKOVisible800=(f,me,overview=false)=>!!me&&(overview||!f.koHidden800||me.id===f.koSource800||me.team===f.koTeam800||f.koWitnesses800?.includes(me.id));
 // All shapes use the engine's pooled primitives. Each motion has its own
 // spatial silhouette, not merely a different color. No particle leaves 2.4 m.
 function pose(kind,i,n,t,phase){
   const u=i/Math.max(1,n-1),a=phase+i*tau/n,e=1-(1-t)**3,sin=Math.sin,cos=Math.cos;
   const lift=sin(Math.PI*t),fade=Math.max(.02,1-t),r=.32+1.85*e;
   let x=cos(a)*r,z=sin(a)*r,y=.24+lift*.9,k='gem',sx=.23,sy=.38,sz=.23,rx=0,ry=-a,rz=t*4+a;
   const circle=(q,rad,up)=>{x=cos(q)*rad;z=sin(q)*rad;y=up};
   const ray=(q,rad,up)=>{circle(q,rad,up);k='box';sx=.085;sy=.11;sz=.55+.25*e;ry=Math.PI/2-q;rz=0};
   switch(kind){
    case 'constellation':{const q=phase+i*2.399;circle(q,(.45+(i%3)*.52)*(.7+e*.55),.55+lift*(.6+i%2*.55));k='gem';sx=sz=.15;sy=.23;rz=0;break}
    case 'star':case 'sunburst':{const q=phase+Math.floor(i/2)*tau/Math.ceil(n/2);ray(q,(kind==='star'?.58:1.1)+e*(.8+i%2*.38),.25+lift*.65);if(i%2){k='gem';sx=sz=.18;sy=.32}break}
    case 'comet':case 'flight':{const q=phase+u*.45;circle(q,(.25+u*1.5)*e,.22+lift*.8+u*.8);k=i%3?'box':'gem';sx=.14;sy=.15;sz=.5+u*.55;ry=Math.PI/2-q;rz=-.3;break}
    case 'wings':case 'phoenix':case 'feather':{const side=i%2?1:-1,v=(Math.floor(i/2)+.5)/Math.ceil(n/2),xx=side*v*(.6+1.7*e);x=cos(phase)*xx;z=sin(phase)*xx+.28*v*v;y=.45+lift*(.8+v*.75);k=kind==='phoenix'?'cone':'box';sx=.22;sy=.8*(1-v*.45);sz=.1;rz=-side*(.4+v);ry=-phase;break}
    case 'orbit':case 'pearl':{const q=a+t*2.7;circle(q,(i%2?.65:1.3)*(.7+e*.7),.25+lift*(i%2?1.35:.55));k=kind==='pearl'?'orb':'box';sx=sz=kind==='pearl'?.28:.35;sy=kind==='pearl'?.28:.09;rz=0;ry=-q;break}
    case 'rail':case 'race':case 'drift':{const lane=(i%2?1:-1)*.55,d=(u-.5)*4*e;const bend=kind==='drift'?sin(u*Math.PI)*.55:0;x=cos(phase)*d-sin(phase)*(lane+bend);z=sin(phase)*d+cos(phase)*(lane+bend);y=.16+lift*.28;k='box';sx=.7;sy=.07;sz=.15;ry=-phase;rz=0;break}
    case 'pillars':case 'stone':case 'castle':{circle(a,.45+e*(kind==='castle'?1.25:1.0),.2+lift*(.5+i%3*.23));k='box';sx=sz=kind==='stone'?.36:.22;sy=(kind==='castle'?1.05:.7)*(i%2?.73:1.0);rx=0;rz=0;break}
    case 'crescent':case 'eclipse':{const q=phase-tau*.29+u*tau*.58;circle(q,1.15+.55*e,.45+sin(u*Math.PI)*.8+lift*.22);k='orb';sx=.27;sy=.18;sz=.16;rz=0;if(kind==='eclipse'&&i%3===0){circle(q,.6+.18*e,.62+lift*.25);k='gem'}break}
    case 'petals':case 'ink':case 'dew':case 'lagoon':{const q=a+.25*t;circle(q,r*(.7+i%3*.12),.12+lift*(kind==='dew'?1.25:.58));k='orb';sx=.37;sy=kind==='dew'?.29:.09;sz=.22;ry=-q;rx=.6*lift;rz=.2*t;break}
    case 'mushroom':case 'cloud':{const q=a*.9;circle(q,(.28+u*.85)*e,.3+e*.9+sin(u*Math.PI)*.45);k='orb';sx=sz=.38;sy=.23;rz=0;break}
    case 'thorn':case 'fang':case 'eruption':case 'ash':{const q=a+.4*t;circle(q,r*(kind==='ash'?.8:.58),.18+lift*(kind==='eruption'?1.6:kind==='ash'?.92:.75));k=kind==='ash'?'box':'cone';sx=sz=kind==='ash'?.17:.24;sy=kind==='ash'?.16:.7;rx=.45*cos(q);rz=.45*sin(q);break}
    case 'bolt':case 'fracture':case 'circuit':case 'signal':{const q=phase+Math.floor(i/4)*tau/Math.ceil(n/4),step=(i%4+1)*.48*e,off=(i%2?1:-1)*.24;x=cos(q)*step-sin(q)*off;z=sin(q)*step+cos(q)*off;y=.15+lift*(kind==='signal'?.75+i%4*.13:.3);k='box';sx=.11;sy=.1;sz=.56;ry=Math.PI/2-q+(i%2?.48:-.48);rz=0;break}
    case 'serpent':case 'wind':case 'spiral':case 'vortex':case 'abyss':{const q=phase+u*tau*(kind==='serpent'?1.05:1.8)+t*3.5,rr=kind==='vortex'||kind==='abyss'?(.45+u*1.4)*(1-.5*e):(.3+u*1.55)*e;circle(q,rr,.12+u*1.15*lift);k=kind==='serpent'?'orb':'gem';sx=.19;sy=.35;sz=.32;ry=-q;rz=.45;break}
    case 'clock':case 'rune':case 'hazard':{const q=phase+i*tau/n+(kind==='clock'?t*.75:0);ray(q,1.15+.5*e,.1+lift*.25);sx=.13;sz=i%3?.30:.54;k=i%3?'box':'gem';break}
    case 'hourglass':{const q=a+t*1.5,rr=(.15+Math.abs(u-.5)*2.3)*(.75+e*.25);circle(q,rr,.2+u*1.25*lift);k='orb';sx=sy=sz=.14;rz=0;break}
    case 'crystal':case 'diamond':{const q=a+t*.5;circle(q,.42+e*1.42,.2+lift*(.6+i%3*.26));k='gem';sx=sz=kind==='diamond'?.34:.23;sy=.7;rz=.18*sin(q);rx=.18*cos(q);break}
    case 'pyramid':case 'gate':{const row=i%3-1,d=(Math.floor(i/3)-Math.ceil(n/6)+.5)*.58;const xx=row*.65;x=cos(phase)*xx-sin(phase)*d;z=sin(phase)*xx+cos(phase)*d;y=.16+lift*(kind==='gate'?.8:.45);k=kind==='gate'?'box':'cone';sx=sz=.48;sy=kind==='gate'?.77:.65;ry=-phase;rz=0;break}
    case 'grid':case 'glitch':case 'arcade':case 'archive':case 'paper':{const q=a+(kind==='paper'?t*2:0);circle(q,r*(.6+i%2*.25),.2+lift*(.6+i%3*.18));k='box';sx=kind==='archive'?.42:.32;sy=kind==='paper'?.04:kind==='archive'?.35:.18;sz=kind==='paper'?.55:.21;ry=-q;rx=kind==='paper'?t*5+i:.2;rz=kind==='glitch'?i%4*.8:t*1.5;break}
    case 'slash':case 'ronin':case 'stitch':{const q=phase+u*Math.PI*.72;ray(q,.35+e*1.6,.35+lift*(.3+u*.5));sx=.10;sy=.19;sz=.75;rz=kind==='stitch'?Math.PI/2*t:-.4;break}
    case 'spirit':case 'puppet':{const q=a+t*.8;circle(q,.65+e*.65,.15+e*(.8+u*.6));k=i%3?'orb':'box';sx=.18;sy=i%3?.27:kind==='puppet'?.8:.44;sz=.18;rz=kind==='puppet'?i%2*.4:t*.6;break}
    case 'snow':{const q=phase+Math.floor(i/2)*tau/Math.ceil(n/2);ray(q,i%2?(.5+.6*e):(1+e*.85),.16+lift*.22);sx=.1;sz=i%2?.38:.62;break}
    case 'fan':{const q=phase-Math.PI*.38+u*Math.PI*.76;circle(q,.35+1.8*e,.33+lift*(.4+u*.6));k='gem';sx=.26;sy=.62;sz=.11;rz=-.6+u*1.2;break}
    case 'pulse':case 'disco':case 'music':case 'equalizer':{const q=a;circle(q,.55+e*1.18,.12+lift*(.2+((i*7)%5)*.22));k=kind==='music'?'orb':'box';sx=.2;sy=.3+(i%4)*.14;sz=.20;rz=0;break}
    case 'jelly':{const q=a+.3*sin(t*tau+u*5);circle(q,.42+e*.7,.18+lift*(.3+u*.85));k='orb';sx=sz=.19;sy=.45;rx=.45*sin(q);rz=.45*cos(q);break}
    case 'wave':case 'cascade':case 'aurora':{const xx=(u-.5)*3.6*e,zz=sin(u*tau+t*3)*.42;x=cos(phase)*xx-sin(phase)*zz;z=sin(phase)*xx+cos(phase)*zz;y=.14+lift*(kind==='aurora'?1.3:kind==='cascade'?.8:.36)+.15*sin(u*tau);k=kind==='aurora'?'gem':'orb';sx=.28;sy=kind==='aurora'?.62:.16;sz=.38;ry=-phase;rz=.3*cos(u*tau);break}
    case 'crown':{const q=a;circle(q,.65+e*.62,.35+lift*(i%2?.64:.92));k=i%2?'gem':'cone';sx=sz=.24;sy=i%2?.24:.48;rz=0;break}
    case 'collapse':{const q=a+t*1.4;circle(q,1.95*(1-e)+.15,.24+lift*.35);k='box';sx=sy=sz=.3;break}
    default:{ray(a,r,.2+lift*.5);break}
   }
   // Bound all particles in the local world, preserve readable team circles.
   const dist=Math.hypot(x,z);if(dist>2.25){x*=2.25/dist;z*=2.25/dist}
   const shrink=fade*(.75+.25*lift);
   return [k,x,clamp(y,.06,2.35),z,sx*shrink,sy*shrink,sz*shrink,rx,ry,rz];
 }
 A.skinKOParticles800=(f,low,emit)=>{
   const d=byCode(f.skinKO800);if(!d||!(f.time>0))return false;
   const t=clamp(1-f.time/d.duration,0,1),p=(d.seed%6283)/1000;
   const count=low?6+(d.seed%2):11+(d.seed%3),extra=low?3:5+(d.seed>>>5)%3;
   for(let i=0;i<count+extra;i++){
     const second=i>=count,j=second?i-count:i,n=second?extra:count;
     const localT=second?clamp(t*.94+.06,0,1):t;
     const kind=second?d.secondary:d.primary;
     const [shape,x,y,z,sx,sy,sz,rx,ry,rz]=pose(kind,j,n,localT,p+(second?.83:0));
     const c=colorMix(d.color,d.accent,i);
     emit(i,shape,c,x,y,z,sx,sy,sz,rx,ry,rz);
   }
   return true;
 };
 A.skinKODraw3D800=(f,object,low)=>A.skinKOParticles800(f,low,(i,k,col,x,y,z,sx,sy,sz,rx,ry,rz)=>{
   const o=object('skinKO800-'+f.id+'-'+i,k,col,f.x+x,y,f.z+z,1,true);o.scale.set(sx,sy,sz);o.rotation.set(rx,ry,rz);
 });
 A.skinKODraw2D800=(f,c,X,Z,k,low)=>{
   c.save();c.globalAlpha=clamp(f.time/.25,0,1)*.88;
   const result=A.skinKOParticles800(f,low,(i,shape,col,x,y,z,sx,sy,sz,rx,ry,rz)=>{
     const px=X(f.x+x,f.z+z),py=Z(f.z+z,f.x+x)-k*y*.42,hx=Math.max(1,k*sx*.57),hy=Math.max(1,k*Math.max(sy,sz*.6)*.58);
     c.save();c.translate(px,py);c.rotate(-ry+rz*.7+rx*.24);c.fillStyle=col;c.beginPath();
     if(shape==='orb')c.ellipse(0,0,hx,hy,0,0,tau);
     else if(shape==='box')c.rect(-hx,-hy,2*hx,2*hy);
     else if(shape==='cone'){c.moveTo(0,-hy);c.lineTo(hx,hy);c.lineTo(-hx,hy);c.closePath()}
     else{c.moveTo(0,-hy);c.lineTo(hx,0);c.lineTo(0,hy);c.lineTo(-hx,0);c.closePath()}
     c.fill();c.restore();
   });c.restore();return result;
 };
})();
