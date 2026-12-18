/* ================= v8 : sonneries, méthode des J, planning par Kibo, ancrage ================= */
const LK8={
  fr:{k8_al:'Marimba|Harpe|Bol chantant|Oiseaux|Piano|Arcade',k8_sty:'Craie|Clairière|Solaire',
    k8_j:'Méthode des J',k8_jh:'Ancrer une notion avec la méthode des J',k8_jd:'Tu apprends une notion, puis Kōro place les rappels dans ton agenda, de plus en plus espacés.',
    k8_jn:'Notion à ancrer',k8_jnp:'Ex. : les fonctions dérivées',k8_jsub:'Matière',k8_jday:'Appris le',k8_jat:'À',k8_jdur:'Durée d’un rappel',k8_jr:'Rappels',
    k8_jp1:'Classique',k8_jp2:'Intensif',k8_jp3:'Long terme',k8_jgo:'Ajouter les rappels',k8_jdone:'{n} rappels ajoutés à l’agenda',k8_jlist:'Tes notions en cours',k8_jprog:'{d}/{n} rappels faits',k8_jdel:'Supprimer ces rappels',k8_jnone:'Aucune notion pour l’instant.',k8_jneed:'Écris la notion à ancrer.',k8_jzero:'Choisis au moins un rappel.',k8_j0:'Jour J',
    k8_p:'Planning avec Kibo',k8_ph:'Kibo prépare ton emploi du temps',k8_pd:'Réponds à quelques questions, Kibo place tes séances de révision autour de tes cours et de tes examens.',
    k8_q1:'Sur quelle période ?',k8_from:'À partir du',k8_wk:'{n} sem.',k8_q2:'Quelles matières ?',k8_lvl:'Faible|Moyen|Fort',k8_lvlh:'Ton niveau : plus il est faible, plus Kibo prévoit de séances.',k8_ex:'Examen le {d}',k8_nosub:'Tu n’as pas encore de matière. Écris-les ici, séparées par des virgules :',k8_nosubp:'Maths, Anglais, Histoire',
    k8_q3:'Quand es-tu disponible ?',k8_days:'Lu|Ma|Me|Je|Ve|Sa|Di',k8_wd:'En semaine',k8_we:'Le week-end',k8_to:'à',k8_max:'Au plus par jour',k8_h:'{n} h',k8_len:'Durée d’une séance',k8_brk:'Pause entre deux séances',k8_min:'{n} min',k8_avoid:'Éviter mes cours et mes événements',
    k8_q4:'Comment veux-tu réviser ?',k8_m:'Alterner les matières|Une matière par jour|Priorité aux examens',k8_light:'Week-end plus léger',k8_ask:'Ta demande à Kibo (facultatif)',k8_askp:'Ex. : rien le mercredi après-midi, plus de maths avant le partiel…',k8_noai:'Sans clé IA, Kōro fait le planning lui-même. Ta demande sera suivie quand Kibo est connecté.',
    k8_prev:'Retour',k8_next:'Suivant',k8_make:'Créer le planning',k8_thinking:'Kibo prépare ton planning…',k8_res:'{n} séances · {h}',k8_redo:'Refaire',k8_add:'Ajouter à l’agenda',k8_added:'{n} séances ajoutées à ton agenda',k8_empty:'Aucun créneau libre avec ces réglages. Élargis tes horaires ou ta période.',k8_undo:'Retirer le dernier planning',k8_undone:'Dernier planning retiré',k8_ses:'Révision · {s}',k8_rm:'Retirer',k8_aifail:'Kibo n’a pas pu répondre, Kōro a fait le planning lui-même.',k8_needsub:'Choisis au moins une matière.',k8_sug:'Organise ma semaine',
    k8_anc:'Ancrage',k8_ancd:'Ce qu’il reste à revoir aujourd’hui et où en est ta mémorisation',k8_fc:'Fiches',k8_qcm:'QCM',k8_qroc:'QROC',k8_due:'{n} à revoir',k8_ok:'À jour',k8_go:'Réviser',k8_st:'Nouvelles|En apprentissage|En révision|Maîtrisées|À réapprendre',k8_z:'À travailler|En progression|Excellence',k8_x:'Nombre de révisions',k8_y:'Mémoire (jours)',k8_nocard:'Crée ou génère des fiches pour voir ta mémorisation.',k8_qs:'Réussies|Ratées|Pas encore faites',k8_noq:'Aucune question pour l’instant. Génère-en depuis un cours.',k8_today:'aujourd’hui',k8_rev:'rappels'},
  en:{k8_al:'Marimba|Harp|Singing bowl|Birds|Piano|Arcade',k8_sty:'Chalk|Clearing|Solar',
    k8_j:'J-method',k8_jh:'Anchor a topic with the J-method',k8_jd:'Learn a topic, then Kōro places reminders in your calendar, further and further apart.',
    k8_jn:'Topic to anchor',k8_jnp:'E.g. derivatives',k8_jsub:'Subject',k8_jday:'Learned on',k8_jat:'At',k8_jdur:'Reminder length',k8_jr:'Reminders',
    k8_jp1:'Classic',k8_jp2:'Intensive',k8_jp3:'Long term',k8_jgo:'Add reminders',k8_jdone:'{n} reminders added to your calendar',k8_jlist:'Topics in progress',k8_jprog:'{d}/{n} reminders done',k8_jdel:'Delete these reminders',k8_jnone:'No topics yet.',k8_jneed:'Type the topic to anchor.',k8_jzero:'Pick at least one reminder.',k8_j0:'Day J',
    k8_p:'Plan with Kibo',k8_ph:'Kibo builds your timetable',k8_pd:'Answer a few questions and Kibo places your study sessions around your classes and exams.',
    k8_q1:'Over what period?',k8_from:'Starting',k8_wk:'{n} wk',k8_q2:'Which subjects?',k8_lvl:'Weak|Average|Strong',k8_lvlh:'Your level: the weaker it is, the more sessions Kibo plans.',k8_ex:'Exam on {d}',k8_nosub:'You have no subjects yet. Type them here, separated by commas:',k8_nosubp:'Maths, English, History',
    k8_q3:'When are you free?',k8_days:'Mo|Tu|We|Th|Fr|Sa|Su',k8_wd:'Weekdays',k8_we:'Weekend',k8_to:'to',k8_max:'At most per day',k8_h:'{n} h',k8_len:'Session length',k8_brk:'Break between sessions',k8_min:'{n} min',k8_avoid:'Avoid my classes and events',
    k8_q4:'How do you want to study?',k8_m:'Mix subjects|One subject per day|Exams first',k8_light:'Lighter weekends',k8_ask:'Your request to Kibo (optional)',k8_askp:'E.g. nothing on Wednesday afternoon, more maths before the exam…',k8_noai:'Without an AI key, Kōro builds the plan itself. Your request is used when Kibo is connected.',
    k8_prev:'Back',k8_next:'Next',k8_make:'Build the plan',k8_thinking:'Kibo is building your plan…',k8_res:'{n} sessions · {h}',k8_redo:'Redo',k8_add:'Add to calendar',k8_added:'{n} sessions added to your calendar',k8_empty:'No free slot with these settings. Widen your hours or period.',k8_undo:'Remove the last plan',k8_undone:'Last plan removed',k8_ses:'Study · {s}',k8_rm:'Remove',k8_aifail:'Kibo couldn’t answer, so Kōro built the plan itself.',k8_needsub:'Pick at least one subject.',k8_sug:'Plan my week',
    k8_anc:'Anchoring',k8_ancd:'What is left to review today and how your memory is doing',k8_fc:'Cards',k8_qcm:'MCQ',k8_qroc:'Short answer',k8_due:'{n} to review',k8_ok:'Up to date',k8_go:'Review',k8_st:'New|Learning|Reviewing|Mastered|Relearning',k8_z:'Needs work|Improving|Excellent',k8_x:'Number of reviews',k8_y:'Memory (days)',k8_nocard:'Create or generate cards to see your memory.',k8_qs:'Right|Wrong|Not done yet',k8_noq:'No questions yet. Generate some from a course.',k8_today:'today',k8_rev:'reminders'},
  it:{k8_al:'Marimba|Arpa|Campana tibetana|Uccelli|Pianoforte|Arcade',k8_sty:'Gesso|Radura|Solare',
    k8_j:'Metodo dei J',k8_jh:'Fissa un argomento con il metodo dei J',k8_jd:'Impari un argomento, poi Kōro mette i promemoria nel calendario, sempre più distanziati.',
    k8_jn:'Argomento da fissare',k8_jnp:'Es.: le derivate',k8_jsub:'Materia',k8_jday:'Imparato il',k8_jat:'Alle',k8_jdur:'Durata di un promemoria',k8_jr:'Promemoria',
    k8_jp1:'Classico',k8_jp2:'Intensivo',k8_jp3:'Lungo termine',k8_jgo:'Aggiungi i promemoria',k8_jdone:'{n} promemoria aggiunti al calendario',k8_jlist:'Argomenti in corso',k8_jprog:'{d}/{n} promemoria fatti',k8_jdel:'Elimina questi promemoria',k8_jnone:'Nessun argomento per ora.',k8_jneed:'Scrivi l’argomento da fissare.',k8_jzero:'Scegli almeno un promemoria.',k8_j0:'Giorno J',
    k8_p:'Piano con Kibo',k8_ph:'Kibo prepara il tuo orario',k8_pd:'Rispondi a qualche domanda e Kibo mette le sessioni di studio attorno alle lezioni e agli esami.',
    k8_q1:'Su quale periodo?',k8_from:'Dal',k8_wk:'{n} sett.',k8_q2:'Quali materie?',k8_lvl:'Debole|Medio|Forte',k8_lvlh:'Il tuo livello: più è debole, più sessioni prevede Kibo.',k8_ex:'Esame il {d}',k8_nosub:'Non hai ancora materie. Scrivile qui, separate da virgole:',k8_nosubp:'Matematica, Inglese, Storia',
    k8_q3:'Quando sei libero?',k8_days:'Lu|Ma|Me|Gi|Ve|Sa|Do',k8_wd:'In settimana',k8_we:'Nel weekend',k8_to:'alle',k8_max:'Al massimo al giorno',k8_h:'{n} h',k8_len:'Durata di una sessione',k8_brk:'Pausa tra due sessioni',k8_min:'{n} min',k8_avoid:'Evita lezioni ed eventi',
    k8_q4:'Come vuoi studiare?',k8_m:'Alternare le materie|Una materia al giorno|Priorità agli esami',k8_light:'Weekend più leggero',k8_ask:'La tua richiesta a Kibo (facoltativa)',k8_askp:'Es.: niente mercoledì pomeriggio, più matematica prima dell’esame…',k8_noai:'Senza chiave IA, Kōro fa il piano da solo. La tua richiesta verrà seguita quando Kibo è connesso.',
    k8_prev:'Indietro',k8_next:'Avanti',k8_make:'Crea il piano',k8_thinking:'Kibo prepara il piano…',k8_res:'{n} sessioni · {h}',k8_redo:'Rifai',k8_add:'Aggiungi al calendario',k8_added:'{n} sessioni aggiunte al calendario',k8_empty:'Nessuno spazio libero con queste impostazioni. Allarga orari o periodo.',k8_undo:'Togli l’ultimo piano',k8_undone:'Ultimo piano tolto',k8_ses:'Studio · {s}',k8_rm:'Togli',k8_aifail:'Kibo non ha risposto, Kōro ha fatto il piano da solo.',k8_needsub:'Scegli almeno una materia.',k8_sug:'Organizza la mia settimana',
    k8_anc:'Ancoraggio',k8_ancd:'Cosa resta da ripassare oggi e come va la tua memoria',k8_fc:'Schede',k8_qcm:'Quiz',k8_qroc:'Risposta breve',k8_due:'{n} da ripassare',k8_ok:'In pari',k8_go:'Ripassa',k8_st:'Nuove|In apprendimento|In ripasso|Padroneggiate|Da riapprendere',k8_z:'Da lavorare|In progresso|Eccellente',k8_x:'Numero di ripassi',k8_y:'Memoria (giorni)',k8_nocard:'Crea o genera schede per vedere la tua memoria.',k8_qs:'Giuste|Sbagliate|Non ancora fatte',k8_noq:'Nessuna domanda per ora. Generane da un corso.',k8_today:'oggi',k8_rev:'promemoria'},
  ar:{k8_al:'ماريمبا|قيثارة|وعاء رنّان|عصافير|بيانو|أركيد',k8_sty:'طباشير|فسحة|شمسي',
    k8_j:'طريقة J',k8_jh:'ثبّت فكرة بطريقة J',k8_jd:'تتعلّم فكرة، ثم يضع Kōro تذكيرات في التقويم تتباعد شيئًا فشيئًا.',
    k8_jn:'الفكرة المراد تثبيتها',k8_jnp:'مثال: المشتقات',k8_jsub:'المادة',k8_jday:'تعلّمتها يوم',k8_jat:'الساعة',k8_jdur:'مدة التذكير',k8_jr:'التذكيرات',
    k8_jp1:'كلاسيكي',k8_jp2:'مكثّف',k8_jp3:'طويل المدى',k8_jgo:'أضف التذكيرات',k8_jdone:'أُضيف {n} تذكيرات إلى التقويم',k8_jlist:'أفكار قيد التثبيت',k8_jprog:'{d}/{n} تذكيرات منجزة',k8_jdel:'احذف هذه التذكيرات',k8_jnone:'لا أفكار بعد.',k8_jneed:'اكتب الفكرة المراد تثبيتها.',k8_jzero:'اختر تذكيرًا واحدًا على الأقل.',k8_j0:'اليوم J',
    k8_p:'التخطيط مع Kibo',k8_ph:'Kibo يُعدّ جدولك',k8_pd:'أجب عن بعض الأسئلة، ويضع Kibo جلسات المراجعة حول دروسك وامتحاناتك.',
    k8_q1:'على أي فترة؟',k8_from:'ابتداءً من',k8_wk:'{n} أسبوع',k8_q2:'أي مواد؟',k8_lvl:'ضعيف|متوسط|قوي',k8_lvlh:'مستواك: كلما كان أضعف، خطّط Kibo جلسات أكثر.',k8_ex:'امتحان يوم {d}',k8_nosub:'لا مواد لديك بعد. اكتبها هنا مفصولة بفواصل:',k8_nosubp:'رياضيات، إنجليزية، تاريخ',
    k8_q3:'متى تكون متاحًا؟',k8_days:'ن|ث|ر|خ|ج|س|ح',k8_wd:'أيام الأسبوع',k8_we:'نهاية الأسبوع',k8_to:'إلى',k8_max:'الحد الأقصى يوميًا',k8_h:'{n} س',k8_len:'مدة الجلسة',k8_brk:'استراحة بين جلستين',k8_min:'{n} د',k8_avoid:'تجنّب دروسي وأحداثي',
    k8_q4:'كيف تريد أن تراجع؟',k8_m:'التناوب بين المواد|مادة واحدة في اليوم|الأولوية للامتحانات',k8_light:'نهاية أسبوع أخف',k8_ask:'طلبك من Kibo (اختياري)',k8_askp:'مثال: لا شيء مساء الأربعاء، رياضيات أكثر قبل الامتحان…',k8_noai:'بدون مفتاح ذكاء اصطناعي، يُعدّ Kōro الخطة بنفسه. يُؤخذ طلبك عندما يكون Kibo متصلًا.',
    k8_prev:'رجوع',k8_next:'التالي',k8_make:'أنشئ الخطة',k8_thinking:'Kibo يُعدّ خطتك…',k8_res:'{n} جلسات · {h}',k8_redo:'أعد',k8_add:'أضف إلى التقويم',k8_added:'أُضيفت {n} جلسات إلى تقويمك',k8_empty:'لا توجد أوقات فارغة بهذه الإعدادات. وسّع ساعاتك أو الفترة.',k8_undo:'أزل آخر خطة',k8_undone:'أُزيلت آخر خطة',k8_ses:'مراجعة · {s}',k8_rm:'إزالة',k8_aifail:'لم يتمكّن Kibo من الرد، فأعدّ Kōro الخطة بنفسه.',k8_needsub:'اختر مادة واحدة على الأقل.',k8_sug:'نظّم أسبوعي',
    k8_anc:'التثبيت',k8_ancd:'ما تبقّى لمراجعته اليوم وحال ذاكرتك',k8_fc:'البطاقات',k8_qcm:'اختيار متعدد',k8_qroc:'إجابة قصيرة',k8_due:'{n} للمراجعة',k8_ok:'محدّث',k8_go:'راجع',k8_st:'جديدة|قيد التعلّم|قيد المراجعة|متقنة|لإعادة التعلّم',k8_z:'تحتاج عملًا|تتقدّم|ممتازة',k8_x:'عدد المراجعات',k8_y:'الذاكرة (أيام)',k8_nocard:'أنشئ بطاقات لترى حال ذاكرتك.',k8_qs:'صحيحة|خاطئة|لم تُحلّ بعد',k8_noq:'لا أسئلة بعد. ولّدها من درس.',k8_today:'اليوم',k8_rev:'تذكيرات'},
  ru:{k8_al:'Маримба|Арфа|Поющая чаша|Птицы|Фортепиано|Аркада',k8_sty:'Мел|Поляна|Солнце',
    k8_j:'Метод J',k8_jh:'Закрепить тему методом J',k8_jd:'Ты учишь тему, а Kōro ставит напоминания в календарь со всё большими промежутками.',
    k8_jn:'Тема для закрепления',k8_jnp:'Напр.: производные',k8_jsub:'Предмет',k8_jday:'Выучено',k8_jat:'В',k8_jdur:'Длительность повторения',k8_jr:'Напоминания',
    k8_jp1:'Классика',k8_jp2:'Интенсив',k8_jp3:'Надолго',k8_jgo:'Добавить напоминания',k8_jdone:'Добавлено напоминаний: {n}',k8_jlist:'Темы в работе',k8_jprog:'Выполнено {d}/{n}',k8_jdel:'Удалить эти напоминания',k8_jnone:'Пока нет тем.',k8_jneed:'Напиши тему для закрепления.',k8_jzero:'Выбери хотя бы одно напоминание.',k8_j0:'День J',
    k8_p:'План с Kibo',k8_ph:'Kibo составит расписание',k8_pd:'Ответь на несколько вопросов, и Kibo расставит занятия вокруг пар и экзаменов.',
    k8_q1:'На какой срок?',k8_from:'Начиная с',k8_wk:'{n} нед.',k8_q2:'Какие предметы?',k8_lvl:'Слабо|Средне|Хорошо',k8_lvlh:'Твой уровень: чем он ниже, тем больше занятий.',k8_ex:'Экзамен {d}',k8_nosub:'Предметов пока нет. Напиши их через запятую:',k8_nosubp:'Математика, Английский, История',
    k8_q3:'Когда ты свободен?',k8_days:'Пн|Вт|Ср|Чт|Пт|Сб|Вс',k8_wd:'По будням',k8_we:'По выходным',k8_to:'до',k8_max:'Не больше в день',k8_h:'{n} ч',k8_len:'Длительность занятия',k8_brk:'Перерыв между занятиями',k8_min:'{n} мин',k8_avoid:'Не ставить на пары и события',
    k8_q4:'Как ты хочешь заниматься?',k8_m:'Чередовать предметы|Один предмет в день|Сначала экзамены',k8_light:'Выходные полегче',k8_ask:'Твоя просьба к Kibo (необязательно)',k8_askp:'Напр.: в среду днём ничего, больше математики перед экзаменом…',k8_noai:'Без ключа ИИ Kōro составит план сам. Просьба учитывается, когда Kibo подключён.',
    k8_prev:'Назад',k8_next:'Далее',k8_make:'Составить план',k8_thinking:'Kibo составляет план…',k8_res:'{n} занятий · {h}',k8_redo:'Заново',k8_add:'Добавить в календарь',k8_added:'Добавлено занятий: {n}',k8_empty:'Нет свободного времени с такими настройками. Расширь часы или срок.',k8_undo:'Убрать последний план',k8_undone:'Последний план убран',k8_ses:'Учёба · {s}',k8_rm:'Убрать',k8_aifail:'Kibo не ответил, Kōro составил план сам.',k8_needsub:'Выбери хотя бы один предмет.',k8_sug:'Спланируй мою неделю',
    k8_anc:'Закрепление',k8_ancd:'Что осталось повторить сегодня и как твоя память',k8_fc:'Карточки',k8_qcm:'Тесты',k8_qroc:'Краткий ответ',k8_due:'{n} к повторению',k8_ok:'Всё сделано',k8_go:'Повторить',k8_st:'Новые|Изучаются|Повторяются|Освоены|Переучиваются',k8_z:'Нужна работа|Прогресс|Отлично',k8_x:'Число повторений',k8_y:'Память (дни)',k8_nocard:'Создай карточки, чтобы увидеть память.',k8_qs:'Верно|Неверно|Ещё не решено',k8_noq:'Вопросов пока нет. Создай их из курса.',k8_today:'сегодня',k8_rev:'напоминания'},
  zh:{k8_al:'马林巴|竖琴|颂钵|鸟鸣|钢琴|街机',k8_sty:'粉笔|林间|日光',
    k8_j:'J 日法',k8_jh:'用 J 日法巩固知识点',k8_jd:'学完一个知识点后，Kōro 会在日历里放入间隔越来越长的复习提醒。',
    k8_jn:'要巩固的知识点',k8_jnp:'例如：导数',k8_jsub:'科目',k8_jday:'学习日期',k8_jat:'时间',k8_jdur:'每次复习时长',k8_jr:'提醒',
    k8_jp1:'经典',k8_jp2:'密集',k8_jp3:'长期',k8_jgo:'添加提醒',k8_jdone:'已向日历添加 {n} 个提醒',k8_jlist:'进行中的知识点',k8_jprog:'已完成 {d}/{n}',k8_jdel:'删除这些提醒',k8_jnone:'暂无知识点。',k8_jneed:'请写下要巩固的知识点。',k8_jzero:'至少选择一个提醒。',k8_j0:'J 日',
    k8_p:'与 Kibo 一起规划',k8_ph:'Kibo 帮你排课表',k8_pd:'回答几个问题，Kibo 会围绕你的课程和考试安排复习时段。',
    k8_q1:'规划多长时间？',k8_from:'开始日期',k8_wk:'{n} 周',k8_q2:'哪些科目？',k8_lvl:'薄弱|一般|擅长',k8_lvlh:'你的水平越弱，Kibo 安排的时段越多。',k8_ex:'考试：{d}',k8_nosub:'你还没有科目。在这里输入，用逗号分隔：',k8_nosubp:'数学, 英语, 历史',
    k8_q3:'你什么时候有空？',k8_days:'一|二|三|四|五|六|日',k8_wd:'工作日',k8_we:'周末',k8_to:'至',k8_max:'每天最多',k8_h:'{n} 小时',k8_len:'每次时长',k8_brk:'两次之间休息',k8_min:'{n} 分钟',k8_avoid:'避开我的课程和活动',
    k8_q4:'你想怎么复习？',k8_m:'科目交替|每天一科|考试优先',k8_light:'周末轻松些',k8_ask:'给 Kibo 的要求（可选）',k8_askp:'例如：周三下午不安排，考前多复习数学…',k8_noai:'没有 AI 密钥时，Kōro 会自行规划。连接 Kibo 后会按你的要求安排。',
    k8_prev:'返回',k8_next:'下一步',k8_make:'生成计划',k8_thinking:'Kibo 正在规划…',k8_res:'{n} 个时段 · {h}',k8_redo:'重新生成',k8_add:'添加到日历',k8_added:'已向日历添加 {n} 个时段',k8_empty:'按这些设置没有空闲时段。请放宽时间或周期。',k8_undo:'撤销上一个计划',k8_undone:'已撤销上一个计划',k8_ses:'复习 · {s}',k8_rm:'移除',k8_aifail:'Kibo 未能回答，Kōro 已自行规划。',k8_needsub:'至少选择一个科目。',k8_sug:'安排我的一周',
    k8_anc:'巩固',k8_ancd:'今天还要复习什么，以及你的记忆情况',k8_fc:'卡片',k8_qcm:'选择题',k8_qroc:'简答题',k8_due:'{n} 待复习',k8_ok:'已完成',k8_go:'复习',k8_st:'新卡|学习中|复习中|已掌握|重新学习',k8_z:'需加强|进步中|优秀',k8_x:'复习次数',k8_y:'记忆（天）',k8_nocard:'创建卡片后即可查看记忆情况。',k8_qs:'答对|答错|尚未作答',k8_noq:'暂无题目。请从课程生成。',k8_today:'今天',k8_rev:'提醒'},
  ja:{k8_al:'マリンバ|ハープ|シンギングボウル|小鳥|ピアノ|アーケード',k8_sty:'チョーク|森の空き地|ソーラー',
    k8_j:'J法',k8_jh:'J法で知識を定着させる',k8_jd:'学んだあと、Kōro が間隔を広げながら復習リマインダーをカレンダーに入れます。',
    k8_jn:'定着させる内容',k8_jnp:'例：導関数',k8_jsub:'科目',k8_jday:'学んだ日',k8_jat:'時刻',k8_jdur:'1回の復習時間',k8_jr:'リマインダー',
    k8_jp1:'標準',k8_jp2:'集中',k8_jp3:'長期',k8_jgo:'リマインダーを追加',k8_jdone:'{n} 件のリマインダーを追加しました',k8_jlist:'進行中の内容',k8_jprog:'{d}/{n} 回済み',k8_jdel:'これらを削除',k8_jnone:'まだありません。',k8_jneed:'定着させる内容を書いてください。',k8_jzero:'少なくとも1つ選んでください。',k8_j0:'J日',
    k8_p:'Kibo と計画',k8_ph:'Kibo が時間割を作ります',k8_pd:'いくつかの質問に答えると、Kibo が授業と試験の合間に勉強時間を入れます。',
    k8_q1:'期間は？',k8_from:'開始日',k8_wk:'{n} 週',k8_q2:'どの科目？',k8_lvl:'苦手|普通|得意',k8_lvlh:'苦手なほど Kibo は多く時間を取ります。',k8_ex:'試験 {d}',k8_nosub:'科目がまだありません。カンマ区切りで入力してください：',k8_nosubp:'数学, 英語, 歴史',
    k8_q3:'空いている時間は？',k8_days:'月|火|水|木|金|土|日',k8_wd:'平日',k8_we:'週末',k8_to:'〜',k8_max:'1日の上限',k8_h:'{n} 時間',k8_len:'1回の長さ',k8_brk:'休憩',k8_min:'{n} 分',k8_avoid:'授業や予定を避ける',
    k8_q4:'どう勉強したい？',k8_m:'科目を交互に|1日1科目|試験を優先',k8_light:'週末は軽めに',k8_ask:'Kibo へのお願い（任意）',k8_askp:'例：水曜午後は空ける、試験前は数学多め…',k8_noai:'AI キーがない場合は Kōro が自動で作ります。Kibo 接続時にお願いが反映されます。',
    k8_prev:'戻る',k8_next:'次へ',k8_make:'計画を作る',k8_thinking:'Kibo が計画中…',k8_res:'{n} 回 · {h}',k8_redo:'作り直す',k8_add:'カレンダーに追加',k8_added:'{n} 回分をカレンダーに追加しました',k8_empty:'この設定では空き時間がありません。時間か期間を広げてください。',k8_undo:'最後の計画を取り消す',k8_undone:'最後の計画を取り消しました',k8_ses:'勉強 · {s}',k8_rm:'外す',k8_aifail:'Kibo が応答できなかったため、Kōro が作成しました。',k8_needsub:'少なくとも1科目選んでください。',k8_sug:'今週を計画して',
    k8_anc:'定着',k8_ancd:'今日の復習と記憶の状態',k8_fc:'カード',k8_qcm:'選択問題',k8_qroc:'記述問題',k8_due:'{n} 件復習',k8_ok:'完了',k8_go:'復習',k8_st:'新規|学習中|復習中|習得|再学習',k8_z:'要練習|上達中|優秀',k8_x:'復習回数',k8_y:'記憶（日）',k8_nocard:'カードを作ると記憶の状態が見られます。',k8_qs:'正解|不正解|未回答',k8_noq:'まだ問題がありません。講義から作成してください。',k8_today:'今日',k8_rev:'リマインダー'}
};
for(const k in LK8)if(L[k]){Object.assign(L[k],LK8[k]);
  /* les nouvelles sonneries et les nouveaux styles s'ajoutent aux listes existantes */
  if(L[k].al&&L[k].al.split('|').length===4)L[k].al+='|'+LK8[k].k8_al;
  if(L[k].sty&&L[k].sty.split('|').length===10)L[k].sty+='|'+LK8[k].k8_sty;}
