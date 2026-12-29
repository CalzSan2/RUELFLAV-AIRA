'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const dir=path.join(__dirname,'../game/js'),script=fs.readFileSync(path.join(dir,'audio.js'),'utf8'),collect=fs.readFileSync(path.join(dir,'collect.js'),'utf8')
const saved=[],handlers={},intervals=[],panels=[]
class FakeAudio{
 constructor(){this.paused=true;this.volume=0;this.currentTime=0;this.duration=125.7;this.src=''}
 play(){this.paused=false;return Promise.resolve()}
 pause(){this.paused=true}
}
const context=vm.createContext({
 console,Audio:FakeAudio,window:{},document:{hidden:false,querySelector:()=>null,getElementById:()=>null,addEventListener:(k,fn)=>handlers[k]=fn},
 setInterval:f=>intervals.push(f),settings:{score702:false,song:29,music:72,sfx:20},activeGame:null,page:'jukebox',
 A:{save:(k,v)=>saved.push([k,JSON.parse(JSON.stringify(v))]),collectionHeroes:()=>[]},
 profile:{entry:0,coins:250,items:['album:0','album:1']},has:()=>false,active:()=>'',button:(k,l)=>'<button data-do="'+k+'">'+l+'</button>',panel:(...a)=>panels.push(a)
})
vm.runInContext(script,context);vm.runInContext(collect,context)
const ev=s=>vm.runInContext(s,context)
assert.equal(ev('songs.length'),10)
assert.equal(ev('songs.filter(s=>s.scene==="Lobby").length'),5)
assert.equal(ev('songs.filter(s=>s.scene==="Combate").length'),5)
for(const s of ev('songs'))assert(fs.statSync(path.join(__dirname,s.legacy?'../game/assets/trilha702':'../game/assets/trilha703',s.file+'.mp3')).size>500000)
ev('startScore702()')
assert.equal(ev('settings.radio703'),1);assert.equal(ev('songIndex'),8)
assert.match(ev('player702.src'),/neon\.mp3\?v=radio703/)
assert.equal(ev('settings.music'),72)
assert.equal(ev('songUnlocked(0)&&songUnlocked(5)&&!songUnlocked(27)'),true)
ev('chooseSong(10)')
for(let i=0;i<15;i++)ev('stepScore702(false)')
assert.equal(ev('songIndex'),0)
assert.match(ev('player702.src'),/ilha\.mp3/)
ev('chooseSong(-1)')
for(let i=0;i<15;i++)ev('stepScore702(false)')
assert.equal(ev('songIndex'),9);assert.match(ev('player702.src'),/farol\.mp3/)
ev('playing=false;stepScore702(radioMuted703())')
assert.equal(ev('player702.paused'),true);assert.equal(ev('player702.volume'),0)
ev('settings.score702=true;playing=true;activeGame=null;syncScore702()')
assert.equal(ev('songIndex'),6)
ev('activeGame={};syncScore702()')
assert.equal(ev('songIndex'),7)
ev('player702.onended()')
assert.equal(ev('songIndex'),3)
ev('activeGame=null;syncScore702()')
assert.equal(ev('songIndex'),0)
ev('jukebox()')
const html=panels.at(-1)[2]
assert.equal((html.match(/data-do="track:/g)||[]).length,10)
assert(!/Coleção retrô|Solstício|Pacotes de música/i.test(html))
ev('extras()');assert(!/Pacotes de música|data-do="album:/.test(panels.at(-1)[2]))
ev('expansionAction("album",0)');assert.equal(ev('profile.coins'),250);assert.equal(ev('profile.items.length'),2)
console.log('Rádio 703: dez faixas, quatro preservadas, migração do save antigo, seleção, pause, auto lobby/combate, final de faixa, packs removidos sem perder inventário: OK')
