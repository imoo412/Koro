/* ================= v9 · Agenda et Réglages =================
   Agenda : les tâches datées des 7 prochains jours (et en retard) apparaissent au-dessus de la grille ;
   un bloc existant peut lancer une session (avec sa matière) ; Annuler et Enregistrer ont la même largeur.
   Réglages : « Facturation » devient « Abonnement » ; deux rubriques en plus : IA (ta clé) et
   Confidentialité (export, effacement des données de cet appareil, documents légaux). */
const LAR={
 fr:{sn_bill:'Abonnement',sn_ia:'IA',sn_priv:'Confidentialité',ar_tk:'Tâches à venir',ar_tkall:'Toutes les tâches',ar_late:'En retard',ar_go:'Lancer une session',ar_ia:'Ta clé IA',ar_iap:'Kōro utilise ta propre clé (Gemini, Claude ou autre) pour générer des fiches, des QCM et répondre avec Kibo. Le texte part directement de ton appareil vers le fournisseur choisi ; la clé reste sur cet appareil et n’est jamais synchronisée.',ar_priv:'Tes données',ar_privp:'Sans compte, tout reste sur cet appareil. Avec un compte, ta progression est aussi copiée pour la retrouver ailleurs.',ar_wipe:'Effacer les données de cet appareil',ar_wipeq:'Effacer toutes les données de Kōro sur cet appareil ? Cours, fiches, sessions, agenda et réglages seront supprimés ici. Ce que ton compte a déjà synchronisé n’est pas touché. Cette action est définitive.',ar_wipeok:'Tout effacer',ar_legal:'Documents',ar_cgv:'Conditions d’utilisation et de vente',ar_conf:'Politique de confidentialité',ar_ml:'Mentions légales'},
 en:{sn_bill:'Subscription',sn_ia:'AI',sn_priv:'Privacy',ar_tk:'Upcoming tasks',ar_tkall:'All tasks',ar_late:'Overdue',ar_go:'Start a session',ar_ia:'Your AI key',ar_iap:'Kōro uses your own key (Gemini, Claude or another) to generate cards and quizzes and to answer with Kibo. Text goes straight from your device to the provider you chose; the key stays on this device and is never synced.',ar_priv:'Your data',ar_privp:'Without an account, everything stays on this device. With an account, your progress is also copied so you can find it elsewhere.',ar_wipe:'Erase this device’s data',ar_wipeq:'Erase all Kōro data on this device? Courses, cards, sessions, calendar and settings will be deleted here. What your account has already synced is not touched. This can’t be undone.',ar_wipeok:'Erase everything',ar_legal:'Documents',ar_cgv:'Terms of use and sale',ar_conf:'Privacy policy',ar_ml:'Legal notice'},
 it:{sn_bill:'Abbonamento',sn_ia:'IA',sn_priv:'Privacy',ar_tk:'Attività in arrivo',ar_tkall:'Tutte le attività',ar_late:'In ritardo',ar_go:'Avvia una sessione',ar_ia:'La tua chiave IA',ar_iap:'Kōro usa la tua chiave (Gemini, Claude o altro) per generare schede e quiz e rispondere con Kibo. Il testo va direttamente dal tuo dispositivo al fornitore scelto; la chiave resta su questo dispositivo e non viene mai sincronizzata.',ar_priv:'I tuoi dati',ar_privp:'Senza account tutto resta su questo dispositivo. Con un account i tuoi progressi vengono anche copiati per ritrovarli altrove.',ar_wipe:'Cancella i dati di questo dispositivo',ar_wipeq:'Cancellare tutti i dati di Kōro su questo dispositivo? Corsi, schede, sessioni, agenda e impostazioni verranno eliminati qui. Ciò che il tuo account ha già sincronizzato non viene toccato. L’azione è definitiva.',ar_wipeok:'Cancella tutto',ar_legal:'Documenti',ar_cgv:'Condizioni d’uso e di vendita',ar_conf:'Informativa sulla privacy',ar_ml:'Note legali'},
 ar:{sn_bill:'الاشتراك',sn_ia:'الذكاء الاصطناعي',sn_priv:'الخصوصية',ar_tk:'المهام القادمة',ar_tkall:'كل المهام',ar_late:'متأخرة',ar_go:'ابدأ جلسة',ar_ia:'مفتاح الذكاء الاصطناعي',ar_iap:'يستخدم Kōro مفتاحك الخاص (Gemini أو Claude أو غيرهما) لتوليد البطاقات والاختبارات والإجابة مع Kibo. يذهب النص مباشرة من جهازك إلى المزوّد الذي اخترته؛ ويبقى المفتاح على هذا الجهاز ولا تتم مزامنته أبدًا.',ar_priv:'بياناتك',ar_privp:'من دون حساب، يبقى كل شيء على هذا الجهاز. ومع حساب، تُنسخ تقدّمك أيضًا لتجده في مكان آخر.',ar_wipe:'مسح بيانات هذا الجهاز',ar_wipeq:'هل تريد مسح كل بيانات Kōro على هذا الجهاز؟ ستُحذف هنا الدروس والبطاقات والجلسات والتقويم والإعدادات. ما زامنه حسابك بالفعل لن يُمس. لا يمكن التراجع عن ذلك.',ar_wipeok:'امسح كل شيء',ar_legal:'المستندات',ar_cgv:'شروط الاستخدام والبيع',ar_conf:'سياسة الخصوصية',ar_ml:'الإشعارات القانونية'},
 ru:{sn_bill:'Подписка',sn_ia:'ИИ',sn_priv:'Конфиденциальность',ar_tk:'Ближайшие задачи',ar_tkall:'Все задачи',ar_late:'Просрочено',ar_go:'Начать сессию',ar_ia:'Твой ключ ИИ',ar_iap:'Kōro использует твой ключ (Gemini, Claude или другой), чтобы создавать карточки и тесты и отвечать через Kibo. Текст идёт напрямую с твоего устройства к выбранному провайдеру; ключ остаётся на этом устройстве и никогда не синхронизируется.',ar_priv:'Твои данные',ar_privp:'Без аккаунта всё остаётся на этом устройстве. С аккаунтом прогресс ещё и копируется, чтобы ты нашёл его на других устройствах.',ar_wipe:'Стереть данные на этом устройстве',ar_wipeq:'Стереть все данные Kōro на этом устройстве? Курсы, карточки, сессии, календарь и настройки будут удалены здесь. То, что аккаунт уже синхронизировал, не затрагивается. Это действие необратимо.',ar_wipeok:'Стереть всё',ar_legal:'Документы',ar_cgv:'Условия использования и продажи',ar_conf:'Политика конфиденциальности',ar_ml:'Правовая информация'},
 zh:{sn_bill:'订阅',sn_ia:'AI',sn_priv:'隐私',ar_tk:'即将到来的任务',ar_tkall:'全部任务',ar_late:'已逾期',ar_go:'开始专注',ar_ia:'你的 AI 密钥',ar_iap:'Kōro 使用你自己的密钥（Gemini、Claude 或其他）来生成卡片和测验，并让 Kibo 回答问题。文本直接从你的设备发送到你选择的服务商；密钥只保存在本设备上，从不同步。',ar_priv:'你的数据',ar_privp:'不登录时，所有内容都只保存在本设备上。登录后，你的进度也会被复制，方便在其他设备上找回。',ar_wipe:'清除本设备上的数据',ar_wipeq:'要清除本设备上 Kōro 的全部数据吗？课程、卡片、专注记录、日程和设置都会在这里被删除。账户已同步的内容不受影响。此操作无法撤销。',ar_wipeok:'全部清除',ar_legal:'文件',ar_cgv:'使用及销售条款',ar_conf:'隐私政策',ar_ml:'法律声明'},
 ja:{sn_bill:'サブスクリプション',sn_ia:'AI',sn_priv:'プライバシー',ar_tk:'今後のタスク',ar_tkall:'すべてのタスク',ar_late:'期限切れ',ar_go:'セッションを始める',ar_ia:'あなたの AI キー',ar_iap:'Kōro はあなた自身のキー（Gemini、Claude など）を使ってカードやクイズを作り、Kibo で回答します。テキストはあなたの端末から選んだプロバイダーへ直接送られ、キーはこの端末だけに保存され、同期されません。',ar_priv:'あなたのデータ',ar_privp:'アカウントなしでは、すべてこの端末だけに保存されます。アカウントがあれば、進捗はほかの端末でも使えるようにコピーされます。',ar_wipe:'この端末のデータを消去',ar_wipeq:'この端末の Kōro のデータをすべて消去しますか？授業、カード、セッション、カレンダー、設定がこの端末から削除されます。アカウントで同期済みの内容は影響を受けません。元に戻せません。',ar_wipeok:'すべて消去',ar_legal:'書類',ar_cgv:'利用規約・販売条件',ar_conf:'プライバシーポリシー',ar_ml:'法的表示'}
};
for(const k in LAR)if(L[k])Object.assign(L[k],LAR[k]);

