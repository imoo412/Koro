/* ================= v6 lot 9 : onboarding (4 écrans passables) et bulles d'aide ================= */
const LOB={
  fr:{ob_skip:'Passer',ob_next:'Continuer',ob_back:'Retour',ob_step:'Étape {i} sur {n}',
    ob1_t:'Tu es…',ob1_d:'Kōro adapte tes matières et ses exemples à tes études.',ob_l:'Collège|Lycée|Prépa|Université|BTS ou BUT|École (ingé, commerce…)|Autre',
    ob2_t:'Ton Kōro, à ton goût',ob2_d:'Tu peux tout changer plus tard dans Réglages.',ob_thm:'Thème',ob_pg:'Ta progression',ob_pgg:'Jardin',ob_pgc:'Ville',ob_pggd:'Un arbre pousse à chaque session.',ob_pgcd:'Un bâtiment par heure de travail, un quartier par matière.',
    ob3_t:'Tes matières',ob3_d:'Touche pour retirer ou ajouter. Tu les retrouves partout : agenda, cours, fiches, statistiques.',ob_add:'Ajouter une matière',ob_addb:'Ajouter',ob_min:'Garde au moins une matière.',
    ob4_t:'Prêt ? Essaie 5 minutes',ob4_d:'Une première session courte, juste pour voir. Tu peux la mettre en pause à tout moment.',ob_go:'Lancer 5 minutes',ob_later:'Plus tard',ob_bye:'C’est parti. Bon travail !',
    tip_ok:'Compris',
    tip_home:'Ta journée en un coup d’œil : prochain cours, focus, révisions et 3 tâches du jour.',
    tip_subj:'Chaque matière regroupe ses cours, fiches, examens et ton temps de travail.',
    tip_docs:'Importe un PDF de cours : tu peux l’annoter, et Kōro peut en tirer des fiches et des quiz.',
    tip_cards:'Note chaque fiche de « À revoir » à « Facile » : Kōro la reprogramme au bon moment.',
    tip_quiz:'Choisis un mode en haut : Chrono, Vrai ou faux, Texte à trous, ou lance un Examen blanc.',
    tip_cal:'Ajoute tes cours et tes examens. Un examen peut créer tout seul ses séances de révision.',
    tip_todo:'Écris naturellement : « DM maths vendredi 18h #Maths !1 ». Kōro comprend la date, la matière et la priorité.',
    tip_proj:'Un projet regroupe des tâches, une échéance et un cours lié, avec sa barre de progression.',
    tip_pomo:'25 minutes de travail, 5 de pause. Les réglages des durées sont dans le menu Réglages.',
    tip_garden:'Chaque session terminée fait pousser ta progression. Rien ne disparaît si tu rates un jour.',
    tip_goals:'Fixe un objectif par jour ou par semaine, et même par matière.',
    tip_hist:'Toutes tes sessions, jour par jour. Plus la case est foncée, plus tu as travaillé.',
    tip_amb:'Choisis un fond sonore pour te concentrer : pluie, café, feu de bois…'},
  en:{ob_skip:'Skip',ob_next:'Continue',ob_back:'Back',ob_step:'Step {i} of {n}',
    ob1_t:'You’re in…',ob1_d:'Kōro fits your subjects and examples to your studies.',ob_l:'Middle school|High school|Prep class|University|Vocational / technical|Engineering or business school|Other',
    ob2_t:'Make Kōro yours',ob2_d:'You can change all of this later in Settings.',ob_thm:'Theme',ob_pg:'Your progress',ob_pgg:'Garden',ob_pgc:'City',ob_pggd:'A tree grows with every session.',ob_pgcd:'One building per hour of work, one district per subject.',
    ob3_t:'Your subjects',ob3_d:'Tap to remove or add. They show up everywhere: calendar, courses, cards, stats.',ob_add:'Add a subject',ob_addb:'Add',ob_min:'Keep at least one subject.',
    ob4_t:'Ready? Try 5 minutes',ob4_d:'A short first session, just to see. You can pause any time.',ob_go:'Start 5 minutes',ob_later:'Later',ob_bye:'Off you go. Good work!',
    tip_ok:'Got it',
    tip_home:'Your day at a glance: next class, focus, reviews and 3 tasks for today.',
    tip_subj:'Each subject gathers its courses, cards, exams and your study time.',
    tip_docs:'Import a course PDF: you can annotate it, and Kōro can turn it into cards and quizzes.',
    tip_cards:'Rate each card from “Again” to “Easy”: Kōro brings it back at the right time.',
    tip_quiz:'Pick a mode at the top: Timed, True or false, Fill the gap, or start a Mock exam.',
    tip_cal:'Add your classes and exams. An exam can create its own revision sessions.',
    tip_todo:'Just type: “Maths homework friday 6pm #Maths !1”. Kōro gets the date, subject and priority.',
    tip_proj:'A project groups tasks, a deadline and a linked course, with a progress bar.',
    tip_pomo:'25 minutes of work, 5 of rest. Change the lengths in Settings.',
    tip_garden:'Every finished session adds to your progress. Nothing disappears if you miss a day.',
    tip_goals:'Set a daily or weekly goal, even one per subject.',
    tip_hist:'All your sessions, day by day. The darker the square, the more you worked.',
    tip_amb:'Pick a background sound to focus: rain, café, fireplace…'},
  it:{ob_skip:'Salta',ob_next:'Continua',ob_back:'Indietro',ob_step:'Passo {i} di {n}',
    ob1_t:'Frequenti…',ob1_d:'Kōro adatta materie ed esempi ai tuoi studi.',ob_l:'Scuola media|Liceo / superiori|Corso preparatorio|Università|ITS / istituto tecnico|Politecnico o business school|Altro',
    ob2_t:'Kōro a modo tuo',ob2_d:'Puoi cambiare tutto più tardi nelle Impostazioni.',ob_thm:'Tema',ob_pg:'I tuoi progressi',ob_pgg:'Giardino',ob_pgc:'Città',ob_pggd:'Un albero cresce a ogni sessione.',ob_pgcd:'Un edificio per ora di studio, un quartiere per materia.',
    ob3_t:'Le tue materie',ob3_d:'Tocca per togliere o aggiungere. Le ritrovi ovunque: agenda, corsi, schede, statistiche.',ob_add:'Aggiungi una materia',ob_addb:'Aggiungi',ob_min:'Tieni almeno una materia.',
    ob4_t:'Pronto? Prova 5 minuti',ob4_d:'Una prima sessione breve, solo per provare. Puoi metterla in pausa quando vuoi.',ob_go:'Avvia 5 minuti',ob_later:'Più tardi',ob_bye:'Si parte. Buono studio!',
    tip_ok:'Ho capito',
    tip_home:'La tua giornata a colpo d’occhio: prossima lezione, focus, ripassi e 3 attività.',
    tip_subj:'Ogni materia raccoglie corsi, schede, esami e il tuo tempo di studio.',
    tip_docs:'Importa un PDF del corso: puoi annotarlo e Kōro può ricavarne schede e quiz.',
    tip_cards:'Valuta ogni scheda da «Da rivedere» a «Facile»: Kōro la ripropone al momento giusto.',
    tip_quiz:'Scegli una modalità in alto: A tempo, Vero o falso, Completa, o avvia una Simulazione d’esame.',
    tip_cal:'Aggiungi lezioni ed esami. Un esame può creare da solo le sessioni di ripasso.',
    tip_todo:'Scrivi come parli: «compito mate venerdì 18 #Maths !1». Kōro capisce data, materia e priorità.',
    tip_proj:'Un progetto raccoglie attività, una scadenza e un corso collegato, con la barra di avanzamento.',
    tip_pomo:'25 minuti di studio, 5 di pausa. Cambia le durate nelle Impostazioni.',
    tip_garden:'Ogni sessione completata fa crescere i tuoi progressi. Niente sparisce se salti un giorno.',
    tip_goals:'Fissa un obiettivo giornaliero o settimanale, anche per materia.',
    tip_hist:'Tutte le sessioni, giorno per giorno. Più la casella è scura, più hai studiato.',
    tip_amb:'Scegli un suono di sottofondo: pioggia, caffè, camino…'},
  ar:{ob_skip:'تخطَّ',ob_next:'متابعة',ob_back:'رجوع',ob_step:'الخطوة {i} من {n}',
    ob1_t:'أنت في…',ob1_d:'يكيّف Kōro موادك وأمثلته حسب دراستك.',ob_l:'المرحلة الإعدادية|المرحلة الثانوية|الأقسام التحضيرية|الجامعة|تكوين مهني أو تقني|مدرسة هندسة أو تجارة|أخرى',
    ob2_t:'Kōro على ذوقك',ob2_d:'يمكنك تغيير كل شيء لاحقًا من الإعدادات.',ob_thm:'المظهر',ob_pg:'تقدّمك',ob_pgg:'حديقة',ob_pgc:'مدينة',ob_pggd:'تنمو شجرة مع كل جلسة.',ob_pgcd:'مبنى لكل ساعة عمل، وحيّ لكل مادة.',
    ob3_t:'موادك',ob3_d:'المس للحذف أو الإضافة. تجدها في كل مكان: الجدول، الدروس، البطاقات، الإحصاءات.',ob_add:'أضف مادة',ob_addb:'إضافة',ob_min:'احتفظ بمادة واحدة على الأقل.',
    ob4_t:'جاهز؟ جرّب 5 دقائق',ob4_d:'جلسة أولى قصيرة للتجربة فقط. يمكنك إيقافها مؤقتًا في أي وقت.',ob_go:'ابدأ 5 دقائق',ob_later:'لاحقًا',ob_bye:'هيا بنا. بالتوفيق!',
    tip_ok:'فهمت',
    tip_home:'يومك في لمحة: الحصة القادمة، التركيز، المراجعات و3 مهام لليوم.',
    tip_subj:'كل مادة تجمع دروسها وبطاقاتها وامتحاناتها ووقت عملك.',
    tip_docs:'استورد ملف PDF لدرس: يمكنك التعليق عليه، ويمكن لـ Kōro استخراج بطاقات واختبارات منه.',
    tip_cards:'قيّم كل بطاقة من «أعد» إلى «سهل»: يعيدها Kōro في الوقت المناسب.',
    tip_quiz:'اختر وضعًا في الأعلى: بالتوقيت، صح أم خطأ، املأ الفراغ، أو ابدأ امتحانًا تجريبيًا.',
    tip_cal:'أضف حصصك وامتحاناتك. يمكن للامتحان أن ينشئ جلسات المراجعة تلقائيًا.',
    tip_todo:'اكتب بشكل طبيعي مع التاريخ و#المادة و!الأولوية، ويفهمها Kōro.',
    tip_proj:'يجمع المشروع مهام وموعدًا نهائيًا ودرسًا مرتبطًا، مع شريط تقدّم.',
    tip_pomo:'25 دقيقة عمل و5 دقائق راحة. غيّر المدد من الإعدادات.',
    tip_garden:'كل جلسة مكتملة تُنمّي تقدّمك. لا يختفي شيء إن فاتك يوم.',
    tip_goals:'حدّد هدفًا يوميًا أو أسبوعيًا، وحتى لكل مادة.',
    tip_hist:'كل جلساتك يومًا بيوم. كلما كان المربع أغمق، عملت أكثر.',
    tip_amb:'اختر صوتًا في الخلفية للتركيز: مطر، مقهى، موقد…'},
  ru:{ob_skip:'Пропустить',ob_next:'Далее',ob_back:'Назад',ob_step:'Шаг {i} из {n}',
    ob1_t:'Где ты учишься?',ob1_d:'Kōro подберёт предметы и примеры под твою учёбу.',ob_l:'Средняя школа|Старшая школа|Подготовительные курсы|Университет|Колледж / техникум|Инженерная или бизнес-школа|Другое',
    ob2_t:'Kōro на твой вкус',ob2_d:'Всё можно изменить позже в настройках.',ob_thm:'Тема',ob_pg:'Твой прогресс',ob_pgg:'Сад',ob_pgc:'Город',ob_pggd:'С каждой сессией растёт дерево.',ob_pgcd:'Здание за каждый час работы, район для каждого предмета.',
    ob3_t:'Твои предметы',ob3_d:'Нажми, чтобы убрать или добавить. Они будут везде: расписание, курсы, карточки, статистика.',ob_add:'Добавить предмет',ob_addb:'Добавить',ob_min:'Оставь хотя бы один предмет.',
    ob4_t:'Готов? Попробуй 5 минут',ob4_d:'Короткая первая сессия, просто попробовать. Можно поставить на паузу в любой момент.',ob_go:'Начать 5 минут',ob_later:'Позже',ob_bye:'Вперёд. Удачной работы!',
    tip_ok:'Понятно',
    tip_home:'Твой день одним взглядом: следующее занятие, фокус, повторение и 3 задачи.',
    tip_subj:'В каждом предмете — его курсы, карточки, экзамены и твоё время работы.',
    tip_docs:'Загрузи PDF курса: его можно размечать, а Kōro сделает из него карточки и тесты.',
    tip_cards:'Оценивай карточку от «Снова» до «Легко»: Kōro вернёт её в нужный момент.',
    tip_quiz:'Выбери режим сверху: На время, Верно или нет, Пропуск, или начни Пробный экзамен.',
    tip_cal:'Добавь занятия и экзамены. Экзамен сам создаст сессии повторения.',
    tip_todo:'Пиши как обычно: дата, #предмет и !приоритет — Kōro всё поймёт.',
    tip_proj:'Проект объединяет задачи, срок и связанный курс, с полосой прогресса.',
    tip_pomo:'25 минут работы, 5 отдыха. Длительность меняется в настройках.',
    tip_garden:'Каждая завершённая сессия добавляет прогресс. Ничего не пропадает, если пропустишь день.',
    tip_goals:'Поставь цель на день или неделю, даже для каждого предмета.',
    tip_hist:'Все сессии по дням. Чем темнее клетка, тем больше ты работал.',
    tip_amb:'Выбери фоновый звук: дождь, кафе, камин…'},
  zh:{ob_skip:'跳过',ob_next:'继续',ob_back:'返回',ob_step:'第 {i} 步，共 {n} 步',
    ob1_t:'你在读…',ob1_d:'Kōro 会根据你的学业调整科目和示例。',ob_l:'初中|高中|预科|大学|职业 / 技术院校|工程或商学院|其他',
    ob2_t:'打造你的 Kōro',ob2_d:'之后都可以在设置中修改。',ob_thm:'主题',ob_pg:'你的进度',ob_pgg:'花园',ob_pgc:'城市',ob_pggd:'每完成一次专注就长出一棵树。',ob_pgcd:'每学习一小时建一栋楼，每个科目一个街区。',
    ob3_t:'你的科目',ob3_d:'点按可移除或添加。它们会出现在日程、课程、卡片和统计中。',ob_add:'添加科目',ob_addb:'添加',ob_min:'至少保留一个科目。',
    ob4_t:'准备好了吗？试试 5 分钟',ob4_d:'先来一次简短的专注，随时可以暂停。',ob_go:'开始 5 分钟',ob_later:'稍后',ob_bye:'开始吧，加油！',
    tip_ok:'知道了',
    tip_home:'一眼看到今天：下一节课、专注、复习和今天的 3 个任务。',
    tip_subj:'每个科目汇集它的课程、卡片、考试和你的学习时间。',
    tip_docs:'导入课程 PDF：可以批注，Kōro 还能生成卡片和测验。',
    tip_cards:'从“重来”到“简单”为每张卡片评分：Kōro 会在合适的时间再次出现。',
    tip_quiz:'在顶部选择模式：限时、判断对错、填空，或开始模拟考试。',
    tip_cal:'添加课程和考试。考试可以自动生成复习时段。',
    tip_todo:'自然地输入：日期、#科目、!优先级，Kōro 都能识别。',
    tip_proj:'项目汇集任务、截止日期和相关课程，并显示进度条。',
    tip_pomo:'学习 25 分钟，休息 5 分钟。时长可在设置中修改。',
    tip_garden:'每完成一次专注都会增加进度。错过一天也不会失去任何东西。',
    tip_goals:'设定每日或每周目标，也可以按科目设定。',
    tip_hist:'按天查看所有专注。格子越深，学得越多。',
    tip_amb:'选择背景声音帮助专注：雨声、咖啡馆、壁炉…'},
  ja:{ob_skip:'スキップ',ob_next:'次へ',ob_back:'戻る',ob_step:'ステップ {i} / {n}',
    ob1_t:'あなたは…',ob1_d:'Kōro が科目や例をあなたの学校に合わせます。',ob_l:'中学校|高校|予備校|大学|専門学校 / 高専|工学系・ビジネス系の学校|その他',
    ob2_t:'自分好みの Kōro に',ob2_d:'あとから設定でいつでも変えられます。',ob_thm:'テーマ',ob_pg:'あなたの進み具合',ob_pgg:'庭',ob_pgc:'街',ob_pggd:'セッションごとに木が育ちます。',ob_pgcd:'1 時間ごとに建物がひとつ、科目ごとに街区がひとつ。',
    ob3_t:'あなたの科目',ob3_d:'タップで外したり追加したりできます。予定、授業、カード、統計で使われます。',ob_add:'科目を追加',ob_addb:'追加',ob_min:'科目を 1 つ以上残してください。',
    ob4_t:'準備はいい？ 5 分だけ試そう',ob4_d:'まずは短いセッションで。いつでも一時停止できます。',ob_go:'5 分スタート',ob_later:'あとで',ob_bye:'さあ始めよう。がんばって！',
    tip_ok:'わかった',
    tip_home:'今日をひと目で：次の授業、集中、復習、今日の 3 つのタスク。',
    tip_subj:'科目ごとに授業、カード、試験、学習時間がまとまっています。',
    tip_docs:'授業の PDF を読み込むと、書き込みができ、Kōro がカードやクイズを作れます。',
    tip_cards:'各カードを「もう一度」から「簡単」で評価すると、Kōro がちょうどよい時に出します。',
    tip_quiz:'上でモードを選択：時間制限、正誤、穴埋め、または模擬試験。',
    tip_cal:'授業と試験を追加しましょう。試験から復習の時間を自動で作れます。',
    tip_todo:'普段どおりに入力：日付、#科目、!優先度を Kōro が読み取ります。',
    tip_proj:'プロジェクトはタスク、締め切り、関連する授業を進み具合のバーとともにまとめます。',
    tip_pomo:'25 分集中、5 分休憩。時間は設定で変えられます。',
    tip_garden:'セッションを終えるたびに進み具合が増えます。1 日休んでも何も消えません。',
    tip_goals:'1 日または 1 週間の目標を、科目ごとにも設定できます。',
    tip_hist:'すべてのセッションを日ごとに。濃いマスほどたくさん学習した日です。',
    tip_amb:'集中のための環境音を選ぼう：雨、カフェ、暖炉…'}
};
for(const k in LOB)if(L[k])Object.assign(L[k],LOB[k]);

