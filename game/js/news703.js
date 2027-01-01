'use strict';
// AIRA editorial panel. The release notes remain the single source of truth;
// headlines, descriptions and category counts are derived from actual content.
(()=>{
 const groups=[
   {key:'temporada',label:'Temporada e eventos',glyph:'flag',tone:'#f9cc65',index:'01'},
   {key:'evolucao',label:'Evolução e recompensas',glyph:'crystal',tone:'#bf8bff',index:'02'},
   {key:'universo',label:'Xunks e universo',glyph:'star',tone:'#68e4f6',index:'03'},
   {key:'social',label:'Comunidade e equipes',glyph:'friends',tone:'#79e9ad',index:'04'},
   {key:'jogo',label:'Jogo e melhorias',glyph:'bolt',tone:'#ff9b81',index:'05'}
 ];
 const group=key=>groups.find(g=>g.key===key)||groups[4];
 const plain=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 function category(title){
  const t=plain(title);
  if(/temporada|evento|ascensao|ecos do nucleo|guardioes da luz|desafio/.test(t))return 'temporada';
  if(/comunidade|amigo|equipe|convite|cl[aã]|doac[aã]o|notificac[aã]o|social/.test(t))return 'social';
  if(/fragmen|evolu|recompens|rvm|bau|premium|passe|vanda[ií]s|preco|loja|acessorio|gange|maestria/.test(t))return 'evolucao';
  if(/xunk|skin|personage|protein|heroi|trio|universe|quadrinho|historia|radio|trilha|musica/.test(t))return 'universo';
  return 'jogo';
 }
 const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 // Notes may later include bullets, statistics, emphasis or links. Preserve all
 // their text, using plain paragraphs rather than copying styles or attributes.
 function extract(root){
  if(!root)return [];
  return [...root.children].map((node,i)=>{
   const heading=node.matches('h2,h3,h4')?node:node.querySelector('h2,h3,h4');
   const title=heading?.textContent.trim()||'Nota '+(i+1);
   const body=node.cloneNode(true);if(heading&&!node.matches('h2,h3,h4'))body.querySelector('h2,h3,h4')?.remove();
   body.querySelectorAll('.un-icon,script,style').forEach(x=>x.remove());
   const paragraphs=[...body.querySelectorAll('p,li')];
   let lines=paragraphs.map(x=>x.textContent.trim()).filter(Boolean);
   // Add text from statistics or other note elements outside paragraph/list.
   paragraphs.forEach(x=>x.remove());
   const remaining=body.textContent.trim().replace(/\s+/g,' ');
   if(remaining&&remaining!==title)lines.push(remaining);
   if(!lines.length&&node.matches('h2,h3,h4'))lines=[];
   return {title,lines,key:category(title)};
  });
 }
 function cards(notes){
  return groups.map(g=>{
   const rows=notes.filter(n=>n.key===g.key);
   if(!rows.length)return '';
   return '<section class="newsGroup703" data-news-section="'+g.key+'" style="--news-tone:'+g.tone+'"><header><span>'+g.index+'</span><div><h3>'+g.label+'</h3><small>'+rows.length+' '+(rows.length===1?'novidade':'novidades')+'</small></div></header><div class="newsGrid703">'+rows.map(n=>'<article class="newsCard703"><div class="newsGlyph703">'+icon(g.glyph)+'</div><div><h4>'+escape(n.title)+'</h4>'+n.lines.map(t=>'<p>'+escape(t)+'</p>').join('')+'</div></article>').join('')+'</div></section>';
  }).join('');
 }
 function article(){
  const root=el('updateNotes'),hero=root?.querySelector('.un-hero'),
        version=hero?.querySelector('.un-version')?.textContent.trim()||'NOTAS DA ATUALIZAÇÃO',
        title=el('updateTitle')?.textContent.trim()||'Novidades AIRA',
        subtitle=hero?.querySelector('p')?.textContent.trim()||'Veja as mudanças desta versão',
        notes=extract(root?.querySelector('.un-scroll'));
  const current=A.calendar(),period=current.period;
  const season=typeof A.seasonName702==='function'?String(A.seasonName702(period)):'Temporada '+period;
  const end=Number.isFinite(current.end)?new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'long',timeZone:'America/Sao_Paulo'}).format(new Date(current.end)):'';
  const filters=[{key:'all',label:'Todas',n:notes.length},...groups.map(g=>({...g,n:notes.filter(x=>x.key===g.key).length})).filter(g=>g.n)];
  return {version,title,season,notes,html:
  '<div class="news703"><section class="newsHero703"><div class="newsOrbit703" aria-hidden="true"><i></i><i></i><i></i><b>'+icon('news')+'</b><span>✦</span></div><div class="newsHeroCopy703"><div class="newsKicker703"><span>◆</span> DIÁRIO OFICIAL AIRA <b>'+escape(version)+'</b></div><h2>'+escape(title)+'</h2><p>'+escape(subtitle)+'</p></div><aside class="newsHeroStats703"><div><small>TEMPORADA '+period+'</small><strong>'+escape(season)+'</strong>'+(end?'<span>Até '+escape(end)+' • Brasília</span>':'')+'</div><div><small>NESTA EDIÇÃO</small><strong>'+notes.length+' '+(notes.length===1?'mudança':'mudanças')+'</strong><span>Notas completas abaixo</span></div></aside></section><nav class="newsFilters703" aria-label="Filtrar notícias">'+filters.map(x=>'<button type="button" class="newsFilter703" data-news-filter="'+x.key+'" aria-pressed="'+(x.key==='all')+'">'+escape(x.label)+' <b>'+x.n+'</b></button>').join('')+'</nav><div class="newsSections703">'+(cards(notes)||'<section class="newsEmpty703"><h3>Sem novas notas.</h3><p>As próximas novidades aparecerão aqui quando forem publicadas.</p></section>')+'</div><footer class="newsFoot703"><b>RUELFLAV AIRA</b><span>Desenvolvido por KTRAK CALZSAN</span></footer></div>'};
 }
 function openNews(){
  const content=article(),v=content.version.match(/\b\d+(?:\.\d+){1,3}\b/)?.[0];
  // Compatibility with pre-notification clients; the panel wrapper stores
  // a separate per-account read marker when notification badges are enabled.
  if(v)try{localStorage.setItem('aira-news-'+v,'1')}catch{}
  panel('news','Notícias • AIRA'+(v?' '+v:''),content.html);
  if(typeof badge57==='function')badge57();
 }
 news=typeof news916Open==='function'?news916Open:openNews;pages.news=news;
 document.addEventListener('click',event=>{
  const b=event.target.closest('[data-news-filter]'),host=b?.closest('.news703');if(!host)return;
  const key=b.dataset.newsFilter;
  for(const f of host.querySelectorAll('[data-news-filter]'))f.setAttribute('aria-pressed',String(f===b));
  for(const s of host.querySelectorAll('[data-news-section]'))s.hidden=key!=='all'&&s.dataset.newsSection!==key;
 });
 const style=document.createElement('style');
 style.textContent=`
 .news703{display:grid;gap:1rem;color:#f0f5ff;line-height:1.45}
 .news703 *{box-sizing:border-box}
 .newsHero703{position:relative;overflow:hidden;isolation:isolate;display:grid;grid-template-columns:minmax(0,1.5fr) minmax(160px,.7fr);align-items:end;gap:1.2rem;border:1px solid #6787ce;border-radius:1rem;padding:1.35rem;background:radial-gradient(ellipse at 90% 10%,#7749a653,transparent 57%),radial-gradient(ellipse at 15% 15%,#3a7dc55e,transparent 65%),linear-gradient(125deg,#10294d,#172743 50%,#211c42);box-shadow:0 .3rem 1rem #06152c6e;min-height:12rem}
 .newsHero703:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#73a7ef0c 1px,transparent 1px),linear-gradient(90deg,#73a7ef0c 1px,transparent 1px);background-size:24px 24px;mask-image:linear-gradient(100deg,black,transparent)}
 .newsHeroCopy703{min-width:0;position:relative;z-index:1}
 .newsKicker703{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem;color:#b9d7ff;font-size:.69rem;letter-spacing:.065em;font-weight:900}
 .newsKicker703>span{color:#f9d77b}.newsKicker703 b{color:#ffdf8c;background:#101d35bd;border:1px solid #f4bd625e;border-radius:2rem;padding:.23rem .55rem;font-size:.63rem;letter-spacing:.03em}
 .newsHeroCopy703 h2{font:500 clamp(1.6rem,3.7vw,2.5rem)/1.06 Lucky,Impact,sans-serif;margin:.6rem 0 .55rem;color:#fff3c4;letter-spacing:.025em;text-shadow:0 3px #604230}
 .newsHeroCopy703 p{margin:0;font-size:.89rem;color:#d5e2fa;line-height:1.55;max-width:28rem}
 .newsOrbit703{position:absolute;top:-4.5rem;right:1.5rem;width:17rem;height:17rem;border:1px solid #a6cfff39;border-radius:50%;opacity:.46;z-index:0;pointer-events:none;display:grid;place-items:center;transform:rotate(-13deg)}
 .newsOrbit703 i{position:absolute;inset:1.4rem;border-radius:50%;border:1px dashed #c7a2ff80}.newsOrbit703 i:nth-child(2){inset:3.2rem;border:1px solid #81dfff60}.newsOrbit703 i:nth-child(3){inset:5rem;border:1px solid #bce9f071}
 .newsOrbit703 b{width:4.8rem;height:4.8rem;display:grid;place-items:center;background:#70c9ff24;border:1px solid #c9e6ff65;border-radius:1.2rem;box-shadow:0 0 2rem #8bdfff62;color:#d9ebff}.newsOrbit703 b .icon{width:3.3rem;height:3.3rem}.newsOrbit703 span{position:absolute;top:5.5rem;left:1.1rem;font-size:1.4rem;color:#f8d77b}
 .newsHeroStats703{display:grid;gap:.5rem;position:relative;z-index:1;min-width:0}
 .newsHeroStats703>div{display:grid;gap:.15rem;padding:.62rem .74rem;background:#0a1732a9;border:1px solid #acc8ef42;border-radius:.6rem;backdrop-filter:blur(2px)}
 .newsHeroStats703 small{font-size:.62rem;font-weight:900;color:#91bcff;letter-spacing:.12em}.newsHeroStats703 strong{font-size:.92rem;color:#f9dd99;overflow-wrap:anywhere}.newsHeroStats703 span{font-size:.69rem;color:#bdcce8}
 .newsFilters703{display:flex;gap:.42rem;align-items:center;flex-wrap:wrap}
 .newsFilter703{border:1px solid #5071aa;background:#111f3a;color:#c2d7f7;border-radius:.45rem;padding:.4rem .6rem;font:800 .76rem Nunito,system-ui;cursor:pointer;display:inline-flex;gap:.4rem;align-items:center}
 .newsFilter703 b{color:#d1ddf7;background:#324768;border-radius:.7rem;padding:0 .3rem;font-size:.68rem}.newsFilter703[aria-pressed=true]{background:#f5cc70;color:#19203d;border-color:#fff1c5;box-shadow:0 2px #a3792b}.newsFilter703[aria-pressed=true] b{color:#fff;background:#715332}
 .newsFilter703:focus-visible{outline:2px solid #fff;outline-offset:2px}
 .newsSections703{display:grid;gap:1rem}
 .newsGroup703{display:grid;gap:.5rem}.newsGroup703[hidden]{display:none!important}
 .newsGroup703>header{display:flex;align-items:center;gap:.62rem;border:1px solid #829fdd32;border-radius:.46rem;background:linear-gradient(115deg,#213b65,#1c2b4b);padding:.43rem .67rem}
 .newsGroup703>header>span{color:var(--news-tone);font:900 .7rem Nunito;padding:.26rem .45rem;border:1px solid var(--news-tone);border-radius:.28rem}
 .newsGroup703 h3{font-size:1rem;color:#f0f3ff;margin:0;font-weight:900}.newsGroup703>header small{font-size:.7rem;color:#b8cce7}
 .newsGrid703{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.58rem}
 .newsGrid703:has(>article:only-child){grid-template-columns:minmax(0,1fr)}
 .newsCard703{display:grid;grid-template-columns:2.1rem minmax(0,1fr);gap:.65rem;align-items:start;padding:.78rem;border:1px solid #6e91d055;border-left:3px solid var(--news-tone);border-radius:.63rem;background:linear-gradient(125deg,#192e50,#14223e);text-align:left;min-width:0}
 .newsGlyph703{display:grid;place-items:center;color:var(--news-tone);border:1px solid #8db3e33b;background:#101e38;border-radius:.5rem;height:2.1rem}.newsGlyph703 .icon{width:1.48rem;height:1.48rem}
 .newsCard703 h4{margin:0 0 .35rem;font:900 .93rem/1.3 Nunito,system-ui;color:#fff;overflow-wrap:anywhere}.newsCard703 p{margin:.22rem 0;color:#cbdbf3;font-size:.81rem;line-height:1.5;white-space:normal;overflow-wrap:anywhere}
 .newsEmpty703{padding:1rem;border:1px solid #5475bc;background:#192c4e;border-radius:.75rem}
 .newsFoot703{display:flex;justify-content:space-between;align-items:center;gap:.5rem;color:#a9c3ea;border-top:1px solid #829fdd3b;font-size:.72rem;padding:.55rem 0}.newsFoot703 b{color:#ffdc8c;letter-spacing:.1em}
 @media(max-width:720px){.newsHero703{grid-template-columns:minmax(0,1fr);padding:1rem}.newsHeroStats703{grid-template-columns:repeat(2,minmax(0,1fr))}.newsOrbit703{right:-3rem;top:-4.5rem}.newsGrid703{grid-template-columns:minmax(0,1fr)}}
 @media(max-width:560px){
 #modal .panel:has(.news703){width:96vw;max-height:94dvh}
 #modal .panel:has(.news703)>header{padding:8px 10px}
 #modal .panel:has(.news703)>header h1{font-size:16px;line-height:1.15}
 #modal .panel:has(.news703)>.content{padding:10px}
 .news703{gap:12px}.newsHero703{min-height:unset;padding:12px;gap:10px}
 .newsHeroCopy703 h2{font-size:24px;margin:6px 0}.newsHeroCopy703 p{font-size:12px}
 .newsKicker703{font-size:9px}.newsKicker703 b{font-size:8px;padding:2px 5px}.newsOrbit703{width:140px;height:140px;top:-32px;right:-30px}
 .newsHeroStats703{gap:5px}.newsHeroStats703>div{padding:6px;gap:2px}.newsHeroStats703 small{font-size:8px}.newsHeroStats703 strong{font-size:12px}.newsHeroStats703 span{font-size:10px}
 .newsFilters703{gap:5px}.newsFilter703{font-size:11px;padding:5px 7px;gap:4px}.newsFilter703 b{font-size:10px}
 .newsSections703{gap:12px}.newsGroup703{gap:6px}.newsGroup703>header{padding:6px 8px;gap:6px}.newsGroup703>header>span{font-size:10px;padding:2px 4px}.newsGroup703 h3{font-size:14px}.newsGroup703>header small{font-size:11px}
 .newsGrid703{gap:6px}.newsCard703{grid-template-columns:24px minmax(0,1fr);padding:9px;gap:8px}.newsGlyph703{height:24px}.newsGlyph703 .icon{width:17px;height:17px}
 .newsCard703 h4{font-size:14px;margin:0 0 4px}.newsCard703 p{font-size:12px;line-height:1.5;margin:3px 0}
 .newsFoot703{font-size:10px;align-items:flex-start;flex-direction:column}
 }
 `;
 document.head.append(style);
 A.newsDesign703={groups,category,extract,article};
})();
