/* ================= v10 · Bien-être : humeur du jour, respiration d'une minute, rappels de pause =================
   Progrès › Bien-être, plus une petite question sur l'Accueil (« Comment ça va ? ») tant que l'humeur du jour
   n'est pas notée. La respiration suit un rythme 4-4-6 (inspirer, retenir, expirer) pendant une minute.
   Rappel de pause : après 90 minutes de session d'affilée, Kōro propose de souffler.
   Tout reste sur l'appareil (clé pomo.mood10), rien n'est partagé. */
const LWB={
 fr:{well:'Bien-être',wb_h:'Bien-être',wb_p:'Prends soin de toi aussi : c’est ce qui tient sur la durée. Tout reste sur ton appareil.',wb_q:'Comment tu te sens aujourd’hui ?',wb_m1:'Épuisé',wb_m2:'Fatigué',wb_m3:'Ça va',wb_m4:'Bien',wb_m5:'En forme',wb_note:'Un mot sur ta journée (facultatif)',wb_saved:'Noté.',wb_14:'Tes 14 derniers jours',wb_br:'Respirer 1 minute',wb_brp:'Inspire 4 s, retiens 4 s, expire 6 s.',wb_go:'Commencer',wb_in:'Inspire',wb_hold:'Retiens',wb_out:'Expire',wb_end:'Terminé.',wb_close:'Fermer',wb_brk:'Me rappeler de faire une pause après 90 min d’affilée',wb_brkt:'90 minutes d’affilée. Lève-toi 10 minutes.',wb_tips:'Petits gestes qui aident',wb_t1:'Dormir 7 à 9 heures aide ta mémoire à fixer ce que tu as révisé.',wb_t2:'Une marche de 10 minutes entre deux sessions remet de l’énergie.',wb_t3:'Bois de l’eau : même une légère déshydratation fatigue l’attention.',wb_low:'Pas la forme ? Une seule session courte aujourd’hui, c’est déjà bien.',wb_help:'Si ça ne va vraiment pas, parles-en à quelqu’un : un proche, le service de santé de ton école, ou le 3114 (gratuit, 24 h/24 en France).',wb_hi:'Comment ça va aujourd’hui ?'},
 en:{well:'Wellbeing',wb_h:'Wellbeing',wb_p:'Look after yourself too: that’s what lasts. Everything stays on your device.',wb_q:'How do you feel today?',wb_m1:'Drained',wb_m2:'Tired',wb_m3:'Okay',wb_m4:'Good',wb_m5:'Great',wb_note:'A word about your day (optional)',wb_saved:'Saved.',wb_14:'Your last 14 days',wb_br:'Breathe for 1 minute',wb_brp:'In for 4 s, hold 4 s, out for 6 s.',wb_go:'Start',wb_in:'Breathe in',wb_hold:'Hold',wb_out:'Breathe out',wb_end:'Done.',wb_close:'Close',wb_brk:'Remind me to take a break after 90 min in a row',wb_brkt:'90 minutes straight. Get up for 10 minutes.',wb_tips:'Small things that help',wb_t1:'Sleeping 7 to 9 hours helps your memory lock in what you studied.',wb_t2:'A 10-minute walk between sessions brings energy back.',wb_t3:'Drink water: even mild dehydration dulls attention.',wb_low:'Low day? One short session today is already good.',wb_help:'If things are really hard, talk to someone: a friend or family member, your school’s health service, or a local helpline.',wb_hi:'How are you today?'},
 it:{well:'Benessere',wb_h:'Benessere',wb_p:'Prenditi cura anche di te: è ciò che dura nel tempo. Tutto resta sul tuo dispositivo.',wb_q:'Come ti senti oggi?',wb_m1:'Esausto',wb_m2:'Stanco',wb_m3:'Così così',wb_m4:'Bene',wb_m5:'In forma',wb_note:'Una parola sulla tua giornata (facoltativo)',wb_saved:'Salvato.',wb_14:'I tuoi ultimi 14 giorni',wb_br:'Respira 1 minuto',wb_brp:'Inspira 4 s, trattieni 4 s, espira 6 s.',wb_go:'Inizia',wb_in:'Inspira',wb_hold:'Trattieni',wb_out:'Espira',wb_end:'Fatto.',wb_close:'Chiudi',wb_brk:'Ricordami una pausa dopo 90 min di fila',wb_brkt:'90 minuti di fila. Alzati per 10 minuti.',wb_tips:'Piccoli gesti che aiutano',wb_t1:'Dormire 7–9 ore aiuta la memoria a fissare ciò che hai studiato.',wb_t2:'Una camminata di 10 minuti tra due sessioni ridà energia.',wb_t3:'Bevi acqua: anche una lieve disidratazione affatica l’attenzione.',wb_low:'Giornata no? Una sola sessione breve oggi va già bene.',wb_help:'Se va davvero male, parlane con qualcuno: una persona cara, il servizio di salute della tua scuola o una linea di ascolto.',wb_hi:'Come va oggi?'},
 ar:{well:'العافية',wb_h:'العافية',wb_p:'اعتنِ بنفسك أيضًا: هذا ما يدوم. كل شيء يبقى على جهازك.',wb_q:'كيف تشعر اليوم؟',wb_m1:'منهك',wb_m2:'متعب',wb_m3:'لا بأس',wb_m4:'جيد',wb_m5:'ممتاز',wb_note:'كلمة عن يومك (اختياري)',wb_saved:'تم.',wb_14:'آخر 14 يومًا',wb_br:'تنفّس دقيقة واحدة',wb_brp:'شهيق 4 ث، حبس 4 ث، زفير 6 ث.',wb_go:'ابدأ',wb_in:'شهيق',wb_hold:'احبس',wb_out:'زفير',wb_end:'انتهى.',wb_close:'إغلاق',wb_brk:'ذكّرني بأخذ استراحة بعد 90 دقيقة متواصلة',wb_brkt:'90 دقيقة متواصلة. انهض 10 دقائق.',wb_tips:'عادات صغيرة تساعد',wb_t1:'النوم من 7 إلى 9 ساعات يساعد ذاكرتك على تثبيت ما راجعته.',wb_t2:'مشي 10 دقائق بين جلستين يعيد الطاقة.',wb_t3:'اشرب الماء: حتى الجفاف الخفيف يُتعب الانتباه.',wb_low:'لست في أفضل حال؟ جلسة قصيرة واحدة اليوم تكفي.',wb_help:'إن كان الأمر صعبًا حقًا، تحدّث إلى شخص ما: قريب، أو خدمة الصحة في مدرستك، أو خط مساعدة.',wb_hi:'كيف حالك اليوم؟'},
 ru:{well:'Самочувствие',wb_h:'Самочувствие',wb_p:'Заботься и о себе: именно это помогает держаться долго. Всё остаётся на устройстве.',wb_q:'Как ты себя чувствуешь сегодня?',wb_m1:'Без сил',wb_m2:'Устал',wb_m3:'Нормально',wb_m4:'Хорошо',wb_m5:'Отлично',wb_note:'Пара слов о дне (необязательно)',wb_saved:'Записано.',wb_14:'Последние 14 дней',wb_br:'Подышать 1 минуту',wb_brp:'Вдох 4 с, задержка 4 с, выдох 6 с.',wb_go:'Начать',wb_in:'Вдох',wb_hold:'Задержка',wb_out:'Выдох',wb_end:'Готово.',wb_close:'Закрыть',wb_brk:'Напоминать о перерыве после 90 минут подряд',wb_brkt:'90 минут подряд. Встань на 10 минут.',wb_tips:'Мелочи, которые помогают',wb_t1:'Сон 7–9 часов помогает памяти закрепить выученное.',wb_t2:'Прогулка 10 минут между сессиями возвращает силы.',wb_t3:'Пей воду: даже лёгкое обезвоживание снижает внимание.',wb_low:'Нет сил? Одна короткая сессия сегодня — уже хорошо.',wb_help:'Если совсем тяжело, поговори с кем-нибудь: с близким, со службой здоровья учебного заведения или с телефоном доверия.',wb_hi:'Как ты сегодня?'},
 zh:{well:'身心',wb_h:'身心健康',wb_p:'也要照顾好自己：这才是能坚持下去的关键。所有内容都保存在你的设备上。',wb_q:'你今天感觉怎么样？',wb_m1:'精疲力尽',wb_m2:'有点累',wb_m3:'还行',wb_m4:'不错',wb_m5:'状态很好',wb_note:'说说今天（可选）',wb_saved:'已记录。',wb_14:'最近 14 天',wb_br:'呼吸 1 分钟',wb_brp:'吸气 4 秒，屏息 4 秒，呼气 6 秒。',wb_go:'开始',wb_in:'吸气',wb_hold:'屏息',wb_out:'呼气',wb_end:'完成。',wb_close:'关闭',wb_brk:'连续 90 分钟后提醒我休息',wb_brkt:'已连续 90 分钟。起来活动 10 分钟吧。',wb_tips:'有帮助的小习惯',wb_t1:'睡 7 到 9 小时能帮助记忆巩固复习内容。',wb_t2:'两次专注之间散步 10 分钟能恢复精力。',wb_t3:'多喝水：即使轻微脱水也会让注意力下降。',wb_low:'状态不好？今天只做一次短时专注就很好了。',wb_help:'如果真的很难受，请找人聊聊：亲友、学校的健康服务，或心理援助热线。',wb_hi:'今天怎么样？'},
 ja:{well:'ウェルビーイング',wb_h:'こころとからだ',wb_p:'自分を大切にすることも続けるための秘訣です。データはすべて端末に保存されます。',wb_q:'今日の気分は？',wb_m1:'ぐったり',wb_m2:'疲れ気味',wb_m3:'まあまあ',wb_m4:'いい感じ',wb_m5:'絶好調',wb_note:'今日のひとこと（任意）',wb_saved:'記録しました。',wb_14:'最近14日間',wb_br:'1分間の呼吸',wb_brp:'4秒吸って、4秒止めて、6秒吐く。',wb_go:'始める',wb_in:'吸って',wb_hold:'止めて',wb_out:'吐いて',wb_end:'おしまい。',wb_close:'閉じる',wb_brk:'90分続けたら休憩をすすめる',wb_brkt:'90分続けて勉強中。10分立ち上がろう。',wb_tips:'効果のある小さな習慣',wb_t1:'7〜9時間の睡眠は、勉強した内容の記憶の定着を助けます。',wb_t2:'セッションの合間に10分歩くと元気が戻ります。',wb_t3:'水を飲もう：軽い脱水でも集中力が落ちます。',wb_low:'調子が悪い日？今日は短いセッション1回で十分。',wb_help:'本当につらいときは、誰かに話してください：家族や友人、学校の保健室、相談窓口など。',wb_hi:'今日はどう？'}
};
for(const k in LWB)if(L[k])Object.assign(L[k],LWB[k]);
ICN.well='<path d="M12 20s-7-4.3-7-10a4.2 4.2 0 0 1 7-3.1A4.2 4.2 0 0 1 19 10c0 5.7-7 10-7 10z"/>';