/* niveaux et matières proposées (fr, en, it) ; sinon la liste par défaut de la langue */
const OB_LV=['col','lyc','pre','uni','bts','eco','aut'];
const OB_SUB={
  fr:{col:'Maths|Français|Histoire-Géo|SVT|Physique-Chimie|Anglais|Espagnol|Technologie',lyc:'Maths|Physique-Chimie|SVT|Français|Philosophie|Histoire-Géo|Anglais|SES',pre:'Maths|Physique|Chimie|SI|Informatique|Français-Philo|Anglais',
    uni:'UE 1|UE 2|UE 3|UE 4|Langue|Méthodologie',bts:'Enseignement pro|Culture générale|Anglais|Maths|Économie-Droit|Stage',eco:'Maths|Finance|Marketing|Informatique|Management|Langues|Projet'},
  en:{col:'Maths|English|History|Geography|Science|French|Art',lyc:'Maths|Physics|Chemistry|Biology|English|History|Economics',pre:'Maths|Physics|Chemistry|Engineering|Computer science|Essay|English',
    uni:'Module 1|Module 2|Module 3|Module 4|Language|Study skills',bts:'Core course|General studies|English|Maths|Business law|Internship',eco:'Maths|Finance|Marketing|Computer science|Management|Languages|Project'},
  it:{col:'Matematica|Italiano|Storia|Geografia|Scienze|Inglese|Tecnologia',lyc:'Matematica|Fisica|Chimica|Biologia|Italiano|Storia|Filosofia|Inglese',pre:'Matematica|Fisica|Chimica|Informatica|Inglese|Logica',
    uni:'Esame 1|Esame 2|Esame 3|Esame 4|Lingua|Metodo di studio',bts:'Materia professionale|Cultura generale|Inglese|Matematica|Economia|Tirocinio',eco:'Matematica|Finanza|Marketing|Informatica|Management|Lingue|Progetto'}};
