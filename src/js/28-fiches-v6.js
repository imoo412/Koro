/* ================= v6 lot 6 : fiches v2 — FSRS, source citée, écoute, signalement, carnet d'erreurs ================= */
const LKV={
  fr:{k_g1:'À revoir',k_g2:'Difficile',k_g3:'Bien',k_g4:'Facile',k_errt:'Erreurs',k_src:'Source : {d}',k_srcp:'Source : {d} · p. {p}',k_srcgo:'Voir dans le cours',k_srcnf:'Passage introuvable, le cours est ouvert au début.',k_listen:'Écouter',k_stop:'Arrêter',k_flag:'Signaler',k_flagd:'Fiche signalée : elle sort des révisions. Tu la retrouves dans Erreurs.',
    k_min:'< 10 min',k_d:'{n} j',k_mo:'{n} mois',k_y:'{n} an',k_errh:'Carnet d’erreurs',k_errd:'Chaque mauvaise réponse en quiz et chaque fiche « À revoir » arrive ici, puis revient au bon moment grâce à la répétition espacée.',k_errgo:'Réviser le carnet',k_errnone:'Aucune erreur pour l’instant. Les mauvaises réponses apparaîtront ici.',k_errx:'Retirer du carnet',k_errn:'Oublis : {n}',k_flagh:'Fiches signalées',k_flagx:'Rétablir',k_edit:'Modifier',k_errdue:'{n} à revoir maintenant',k_fromq:'Quiz'},
  en:{k_g1:'Again',k_g2:'Hard',k_g3:'Good',k_g4:'Easy',k_errt:'Mistakes',k_src:'Source: {d}',k_srcp:'Source: {d} · p. {p}',k_srcgo:'See in the course',k_srcnf:'Passage not found; the course is open at the start.',k_listen:'Listen',k_stop:'Stop',k_flag:'Report',k_flagd:'Card reported: it leaves your reviews. Find it under Mistakes.',
    k_min:'< 10 min',k_d:'{n} d',k_mo:'{n} mo',k_y:'{n} y',k_errh:'Mistake notebook',k_errd:'Every wrong quiz answer and every “Again” card lands here, then comes back at the right time with spaced repetition.',k_errgo:'Review the notebook',k_errnone:'No mistakes yet. Wrong answers will show up here.',k_errx:'Remove from notebook',k_errn:'Lapses: {n}',k_flagh:'Reported cards',k_flagx:'Restore',k_edit:'Edit',k_errdue:'{n} due now',k_fromq:'Quiz'},
  it:{k_g1:'Da rivedere',k_g2:'Difficile',k_g3:'Bene',k_g4:'Facile',k_errt:'Errori',k_src:'Fonte: {d}',k_srcp:'Fonte: {d} · p. {p}',k_srcgo:'Vedi nel corso',k_srcnf:'Passaggio non trovato, il corso è aperto all’inizio.',k_listen:'Ascolta',k_stop:'Ferma',k_flag:'Segnala',k_flagd:'Scheda segnalata: esce dai ripassi. La trovi in Errori.',
    k_min:'< 10 min',k_d:'{n} g',k_mo:'{n} mesi',k_y:'{n} anno',k_errh:'Quaderno degli errori',k_errd:'Ogni risposta sbagliata nei quiz e ogni scheda «Da rivedere» arriva qui e torna al momento giusto con la ripetizione dilazionata.',k_errgo:'Ripassa il quaderno',k_errnone:'Nessun errore per ora.',k_errx:'Togli dal quaderno',k_errn:'Dimenticanze: {n}',k_flagh:'Schede segnalate',k_flagx:'Ripristina',k_edit:'Modifica',k_errdue:'{n} da rivedere ora',k_fromq:'Quiz'},
  ar:{k_g1:'أعد',k_g2:'صعب',k_g3:'جيد',k_g4:'سهل',k_errt:'الأخطاء',k_src:'المصدر: {d}',k_srcp:'المصدر: {d} · ص {p}',k_srcgo:'عرض في الدرس',k_srcnf:'لم يُعثر على المقطع، فُتح الدرس من بدايته.',k_listen:'استمع',k_stop:'إيقاف',k_flag:'إبلاغ',k_flagd:'تم الإبلاغ عن البطاقة وإخراجها من المراجعة. تجدها في الأخطاء.',
    k_min:'< 10 د',k_d:'{n} ي',k_mo:'{n} شهر',k_y:'{n} سنة',k_errh:'دفتر الأخطاء',k_errd:'كل إجابة خاطئة في الاختبار وكل بطاقة «أعد» تُضاف هنا، ثم تعود في الوقت المناسب بفضل التكرار المتباعد.',k_errgo:'راجع الدفتر',k_errnone:'لا أخطاء حتى الآن.',k_errx:'إزالة من الدفتر',k_errn:'{n} مرات نسيان',k_flagh:'البطاقات المبلّغ عنها',k_flagx:'استعادة',k_edit:'تعديل',k_errdue:'{n} للمراجعة الآن',k_fromq:'اختبار'},
  ru:{k_g1:'Снова',k_g2:'Трудно',k_g3:'Хорошо',k_g4:'Легко',k_errt:'Ошибки',k_src:'Источник: {d}',k_srcp:'Источник: {d} · с. {p}',k_srcgo:'Открыть в курсе',k_srcnf:'Фрагмент не найден, курс открыт с начала.',k_listen:'Слушать',k_stop:'Стоп',k_flag:'Пожаловаться',k_flagd:'Карточка отмечена и убрана из повторений. Она в разделе «Ошибки».',
    k_min:'< 10 мин',k_d:'{n} дн.',k_mo:'{n} мес.',k_y:'{n} г.',k_errh:'Тетрадь ошибок',k_errd:'Каждый неверный ответ в тесте и каждая карточка «Снова» попадают сюда и возвращаются в нужный момент.',k_errgo:'Повторить тетрадь',k_errnone:'Ошибок пока нет.',k_errx:'Убрать из тетради',k_errn:'Забыто: {n}',k_flagh:'Отмеченные карточки',k_flagx:'Вернуть',k_edit:'Изменить',k_errdue:'{n} к повторению',k_fromq:'Тест'},
  zh:{k_g1:'重来',k_g2:'困难',k_g3:'良好',k_g4:'简单',k_errt:'错题',k_src:'来源：{d}',k_srcp:'来源：{d} · 第 {p} 页',k_srcgo:'在课程中查看',k_srcnf:'未找到对应段落，已从开头打开课程。',k_listen:'朗读',k_stop:'停止',k_flag:'报告',k_flagd:'已报告此卡片，它将移出复习，可在“错题”中找到。',
    k_min:'< 10 分钟',k_d:'{n} 天',k_mo:'{n} 个月',k_y:'{n} 年',k_errh:'错题本',k_errd:'测验中的每个错误答案和每张“重来”卡片都会进入这里，并通过间隔重复在合适的时间再次出现。',k_errgo:'复习错题本',k_errnone:'暂无错题。',k_errx:'移出错题本',k_errn:'遗忘 {n} 次',k_flagh:'已报告的卡片',k_flagx:'恢复',k_edit:'编辑',k_errdue:'{n} 张待复习',k_fromq:'测验'},
  ja:{k_g1:'もう一度',k_g2:'難しい',k_g3:'正解',k_g4:'簡単',k_errt:'ミス',k_src:'出典：{d}',k_srcp:'出典：{d} · {p} ページ',k_srcgo:'授業で見る',k_srcnf:'該当箇所が見つからないため、最初から開きました。',k_listen:'聞く',k_stop:'停止',k_flag:'報告',k_flagd:'カードを報告し、復習から外しました。「ミス」にあります。',
    k_min:'< 10 分',k_d:'{n} 日',k_mo:'{n} か月',k_y:'{n} 年',k_errh:'ミスノート',k_errd:'クイズの誤答と「もう一度」のカードがここに集まり、間隔反復で適切なときに戻ってきます。',k_errgo:'ノートを復習',k_errnone:'まだミスはありません。',k_errx:'ノートから外す',k_errn:'{n} 回忘れた',k_flagh:'報告したカード',k_flagx:'戻す',k_edit:'編集',k_errdue:'今 {n} 枚',k_fromq:'クイズ'}
};
for(const k in LKV)if(L[k])Object.assign(L[k],LKV[k]);

