/* ================= v10 · Partiels : compte à rebours et plan de révision automatique =================
   Agenda › Partiels. Tu entres le partiel (date, matière, chapitres). Kōro répartit les révisions jour par jour
   jusqu'à la veille : chaque chapitre est d'abord travaillé, puis revu à J+1, J+3 et J+7 (répétition espacée),
   et la veille sert à une révision générale. Les blocs arrivent dans ton agenda (type « révision »), marqués
   pour pouvoir être regénérés sans toucher au reste. Données : pomo.exams10. */
const LPL={
 fr:{pl_done1:'Plan créé : 1 séance dans ton agenda.',exams:'Partiels',pl_h:'Mes partiels',pl_p:'Entre la date et les chapitres : Kōro planifie tes révisions jusqu’à la veille.',pl_add:'Ajouter un partiel',pl_name:'Nom du partiel',pl_nameph:'ex. Partiel d’analyse',pl_sub:'Matière',pl_none:'Aucune',pl_date:'Date',pl_time:'Heure du partiel',pl_ch:'Chapitres (un par ligne)',pl_chph:'Chapitre 1 — Limites\nChapitre 2 — Dérivées\nChapitre 3 — Intégrales',pl_min:'Temps par jour',pl_at:'Réviser à',pl_save:'Créer et planifier',pl_cancel:'Annuler',pl_j:'J-{n}',pl_j0:'Aujourd’hui',pl_past:'Passé',pl_prog:'{a} / {b} chapitres prêts',pl_plan:'{n} séances prévues',pl_noplan:'Pas encore de plan',pl_gen:'Planifier',pl_regen:'Replanifier',pl_del:'Supprimer',pl_delq:'Supprimer « {n} » et ses séances à venir de l’agenda ?',pl_today:'Aujourd’hui : {t}',pl_learn:'{c}',pl_rev:'rappel {c}',pl_final:'Révision générale',pl_blk:'{e} · {t}',pl_done:'Plan créé : {n} séances dans ton agenda.',pl_short:'Il reste trop peu de jours : les chapitres sont regroupés.',pl_err:'Donne un nom, une date à venir et au moins un chapitre.',pl_empty:'Aucun partiel prévu.',pl_next:'Prochain partiel',pl_open:'Voir le plan'},
 en:{pl_done1:'Plan created: 1 session in your calendar.',exams:'Exams',pl_h:'My exams',pl_p:'Enter the date and chapters: Kōro plans your revision up to the day before.',pl_add:'Add an exam',pl_name:'Exam name',pl_nameph:'e.g. Calculus final',pl_sub:'Subject',pl_none:'None',pl_date:'Date',pl_time:'Exam time',pl_ch:'Chapters (one per line)',pl_chph:'Chapter 1 — Limits\nChapter 2 — Derivatives\nChapter 3 — Integrals',pl_min:'Time per day',pl_at:'Study at',pl_save:'Create and plan',pl_cancel:'Cancel',pl_j:'D-{n}',pl_j0:'Today',pl_past:'Past',pl_prog:'{a} / {b} chapters ready',pl_plan:'{n} sessions planned',pl_noplan:'No plan yet',pl_gen:'Plan',pl_regen:'Re-plan',pl_del:'Delete',pl_delq:'Delete “{n}” and its upcoming sessions from the calendar?',pl_today:'Today: {t}',pl_learn:'{c}',pl_rev:'recall {c}',pl_final:'Full review',pl_blk:'{e} · {t}',pl_done:'Plan created: {n} sessions in your calendar.',pl_short:'Few days left: chapters are grouped.',pl_err:'Give a name, an upcoming date and at least one chapter.',pl_empty:'No exams planned.',pl_next:'Next exam',pl_open:'See the plan'},
 it:{pl_done1:'Piano creato: 1 sessione in agenda.',exams:'Esami',pl_h:'I miei esami',pl_p:'Inserisci data e capitoli: Kōro pianifica il ripasso fino al giorno prima.',pl_add:'Aggiungi un esame',pl_name:'Nome dell’esame',pl_nameph:'es. Esame di analisi',pl_sub:'Materia',pl_none:'Nessuna',pl_date:'Data',pl_time:'Ora dell’esame',pl_ch:'Capitoli (uno per riga)',pl_chph:'Capitolo 1 — Limiti\nCapitolo 2 — Derivate\nCapitolo 3 — Integrali',pl_min:'Tempo al giorno',pl_at:'Studia alle',pl_save:'Crea e pianifica',pl_cancel:'Annulla',pl_j:'-{n} g',pl_j0:'Oggi',pl_past:'Passato',pl_prog:'{a} / {b} capitoli pronti',pl_plan:'{n} sessioni previste',pl_noplan:'Nessun piano',pl_gen:'Pianifica',pl_regen:'Ripianifica',pl_del:'Elimina',pl_delq:'Eliminare «{n}» e le sue sessioni future dall’agenda?',pl_today:'Oggi: {t}',pl_learn:'{c}',pl_rev:'ripasso {c}',pl_final:'Ripasso generale',pl_blk:'{e} · {t}',pl_done:'Piano creato: {n} sessioni in agenda.',pl_short:'Restano pochi giorni: i capitoli sono raggruppati.',pl_err:'Indica un nome, una data futura e almeno un capitolo.',pl_empty:'Nessun esame previsto.',pl_next:'Prossimo esame',pl_open:'Vedi il piano'},
 ar:{pl_done1:'أُنشئت الخطة: جلسة واحدة في تقويمك.',exams:'الامتحانات',pl_h:'امتحاناتي',pl_p:'أدخل التاريخ والفصول: يخطط Kōro لمراجعتك حتى اليوم السابق.',pl_add:'أضف امتحانًا',pl_name:'اسم الامتحان',pl_nameph:'مثال: امتحان التحليل',pl_sub:'المادة',pl_none:'بلا',pl_date:'التاريخ',pl_time:'وقت الامتحان',pl_ch:'الفصول (فصل في كل سطر)',pl_chph:'الفصل 1 — النهايات\nالفصل 2 — المشتقات\nالفصل 3 — التكاملات',pl_min:'الوقت يوميًا',pl_at:'المراجعة الساعة',pl_save:'أنشئ وخطّط',pl_cancel:'إلغاء',pl_j:'بعد {n} يوم',pl_j0:'اليوم',pl_past:'انتهى',pl_prog:'{a} / {b} فصول جاهزة',pl_plan:'{n} جلسات مخططة',pl_noplan:'لا خطة بعد',pl_gen:'خطّط',pl_regen:'أعد التخطيط',pl_del:'حذف',pl_delq:'حذف «{n}» وجلساته القادمة من التقويم؟',pl_today:'اليوم: {t}',pl_learn:'{c}',pl_rev:'تذكير {c}',pl_final:'مراجعة شاملة',pl_blk:'{e} · {t}',pl_done:'أُنشئت الخطة: {n} جلسات في تقويمك.',pl_short:'بقيت أيام قليلة: جُمعت الفصول.',pl_err:'أدخل اسمًا وتاريخًا قادمًا وفصلًا واحدًا على الأقل.',pl_empty:'لا امتحانات مقررة.',pl_next:'الامتحان القادم',pl_open:'عرض الخطة'},
 ru:{pl_done1:'План готов: 1 занятие в календаре.',exams:'Экзамены',pl_h:'Мои экзамены',pl_p:'Укажи дату и главы: Kōro распланирует повторение до дня накануне.',pl_add:'Добавить экзамен',pl_name:'Название экзамена',pl_nameph:'напр. Экзамен по матанализу',pl_sub:'Предмет',pl_none:'Нет',pl_date:'Дата',pl_time:'Время экзамена',pl_ch:'Главы (по одной в строке)',pl_chph:'Глава 1 — Пределы\nГлава 2 — Производные\nГлава 3 — Интегралы',pl_min:'Время в день',pl_at:'Заниматься в',pl_save:'Создать и спланировать',pl_cancel:'Отмена',pl_j:'Д-{n}',pl_j0:'Сегодня',pl_past:'Прошёл',pl_prog:'Готово глав: {a} / {b}',pl_plan:'Запланировано занятий: {n}',pl_noplan:'Плана пока нет',pl_gen:'Спланировать',pl_regen:'Перепланировать',pl_del:'Удалить',pl_delq:'Удалить «{n}» и его будущие занятия из календаря?',pl_today:'Сегодня: {t}',pl_learn:'{c}',pl_rev:'повтор {c}',pl_final:'Общее повторение',pl_blk:'{e} · {t}',pl_done:'План готов: занятий в календаре — {n}.',pl_short:'Дней мало: главы объединены.',pl_err:'Укажи название, будущую дату и хотя бы одну главу.',pl_empty:'Экзаменов не запланировано.',pl_next:'Ближайший экзамен',pl_open:'Посмотреть план'},
 zh:{pl_done1:'计划已生成：日程中有 1 次复习。',exams:'考试',pl_h:'我的考试',pl_p:'填写日期和章节：Kōro 会把复习安排到考前一天。',pl_add:'添加考试',pl_name:'考试名称',pl_nameph:'例如：数学分析期末考',pl_sub:'科目',pl_none:'无',pl_date:'日期',pl_time:'考试时间',pl_ch:'章节（每行一个）',pl_chph:'第 1 章 — 极限\n第 2 章 — 导数\n第 3 章 — 积分',pl_min:'每天时长',pl_at:'复习时间',pl_save:'创建并规划',pl_cancel:'取消',pl_j:'还有 {n} 天',pl_j0:'今天',pl_past:'已结束',pl_prog:'已准备 {a} / {b} 章',pl_plan:'已安排 {n} 次复习',pl_noplan:'还没有计划',pl_gen:'规划',pl_regen:'重新规划',pl_del:'删除',pl_delq:'删除“{n}”及其日程中即将进行的复习吗？',pl_today:'今天：{t}',pl_learn:'{c}',pl_rev:'回顾 {c}',pl_final:'总复习',pl_blk:'{e} · {t}',pl_done:'计划已生成：日程中有 {n} 次复习。',pl_short:'剩余天数不多：章节已合并。',pl_err:'请填写名称、未来的日期和至少一个章节。',pl_empty:'没有安排考试。',pl_next:'下一场考试',pl_open:'查看计划'},
 ja:{pl_done1:'計画を作成しました：カレンダーに1回。',exams:'試験',pl_h:'わたしの試験',pl_p:'日付と章を入れると、Kōroが前日までの復習計画を立てます。',pl_add:'試験を追加',pl_name:'試験名',pl_nameph:'例：解析学の期末試験',pl_sub:'科目',pl_none:'なし',pl_date:'日付',pl_time:'試験の時刻',pl_ch:'章（1行に1つ）',pl_chph:'第1章 — 極限\n第2章 — 微分\n第3章 — 積分',pl_min:'1日の時間',pl_at:'勉強する時刻',pl_save:'作成して計画',pl_cancel:'キャンセル',pl_j:'あと{n}日',pl_j0:'今日',pl_past:'終了',pl_prog:'準備できた章 {a} / {b}',pl_plan:'{n}回の予定',pl_noplan:'まだ計画なし',pl_gen:'計画する',pl_regen:'計画し直す',pl_del:'削除',pl_delq:'「{n}」とカレンダー上の今後の予定を削除しますか？',pl_today:'今日：{t}',pl_learn:'{c}',pl_rev:'復習 {c}',pl_final:'総復習',pl_blk:'{e} · {t}',pl_done:'計画を作成しました：カレンダーに{n}回。',pl_short:'残りの日数が少ないため、章をまとめました。',pl_err:'名前、これからの日付、章を1つ以上入れてください。',pl_empty:'予定された試験はありません。',pl_next:'次の試験',pl_open:'計画を見る'}
};
for(const k in LPL)if(L[k])Object.assign(L[k],LPL[k]);
ICN.exams='<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/><path d="M9.5 15l2 2 3.5-4"/>';

