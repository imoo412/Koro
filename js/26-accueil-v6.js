/* ================= v6 lot 4 : accueil — emploi du temps · focus en un geste · révisions du jour · 3 tâches ================= */
const LHM={
  fr:{n_t:'Ton emploi du temps',h_add:'Ajouter un cours',h_foc:'Focus',h_pomo:'Pomodoro',h_chrono:'Chrono libre',h_timer:'Minuteur',h_go:'Lancer',h_run:'En cours',h_paused:'En pause',h_back:'Reprendre',h_last:'Dernier choix',h_revd:'Révisions du jour',h_revm:'≈ {n} min',h_tk:'3 tâches du jour',h_tkall:'Tout voir',h_tknone:'Aucune tâche pour aujourd’hui.',h_tkadd:'Ajouter une tâche',h_tkmore:'+ {n} de plus'},
  en:{n_t:'Your schedule',h_add:'Add a class',h_foc:'Focus',h_pomo:'Pomodoro',h_chrono:'Stopwatch',h_timer:'Timer',h_go:'Start',h_run:'Running',h_paused:'Paused',h_back:'Resume',h_last:'Last choice',h_revd:'Today’s reviews',h_revm:'≈ {n} min',h_tk:'3 tasks for today',h_tkall:'See all',h_tknone:'No tasks for today.',h_tkadd:'Add a task',h_tkmore:'+ {n} more'},
  it:{n_t:'Il tuo orario',h_add:'Aggiungi una lezione',h_foc:'Focus',h_pomo:'Pomodoro',h_chrono:'Cronometro',h_timer:'Timer',h_go:'Avvia',h_run:'In corso',h_paused:'In pausa',h_back:'Riprendi',h_last:'Ultima scelta',h_revd:'Ripassi di oggi',h_revm:'≈ {n} min',h_tk:'3 attività di oggi',h_tkall:'Vedi tutto',h_tknone:'Nessuna attività per oggi.',h_tkadd:'Aggiungi un’attività',h_tkmore:'+ altre {n}'},
  ar:{n_t:'جدولك',h_add:'إضافة حصة',h_foc:'التركيز',h_pomo:'بومودورو',h_chrono:'ساعة إيقاف',h_timer:'مؤقت',h_go:'ابدأ',h_run:'قيد التشغيل',h_paused:'متوقف مؤقتًا',h_back:'استئناف',h_last:'آخر اختيار',h_revd:'مراجعات اليوم',h_revm:'≈ {n} دقيقة',h_tk:'3 مهام لليوم',h_tkall:'عرض الكل',h_tknone:'لا مهام لليوم.',h_tkadd:'إضافة مهمة',h_tkmore:'+ {n} أخرى'},
  ru:{n_t:'Твоё расписание',h_add:'Добавить занятие',h_foc:'Фокус',h_pomo:'Помодоро',h_chrono:'Секундомер',h_timer:'Таймер',h_go:'Старт',h_run:'Идёт',h_paused:'Пауза',h_back:'Продолжить',h_last:'Последний выбор',h_revd:'Повторение на сегодня',h_revm:'≈ {n} мин',h_tk:'3 задачи на сегодня',h_tkall:'Все',h_tknone:'На сегодня задач нет.',h_tkadd:'Добавить задачу',h_tkmore:'+ ещё {n}'},
  zh:{n_t:'你的日程',h_add:'添加课程',h_foc:'专注',h_pomo:'番茄钟',h_chrono:'秒表',h_timer:'计时器',h_go:'开始',h_run:'进行中',h_paused:'已暂停',h_back:'继续',h_last:'上次选择',h_revd:'今日复习',h_revm:'约 {n} 分钟',h_tk:'今天的 3 个任务',h_tkall:'查看全部',h_tknone:'今天没有任务。',h_tkadd:'添加任务',h_tkmore:'还有 {n} 个'},
  ja:{n_t:'今日の時間割',h_add:'授業を追加',h_foc:'集中',h_pomo:'ポモドーロ',h_chrono:'ストップウォッチ',h_timer:'タイマー',h_go:'開始',h_run:'実行中',h_paused:'一時停止中',h_back:'再開',h_last:'前回の選択',h_revd:'今日の復習',h_revm:'約 {n} 分',h_tk:'今日のタスク 3 件',h_tkall:'すべて表示',h_tknone:'今日のタスクはありません。',h_tkadd:'タスクを追加',h_tkmore:'他 {n} 件'}
};
for(const k in LHM)if(L[k])Object.assign(L[k],LHM[k]);

