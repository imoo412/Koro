/* ================= v6 lot 2 : agenda — types de blocs, lien matière/cours, description, liste à cocher, révisions d'examen ================= */
const LAG={
  fr:{ag_ty:'Type',ag_tys:'Cours|Devoir|Examen|Révision|Projet|Perso',ag_lk:'Lié à',ag_none:'Rien',ag_subj:'Matières',ag_docs:'Cours importés',ag_desc:'Description',ag_cl:'Liste à cocher',ag_clp:'Ajouter un élément, puis Entrée',ag_clx:'Retirer',ag_open:'Ouvrir le cours',ag_opens:'Voir les cours',
    ag_revq:'Créer des séances de révision avant « {t} » ? Kōro en place jusqu’à 5, de plus en plus rapprochées à l’approche de l’examen.',ag_revok:'Créer les révisions',ag_revt:'Révision : {t}',ag_revd:'{n} séances de révision ajoutées'},
  en:{ag_ty:'Type',ag_tys:'Class|Homework|Exam|Revision|Project|Personal',ag_lk:'Linked to',ag_none:'Nothing',ag_subj:'Subjects',ag_docs:'Imported courses',ag_desc:'Description',ag_cl:'Checklist',ag_clp:'Add an item, then Enter',ag_clx:'Remove',ag_open:'Open the course',ag_opens:'See courses',
    ag_revq:'Create revision sessions before “{t}”? Kōro adds up to 5, closer together as the exam gets near.',ag_revok:'Create revisions',ag_revt:'Revision: {t}',ag_revd:'{n} revision sessions added'},
  it:{ag_ty:'Tipo',ag_tys:'Lezione|Compito|Esame|Ripasso|Progetto|Personale',ag_lk:'Collegato a',ag_none:'Niente',ag_subj:'Materie',ag_docs:'Corsi importati',ag_desc:'Descrizione',ag_cl:'Lista di controllo',ag_clp:'Aggiungi un elemento, poi Invio',ag_clx:'Rimuovi',ag_open:'Apri il corso',ag_opens:'Vedi i corsi',
    ag_revq:'Creare sessioni di ripasso prima di «{t}»? Kōro ne aggiunge fino a 5, sempre più vicine all’esame.',ag_revok:'Crea i ripassi',ag_revt:'Ripasso: {t}',ag_revd:'{n} sessioni di ripasso aggiunte'},
  ar:{ag_ty:'النوع',ag_tys:'حصة|واجب|امتحان|مراجعة|مشروع|شخصي',ag_lk:'مرتبط بـ',ag_none:'لا شيء',ag_subj:'المواد',ag_docs:'الدروس المستوردة',ag_desc:'الوصف',ag_cl:'قائمة مهام',ag_clp:'أضف عنصرًا ثم اضغط Enter',ag_clx:'إزالة',ag_open:'افتح الدرس',ag_opens:'عرض الدروس',
    ag_revq:'إنشاء جلسات مراجعة قبل «{t}»؟ يضيف Kōro حتى 5 جلسات تتقارب كلما اقترب الامتحان.',ag_revok:'إنشاء المراجعات',ag_revt:'مراجعة: {t}',ag_revd:'تمت إضافة {n} جلسات مراجعة'},
  ru:{ag_ty:'Тип',ag_tys:'Занятие|Домашка|Экзамен|Повторение|Проект|Личное',ag_lk:'Связано с',ag_none:'Ничего',ag_subj:'Предметы',ag_docs:'Загруженные курсы',ag_desc:'Описание',ag_cl:'Чек-лист',ag_clp:'Добавьте пункт и нажмите Enter',ag_clx:'Удалить',ag_open:'Открыть курс',ag_opens:'Все курсы',
    ag_revq:'Создать занятия для повторения перед «{t}»? Kōro добавит до 5, всё чаще ближе к экзамену.',ag_revok:'Создать повторения',ag_revt:'Повторение: {t}',ag_revd:'Добавлено занятий: {n}'},
  zh:{ag_ty:'类型',ag_tys:'课程|作业|考试|复习|项目|个人',ag_lk:'关联到',ag_none:'无',ag_subj:'科目',ag_docs:'已导入的课程',ag_desc:'描述',ag_cl:'清单',ag_clp:'添加一项，然后按回车',ag_clx:'移除',ag_open:'打开课程',ag_opens:'查看课程',
    ag_revq:'要在“{t}”之前创建复习时段吗？Kōro 最多添加 5 次，越接近考试越密集。',ag_revok:'创建复习',ag_revt:'复习：{t}',ag_revd:'已添加 {n} 个复习时段'},
  ja:{ag_ty:'種類',ag_tys:'授業|宿題|試験|復習|プロジェクト|個人',ag_lk:'リンク先',ag_none:'なし',ag_subj:'科目',ag_docs:'取り込んだ授業',ag_desc:'説明',ag_cl:'チェックリスト',ag_clp:'項目を入力して Enter',ag_clx:'削除',ag_open:'授業を開く',ag_opens:'授業を見る',
    ag_revq:'「{t}」の前に復習セッションを作成しますか？試験が近づくほど間隔を詰めて最大5回追加します。',ag_revok:'復習を作成',ag_revt:'復習：{t}',ag_revd:'{n} 件の復習を追加しました'}
};
for(const k in LAG)if(L[k])Object.assign(L[k],LAG[k]);

