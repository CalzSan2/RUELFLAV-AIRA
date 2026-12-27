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
  const key=p.hero+'-'+(p.skin||0)
  let im=badges63.get(key)
  if(!im){im=new Image();im.src=portraitPath63(p.hero,p.skin);badges63.set(key,im)}
  c.save();cut(x,y,d,d,d*.2);c.strokeStyle=enemy(p);c.lineWidth=2;c.stroke();c.clip()
  c.fillStyle=grad(y,d,'#7a6553','#19252c');c.fillRect(x,y,d,d)
  if(im.naturalWidth){
   const l=im.naturalWidth*.62
   c.drawImage(im,(im.naturalWidth-l)/2,im.naturalHeight*.04,l,l,x,y,d,d)
  }c.restore()
 }
 c.save();c.textBaseline='middle'
 const scale=Math.min(1.11,w/1140,H/615)
 c.save();c.translate(w/2,9);c.scale(scale,scale)
 const duel=!A.survival(s.mode)&&!s.practice,half=duel?224:177
 plate(-half,0,half*2,57,14)
 const mode=s.school60?'ACADEMIA  /  FINN':s.practice?'TREINO  ·  ESC PARA TROCAR':title
 const time=s.penalties?'PÊNALTIS':s.footballPhase==='golden'?'GOL DE OURO   '+clock:clock
 txt(mode,0,16,14,gold,318)
 txt(s.practice?A.mode(s.mode,s.day).name:time,0,39,22,ivory,305,'center',true)
 if(duel)for(let i of [0,1]){
  const x=i?191:-191,col=team(i)
  cut(x-29,5,58,47,10);c.fillStyle=grad(5,47,col+'75',col+'16');c.fill()
  txt(score[i],x,28,29,ivory,50,'center',true)
  bar(x-18,50,36,2,1,col)
 }
 if(msg&&!s.school60){
  c.font='bold 15px Segoe UI';const b=Math.min(586,c.measureText(msg).width+38)
  cut(-b/2,62,b,27,6);c.fillStyle='#080e16dc';c.fill()
  txt(msg,0,75,15,ivory,b-18)
 }
 c.restore()
 c.save();c.translate(13,88);c.scale(scale,scale)
 let row=0
 for(const ko of s.feed59||(s.lastKO?[s.lastKO]:[])){
   const age=s.t-ko.t,v=s.players[ko.id],p=s.players[ko.by]
   if(!v||age>4||age<0||row>=4)continue
   const x=-22*Math.max(0,1-age*7)**2,y=row++*43
   c.globalAlpha=Math.min(1,(4-age)*3)
   plate(x,y,316,38,7)
   if(p){
    face(p,x+6,y+5,28);txt(cleanName(p.name),x+41,y+19,14,enemy(p),92,'left')
   }
   txt(p?'eliminou':'queda',x+158,y+19,12,muted,48)
   txt(cleanName(v.name),x+275,y+19,14,enemy(v),90,'right');face(v,x+282,y+5,28)
 }
 c.restore()
 if(!room?.watch&&!room?.bench){
 c.translate(w/2,H-10);c.scale(scale,scale)
 const ball=s.ball.owner===me.id,hero=A.heroes[me.hero]
 plate(-553,-86,278,86)
 face(me,-543,-76,64)
 txt(hero.name,-468,-65,18,ivory,112,'left',true)
 txt(me.kills+' ABATES',-288,-65,12,gold,76,'right')
 bar(-468,-48,179,8,me.hp/me.max,me.hp<me.max*.3?red:aqua)
 txt(Math.max(0,Math.ceil(me.hp))+' / '+me.max+' PV',-468,-23,14,ivory,110,'left')
 const n=me.hero===26?1:3
 txt('FIX',-354,-23,11,gold,24,'left')
 for(let i=0;i<n;i++)bar(-328+i*42/n,-28,42/n-3,9,i<me.fix?1:i===me.fix?me.reload:0,i<me.fix?gold:aqua)
 plate(-265,-86,530,86)
 function key(x,y,k,label,b,shade=ivory){
   const z=Math.min(b*.47,Math.max(24,9*String(k).length+11))
   cut(x,y-12,z,24,4);c.fillStyle=grad(y-12,24,'#fff0c9','#cca773');c.fill()
   txt(k,x+z/2,y,13,'#171b22',z-4)
   txt(label,x+z+7,y,14,shade,b-z-10,'left')
 }
 const next=A.forms[me.hero]
 const change=me.hero===51?'Sortear · '+(A.heroes[me.snForm]?.name||'forma'):next?A.form(me).name+' › '+next[(me.form+1)%next.length].name:(me.hero===28&&!A.sinalHero(me.hero))?A.snPower(me).name:me.hero===30&&!A.pulsoHero?.(30)&&me.snAbsorbReady?'Combo pronto':'Emote'
 key(-253,-61,'M1',ball?'Chutar':'Atacar',122)
 if(ball)key(-126,-61,'M2 / '+keys.pass,'Passar',190)
 else key(-126,-61,next||me.hero===51?keys.form:(me.hero===28&&!A.sinalHero(me.hero))?'→':keys.mood,change,189)
 key(76,-61,'SHIFT',me.dodge?'Esquiva · '+me.dodge.toFixed(1)+'s':'Esquiva',177)
 key(-253,-24,keys.gear,!me.hasGear?'Acessório bloqueado':me.gearReady65>s.t?'Básico +  '+(me.gearReady65-s.t).toFixed(1)+'s':A.gear56[me.hero][0]+(me.gear?' · '+me.gear.toFixed(1)+'s':''),202,!me.hasGear?muted:me.gearReady65>s.t?gold:me.gear?muted:aqua)
 key(-43,-24,keys.ultra,'Sobrecarga  '+(me.ultra?me.ultra.toFixed(1)+'s':Math.floor(me.charge)+'%'),172,'#efbaff')
 bar(-10,-8,132,3,me.ultra?me.ultra/7:me.charge/100,'#db89ff')
 key(136,-24,[keys.up,keys.left,keys.down,keys.right].join(''),'Mover',121)
 plate(275,-86,278,86)
 const ready=!me.ult&&!s.noSuper&&!ball
 key(288,-63,keys.special,s.noSuper?'Super desativado':ball?'Super · com a bola':'Super · '+A.heroes[me.stolen??me.hero].superName,197,ready?gold:ivory)
 txt(ready?'PRONTO':s.noSuper||ball?'—':(7-me.ult)+'/7',541,-63,12,gold,54,'right')
 const state=!me.gange?'Bloqueada':s.noSuper?'Desativada':me.armed?'Use '+keys.special:me.energy+' / 12'
 key(288,-25,keys.wake,'Gange',119,'#e6c3ff');txt(state,541,-25,14,ivory,127,'right')
 for(let i=0;i<7;i++)bar(288+i*36.4,-46,34,4,s.noSuper?0:7-me.ult-i,gold)
 for(let i=0;i<12;i++)bar(288+i*21.2,-9,19,3,!me.gange||s.noSuper?0:me.armed?1:me.energy-i,'#c18cff')
 }
 c.restore()
}
function portraitPath63(id,skin=0){
 const canvas=document.createElement('canvas')
 portrait(canvas,id,skin)
 return canvas.toDataURL('image/webp',.9)
}