const HF={m:store.get('hfm','pomo')};
const hfRunning=()=>P.run?'pomo':C.run?'chrono':T.run?'timer':P.began&&P.left<P.total?'pomo-p':C.acc?'chrono-p':T.left<T.total&&T.left>0?'timer-p':'';
const hfVal=m=>m==='pomo'?fmt(P.run?(P.end-Date.now())/1000:P.left):m==='chrono'?fmtC(cNow()):fmt(T.run?(T.end-Date.now())/1000:T.left);
const drawFoc=()=>{const r=hfRunning(),k=r.replace('-p',''),ic={pomo:ICN.pomo,chrono:ICN.chrono,timer:ICN.timer};
  const opt=[['pomo',t('h_pomo'),cfg.work+' '+t('min')],['chrono',t('h_chrono'),'0:00'],['timer',t('h_timer'),fmt(T.total)]];
  const live=r?`<div class="hflive" data-hf="${k}"><span class="lbl">${esc(t(r.endsWith('-p')?'h_paused':'h_run'))} · ${esc(opt.find(o=>o[0]===k)[1])}</span><b class="hfv" id="hfV">${hfVal(k)}</b></div>`:'';
  $('wFoc').innerHTML=`<h4>${esc(t('h_foc'))}</h4>${live}<div class="hfopts" role="radiogroup" aria-label="${esc(t('h_foc'))}">${opt.map(([m,n,s])=>`<button type="button" role="radio" data-hm="${m}" aria-checked="${(k||HF.m)===m}"><svg class="i" viewBox="0 0 24 24">${ic[m]}</svg><b>${esc(n)}</b><small>${esc(s)}</small></button>`).join('')}</div>
   <button class="go hfgo" id="hfGo"><svg class="i" viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>${esc(t(r?'h_back':'h_go'))}</button>`};
const hfStart=m=>{const r=hfRunning();HF.m=m;store.set('hfm',m);
  if(m==='pomo'){show('pomo');if(!P.run)$('pGo').click()}
  else if(m==='chrono'){show('chrono');if(!C.run)$('cGo').click()}
  else{show('timer');if(!T.run)$('tGo').click()}};
$('wFoc').addEventListener('click',e=>{const o=e.target.closest('[data-hm]');if(o){if(hfRunning()){hfStart(o.dataset.hm);return}HF.m=o.dataset.hm;store.set('hfm',HF.m);drawFoc();$('wFoc').querySelector(`[data-hm="${HF.m}"]`).focus();return}
  if(e.target.closest('#hfGo')){const r=hfRunning();hfStart(r?r.replace('-p',''):HF.m);return}
  if(e.target.closest('.hflive'))hfStart(e.target.closest('.hflive').dataset.hf)});
$('wFoc').addEventListener('dblclick',e=>{const o=e.target.closest('[data-hm]');if(o)hfStart(o.dataset.hm)});
setInterval(()=>{if(view!=='home'||document.hidden)return;const v=$('hfV');if(v){const k=$('wFoc').querySelector('.hflive').dataset.hf;v.textContent=hfVal(k)}else if(hfRunning())drawFoc()},1000);

/* 3 tâches du jour */
const drawTk=()=>{const T0=today(),open=TD.t.filter(x=>x.st!=='done'&&x.d&&x.d<=T0).sort((a,b)=>(a.pr||4)-(b.pr||4)||bySort(a,b)),top=open.slice(0,3);
  $('wTk').innerHTML=`<h4>${esc(t('h_tk'))}<button class="lnk" data-go="todo">${esc(t('h_tkall'))}</button></h4>`+(top.length?`<ul class="tkl">${top.map(tkRow).join('')}</ul>${open.length>3?`<button class="lnk hmmore" data-go="todo">${esc(t('h_tkmore',{n:open.length-3}))}</button>`:''}`:`<p class="wempty">${esc(t('h_tknone'))}</p><button class="gh sm" id="hTkAdd">${esc(t('h_tkadd'))}</button>`)};
$('wTk').addEventListener('click',e=>{const c=e.target.closest('.tkc');if(c){const li=c.closest('[data-tk]'),x=taskOf(li.dataset.tk);if(!x)return;li.classList.add('pop');setTimeout(()=>{tkToggle(x);drawTk()},260);return}
  const op=e.target.closest('.tkb[data-op]');if(op){tkOpen(op.dataset.op);return}
  if(e.target.closest('#hTkAdd')){show('todo');setTimeout(()=>$('tdQ')&&$('tdQ').focus(),50)}});
$('tkF').addEventListener('submit',()=>setTimeout(()=>{if(view==='home')drawTk()},0));

window.__home6=()=>{drawFoc();drawTk();
  /* emploi du temps : un seul bouton principal sur la page (celui du Focus) */
  const r2=$('wNow').querySelector('.row2');if(r2)r2.innerHTML=`<button class="gh sm" id="hAddEv">${esc(t('h_add'))}</button><button class="gh sm" data-go="cal">${esc(t(CAL.ev.length?'cal':'c_imp'))}</button>`;
  /* révisions du jour, avec une durée estimée */
  const due=kDueN(),qn=QZ.q.filter(x=>x.last!==1).length,n=due+qn,mins=n?Math.max(5,Math.round((due*.4+qn*.8)/5)*5):0,h=$('wRev').querySelector('h4');
  if(h)h.innerHTML=`${esc(t('h_revd'))}${mins?`<span class="lbl">${esc(t('h_revm',{n:mins}))}</span>`:''}`;
  $('home').querySelectorAll('.go:not(.hfgo)').forEach(b=>{b.classList.remove('go');b.classList.add('gh')})};
$('home').addEventListener('click',e=>{if(e.target.closest('#hAddEv')){show('cal');$('calAdd').click()}});