{const s=document.createElement('section');s.id='well';s.hidden=true;$('hist').after(s);VIEWS.push('well')}
v10groups(G=>{const g=G.find(x=>x[0]==='prog');if(g&&!g[1].includes('well'))g[1].push('well')});n9set();

const WB=Object.assign({d:{},brk:true},store.get('mood10',{}));const wbSave=()=>store.set('mood10',WB);
const WBC=['','#C46A4F','#C9894B','#B9A85A','#7FAF7A','#4E9A6A'];
/* visages dessinés : la bouche passe d'une moue à un sourire */
const wbFace=(v,sz=34)=>{const m=[0,-5,-2.5,0,3,5.5][v];return`<svg viewBox="0 0 36 36" width="${sz}" height="${sz}" aria-hidden="true"><circle cx="18" cy="18" r="16" fill="${WBC[v]}"/><circle cx="12.5" cy="15" r="2" fill="#14120E"/><circle cx="23.5" cy="15" r="2" fill="#14120E"/><path d="M11 ${23-m*.2} Q18 ${23+m} 25 ${23-m*.2}" stroke="#14120E" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`};
const mood10today=()=>{const x=WB.d[ymd(new Date())];return x&&x.v?`Mood today: ${x.v}/5 (${['','drained','tired','okay','good','great'][x.v]}). If the mood is low, be gentle and suggest a lighter plan.`:''};
const wbSet=(v,note)=>{const k=ymd(new Date());WB.d[k]=Object.assign({},WB.d[k],{v});if(note!=null)WB.d[k].n=String(note).slice(0,200);wbSave()};
const wbPick=(cls)=>{const cur=(WB.d[ymd(new Date())]||{}).v;return`<div class="wbpick ${cls||''}" role="radiogroup" aria-label="${esc(t('wb_q'))}">${[1,2,3,4,5].map(v=>`<button type="button" role="radio" data-wbm="${v}" aria-checked="${cur===v}" title="${esc(t('wb_m'+v))}">${wbFace(v)}<span>${esc(t('wb_m'+v))}</span></button>`).join('')}</div>`};

