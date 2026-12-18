/* ================= v6 lot 5 : progrès — objectifs (général + par matière), historique, Jardin ou Ville ================= */
const LPG={
  fr:{goals:'Objectifs',pg_t:'Progression',pg_g:'Jardin',pg_c:'Ville',pg_d:'Le Jardin fait pousser un arbre par séance. La Ville pose un bâtiment par heure de travail ; chaque matière a son quartier.',
    og_gen:'Objectif général',og_day:'Par jour',og_week:'Par semaine',og_h:'Heures',og_rest:'Jours de repos par semaine',og_today:'Aujourd’hui',og_wk:'Cette semaine',og_of:'{a} sur {b}',
    og_ok:'Objectif de la semaine atteint. Tout ce que tu fais en plus est du bonus.',og_left:'Encore {t} cette semaine, il reste {d} jours. Pas besoin de tout faire d’un coup.',og_last:'Dernier jour de la semaine : ce qui compte, c’est la régularité, pas la perfection.',og_rest0:'Pas encore de travail aujourd’hui ? Ça peut être un jour de repos, il t’en reste {n} cette semaine.',og_dayok:'Objectif du jour atteint.',
    og_sub:'Objectifs par matière',og_subd:'Heures par semaine. Laisse 0 pour ne pas en fixer.',og_nosub:'Ajoute des matières pour leur fixer un objectif.',og_subadd:'Gérer les matières',og_hist:'Historique',og_wkof:'Semaine du {d}',og_reg:'{n} semaines régulières d’affilée',og_reg0:'Une semaine régulière, c’est atteindre ton objectif en gardant tes jours de repos.',og_hw:'h/sem.',
    c_sub:'{b} bâtiments · {q} quartiers',c_sub1:'1 bâtiment · {q} quartier(s)',c_free:'Sans matière',c_build:'en construction',c_h:'{n} h'},
  en:{goals:'Goals',pg_t:'Progress',pg_g:'Garden',pg_c:'City',pg_d:'The Garden grows one tree per session. The City adds one building per hour of work; each subject has its own district.',
    og_gen:'Main goal',og_day:'Per day',og_week:'Per week',og_h:'Hours',og_rest:'Rest days per week',og_today:'Today',og_wk:'This week',og_of:'{a} of {b}',
    og_ok:'Weekly goal reached. Anything more is a bonus.',og_left:'{t} left this week, with {d} days to go. No need to do it all at once.',og_last:'Last day of the week: consistency matters more than perfection.',og_rest0:'No work yet today? It can be a rest day — you have {n} left this week.',og_dayok:'Today’s goal reached.',
    og_sub:'Goals per subject',og_subd:'Hours per week. Leave 0 for no goal.',og_nosub:'Add subjects to set goals for them.',og_subadd:'Manage subjects',og_hist:'History',og_wkof:'Week of {d}',og_reg:'{n} consistent weeks in a row',og_reg0:'A consistent week means reaching your goal while keeping your rest days.',og_hw:'h/wk',
    c_sub:'{b} buildings · {q} districts',c_sub1:'1 building · {q} district(s)',c_free:'No subject',c_build:'under construction',c_h:'{n} h'},
  it:{goals:'Obiettivi',pg_t:'Progressi',pg_g:'Giardino',pg_c:'Città',pg_d:'Il Giardino fa crescere un albero per sessione. La Città aggiunge un edificio per ogni ora di studio; ogni materia ha il suo quartiere.',
    og_gen:'Obiettivo generale',og_day:'Al giorno',og_week:'A settimana',og_h:'Ore',og_rest:'Giorni di riposo a settimana',og_today:'Oggi',og_wk:'Questa settimana',og_of:'{a} su {b}',
    og_ok:'Obiettivo settimanale raggiunto. Il resto è un bonus.',og_left:'Ancora {t} questa settimana, mancano {d} giorni. Non serve fare tutto subito.',og_last:'Ultimo giorno della settimana: conta la costanza, non la perfezione.',og_rest0:'Ancora niente oggi? Può essere un giorno di riposo: te ne restano {n} questa settimana.',og_dayok:'Obiettivo di oggi raggiunto.',
    og_sub:'Obiettivi per materia',og_subd:'Ore a settimana. Lascia 0 per nessun obiettivo.',og_nosub:'Aggiungi delle materie per fissare obiettivi.',og_subadd:'Gestisci le materie',og_hist:'Storico',og_wkof:'Settimana del {d}',og_reg:'{n} settimane costanti di fila',og_reg0:'Una settimana costante significa raggiungere l’obiettivo tenendo i giorni di riposo.',og_hw:'h/sett.',
    c_sub:'{b} edifici · {q} quartieri',c_free:'Senza materia',c_build:'in costruzione',c_h:'{n} h'},
  ar:{goals:'الأهداف',pg_t:'التقدّم',pg_g:'الحديقة',pg_c:'المدينة',pg_d:'تنمو في الحديقة شجرة لكل جلسة. وتضيف المدينة مبنى لكل ساعة عمل، ولكل مادة حيّها.',
    og_gen:'الهدف العام',og_day:'يوميًا',og_week:'أسبوعيًا',og_h:'الساعات',og_rest:'أيام الراحة في الأسبوع',og_today:'اليوم',og_wk:'هذا الأسبوع',og_of:'{a} من {b}',
    og_ok:'تحقق هدف الأسبوع. كل ما تفعله الآن إضافة.',og_left:'بقي {t} هذا الأسبوع، وأمامك {d} أيام. لا داعي لإنجاز كل شيء دفعة واحدة.',og_last:'آخر يوم في الأسبوع: الانتظام أهم من الكمال.',og_rest0:'لم تعمل اليوم بعد؟ يمكن أن يكون يوم راحة، بقي لك {n} هذا الأسبوع.',og_dayok:'تحقق هدف اليوم.',
    og_sub:'أهداف المواد',og_subd:'ساعات في الأسبوع. اترك 0 بلا هدف.',og_nosub:'أضف مواد لتحديد أهداف لها.',og_subadd:'إدارة المواد',og_hist:'السجل',og_wkof:'أسبوع {d}',og_reg:'{n} أسابيع منتظمة متتالية',og_reg0:'الأسبوع المنتظم يعني بلوغ هدفك مع الحفاظ على أيام راحتك.',og_hw:'س/أسبوع',
    c_sub:'{b} مبانٍ · {q} أحياء',c_free:'بلا مادة',c_build:'قيد البناء',c_h:'{n} س'},
  ru:{goals:'Цели',pg_t:'Прогресс',pg_g:'Сад',pg_c:'Город',pg_d:'В Саду за каждую сессию вырастает дерево. В Городе за каждый час работы появляется здание; у каждого предмета свой район.',
    og_gen:'Общая цель',og_day:'В день',og_week:'В неделю',og_h:'Часы',og_rest:'Дней отдыха в неделю',og_today:'Сегодня',og_wk:'Эта неделя',og_of:'{a} из {b}',
    og_ok:'Цель недели достигнута. Всё остальное — бонус.',og_left:'Осталось {t} на этой неделе, впереди {d} дн. Не нужно делать всё сразу.',og_last:'Последний день недели: важна регулярность, а не идеал.',og_rest0:'Сегодня ещё не занимались? Это может быть день отдыха — осталось {n} на этой неделе.',og_dayok:'Цель на сегодня достигнута.',
    og_sub:'Цели по предметам',og_subd:'Часов в неделю. 0 — без цели.',og_nosub:'Добавьте предметы, чтобы задать им цели.',og_subadd:'Предметы',og_hist:'История',og_wkof:'Неделя с {d}',og_reg:'{n} регулярных недель подряд',og_reg0:'Регулярная неделя — это цель, достигнутая с сохранением дней отдыха.',og_hw:'ч/нед.',
    c_sub:'Зданий: {b} · районов: {q}',c_free:'Без предмета',c_build:'строится',c_h:'{n} ч'},
  zh:{goals:'目标',pg_t:'进度',pg_g:'花园',pg_c:'城市',pg_d:'花园每次专注长出一棵树。城市每学习一小时建一栋楼，每个科目都有自己的街区。',
    og_gen:'总目标',og_day:'每天',og_week:'每周',og_h:'小时',og_rest:'每周休息天数',og_today:'今天',og_wk:'本周',og_of:'{a} / {b}',
    og_ok:'本周目标已达成，之后的都是额外收获。',og_left:'本周还差 {t}，还剩 {d} 天。不必一次做完。',og_last:'本周最后一天：坚持比完美更重要。',og_rest0:'今天还没学习？可以当作休息日，本周还剩 {n} 天。',og_dayok:'今日目标已达成。',
    og_sub:'各科目标',og_subd:'每周小时数。填 0 表示不设目标。',og_nosub:'添加科目后即可设定目标。',og_subadd:'管理科目',og_hist:'历史',og_wkof:'{d} 这一周',og_reg:'连续 {n} 周保持规律',og_reg0:'规律的一周：在保留休息日的同时达成目标。',og_hw:'小时/周',
    c_sub:'{b} 栋楼 · {q} 个街区',c_free:'无科目',c_build:'建造中',c_h:'{n} 小时'},
  ja:{goals:'目標',pg_t:'進み具合',pg_g:'庭',pg_c:'街',pg_d:'庭はセッションごとに木が育ちます。街は1時間の勉強ごとに建物が建ち、科目ごとに地区があります。',
    og_gen:'全体の目標',og_day:'1日あたり',og_week:'1週間あたり',og_h:'時間',og_rest:'週の休息日',og_today:'今日',og_wk:'今週',og_of:'{a} / {b}',
    og_ok:'今週の目標を達成しました。ここからはおまけです。',og_left:'今週はあと {t}、残り {d} 日です。一度にやらなくて大丈夫。',og_last:'今週最後の日：大切なのは完璧より続けることです。',og_rest0:'今日はまだ？休息日にしても大丈夫、今週はあと {n} 日あります。',og_dayok:'今日の目標を達成しました。',
    og_sub:'科目ごとの目標',og_subd:'1週間あたりの時間。0 は目標なし。',og_nosub:'科目を追加すると目標を設定できます。',og_subadd:'科目を管理',og_hist:'履歴',og_wkof:'{d} の週',og_reg:'{n} 週連続で継続',og_reg0:'継続できた週とは、休息日を守りながら目標を達成した週です。',og_hw:'時間/週',
    c_sub:'建物 {b} · 地区 {q}',c_free:'科目なし',c_build:'建設中',c_h:'{n} 時間'}
};
for(const k in LPG)if(L[k])Object.assign(L[k],LPG[k]);
ICN.goals='<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>';
ICN.city='<path d="M3 21h18M5 21V10l4-2v13M9 21V5l6-2v18M15 21v-9l4 1.5V21M11.5 8h1M11.5 11h1M11.5 14h1"/>';

