/* ================= v9 · refonte phase 3 : 6 onglets, Session plein écran, nouvel Accueil =================
   Navigation : Accueil · Cours · Révisions · Agenda · Tâches · Progrès (sur téléphone, Tâches passe dans Agenda).
   La concentration n'est plus un onglet : c'est une Session plein écran (Pomodoro, Minuteur, Chrono, Épreuve,
   plus Ambiance, Concentration stricte, Horloge et Sieste en options). Une pastille la garde visible ailleurs.
   Aucune donnée n'est déplacée : seules la navigation et l'Accueil changent. */
const L9={
 fr:{t_home:'Accueil',t_cours:'Cours',t_rev:'Révisions',t_cal:'Agenda',t_todo:'Tâches',t_prog:'Progrès',n9_go:'Lancer une session',n9_ses:'Session',n9_quit:'Quitter la session',n9_opts:'Options',n9_next:'Prochaine session',n9_free:'Session libre',n9_at:'à {h}',n9_stat0:'Aucune session pour l’instant aujourd’hui',n9_stat1:'1 session · {m} aujourd’hui',n9_stat:'{n} sessions · {m} aujourd’hui',n9_start:'Commencer',n9_resume:'Reprendre',n9_all:'Toutes les options',n9_run:'En cours',n9_pause:'En pause',n9_sc:'Raccourcis',n9_cards:'{n} fiches à revoir',n9_cards1:'1 fiche à revoir',n9_tasks:'{n} tâches pour aujourd’hui',n9_tasks1:'1 tâche pour aujourd’hui',n9_doc:'Reprendre « {d} »',n9_tom:'Demain : {t}',n9_none:'Rien d’urgent. Avance sur un cours ou planifie ta semaine.',n9_plan:'Planifier',n9_back:'Revenir à la session',n9_min:'{n} min'},
 en:{t_home:'Home',t_cours:'Courses',t_rev:'Review',t_cal:'Calendar',t_todo:'Tasks',t_prog:'Progress',n9_go:'Start a session',n9_ses:'Session',n9_quit:'Leave session',n9_opts:'Options',n9_next:'Next session',n9_free:'Free session',n9_at:'at {h}',n9_stat0:'No session yet today',n9_stat1:'1 session · {m} today',n9_stat:'{n} sessions · {m} today',n9_start:'Start',n9_resume:'Resume',n9_all:'All options',n9_run:'Running',n9_pause:'Paused',n9_sc:'Shortcuts',n9_cards:'{n} cards to review',n9_cards1:'1 card to review',n9_tasks:'{n} tasks for today',n9_tasks1:'1 task for today',n9_doc:'Continue “{d}”',n9_tom:'Tomorrow: {t}',n9_none:'Nothing urgent. Move a course forward or plan your week.',n9_plan:'Plan',n9_back:'Back to the session',n9_min:'{n} min'},
 it:{t_home:'Home',t_cours:'Corsi',t_rev:'Ripasso',t_cal:'Agenda',t_todo:'Attività',t_prog:'Progressi',n9_go:'Avvia una sessione',n9_ses:'Sessione',n9_quit:'Esci dalla sessione',n9_opts:'Opzioni',n9_next:'Prossima sessione',n9_free:'Sessione libera',n9_at:'alle {h}',n9_stat0:'Ancora nessuna sessione oggi',n9_stat1:'1 sessione · {m} oggi',n9_stat:'{n} sessioni · {m} oggi',n9_start:'Inizia',n9_resume:'Riprendi',n9_all:'Tutte le opzioni',n9_run:'In corso',n9_pause:'In pausa',n9_sc:'Scorciatoie',n9_cards:'{n} schede da ripassare',n9_cards1:'1 scheda da ripassare',n9_tasks:'{n} attività per oggi',n9_tasks1:'1 attività per oggi',n9_doc:'Riprendi «{d}»',n9_tom:'Domani: {t}',n9_none:'Niente di urgente. Porta avanti un corso o pianifica la settimana.',n9_plan:'Pianifica',n9_back:'Torna alla sessione',n9_min:'{n} min'},
 ar:{t_home:'الرئيسية',t_cours:'الدروس',t_rev:'المراجعة',t_cal:'التقويم',t_todo:'المهام',t_prog:'التقدم',n9_go:'ابدأ جلسة',n9_ses:'جلسة',n9_quit:'الخروج من الجلسة',n9_opts:'خيارات',n9_next:'الجلسة التالية',n9_free:'جلسة حرة',n9_at:'الساعة {h}',n9_stat0:'لا توجد جلسات اليوم بعد',n9_stat1:'جلسة واحدة · {m} اليوم',n9_stat:'{n} جلسات · {m} اليوم',n9_start:'ابدأ',n9_resume:'استئناف',n9_all:'كل الخيارات',n9_run:'قيد التشغيل',n9_pause:'متوقف مؤقتًا',n9_sc:'اختصارات',n9_cards:'{n} بطاقات للمراجعة',n9_cards1:'بطاقة واحدة للمراجعة',n9_tasks:'{n} مهام لليوم',n9_tasks1:'مهمة واحدة لليوم',n9_doc:'متابعة «{d}»',n9_tom:'غدًا: {t}',n9_none:'لا شيء عاجل. تقدّم في درس أو خطّط لأسبوعك.',n9_plan:'خطّط',n9_back:'العودة إلى الجلسة',n9_min:'{n} د'},
 ru:{t_home:'Главная',t_cours:'Курсы',t_rev:'Повторение',t_cal:'Календарь',t_todo:'Задачи',t_prog:'Прогресс',n9_go:'Начать сессию',n9_ses:'Сессия',n9_quit:'Выйти из сессии',n9_opts:'Параметры',n9_next:'Следующая сессия',n9_free:'Свободная сессия',n9_at:'в {h}',n9_stat0:'Сегодня ещё нет сессий',n9_stat1:'1 сессия · {m} сегодня',n9_stat:'Сессий: {n} · {m} сегодня',n9_start:'Начать',n9_resume:'Продолжить',n9_all:'Все параметры',n9_run:'Идёт',n9_pause:'Пауза',n9_sc:'Быстрые действия',n9_cards:'Карточек к повторению: {n}',n9_cards1:'1 карточка к повторению',n9_tasks:'Задач на сегодня: {n}',n9_tasks1:'1 задача на сегодня',n9_doc:'Продолжить «{d}»',n9_tom:'Завтра: {t}',n9_none:'Ничего срочного. Продвинься в курсе или спланируй неделю.',n9_plan:'Спланировать',n9_back:'Вернуться к сессии',n9_min:'{n} мин'},
 zh:{t_home:'首页',t_cours:'课程',t_rev:'复习',t_cal:'日程',t_todo:'任务',t_prog:'进度',n9_go:'开始专注',n9_ses:'专注',n9_quit:'退出专注',n9_opts:'选项',n9_next:'下一次专注',n9_free:'自由专注',n9_at:'{h}',n9_stat0:'今天还没有专注',n9_stat1:'今天 1 次 · {m}',n9_stat:'今天 {n} 次 · {m}',n9_start:'开始',n9_resume:'继续',n9_all:'全部选项',n9_run:'进行中',n9_pause:'已暂停',n9_sc:'快捷方式',n9_cards:'{n} 张卡片待复习',n9_cards1:'1 张卡片待复习',n9_tasks:'今天 {n} 个任务',n9_tasks1:'今天 1 个任务',n9_doc:'继续“{d}”',n9_tom:'明天：{t}',n9_none:'没有紧急的事。推进一门课程，或规划你的一周。',n9_plan:'规划',n9_back:'回到专注',n9_min:'{n} 分钟'},
 ja:{t_home:'ホーム',t_cours:'授業',t_rev:'復習',t_cal:'カレンダー',t_todo:'タスク',t_prog:'進捗',n9_go:'セッションを始める',n9_ses:'セッション',n9_quit:'セッションを閉じる',n9_opts:'オプション',n9_next:'次のセッション',n9_free:'フリーセッション',n9_at:'{h}',n9_stat0:'今日はまだセッションがありません',n9_stat1:'今日 1 回 · {m}',n9_stat:'今日 {n} 回 · {m}',n9_start:'始める',n9_resume:'再開',n9_all:'すべてのオプション',n9_run:'実行中',n9_pause:'一時停止中',n9_sc:'ショートカット',n9_cards:'復習するカード {n} 枚',n9_cards1:'復習するカード 1 枚',n9_tasks:'今日のタスク {n} 件',n9_tasks1:'今日のタスク 1 件',n9_doc:'「{d}」の続き',n9_tom:'明日：{t}',n9_none:'急ぎのことはありません。授業を進めるか、1週間の計画を立てよう。',n9_plan:'計画する',n9_back:'セッションに戻る',n9_min:'{n} 分'}
};
for(const k in L9)if(L[k])Object.assign(L[k],L9[k]);