/* ---------- Agenda : tâches à venir ---------- */
{const box=document.createElement('div');box.id='arTk';box.className='artk';const nav=$('calNav');if(nav)nav.after(box)}
const arTk=()=>{const el=$('arTk');if(!el)return;const T0=today(),lim=ymd(new Date(Date.now()+7*864e5));
  const list=TD.t.filter(x=>x.st!=='done'&&x.d&&x.d<=lim).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:(a.pr||4)-(b.pr||4)).slice(0,8);
  if(!list.length){el.hidden=true;el.innerHTML='';return}el.hidden=false;
  el.innerHTML=`<div class="artkh"><b>${esc(t('ar_tk'))}</b><button type="button" class="lnk" data-ar="all">${esc(t('ar_tkall'))}</button></div><ul>${list.map(x=>{const late=x.d<T0,d=new Date(x.d+'T12:00');
    return`<li${late?' class="late"':''}><button type="button" class="arck" data-tk="${esc(x.id)}" aria-label="${esc(x.t||'')}"></button><span>${esc(x.t||'')}</span><small>${late?esc(t('ar_late')):x.d===T0?esc(t('today')):esc(fmtD(d,{weekday:'short',day:'numeric'}))}</small></li>`}).join('')}</ul>`};
$('cal').addEventListener('click',e=>{const a=e.target.closest('[data-ar="all"]');if(a){show('todo');return}
  const c=e.target.closest('.arck');if(!c)return;const x=TD.t.find(y=>y.id===c.dataset.tk);if(!x)return;c.classList.add('on');setTimeout(()=>{if(typeof tkToggle==='function')tkToggle(x);arTk()},220)});
