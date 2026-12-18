// Kōro — construit l'app à partir des sources modulaires de src/
//
//   node src/build.js                → app/index.html + app/koro.css + app/koro.js (site koroapp.fr)
//   node src/build.js --mac FICHIER  → en plus, une version en un seul fichier pour l'app Mac (artifact)
//   node src/build.js --check A B    → reconstruit les versions « un seul fichier » et les compare à A (web) et B (Mac)
//
// Les fichiers de src/css et src/js sont assemblés dans l'ordre de src/order.json.
// Le JS reste un seul script à l'exécution : mêmes règles qu'avant (fonctions visibles partout, même ordre).
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const SRC=__dirname,ROOT=path.join(SRC,'..'),APP=path.join(ROOT,'app');
const rd=f=>fs.readFileSync(path.join(SRC,f),'utf8');
const order=JSON.parse(rd('order.json'));
const css=order.css.map(f=>rd('css/'+f)).join('');
// module 3D partagé (src/3d/koro-forest.js) : copié tel quel pour le site, et intégré à l'app
// sous forme de fonction KORO3D() qui ne charge three.js qu'au premier appel (écran Jardin, ambiance)
const k3d=rd('3d/koro-forest.js');
const k3dBody=k3d.replace(/^import .*$/mg,'').replace(/^export /mg,'');
// scènes d'ambiance (une par son) : même chargement, portée séparée
const kscBody=rd('3d/koro-scenes.js').replace(/^import .*$/mg,'').replace(/^export /mg,'');
const KORO3D='const KORO3D=()=>KORO3D.p||(KORO3D.p=Promise.all([import(THREE_URL),import(SKY_URL),import(BGU_URL)])'
  +'.then(([THREE,{Sky},{mergeGeometries}])=>{const F=(()=>{'+k3dBody+'\nreturn{createForest,renderStill}})();const SC=(()=>{'+kscBody+'\nreturn{renderScene}})();return{...F,...SC}})'
  +'.catch(e=>{KORO3D.p=null;throw e}));';
const js0=order.js.map(f=>rd('js/'+f)).join('');
if(js0.split('/*@KORO3D*/').length!==2)throw new Error('repère /*@KORO3D*/');
const js=js0.replace('/*@KORO3D*/',()=>KORO3D);
const shell=rd('shell.html');
const SW='\nif("serviceWorker" in navigator&&location.protocol!=="file:")navigator.serviceWorker.register("sw.js").catch(()=>{});';
const fill=(pre,head,cssPart,jsPart)=>{let s=shell;
  for(const [k,v] of [['<!--@pre-->',pre],['<!--@head-->\n',head],['<!--@css-->',cssPart],['<!--@js-->',jsPart]]){
    if(s.split(k).length!==2)throw new Error('repère '+k);s=s.replace(k,()=>v)}
  return s};
const webJs=js.replace('/*SW*/',()=>SW),macJs=js.replace('/*SW*/','');
const inlineWeb=()=>fill('',rd('head-web.html'),'<style>'+css+'</style>','<script>'+webJs+'</script>');
const inlineMac=()=>fill(rd('pre-mac.html'),rd('head-mac.html'),'<style>'+css+'</style>','<script>'+macJs+'</script>');
const a=process.argv.slice(2);
if(a[0]==='--check'){
  const ok=(f,t)=>{const o=fs.readFileSync(f,'utf8');console.log(o===t?'identique':'DIFFÉRENT',path.basename(f),t.length);return o===t};
  const r=ok(a[1],inlineWeb())&ok(a[2],inlineMac());process.exit(r?0:1)}
const h=t=>crypto.createHash('sha1').update(t).digest('hex').slice(0,8);
fs.writeFileSync(path.join(APP,'koro.css'),css);
fs.writeFileSync(path.join(APP,'koro.js'),webJs);
fs.writeFileSync(path.join(APP,'index.html'),fill('',rd('head-web.html').replace('src="config.js"',()=>'src="config.js?v='+h(fs.readFileSync(path.join(APP,'config.js'),'utf8'))+'"'),
  `<link rel="stylesheet" href="koro.css?v=${h(css)}">`,`<script src="koro.js?v=${h(webJs)}"></script>`));
// le site vitrine lit la même source de couleurs
fs.writeFileSync(path.join(ROOT,'koro-tokens.css'),rd('css/00-tokens.css'));
fs.writeFileSync(path.join(ROOT,'koro-forest.js'),k3d);
// syntaxe
new Function(webJs);
console.log('site : app/index.html + koro.css ('+css.length+') + koro.js ('+webJs.length+')');
if(a[0]==='--mac'){fs.writeFileSync(a[1],inlineMac());console.log('mac :',a[1])}
