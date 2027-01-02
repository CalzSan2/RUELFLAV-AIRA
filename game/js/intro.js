'use strict'
const intro=el('intro'),enter=el('enterGame')
// Choose only Xunks with actual portrait assets, and avoid the entire
// previous cast when sufficient alternatives exist. No changes to accounts.
const openingAssets916=new Set([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,36,37,38,39,40,41,47,48,49,50,51,52,53,54,55,56,57,58]);
A.openingSelection916=(ids,previous=[],rng=Math.random)=>{
 const pool=[...new Set(ids)],last=new Set(previous),fresh=pool.filter(id=>!last.has(id)),old=pool.filter(id=>last.has(id));
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 return [...shuffle(fresh),...shuffle(old)].slice(0,5);
};
function openingCast916(){
 const pool=(A.rosterHeroes?.(profile)||A.heroes).filter(h=>openingAssets916.has(h.id)&&!A.isSecretHero?.(h.id)).map(h=>h.id);
 if(pool.length<5)return;
 let previous=[];try{previous=JSON.parse(localStorage.getItem('aira-opening-xunks916')||'[]');if(!Array.isArray(previous))previous=[]}catch{}
 const ids=A.openingSelection916(pool,previous);
 document.querySelectorAll('.opening-card916').forEach((card,i)=>{
   const id=ids[i],hero=A.heroes[id],img=card.querySelector('img'),label=card.querySelector('figcaption');
   if(!hero||!img||!label)return;
   img.src='assets/retratos710/'+id+'.webp'+(id>=54&&id<=58?'?v=91900':'');img.alt=hero.name;label.textContent=hero.name.toLocaleUpperCase('pt-BR');card.dataset.xunk=String(id);
 });
 try{localStorage.setItem('aira-opening-xunks916',JSON.stringify(ids))}catch{}
}
openingCast916();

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
const updateKey='aira-update-notes-9.2.2';let updateSeen=false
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
 const resources=[atelier62.ready,sparks62.decode(),world.decode(),...Array.from(document.querySelectorAll('.opening-cast916 img'),img=>img.decode()),document.fonts.load('1em Lucky'),document.fonts.load('1em Nunito'),document.fonts.ready]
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

