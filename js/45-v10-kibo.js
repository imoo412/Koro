/* ================= v10 · Kibo : tuteur guidé, audio, dictée, planning =================
   - 3 façons d'aider : normal, tuteur guidé (questions et indices plutôt que la réponse), explication simple.
   - Kibo connaît ton planning (fiches à revoir, partiels, révisions prévues, tâches, temps de travail, moyennes)
     si tu le permets ; rien ne quitte l'appareil hors de la requête à l'IA que tu utilises déjà.
   - Audio : chaque réponse se lit à voix haute ; « podcast » résume le cours ouvert en dialogue à deux voix.
   - Dictée : parler à Kibo au lieu d'écrire (quand le navigateur le permet).
   Tout passe par la voix et la reconnaissance vocale du navigateur : gratuit, rien à installer. */
const LKB10={
 fr:{kb10_n:'Normal',kb10_t:'Tuteur',kb10_s:'Simple',kb10_mode:'Façon d’aider',kb10_tip_n:'Kibo répond directement.',kb10_tip_t:'Kibo te guide par des questions et des indices, sans te donner la réponse tout de suite.',kb10_tip_s:'Kibo explique avec des mots simples et des exemples de tous les jours.',kb10_plan:'Connaît mon planning',kb10_now:'Que dois-je réviser maintenant ?',kb10_pod:'Podcast de ce cours',kb10_podq:'Fais un mini-podcast audio de 2 minutes sur ce cours : un dialogue vivant entre Léa (A) et Sam (B) qui reprend les idées clés, avec un exemple et un piège à éviter. Écris uniquement les répliques, une par ligne, chacune commençant par « A: » ou « B: ».',kb10_say:'Lire à voix haute',kb10_stop:'Arrêter la lecture',kb10_mic:'Dicter',kb10_micx:'Arrêter la dictée',kb10_nomic:'La dictée n’est pas disponible dans ce navigateur.',kb10_novoice:'La lecture à voix haute n’est pas disponible dans ce navigateur.',kb10_podnoc:'Ouvre un cours pour en faire un podcast.'},
 en:{kb10_n:'Normal',kb10_t:'Tutor',kb10_s:'Simple',kb10_mode:'How to help',kb10_tip_n:'Kibo answers directly.',kb10_tip_t:'Kibo guides you with questions and hints instead of giving the answer right away.',kb10_tip_s:'Kibo explains with simple words and everyday examples.',kb10_plan:'Knows my schedule',kb10_now:'What should I review now?',kb10_pod:'Podcast of this course',kb10_podq:'Make a 2-minute audio mini-podcast about this course: a lively dialogue between Lea (A) and Sam (B) covering the key ideas, with one example and one trap to avoid. Write only the lines, one per line, each starting with “A:” or “B:”.',kb10_say:'Read aloud',kb10_stop:'Stop reading',kb10_mic:'Dictate',kb10_micx:'Stop dictation',kb10_nomic:'Dictation isn’t available in this browser.',kb10_novoice:'Reading aloud isn’t available in this browser.',kb10_podnoc:'Open a course to turn it into a podcast.'},
 it:{kb10_n:'Normale',kb10_t:'Tutor',kb10_s:'Semplice',kb10_mode:'Come aiutarti',kb10_tip_n:'Kibo risponde direttamente.',kb10_tip_t:'Kibo ti guida con domande e indizi, senza darti subito la risposta.',kb10_tip_s:'Kibo spiega con parole semplici ed esempi quotidiani.',kb10_plan:'Conosce il mio programma',kb10_now:'Cosa devo ripassare adesso?',kb10_pod:'Podcast di questo corso',kb10_podq:'Crea un mini-podcast audio di 2 minuti su questo corso: un dialogo vivace tra Lea (A) e Sam (B) sulle idee chiave, con un esempio e una trappola da evitare. Scrivi solo le battute, una per riga, ognuna che inizia con «A:» o «B:».',kb10_say:'Leggi ad alta voce',kb10_stop:'Ferma la lettura',kb10_mic:'Detta',kb10_micx:'Ferma la dettatura',kb10_nomic:'La dettatura non è disponibile in questo browser.',kb10_novoice:'La lettura ad alta voce non è disponibile in questo browser.',kb10_podnoc:'Apri un corso per trasformarlo in podcast.'},
 ar:{kb10_n:'عادي',kb10_t:'مرشد',kb10_s:'مبسّط',kb10_mode:'طريقة المساعدة',kb10_tip_n:'يجيب كيبو مباشرة.',kb10_tip_t:'يرشدك كيبو بالأسئلة والتلميحات بدل إعطائك الجواب فورًا.',kb10_tip_s:'يشرح كيبو بكلمات بسيطة وأمثلة من الحياة اليومية.',kb10_plan:'يعرف جدولي',kb10_now:'ماذا أراجع الآن؟',kb10_pod:'بودكاست لهذا الدرس',kb10_podq:'اصنع بودكاست صوتيًا قصيرًا مدته دقيقتان عن هذا الدرس: حوار حيّ بين ليا (A) وسام (B) يغطي الأفكار الأساسية، مع مثال وفخ يجب تجنبه. اكتب الجمل فقط، جملة في كل سطر، تبدأ كل منها بـ «A:» أو «B:».',kb10_say:'اقرأ بصوت عالٍ',kb10_stop:'أوقف القراءة',kb10_mic:'إملاء',kb10_micx:'أوقف الإملاء',kb10_nomic:'الإملاء غير متاح في هذا المتصفح.',kb10_novoice:'القراءة بصوت عالٍ غير متاحة في هذا المتصفح.',kb10_podnoc:'افتح درسًا لتحويله إلى بودكاست.'},
 ru:{kb10_n:'Обычно',kb10_t:'Наставник',kb10_s:'Просто',kb10_mode:'Как помогать',kb10_tip_n:'Кибо отвечает сразу.',kb10_tip_t:'Кибо ведёт тебя вопросами и подсказками, не выдавая ответ сразу.',kb10_tip_s:'Кибо объясняет простыми словами и примерами из жизни.',kb10_plan:'Знает моё расписание',kb10_now:'Что мне повторить сейчас?',kb10_pod:'Подкаст по этому курсу',kb10_podq:'Сделай 2-минутный аудиоподкаст по этому курсу: живой диалог между Леа (A) и Сэмом (B) о главных идеях, с одним примером и одной ловушкой. Пиши только реплики, по одной в строке, каждая начинается с «A:» или «B:».',kb10_say:'Прочитать вслух',kb10_stop:'Остановить чтение',kb10_mic:'Диктовать',kb10_micx:'Остановить диктовку',kb10_nomic:'Диктовка недоступна в этом браузере.',kb10_novoice:'Чтение вслух недоступно в этом браузере.',kb10_podnoc:'Открой курс, чтобы сделать из него подкаст.'},
 zh:{kb10_n:'普通',kb10_t:'导师',kb10_s:'简单',kb10_mode:'帮助方式',kb10_tip_n:'Kibo 直接回答。',kb10_tip_t:'Kibo 用问题和提示引导你，而不是马上给出答案。',kb10_tip_s:'Kibo 用简单的话和日常例子来解释。',kb10_plan:'了解我的计划',kb10_now:'我现在该复习什么？',kb10_pod:'这门课的播客',kb10_podq:'为这门课做一个 2 分钟的音频小播客：Lea (A) 和 Sam (B) 之间生动的对话，讲解关键要点，附一个例子和一个要避开的陷阱。只写台词，每行一句，每句以“A:”或“B:”开头。',kb10_say:'朗读',kb10_stop:'停止朗读',kb10_mic:'语音输入',kb10_micx:'停止语音输入',kb10_nomic:'此浏览器不支持语音输入。',kb10_novoice:'此浏览器不支持朗读。',kb10_podnoc:'打开一门课程才能生成播客。'},
 ja:{kb10_n:'通常',kb10_t:'チューター',kb10_s:'かんたん',kb10_mode:'手伝い方',kb10_tip_n:'Kiboがそのまま答えます。',kb10_tip_t:'Kiboは答えをすぐに言わず、質問とヒントで導きます。',kb10_tip_s:'Kiboがやさしい言葉と身近な例で説明します。',kb10_plan:'予定を知っている',kb10_now:'今なにを復習すればいい？',kb10_pod:'この授業のポッドキャスト',kb10_podq:'この授業について2分間の音声ミニポッドキャストを作って：Lea (A) と Sam (B) が要点を話す生き生きとした対話で、例をひとつと注意点をひとつ入れること。セリフだけを1行に1つずつ、それぞれ「A:」か「B:」で始めて書いてください。',kb10_say:'読み上げる',kb10_stop:'読み上げを止める',kb10_mic:'音声入力',kb10_micx:'音声入力を止める',kb10_nomic:'このブラウザでは音声入力を使えません。',kb10_novoice:'このブラウザでは読み上げを使えません。',kb10_podnoc:'授業を開くとポッドキャストにできます。'}
};
for(const k in LKB10)if(L[k])Object.assign(L[k],LKB10[k]);
ICN.mic='<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>';
ICN.spk='<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>';
ICN.head='<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.6"/><rect x="17" y="14" width="4" height="6" rx="1.6"/>';
ICN.stop='<rect x="7" y="7" width="10" height="10" rx="2"/>';

