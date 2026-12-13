/* ================= v6 lot 8 : connexion Google, onglet Facturation, export et suppression du compte ================= */
const LBL={
  fr:{sn_bill:'Facturation',oa_g:'Continuer avec Google',oa_or:'ou avec ton e-mail',oa_off:'La connexion Google n’est pas encore activée sur le serveur Kōro. Utilise ton e-mail pour l’instant.',
    bl_free:'Gratuit',bl_cur:'Offre actuelle',bl_pm:'{p} / mois',bl_py:'{p} / an',bl_ren:'Renouvellement le {d}',bl_keep:'Résiliée : tu gardes {n} jusqu’au {d}, puis tu repasses en Gratuit. Rien n’est perdu.',bl_freed:'Tes fiches, ton agenda et ton chrono restent gratuits, sans limite de temps.',
    bl_use:'Utilisation',bl_docs:'Cours PDF',bl_ai:'Créations IA ce mois-ci',bl_kb:'Messages à Kibo aujourd’hui',bl_inf:'illimité',
    bl_change:'Changer d’offre',bl_pay:'Gérer le paiement',bl_inv:'Factures',bl_cancel:'Résilier',bl_see:'Voir les offres',bl_login:'Connecte-toi pour choisir une offre.',bl_open:'Ouverture du portail de paiement…',
    bl_cq:'Résilier {n} ? Tu le gardes jusqu’au {d}, et aucun nouveau paiement ne sera prélevé.',bl_cok:'Continuer vers la résiliation',bl_soon:'Le paiement en ligne n’est pas encore ouvert. Les offres payantes arrivent bientôt.',bl_srv:'Le serveur de paiement ne répond pas. Réessaie dans un moment.',
    bl_invh:'Tes factures',bl_inv0:'Aucune facture pour l’instant.',bl_paid:'Payée',bl_open2:'À payer',bl_dl:'PDF',bl_upd:'Mettre à jour',
    dt_h:'Mes données',dt_d:'Tout ce que tu fais dans Kōro reste sur cet appareil, et sur ton compte si tu es connecté.',dt_exp:'Exporter mes données',dt_expd:'Fichier téléchargé : {f}',dt_del:'Supprimer mon compte',
    dt_q1:'Supprimer ton compte Kōro ? Ton abonnement est résilié tout de suite, et tes données sont effacées du serveur. C’est définitif.',dt_q2:'Dernière vérification : supprimer le compte {e} ?',dt_ok:'Supprimer définitivement',dt_done:'Compte supprimé. Tes données restent sur cet appareil.',dt_fail:'La suppression n’a pas abouti. Réessaie ou écris-nous.',dt_hint:'Ton abonnement est résilié en même temps. Exporte tes données avant si tu veux les garder.'},
  en:{sn_bill:'Billing',oa_g:'Continue with Google',oa_or:'or with your email',oa_off:'Google sign-in isn’t switched on on the Kōro server yet. Use your email for now.',
    bl_free:'Free',bl_cur:'Current plan',bl_pm:'{p} / month',bl_py:'{p} / year',bl_ren:'Renews on {d}',bl_keep:'Cancelled: you keep {n} until {d}, then you go back to Free. Nothing is lost.',bl_freed:'Your cards, calendar and timer stay free, with no time limit.',
    bl_use:'Usage',bl_docs:'PDF courses',bl_ai:'AI creations this month',bl_kb:'Messages to Kibo today',bl_inf:'unlimited',
    bl_change:'Change plan',bl_pay:'Manage payment',bl_inv:'Invoices',bl_cancel:'Cancel',bl_see:'See plans',bl_login:'Sign in to choose a plan.',bl_open:'Opening the payment portal…',
    bl_cq:'Cancel {n}? You keep it until {d}, and you won’t be charged again.',bl_cok:'Continue to cancel',bl_soon:'Online payment isn’t open yet. Paid plans are coming soon.',bl_srv:'The payment server isn’t answering. Try again in a moment.',
    bl_invh:'Your invoices',bl_inv0:'No invoices yet.',bl_paid:'Paid',bl_open2:'Due',bl_dl:'PDF',bl_upd:'Refresh',
    dt_h:'My data',dt_d:'Everything you do in Kōro stays on this device, and on your account if you’re signed in.',dt_exp:'Export my data',dt_expd:'File downloaded: {f}',dt_del:'Delete my account',
    dt_q1:'Delete your Kōro account? Your subscription is cancelled right away and your data is erased from the server. This can’t be undone.',dt_q2:'Last check: delete the account {e}?',dt_ok:'Delete for good',dt_done:'Account deleted. Your data stays on this device.',dt_fail:'The deletion didn’t go through. Try again or write to us.',dt_hint:'Your subscription is cancelled at the same time. Export your data first if you want to keep it.'},
  it:{sn_bill:'Fatturazione',oa_g:'Continua con Google',oa_or:'oppure con la tua email',oa_off:'L’accesso con Google non è ancora attivo sul server Kōro. Per ora usa la tua email.',
    bl_free:'Gratis',bl_cur:'Piano attuale',bl_pm:'{p} / mese',bl_py:'{p} / anno',bl_ren:'Rinnovo il {d}',bl_keep:'Disdetto: tieni {n} fino al {d}, poi torni a Gratis. Non perdi nulla.',bl_freed:'Schede, agenda e timer restano gratis, senza limiti di tempo.',
    bl_use:'Utilizzo',bl_docs:'Corsi PDF',bl_ai:'Creazioni IA questo mese',bl_kb:'Messaggi a Kibo oggi',bl_inf:'illimitato',
    bl_change:'Cambia piano',bl_pay:'Gestisci pagamento',bl_inv:'Fatture',bl_cancel:'Disdici',bl_see:'Vedi i piani',bl_login:'Accedi per scegliere un piano.',bl_open:'Apertura del portale di pagamento…',
    bl_cq:'Disdire {n}? Lo tieni fino al {d} e non ti verrà addebitato altro.',bl_cok:'Continua con la disdetta',bl_soon:'Il pagamento online non è ancora aperto. I piani a pagamento arrivano presto.',bl_srv:'Il server di pagamento non risponde. Riprova tra poco.',
    bl_invh:'Le tue fatture',bl_inv0:'Nessuna fattura per ora.',bl_paid:'Pagata',bl_open2:'Da pagare',bl_dl:'PDF',bl_upd:'Aggiorna',
    dt_h:'I miei dati',dt_d:'Tutto ciò che fai in Kōro resta su questo dispositivo, e sul tuo account se hai effettuato l’accesso.',dt_exp:'Esporta i miei dati',dt_expd:'File scaricato: {f}',dt_del:'Elimina il mio account',
    dt_q1:'Eliminare il tuo account Kōro? L’abbonamento viene disdetto subito e i dati vengono cancellati dal server. È definitivo.',dt_q2:'Ultimo controllo: eliminare l’account {e}?',dt_ok:'Elimina definitivamente',dt_done:'Account eliminato. I tuoi dati restano su questo dispositivo.',dt_fail:'L’eliminazione non è riuscita. Riprova o scrivici.',dt_hint:'L’abbonamento viene disdetto allo stesso tempo. Esporta prima i dati se vuoi tenerli.'},
  ar:{sn_bill:'الفوترة',oa_g:'المتابعة باستخدام Google',oa_or:'أو ببريدك الإلكتروني',oa_off:'تسجيل الدخول عبر Google غير مفعّل بعد على خادم Kōro. استخدم بريدك الإلكتروني حاليًا.',
    bl_free:'مجاني',bl_cur:'الخطة الحالية',bl_pm:'{p} / شهر',bl_py:'{p} / سنة',bl_ren:'التجديد في {d}',bl_keep:'أُلغي الاشتراك: تحتفظ بـ {n} حتى {d}، ثم تعود إلى المجاني. لن تفقد شيئًا.',bl_freed:'بطاقاتك وجدولك والمؤقّت تبقى مجانية دون حدّ زمني.',
    bl_use:'الاستخدام',bl_docs:'دروس PDF',bl_ai:'إنشاءات الذكاء الاصطناعي هذا الشهر',bl_kb:'رسائل إلى Kibo اليوم',bl_inf:'غير محدود',
    bl_change:'تغيير الخطة',bl_pay:'إدارة الدفع',bl_inv:'الفواتير',bl_cancel:'إلغاء الاشتراك',bl_see:'عرض الخطط',bl_login:'سجّل الدخول لاختيار خطة.',bl_open:'جارٍ فتح بوابة الدفع…',
    bl_cq:'إلغاء {n}؟ تحتفظ به حتى {d} ولن يُخصم أي مبلغ جديد.',bl_cok:'متابعة الإلغاء',bl_soon:'الدفع عبر الإنترنت غير متاح بعد. الخطط المدفوعة قريبًا.',bl_srv:'خادم الدفع لا يستجيب. حاول بعد قليل.',
    bl_invh:'فواتيرك',bl_inv0:'لا فواتير حتى الآن.',bl_paid:'مدفوعة',bl_open2:'مستحقة',bl_dl:'PDF',bl_upd:'تحديث',
    dt_h:'بياناتي',dt_d:'كل ما تفعله في Kōro يبقى على هذا الجهاز، وعلى حسابك إن كنت مسجّلًا.',dt_exp:'تصدير بياناتي',dt_expd:'تم تنزيل الملف: {f}',dt_del:'حذف حسابي',
    dt_q1:'حذف حساب Kōro؟ يُلغى اشتراكك فورًا وتُمحى بياناتك من الخادم. لا يمكن التراجع.',dt_q2:'تحقق أخير: حذف الحساب {e}؟',dt_ok:'حذف نهائي',dt_done:'تم حذف الحساب. تبقى بياناتك على هذا الجهاز.',dt_fail:'لم يكتمل الحذف. أعد المحاولة أو راسلنا.',dt_hint:'يُلغى اشتراكك في الوقت نفسه. صدّر بياناتك أولًا إن أردت الاحتفاظ بها.'},
  ru:{sn_bill:'Оплата',oa_g:'Продолжить с Google',oa_or:'или по эл. почте',oa_off:'Вход через Google ещё не включён на сервере Kōro. Пока используйте эл. почту.',
    bl_free:'Бесплатно',bl_cur:'Текущий тариф',bl_pm:'{p} / мес.',bl_py:'{p} / год',bl_ren:'Продление {d}',bl_keep:'Подписка отменена: {n} остаётся до {d}, затем бесплатный тариф. Ничего не теряется.',bl_freed:'Карточки, расписание и таймер остаются бесплатными без ограничения по времени.',
    bl_use:'Использование',bl_docs:'Курсы PDF',bl_ai:'Создано ИИ в этом месяце',bl_kb:'Сообщений Kibo сегодня',bl_inf:'без ограничений',
    bl_change:'Сменить тариф',bl_pay:'Способ оплаты',bl_inv:'Счета',bl_cancel:'Отменить',bl_see:'Тарифы',bl_login:'Войдите, чтобы выбрать тариф.',bl_open:'Открываем платёжный портал…',
    bl_cq:'Отменить {n}? Он остаётся до {d}, новых списаний не будет.',bl_cok:'Перейти к отмене',bl_soon:'Онлайн-оплата пока не открыта. Платные тарифы скоро появятся.',bl_srv:'Платёжный сервер не отвечает. Попробуйте позже.',
    bl_invh:'Ваши счета',bl_inv0:'Счетов пока нет.',bl_paid:'Оплачен',bl_open2:'К оплате',bl_dl:'PDF',bl_upd:'Обновить',
    dt_h:'Мои данные',dt_d:'Всё, что вы делаете в Kōro, хранится на этом устройстве и в вашем аккаунте, если вы вошли.',dt_exp:'Экспортировать данные',dt_expd:'Файл загружен: {f}',dt_del:'Удалить аккаунт',
    dt_q1:'Удалить аккаунт Kōro? Подписка сразу отменяется, данные стираются с сервера. Это необратимо.',dt_q2:'Последняя проверка: удалить аккаунт {e}?',dt_ok:'Удалить навсегда',dt_done:'Аккаунт удалён. Данные остаются на этом устройстве.',dt_fail:'Удаление не удалось. Попробуйте ещё раз или напишите нам.',dt_hint:'Подписка отменяется одновременно. Сначала экспортируйте данные, если хотите их сохранить.'},
  zh:{sn_bill:'账单',oa_g:'使用 Google 继续',oa_or:'或使用电子邮件',oa_off:'Kōro 服务器尚未开启 Google 登录。请先使用电子邮件。',
    bl_free:'免费',bl_cur:'当前方案',bl_pm:'{p} / 月',bl_py:'{p} / 年',bl_ren:'{d} 续订',bl_keep:'已取消：{n} 保留到 {d}，之后回到免费版，不会丢失任何内容。',bl_freed:'卡片、日程和计时器始终免费，没有时间限制。',
    bl_use:'用量',bl_docs:'PDF 课程',bl_ai:'本月 AI 生成',bl_kb:'今日 Kibo 消息',bl_inf:'无限',
    bl_change:'更改方案',bl_pay:'管理付款方式',bl_inv:'发票',bl_cancel:'取消订阅',bl_see:'查看方案',bl_login:'登录后选择方案。',bl_open:'正在打开付款门户…',
    bl_cq:'取消 {n}？可使用到 {d}，之后不再扣费。',bl_cok:'继续取消',bl_soon:'在线付款尚未开放，付费方案即将推出。',bl_srv:'付款服务器无响应，请稍后再试。',
    bl_invh:'你的发票',bl_inv0:'暂无发票。',bl_paid:'已付',bl_open2:'待付',bl_dl:'PDF',bl_upd:'刷新',
    dt_h:'我的数据',dt_d:'你在 Kōro 中的所有内容都保存在此设备上，登录后也保存在你的账户中。',dt_exp:'导出我的数据',dt_expd:'文件已下载：{f}',dt_del:'删除我的账户',
    dt_q1:'删除你的 Kōro 账户？订阅会立即取消，服务器上的数据会被清除，无法恢复。',dt_q2:'最后确认：删除账户 {e}？',dt_ok:'永久删除',dt_done:'账户已删除。数据仍保留在此设备上。',dt_fail:'删除未完成，请重试或联系我们。',dt_hint:'订阅会同时取消。如需保留数据，请先导出。'},
  ja:{sn_bill:'お支払い',oa_g:'Google で続ける',oa_or:'またはメールアドレスで',oa_off:'Kōro サーバーで Google ログインはまだ有効になっていません。今はメールをお使いください。',
    bl_free:'無料',bl_cur:'現在のプラン',bl_pm:'{p} / 月',bl_py:'{p} / 年',bl_ren:'{d} に更新',bl_keep:'解約済み：{d} まで {n} を利用でき、その後は無料プランに戻ります。データは失われません。',bl_freed:'カード、予定、タイマーは期限なしで無料です。',
    bl_use:'利用状況',bl_docs:'PDF の授業',bl_ai:'今月の AI 作成',bl_kb:'今日の Kibo メッセージ',bl_inf:'無制限',
    bl_change:'プランを変更',bl_pay:'支払い方法',bl_inv:'請求書',bl_cancel:'解約',bl_see:'プランを見る',bl_login:'プランを選ぶにはログインしてください。',bl_open:'支払いポータルを開いています…',
    bl_cq:'{n} を解約しますか？{d} まで利用でき、以降の請求はありません。',bl_cok:'解約に進む',bl_soon:'オンライン決済はまだ始まっていません。有料プランは近日公開です。',bl_srv:'支払いサーバーが応答しません。しばらくしてからお試しください。',
    bl_invh:'請求書',bl_inv0:'請求書はまだありません。',bl_paid:'支払済み',bl_open2:'未払い',bl_dl:'PDF',bl_upd:'更新',
    dt_h:'マイデータ',dt_d:'Kōro での記録はこの端末に保存され、ログイン中はアカウントにも保存されます。',dt_exp:'データを書き出す',dt_expd:'ファイルをダウンロードしました：{f}',dt_del:'アカウントを削除',
    dt_q1:'Kōro アカウントを削除しますか？サブスクリプションはすぐに解約され、サーバーのデータは消去されます。元に戻せません。',dt_q2:'最終確認：アカウント {e} を削除しますか？',dt_ok:'完全に削除',dt_done:'アカウントを削除しました。データはこの端末に残ります。',dt_fail:'削除できませんでした。もう一度お試しいただくか、お問い合わせください。',dt_hint:'サブスクリプションも同時に解約されます。残したいデータは先に書き出してください。'}
};
for(const k in LBL)if(L[k])Object.assign(L[k],LBL[k]);

