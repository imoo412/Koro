/* ================= v9 · onglet Cours =================
   Bibliothèque façon Drive : dossiers = matières, chapitres, récents, recherche, grille ou liste.
   Nouveaux documents sans PDF : Note (pages lignées, texte au clavier) et Tableau (pages à points).
   Ils reposent sur un PDF vierge d'une page : lecteur, pages, export et impression restent les mêmes.
   Éditeur : outil Lasso (déplacer, agrandir, recolorer, dupliquer, supprimer) et raccourcis V P H T E L.
   Données : doc.kind ('pdf' | 'note' | 'board'), doc.ch (chapitre). Rien d'autre ne change. */
const LC9={
 fr:{c9_subs:'Matières',c9_lib:'Bibliothèque',c9_q:'Rechercher un cours',c9_new:'Nouveau',c9_imp:'Importer un PDF',c9_note:'Nouvelle note',c9_board:'Nouveau tableau',c9_note_n:'Note du {d}',c9_board_n:'Tableau du {d}',c9_all:'Tous',c9_none:'Sans matière',c9_rec:'Récents',c9_noch:'Sans chapitre',c9_grid:'Grille',c9_list:'Liste',c9_k_pdf:'PDF',c9_k_note:'Note',c9_k_board:'Tableau',c9_pg1:'1 page',c9_pg:'{n} pages',c9_open:'Ouvrir',c9_ren:'Renommer',c9_mv:'Changer de matière',c9_mvto:'Dans « {s} »',c9_ch:'Chapitre…',c9_chq:'Chapitre de ce cours',c9_chh:'Par exemple : Chapitre 3, Thermodynamique',c9_renq:'Nouveau nom',c9_quiz:'Lancer le quiz',c9_del:'Supprimer',c9_opts:'Options de « {d} »',c9_empty:'Aucun cours ici pour l’instant',c9_emptyp:'Importe un PDF, ou crée une note ou un tableau.',c9_nores:'Aucun cours ne correspond à « {q} ».',c9_ok:'Valider',c9_lasso:'Lasso',c9_dup:'Dupliquer',c9_selc:'Couleur de la sélection',c9_kb:'Raccourcis : V lecture · P stylo · H surligneur · T texte · E gomme · L lasso',c9_n:'{n} cours'},
 en:{c9_subs:'Subjects',c9_lib:'Library',c9_q:'Search your courses',c9_new:'New',c9_imp:'Import a PDF',c9_note:'New note',c9_board:'New board',c9_note_n:'Note of {d}',c9_board_n:'Board of {d}',c9_all:'All',c9_none:'No subject',c9_rec:'Recent',c9_noch:'No chapter',c9_grid:'Grid',c9_list:'List',c9_k_pdf:'PDF',c9_k_note:'Note',c9_k_board:'Board',c9_pg1:'1 page',c9_pg:'{n} pages',c9_open:'Open',c9_ren:'Rename',c9_mv:'Change subject',c9_mvto:'Into “{s}”',c9_ch:'Chapter…',c9_chq:'Chapter of this course',c9_chh:'For example: Chapter 3, Thermodynamics',c9_renq:'New name',c9_quiz:'Start the quiz',c9_del:'Delete',c9_opts:'Options for “{d}”',c9_empty:'No course here yet',c9_emptyp:'Import a PDF, or create a note or a board.',c9_nores:'No course matches “{q}”.',c9_ok:'Save',c9_lasso:'Lasso',c9_dup:'Duplicate',c9_selc:'Selection colour',c9_kb:'Shortcuts: V read · P pen · H highlighter · T text · E eraser · L lasso',c9_n:'{n} courses'},
 it:{c9_subs:'Materie',c9_lib:'Libreria',c9_q:'Cerca un corso',c9_new:'Nuovo',c9_imp:'Importa un PDF',c9_note:'Nuova nota',c9_board:'Nuova lavagna',c9_note_n:'Nota del {d}',c9_board_n:'Lavagna del {d}',c9_all:'Tutti',c9_none:'Senza materia',c9_rec:'Recenti',c9_noch:'Senza capitolo',c9_grid:'Griglia',c9_list:'Elenco',c9_k_pdf:'PDF',c9_k_note:'Nota',c9_k_board:'Lavagna',c9_pg1:'1 pagina',c9_pg:'{n} pagine',c9_open:'Apri',c9_ren:'Rinomina',c9_mv:'Cambia materia',c9_mvto:'In «{s}»',c9_ch:'Capitolo…',c9_chq:'Capitolo di questo corso',c9_chh:'Per esempio: Capitolo 3, Termodinamica',c9_renq:'Nuovo nome',c9_quiz:'Avvia il quiz',c9_del:'Elimina',c9_opts:'Opzioni di «{d}»',c9_empty:'Ancora nessun corso qui',c9_emptyp:'Importa un PDF, oppure crea una nota o una lavagna.',c9_nores:'Nessun corso corrisponde a «{q}».',c9_ok:'Conferma',c9_lasso:'Lazo',c9_dup:'Duplica',c9_selc:'Colore della selezione',c9_kb:'Scorciatoie: V lettura · P penna · H evidenziatore · T testo · E gomma · L lazo',c9_n:'{n} corsi'},
 ar:{c9_subs:'المواد',c9_lib:'المكتبة',c9_q:'ابحث عن درس',c9_new:'جديد',c9_imp:'استيراد PDF',c9_note:'ملاحظة جديدة',c9_board:'لوح جديد',c9_note_n:'ملاحظة {d}',c9_board_n:'لوح {d}',c9_all:'الكل',c9_none:'بلا مادة',c9_rec:'الأحدث',c9_noch:'بلا فصل',c9_grid:'شبكة',c9_list:'قائمة',c9_k_pdf:'PDF',c9_k_note:'ملاحظة',c9_k_board:'لوح',c9_pg1:'صفحة واحدة',c9_pg:'{n} صفحات',c9_open:'فتح',c9_ren:'إعادة التسمية',c9_mv:'تغيير المادة',c9_mvto:'إلى «{s}»',c9_ch:'الفصل…',c9_chq:'فصل هذا الدرس',c9_chh:'مثال: الفصل 3، الديناميكا الحرارية',c9_renq:'الاسم الجديد',c9_quiz:'بدء الاختبار',c9_del:'حذف',c9_opts:'خيارات «{d}»',c9_empty:'لا توجد دروس هنا بعد',c9_emptyp:'استورد ملف PDF أو أنشئ ملاحظة أو لوحًا.',c9_nores:'لا يوجد درس يطابق «{q}».',c9_ok:'تأكيد',c9_lasso:'التحديد الحر',c9_dup:'تكرار',c9_selc:'لون التحديد',c9_kb:'اختصارات: V قراءة · P قلم · H تظليل · T نص · E ممحاة · L تحديد حر',c9_n:'{n} دروس'},
 ru:{c9_subs:'Предметы',c9_lib:'Библиотека',c9_q:'Найти курс',c9_new:'Создать',c9_imp:'Импорт PDF',c9_note:'Новая заметка',c9_board:'Новая доска',c9_note_n:'Заметка от {d}',c9_board_n:'Доска от {d}',c9_all:'Все',c9_none:'Без предмета',c9_rec:'Недавние',c9_noch:'Без главы',c9_grid:'Сетка',c9_list:'Список',c9_k_pdf:'PDF',c9_k_note:'Заметка',c9_k_board:'Доска',c9_pg1:'1 страница',c9_pg:'Страниц: {n}',c9_open:'Открыть',c9_ren:'Переименовать',c9_mv:'Сменить предмет',c9_mvto:'В «{s}»',c9_ch:'Глава…',c9_chq:'Глава этого курса',c9_chh:'Например: Глава 3, Термодинамика',c9_renq:'Новое название',c9_quiz:'Начать тест',c9_del:'Удалить',c9_opts:'Параметры «{d}»',c9_empty:'Здесь пока нет курсов',c9_emptyp:'Импортируй PDF или создай заметку или доску.',c9_nores:'Нет курсов по запросу «{q}».',c9_ok:'Сохранить',c9_lasso:'Лассо',c9_dup:'Дублировать',c9_selc:'Цвет выделения',c9_kb:'Клавиши: V чтение · P перо · H маркер · T текст · E ластик · L лассо',c9_n:'Курсов: {n}'},
 zh:{c9_subs:'科目',c9_lib:'资料库',c9_q:'搜索课程',c9_new:'新建',c9_imp:'导入 PDF',c9_note:'新建笔记',c9_board:'新建白板',c9_note_n:'{d} 的笔记',c9_board_n:'{d} 的白板',c9_all:'全部',c9_none:'无科目',c9_rec:'最近',c9_noch:'无章节',c9_grid:'网格',c9_list:'列表',c9_k_pdf:'PDF',c9_k_note:'笔记',c9_k_board:'白板',c9_pg1:'1 页',c9_pg:'{n} 页',c9_open:'打开',c9_ren:'重命名',c9_mv:'更改科目',c9_mvto:'移到“{s}”',c9_ch:'章节…',c9_chq:'本课程的章节',c9_chh:'例如：第 3 章，热力学',c9_renq:'新名称',c9_quiz:'开始测验',c9_del:'删除',c9_opts:'“{d}”的选项',c9_empty:'这里还没有课程',c9_emptyp:'导入 PDF，或新建笔记或白板。',c9_nores:'没有与“{q}”匹配的课程。',c9_ok:'确定',c9_lasso:'套索',c9_dup:'复制',c9_selc:'所选内容颜色',c9_kb:'快捷键：V 阅读 · P 笔 · H 荧光笔 · T 文字 · E 橡皮擦 · L 套索',c9_n:'{n} 门课程'},
 ja:{c9_subs:'科目',c9_lib:'ライブラリ',c9_q:'授業を検索',c9_new:'新規',c9_imp:'PDF を読み込む',c9_note:'新しいノート',c9_board:'新しいボード',c9_note_n:'{d} のノート',c9_board_n:'{d} のボード',c9_all:'すべて',c9_none:'科目なし',c9_rec:'最近',c9_noch:'章なし',c9_grid:'グリッド',c9_list:'リスト',c9_k_pdf:'PDF',c9_k_note:'ノート',c9_k_board:'ボード',c9_pg1:'1 ページ',c9_pg:'{n} ページ',c9_open:'開く',c9_ren:'名前を変更',c9_mv:'科目を変更',c9_mvto:'「{s}」へ',c9_ch:'章…',c9_chq:'この授業の章',c9_chh:'例：第3章、熱力学',c9_renq:'新しい名前',c9_quiz:'クイズを始める',c9_del:'削除',c9_opts:'「{d}」のオプション',c9_empty:'まだ授業がありません',c9_emptyp:'PDF を読み込むか、ノートやボードを作成しよう。',c9_nores:'「{q}」に一致する授業はありません。',c9_ok:'保存',c9_lasso:'なげなわ',c9_dup:'複製',c9_selc:'選択範囲の色',c9_kb:'ショートカット：V 閲覧 · P ペン · H マーカー · T テキスト · E 消しゴム · L なげなわ',c9_n:'授業 {n} 件'}
};
for(const k in LC9)if(L[k])Object.assign(L[k],LC9[k]);
ICN.lasso='<path d="M12 4c4.7 0 8 2.3 8 5.3s-3.6 5.4-8 5.4c-1.3 0-2.6-.2-3.7-.6"/><path d="M8.3 14.1C5.6 13.2 4 11.4 4 9.3 4 6.3 7.3 4 12 4"/><path d="M8.3 14.1c-.5 1.5-.2 3.3 1 4.4 1 .9 1.1 2.1.4 3"/>';
ICN.note='<path d="M6 3.5h9l3.5 3.5v13.5H6z"/><path d="M14.5 3.5V7H18M9 11.5h6M9 15h6M9 18.5h3.5"/>';
ICN.board='<rect x="3.5" y="4.5" width="17" height="12" rx="2"/><path d="M12 16.5V20M8.5 20h7M7.5 13l3-3.5 2.5 2 3.5-4"/>';
ICN.pdf='<path d="M6 3.5h9l3.5 3.5v13.5H6z"/><path d="M14.5 3.5V7H18"/><path d="M8.5 16.5v-4h1.3a1.2 1.2 0 0 1 0 2.4H8.5M12.5 16.5v-4h.8a2 2 0 0 1 0 4zM16.5 12.5h-1.8v4M14.7 14.4h1.5"/>';
ICN.search='<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>';

