'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'../',f),'utf8');
assert(!/js\/universe702\.js|universe702\.css/.test(read('game/index.html')));
assert(!/const episodes|function library|uTV702|A\.universeEpisodes/.test(read('game/js/universe702.js')));
assert(!/AIRA Universe|AIRA UNIVERSE/.test(read('game/index.html')));
assert(!/\.uTV702/.test(read('game/universe702.css')));
console.log('AIRA Universe e TV removidos do carregamento e interface; trios permanecem.');