/* ---------- Continuer avec Google (Supabase OAuth) ---------- */
const G_SVG='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z"/></svg>';
window.__oauthBtns=()=>`<div class="oauth"><button type="button" class="oab" data-oa="google">${G_SVG}<span>${esc(t('oa_g'))}</span></button></div><p class="oaor"><span>${esc(t('oa_or'))}</span></p>`;
$('accDlg').addEventListener('click',async e=>{const b=e.target.closest('[data-oa]');if(!b)return;e.stopPropagation();b.disabled=true;SY.msg='';
  try{const sb=await syLoad();localStorage.setItem('koro.welcomed','1');
    const{data,error}=await sb.auth.signInWithOAuth({provider:b.dataset.oa,options:{redirectTo:location.origin+location.pathname,skipBrowserRedirect:true}});if(error)throw error;
    /* on vérifie que Google est bien activé avant de quitter la page */
    let ok=true;try{const r=await fetch(data.url,{method:'GET',redirect:'manual'});ok=r.type==='opaqueredirect'||r.status<400}catch(x){ok=true}
    if(!ok)throw new Error('provider');location.assign(data.url)}
  catch(x){SY.msg=/provider|not enabled|unsupported/i.test(String(x&&x.message||x))?t('oa_off'):errTx(x);drawAccDlg()}
  finally{b.disabled=false}},true);