/* ---------- FSRS-5 (paramètres par défaut publiés, rétention visée 90 %) ---------- */
const FW=[0.40255,1.18385,3.173,15.69105,7.1949,0.5345,1.4604,0.0046,1.54575,0.1192,1.01925,1.9395,0.11,0.29605,2.2698,0.2315,2.9898,0.51655,0.6621];
const FDEC=-0.5,FFAC=19/81,FRET=0.9;
const fClampD=d=>Math.min(10,Math.max(1,d));
const fD0=g=>fClampD(FW[4]-Math.exp(FW[5]*(g-1))+1);
const fR=(days,s)=>Math.pow(1+FFAC*days/s,FDEC);
const fIvl=s=>Math.min(36500,Math.max(1,Math.round(s/FFAC*(Math.pow(FRET,1/FDEC)-1))));
const fState=c=>{if(c.fs)return c.fs;if(c.b>1||c.n){const s=[.5,1,3,7,16][(c.b||1)-1];return{s,d:5,l:Math.min(Date.now(),(c.due||Date.now())-s*864e5),r:1,lp:0}}return null};
const fNext=(st,g,now)=>{if(!st)return{s:FW[g-1],d:fD0(g),l:now,r:1,lp:g===1?1:0};
  const days=Math.max(0,(now-st.l)/864e5),R=fR(days,st.s),d=st.d;
  const dd=-FW[6]*(g-3),d1=d+dd*(10-d)/9,nd=fClampD(FW[7]*fD0(4)+(1-FW[7])*d1);
  let s;if(days<1)s=st.s*Math.exp(FW[17]*(g-3+FW[18]));
  else if(g===1)s=Math.min(st.s,FW[11]*Math.pow(d,-FW[12])*(Math.pow(st.s+1,FW[13])-1)*Math.exp(FW[14]*(1-R)));
  else s=st.s*(Math.exp(FW[8])*(11-d)*Math.pow(st.s,-FW[9])*(Math.exp(FW[10]*(1-R))-1)*(g===2?FW[15]:1)*(g===4?FW[16]:1)+1);
  return{s:Math.max(.1,s),d:nd,l:now,r:(st.r||0)+1,lp:(st.lp||0)+(g===1?1:0)}};