const KB10={mode:store.get('kbmode','n'),plan:store.get('kbplan',true),sayI:-1,rec:null,pod:false};
const SPL={fr:'fr-FR',en:'en-US',it:'it-IT',ar:'ar-SA',ru:'ru-RU',zh:'zh-CN',ja:'ja-JP'};

/* ---------- ce que Kibo sait de ton planning ---------- */
const kb10plan=()=>{const now=new Date(),T0=ymd(now),out=[`Today: ${T0} ${hm(now)}.`];
  const due=K.c.filter(c=>c.due<=Date.now()&&!c.fl);
  if(due.length){const by={};due.forEach(c=>{const s=SUBJ.list.find(x=>x.id===c.sub);const n=s?s.n:'—';by[n]=(by[n]||0)+1});
    out.push(`Flashcards due now: ${due.length} (${Object.entries(by).map(([n,k])=>n+' '+k).join(', ')}).`)}else out.push('Flashcards due now: none.');
  try{const occ=calOcc(now,new Date(+now+21*864e5));const ex=occ.filter(o=>o.ev.ty==='exam').slice(0,6),rv=occ.filter(o=>o.ev.ty==='rev').slice(0,8);
    if(ex.length)out.push('Upcoming exams: '+ex.map(o=>`${o.ev.t} on ${ymd(o.s)} (in ${Math.ceil((dayStart(o.s)-dayStart(now))/864e5)} days)`).join('; ')+'.');
    if(rv.length)out.push('Planned revision blocks: '+rv.map(o=>`${o.ev.t} ${ymd(o.s)} ${hm(o.s)}`).join('; ')+'.')}catch(e){}
  const tk=TD.t.filter(x=>x.st!=='done'&&x.d&&x.d<=ymd(new Date(+now+7*864e5))).slice(0,8);
  if(tk.length)out.push('Tasks due within 7 days: '+tk.map(x=>`${x.t} (${x.d})`).join('; ')+'.');
  const a=dayStart(now),m=Math.round(minsOf(inRange(a,new Date(+a+864e5)).filter(s=>s.ok))),w=Math.round(minsOf(inRange(weekStart(now),new Date(+a+864e5)).filter(s=>s.ok)));
  out.push(`Focused time: ${m} min today, ${w} min this week.`);
  if(typeof gr10summary==='function'){const g=gr10summary();if(g)out.push(g)}
  if(typeof mood10today==='function'){const md=mood10today();if(md)out.push(md)}
  return out.join('\n')};