const drawWell=()=>{const el=$('well');if(!el)return;const td=WB.d[ymd(new Date())]||{},days=[];for(let i=13;i>=0;i--){const d=new Date(Date.now()-i*864e5);days.push([d,WB.d[ymd(d)]])}
  el.innerHTML=`<div class="mkhd"><h2>${esc(t('wb_h'))}</h2></div>
  <div class="card wbq"><h4>${esc(t('wb_q'))}</h4>${wbPick()}
   <label class="wbn"><span>${esc(t('wb_note'))}</span><input id="wbNote" maxlength="200" value="${esc(td.n||'')}"></label>
   ${td.v&&td.v<=2?`<p class="wblow">${esc(t('wb_low'))}</p><p class="wbhelp">${esc(t('wb_help'))}</p>`:''}</div>
  <div class="wbrow"><div class="card wbbr"><h4>${esc(t('wb_br'))}</h4><p>${esc(t('wb_brp'))}</p><button type="button" class="go" data-wb="br">${esc(t('wb_go'))}</button></div>
   <div class="card wb14"><h4>${esc(t('wb_14'))}</h4><div class="wbdays">${days.map(([d,x])=>`<div title="${esc(d.toLocaleDateString(lang,{weekday:'long',day:'numeric',month:'long'})+(x&&x.v?' · '+t('wb_m'+x.v):''))}"><i style="${x&&x.v?`background:${WBC[x.v]};height:${x.v*20}%`:''}"></i><small>${esc(d.toLocaleDateString(lang,{weekday:'narrow'}))}</small></div>`).join('')}</div></div></div>
  <div class="card wbset"><label class="kb10pl"><input type="checkbox" id="wbBrk" ${WB.brk?'checked':''}><span>${esc(t('wb_brk'))}</span></label></div>`};