const obSubs=lv=>{const s=(OB_SUB[lang]||{})[lv];return(s||t('subj_def')).split('|').filter(Boolean)};

/* qui voit l'onboarding : seulement une vraie première ouverture */
const OB={i:0,lv:store.get('lvl',''),pick:[],extra:[]};
const obDone=()=>store.get('ob',false)||!!localStorage.getItem('koro.welcomed')||!!localStorage.getItem('pomo.sess')||!!localStorage.getItem('pomo.subj');
if(!obDone())window.__obPending=true;else if(!store.get('ob',false))store.set('ob',true);

const obDlg=document.createElement('dialog');obDlg.id='obDlg';obDlg.className='obd';obDlg.setAttribute('aria-labelledby','obT');document.body.appendChild(obDlg);
const OB_N=4;
const obPrev=()=>`<div class="obprev" aria-hidden="true">${PG==='city'
  ?'<svg viewBox="0 0 120 60"><path d="M0 52h120" class="g"/><rect x="14" y="26" width="16" height="26" rx="1.5"/><rect x="34" y="14" width="18" height="38" rx="1.5" class="b"/><rect x="56" y="32" width="14" height="20" rx="1.5"/><rect x="74" y="20" width="20" height="32" rx="1.5" class="b"/><rect x="98" y="36" width="12" height="16" rx="1.5"/></svg>'
  :'<svg viewBox="0 0 120 60"><path d="M0 52h120" class="g"/><path d="M28 52V38" class="t"/><circle cx="28" cy="32" r="10" class="b"/><path d="M60 52V30" class="t"/><path d="M60 10l14 22H46z" class="b"/><path d="M92 52V40" class="t"/><circle cx="92" cy="35" r="7"/></svg>'}</div>`;
