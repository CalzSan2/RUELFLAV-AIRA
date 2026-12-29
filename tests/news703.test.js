'use strict'
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const ctx=vm.createContext({A:{},news(){},pages:{},document:{addEventListener(){},createElement(){return {}},head:{append(){}}}});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../game/js/news703.js'),'utf8'),ctx);
const {category,groups}=ctx.A.newsDesign703;
assert.equal(groups.length,5);
assert.equal(category('Ascensão dos Xunks'),'temporada');
assert.equal(category('Fragmento universal'),'evolucao');
assert.equal(category('Acessório de 2.000 moedas'),'evolucao');
assert.equal(category('Amizade e equipes'),'social');
assert.equal(category('Comunidade renovada'),'social');
assert.equal(category('AIRA Universe, quadrinhos e Rádio Aira'),'universo');
assert.equal(category('Otimização da performance'),'jogo');
assert.equal(ctx.news,ctx.pages.news);
console.log('Notícias: grupos editoriais, navegação e categorização OK');