/* ---------- objectifs ---------- */
const OBJ=Object.assign({m:'day',h:GOAL,rest:1,sub:{}},store.get('gl',{}));
const glWeekH=()=>OBJ.m==='week'?OBJ.h:OBJ.h*(7-OBJ.rest);
const glDayH=()=>OBJ.m==='day'?OBJ.h:Math.round(OBJ.h/(7-OBJ.rest)*2)/2||.5;
const glSave=()=>{GOAL=clamp(glDayH(),.5,16);store.set('goal',GOAL);store.set('gl',OBJ);if($('sGoal'))$('sGoal').value=GOAL;if(typeof drawDay==='function')drawDay()};
$('sGoal').addEventListener('change',()=>{OBJ.m='day';OBJ.h=GOAL;store.set('gl',OBJ)});
const wkMins=(o=0,sub)=>{const a=weekStart(new Date());a.setDate(a.getDate()+7*o);const b=new Date(a);b.setDate(b.getDate()+7);return minsOf(inRange(a,b).filter(s=>sub===undefined||s.sub===sub))};
const wkDays=(o=0)=>{const dm=dayMap(),a=weekStart(new Date());a.setDate(a.getDate()+7*o);let n=0;for(let i=0;i<7;i++){const d=new Date(a);d.setDate(d.getDate()+i);if((dm[ymd(d)]||0)>=25)n++}return n};
/* semaines régulières : objectif hebdo atteint, les jours de repos ne cassent rien */
const glRegular=()=>{let n=0,o=wkMins(0)>=glWeekH()*60?0:-1;for(;o>-104;o--){if(wkMins(o)>=glWeekH()*60)n++;else break}return n};
const bar=(p,c)=>`<span class="pb ogb"><i style="width:${Math.round(clamp(p,0,1)*100)}%${c?';background:'+c:''}"></i></span>`;
const drawGoals=()=>{const now=new Date(),dm=dayMap(),td=dm[ymd(now)]||0,wk=wkMins(0),wh=glWeekH()*60,dh=glDayH()*60;
  const dow=(now.getDay()+6)%7,left=6-dow,restLeft=Math.max(0,OBJ.rest-(dow-(wkDays(0)-(td>=25?1:0)))),reg=glRegular();
  let msg=wk>=wh?t('og_ok'):td<1&&restLeft>0?t('og_rest0',{n:restLeft}):left<=0?t('og_last'):t('og_left',{t:fmtDur(wh-wk),d:left+1});
  const sj=SUBJ.list||[];
  const hist=[...Array(8)].map((_,i)=>{const o=-i,a=weekStart(now);a.setDate(a.getDate()+7*o);const m=wkMins(o);return{a,m,ok:m>=wh}});
  const mx=Math.max(wh,...hist.map(x=>x.m))||1;
  $('goals').innerHTML=`<div class="hd1"><h1>${esc(t('goals'))}</h1></div>
   <div class="card ogc"><div class="ogtop"><h4>${esc(t('og_gen'))}</h4>
     <div class="seg" id="ogM" role="radiogroup"><button role="radio" data-m="day" aria-checked="${OBJ.m==='day'}" class="${OBJ.m==='day'?'on':''}">${esc(t('og_day'))}</button><button role="radio" data-m="week" aria-checked="${OBJ.m==='week'}" class="${OBJ.m==='week'?'on':''}">${esc(t('og_week'))}</button></div></div>
     <div class="ogset"><label><span>${esc(t('og_h'))}</span><input type="number" id="ogH" min="0.5" max="${OBJ.m==='day'?16:100}" step="0.5" value="${OBJ.h}" inputmode="decimal"></label>
       <label><span>${esc(t('og_rest'))}</span><select id="ogR">${[0,1,2,3].map(n=>`<option value="${n}"${OBJ.rest===n?' selected':''}>${n}</option>`).join('')}</select></label></div>
     <div class="ogrow"><span>${esc(t('og_today'))}</span><b>${esc(t('og_of',{a:fmtDur(td),b:fmtDur(dh)}))}</b></div>${bar(td/dh)}
     <div class="ogrow"><span>${esc(t('og_wk'))}</span><b>${esc(t('og_of',{a:fmtDur(wk),b:fmtDur(wh)}))}</b></div>${bar(wk/wh)}
     <p class="ogmsg">${esc(msg)}</p><p class="lbl ogreg">${esc(reg?t('og_reg',{n:reg}):t('og_reg0'))}</p></div>
   <div class="card ogc"><h4>${esc(t('og_sub'))}</h4>${sj.length?`<p class="lbl">${esc(t('og_subd'))}</p><div class="ogsub">${sj.map(s=>{const g=+(OBJ.sub[s.id]||0),m=wkMins(0,s.id);
      return`<div class="ogs" style="--c:${s.c}"><div class="ogrow"><span><i></i>${esc(s.n)}</span><b>${g?esc(t('og_of',{a:fmtDur(m),b:fmtDur(g*60)})):esc(fmtDur(m))}</b><label class="ogsi"><input type="number" min="0" max="60" step="0.5" value="${g}" data-sg="${s.id}" aria-label="${esc(s.n)} · ${esc(t('og_hw'))}" inputmode="decimal"><small>${esc(t('og_hw'))}</small></label></div>${g?bar(m/(g*60),s.c):''}</div>`}).join('')}</div>`:`<p class="wempty">${esc(t('og_nosub'))}</p>`}<button class="gh sm" id="ogSj">${esc(t('og_subadd'))}</button></div>
   <div class="card ogc"><h4>${esc(t('og_hist'))}</h4><ul class="oghist">${hist.map(x=>`<li class="${x.ok?'ok':''}"><span>${esc(t('og_wkof',{d:fmtD(x.a,{day:'numeric',month:'short'})}))}</span><span class="ogbar"><i style="width:${Math.round(x.m/mx*100)}%"></i><em style="left:${Math.round(wh/mx*100)}%"></em></span><b>${esc(fmtDur(x.m))}${x.ok?' <svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>':''}</b></li>`).join('')}</ul></div>`};