const obDraw=()=>{const i=OB.i,dots=`<div class="obdots" role="img" aria-label="${esc(t('ob_step',{i:i+1,n:OB_N}))}">${Array.from({length:OB_N},(_,k)=>`<i class="${k===i?'on':k<i?'done':''}"></i>`).join('')}</div>`;
  const head=`<div class="obtop">${dots}${i<OB_N-1?`<button class="lnk" data-ob="skip">${esc(t('ob_skip'))}</button>`:''}</div>`;
  let body='',foot='';
  if(i===0){const lv=t('ob_l').split('|');body=`<h2 id="obT">${esc(t('ob1_t'))}</h2><p class="lbl">${esc(t('ob1_d'))}</p><div class="oblv" role="radiogroup" aria-labelledby="obT">${OB_LV.map((k,j)=>`<button type="button" role="radio" aria-checked="${OB.lv===k}" data-lv="${k}">${esc(lv[j]||k)}</button>`).join('')}</div>`;
    foot=`<span></span><button class="go" data-ob="next"${OB.lv?'':' disabled'}>${esc(t('ob_next'))}</button>`}
  else if(i===1){body=`<h2 id="obT">${esc(t('ob2_t'))}</h2><p class="lbl">${esc(t('ob2_d'))}</p>
      <h4>${esc(t('ob_thm'))}</h4><div class="seg obseg" role="radiogroup">${['dark','light','auto'].map(k=>`<button type="button" role="radio" data-th="${k}" aria-checked="${THM===k}" class="${THM===k?'on':''}">${esc(t('thm_'+k[0]))}</button>`).join('')}</div>
      <h4>${esc(t('ob_pg'))}</h4><div class="obpg" role="radiogroup">${['garden','city'].map(k=>`<button type="button" role="radio" data-pgo="${k}" aria-checked="${PG===k}"><b>${esc(t(k==='city'?'ob_pgc':'ob_pgg'))}</b><small>${esc(t(k==='city'?'ob_pgcd':'ob_pggd'))}</small></button>`).join('')}</div>${obPrev()}`;
    foot=`<button class="gh" data-ob="back">${esc(t('ob_back'))}</button><button class="go" data-ob="next">${esc(t('ob_next'))}</button>`}
  else if(i===2){const all=[...obSubs(OB.lv||'aut'),...OB.extra];body=`<h2 id="obT">${esc(t('ob3_t'))}</h2><p class="lbl">${esc(t('ob3_d'))}</p>
      <div class="obsub">${all.map((n,j)=>`<button type="button" aria-pressed="${OB.pick.includes(n)}" data-sb="${esc(n)}" style="--c:${SCOL[j%SCOL.length]}"><i></i>${esc(n)}</button>`).join('')}</div>
      <form class="obadd" data-ob="add"><input id="obIn" maxlength="40" placeholder="${esc(t('ob_add'))}" aria-label="${esc(t('ob_add'))}" autocomplete="off"><button class="gh sm">${esc(t('ob_addb'))}</button></form>`;
    foot=`<button class="gh" data-ob="back">${esc(t('ob_back'))}</button><button class="go" data-ob="next"${OB.pick.length?'':' disabled'}>${esc(t('ob_next'))}</button>`}
  else{body=`<div class="obgo"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26"/><path d="M32 18v14l9 6"/></svg><h2 id="obT">${esc(t('ob4_t'))}</h2><p class="lbl">${esc(t('ob4_d'))}</p></div>`;
    foot=`<button class="gh" data-ob="later">${esc(t('ob_later'))}</button><button class="go" data-ob="go">${esc(t('ob_go'))}</button>`}
  obDlg.innerHTML=`<div class="obw">${head}<div class="obb">${body}</div><div class="obf">${foot}</div></div>`;
  const f=obDlg.querySelector('[aria-checked="true"],.go:not([disabled])');if(f&&i!==2)f.focus({preventScroll:true})};
