/* ================= v6 : thèmes de couleur + réglages en fenêtre centrée ================= */
const LTH={
  fr:{thm:'Thème',thm_m:'Clair ou sombre',thm_d:'Sombre',thm_l:'Clair',sn_acc:'Compte',sn_look:'Apparence',sn_study:'Études',sn_timer:'Minuteur',sn_lang:'Langue',pals:'Noir et blanc|Nature|Ardoise|Océan|Sable|Lavande'},
  en:{thm:'Theme',thm_m:'Light or dark',thm_d:'Dark',thm_l:'Light',sn_acc:'Account',sn_look:'Appearance',sn_study:'Studies',sn_timer:'Timer',sn_lang:'Language',pals:'Black & white|Nature|Slate|Ocean|Sand|Lavender'},
  it:{thm:'Tema',thm_m:'Chiaro o scuro',thm_d:'Scuro',thm_l:'Chiaro',sn_acc:'Account',sn_look:'Aspetto',sn_study:'Studio',sn_timer:'Timer',sn_lang:'Lingua',pals:'Bianco e nero|Natura|Ardesia|Oceano|Sabbia|Lavanda'},
  ar:{thm:'السمة',thm_m:'فاتح أو داكن',thm_d:'داكن',thm_l:'فاتح',sn_acc:'الحساب',sn_look:'المظهر',sn_study:'الدراسة',sn_timer:'المؤقّت',sn_lang:'اللغة',pals:'أبيض وأسود|طبيعة|أردواز|محيط|رمل|خزامى'},
  ru:{thm:'Тема',thm_m:'Светлая или тёмная',thm_d:'Тёмная',thm_l:'Светлая',sn_acc:'Аккаунт',sn_look:'Оформление',sn_study:'Учёба',sn_timer:'Таймер',sn_lang:'Язык',pals:'Чёрно-белая|Природа|Сланец|Океан|Песок|Лаванда'},
  zh:{thm:'主题',thm_m:'浅色或深色',thm_d:'深色',thm_l:'浅色',sn_acc:'账户',sn_look:'外观',sn_study:'学习',sn_timer:'计时器',sn_lang:'语言',pals:'黑白|自然|石板|海洋|沙色|薰衣草'},
  ja:{thm:'テーマ',thm_m:'ライトまたはダーク',thm_d:'ダーク',thm_l:'ライト',sn_acc:'アカウント',sn_look:'外観',sn_study:'学習',sn_timer:'タイマー',sn_lang:'言語',pals:'白黒|ネイチャー|スレート|オーシャン|サンド|ラベンダー'}
};
for(const k in LTH)if(L[k])Object.assign(L[k],LTH[k]);

/* ---------- thèmes de couleur ---------- */
const PALS=[['mono',['#000000','#F5F5F5','#8a8a8a']],['nature',['#0E1310','#2E6A45','#86C597']],['slate',['#0D1014','#2F5577','#93BCE0']],
  ['ocean',['#06121A','#0E6A8A','#6CCBE8']],['sand',['#F6F0E7','#9A4F1E','#EBA56C']],['lav',['#0E0C15','#5B47A8','#B6A6F2']]];
let PAL=store.get('pal','nature');if(!PALS.some(p=>p[0]===PAL))PAL='mono';
const palApply=()=>{document.documentElement.dataset.pal=PAL};
const drawPal=()=>{const g=$('palG');if(!g)return;const n=t('pals').split('|');
  g.setAttribute('aria-label',t('thm'));
  g.innerHTML=PALS.map(([k,c],i)=>`<button type="button" data-p="${k}" aria-pressed="${k===PAL}"><i aria-hidden="true">${c.map(x=>`<b style="background:${x}"></b>`).join('')}</i><span>${esc(n[i]||k)}</span></button>`).join('')};
$('palG').onclick=e=>{const b=e.target.closest('button[data-p]');if(!b)return;PAL=b.dataset.p;store.set('pal',PAL);palApply();drawPal();paint()};
window.__drawPal=drawPal;palApply();drawPal();

/* ---------- onglets des réglages ---------- */
let setTabK='acc',setBack=null;
const setTab=(k,focus)=>{if(!document.querySelector(`#setNav [data-s="${k}"]`))k='acc';setTabK=k;
  document.querySelectorAll('#setNav [role=tab]').forEach(b=>{const on=b.dataset.s===k;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on&&focus)b.focus()});
  document.querySelectorAll('#setC .setp').forEach(p=>p.hidden=p.dataset.s!==k);$('setC').scrollTop=0};
$('setNav').onclick=e=>{const b=e.target.closest('[role=tab]');if(b)setTab(b.dataset.s)};
$('setNav').onkeydown=e=>{const tabs=[...document.querySelectorAll('#setNav [role=tab]')],i=tabs.findIndex(b=>b.dataset.s===setTabK);let j=-1;
  const rtl=document.documentElement.dir==='rtl';
  if(e.key==='ArrowDown'||e.key===(rtl?'ArrowLeft':'ArrowRight'))j=(i+1)%tabs.length;
  else if(e.key==='ArrowUp'||e.key===(rtl?'ArrowRight':'ArrowLeft'))j=(i-1+tabs.length)%tabs.length;
  else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;
  if(j>=0){e.preventDefault();setTab(tabs[j].dataset.s,true)}};
/* garder le clavier dans la fenêtre tant qu'elle est ouverte */
$('set').addEventListener('keydown',e=>{if(e.key!=='Tab')return;
  const f=[...$('set').querySelectorAll('button,input,select,textarea,[tabindex]:not([tabindex="-1"]),label.gh')].filter(x=>!x.disabled&&x.offsetParent&&x.tabIndex>=0);
  if(!f.length)return;const a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
window.__setOpen=(o,sec)=>{if(o){setBack=document.activeElement;if(sec)setTab(sec)}else if(setBack&&setBack.focus&&document.contains(setBack)){try{setBack.focus({preventScroll:true})}catch(e){}setBack=null}};
document.querySelectorAll('#set [data-i]').forEach(e=>e.textContent=t(e.dataset.i));
