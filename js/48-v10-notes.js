/* ================= v10 · Notes et moyennes : coefficients, moyenne générale, « quelle note il me faut » =================
   Progrès › Notes. Chaque note a une matière, une valeur sur un barème (20 par défaut) et un coefficient.
   La moyenne de matière est pondérée par les coefficients des notes ; la moyenne générale par le coefficient
   de chaque matière. Le calculateur dit quelle note viser à la prochaine évaluation pour atteindre un objectif.
   Données : pomo.grades10 (sur l'appareil). */
const LGR={
 fr:{grades:'Notes',gr_h:'Notes et moyennes',gr_p:'Ajoute tes notes avec leurs coefficients : Kōro calcule tes moyennes et ce qu’il te faut.',gr_gen:'Moyenne générale',gr_none:'—',gr_add:'Ajouter une note',gr_sub:'Matière',gr_name:'Évaluation',gr_nameph:'ex. DS n°2',gr_val:'Note',gr_max:'Sur',gr_coef:'Coef.',gr_date:'Date',gr_save:'Ajouter',gr_err:'Choisis une matière et une note valide.',gr_subcoef:'Coef. de la matière',gr_n:'{n} notes',gr_n1:'1 note',gr_del:'Supprimer cette note',gr_empty:'Aucune note pour l’instant.',gr_need:'Quelle note me faut-il ?',gr_target:'Moyenne visée',gr_next:'Coef. de la prochaine évaluation',gr_calc:'Il te faut {v} / 20 à la prochaine évaluation.',gr_ok:'C’est déjà gagné : même 0 / 20 te laisse au-dessus de {t}.',gr_ko:'Impossible en une seule évaluation : il faudrait {v} / 20. Vise plutôt {b}.',gr_pick:'Choisis une matière.',gr_nog:'Pas encore de note dans cette matière : il te faut {t} / 20.'},
 en:{grades:'Grades',gr_h:'Grades and averages',gr_p:'Add your grades with their weights: Kōro works out your averages and what you need.',gr_gen:'Overall average',gr_none:'—',gr_add:'Add a grade',gr_sub:'Subject',gr_name:'Assessment',gr_nameph:'e.g. Test 2',gr_val:'Grade',gr_max:'Out of',gr_coef:'Weight',gr_date:'Date',gr_save:'Add',gr_err:'Pick a subject and a valid grade.',gr_subcoef:'Subject weight',gr_n:'{n} grades',gr_n1:'1 grade',gr_del:'Delete this grade',gr_empty:'No grades yet.',gr_need:'What grade do I need?',gr_target:'Target average',gr_next:'Weight of the next assessment',gr_calc:'You need {v} / 20 on the next assessment.',gr_ok:'Already secured: even 0 / 20 keeps you above {t}.',gr_ko:'Not possible in one assessment: you’d need {v} / 20. Aim for {b} instead.',gr_pick:'Pick a subject.',gr_nog:'No grade yet in this subject: you need {t} / 20.'},
 it:{grades:'Voti',gr_h:'Voti e medie',gr_p:'Aggiungi i voti con i loro pesi: Kōro calcola le medie e quello che ti serve.',gr_gen:'Media generale',gr_none:'—',gr_add:'Aggiungi un voto',gr_sub:'Materia',gr_name:'Verifica',gr_nameph:'es. Compito 2',gr_val:'Voto',gr_max:'Su',gr_coef:'Peso',gr_date:'Data',gr_save:'Aggiungi',gr_err:'Scegli una materia e un voto valido.',gr_subcoef:'Peso della materia',gr_n:'{n} voti',gr_n1:'1 voto',gr_del:'Elimina questo voto',gr_empty:'Ancora nessun voto.',gr_need:'Che voto mi serve?',gr_target:'Media obiettivo',gr_next:'Peso della prossima verifica',gr_calc:'Ti serve {v} / 20 alla prossima verifica.',gr_ok:'Già al sicuro: anche 0 / 20 ti lascia sopra {t}.',gr_ko:'Impossibile in una sola verifica: servirebbe {v} / 20. Punta piuttosto a {b}.',gr_pick:'Scegli una materia.',gr_nog:'Ancora nessun voto in questa materia: ti serve {t} / 20.'},
 ar:{grades:'العلامات',gr_h:'العلامات والمعدلات',gr_p:'أضف علاماتك مع معاملاتها: يحسب Kōro معدلاتك وما تحتاجه.',gr_gen:'المعدل العام',gr_none:'—',gr_add:'أضف علامة',gr_sub:'المادة',gr_name:'التقييم',gr_nameph:'مثال: الفرض 2',gr_val:'العلامة',gr_max:'من',gr_coef:'المعامل',gr_date:'التاريخ',gr_save:'أضف',gr_err:'اختر مادة وعلامة صحيحة.',gr_subcoef:'معامل المادة',gr_n:'{n} علامات',gr_n1:'علامة واحدة',gr_del:'احذف هذه العلامة',gr_empty:'لا علامات بعد.',gr_need:'كم أحتاج من علامة؟',gr_target:'المعدل المستهدف',gr_next:'معامل التقييم القادم',gr_calc:'تحتاج {v} / 20 في التقييم القادم.',gr_ok:'مضمون مسبقًا: حتى 0 / 20 يبقيك فوق {t}.',gr_ko:'غير ممكن في تقييم واحد: ستحتاج {v} / 20. استهدف {b} بدلًا من ذلك.',gr_pick:'اختر مادة.',gr_nog:'لا علامة بعد في هذه المادة: تحتاج {t} / 20.'},
 ru:{grades:'Оценки',gr_h:'Оценки и средний балл',gr_p:'Добавляй оценки с весами: Kōro посчитает средние и что тебе нужно.',gr_gen:'Общий средний балл',gr_none:'—',gr_add:'Добавить оценку',gr_sub:'Предмет',gr_name:'Работа',gr_nameph:'напр. Контрольная 2',gr_val:'Оценка',gr_max:'Из',gr_coef:'Вес',gr_date:'Дата',gr_save:'Добавить',gr_err:'Выбери предмет и правильную оценку.',gr_subcoef:'Вес предмета',gr_n:'Оценок: {n}',gr_n1:'1 оценка',gr_del:'Удалить оценку',gr_empty:'Оценок пока нет.',gr_need:'Какая оценка мне нужна?',gr_target:'Цель (средний балл)',gr_next:'Вес следующей работы',gr_calc:'Нужно {v} / 20 за следующую работу.',gr_ok:'Уже в кармане: даже 0 / 20 оставит тебя выше {t}.',gr_ko:'За одну работу не выйдет: нужно {v} / 20. Целься в {b}.',gr_pick:'Выбери предмет.',gr_nog:'По этому предмету ещё нет оценок: нужно {t} / 20.'},
 zh:{grades:'成绩',gr_h:'成绩与平均分',gr_p:'添加成绩及其权重：Kōro 会算出你的平均分以及你还需要多少分。',gr_gen:'总平均分',gr_none:'—',gr_add:'添加成绩',gr_sub:'科目',gr_name:'考核',gr_nameph:'例如：第 2 次测验',gr_val:'分数',gr_max:'满分',gr_coef:'权重',gr_date:'日期',gr_save:'添加',gr_err:'请选择科目并填写有效分数。',gr_subcoef:'科目权重',gr_n:'{n} 个成绩',gr_n1:'1 个成绩',gr_del:'删除这个成绩',gr_empty:'还没有成绩。',gr_need:'我需要考多少分？',gr_target:'目标平均分',gr_next:'下次考核的权重',gr_calc:'下次考核需要 {v} / 20。',gr_ok:'已经稳了：即使 0 / 20 也能保持在 {t} 以上。',gr_ko:'一次考核无法达到：需要 {v} / 20。建议改为目标 {b}。',gr_pick:'请选择科目。',gr_nog:'该科目还没有成绩：需要 {t} / 20。'},
 ja:{grades:'成績',gr_h:'成績と平均',gr_p:'成績を重みと一緒に入れると、Kōroが平均と必要な点数を計算します。',gr_gen:'総合平均',gr_none:'—',gr_add:'成績を追加',gr_sub:'科目',gr_name:'評価',gr_nameph:'例：小テスト2',gr_val:'点数',gr_max:'満点',gr_coef:'重み',gr_date:'日付',gr_save:'追加',gr_err:'科目と正しい点数を入れてください。',gr_subcoef:'科目の重み',gr_n:'{n}件',gr_n1:'1件',gr_del:'この成績を削除',gr_empty:'まだ成績がありません。',gr_need:'何点必要？',gr_target:'目標の平均',gr_next:'次の評価の重み',gr_calc:'次の評価で {v} / 20 が必要です。',gr_ok:'もう大丈夫：0 / 20 でも {t} を上回ります。',gr_ko:'1回の評価では無理です：{v} / 20 が必要。{b} を目標にしましょう。',gr_pick:'科目を選んでください。',gr_nog:'この科目にはまだ成績がありません：{t} / 20 が必要です。'}
};
for(const k in LGR)if(L[k])Object.assign(L[k],LGR[k]);
ICN.grades='<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>';