const fBox=s=>s<1?1:s<3?2:s<7?3:s<21?4:5;
const fIvls=c=>{const now=Date.now(),st=fState(c),i=[2,3,4].map(g=>fIvl(fNext(st,g,now).s));i[1]=Math.max(i[1],i[0]+1);i[2]=Math.max(i[2],i[1]+1);return{2:i[0],3:i[1],4:i[2]}};
const fWhen=(c,g)=>{if(g===1)return t('k_min');const n=fIvls(c)[g];return n<30?t('k_d',{n}):n<365?t('k_mo',{n:Math.round(n/30)}):t('k_y',{n:Math.round(n/365*10)/10})};
window.__fsrs=(c,g)=>{const now=Date.now(),iv=g>1?fIvls(c)[g]:0,st=fNext(fState(c),g,now);c.fs=st;c.b=fBox(st.s);
  if(g===1){c.due=now;c.err=(c.err||0)+1;return true}
  c.due=+dayStart(new Date())+iv*864e5;return false};

/* ---------- carte en cours : intervalles, source, écoute, signalement ---------- */
const kSrcLbl=c=>{const d=c.doc&&docById(c.doc);return d?t(c.pg?'k_srcp':'k_src',{d:d.name,p:c.pg}):''};
window.__kCard=c=>{document.querySelectorAll('#kBtns [data-g]').forEach(b=>{b.querySelector('small').textContent=fWhen(c,+b.dataset.g)});
  const src=kSrcLbl(c),speaking=window.speechSynthesis&&speechSynthesis.speaking;
  $('kX').innerHTML=`${src?`<button class="lnk ksrc" data-kx="src" title="${esc(t('k_srcgo'))}"><svg class="i" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></svg>${esc(src)}</button>`:'<span></span>'}
   <span class="kxr">${window.speechSynthesis?`<button class="gh sm" data-kx="say" aria-pressed="${!!speaking}">${esc(t(speaking?'k_stop':'k_listen'))}</button>`:''}<button class="gh sm" data-kx="flag">${esc(t('k_flag'))}</button></span>`};
const kVoice=()=>{const v=speechSynthesis.getVoices(),l=lang==='zh'?'zh':lang;return v.find(x=>x.lang&&x.lang.toLowerCase().startsWith(l))||null};
const kSay=c=>{const flip=$('kCard').classList.contains('flip'),parts=[c.q].concat(flip?[c.a]:[]);speechSynthesis.cancel();
  parts.forEach((s,i)=>{const u=new SpeechSynthesisUtterance(s);const v=kVoice();if(v)u.voice=v;u.lang=v?v.lang:lang;u.rate=.95;if(i===parts.length-1)u.onend=()=>{if(KS.cur)window.__kCard(KS.cur)};speechSynthesis.speak(u)});
  window.__kCard(c);setTimeout(()=>KS.cur&&window.__kCard(KS.cur),150)};
/* retrouver le passage source : la page dont le texte partage le plus de mots avec la fiche */
const kWords=s=>new Set(fold(s).replace(/[^\p{L}\p{N}\s]/gu,' ').split(/\s+/).filter(w=>w.length>=4));
const kFindPage=(txt,c)=>{const W=kWords(c.q+' '+c.a);if(!W.size)return 0;let best=0,bs=0;
  txt.split(/\n\n\[Page (\d+)\]\n/).forEach((chunk,i,arr)=>{if(i%2===0)return;const p=+chunk,body=kWords(arr[i+1]||'');let n=0;W.forEach(w=>{if(body.has(w))n++});if(n>bs){bs=n;best=p}});
  return bs>=Math.min(2,W.size)?best:0};
