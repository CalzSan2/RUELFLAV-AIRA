'use strict'
const shapes={
 basket88:'<circle cx="32" cy="32" r="28" fill="#fc903d"/><path fill="none" d="M6 22Q30 40 58 42M17 56Q39 35 44 7M7 44Q33 37 25 5M58 20Q29 20 40 58"/><path stroke="#ffdc90" fill="none" d="M12 19Q15 13 21 11"/>',
 volley88:'<circle cx="32" cy="32" r="28" fill="#fff2d8"/><path fill="#4abce5" d="M32 32Q17 14 30 4Q48 3 55 16Q38 9 32 32ZM32 32Q51 25 60 36Q57 52 42 58Q54 42 32 32Z"/><path fill="#ffcd45" d="M32 32Q30 52 14 53Q2 42 5 27Q12 43 32 32Z"/><path fill="none" d="M32 32Q10 26 16 10M32 32Q44 14 58 24M32 32Q47 53 26 59"/>',
 chest:'<rect x="5" y="9" width="54" height="46" rx="7" fill="#8499ba"/><rect x="12" y="15" width="40" height="34" rx="4" fill="#344359"/><circle cx="32" cy="32" r="10" fill="#ffd34d"/><path d="M32 24V40M24 32H40"/>',
 news:'<path fill="#fab724" d="M8 17H53L61 52Q61 57 54 57H9Q3 57 3 49V17Z"/><path fill="#fff7d7" d="M10 9H54V46Q54 56 59 56H17Q10 56 10 48Z"/><path fill="#ff4754" d="M17 16H47V25H17Z"/><path fill="#47bbfc" d="M17 32H30V46H17Z"/><path d="M36 33H46M36 40H46M36 46H46"/>',
 star:'<path fill="url(#gold)" d="M32 3 41 21 61 24 47 39 50 59 32 50 14 59 17 39 3 24 23 21Z"/><path fill="#fff4a6" stroke="none" d="M32 10 33 30 11 27 25 25Z"/>',
 coin:'<circle cx="32" cy="32" r="28" fill="url(#gold)"/><circle cx="32" cy="32" r="20" fill="#ffad0d" stroke="#da7102"/><path fill="#fff160" stroke="none" d="m32 14 5 11 13 2-9 9 2 12-11-6-11 6 2-12-9-9 13-2z"/>',
 trophy:'<path fill="none" stroke="#f90" stroke-width="7" d="M18 14H5Q6 36 26 35M46 14H59Q58 36 38 35"/><path fill="url(#gold)" d="M13 7H51Q50 33 37 39V49L48 53V59H16V53L27 49V39Q14 33 13 7Z"/><path fill="#fffab5" stroke="none" d="M18 11H25L26 30Q20 25 18 11"/>',
 gem:'<path fill="url(#mint)" d="M4 24 17 7H47L60 24 32 57Z"/><path fill="#afffeb" stroke="#008c99" stroke-width="2" d="M5 24H59M19 24 32 8 45 24 32 55Z"/><path fill="white" stroke="none" d="M9 22 18 10H27L17 22Z"/>',
 crystal:'<path fill="#8538f5" d="M3 27 13 20 27 28 32 54 22 59 8 48Z M35 27 55 18 62 28 57 50 37 58Z"/><path fill="#ef9cff" stroke="none" d="M6 28 13 23 17 31 13 46Z M48 29 58 27 54 47 47 50Z"/><path fill="url(#purple)" d="M16 14 34 2 50 14 45 45 33 57 21 46Z"/><path fill="#ffaaff" stroke="none" d="M19 15 33 6 46 15 38 22 27 22Z"/><path fill="#d454ff" stroke="none" d="M27 25H39L34 51 29 47Z"/><path fill="white" stroke="none" d="M19 16 26 20 34 6Z"/>',
 heroes:'<g transform="rotate(-12 30 32)"><rect x="6" y="9" width="38" height="46" rx="5" fill="#f36840"/></g><g transform="rotate(9 36 30)"><rect x="18" y="6" width="40" height="50" rx="6" fill="url(#gold)"/><path fill="#34326b" d="M25 49V45Q26 36 33 35C20 20 42 10 47 23Q50 30 44 35Q52 37 52 49Z"/><path stroke="white" fill="none" d="M23 20V13H30"/></g>',
 pass:'<g transform="rotate(-16 32 32)"><path fill="url(#gold)" d="M3 12H61V25Q49 32 61 39V52H3V39Q15 32 3 25Z"/><path fill="#ff7219" stroke="#a84214" stroke-width="2" d="m32 17 5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1Z"/><path stroke="#fffac7" d="M8 17H21M42 17H55"/></g>',
 missions:'<g transform="rotate(9 32 32)"><rect x="10" y="9" width="44" height="51" rx="5" fill="#ae6534"/><rect x="15" y="15" width="34" height="39" rx="3" fill="#fffad8" stroke="none"/><rect x="21" y="4" width="22" height="13" rx="4" fill="url(#gold)"/><path fill="none" stroke="#18bc69" stroke-width="7" d="m21 33 8 8 14-16"/></g>',
 events:'<path fill="#a551d8" d="M7 12H57V57H7Z"/><path fill="white" d="M6 15 58 15 58 51 6 51Z"/><path fill="#ff504c" d="M5 10H59V25H5Z"/><path stroke="#fff" stroke-width="6" d="M18 6V15M46 6V15"/><path fill="#ffab00" stroke="none" d="m32 26 4 8 10 1-7 6 2 9-9-5-9 5 2-9-7-6 10-1Z"/>',
 shop:'<path fill="url(#gold)" d="M9 24H55V56H9Z"/><path fill="#64459a" d="M32 56V37H47V56Z"/><path fill="#73eaff" d="M15 36H26V47H15Z"/><path fill="#ff5060" d="M11 7H53L62 24Q59 36 48 29Q40 36 32 29Q24 36 16 29Q4 36 2 24Z"/><path fill="white" stroke="none" d="M21 9H29L25 29Q18 32 16 25ZM35 9H43L48 25Q42 33 37 28Z"/>',
 friends:'<path fill="#287aff" d="M9 51Q5 38 19 31C1 10 37 1 37 22L33 51Z"/><path fill="url(#mint)" d="M19 55Q17 40 30 35C10 12 54 1 52 25Q52 30 46 35Q60 39 59 55Z"/>',
 gear:'<path fill="#fff" d="m25 4 14 0 2 7 6 3 7-2 7 12-6 6v5l6 6-7 12-8-2-6 3-1 7H25l-2-7-6-3-7 2-7-12 6-6v-6l-6-5 7-12 8 2 5-3Z"/><circle cx="32" cy="32" r="11" fill="#26416f"/>',
 play:'<path fill="white" d="M14 7Q14 3 20 6L57 29Q61 32 57 36L20 59Q14 62 14 55Z"/>',
 bolt:'<path fill="url(#gold)" d="m30 3 24 1-15 21h18L19 62l9-26H9Z"/>',
 skull:'<path fill="#fff6df" d="M16 42C-6 34 5 4 32 4S70 34 48 42L46 56H18Z"/><path fill="#17234a" d="m15 22 12 9Q14 40 15 22M49 22 37 31Q50 40 49 22M28 53V47M36 53V47"/>',
 ball:'<circle cx="32" cy="32" r="28" fill="white"/><path fill="#123" d="M32 20 44 29 39 42H25L20 29ZM24 6 32 12 40 6ZM8 19 13 30 6 39ZM56 19 51 30 58 39ZM22 56 32 49 42 56Z"/>',
 crown:'<path fill="url(#gold)" d="m4 13 17 13L32 6l11 20 17-13-7 40H11Z"/>',
 swords:'<path stroke-width="10" stroke="#fff" d="m8 6 48 51M56 6 8 57"/><path stroke="#ffad19" stroke-width="7" d="m36 54 16-16M12 38 28 54"/>',
 flag:'<path stroke="white" stroke-width="6" d="M12 7V59"/><path fill="#ff4755" d="M13 8Q41 22 57 8V36Q36 50 13 36Z"/>',
 heart:'<path fill="#ff435f" d="M32 56Q-11 25 11 10Q21 3 32 16Q44 3 54 10Q75 25 32 56Z"/>',
 wardrobe:'<path fill="url(#purple)" d="M24 7Q32 19 40 7L61 17L53 35L46 32V57H17V32L10 35L3 17Z"/><path fill="url(#gold)" d="M32 20L36 29L46 30L39 37L41 47L32 42L23 47L25 37L18 30L28 29Z"/>',
 next:'<path fill="white" stroke-width="5" d="M13 6 28 4 55 32 28 60 13 58 32 32Z"/>'
}
// New original cosmetics, each with an independent silhouette and color palette.
Object.assign(shapes,{
 auroraAvatar:'<circle cx="32" cy="32" r="29" fill="#122c4a"/><path fill="#7af0d0" d="M10 45Q21 9 29 30Q42 2 54 16Q39 25 52 39Q26 57 10 45Z"/><path fill="#a77df9" d="M11 47Q29 32 36 23Q41 45 55 47Q32 65 11 47Z"/><path fill="#fff" d="M37 5l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/>',
 astronautAvatar:'<circle cx="32" cy="32" r="29" fill="#29395e"/><path fill="#dbefff" d="M13 31Q13 11 32 10Q52 11 52 31V49H12Z"/><rect x="17" y="20" width="30" height="21" rx="10" fill="#4faff0"/><path stroke="#eefbff" fill="none" d="M22 28Q26 20 37 24"/><path fill="#f8be63" d="M15 49H49V55H15Z"/><circle cx="8" cy="12" r="3" fill="#ffce6b"/>',
 lanternAvatar:'<circle cx="32" cy="32" r="29" fill="#303655"/><path fill="#b28652" d="M18 17h28l5 36H13Z"/><path fill="#ffe88b" d="M23 23h18l4 23H19Z"/><path fill="#ffc056" d="M32 27Q47 42 32 45Q17 42 32 27Z"/><path fill="none" stroke="#ffd98f" stroke-width="4" d="M22 16V8Q32-1 42 8V16"/><path stroke="#946a45" d="M32 22V48M17 37H47"/>',
 dragonAvatar:'<circle cx="32" cy="32" r="29" fill="#3a1b44"/><path fill="#fa6969" d="M7 47L12 12 26 22 40 18 54 7 58 47 41 57H23Z"/><path fill="#ffc86c" d="M12 12L24 22 15 29ZM54 7L40 18 52 26Z"/><path fill="#fff5ad" d="M15 30L28 36 17 41ZM49 30L36 36 47 41Z"/><path fill="#331b42" d="M30 41H35L32 47Z"/><path fill="none" stroke="#ffed9a" d="M22 47Q32 55 42 47"/>',
 prismAvatar:'<circle cx="32" cy="32" r="29" fill="#1d315c"/><path fill="#8ee7ff" d="M32 4L57 22 47 53 32 60 17 53 7 22Z"/><path fill="#ad91ff" d="M32 4L32 60 7 22Z"/><path fill="#ffb6ee" d="M32 4L57 22 32 36Z"/><path fill="#e9feff" d="M7 22L32 36 17 53Z"/><path fill="#6b83ec" d="M57 22L32 36 47 53Z"/><path fill="#f8ffff" d="M32 10l3 10 10 3-10 3-3 10-3-10-10-3 10-3Z"/>',
 foxAvatar:'<circle cx="32" cy="32" r="29" fill="#563954"/><path fill="#ffc35f" d="M7 44L9 7 26 20 38 20 55 7 57 44 32 59Z"/><path fill="#fff3b9" d="M7 44L23 32 32 42 41 32 57 44 32 59Z"/><path fill="#f28d48" d="M10 10L24 22 12 28ZM54 10L40 22 52 28Z"/><path fill="#17253c" d="M14 29L27 32 23 39 15 37ZM50 29L37 32 41 39 49 37Z"/><path fill="#1e2b44" d="M28 43H36L32 49Z"/>',
 happyEmote:'<circle cx="32" cy="32" r="29" fill="#ffcb51"/><path fill="none" stroke="#6a411d" stroke-width="4" d="M13 28Q20 14 27 28M37 28Q44 14 51 28"/><path fill="#74391e" d="M16 35H48Q43 53 32 54Q21 53 16 35Z"/><path fill="#fff" stroke="none" d="M21 36H43V42H21Z"/><circle cx="12" cy="35" r="4" fill="#fb8b78"/><circle cx="52" cy="35" r="4" fill="#fb8b78"/>',
 sleepEmote:'<circle cx="30" cy="35" r="25" fill="#80bdf6"/><path fill="none" stroke="#24416e" stroke-width="4" d="M13 35Q19 40 26 35M35 35Q42 40 49 35"/><ellipse cx="32" cy="45" rx="5" ry="7" fill="#263f69"/><path stroke="#f3fbff" stroke-width="4" fill="none" d="M41 7H53L41 17H53M50 22H60L50 30H60"/>',
 rageEmote:'<circle cx="32" cy="34" r="27" fill="#fb7758"/><path stroke="#563448" stroke-width="5" d="M13 22L27 30M51 22L37 30"/><path fill="#362d3b" d="M18 33H26V39H18ZM38 33H46V39H38Z"/><path fill="#fff5d8" d="M21 50Q32 39 43 50Z"/><path stroke="#ffdb6b" stroke-width="4" fill="none" d="M5 3L11 8 5 13M59 3L53 8 59 13"/>',
 partyEmote:'<path fill="#9b75f6" d="M7 58L16 18 47 46Z"/><path fill="#f9c86c" d="M10 43L34 50 7 58ZM13 33L37 39 30 32 16 24Z"/><path stroke="#ffe78b" stroke-width="5" fill="none" d="M24 18Q30 4 44 8M39 25Q49 15 59 22M48 35Q57 31 60 38"/><circle cx="17" cy="7" r="4" fill="#ff7e99"/><circle cx="55" cy="6" r="4" fill="#82ffdb"/><circle cx="56" cy="48" r="4" fill="#ace2ff"/>',
 wowEmote:'<circle cx="32" cy="32" r="29" fill="#8bf1ed"/><ellipse cx="20" cy="23" rx="7" ry="9" fill="#fff"/><ellipse cx="44" cy="23" rx="7" ry="9" fill="#fff"/><circle cx="20" cy="23" r="3" fill="#21345c"/><circle cx="44" cy="23" r="3" fill="#21345c"/><ellipse cx="32" cy="43" rx="9" ry="12" fill="#284064"/><path fill="#f5d2e8" d="M28 47H36V51H28Z"/><path stroke="#efffff" fill="none" d="M8 38L3 43M56 38L61 43"/>',
 ggEmote:'<path fill="#a3f490" d="M5 9H59V45H37L25 58V45H5Z"/><path fill="none" stroke="#164c49" stroke-width="5" d="M25 19H14V34H25V27H20M49 19H38V34H49V27H44"/><path fill="#fff6b5" d="M32 4L34 9 40 11 34 13 32 18 30 13 24 11 30 9Z"/>',
 auroraImpact:'<path fill="#76f3d9" d="M5 41Q19 1 30 21Q42 9 59 28Q43 25 35 43Q22 63 5 41Z"/><path fill="#ad85ff" d="M9 48Q21 31 33 33Q46 12 56 17Q43 47 35 53Q22 61 9 48Z"/><path fill="#fff" d="M37 4L39 11 46 13 39 15 37 22 35 15 28 13 35 11Z"/>',
 rippleImpact:'<ellipse cx="32" cy="43" rx="28" ry="15" fill="#50d6ff"/><ellipse cx="32" cy="43" rx="17" ry="8" fill="#d8ffff"/><path fill="#82edff" d="M32 5Q51 28 32 37Q13 28 32 5Z"/><path fill="#fff" stroke="none" d="M29 14Q20 25 28 30Z"/>',
 petalImpact:'<path fill="#9bf277" d="M31 49Q16 41 7 52Q25 60 32 49Z M33 49Q48 41 57 52Q39 60 32 49Z"/><path fill="#fb91cc" d="M32 5Q45 6 44 23Q61 16 63 32Q62 45 44 42Q48 59 32 59Q16 59 20 42Q2 45 1 32Q3 16 20 23Q19 6 32 5Z"/><circle cx="32" cy="32" r="10" fill="#ffe57e"/>',
 drakeImpact:'<path fill="#ff7345" d="M31 3Q48 13 39 26Q55 18 60 42Q64 60 32 61Q0 60 4 42Q9 22 20 29Q13 13 31 3Z"/><path fill="#ffc75d" d="M32 24Q49 40 42 53H22Q15 40 32 24Z"/><path fill="#fff3b2" d="M32 38L40 54H24Z"/>',
 cometImpact:'<path fill="#99adff" d="M4 57L28 8 56 29 7 58Z"/><path fill="#d9f3ff" d="M4 57L34 17 47 28Z"/><circle cx="43" cy="19" r="17" fill="#7f91ff"/><path fill="#fff" d="M43 6L47 15 56 19 47 23 43 32 39 23 30 19 39 15Z"/>',
 prismImpact:'<path fill="#97eefe" d="M32 3L60 32 32 61 4 32Z"/><path fill="#dc9afe" d="M32 3V61L4 32Z"/><path fill="#fff0b2" d="M32 15L48 32 32 49 16 32Z"/><path stroke="#fff" stroke-width="3" d="M5 5L17 17M59 5L47 17M59 59L47 47M5 59L17 47"/>'
});
const cosmeticEmoteCache=new Map();
function customEmoteImage(key){
 if(!A.customCosmeticColors[key]||!A.emotes[key]||!shapes[key])return null;
 if(!cosmeticEmoteCache.has(key)){
   const image=new Image();
   image.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" stroke="#101e42" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">'+shapes[key]+'</svg>');
   cosmeticEmoteCache.set(key,image);
 }
 const im=cosmeticEmoteCache.get(key);return im.complete&&im.naturalWidth?im:null
}
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute"><defs>'+[['gold','#fff781','#ffac00'],['purple','#fb77ff','#6c15da'],['mint','#73ffeb','#00d890']].map(([id,a,b])=>'<linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>').join('')+'</defs></svg>')
function icon(id){return '<svg aria-hidden="true" class="icon '+id+'" viewBox="0 0 64 64" stroke="#101e42" stroke-width="3.7" stroke-linejoin="round" stroke-linecap="round">'+(shapes[id]||shapes.star)+'</svg>'}
