'use strict';
// Presentation only: existing task definitions, progress, claims and rewards remain authoritative.
(()=>{
 const fmt=n=>Number(n||0).toLocaleString('pt-BR');
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const iconFor=t=>({kills:'skull',damage:'swords',heals:'heart',supers:'bolt',wins:'trophy',games:'play',flawless:'crown',duelWin:'swords',journeyHeroCount:'heroes',journeyMapCount:'flag',journeyModeCount:'events',journeyObjective:'star',series:'trophy'}[t.key]||(/^win/.test(t.key)?'trophy':/^mode/.test(t.key)?'flag':'missions'));
 const cats={
   0:{title:'Visão geral',hint:'Todos os seus desafios',ico:'missions',className:'overview',desc:'Acompanhe sua jornada e escolha os próximos desafios.'},
   1:{title:'Diárias',hint:'Renovam à 0h',ico:'bolt',className:'day',desc:'Novas missões todos os dias à meia-noite de Brasília.'},
   2:{title:'Semanais',hint:'Renovam segunda',ico:'crown',className:'week',desc:'Complete os desafios até a próxima segunda-feira.'},
   3:{title:'Temporada',hint:'Durante a temporada',ico:'star',className:'season',desc:'Metas de longo prazo para conquistar nesta temporada.'},
   4:{title:'Resgates',hint:'Recompensas prontas',ico:'chest',className:'ready',desc:'Resgate as recompensas das missões já concluídas.'},
   5:{title:'Especiais',hint:'Desafios permanentes',ico:'gem',className:'all',desc:'Desafios especiais e objetivos do Xunk selecionado.'}
 };
 const categoryOrder=[0,1,2,3,5,4], groups=[1,2,3,5];
 missions=function(){
   const p=A.roll(profile),tasks=A.tasks(p.hero,p.day.period),f=Object.hasOwn(cats,filters58.missions)?filters58.missions:0;
   const claimed=t=>p[t.scope].claims.includes(t.id), ready=t=>ready58(t);
   const achieved=t=>claimed(t)||ready(t), metric=t=>Math.max(0,Math.min(t.goal,Number(p[t.scope][t.key])||0));
   const available=tasks.filter(ready),numDone=tasks.filter(achieved).length;
   const sets={0:tasks,1:tasks.filter(t=>t.scope==='day'),2:tasks.filter(t=>t.scope==='week'),3:tasks.filter(t=>t.scope==='season'),4:available,5:tasks.filter(t=>t.scope==='all')};
   const ordering=(a,b)=>Number(ready(b))-Number(ready(a))||Number(claimed(a))-Number(claimed(b));
   const rail=categoryOrder.map(i=>{
      const c=cats[i],done=sets[i].filter(achieved).length,total=sets[i].length;
      return '<button class="mission916-tab '+c.className+(f===i?' selected':'')+'" aria-pressed="'+(f===i)+'" data-do="filter58:missions:'+i+'"><i>'+icon(c.ico)+'</i><span><b>'+c.title+'</b><small>'+c.hint+'</small>'+(i!==4?progress(done,total):'')+'</span><strong>'+(i===4?total:done+'/'+total)+'</strong></button>';
   }).join('');
   const cards=(items)=>items.slice().sort(ordering).map(t=>{
     const n=metric(t),isReady=ready(t),isClaimed=claimed(t);
     return '<article class="mission916-card '+t.scope+(isReady?' ready':'')+(isClaimed?' claimed':'')+'"><div class="mission916-icon">'+icon(iconFor(t))+'</div><div class="mission916-body"><h3>'+esc(t.name)+'</h3><div class="mission916-meter">'+progress(n,t.goal)+'<b>'+fmt(n)+' / '+fmt(t.goal)+'</b></div></div><div class="mission916-prize"><span>'+icon('coin')+' <b>'+fmt(t.coins)+'</b></span><span>'+icon('star')+' <b>50 XP</b></span></div>'+button('claim:'+t.id,isClaimed?'✓ Recebida':isReady?'Resgatar':'Pendente','mission916-claim btn'+(isReady?' hot':''),!isReady)+'</article>';
   }).join('');
   let display;
   if(f===0) display=groups.map(i=>'<section class="mission916-section '+cats[i].className+'"><h3>'+icon(cats[i].ico)+' '+cats[i].title+'<span>'+sets[i].filter(achieved).length+' de '+sets[i].length+' concluídas</span></h3>'+cards(sets[i])+'</section>').join('');
   else display='<section class="mission916-section '+cats[f].className+'">'+(cards(sets[f])||'<div class="mission916-empty">'+icon('missions')+'<h3>Nenhuma recompensa disponível agora</h3><p>Conclua novos desafios para voltar aqui.</p></div>')+'</section>';
   const c=cats[f],completed=sets[f].filter(achieved).length;
   const html='<div class="mission916"><aside class="mission916-rail"><div class="mission916-rail-head"><div class="mission916-emblem">'+icon('missions')+'</div><div><small>JORNADA AIRA</small><h2>Central de missões</h2></div></div><nav class="mission916-tabs" aria-label="Categorias de missões">'+rail+'</nav><div class="mission916-collect"><div><small>RESGATE DISPONÍVEL</small><strong>'+available.length+' <span>'+(available.length===1?'recompensa':'recompensas')+'</span></strong></div>'+button('claimAll58','Resgatar tudo','btn hot',!available.length)+'</div><div class="mission916-links">'+button('journeyRank6812','Rankings','btn')+button('journeyClan6812','Nível do clã','btn')+'</div></aside><main class="mission916-content"><section class="mission916-banner '+c.className+'"><div><small>DESAFIOS • AIRA</small><h2>'+c.title+'</h2><p>'+c.desc+'</p></div><div class="mission916-banner-stat">'+(f===4?'<strong>'+available.length+'</strong><span>prontas</span>':'<strong>'+completed+'<span> / '+sets[f].length+'</span></strong><span>concluídas</span>'+progress(completed,sets[f].length))+'</div></section><div class="mission916-list">'+display+'</div></main></div>';
   panel('missions','Missões',html);
 };
 pages.missions=missions;
})();
