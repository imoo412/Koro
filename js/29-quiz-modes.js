/* ================= v6 lot 6 bis : modes de quiz — chrono, vrai/faux, texte à trous, examen blanc ================= */
const LQM={
  fr:{qm_l:'Mode',qm_std:'Classique',qm_chr:'Chrono',qm_tf:'Vrai ou faux',qm_gap:'Texte à trous',qm_exam:'Examen blanc',
    qm_dstd:'QCM et questions ouvertes, avec la correction après chaque réponse.',qm_dchr:'QCM uniquement, {s} secondes par question.',qm_dtf:'Une réponse est proposée : vraie ou fausse ?',qm_dgap:'Retrouve le mot qui manque dans la réponse.',
    qm_true:'Vrai',qm_false:'Faux',qm_prop:'Réponse proposée',qm_was:'La bonne réponse',qm_fill:'Le mot manquant',qm_check:'Vérifier',qm_ok:'Exact',qm_ko:'Pas tout à fait',qm_late:'Temps écoulé',
    qm_examd:'Toutes les matières mélangées, {n} questions, {m} minutes, correction à la fin.',qm_left:'{t} restantes',qm_end:'Résultat de l’examen blanc',qm_rev:'À retravailler',qm_none:'Aucune erreur, bravo.',qm_time:'Temps : {t}',qm_skip:'Passer'},
  en:{qm_l:'Mode',qm_std:'Classic',qm_chr:'Timed',qm_tf:'True or false',qm_gap:'Fill the gap',qm_exam:'Mock exam',
    qm_dstd:'Multiple choice and open questions, corrected after each answer.',qm_dchr:'Multiple choice only, {s} seconds per question.',qm_dtf:'An answer is suggested: true or false?',qm_dgap:'Find the missing word in the answer.',
    qm_true:'True',qm_false:'False',qm_prop:'Suggested answer',qm_was:'The right answer',qm_fill:'The missing word',qm_check:'Check',qm_ok:'Correct',qm_ko:'Not quite',qm_late:'Time’s up',
    qm_examd:'All subjects mixed, {n} questions, {m} minutes, corrected at the end.',qm_left:'{t} left',qm_end:'Mock exam result',qm_rev:'To work on',qm_none:'No mistakes, well done.',qm_time:'Time: {t}',qm_skip:'Skip'},
  it:{qm_l:'Modalità',qm_std:'Classica',qm_chr:'A tempo',qm_tf:'Vero o falso',qm_gap:'Completa',qm_exam:'Simulazione d’esame',
    qm_dstd:'Domande a scelta multipla e aperte, corrette dopo ogni risposta.',qm_dchr:'Solo scelta multipla, {s} secondi per domanda.',qm_dtf:'Viene proposta una risposta: vera o falsa?',qm_dgap:'Trova la parola mancante nella risposta.',
    qm_true:'Vero',qm_false:'Falso',qm_prop:'Risposta proposta',qm_was:'La risposta giusta',qm_fill:'La parola mancante',qm_check:'Verifica',qm_ok:'Esatto',qm_ko:'Non proprio',qm_late:'Tempo scaduto',
    qm_examd:'Tutte le materie mescolate, {n} domande, {m} minuti, correzione alla fine.',qm_left:'{t} rimanenti',qm_end:'Risultato della simulazione',qm_rev:'Da rivedere',qm_none:'Nessun errore, bravo.',qm_time:'Tempo: {t}',qm_skip:'Salta'},
  ar:{qm_l:'الوضع',qm_std:'عادي',qm_chr:'بالتوقيت',qm_tf:'صح أم خطأ',qm_gap:'املأ الفراغ',qm_exam:'امتحان تجريبي',
    qm_dstd:'أسئلة اختيار متعدد ومفتوحة، مع التصحيح بعد كل إجابة.',qm_dchr:'اختيار متعدد فقط، {s} ثانية لكل سؤال.',qm_dtf:'تُقترح إجابة: صحيحة أم خاطئة؟',qm_dgap:'جد الكلمة الناقصة في الإجابة.',
    qm_true:'صح',qm_false:'خطأ',qm_prop:'الإجابة المقترحة',qm_was:'الإجابة الصحيحة',qm_fill:'الكلمة الناقصة',qm_check:'تحقق',qm_ok:'صحيح',qm_ko:'ليس تمامًا',qm_late:'انتهى الوقت',
    qm_examd:'كل المواد مختلطة، {n} سؤالًا، {m} دقيقة، والتصحيح في النهاية.',qm_left:'بقي {t}',qm_end:'نتيجة الامتحان التجريبي',qm_rev:'للمراجعة',qm_none:'لا أخطاء، أحسنت.',qm_time:'الوقت: {t}',qm_skip:'تخطَّ'},
  ru:{qm_l:'Режим',qm_std:'Обычный',qm_chr:'На время',qm_tf:'Верно или нет',qm_gap:'Пропуск',qm_exam:'Пробный экзамен',
    qm_dstd:'Тесты и открытые вопросы с проверкой после каждого ответа.',qm_dchr:'Только тесты, {s} секунд на вопрос.',qm_dtf:'Предложен ответ: верно или нет?',qm_dgap:'Найдите пропущенное слово в ответе.',
    qm_true:'Верно',qm_false:'Неверно',qm_prop:'Предложенный ответ',qm_was:'Правильный ответ',qm_fill:'Пропущенное слово',qm_check:'Проверить',qm_ok:'Верно',qm_ko:'Не совсем',qm_late:'Время вышло',
    qm_examd:'Все предметы вперемешку, {n} вопросов, {m} минут, проверка в конце.',qm_left:'осталось {t}',qm_end:'Итог пробного экзамена',qm_rev:'Повторить',qm_none:'Ошибок нет, отлично.',qm_time:'Время: {t}',qm_skip:'Пропустить'},
  zh:{qm_l:'模式',qm_std:'经典',qm_chr:'限时',qm_tf:'判断对错',qm_gap:'填空',qm_exam:'模拟考试',
    qm_dstd:'选择题和问答题，每题作答后立即批改。',qm_dchr:'仅选择题，每题 {s} 秒。',qm_dtf:'给出一个答案：对还是错？',qm_dgap:'找出答案中缺少的词。',
    qm_true:'对',qm_false:'错',qm_prop:'给出的答案',qm_was:'正确答案',qm_fill:'缺少的词',qm_check:'检查',qm_ok:'正确',qm_ko:'不太对',qm_late:'时间到',
    qm_examd:'所有科目混合，{n} 题，{m} 分钟，最后统一批改。',qm_left:'剩余 {t}',qm_end:'模拟考试结果',qm_rev:'需要加强',qm_none:'全部正确，真棒。',qm_time:'用时：{t}',qm_skip:'跳过'},
  ja:{qm_l:'モード',qm_std:'通常',qm_chr:'時間制限',qm_tf:'正誤',qm_gap:'穴埋め',qm_exam:'模擬試験',
    qm_dstd:'選択式と記述式。答えるたびに採点します。',qm_dchr:'選択式のみ、1問 {s} 秒。',qm_dtf:'示された答えは正しい？間違い？',qm_dgap:'答えの中の抜けた語を当てましょう。',
    qm_true:'正しい',qm_false:'間違い',qm_prop:'示された答え',qm_was:'正しい答え',qm_fill:'抜けた語',qm_check:'確認',qm_ok:'正解',qm_ko:'惜しい',qm_late:'時間切れ',
    qm_examd:'全科目ミックス、{n} 問、{m} 分、最後に採点。',qm_left:'残り {t}',qm_end:'模擬試験の結果',qm_rev:'復習する問題',qm_none:'ミスなし、すばらしい。',qm_time:'時間：{t}',qm_skip:'スキップ'}
};
for(const k in LQM)if(L[k])Object.assign(L[k],LQM[k]);