ICN.book='<path d="M5 4.5h9a4 4 0 0 1 4 4V20H9a4 4 0 0 1-4-4z"/><path d="M5 16a4 4 0 0 1 4-4h9"/>';
ICN.todo='<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 12.2l2.7 2.7L16 9.6"/>';
ICN.play='<path d="M8 5.5v13l11-6.5z"/>';

/* ---------- navigation ---------- */
const SESS=['pomo','timer','chrono','exam','deep','nap','clock','amb'],SESS_MAIN=['pomo','timer','chrono','exam'],SESS_OPT=['amb','deep','clock','nap'];
const N9_DESK=[['home',['home']],['cours',['docs','subj']],['rev',['cards','quiz']],['cal',['cal']],['todo',['todo','proj']],['prog',['garden','goals','hist']]];
const N9_MOB=[['home',['home']],['cours',['docs','subj']],['rev',['cards','quiz']],['cal',['cal','todo','proj']],['prog',['garden','goals','hist']]];
const n9mq=matchMedia('(max-width:600px)');
const n9set=()=>{const src=n9mq.matches?N9_MOB:N9_DESK;NAV.splice(0,NAV.length,...src.map(g=>[g[0],g[1].slice()]));PRI.splice(0,PRI.length,...NAV.map(g=>g[0]));
  Object.assign(TICN,{home:'home',cours:'book',rev:'cards',cal:'cal',todo:'todo',prog:'garden'})};
