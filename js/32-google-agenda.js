/* ================= v6 lot 10 : Google Agenda dans les deux sens ================= */
const LGC={
  fr:{gc_btn:'Google Agenda',gc_t:'Google Agenda',gc_out:'Voir Kōro dans Google Agenda',gc_outd:'Ajoute ces liens privés dans Google Agenda : chacun devient un agenda séparé, avec sa propre couleur. Google les met à jour tout seul, en général en quelques heures.',
    gc_make:'Créer mes liens',gc_k_all:'Tout Kōro',gc_k_class:'Cours',gc_k_exam:'Examens',gc_k_hw:'Devoirs et tâches',gc_k_other:'Révisions et perso',gc_copy:'Copier',gc_copied:'Lien copié. Dans Google Agenda : Autres agendas → + → À partir de l’URL, puis colle-le.',
    gc_open:'Ouvrir Google Agenda',gc_rot:'Changer les liens',gc_rotq:'Changer tes liens ? Les anciens arrêtent de marcher, il faudra ajouter les nouveaux dans Google Agenda.',gc_rotok:'Changer',gc_priv:'Ces liens sont privés : ne les partage pas.',
    gc_in:'Voir Google Agenda dans Kōro',gc_ind:'Dans Google Agenda : Paramètres → ton agenda → Intégrer l’agenda → « Adresse secrète au format iCal ». Copie-la ici.',gc_url:'Adresse secrète au format iCal',gc_sync:'Synchroniser',gc_stop:'Arrêter',
    gc_last:'{n} événements · mis à jour {t}',gc_sort:'Triés : {s}',gc_none:'Aucun événement trouvé dans cet agenda.',gc_badurl:'Cette adresse n’est pas une adresse d’agenda Google, Outlook ou iCloud.',gc_fail:'Impossible de lire cet agenda. Vérifie l’adresse secrète.',
    gc_ok:'{n} événements importés de Google Agenda.',gc_stopd:'Agenda Google retiré de Kōro.',gc_login:'Connecte-toi à ton compte Kōro pour relier Google Agenda.',gc_srv:'Le serveur Kōro n’est pas encore prêt pour Google Agenda.',gc_auto:'Kōro relit cet agenda à chaque ouverture, au plus toutes les 3 heures.',gc_src:'Google'},
  en:{gc_btn:'Google Calendar',gc_t:'Google Calendar',gc_out:'See Kōro in Google Calendar',gc_outd:'Add these private links to Google Calendar: each one becomes a separate calendar with its own colour. Google refreshes them on its own, usually within a few hours.',
    gc_make:'Create my links',gc_k_all:'All of Kōro',gc_k_class:'Classes',gc_k_exam:'Exams',gc_k_hw:'Homework and tasks',gc_k_other:'Revision and personal',gc_copy:'Copy',gc_copied:'Link copied. In Google Calendar: Other calendars → + → From URL, then paste it.',
    gc_open:'Open Google Calendar',gc_rot:'Change my links',gc_rotq:'Change your links? The old ones stop working, and you’ll need to add the new ones in Google Calendar.',gc_rotok:'Change',gc_priv:'These links are private: don’t share them.',
    gc_in:'See Google Calendar in Kōro',gc_ind:'In Google Calendar: Settings → your calendar → Integrate calendar → “Secret address in iCal format”. Paste it here.',gc_url:'Secret address in iCal format',gc_sync:'Sync',gc_stop:'Stop',
    gc_last:'{n} events · updated {t}',gc_sort:'Sorted: {s}',gc_none:'No events found in this calendar.',gc_badurl:'This isn’t a Google, Outlook or iCloud calendar address.',gc_fail:'Couldn’t read this calendar. Check the secret address.',
    gc_ok:'{n} events imported from Google Calendar.',gc_stopd:'Google calendar removed from Kōro.',gc_login:'Sign in to your Kōro account to connect Google Calendar.',gc_srv:'The Kōro server isn’t ready for Google Calendar yet.',gc_auto:'Kōro rereads this calendar each time it opens, at most every 3 hours.',gc_src:'Google'},
  it:{gc_btn:'Google Calendar',gc_t:'Google Calendar',gc_out:'Vedi Kōro in Google Calendar',gc_outd:'Aggiungi questi link privati in Google Calendar: ognuno diventa un calendario separato, con il suo colore. Google li aggiorna da solo, di solito in poche ore.',
    gc_make:'Crea i miei link',gc_k_all:'Tutto Kōro',gc_k_class:'Lezioni',gc_k_exam:'Esami',gc_k_hw:'Compiti e attività',gc_k_other:'Ripassi e personale',gc_copy:'Copia',gc_copied:'Link copiato. In Google Calendar: Altri calendari → + → Da URL, poi incollalo.',
    gc_open:'Apri Google Calendar',gc_rot:'Cambia i link',gc_rotq:'Cambiare i link? I vecchi smettono di funzionare e dovrai aggiungere i nuovi in Google Calendar.',gc_rotok:'Cambia',gc_priv:'Questi link sono privati: non condividerli.',
    gc_in:'Vedi Google Calendar in Kōro',gc_ind:'In Google Calendar: Impostazioni → il tuo calendario → Integra calendario → «Indirizzo segreto in formato iCal». Incollalo qui.',gc_url:'Indirizzo segreto in formato iCal',gc_sync:'Sincronizza',gc_stop:'Interrompi',
    gc_last:'{n} eventi · aggiornato {t}',gc_sort:'Ordinati: {s}',gc_none:'Nessun evento trovato in questo calendario.',gc_badurl:'Non è un indirizzo di calendario Google, Outlook o iCloud.',gc_fail:'Impossibile leggere il calendario. Controlla l’indirizzo segreto.',
    gc_ok:'{n} eventi importati da Google Calendar.',gc_stopd:'Calendario Google rimosso da Kōro.',gc_login:'Accedi al tuo account Kōro per collegare Google Calendar.',gc_srv:'Il server Kōro non è ancora pronto per Google Calendar.',gc_auto:'Kōro rilegge il calendario a ogni apertura, al massimo ogni 3 ore.',gc_src:'Google'},
  ar:{gc_btn:'تقويم Google',gc_t:'تقويم Google',gc_out:'عرض Kōro في تقويم Google',gc_outd:'أضف هذه الروابط الخاصة إلى تقويم Google: يصبح كل رابط تقويمًا منفصلًا بلونه الخاص. يحدّثها Google تلقائيًا خلال بضع ساعات عادةً.',
    gc_make:'أنشئ روابطي',gc_k_all:'كل Kōro',gc_k_class:'الحصص',gc_k_exam:'الامتحانات',gc_k_hw:'الواجبات والمهام',gc_k_other:'المراجعة والشخصي',gc_copy:'نسخ',gc_copied:'تم نسخ الرابط. في تقويم Google: تقويمات أخرى ← + ← من عنوان URL، ثم الصقه.',
    gc_open:'فتح تقويم Google',gc_rot:'تغيير الروابط',gc_rotq:'تغيير روابطك؟ ستتوقف القديمة عن العمل وستحتاج إلى إضافة الجديدة في تقويم Google.',gc_rotok:'تغيير',gc_priv:'هذه الروابط خاصة: لا تشاركها.',
    gc_in:'عرض تقويم Google في Kōro',gc_ind:'في تقويم Google: الإعدادات ← تقويمك ← دمج التقويم ← «العنوان السري بتنسيق iCal». الصقه هنا.',gc_url:'العنوان السري بتنسيق iCal',gc_sync:'مزامنة',gc_stop:'إيقاف',
    gc_last:'{n} حدثًا · حُدّث {t}',gc_sort:'مصنّفة: {s}',gc_none:'لم يُعثر على أحداث في هذا التقويم.',gc_badurl:'هذا ليس عنوان تقويم Google أو Outlook أو iCloud.',gc_fail:'تعذّرت قراءة هذا التقويم. تحقّق من العنوان السري.',
    gc_ok:'تم استيراد {n} حدثًا من تقويم Google.',gc_stopd:'أُزيل تقويم Google من Kōro.',gc_login:'سجّل الدخول إلى حسابك في Kōro لربط تقويم Google.',gc_srv:'خادم Kōro ليس جاهزًا بعد لتقويم Google.',gc_auto:'يعيد Kōro قراءة هذا التقويم عند كل فتح، مرة كل 3 ساعات على الأكثر.',gc_src:'Google'},
  ru:{gc_btn:'Google Календарь',gc_t:'Google Календарь',gc_out:'Kōro в Google Календаре',gc_outd:'Добавь эти личные ссылки в Google Календарь: каждая станет отдельным календарём со своим цветом. Google обновляет их сам, обычно за несколько часов.',
    gc_make:'Создать ссылки',gc_k_all:'Весь Kōro',gc_k_class:'Занятия',gc_k_exam:'Экзамены',gc_k_hw:'Домашка и задачи',gc_k_other:'Повторение и личное',gc_copy:'Копировать',gc_copied:'Ссылка скопирована. В Google Календаре: Другие календари → + → Добавить по URL, затем вставь.',
    gc_open:'Открыть Google Календарь',gc_rot:'Сменить ссылки',gc_rotq:'Сменить ссылки? Старые перестанут работать, новые нужно будет добавить в Google Календарь.',gc_rotok:'Сменить',gc_priv:'Эти ссылки личные: не делись ими.',
    gc_in:'Google Календарь в Kōro',gc_ind:'В Google Календаре: Настройки → твой календарь → Интеграция календаря → «Закрытый адрес в формате iCal». Вставь его сюда.',gc_url:'Закрытый адрес в формате iCal',gc_sync:'Синхронизировать',gc_stop:'Отключить',
    gc_last:'Событий: {n} · обновлено {t}',gc_sort:'Разобрано: {s}',gc_none:'В этом календаре нет событий.',gc_badurl:'Это не адрес календаря Google, Outlook или iCloud.',gc_fail:'Не удалось прочитать календарь. Проверь закрытый адрес.',
    gc_ok:'Импортировано событий из Google Календаря: {n}.',gc_stopd:'Google Календарь отключён от Kōro.',gc_login:'Войди в аккаунт Kōro, чтобы подключить Google Календарь.',gc_srv:'Сервер Kōro ещё не готов для Google Календаря.',gc_auto:'Kōro перечитывает календарь при каждом открытии, не чаще раза в 3 часа.',gc_src:'Google'},
  zh:{gc_btn:'Google 日历',gc_t:'Google 日历',gc_out:'在 Google 日历中查看 Kōro',gc_outd:'将这些私人链接添加到 Google 日历：每个链接都会成为单独的日历，拥有自己的颜色。Google 会自动更新，通常几小时内完成。',
    gc_make:'生成我的链接',gc_k_all:'全部 Kōro',gc_k_class:'课程',gc_k_exam:'考试',gc_k_hw:'作业和任务',gc_k_other:'复习和个人',gc_copy:'复制',gc_copied:'链接已复制。在 Google 日历中：其他日历 → + → 通过网址添加，然后粘贴。',
    gc_open:'打开 Google 日历',gc_rot:'更换链接',gc_rotq:'更换链接？旧链接将失效，需要在 Google 日历中添加新链接。',gc_rotok:'更换',gc_priv:'这些链接是私人的，请勿分享。',
    gc_in:'在 Kōro 中查看 Google 日历',gc_ind:'在 Google 日历中：设置 → 你的日历 → 集成日历 →“iCal 格式的私密地址”。粘贴到这里。',gc_url:'iCal 格式的私密地址',gc_sync:'同步',gc_stop:'停止',
    gc_last:'{n} 个事件 · 更新于 {t}',gc_sort:'已分类：{s}',gc_none:'此日历中没有事件。',gc_badurl:'这不是 Google、Outlook 或 iCloud 日历地址。',gc_fail:'无法读取此日历，请检查私密地址。',
    gc_ok:'已从 Google 日历导入 {n} 个事件。',gc_stopd:'已从 Kōro 移除 Google 日历。',gc_login:'登录 Kōro 账户以连接 Google 日历。',gc_srv:'Kōro 服务器尚未准备好连接 Google 日历。',gc_auto:'Kōro 每次打开时都会重新读取此日历，最多每 3 小时一次。',gc_src:'Google'},
  ja:{gc_btn:'Google カレンダー',gc_t:'Google カレンダー',gc_out:'Google カレンダーで Kōro を見る',gc_outd:'この非公開リンクを Google カレンダーに追加すると、それぞれが色分けされた別のカレンダーになります。Google が自動で更新します（通常は数時間以内）。',
    gc_make:'リンクを作成',gc_k_all:'Kōro すべて',gc_k_class:'授業',gc_k_exam:'試験',gc_k_hw:'宿題とタスク',gc_k_other:'復習と個人',gc_copy:'コピー',gc_copied:'リンクをコピーしました。Google カレンダーで「他のカレンダー」→「+」→「URL で追加」に貼り付けてください。',
    gc_open:'Google カレンダーを開く',gc_rot:'リンクを変更',gc_rotq:'リンクを変更しますか？古いリンクは使えなくなり、新しいリンクを Google カレンダーに追加し直す必要があります。',gc_rotok:'変更',gc_priv:'このリンクは非公開です。共有しないでください。',
    gc_in:'Kōro で Google カレンダーを見る',gc_ind:'Google カレンダーで「設定」→ あなたのカレンダー →「カレンダーの統合」→「iCal 形式の非公開 URL」をコピーして貼り付けてください。',gc_url:'iCal 形式の非公開 URL',gc_sync:'同期',gc_stop:'停止',
    gc_last:'{n} 件 · {t} に更新',gc_sort:'分類：{s}',gc_none:'このカレンダーに予定はありません。',gc_badurl:'Google、Outlook、iCloud のカレンダーのアドレスではありません。',gc_fail:'カレンダーを読み込めませんでした。非公開 URL を確認してください。',
    gc_ok:'Google カレンダーから {n} 件を取り込みました。',gc_stopd:'Google カレンダーを Kōro から外しました。',gc_login:'Google カレンダーと連携するには Kōro にログインしてください。',gc_srv:'Kōro サーバーはまだ Google カレンダーに対応していません。',gc_auto:'Kōro は起動のたびに（最大 3 時間ごと）このカレンダーを読み直します。',gc_src:'Google'}
};
for(const k in LGC)if(L[k])Object.assign(L[k],LGC[k]);