{const s=document.createElement('section');s.id='grades';s.hidden=true;$('goals').after(s);VIEWS.push('grades')}
v10groups(G=>{const g=G.find(x=>x[0]==='prog');if(g&&!g[1].includes('grades')){const i=g[1].indexOf('goals');g[1].splice(i+1,0,'grades')}});n9set();

const GRD=Object.assign({g:[],sc:{},tgt:12,nc:1,ns:''},store.get('grades10',{}));const grSave=()=>store.set('grades10',GRD);
const n2=v=>(Math.round(v*100)/100).toLocaleString(lang==='ar'?'ar-u-nu-latn':lang,{maximumFractionDigits:2});
const g20=g=>g.v/g.max*20;
const grSub=id=>{const l=GRD.g.filter(g=>g.sub===id);const w=l.reduce((a,g)=>a+g.c,0);return{l,w,s:l.reduce((a,g)=>a+g20(g)*g.c,0),avg:w?l.reduce((a,g)=>a+g20(g)*g.c,0)/w:null}};
const grGen=()=>{let W=0,S=0;SUBJ.list.forEach(s=>{const r=grSub(s.id);if(r.avg==null)return;const c=+(GRD.sc[s.id]??1);W+=c;S+=r.avg*c});return W?S/W:null};
/* pour Kibo */
const gr10summary=()=>{const g=grGen();if(g==null)return'';return`Grades: overall average ${n2(g)}/20; `+SUBJ.list.map(s=>{const r=grSub(s.id);return r.avg==null?null:`${s.n} ${n2(r.avg)}/20 (weight ${GRD.sc[s.id]??1})`}).filter(Boolean).join(', ')+'.'};
const grTone=v=>v==null?'':v>=14?'hi':v>=10?'mid':'lo';

