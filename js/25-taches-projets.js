/* ================= v6 lot 3 : tâches (saisie rapide en langage naturel) + projets ================= */
const LTD={
  fr:{t_cal:'Organiser',todo:'Tâches',proj:'Projets',td_ph:'Ex. : Rendre DM maths vendredi 18h #Maths !1',td_add:'Ajouter',td_v:'Aujourd’hui|À venir|Tableau',td_late:'En retard',td_today:'Aujourd’hui',td_tom:'Demain',td_yest:'Hier',td_later:'Plus tard',td_nodate:'Sans date',
    td_st:'À faire|En cours|Fait',td_e0:'Rien de prévu aujourd’hui. Ajoute une tâche au-dessus, ou appuie sur Q n’importe où.',td_e1:'Aucune tâche à venir.',td_doneN:'Terminées aujourd’hui : {n}',td_ok:'Tâche ajoutée',td_okd:'Tâche terminée',td_okr:'Tâche terminée, prochaine le {d}',
    td_edit:'Modifier la tâche',td_new:'Nouvelle tâche',td_title:'Titre',td_note:'Notes',td_due:'Échéance',td_time:'Heure',td_pr:'Priorité',td_prs:'Urgente|Haute|Moyenne|Aucune',td_subj:'Matière',td_proj:'Projet',td_rc:'Répéter',td_rcs:'Jamais|Chaque jour|Chaque semaine|Chaque mois',
    td_status:'État',td_lk:'Lien',td_lkev:'Blocs d’agenda',td_sub:'Sous-tâches',td_subp:'Ajouter une sous-tâche, puis Entrée',td_delq:'Supprimer cette tâche ?',td_none:'Aucun',td_open:'Ouvrir',td_hint:'Reconnu à la saisie : aujourd’hui, demain, un jour de la semaine, 12/01, 18h, chaque lundi, #matière ou #projet, !1 à !4.',td_check:'Terminer « {t} »',td_uncheck:'Rouvrir « {t} »',td_move:'Déplacé vers « {s} »',
    pj_new:'Nouveau projet',pj_name:'Nom du projet',pj_desc:'Description',pj_docs:'Cours liés',pj_col:'Couleur',pj_edit:'Modifier le projet',pj_delq:'Supprimer ce projet ? Ses tâches sont gardées, sans projet.',pj_empty:'Pas encore de projet. Un projet réunit une échéance, des tâches et des cours.',
    pj_left:'Dans {n} j',pj_over:'Échéance passée',pj_nodue:'Sans échéance',pj_prog:'{a} sur {b} tâches',pj_back:'Tous les projets',pj_cal:'Mettre l’échéance dans l’agenda',pj_cald:'Échéance ajoutée à l’agenda',pj_nodocs:'Aucun cours lié',pj_ph:'Ajouter une tâche à ce projet…',pj_tasks:'Tâches du projet'},
  en:{t_cal:'Organize',todo:'Tasks',proj:'Projects',td_ph:'E.g. Hand in maths homework friday 6pm #Maths !1',td_add:'Add',td_v:'Today|Upcoming|Board',td_late:'Overdue',td_today:'Today',td_tom:'Tomorrow',td_yest:'Yesterday',td_later:'Later',td_nodate:'No date',
    td_st:'To do|Doing|Done',td_e0:'Nothing planned today. Add a task above, or press Q anywhere.',td_e1:'No upcoming tasks.',td_doneN:'Done today: {n}',td_ok:'Task added',td_okd:'Task done',td_okr:'Task done, next on {d}',
    td_edit:'Edit task',td_new:'New task',td_title:'Title',td_note:'Notes',td_due:'Due date',td_time:'Time',td_pr:'Priority',td_prs:'Urgent|High|Medium|None',td_subj:'Subject',td_proj:'Project',td_rc:'Repeat',td_rcs:'Never|Every day|Every week|Every month',
    td_status:'Status',td_lk:'Link',td_lkev:'Calendar blocks',td_sub:'Subtasks',td_subp:'Add a subtask, then Enter',td_delq:'Delete this task?',td_none:'None',td_open:'Open',td_hint:'Understood as you type: today, tomorrow, a weekday, 12/01, 6pm, every monday, #subject or #project, !1 to !4.',td_check:'Complete “{t}”',td_uncheck:'Reopen “{t}”',td_move:'Moved to “{s}”',
    pj_new:'New project',pj_name:'Project name',pj_desc:'Description',pj_docs:'Linked courses',pj_col:'Color',pj_edit:'Edit project',pj_delq:'Delete this project? Its tasks are kept, without a project.',pj_empty:'No project yet. A project brings together a deadline, tasks and courses.',
    pj_left:'In {n} d',pj_over:'Deadline passed',pj_nodue:'No deadline',pj_prog:'{a} of {b} tasks',pj_back:'All projects',pj_cal:'Add the deadline to the calendar',pj_cald:'Deadline added to the calendar',pj_nodocs:'No linked course',pj_ph:'Add a task to this project…',pj_tasks:'Project tasks'},
  it:{t_cal:'Organizza',todo:'Attività',proj:'Progetti',td_ph:'Es.: Consegna compito mate venerdì 18h #Matematica !1',td_add:'Aggiungi',td_v:'Oggi|Prossime|Bacheca',td_late:'In ritardo',td_today:'Oggi',td_tom:'Domani',td_yest:'Ieri',td_later:'Più avanti',td_nodate:'Senza data',
    td_st:'Da fare|In corso|Fatto',td_e0:'Niente in programma oggi. Aggiungi un’attività qui sopra o premi Q ovunque.',td_e1:'Nessuna attività in arrivo.',td_doneN:'Completate oggi: {n}',td_ok:'Attività aggiunta',td_okd:'Attività completata',td_okr:'Completata, prossima il {d}',
    td_edit:'Modifica attività',td_new:'Nuova attività',td_title:'Titolo',td_note:'Note',td_due:'Scadenza',td_time:'Ora',td_pr:'Priorità',td_prs:'Urgente|Alta|Media|Nessuna',td_subj:'Materia',td_proj:'Progetto',td_rc:'Ripeti',td_rcs:'Mai|Ogni giorno|Ogni settimana|Ogni mese',
    td_status:'Stato',td_lk:'Collegamento',td_lkev:'Blocchi agenda',td_sub:'Sotto-attività',td_subp:'Aggiungi una sotto-attività, poi Invio',td_delq:'Eliminare questa attività?',td_none:'Nessuno',td_open:'Apri',td_hint:'Riconosciuto mentre scrivi: oggi, domani, un giorno della settimana, 12/01, 18h, ogni lunedì, #materia o #progetto, da !1 a !4.',td_check:'Completa «{t}»',td_uncheck:'Riapri «{t}»',td_move:'Spostata in «{s}»',
    pj_new:'Nuovo progetto',pj_name:'Nome del progetto',pj_desc:'Descrizione',pj_docs:'Corsi collegati',pj_col:'Colore',pj_edit:'Modifica progetto',pj_delq:'Eliminare questo progetto? Le attività restano, senza progetto.',pj_empty:'Nessun progetto. Un progetto riunisce una scadenza, attività e corsi.',
    pj_left:'Tra {n} g',pj_over:'Scadenza passata',pj_nodue:'Senza scadenza',pj_prog:'{a} di {b} attività',pj_back:'Tutti i progetti',pj_cal:'Metti la scadenza in agenda',pj_cald:'Scadenza aggiunta all’agenda',pj_nodocs:'Nessun corso collegato',pj_ph:'Aggiungi un’attività al progetto…',pj_tasks:'Attività del progetto'},
  ar:{t_cal:'التنظيم',todo:'المهام',proj:'المشاريع',td_ph:'مثال: تسليم واجب الرياضيات 12/01 18h #الرياضيات !1',td_add:'إضافة',td_v:'اليوم|القادمة|اللوحة',td_late:'متأخرة',td_today:'اليوم',td_tom:'غدًا',td_yest:'أمس',td_later:'لاحقًا',td_nodate:'بلا تاريخ',
    td_st:'للقيام|قيد التنفيذ|منجزة',td_e0:'لا شيء مخطط اليوم. أضف مهمة أعلاه أو اضغط Q من أي مكان.',td_e1:'لا مهام قادمة.',td_doneN:'أُنجزت اليوم: {n}',td_ok:'أُضيفت المهمة',td_okd:'أُنجزت المهمة',td_okr:'أُنجزت، والتالية في {d}',
    td_edit:'تعديل المهمة',td_new:'مهمة جديدة',td_title:'العنوان',td_note:'ملاحظات',td_due:'الموعد',td_time:'الوقت',td_pr:'الأولوية',td_prs:'عاجلة|عالية|متوسطة|بلا',td_subj:'المادة',td_proj:'المشروع',td_rc:'تكرار',td_rcs:'أبدًا|كل يوم|كل أسبوع|كل شهر',
    td_status:'الحالة',td_lk:'رابط',td_lkev:'مواعيد الأجندة',td_sub:'مهام فرعية',td_subp:'أضف مهمة فرعية ثم اضغط Enter',td_delq:'حذف هذه المهمة؟',td_none:'لا شيء',td_open:'فتح',td_hint:'يُفهم أثناء الكتابة: تاريخ 12/01، الساعة 18h، #مادة أو #مشروع، من !1 إلى !4.',td_check:'إنهاء «{t}»',td_uncheck:'إعادة فتح «{t}»',td_move:'نُقلت إلى «{s}»',
    pj_new:'مشروع جديد',pj_name:'اسم المشروع',pj_desc:'الوصف',pj_docs:'الدروس المرتبطة',pj_col:'اللون',pj_edit:'تعديل المشروع',pj_delq:'حذف هذا المشروع؟ تبقى مهامه بلا مشروع.',pj_empty:'لا مشاريع بعد. يجمع المشروع موعدًا نهائيًا ومهامًا ودروسًا.',
    pj_left:'بعد {n} يوم',pj_over:'انتهى الموعد',pj_nodue:'بلا موعد',pj_prog:'{a} من {b} مهام',pj_back:'كل المشاريع',pj_cal:'إضافة الموعد إلى الأجندة',pj_cald:'أُضيف الموعد إلى الأجندة',pj_nodocs:'لا دروس مرتبطة',pj_ph:'أضف مهمة إلى هذا المشروع…',pj_tasks:'مهام المشروع'},
  ru:{t_cal:'Планы',todo:'Задачи',proj:'Проекты',td_ph:'Напр.: Сдать ДЗ по математике 12/01 18h #Математика !1',td_add:'Добавить',td_v:'Сегодня|Предстоящие|Доска',td_late:'Просрочено',td_today:'Сегодня',td_tom:'Завтра',td_yest:'Вчера',td_later:'Позже',td_nodate:'Без даты',
    td_st:'Сделать|В работе|Готово',td_e0:'На сегодня ничего. Добавьте задачу выше или нажмите Q где угодно.',td_e1:'Нет предстоящих задач.',td_doneN:'Сделано сегодня: {n}',td_ok:'Задача добавлена',td_okd:'Задача выполнена',td_okr:'Выполнено, следующая {d}',
    td_edit:'Изменить задачу',td_new:'Новая задача',td_title:'Название',td_note:'Заметки',td_due:'Срок',td_time:'Время',td_pr:'Приоритет',td_prs:'Срочно|Высокий|Средний|Нет',td_subj:'Предмет',td_proj:'Проект',td_rc:'Повтор',td_rcs:'Никогда|Каждый день|Каждую неделю|Каждый месяц',
    td_status:'Статус',td_lk:'Ссылка',td_lkev:'Блоки календаря',td_sub:'Подзадачи',td_subp:'Добавьте подзадачу и нажмите Enter',td_delq:'Удалить задачу?',td_none:'Нет',td_open:'Открыть',td_hint:'Распознаётся при вводе: дата 12/01, время 18h, #предмет или #проект, от !1 до !4.',td_check:'Завершить «{t}»',td_uncheck:'Вернуть «{t}»',td_move:'Перемещено в «{s}»',
    pj_new:'Новый проект',pj_name:'Название проекта',pj_desc:'Описание',pj_docs:'Связанные курсы',pj_col:'Цвет',pj_edit:'Изменить проект',pj_delq:'Удалить проект? Его задачи останутся без проекта.',pj_empty:'Проектов пока нет. Проект объединяет срок, задачи и курсы.',
    pj_left:'Через {n} дн.',pj_over:'Срок прошёл',pj_nodue:'Без срока',pj_prog:'{a} из {b} задач',pj_back:'Все проекты',pj_cal:'Добавить срок в календарь',pj_cald:'Срок добавлен в календарь',pj_nodocs:'Нет связанных курсов',pj_ph:'Добавить задачу в проект…',pj_tasks:'Задачи проекта'},
  zh:{t_cal:'规划',todo:'任务',proj:'项目',td_ph:'例：12/01 18h 交数学作业 #数学 !1',td_add:'添加',td_v:'今天|即将到来|看板',td_late:'已逾期',td_today:'今天',td_tom:'明天',td_yest:'昨天',td_later:'以后',td_nodate:'无日期',
    td_st:'待办|进行中|完成',td_e0:'今天没有安排。在上方添加任务，或在任意位置按 Q。',td_e1:'没有即将到来的任务。',td_doneN:'今天完成：{n}',td_ok:'已添加任务',td_okd:'任务已完成',td_okr:'已完成，下次在 {d}',
    td_edit:'编辑任务',td_new:'新任务',td_title:'标题',td_note:'备注',td_due:'截止日期',td_time:'时间',td_pr:'优先级',td_prs:'紧急|高|中|无',td_subj:'科目',td_proj:'项目',td_rc:'重复',td_rcs:'从不|每天|每周|每月',
    td_status:'状态',td_lk:'链接',td_lkev:'日程',td_sub:'子任务',td_subp:'添加子任务，然后按回车',td_delq:'删除此任务？',td_none:'无',td_open:'打开',td_hint:'输入时可识别：日期 12/01、时间 18h、#科目或#项目、!1 至 !4。',td_check:'完成“{t}”',td_uncheck:'重新打开“{t}”',td_move:'已移至“{s}”',
    pj_new:'新项目',pj_name:'项目名称',pj_desc:'描述',pj_docs:'关联课程',pj_col:'颜色',pj_edit:'编辑项目',pj_delq:'删除此项目？其任务会保留，但不再属于项目。',pj_empty:'还没有项目。项目汇集截止日期、任务和课程。',
    pj_left:'还有 {n} 天',pj_over:'已过截止日期',pj_nodue:'无截止日期',pj_prog:'{b} 个任务完成 {a} 个',pj_back:'所有项目',pj_cal:'将截止日期加入日程',pj_cald:'已加入日程',pj_nodocs:'没有关联课程',pj_ph:'为此项目添加任务…',pj_tasks:'项目任务'},
  ja:{t_cal:'整理',todo:'タスク',proj:'プロジェクト',td_ph:'例：12/01 18h 数学の宿題を提出 #数学 !1',td_add:'追加',td_v:'今日|予定|ボード',td_late:'期限切れ',td_today:'今日',td_tom:'明日',td_yest:'昨日',td_later:'それ以降',td_nodate:'日付なし',
    td_st:'未着手|進行中|完了',td_e0:'今日の予定はありません。上で追加するか、どこでも Q を押してください。',td_e1:'予定のタスクはありません。',td_doneN:'今日完了：{n}',td_ok:'タスクを追加しました',td_okd:'タスク完了',td_okr:'完了、次回は {d}',
    td_edit:'タスクを編集',td_new:'新しいタスク',td_title:'タイトル',td_note:'メモ',td_due:'期限',td_time:'時刻',td_pr:'優先度',td_prs:'緊急|高|中|なし',td_subj:'科目',td_proj:'プロジェクト',td_rc:'繰り返し',td_rcs:'しない|毎日|毎週|毎月',
    td_status:'状態',td_lk:'リンク',td_lkev:'予定',td_sub:'サブタスク',td_subp:'サブタスクを入力して Enter',td_delq:'このタスクを削除しますか？',td_none:'なし',td_open:'開く',td_hint:'入力中に認識：日付 12/01、時刻 18h、#科目 または #プロジェクト、!1〜!4。',td_check:'「{t}」を完了',td_uncheck:'「{t}」を再開',td_move:'「{s}」に移動しました',
    pj_new:'新しいプロジェクト',pj_name:'プロジェクト名',pj_desc:'説明',pj_docs:'関連する授業',pj_col:'色',pj_edit:'プロジェクトを編集',pj_delq:'このプロジェクトを削除しますか？タスクはプロジェクトなしで残ります。',pj_empty:'まだプロジェクトがありません。期限・タスク・授業をまとめられます。',
    pj_left:'あと {n} 日',pj_over:'期限切れ',pj_nodue:'期限なし',pj_prog:'{b} 件中 {a} 件',pj_back:'すべてのプロジェクト',pj_cal:'期限を予定に追加',pj_cald:'予定に追加しました',pj_nodocs:'関連する授業はありません',pj_ph:'このプロジェクトにタスクを追加…',pj_tasks:'プロジェクトのタスク'}
};
for(const k in LTD)if(L[k])Object.assign(L[k],LTD[k]);
ICN.todo='<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16.5 9"/>';
ICN.proj='<path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h4l1.5 2H19a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M8 13h8"/>';