const LK8b={
  fr:{k8_jtick:'Coche un rappel quand tu l’as fait.',k8_jtoday:'À faire aujourd’hui : {n}',k8_jsee:'Voir',k8_late:'en retard',k8_evo:'Évolution de l’apprentissage',k8_lv:'À apprendre|Bien|Maîtrisé',k8_pers:'7 j|30 j|90 j',k8_since:'La courbe se remplit chaque jour où tu révises.',k8_mem:'Mémoire des fiches',k8_memd:'Chaque point est une fiche : plus elle est haute, plus tu la retiens longtemps.'},
  en:{k8_jtick:'Tick a reminder once it’s done.',k8_jtoday:'Due today: {n}',k8_jsee:'Open',k8_late:'overdue',k8_evo:'Learning progress',k8_lv:'To learn|Good|Mastered',k8_pers:'7 d|30 d|90 d',k8_since:'The curve fills in each day you review.',k8_mem:'Card memory',k8_memd:'Each dot is a card: the higher it is, the longer you remember it.'},
  it:{k8_jtick:'Spunta un promemoria quando l’hai fatto.',k8_jtoday:'{n} promemoria da fare oggi',k8_jsee:'Apri',k8_late:'in ritardo',k8_evo:'Andamento dell’apprendimento',k8_lv:'Da imparare|Bene|Padroneggiato',k8_pers:'7 g|30 g|90 g',k8_since:'La curva si riempie ogni giorno in cui ripassi.',k8_mem:'Memoria delle schede',k8_memd:'Ogni punto è una scheda: più è in alto, più a lungo la ricordi.'},
  ar:{k8_jtick:'ضع علامة على التذكير عند إنجازه.',k8_jtoday:'{n} تذكيرات اليوم',k8_jsee:'عرض',k8_late:'متأخر',k8_evo:'تطوّر التعلّم',k8_lv:'للتعلّم|جيد|متقن',k8_pers:'7 أيام|30 يومًا|90 يومًا',k8_since:'يمتلئ المنحنى في كل يوم تراجع فيه.',k8_mem:'ذاكرة البطاقات',k8_memd:'كل نقطة بطاقة: كلما ارتفعت، تذكّرتها مدة أطول.'},
  ru:{k8_jtick:'Отметь напоминание, когда выполнишь его.',k8_jtoday:'Напоминаний на сегодня: {n}',k8_jsee:'Открыть',k8_late:'просрочено',k8_evo:'Прогресс обучения',k8_lv:'Учить|Хорошо|Освоено',k8_pers:'7 дн.|30 дн.|90 дн.',k8_since:'Кривая заполняется в каждый день повторения.',k8_mem:'Память карточек',k8_memd:'Каждая точка — карточка: чем выше, тем дольше ты её помнишь.'},
  zh:{k8_jtick:'完成提醒后请打勾。',k8_jtoday:'今天有 {n} 个提醒',k8_jsee:'查看',k8_late:'已逾期',k8_evo:'学习进度',k8_lv:'待学习|良好|已掌握',k8_pers:'7 天|30 天|90 天',k8_since:'每天复习后曲线都会更新。',k8_mem:'卡片记忆',k8_memd:'每个点是一张卡片：越高，记得越久。'},
  ja:{k8_jtick:'終わったリマインダーにチェック。',k8_jtoday:'今日のリマインダー {n} 件',k8_jsee:'開く',k8_late:'期限切れ',k8_evo:'学習の推移',k8_lv:'要学習|良好|習得',k8_pers:'7日|30日|90日',k8_since:'復習した日ごとにグラフが伸びます。',k8_mem:'カードの記憶',k8_memd:'点はカード1枚：高いほど長く覚えています。'}
};
for(const k in LK8b)if(L[k])Object.assign(L[k],LK8b[k]);
const k8t=(k,i)=>t(k).split('|')[i]||'';
const K8D=['Mo','Tu','We','Th','Fr','Sa','Su'];