/* ---------- tri automatique : type d'après les mots-clés, matière d'après le nom ---------- */
const GC_KW=[
  ['exam',/\b(ds|dst|devoir surveill[ée]|exam\w*|partiel\w*|contr[oô]le|interro\w*|colles?|bac blanc|concours|midterm|final|quiz|verifica|esame|compito in classe|test)\b/],
  ['hw',/\b(dm|devoirs?|homework|rendu|[àa] rendre|deadline|assignment|exercices?|compiti)\b/],
  ['rev',/\b(r[ée]vision\w*|r[ée]viser|revise|ripasso|study session)\b/],
  ['proj',/\b(projets?|project|progetto|tipe|soutenance|presentation|expos[ée])\b/],
  ['class',/\b(cours|td|tp|cm|amphi|lecture|seminar|séminaire|lezione|lab|tutorat|class)\b/]];
/* une couleur par type (indices de la palette de l'Agenda) */
const GC_COL={class:2,exam:5,hw:6,rev:8,proj:3};
const gcType=s=>{const f=fold(s||'');for(const[k,r]of GC_KW)if(r.test(f))return k;return''};
const gcSubj=s=>{const f=' '+fold(s||'').replace(/[^\p{L}\p{N}]+/gu,' ')+' ';let best=null;
  for(const x of SUBJ.list){const n=fold(x.n).replace(/[^\p{L}\p{N}]+/gu,' ').trim();if(n.length<2)continue;
    const alts=[n,n.replace(/s$/,''),n.split(' ')[0]].filter(a=>a.length>=3||a===n);
    if(alts.some(a=>f.includes(' '+a+' ')||(a.length>=4&&f.includes(' '+a)))){if(!best||n.length>best.n.length)best={id:x.id,n}}}
  return best?best.id:''};