{const s=document.createElement('section');s.id='exams';s.hidden=true;$('cal').after(s);VIEWS.push('exams')}
v10groups(G=>{const g=G.find(x=>x[0]==='cal');if(g&&!g[1].includes('exams'))g[1].splice(1,0,'exams')});n9set();

const EXP=Object.assign({l:[]},store.get('exams10',{}));const plSave=()=>store.set('exams10',EXP);
const PLF={open:false,err:''};
const plDays=e=>Math.round((dayStart(new Date(e.d+'T12:00'))-dayStart(new Date()))/864e5);
const plEvs=e=>CAL.ev.filter(x=>x.x10===e.id&&x.ty==='rev');
const plAddMin=(day,h,min)=>{const s=new Date(day+'T'+h);const e=new Date(+s+min*60e3);return ymd(e)+'T'+hm(e)};

/* le plan : chaque chapitre est découvert, puis revu à J+1, J+3, J+7 ; la veille = révision générale */
const plBuild=e=>{const left=plDays(e);const now=new Date(),startOff=(hm(now)<e.at?0:1),last=left-1;
  const days=[];for(let i=startOff;i<=last;i++)days.push(i);
  const chs=e.ch.filter(c=>!c.ok).map(c=>c.t);if(!days.length||!chs.length)return{items:{},grouped:false};
  const items={};const put=(off,txt)=>{if(off<startOff||off>last)return;(items[off]=items[off]||[]).push(txt)};
  const finalDay=last>startOff?last:-1;const learnDays=days.filter(d=>d!==finalDay);
  const span=Math.max(1,Math.floor(learnDays.length*.65)||learnDays.length);
  const grouped=chs.length>span;
  chs.forEach((c,i)=>{const di=learnDays[Math.min(learnDays.length-1,Math.floor(i*span/chs.length))]??days[0];
    put(di,t('pl_learn',{c}));[1,3,7].forEach(g=>{const r=di+g;if(r<last||(finalDay<0&&r<=last))put(r,t('pl_rev',{c}))})});
  if(finalDay>=0)put(finalDay,t('pl_final'));
  return{items,grouped}};
