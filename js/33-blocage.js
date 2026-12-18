/* ================= v6 lot 11 : blocage — sites sur Mac, sortie d'urgence, plein écran et rappel dans le navigateur ================= */
const LBK={
  fr:{bk_runw:'Session en cours jusqu’à {t}',bk_sites:'Sites bloqués',bk_sitesd:'Pendant la session, Kōro ferme les onglets de ces sites dans Safari, Chrome, Arc, Edge et Brave. La première fois, macOS te demande d’autoriser Kōro à contrôler chaque navigateur.',bk_add:'Ajouter un site',bk_addp:'exemple.com',bk_rm:'Retirer {s}',bk_tab:'Onglet fermé : {s}',
    bk_exit:'Sortie d’urgence',bk_exitq:'Arrêter la session maintenant ?',bk_exitd:'Tes apps et tes sites seront débloqués et la session s’arrête. Prends une respiration : le bouton s’active dans quelques secondes.',bk_exitd2:'La session s’arrête. Prends une respiration : le bouton s’active dans quelques secondes.',bk_keep:'Continuer la session',bk_go:'Arrêter ({n})',bk_go0:'Arrêter maintenant',bk_exits:'Sorties d’urgence cette semaine : {n}',
    bk_web:'Dans un navigateur, Kōro ne peut pas bloquer tes autres apps. Il passe en plein écran et te prévient doucement si tu changes d’onglet.',bk_ios:'Sur iPhone et iPad, active le mode Concentration d’Apple (Réglages → Concentration) : le blocage d’apps arrivera avec l’app Kōro de l’App Store.',bk_and:'Sur Android, utilise Bien-être numérique → Mode Concentration : le blocage d’apps arrivera avec l’app Kōro Android.',bk_mac:'Installe l’app Kōro pour Mac pour bloquer vraiment tes apps et tes sites.',
    bk_full:'Plein écran pendant la session',bk_back:'Tu as quitté Kōro {t}. On reprend ?',bk_backok:'Je reprends',bk_away:'Aujourd’hui : {n} sorties de Kōro pendant tes sessions',bk_cleaned:'« Ne pas déranger » a été coupé : la session précédente s’était arrêtée avec l’app.'},
  en:{bk_runw:'Session running until {t}',bk_sites:'Blocked sites',bk_sitesd:'During the session, Kōro closes tabs of these sites in Safari, Chrome, Arc, Edge and Brave. The first time, macOS asks you to let Kōro control each browser.',bk_add:'Add a site',bk_addp:'example.com',bk_rm:'Remove {s}',bk_tab:'Tab closed: {s}',
    bk_exit:'Emergency exit',bk_exitq:'Stop the session now?',bk_exitd:'Your apps and sites will be unblocked and the session ends. Take a breath: the button turns on in a few seconds.',bk_exitd2:'The session ends. Take a breath: the button turns on in a few seconds.',bk_keep:'Keep going',bk_go:'Stop ({n})',bk_go0:'Stop now',bk_exits:'Emergency exits this week: {n}',
    bk_web:'In a browser, Kōro can’t block your other apps. It goes full screen and gently lets you know if you switch tabs.',bk_ios:'On iPhone and iPad, turn on Apple’s Focus mode (Settings → Focus): app blocking will come with the Kōro App Store app.',bk_and:'On Android, use Digital Wellbeing → Focus mode: app blocking will come with the Kōro Android app.',bk_mac:'Install the Kōro Mac app to really block your apps and sites.',
    bk_full:'Full screen during the session',bk_back:'You left Kōro for {t}. Back to it?',bk_backok:'I’m back',bk_away:'Today: {n} times you left Kōro during sessions',bk_cleaned:'“Do Not Disturb” was turned off: the last session stopped when the app closed.'},
  it:{bk_runw:'Sessione in corso fino alle {t}',bk_sites:'Siti bloccati',bk_sitesd:'Durante la sessione, Kōro chiude le schede di questi siti in Safari, Chrome, Arc, Edge e Brave. La prima volta macOS ti chiede di autorizzare Kōro a controllare ogni browser.',bk_add:'Aggiungi un sito',bk_addp:'esempio.it',bk_rm:'Rimuovi {s}',bk_tab:'Scheda chiusa: {s}',
    bk_exit:'Uscita di emergenza',bk_exitq:'Fermare la sessione adesso?',bk_exitd:'App e siti verranno sbloccati e la sessione finisce. Fai un respiro: il pulsante si attiva tra qualche secondo.',bk_exitd2:'La sessione finisce. Fai un respiro: il pulsante si attiva tra qualche secondo.',bk_keep:'Continua la sessione',bk_go:'Ferma ({n})',bk_go0:'Ferma adesso',bk_exits:'Uscite di emergenza questa settimana: {n}',
    bk_web:'In un browser, Kōro non può bloccare le altre app. Passa a schermo intero e ti avvisa con calma se cambi scheda.',bk_ios:'Su iPhone e iPad attiva la modalità Full immersion di Apple (Impostazioni → Full immersion): il blocco delle app arriverà con l’app Kōro dell’App Store.',bk_and:'Su Android usa Benessere digitale → Modalità Concentrazione: il blocco delle app arriverà con l’app Kōro Android.',bk_mac:'Installa l’app Kōro per Mac per bloccare davvero app e siti.',
    bk_full:'Schermo intero durante la sessione',bk_back:'Sei uscito da Kōro per {t}. Riprendiamo?',bk_backok:'Riprendo',bk_away:'Oggi: {n} uscite da Kōro durante le sessioni',bk_cleaned:'«Non disturbare» è stato disattivato: la sessione precedente si era fermata con l’app.'},
  ar:{bk_runw:'الجلسة مستمرة حتى {t}',bk_sites:'المواقع المحظورة',bk_sitesd:'أثناء الجلسة، يغلق Kōro علامات تبويب هذه المواقع في Safari وChrome وArc وEdge وBrave. في المرة الأولى يطلب macOS السماح لـ Kōro بالتحكم في كل متصفح.',bk_add:'أضف موقعًا',bk_addp:'example.com',bk_rm:'إزالة {s}',bk_tab:'أُغلقت علامة تبويب: {s}',
    bk_exit:'خروج طارئ',bk_exitq:'إيقاف الجلسة الآن؟',bk_exitd:'سيُرفع الحظر عن تطبيقاتك ومواقعك وتنتهي الجلسة. خذ نفسًا: يتفعّل الزر بعد ثوانٍ.',bk_exitd2:'تنتهي الجلسة. خذ نفسًا: يتفعّل الزر بعد ثوانٍ.',bk_keep:'متابعة الجلسة',bk_go:'إيقاف ({n})',bk_go0:'إيقاف الآن',bk_exits:'الخروج الطارئ هذا الأسبوع: {n}',
    bk_web:'في المتصفح، لا يستطيع Kōro حظر تطبيقاتك الأخرى. ينتقل إلى ملء الشاشة وينبّهك بلطف إذا غيّرت علامة التبويب.',bk_ios:'على iPhone وiPad، فعّل وضع التركيز من Apple (الإعدادات ← التركيز): سيأتي حظر التطبيقات مع تطبيق Kōro في App Store.',bk_and:'على Android، استخدم الصحة الرقمية ← وضع التركيز: سيأتي حظر التطبيقات مع تطبيق Kōro لأندرويد.',bk_mac:'ثبّت تطبيق Kōro لنظام Mac لحظر تطبيقاتك ومواقعك فعليًا.',
    bk_full:'ملء الشاشة أثناء الجلسة',bk_back:'غادرت Kōro لمدة {t}. نعود؟',bk_backok:'أعود',bk_away:'اليوم: غادرت Kōro {n} مرات أثناء جلساتك',bk_cleaned:'أُوقف «عدم الإزعاج»: توقفت الجلسة السابقة مع إغلاق التطبيق.'},
  ru:{bk_runw:'Сессия идёт до {t}',bk_sites:'Заблокированные сайты',bk_sitesd:'Во время сессии Kōro закрывает вкладки этих сайтов в Safari, Chrome, Arc, Edge и Brave. В первый раз macOS попросит разрешить Kōro управлять каждым браузером.',bk_add:'Добавить сайт',bk_addp:'example.com',bk_rm:'Убрать {s}',bk_tab:'Вкладка закрыта: {s}',
    bk_exit:'Экстренный выход',bk_exitq:'Остановить сессию сейчас?',bk_exitd:'Приложения и сайты разблокируются, сессия закончится. Сделай вдох: кнопка включится через несколько секунд.',bk_exitd2:'Сессия закончится. Сделай вдох: кнопка включится через несколько секунд.',bk_keep:'Продолжить',bk_go:'Остановить ({n})',bk_go0:'Остановить',bk_exits:'Экстренных выходов на этой неделе: {n}',
    bk_web:'В браузере Kōro не может блокировать другие приложения. Он переходит в полноэкранный режим и мягко напоминает, если ты сменишь вкладку.',bk_ios:'На iPhone и iPad включи режим «Фокусирование» (Настройки → Фокусирование): блокировка приложений появится в приложении Kōro из App Store.',bk_and:'На Android используй «Цифровое благополучие» → «Режим фокусировки»: блокировка появится в приложении Kōro для Android.',bk_mac:'Установи приложение Kōro для Mac, чтобы по-настоящему блокировать приложения и сайты.',
    bk_full:'Полный экран во время сессии',bk_back:'Ты отсутствовал {t}. Продолжим?',bk_backok:'Продолжаю',bk_away:'Сегодня: уходов из Kōro во время сессий — {n}',bk_cleaned:'«Не беспокоить» выключен: прошлая сессия остановилась вместе с приложением.'},
  zh:{bk_runw:'专注进行到 {t}',bk_sites:'屏蔽的网站',bk_sitesd:'专注期间，Kōro 会在 Safari、Chrome、Arc、Edge 和 Brave 中关闭这些网站的标签页。第一次使用时，macOS 会请你允许 Kōro 控制每个浏览器。',bk_add:'添加网站',bk_addp:'example.com',bk_rm:'移除 {s}',bk_tab:'已关闭标签页：{s}',
    bk_exit:'紧急退出',bk_exitq:'现在结束专注？',bk_exitd:'你的应用和网站将解除屏蔽，专注结束。先深呼吸：按钮几秒后可用。',bk_exitd2:'专注结束。先深呼吸：按钮几秒后可用。',bk_keep:'继续专注',bk_go:'结束（{n}）',bk_go0:'立即结束',bk_exits:'本周紧急退出：{n} 次',
    bk_web:'在浏览器中，Kōro 无法屏蔽其他应用。它会切换到全屏，并在你切换标签页时温和提醒。',bk_ios:'在 iPhone 和 iPad 上，请开启 Apple 的专注模式（设置 → 专注模式）：应用屏蔽将随 App Store 版 Kōro 推出。',bk_and:'在 Android 上，请使用数字健康 → 专注模式：应用屏蔽将随 Kōro 安卓版推出。',bk_mac:'安装 Kōro Mac 应用，才能真正屏蔽应用和网站。',
    bk_full:'专注期间全屏',bk_back:'你离开了 Kōro {t}。继续吗？',bk_backok:'继续',bk_away:'今天专注期间离开 Kōro {n} 次',bk_cleaned:'已关闭“勿扰模式”：上次专注随应用关闭而停止。'},
  ja:{bk_runw:'{t} までセッション中',bk_sites:'ブロックするサイト',bk_sitesd:'セッション中、Kōro は Safari・Chrome・Arc・Edge・Brave でこれらのサイトのタブを閉じます。初回は各ブラウザの操作を Kōro に許可するよう macOS が確認します。',bk_add:'サイトを追加',bk_addp:'example.com',bk_rm:'{s} を外す',bk_tab:'タブを閉じました：{s}',
    bk_exit:'緊急停止',bk_exitq:'今すぐセッションを止めますか？',bk_exitd:'アプリとサイトのブロックが解除され、セッションが終わります。ひと呼吸おいて：ボタンは数秒後に押せます。',bk_exitd2:'セッションが終わります。ひと呼吸おいて：ボタンは数秒後に押せます。',bk_keep:'続ける',bk_go:'止める（{n}）',bk_go0:'今すぐ止める',bk_exits:'今週の緊急停止：{n} 回',
    bk_web:'ブラウザでは、Kōro は他のアプリをブロックできません。全画面になり、タブを切り替えたときにそっと知らせます。',bk_ios:'iPhone・iPad では Apple の集中モード（設定 → 集中モード）を使ってください。アプリのブロックは App Store 版 Kōro で対応予定です。',bk_and:'Android では Digital Wellbeing → 集中モードを使ってください。アプリのブロックは Kōro Android アプリで対応予定です。',bk_mac:'アプリやサイトを本当にブロックするには Kōro の Mac アプリを入れてください。',
    bk_full:'セッション中は全画面',bk_back:'{t} Kōro を離れていました。再開しますか？',bk_backok:'再開する',bk_away:'今日：セッション中に Kōro を離れた回数 {n}',bk_cleaned:'「おやすみモード」をオフにしました：前回のセッションはアプリと一緒に止まっていました。'}
};
for(const k in LBK)if(L[k])Object.assign(L[k],LBK[k]);

