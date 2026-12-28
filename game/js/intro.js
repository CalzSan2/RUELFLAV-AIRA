'use strict'
const intro=el('intro'),enter=el('enterGame')

function hideCredits(){
 if(enter.disabled)return

 intro.hidden=true;
 if(!intro.classList.contains('again')&&academy60.required()){
   try{localStorage.setItem(updateKey,'1')}catch{}
   academy60.start();return
 }
 socialStart25();
 if(!intro.classList.contains('again')&&showUpdateNotes())return
 el('home').inert=false;el('modal').inert=false
}
function openCredits(){
 intro.classList.add('again')
 intro.hidden=false;el('home').inert=true;el('modal').inert=true
 enter.textContent='Voltar';enter.focus()
}
const updateNotes=el('updateNotes'),updateContinue=el('updateContinue')
const updateKey='aira-update-notes-6.8.10';let updateSeen=false
function showUpdateNotes(){
 try{updateSeen=updateSeen||localStorage.getItem(updateKey)==='1'}catch{}
 if(updateSeen)return false
 updateSeen=true;try{localStorage.setItem(updateKey,'1')}catch{}
 el('home').inert=true;el('modal').inert=true;updateNotes.hidden=false;updateContinue.focus();return true
}
updateContinue.onclick=()=>{updateNotes.hidden=true;el('home').inert=false;el('modal').inert=false;updateContinue.blur()}
window.addEventListener('keydown',e=>{if(updateNotes.hidden)return;if(e.key==='Tab'){e.preventDefault();updateContinue.focus()}e.stopImmediatePropagation()},true)
enter.onclick=hideCredits

window.addEventListener('keydown',e=>{
 if(intro.hidden)return
 if(e.key==='Escape'&&intro.classList.contains('again'))hideCredits()
 e.stopImmediatePropagation()
},true)
async function loadIntro(){
 const world=new Image()
 world.src='assets/maps/altos.png'
 const resources=[atelier62.ready,sparks62.decode(),world.decode(),el('pilot').decode(),document.fonts.load('1em Lucky'),document.fonts.load('1em Nunito'),document.fonts.ready]
 let loaded=0,percent=0,failed=false
 for(const p of resources)p.catch(()=>{failed=true}).finally(()=>loaded++)
 let last=performance.now()
 function frame(now){
   percent=Math.min(loaded/resources.length*100,percent+Math.min(80,now-last)/14)
   last=now
   el('loadBar').style.width=percent+'%';el('loadCount').textContent=Math.floor(percent)+'%'
   if(percent<100)return requestAnimationFrame(frame)
   el('loadText').textContent=failed?'Alguns recursos não carregaram':'Arena pronta!'
   enter.disabled=false

 }
 requestAnimationFrame(frame)
}
loadIntro()