const plApply=e=>{const keep=CAL.ev.filter(x=>!(x.x10===e.id&&x.ty==='rev'&&x.s.slice(0,10)>=ymd(new Date())));const removed=CAL.ev.length-keep.length;CAL.ev.splice(0,CAL.ev.length,...keep);
  const {items,grouped}=plBuild(e);let n=0;const base=dayStart(new Date());
  Object.keys(items).map(Number).sort((a,b)=>a-b).forEach(off=>{const day=ymd(new Date(+base+off*864e5+3600e3*12));const tx=items[off];
    const min=Math.min(180,e.min*Math.max(1,Math.ceil(tx.length/2)));
    CAL.ev.push({id:nid(),t:t('pl_blk',{e:e.n,t:tx.join(' + ')}).slice(0,140),s:day+'T'+e.at,e:plAddMin(day,e.at,min),ty:'rev',lk:e.sub?'s:'+e.sub:'',l:'',k:0,r:'',iv:1,ex:[],x10:e.id});n++});
  /* le partiel lui-même, une seule fois */
  if(!CAL.ev.some(x=>x.x10===e.id&&x.ty==='exam'))CAL.ev.push({id:nid(),t:e.n,s:e.d+'T'+e.h,e:plAddMin(e.d,e.h,120),ty:'exam',lk:e.sub?'s:'+e.sub:'',l:'',k:0,r:'',iv:1,ex:[],x10:e.id});
  e.pl=Date.now();cSave();plSave();try{if(view==='cal')drawCal()}catch(x){}
  toast(t(n===1?'pl_done1':'pl_done',{n})+(grouped?' '+t('pl_short'):''));return n};