n9set();
n9mq.addEventListener('change',()=>{n9set();try{buildNav()}catch(e){}if(typeof show==='function')show(view)});

const N9={last:store.get('n9last','home'),mode:store.get('n9mode','pomo')};
if(SESS.includes(N9.last))N9.last='home';
const n9run=()=>P.run?'pomo':T.run?'timer':C.run?'chrono':EX.run?'exam':DP.run?'deep':N.run?'nap':'';
const n9open=m=>show(m||n9run()||N9.mode||'pomo');
const n9close=()=>show(N9.last&&!SESS.includes(N9.last)?N9.last:'home');

/* bouton « Commencer une session » : barre latérale (ordinateur) et bouton central (téléphone) */
{const b=document.createElement('button');b.id='n9Go';b.className='n9go';b.type='button';$('nav').before(b);b.onclick=()=>n9open()}
const n9navExtra=()=>{const g=$('n9Go');g.innerHTML=`<svg class="i" viewBox="0 0 24 24">${ICN.play}</svg><span>${esc(t('n9_go'))}</span>`;g.title=t('n9_go');
  const nav=$('nav');let s=nav.querySelector('.n9ses');if(!n9mq.matches){if(s)s.remove();return}
  if(!s){s=document.createElement('button');s.type='button';s.className='n9ses';s.onclick=e=>{e.stopPropagation();n9open()}}
  s.innerHTML=`<span class="n9dot"><svg class="i" viewBox="0 0 24 24">${ICN.play}</svg></span><span>${esc(t('n9_ses'))}</span>`;s.setAttribute('aria-label',t('n9_go'));
  const tabs=nav.querySelectorAll('.nb');if(tabs[2])tabs[2].after(s);else nav.append(s)};
window.__bs=(f=>()=>{f&&f();n9navExtra()})(window.__bs);

/* ---------- barre de session ---------- */
{const bar=document.createElement('div');bar.id='n9bar';bar.className='n9bar';bar.hidden=true;$('subnav').before(bar)}
const n9bar=()=>{const bar=$('n9bar'),ic=k=>`<svg class="i" viewBox="0 0 24 24">${ICN[k]||''}</svg>`;
  bar.innerHTML=`<button type="button" class="icb n9x" data-n9="x" aria-label="${esc(t('n9_quit'))}" title="${esc(t('n9_quit'))}"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <div class="n9seg" role="tablist" aria-label="${esc(t('n9_ses'))}">${SESS_MAIN.map(k=>`<button type="button" role="tab" data-n9="${k}" aria-selected="${view===k}">${ic(k)}<span>${esc(t(k))}</span></button>`).join('')}</div>
  <div class="n9opt" role="group" aria-label="${esc(t('n9_opts'))}">${SESS_OPT.map(k=>`<button type="button" class="icb" data-n9="${k}" aria-pressed="${view===k}" title="${esc(t(k))}" aria-label="${esc(t(k))}">${ic(k)}</button>`).join('')}</div>`};
