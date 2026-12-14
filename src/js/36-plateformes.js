/* ================= v7 : Windows, Linux, Mac, iPad et téléphone ================= */
/* plateforme détectée une fois : sert aux styles (barres de défilement, cibles tactiles) et aux raccourcis affichés */
const OS7=(()=>{const ua=navigator.userAgent,p=(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||'';
  if(/iPad|iPhone|iPod/.test(ua)||(/Mac/.test(p)&&navigator.maxTouchPoints>1))return'ios';
  if(/Android/i.test(ua))return'android';if(/Win/i.test(p)||/Windows/.test(ua))return'win';if(/Mac/i.test(p))return'mac';if(/CrOS/.test(ua))return'chromeos';if(/Linux/i.test(p+ua))return'linux';return'other'})();
document.documentElement.classList.add('os-'+OS7);
if(matchMedia('(pointer:coarse)').matches)document.documentElement.classList.add('touch');
const MOD7=OS7==='mac'||OS7==='ios'?'⌘':'Ctrl+';
/* raccourcis affichés avec la bonne touche */
{const k=$('kbFab');if(k)k.title='Kibo ('+MOD7+'J)'}

/* installer l'app : Chrome et Edge sur Windows, Linux, ChromeOS et Android */
const LPL7={fr:{pl_inst:'Installer Kōro',pl_ok:'Kōro est installé. Tu le trouveras avec tes autres apps.'},en:{pl_inst:'Install Kōro',pl_ok:'Kōro is installed. You’ll find it with your other apps.'},
  it:{pl_inst:'Installa Kōro',pl_ok:'Kōro è installato. Lo trovi tra le tue app.'},ar:{pl_inst:'تثبيت Kōro',pl_ok:'تم تثبيت Kōro. ستجده مع تطبيقاتك الأخرى.'},
  ru:{pl_inst:'Установить Kōro',pl_ok:'Kōro установлен. Он появится среди твоих приложений.'},zh:{pl_inst:'安装 Kōro',pl_ok:'Kōro 已安装，可在你的应用中找到。'},ja:{pl_inst:'Kōro をインストール',pl_ok:'Kōro をインストールしました。ほかのアプリと一緒に見つかります。'}};
for(const k in LPL7)if(L[k])Object.assign(L[k],LPL7[k]);
let pl7Evt=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pl7Evt=e;const b=$('instBtn');if(!b||isApp())return;
  b.hidden=false;b.querySelector('span').textContent=t('pl_inst');
  b.onclick=async()=>{if(!pl7Evt)return;pl7Evt.prompt();try{const r=await pl7Evt.userChoice;if(r&&r.outcome==='accepted')b.hidden=true}catch(x){}pl7Evt=null}});
window.addEventListener('appinstalled',()=>{const b=$('instBtn');if(b&&!isApp())b.hidden=true;toast(t('pl_ok'))});