const plToday=e=>{const td=ymd(new Date());return plEvs(e).filter(x=>x.s.slice(0,10)===td).map(x=>x.t.replace(e.n+' · ',''))};

const drawExams=()=>{const el=$('exams');if(!el)return;const subs=SUBJ.list;
  const list=EXP.l.slice().sort((a,b)=>a.d<b.d?-1:1);
  const form=PLF.open?`<form class="card plform" id="plF"><h4>${esc(t('pl_add'))}</h4>
    <label><span>${esc(t('pl_name'))}</span><input name="n" required maxlength="80" placeholder="${esc(t('pl_nameph'))}"></label>
    <div class="plrow"><label><span>${esc(t('pl_date'))}</span><input name="d" type="date" required min="${ymd(new Date(Date.now()+864e5))}"></label>
     <label><span>${esc(t('pl_time'))}</span><input name="h" type="time" value="09:00"></label>
     <label><span>${esc(t('pl_sub'))}</span><select name="sub"><option value="">${esc(t('pl_none'))}</option>${subs.map(s=>`<option value="${s.id}">${esc(s.n)}</option>`).join('')}</select></label></div>
    <label><span>${esc(t('pl_ch'))}</span><textarea name="ch" rows="4" placeholder="${esc(t('pl_chph'))}"></textarea></label>
    <div class="plrow"><div><span class="pllab">${esc(t('pl_min'))}</span><div class="plseg" role="radiogroup" aria-label="${esc(t('pl_min'))}">${[30,45,60,90].map(m=>`<button type="button" role="radio" data-plm="${m}" aria-checked="${m===(PLF.min||45)}">${esc(t('mk_min',{n:m}))}</button>`).join('')}</div></div>
     <label><span>${esc(t('pl_at'))}</span><input name="at" type="time" value="18:00"></label></div>
    ${PLF.err?`<p class="gerr">${esc(PLF.err)}</p>`:''}
    <div class="plact"><button class="go" type="submit">${esc(t('pl_save'))}</button><button class="gh" type="button" data-pl="cancel">${esc(t('pl_cancel'))}</button></div></form>`
    :`<button type="button" class="go pladd" data-pl="new"><svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>${esc(t('pl_add'))}</button>`;
  el.innerHTML=`<div class="mkhd"><h2>${esc(t('pl_h'))}</h2></div>${form}
   ${list.length?`<div class="plgrid">${list.map(e=>{const j=plDays(e),s=subs.find(x=>x.id===e.sub),ok=e.ch.filter(c=>c.ok).length,ev=plEvs(e).filter(x=>x.s.slice(0,10)>=ymd(new Date())).length,td=plToday(e);
     return`<article class="card plc${j<0?' past':''}" style="--sc:${s?s.c:'var(--moss)'}"><header><div><h3>${esc(e.n)}</h3><p>${s?`<span class="chip n9chip"><i style="background:${s.c}"></i>${esc(s.n)}</span>`:''}<span>${new Date(e.d+'T12:00').toLocaleDateString(lang,{weekday:'short',day:'numeric',month:'long'})} · ${esc(e.h)}</span></p></div>
      <b class="plj">${esc(j<0?t('pl_past'):j===0?t('pl_j0'):t('pl_j',{n:j}))}</b></header>
      <div class="plbar" role="progressbar" aria-valuemin="0" aria-valuemax="${e.ch.length}" aria-valuenow="${ok}" aria-label="${esc(t('pl_prog',{a:ok,b:e.ch.length}))}"><i style="width:${e.ch.length?ok/e.ch.length*100:0}%"></i></div>
      <p class="plmeta">${esc(t('pl_prog',{a:ok,b:e.ch.length}))} · ${esc(ev?t('pl_plan',{n:ev}):t('pl_noplan'))}</p>
      ${td.length?`<p class="pltd">${esc(t('pl_today',{t:td.join(' · ')}))}</p>`:''}
      <ul class="plch">${e.ch.map((c,i)=>`<li><label><input type="checkbox" data-plc="${e.id}" data-i="${i}" ${c.ok?'checked':''}><span>${esc(c.t)}</span></label></li>`).join('')}</ul>
      <div class="plact">${j>0?`<button type="button" class="gh sm" data-pl="gen" data-id="${e.id}">${esc(t(e.pl?'pl_regen':'pl_gen'))}</button>`:''}<button type="button" class="gh sm" data-pl="del" data-id="${e.id}">${esc(t('pl_del'))}</button></div></article>`}).join('')}</div>`
    :(PLF.open?'':`<p class="wempty plempty">${esc(t('pl_empty'))}</p>`)}`};