/* ---------- 1. sonneries, toutes synthétisées (aucun fichier à télécharger) ---------- */
const k8sweep=(f1,f2,tt,d,v,type)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f1,tt);o.frequency.exponentialRampToValueAtTime(f2,tt+d*.7);o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.0001,tt);g.gain.exponentialRampToValueAtTime(v,tt+.015);g.gain.exponentialRampToValueAtTime(.0001,tt+d);o.start(tt);o.stop(tt+d+.05)};
Object.assign(sounds,{
  marimba:tt=>[523.25,659.25,783.99,659.25,1046.5].forEach((f,i)=>{const x=tt+i*.16;tone(f,x,.55,'sine',.26);tone(f*4,x,.08,'sine',.05)}),
  harpe:tt=>[392,493.88,587.33,739.99,880,1174.66].forEach((f,i)=>{tone(f,tt+i*.085,1.7,'triangle',.13);tone(f*2,tt+i*.085,.6,'sine',.03)}),
  bol:tt=>{tone(220,tt,4.2,'sine',.22);tone(221.6,tt,4.2,'sine',.16);tone(596,tt,2.6,'sine',.05);tone(1188,tt,1.4,'sine',.025)},
  oiseaux:tt=>[0,.14,.5,.62,.74,1.2].forEach((x,i)=>k8sweep(i%2?3600:2500,i%2?2400:4200,tt+x,.11,.09)),
  piano:tt=>[[523.25,0],[659.25,.22],[783.99,.44],[1046.5,.66],[783.99,.98]].forEach(([f,x])=>{tone(f,tt+x,1.4,'triangle',.2);tone(f*2,tt+x,.5,'sine',.05);tone(f/2,tt+x,.9,'sine',.06)}),
  arcade:tt=>[523.25,659.25,783.99,1046.5,1318.5,1046.5,1318.5,1568].forEach((f,i)=>tone(f,tt+i*.075,.09,'square',.07))
});
/* nouveaux styles de minuteur : craie (manuscrit), clairière et solaire (Fraunces, la police de Kōro) */
Object.assign(CK,{craie:{fd:'Caveat',fw:600,cw:'.55em',sc:1.15,an:'fade',sh:'line'},clairiere:{fd:'Fraunces',fw:500,cw:'.58em',sc:1.05,an:'roll',sh:'liquid'},solaire:{fd:'Fraunces',fw:300,cw:'.56em',sc:1.1,an:'fade',sh:'gauge'}});
['craie','clairiere','solaire'].forEach(k=>{if(!CKK.includes(k))CKK.push(k)});
['marimba','harpe','bol','oiseaux','piano','arcade'].forEach(k=>{if(!SNDK.includes(k))SNDK.push(k)});
if(!sounds[snd])snd='carillon';

/* ---------- 2. petites fenêtres partagées ---------- */
const k8dlg=(id,cls)=>{let d=$(id);if(!d){d=document.createElement('dialog');d.id=id;d.className='iosd k8d '+(cls||'');document.body.appendChild(d);
  d.addEventListener('click',e=>{if(e.target===d)d.close()})}return d};