window.__orgShow=(f=>v=>{f&&f(v);if(v==='cal')arTk()})(window.__orgShow);

/* ---------- Agenda : lancer une session depuis un bloc ---------- */
{const no=$('evNo');if(no){const b=document.createElement('button');b.type='button';b.className='gh arses';b.id='arGo';b.hidden=true;
  b.innerHTML=`<svg class="i" viewBox="0 0 24 24">${ICN.play}</svg><span></span>`;no.parentElement.before(b);
  b.onclick=()=>{const v=($('evLk')||{}).value||'';let s=null;if(v.startsWith('s:'))s=v.slice(2);else if(v.startsWith('d:')){const d=docById(v.slice(2));s=d&&d.sub}
    if(s&&SUBJ.list.some(x=>x.id===s)){SUBJ.cur=s;saveSubj();buildSubj()}$('evDlg').close();hfStart('pomo')};
  new MutationObserver(()=>{const d=$('evDlg');if(!d.open)return;b.querySelector('span').textContent=t('ar_go');b.hidden=!!$('evDel').hidden}).observe($('evDlg'),{attributes:true,attributeFilter:['open']})}}

/* ---------- Réglages : IA et Confidentialité ---------- */
{const nav=$('setNav'),C=$('setC'),mk=(k,ic,lbl)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.id='st_'+k;b.setAttribute('aria-controls','sp_'+k);b.dataset.s=k;b.setAttribute('aria-selected','false');b.tabIndex=-1;
    b.innerHTML=`<svg class="i" viewBox="0 0 24 24">${ic}</svg><span data-i="${lbl}">${esc(t(lbl))}</span>`;nav.append(b);
    const p=document.createElement('section');p.className='setp';p.setAttribute('role','tabpanel');p.id='sp_'+k;p.setAttribute('aria-labelledby','st_'+k);p.dataset.s=k;p.hidden=true;C.append(p);return p};
  const ia=mk('ia',ICN.spark,'sn_ia'),pv=mk('priv','<path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z"/><path d="M9.5 12l2 2 3.5-4"/>','sn_priv');
  ia.innerHTML=`<h3 data-i="ar_ia"></h3><p class="lbl arp" data-i="ar_iap"></p><div class="gl2" id="arIaB"></div>`;
  const kb=$('keyBtn');if(kb)$('arIaB').append(kb);
  pv.innerHTML=`<h3 data-i="ar_priv"></h3><p class="lbl arp" data-i="ar_privp"></p><div id="arData"></div>
   <div class="gl2"><button type="button" class="gh ardg" id="arWipe" data-i="ar_wipe"></button></div>
   <h3 data-i="ar_legal"></h3><div class="gl2 arlg" id="arLegal"></div>`;
  const ds=$('dataSet');if(ds){const h=ds.previousElementSibling;if(h&&h.matches('h3'))h.remove();$('arData').append(ds)}
  const base=location.pathname.includes('/app/')?'../':'https://koroapp.fr/';
  $('arLegal').innerHTML=[['cgv.html','ar_cgv'],['confidentialite.html','ar_conf'],['mentions-legales.html','ar_ml']].map(([h,k])=>`<a class="gh" href="${base}${h}" target="_blank" rel="noopener" data-i="${k}"></a>`).join('');
  pv.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));ia.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
  $('arWipe').onclick=()=>ask(t('ar_wipeq'),t('ar_wipeok')).then(async ok=>{if(!ok)return;
    try{Object.keys(localStorage).filter(k=>k.startsWith('pomo.')||k.startsWith('koro.')).forEach(k=>localStorage.removeItem(k));
      await new Promise(r=>{const q=indexedDB.deleteDatabase('koro');q.onsuccess=q.onerror=q.onblocked=()=>r()})}catch(e){}
    location.reload()})}

/* lien « Se connecter » du site : app/#compte ouvre le compte */
if(location.hash==='#compte'){history.replaceState(null,'',location.pathname+location.search);setTimeout(()=>{const b=$('accBtn');if(b)b.click()},900)}