const drawGrades=()=>{const el=$('grades');if(!el)return;const g=grGen(),subs=SUBJ.list;
  el.innerHTML=`<div class="mkhd"><h2>${esc(t('gr_h'))}</h2></div>
  <div class="grtop"><div class="card grgen"><p class="lbl">${esc(t('gr_gen'))}</p>${g==null?`<p class="wempty">${esc(t('gr_empty'))}</p>`:`<b class="mkbig ${grTone(g)}">${n2(g)}<small>/20</small></b>`}</div>
   <form class="card grform" id="grF"><h4>${esc(t('gr_add'))}</h4>
    <div class="plrow"><label><span>${esc(t('gr_sub'))}</span><select name="sub" required><option value="">—</option>${subs.map(s=>`<option value="${s.id}"${GRD.ns===s.id?' selected':''}>${esc(s.n)}</option>`).join('')}</select></label>
     <label><span>${esc(t('gr_name'))}</span><input name="n" maxlength="60" placeholder="${esc(t('gr_nameph'))}"></label></div>
    <div class="plrow"><label class="grs"><span>${esc(t('gr_val'))}</span><input name="v" type="number" step="0.25" min="0" required inputmode="decimal"></label>
     <label class="grs"><span>${esc(t('gr_max'))}</span><input name="max" type="number" step="1" min="1" value="20" inputmode="numeric"></label>
     <label class="grs"><span>${esc(t('gr_coef'))}</span><input name="c" type="number" step="0.5" min="0.5" value="${GRD.nc}" inputmode="decimal"></label>
     <label class="grs"><span>${esc(t('gr_date'))}</span><input name="d" type="date" value="${ymd(new Date())}"></label></div>
    ${GRD.err?`<p class="gerr">${esc(GRD.err)}</p>`:''}<button class="go" type="submit">${esc(t('gr_save'))}</button></form></div>
  ${GRD.g.length?`<div class="grsubs">${subs.map(s=>{const r=grSub(s.id);if(!r.l.length)return'';return`<article class="card grsub" style="--sc:${s.c}"><header><h3><i style="background:${s.c}"></i>${esc(s.n)}</h3><b class="mks ${grTone(r.avg)}">${n2(r.avg)}<small>/20</small></b></header>
     <label class="grsc"><span>${esc(t('gr_subcoef'))}</span><input type="number" min="0" step="0.5" value="${GRD.sc[s.id]??1}" data-grsc="${s.id}" inputmode="decimal"></label>
     <ul>${r.l.slice().sort((a,b)=>a.d<b.d?1:-1).map(x=>`<li><span>${esc(x.n||t('gr_val'))}<small>${x.d?new Date(x.d+'T12:00').toLocaleDateString(lang,{day:'numeric',month:'short'}):''}</small></span><b>${n2(x.v)}/${n2(x.max)}</b><em>×${n2(x.c)}</em><button type="button" class="icb sm" data-grd="${x.id}" aria-label="${esc(t('gr_del'))}" title="${esc(t('gr_del'))}"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>`).join('')}</ul></article>`}).join('')}</div>`
   :`<p class="wempty plempty">${esc(t('gr_empty'))}</p>`}
  <div class="card grneed"><h4>${esc(t('gr_need'))}</h4><div class="plrow">
    <label><span>${esc(t('gr_sub'))}</span><select id="grNs"><option value="">—</option>${subs.map(s=>`<option value="${s.id}"${GRD.ns===s.id?' selected':''}>${esc(s.n)}</option>`).join('')}</select></label>
    <label class="grs"><span>${esc(t('gr_target'))}</span><input id="grT" type="number" min="0" max="20" step="0.5" value="${GRD.tgt}" inputmode="decimal"></label>
    <label class="grs"><span>${esc(t('gr_next'))}</span><input id="grC" type="number" min="0.5" step="0.5" value="${GRD.nc}" inputmode="decimal"></label></div>
   <p class="grout" id="grOut" aria-live="polite"></p></div>`;grNeed()};