const k8x=`<button type="button" class="icb k8close" data-k8="close" aria-label="×"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
const k8subs=()=>(SUBJ.list||[]);
const k8subOpts=sel=>`<option value="">—</option>`+k8subs().map(s=>`<option value="${esc(s.id)}"${sel===s.id?' selected':''}>${esc(s.n)}</option>`).join('');
const k8col=sid=>{const i=k8subs().findIndex(s=>s.id===sid);return i<0?3:1+(i%(ECOL.length-1))};
const k8dur=m=>m>=60?(Math.floor(m/60)+' h'+(m%60?' '+pad(m%60):'')):m+' min';
const k8refresh=()=>{cSave();try{drawCal()}catch(e){}try{if(view==='home'&&typeof drawHome==='function')drawHome()}catch(e){}k8drawAnc()};

/* ---------- 3. méthode des J ---------- */
const K8J={days:store.get('k8jd',[1,3,7,15,30])};
const K8JALL=[0,1,2,3,5,7,10,14,15,21,30,45,60,90,120];
const K8JPRE=[[1,3,7,15,30,60,120],[1,2,5,10,20,45],[1,7,30,60,90,120]];
const k8jGroups=()=>{const g={};CAL.ev.forEach(e=>{if(!e.jm)return;(g[e.jm]=g[e.jm]||{id:e.jm,n:e.jn||e.t,ev:[]}).ev.push(e)});return Object.values(g).sort((a,b)=>a.ev[0].s<b.ev[0].s?1:-1)};
const k8jOpen=()=>{const d=k8dlg('k8J');const today=ymd(new Date());
  d.innerHTML=`<form method="dialog" class="k8f">${k8x}<h2>${esc(t('k8_jh'))}</h2><p class="k8lead">${esc(t('k8_jd'))}</p>
    <label class="k8l">${esc(t('k8_jn'))}<input id="k8jN" maxlength="80" placeholder="${esc(t('k8_jnp'))}" required></label>
    <div class="k8row"><label class="k8l">${esc(t('k8_jsub'))}<select id="k8jS">${k8subOpts(SUBJ.cur||'')}</select></label>
      <label class="k8l">${esc(t('k8_jday'))}<input type="date" id="k8jD" value="${today}"></label></div>
    <div class="k8row"><label class="k8l">${esc(t('k8_jat'))}<input type="time" id="k8jT" value="${store.get('k8jt','18:00')}"></label>
      <label class="k8l">${esc(t('k8_jdur'))}<select id="k8jL">${[10,15,20,30,45].map(m=>`<option value="${m}"${m===store.get('k8jl',20)?' selected':''}>${m} min</option>`).join('')}</select></label></div>
    <div class="k8l">${esc(t('k8_jr'))}<div class="k8pre">${K8JPRE.map((p,i)=>`<button type="button" class="gh sm" data-pre="${i}">${esc(t('k8_jp'+(i+1)))}</button>`).join('')}</div>
      <div class="k8chips" id="k8jC" role="group">${K8JALL.map(n=>`<button type="button" class="k8c" data-j="${n}" aria-pressed="${K8J.days.includes(n)}">${n?'J+'+n:esc(t('k8_j0'))}</button>`).join('')}</div></div>
    <div class="k8acts"><button class="go" id="k8jGo" value="go">${esc(t('k8_jgo'))}</button></div>
    <div class="k8nt"><label class="k8ck"><input type="checkbox" id="k8nOn"${K8N.on?' checked':''}>${esc(t('k8n_on'))}</label><label class="k8tt">${esc(t('k8n_at'))} <input type="time" id="k8nAt" value="${K8N.at}"></label><p class="k8hint" id="k8nHint">${esc(k8nHint())}</p></div><h3>${esc(t('k8_jlist'))}</h3><p class="k8hint">${esc(t('k8_jtick'))}</p><ul class="k8jl" id="k8jL2"></ul></form>`;
  const drawList=()=>{const now=Date.now(),gs=k8jGroups();$('k8jL2').innerHTML=gs.length?gs.map(g=>{g.ev.sort((a,b)=>a.s<b.s?-1:1);const done=g.ev.filter(e=>e.dn).length;
      return`<li><span><b>${esc(g.n)}</b><small>${esc(t('k8_jprog',{d:done,n:g.ev.length}))}</small></span><span class="k8bar"><i style="width:${Math.round(done/g.ev.length*100)}%"></i></span><button type="button" class="icb" data-del="${esc(g.id)}" aria-label="${esc(t('k8_jdel'))}" title="${esc(t('k8_jdel'))}"><svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg></button>
      <div class="k8jr">${g.ev.map(e=>{const late=!e.dn&&new Date(e.e)<now,today=e.s.slice(0,10)===ymd(new Date());return`<button type="button" class="k8jd${e.dn?' ok':late?' late':today?' now':''}" data-dn="${esc(e.id)}" aria-pressed="${!!e.dn}" title="${esc(new Date(e.s).toLocaleDateString(LOC[lang]||'fr-FR',{weekday:'short',day:'numeric',month:'short'}))}${late?' · '+t('k8_late'):''}">${esc((e.t.split(' · ')[0]))}</button>`}).join('')}</div></li>`}).join(''):`<li class="k8none">${esc(t('k8_jnone'))}</li>`};
  drawList();
  d.onclick=e=>{if(e.target===d){d.close();return}const b=e.target.closest('button');if(!b)return;
    if(b.dataset.k8==='close'){e.preventDefault();d.close();return}
    if(b.dataset.j!=null){const n=+b.dataset.j,i=K8J.days.indexOf(n);i<0?K8J.days.push(n):K8J.days.splice(i,1);K8J.days.sort((a,b)=>a-b);b.setAttribute('aria-pressed',String(i<0));return}
    if(b.dataset.pre!=null){K8J.days=[...K8JPRE[+b.dataset.pre]];d.querySelectorAll('[data-j]').forEach(x=>x.setAttribute('aria-pressed',String(K8J.days.includes(+x.dataset.j)))) ;return}
    if(b.dataset.dn){const ev=CAL.ev.find(x=>x.id===b.dataset.dn);if(ev){ev.dn=ev.dn?0:1;k8refresh();drawList()}return}
    if(b.dataset.del){CAL.ev=CAL.ev.filter(x=>x.jm!==b.dataset.del);k8refresh();drawList();return}
    if(b.id==='k8jGo'){e.preventDefault();const n=$('k8jN').value.trim();if(!n){toast(t('k8_jneed'));$('k8jN').focus();return}
      if(!K8J.days.length){toast(t('k8_jzero'));return}
      const sid=$('k8jS').value,tm=$('k8jT').value||'18:00',len=+$('k8jL').value||20,base=new Date($('k8jD').value+'T00:00'),g=nid();
      store.set('k8jd',K8J.days);store.set('k8jt',tm);store.set('k8jl',len);
      K8J.days.forEach(j=>{const d0=new Date(base);d0.setDate(d0.getDate()+j);const[h,m]=tm.split(':').map(Number);d0.setHours(h,m,0,0);const d1=new Date(+d0+len*6e4);
        CAL.ev.push({id:nid(),iv:1,ex:[],t:(j?'J+'+j:t('k8_j0'))+' · '+n,l:'',s:ymd(d0)+'T'+hm(d0),e:ymd(d1)+'T'+hm(d1),r:'',k:k8col(sid),ty:'rev',lk:sid?'s:'+sid:'',n:'',cl:[],jm:g,jn:n})});
      k8refresh();toast(t('k8_jdone',{n:K8J.days.length}));$('k8jN').value='';drawList()}};
  $('k8nOn').onchange=async e=>{if(e.target.checked){const ok=await k8nAsk();if(!ok){e.target.checked=false;toast(t('k8n_denied'));return}}K8N.on=e.target.checked;k8nSave();$('k8nHint').textContent=k8nHint();if(K8N.on)k8nTick(true)};
  $('k8nAt').onchange=e=>{K8N.at=e.target.value||'08:00';k8nSave()};
  d.showModal();setTimeout(()=>$('k8jN').focus(),60)};

/* ---------- 4. planning construit avec Kibo ---------- */
const K8P=Object.assign({wk:1,lvl:{},on:{},days:[1,1,1,1,1,1,0],wd:['17:00','21:00'],we:['10:00','17:00'],max:2,len:45,brk:10,avoid:1,mode:0,light:1,ask:'',extra:''},store.get('k8p',{}));
let k8step=0,k8plan=null,k8busy=false;
const k8mins=s=>{const[h,m]=String(s).split(':').map(Number);return h*60+(m||0)};
const k8exams=()=>{const now=new Date(),out={};CAL.ev.forEach(e=>{if(e.ty!=='exam'||!e.lk||!e.lk.startsWith('s:'))return;const d=new Date(e.s);if(d<now)return;const s=e.lk.slice(2);if(!out[s]||d<out[s])out[s]=d});return out};
const k8slots=(from)=>{const out=[],start=dayStart(from),now=Date.now();
  for(let i=0;i<K8P.wk*7;i++){const day=new Date(start);day.setDate(day.getDate()+i);const wd=(day.getDay()+6)%7;if(!K8P.days[wd])continue;
    const we=wd>=5,[a,b]=(we?K8P.we:K8P.wd).map(k8mins);let max=K8P.max*60*(we&&K8P.light?.5:1),used=0;
    const de=new Date(+day+864e5),busy=K8P.avoid?calOcc(day,de).map(o=>[+o.s,+o.e]):[];
    for(let m=a;m+K8P.len<=b&&used+K8P.len<=max;){const s=new Date(day);s.setHours(0,m,0,0);const e=new Date(+s+K8P.len*6e4);
      if(+s<now+15*6e4||busy.some(([x,y])=>+s<y+K8P.brk*6e4&&+e>x-K8P.brk*6e4)){m+=15;continue}
      out.push({s,e});used+=K8P.len;m+=K8P.len+K8P.brk}}
  return out};
const k8chosen=()=>{const list=k8subs().filter(s=>K8P.on[s.id]!==0).map(s=>({id:s.id,n:s.n,w:[3,2,1][K8P.lvl[s.id]??1]}));
  if(!list.length&&K8P.extra.trim())return K8P.extra.split(/[,،、，]/).map(x=>x.trim()).filter(Boolean).slice(0,12).map((n,i)=>({id:'x'+i,n,w:2}));return list};
const k8local=(slots,subs)=>{const ex=k8exams(),cnt={},span=Math.max(1,K8P.wk*7);let prev='',dayPick={};
  return slots.map(sl=>{const score=s=>{let w=s.w;const e=ex[s.id];if(e){const dd=(e-sl.s)/864e5;if(dd<0)w*=.25;else if(K8P.mode===2)w*=1+3*Math.max(0,1-dd/span);else w*=1+Math.max(0,1-dd/span)}return w/(1+(cnt[s.id]||0))};
    const key=ymd(sl.s);let pick;
    if(K8P.mode===1&&dayPick[key])pick=dayPick[key];
    else{const pool=subs.length>1&&K8P.mode!==1?subs.filter(s=>s.id!==prev):subs;pick=pool.reduce((a,b)=>score(b)>score(a)?b:a,pool[0]);if(K8P.mode===1)dayPick[key]=pick}
    cnt[pick.id]=(cnt[pick.id]||0)+1;prev=pick.id;return{...sl,sub:pick,f:''}})};
const k8ai=async(slots,subs)=>{const ex=k8exams(),loc=LOC[lang]||'fr-FR';
  const sl=slots.map((s,i)=>[i,s.s.toLocaleDateString(loc,{weekday:'short',day:'numeric',month:'short'})+' '+hm(s.s)+'-'+hm(s.e)]);
  const sb=subs.map(s=>({id:s.id,name:s.n,level:['weak','average','strong'][3-s.w],exam:ex[s.id]?ymd(ex[s.id]):null}));
  const prompt=`You are Kibo, a study planner inside the Kōro app. Assign study subjects to the student's free time slots.
