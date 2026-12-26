'use strict';
// Original character drawing from the owner's Sortep Niak source (index(7).html).
// Self-contained: arena effects stay in AIRA, character geometry and animation are untouched.
(()=>{
const GROUND_Y=0,FIGHTER_H=184;
const height=p=>p.state==='ko'?16:p.defend||p.state==='crouch'||p.state==='defend'?138:FIGHTER_H;
const groundLevel=p=>GROUND_Y-p.y;
const ids=['rojo', 'ztaaa', 'knunka', 'nine85', 'uiye', 'rtess', 'atizz', 'grizz', 'ouip', 'jetde', 'xillen', 'thuvaa', 'ytiri', 'lkugh', 'grogh', 'dart', 'trefoh', 'yoi', 'flame', 'perry', 'verry', 'hock', 'vlad', 'klo', 'klopp', 'frogh', 'jimmy'];
const colors={"ztaaa": "#ff3030", "knunka": "#3b82f6", "nine85": "#ff1744", "uiye": "#9b8b78", "rtess": "#ff7a18", "atizz": "#00e5ff", "grizz": "#f59e0b", "ouip": "#a3e635", "jetde": "#22d3ee", "xillen": "#72f06a", "thuvaa": "#4cc9f0", "ytiri": "#64748b", "lkugh": "#7c3aed", "grogh": "#22d3ee", "dart": "#a78bfa", "trefoh": "#8b5cf6", "yoi": "#b86bff", "flame": "#ff5a1f", "rojo": "#e63946", "perry": "#65a30d", "verry": "#7c5a2e", "hock": "#ff9f1c", "vlad": "#b91c1c", "klo": "#39ff88", "klopp": "#f43f5e", "frogh": "#35e08a", "jimmy": "#60a5fa"};
let stamp=0;
const performance={now:()=>stamp};
function shadeHex(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = v => amt < 0 ? Math.round(v * (1 + amt)) : Math.round(v + (255 - v) * amt);
  return 'rgb(' + f(r) + ',' + f(g) + ',' + f(b) + ')';
}

function drawFighter(ctx, p) {
  const w = p.rect.w;
  const ph = height(p);
  const x = p.x - w / 2;
  const floorY = groundLevel(p);
  const gy = floorY - ph;
  const crouched = ph < 60 && p.state !== 'ko';
  const body = p.color;
  const skin = '#e8b98f';

  ctx.save();
  if (p.id === 'ytiri' && p.ytiriInvulnT > 0) {
    const pulse = 0.28 + 0.12 * Math.sin(performance.now() / 70);
    ctx.globalAlpha = pulse;
  }
  ctx.translate(p.x, 0);
  ctx.scale(p.facing, 1);
  ctx.translate(-p.x, 0);

  // Escala visual dos lutadores: 2,5x, com os pés alinhados ao chão.
  ctx.translate(p.x, floorY);
  ctx.scale(3.0, 3.0);
  ctx.translate(-p.x, -floorY);

  if (p.id === 'perry') {
    ctx.shadowBlur=18; ctx.shadowColor='#84cc16';
    ctx.fillStyle='#365314'; ctx.fillRect(x+6,floorY-27,14,27); ctx.fillRect(x+w-20,floorY-27,14,27);
    ctx.fillStyle='#65a30d'; ctx.fillRect(x+2,floorY-59,w-4,33);
    ctx.fillStyle='#a3e635'; ctx.beginPath(); ctx.ellipse(p.x,floorY-77,27,25,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#ecfccb'; ctx.beginPath(); ctx.arc(p.x-10,floorY-81,5,0,Math.PI*2); ctx.arc(p.x+10,floorY-81,5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#1a2e05'; ctx.beginPath(); ctx.arc(p.x-10,floorY-81,3.0,0,Math.PI*2); ctx.arc(p.x+10,floorY-81,3.0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#3f6212'; ctx.fillRect(x-16,floorY-48,19,8); ctx.fillRect(x+w-3,floorY-48,19,8);
    ctx.fillStyle='#d9f99d'; ctx.beginPath(); ctx.moveTo(p.x-4,floorY-64); ctx.lineTo(p.x+20,floorY-73); ctx.lineTo(p.x+9,floorY-54); ctx.closePath(); ctx.fill();
    ctx.shadowBlur=0;
  } else if (p.id === 'verry') {
    // Verry e Perry são gêmeos: silhueta idêntica, mudando somente a paleta.
    ctx.shadowBlur=18; ctx.shadowColor='#8b5e34';
    ctx.fillStyle='#422006'; ctx.fillRect(x+6,floorY-27,14,27); ctx.fillRect(x+w-20,floorY-27,14,27);
    ctx.fillStyle='#7c5a2e'; ctx.fillRect(x+2,floorY-59,w-4,33);
    ctx.fillStyle='#a16207'; ctx.beginPath(); ctx.ellipse(p.x,floorY-77,27,25,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#fef3c7'; ctx.beginPath(); ctx.arc(p.x-10,floorY-81,5,0,Math.PI*2); ctx.arc(p.x+10,floorY-81,5,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#2b1705'; ctx.beginPath(); ctx.arc(p.x-10,floorY-81,3.0,0,Math.PI*2); ctx.arc(p.x+10,floorY-81,3.0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#5b3b1d'; ctx.fillRect(x-16,floorY-48,19,8); ctx.fillRect(x+w-3,floorY-48,19,8);
    ctx.fillStyle='#f5d0a0'; ctx.beginPath(); ctx.moveTo(p.x-4,floorY-64); ctx.lineTo(p.x+20,floorY-73); ctx.lineTo(p.x+9,floorY-54); ctx.closePath(); ctx.fill();
    ctx.shadowBlur=0;
  } else if (p.id === 'jimmy') {
    const flying=p.jimmyFlightT>0, bob=flying?Math.sin(performance.now()/90)*5:0, fy=floorY-bob;
    ctx.shadowBlur=22;ctx.shadowColor='#60a5fa';
    ctx.fillStyle='#172554';ctx.fillRect(x+7,fy-28,13,28);ctx.fillRect(x+w-20,fy-28,13,28);
    ctx.fillStyle='#2563eb';ctx.fillRect(x+2,fy-60,w-4,34);
    ctx.fillStyle='#1e3a8a';ctx.beginPath();ctx.moveTo(x+3,fy-58);ctx.lineTo(x-13,fy-20);ctx.lineTo(x+9,fy-28);ctx.closePath();ctx.fill();
    ctx.fillStyle='#3b82f6';ctx.beginPath();ctx.moveTo(x+w-3,fy-58);ctx.lineTo(x+w+13,fy-20);ctx.lineTo(x+w-9,fy-28);ctx.closePath();ctx.fill();
    ctx.fillStyle='#dbeafe';ctx.beginPath();ctx.arc(p.x,fy-78,25,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#0f172a';ctx.fillRect(p.x-19,fy-84,38,11);ctx.fillStyle='#bfdbfe';ctx.fillRect(p.x-12,fy-82,8,5);ctx.fillRect(p.x+4,fy-82,8,5);
    ctx.fillStyle='#e0f2fe';ctx.beginPath();ctx.moveTo(p.x+2,fy-58);ctx.lineTo(p.x-7,fy-43);ctx.lineTo(p.x+1,fy-43);ctx.lineTo(p.x-4,fy-30);ctx.lineTo(p.x+10,fy-48);ctx.lineTo(p.x+2,fy-48);ctx.closePath();ctx.fill();
    ctx.fillStyle='#93c5fd';ctx.fillRect(x-17,fy-49,20,8);ctx.fillRect(x+w-3,fy-49,20,8);
    if(flying){ctx.strokeStyle='#bfdbfe';ctx.lineWidth=3;ctx.globalAlpha=.8;ctx.beginPath();ctx.moveTo(p.x-28,fy-5);ctx.lineTo(p.x-42,fy+17);ctx.moveTo(p.x+28,fy-5);ctx.lineTo(p.x+42,fy+17);ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(p.x,fy-43,8+Math.sin(performance.now()/60)*2,0,Math.PI*2);ctx.fill();}
    ctx.shadowBlur=0;
  } else if (p.id === 'frogh') {
    // Frogh: sapo secreto com capuz, olhos brilhantes e marcas de mutação.
    ctx.shadowBlur=18; ctx.shadowColor='#35e08a';
    ctx.fillStyle='#123c2c'; ctx.fillRect(x+5,floorY-27,14,27); ctx.fillRect(x+w-19,floorY-27,14,27);
    ctx.fillStyle='#16734b'; ctx.fillRect(x+2,floorY-60,w-4,31);
    ctx.fillStyle='#35e08a'; ctx.beginPath(); ctx.ellipse(p.x,floorY-77,27,25,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#9affcf'; ctx.beginPath(); ctx.arc(p.x-13,floorY-94,9,0,Math.PI*2); ctx.arc(p.x+13,floorY-94,9,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#10251d'; ctx.beginPath(); ctx.arc(p.x-13,floorY-94,4,0,Math.PI*2); ctx.arc(p.x+13,floorY-94,4,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#f0fff7'; ctx.fillRect(p.x-15,floorY-76,10,5); ctx.fillRect(p.x+5,floorY-76,10,5);
    ctx.fillStyle='#0b2419'; ctx.fillRect(p.x-10,floorY-62,20,5);
    ctx.fillStyle='#65f2aa'; ctx.fillRect(x-17,floorY-49,20,8); ctx.fillRect(x+w-3,floorY-49,20,8);
    if(p.froghFxT>0){ ctx.strokeStyle='#9affcf'; ctx.lineWidth=3; ctx.globalAlpha=.55+.35*Math.sin(performance.now()/70); ctx.beginPath(); ctx.arc(p.x,floorY-55,38+p.froghFxT*5,0,Math.PI*2); ctx.stroke(); }
    ctx.shadowBlur=0;
  } else if (p.id === 'ztaaa') {
    const pulse=1+Math.sin(performance.now()/90)*.06;ctx.shadowBlur=30;ctx.shadowColor='#ff2020';
    ctx.fillStyle='#30060a';ctx.fillRect(x+2,floorY-60,w-4,34);ctx.fillStyle='#8f1018';ctx.fillRect(x-7,floorY-46,w+14,20);
    ctx.fillStyle='#ff3030';ctx.beginPath();ctx.arc(p.x,floorY-78,28*pulse,0,Math.PI*2);ctx.fill();ctx.fillStyle='#120307';ctx.beginPath();ctx.arc(p.x,floorY-78,20,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#fff';ctx.fillRect(p.x-12,floorY-84,8,5);ctx.fillRect(p.x+4,floorY-84,8,5);ctx.fillStyle='#ff2020';ctx.fillRect(p.x-8,floorY-70,16,5);
    ctx.fillStyle='#3f0710';ctx.fillRect(x-2,floorY-27,13,27);ctx.fillRect(x+w-11,floorY-27,13,27);ctx.fillStyle='#ff5a5a';ctx.fillRect(x-18,floorY-49,20,8);ctx.fillRect(x+w-2,floorY-49,20,8);ctx.shadowBlur=0;
  } else if (p.id === 'grogh') {
    // Grogh: guerreiro de energia com núcleo brilhante.
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x + 6, floorY - 27, 14, 27); ctx.fillRect(x + w - 20, floorY - 27, 14, 27);
    ctx.fillStyle = '#164e63'; ctx.fillRect(x + 3, floorY - 58, w - 6, 32);
    ctx.fillStyle = '#67e8f9'; ctx.fillRect(x - 16, floorY - 49, 20, 8); ctx.fillRect(x + w - 4, floorY - 49, 20, 8);
    ctx.fillStyle = '#cffafe'; ctx.beginPath(); ctx.arc(p.x, floorY - 77, 24, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#083344'; ctx.fillRect(p.x - 16, floorY - 80, 32, 8);
    ctx.fillStyle = '#22d3ee'; ctx.fillRect(p.x - 7, floorY - 60, 14, 5);
    ctx.shadowBlur = 18; ctx.shadowColor = '#22d3ee'; ctx.fillStyle = '#67e8f9';
    ctx.beginPath(); ctx.arc(p.x, floorY - 43, 8 + Math.sin(performance.now()/80)*2, 0, Math.PI*2); ctx.fill();
    ctx.shadowBlur = 0;
    if (p.groghReady) {
      ctx.fillStyle = '#fef08a'; ctx.font='bold 13px sans-serif'; ctx.textAlign='center';
      ctx.fillText('J PRONTO!', p.x, floorY - 110);
    }
  } else if (p.id === 'xillen') {
    // Xillen: alienígena com cabeça grande, olhos brilhantes e detalhes cósmicos.
    ctx.fillStyle = '#25352b';
    ctx.fillRect(x + 6, floorY - 27, 14, 27);
    ctx.fillRect(x + w - 20, floorY - 27, 14, 27);

    ctx.fillStyle = '#4fd65b';
    ctx.fillRect(x + 3, floorY - 57, w - 6, 31);

    // Braços / mãos
    ctx.fillStyle = '#72f06a';
    ctx.fillRect(x - 17, floorY - 48, 20, 8);
    ctx.fillRect(x + w - 3, floorY - 48, 20, 8);

    // Cabeça alienígena
    ctx.fillStyle = '#72f06a';
    ctx.beginPath();
    ctx.ellipse(p.x, floorY - 76, 24, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // Olhos grandes
    ctx.fillStyle = '#15251b';
    ctx.beginPath();
    ctx.ellipse(p.x - 9, floorY - 79, 7, 10, -0.15, 0, Math.PI * 2);
    ctx.ellipse(p.x + 9, floorY - 79, 7, 10, 0.15, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#d8ffbf';
    ctx.fillRect(p.x - 7, floorY - 82, 3, 5);
    ctx.fillRect(p.x + 7, floorY - 82, 3, 5);

    // Antenas
    ctx.strokeStyle = '#72f06a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(p.x - 12, floorY - 98);
    ctx.lineTo(p.x - 18, floorY - 111);
    ctx.moveTo(p.x + 12, floorY - 98);
    ctx.lineTo(p.x + 18, floorY - 111);
    ctx.stroke();
    ctx.fillStyle = '#f4ff8a';
    ctx.beginPath();
    ctx.arc(p.x - 19, floorY - 113, 4, 0, Math.PI * 2);
    ctx.arc(p.x + 19, floorY - 113, 4, 0, Math.PI * 2);
    ctx.fill();

    // Núcleo de energia
    ctx.fillStyle = '#eaff72';
    ctx.beginPath();
    ctx.arc(p.x, floorY - 43, 6 + Math.sin(performance.now()/90) * 1.5, 0, Math.PI * 2);
    ctx.fill();

  } else if (p.id === 'atizz') {
    /* ATIZZ — samurai glitch */
    ctx.shadowBlur=24; ctx.shadowColor='#00e5ff';
    ctx.fillStyle='#101827'; ctx.fillRect(x+5,floorY-29,13,29); ctx.fillRect(x+w-18,floorY-29,13,29);
    ctx.fillStyle='#083344'; ctx.beginPath(); ctx.moveTo(x+4,floorY-61);ctx.lineTo(x+w-4,floorY-61);ctx.lineTo(x+w-9,floorY-28);ctx.lineTo(x+9,floorY-28);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#00e5ff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+8,floorY-57);ctx.lineTo(x+w-8,floorY-35);ctx.moveTo(x+w-10,floorY-57);ctx.lineTo(x+10,floorY-35);ctx.stroke();
    ctx.fillStyle='#dbeafe';ctx.beginPath();ctx.arc(p.x,floorY-78,23,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#111827';ctx.fillRect(p.x-18,floorY-87,36,9);
    ctx.fillStyle='#00e5ff';ctx.fillRect(p.x-13,floorY-79,7,4);ctx.fillRect(p.x+6,floorY-79,7,4);
    ctx.strokeStyle='#e879f9';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x+w-2,floorY-40);ctx.lineTo(x+w+30,floorY-90);ctx.stroke();
    ctx.shadowBlur=0;
  } else if (p.id === 'yoi') {
    /* YOI — rainha do eclipse */
    ctx.shadowBlur=22;ctx.shadowColor='#b86bff';
    ctx.fillStyle='#241038';ctx.beginPath();ctx.moveTo(x+5,floorY-28);ctx.lineTo(x+w-5,floorY-28);ctx.lineTo(x+w+5,floorY);ctx.lineTo(x-5,floorY);ctx.closePath();ctx.fill();
    ctx.fillStyle='#b86bff';ctx.fillRect(x+4,floorY-58,w-8,30);
    ctx.fillStyle='#f1d2c0';ctx.beginPath();ctx.arc(p.x,floorY-77,22,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#180d2b';ctx.beginPath();ctx.arc(p.x-8,floorY-80,4,0,Math.PI*2);ctx.arc(p.x+8,floorY-80,4,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#fde68a';ctx.beginPath();ctx.arc(p.x,floorY-77,30,Math.PI*.15,Math.PI*1.05);ctx.fill();
    ctx.fillStyle='#0b0612';ctx.beginPath();ctx.arc(p.x+5,floorY-77,22,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#f0abfc';ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,floorY-77,32,0,Math.PI*2);ctx.stroke();
    ctx.strokeStyle='#fde68a';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x-5,floorY-43);ctx.lineTo(x-28,floorY-70);ctx.moveTo(x+w+5,floorY-43);ctx.lineTo(x+w+28,floorY-70);ctx.stroke();
    ctx.shadowBlur=0;
  } else if (p.id === 'rtess') {
    /* RTESS — demolidor magnético */
    ctx.shadowBlur=22;ctx.shadowColor='#ff7a18';
    ctx.fillStyle='#1f2937';ctx.fillRect(x+5,floorY-29,13,29);ctx.fillRect(x+w-18,floorY-29,13,29);
    ctx.fillStyle='#7c2d12';ctx.fillRect(x+2,floorY-61,w-4,33);
    ctx.fillStyle='#f97316';ctx.fillRect(x+8,floorY-58,w-16,7);
    ctx.fillStyle='#cbd5e1';ctx.beginPath();ctx.arc(p.x,floorY-78,23,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#111827';ctx.fillRect(p.x-17,floorY-84,34,8);
    ctx.fillStyle='#ff7a18';ctx.fillRect(p.x-9,floorY-72,18,5);
    ctx.fillStyle='#e5e7eb';ctx.beginPath();ctx.arc(x-13,floorY-48,8,0,Math.PI*2);ctx.arc(x+w+13,floorY-48,8,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#ffb454';ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,floorY-48,33,0,Math.PI*2);ctx.stroke();
    ctx.shadowBlur=0;
  } else if (p.id === 'klo') {
    /* KL,O — palhaço quântico */
    ctx.shadowBlur=25;ctx.shadowColor='#39ff88';
    ctx.fillStyle='#160d2b';ctx.beginPath();ctx.moveTo(x+3,floorY-29);ctx.lineTo(x+w-3,floorY-29);ctx.lineTo(x+w+3,floorY);ctx.lineTo(x-3,floorY);ctx.closePath();ctx.fill();
    ctx.fillStyle='#39ff88';ctx.fillRect(x+5,floorY-58,w-10,29);
    ctx.fillStyle='#f8fafc';ctx.beginPath();ctx.arc(p.x,floorY-78,23,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#111827';ctx.fillRect(p.x-17,floorY-84,34,9);
    ctx.fillStyle='#39ff88';ctx.fillRect(p.x-11,floorY-80,7,4);ctx.fillStyle='#ff4fd8';ctx.fillRect(p.x+4,floorY-80,7,4);
    ctx.fillStyle='#ff4fd8';ctx.beginPath();ctx.moveTo(p.x-21,floorY-97);ctx.lineTo(p.x-8,floorY-112);ctx.lineTo(p.x,floorY-97);ctx.lineTo(p.x+8,floorY-112);ctx.lineTo(p.x+21,floorY-97);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#39ff88';ctx.lineWidth=3;ctx.beginPath();ctx.arc(p.x,floorY-62,34+Math.sin(performance.now()/90)*4,0,Math.PI*2);ctx.stroke();
    ctx.shadowBlur=0;
  } else if (p.id === 'nine85') {
    /* 985 — entidade código zero */
    ctx.shadowBlur=26;ctx.shadowColor='#ff1744';
    ctx.fillStyle='#090b12';ctx.fillRect(x+5,floorY-29,13,29);ctx.fillRect(x+w-18,floorY-29,13,29);
    ctx.fillStyle='#17121d';ctx.fillRect(x+2,floorY-62,w-4,34);
    ctx.strokeStyle='#ff1744';ctx.lineWidth=3;ctx.strokeRect(x+2,floorY-62,w-4,34);
    ctx.fillStyle='#e5e7eb';ctx.beginPath();ctx.arc(p.x,floorY-80,23,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#0b0d14';ctx.fillRect(p.x-19,floorY-88,38,11);
    ctx.fillStyle='#ff1744';ctx.fillRect(p.x-11,floorY-80,8,4);ctx.fillRect(p.x+4,floorY-80,8,4);
    ctx.fillStyle='#fff';ctx.font='bold 9px monospace';ctx.textAlign='center';ctx.fillText('985',p.x,floorY-68);
    ctx.strokeStyle='#ff1744';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(x+w+2,floorY-45);ctx.lineTo(x+w+42,floorY-88);ctx.stroke();
    ctx.fillStyle='#ff1744';ctx.beginPath();ctx.moveTo(x+w+42,floorY-88);ctx.lineTo(x+w+34,floorY-89);ctx.lineTo(x+w+39,floorY-80);ctx.closePath();ctx.fill();
    ctx.shadowBlur=0;
  } else if (p.id === 'trefoh') {
    // Trefoh: mago com manto, chapéu e varinha. Tudo fica preso aos pés.
    ctx.fillStyle = '#24134f';
    ctx.beginPath();
    ctx.moveTo(x + 5, floorY - 40);
    ctx.lineTo(x + w - 5, floorY - 40);
    ctx.lineTo(x + w + 7, floorY);
    ctx.lineTo(x - 7, floorY);
    ctx.closePath();
    ctx.fill();

    // detalhes do manto
    ctx.fillStyle = '#8b5cf6';
    ctx.fillRect(x + 8, floorY - 34, w - 16, 5);
    ctx.fillStyle = '#f5d0fe';
    ctx.fillRect(p.x - 3, floorY - 31, 6, 20);

    // cabeça
    ctx.fillStyle = skin;
    ctx.fillRect(p.x - 11, floorY - 58, 22, 18);
    ctx.fillStyle = '#111';
    ctx.fillRect(p.x + 2, floorY - 52, 4, 4);

    // chapéu de mago
    ctx.fillStyle = '#5b21b6';
    ctx.beginPath();
    ctx.moveTo(p.x - 19, floorY - 57);
    ctx.lineTo(p.x + 3, floorY - 88);
    ctx.lineTo(p.x + 18, floorY - 57);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f5d0fe';
    ctx.fillRect(p.x - 17, floorY - 59, 35, 6);

    // varinha
    ctx.strokeStyle = '#c58a5a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x + w - 2, floorY - 25);
    ctx.lineTo(x + w + 25, floorY - 43);
    ctx.stroke();
    ctx.fillStyle = '#b6ff3b';
    ctx.beginPath();
    ctx.arc(x + w + 27, floorY - 44, 6, 0, Math.PI * 2);
    ctx.fill();
  } else if (crouched) {
    ctx.fillStyle = '#1a1d2b'; ctx.fillRect(x+7, floorY-15, 13, 15); ctx.fillRect(x+w-20, floorY-15, 13, 15);
    const cg = ctx.createLinearGradient(0, floorY-43, 0, floorY-14);
    cg.addColorStop(0, body); cg.addColorStop(1, shadeHex(body, -0.4));
    ctx.fillStyle = cg; ctx.fillRect(x+3, floorY-39, w-6, 25);
    ctx.fillRect(x+3, floorY-43, w-6, 4);
    ctx.strokeStyle='rgba(0,0,0,.4)'; ctx.lineWidth=2; ctx.strokeRect(x+3, floorY-43, w-6, 29);
    ctx.fillStyle = skin; ctx.fillRect(x+10, floorY-56, w-20, 13);
    ctx.fillStyle = body; ctx.fillRect(x+10, floorY-58, w-20, 4);
    ctx.fillStyle = '#111'; ctx.fillRect(x+w-2, floorY-25, 20, 8); ctx.fillRect(x-18, floorY-25, 20, 8);
    ctx.fillStyle = body; ctx.fillRect(x+w-2, floorY-30, 20, 8); ctx.fillRect(x-18, floorY-30, 20, 8);
    ctx.fillStyle = '#111'; ctx.fillRect(p.x-10, floorY-52, 5, 4); ctx.fillRect(p.x+5, floorY-52, 5, 4);
  } else {
    // pernas com leve contorno
    ctx.fillStyle = '#1b1e2e'; ctx.fillRect(x+6, floorY-27, 15, 27); ctx.fillRect(x+w-21, floorY-27, 15, 27);
    ctx.fillStyle = '#262a3c'; ctx.fillRect(x+6, floorY-27, 15, 3); ctx.fillRect(x+w-21, floorY-27, 15, 3);

    // torso com sombreamento em gradiente
    const gg = ctx.createLinearGradient(0, floorY-62, 0, floorY-28);
    gg.addColorStop(0, body); gg.addColorStop(1, shadeHex(body, -0.45));
    ctx.fillStyle = gg; ctx.fillRect(x+3, floorY-62, w-6, 34);
    ctx.strokeStyle='rgba(0,0,0,.5)'; ctx.lineWidth=2; ctx.strokeRect(x+2, floorY-62, w-4, 34);
    ctx.fillStyle='rgba(255,255,255,.12)'; ctx.fillRect(x+5, floorY-61, 3, 32);

    // cinto + fivela
    ctx.fillStyle = '#0c0e1a'; ctx.fillRect(x+3, floorY-34, w-6, 6);
    ctx.fillStyle = '#3a3f5a'; ctx.fillRect(p.x-4, floorY-33, 8, 5);

    if (p.id === 'flame') {
      ctx.fillStyle='#ffb02e'; ctx.fillRect(x+2, floorY-62, 9, 34); ctx.fillRect(x+w-11, floorY-62, 9, 34);
      ctx.fillStyle='#e63946'; ctx.fillRect(x+11, floorY-50, w-22, 9);
    } else if (p.id === 'rojo') {
      ctx.fillStyle='#fca5a5'; ctx.fillRect(x+6, floorY-60, w-12, 6);
      ctx.fillStyle='#7f1d1d'; ctx.fillRect(x+3, floorY-44, w-6, 10);
      ctx.fillStyle='#fbbf24'; ctx.fillRect(p.x-8, floorY-47, 16, 6);
    } else if (p.id === 'thuvaa') {
      ctx.fillStyle='#a5f3fc'; ctx.fillRect(x+3, floorY-62, w-6, 7);
      ctx.strokeStyle='#67e8f9'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(x+6, floorY-52); ctx.lineTo(x+w-6, floorY-38); ctx.stroke();
      ctx.fillStyle='rgba(255,255,255,.5)'; ctx.fillRect(p.x-6, floorY-42, 12, 3);
    } else if (p.id === 'ytiri') {
      ctx.fillStyle='#475569'; ctx.fillRect(x+3, floorY-52, w-6, 9);
      ctx.fillStyle='#94a3b8'; ctx.fillRect(p.x-2, floorY-60, 4, 26);
      ctx.fillStyle='#e2e8f0'; ctx.fillRect(p.x-3, floorY-60, 1, 26); ctx.fillRect(p.x+2, floorY-60, 1, 26);
    } else if (p.id === 'grizz') {
      ctx.fillStyle='#b45309'; ctx.beginPath(); ctx.ellipse(p.x, floorY-44, 22, 13, 0,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle='#78350f'; ctx.lineWidth=2; ctx.beginPath(); ctx.ellipse(p.x, floorY-44, 22, 13, 0,0,Math.PI*2); ctx.stroke();
      ctx.fillStyle='#f59e0b'; ctx.fillRect(x+3, floorY-62, w-6, 9);
      ctx.fillStyle='#78350f'; ctx.fillRect(x+6, floorY-52, w-12, 4);
    } else if (p.id === 'dart') {
      ctx.fillStyle='#7c3aed'; ctx.fillRect(x+3, floorY-44, w-6, 12);
      ctx.fillStyle='#c4b5fd'; ctx.fillRect(x-18, floorY-50, 22, 6); ctx.fillRect(x+w-4, floorY-50, 22, 6);
      ctx.fillStyle='#ede9fe'; ctx.beginPath(); ctx.arc(p.x, floorY-48, 5, 0, Math.PI*2); ctx.fill();
    } else if (p.id === 'lkugh') {
      ctx.fillStyle='#312e81'; ctx.fillRect(x+6, floorY-56, w-12, 22);
      ctx.fillStyle='#a855f7'; ctx.fillRect(p.x-10, floorY-54, 20, 4);
      ctx.fillStyle='#e9d5ff'; ctx.fillRect(p.x+2, floorY-58, 20, 5);
    } else if (p.id === 'uiye') {
      ctx.shadowBlur=18;ctx.shadowColor='#c7b9a4';ctx.fillStyle='#8b7b67';ctx.fillRect(x+5,floorY-28,14,28);ctx.fillRect(x+w-19,floorY-28,14,28);
      ctx.fillStyle='#b8a38a';ctx.fillRect(x+3,floorY-60,w-6,34);
      ctx.fillStyle='#40382f';ctx.fillRect(x-17,floorY-48,20,8);ctx.fillRect(x+w-3,floorY-48,20,8);ctx.shadowBlur=0;
    } else if (p.id === 'ouip') {
      ctx.shadowBlur=18;ctx.shadowColor='#84cc16';ctx.fillStyle='#164e63';ctx.fillRect(x+5,floorY-28,14,28);ctx.fillRect(x+w-19,floorY-28,14,28);
      ctx.fillStyle='#38bdf8';ctx.fillRect(x+3,floorY-60,w-6,34);
      ctx.fillStyle='#bef264';ctx.fillRect(x-17,floorY-48,20,8);ctx.fillRect(x+w-3,floorY-48,20,8);ctx.shadowBlur=0;
    } else if (p.id === 'jetde') {
      ctx.fillStyle='rgba(103,232,249,.18)'; ctx.beginPath(); ctx.ellipse(p.x, floorY-50, 24, 14, 0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='#0e7490'; ctx.beginPath(); ctx.arc(p.x, floorY-46, 10, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle='#67e8f9'; ctx.beginPath(); ctx.arc(p.x, floorY-46, 6, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle='rgba(255,255,255,.6)'; ctx.beginPath(); ctx.arc(p.x-3, floorY-49, 3.0, 0, Math.PI*2); ctx.fill();
    } else if (p.id === 'klopp') {
      ctx.fillStyle='#4a1438'; ctx.fillRect(x+3, floorY-61, w-6, 31);
      ctx.strokeStyle='#3a0f2c'; ctx.lineWidth=2; ctx.strokeRect(x+3, floorY-61, w-6, 31);
      ctx.fillStyle='rgba(244,63,94,.75)'; ctx.beginPath(); ctx.ellipse(p.x, floorY-45, 11, 13, 0, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle='#fb7185'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(p.x, floorY-45, 16 + Math.sin(performance.now()/120)*2, 0, Math.PI*2); ctx.stroke();
    } else {
      ctx.fillStyle='rgba(255,255,255,.08)'; ctx.fillRect(x+6, floorY-58, w-12, 6);
      ctx.fillStyle='#0c0e1a'; ctx.fillRect(p.x-5, floorY-48, 10, 4);
    }
    if (p.defend || p.state === 'defend') {
      ctx.fillStyle = skin; ctx.fillRect(x+w-4, floorY-18, 18, 9); ctx.fillRect(x-14, floorY-18, 18, 9);
      ctx.strokeStyle='rgba(0,0,0,.35)'; ctx.lineWidth=2; ctx.strokeRect(x+w-4, floorY-18, 18, 9); ctx.strokeRect(x-14, floorY-18, 18, 9);
    } else if (p.state === 'throw') {
      ctx.fillStyle = skin; ctx.fillRect(x+w-4, floorY-34, 30, 9);
      ctx.strokeStyle='rgba(0,0,0,.35)'; ctx.lineWidth=2; ctx.strokeRect(x+w-4, floorY-34, 30, 9);
    }
    if (p.id === 'uiye' || p.id === 'ouip') {
      /* cabeça grande e arredondada */
      const headCol = p.id === 'uiye' ? '#b8a38a' : '#7dd3fc';
      ctx.fillStyle = headCol;
      ctx.beginPath(); ctx.arc(p.x, floorY-78, 25, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle='rgba(0,0,0,.35)'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(p.x, floorY-78, 25, 0, Math.PI*2); ctx.stroke();
      ctx.fillStyle='#40382f'; ctx.fillRect(p.x-16, floorY-82, 32, 8);
      ctx.fillStyle = p.id === 'uiye' ? '#e7dccb' : '#bef264';
      ctx.fillRect(p.x-9, floorY-80, 5, 3); ctx.fillRect(p.x+4, floorY-80, 5, 3);
    } else {
      /* cabeça com contorno e franja */
      ctx.strokeStyle='rgba(0,0,0,.4)'; ctx.lineWidth=2;
      ctx.fillStyle = skin; ctx.fillRect(x+11, floorY-78, w-22, 17);
      ctx.strokeRect(x+11, floorY-78, w-22, 17);
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.arc(p.x, floorY-79, w/2-2, Math.PI, 2*Math.PI); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x+11, floorY-78); ctx.lineTo(x+11, floorY-89); ctx.lineTo(x+19, floorY-78); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x+w-11, floorY-78); ctx.lineTo(x+w-11, floorY-89); ctx.lineTo(x+w-19, floorY-78); ctx.closePath(); ctx.fill();
      /* olhos por lutador */
      if (p.id === 'flame'){ ctx.fillStyle='#111'; ctx.fillRect(p.x-11,floorY-73,6,4); ctx.fillRect(p.x+5,floorY-73,6,4); ctx.fillStyle='#ffd166'; ctx.fillRect(p.x-11,floorY-73,6,1); ctx.fillRect(p.x+5,floorY-73,6,1); }
      else if (p.id === 'rojo'){ ctx.fillStyle='#111'; ctx.fillRect(p.x-11,floorY-73,5,4); ctx.fillRect(p.x+6,floorY-73,5,4); ctx.fillStyle='#fbbf24'; ctx.fillRect(p.x-11,floorY-72,5,1); ctx.fillRect(p.x+6,floorY-72,5,1); }
      else if (p.id === 'dart'){ ctx.fillStyle='#111'; ctx.fillRect(p.x-11,floorY-73,5,5); ctx.fillRect(p.x+6,floorY-73,5,5); ctx.fillStyle='#ede9fe'; ctx.fillRect(p.x-11,floorY-73,2,2); ctx.fillRect(p.x+9,floorY-73,2,2); }
      else if (p.id === 'lkugh'){ ctx.fillStyle='#a855f7'; ctx.fillRect(p.x-10,floorY-74,6,4); ctx.fillRect(p.x+4,floorY-74,6,4); }
      else if (p.id === 'jetde'){ ctx.fillStyle='#111'; ctx.fillRect(p.x-10,floorY-73,6,4); ctx.fillRect(p.x+4,floorY-73,6,4); }
      else if (p.id === 'klopp'){ ctx.fillStyle='#ff4fd8'; ctx.fillRect(p.x-10,floorY-74,6,4); ctx.fillRect(p.x+4,floorY-74,6,4); }
      else { ctx.fillStyle='#111'; ctx.fillRect(p.x-10,floorY-73,6,4); ctx.fillRect(p.x+4,floorY-73,6,4); }
      /* boca / presas */
      if (p.id === 'grizz'){ ctx.fillStyle='#78350f'; ctx.fillRect(p.x-5, floorY-66, 10, 3); ctx.fillStyle='#fff'; ctx.fillRect(p.x-4, floorY-66, 2, 3); ctx.fillRect(p.x+2, floorY-66, 2, 3); }
      else if (p.id === 'thuvaa'){ ctx.fillStyle='#67e8f9'; ctx.fillRect(p.x-3, floorY-66, 6, 2); }
      /* identidade extra */
      if (p.id === 'rojo') {
        ctx.fillStyle='#fbbf24'; ctx.fillRect(p.x-12,floorY-78,8,4); ctx.fillRect(p.x+4,floorY-78,8,4);
        ctx.strokeStyle='#dc2626'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(p.x-24,floorY-59); ctx.lineTo(p.x-36,floorY-76); ctx.moveTo(p.x+24,floorY-59); ctx.lineTo(p.x+36,floorY-76); ctx.stroke();
      } else if (p.id === 'dart') {
        ctx.fillStyle='#7c3aed'; ctx.beginPath(); ctx.moveTo(p.x-20,floorY-90); ctx.lineTo(p.x,floorY-110); ctx.lineTo(p.x+20,floorY-90); ctx.closePath(); ctx.fill();
        ctx.fillStyle='#ede9fe'; ctx.beginPath(); ctx.arc(p.x,floorY-90,3,0,Math.PI*2); ctx.fill();
      } else if (p.id === 'lkugh') {
        ctx.fillStyle='#a855f7'; ctx.beginPath(); ctx.arc(p.x-9,floorY-78,4,0,Math.PI*2); ctx.arc(p.x+9,floorY-78,4,0,Math.PI*2); ctx.fill();
        ctx.fillStyle='#e9d5ff'; ctx.beginPath(); ctx.moveTo(p.x-24,floorY-90); ctx.lineTo(p.x,floorY-112+Math.sin(performance.now()/120)*2); ctx.lineTo(p.x+24,floorY-90); ctx.closePath(); ctx.fill();
      } else if (p.id === 'thuvaa') {
        ctx.fillStyle='#a5f3fc'; ctx.beginPath(); ctx.moveTo(x-2,floorY-52); ctx.lineTo(x-9,floorY-74); ctx.lineTo(x+4,floorY-62); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(x+w+2,floorY-52); ctx.lineTo(x+w+9,floorY-74); ctx.lineTo(x+w-4,floorY-62); ctx.closePath(); ctx.fill();
      } else if (p.id === 'flame') {
        ctx.fillStyle='#ffd166'; ctx.beginPath(); ctx.moveTo(p.x-3,floorY-89); ctx.lineTo(p.x,floorY-96); ctx.lineTo(p.x+3,floorY-89); ctx.closePath(); ctx.fill();
        ctx.fillStyle='#ff7a00'; ctx.beginPath(); ctx.moveTo(p.x-1,floorY-92); ctx.lineTo(p.x,floorY-99+Math.sin(performance.now()/90)*2); ctx.lineTo(p.x+1,floorY-92); ctx.closePath(); ctx.fill();
      } else if (p.id === 'jetde') {
        ctx.fillStyle='rgba(103,232,249,.5)'; ctx.beginPath(); ctx.arc(x-11,floorY-58,3,0,Math.PI*2); ctx.arc(x+w+11,floorY-60,3,0,Math.PI*2); ctx.fill();
      } else if (p.id === 'ytiri') {
        ctx.fillStyle='#e2e8f0'; ctx.fillRect(p.x-8,floorY-72,16,2);
      } else if (p.id === 'grizz') {
        ctx.fillStyle='#f59e0b'; ctx.beginPath(); ctx.arc(p.x-10,floorY-80,5,0,Math.PI*2); ctx.arc(p.x+10,floorY-80,5,0,Math.PI*2); ctx.fill();
        ctx.fillStyle='#ff3030'; ctx.beginPath(); ctx.arc(p.x-10,floorY-79,2,0,Math.PI*2); ctx.arc(p.x+10,floorY-79,2,0,Math.PI*2); ctx.fill();
      } else if (p.id === 'klopp') {
        ctx.fillStyle='#ff4fd8'; ctx.beginPath(); ctx.arc(p.x-12,floorY-80,5,0,Math.PI*2); ctx.arc(p.x+12,floorY-80,5,0,Math.PI*2); ctx.fill();
      }
    }
  }
  ctx.restore();
  drawCombatAnimation(ctx, p);

  if (p.poisonT > 0 && p.state !== 'ko') {
    ctx.save();
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = '#b6ff3b';
    ctx.font = 'bold 28px sans-serif'; ctx.textAlign='center';
    ctx.fillText('☠', p.x, gy - 10);
    ctx.globalAlpha = 0.18 + 0.08*Math.sin(performance.now()/70);
    ctx.beginPath(); ctx.arc(p.x, gy+ph/2, 34, 0, Math.PI*2); ctx.fill();
    ctx.restore();
  }

  if (p.freezeT > 0 && p.state !== 'ko') {
    ctx.globalAlpha = 0.35 + 0.15 * Math.sin(performance.now() / 80);
    ctx.fillStyle = '#9be8ff'; ctx.fillRect(p.x-w/2, gy-6, w, ph+6);
    ctx.fillStyle = '#fff'; ctx.fillRect(p.x-w/2, gy-8, w, 3); ctx.globalAlpha=1;
  }
  if (p.state === 'ko') {
    ctx.save(); ctx.translate(p.x, GROUND_Y-p.y-8); ctx.scale(1,0.35); ctx.fillStyle=body; ctx.fillRect(-w/2,-22,w,22); ctx.restore();
    ctx.fillStyle='#fff'; ctx.font='bold 20px sans-serif'; ctx.textAlign='center'; ctx.fillText('KO',p.x,GROUND_Y-p.y-22);
  }




}
function drawCombatAnimation(ctx, p) {
  if (!p || p.state === 'ko') return;
  const t = p.animT || 0;
  const floor = groundLevel(p);
  const w = p.rect.w;
  const body = p.color;
  const isAir = !p.onGround || p.y > 1;
  const walking = p.state === 'walk' || (Math.abs(p.vx) > 5 && p.onGround && p.state === 'idle');
  const attack = p.state === 'throw' || p.state === 'special';
  const defend = p.defend || p.state === 'defend';
  const hurt = p.state === 'hurt';
  const step = walking ? Math.sin((p.walkT || t) * 9) : 0;
  const bob = walking ? Math.abs(Math.sin((p.walkT || t) * 9)) * 2 : (isAir ? -2 : 0);
  const arm = attack ? Math.sin(Math.min(1, p.stateT / .32) * Math.PI) : 0;
  const guard = defend ? 1 : 0;
  const f = p.facing || 1;

  ctx.save();
  ctx.translate(p.x, floor);
  ctx.scale(f, 1);
  ctx.translate(0, -bob);
  ctx.lineCap = 'round';

  // Pernas animadas: caminhada, salto e impacto.
  ctx.strokeStyle = '#151827'; ctx.lineWidth = 9;
  if (!isAir) {
    ctx.beginPath(); ctx.moveTo(-12, -26); ctx.lineTo(-13 + step * 7, -3); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12, -26); ctx.lineTo(13 - step * 7, -3); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(-12, -26); ctx.lineTo(-19, -10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12, -26); ctx.lineTo(19, -10); ctx.stroke();
  }

  // Braços: defesa fecha a guarda; ataque dá um golpe visível.
  ctx.strokeStyle = body; ctx.lineWidth = 10;
  if (defend) {
    ctx.beginPath(); ctx.moveTo(-18, -45); ctx.lineTo(-7, -57); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(18, -45); ctx.lineTo(7, -57); ctx.stroke();
    ctx.fillStyle = '#f2c39b'; ctx.beginPath(); ctx.arc(-7, -57, 6, 0, Math.PI*2); ctx.arc(7, -57, 6, 0, Math.PI*2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0,-51,27,Math.PI,Math.PI*2); ctx.stroke();
  } else if (attack) {
    const reach = 20 + arm * 25;
    ctx.beginPath(); ctx.moveTo(16, -45); ctx.lineTo(reach, -49 - arm*8); ctx.stroke();
    ctx.fillStyle = '#f2c39b'; ctx.beginPath(); ctx.arc(reach, -49-arm*8, 7, 0, Math.PI*2); ctx.fill();
    if (arm > .45) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.globalAlpha = .55; ctx.beginPath(); ctx.arc(reach+7,-49-arm*8,14, -1.1,1.1); ctx.stroke(); ctx.globalAlpha=1; }
  } else {
    ctx.beginPath(); ctx.moveTo(-17,-44); ctx.lineTo(-23-step*4,-29); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(17,-44); ctx.lineTo(23+step*4,-29); ctx.stroke();
  }

  // Identidade visual dos novos lutadores.
  if (p.id === 'atizz') { ctx.shadowBlur=20;ctx.shadowColor='#00e5ff';ctx.strokeStyle='#00e5ff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-68,32+Math.sin(t*10)*4,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#e879f9';ctx.fillRect(-3,-110,6,22);ctx.shadowBlur=0; }
  else if (p.id === 'yoi') { ctx.shadowBlur=18;ctx.shadowColor='#b86bff';ctx.strokeStyle='#f0abfc';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-72,34+Math.sin(t*5)*3,.15*Math.PI,.85*Math.PI);ctx.stroke();ctx.fillStyle='#fde68a';ctx.beginPath();ctx.arc(0,-104,7,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0; }
  else if (p.id === 'rtess') { ctx.shadowBlur=22;ctx.shadowColor='#ff7a18';ctx.strokeStyle='#fb923c';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,-60,35+Math.sin(t*8)*3,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#cbd5e1';ctx.beginPath();ctx.arc(-25,-62,5,0,Math.PI*2);ctx.arc(25,-62,5,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0; }
  else if (p.id === 'klo') { ctx.strokeStyle='#39ff88';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-66,30+Math.sin(t*9)*5,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#fef08a';ctx.font='bold 20px sans-serif';ctx.textAlign='center';ctx.fillText('🃏',0,-92+Math.sin(t*6)*3); }
  else if (p.id === 'nine85') { ctx.shadowBlur=24;ctx.shadowColor='#ff1744';ctx.strokeStyle='#ff1744';ctx.lineWidth=3;ctx.setLineDash([5,5]);ctx.beginPath();ctx.arc(0,-66,36+Math.sin(t*12)*3,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='#fff';ctx.font='bold 11px monospace';ctx.textAlign='center';ctx.fillText('985',0,-112);ctx.shadowBlur=0; }
  // Identidade visual de cada personagem (animada).
  ctx.lineWidth = 3;
  const breathe = 1 + Math.sin(t * 6) * 0.03;
  if (p.id === 'flame') {
    ctx.shadowBlur=16; ctx.shadowColor='#ff3b00';
    ctx.strokeStyle='#ff7a00'; ctx.beginPath();
    ctx.ellipse(0,-76,24*breathe,26+Math.sin(t*12)*2,0,0,Math.PI*2); ctx.stroke();
    ctx.fillStyle='#ffd166'; ctx.beginPath(); ctx.moveTo(-8,-92);
    ctx.lineTo(0,-108-Math.sin(t*10)*5); ctx.lineTo(8,-92); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#ff7a00'; ctx.beginPath(); ctx.moveTo(-4,-98); ctx.lineTo(0,-118-Math.sin(t*13)*4); ctx.lineTo(4,-98); ctx.closePath(); ctx.fill();
    // chamas nos ombros
    ctx.shadowColor='#ff5a1f'; ctx.fillStyle='#ff9a3c';
    ctx.beginPath(); ctx.moveTo(-24,-62); ctx.lineTo(-20,-78-Math.sin(t*11+1)*4); ctx.lineTo(-16,-62); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(24,-62); ctx.lineTo(20,-78-Math.sin(t*11+2)*4); ctx.lineTo(16,-62); ctx.closePath(); ctx.fill();
    ctx.shadowBlur=0;
  } else if (p.id === 'rojo') {
    ctx.save(); ctx.scale(breathe,1);
    ctx.fillStyle='#dc2626'; ctx.fillRect(-26,-85,52,6);
    ctx.fillStyle='#fbbf24'; ctx.fillRect(-23,-79,46,3);
    ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(-12,-78); ctx.lineTo(-12,-40+Math.sin(t*4)*2); ctx.moveTo(0,-78); ctx.lineTo(0,-40+Math.sin(t*4+1)*2); ctx.moveTo(12,-78); ctx.lineTo(12,-40+Math.sin(t*4+2)*2); ctx.stroke();
    ctx.fillStyle='#7f1d1d'; ctx.fillRect(17,-92,7,9); ctx.strokeStyle='#fff'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(23,-70,5,0,Math.PI*2); ctx.stroke();
    ctx.restore();
  } else if (p.id === 'thuvaa') {
    ctx.strokeStyle='#bff7ff'; ctx.fillStyle='#9be8ff';
    ctx.beginPath();ctx.moveTo(-24,-84);ctx.lineTo(-36-Math.sin(t*5)*2,-98);ctx.lineTo(-16,-92);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(24,-84);ctx.lineTo(36-Math.sin(t*5)*-2,-98);ctx.lineTo(16,-92);ctx.closePath();ctx.fill();
    // partículas de gelo caem
    ctx.fillStyle='#e0fdff'; ctx.globalAlpha=.7;
    for(let k=0;k<4;k++){ const px=Math.sin(t*3+k*2)*22, py=-40-(t*40+k*9)%34; ctx.fillRect(px-1,py,2,5); }
    ctx.globalAlpha=1;
    ctx.beginPath();ctx.arc(0,-46,24+Math.sin(t*7),0,Math.PI*2);ctx.stroke();
  } else if (p.id === 'trefoh') {
    ctx.fillStyle='#fde047'; ctx.beginPath(); ctx.arc(-16,-89,5+Math.sin(t*6),0,Math.PI*2); ctx.arc(16,-89,5+Math.sin(t*6+1),0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='rgba(192,132,252,.8)'; ctx.beginPath(); ctx.arc(0,-60,30+Math.sin(t*5)*3,0,Math.PI*2);ctx.stroke();
    // runas giram
    ctx.fillStyle='#d8b4fe'; ctx.font='bold 10px sans-serif'; ctx.textAlign='center';
    for(let k=0;k<3;k++){ const a=Math.PI*2*k/3+t*1.5; ctx.fillText('✶', Math.cos(a)*34, -58+Math.sin(a)*8); }
  } else if (p.id === 'xillen') {
    ctx.strokeStyle='#a3ff8c'; ctx.lineWidth=4; ctx.beginPath();ctx.moveTo(-15,-92);ctx.lineTo(-28-Math.sin(t*4)*2,-112+Math.sin(t*7)*2);ctx.moveTo(15,-92);ctx.lineTo(28-Math.sin(t*4)*-2,-112+Math.sin(t*7)*2);ctx.stroke();
    ctx.fillStyle='#f4ff8a';ctx.beginPath();ctx.arc(-29,-114+Math.sin(t*7)*2,4.5,0,Math.PI*2);ctx.arc(29,-114+Math.sin(t*7)*2,4.5,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='rgba(167,255,140,.4)'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(0,-64,28+Math.sin(t*10)*2,0,Math.PI*2); ctx.stroke();
  } else if (p.id === 'ytiri') {
    ctx.strokeStyle='#94a3b8'; ctx.globalAlpha=.65; ctx.lineWidth=4;
    ctx.beginPath(); ctx.arc(0,-63,32+Math.sin(t*5)*4,0,Math.PI*2); ctx.stroke(); ctx.globalAlpha=1;
    // fumaça sobe
    ctx.fillStyle='rgba(203,213,225,.5)';
    for(let k=0;k<3;k++){ ctx.beginPath(); ctx.arc(Math.sin(t*2+k)*16, -86-(t*22+k*10)%40, 4+(k%2), 0, Math.PI*2); ctx.fill(); }
    ctx.fillStyle='#cbd5e1'; ctx.fillRect(-28,-44+Math.sin(t*4)*2,8,3); ctx.fillRect(20,-40-Math.sin(t*4)*2,8,3);
  } else if (p.id === 'grizz') {
    ctx.fillStyle='#f59e0b'; ctx.beginPath(); ctx.arc(-22,-90,11+Math.sin(t*8),0,Math.PI*2); ctx.arc(22,-90,11+Math.sin(t*8+1),0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#ff3030'; ctx.beginPath(); ctx.arc(-8,-74,3.5,0,Math.PI*2); ctx.arc(8,-74,3.5,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='rgba(34,211,238,.0)';
    ctx.fillStyle='#fef3c7'; ctx.beginPath(); ctx.moveTo(-30,-100-Math.sin(t*3)*2); ctx.lineTo(-10,-112); ctx.lineTo(-2,-98); ctx.closePath(); ctx.fill();
    ctx.fillStyle='#fde68a'; ctx.beginPath(); ctx.moveTo(30,-100-Math.sin(t*3)*2); ctx.lineTo(10,-112); ctx.lineTo(2,-98); ctx.closePath(); ctx.fill();
  } else if (p.id === 'grogh') {
    ctx.shadowBlur=22;ctx.shadowColor='#22d3ee';
    ctx.fillStyle='#67e8f9';ctx.beginPath();ctx.arc(0,-43,10+Math.sin(t*11)*3,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='rgba(103,232,249,.6)'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(0,-43,16+Math.sin(t*13)*2,0,Math.PI*2); ctx.stroke(); ctx.shadowBlur=0;
    if(p.groghReady){ctx.strokeStyle='#fef08a'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(0,-66,36+Math.sin(t*8)*2,0,Math.PI*2); ctx.stroke();}
  } else if (p.id === 'dart') {
    ctx.fillStyle='#a78bfa';ctx.beginPath();ctx.moveTo(-20,-88);ctx.lineTo(0,-114+Math.sin(t*6)*2);ctx.lineTo(20,-88);ctx.closePath();ctx.fill();
    ctx.strokeStyle='#ddd6fe';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-56,31+Math.sin(t*8)*3,0,Math.PI*2);ctx.stroke();
    ctx.fillStyle='#e9d5ff'; ctx.font='bold 12px sans-serif'; ctx.textAlign='center';
    const elems=['🔥','🌪️','🪨','💧']; ctx.fillText(elems[(Math.floor(t*2))%4], Math.sin(t*3)*26, -112);
  } else if (p.id === 'lkugh') {
    ctx.shadowBlur=20;ctx.shadowColor='#a855f7';
    ctx.strokeStyle='#c084fc';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-68,34+Math.sin(t*6)*4,0,Math.PI*2);ctx.stroke();ctx.shadowBlur=0;
    ctx.fillStyle='#f5d0fe';ctx.beginPath();ctx.arc(-9,-72+Math.sin(t*4),4,0,Math.PI*2);ctx.arc(9,-72-Math.sin(t*4),4,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#312e81';ctx.beginPath();ctx.moveTo(-25,-92);ctx.lineTo(0,-116+Math.sin(t*5)*2);ctx.lineTo(25,-92);ctx.closePath();ctx.fill();
    ctx.fillStyle='#a855f7';ctx.fillRect(-22,-88,44,7);
    ctx.strokeStyle='#e9d5ff';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-30,-44);ctx.lineTo(-44-4*Math.sin(t*3),-20);ctx.moveTo(30,-44);ctx.lineTo(44+4*Math.sin(t*3),-20);ctx.stroke();
  } else if (p.id === 'hock') {
    ctx.shadowBlur=20;ctx.shadowColor='#ff9f1c';ctx.strokeStyle='#ffb347';ctx.lineWidth=4;
    ctx.beginPath();ctx.arc(0,-67,34+Math.sin(t*6)*3,0,Math.PI*2);ctx.stroke();ctx.shadowBlur=0;
    ctx.fillStyle='#2a1606';ctx.fillRect(-26,-99,52,10);ctx.fillStyle='#ff9f1c';ctx.fillRect(-20,-103,40,6);
    ctx.strokeStyle='#e5e7eb';ctx.lineWidth=9;ctx.beginPath();
    const swing=attack?Math.sin(Math.min(1,p.stateT/.32)*Math.PI):0;
    ctx.moveTo(22,-48);ctx.lineTo(38+swing*22,-82-swing*12);ctx.stroke();
    ctx.fillStyle='#b45309';ctx.fillRect(28+swing*22,-96-swing*12,18,34);
  } else if (p.id === 'vlad') {
    ctx.shadowBlur=20;ctx.shadowColor='#ef4444';ctx.strokeStyle='#dc2626';ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(0,-68,33+Math.sin(t*5)*3,0,Math.PI*2);ctx.stroke();ctx.shadowBlur=0;
    ctx.fillStyle='#450a0a';ctx.beginPath();ctx.moveTo(-27,-91);ctx.lineTo(0,-112);ctx.lineTo(27,-91);ctx.lineTo(19,-56);ctx.lineTo(-19,-56);ctx.closePath();ctx.fill();
    ctx.fillStyle='#fecaca';ctx.beginPath();ctx.arc(-10,-74,4,0,Math.PI*2);ctx.arc(10,-74,4,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#991b1b';ctx.fillRect(-13,-58,26,4);
  } else if (p.id === 'jetde') {
    ctx.strokeStyle='rgba(122,220,255,.7)'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.arc(0,-64,30+Math.sin(t*7)*3,0,Math.PI*2); ctx.stroke();
    ctx.fillStyle='rgba(186,235,255,.6)';
    for(let k=0;k<5;k++){ const a=Math.PI*2*k/5+t*3; ctx.beginPath(); ctx.arc(Math.cos(a)*26, -64+Math.sin(a)*4,3+Math.sin(t*14+k)*1.5,0,Math.PI*2); ctx.fill(); }
    ctx.strokeStyle='#fff'; ctx.lineWidth=2; ctx.beginPath();
    ctx.moveTo(-12,-92); ctx.quadraticCurveTo(0,-102+Math.sin(t*9)*4,12,-92); ctx.stroke();
  }

  if (hurt || p.hitFlash > 0) {
    ctx.globalAlpha=.75; ctx.strokeStyle='#fff'; ctx.lineWidth=4; ctx.beginPath();ctx.moveTo(-28,-88);ctx.lineTo(-18,-78);ctx.moveTo(28,-88);ctx.lineTo(18,-78);ctx.stroke();ctx.globalAlpha=1;
  }
  ctx.restore();
}


A.sortepDraw=(canvas,id,skin=0,t=0,state='idle',facing=1,options={})=>{
 const index=id-27;if(!ids[index])return false;
 const ctx=canvas.getContext('2d');if(!ctx)return false;
 stamp=t*1000;
 const h=A.heroes[id],scale=canvas.width/512*1.10,base=canvas.height*.86;
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.save();ctx.translate(canvas.width/2,base);ctx.scale(scale,scale);
 const p={id:ids[index],color:colors[ids[index]]||h.color,rect:{w:46,h:66},x:0,y:0,facing:facing<0?-1:1,state,
  stateT:options.stateT??.16,animT:t,walkT:t,onGround:!options.air,vx:state==='walk'?80:0,
  defend:false,hitFlash:state==='hurt'?.2:0,poisonT:0,freezeT:0,groghReady:!!options.grogh,
  jimmyFlightT:options.air&&id===53?1:0,ytiriInvulnT:0};
 drawFighter(ctx,p);
 ctx.restore();
 if(skin>0){
   // Original design remains readable; AIRA alternate skins add a translucent color treatment.
   const look=A.looks(id).find(l=>l.i===skin);
   if(look){ctx.save();ctx.globalCompositeOperation='source-atop';ctx.globalAlpha=.28;ctx.fillStyle=look.color;ctx.fillRect(0,0,canvas.width,canvas.height);ctx.restore();}
 }
 return true;
};
})();
