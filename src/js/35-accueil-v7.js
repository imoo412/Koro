/* ================= v7 : accueil — la journée en un coup d'œil ================= */
const LHM7={
  fr:{h7_streak:'{n} j de suite',h7_streak0:'Lance une session pour démarrer ta série',h7_week:'{t} cette semaine',h7_exam:'{e} dans {n} j',h7_exam0:'{e} aujourd’hui',h7_exam1:'{e} demain',h7_resume:'Reprendre : {d}',h7_aria:'Ta semaine en bref'},
  en:{h7_streak:'{n}-day streak',h7_streak0:'Start a session to begin your streak',h7_week:'{t} this week',h7_exam:'{e} in {n} days',h7_exam0:'{e} today',h7_exam1:'{e} tomorrow',h7_resume:'Resume: {d}',h7_aria:'Your week at a glance'},
  it:{h7_streak:'{n} giorni di fila',h7_streak0:'Avvia una sessione per iniziare la serie',h7_week:'{t} questa settimana',h7_exam:'{e} tra {n} giorni',h7_exam0:'{e} oggi',h7_exam1:'{e} domani',h7_resume:'Riprendi: {d}',h7_aria:'La tua settimana in breve'},
  ar:{h7_streak:'{n} أيام متتالية',h7_streak0:'ابدأ جلسة لتبدأ سلسلتك',h7_week:'{t} هذا الأسبوع',h7_exam:'{e} بعد {n} أيام',h7_exam0:'{e} اليوم',h7_exam1:'{e} غدًا',h7_resume:'متابعة: {d}',h7_aria:'أسبوعك باختصار'},
  ru:{h7_streak:'{n} дн. подряд',h7_streak0:'Запусти сессию, чтобы начать серию',h7_week:'{t} за неделю',h7_exam:'{e} через {n} дн.',h7_exam0:'{e} сегодня',h7_exam1:'{e} завтра',h7_resume:'Продолжить: {d}',h7_aria:'Твоя неделя кратко'},
  zh:{h7_streak:'连续 {n} 天',h7_streak0:'开始一次专注，开启连续记录',h7_week:'本周 {t}',h7_exam:'{n} 天后：{e}',h7_exam0:'今天：{e}',h7_exam1:'明天：{e}',h7_resume:'继续：{d}',h7_aria:'本周概览'},
  ja:{h7_streak:'{n} 日連続',h7_streak0:'セッションを始めて連続記録をスタート',h7_week:'今週 {t}',h7_exam:'{e} まであと {n} 日',h7_exam0:'今日：{e}',h7_exam1:'明日：{e}',h7_resume:'続きから：{d}',h7_aria:'今週のまとめ'}
};
for(const k in LHM7)if(L[k])Object.assign(L[k],LHM7[k]);

const h7Bar=document.createElement('div');h7Bar.className='h7bar';h7Bar.setAttribute('role','list');
$('home').querySelector('.hm-top').after(h7Bar);
const H7I={fire:'<path d="M12 3c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-1.6.7-2.7 1.6-3.6.2 1.4.9 2.1 1.9 2.1C11 8 10.5 5.5 12 3Z"/><path d="M10 17.5a2 2 0 0 0 4 0c0-1.3-1-2-2-3-1 1-2 1.7-2 3Z"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  exam:'<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  doc:'<path d="M14 3.5H7.5A2.5 2.5 0 0 0 5 6v12a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 19 18V8.5z"/><path d="M14 3.5v5h5M9 13l2 2 4-4"/>'};
const h7Chip=(ic,txt,act,tone)=>`<${act?'button type="button"':'span'} class="h7c${tone?' '+tone:''}" role="listitem"${act?` data-h7="${act}"`:''}><svg class="i" viewBox="0 0 24 24" aria-hidden="true">${H7I[ic]}</svg><span>${esc(txt)}</span></${act?'button':'span'}>`;
const h7Draw=()=>{if(view!=='home')return;let h='';const now=new Date();
  try{const n=typeof streak==='function'?streak():0;h+=h7Chip('fire',n?t('h7_streak',{n}):t('h7_streak0'),n?'':'focus',n>=3?'hot':'')}catch(e){}
  try{const dm=dayMap(),w0=weekStart(now);let m=0;for(let i=0;i<7;i++){const d=new Date(+w0+i*864e5);m+=dm[ymd(d)]||0}if(m>=1)h+=h7Chip('clock',t('h7_week',{t:fmtDur(Math.round(m))}),'prog')}catch(e){}
  try{const a=dayStart(now),ex=calOcc(a,new Date(+a+31*864e5)).filter(o=>o.ev.ty==='exam'&&o.e>now).sort((x,y)=>x.s-y.s)[0];
    if(ex){const n=Math.round((dayStart(ex.s)-a)/864e5),e=String(ex.ev.t).slice(0,40);h+=h7Chip('exam',n<=0?t('h7_exam0',{e}):n===1?t('h7_exam1',{e}):t('h7_exam',{e,n}),'cal',n<=3?'warn':'')}}catch(e){}
  try{const d=DOCS.d.filter(x=>x.open).sort((x,y)=>y.open-x.open)[0];if(d)h+=h7Chip('doc',t('h7_resume',{d:String(d.name).slice(0,34)}),'doc:'+d.id)}catch(e){}
  h7Bar.innerHTML=h;h7Bar.hidden=!h;h7Bar.setAttribute('aria-label',t('h7_aria'))};
h7Bar.addEventListener('click',e=>{const b=e.target.closest('button[data-h7]');if(!b)return;const k=b.dataset.h7;
  if(k==='focus')show('pomo');else if(k==='prog')show('hist');else if(k==='cal')show('cal');else if(k.startsWith('doc:')){show('docs');dOpen(k.slice(4))}});
/* se redessine avec l'accueil */
new MutationObserver(()=>h7Draw()).observe($('wNow'),{childList:true});
h7Draw();
