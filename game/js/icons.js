'use strict'
const shapes={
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
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute"><defs>'+[['gold','#fff781','#ffac00'],['purple','#fb77ff','#6c15da'],['mint','#73ffeb','#00d890']].map(([id,a,b])=>'<linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>').join('')+'</defs></svg>')
function icon(id){return '<svg aria-hidden="true" class="icon '+id+'" viewBox="0 0 64 64" stroke="#101e42" stroke-width="3.7" stroke-linejoin="round" stroke-linecap="round">'+(shapes[id]||shapes.star)+'</svg>'}