Free slots (index, time): ${JSON.stringify(sl)}
Subjects: ${JSON.stringify(sb)}
Organisation wanted: ${['mix subjects, never the same subject twice in a row','one subject per day','prioritise subjects whose exam is near'][K8P.mode]}.
Student request (may be empty, follow it when possible, you may leave slots empty to respect it): ${JSON.stringify(K8P.ask.slice(0,600))}
Rules: weaker subjects get more slots; a subject whose exam has passed gets few slots; keep slots in their given times; use only the given ids.
Answer ONLY with JSON: {"plan":[{"i":slot index,"s":"subject id","f":"short focus in ${glLang()}, max 5 words, or empty"}]}`;
  const r=await CAI.s([{role:'user',content:prompt}],{modelTier:'default',effort:'low',cache:false});
  const m=String(r.text||'').match(/\{[\s\S]*\}/);if(!m)throw 0;const j=JSON.parse(m[0]);const byId=Object.fromEntries(subs.map(s=>[s.id,s])),seen=new Set();
  const out=(j.plan||[]).filter(p=>slots[p.i]&&byId[p.s]&&!seen.has(p.i)&&seen.add(p.i)).map(p=>({...slots[p.i],sub:byId[p.s],f:String(p.f||'').slice(0,40)}));
  if(!out.length)throw 0;return out.sort((a,b)=>a.s-b.s)};
const k8make=async()=>{const subs=k8chosen();if(!subs.length){toast(t('k8_needsub'));k8step=1;k8draw();return}
  const from=new Date((K8P.from||ymd(new Date()))+'T00:00');const slots=k8slots(from);
  if(!slots.length){k8plan=[];k8step=4;k8draw();return}
  k8busy=true;k8step=4;k8draw();
  try{if(CAI.on&&!qStop('kb','q_kb')){qUse('kb');k8plan=await k8ai(slots,subs)}else k8plan=k8local(slots,subs)}
  catch(e){k8plan=k8local(slots,subs);toast(t('k8_aifail'))}
  k8busy=false;k8draw()};
const k8sec=(n,body)=>`<fieldset class="k8q"${k8step===n?'':' hidden'}><legend>${esc(t('k8_q'+(n+1)))}</legend>${body}</fieldset>`;
const k8seg=(name,opts,cur)=>`<div class="k8seg" data-seg="${name}">${opts.map(([v,l])=>`<button type="button" data-v="${v}" aria-pressed="${String(cur)===String(v)}">${esc(l)}</button>`).join('')}</div>`;
const k8draw=()=>{const d=k8dlg('k8P','k8wide'),ex=k8exams(),loc=LOC[lang]||'fr-FR';const subs=k8subs();
  const steps=`<ol class="k8dots" aria-hidden="true">${[0,1,2,3,4].map(i=>`<li class="${i<k8step?'done':i===k8step?'on':''}"></li>`).join('')}</ol>`;
  let res='';
  if(k8step===4){if(k8busy)res=`<div class="k8wait"><span class="k8spin"></span>${esc(t('k8_thinking'))}</div>`;
    else if(!k8plan||!k8plan.length)res=`<p class="k8none">${esc(t('k8_empty'))}</p>`;
    else{const by={};k8plan.forEach((p,i)=>{(by[ymd(p.s)]=by[ymd(p.s)]||[]).push([p,i])});const mins=k8plan.length*K8P.len;
      res=`<p class="k8sum">${esc(t('k8_res',{n:k8plan.length,h:k8dur(mins)}))}</p><div class="k8days">${Object.entries(by).map(([k,arr])=>`<section><h4>${esc(new Date(k+'T12:00').toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'short'}))}</h4>${arr.map(([p,i])=>`<div class="k8it" style="--c:${ECOL[k8col(p.sub.id)]}"><time>${hm(p.s)}–${hm(p.e)}</time><b>${esc(p.sub.n)}</b>${p.f?`<small>${esc(p.f)}</small>`:''}<button type="button" class="icb" data-rm="${i}" aria-label="${esc(t('k8_rm'))}"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`).join('')}</section>`).join('')}</div>`}}
  const hasLast=CAL.ev.some(e=>e.pl&&e.pl===store.get('k8last',''));
  d.innerHTML=`<form method="dialog" class="k8f">${k8x}<h2>${esc(t('k8_ph'))}</h2><p class="k8lead">${esc(t('k8_pd'))}</p>${steps}
    ${k8sec(0,`<label class="k8l">${esc(t('k8_from'))}<input type="date" id="k8pF" value="${esc(K8P.from&&K8P.from>=ymd(new Date())?K8P.from:ymd(new Date()))}"></label>${k8seg('wk',[1,2,3,4].map(n=>[n,t('k8_wk',{n})]),K8P.wk)}${hasLast?`<button type="button" class="gh sm k8undo" data-k8="undo">${esc(t('k8_undo'))}</button>`:''}`)}
    ${k8sec(1,subs.length?`<p class="k8hint">${esc(t('k8_lvlh'))}</p><ul class="k8subs">${subs.map(s=>`<li><label><input type="checkbox" data-on="${esc(s.id)}"${K8P.on[s.id]!==0?' checked':''}><i style="background:${esc(s.c||'#888')}"></i><span>${esc(s.n)}${ex[s.id]?`<small>${esc(t('k8_ex',{d:ex[s.id].toLocaleDateString(loc,{day:'numeric',month:'short'})}))}</small>`:''}</span></label>${k8seg('lvl:'+s.id,[0,1,2].map(i=>[i,k8t('k8_lvl',i)]),K8P.lvl[s.id]??1)}</li>`).join('')}</ul>`
      :`<label class="k8l">${esc(t('k8_nosub'))}<input id="k8pX" value="${esc(K8P.extra)}" placeholder="${esc(t('k8_nosubp'))}"></label>`)}
    ${k8sec(2,`<div class="k8chips" data-days>${[0,1,2,3,4,5,6].map(i=>`<button type="button" class="k8c" data-d="${i}" aria-pressed="${!!K8P.days[i]}">${esc(k8t('k8_days',i))}</button>`).join('')}</div>
      <div class="k8row"><label class="k8l">${esc(t('k8_wd'))}<span class="k8tt"><input type="time" id="k8w0" value="${K8P.wd[0]}"> ${esc(t('k8_to'))} <input type="time" id="k8w1" value="${K8P.wd[1]}"></span></label>
        <label class="k8l">${esc(t('k8_we'))}<span class="k8tt"><input type="time" id="k8e0" value="${K8P.we[0]}"> ${esc(t('k8_to'))} <input type="time" id="k8e1" value="${K8P.we[1]}"></span></label></div>
      <span class="k8l">${esc(t('k8_max'))}</span>${k8seg('max',[1,2,3,4,5,6].map(n=>[n,t('k8_h',{n})]),K8P.max)}
      <span class="k8l">${esc(t('k8_len'))}</span>${k8seg('len',[25,45,60,90].map(n=>[n,t('k8_min',{n})]),K8P.len)}
      <span class="k8l">${esc(t('k8_brk'))}</span>${k8seg('brk',[5,10,15,20].map(n=>[n,t('k8_min',{n})]),K8P.brk)}
      <label class="k8ck"><input type="checkbox" id="k8pA"${K8P.avoid?' checked':''}>${esc(t('k8_avoid'))}</label>`)}
    ${k8sec(3,`${k8seg('mode',[0,1,2].map(i=>[i,k8t('k8_m',i)]),K8P.mode)}<label class="k8ck"><input type="checkbox" id="k8pL"${K8P.light?' checked':''}>${esc(t('k8_light'))}</label>
      <label class="k8l">${esc(t('k8_ask'))}<textarea id="k8pQ" rows="3" maxlength="600" placeholder="${esc(t('k8_askp'))}">${esc(K8P.ask)}</textarea></label>${CAI.on?'':`<p class="k8hint">${esc(t('k8_noai'))}</p>`}`)}
    ${k8step===4?`<div class="k8res">${res}</div>`:''}
    <div class="k8acts">${k8step>0&&!k8busy?`<button type="button" class="gh" data-k8="prev">${esc(t('k8_prev'))}</button>`:''}
      ${k8step<3?`<button type="button" class="go" data-k8="next">${esc(t('k8_next'))}</button>`:k8step===3?`<button type="button" class="go" data-k8="make">${esc(t('k8_make'))}</button>`
        :!k8busy&&k8plan&&k8plan.length?`<button type="button" class="gh" data-k8="make">${esc(t('k8_redo'))}</button><button type="button" class="go" data-k8="add">${esc(t('k8_add'))}</button>`:''}</div></form>`};
const k8read=()=>{const v=id=>$(id)&&$(id).value;if($('k8pF'))K8P.from=v('k8pF');if($('k8pX'))K8P.extra=v('k8pX');
  if($('k8w0')){K8P.wd=[v('k8w0')||'17:00',v('k8w1')||'21:00'];K8P.we=[v('k8e0')||'10:00',v('k8e1')||'17:00'];K8P.avoid=$('k8pA').checked?1:0}
  if($('k8pL'))K8P.light=$('k8pL').checked?1:0;if($('k8pQ'))K8P.ask=v('k8pQ');
  document.querySelectorAll('#k8P [data-on]').forEach(c=>{K8P.on[c.dataset.on]=c.checked?1:0});store.set('k8p',K8P)};
const k8pOpen=()=>{k8step=0;k8plan=null;k8busy=false;k8draw();const d=$('k8P');
  d.onclick=e=>{if(e.target===d){k8read();d.close();return}const b=e.target.closest('button');if(!b)return;
    const seg=b.closest('[data-seg]');if(seg){const n=seg.dataset.seg,val=+b.dataset.v;if(n.startsWith('lvl:'))K8P.lvl[n.slice(4)]=val;else K8P[n]=val;seg.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));return}
    if(b.dataset.d!=null){const i=+b.dataset.d;K8P.days[i]=K8P.days[i]?0:1;b.setAttribute('aria-pressed',String(!!K8P.days[i]));return}
    if(b.dataset.rm!=null){k8plan.splice(+b.dataset.rm,1);k8draw();return}
    const a=b.dataset.k8;if(!a)return;e.preventDefault();k8read();
    if(a==='close'){d.close();return}
    if(a==='next'){if(k8step===1&&!k8chosen().length){toast(t('k8_needsub'));return}k8step++;k8draw();return}
    if(a==='prev'){k8step=Math.max(0,k8step===4?3:k8step-1);k8draw();return}
    if(a==='make'){k8make();return}
    if(a==='undo'){const g=store.get('k8last','');CAL.ev=CAL.ev.filter(x=>x.pl!==g);k8refresh();toast(t('k8_undone'));k8draw();return}
    if(a==='add'){const g=nid();k8plan.forEach(p=>{const sid=p.sub.id.startsWith('x')?'':p.sub.id;CAL.ev.push({id:nid(),iv:1,ex:[],t:t('k8_ses',{s:p.sub.n})+(p.f?' · '+p.f:''),l:'',s:ymd(p.s)+'T'+hm(p.s),e:ymd(p.e)+'T'+hm(p.e),r:'',k:k8col(sid),ty:'rev',lk:sid?'s:'+sid:'',n:'',cl:[],pl:g})});
      store.set('k8last',g);k8refresh();toast(t('k8_added',{n:k8plan.length}));d.close();
      /* on montre la semaine où commence le planning */
      if(view!=='cal')show('cal');CALS.w=Math.round((+weekStart(k8plan[0].s)-+weekStart(new Date()))/(7*864e5));try{drawCal()}catch(x){}}};
  d.showModal()};

/* boutons dans l'en-tête de l'agenda */
(()=>{const act=document.querySelector('#v-cal .cal-act')||$('calAdd')&&$('calAdd').parentNode;if(!act||$('k8jBtn'))return;
  const mk=(id,k,svg)=>{const b=document.createElement('button');b.className='gh';b.id=id;b.title=t(k);b.setAttribute('aria-label',t(k));b.innerHTML=`<svg class="i" viewBox="0 0 24 24">${svg}</svg><span></span>`;b.querySelector('span').textContent=t(k);b.dataset.k8l=k;act.insertBefore(b,$('calAdd'));return b};
  mk('k8jBtn','k8_j','<path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v4h4M12 8v4l3 2"/>').onclick=k8jOpen;
  mk('k8pBtn','k8_p','<path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z"/><path d="M5 17l.8 2 2 .8-2 .8L5 23l-.8-2.4L2 19.8l2.2-.8z"/>').onclick=k8pOpen})();
/* suggestion dans Kibo : « Organise ma semaine » ouvre le planning */
(()=>{const watch=()=>{const s=$('kbSug');if(!s||s.querySelector('[data-k8s]')||s.querySelector('[data-kb="stop"]'))return;const b=document.createElement('button');b.className='chip';b.dataset.k8s='1';b.type='button';b.textContent=t('k8_sug');
    b.onclick=e=>{e.preventDefault();e.stopPropagation();const kd=$('kbDlg');kd&&kd.open&&kd.close();k8pOpen()};s.prepend(b)};
  new MutationObserver(watch).observe(document.body,{childList:true,subtree:true});})();

/* ---------- 5. ancrage : ce qui est dû aujourd'hui + carte de la mémoire ---------- */
const K8A={tab:store.get('k8tab','fc')};
const k8endDay=()=>+dayStart(new Date())+864e5;
const k8cardState=c=>{const f=fState(c);if(!f)return 0;if(f.lp>0&&f.s<3)return 4;if(f.s>=21)return 3;if((f.r||0)<=2&&f.s<7)return 1;return 2};
const K8SC=['#8E96A3','#5E9A6E','#4F8FE8','#3FB37A','#E8833A'];
const k8qStats=ty=>{const q=QZ.q.filter(x=>x.type===ty);return{all:q.length,ok:q.filter(x=>x.last===1).length,ko:q.filter(x=>x.last===0||x.last===-1).length,due:q.filter(x=>x.last!==1).length}};
const k8chart=()=>{const cs=K.c.filter(c=>!c.del);if(!cs.length)return`<p class="k8none">${esc(t('k8_nocard'))}</p>`;
  const W=640,H=260,P={l:44,r:12,t:12,b:34},X=r=>P.l+Math.min(r,10)/10*(W-P.l-P.r),Y=s=>{const v=Math.log10(Math.max(.5,Math.min(365,s)));return H-P.b-(v-Math.log10(.5))/(Math.log10(365)-Math.log10(.5))*(H-P.t-P.b)};
  const z=[[.5,3,'#E5484D'],[3,21,'#8E96A3'],[21,365,'#3FB37A']];
  const zones=z.map(([a,b,c],i)=>`<rect x="${P.l}" y="${Y(b)}" width="${W-P.l-P.r}" height="${Y(a)-Y(b)}" fill="${c}" opacity=".09"/><text x="${P.l+8}" y="${Y(b)+15}" class="k8zt">${esc(k8t('k8_z',i))}</text>`).join('');
  const yt=[1,3,7,21,60,180].map(v=>`<line x1="${P.l}" x2="${W-P.r}" y1="${Y(v)}" y2="${Y(v)}" class="k8g"/><text x="${P.l-6}" y="${Y(v)+4}" text-anchor="end" class="k8at">${v}</text>`).join('');
  const xt=[0,2,4,6,8,10].map(v=>`<text x="${X(v)}" y="${H-P.b+16}" text-anchor="middle" class="k8at">${v}${v===10?'+':''}</text>`).join('');
  const pts=cs.slice(0,600).map((c,i)=>{const f=fState(c),st=k8cardState(c),r=f?f.r||1:0,s=f?f.s:.5,jx=((i*37)%11-5)*1.6,jy=((i*53)%9-4)*1.4;return`<circle cx="${(X(r)+jx).toFixed(1)}" cy="${(Y(s)+jy).toFixed(1)}" r="4.5" fill="${K8SC[st]}" fill-opacity=".85"><title>${esc(String(c.q||'').slice(0,60))}</title></circle>`}).join('');
  const cnt=[0,0,0,0,0];cs.forEach(c=>cnt[k8cardState(c)]++);
  return`<svg class="k8sc" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t('k8_anc'))}">${zones}${yt}${xt}${pts}<text x="${(P.l+W-P.r)/2}" y="${H-2}" text-anchor="middle" class="k8at">${esc(t('k8_x'))}</text><text transform="translate(11 ${(H-P.b)/2}) rotate(-90)" text-anchor="middle" class="k8at">${esc(t('k8_y'))}</text></svg>
    <ul class="k8lg">${K8SC.map((c,i)=>`<li><i style="background:${c}"></i>${esc(k8t('k8_st',i))} <b>${cnt[i]}</b></li>`).join('')}</ul>`};
const k8qChart=ty=>{const s=k8qStats(ty);if(!s.all)return`<p class="k8none">${esc(t('k8_noq'))}</p>`;const no=s.all-s.ok-s.ko,seg=[[s.ok,'#3FB37A'],[s.ko,'#E5484D'],[no,'#8E96A3']];
  return`<div class="k8stack">${seg.map(([n,c])=>n?`<i style="flex:${n};background:${c}"></i>`:'').join('')}</div><ul class="k8lg">${seg.map(([n,c],i)=>`<li><i style="background:${c}"></i>${esc(k8t('k8_qs',i))} <b>${n}</b></li>`).join('')}</ul>`};
/* icônes maison : tuiles en deux tons, dans le style des icônes Kōro */
const K8IC={
  fc:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="9" y="4.5" width="17" height="20" rx="4" transform="rotate(9 17.5 14.5)" fill="currentColor" opacity=".22"/><rect x="6" y="7.5" width="17" height="20" rx="4" fill="currentColor" opacity=".9"/><path d="M10.5 14h8M10.5 18h5.5" stroke="var(--k8ic-on,#fff)" stroke-width="2" stroke-linecap="round"/><circle cx="18.5" cy="22.5" r="1.6" fill="var(--k8ic-on,#fff)"/></svg>`,
  qcm:`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="5" width="24" height="22" rx="6" fill="currentColor" opacity=".22"/><circle cx="10.5" cy="12" r="3.4" fill="currentColor"/><path d="M9 12l1.1 1.1L12.2 11" stroke="var(--k8ic-on,#fff)" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10.5" cy="20.5" r="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M16.5 12h7M16.5 20.5h5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  qroc:`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 8.5A4.5 4.5 0 0 1 10.5 4h11A4.5 4.5 0 0 1 26 8.5v8a4.5 4.5 0 0 1-4.5 4.5H14l-5.5 4.6V21A4.5 4.5 0 0 1 6 16.5z" fill="currentColor" opacity=".22"/><path d="M11 10.5h10M11 15h6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M21.2 17.6l5.6-5.6 2.4 2.4-5.6 5.6-3.2.8z" fill="currentColor"/></svg>`
};
K8IC.j=`<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="currentColor" opacity=".22"/><path d="M16 4a12 12 0 0 1 12 12" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M16 9.5V16l4.2 2.6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const K8COL={fc:'#5E9A6E',qcm:'#5B8DA0',qroc:'#8E9E45'};
/* score de maîtrise 0-100, par type, calculé chaque jour */
const k8score=ty=>{if(ty==='fc'){const cs=K.c.filter(c=>!c.del);if(!cs.length)return null;return Math.round(cs.reduce((a,c)=>{const f=fState(c);return a+(f?Math.min(1,f.s/21):0)},0)/cs.length*100)}
  const q=QZ.q.filter(x=>x.type===ty);if(!q.length)return null;return Math.round(q.reduce((a,x)=>a+(x.last===1?Math.min(1,.45+.18*(x.n||1)):x.last===0?.15:0),0)/q.length*100)};
const K8EV=store.get('k8ev',{});
let k8snapT=0;
const k8snap=()=>{const d=ymd(new Date()),v={};['fc','qcm','qroc'].forEach(k=>{const s=k8score(k);if(s!=null)v[k]=s});if(!Object.keys(v).length)return;K8EV[d]=v;
  const ks=Object.keys(K8EV).sort();while(ks.length>400)delete K8EV[ks.shift()];store.set('k8ev',K8EV)};
(()=>{const ss=store.set.bind(store);store.set=(k,v)=>{const r=ss(k,v);if(k==='cards'||k==='quiz'){clearTimeout(k8snapT);k8snapT=setTimeout(()=>{k8snap();if(view==='home')k8drawAnc(true)},400)}return r}})();
k8snap();
const K8TH=[40,75];
const k8lvl=p=>p>=K8TH[1]?2:p>=K8TH[0]?1:0;
const k8evo=ty=>{const per=store.get('k8per',30),c=K8COL[ty];const days=[];const t0=dayStart(new Date());for(let i=per-1;i>=0;i--){const d=new Date(+t0-i*864e5);days.push(ymd(d))}
  const pts=days.map((d,i)=>[i,K8EV[d]&&K8EV[d][ty]]).filter(p=>p[1]!=null);
  if(!pts.length)return`<p class="k8none">${esc(t(ty==='fc'?'k8_nocard':'k8_noq'))}</p>`;
  const W=640,H=230,P={l:8,r:118,t:12,b:30},X=i=>P.l+(per<2?0:i/(per-1))*(W-P.l-P.r),Y=v=>P.t+(1-v/100)*(H-P.t-P.b);
  const bands=[[0,K8TH[0],'#E5484D'],[K8TH[0],K8TH[1],'#E8A33A'],[K8TH[1],100,'#3FB37A']];
  const bg=bands.map(([a,b,col],i)=>`<rect x="${P.l}" y="${Y(b)}" width="${W-P.l-P.r}" height="${Y(a)-Y(b)}" fill="${col}" opacity=".07"/><line x1="${P.l}" x2="${W-P.r}" y1="${Y(b)}" y2="${Y(b)}" class="k8th"/><text x="${W-P.r+10}" y="${(Y(a)+Y(b))/2+4}" class="k8tl" fill="${col}">${esc(k8t('k8_lv',i))}</text>`).join('');
  const sm=pts.length===1?[[0,pts[0][1]],[per-1,pts[0][1]]]:pts;
  const line=sm.map(([i,v],k)=>(k?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join(' ');
  const area=line+` L${X(sm[sm.length-1][0]).toFixed(1)} ${Y(0)} L${X(sm[0][0]).toFixed(1)} ${Y(0)} Z`;
  const last=pts[pts.length-1],loc=LOC[lang]||'fr-FR';
  const xt=[0,Math.floor((per-1)/2),per-1].map(i=>`<text x="${X(i)}" y="${H-6}" text-anchor="${i===0?'start':i===per-1?'end':'middle'}" class="k8at">${esc(new Date(days[i]+'T12:00').toLocaleDateString(loc,{day:'numeric',month:'short'}))}</text>`).join('');
  const lv=k8lvl(last[1]);
  return`<div class="k8now"><b style="color:${c}">${last[1]}<small>%</small></b><span class="k8pill l${lv}">${esc(k8t('k8_lv',lv))}</span></div>
  <svg class="k8evo" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t('k8_evo'))} : ${last[1]} %"><defs><linearGradient id="k8g${ty}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".32"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs>${bg}
  <path d="${area}" fill="url(#k8g${ty})" class="k8ar"/><path d="${line}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" class="k8ln" pathLength="1"/>
  ${pts.map(([i,v])=>`<circle cx="${X(i)}" cy="${Y(v)}" r="${i===last[0]?5:2.6}" fill="${i===last[0]?c:'var(--surface,#fff)'}" stroke="${c}" stroke-width="2"><title>${esc(new Date(days[i]+'T12:00').toLocaleDateString(loc,{day:'numeric',month:'short'}))} : ${v} %</title></circle>`).join('')}${xt}</svg>
  ${pts.length<3?`<p class="k8hint">${esc(t('k8_since'))}</p>`:''}`};
const k8drawAnc=(force)=>{const grid=document.querySelector('#home .hm-grid');if(!grid)return;let box=$('k8Anc');
  if(!box){box=document.createElement('div');box.id='k8Anc';box.className='card k8anc';grid.after(box);
    box.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.tab){K8A.tab=b.dataset.tab;store.set('k8tab',K8A.tab);k8drawAnc(true);return}
      if(b.dataset.per){store.set('k8per',+b.dataset.per);k8drawAnc(true);return}
      if(b.dataset.go==='j'){k8jOpen();return}if(b.dataset.go==='fc')show('cards');else if(b.dataset.go)show('docs')}}
  const fcDue=K.c.filter(c=>!c.del&&(c.due||0)<k8endDay()).length,q1=k8qStats('qcm'),q2=k8qStats('qroc');
  const sig=JSON.stringify([CAL.ev.filter(e=>e.jm&&!e.dn).length,lang,K8A.tab,store.get('k8per',30),fcDue,q1,q2,K8EV[ymd(new Date())]]);if(!force&&box.dataset.sig===sig)return;box.dataset.sig=sig;
  const row=(k,n)=>`<div class="k8r" style="--c:${K8COL[k]}"><span class="k8ic">${K8IC[k]}</span><span><b>${esc(t('k8_'+k))}</b><small>${n?esc(t('k8_due',{n})):esc(t('k8_ok'))}</small></span><button class="${n?'go':'gh'} sm" data-go="${k}"${n?'':' disabled'}>${esc(n?t('k8_go'):'✓')}</button></div>`;
  const per=store.get('k8per',30);
  const jT=CAL.ev.filter(e=>e.jm&&!e.dn&&e.s.slice(0,10)<=ymd(new Date())),jRow=jT.length?`<div class="k8r" style="--c:#C08A2E"><span class="k8ic">${K8IC.j}</span><span><b>${esc(t('k8_j'))}</b><small>${esc(t('k8_jtoday',{n:jT.length}))}</small></span><button class="go sm" data-go="j">${esc(t('k8_jsee'))}</button></div>`:'';
  box.innerHTML=`<header><div><h2>${esc(t('k8_anc'))}</h2><p>${esc(t('k8_ancd'))}</p></div></header>
    <div class="k8grid"><div class="k8rows">${row('fc',fcDue)}${row('qcm',q1.due)}${row('qroc',q2.due)}${jRow}</div>
    <div class="k8vis"><div class="k8vh"><h3>${esc(t('k8_evo'))}</h3><div class="k8tabs" role="tablist">${['fc','qcm','qroc'].map(k=>`<button role="tab" data-tab="${k}" aria-selected="${K8A.tab===k}">${esc(t('k8_'+k))}</button>`).join('')}</div>
    <div class="k8tabs k8per">${[7,30,90].map((n,i)=>`<button data-per="${n}" aria-selected="${per===n}">${esc(k8t('k8_pers',i))}</button>`).join('')}</div></div>
    <div class="k8chart" key="${K8A.tab}">${k8evo(K8A.tab)}</div></div></div>`;
  box.classList.add('k8fresh');clearTimeout(box._fr);box._fr=setTimeout(()=>box.classList.remove('k8fresh'),1400);
  k8drawMem()};
/* la carte de la mémoire des fiches part dans Progrès > Historique */
const k8drawMem=()=>{const h=$('hS');if(!h)return;let m=$('k8Mem');if(!m){m=document.createElement('div');m.id='k8Mem';m.className='card k8anc';h.prepend(m)}
  m.innerHTML=`<header><div><h2>${esc(t('k8_mem'))}</h2><p>${esc(t('k8_memd'))}</p></div></header>${k8chart()}`};
k8drawAnc();

/* ligne « Ancrage » au-dessus de la semaine de l'agenda : fiches dues et rappels de chaque jour */
const k8drawStrip=()=>{const w=$('calW');if(!w)return;let s=$('k8Strip');if(!s){s=document.createElement('div');s.id='k8Strip';s.className='k8strip';w.before(s);
    s.onclick=e=>{const b=e.target.closest('[data-today]');if(b)show('cards')}}
  const ws=new Date(+weekStart(new Date())+CALS.w*7*864e5),today=ymd(new Date()),loc=LOC[lang]||'fr-FR';let h=`<span class="k8sl">${esc(t('k8_anc'))}</span>`;
  for(let i=0;i<7;i++){const d=new Date(ws);d.setDate(d.getDate()+i);const a=+d,b=a+864e5,isT=ymd(d)===today;
    const fc=K.c.filter(c=>!c.del&&(isT?(c.due||0)<b:(c.due||0)>=a&&(c.due||0)<b)).length,j=CAL.ev.filter(e=>e.jm&&e.s.slice(0,10)===ymd(d)).length;
    h+=`<button type="button" class="k8cell${isT?' t':''}"${isT?' data-today="1"':''} title="${esc(d.toLocaleDateString(loc,{weekday:'long',day:'numeric'}))}"><small class="k8dl">${esc(k8t('k8_days',i))} ${d.getDate()}</small>${fc?`<span class="k8n" style="--c:#5E9A6E" title="${esc(t('k8_fc'))}">${fc}<small>${esc(t('k8_fc'))}</small></span>`:''}${j?`<span class="k8n" style="--c:#3FB37A">${j}<b>J</b></span>`:''}${fc||j?'':'<span class="k8z">·</span>'}</button>`}
  s.innerHTML=h};
new MutationObserver(k8drawStrip).observe($('calW'),{childList:true});
k8drawStrip();

/* tout redessiner quand la langue change */
const k8lang=()=>{document.querySelectorAll('[data-k8l]').forEach(b=>{const s=b.querySelector('span');if(s)s.textContent=t(b.dataset.k8l);b.title=t(b.dataset.k8l);b.setAttribute('aria-label',t(b.dataset.k8l))});const s=document.querySelector('[data-k8s]');if(s)s.textContent=t('k8_sug');k8drawAnc();k8drawStrip()};
new MutationObserver(k8lang).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
try{buildAlarm();buildStyles()}catch(e){}

/* ---------- 6. accueil rangé : on garde l'essentiel ---------- */
document.body.classList.add('k8home');
/* ---------- 7. animations discrètes : changement d'onglet, boutons, Kibo ---------- */
(()=>{const RM=matchMedia('(prefers-reduced-motion: reduce)');const order=NAV.flatMap(g=>g[1]);let prev=store.get('tab','home');
  const play=el=>{if(RM.matches)return;const a=order.indexOf(prev),b=order.indexOf(el.id);el.classList.remove('k8enter','k8back');void el.offsetWidth;el.classList.add(b<a?'k8back':'k8enter');prev=el.id};
  VIEWS.forEach(id=>{const el=$(id);if(!el)return;new MutationObserver(()=>{if(!el.hidden){play(el);if(id==='home')k8drawAnc()}}).observe(el,{attributes:true,attributeFilter:['hidden']});
    el.addEventListener('animationend',e=>{if(e.target===el)el.classList.remove('k8enter','k8back')})});
  /* petit rebond de l'icône de l'onglet choisi */
  let lastNb=null;document.addEventListener('click',e=>{const b=e.target.closest('#nav .nb');if(!b||RM.matches||b===lastNb)return;lastNb=b;b.classList.remove('k8pop');void b.offsetWidth;b.classList.add('k8pop');setTimeout(()=>b.classList.remove('k8pop'),500)},true);
  /* toucher : le bouton s'enfonce un court instant, même sur un tap très rapide (le :active seul clignote sur mobile) */
  const PRESS='button,.chip,[role="tab"],[role="button"]';let pb=null,pt=0;
  const up=()=>{if(!pb)return;const b=pb;pb=null;setTimeout(()=>b.classList.remove('k8p'),Math.max(0,110-(performance.now()-pt)))};
  document.addEventListener('pointerdown',e=>{if(RM.matches||e.button>0)return;const b=e.target.closest(PRESS);if(!b||b.disabled||b.closest('.k8nopress'))return;pb=b;pt=performance.now();b.classList.add('k8p')},{passive:true,capture:true});
  ['pointerup','pointercancel','dragstart'].forEach(ev=>document.addEventListener(ev,up,{passive:true,capture:true}));
  document.addEventListener('scroll',up,{passive:true,capture:true});
  /* Kibo réfléchit : son petit visage le montre */
  setInterval(()=>{try{document.body.classList.toggle('k8kbbusy',!!KIB.busy)}catch(e){}},400);
  /* Kibo réagit quand on l'ouvre */
  document.addEventListener('click',e=>{const f=e.target.closest('#kbFab');if(!f||RM.matches)return;f.classList.remove('k8hop');void f.offsetWidth;f.classList.add('k8hop')},true);
  /* Kibo : la dernière bulle arrive en douceur */
  const log=()=>$('kbLog');new MutationObserver(()=>{const l=log();if(!l||RM.matches)return;const n=l.children.length;if(n!==+(l.dataset.k8n||0)){const last=l.lastElementChild;if(last&&n>+(l.dataset.k8n||0))last.classList.add('k8msg');l.dataset.k8n=n}}).observe(document.body,{childList:true,subtree:true});
})();

/* ---------- 8. Kibo réagit à ce que tu fais (discret, rare, désactivable) ---------- */
const LK8r={
  fr:{k8r_on:'Kibo réagit à ce que tu fais',k8r_s:'Bravo, {m} min de concentration !|Belle séance de {m} min. Pause méritée.|{m} min de travail, ça pousse !',k8r_ab:'Pas grave, chaque minute compte. On reprend quand tu veux.|Ce n’est que partie remise. Tu y retournes ?',k8r_st:'{n} jours de suite ! Ta série grandit.|Série de {n} jours, continue comme ça !',k8r_fc:'Déjà {n} fiches révisées aujourd’hui !|{n} fiches aujourd’hui, ta mémoire te remercie.',k8r_qz:'{n} questions faites aujourd’hui, ça rentre !|{n} questions aujourd’hui. Joli rythme !',k8r_all:'Toutes tes fiches du jour sont faites. Bien joué !',k8r_j:'Rappel coché. Une notion de plus bien ancrée.|Et un rappel de plus ! Tu tiens le rythme.',k8r_pl:'Ton planning est prêt. On s’y tient ensemble ?',k8r_ex:'Plus que {n} jours avant « {e} ». Un peu de révision ?',k8r_ex1:'« {e} », c’est demain. Tu vas assurer !',k8r_hi:'Content de te revoir !|Prêt pour une séance ?'},
  en:{k8r_on:'Kibo reacts to what you do',k8r_s:'Nice, {m} min of focus!|Great {m}-min session. Enjoy your break.|{m} min of work, it’s growing!',k8r_ab:'No worries, every minute counts. Pick it up when you like.|Just a pause. Back at it?',k8r_st:'{n} days in a row! Your streak is growing.|{n}-day streak, keep it up!',k8r_fc:'Already {n} cards reviewed today!|{n} cards today, your memory says thanks.',k8r_qz:'{n} questions done today, it’s sinking in!|{n} questions today. Nice pace!',k8r_all:'All of today’s cards are done. Well played!',k8r_j:'Reminder ticked. One more topic anchored.|Another reminder done! You’re keeping pace.',k8r_pl:'Your plan is ready. Shall we stick to it together?',k8r_ex:'Only {n} days until “{e}”. A little review?',k8r_ex1:'“{e}” is tomorrow. You’ve got this!',k8r_hi:'Good to see you!|Ready for a session?'},
  it:{k8r_on:'Kibo reagisce a quello che fai',k8r_s:'Bravo, {m} min di concentrazione!|Bella sessione di {m} min. Pausa meritata.|{m} min di lavoro, si cresce!',k8r_ab:'Non importa, ogni minuto conta. Riprendi quando vuoi.|È solo rimandato. Ci torni?',k8r_st:'{n} giorni di fila! La tua serie cresce.|Serie di {n} giorni, continua così!',k8r_fc:'Già {n} schede ripassate oggi!|{n} schede oggi, la tua memoria ringrazia.',k8r_qz:'{n} domande fatte oggi, entra in testa!|{n} domande oggi. Bel ritmo!',k8r_all:'Tutte le schede di oggi sono fatte. Ben fatto!',k8r_j:'Promemoria spuntato. Un argomento in più fissato.|Un altro promemoria! Tieni il ritmo.',k8r_pl:'Il tuo piano è pronto. Lo seguiamo insieme?',k8r_ex:'Mancano {n} giorni a «{e}». Un po’ di ripasso?',k8r_ex1:'«{e}» è domani. Ce la farai!',k8r_hi:'Che bello rivederti!|Pronto per una sessione?'},
  ar:{k8r_on:'Kibo يتفاعل مع ما تفعله',k8r_s:'أحسنت، {m} دقيقة من التركيز!|جلسة رائعة مدتها {m} دقيقة. استراحة مستحقة.',k8r_ab:'لا بأس، كل دقيقة مهمة. عد متى شئت.',k8r_st:'{n} أيام متتالية! سلسلتك تكبر.',k8r_fc:'راجعت {n} بطاقات اليوم!',k8r_qz:'أجبت عن {n} سؤالًا اليوم، أحسنت!',k8r_all:'أنهيت كل بطاقات اليوم. أحسنت!',k8r_j:'تم التذكير. فكرة أخرى ثابتة.',k8r_pl:'خطتك جاهزة. نلتزم بها معًا؟',k8r_ex:'بقي {n} أيام على «{e}». نراجع قليلًا؟',k8r_ex1:'«{e}» غدًا. ستنجح!',k8r_hi:'سعيد برؤيتك!|مستعد لجلسة؟'},
  ru:{k8r_on:'Kibo реагирует на твои действия',k8r_s:'Отлично, {m} мин концентрации!|Хорошая сессия: {m} мин. Заслуженный перерыв.',k8r_ab:'Ничего страшного, каждая минута на счету. Вернёшься?',k8r_st:'{n} дней подряд! Серия растёт.',k8r_fc:'Уже {n} карточек повторено сегодня!',k8r_qz:'Сегодня {n} вопросов, всё запоминается!',k8r_all:'Все карточки на сегодня сделаны. Молодец!',k8r_j:'Напоминание отмечено. Ещё одна тема закреплена.',k8r_pl:'План готов. Будем следовать ему вместе?',k8r_ex:'До «{e}» осталось {n} дн. Немного повторим?',k8r_ex1:'«{e}» уже завтра. У тебя получится!',k8r_hi:'Рад тебя видеть!|Готов к сессии?'},
  zh:{k8r_on:'Kibo 会对你的行动作出反应',k8r_s:'太棒了，专注了 {m} 分钟！|{m} 分钟的好时光，休息一下吧。',k8r_ab:'没关系，每一分钟都算数。随时再来。',k8r_st:'连续 {n} 天！你的连胜在增长。',k8r_fc:'今天已复习 {n} 张卡片！',k8r_qz:'今天做了 {n} 道题，记住啦！',k8r_all:'今天的卡片全部完成。干得好！',k8r_j:'提醒已完成，又巩固了一个知识点。',k8r_pl:'计划好了，我们一起坚持？',k8r_ex:'距离“{e}”还有 {n} 天，复习一下？',k8r_ex1:'“{e}”就在明天，你可以的！',k8r_hi:'很高兴见到你！|准备好开始了吗？'},
  ja:{k8r_on:'Kibo があなたの行動に反応する',k8r_s:'すごい、{m} 分集中できたね！|{m} 分のいいセッション。休憩しよう。',k8r_ab:'大丈夫、1分1分が大事。また始めよう。',k8r_st:'{n} 日連続！記録が伸びてるよ。',k8r_fc:'今日はもう {n} 枚復習したね！',k8r_qz:'今日は {n} 問やったね、身についてる！',k8r_all:'今日のカードは全部終わり。よくできました！',k8r_j:'リマインダー完了。またひとつ定着したね。',k8r_pl:'計画ができたよ。一緒に続けよう？',k8r_ex:'「{e}」まであと {n} 日。少し復習する？',k8r_ex1:'「{e}」は明日。きっと大丈夫！',k8r_hi:'また会えてうれしい！|セッションを始める？'}
};
for(const k in LK8r)if(L[k])Object.assign(L[k],LK8r[k]);
const K8R={on:store.get('k8rOn',true),last:0,q:null,day:store.get('k8rd',{})};
const k8rDay=()=>{const d=ymd(new Date());if(K8R.day.d!==d)K8R.day={d,n:0,fc:0,qz:0,ms:[],hi:0};return K8R.day};
const k8pick=(k,v)=>{const a=t(k,v).split('|');return a[Math.floor(Math.random()*a.length)]};
const k8bubble=(msg,mood)=>{const f=$('kbFab');if(!f)return false;const r=f.getBoundingClientRect();if(!r.width||getComputedStyle(f).visibility==='hidden')return false;
  let b=$('k8Bub');if(!b){b=document.createElement('div');b.id='k8Bub';b.className='k8bub';b.setAttribute('role','status');b.setAttribute('aria-live','polite');document.body.appendChild(b);b.onclick=()=>b.classList.remove('on')}
  b.textContent=msg;b.style.right=Math.max(10,innerWidth-r.right)+'px';b.style.bottom=(innerHeight-r.top+10)+'px';
  b.classList.remove('on');void b.offsetWidth;b.classList.add('on');
  f.classList.remove('k8happy','k8soft','k8hop');void f.offsetWidth;f.classList.add(mood==='soft'?'k8soft':'k8happy','k8hop');
  if(mood!=='soft'){for(let i=0;i<5;i++){const s=document.createElement('i');s.className='k8spark';s.style.left=(r.left+r.width*.3+Math.random()*r.width*.4)+'px';s.style.top=(r.top+6)+'px';s.style.setProperty('--dx',(Math.random()*40-20).toFixed(0)+'px');s.style.animationDelay=(i*.07)+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),1400)}}
  clearTimeout(K8R.tm);K8R.tm=setTimeout(()=>{b.classList.remove('on');f.classList.remove('k8happy','k8soft')},5200);return true};
/* une réaction attend que Kibo soit visible (il se cache pendant le focus), et jamais plus d'une toutes les 25 s */
const k8react=(k,v,mood,force)=>{if(!K8R.on)return;const d=k8rDay();if(!force&&(Date.now()-K8R.last<25e3||d.n>=10))return;K8R.q={k,v,mood,at:Date.now()}};
setInterval(()=>{const q=K8R.q;if(!q)return;if(Date.now()-q.at>12e4){K8R.q=null;return}if(document.hidden||document.querySelector('dialog[open]')||document.querySelector('#set.open'))return;if(k8bubble(k8pick(q.k,q.v),q.mood)){K8R.q=null;K8R.last=Date.now();const d=k8rDay();d.n++;store.set('k8rd',K8R.day)}},700);
/* ce qui déclenche une réaction */
const k8reps=()=>K.c.reduce((a,c)=>{const f=fState(c);return a+(f&&f.r||0)},0);
const k8qn=()=>QZ.q.reduce((a,x)=>a+(x.n||0),0);
let k8prev={s:S.length,reps:k8reps(),qn:k8qn(),due:K.c.filter(c=>!c.del&&(c.due||0)<k8endDay()).length};
(()=>{const ss=store.set.bind(store);store.set=(k,v)=>{const r=ss(k,v);if(!K8R.on||(k!=='sess'&&k!=='cards'&&k!=='quiz'))return r;
  try{const d=k8rDay();
    if(k==='sess'&&S.length>k8prev.s){const o=S[S.length-1];
      if(o.ok===false)k8react('k8r_ab',{},'soft');
      else{const m=Math.round((o.d||0)/60);if(m>=5){const st=streak();if(st>=2&&!d.ms.includes('st'+st)){d.ms.push('st'+st);k8react('k8r_st',{n:st})}else k8react('k8r_s',{m})}}}
    if(k==='cards'){const reps=k8reps(),due=K.c.filter(c=>!c.del&&(c.due||0)<k8endDay()).length;if(reps>k8prev.reps){d.fc+=reps-k8prev.reps;
        if(due===0&&k8prev.due>0&&!d.ms.includes('all')){d.ms.push('all');k8react('k8r_all',{},null,true)}
        else for(const m of [10,25,50,100])if(d.fc>=m&&!d.ms.includes('fc'+m)){d.ms.push('fc'+m);k8react('k8r_fc',{n:d.fc})}}
      k8prev.reps=reps;k8prev.due=due}
    if(k==='quiz'){const qn=k8qn();if(qn>k8prev.qn){d.qz+=qn-k8prev.qn;for(const m of [10,30,60])if(d.qz>=m&&!d.ms.includes('qz'+m)){d.ms.push('qz'+m);k8react('k8r_qz',{n:d.qz})}}k8prev.qn=qn}
    k8prev.s=S.length;ss('k8rd',K8R.day)}catch(e){}
  return r}})();
/* rappel J coché, planning ajouté */
document.addEventListener('click',e=>{const b=e.target.closest('#k8jL2 [data-dn]');if(b&&b.getAttribute('aria-pressed')==='false')setTimeout(()=>k8react('k8r_j',{}),50);
  const a=e.target.closest('#k8P [data-k8="add"]');if(a)setTimeout(()=>k8react('k8r_pl',{},null,true),400)},true);
/* un petit mot à l'ouverture, une fois par jour au plus */
setTimeout(()=>{const d=k8rDay();if(d.hi)return;d.hi=1;store.set('k8rd',K8R.day);
  const now=new Date(),ex=CAL.ev.filter(e=>e.ty==='exam'&&new Date(e.s)>now).sort((a,b)=>a.s<b.s?-1:1)[0];
  const dd=ex?Math.round((dayStart(new Date(ex.s))-dayStart(now))/864e5):99;
  if(dd===1)k8react('k8r_ex1',{e:ex.t},null,true);else if(dd<=7)k8react('k8r_ex',{n:dd,e:ex.t},null,true);
  else{const st=streak();if(st>=2)k8react('k8r_st',{n:st},null,true)}},3500);
/* le réglage, dans Réglages > Apparence, sous les animations */
(()=>{const fx=$('fxOn');if(!fx||$('k8rOn'))return;const l=document.createElement('label');l.className='chk';l.innerHTML=`<input type="checkbox" id="k8rOn"${K8R.on?' checked':''}><span data-k8l2="k8r_on"></span>`;l.querySelector('span').textContent=t('k8r_on');fx.closest('label').after(l);
  $('k8rOn').onchange=e=>{K8R.on=e.target.checked;store.set('k8rOn',K8R.on);if(!K8R.on){K8R.q=null;$('k8Bub')&&$('k8Bub').classList.remove('on')}};
  new MutationObserver(()=>{const s=document.querySelector('[data-k8l2]');if(s)s.textContent=t('k8r_on')}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})})();

/* ---------- 9. notifications des rappels J : le matin, puis à l'heure de chaque rappel ---------- */
const LK8n={
  fr:{k8n_on:'Me prévenir des rappels',k8n_at:'Résumé du matin à',k8n_web:'Kōro te prévient tant qu’il est ouvert, même en arrière-plan. Pour être prévenu partout, même app fermée : dans l’agenda, bouton « Google Agenda » → « Voir Kōro dans Google Agenda ».',k8n_mac:'Sur Mac, Kōro te prévient tant qu’il tourne, même dans la barre de menus.',k8n_no:'Ce navigateur ne sait pas afficher de notifications. Relie Google Agenda pour être prévenu.',k8n_denied:'Les notifications sont refusées. Autorise-les dans les réglages du navigateur ou du Mac.',k8n_t:'Rappels du jour',k8n_m:'À faire aujourd’hui ({n}) : {l}',k8n_now:'C’est l’heure : {l}'},
  en:{k8n_on:'Notify me about reminders',k8n_at:'Morning summary at',k8n_web:'Kōro notifies you while it’s open, even in the background. To be notified everywhere, even with the app closed: in the calendar, “Google Calendar” button → “See Kōro in Google Calendar”.',k8n_mac:'On Mac, Kōro notifies you while it runs, even in the menu bar.',k8n_no:'This browser can’t show notifications. Link Google Calendar to be notified.',k8n_denied:'Notifications are blocked. Allow them in your browser or Mac settings.',k8n_t:'Today’s reminders',k8n_m:'Due today ({n}): {l}',k8n_now:'Time for: {l}'},
  it:{k8n_on:'Avvisami dei promemoria',k8n_at:'Riepilogo del mattino alle',k8n_web:'Kōro ti avvisa finché è aperto, anche in background. Per essere avvisato ovunque, anche ad app chiusa: nel calendario, pulsante «Google Calendar» → «Vedi Kōro in Google Calendar».',k8n_mac:'Su Mac, Kōro ti avvisa finché è in funzione, anche nella barra dei menu.',k8n_no:'Questo browser non mostra notifiche. Collega Google Calendar per essere avvisato.',k8n_denied:'Le notifiche sono bloccate. Consentile nelle impostazioni del browser o del Mac.',k8n_t:'Promemoria di oggi',k8n_m:'Da fare oggi ({n}): {l}',k8n_now:'È ora: {l}'},
  ar:{k8n_on:'نبّهني بالتذكيرات',k8n_at:'ملخص الصباح الساعة',k8n_web:'ينبّهك Kōro ما دام مفتوحًا، حتى في الخلفية. لتصلك التنبيهات والتطبيق مغلق: التقويم ← تقويم Google ← «عرض Kōro في تقويم Google».',k8n_mac:'على Mac، ينبّهك Kōro ما دام يعمل، حتى في شريط القوائم.',k8n_no:'هذا المتصفح لا يعرض الإشعارات. اربط تقويم Google لتصلك التنبيهات.',k8n_denied:'الإشعارات مرفوضة. اسمح بها في إعدادات المتصفح أو Mac.',k8n_t:'تذكيرات اليوم',k8n_m:'{n} تذكيرات اليوم: {l}',k8n_now:'حان الوقت: {l}'},
  ru:{k8n_on:'Уведомлять о напоминаниях',k8n_at:'Утренняя сводка в',k8n_web:'Kōro уведомляет, пока открыт, даже в фоне. Чтобы получать уведомления при закрытом приложении: календарь → Google Календарь → «Kōro в Google Календаре».',k8n_mac:'На Mac Kōro уведомляет, пока работает, даже в строке меню.',k8n_no:'Этот браузер не показывает уведомления. Подключи Google Календарь.',k8n_denied:'Уведомления запрещены. Разреши их в настройках браузера или Mac.',k8n_t:'Напоминания на сегодня',k8n_m:'Сегодня напоминаний: {n} — {l}',k8n_now:'Пора: {l}'},
  zh:{k8n_on:'提醒我复习',k8n_at:'早间摘要时间',k8n_web:'Kōro 打开时（包括在后台）会提醒你。若想在应用关闭时也收到提醒：日历 → Google 日历 → “在 Google 日历中查看 Kōro”。',k8n_mac:'在 Mac 上，只要 Kōro 在运行（包括菜单栏），就会提醒你。',k8n_no:'此浏览器无法显示通知。请关联 Google 日历来接收提醒。',k8n_denied:'通知已被拒绝。请在浏览器或 Mac 设置中允许。',k8n_t:'今日提醒',k8n_m:'今天有 {n} 个提醒：{l}',k8n_now:'到时间了：{l}'},
  ja:{k8n_on:'リマインダーを通知する',k8n_at:'朝のまとめの時刻',k8n_web:'Kōro が開いている間（バックグラウンドでも）通知します。閉じていても通知を受けるには：カレンダー → Google カレンダー →「Google カレンダーで Kōro を見る」。',k8n_mac:'Mac では、Kōro が動いている間（メニューバーでも）通知します。',k8n_no:'このブラウザは通知を表示できません。Google カレンダーを連携してください。',k8n_denied:'通知が拒否されています。ブラウザまたは Mac の設定で許可してください。',k8n_t:'今日のリマインダー',k8n_m:'今日のリマインダー {n} 件：{l}',k8n_now:'時間です：{l}'}
};
for(const k in LK8n)if(L[k])Object.assign(L[k],LK8n[k]);
const K8N=Object.assign({on:false,at:'08:00',sent:{},day:''},store.get('k8n',{}));
const k8nSave=()=>store.set('k8n',K8N);
const k8nWeb=()=>'Notification' in window;
const k8nHint=()=>isApp()?t('k8n_mac'):k8nWeb()?t('k8n_web'):t('k8n_no');
const k8nAsk=async()=>{try{if(isApp()){if(FX.perm.notifications==='granted')return true;const p=await D.permissions.request(['notifications']);FX.perm=Object.assign(FX.perm||{},p);return p.notifications==='granted'}
  if(!k8nWeb())return false;if(Notification.permission==='granted')return true;return (await Notification.requestPermission())==='granted'}catch(e){return false}};
const k8nShow=async(title,body,tag)=>{try{if(isApp()){if(FX.perm.notifications==='granted')await D.notification.show({body:(title+' · '+body).slice(0,300)});return}
  if(!k8nWeb()||Notification.permission!=='granted')return;
  const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration().catch(()=>null);
  if(reg&&reg.showNotification)await reg.showNotification(title,{body,tag,icon:'icon-512.png',badge:'icon-180.png',data:{k8:'j'}});
  else{const n=new Notification(title,{body,tag,icon:'icon-512.png'});n.onclick=()=>{window.focus();show('cal');k8jOpen();n.close()}}}catch(e){}};
const k8nTick=(force)=>{if(!K8N.on)return;const now=new Date(),today=ymd(now),nm=now.getHours()*60+now.getMinutes();let ch=false;
  if(K8N.day!==today){K8N.day=today;K8N.sent={};ch=true}
  const todays=CAL.ev.filter(e=>e.jm&&!e.dn&&e.s.slice(0,10)===today).sort((a,b)=>a.s<b.s?-1:1);
  const[h,m]=(K8N.at||'08:00').split(':').map(Number);
  /* le résumé du matin : à l'heure choisie, ou dès l'ouverture si on l'a passée */
  if(todays.length&&!K8N.sent.am&&nm>=h*60+m){K8N.sent.am=1;ch=true;const l=todays.map(e=>e.t).slice(0,4).join(', ')+(todays.length>4?'…':'');k8nShow(t('k8n_t'),t('k8n_m',{n:todays.length,l}),'k8am')}
  /* à l'heure de chaque rappel (jusqu'à 30 min après, pas avant) */
  todays.forEach(e=>{const st=new Date(e.s);if(!K8N.sent[e.id]&&now>=st&&now-st<30*6e4){K8N.sent[e.id]=1;ch=true;k8nShow(t('k8n_t'),t('k8n_now',{l:e.t}),'k8'+e.id)}});
  if(ch)k8nSave()};
setInterval(k8nTick,30e3);setTimeout(k8nTick,5e3);
/* clic sur une notification (service worker) : on ouvre la méthode des J */
navigator.serviceWorker&&navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.k8==='j'){show('cal');k8jOpen()}});
if(new URLSearchParams(location.search).get('k8')==='j')setTimeout(()=>{show('cal');k8jOpen()},600);

/* ---------- 10. fenêtre d'offres : entrée en cascade, bascule annuel/mensuel, choix d'une offre ---------- */
const K8PL={open:false,per:null,sel:null};
const k8plPick=(card,burst)=>{const w=$('proW');K8PL.sel=card.dataset.id;
  w.querySelectorAll('.pln').forEach(c=>{c.classList.toggle('k8sel',c===card);c.setAttribute('aria-pressed',c===card)});
  if(!burst)return;card.classList.remove('k8pick');void card.offsetWidth;card.classList.add('k8pick');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  for(let i=0;i<7;i++){const s=document.createElement('i');s.className='k8spark k8in';s.style.left=(12+Math.random()*76)+'%';s.style.top=(10+Math.random()*30)+'px';s.style.setProperty('--dx',(Math.random()*44-22).toFixed(0)+'px');s.style.animationDelay=(i*.05)+'s';card.appendChild(s);setTimeout(()=>s.remove(),1400)}};
new MutationObserver(()=>{const w=$('proW');if(!w.querySelector('.plns'))return;
  const fresh=!K8PL.open,old=K8PL.per,per=PL.per;K8PL.open=true;K8PL.per=per;
  w.classList.toggle('k8plin',fresh);if(fresh)setTimeout(()=>w.classList.remove('k8plin'),900);
  /* pastille qui glisse d'une durée à l'autre */
  const bill=w.querySelector('.bill');if(bill){const bs=[...bill.querySelectorAll('button')],to=bs.find(b=>b.dataset.per===per),from=bs.find(b=>b.dataset.per===old)||to;
    if(to){const i=document.createElement('span');i.className='k8bi';i.setAttribute('aria-hidden','true');bill.prepend(i);bill.classList.add('k8b');
      const put=b=>{i.style.width=b.offsetWidth+'px';i.style.transform=`translateX(${b.offsetLeft-4}px)`};
      i.style.transition='none';put(from);void i.offsetWidth;i.style.transition='';put(to)}}
  if(old&&old!==per)w.querySelectorAll('.pln .pr b').forEach((b,n)=>{b.classList.add('k8flip');b.style.animationDelay=(n*45)+'ms'});
  const keep=K8PL.sel&&w.querySelector(`.pln[data-id="${K8PL.sel}"]`);if(keep)k8plPick(keep,false)}).observe($('proW'),{childList:true});
$('proDlg').addEventListener('close',()=>{K8PL.open=false;K8PL.per=null;K8PL.sel=null});
$('proW').addEventListener('click',e=>{const c=e.target.closest('.pln');if(!c)return;
  if(e.target.closest('a,button')){c.classList.remove('k8go');void c.offsetWidth;c.classList.add('k8go');if(K8PL.sel!==c.dataset.id)k8plPick(c,true);return}
  if(K8PL.sel!==c.dataset.id)k8plPick(c,true)});
$('proW').addEventListener('keydown',e=>{const c=e.target.classList&&e.target.classList.contains('pln')?e.target:null;if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();k8plPick(c,true)}});

/* ---------- 11. réglage des animations (Windows coupe souvent les « effets d'animation ») ---------- */
const LK8m={fr:{k8m_t:'Animations',k8m_auto:'Automatique',k8m_full:'Toujours',k8m_soft:'Réduites',k8m_h:'Kōro a les mêmes animations sur Mac, Windows, Linux et téléphone. Choisis « Réduites » si les mouvements te gênent.'},
  en:{k8m_t:'Animations',k8m_auto:'Automatic',k8m_full:'Always',k8m_soft:'Reduced',k8m_h:'Kōro has the same animations on Mac, Windows, Linux and phones. Choose “Reduced” if motion bothers you.'},
  it:{k8m_t:'Animazioni',k8m_auto:'Automatiche',k8m_full:'Sempre',k8m_soft:'Ridotte',k8m_h:'Kōro ha le stesse animazioni su Mac, Windows, Linux e telefono. Scegli «Ridotte» se il movimento ti dà fastidio.'},
  ar:{k8m_t:'الحركات',k8m_auto:'تلقائي',k8m_full:'دائمًا',k8m_soft:'مخفّفة',k8m_h:'لدى Kōro الحركات نفسها على Mac وWindows وLinux والهاتف. اختر «مخفّفة» إذا كانت الحركة تزعجك.'},
  ru:{k8m_t:'Анимации',k8m_auto:'Авто',k8m_full:'Всегда',k8m_soft:'Меньше',k8m_h:'В Kōro одинаковые анимации на Mac, Windows, Linux и телефоне. Выбери «Меньше», если движение мешает.'},
  zh:{k8m_t:'动画',k8m_auto:'自动',k8m_full:'始终',k8m_soft:'减少',k8m_h:'Kōro 在 Mac、Windows、Linux 和手机上的动画都一样。如果动态效果让你不适，请选择“减少”。'},
  ja:{k8m_t:'アニメーション',k8m_auto:'自動',k8m_full:'常に',k8m_soft:'控えめ',k8m_h:'Kōro のアニメーションは Mac・Windows・Linux・スマホで同じです。動きが気になるときは「控えめ」を選んでください。'}};
for(const k in LK8m)if(L[k])Object.assign(L[k],LK8m[k]);
const K8MO=window.K8MOT||{mode:'auto',eff:'full',sys:false};
/* les règles « moins d'animations » des feuilles de style : coupées (Toujours / doux), ou imposées (Réduites) */
const k8motApply=()=>{const m=K8MO.mode,eff=m==='soft'?'soft':'full';K8MO.eff=eff;
  document.documentElement.classList.toggle('k8gentle',eff==='gentle');
  const walk=rules=>{for(const r of rules){if(typeof CSSMediaRule!=='undefined'&&r instanceof CSSMediaRule){const txt=r._k8||r.media.mediaText;if(/prefers-reduced-motion\s*:\s*reduce/.test(txt)){r._k8=txt;try{r.media.mediaText=eff==='soft'?'all':'not all'}catch(e){}continue}}if(r.cssRules)walk(r.cssRules)}};
  for(const sh of document.styleSheets){try{walk(sh.cssRules)}catch(e){}}};
k8motApply();
(()=>{const ref=$('k8rOn')&&$('k8rOn').closest('label');if(!ref||$('k8mSel'))return;const w=document.createElement('label');w.className='k8mrow';
  w.innerHTML=`<span>${esc(t('k8m_t'))}</span><select id="k8mSel"><option value="auto">${esc(t('k8m_auto'))}</option><option value="full">${esc(t('k8m_full'))}</option><option value="soft">${esc(t('k8m_soft'))}</option></select>`;
  const h=document.createElement('p');h.className='k8hint k8mh';h.textContent=t('k8m_h');ref.after(w,h);$('k8mSel').value=K8MO.mode;
  /* l'ancienne case « Réduire les animations » devient le choix « Réduites » */
  const old=$('calmOn')&&$('calmOn').closest('label');if(old)old.hidden=true;
  if(store.get('calm',false)&&K8MO.mode!=='soft'){K8MO.mode='soft';store.set('motion','soft');k8motApply()}
  $('k8mSel').value=K8MO.mode;
  $('k8mSel').onchange=e=>{K8MO.mode=e.target.value;store.set('motion',K8MO.mode);const c=K8MO.mode==='soft';store.set('calm',c);document.body.classList.toggle('calm',c);if($('calmOn'))$('calmOn').checked=c;k8motApply()}})();

/* ---------- 12. liens légaux dans la fenêtre des offres ---------- */
const LK8l={fr:{k8_legal:'En t’abonnant, tu acceptes les',k8_cgv:'conditions de vente',k8_conf:'Confidentialité'},en:{k8_legal:'By subscribing, you accept the',k8_cgv:'terms of sale',k8_conf:'Privacy'},it:{k8_legal:'Abbonandoti accetti le',k8_cgv:'condizioni di vendita',k8_conf:'Privacy'},ar:{k8_legal:'باشتراكك، أنت توافق على',k8_cgv:'شروط البيع',k8_conf:'الخصوصية'},ru:{k8_legal:'Оформляя подписку, ты принимаешь',k8_cgv:'условия продажи',k8_conf:'Конфиденциальность'},zh:{k8_legal:'订阅即表示你接受',k8_cgv:'销售条款',k8_conf:'隐私'},ja:{k8_legal:'購読すると次に同意したことになります：',k8_cgv:'販売条件',k8_conf:'プライバシー'}};
for(const k in LK8l)if(L[k])Object.assign(L[k],LK8l[k]);