/* ---------- respiration 4-4-6, une minute ---------- */
{const d=document.createElement('dialog');d.id='wbDlg';d.className='wbdlg';d.innerHTML=`<div class="wbbox"><div class="wbcirc" id="wbC"><span id="wbPh"></span><b id="wbN" class="n9num"></b></div><p id="wbEnd" hidden></p><button type="button" class="gh" id="wbX"></button></div>`;document.body.append(d)}
const BR={on:0,raf:0};
const wbBreathe=()=>{const d=$('wbDlg');$('wbX').textContent=t('wb_close');$('wbEnd').hidden=true;d.showModal();const t0=performance.now(),C=$('wbC'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ph=[[4,'wb_in',1],[4,'wb_hold',1],[6,'wb_out',0]];
  const step=now=>{const s=(now-t0)/1000;if(s>=60||!d.open){if(d.open){$('wbEnd').hidden=false;$('wbEnd').textContent=t('wb_end');$('wbPh').textContent='';$('wbN').textContent='';C.style.transform='scale(.6)'}return}
    let c=s%14,i=0;while(c>=ph[i][0]){c-=ph[i][0];i++}const [len,k,big]=ph[i],p=c/len;
    const sc=k==='wb_in'?.6+.4*p:k==='wb_hold'?1:1-.4*p;if(!rm)C.style.transform=`scale(${sc.toFixed(3)})`;
    $('wbPh').textContent=t(k);$('wbN').textContent=Math.ceil(len-c);BR.raf=requestAnimationFrame(step)};
  BR.raf=requestAnimationFrame(step)};
$('wbX').onclick=()=>$('wbDlg').close();$('wbDlg').addEventListener('close',()=>cancelAnimationFrame(BR.raf));

/* ---------- rappel de pause après 90 min d'affilée ---------- */
const BRK={since:0,told:false};
setInterval(()=>{const r=typeof n9run==='function'?n9run():'';if(!r){BRK.since=0;BRK.told=false;return}if(!BRK.since)BRK.since=Date.now();
  if(WB.brk&&!BRK.told&&Date.now()-BRK.since>=90*60e3){BRK.told=true;toast(t('wb_brkt'));try{if(window.Notification&&Notification.permission==='granted')new Notification('Kōro',{body:t('wb_brkt')})}catch(e){}}},30e3);

/* ---------- Accueil : « Comment ça va ? » tant que l'humeur du jour n'est pas notée ---------- */
{const g=document.querySelector('#home .hm-grid');if(g){const a=document.createElement('div');a.className='card w wbw';a.id='wMood';a.hidden=true;const sc=$('wSc');sc?sc.after(a):g.append(a)}}
const v10homeMood=()=>{const el=$('wMood');if(!el)return;const done=!!(WB.d[ymd(new Date())]||{}).v;el.hidden=done;if(done)return;el.innerHTML=`<h4>${esc(t('wb_hi'))}</h4>${wbPick('sm')}`};

document.addEventListener('click',e=>{const m=e.target.closest('[data-wbm]');if(m&&(m.closest('#well')||m.closest('#wMood'))){wbSet(+m.dataset.wbm);toast(t('wb_saved'));if(view==='well')drawWell();v10homeMood();return}
  const b=e.target.closest('[data-wb]');if(b&&b.dataset.wb==='br')wbBreathe()});
$('well').addEventListener('change',e=>{if(e.target.id==='wbBrk'){WB.brk=e.target.checked;wbSave()}if(e.target.id==='wbNote'){const k=ymd(new Date());WB.d[k]=Object.assign({},WB.d[k],{n:e.target.value.slice(0,200)});wbSave()}});
window.__home6=(f=>()=>{f&&f();v10homeMood()})(window.__home6);
window.__orgShow=(f=>v=>{f&&f(v);if(v==='well')drawWell()})(window.__orgShow);
new MutationObserver(()=>{if(view==='well')drawWell();v10homeMood()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
v10homeMood();
CMDX.push({ic:'well',label:()=>t('wb_br'),key:'respirer breathe stress calme bien-etre',run:()=>wbBreathe()});
CMDX.push({ic:'well',label:()=>t('wb_q'),key:'humeur mood bien-etre',run:()=>show('well')});