$('n9bar').addEventListener('click',e=>{const b=e.target.closest('[data-n9]');if(!b)return;const k=b.dataset.n9;if(k==='x')n9close();else show(view===k&&SESS_OPT.includes(k)?N9.mode:k)});
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||!document.body.classList.contains('n9s'))return;if(document.querySelector('dialog[open]')||$('set').classList.contains('open')||e.target.closest('input,textarea,select,[contenteditable]'))return;n9close()});

/* ---------- pastille : la session reste visible hors de l'écran de session ---------- */
{const p=document.createElement('button');p.id='n9pill';p.type='button';p.className='n9pill';p.hidden=true;document.body.append(p);p.onclick=()=>n9open()}
const n9left=r=>{const now=Date.now(),f=s=>fmt(Math.max(0,s));
  return r==='pomo'||r==='timer'||r==='chrono'?hfVal(r):r==='exam'?f((EX.end-now)/1000):r==='deep'?f((DP.end-now)/1000):r==='nap'?f((N.end-now)/1000):''};
const n9pill=()=>{const p=$('n9pill'),r=n9run(),on=!!r&&!SESS.includes(view);p.hidden=!on;if(!on)return;
  const sj=SUBJ.list.find(x=>x.id===SUBJ.cur);
  p.innerHTML=`<i aria-hidden="true"></i><span>${esc(sj?sj.n:t(r))}</span><b class="n9num">${n9left(r)}</b>`;p.setAttribute('aria-label',t('n9_back')+' · '+t(r)+' '+n9left(r))};
setInterval(()=>{if(!document.hidden){n9pill();if(view==='home')n9tickHome()}},1000);

/* ---------- Accueil : prochaine session · emploi du temps · raccourcis ---------- */
{const g=document.querySelector('#home .hm-grid');if(g){const a=document.createElement('div');a.className='card w n9next';a.id='wNext';const b=document.createElement('div');b.className='card w n9sc';b.id='wSc';g.prepend(a);$('wNow').after(b)}}
const n9plan=()=>{const now=new Date(),a=dayStart(now);return calOcc(now,new Date(+a+864e5)).filter(o=>o.e>now&&['rev','hw','exam','proj'].includes(o.ev.ty))[0]||null};
const n9sub=ev=>{const lk=ev&&ev.lk||'';if(lk.startsWith('s:'))return SUBJ.list.find(x=>x.id===lk.slice(2))||null;if(lk.startsWith('d:')){const d=docById(lk.slice(2));return d&&SUBJ.list.find(x=>x.id===d.sub)||null}return null};
const n9stat=()=>{const a=dayStart(new Date()),ss=inRange(a,new Date(+a+864e5)).filter(s=>s.ok),m=minsOf(ss);return!ss.length?t('n9_stat0'):ss.length===1?t('n9_stat1',{m:fmtDur(m)}):t('n9_stat',{n:ss.length,m:fmtDur(m)})};
const n9modeSub=m=>m==='pomo'?t('n9_min',{n:cfg.work}):m==='timer'?fmt(T.total):'0:00';
const drawNext=()=>{const el=$('wNext');if(!el)return;const r=hfRunning(),k=r.replace('-p',''),pl=!r&&n9plan(),sj=r?SUBJ.list.find(x=>x.id===SUBJ.cur):n9sub(pl&&pl.ev),m=k||HF.m||'pomo';
  const chip=sj?`<span class="chip n9chip"><i style="background:${sj.c}"></i>${esc(sj.n)}</span>`:'';
  const kick=r?`${esc(t(r.endsWith('-p')?'n9_pause':'n9_run'))} · ${esc(t(k))}`:pl?`${esc(t('n9_next'))} · ${esc(t('n9_at',{h:hm(pl.s)}))}`:esc(t('n9_free'));
  const title=r?`<b class="n9big n9num" id="n9V">${hfVal(k)}</b>`:`<h2>${esc(pl?pl.ev.t:t(m))}</h2>`;
  el.innerHTML=`<p class="n9kick">${kick}</p>${title}<div class="n9meta">${chip}<span>${esc(n9stat())}</span></div>
   ${r?'':`<div class="n9modes" role="radiogroup" aria-label="${esc(t('n9_ses'))}">${['pomo','timer','chrono'].map(x=>`<button type="button" role="radio" data-m9="${x}" aria-checked="${m===x}"><svg class="i" viewBox="0 0 24 24">${ICN[x]}</svg><b>${esc(t(x))}</b><small>${esc(n9modeSub(x))}</small></button>`).join('')}</div>`}
   <div class="n9act"><button type="button" class="go n9start" data-a9="go"><svg class="i" viewBox="0 0 24 24">${ICN.play}</svg>${esc(t(r?'n9_resume':'n9_start'))}</button><button type="button" class="gh" data-a9="all">${esc(t('n9_all'))}</button></div>`;
  el._pl=pl};