/* enregistrer les matières choisies (seulement à l'étape 3 franchie) */
const obSaveSubj=()=>{if(!OB.pick.length)return;const old=SUBJ.list;SUBJ.list=OB.pick.map((n,j)=>{const o=old.find(x=>x.n===n);return o||{id:'s'+Date.now().toString(36)+j,n,c:SCOL[j%SCOL.length]}});saveSubj();
  try{buildSubjEd();buildSubj()}catch(e){}};
const obEnd=go=>{store.set('ob',true);window.__obPending=false;if(obDlg.open)obDlg.close();
  if(go){show('timer');setT(300);if(!T.run)$('tGo').click();toast(t('ob_bye'))}
  else if(typeof drawHome==='function'){try{drawHome()}catch(e){}}
  /* ensuite seulement, la proposition de compte (si le serveur est configuré) */
  if(SY.on&&!SY.user&&!localStorage.getItem('koro.welcomed'))setTimeout(()=>{if(!SY.user&&!T.run)openAcc('up')},go?0:400);
  setTimeout(tipShow,go?1500:900)};
obDlg.addEventListener('click',e=>{const lv=e.target.closest('[data-lv]');
  if(lv){OB.lv=lv.dataset.lv;store.set('lvl',OB.lv);OB.pick=obSubs(OB.lv).slice();OB.extra=[];obDraw();return}
  const th=e.target.closest('[data-th]');if(th){const b=$('thmSeg').querySelector(`[data-t="${th.dataset.th}"]`);if(b)b.click();obDraw();return}
  const pg=e.target.closest('[data-pgo]');if(pg){const b=$('pgSet').querySelector(`[data-pg="${pg.dataset.pgo}"]`);if(b)b.click();obDraw();return}
  const sb=e.target.closest('[data-sb]');if(sb){const n=sb.dataset.sb;OB.pick=OB.pick.includes(n)?OB.pick.filter(x=>x!==n):[...OB.pick,n];if(!OB.pick.length)toast(t('ob_min'));obDraw();const nb=obDlg.querySelector(`[data-sb="${CSS.escape(n)}"]`);if(nb)nb.focus();return}
  const a=e.target.closest('button[data-ob]');if(!a)return;const k=a.dataset.ob;
  if(k==='next'){if(OB.i===2)obSaveSubj();OB.i=Math.min(OB_N-1,OB.i+1);obDraw()}
  else if(k==='back'){OB.i=Math.max(0,OB.i-1);obDraw()}
  else if(k==='skip'){if(OB.i>=2)obSaveSubj();obEnd(false)}
  else if(k==='later')obEnd(false);else if(k==='go')obEnd(true)});