/* ---------- appels au serveur (fonction « account ») ---------- */
const BL={x:null,inv:null,invBusy:false};
const accCall=async(action,extra={})=>{const sb=await syLoad();const{data,error}=await sb.functions.invoke('account',{body:{action,...extra}});
  if(error){let code='';try{code=(await error.context.json()).error}catch(x){}const er=new Error(code||'server');er.code=code||'server';throw er}return data};
/* détails d'abonnement : colonnes v6, lues à part pour ne rien casser si la base n'est pas encore à jour */
const blLoad=async()=>{if(!SY.user||!SY.sb)return;try{const{data,error}=await SY.sb.from('profiles').select('plan_cancel,plan_interval,plan_amount,plan_currency,stripe_sub').eq('id',SY.user.id).maybeSingle();if(!error)BL.x=data||{}}catch(e){}if(setTabK==='bill')drawBill()};
const blMoney=(a,c)=>{try{return new Intl.NumberFormat(lang==='zh'?'zh-CN':lang,{style:'currency',currency:(c||'eur').toUpperCase()}).format(a/100)}catch(e){return(a/100).toFixed(2)+' '+(c||'€')}};
const blDate=d=>d?new Date(d).toLocaleDateString(lang==='zh'?'zh-CN':lang,{day:'numeric',month:'long',year:'numeric'}):'';
const blName=p=>p==='max'?'Kōro Max':p==='plus'?'Kōro Plus':t('bl_free');
const blPortal=async flow=>{const w=window.open('','_blank');toast(t('bl_open'));
  const go=u=>{if(w&&!w.closed){w.location.href=u}else location.assign(u)};
  try{const r=await accCall('portal',{flow,return_url:location.origin+location.pathname+'#bill'});if(!r||!r.url)throw new Error('server');go(r.url)}
  catch(e){if(CFG.stripePortal)go(CFG.stripePortal);else{if(w)w.close();toast(e.code==='stripe_off'||e.code==='no_customer'?t('bl_soon'):t('bl_srv'))}}};

