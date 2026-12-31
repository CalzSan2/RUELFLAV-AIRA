'use strict';
// AIRA 8.0.3 • Original, short procedural sound effects only. The radio is
// untouched; this bus uses its existing unlocked AudioContext and SFX slider.
// All combat cues come from authoritative events, with an old-server fallback.
const combatAudio803=(()=>{
 const names=['laser','blaster','seed','flame','arcane','solar','lob','toxin','element','slam','egg','melee','clock','electric','bubble','glitch','bite','splash','shadow','flame','lob','lob','blaster','wave','lob','lob','orbit','needle','drum','wind','slam','lantern','water','crystal','glitch','lob','comet','essence','moth','protein','spectral','dede'];
 const allowed=new Set(['attack','impact','super','land','kick','goal','gear','whistle']);
 let bus=null,master=null,ctx=null,noiseBuffer=null,lastSeq=-1,lastT=-1,legacy=null,rate=[],lastByActor=new Map(),nodeCount=0,countLast=0,countKey=null;
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),pitch=(hero)=>1+((Math.max(0,hero)%7)-3)*.035+Math.floor(Math.max(0,hero)/7)*.012;
 function context(){try{return typeof ac!=='undefined'?ac:null;}catch{return null;}}
 function volume(){try{return clamp(Number(settings.sfx)||0,0,100)/100;}catch{return 0;}}
 function enabled(){const c=context();return !!c&&c.state==='running'&&volume()>0&&(typeof document==='undefined'||!document.hidden);}
 function getBus(){const c=context();if(!c||c.state!=='running')return null;if(ctx!==c||!bus){ctx=c;bus=typeof c.createDynamicsCompressor==='function'?c.createDynamicsCompressor():c.createGain();master=c.createGain();if(bus.threshold){bus.threshold.value=-22;bus.knee.value=18;bus.ratio.value=5;bus.attack.value=.004;bus.release.value=.12;}bus.connect(master).connect(c.destination);noiseBuffer=null;rate=[];nodeCount=0;}
  master.gain.setTargetAtTime(volume()*.57,c.currentTime,.018);return bus;
 }
 function noiseSource(){if(!noiseBuffer){const n=Math.floor(ctx.sampleRate*.72);noiseBuffer=ctx.createBuffer(1,n,ctx.sampleRate);const arr=noiseBuffer.getChannelData(0);let seed=0x17a31d;for(let i=0;i<n;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;arr[i]=(seed/4294967296*2-1)*.83;}}const o=ctx.createBufferSource();o.buffer=noiseBuffer;return o;}
 function envelope(g,t,d,a,attack=.004){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,a),t+Math.min(attack,d*.26));g.gain.exponentialRampToValueAtTime(.0001,t+d);}
 function tonal(out,t,type,f1,f2,d,a,attack=.004){if(nodeCount>=86)return;const o=ctx.createOscillator(),g=ctx.createGain();nodeCount++;o.onended=()=>{nodeCount=Math.max(0,nodeCount-1);o.disconnect();g.disconnect();};o.type=type;o.frequency.setValueAtTime(Math.max(30,f1),t);o.frequency.exponentialRampToValueAtTime(Math.max(30,f2),t+d);envelope(g,t,d,a,attack);o.connect(g).connect(out);o.start(t);o.stop(t+d+.012);}
 function noise(out,t,type,f1,f2,d,a,q=.82,attack=.004){if(nodeCount>=86)return;const o=noiseSource(),g=ctx.createGain(),b=ctx.createBiquadFilter();nodeCount++;o.onended=()=>{nodeCount=Math.max(0,nodeCount-1);o.disconnect();b.disconnect();g.disconnect();};b.type=type;b.Q.value=q;b.frequency.setValueAtTime(clamp(f1,45,7500),t);b.frequency.exponentialRampToValueAtTime(clamp(f2,45,7500),t+d);envelope(g,t,d,a,attack);o.connect(b).connect(g).connect(out);o.start(t,0);o.stop(t+d+.012);}
 function pow(o,t,p=1,heavy=false){tonal(o,t,'triangle',heavy?150*p:225*p,heavy?48:83,.11,.19);noise(o,t,'lowpass',heavy?1300:2300,heavy?310:520,heavy?.145:.075,.26);if(heavy)tonal(o,t+.012,'sine',80,42,.19,.13);}
 function fizz(o,t,p=1){noise(o,t,'bandpass',2400*p,710*p,.115,.18,1.6,.006);tonal(o,t,'sine',380*p,158*p,.08,.08);}
 function water(o,t,p=1,heavy=false){noise(o,t,'bandpass',heavy?1700:2700,430,.16,.18,1.25,.007);tonal(o,t,'sine',high(460*p),190*p,.106,.13);tonal(o,t+.05,'sine',220*p,122,.064,.07);}
 const high=x=>clamp(x,80,4200);
 function whoosh(o,t,p=1,heavy=false){noise(o,t,'bandpass',heavy?500*p:980*p,heavy?2800*p:4300*p,.17,.18,1.0,.025);tonal(o,t,'sine',220*p,high(550*p),.125,.063,.016);}
 function spark(o,t,p=1){noise(o,t,'bandpass',4200*p,1450*p,.082,.15,1.3);tonal(o,t,'triangle',high(1150*p),high(370*p),.067,.09);}
 function ghost(o,t,p=1,heavy=false){tonal(o,t,'sine',440*p,170*p,heavy?.32:.18,.13,.038);noise(o,t,'bandpass',880*p,1600*p,heavy?.29:.14,.10,3,.037);if(heavy)tonal(o,t+.045,'triangle',190*p,67,.18,.08,.02);}
 function category(e){const h=Number.isInteger(e.h)?e.h:0;let n=names[h]||'arcane';if(h===8)n=['water','slam','flame','wind'][e.f|0]||'element';if(h===7&&e.f===0)n='toxinMelee';if(h===11&&e.f===1)n='wind';return n;}
 // Each hero has its own short attack/ultimate/acessory timbre and cadence.
 // waveform, attack sweep, decay, super sweep, super transient duration, rhythm.
 const signatures=[
 ['triangle',1860,340,.072,1010,218,.19,1],['square',640,110,.085,270,54,.23,3],['sine',720,280,.058,470,930,.21,2],['sawtooth',420,90,.136,183,43,.26,4],
 ['triangle',760,1160,.104,920,180,.27,2],['sine',1390,520,.09,1200,450,.23,3],['triangle',380,660,.079,600,175,.18,2],['sine',515,180,.11,285,98,.25,3],
 ['triangle',930,340,.083,880,150,.24,4],['triangle',190,48,.095,130,34,.22,2],['sine',340,188,.119,540,220,.18,3],['sawtooth',225,73,.082,410,84,.21,2],
 ['square',1040,540,.043,470,147,.26,4],['triangle',1510,280,.076,1280,112,.25,3],['sine',420,1220,.107,560,138,.19,2],['square',255,1100,.052,360,90,.24,4],
 ['triangle',135,58,.10,175,39,.33,2],['sine',800,260,.106,480,220,.18,3],['triangle',560,115,.135,310,52,.27,2],['sawtooth',310,91,.11,175,62,.24,3],
 ['square',760,290,.068,880,180,.24,2],['square',520,162,.087,390,62,.26,3],['triangle',610,111,.105,230,47,.29,2],['sine',1080,455,.08,690,200,.23,3],
 ['triangle',1770,410,.088,960,280,.21,4],['sine',960,1250,.115,730,320,.27,4],['triangle',720,360,.124,400,77,.18,2],['triangle',2100,420,.049,540,100,.19,3],
 ['sine',180,66,.12,210,43,.30,4],['sine',260,810,.14,460,125,.28,2],['triangle',150,44,.095,110,36,.35,2],['sine',960,480,.14,740,225,.24,3],
 ['sine',635,240,.106,420,135,.25,2],['triangle',1350,690,.104,1080,190,.27,4],['square',410,1720,.061,500,80,.21,3],['sine',845,310,.11,690,110,.20,2],
 ['triangle',1050,240,.08,520,80,.28,4],['sine',520,90,.148,460,49,.32,3],['sine',1270,410,.087,680,200,.18,2],['triangle',265,65,.071,180,44,.25,3],['sine',610,173,.174,385,58,.36,4],['triangle',790,117,.085,235,49,.28,3]
 ];
 function heroVoice(o,t,e,kind){
  const v=signatures[e.h]||signatures[0],[wave,a,b,d,u,z,du,r]=v;
  if(kind==='attack'){tonal(o,t+.007,wave,a,b,d,.085,.003);if(r>=3)noise(o,t+.021,'bandpass',Math.min(6500,a*2.4),Math.max(100,b*.9),.065,.055,1.2);}
  else if(kind==='super'){tonal(o,t+.022,wave,u,z,du,.12,.009);for(let i=1;i<Math.min(r,4);i++)tonal(o,t+.046*i,'triangle',Math.max(45,u/(1+i*.27)),Math.max(32,z/(1+i*.12)),Math.min(.11,du*.47),.055,.008);}
  else {tonal(o,t,'triangle',a*.72,Math.max(35,b*.84),.095,.13,.008);noise(o,t+.025,'bandpass',Math.min(4800,u*1.7),Math.max(95,z*1.3),.095,.09,1.2);tonal(o,t+.075,wave,u*.86,Math.max(34,z*.9),.08,.08,.012);}
 }
 function countdownNumber(s){if(!s||s.practice||s.penalties||s.winner!=null||s.breakTime>0||s.goalPause>0||![2,3,19,20,21,22,23,24].includes(s.mode))return 0;const n=Math.ceil(s.left);return n>=1&&n<=5?n:0;}
 function countdown(s){
  const n=countdownNumber(s),key=[s.mode,s.round,s.footballPhase,s.sports?.overtime,s.reactor?.sudden].join('/');
  const newPeriod=countKey!==null&&countKey!==key;
  if(newPeriod&&countLast===1&&enabled()){const o=getBus(),t=ctx.currentTime+.006;tonal(o,t,'triangle',280,95,.27,.18,.005);noise(o,t,'bandpass',880,240,.26,.12,1.1,.005);}
  if(countKey!==key){countLast=0;countKey=key;}
  if(n&&n!==countLast&&enabled()){const o=getBus(),t=ctx.currentTime+.004;tonal(o,t,'square',n===1?1050:740,n===1?880:610,.096,.065,.004);tonal(o,t+.012,'sine',n===1?530:420,340,.088,.055);}
  if(!n&&countLast===1&&enabled()&&(s.left<=.1||s.winner!=null)){const o=getBus(),t=ctx.currentTime+.006;tonal(o,t,'triangle',280,95,.27,.18,.005);noise(o,t,'bandpass',880,240,.26,.12,1.1,.005);}
  countLast=n;
 }
 function playAttack(out,t,e){const n=category(e),p=pitch(e.h);if(e.b==='possess'){ghost(out,t,p,true);return;}if(e.b==='lob'||n==='lob'){whoosh(out,t,p);tonal(out,t,'triangle',210*p,290*p,.045,.11);return;}if(e.b==='blast'){pow(out,t,p,true);return;}
  switch(n){
   case 'laser':tonal(out,t,'triangle',1600*p,290*p,.08,.14);noise(out,t,'highpass',3450,1850,.043,.09);break;
   case 'blaster':pow(out,t,p);tonal(out,t+.025,'triangle',460*p,120*p,.08,.095);break;
   case 'seed':tonal(out,t,'sine',560*p,185*p,.065,.18);noise(out,t,'bandpass',1200,580,.045,.09);break;
   case 'flame':noise(out,t,'lowpass',1900*p,580*p,.16,.24,.58,.008);tonal(out,t,'triangle',250*p,82,.11,.09);break;
   case 'arcane':tonal(out,t,'triangle',740*p,420*p,.15,.13,.012);noise(out,t,'bandpass',1350,2600,.075,.08,2.3);break;
   case 'solar':tonal(out,t,'sine',1150*p,560*p,.12,.15);noise(out,t,'bandpass',3400,1500,.08,.09);break;
   case 'toxin':fizz(out,t,p);break;case 'toxinMelee':fizz(out,t,p);pow(out,t+.016,p,false);break;
   case 'slam':case 'melee':pow(out,t,p,false);noise(out,t,'bandpass',1100*p,420,.065,.10);break;
   case 'egg':whoosh(out,t,p);tonal(out,t,'sine',310*p,160*p,.084,.11);break;
   case 'clock':tonal(out,t,'triangle',830*p,290*p,.052,.12);noise(out,t+.025,'highpass',2600,1800,.037,.10);break;
   case 'electric':spark(out,t,p);tonal(out,t,'square',480*p,210*p,.038,.045);break;
   case 'bubble':tonal(out,t,'sine',380*p,980*p,.096,.13,.008);tonal(out,t+.065,'sine',800*p,240*p,.055,.10);break;
   case 'glitch':tonal(out,t,'square',290*p,1030*p,.052,.05);spark(out,t+.027,p);break;
   case 'bite':pow(out,t,p,false);tonal(out,t+.033,'triangle',180*p,62,.094,.10);break;
   case 'splash':case 'water':water(out,t,p);break;
   case 'shadow':case 'spectral':case 'essence':ghost(out,t,p);break;
   case 'wave':whoosh(out,t,p,true);pow(out,t+.045,p,false);break;
   case 'orbit':noise(out,t,'bandpass',1100*p,2600*p,.13,.12,.85,.02);tonal(out,t,'triangle',350*p,710*p,.11,.09);break;
   case 'needle':noise(out,t,'highpass',3800,1700,.095,.14,1.25,.008);tonal(out,t,'triangle',1050*p,350*p,.07,.07);break;
   case 'drum':tonal(out,t,'sine',170*p,65*p,.105,.22);noise(out,t,'bandpass',1550,620,.058,.12);break;
   case 'wind':whoosh(out,t,p);break;
   case 'lantern':case 'moth':tonal(out,t,'sine',810*p,450*p,.14,.13,.012);noise(out,t,'bandpass',3400,2100,.07,.055,3);break;
   case 'crystal':spark(out,t,p);tonal(out,t,'sine',1510*p,790*p,.12,.085);break;
   case 'comet':whoosh(out,t,p);tonal(out,t,'triangle',830*p,330*p,.13,.10);break;
   case 'dede':tonal(out,t,'triangle',720*p,215*p,.07,.12);noise(out,t,'bandpass',2400,780,.055,.14,1.2);tonal(out,t+.055,'triangle',585*p,147*p,.072,.115);noise(out,t+.055,'bandpass',2050,540,.056,.13,1.1);break;
   case 'protein':pow(out,t,p,false);noise(out,t,'bandpass',900,2200,.063,.1);break;
   default:pow(out,t,p);break;
  }
 }
 function playImpact(o,t,e){const n=category(e),p=pitch(e.h);
  if(e.b==='armor'){spark(o,t,p);tonal(o,t,'triangle',760,320,.10,.11);return;}
  if(e.b==='box'){pow(o,t,p,false);noise(o,t,'bandpass',1000,390,.08,.14);return;}
  if(['water','splash','bubble','egg'].includes(n)){water(o,t,p);return;}
  if(['electric','crystal','solar','glitch','needle','laser'].includes(n)){spark(o,t,p);pow(o,t+.01,p,false);return;}
  if(['flame','blaster','slam','bite','protein'].includes(n)){pow(o,t,p,true);return;}
  if(['toxin','toxinMelee','spectral','essence','shadow','arcane','comet','lantern'].includes(n)){fizz(o,t,p);tonal(o,t,'triangle',340*p,95,.08,.10);return;}
  pow(o,t,p,false);
 }
 function playLand(o,t,e){const n=category(e),p=pitch(e.h);if(e.b==='splash'||e.b==='egg'||['water','splash','bubble'].includes(n)){pow(o,t,p,true);water(o,t+.023,p,true);return;}
  if(e.b==='heal'){tonal(o,t,'sine',430*p,790*p,.18,.14,.025);noise(o,t,'bandpass',2100,3200,.18,.08,2,.03);return;}
  if(e.b==='terminal'){pow(o,t,p,true);spark(o,t+.04,p);return;}
  pow(o,t,p,true);noise(o,t+.032,'lowpass',1150,160,.24,.12,.85,.008);if(['crystal','comet','arcane'].includes(n))spark(o,t+.05,p);
 }
 function playSuper(o,t,e){const n=category(e),p=pitch(e.h);
  if(n==='dede'){whoosh(o,t,p,true);pow(o,t+.04,p,true);pow(o,t+.11,p,true);tonal(o,t+.12,'sine',132*p,39,.28,.145,.008);}
  else if(['water','splash','bubble'].includes(n)){whoosh(o,t,p,true);water(o,t+.055,p,true);pow(o,t+.08,p,true);}
  else if(['spectral','shadow','essence','arcane','comet','moth','lantern'].includes(n)){ghost(o,t,p,true);pow(o,t+.09,p,true);spark(o,t+.12,p);}
  else if(['electric','glitch','solar','crystal','laser'].includes(n)){spark(o,t,p);noise(o,t+.055,'bandpass',5400,1800,.20,.12,1.2,.01);pow(o,t+.08,p,true);}
  else if(['wind','orbit','needle','wave'].includes(n)){whoosh(o,t,p,true);pow(o,t+.09,p,true);}
  else{tonal(o,t,'triangle',290*p,100*p,.18,.12,.026);pow(o,t+.06,p,true);noise(o,t+.09,'lowpass',1700,310,.25,.20);}
  if(e.u)tonal(o,t+.095,'sine',230*p,54,.23,.11,.014);
 }
 function playKick(o,t,e){const pass=e.b==='pass',cross=e.b==='cross';tonal(o,t,'sine',pass?115:cross?133:147,pass?70:53,.095,pass?.20:.27);noise(o,t,'bandpass',pass?720:900,255,pass?.064:.089,pass?.20:.28,.68);tonal(o,t+.012,'triangle',pass?170:232,78,.042,.078);if(cross)noise(o,t+.035,'highpass',2000,1400,.075,.06,.6,.015);}
 function playGoal(o,t){pow(o,t,1,true);noise(o,t+.045,'bandpass',700,1500,.24,.11,1.4,.018);tonal(o,t+.065,'sine',420,255,.18,.085,.012);}
 function emit(e,me){if(!enabled())return false;const input=getBus();if(!input)return false;const dist=Math.hypot(e.x-(me?.x??e.x),e.z-(me?.z??e.z)),mine=e.a===me?.id||e.v===me?.id;const audible=e.k==='whistle'?.78:mine?1:Math.pow(Math.max(0,1-dist/(e.k==='super'||e.k==='goal'?21:16)),1.1)*.68;if(audible<.07)return false;
  const t=ctx.currentTime,actorKey=e.k+'/'+e.a+'/'+(e.k==='impact'?e.v??-1:'');const gate=e.k==='attack'?.065:e.k==='impact'?.085:e.k==='land'?.08:0;const before=lastByActor.get(actorKey)??-10;if(gate&&t-before<gate)return false;
  rate=rate.filter(v=>t-v<.36);if(rate.length>=(mine||e.k==='kick'||e.k==='super'?19:11))return false;rate.push(t);lastByActor.set(actorKey,t);if(lastByActor.size>128)for(const [k,v] of lastByActor)if(t-v>2)lastByActor.delete(k);
  const out=ctx.createGain();out.gain.value=audible;let pan=null;if(typeof ctx.createStereoPanner==='function'){pan=ctx.createStereoPanner();pan.pan.value=mine?0:clamp((e.x-(me?.x??e.x))/12,-.60,.60);out.connect(pan).connect(input);}else out.connect(input);
  const when=t+.006;if(e.k==='attack'){playAttack(out,when,e);heroVoice(out,when,e,'attack')}else if(e.k==='impact')playImpact(out,when,e);else if(e.k==='land')playLand(out,when,e);else if(e.k==='super'){playSuper(out,when,e);heroVoice(out,when,e,'super')}else if(e.k==='gear')heroVoice(out,when,e,'gear');else if(e.k==='kick')playKick(out,when,e);else if(e.k==='goal')playGoal(out,when);else if(e.k==='whistle'){tonal(out,when,'sine',2300,2700,.19,.16,.008);tonal(out,when+.012,'triangle',3200,3000,.17,.08,.008);noise(out,when,'bandpass',2900,3600,.19,.065,2.6);}
  setTimeout(()=>{try{out.disconnect();pan?.disconnect();}catch{}},650);return true;
 }
 function valid(e){return e&&Number.isSafeInteger(e.i)&&e.i>0&&allowed.has(e.k)&&Number.isFinite(e.t)&&Number.isFinite(e.x)&&Number.isFinite(e.z);}
 function legacyEvents(s,me){const out=[],ps=new Map((s.players||[]).map(p=>[p.id,{shots:p.shotIndex||0,casts:p.casts||0,hero:p.hero,form:p.form,deaths:p.deaths||0,gear:p.gear||0,x:p.x,z:p.z}])),fx=new Set((s.fx||[]).map(q=>q.id)),drops=new Map((s.drops||[]).map(q=>[q.id,q]));
  const b=s.ball||{},ball={owner:b.owner,sender:b.sender,vx:b.vx||0,vz:b.vz||0},state={ps,fx,drops,ball,score:(s.score||[]).join('/'),penTurn:s.penalties?.turn,penFlight:!!s.penalties?.flying};
  if(legacy){for(const p of s.players||[]){const old=legacy.ps.get(p.id);if(!old||old.deaths!==(p.deaths||0))continue;if((p.shotIndex||0)>old.shots)out.push({k:'attack',h:p.hero,a:p.id,x:p.x,z:p.z,f:p.form});if((p.casts||0)>old.casts)out.push({k:'super',h:p.cast54?.id??p.hero,a:p.id,x:p.x,z:p.z,f:p.form,u:p.cast54?.boost});if((p.gear||0)>old.gear+.2)out.push({k:'gear',h:p.hero,a:p.id,x:p.x,z:p.z,f:p.form});}
   for(const q of s.fx||[])if(!legacy.fx.has(q.id)&&q.source!=null&&q.damage>0){const p=ps.get(q.source);out.push({k:'impact',h:p?.hero,a:q.source,v:q.target,x:q.x,z:q.z,f:p?.form});}
   if(s.mode===2){if(state.score!==legacy.score&&s.lastGoal!=null)out.push({k:'goal',x:s.ball.x,z:s.ball.z,a:s.goalScorer??-1});const old=legacy.ball;if(old.owner!=null&&old.owner>=0&&b.owner<0&&b.sender===old.owner&&Math.hypot(ball.vx,ball.vz)>4){const p=ps.get(old.owner);out.push({k:'kick',h:p?.hero,a:old.owner,x:b.x,z:b.z,b:'shot'});}if(s.penalties?.flying&&!legacy.penFlight){const p=ps.get(s.penalties.shooter);out.push({k:'kick',h:p?.hero,a:s.penalties.shooter,x:b.x,z:b.z,b:'penalty'});}}
  }legacy=state;return out;
 }
 function observe(s,me){if(!s||!Number.isFinite(s.t))return;countdown(s);if(s.t<lastT-.08){lastSeq=-1;legacy=null;lastByActor.clear();rate=[];}lastT=s.t;
  let list=[];if(Number.isSafeInteger(s.audioSeq803)||Array.isArray(s.audio803)){
   const events=(Array.isArray(s.audio803)?s.audio803:[]).filter(valid).sort((a,b)=>a.i-b.i);for(const e of events)if(e.i>lastSeq){lastSeq=e.i;if(s.t-e.t<=.55&&s.t-e.t>=-.15)list.push(e);}if(Number.isSafeInteger(s.audioSeq803))lastSeq=Math.max(lastSeq,s.audioSeq803);legacy=null;
  }else list=legacyEvents(s,me);
  // Play local cues and actual soccer contact first, reduce remote volley clutter.
  list=list.filter(e=>Number.isFinite(e.x)&&Number.isFinite(e.z)).sort((a,b)=>Number(b.a===me?.id||b.v===me?.id||b.k==='kick')-Number(a.a===me?.id||a.v===me?.id||a.k==='kick'));
  if(!enabled())return;for(const e of list.slice(0,10))emit(e,me);
 }
 // Local dry-fire feedback: no network events, no CPU/bot clicks.
 let dryLast=-Infinity,dryHeld=false;
 function dryAttempt(s,p,attempt){
  const ready=!!(attempt&&s&&p&&p.fix===0&&!p.dead&&!p.bench&&!p.stun&&!p.bag&&!p.flight&&!p.dash&&!p.passBlock&&p.fantomHostBy==null&&!(p.snAttackLock>s.t)&&!(p.snTrapUntil>s.t)&&!(p.snFlightUntil>s.t)&&s.ball?.owner!==p.id&&!s.penalties&&s.winner==null&&!(p.hero===22&&s.players?.some(v=>v.id===p.remoteTarget&&!v.dead&&v.deaths===p.remoteDeath)));
  if(!ready){dryHeld=false;return false;}
  if(!enabled())return false;const out=getBus();if(!out)return false;
  const t=ctx.currentTime;const gap=dryHeld?.27:.085;dryHeld=true;if(t-dryLast<gap)return false;dryLast=t;
  // A brief metallic firing-pin snap, not a projectile/explosion.
  noise(out,t+.004,'bandpass',3300,1550,.033,.20,2.1,.002);
  tonal(out,t+.004,'triangle',1120,410,.022,.105,.002);
  noise(out,t+.024,'highpass',4500,2800,.018,.074,.8,.002);return true;
 }
 function reset(){lastSeq=-1;lastT=-1;legacy=null;lastByActor.clear();rate=[];countLast=0;countKey=null;dryLast=-Infinity;dryHeld=false;}
 return {observe,reset,category,countdownNumber,signatures,dryAttempt};
})();