const kGoSrc=async c=>{const d=docById(c.doc);if(!d)return;if(window.speechSynthesis)speechSynthesis.cancel();show('docs');await dOpen(d.id);
  try{let p=c.pg;if(!p&&D4.pdf){const s=await docText(d);p=kFindPage(s,c);if(p){c.pg=p;kSave()}}
    if(p){const go=()=>{const el=pageEl(p);if(el){el.scrollIntoView({block:'start'});d.page=p;dSave();if(typeof thumbMark==='function')thumbMark();el.classList.add('ksrchl');setTimeout(()=>el.classList.remove('ksrchl'),2200);return true}return false};
      if(!go())setTimeout(go,600)}else toast(t('k_srcnf'))}catch(e){toast(t('k_srcnf'))}};
$('kX').onclick=e=>{const b=e.target.closest('[data-kx]'),c=KS.cur;if(!b||!c)return;const k=b.dataset.kx;
  if(k==='src')kGoSrc(c);
  else if(k==='say'){if(speechSynthesis.speaking){speechSynthesis.cancel();window.__kCard(c)}else kSay(c)}
  else if(k==='flag'){c.fl=1;c.m=Date.now();kSave();buildNav();KS.q=KS.q.filter(id=>id!==c.id);toast(t('k_flagd'));kNext()}};

/* ---------- quiz : une mauvaise réponse devient une fiche du carnet ---------- */
window.__qWrong=x=>{const d=docById(x.doc),now=Date.now();let c=K.c.find(k=>k.from===x.id);
  const a=x.type==='qcm'?x.opts[x.ans]+(x.exp?'\n\n'+x.exp:''):x.a;
  if(c){c.due=now;c.err=(c.err||0)+1;c.fl=0}
  else K.c.push(c={id:nid(),q:x.q,a:String(a||''),sub:d?d.sub||'':'',b:1,due:now,c:now,m:now,doc:x.doc||'',from:x.id,err:1});
  kSave();buildNav()};

/* ---------- onglet Erreurs ---------- */
window.__kErr=()=>{const n=Date.now(),er=K.c.filter(c=>c.err&&!c.fl).sort((a,b)=>a.due-b.due||(b.err-a.err)),fl=K.c.filter(c=>c.fl),due=er.filter(c=>c.due<=n).length;
  const row=(c,act)=>`<div class="kit kerrit" data-id="${c.id}"><b>${esc(c.q)}</b><span>${esc(c.a)}</span><div class="kr"><span class="stag" style="--c:${kSubCol(c.sub)}">${esc(kSubName(c.sub))}</span>${c.from?`<span class="lbl">${esc(t('k_fromq'))}</span>`:''}${c.err&&!c.fl?`<span class="lbl">${esc(t('k_errn',{n:c.err}))}</span>`:''}${kSrcLbl(c)?`<button class="lnk" data-ek="src">${esc(kSrcLbl(c))}</button>`:''}<span class="kgrow"></span>${act}</div></div>`;
  $('kErr').innerHTML=`<div class="card kerrh"><div><h3>${esc(t('k_errh'))}</h3><p class="lbl">${esc(t('k_errd'))}</p></div>${er.length?`<button class="go" data-ek="go"${due?'':' disabled'}>${esc(t('k_errgo'))}${due?' · '+due:''}</button>`:''}</div>`+
    (er.length?`<div class="klist">${er.map(c=>row(c,`<button class="gh sm" data-ek="x">${esc(t('k_errx'))}</button>`)).join('')}</div>`:`<p class="lbl kerr0">${esc(t('k_errnone'))}</p>`)+
    (fl.length?`<h3 class="kerrh2">${esc(t('k_flagh'))}</h3><div class="klist">${fl.map(c=>row(c,`<button class="gh sm" data-ek="ed">${esc(t('k_edit'))}</button><button class="gh sm" data-ek="un">${esc(t('k_flagx'))}</button>`)).join('')}</div>`:'')};
$('kErr').onclick=e=>{const b=e.target.closest('[data-ek]');if(!b)return;const k=b.dataset.ek;
  if(k==='go'){KS.mode='rev';KS.sub='';KS.eo=true;drawCards();kQueue();kNext();return}
  const c=K.c.find(x=>x.id===b.closest('[data-id]').dataset.id);if(!c)return;
  if(k==='x'){c.err=0;kSave()}else if(k==='un'){c.fl=0;kSave();buildNav()}else if(k==='ed'){c.fl=0;kSave();KS.mode='all';KS.edit=c.id;drawCards();$('kfQ').focus();return}
  else if(k==='src'){kGoSrc(c);return}
  window.__kErr()};
/* le mode « carnet seul » s'arrête quand on change de filtre de matière */
$('kSub').addEventListener('click',()=>{KS.eo=false},true);