/* ---------- onglet Facturation ---------- */
const blBar=(lbl,used,lim)=>{const inf=lim===Infinity,p=inf?0:Math.min(100,Math.round(used/Math.max(1,lim)*100));
  return`<div class="blu"><div><span>${esc(lbl)}</span><b>${inf?`${used} · ${esc(t('bl_inf'))}`:`${used} / ${lim}`}</b></div>${inf?'':`<span class="pb${p>=90?' hi':''}"><i style="width:${p}%"></i></span>`}</div>`};
const drawBill=()=>{const w=$('billW');if(!w)return;const u=SY.user,paid=u&&isPro(),x=BL.x||{},until=PL.until,c=CFG;
  if(!SY.on){w.innerHTML=`<div class="card blc"><p class="lbl">${esc(t('bl_soon'))}</p></div>`;return}
  const per=x.plan_interval==='year'?'y':'m',price=x.plan_amount!=null?blMoney(x.plan_amount,x.plan_currency):PL.plan==='plus'?(per==='y'?c.pricePlusYearly:c.pricePlusMonthly):PL.plan==='max'?(per==='y'?c.priceMaxYearly:c.priceMaxMonthly):'';
  const status=!paid?t('bl_freed'):x.plan_cancel&&until?t('bl_keep',{n:blName(PL.plan),d:blDate(until)}):until?t('bl_ren',{d:blDate(until)}):'';
  qNow();const L2=QL(),ai=Math.max(QU.ai||0,PL.plan!=='free'?PL.used||0:0);
  w.innerHTML=`<div class="card blc${paid?' paid':''}"><small class="lbl">${esc(t('bl_cur'))}</small><div class="blp"><b>${esc(blName(u?PL.plan:'free'))}</b>${paid&&price?`<span>${esc(t(per==='y'?'bl_py':'bl_pm',{p:price}))}</span>`:''}</div>
      <p class="blst${paid&&x.plan_cancel?' warn':''}">${esc(status)}</p>
      <div class="blb">${!u?`<p class="lbl">${esc(t('bl_login'))}</p><button class="go sm" data-bl="login">${esc(t('acc_in'))}</button>`
        :paid?`<button class="gh sm" data-bl="plan">${esc(t('bl_change'))}</button><button class="gh sm" data-bl="pay">${esc(t('bl_pay'))}</button><button class="gh sm" data-bl="inv" aria-expanded="${!!BL.inv}">${esc(t('bl_inv'))}</button>${x.plan_cancel?'':`<button class="gh sm danger" data-bl="cancel">${esc(t('bl_cancel'))}</button>`}`
        :`<button class="go sm" data-bl="see">${esc(t('bl_see'))}</button>${PL.loaded&&BL.x&&BL.x.stripe_sub?`<button class="gh sm" data-bl="inv">${esc(t('bl_inv'))}</button>`:''}`}</div></div>`+
    (BL.inv?`<div class="card blinv"><h4>${esc(t('bl_invh'))}</h4>${BL.inv.length?`<ul>${BL.inv.map(i=>`<li><span>${esc(new Date(i.d*1000).toLocaleDateString(lang==='zh'?'zh-CN':lang))}</span><b>${esc(blMoney(i.a,i.c))}</b><em class="${i.st==='paid'?'ok':'ko'}">${esc(t(i.st==='paid'?'bl_paid':'bl_open2'))}</em>${i.url?`<a class="lnk" href="${esc(i.url)}" target="_blank" rel="noopener">${esc(i.n||t('bl_inv'))}</a>`:''}${i.pdf?`<a class="lnk" href="${esc(i.pdf)}" target="_blank" rel="noopener">${esc(t('bl_dl'))}</a>`:''}</li>`).join('')}</ul>`:`<p class="lbl">${esc(t('bl_inv0'))}</p>`}</div>`:'')+
    `<h4 class="blh">${esc(t('bl_use'))}</h4><div class="card blus">${blBar(t('bl_docs'),DOCS.d.length,L2.docs)}${blBar(t('bl_ai'),ai,L2.ai)}${blBar(t('bl_kb'),QU.kb||0,L2.kb)}</div>`};
