// Shared by the browser download button and the local release builder.
async function bundleJourney(readText,readData,encode){
 const files=["air/juno.mp4","air/aurora-iss.mp4","air/aurora-ground.mp4","vendor/kid.ttf","moons/herschel.jpeg","moons/tombaugh.jpeg","earth/hfar.jpeg","earth/hmid.jpeg","earth/hnear.jpeg","moons/mimas.jpeg","air/neptune.jpeg","air/saturn.jpeg","air/uranus.jpeg","moons/pluto.jpeg","moons/enceladus.jpeg","moons/titan-clouds.jpeg","moons/titan.png","moons/iapetus.jpeg","moons/ariel.jpeg","moons/umbriel.jpeg","moons/miranda.jpeg","moons/triton.jpeg","moons/charon.jpeg","moons/nix.jpeg","moons/nix.cmod","moons/hydra.jpeg","moons/hydra.cmod","air/lava.jpeg","air/milton.jpeg","air/mercury.jpeg","air/venus.jpeg","air/mars.jpeg","air/jupiter.jpeg","air/olympus.jpeg","air/caldera.jpeg","air/storm-series.jpeg","moons/moonMap.jpeg","air/night.png","air/aur.jpeg","air/clouds.jpeg","air/exoPic.jpeg","air/limb.png","air/map.png","air/map19.jpeg","air/meteor1.png","air/p4.jpeg","air/spot.jpeg","air/storm1.jpeg","mars/ridge.jpeg","mars/dunes.jpeg","moons/phobos.jpeg","moons/deimos.jpeg","moons/io.jpeg","moons/europa.jpeg","moons/ganymede.jpeg","moons/callisto.jpeg","earth/earth.jpeg","earth/shore.png","earth/range.png","earth/moon.jpeg","earth/valley.png","earth/lake.png","moons/phobos.cmod","moons/deimos.cmod"];
 files.push('air/uranus-opal.png');
 async function inline(page,folder){
  for(const match of [...page.matchAll(/<script src="([^"]+)"><\/script>|<link rel="stylesheet" href="([^"]+)">/g)]){
   const path=(folder+(match[1]||match[2])).replace('mars/../','');
   let contents=path==='scripts/collection.js'?'async function standalonePage(){return originalHTML}':await readText(path);
   if(path==='mars/main.css')contents=contents.replace('../vendor/kid.ttf',await readData('vendor/kid.ttf'));
   if(path==='main.css')contents+='\n/* '+await readText('vendor/OFL.txt')+' */';
   page=page.replace(match[0],()=>match[1]?'<script>'+contents+'<\/script>':'<style>'+contents+'</style>');
  }
  for(const file of files){
   if(file.startsWith('mars/')!==!!folder)continue;
   const rel=file.slice(folder.length);
   const data=await readData(file);
   page=page.replaceAll('"'+rel+'"',()=>'"'+data+'"').replaceAll("'"+rel+"'",()=>"'"+data+"'");
  }
  return page
 }
 const mars=await inline(await readText('mars/index.html'),'mars/');
 const gravity=encode(await readText('earth/gravity.html'));
 const meteor=encode(await readText('earth/meteors.html'));
 let html=await inline(await readText('index.html'),'');
 return html.replace('<\/script><script>(()=>{','\n(()=>{').replace('<!-- MARS -->',()=>
  Object.entries({gravity,meteor,valles:encode(mars)}).map(([key,content])=>'<script id="'+key+'Data" type="application/octet-stream">'+content+'<\/script>').join(''))
 .replace("f.src='mars/index.html';","f.srcdoc=new TextDecoder().decode(Uint8Array.from(atob(document.getElementById('vallesData').textContent),c=>c.charCodeAt(0)));")
}
async function standalonePage(){
 if(document.getElementById('vallesData'))return originalHTML;
 const get=async p=>{const r=await fetch(p);if(!r.ok)throw Error(p);return r};
 const data=async p=>{
  const blob=await (await get(p)).blob();
  const type=p.endsWith('.mp4')?'video/mp4':p.endsWith('.ttf')?'font/ttf':p.endsWith('.cmod')?'application/octet-stream':p.endsWith('.png')?'image/png':'image/jpeg';
  return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(blob.slice(0,blob.size,type))})
 };
 return bundleJourney(async p=>(await get(p)).text(),data,text=>{
  const bytes=new TextEncoder().encode(text);let binary='';
  for(let i=0;i<bytes.length;i+=16384)binary+=String.fromCharCode(...bytes.subarray(i,i+16384));
  return btoa(binary)
 })
}
if(typeof module!=='undefined')module.exports=bundleJourney;