/* ---------- état ---------- */
const GC=Object.assign({url:'',at:0,n:0,tok:''},store.get('gcal',{}));
const gcSave=()=>store.set('gcal',GC);
const gcFeed=k=>`${CFG.supabaseUrl}/functions/v1/calendar?t=${encodeURIComponent(GC.tok)}&k=${k}`;
const gcCall=async body=>{const sb=await syLoad();const{data,error}=await sb.functions.invoke('calendar',{body});
  if(error){let code='';try{code=(await error.context.json()).error}catch(x){}const er=new Error(code||'server');er.code=code||'server';throw er}return data};
const gcHostOk=u=>{try{const x=new URL(String(u).trim().replace(/^webcal:/i,'https:'));return x.protocol==='https:'&&/(^calendar\.google\.com$)|(^outlook\.(live|office365)\.com$)|(icloud\.com$)/.test(x.hostname)}catch(e){return false}};

/* importer : on remplace les événements Google précédents, on garde tout le reste */
const gcApply=txt=>{const evs=parseICS(txt).map(e=>{const ty=gcType(e.t+' '+(e.l||'')),sj=gcSubj(e.t);return{...e,src:'gcal',ty,k:GC_COL[ty]||0,lk:sj?'s:'+sj:'',n:'',cl:[]}});
  CAL.ev=CAL.ev.filter(x=>x.src!=='gcal').concat(evs);cSave();GC.at=Date.now();GC.n=evs.length;
  const by={};evs.forEach(e=>{by[e.ty||'perso']=(by[e.ty||'perso']||0)+1});GC.by=by;gcSave();if(view==='cal')drawCal();return evs.length};