obDlg.addEventListener('submit',e=>{e.preventDefault();const v=($('obIn').value||'').trim().replace(/\|/g,' ');if(!v)return;
  if(!OB.extra.includes(v)&&!obSubs(OB.lv||'aut').includes(v))OB.extra.push(v);if(!OB.pick.includes(v))OB.pick.push(v);obDraw();$('obIn').focus()});
obDlg.addEventListener('cancel',e=>{e.preventDefault();if(OB.i>=2)obSaveSubj();obEnd(false)});
const obOpen=()=>{OB.i=0;OB.pick=OB.lv?obSubs(OB.lv).slice():[];obDraw();if(!obDlg.open)obDlg.showModal()};
window.__obOpen=obOpen;
if(window.__obPending)setTimeout(()=>{document.querySelectorAll('dialog[open]').forEach(d=>{if(d!==obDlg)d.close()});obOpen()},700);

/* ---------- bulles d'aide : une seule fois par onglet ---------- */
const TIPV=['home','subj','docs','cards','quiz','cal','todo','proj','pomo','garden','goals','hist','amb'];
const TIPS=store.get('tips',{});
const tipEl=document.createElement('div');tipEl.className='tipb';tipEl.setAttribute('role','status');tipEl.hidden=true;document.body.appendChild(tipEl);
let tipCur='';
const tipHide=()=>{tipCur='';tipEl.hidden=true};
const tipShow=()=>{if(!store.get('ob',false)||obDlg.open||document.querySelector('dialog[open]'))return;const v=view;
  if(tipCur&&tipCur!==v)tipHide();if(!TIPV.includes(v)||TIPS[v])return;
  tipCur=v;TIPS[v]=1;store.set('tips',TIPS);tipEl.innerHTML=`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg><p>${esc(t('tip_'+v))}</p><button class="gh sm" data-tip="ok">${esc(t('tip_ok'))}</button>`;tipEl.hidden=false};
tipEl.addEventListener('click',e=>{if(e.target.closest('[data-tip]'))tipHide()});
window.__orgShow=(f=>v=>{f&&f(v);setTimeout(tipShow,350)})(window.__orgShow);
if(!window.__obPending)setTimeout(tipShow,1500);