$('billW').addEventListener('click',async e=>{const b=e.target.closest('button[data-bl]');if(!b)return;const k=b.dataset.bl;
  if(k==='login'){openSet(false);openAcc('in')}
  else if(k==='see'){openSet(false);proOpen()}
  else if(k==='plan')blPortal('plan');
  else if(k==='pay')blPortal('pay');
  else if(k==='cancel'){if(await ask(t('bl_cq',{n:blName(PL.plan),d:blDate(PL.until)}),t('bl_cok')))blPortal('cancel')}
  else if(k==='inv'){if(BL.inv){BL.inv=null;drawBill();return}if(BL.invBusy)return;BL.invBusy=true;b.disabled=true;
    try{const r=await accCall('invoices');BL.inv=(r&&r.invoices)||[]}catch(x){toast(x.code==='stripe_off'?t('bl_soon'):t('bl_srv'))}finally{BL.invBusy=false;drawBill()}}});

/* date de fin d'abonnement : plLoad la lit déjà, on la garde pour l'onglet */
window.__plUntil=async()=>{if(!SY.user||!SY.sb)return;try{const{data}=await SY.sb.from('profiles').select('plan_until').eq('id',SY.user.id).maybeSingle();PL.until=data&&data.plan_until}catch(e){}};

/* ---------- Mes données : export et suppression ---------- */
const drawData=()=>{const w=$('dataSet');if(!w)return;
  w.innerHTML=`<p class="lbl">${esc(t('dt_d'))}</p><div class="dtb"><button class="gh sm" data-dt="exp">${esc(t('dt_exp'))}</button>${SY.user?`<button class="gh sm danger" data-dt="del">${esc(t('dt_del'))}</button>`:''}</div>${SY.user?`<p class="lbl dth">${esc(t('dt_hint'))}</p>`:''}`};