const gcPull=async(quiet)=>{if(!GC.url)return;try{const r=await gcCall({action:'fetch',url:GC.url});const n=gcApply(r.ics||'');if(!quiet)toast(n?t('gc_ok',{n}):t('gc_none'))}
  catch(e){if(!quiet)toast(e.code==='host'||e.code==='url'?t('gc_badurl'):e.code==='server'?t('gc_srv'):t('gc_fail'))}finally{if(gcDlg.open)gcDraw()}};

/* ---------- fenêtre ---------- */
const gcDlg=document.createElement('dialog');gcDlg.id='gcDlg';gcDlg.className='iosd gcd';gcDlg.setAttribute('aria-labelledby','gcT');document.body.appendChild(gcDlg);
const GC_K=['all','class','exam','hw','other'];
const gcSortTxt=()=>{const by=GC.by||{},n=t('ag_tys').split('|');return Object.entries(by).map(([k,v])=>{const i=EVTY.indexOf(k);return`${i<0?n[5]:n[i]} ${v}`}).join(' · ')};
const gcDraw=()=>{const on=SY.on,u=SY.user;
  const out=!on?`<p class="lbl">${esc(t('gc_srv'))}</p>`:!u?`<p class="lbl">${esc(t('gc_login'))}</p><button class="gh sm" data-gc="login">${esc(t('acc_in'))}</button>`
    :GC.tok?`<ul class="gcl">${GC_K.map(k=>`<li><span>${esc(t('gc_k_'+k))}</span><button class="gh sm" data-gc="copy" data-k="${k}">${esc(t('gc_copy'))}</button></li>`).join('')}</ul>
      <div class="gcr"><a class="go sm" href="https://calendar.google.com/calendar/u/0/r/settings/addbyurl" target="_blank" rel="noopener">${esc(t('gc_open'))}</a><button class="lnk" data-gc="rot">${esc(t('gc_rot'))}</button></div><p class="lbl gcsm">${esc(t('gc_priv'))}</p>`
    :`<button class="go sm" data-gc="make">${esc(t('gc_make'))}</button>`;
  const inn=!on?'':!u?`<p class="lbl">${esc(t('gc_login'))}</p>`
    :`<form class="gcf" data-gc="sync"><label class="lbl" for="gcUrl">${esc(t('gc_url'))}</label><div><input id="gcUrl" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://calendar.google.com/calendar/ical/…/basic.ics" value="${esc(GC.url)}"><button class="go sm">${esc(t('gc_sync'))}</button></div></form>
      ${GC.url&&GC.at?`<p class="gcst">${esc(t('gc_last',{n:GC.n,t:ago(GC.at)}))}${GC.n?`<br><span class="lbl">${esc(t('gc_sort',{s:gcSortTxt()}))}</span>`:''}</p><div class="gcr"><span class="lbl gcsm">${esc(t('gc_auto'))}</span><button class="gh sm danger" data-gc="stop">${esc(t('gc_stop'))}</button></div>`:''}`;
  gcDlg.innerHTML=`<div class="gcw"><div class="gch"><h2 id="gcT">${esc(t('gc_t'))}</h2><button class="icb" data-gc="close" aria-label="${esc(t('close'))}"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
    <section><h3>${esc(t('gc_out'))}</h3><p class="lbl">${esc(t('gc_outd'))}</p>${out}</section>
    <section><h3>${esc(t('gc_in'))}</h3><p class="lbl">${esc(t('gc_ind'))}</p>${inn}</section></div>`};