/* note nécessaire : (cible × (W + c) − S) / c, ramenée sur 20 */
const grNeed=()=>{const o=$('grOut');if(!o)return;const id=GRD.ns,tg=+GRD.tgt,c=+GRD.nc;if(!id){o.textContent=t('gr_pick');o.className='grout';return}
  const r=grSub(id);if(!r.w){o.textContent=t('gr_nog',{t:n2(tg)});o.className='grout mid';return}
  const need=(tg*(r.w+c)-r.s)/c;
  if(need<=0){o.textContent=t('gr_ok',{t:n2(tg)});o.className='grout hi'}
  else if(need>20){const best=(r.s+20*c)/(r.w+c);o.textContent=t('gr_ko',{v:n2(need),b:n2(Math.floor(best*2)/2)});o.className='grout lo'}
  else{o.textContent=t('gr_calc',{v:n2(Math.ceil(need*4)/4)});o.className='grout '+(need>=15?'lo':need>=10?'mid':'hi')}};
$('grades').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target),sub=String(f.get('sub')||''),v=parseFloat(String(f.get('v')).replace(',','.')),max=parseFloat(f.get('max'))||20,c=parseFloat(String(f.get('c')).replace(',','.'))||1;
  if(!sub||!(v>=0)||v>max){GRD.err=t('gr_err');drawGrades();return}
  GRD.err='';GRD.g.push({id:nid(),sub,n:String(f.get('n')||'').trim().slice(0,60),v,max,c,d:String(f.get('d')||ymd(new Date()))});GRD.ns=sub;GRD.nc=c;grSave();drawGrades()});
$('grades').addEventListener('click',e=>{const d=e.target.closest('[data-grd]');if(!d)return;GRD.g=GRD.g.filter(x=>x.id!==d.dataset.grd);grSave();drawGrades()});
$('grades').addEventListener('input',e=>{const x=e.target;
  if(x.dataset.grsc){const v=parseFloat(x.value);if(v>=0){GRD.sc[x.dataset.grsc]=v;grSave();const g=grGen(),b=document.querySelector('.grgen b');if(b){b.className='mkbig '+grTone(g);b.innerHTML=(g==null?esc(t('gr_none')):n2(g))+'<small>/20</small>'}}}
  if(x.id==='grT'){GRD.tgt=parseFloat(x.value)||0;grSave();grNeed()}
  if(x.id==='grC'){GRD.nc=parseFloat(x.value)||1;grSave();grNeed()}});
$('grades').addEventListener('change',e=>{if(e.target.id==='grNs'){GRD.ns=e.target.value;grSave();grNeed()}});
window.__orgShow=(f=>v=>{f&&f(v);if(v==='grades')drawGrades()})(window.__orgShow);
new MutationObserver(()=>{if(view==='grades')drawGrades()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
CMDX.push({ic:'grades',label:()=>t('gr_add'),key:'note moyenne grade coef',run:()=>{show('grades');setTimeout(()=>{const s=document.querySelector('#grF select');s&&s.focus()},50)}});
