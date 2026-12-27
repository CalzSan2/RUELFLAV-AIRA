'use strict'
function sigil62(name){
 const paths={
 heroes:'M6 17 3 6l5 3 4-6 4 6 5-3-3 11-6 5zM6 12l4 2m4 0 4-2M12 4v6m-2 7h4',
 pass:'m12 1 3 7 7 1-5 5 1 8-6-4-6 4 1-8-5-5 7-1zM12 8v7M9 11h6',
 missions:'M5 4H3v17h16V4h-3M8 2h6v4H8zM7 13l3 3 6-7',
 wardrobe:'m4 18 1-8 4-6 3-2 3 2 4 6 1 8-4 2-4-2-4 2zM9 4l3 6 3-6m-3 6v8M7 13l-1 6m11-6 1 6',
 shop:'M4 12v9h16v-9M2 9l3-6h14l3 6a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0ZM9 21v-7h6v7',
 news:'M3 5h15v15H5q-2 0-2-2zM6 9h9M6 13h5M6 16h9M18 8h3v10q0 2-3 2',
 friends:'M5 8a4 4 0 1 0 8 0 4 4 0 0 0-8 0M2 21v-1a7 6 0 0 1 14 0v1m0-17a4 4 0 0 1 0 8m2 3q4 1 4 6',
 team:'M12 2v20M2 12h20',gift:'M2 9h20v4H2zM4 13v8h16v-8M12 21V9Q1 9 6 4q4-3 6 5 2-8 6-5 5 5-6 5',
 gear:'m9 2 6 0 1 3 4 1 2 5-2 2 1 4-4 4-4-1-3 2-5-2v-4l-3-2 1-6 4-1zM8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
 play:'M3 2l17 10L3 22l4-10zM7 12h13',
 prev:'M16 3l-9 9 9 9',next:'M8 3l9 9-9 9',coin:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M12 6l4 6-4 6-4-6z',gem:'M2 9l5-6h10l5 6-10 12zM2 9h20M12 3l-4 6 4 12 4-12z'
 }
 return '<svg aria-hidden="true" class="emblem62 '+(name==='play'?'launch62':name)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'
}