$('goals').addEventListener('click',e=>{const m=e.target.closest('#ogM [data-m]');if(m&&m.dataset.m!==OBJ.m){const wh=glWeekH();OBJ.m=m.dataset.m;OBJ.h=OBJ.m==='week'?wh:Math.round(wh/(7-OBJ.rest)*2)/2||.5;glSave();drawGoals();$('ogM').querySelector(`[data-m="${OBJ.m}"]`).focus();return}
  if(e.target.closest('#ogSj'))openSet(true,'study')});
$('goals').addEventListener('change',e=>{const x=e.target;
  if(x.id==='ogH'){OBJ.h=clamp(+x.value||OBJ.h,.5,OBJ.m==='day'?16:100);glSave();drawGoals();$('ogH').focus()}
  else if(x.id==='ogR'){OBJ.rest=+x.value;glSave();drawGoals();$('ogR').focus()}
  else if(x.dataset.sg){const v=clamp(+x.value||0,0,60);if(v)OBJ.sub[x.dataset.sg]=v;else delete OBJ.sub[x.dataset.sg];store.set('gl',OBJ);drawGoals();const n=$('goals').querySelector(`[data-sg="${x.dataset.sg}"]`);n&&n.focus()}});

/* ---------- Jardin ou Ville ---------- */
let PG=store.get('pg','garden');
const GNAME={};for(const k in L)GNAME[k]=L[k].garden;
const pgApply=()=>{for(const k in L)L[k].garden=PG==='city'?(L[k].pg_c||L.fr.pg_c):GNAME[k];ICN.garden=PG==='city'?ICN.city:ICN0g;
  document.querySelectorAll('#pgSet [data-pg]').forEach(b=>{b.setAttribute('aria-checked',b.dataset.pg===PG);b.classList.toggle('on',b.dataset.pg===PG)});
  const h=$('garden').querySelector('h1');if(h)h.textContent=t('garden');buildNav();if(typeof buildSub==='function')buildSub()};
