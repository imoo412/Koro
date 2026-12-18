/* ================= v9 · finitions =================
   1. Polices des styles de minuteur chargées à la demande : seule celle du style choisi au démarrage,
      toutes quand on ouvre Réglages › Minuteur (pour les aperçus). Fraunces seule pèse plusieurs centaines de Ko.
   2. Vibrations (téléphones Android : l'API n'existe pas sur iPhone dans un navigateur) :
      légère quand on coche une tâche, double quand une session de travail se termine. Désactivables. */
const LFN={
 fr:{fn_hap:'Vibrations',fn_hapd:'Une légère vibration quand tu coches une tâche, une double à la fin d’une session. Sur Android seulement : les navigateurs de l’iPhone ne vibrent pas.'},
 en:{fn_hap:'Vibrations',fn_hapd:'A light vibration when you tick a task, a double one when a session ends. Android only: iPhone browsers don’t vibrate.'},
 it:{fn_hap:'Vibrazioni',fn_hapd:'Una vibrazione leggera quando spunti un’attività, doppia alla fine di una sessione. Solo Android: i browser dell’iPhone non vibrano.'},
 ar:{fn_hap:'الاهتزاز',fn_hapd:'اهتزاز خفيف عند إنجاز مهمة، ومزدوج عند انتهاء الجلسة. على أندرويد فقط: متصفحات آيفون لا تهتز.'},
 ru:{fn_hap:'Вибрация',fn_hapd:'Лёгкая вибрация, когда отмечаешь задачу, двойная — в конце сессии. Только Android: браузеры iPhone не вибрируют.'},
 zh:{fn_hap:'振动',fn_hapd:'勾选任务时轻振一下，专注结束时振动两下。仅限安卓：iPhone 浏览器不支持振动。'},
 ja:{fn_hap:'バイブレーション',fn_hapd:'タスクを完了すると軽く、セッションが終わると2回振動します。Android のみ：iPhone のブラウザは振動しません。'}
};
for(const k in LFN)if(L[k])Object.assign(L[k],LFN[k]);

/* ---------- 1. polices à la demande ---------- */
const FSPEC={'Fraunces':'Fraunces:opsz,wght,SOFT,WONK@9..144,300..700,0..100,0..1','Caveat':'Caveat:wght@600','Oswald':'Oswald:wght@500','Instrument Serif':'Instrument+Serif',
  'Tilt Neon':'Tilt+Neon','Share Tech Mono':'Share+Tech+Mono','Fredoka':'Fredoka:wght@500','Anton':'Anton','Silkscreen':'Silkscreen','Special Elite':'Special+Elite','Quicksand':'Quicksand:wght@400'};
const fnDone=new Set();
const fnLoad=list=>{const need=[...new Set(list.map(f=>String(f||'').replace(/["']/g,'').trim()))].filter(f=>FSPEC[f]&&!fnDone.has(f));if(!need.length)return;
  need.forEach(f=>fnDone.add(f));const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?'+need.map(f=>'family='+FSPEC[f]).join('&')+'&display=swap';document.head.append(l)};
try{fnLoad([CK[clk]&&CK[clk].fd])}catch(e){}
{const p=$('sp_timer');if(p)new MutationObserver(()=>{if(!p.hidden)fnLoad(CKK.map(k=>CK[k].fd))}).observe(p,{attributes:true,attributeFilter:['hidden']})}
document.addEventListener('click',e=>{if(e.target.closest('#styles [data-k],#styles button'))setTimeout(()=>{try{fnLoad([CK[clk].fd])}catch(x){}},0)},true);

/* ---------- 2. vibrations ---------- */
const HAP={on:store.get('hap',true),ok:typeof navigator.vibrate==='function'};
const hap=p=>{if(HAP.on&&HAP.ok&&!calm.matches)try{navigator.vibrate(p)}catch(e){}};
document.addEventListener('click',e=>{if(e.target.closest('.tkc,.arck,.ck:not(.on)'))hap(12)},true);
{let n0=S.length;setInterval(()=>{if(S.length===n0+1){const s=S[S.length-1];if(s&&s.ok!==false&&Math.abs(Date.now()-((s.s||0)+(s.d||0)*1000))<15000)hap([30,70,30])}n0=S.length},1000)}
{const p=$('sp_timer');if(p&&HAP.ok){const w=document.createElement('div');w.className='fnhap';
  w.innerHTML=`<h3 data-i="fn_hap"></h3><div class="fnrow"><p class="lbl" data-i="fn_hapd"></p><button type="button" class="sw2 fnsw" role="switch" aria-checked="${HAP.on}" data-i-aria="fn_hap"></button></div>`;p.append(w);
  const sw=w.querySelector('button'),lab=()=>{w.querySelectorAll('[data-i]').forEach(x=>x.textContent=t(x.dataset.i));sw.setAttribute('aria-label',t('fn_hap'))};lab();
  sw.onclick=()=>{HAP.on=!HAP.on;store.set('hap',HAP.on);sw.setAttribute('aria-checked',HAP.on);if(HAP.on)hap(15)};
  new MutationObserver(lab).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})}}

/* ---------- 3. accessibilité : champs sans libellé (l'indication sert de nom pour les lecteurs d'écran) ---------- */
const fnLabels=()=>document.querySelectorAll('input.intent,#tdQ').forEach(i=>{if(i.placeholder)i.setAttribute('aria-label',i.placeholder)});
window.__orgShow=(f=>v=>{f&&f(v);setTimeout(fnLabels,0)})(window.__orgShow);
new MutationObserver(()=>setTimeout(fnLabels,0)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
fnLabels();