const QMS=['std','chr','tf','gap'],QCHR=20,QEXN=20,QEXS=45;
let QM=store.get('qm','std');if(!QMS.includes(QM))QM='std';
window.__qMode=()=>QM;
const drawQModes=()=>{$('qzMode').innerHTML=QMS.map(m=>`<button type="button" role="radio" data-qm="${m}" aria-checked="${QM===m}" class="${QM===m?'on':''}">${esc(t('qm_'+m))}</button>`).join('');
  $('qmD').textContent=t('qm_d'+m2(QM),{s:QCHR});const has=QZ.q.length||K.c.some(c=>!c.fl);$('qzExam').hidden=!has;$('qzExam').title=t('qm_examd',{n:QEXN,m:Math.round(QEXN*QEXS/60)})};
const m2=m=>m==='chr'?'chr':m;
$('qzMode').onclick=e=>{const b=e.target.closest('[data-qm]');if(!b)return;QM=b.dataset.qm;store.set('qm',QM);drawQModes();$('qzMode').querySelector(`[data-qm="${QM}"]`).focus()};
$('qzExam').onclick=()=>{show('docs');qStart('*','exam')};
window.__orgShow=(f=>v=>{f&&f(v);if(v==='quiz')drawQModes()})(window.__orgShow);

/* ---------- fabrication des questions à partir des QCM, questions ouvertes et fiches ---------- */
const qPoolOf=id=>{const q=QZ.q.filter(x=>id==='*'||x.doc===id),c=K.c.filter(x=>!x.fl&&(id==='*'||x.doc===id)&&!(x.from&&QZ.q.some(y=>y.id===x.from)));
  const qa=[...q.filter(x=>x.type==='qroc'&&x.a).map(x=>({q:x.q,a:x.a,src:{k:'q',id:x.id}})),...c.map(x=>({q:x.q,a:x.a,src:{k:'c',id:x.id}}))];return{qcm:q.filter(x=>x.type==='qcm'),qa}};