const gcOpen=()=>{gcDraw();if(!gcDlg.open)gcDlg.showModal()};
const gcCopy=async s=>{try{await navigator.clipboard.writeText(s)}catch(e){const ta=document.createElement('textarea');ta.value=s;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(x){}ta.remove()}toast(t('gc_copied'))};
gcDlg.addEventListener('click',async e=>{if(e.target===gcDlg){gcDlg.close();return}const b=e.target.closest('button[data-gc]');if(!b)return;const k=b.dataset.gc;
  if(k==='close')gcDlg.close();
  else if(k==='login'){gcDlg.close();openAcc('in')}
  else if(k==='copy')gcCopy(gcFeed(b.dataset.k));
  else if(k==='make'||k==='rot'){if(k==='rot'&&!await ask(t('gc_rotq'),t('gc_rotok')))return;b.disabled=true;
    try{const r=await gcCall({action:'token',rotate:k==='rot',tz:Intl.DateTimeFormat().resolvedOptions().timeZone});GC.tok=r.token;gcSave();if(typeof syPush==='function')syPush(true)}
    catch(x){toast(t('gc_srv'))}finally{gcDraw()}}
  else if(k==='stop'){CAL.ev=CAL.ev.filter(x=>x.src!=='gcal');cSave();Object.assign(GC,{url:'',at:0,n:0,by:{}});gcSave();if(view==='cal')drawCal();toast(t('gc_stopd'));gcDraw()}});