const kb10extra=()=>{let s='';
  if(KB10.mode==='t')s+=`\n\nTUTOR MODE (on): guide like a Socratic tutor. Do not give the full final answer or solution right away. Ask one short question at a time, give a hint when the student is stuck, check their understanding, and correct gently. Give the complete solution only if the student explicitly asks for it or after about three tries. Keep each reply short.`;
  if(KB10.mode==='s')s+=`\n\nSIMPLE MODE (on): explain as you would to a curious 12-year-old: short sentences, everyday analogies, no jargon (define any term you must use), one idea at a time.`;
  if(KB10.plan)s+=`\n\nThe student's own planning data (use it when they ask what to study, how to plan, or when it helps; suggest concrete next steps such as which cards, chapter or block; never invent items that are not listed):\n<planning>\n${kb10plan()}\n</planning>`;
  return s};
/* on enrichit la consigne de Kibo sans toucher au reste : la fonction d'IA est enveloppée au moment de l'appel */
{let inner=CAI.s;Object.defineProperty(CAI,'s',{configurable:true,get(){return inner&&((turns,opt)=>{try{const h=turns&&turns[0];if(h&&typeof h.content==='string'&&h.content.startsWith(KBRULES))turns=[{...h,content:h.content+kb10extra()},...turns.slice(1)]}catch(e){}return inner(turns,opt)})},set(v){inner=v}})}