const ICN0g=ICN.garden;
$('pgSet').onclick=e=>{const b=e.target.closest('[data-pg]');if(!b)return;PG=b.dataset.pg;store.set('pg',PG);pgApply();if(view==='garden')drawGarden()};
const hsh=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const CTW=44,CTH=22,iso=(x,y,z=0)=>[(x-y)*CTW/2,(x+y)*CTH/2-z];
const pts=a=>a.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ');
const cmix=(c,k)=>`color-mix(in srgb,${c} ${100-Math.round(Math.abs(k)*100)}%,${k<0?'#000':'#fff'})`;
const cityModel=list=>{const by={};list.forEach(s=>{const k=s.sub&&SUBJ.list.some(x=>x.id===s.sub)?s.sub:'_';by[k]=(by[k]||0)+s.d/60});
  return Object.entries(by).map(([k,m])=>{const s=SUBJ.list.find(x=>x.id===k);return{k,n:s?s.n:t('c_free'),c:s?s.c:'#8A8F86',m,b:Math.floor(m/60),part:m%60>=10?(m%60)/60:0}}).filter(d=>d.b||d.part).sort((a,b)=>b.m-a.m)};
const citySvg=ds=>{const items=[],ground=[];let cx=0,cy=0,rowH=0;const tot=ds.reduce((a,d)=>a+Math.max(2,Math.ceil(Math.sqrt(d.b+(d.part?1:0)+Math.ceil((d.b+1)*.35))))**2,0),W=Math.max(6,Math.ceil(Math.sqrt(tot)*1.35));
  ds.forEach(d=>{const nb=d.b+(d.part?1:0),nt=Math.ceil((nb+1)*.35),k=Math.max(2,Math.ceil(Math.sqrt(nb+nt)));if(cx&&cx+k>W){cx=0;cy+=rowH+1;rowH=0}
    const x0=cx,y0=cy;cx+=k+1;rowH=Math.max(rowH,k);
    ground.push(`<polygon points="${pts([iso(x0-.15,y0-.15),iso(x0+k+.15,y0-.15),iso(x0+k+.15,y0+k+.15),iso(x0-.15,y0+k+.15)])}" fill="${d.c}" fill-opacity=".22" stroke="${d.c}" stroke-opacity=".5" stroke-width="1"/>`);
    const cells=[];for(let i=0;i<k*k;i++)cells.push([x0+i%k,y0+Math.floor(i/k)]);
    cells.sort((a,b)=>hsh(d.k+a)-hsh(d.k+b));
    cells.forEach(([x,y],i)=>{const r=hsh(d.k+':'+x+':'+y);
      if(i<d.b)items.push({o:x+y,svg:bld(x,y,d.c,r)});
      else if(i===d.b&&d.part)items.push({o:x+y,svg:scaf(x,y,d.c,d.part)});
      else if(i<nb+nt)items.push({o:x+y,svg:tree(x,y,r)})})});
  const all=[...ground,...items.sort((a,b)=>a.o-b.o).map(i=>i.svg)].join('');
  const H=cy+rowH,minX=-H*CTW/2-CTW,maxX=W*CTW/2+CTW,maxY=(W+H)*CTH/2+CTH;
  const slab=`<polygon points="${pts([iso(-.8,-.8),iso(W+.3,-.8),iso(W+.3,H+.3),iso(-.8,H+.3)])}" fill="var(--fill)"/><polygon points="${pts([iso(-.8,H+.3),iso(W+.3,H+.3),iso(W+.3,H+.3,-10),iso(-.8,H+.3,-10)])}" fill="var(--line)"/><polygon points="${pts([iso(W+.3,-.8),iso(W+.3,H+.3),iso(W+.3,H+.3,-10),iso(W+.3,-.8,-10)])}" fill="var(--line)" opacity=".7"/>`;
  return[`${minX} ${-110} ${maxX-minX} ${maxY+130}`,slab+all]};