$('exams').addEventListener('click',async e=>{const m=e.target.closest('[data-plm]');if(m){PLF.min=+m.dataset.plm;m.parentElement.querySelectorAll('[role=radio]').forEach(b=>b.setAttribute('aria-checked',b===m));return}
  const b=e.target.closest('[data-pl]');if(!b)return;const k=b.dataset.pl,ex=EXP.l.find(x=>x.id===b.dataset.id);
  if(k==='new'){PLF.open=true;PLF.err='';drawExams();const i=$('plF').querySelector('input');i&&i.focus()}
  if(k==='cancel'){PLF.open=false;drawExams()}
  if(k==='gen'&&ex){plApply(ex);drawExams()}
  if(k==='del'&&ex){if(!(await ask(t('pl_delq',{n:ex.n}),t('pl_del'))))return;const td=ymd(new Date());
    CAL.ev.splice(0,CAL.ev.length,...CAL.ev.filter(x=>!(x.x10===ex.id&&(x.s.slice(0,10)>=td))));EXP.l=EXP.l.filter(x=>x!==ex);cSave();plSave();drawExams();v10homeExam()}});
$('exams').addEventListener('change',e=>{const c=e.target.closest('[data-plc]');if(!c)return;const ex=EXP.l.find(x=>x.id===c.dataset.plc);if(!ex)return;ex.ch[+c.dataset.i].ok=c.checked;plSave();drawExams();v10homeExam()});
$('exams').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),n=String(f.get('n')||'').trim(),d=String(f.get('d')||''),ch=String(f.get('ch')||'').split('\n').map(x=>x.trim()).filter(Boolean).slice(0,30);
  if(!n||!d||d<=ymd(new Date())||!ch.length){PLF.err=t('pl_err');drawExams();return}
  const ex={id:nid(),n,d,h:String(f.get('h')||'09:00'),sub:String(f.get('sub')||'')||null,ch:ch.map(x=>({t:x.slice(0,80),ok:false})),min:PLF.min||45,at:String(f.get('at')||'18:00'),c:Date.now()};
  EXP.l.push(ex);PLF.open=false;PLF.err='';plApply(ex);drawExams();v10homeExam()});