/* ---------- lecture à voix haute ---------- */
const kb10txt=s=>String(s||'').replace(/```[\s\S]*?(```|$)/g,' ').replace(/^#+\s*/gm,'').replace(/\*\*|__|`/g,'').replace(/^\s*[-•*]\s+/gm,'').replace(/\n{2,}/g,'\n').trim();
const kb10voices=()=>{const ss=window.speechSynthesis;if(!ss)return[];const p=(SPL[lang]||'fr-FR').slice(0,2);return ss.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().startsWith(p))};
const kb10stop=()=>{try{speechSynthesis.cancel()}catch(e){}KB10.sayI=-1;kb10deco()};
const kb10say=(i,pod)=>{const ss=window.speechSynthesis;if(!ss||typeof SpeechSynthesisUtterance==='undefined'){toast(t('kb10_novoice'));return}
  if(KB10.sayI===i){kb10stop();return}ss.cancel();const m=KIB.msgs[i];if(!m)return;KB10.sayI=i;kb10deco();
  const vs=kb10voices(),txt=kb10txt(m.s);
  const lines=pod?txt.split('\n').map(l=>l.trim()).filter(Boolean):[txt];
  lines.forEach((l,j)=>{const b=/^B\s*[:：]/.test(l),u=new SpeechSynthesisUtterance(pod?l.replace(/^[AB]\s*[:：]\s*/,''):l);u.lang=SPL[lang]||'fr-FR';
    if(vs.length)u.voice=vs[pod&&b&&vs.length>1?1:0];u.rate=1.02;u.pitch=pod?(b?.85:1.12):1;
    if(j===lines.length-1)u.onend=()=>{if(KB10.sayI===i){KB10.sayI=-1;kb10deco()}};ss.speak(u)})};
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=()=>{};

/* ---------- dictée ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const kb10mic=()=>{if(!SR){toast(t('kb10_nomic'));return}
  if(KB10.rec){KB10.rec.stop();return}
  const r=new SR(),q=$('kbQ'),base=q.value?q.value.trim()+' ':'';r.lang=SPL[lang]||'fr-FR';r.interimResults=true;r.continuous=false;
  r.onresult=e=>{let s='';for(const x of e.results)s+=x[0].transcript;q.value=base+s;q.dispatchEvent(new Event('input'))};
  r.onend=r.onerror=()=>{KB10.rec=null;kb10ui()};KB10.rec=r;try{r.start()}catch(e){KB10.rec=null}kb10ui()};

/* ---------- interface dans la fenêtre de Kibo ---------- */
{const w=document.querySelector('#kbDlg .kbw'),hd=w&&w.querySelector('header');if(hd){const bar=document.createElement('div');bar.id='kb10bar';bar.className='kb10bar';hd.after(bar)}
 const f=$('kbF');if(f){const m=document.createElement('button');m.type='button';m.id='kb10Mic';m.className='icb kb10mic';f.insertBefore(m,$('kbGo'))}}
