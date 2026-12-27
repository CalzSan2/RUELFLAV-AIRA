// Retain arena textures without preloading any character scans.
const atelier62=(()=>{
 const terrain=floors62.map(src=>{const im=new Image();im.src='data:image/webp;base64,'+src;return im})
 return {terrain,ready:Promise.all(terrain.map(im=>im.decode()))}
})()