/* ---------- Mac : sites bloqués (onglets fermés dans les navigateurs ouverts) ---------- */
const BK_DEF=['youtube.com','instagram.com','tiktok.com','x.com','twitter.com','reddit.com','facebook.com','netflix.com','twitch.tv','snapchat.com'];
let BKS=store.get('fSites',null);if(!Array.isArray(BKS))BKS=BK_DEF.slice();
const bkSave=()=>store.set('fSites',BKS);
const bkClean=v=>{v=String(v||'').trim().toLowerCase().replace(/^[a-z]+:\/\//,'').replace(/^www\./,'').split(/[/?#\s]/)[0];return/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(v)?v:''};
const BK_BR=[['Safari','safari'],['Google Chrome','chrome'],['Arc','chrome'],['Microsoft Edge','chrome'],['Brave Browser','chrome']];
/* noms de domaine vérifiés par bkClean : ni guillemet ni apostrophe possible */
/* « ://site » ou « .site/ » : x.com ne touche pas netflix.com */
const bkCond=()=>BKS.map(d=>`URL contains "://${d}" or URL contains ".${d}/"`).join(' or ');
const bkScript=app=>`tell application "${app}"
set n to 0
repeat with w in windows
set ts to (every tab of w whose ${bkCond()})
set n to n + (count of ts)
repeat with i from (count of ts) to 1 by -1
close item i of ts
end repeat
end repeat
return n
end tell`;
let bkLast=0;
window.__siteEnforce=async ps=>{if(!BKS.length||Date.now()-bkLast<4500)return;bkLast=Date.now();
  for(const[app]of BK_BR){if(!ps.includes('/'+app+'.app/Contents/MacOS/'))continue;
    try{const r=await D.childProcess.exec('osascript '+bkScript(app).split('\n').map(l=>`-e '${l}'`).join(' '));const n=parseInt(r.stdout,10)||0;if(n)toast(t('bk_tab',{s:app}))}catch(e){}}};

/* ---------- fiabilité : « Ne pas déranger » jamais laissé allumé ---------- */
const bkBoot=(tries=0)=>{if(!isApp()){if(tries<20)setTimeout(()=>bkBoot(tries+1),500);return}
  const lv=store.get('fLive',null);if(!lv)return;
  /* l'app s'est fermée pendant une session : si elle n'est plus en cours, on éteint et on nettoie */
  setTimeout(()=>{if(FX.active)return;if(lv.dnd&&isFull()){runSc(FX.b);toast(t('bk_cleaned'))}store.set('fLive',null)},3500)};
bkBoot();

/* ---------- sortie d'urgence : confirmation + 10 s ---------- */
let BKX=store.get('fExits',[]);if(!Array.isArray(BKX))BKX=[];
const bkWeekN=()=>{const w=+weekStart(new Date());return BKX.filter(x=>x>=w).length};
const bkDlg=document.createElement('dialog');bkDlg.id='bkDlg';bkDlg.className='iosd bkd';bkDlg.setAttribute('aria-labelledby','bkQ');document.body.appendChild(bkDlg);
let bkTm=null;
const bkExit=onStop=>{let n=10;const blocking=isFull()&&FX.active;
  const draw=()=>{bkDlg.innerHTML=`<h2 id="bkQ">${esc(t('bk_exitq'))}</h2><p class="lbl">${esc(t(blocking?'bk_exitd':'bk_exitd2'))}</p><div class="bkb"><button class="go" data-bx="keep">${esc(t('bk_keep'))}</button><button class="gh" data-bx="stop"${n>0?' disabled':''}>${esc(n>0?t('bk_go',{n}):t('bk_go0'))}</button></div>`};
  draw();bkDlg.showModal();bkDlg.querySelector('[data-bx=keep]').focus();clearInterval(bkTm);
  bkTm=setInterval(()=>{n--;const b=bkDlg.querySelector('[data-bx=stop]');if(!b){clearInterval(bkTm);return}b.disabled=n>0;b.textContent=n>0?t('bk_go',{n}):t('bk_go0');if(n<=0)clearInterval(bkTm)},1000);
  bkDlg.onclick=e=>{const b=e.target.closest('[data-bx]');if(!b)return;clearInterval(bkTm);bkDlg.close();
    if(b.dataset.bx==='stop'){BKX.push(Date.now());BKX=BKX.filter(x=>x>Date.now()-60*864e5);store.set('fExits',BKX);onStop();drawFocus()}}};
bkDlg.addEventListener('close',()=>clearInterval(bkTm));
/* la session « Concentration » passe par la sortie d'urgence */
$('dGo').onclick=()=>{unlock();if(DP.run){bkExit(()=>{if(DP.run)failDeep();bkFullOff()});return}
  DP.start=Date.now();DP.end=DP.start+DP.dur*60e3;DP.run=true;saveD();askPerms();bkFullOn();drawD()};

/* ---------- navigateur : plein écran et rappel doux ---------- */
const bkPlat=()=>{const ua=navigator.userAgent;if(/iPad|iPhone|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))return'ios';if(/Android/i.test(ua))return'and';if(/Macintosh/.test(ua))return'mac';return'web'};
let BKF=store.get('fFull',false);
const bkFullOn=()=>{if(isApp()||!BKF||document.fullscreenElement)return;const el=document.documentElement;try{const p=el.requestFullscreen&&el.requestFullscreen({navigationUI:'hide'});if(p&&p.catch)p.catch(()=>{})}catch(e){}};
const bkFullOff=()=>{if(document.fullscreenElement&&!isApp()){try{document.exitFullscreen().catch(()=>{})}catch(e){}}};
const bkRunning=()=>DP.run||(typeof EX!=='undefined'&&EX.run)||(P.run&&P.mode==='work');
let bkAway=0;const BKA=store.get('fAway',{});
const bkTodayN=()=>BKA[ymd(new Date())]||0;
const bkBanner=document.createElement('div');bkBanner.className='bkback';bkBanner.setAttribute('role','status');bkBanner.hidden=true;document.body.appendChild(bkBanner);
document.addEventListener('visibilitychange',()=>{if(isApp())return;
  if(document.hidden){if(bkRunning())bkAway=Date.now();return}
  if(!bkAway)return;const s=Math.round((Date.now()-bkAway)/1000);bkAway=0;if(s<8||!bkRunning())return;
  const d=ymd(new Date());BKA[d]=(BKA[d]||0)+1;for(const k in BKA)if(k<ymd(new Date(Date.now()-14*864e5)))delete BKA[k];store.set('fAway',BKA);
  bkBanner.innerHTML=`<p>${esc(t('bk_back',{t:s<60?s+' s':fmtDur(s/60)}))}</p><button class="go sm" data-bb="ok">${esc(t('bk_backok'))}</button>`;bkBanner.hidden=false;
  if(view==='deep')drawFocus()});
bkBanner.addEventListener('click',e=>{if(e.target.closest('[data-bb]')){bkBanner.hidden=true;bkFullOn()}});
/* fin de session concentration : on sort du plein écran */
{let was=DP.run;setInterval(()=>{if(was&&!DP.run)bkFullOff();was=DP.run},1000)}

/* ---------- affichage dans la page Concentration ---------- */
window.__fAfter=()=>{const box=$('fBox'),stat=$('fStat');
  if(!isApp()){box.hidden=false;const p=bkPlat(),n=bkTodayN();
    stat.textContent=[t('bk_web'),p==='ios'?t('bk_ios'):p==='and'?t('bk_and'):p==='mac'&&!(FX.inst==='available'||FX.inst==='installed')?t('bk_mac'):'',n?t('bk_away',{n}):''].filter(Boolean).join(' ')}
  const w=bkWeekN();if(w)stat.textContent+=(stat.textContent?' · ':'')+t('bk_exits',{n:w})};
window.__fSetAfter=box=>{let h='';
  if(isFull())h+=`<div class="bksites"><b>${esc(t('bk_sites'))} (${BKS.length})</b><p class="how">${esc(t('bk_sitesd'))}</p><div class="bkchips">${BKS.map(s=>`<span class="bkchip">${esc(s)}<button type="button" data-rm="${esc(s)}" aria-label="${esc(t('bk_rm',{s}))}">×</button></span>`).join('')}</div>
    <form class="bkadd"><input id="bkIn" placeholder="${esc(t('bk_addp'))}" aria-label="${esc(t('bk_add'))}" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="url"><button class="gh sm">${esc(t('bk_add'))}</button></form></div>`;
  if(!isApp()){const pm=$('fPomo');if(pm)pm.closest('label').hidden=true}
  if(!isApp())h+=`<label class="chk"><input type="checkbox" id="bkFull"${BKF?' checked':''}><span>${esc(t('bk_full'))}</span></label>`;
  if(!h)return;const d=document.createElement('div');d.className='bkx';d.innerHTML=h;box.appendChild(d);
  const f=$('bkFull');if(f)f.onchange=e=>{BKF=e.target.checked;store.set('fFull',BKF)};
  d.addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(!b)return;BKS=BKS.filter(x=>x!==b.dataset.rm);bkSave();buildFSet()});
  const fm=d.querySelector('.bkadd');if(fm)fm.onsubmit=e=>{e.preventDefault();const v=bkClean($('bkIn').value);if(!v){$('bkIn').focus();return}if(!BKS.includes(v))BKS.push(v);bkSave();buildFSet();setTimeout(()=>{const i=$('bkIn');if(i)i.focus()},0)}};
window.__bkFull=isFull;
buildFSet();drawFocus();drawD();