const n9tickHome=()=>{const v=$('n9V');if(v){const r=hfRunning();if(r)v.textContent=hfVal(r.replace('-p',''));else drawNext()}else if(hfRunning())drawNext()};
$('home').addEventListener('click',e=>{const el=$('wNext');if(!el||!el.contains(e.target))return;
  const o=e.target.closest('[data-m9]');if(o){HF.m=o.dataset.m9;store.set('hfm',HF.m);drawNext();const n=el.querySelector(`[data-m9="${HF.m}"]`);n&&n.focus();return}
  const a=e.target.closest('[data-a9]');if(!a)return;
  if(a.dataset.a9==='all'){n9open(hfRunning().replace('-p','')||HF.m);return}
  const r=hfRunning();if(r){hfStart(r.replace('-p',''));return}
  const s=n9sub(el._pl&&el._pl.ev);if(s&&SUBJ.cur!==s.id){SUBJ.cur=s.id;saveSubj();buildSubj()}
  hfStart(HF.m||'pomo')});
const drawSc=()=>{const el=$('wSc');if(!el)return;const out=[],ic=k=>`<svg class="i" viewBox="0 0 24 24">${ICN[k]}</svg>`;
  const due=kDueN();if(due)out.push(['cards',due===1?t('n9_cards1'):t('n9_cards',{n:due}),'cards']);
  const T0=today(),tk=TD.t.filter(x=>x.st!=='done'&&x.d&&x.d<=T0).length;if(tk)out.push(['todo',tk===1?t('n9_tasks1'):t('n9_tasks',{n:tk}),'todo']);
  const d=(DOCS.d||[]).filter(x=>x.open).sort((a,b)=>b.open-a.open)[0];if(d)out.push(['book',t('n9_doc',{d:d.name.replace(/\.pdf$/i,'')}),'doc:'+d.id]);
  if(out.length<3){const a=dayStart(new Date()),tm=calOcc(new Date(+a+864e5),new Date(+a+2*864e5)).find(o=>['hw','exam'].includes(o.ev.ty));if(tm)out.push(['cal',t('n9_tom',{t:tm.ev.t}),'cal'])}
  el.innerHTML=`<h4>${esc(t('n9_sc'))}</h4>`+(out.length?`<div class="n9list">${out.slice(0,3).map(([i,txt,go])=>`<button type="button" data-g9="${esc(go)}">${ic(i)}<span>${esc(txt)}</span><svg class="i n9chev" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>`).join('')}</div>`:`<p class="wempty">${esc(t('n9_none'))}</p><button type="button" class="gh sm" data-g9="cal">${esc(t('n9_plan'))}</button>`)};
$('home').addEventListener('click',e=>{const b=e.target.closest('[data-g9]');if(!b||!$('wSc').contains(b))return;const g=b.dataset.g9;
  if(g.startsWith('doc:')){show('docs');if(typeof dOpen==='function')dOpen(g.slice(4))}else show(g)});
const n9home=()=>{drawNext();drawSc()};
window.__home6=(f=>()=>{f&&f();n9home()})(window.__home6);

/* L'ancrage (mémorisation) quitte l'Accueil pour Révisions › Fiches */
{const anc=$('k8Anc'),cs=$('cards');if(anc&&cs){const h=cs.querySelector('.hd1');h?h.after(anc):cs.prepend(anc)}}

/* ---------- état de chaque écran ---------- */
window.__orgShow=(f=>v=>{f&&f(v);const s=SESS.includes(v);document.body.classList.toggle('n9s',s);$('n9bar').hidden=!s;
  if(s){if(SESS_MAIN.includes(v)){N9.mode=v;store.set('n9mode',v)}n9bar()}else{N9.last=v;store.set('n9last',v)}
  if(v==='cards'&&typeof k8drawAnc==='function')try{k8drawAnc()}catch(e){}
  n9pill()})(window.__orgShow);
new MutationObserver(()=>{if(document.body.classList.contains('n9s'))n9bar();n9navExtra();if(view==='home')n9home()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.body.classList.add('n9');