gcDlg.addEventListener('submit',async e=>{e.preventDefault();const v=$('gcUrl').value.trim();if(!gcHostOk(v)){toast(t('gc_badurl'));$('gcUrl').focus();return}
  GC.url=v;gcSave();const btn=gcDlg.querySelector('.gcf .go');btn.disabled=true;await gcPull(false)});

/* bouton dans l'en-tête de l'Agenda */
{const bar=$('calImp').parentNode,b=document.createElement('button');b.className='gh';b.id='calG';
  b.innerHTML=`<svg class="i" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M9 14.5l2 2 4-4"/></svg><span></span>`;b.querySelector('span').textContent=t('gc_btn');
  bar.insertBefore(b,$('calImp'));b.onclick=gcOpen}
/* nom du bouton à jour quand on change de langue */
window.__orgShow=(f=>v=>{f&&f(v);const s=$('calG');if(s)s.querySelector('span').textContent=t('gc_btn')})(window.__orgShow);
/* les événements venus de Google portent une petite étiquette */
{const tag0=window.__evTag;window.__evTag=ev=>(ev.src==='gcal'?esc(t('gc_src'))+' · ':'')+(tag0?tag0(ev):'')}
/* relecture automatique au lancement (au plus toutes les 3 h), une fois connecté */
const gcAuto=()=>{if(GC.url&&SY.user&&Date.now()-GC.at>3*36e5)gcPull(true)};
if(SY.on)syLoad().then(sb=>sb.auth.onAuthStateChange((ev,s)=>{if(s&&s.user)setTimeout(gcAuto,2500)})).catch(()=>{});