const EVTY=['class','hw','exam','rev','proj','perso'];
const evTyName=ty=>{const i=EVTY.indexOf(ty);return i<0?'':t('ag_tys').split('|')[i]||''};
const EVE={ty:'',cl:[]};
const evTyDraw=()=>{$('evTy').innerHTML=EVTY.map(k=>`<button type="button" role="radio" data-ty="${k}" aria-checked="${EVE.ty===k}" tabindex="${EVE.ty===k||(!EVE.ty&&k==='class')?0:-1}">${esc(evTyName(k))}</button>`).join('')};
$('evTy').onclick=e=>{const b=e.target.closest('[data-ty]');if(!b)return;EVE.ty=EVE.ty===b.dataset.ty?'':b.dataset.ty;evTyDraw();const n=$('evTy').querySelector(`[data-ty="${b.dataset.ty}"]`);n&&n.focus()};
$('evTy').onkeydown=e=>{const bs=[...$('evTy').children],i=bs.indexOf(document.activeElement);if(i<0)return;const rtl=document.documentElement.dir==='rtl';
  const d=e.key===(rtl?'ArrowLeft':'ArrowRight')||e.key==='ArrowDown'?1:e.key===(rtl?'ArrowRight':'ArrowLeft')||e.key==='ArrowUp'?-1:0;if(!d)return;e.preventDefault();
  const j=(i+d+bs.length)%bs.length;EVE.ty=EVTY[j];evTyDraw();$('evTy').children[j].focus()};
const evLkOpts=sel=>{const sj=(SUBJ.list||[]).map(s=>`<option value="s:${s.id}"${sel==='s:'+s.id?' selected':''}>${esc(s.n)}</option>`).join('');
  const dc=(DOCS.d||[]).slice().sort((a,b)=>(b.open||b.added||0)-(a.open||a.added||0)).map(d=>`<option value="d:${d.id}"${sel==='d:'+d.id?' selected':''}>${esc(d.name)}</option>`).join('');
  $('evLk').innerHTML=`<option value="">${esc(t('ag_none'))}</option>`+(sj?`<optgroup label="${esc(t('ag_subj'))}">${sj}</optgroup>`:'')+(dc?`<optgroup label="${esc(t('ag_docs'))}">${dc}</optgroup>`:'');evGoDraw()};
