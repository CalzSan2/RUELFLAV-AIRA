'use strict'
const supply67=(()=>{
 // Keep the middle clear. The vignette is drawn under the match HUD.
 function vignette(c,s,p,w,h){
  if(p.dead||p.bench||room?.watch||room?.bench||s.goalPause>0||s.winner!=null){
   motion.red67=0;return
  }
  const target=A.clamp((.43-p.hp/p.max)/.43,0,1)
  const frame=motion.time,dt=Math.min(.1,Math.max(0,frame-(motion.redTime67??frame-.02)))
  motion.redTime67=frame
  const a=motion.red67=(motion.red67||0)+(target-(motion.red67||0))*(1-Math.exp(-dt*11))
  if(a<.006)return
  const pulse=motion.still67??=window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const beat=pulse?0:Math.pow(.5+.5*Math.cos(frame*7.65),4)
  c.save()
  c.translate(w/2,h/2);c.scale(w*.5,h*.5)
  const min=.81-.59*a-.035*a*beat
  const g=c.createRadialGradient(0,0,min,0,0,1.37)
  g.addColorStop(0,'rgba(100,0,0,0)')
  g.addColorStop(.26,'rgba(95,0,0,.14)')
  g.addColorStop(.53,'rgba(159,0,8,.66)')
  g.addColorStop(.74,'rgba(92,0,4,.93)')
  g.addColorStop(1,'#120002')
  c.globalAlpha=Math.min(1,a**.69*(1+.13*beat));c.fillStyle=g;c.fillRect(-1,-1,2,2)
  c.restore()
 }
 function hud(c,s,p,w,h,perspective){
  if(p.dead||room?.watch||room?.bench||s.school60||s.goalPause>0)return
  c.save();c.textBaseline='middle';c.textAlign='center'
  function pill(x,y,msg,color,size=12){
   c.font='bold '+size+'px "Segoe UI",Arial'
   const wid=Math.min(w*.43,Math.ceil(c.measureText(msg).width)+26)
   c.fillStyle='#08131cee';c.strokeStyle=color;c.lineWidth=1.25
   c.beginPath();c.roundRect(x-wid/2,y-12,wid,24,8);c.fill();c.stroke()
   c.fillStyle=color;c.fillText(msg,x,y,wid-14)
  }
  const scale=Math.min(1.11,w/1140,h/615)
  const x=Math.max(90,w/2-scale*418),y=h-86*scale-32
  let row=0
  if(p.hp/p.max<.28)pill(x,y-29*row++,'VIDA CRÍTICA   '+Math.ceil(p.hp/p.max*100)+'%','#ff958a')
  if(p.armor67>0)pill(x,y-29*row++,'ARMADURA   '+Math.ceil(p.armor67)+'   ·   '+Math.ceil(p.armorUntil-s.t)+' s','#86d8ff',11)
  if(p.frenzyUntil>s.t)pill(x,y-29*row++,'CADÊNCIA   +25%   ·   '+Math.ceil(p.frenzyUntil-s.t)+' s','#ffce79',11)
  c.restore()
 }
 return {vignette,hud}
})()