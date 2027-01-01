'use strict';
// One current AIRA TV release, not an archive. The creator replaces this config
// with an approved launch {id,title,description,cover,video}; null = no news.
(()=>{
 A.tvRelease916=null;
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const media=s=>typeof s==='string'&&(/^(?:tv|assets)\/[a-zA-Z0-9_./-]+$/.test(s)&&!s.split('/').includes('..')||/^https:\/\/[^\s<>"']+$/.test(s));
 function release(){
   const r=A.tvRelease916;
   return r&&typeof r.id==='string'&&r.id.trim()&&r.id.length<=100&&typeof r.title==='string'&&r.title.trim()&&media(r.cover)&&media(r.video)?r:null;
 }
 A.tvUnread916=(p,r=release())=>!!r&&p.tvReleaseSeen916!==r.id;
 const tvSymbol='<svg viewBox="0 0 64 46" fill="none" aria-hidden="true"><rect x="3" y="3" width="58" height="36" rx="7" fill="#142739" stroke="currentColor" stroke-width="3"/><path d="M29 13l13 8-13 8V13z" fill="currentColor"/><path d="M22 43h20" stroke="currentColor" stroke-linecap="round" stroke-width="3"/></svg>';
 const header='<span class="airaTv916-kicker">CENTRAL OFICIAL</span><div class="airaTv916-brand">'+tvSymbol+'<b>AIRA TV</b></div>';
 function tvPage916(){
   const r=release();
   if(r&&A.tvUnread916(profile,r)){
     profile.tvReleaseSeen916=r.id;A.save('profile',profile);
     document.querySelectorAll('.airaTv916-badge').forEach(n=>n.remove());
   }
   const content=r?'<div class="airaTv916-player" id="tvBox"><video controls playsinline preload="metadata" poster="'+escape(r.cover)+'" src="'+escape(r.video)+'"></video></div><div class="airaTv916-now"><small>LANÇAMENTO ATUAL</small><h2>'+escape(r.title)+'</h2><p>'+escape(r.description||'')+'</p></div>':'<div class="airaTv916-empty">'+tvSymbol+'<small>PROGRAMAÇÃO EM BREVE</small><h2>Sem novidades na AIRA TV</h2><p>O próximo lançamento será exibido aqui quando chegar.</p><span class="airaTv916-pill">● AGUARDANDO ESTREIA</span></div>';
   panel('airaTV','AIRA TV','<section class="airaTv916-screen"><header>'+header+'<p>Os programas oficiais do universo AIRA.</p></header><div class="airaTv916-content">'+content+'</div><footer><b>AIRA TV</b><span>'+(r?'Lançamento em destaque.':'Nenhum vídeo publicado nesta central ainda.')+'</span></footer></section>');
   if(r){
     const video=document.querySelector('.airaTv916-player video');
     video?.addEventListener('error',()=>{const error=document.createElement('p');error.className='airaTv916-error';error.textContent='Não foi possível carregar o vídeo. Tente novamente mais tarde.';video.after(error)},{once:true});
   }
 }
 pages.airaTV=tvPage916;
 carousel56=function(){
   // Refresh the existing bookkeeping flags so timed event updates keep their original behavior.
   // Only the lobby feature changes; the event cards themselves remain in Modos.
   slides88();
   const r=release();
   return '<aside class="rail56" id="feature56"><div class="feature56 airaTv916-lobby'+(r?' has-release':'')+'">'+(r?'<img class="airaTv916-cover" src="'+escape(r.cover)+'" alt="">':'')+'<button class="event56 airaTv916-open" data-do="airaTV" aria-label="Abrir AIRA TV">'+header+(r?'<span class="airaTv916-coming">'+escape(r.title)+'</span>':'<span class="airaTv916-coming">SEM NOVIDADES NA AIRA TV</span>')+'<span class="airaTv916-cta">'+(r?'Assistir':'Abrir central')+' <b>›</b></span></button>'+(r&&A.tvUnread916(profile,r)?'<span class="airaTv916-badge" role="status" aria-label="1 novidade na AIRA TV">1</span>':'')+'</div>'+button('club',icon('crown')+' Comunidade','btn')+button('center',icon('trophy')+' Ranqueada','btn')+'</aside>';
 };
 // main.js builds the initial lobby before this extension is loaded.
 const initial=document.getElementById('feature56');if(initial)initial.outerHTML=carousel56();
})();