const evGoDraw=()=>{const v=$('evLk').value,b=$('evGo');b.hidden=!v;b.textContent=v.startsWith('d:')?t('ag_open'):t('ag_opens')};
$('evLk').onchange=evGoDraw;
$('evGo').onclick=()=>{const v=$('evLk').value;$('evDlg').close();show('docs');if(v.startsWith('d:')&&docById(v.slice(2)))dOpen(v.slice(2))};
const evClDraw=()=>{$('evCl').innerHTML=EVE.cl.map((c,i)=>`<li><label><input type="checkbox" data-n="${i}"${c.d?' checked':''}><span>${esc(c.t)}</span></label><button type="button" class="icb" data-x="${i}" aria-label="${esc(t('ag_clx'))}"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>`).join('');
  $('evClIn').placeholder=t('ag_clp')};
$('evCl').onchange=e=>{const c=e.target.closest('input[data-n]');if(c)EVE.cl[+c.dataset.n].d=c.checked};
$('evCl').onclick=e=>{const b=e.target.closest('button[data-x]');if(b&&$('evCl').contains(b)){EVE.cl.splice(+b.dataset.x,1);evClDraw();$('evClIn').focus()}};
$('evClIn').onkeydown=e=>{if(e.key!=='Enter'||e.isComposing)return;e.preventDefault();const v=e.target.value.trim();if(!v)return;EVE.cl.push({t:v,d:false});e.target.value='';evClDraw()};

window.__evFill=ev=>{EVE.ty=ev&&ev.ty||'';EVE.cl=ev&&ev.cl?ev.cl.map(c=>({...c})):[];$('evN').value=ev&&ev.n||'';$('evClIn').value='';
  evTyDraw();evLkOpts(ev?ev.lk||'':'');evClDraw()};
window.__evExtra=()=>{const p=$('evClIn').value.trim();if(p){EVE.cl.push({t:p,d:false});$('evClIn').value=''}
  return{ty:EVE.ty,lk:$('evLk').value,n:$('evN').value.trim(),cl:EVE.cl.map(c=>({...c}))}};
/* examen → proposer des révisions, de plus en plus rapprochées */
window.__evAfter=(ev,isNew)=>{if(!ev||ev.ty!=='exam'||ev.rg)return;const ex=new Date(ev.s);if(ex<=new Date())return;
  const days=[10,6,3,2,1].filter(n=>{const d=new Date(ex);d.setDate(d.getDate()-n);d.setHours(18,0,0,0);return d>new Date()});
  if(!days.length)return;
  setTimeout(()=>ask(t('ag_revq',{t:ev.t}),t('ag_revok')).then(ok=>{ev.rg=1;if(ok){for(const n of days){const d=new Date(ex);d.setDate(d.getDate()-n);const ds=ymd(d);
      CAL.ev.push({id:nid(),iv:1,ex:[],t:t('ag_revt',{t:ev.t}),l:'',s:ds+'T18:00',e:ds+'T19:00',r:'',k:ev.k||0,ty:'rev',lk:ev.lk||'',n:'',cl:[],from:ev.id})}
      toast(t('ag_revd',{n:days.length}))}
    cSave();drawCal();if(view==='home'&&typeof drawHome==='function')drawHome()}),250)};
/* étiquettes dans la semaine et la liste */
const evProg=ev=>ev.cl&&ev.cl.length?` · ${ev.cl.filter(c=>c.d).length}/${ev.cl.length}`:'';
window.__evTag=ev=>ev.ty?esc(evTyName(ev.ty))+evProg(ev)+' · ':(ev.cl&&ev.cl.length?evProg(ev).slice(3)+' · ':'');
const evLkName=v=>{if(!v)return'';if(v.startsWith('s:')){const s=(SUBJ.list||[]).find(x=>x.id===v.slice(2));return s?s.n:''}const d=docById(v.slice(2));return d?d.name:''};
window.__evSub=ev=>{const bits=[ev.ty?evTyName(ev.ty):'',evLkName(ev.lk)].filter(Boolean);return bits.length||(ev.cl&&ev.cl.length)?`<span class="evtag">${esc(bits.join(' · '))}${esc(evProg(ev))}</span>`:''};