/* ---------- données ---------- */
const TD=Object.assign({t:[],p:[]},store.get('todo',{}));
const TDS={v:store.get('tdv','today'),pj:null};
const tdSave=()=>{store.set('todo',TD);buildNav();if(typeof buildSub==='function')buildSub()};
const today=()=>ymd(new Date());
const addDays=(ds,n)=>{const d=new Date(ds+'T12:00');d.setDate(d.getDate()+n);return ymd(d)};
const dayDiff=ds=>Math.round((new Date(ds+'T12:00')-new Date(today()+'T12:00'))/864e5);
const prOf=k=>t('td_prs').split('|')[k-1]||'';
const subjOf=id=>(SUBJ.list||[]).find(s=>s.id===id);
const projOf=id=>TD.p.find(p=>p.id===id);
const taskOf=id=>TD.t.find(x=>x.id===id);
const openN=()=>TD.t.filter(x=>x.st!=='done'&&x.d&&x.d<=today()).length;
window.__todoN=()=>{const n=openN();return n?String(n):''};

/* ---------- saisie rapide : comprendre la phrase ---------- */
const fold=s=>s.split('').map(c=>c.normalize('NFD')[0].toLowerCase()).join('');
const WDN=[['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],['sunday','monday','tuesday','wednesday','thursday','friday','saturday'],['domenica','lunedi','martedi','mercoledi','giovedi','venerdi','sabato']];
const MON=[['janvier','fevrier','mars','avril','mai','juin','juillet','aout','septembre','octobre','novembre','decembre'],['january','february','march','april','may','june','july','august','september','october','november','december'],['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre']];
const wdIdx=w=>{for(const l of WDN){const i=l.findIndex(x=>w===x||w===x+'s');if(i>=0)return i}return -1};
const nextWd=i=>{const d=new Date();d.setDate(d.getDate()+((i-d.getDay()+7)%7));return ymd(d)};
const parseTask=str=>{const r={t:str,d:'',tm:'',pr:4,sj:'',p:'',rc:'',hits:[]};let low=fold(str);const orig=str.split('');
  const cut=(m,i0)=>{const a=m.index+i0,b=m.index+m[0].length;for(let i=a;i<b;i++){orig[i]=' '}low=low.slice(0,a)+' '.repeat(b-a)+low.slice(b)};
  const W=WDN.flat().join('|'),B='(?:^|\\s)',E='(?=\\s|$|[,.;])';let m;
  // répétition
  if((m=new RegExp(B+'(?:chaque|tous les|toutes les|every|ogni|tutti i)\\s+('+W+'|jours?|semaines?|mois|days?|weeks?|months?|giorno|giorni|settimana|settimane|mese|mesi)'+E).exec(low))){const w=m[1],i=wdIdx(w);
    if(i>=0){r.rc='w';r.d=nextWd(i)}else if(/^(jour|day|giorn)/.test(w)){r.rc='d';r.d=r.d||today()}else if(/^(sem|week|sett)/.test(w)){r.rc='w';r.d=r.d||today()}else{r.rc='m';r.d=r.d||today()}cut(m,m[0].search(/\S/))}
  // jours relatifs
  const REL=[[/(?:^|\s)(apres[- ]demain|day after tomorrow|dopodomani)(?=\s|$|[,.;])/,2],[/(?:^|\s)(aujourd'?hui|auj|today|oggi|ce soir|tonight|stasera)(?=\s|$|[,.;])/,0],[/(?:^|\s)(demain|tomorrow|tmr|domani)(?=\s|$|[,.;])/,1]];
  for(const[re,n]of REL)if(!r.d&&(m=re.exec(low))){r.d=addDays(today(),n);cut(m,m[0].search(/\S/))}
  if(!r.d&&(m=/(?:^|\s)(?:dans|in|tra|fra)\s+(\d{1,3})\s*(?:j|jours?|days?|d|giorni)(?=\s|$|[,.;])/.exec(low))){r.d=addDays(today(),+m[1]);cut(m,m[0].search(/\S/))}
  if(!r.d&&(m=/(?:^|\s)(semaine prochaine|next week|settimana prossima)(?=\s|$|[,.;])/.exec(low))){const d=new Date();d.setDate(d.getDate()+((8-d.getDay())%7||7));r.d=ymd(d);cut(m,m[0].search(/\S/))}
  if(!r.d&&(m=new RegExp(B+'(?:(?:le|on|ce|this|questo)\\s+)?('+W+')'+E).exec(low))){r.d=nextWd(wdIdx(m[1]));cut(m,m[0].search(/\S/))}
  // dates : 12/01, 12/01/2027, 12 mars, le 12
  if(!r.d&&(m=/(?:^|\s)(?:le\s+)?(\d{1,2})[\/.](\d{1,2})(?:[\/.](\d{2,4}))?(?=\s|$|[,;])/.exec(low))){const now=new Date();let y=m[3]?+m[3]:now.getFullYear();if(y<100)y+=2000;
    const d=new Date(y,+m[2]-1,+m[1],12);if(d.getMonth()===+m[2]-1){if(!m[3]&&ymd(d)<today())d.setFullYear(y+1);r.d=ymd(d);cut(m,m[0].search(/\S/))}}
  if(!r.d&&(m=new RegExp(B+'(?:le\\s+)?(\\d{1,2})\\s+('+MON.flat().join('|')+')'+E).exec(low))){const mi=MON.map(l=>l.indexOf(m[2])).find(i=>i>=0),now=new Date(),d=new Date(now.getFullYear(),mi,+m[1],12);if(ymd(d)<today())d.setFullYear(d.getFullYear()+1);r.d=ymd(d);cut(m,m[0].search(/\S/))}
  if(!r.d&&(m=/(?:^|\s)le\s+(\d{1,2})(?=\s|$|[,.;])/.exec(low))){const now=new Date(),d=new Date(now.getFullYear(),now.getMonth(),+m[1],12);if(ymd(d)<today())d.setMonth(d.getMonth()+1);r.d=ymd(d);cut(m,m[0].search(/\S/))}
  // heure : 18h, 18h30, 18:30, 6pm
  if((m=/(?:^|\s)(?:(?:a|at|alle|vers)\s+)?(\d{1,2})(?:h(\d{2})?|:(\d{2}))(?=\s|$|[,.;])/.exec(low))&&+m[1]<24){r.tm=pad(+m[1])+':'+(m[2]||m[3]||'00');cut(m,m[0].search(/\S/))}
  else if((m=/(?:^|\s)(?:at\s+)?(\d{1,2})(?::(\d{2}))?\s?(am|pm)(?=\s|$|[,.;])/.exec(low))){let h=+m[1]%12;if(m[3]==='pm')h+=12;r.tm=pad(h)+':'+(m[2]||'00');cut(m,m[0].search(/\S/))}
  if(r.tm&&!r.d)r.d=today();
  // priorité
  if((m=/(?:^|\s)(?:!|p)([1-4])(?=\s|$|[,.;])/.exec(low))){r.pr=+m[1];cut(m,m[0].search(/\S/))}
  // #matière ou #projet
  const tagRe=/(?:^|\s)#([^\s#]+)/g;let tg;const tags=[];while((tg=tagRe.exec(low)))tags.push({index:tg.index,0:tg[0],1:tg[1],length:2});
  for(const g of tags){const w=g[1].replace(/[_-]/g,' ');const s=(SUBJ.list||[]).find(x=>fold(x.n).replace(/[_-]/g,' ').startsWith(w));const p=!s&&TD.p.find(x=>fold(x.n).startsWith(w));
    if(s&&!r.sj){r.sj=s.id;cut({index:g.index,0:g[0]},g[0].search(/\S/))}else if(p&&!r.p){r.p=p.id;cut({index:g.index,0:g[0]},g[0].search(/\S/))}}
  r.t=orig.join('').replace(/\s+/g,' ').trim();return r};
const dLbl=ds=>{if(!ds)return t('td_nodate');const n=dayDiff(ds);if(n===0)return t('td_today');if(n===1)return t('td_tom');if(n===-1)return t('td_yest');
  const d=new Date(ds+'T12:00');return n>1&&n<7?fmtD(d,{weekday:'long'}):fmtD(d,{weekday:'short',day:'numeric',month:'short'})};
const RCN=()=>t('td_rcs').split('|');
const chips=r=>[r.d?`<span class="tkchip">${esc(dLbl(r.d))}${r.tm?' · '+r.tm:''}</span>`:'',r.rc?`<span class="tkchip">⟳ ${esc(RCN()[{d:1,w:2,m:3}[r.rc]])}</span>`:'',
  r.pr<4?`<span class="tkchip pr${r.pr}">${esc(prOf(r.pr))}</span>`:'',r.sj&&subjOf(r.sj)?`<span class="tkchip"><i style="background:${subjOf(r.sj).c}"></i>${esc(subjOf(r.sj).n)}</span>`:'',
  r.p&&projOf(r.p)?`<span class="tkchip">▦ ${esc(projOf(r.p).n)}</span>`:''].join('');
const addTask=(str,extra={})=>{const r=parseTask(str);if(!r.t)return null;const x={id:nid(),t:r.t,d:r.d,tm:r.tm,pr:r.pr,sj:r.sj||extra.sj||'',p:r.p||extra.p||'',rc:r.rc,st:'todo',sub:[],n:'',lk:'',cr:Date.now()};TD.t.push(x);tdSave();return x};

/* ---------- ligne de tâche ---------- */
const tkRow=x=>{const s=subjOf(x.sj),p=projOf(x.p),late=x.d&&x.st!=='done'&&x.d<today(),sd=(x.sub||[]).filter(c=>c.d).length;
  const meta=[x.d?`<span class="${late?'late':''}">${esc(dLbl(x.d))}${x.tm?' · '+x.tm:''}</span>`:'',x.rc?'<span aria-hidden="true">⟳</span>':'',s?`<span><i class="dot" style="background:${s.c}"></i>${esc(s.n)}</span>`:'',
    p&&TDS.pj!==p.id?`<span>▦ ${esc(p.n)}</span>`:'',x.sub&&x.sub.length?`<span>${sd}/${x.sub.length}</span>`:'',x.lk?'<span aria-hidden="true">↗</span>':'',x.st==='doing'?`<span class="doing">${esc(t('td_st').split('|')[1])}</span>`:''].filter(Boolean).join('');
  return`<li class="tk pr${x.pr||4}${x.st==='done'?' done':''}" data-tk="${x.id}" draggable="true"><button type="button" class="tkc" role="checkbox" aria-checked="${x.st==='done'}" aria-label="${esc(t(x.st==='done'?'td_uncheck':'td_check',{t:x.t}))}"><svg viewBox="0 0 24 24"><path d="M7 12.5l3.2 3.2L17 9"/></svg></button><button type="button" class="tkb" data-op="${x.id}"><span class="tkt">${esc(x.t)}</span>${meta?`<span class="tkm">${meta}</span>`:''}</button></li>`};
const tkList=(arr,h,cls='')=>arr.length?`${h?`<h3 class="tkh ${cls}">${h}<em>${arr.length}</em></h3>`:''}<ul class="tkl">${arr.map(tkRow).join('')}</ul>`:'';
const bySort=(a,b)=>(a.d||'9999')<(b.d||'9999')?-1:(a.d||'9999')>(b.d||'9999')?1:(a.tm||'99')<(b.tm||'99')?-1:(a.tm||'99')>(b.tm||'99')?1:(a.pr||4)-(b.pr||4)||a.cr-b.cr;

const qaBox=(id,ph)=>`<form class="tkqa" data-qa="${id}"><input id="${id}" autocomplete="off" enterkeyhint="done" placeholder="${esc(ph)}" aria-describedby="${id}H"><button class="go sm">${esc(t('td_add'))}</button><div class="tkprev" aria-live="polite"></div><p class="lbl" id="${id}H">${esc(t('td_hint'))}</p></form>`;
const drawTodo=()=>{const el=$('todo'),v=TDS.v,T=today(),open=TD.t.filter(x=>x.st!=='done');let body='';
  if(v==='today'){const late=open.filter(x=>x.d&&x.d<T).sort(bySort),now=open.filter(x=>x.d===T).sort(bySort),dn=TD.t.filter(x=>x.st==='done'&&x.dn&&ymd(new Date(x.dn))===T);
    body=tkList(late,esc(t('td_late')),'late')+tkList(now,esc(t('td_today')))+(!late.length&&!now.length?`<p class="tkempty">${esc(t('td_e0'))}</p>`:'')+(dn.length?`<details class="tkdone"><summary>${esc(t('td_doneN',{n:dn.length}))}</summary><ul class="tkl">${dn.map(tkRow).join('')}</ul></details>`:'')}
  else if(v==='up'){const g={};open.forEach(x=>{const k=!x.d?'~':x.d<T?T:dayDiff(x.d)>14?'}':x.d;(g[k]=g[k]||[]).push(x)});
    body=Object.keys(g).sort().map(k=>tkList(g[k].sort(bySort),esc(k==='~'?t('td_nodate'):k==='}'?t('td_later'):dLbl(k)+(dayDiff(k)>1&&dayDiff(k)<7?' · '+fmtD(new Date(k+'T12:00'),{day:'numeric',month:'short'}):'')))).join('')||`<p class="tkempty">${esc(t('td_e1'))}</p>`}
  else{const st=t('td_st').split('|');body=`<div class="tkboard">${['todo','doing','done'].map((k,i)=>{const arr=TD.t.filter(x=>(x.st||'todo')===k).sort(k==='done'?(a,b)=>(b.dn||0)-(a.dn||0):bySort).slice(0,k==='done'?30:999);
      return`<div class="tkcol" data-col="${k}"><h3 class="tkh">${esc(st[i])}<em>${arr.length}</em></h3><ul class="tkl">${arr.map(tkRow).join('')}</ul></div>`}).join('')}</div>`}
  const vs=t('td_v').split('|');
  el.innerHTML=`<div class="hd1"><h1>${esc(t('todo'))}</h1></div>${qaBox('tdQ',t('td_ph'))}
    <div class="seg tkseg" role="tablist">${['today','up','board'].map((k,i)=>`<button role="tab" data-tv="${k}" aria-selected="${v===k}" class="${v===k?'on':''}">${esc(vs[i])}</button>`).join('')}</div><div class="tkbody">${body}</div>`};

/* ---------- projets ---------- */
const pjStats=p=>{const ts=TD.t.filter(x=>x.p===p.id);return{a:ts.filter(x=>x.st==='done').length,b:ts.length,ts}};
const pjDue=p=>{if(!p.due)return t('pj_nodue');const n=dayDiff(p.due);return n<0?t('pj_over'):n===0?t('td_today'):t('pj_left',{n})};
const drawProj=()=>{const el=$('proj');const p=TDS.pj&&projOf(TDS.pj);
  if(!p){TDS.pj=null;const ps=TD.p.slice().sort((a,b)=>(a.due||'9999')<(b.due||'9999')?-1:1);
    el.innerHTML=`<div class="hd1"><h1>${esc(t('proj'))}</h1><button class="go sm" id="pjNew">${esc(t('pj_new'))}</button></div>`+(ps.length?`<div class="pjgrid">${ps.map(p=>{const s=pjStats(p),pc=s.b?Math.round(s.a/s.b*100):0,late=p.due&&dayDiff(p.due)<0&&s.a<s.b;
      return`<button type="button" class="pjcard" data-pj="${p.id}" style="--c:${ECOL[p.c||0]}"><b>${esc(p.n)}</b><span class="${late?'late':''}">${esc(pjDue(p))}${p.due?' · '+esc(fmtD(new Date(p.due+'T12:00'),{day:'numeric',month:'short'})):''}</span><i class="pjbar" role="progressbar" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(t('pj_prog',{a:s.a,b:s.b}))}"><i style="width:${pc}%"></i></i><small>${esc(t('pj_prog',{a:s.a,b:s.b}))}${(p.docs||[]).length?' · '+(p.docs||[]).length+' '+esc(t('docs')).toLowerCase():''}</small></button>`}).join('')}</div>`:`<p class="tkempty">${esc(t('pj_empty'))}</p>`);return}
  const s=pjStats(p),pc=s.b?Math.round(s.a/s.b*100):0,docs=(p.docs||[]).map(docById).filter(Boolean);
  const open=s.ts.filter(x=>x.st!=='done').sort(bySort),done=s.ts.filter(x=>x.st==='done');
  el.innerHTML=`<button type="button" class="lnk pjback" id="pjBack">‹ ${esc(t('pj_back'))}</button>
   <div class="hd1 pjhd" style="--c:${ECOL[p.c||0]}"><h1>${esc(p.n)}</h1><button class="gh sm" id="pjEdit">${esc(t('pj_edit'))}</button></div>
   <div class="card pjsum"><div class="pjrow"><span>${esc(pjDue(p))}${p.due?' · '+esc(fmtD(new Date(p.due+'T12:00'),{weekday:'long',day:'numeric',month:'long'})):''}</span>${p.due?`<button class="gh sm" id="pjCal">${esc(t('pj_cal'))}</button>`:''}</div>
   <i class="pjbar" role="progressbar" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(t('pj_prog',{a:s.a,b:s.b}))}"><i style="width:${pc}%;background:${ECOL[p.c||0]}"></i></i><small class="lbl">${esc(t('pj_prog',{a:s.a,b:s.b}))}</small>
   ${p.desc?`<p class="pjdesc">${esc(p.desc)}</p>`:''}
   <div class="pjdocs">${docs.length?docs.map(d=>`<button type="button" class="gh sm" data-doc="${d.id}">${esc(d.name)}</button>`).join(''):`<span class="lbl">${esc(t('pj_nodocs'))}</span>`}</div></div>
   <h2 class="tkh2">${esc(t('pj_tasks'))}</h2>${qaBox('pjQ',t('pj_ph'))}<div class="tkbody">${tkList(open,'')}${done.length?`<details class="tkdone"><summary>${esc(t('td_st').split('|')[2])} · ${done.length}</summary><ul class="tkl">${done.map(tkRow).join('')}</ul></details>`:''}</div>`};

/* ---------- fenêtres : tâche et projet ---------- */
document.body.insertAdjacentHTML('beforeend',`<dialog id="tkDlg" class="iosd evd tkd"><form method="dialog" id="tkF"></form></dialog><dialog id="pjDlg" class="iosd evd tkd"><form method="dialog" id="pjF"></form></dialog>`);
const TKE={x:null,sub:[],pr:4};
const optSel=(arr,val)=>arr.map(([v,n])=>`<option value="${esc(v)}"${v===val?' selected':''}>${esc(n)}</option>`).join('');
const tkOpen=(id,preset={})=>{const x=id?taskOf(id):null;TKE.x=x;TKE.sub=x?(x.sub||[]).map(c=>({...c})):[];TKE.pr=x?x.pr||4:preset.pr||4;const v=x||{t:'',n:'',d:preset.d||'',tm:'',sj:preset.sj||'',p:preset.p||'',rc:'',st:'todo',lk:''};
  const st=t('td_st').split('|'),rcs=RCN();
  const evs=calOcc(new Date(Date.now()-864e5),new Date(Date.now()+30*864e5)).slice(0,40);
  $('tkF').innerHTML=`<h3>${esc(t(x?'td_edit':'td_new'))}</h3>
   <label><span>${esc(t('td_title'))}</span><input id="tkT" maxlength="160" required value="${esc(v.t)}"></label>
   <div class="row2"><label><span>${esc(t('td_due'))}</span><input type="date" id="tkD" value="${esc(v.d||'')}"></label><label><span>${esc(t('td_time'))}</span><input type="time" id="tkTm" value="${esc(v.tm||'')}"></label></div>
   <div class="evf"><span class="evlb" id="tkPrL">${esc(t('td_pr'))}</span><div class="evty tkpr" id="tkPr" role="radiogroup" aria-labelledby="tkPrL">${[1,2,3,4].map(k=>`<button type="button" role="radio" class="pr${k}" data-pr="${k}" aria-checked="${TKE.pr===k}">${esc(prOf(k))}</button>`).join('')}</div></div>
   <div class="row2"><label><span>${esc(t('td_subj'))}</span><select id="tkS">${optSel([['',t('td_none')],...(SUBJ.list||[]).map(s=>[s.id,s.n])],v.sj)}</select></label><label><span>${esc(t('td_proj'))}</span><select id="tkP">${optSel([['',t('td_none')],...TD.p.map(p=>[p.id,p.n])],v.p)}</select></label></div>
   <div class="row2"><label><span>${esc(t('td_rc'))}</span><select id="tkR">${optSel([['',rcs[0]],['d',rcs[1]],['w',rcs[2]],['m',rcs[3]]],v.rc)}</select></label><label><span>${esc(t('td_status'))}</span><select id="tkSt">${optSel([['todo',st[0]],['doing',st[1]],['done',st[2]]],v.st)}</select></label></div>
   <div class="evlk"><label><span>${esc(t('td_lk'))}</span><select id="tkL"><option value="">${esc(t('td_none'))}</option>${(DOCS.d||[]).length?`<optgroup label="${esc(t('ag_docs'))}">${optSel(DOCS.d.map(d=>['d:'+d.id,d.name]),v.lk)}</optgroup>`:''}${evs.length?`<optgroup label="${esc(t('td_lkev'))}">${optSel(evs.map(o=>['e:'+o.ev.id+'@'+ymd(o.s),fmtD(o.s,{weekday:'short',day:'numeric',month:'short'})+' '+hm(o.s)+' · '+o.ev.t]),v.lk)}</optgroup>`:''}</select></label><button type="button" class="gh" id="tkGo"${v.lk?'':' hidden'}>${esc(t('td_open'))}</button></div>
   <label><span>${esc(t('td_note'))}</span><textarea id="tkN" rows="3" maxlength="2000">${esc(v.n||'')}</textarea></label>
   <div class="evf"><span class="evlb">${esc(t('td_sub'))}</span><ul class="evcl" id="tkSub"></ul><input id="tkSubIn" maxlength="120" enterkeyhint="done" placeholder="${esc(t('td_subp'))}"></div>
   <div class="row2"><button type="button" class="gh danger" id="tkDel"${x?'':' hidden'}>${esc(t('del'))}</button><button type="button" class="gh" id="tkNo">${esc(t('cancel'))}</button><button class="go">${esc(t('c_save'))}</button></div>`;
  tkSubDraw();$('tkDlg').showModal();if(!x)$('tkT').focus()};
const tkSubDraw=()=>{$('tkSub').innerHTML=TKE.sub.map((c,i)=>`<li><label><input type="checkbox" data-sn="${i}"${c.d?' checked':''}><span>${esc(c.t)}</span></label><button type="button" class="icb" data-sx="${i}" aria-label="${esc(t('ag_clx'))}"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></li>`).join('')};
$('tkF').addEventListener('click',e=>{const pr=e.target.closest('#tkPr [data-pr]');if(pr){TKE.pr=+pr.dataset.pr;$('tkPr').querySelectorAll('[data-pr]').forEach(b=>b.setAttribute('aria-checked',b===pr))}
  const sx=e.target.closest('#tkSub button[data-sx]');if(sx){TKE.sub.splice(+sx.dataset.sx,1);tkSubDraw()}
  if(e.target.closest('#tkNo'))$('tkDlg').close();
  if(e.target.closest('#tkGo'))tkFollow($('tkL').value);
  if(e.target.closest('#tkDel')){const x=TKE.x;$('tkDlg').close();ask(t('td_delq')+'\n\n'+x.t,t('del')).then(ok=>{if(!ok)return;TD.t=TD.t.filter(y=>y!==x);tdSave();orgDraw()})}});
$('tkF').addEventListener('change',e=>{const c=e.target.closest('#tkSub input[data-sn]');if(c)TKE.sub[+c.dataset.sn].d=c.checked;if(e.target.id==='tkL')$('tkGo').hidden=!e.target.value});
$('tkF').addEventListener('keydown',e=>{if(e.target.id==='tkSubIn'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();const v=e.target.value.trim();if(v){TKE.sub.push({t:v,d:false});e.target.value='';tkSubDraw()}}});
$('tkF').onsubmit=e=>{e.preventDefault();const p=$('tkSubIn').value.trim();if(p)TKE.sub.push({t:p,d:false});
  const o={t:$('tkT').value.trim()||'—',d:$('tkD').value,tm:$('tkTm').value,pr:TKE.pr,sj:$('tkS').value,p:$('tkP').value,rc:$('tkR').value,st:$('tkSt').value,lk:$('tkL').value,n:$('tkN').value.trim(),sub:TKE.sub};
  if(o.rc&&!o.d)o.d=today();
  let x=TKE.x;if(x){const was=x.st;Object.assign(x,o);if(o.st==='done'&&was!=='done')x.dn=Date.now();if(o.st!=='done')delete x.dn}else{x={id:nid(),cr:Date.now(),...o};if(o.st==='done')x.dn=Date.now();TD.t.push(x);toast(t('td_ok'))}
  tdSave();$('tkDlg').close();orgDraw()};
const tkFollow=v=>{if(!v)return;$('tkDlg').close();if(v.startsWith('d:')){show('docs');if(docById(v.slice(2)))dOpen(v.slice(2))}
  else if(v.startsWith('e:')){const ds=v.split('@')[1];show('cal');if(ds){CALS.w=Math.round((weekStart(new Date(ds+'T12:00'))-weekStart(new Date()))/(7*864e5));drawCal()}}};

const PJE={c:0};
const pjOpen=id=>{const p=id?projOf(id):null;PJE.p=p;PJE.c=p?p.c||0:Math.floor(Math.random()*ECOL.length);const sel=new Set(p?p.docs||[]:[]);
  $('pjF').innerHTML=`<h3>${esc(t(p?'pj_edit':'pj_new'))}</h3>
   <label><span>${esc(t('pj_name'))}</span><input id="pjN" maxlength="80" required value="${esc(p?p.n:'')}"></label>
   <label><span>${esc(t('td_due'))}</span><input type="date" id="pjD" value="${esc(p?p.due||'':'')}"></label>
   <label><span>${esc(t('pj_desc'))}</span><textarea id="pjS" rows="3" maxlength="2000">${esc(p?p.desc||'':'')}</textarea></label>
   <div class="evf"><span class="evlb">${esc(t('pj_col'))}</span><div class="evk" id="pjK">${ECOL.map((c,k)=>`<button type="button" data-pk="${k}" style="--c:${c}" class="${PJE.c===k?'on':''}" aria-label="${k+1}" aria-pressed="${PJE.c===k}"></button>`).join('')}</div></div>
   <div class="evf"><span class="evlb">${esc(t('pj_docs'))}</span>${(DOCS.d||[]).length?`<ul class="evcl pjdl">${DOCS.d.map(d=>`<li><label><input type="checkbox" value="${d.id}"${sel.has(d.id)?' checked':''}><span>${esc(d.name)}</span></label></li>`).join('')}</ul>`:`<span class="lbl">${esc(t('pj_nodocs'))}</span>`}</div>
   <div class="row2"><button type="button" class="gh danger" id="pjDel"${p?'':' hidden'}>${esc(t('del'))}</button><button type="button" class="gh" id="pjNo">${esc(t('cancel'))}</button><button class="go">${esc(t('c_save'))}</button></div>`;
  $('pjDlg').showModal();if(!p)$('pjN').focus()};
$('pjF').addEventListener('click',e=>{const k=e.target.closest('#pjK [data-pk]');if(k){PJE.c=+k.dataset.pk;$('pjK').querySelectorAll('button').forEach(b=>{b.classList.toggle('on',b===k);b.setAttribute('aria-pressed',b===k)})}
  if(e.target.closest('#pjNo'))$('pjDlg').close();
  if(e.target.closest('#pjDel')){const p=PJE.p;$('pjDlg').close();ask(t('pj_delq')+'\n\n'+p.n,t('del')).then(ok=>{if(!ok)return;TD.p=TD.p.filter(y=>y!==p);TD.t.forEach(x=>{if(x.p===p.id)x.p=''});TDS.pj=null;tdSave();orgDraw()})}});
$('pjF').onsubmit=e=>{e.preventDefault();const o={n:$('pjN').value.trim()||'—',due:$('pjD').value,desc:$('pjS').value.trim(),c:PJE.c,docs:[...$('pjF').querySelectorAll('.pjdl input:checked')].map(i=>i.value)};
  if(PJE.p)Object.assign(PJE.p,o);else{const p={id:nid(),cr:Date.now(),...o};TD.p.push(p);TDS.pj=p.id}tdSave();$('pjDlg').close();orgDraw()};

/* ---------- actions ---------- */
const tkToggle=x=>{if(x.st==='done'){x.st='todo';delete x.dn}else if(x.rc){const step={d:1,w:7}[x.rc];let d=x.d||today();
    if(x.rc==='m'){const q=new Date(d+'T12:00');q.setMonth(q.getMonth()+1);d=ymd(q)}else{d=addDays(d,step);while(d<today())d=addDays(d,step)}
    x.d=d;x.sub=(x.sub||[]).map(c=>({...c,d:false}));toast(t('td_okr',{d:dLbl(d)}))}else{x.st='done';x.dn=Date.now();toast(t('td_okd'))}tdSave()};
const orgDraw=()=>{if(view==='todo')drawTodo();if(view==='proj')drawProj()};
window.__orgShow=v=>{if(v==='todo')drawTodo();if(v==='proj')drawProj()};
const onOrgClick=e=>{const c=e.target.closest('.tkc');if(c){const li=c.closest('[data-tk]'),x=taskOf(li.dataset.tk);if(!x)return;li.classList.add('pop');setTimeout(()=>{tkToggle(x);orgDraw()},x.st==='done'?0:260);return}
  const op=e.target.closest('.tkb[data-op]');if(op){tkOpen(op.dataset.op);return}
  const tv=e.target.closest('[data-tv]');if(tv){TDS.v=tv.dataset.tv;store.set('tdv',TDS.v);drawTodo();$('todo').querySelector(`[data-tv="${TDS.v}"]`).focus();return}
  if(e.target.closest('#pjNew')){pjOpen(null);return}
  const pc=e.target.closest('.pjcard[data-pj]');if(pc){TDS.pj=pc.dataset.pj;drawProj();scrollTo({top:0});return}
  if(e.target.closest('#pjBack')){TDS.pj=null;drawProj();return}
  if(e.target.closest('#pjEdit')){pjOpen(TDS.pj);return}
  const dc=e.target.closest('.pjdocs [data-doc]');if(dc){show('docs');dOpen(dc.dataset.doc);return}
  if(e.target.closest('#pjCal')){const p=projOf(TDS.pj);if(!p||!p.due)return;CAL.ev.push({id:nid(),iv:1,ex:[],t:p.n,l:'',s:p.due+'T08:00',e:p.due+'T09:00',r:'',k:p.c||0,ty:'proj',lk:'',n:p.desc||'',cl:[]});cSave();toast(t('pj_cald'))}};
const onOrgSubmit=e=>{const f=e.target.closest('form[data-qa]');if(!f)return;e.preventDefault();const inp=f.querySelector('input'),x=addTask(inp.value,f.dataset.qa==='pjQ'?{p:TDS.pj}:{});if(!x)return;
  inp.value='';toast(t('td_ok'));orgDraw();const n=$(f.dataset.qa);if(n)n.focus()};
const onOrgInput=e=>{const f=e.target.closest('form[data-qa]');if(!f)return;const r=parseTask(e.target.value);f.querySelector('.tkprev').innerHTML=e.target.value.trim()?chips(r):''};
['todo','proj'].forEach(id=>{$(id).addEventListener('click',onOrgClick);$(id).addEventListener('submit',onOrgSubmit);$(id).addEventListener('input',onOrgInput)});
/* tableau : glisser une tâche d'une colonne à l'autre */
let tkDrag=null;
$('todo').addEventListener('dragstart',e=>{const li=e.target.closest('[data-tk]');if(!li||TDS.v!=='board')return;tkDrag=li.dataset.tk;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',tkDrag);li.classList.add('drag')});
$('todo').addEventListener('dragend',()=>{tkDrag=null;document.querySelectorAll('.tkcol.over,.tk.drag').forEach(n=>n.classList.remove('over','drag'))});
$('todo').addEventListener('dragover',e=>{const c=e.target.closest('.tkcol');if(!c||!tkDrag)return;e.preventDefault();document.querySelectorAll('.tkcol.over').forEach(n=>n!==c&&n.classList.remove('over'));c.classList.add('over')});
$('todo').addEventListener('drop',e=>{const c=e.target.closest('.tkcol');if(!c||!tkDrag)return;e.preventDefault();const x=taskOf(tkDrag);if(!x)return;const k=c.dataset.col;
  if(x.st!==k){if(k==='done'&&x.rc)tkToggle(x);else{x.st=k;if(k==='done')x.dn=Date.now();else delete x.dn;tdSave()}toast(t('td_move',{s:t('td_st').split('|')[['todo','doing','done'].indexOf(k)]}))}drawTodo()});
/* Q = ajout rapide depuis n'importe où */
document.addEventListener('keydown',e=>{if(e.key.toLowerCase()!=='q'||e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;
  if(e.target.closest('input,textarea,select,[contenteditable="true"]')||document.querySelector('dialog[open]')||$('set').classList.contains('open'))return;
  e.preventDefault();if(view!=='todo'&&view!=='proj')show('todo');const q=$(view==='proj'&&TDS.pj?'pjQ':'tdQ');if(q){q.focus();q.scrollIntoView({block:'center'})}});
