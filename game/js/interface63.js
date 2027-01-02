'use strict'
// Brass and enamel panels. Work in logical pixels so high DPI and the resolution slider stay aligned.
const badges63=new Map()
function hud63(s,me,c,w,H,title,score,clock,msg){
 const keys=settings.keys,gold='#f8d698',ivory='#fff6e2',muted='#d4d0c5',aqua='#79efde',red='#ff8d77'
 const team=i=>i===0?'#76dcff':red
 const enemy=p=>p.id===me.id?gold:p.team===me.team?'#86deff':red
 function grad(y,h,...stops){const g=c.createLinearGradient(0,y,0,y+h);stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g}
 function cut(x,y,b,h,r){
  c.beginPath();c.moveTo(x+r,y);c.lineTo(x+b-r,y);c.lineTo(x+b,y+r);c.lineTo(x+b,y+h-r);c.lineTo(x+b-r,y+h);c.lineTo(x+r,y+h);c.lineTo(x,y+h-r);c.lineTo(x,y+r);c.closePath()
 }
 function plate(x,y,b,h,r=8){
  cut(x,y,b,h,r);c.fillStyle=grad(y,h,'#333b40fa','#111920f5','#0a1016f2');c.fill()
  c.strokeStyle=grad(y,h,'#f4da9d','#735534','#b59662');c.lineWidth=1.35;c.stroke()
  cut(x+3,y+3,b-6,h-6,r*.73);c.strokeStyle='#fff0c41a';c.lineWidth=1;c.stroke()
 }
 function txt(v,x,y,size,col=ivory,max=400,align='center',serif=false){
  c.textAlign=align;c.font=(serif?'bold '+size+'px Georgia':'700 '+size+'px "Segoe UI",Arial');c.fillStyle=col;c.fillText(String(v),x,y,max)
 }
 function bar(x,y,b,h,f,col){
  c.fillStyle='#060b12';c.fillRect(x-1,y-1,b+2,h+2)
  if(!(f>0))return
  c.fillStyle=grad(y,h,col,'#ffffff',col);c.fillRect(x,y,b*Math.min(f,1),h)
  c.fillStyle=col;c.fillRect(x,y+h*.28,b*Math.min(f,1),h*.72)
 }
 function face(p,x,y,d){
  const key=p.hero+'-'+(p.skin||0)+'-'+!!p.evolved
  let im=badges63.get(key)
  if(!im){im=new Image();im.src=portraitPath63(p.hero,p.skin,p.evolved);badges63.set(key,im)}
  c.save();cut(x,y,d,d,d*.2);c.strokeStyle=enemy(p);c.lineWidth=2;c.stroke();c.clip()
  c.fillStyle=grad(y,d,'#7a6553','#19252c');c.fillRect(x,y,d,d)
  if(im.naturalWidth){
   const l=im.naturalWidth*.62
   c.drawImage(im,(im.naturalWidth-l)/2,im.naturalHeight*.04,l,l,x,y,d,d)
  }c.restore()
 }
 c.save();c.textBaseline='middle'
 // Medium-size edge HUD: full status information, with the play field
 // kept open between the two panels. Resize in CSS pixels, not render DPR.
 const narrow=w<660&&w<H*.95,touch=document.body?.classList?.contains('aira-mobile')
 const scale=narrow?Math.min(1,(w-18)/382,H/640):Math.min(1.06,w/880,H/510)
 const boardScale=Math.min(1.02,w/(narrow?720:800),H/420)
 const safe=n=>Number.isFinite(+n)?+n:0,clamp=n=>Math.max(0,Math.min(1,safe(n)))
 const secs=n=>safe(n).toFixed(1).replace('.',',')+' s'
 const cap=(text,x,y,b=32)=>{if(touch||!text)return;cut(x,y,b,19,5);c.fillStyle='#e9d4a6';c.fill();txt(text,x+b/2,y+9.5,11,'#162535',b-4)}
 const keyLabel=(cmd,fallback)=>touch?'':(typeof keyLabel709==='function'?keyLabel709(keys[cmd]||fallback):keys[cmd]||fallback||'')
 c.save();c.translate(narrow?w*.42:w/2,8);c.scale(boardScale,boardScale)
 const duel=!A.survival(s.mode)&&!s.practice,half=duel?215:160
 plate(-half,0,half*2,53,11)
 const mode=s.school60?'ACADEMIA  /  FINN':s.labTraining||s.teamPractice?'TREINO  /  '+(me.evolved?'EVOLUÍDO':'NORMAL'):s.practice?'TREINO':title
 const time=s.penalties?'PÊNALTIS':s.footballPhase==='golden'?'PRORROGAÇÃO  '+clock:clock
 txt(mode,0,15,14,gold,duel?280:306)
 txt(s.practice?A.mode(s.mode,s.day).name:time,0,38,22,ivory,duel?280:306,'center',true)
 if(duel&&s.mode===13&&s.territory920){
  for(let i of [0,1]){const x=i?161:-161,col=team(i),frac=Math.min(1,Math.max(0,(s.territory920.seconds[i]||0)/120));cut(x-51,7,102,39,8);c.fillStyle=col+'36';c.fill();c.strokeStyle=col+'a0';c.lineWidth=1;c.stroke();txt(Math.floor(frac*100)+'%',x,22,21,ivory,94,'center',true);bar(x-44,36,88,7,frac,col);}
 }else if(duel)for(let i of [0,1]){
  const x=i?182:-182,col=team(i)
  cut(x-28,7,56,39,8);c.fillStyle=col+'36';c.fill();c.strokeStyle=col+'a0';c.lineWidth=1;c.stroke();
  txt(score[i],x,26,25,ivory,49,'center',true);bar(x-18,46,36,2,1,col)
 }
 if(msg&&!s.school60){
   c.font='bold 14px Segoe UI';const b=Math.min(570,c.measureText(msg).width+27,w/boardScale-8)
   cut(-b/2,58,b,25,7);c.fillStyle='#08131ee5';c.fill();txt(msg,0,70,14,ivory,b-12)
 }
 c.restore()
 // Brief upper-left feed, small portraits with readable player names.
 c.save();c.translate(10,Math.max(64,Math.round(83*boardScale)));c.scale(Math.min(scale,1),Math.min(scale,1))
 let row=0
 for(const ko of s.feed59||(s.lastKO?[s.lastKO]:[])){
   const age=s.t-ko.t,v=s.players[ko.id],p=s.players[ko.by]
   if(!v||age>3.5||age<0||row>=2)continue
   const y=row++*31;c.globalAlpha=Math.min(.95,(3.5-age)*1.8)
   plate(0,y,242,28,6)
   if(p)face(p,5,y+4,20)
   txt(p?cleanName(p.name):'Queda',29,y+14,12,p?enemy(p):muted,80,'left')
   txt('×',116,y+14,14,gold,15)
   txt(cleanName(v.name),213,y+14,12,enemy(v),85,'right')
   face(v,217,y+4,20)
 }
 c.restore()
 if(!room?.watch&&!room?.bench){
 const ball=s.ball?.owner===me.id,hero=A.heroes[me.hero],ready=!me.ult&&!s.noSuper&&!ball
 const leftW=330,rightW=382,cardH=113,margin=9,gap=8
 const touchScale=touch&&!narrow?Math.min(scale,.68):scale
 const xL=narrow?(w-leftW*touchScale)/2:margin
 const xR=narrow?(w-rightW*touchScale)/2:w-margin-rightW*touchScale
 const yR=H-margin, yL=narrow?yR-cardH*touchScale-gap:yR
 c.save();c.translate(xL,yL);c.scale(touchScale,touchScale)
 plate(0,-cardH,leftW,cardH,10);face(me,8,-105,66)
 txt(hero.name,83,-98,17,ivory,me.evolved?116:166,'left',true)
 if(me.evolved){
  const level=me.shotIndex%3
  const status=A.evoStatus701(s,me)
  if(status&&!me.dead){
   plate(0,-cardH-29,236,25,7)
   txt('◆  '+status,9,-cardH-16,13,'#f6c3ff',218,'left')
  }
  for(let j=0;j<3;j++){
   c.save();c.translate(208+14*j,-98);c.rotate(Math.PI/4)
   c.fillStyle=j<level?'#d484ff':level===2?'#fff1a3':'#493359';c.strokeStyle=level===2?'#fff7d1':'#f3c4ff'
   c.fillRect(-4,-4,8,8);c.strokeRect(-4,-4,8,8);c.restore()
  }
 }
 txt(me.kills+' abates',321,-98,13,gold,68,'right')
 bar(83,-85,238,8,clamp(safe(me.hp)/Math.max(1,safe(me.max))),me.hp<me.max*.3?red:aqua)
 txt(Math.max(0,Math.ceil(me.hp)).toLocaleString('pt-BR')+' / '+safe(me.max).toLocaleString('pt-BR')+' PV',83,-66,13,ivory,122,'left')
 const n=me.hero===26||me.hero===A.meyId?1:3;txt('FIX',222,-67,12,gold,30)
 for(let i=0;i<n;i++)bar(242+i*79/n,-72,79/n-4,9,i<me.fix?1:i===me.fix?clamp(me.reload):0,i<me.fix?gold:aqua)
 const next=A.forms[me.hero],form=me.hero===A.blobId?(me.blobMorph?next[me.blobMorph.form].name+' ATIVO':next[me.form||0].name):next?A.form(me).name:me.hero===A.fumId?(me.fumVapor?'VAPOR':'NORMAL'):me.hero===51?(A.heroes[me.snForm]?.name||'Forma'):''
 const gearActive=me.hasGear&&safe(me.gearReady65)>s.t,gearReady=me.hasGear&&!me.gear
 const gearValue=!me.hasGear?'BLOQUEADO':gearActive?'BÁSICO '+secs(me.gearReady65-s.t):gearReady?'PRONTO':secs(me.gear)
 const dodgeReady=!me.dodge,dodgeValue=dodgeReady?'PRONTA':secs(me.dodge)
 function chip(x,width,title,value,status,color,key,fill){
  cut(x,-48,width,40,7);c.fillStyle='#182837';c.fill();c.strokeStyle=status?color+'aa':'#879bb054';c.lineWidth=1;c.stroke()
  txt(title,x+7,-36,12,muted,width-46,'left');cap(key,x+width-38,-45,31)
  txt(value,x+7,-20,14,status?color:ivory,width-14,'left',true)
  bar(x+7,-10,width-14,3,clamp(fill),color)
 }
 chip(8,180,'ACESSÓRIO',gearValue,gearReady||gearActive,aqua,keyLabel('gear'),!me.hasGear?0:gearReady?1:1-safe(me.gear)/16)
 chip(195,127,'ESQUIVA',dodgeValue,dodgeReady,gold,keyLabel('dodge','SHIFT'),dodgeReady?1:1-safe(me.dodge)/3)
 if(form){
  // Extra form indicator is tucked against the upper edge of the local card.
  cut(9,-139,Math.min(217,leftW-18),22,6);c.fillStyle='#182837e8';c.fill();txt((touch?'':keyLabel('form','Q')+' • ')+form,17,-128,12,aqua,200,'left')
 }
 c.restore()
 c.save();c.translate(xR,yR);c.scale(touchScale,touchScale)
 plate(0,-cardH,rightW,cardH,10)
 const gangeState=!me.gange?'BLOQUEADA':s.noSuper?'DESATIVADA':me.armed?'ARMADA':safe(me.energy)>=12?'PRONTA':safe(me.energy)+'/12'
 const powers=[
 {title:'SUPER',key:keyLabel('special'),value:s.noSuper?'DESATIVADO':ball?'COM A BOLA':ready?'PRONTO':(7-safe(me.ult))+'/7',fill:s.noSuper||ball?0:clamp((7-safe(me.ult))/7),color:gold,detail:A.heroes[me.stolen??me.hero]?.superName||'Super',segments:7},
 {title:'GANGE',key:keyLabel('wake'),value:gangeState,fill:!me.gange||s.noSuper?0:me.armed?1:clamp(safe(me.energy)/12),color:'#c18cff',detail:me.armed?'No próximo Super':'12 acertos',segments:12}
 ]
 const cw=rightW/powers.length
 for(let i=0;i<powers.length;i++){
   const q=powers[i],x=i*cw;
   if(i){c.fillStyle='#d3c4a24a';c.fillRect(x,-104,1,94)}
   txt(q.title,x+cw/2,-99,12,q.color,cw-14)
   cap(q.key,x+cw/2-17,-87,34)
   txt(q.value,x+cw/2,-55,18,q.color,cw-12,'center',true)
   if(q.segments)for(let n=0;n<q.segments;n++)bar(x+9+n*(cw-18)/q.segments,-37,(cw-18)/q.segments-2,7,clamp(q.fill*q.segments-n),q.color)
   else bar(x+9,-37,cw-18,7,q.fill,q.color)
   txt(q.detail,x+cw/2,-19,11,muted,cw-14)
 }
 c.restore()
 }
 c.restore()
}

function portraitPath63(id,skin=0,evolved=false){
 const canvas=document.createElement('canvas')
 portrait(canvas,id,skin,evolved)
 return canvas.toDataURL('image/webp',.9)
}