const bld=(x,y,c,r)=>{const ty=r%10,tower=ty>6,house=ty<3,ins=tower?.24:.14,h=house?16:tower?48+r%5*8:22+r%4*7;
  const a=[x+ins,y+ins],b=[x+1-ins,y+ins],cc=[x+1-ins,y+1-ins],d=[x+ins,y+1-ins],P=(p,z)=>iso(p[0],p[1],z);
  let s=`<polygon points="${pts([P(b,0),P(cc,0),P(cc,h),P(b,h)])}" fill="${cmix(c,-.42)}"/><polygon points="${pts([P(d,0),P(cc,0),P(cc,h),P(d,h)])}" fill="${cmix(c,-.2)}"/>`;
  if(house){const m=[(a[0]+cc[0])/2,(a[1]+cc[1])/2];s+=`<polygon points="${pts([P(d,h),P(cc,h),P(m,h+12)])}" fill="${cmix(c,-.15)}"/><polygon points="${pts([P(b,h),P(cc,h),P(m,h+12)])}" fill="${cmix(c,-.5)}"/><polygon points="${pts([P(a,h),P(b,h),P(m,h+12)])}" fill="${cmix(c,.1)}"/><polygon points="${pts([P(a,h),P(d,h),P(m,h+12)])}" fill="${cmix(c,-.05)}"/>`}
  else s+=`<polygon points="${pts([P(a,h),P(b,h),P(cc,h),P(d,h)])}" fill="${cmix(c,.14)}"/>`;
  /* fenêtres */
  const fl=Math.floor((h-6)/9);for(let f=0;f<fl;f++){const z=6+f*9;for(const[u,face]of[[0,'L'],[1,'L'],[0,'R'],[1,'R']]){if(hsh(r+':'+f+u+face)%10<4)continue;
    const t0=.22+u*.36,t1=t0+.2,A=face==='L'?[d[0]+(cc[0]-d[0])*t0,d[1]]:[b[0],b[1]+(cc[1]-b[1])*t0],B=face==='L'?[d[0]+(cc[0]-d[0])*t1,d[1]]:[b[0],b[1]+(cc[1]-b[1])*t1];
    s+=`<polygon points="${pts([P(A,z),P(B,z),P(B,z+4.5),P(A,z+4.5)])}" fill="#F4D58D" opacity="${face==='L'?.85:.6}"/>`}}
  return`<g>${s}</g>`};