const dtExport=()=>{const out={app:'Kōro',version:1,date:new Date().toISOString(),data:{}};
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!/^(pomo\.|koro\.)/.test(k)||/^koro\.(auth|aikey)/.test(k))continue;const v=localStorage.getItem(k);try{out.data[k]=JSON.parse(v)}catch(e){out.data[k]=v}}
  const f=`koro-donnees-${ymd(new Date())}.json`,a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(out,null,1)],{type:'application/json'}));a.download=f;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast(t('dt_expd',{f}))};
$('dataSet').addEventListener('click',async e=>{const b=e.target.closest('button[data-dt]');if(!b)return;
  if(b.dataset.dt==='exp'){dtExport();return}
  if(b.dataset.dt==='del'&&SY.user){const em=SY.user.email||'';if(!await ask(t('dt_q1'),t('dt_del')))return;if(!await ask(t('dt_q2',{e:em}),t('dt_ok')))return;b.disabled=true;
    try{const r=await accCall('delete');if(!r||!r.deleted)throw new Error('x');try{await SY.sb.auth.signOut({scope:'local'})}catch(x){}SY.user=null;PL.plan='free';PL.loaded=false;BL.x=null;BL.inv=null;drawAcc();drawData();drawBill();toast(t('dt_done'))}
    catch(x){toast(t('dt_fail'))}finally{b.disabled=false}}});

/* ---------- branchements ---------- */
const blRefresh=()=>{drawData();drawBill()};
$('setNav').addEventListener('click',e=>{const b=e.target.closest('[data-s="bill"]');if(b&&SY.user){blLoad();window.__plUntil().then(drawBill)}});
if(SY.on)syLoad().then(sb=>sb.auth.onAuthStateChange((ev,s)=>{setTimeout(()=>{if(s&&s.user){blLoad();window.__plUntil()}else{BL.x=null;BL.inv=null}blRefresh()},0)})).catch(()=>{});
blRefresh();
/* retour du portail Stripe : on rouvre l'onglet Facturation et on relit l'offre */
if(location.hash==='#bill'){history.replaceState(null,'',location.pathname+location.search);setTimeout(()=>{openSet(true,'bill');plLoad();blLoad();window.__plUntil().then(drawBill)},1200)}