const qTF=(P)=>{const out=[];
  P.qcm.forEach(x=>{const ok=Math.random()<.5||x.opts.length<2,i=ok?x.ans:shuffle(x.opts.map((_,j)=>j).filter(j=>j!==x.ans))[0];out.push({type:'tf',q:x.q,p:x.opts[i],v:ok,a:x.opts[x.ans],exp:x.exp||'',src:{k:'q',id:x.id}})});
  P.qa.forEach((x,i)=>{const others=P.qa.filter(y=>y!==x&&y.a!==x.a),ok=!others.length||Math.random()<.5;out.push({type:'tf',q:x.q,p:ok?x.a:shuffle(others.slice())[0].a,v:ok,a:x.a,src:x.src})});
  return out};
const STOP=new Set(['dans','pour','avec','sans','sont','être','avoir','cette','celle','leurs','entre','alors','ainsi','comme','plus','moins','tout','tous','toute','which','their','there','these','those','about','after','before','other','where','while','would','could','should','della','delle','sono','questo','questa']);
const qGap=P=>P.qa.map(x=>{const words=[...x.a.matchAll(/[\p{L}\p{N}][\p{L}\p{N}'’\-]*/gu)].map(m=>({w:m[0],i:m.index}));
  const cand=words.filter(o=>o.w.length>=4&&!STOP.has(fold(o.w))).sort((a,b)=>b.w.length-a.w.length);if(!cand.length)return null;
  const pick=cand[Math.floor(Math.random()*Math.min(3,cand.length))];return{type:'gap',q:x.q,pre:x.a.slice(0,pick.i),post:x.a.slice(pick.i+pick.w.length),w:pick.w,a:x.a,src:x.src}}).filter(Boolean);
const qOrder=list=>{const last=x=>{const s=x.src;if(!s)return x.last;if(s.k==='q'){const o=QZ.q.find(y=>y.id===s.id);return o?o.last:null}const c=K.c.find(y=>y.id===s.id);return c&&c.err?0:null};
  const w=list.filter(x=>last(x)===0),f=list.filter(x=>last(x)==null),r=list.filter(x=>last(x)===1);return[...shuffle(w),...shuffle(f),...shuffle(r)]};
window.__qBuild=(id,mode)=>{const P=qPoolOf(id);
  if(mode==='chr')return qOrder(P.qcm.map(x=>Object.assign({},x,{src:{k:'q',id:x.id}}))).slice(0,10);
  if(mode==='tf')return qOrder(qTF(P)).slice(0,12);
  if(mode==='gap')return qOrder(qGap(P)).slice(0,10);
  if(mode==='exam'){const qc=shuffle(P.qcm.map(x=>Object.assign({},x,{src:{k:'q',id:x.id}}))),tf=shuffle(qTF(P)),gp=shuffle(qGap(P));const out=[],used=new Set();
    for(let i=0;out.length<QEXN&&i<300;i++){const s=[qc,tf,gp][i%3];while(s.length){const x=s.shift(),k=fold(x.q).trim();if(!used.has(k)){used.add(k);out.push(x);break}}if(!qc.length&&!tf.length&&!gp.length)break}return shuffle(out)}
  return[]};

/* ---------- correction : on note la question ou la fiche d'origine ---------- */
const qMarkSrc=(x,g)=>{const s=x.src;if(!s)return;if(s.k==='q'){const o=QZ.q.find(y=>y.id===s.id);if(o)qMark(o,g);return}
  const c=K.c.find(y=>y.id===s.id);if(c&&!g){c.due=Date.now();c.err=(c.err||0)+1;kSave();buildNav()}};
const near=(a,b)=>{a=fold(a).trim();b=fold(b).trim();if(a===b)return true;if(b.length<6||Math.abs(a.length-b.length)>1)return false;
  let i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return e+(a.length-i)+(b.length-j)<=1};
const qAnswer=(Q,g,ans)=>{const x=Q.list[Q.i];if(Q.ans!=null)return;Q.ans=ans;x._g=g;if(g)Q.ok++;else Q.wr.push(x);qMarkSrc(x,g);
  if(Q.mode==='exam'){qNext();return}Q.dl=0;qDraw()};

/* ---------- minuterie (chrono par question, examen au total) ---------- */
window.__qInit=Q=>{Q.wr=[];if(Q.mode==='exam')Q.end=Date.now()+Q.list.length*QEXS*1000;$('qTim').hidden=!(Q.mode==='chr'||Q.mode==='exam')};
const qTick=()=>{const Q=D4.q;if(!Q||Q.done||!(Q.mode==='chr'||Q.mode==='exam')||$('qView').hidden)return;const now=Date.now(),bar=$('qTim').firstElementChild;
  if(Q.mode==='chr'){if(Q.ans!=null||!Q.dl)return;const left=Q.dl-now;bar.style.width=Math.max(0,left/(QCHR*1000)*100)+'%';$('qTim').classList.toggle('low',left<5000);
    if(left<=0){Q.late=true;qAnswer(Q,false,-1)}}
  else{const left=Q.end-now;bar.style.width=Math.max(0,left/(Q.list.length*QEXS*1000)*100)+'%';$('qTim').classList.toggle('low',left<60000);$('qCount').textContent=`${Q.i+1} / ${Q.list.length} · ${t('qm_left',{t:fmt(Math.max(0,left)/1000)})}`;
    if(left<=0){for(let i=Q.i;i<Q.list.length;i++)Q.wr.push(Q.list[i]);Q.i=Q.list.length-1;Q.ans=null;qNext()}}};
setInterval(qTick,200);

/* ---------- affichage ---------- */
const qTag=x=>x.type==='tf'?t('qm_tf'):x.type==='gap'?t('qm_gap'):x.type==='qcm'?t('g_qcm'):t('g_qroc');
window.__qDraw=(Q,w)=>{const exam=Q.mode==='exam';
  if(Q.done){$('qTim').hidden=true;if(!exam)return false;const n=Q.list.length,p=Math.round(Q.ok/n*100),el=Math.round((Date.now()-Q.t0)/1000);
    w.innerHTML=`<div class="qend"><h3>${esc(t('qm_end'))}</h3>${ringSvg(Q.ok/n,40,8)}<b class="big2">${Q.ok} / ${n}</b><p>${t(p>=80?'q_great':p>=50?'q_good':'q_keep')}</p><p class="lbl">${esc(t('qm_time',{t:fmtDur(el/60)}))}</p></div>
      <div class="qrev"><h4>${esc(t('qm_rev'))}</h4>${Q.wr.length?`<ol>${Q.wr.map(x=>`<li><small>${esc(qTag(x))}</small><p>${esc(x.q)}</p><p class="qra">${esc(x.type==='qcm'?x.opts[x.ans]:x.a)}</p></li>`).join('')}</ol>`:`<p class="lbl">${esc(t('qm_none'))}</p>`}</div>
      <div class="row2"><button class="gh" data-a="back">${t('close')}</button><button class="go" data-a="again">${t('q_again')}</button></div>`;return true}
  const x=Q.list[Q.i],A=Q.ans;
  if(Q.mode==='chr'&&A==null&&!Q.dl){Q.dl=Date.now()+QCHR*1000;Q.late=false}
  if(x.type==='qcm'){
    w.innerHTML=`<small class="qt">${esc(qTag(x))}</small><p class="qq">${esc(x.q)}</p><div class="qo">${x.opts.map((o,i)=>`<button data-qo="${i}" class="${A==null||exam?'':i===x.ans?'ok':i===A?'ko':'dim'}"${A==null?'':' disabled'}><i>${'ABCDEF'[i]}</i>${esc(o)}</button>`).join('')}</div>`+
      (A!=null?`${Q.late?`<p class="qx qlate">${esc(t('qm_late'))}</p>`:''}${x.exp?`<p class="qx">${esc(x.exp)}</p>`:''}<button class="go" data-a="next">${t('q_next')}</button>`:'');return true}
  if(x.type==='tf'){const res=A!=null?`<p class="qx ${x._g?'qgood':'qbad'}"><b>${esc(t(x._g?'qm_ok':'qm_ko'))}</b>${x.v?'':` · ${esc(t('qm_was'))} : ${esc(x.a)}`}${x.exp?'<br>'+esc(x.exp):''}</p><button class="go" data-a="next">${t('q_next')}</button>`:'';
    w.innerHTML=`<small class="qt">${esc(qTag(x))}</small><p class="qq">${esc(x.q)}</p><div class="qy qprop"><small>${esc(t('qm_prop'))}</small><p>${esc(x.p)}</p></div>
      <div class="qtf"><button class="${A==null||exam?'gh':x.v?'ok':A===true?'ko':'gh'}" data-tf="1"${A==null?'':' disabled'}>${esc(t('qm_true'))}</button><button class="${A==null||exam?'gh':!x.v?'ok':A===false?'ko':'gh'}" data-tf="0"${A==null?'':' disabled'}>${esc(t('qm_false'))}</button></div>${res}`;return true}
  if(x.type==='gap'){const blank=A==null?`<input id="qGapIn" class="qgapin" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" aria-label="${esc(t('qm_fill'))}" style="width:${Math.max(5,x.w.length+2)}ch">`:`<mark class="${x._g?'qgood':'qbad'}">${esc(x.w)}</mark>`;
    w.innerHTML=`<small class="qt">${esc(qTag(x))}</small><p class="qq">${esc(x.q)}</p><div class="qy qgap"><p>${esc(x.pre)}${blank}${esc(x.post)}</p></div>`+
      (A==null?`<div class="row2"><button class="gh" data-a="gskip">${esc(t('qm_skip'))}</button><button class="go" data-a="gchk">${esc(t('qm_check'))}</button></div>`:`<p class="qx ${x._g?'qgood':'qbad'}"><b>${esc(t(x._g?'qm_ok':'qm_ko'))}</b>${!x._g&&A?` · ${esc(A)}`:''}</p><button class="go" data-a="next">${t('q_next')}</button>`);
    const i=$('qGapIn');if(i)i.focus();return true}
  return false};
/* clics et clavier pour les nouveaux types (avant le gestionnaire classique) */
$('qCard').addEventListener('click',e=>{const Q=D4.q;if(!Q||!Q.mode||Q.mode==='std'||Q.done)return;const x=Q.list[Q.i];
  const o=e.target.closest('[data-qo]');if(o&&Q.ans==null){e.stopImmediatePropagation();qAnswer(Q,+o.dataset.qo===x.ans,+o.dataset.qo);return}
  const tf=e.target.closest('[data-tf]');if(tf&&Q.ans==null){e.stopImmediatePropagation();const v=tf.dataset.tf==='1';qAnswer(Q,v===x.v,v);return}
  const a=e.target.closest('[data-a]');if(!a)return;
  if(a.dataset.a==='gchk'){e.stopImmediatePropagation();const v=($('qGapIn').value||'').trim();if(!v){$('qGapIn').focus();return}qAnswer(Q,near(v,x.w),v)}
  else if(a.dataset.a==='gskip'){e.stopImmediatePropagation();qAnswer(Q,false,'')}
  else if(a.dataset.a==='next'){e.stopImmediatePropagation();Q.late=false;qNext()}},true);
$('qCard').addEventListener('keydown',e=>{if(e.target.id==='qGapIn'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();$('qCard').querySelector('[data-a="gchk"]').click()}});
document.addEventListener('keydown',e=>{const Q=D4.q;if(!Q||Q.done||$('qView').hidden||!Q.mode||Q.mode==='std'||e.target.closest('input,textarea,select')||e.metaKey||e.ctrlKey)return;const x=Q.list[Q.i];
  if(Q.ans==null&&x.type==='qcm'&&/^[1-6]$/.test(e.key)){const b=$('qCard').querySelector(`[data-qo="${+e.key-1}"]`);if(b){e.preventDefault();b.click()}}
  else if(Q.ans==null&&x.type==='tf'&&/^[vVtT1fF0]$/.test(e.key)){e.preventDefault();$('qCard').querySelector(`[data-tf="${/^[vVtT1]$/.test(e.key)?1:0}"]`).click()}
  else if(Q.ans!=null&&e.key==='Enter'){const n=$('qCard').querySelector('[data-a="next"]');if(n){e.preventDefault();n.click()}}});
drawQModes();