const scaf=(x,y,c,p)=>{const h=8+p*30,ins=.16,b=[x+1-ins,y+ins],cc=[x+1-ins,y+1-ins],d=[x+ins,y+1-ins],a=[x+ins,y+ins],P=(q,z)=>iso(q[0],q[1],z);
  return`<g fill="none" stroke="${c}" stroke-width="1.2" stroke-dasharray="3 2" opacity=".9"><polygon points="${pts([P(b,0),P(cc,0),P(cc,h),P(b,h)])}"/><polygon points="${pts([P(d,0),P(cc,0),P(cc,h),P(d,h)])}"/><polygon points="${pts([P(a,h),P(b,h),P(cc,h),P(d,h)])}"/></g><polygon points="${pts([P(b,0),P(cc,0),P(cc,4),P(b,4)])}" fill="${cmix(c,-.5)}"/><polygon points="${pts([P(d,0),P(cc,0),P(cc,4),P(d,4)])}" fill="${cmix(c,-.3)}"/>`};
const tree=(x,y,r)=>{const[px,py]=iso(x+.5,y+.5),s=.8+(r%5)/10,g=['#4E7A4F','#5D8A56','#3F6B46'][r%3];
  return`<g><rect x="${(px-1.2).toFixed(1)}" y="${(py-8*s).toFixed(1)}" width="2.4" height="${(8*s).toFixed(1)}" fill="#6B5444"/><ellipse cx="${px.toFixed(1)}" cy="${(py-13*s).toFixed(1)}" rx="${(7*s).toFixed(1)}" ry="${(9*s).toFixed(1)}" fill="${g}"/><ellipse cx="${(px-2).toFixed(1)}" cy="${(py-15*s).toFixed(1)}" rx="${(3*s).toFixed(1)}" ry="${(4*s).toFixed(1)}" fill="#fff" opacity=".12"/></g>`};