/* ---------- Accueil : compte à rebours du prochain partiel ---------- */
{const g=document.querySelector('#home .hm-grid');if(g){const a=document.createElement('div');a.className='card w plw';a.id='wExam';a.hidden=true;g.prepend(a)}}
const v10homeExam=()=>{const el=$('wExam');if(!el)return;const nx=EXP.l.filter(e=>plDays(e)>=0).sort((a,b)=>a.d<b.d?-1:1)[0];el.hidden=!nx;if(!nx)return;
  const j=plDays(nx),ok=nx.ch.filter(c=>c.ok).length,td=plToday(nx),s=SUBJ.list.find(x=>x.id===nx.sub);
  el.innerHTML=`<div class="plwj"><b>${esc(j===0?t('pl_j0'):t('pl_j',{n:j}))}</b></div>
   <div class="plwt"><p class="n9kick">${esc(t('pl_next'))}${s?` · ${esc(s.n)}`:''}</p><h3>${esc(nx.n)}</h3><p>${esc(td.length?t('pl_today',{t:td.join(' · ')}):t('pl_prog',{a:ok,b:nx.ch.length}))}</p></div>
   <button type="button" class="gh sm" data-plw="1">${esc(t('pl_open'))}</button>`};
$('home').addEventListener('click',e=>{if(e.target.closest('[data-plw]'))show('exams')});
window.__home6=(f=>()=>{f&&f();v10homeExam()})(window.__home6);
window.__orgShow=(f=>v=>{f&&f(v);if(v==='exams')drawExams()})(window.__orgShow);
new MutationObserver(()=>{if(view==='exams')drawExams();v10homeExam()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
v10homeExam();
CMDX.push({ic:'exams',label:()=>t('pl_add'),key:'partiel examen planifier plan exam',run:()=>{show('exams');PLF.open=true;drawExams()}});
