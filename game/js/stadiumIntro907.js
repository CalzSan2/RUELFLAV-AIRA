
'use strict';
// Football 11x11 only: presentation frame, never match simulation.
const footballIntro907=(()=>{
 const duration=5,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),smooth=u=>{u=clamp(u,0,1);return u*u*(3-2*u);},mix=(a,b,t)=>a+(b-a)*t;
 function phase(remain){const progress=clamp(1-(Number(remain)||0)/duration,0,1);return {progress,name:progress<.43?'ENTRADA EM CAMPO':progress<.71?'CUMPRIMENTOS ENTRE AS EQUIPES':'ESCALAÇÃO OFICIAL',reveal:progress>=.71};}
 function frame(s,remaining){
   if(s.mode!==25)return null;
   const info=phase(remaining),p=info.progress,copy=JSON.parse(JSON.stringify(s));
   copy.t=1+p*duration;
   copy.penalties=null;copy.goalPause=0;copy.shots=[];copy.fx=[];copy.storms=[];copy.drops=[];copy.clones=[];copy.resets=[];
   if(copy.ball)Object.assign(copy.ball,{owner:-1,x:0,z:0,y:.51,vx:0,vz:0,vy:0,air803:false});
   // Sort by real player ID, preserving names, skins, evolutions and actual team.
   for(const team of [0,1]){
     const players=copy.players.filter(v=>v.team===team&&!v.bench).sort((a,b)=>a.id-b.id);
     for(let i=0;i<players.length;i++){
       const v=players[i],x=(i-(players.length-1)/2)*4.2,baseZ=team?3.6:-3.6;
       let z,angle,walk,greet907=0;
       if(p<.43){
         const a=smooth(p/.43);
         z=mix(team?29:24,baseZ,a);angle=-Math.PI/2;walk=p>.005&&p<.425;
       }else if(p<.71){
         const a=(p-.43)/.28,close=Math.sin(Math.PI*clamp(a,0,1));
         z=mix(baseZ,team?.84:-.84,close);angle=team?-Math.PI/2:Math.PI/2;
         walk=a<.32||a>.68;greet907=close;
       }else{
         z=baseZ;angle=Math.PI/2;walk=false;
       }
       Object.assign(v,{x,z,angle,walk,vx:0,vz:walk?(p<.43?-4:(team?-1:1)*(p<.57?2.7:-2.7)):0,casting:0,greet907,dead:0,bag:0,flight:0,dash:0,burst:0,stun:0,flash:0,spawnShield:0,shield:0,inBush:false,hidden:false});
     }
   }
   return {s:copy,info};
 }
 let lastRender=-Infinity,styleAdded=false;
 function reset(){lastRender=-Infinity;}
 function install(){
   if(styleAdded)return;styleAdded=true;
   const style=document.createElement('style');style.id='footballIntro907Style';style.textContent=
    '#lineup.football804.cine907{background:linear-gradient(#071528c9,transparent 22% 82%,#071528a6)}'+
    '#lineup.football804.cine907:not(.reveal907) .deck,#lineup.football804.cine907:not(.reveal907) footer,#lineup.football804.cine907 .spawnPin{display:none!important}'+
    '#lineup.football804.cine907 .intro907Caption{position:absolute;left:50%;transform:translateX(-50%);bottom:7vh;padding:.55em 1.25em;border:1px solid #7af9b3;border-radius:999px;box-shadow:0 5px 20px #001a;background:#082039ee;color:#e9fff5;font-size:clamp(12px,2.4vh,23px);letter-spacing:.11em;white-space:nowrap;text-shadow:0 2px #001e22}'+
    '#lineup.football804.cine907.reveal907{background:linear-gradient(90deg,#06172ae0,transparent 26% 74%,#06172ae0),linear-gradient(#071528d9,transparent 24% 83%,#071528b8)}'+
    '#lineup.football804.cine907.reveal907 .intro907Caption{bottom:11vh}'+
    '@media(max-width:700px){#lineup.football804.cine907.reveal907 .intro907Caption{bottom:15vh;font-size:10px}}';
   document.head.append(style);
 }
 function lens(frame907){
   const {info}=frame907,w=innerWidth,h=innerHeight,progress=info.progress;
   const scale=Math.min(w/(info.reveal?72:56),h/28);
   let center=progress<.43?mix(23,0,smooth(progress/.43)):0;
   viewCenter.x=0;viewCenter.z=center;floorScale=scale;tilt=23/Math.hypot(23,35);
   camera.left=-w/(2*scale);camera.right=-camera.left;camera.top=h/(2*scale);camera.bottom=-camera.top;
   camera.position.set(0,23,center+35);camera.lookAt(0,0,center);camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
 }
 function tick(s,id,board=el('lineup'),force=false){
   if(s?.mode!==25||!board||board.hidden)return false;
   install();
   const now=performance.now();if(!force&&now-lastRender<1000/25)return true;lastRender=now;
   const remain=Number.isFinite(s.countdown)?s.countdown:duration,stage=frame(s,remain);
   board.classList.add('cine907');board.classList.toggle('reveal907',stage.info.reveal);
   let caption=board.querySelector('.intro907Caption');
   if(!caption){caption=document.createElement('span');caption.className='intro907Caption';board.append(caption);}
   if(caption.textContent!==stage.info.name)caption.textContent=stage.info.name;
   const focus=stage.s.players.find(v=>v.id===id)||stage.s.players[0];
   if(!focus)return true;
   if(renderer){
     lens(stage);render(stage.s,focus,{},false,true);
     const canvas=el('hud'),ctx=canvas.getContext('2d');ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.restore();
   }else{
     // No fake camera in Canvas fallback; still animate real line positions.
     render(stage.s,focus,null,true);
   }
   return true;
 }
 return {duration,phase,frame,tick,reset};
})();