const kb10ui=()=>{const bar=$('kb10bar');if(bar){
  bar.innerHTML=`<div class="kb10seg" role="radiogroup" aria-label="${esc(t('kb10_mode'))}">${['n','t','s'].map(k=>`<button type="button" role="radio" data-kb10="m" data-m="${k}" aria-checked="${KB10.mode===k}" title="${esc(t('kb10_tip_'+k))}">${esc(t('kb10_'+k))}</button>`).join('')}</div>
   <label class="kb10pl"><input type="checkbox" id="kb10Pl" ${KB10.plan?'checked':''}><span>${esc(t('kb10_plan'))}</span></label>
   <p class="kb10tip">${esc(t('kb10_tip_'+KB10.mode))}</p>`}
  const m=$('kb10Mic');if(m){const on=!!KB10.rec;m.hidden=!SR;m.innerHTML=`<svg class="i" viewBox="0 0 24 24">${ICN[on?'stop':'mic']}</svg>`;m.classList.toggle('on',on);
    const s=t(on?'kb10_micx':'kb10_mic');m.title=s;m.setAttribute('aria-label',s);m.setAttribute('aria-pressed',on)}};
/* boutons « lire » sur chaque réponse et suggestions en plus, ajoutés après chaque dessin de Kibo */
const kb10deco=()=>{const log=$('kbLog');if(!log)return;const ai=KIB.msgs.map((m,i)=>m.r==='a'?i:-1).filter(i=>i>=0);
  [...log.querySelectorAll(':scope>.msg.a:not(#kbLive)')].forEach((el,j)=>{const i=ai[j];if(i==null)return;let b=el.querySelector(':scope>.kb10say');
    if(!b){b=document.createElement('button');b.type='button';b.className='kb10say';b.dataset.kb10='say';el.append(b)}
    const on=KB10.sayI===i;b.dataset.i=i;b.innerHTML=`<svg class="i" viewBox="0 0 24 24">${ICN[on?'stop':'spk']}</svg><span>${esc(t(on?'kb10_stop':'kb10_say'))}</span>`;b.setAttribute('aria-pressed',on)});
  const sg=$('kbSug');if(sg&&!KIB.busy&&!sg.querySelector('[data-kb10="now"]')){
    sg.insertAdjacentHTML('afterbegin',`<button class="chip kb10c" data-kb10="now">${esc(t('kb10_now'))}</button>${D4.doc?`<button class="chip kb10c" data-kb10="pod"><svg class="i" viewBox="0 0 24 24">${ICN.head}</svg>${esc(t('kb10_pod'))}</button>`:''}`)}};
new MutationObserver(kb10deco).observe($('kbLog'),{childList:true});
new MutationObserver(()=>{if(!$('kbSug').querySelector('[data-kb10]'))kb10deco()}).observe($('kbSug'),{childList:true});
$('kbDlg').addEventListener('click',async e=>{const b=e.target.closest('[data-kb10]');if(!b)return;const k=b.dataset.kb10;
  if(k==='m'){KB10.mode=b.dataset.m;store.set('kbmode',KB10.mode);kb10ui();return}
  if(k==='say'){kb10say(+b.dataset.i,/^\s*A\s*[:：]/m.test((KIB.msgs[+b.dataset.i]||{}).s||'')&&/^\s*B\s*[:：]/m.test((KIB.msgs[+b.dataset.i]||{}).s||''));return}
  if(k==='now'){kbAsk(t('kb10_now'));return}
  if(k==='pod'){if(!D4.doc){toast(t('kb10_podnoc'));return}const n=KIB.msgs.length;await kbAsk(t('kb10_podq'));const i=KIB.msgs.length-1;if(KIB.msgs.length>n&&KIB.msgs[i].r==='a')kb10say(i,true)}});
$('kbDlg').addEventListener('change',e=>{if(e.target.id==='kb10Pl'){KB10.plan=e.target.checked;store.set('kbplan',KB10.plan)}});
$('kb10Mic').onclick=kb10mic;
$('kbDlg').addEventListener('close',()=>{kb10stop();if(KB10.rec)KB10.rec.stop()});
kb10ui();
new MutationObserver(()=>{kb10ui();kb10deco()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
CMDX.push({ic:'head',label:()=>t('kb10_pod'),key:'podcast audio kibo',run:()=>{if(!D4.doc){toast(t('kb10_podnoc'));return}kbOpen();setTimeout(()=>{const b=document.querySelector('#kbSug [data-kb10="pod"]');b&&b.click()},60)}});
CMDX.push({ic:'cards',label:()=>t('kb10_now'),key:'kibo reviser planning',run:()=>{kbOpen();kbAsk(t('kb10_now'))}});