window.__city=list=>{const on=PG==='city',card=$('isl').parentNode;card.classList.toggle('citym',on);$('city').hidden=!on;$('isl').hidden=on;
  if(!on){$('g3').hidden=false;return false}
  ['g3t','g3k'].forEach(id=>$(id).hidden=true);$('g3').hidden=true;card.classList.remove('d3');
  const ds=cityModel(list);if(ds.length){const[vb,svg]=citySvg(ds);$('city').setAttribute('viewBox',vb);$('city').innerHTML=svg}else $('city').innerHTML='';
  $('gEmpty').hidden=ds.length>0;return true};
window.__cityAfter=list=>{if(PG!=='city')return;const ds=cityModel(list);
  $('gSub').textContent=t('total')+' · '+((n,q)=>n===1&&L[lang].c_sub1?t('c_sub1',{q}):t('c_sub',{b:n,q}))(ds.reduce((a,d)=>a+d.b,0),ds.length);
  $('gLeg').innerHTML=ds.map(d=>`<span><i class="cdot" style="background:${d.c}"></i>${esc(d.n)} · ${esc(fmtDur(d.m))}${d.part?' · '+esc(t('c_build')):''}</span>`).join('')};
window.__orgShow=(f=>v=>{f&&f(v);if(v==='goals')drawGoals()})(window.__orgShow);
pgApply();