/* ---------- PDF vierge (une page A4) pour les notes et les tableaux ---------- */
const c9blank=()=>{const o=['<</Type/Catalog/Pages 2 0 R>>','<</Type/Pages/Kids[3 0 R]/Count 1>>','<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<<>>>>'];
  let s='%PDF-1.4\n';const off=[];o.forEach((x,i)=>{off.push(s.length);s+=`${i+1} 0 obj\n${x}\nendobj\n`});const xr=s.length;
  s+=`xref\n0 ${o.length+1}\n0000000000 65535 f \n`+off.map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${o.length+1}/Root 1 0 R>>\nstartxref\n${xr}\n%%EOF\n`;
  return new Blob([s],{type:'application/pdf'})};
const C9={f:store.get('c9f','all'),vw:store.get('c9vw','grid'),q:''};
const kindOf=d=>d.kind||'pdf';
const c9tpl=k=>k==='note'?'lined':'dot';
const c9new=async kind=>{const id=nid(),tpl=c9tpl(kind),sub=C9.f!=='all'&&C9.f!=='none'&&SUBJ.list.some(s=>s.id===C9.f)?C9.f:null;
  try{await IDB.put('pdf',id,c9blank());
    DOCS.d.push({id,sub,ch:'',kind,name:t(kind==='note'?'c9_note_n':'c9_board_n',{d:fmtD(new Date(),{day:'numeric',month:'short'})}),pages:1,pl:[{id:'x'+nid(),tpl}],added:Date.now(),open:0,page:1});
    dSave();await dOpen(id);if(kind==='note'){const b=$('dTools').querySelector('[data-tool="text"]');if(b)b.click()}else{const b=$('dTools').querySelector('[data-tool="pen"]');if(b)b.click()}}
  catch(e){console.error(e);toast(t('d_err'))}};

/* ---------- petite fenêtre de saisie ---------- */
const c9ask=(title,val,hint,opts)=>new Promise(res=>{let d=$('c9Dlg');
  if(!d){d=document.createElement('dialog');d.id='c9Dlg';d.className='c9dlg';d.innerHTML=`<form method="dialog"><h3 id="c9DlgT"></h3><input id="c9In" maxlength="120" autocomplete="off" list="c9Dl"><datalist id="c9Dl"></datalist><p class="lbl" id="c9DlgH"></p><div class="c9act"><button class="gh" value="no" type="submit"></button><button class="go" value="ok" type="submit"></button></div></form>`;document.body.append(d)}
  $('c9DlgT').textContent=title;$('c9DlgH').textContent=hint||'';$('c9DlgH').hidden=!hint;const i=$('c9In');i.value=val||'';i.setAttribute('aria-label',title);
  $('c9Dl').innerHTML=(opts||[]).map(o=>`<option value="${esc(o)}"></option>`).join('');
  const [no,ok]=d.querySelectorAll('.c9act button');no.textContent=t('cancel');ok.textContent=t('c9_ok');
  d.onclose=()=>{d.onclose=null;res(d.returnValue==='ok'?i.value.trim():null)};d.returnValue='';d.showModal();i.focus();i.select()});

/* ---------- bibliothèque ---------- */
{const lib=document.createElement('div');lib.id='c9Lib';lib.className='c9lib';$('dLib').append(lib);$('docs').classList.add('c9on')}
const c9docs=()=>DOCS.d.filter(d=>d&&d.id);
const c9in=(d,f)=>f==='all'?true:f==='none'?!d.sub||!SUBJ.list.some(s=>s.id===d.sub):d.sub===f;
const c9pages=d=>{const n=d.pl?d.pl.length:d.pages||1;return n===1?t('c9_pg1'):t('c9_pg',{n})};
const c9item=(d,ss)=>{const s=docStats(d.id),k=kindOf(d),sj=SUBJ.list.find(x=>x.id===d.sub);
  return`<div class="c9it" role="listitem" data-doc="${d.id}"><button type="button" class="c9th" data-op="1" aria-label="${esc(t('c9_open')+' · '+d.name)}"><img alt="" data-th="${d.id}" data-k="${k}"><span class="c9k"><svg class="i" viewBox="0 0 24 24">${ICN[k==='pdf'?'pdf':k]}</svg>${esc(t('c9_k_'+k))}</span></button>
  <div class="c9m"><button type="button" class="c9nm" data-op="1" title="${esc(d.name)}">${esc(d.name)}</button><small>${sj&&ss?`<i class="c9dot" style="background:${sj.c}"></i>${esc(sj.n)} · `:''}${d.ch?esc(d.ch)+' · ':''}${esc(c9pages(d))}${s.c+s.q?' · '+esc(t('d_items',{n:s.c+s.q})):''}</small>${s.c+s.q?`<span class="pb"><i style="width:${s.p}%"></i></span>`:''}</div>
  <button type="button" class="icb c9mn" data-mn="1" aria-haspopup="menu" aria-label="${esc(t('c9_opts',{d:d.name}))}"><svg class="i" viewBox="0 0 24 24"><circle cx="5.5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18.5" cy="12" r="1.3"/></svg></button></div>`};
const c9group=(title,list,dot,ss)=>list.length?`<div class="c9g" role="group"><h3>${dot?`<i class="c9dot" style="background:${dot}"></i>`:''}${esc(title)}<small>${list.length}</small></h3><div class="c9items ${C9.vw}" role="list">${list.map(d=>c9item(d,ss)).join('')}</div></div>`:'';
const c9render=()=>{const el=$('c9Lib');if(!el||D4.doc)return;const all=c9docs(),q=C9.q.trim().toLowerCase();
  if(C9.f!=='all'&&C9.f!=='none'&&!SUBJ.list.some(s=>s.id===C9.f))C9.f='all';
  const cnt=f=>all.filter(d=>c9in(d,f)).length,byRec=(a,b)=>(b.open||b.added||0)-(a.open||a.added||0);
  const folders=[['all',t('c9_all'),''],...SUBJ.list.map(s=>[s.id,s.n,s.c]),...(cnt('none')?[['none',t('c9_none'),'']]:[])];
  let body='';
  if(q){const hit=all.filter(d=>[d.name,d.ch,(SUBJ.list.find(s=>s.id===d.sub)||{}).n].some(x=>x&&String(x).toLowerCase().includes(q))).sort(byRec);
    body=hit.length?c9group(t('c9_n',{n:hit.length}),hit,'',1):`<p class="c9none">${esc(t('c9_nores',{q:C9.q.trim()}))}</p>`}
  else{const mine=all.filter(d=>c9in(d,C9.f));
    if(!mine.length)body=`<div class="c9empty"><svg class="i" viewBox="0 0 24 24">${ICN.book}</svg><b>${esc(t('c9_empty'))}</b><p>${esc(t('c9_emptyp'))}</p><div class="c9act"><button type="button" class="go sm" data-nw="pdf">${esc(t('c9_imp'))}</button><button type="button" class="gh sm" data-nw="note">${esc(t('c9_note'))}</button><button type="button" class="gh sm" data-nw="board">${esc(t('c9_board'))}</button></div></div>`;
    else if(C9.f==='all'){const rec=all.filter(d=>d.open).sort(byRec).slice(0,4);
      body=(all.length>4&&rec.length?c9group(t('c9_rec'),rec,'',1):'')+SUBJ.list.map(s=>c9group(s.n,all.filter(d=>d.sub===s.id).sort(byRec),s.c)).join('')+c9group(t('c9_none'),all.filter(d=>c9in(d,'none')).sort(byRec));}
    else{const chs=[...new Set(mine.map(d=>d.ch||''))].sort((a,b)=>!a?1:!b?-1:a.localeCompare(b,lang,{numeric:true}));
      body=chs.map(c=>c9group(c||t('c9_noch'),mine.filter(d=>(d.ch||'')===c).sort(byRec))).join('')}}
  el.innerHTML=`<div class="c9top"><h1>${esc(t('t_cours'))}</h1><div class="c9bar">
     <label class="c9s"><svg class="i" viewBox="0 0 24 24">${ICN.search}</svg><input type="search" id="c9Q" placeholder="${esc(t('c9_q'))}" aria-label="${esc(t('c9_q'))}" value="${esc(C9.q)}"></label>
     <div class="c9vw" role="group"><button type="button" class="icb" data-vw="grid" aria-pressed="${C9.vw==='grid'}" aria-label="${esc(t('c9_grid'))}" title="${esc(t('c9_grid'))}"><svg class="i" viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg></button><button type="button" class="icb" data-vw="list" aria-pressed="${C9.vw==='list'}" aria-label="${esc(t('c9_list'))}" title="${esc(t('c9_list'))}"><svg class="i" viewBox="0 0 24 24"><path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="5" cy="6.5" r="1.2"/><circle cx="5" cy="12" r="1.2"/><circle cx="5" cy="17.5" r="1.2"/></svg></button></div>
     <button type="button" class="go sm c9newb" id="c9New" aria-haspopup="menu"><svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>${esc(t('c9_new'))}</button></div></div>
   <div class="c9fold" role="tablist" aria-label="${esc(t('c9_subs'))}">${folders.map(([id,n,c])=>`<button type="button" role="tab" data-f="${id}" aria-selected="${C9.f===id&&!q}">${c?`<i class="c9dot" style="background:${c}"></i>`:''}<span>${esc(n)}</span><small>${cnt(id)}</small></button>`).join('')}</div>
   <div class="c9body">${body}</div>`;
  c9thumbs()};
const c9thumbs=()=>$('c9Lib').querySelectorAll('img[data-th]').forEach(async im=>{const id=im.dataset.th,d=docById(id);if(!d)return;
  try{if(kindOf(d)==='pdf'){const u=await IDB.get('thumb',id);if(u)im.src=u;return}
    const ink=await IDB.get('ink',id)||{},p=(d.pl||[])[0];const cv=document.createElement('canvas');cv.width=360;cv.height=509;drawTpl(cv,p&&p.tpl||c9tpl(kindOf(d)));
    if(p)drawItems(cv.getContext('2d'),cv.width,cv.height,ink[p.id]||[],null);im.src=cv.toDataURL('image/jpeg',.75)}catch(e){}});
new MutationObserver(()=>c9render()).observe($('dGrid'),{childList:true});
const c9menu=(a,d)=>{const s=docStats(d.id),k=kindOf(d);
  dMenu(a,[{l:t('c9_open'),fn:()=>dOpen(d.id)},{l:t('c9_ren'),fn:async()=>{const v=await c9ask(t('c9_renq'),d.name);if(v){d.name=v;dSave();c9render()}}},
    {l:t('c9_mv'),fn:()=>dMenu(a,[...SUBJ.list.map(x=>({l:t('c9_mvto',{s:x.n}),off:d.sub===x.id,fn:()=>{d.sub=x.id;dSave();c9render()}})),{sep:1},{l:t('c9_none'),off:!d.sub,fn:()=>{d.sub=null;dSave();c9render()}}])},
    {l:t('c9_ch'),fn:async()=>{const ex=[...new Set(c9docs().filter(x=>x.sub===d.sub&&x.ch).map(x=>x.ch))];const v=await c9ask(t('c9_chq'),d.ch||'',t('c9_chh'),ex);if(v!==null){d.ch=v;dSave();c9render()}}},
    ...(s.q?[{l:t('c9_quiz'),fn:()=>qStart(d.id)}]:[]),{sep:1},
    {l:t('c9_del'),danger:1,fn:()=>ask(t('d_delq')+'\n\n'+d.name,t('del')).then(ok=>{if(!ok)return;const id=d.id;DOCS.d=DOCS.d.filter(x=>x!==d);dSave();['pdf','ink','thumb'].forEach(st=>IDB.del(st,id).catch(()=>{}));QZ.q=QZ.q.filter(x=>x.doc!==id);qSave();K.c.forEach(c=>{if(c.doc===id)delete c.doc});kSave();drawDocs();c9render()})}])};
$('c9Lib').addEventListener('click',e=>{const T=e.target;
  const f=T.closest('[data-f]');if(f){C9.f=f.dataset.f;C9.q='';store.set('c9f',C9.f);c9render();const n=$('c9Lib').querySelector(`[data-f="${C9.f}"]`);n&&n.focus();return}
  const v=T.closest('[data-vw]');if(v){C9.vw=v.dataset.vw;store.set('c9vw',C9.vw);c9render();return}
  const nb=T.closest('#c9New');if(nb){if(menuOpenFor(nb))return;dMenu(nb,[{l:t('c9_imp'),fn:()=>c9imp()},{l:t('c9_note'),fn:()=>c9new('note')},{l:t('c9_board'),fn:()=>c9new('board')}]);return}
  const nw=T.closest('[data-nw]');if(nw){nw.dataset.nw==='pdf'?c9imp():c9new(nw.dataset.nw);return}
  const it=T.closest('[data-doc]');if(!it)return;const d=docById(it.dataset.doc);if(!d)return;
  if(T.closest('[data-mn]')){const a=T.closest('[data-mn]');if(menuOpenFor(a))return;c9menu(a,d);return}
  if(T.closest('[data-op]'))dOpen(d.id)});
$('c9Lib').addEventListener('contextmenu',e=>{const it=e.target.closest('[data-doc]');if(!it)return;e.preventDefault();const a=it.querySelector('[data-mn]'),d=docById(it.dataset.doc);if(a&&d)c9menu(a,d)});
$('c9Lib').addEventListener('input',e=>{if(e.target.id!=='c9Q')return;C9.q=e.target.value;const pos=e.target.selectionStart;c9render();const i=$('c9Q');i.focus();try{i.setSelectionRange(pos,pos)}catch(x){}});
$('c9Lib').addEventListener('keydown',e=>{if(e.target.id==='c9Q'&&e.key==='Escape'&&C9.q){e.preventDefault();e.stopPropagation();C9.q='';c9render();$('c9Q').focus()}});
const c9imp=()=>{D4.upSub=C9.f!=='all'&&C9.f!=='none'?C9.f:null;$('dFile').click()};

/* ---------- éditeur : lasso ---------- */
{const tb=$('dTools'),er=tb.querySelector('[data-tool="erase"]'),b=document.createElement('button');b.dataset.tool='lasso';b.dataset.i='c9_lasso';b.textContent=t('c9_lasso');(er||tb.lastChild).after(b)}
const KEYT={v:'read',p:'pen',h:'hl',t:'text',e:'erase',l:'lasso'};
const c9tips=()=>{$('dTools').querySelectorAll('[data-tool]').forEach(b=>{const k=Object.keys(KEYT).find(x=>KEYT[x]===b.dataset.tool);if(k)b.title=b.textContent.trim()+' ('+k.toUpperCase()+')'});$('dTools').setAttribute('aria-label',t('c9_kb'))};
c9tips();
const SEL={n:0,id:'',items:[],el:null,drag:0};
const selClear=()=>{if(SEL.el)SEL.el.remove();SEL.el=null;SEL.items=[];SEL.n=0;SEL.id=''};
const pip=(x,y,poly)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [xi,yi]=poly[i],[xj,yj]=poly[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
const bboxOf=(items,W,H)=>{let x0=1,y0=1,x1=0,y1=0;const ar=H/W;
  items.forEach(s=>{if(s.t){x0=Math.min(x0,s.x);y0=Math.min(y0,s.y);x1=Math.max(x1,s.x+s.w);y1=Math.max(y1,s.y+txH(s,W,H))}else{const px=s.w/2,py=s.w/2/ar;s.p.forEach(([x,y])=>{x0=Math.min(x0,x-px);y0=Math.min(y0,y-py);x1=Math.max(x1,x+px);y1=Math.max(y1,y+py)})}});
  return[Math.max(0,x0),Math.max(0,y0),Math.min(1,x1),Math.min(1,y1)]};
const xform=(s,f)=>{const o=JSON.parse(JSON.stringify(s));if(o.t){const [x,y]=f(o.x,o.y);o.x=r4(x);o.y=r4(y)}else o.p=o.p.map(([x,y])=>f(x,y).map(r4));return o};
const selDraw=()=>{const w=pageEl(SEL.n);if(!w||!SEL.items.length){selClear();return}const ik=w.querySelector('.ik'),W=ik.width||w.clientWidth,H=ik.height||w.clientHeight,[x0,y0,x1,y1]=bboxOf(SEL.items,W,H);
  let el=SEL.el;if(!el||!el.isConnected){el=document.createElement('div');el.className='c9sel';el.tabIndex=-1;
    el.innerHTML=`<div class="c9selbar" role="toolbar" aria-label="${esc(t('c9_lasso'))}">${INKC.map((c,i)=>`<button type="button" data-sc="${i}" style="--c:${c}" aria-label="${esc(t('c9_selc'))} ${esc((t('dv_ink').split(',')[i])||c)}"></button>`).join('')}<span class="dsep"></span><button type="button" class="gh sm" data-sa="dup">${esc(t('c9_dup'))}</button><button type="button" class="gh sm c9dg" data-sa="del">${esc(t('c9_del'))}</button></div><span class="c9rs" aria-hidden="true"></span>`;
    w.append(el);SEL.el=el;selWire(el)}
  el.style.left=x0*100+'%';el.style.top=y0*100+'%';el.style.width=Math.max(.01,x1-x0)*100+'%';el.style.height=Math.max(.01,y1-y0)*100+'%';el.classList.toggle('c9low',y0<.08)};
const selCommit=(rm,add)=>{const a=inkOf(SEL.n);rm.forEach(x=>arrRm(a,x));add.forEach(x=>a.push(x));hPush({k:'ink',id:SEL.id,rm,add});inkSave();redrawPage(SEL.n);SEL.items=add;selDraw()};
const selWire=el=>{
  el.addEventListener('pointerdown',e=>{if(e.target.closest('.c9selbar')||!e.isPrimary||SEL.drag)return;e.preventDefault();e.stopPropagation();const w=pageEl(SEL.n);if(!w)return;
    const r0=w.getBoundingClientRect(),px0=(e.clientX-r0.left)/r0.width,py0=(e.clientY-r0.top)/r0.height,orig=SEL.items.slice(),rs=e.target.classList.contains('c9rs'),ik=w.querySelector('.ik'),W=ik.width,H=ik.height,[bx,by,bx1]=bboxOf(orig,W,H),bw=Math.max(.01,bx1-bx);
    let cur=orig.map(s=>JSON.parse(JSON.stringify(s)));const a=inkOf(SEL.n);orig.forEach(x=>arrRm(a,x));a.push(...cur);try{el.setPointerCapture(e.pointerId)}catch(x){}
    SEL.drag=1;const mv=ev=>{if(!w.isConnected)return up();const r=w.getBoundingClientRect(),dx=(ev.clientX-r.left)/r.width-px0,dy=(ev.clientY-r.top)/r.height-py0;cur.forEach(x=>arrRm(a,x));
      if(rs){const k=clamp((bw+dx)/bw,.2,5);cur=orig.map(s=>{const o=xform(s,(x,y)=>[bx+(x-bx)*k,by+(y-by)*k]);if(o.t){o.w=r4(o.w*k);o.z=r4(o.z*k)}else o.w=+(o.w*k).toFixed(5);return o})}
      else cur=orig.map(s=>xform(s,(x,y)=>[x+dx,y+dy]));
      a.push(...cur);SEL.items=cur;drawInk(ik,SEL.n);selDraw()};
    let done=0;const up=()=>{if(done)return;done=1;SEL.drag=0;el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);el.removeEventListener('lostpointercapture',up);
      cur.forEach(x=>arrRm(a,x));a.push(...orig);SEL.items=orig;if(cur.some((c,i)=>JSON.stringify(c)!==JSON.stringify(orig[i])))selCommit(orig,cur);else{redrawPage(SEL.n);selDraw()}el.focus({preventScroll:true})};
    el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('lostpointercapture',up)});
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();const orig=SEL.items.slice();
    if(b.dataset.sc!=null){const c=INKC[+b.dataset.sc];selCommit(orig,orig.map(s=>({...JSON.parse(JSON.stringify(s)),c:s.h?s.c:c})))}
    else if(b.dataset.sa==='del'){const n=SEL.n;selCommit(orig,[]);selClear();redrawPage(n)}
    else if(b.dataset.sa==='dup'){const cp=orig.map(s=>xform(s,(x,y)=>[clamp(x+.02,0,1),clamp(y+.015,0,1)]));const a=inkOf(SEL.n);cp.forEach(x=>a.push(x));hPush({k:'ink',id:SEL.id,rm:[],add:cp});inkSave();redrawPage(SEL.n);SEL.items=cp;selDraw()}});
  el.addEventListener('keydown',e=>{const d={ArrowLeft:[-.005,0],ArrowRight:[.005,0],ArrowUp:[0,-.005],ArrowDown:[0,.005]}[e.key];
    if(d){e.preventDefault();const k=e.shiftKey?4:1,orig=SEL.items.slice();selCommit(orig,orig.map(s=>xform(s,(x,y)=>[x+d[0]*k,y+d[1]*k])))}
    else if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();const n=SEL.n;selCommit(SEL.items.slice(),[]);selClear();redrawPage(n)}
    else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();selClear()}})};
(()=>{const box=$('dPages');let poly=null,cv=null,n=0;
  const pt=e=>{const r=cv.getBoundingClientRect();return[clamp((e.clientX-r.left)/r.width,0,1),clamp((e.clientY-r.top)/r.height,0,1)]};
  const paint=()=>{drawInk(cv,n);if(!poly||poly.length<2)return;const c=cv.getContext('2d'),W=cv.width,H=cv.height;c.save();c.setLineDash([6*(W/800),5*(W/800)]);c.lineWidth=Math.max(1.5,W/500);c.strokeStyle='#2E6A45';c.fillStyle='rgba(46,106,69,.08)';c.beginPath();poly.forEach(([x,y],i)=>i?c.lineTo(x*W,y*H):c.moveTo(x*W,y*H));c.closePath();c.fill();c.stroke();c.restore()};
  box.addEventListener('pointerdown',e=>{if(D4.tool!=='lasso')return;const k=e.target;if(!k.classList||!k.classList.contains('ik')||e.button>0)return;if(D4.pen&&e.pointerType==='touch')return;
    e.preventDefault();e.stopPropagation();selClear();cv=k;n=+cv.parentNode.dataset.p;poly=[pt(e)];try{cv.setPointerCapture(e.pointerId)}catch(x){}},true);
  box.addEventListener('pointermove',e=>{if(!poly||D4.tool!=='lasso')return;e.stopPropagation();const p=pt(e),l=poly[poly.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>.004){poly.push(p);paint()}},true);
  const end=e=>{if(!poly)return;e.stopPropagation();const P=poly;poly=null;drawInk(cv,n);if(P.length<3)return;const pg=pgAt(n);if(!pg)return;
    const W=cv.width,H=cv.height,arr=inkOf(n);const items=arr.filter(s=>{if(s.t){const cx=s.x+s.w/2,cy=s.y+txH(s,W,H)/2;return pip(cx,cy,P)}const k=s.p.filter(([x,y])=>pip(x,y,P)).length;return k&&k>=s.p.length*.5});
    if(!items.length)return;SEL.n=n;SEL.id=pg.id;SEL.items=items;selDraw();SEL.el&&SEL.el.focus({preventScroll:true})};
  box.addEventListener('pointerup',end,true);box.addEventListener('pointercancel',end,true)})();
/* la sélection disparaît dès que le document change ailleurs */
['dUndo','dRedo','dBack','dZi','dZo','dAddPg'].forEach(id=>{const b=$(id);if(b)b.addEventListener('click',selClear,true)});
$('dTools').addEventListener('click',e=>{if(e.target.closest('[data-tool]'))selClear()},true);
document.addEventListener('keydown',e=>{if(view!=='docs'||!D4.doc||$('dView').hidden)return;
  if((e.metaKey||e.ctrlKey)&&'zy'.includes(e.key.toLowerCase())){selClear();return}
  const tg=e.target&&e.target.closest?e.target:document.body;if(e.metaKey||e.ctrlKey||e.altKey||tg.closest('input,textarea,select,[contenteditable="true"],.c9sel,.tbox')||document.querySelector('dialog[open]'))return;
  const tl=KEYT[e.key.toLowerCase()];if(!tl)return;const b=$('dTools').querySelector(`[data-tool="${tl}"]`);if(b){e.preventDefault();b.click()}});

/* ---------- textes selon la langue ---------- */
new MutationObserver(()=>{c9tips();if(view==='docs'&&!D4.doc)c9render()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
window.__orgShow=(f=>v=>{f&&f(v);if(v==='docs'&&!D4.doc)c9render()})(window.__orgShow);
/* sous-onglets de Cours : Bibliothèque · Matières */
const c9sub=()=>{const a=$('subnav').querySelector('[data-v="docs"] span'),b=$('subnav').querySelector('[data-v="subj"] span');if(a)a.textContent=t('c9_lib');if(b)b.textContent=t('c9_subs')};
window.__bs=(f=>()=>{f&&f();c9sub()})(window.__bs);
new MutationObserver(c9sub).observe($('subnav'),{childList:true});
