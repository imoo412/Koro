/* ================= v10 · Réglages : recherche, pages titrées, Kibo, Ambiance et pauses, Raccourcis =================
   - Une recherche dans l'en-tête filtre les réglages de toutes les sections en direct.
   - Chaque section a un vrai titre de page ; les groupes sont lisibles et rangés dans des cartes.
   - IA : les réglages de Kibo (façon d'aider par défaut, connaissance du planning).
   - Nouvelle section « Ambiance et pauses » : volume des ambiances, rappel de pause après 90 min.
   - Nouvelle section « Raccourcis » : tous les raccourcis clavier de l'app, selon Mac ou PC. */
const LRG={
 fr:{rg_search:'Rechercher un réglage',rg_none:'Aucun réglage ne correspond.',rg_kibo:'Kibo',rg_kmode:'Façon d’aider par défaut',rg_amb:'Ambiance et pauses',rg_vol:'Volume des ambiances',rg_pause:'Pauses',rg_keys:'Raccourcis',rg_kgen:'Partout',rg_kimm:'En plein écran',k_cmd:'Rechercher ou lancer',k_kibo:'Ouvrir Kibo',k_tab:'Aller à un onglet',k_space:'Démarrer ou mettre en pause',k_arr:'Lieu précédent ou suivant',k_f:'Plein écran',k_esc:'Fermer ou quitter'},
 en:{rg_search:'Search settings',rg_none:'No setting matches.',rg_kibo:'Kibo',rg_kmode:'Default way to help',rg_amb:'Ambience and breaks',rg_vol:'Ambience volume',rg_pause:'Breaks',rg_keys:'Shortcuts',rg_kgen:'Everywhere',rg_kimm:'In full screen',k_cmd:'Search or run',k_kibo:'Open Kibo',k_tab:'Go to a tab',k_space:'Start or pause',k_arr:'Previous or next place',k_f:'Full screen',k_esc:'Close or leave'},
 it:{rg_search:'Cerca un’impostazione',rg_none:'Nessuna impostazione corrisponde.',rg_kibo:'Kibo',rg_kmode:'Modo di aiutare predefinito',rg_amb:'Atmosfera e pause',rg_vol:'Volume delle atmosfere',rg_pause:'Pause',rg_keys:'Scorciatoie',rg_kgen:'Ovunque',rg_kimm:'A schermo intero',k_cmd:'Cerca o avvia',k_kibo:'Apri Kibo',k_tab:'Vai a una scheda',k_space:'Avvia o metti in pausa',k_arr:'Luogo precedente o successivo',k_f:'Schermo intero',k_esc:'Chiudi o esci'},
 ar:{rg_search:'ابحث عن إعداد',rg_none:'لا يوجد إعداد مطابق.',rg_kibo:'كيبو',rg_kmode:'طريقة المساعدة الافتراضية',rg_amb:'الأجواء والاستراحات',rg_vol:'مستوى صوت الأجواء',rg_pause:'الاستراحات',rg_keys:'الاختصارات',rg_kgen:'في كل مكان',rg_kimm:'في ملء الشاشة',k_cmd:'ابحث أو شغّل',k_kibo:'افتح كيبو',k_tab:'انتقل إلى تبويب',k_space:'ابدأ أو أوقف مؤقتًا',k_arr:'المكان السابق أو التالي',k_f:'ملء الشاشة',k_esc:'إغلاق أو خروج'},
 ru:{rg_search:'Найти настройку',rg_none:'Ничего не найдено.',rg_kibo:'Кибо',rg_kmode:'Как помогать по умолчанию',rg_amb:'Атмосфера и перерывы',rg_vol:'Громкость атмосферы',rg_pause:'Перерывы',rg_keys:'Сочетания клавиш',rg_kgen:'Везде',rg_kimm:'Во весь экран',k_cmd:'Найти или запустить',k_kibo:'Открыть Кибо',k_tab:'Перейти на вкладку',k_space:'Старт или пауза',k_arr:'Предыдущее или следующее место',k_f:'Во весь экран',k_esc:'Закрыть или выйти'},
 zh:{rg_search:'搜索设置',rg_none:'没有匹配的设置。',rg_kibo:'Kibo',rg_kmode:'默认帮助方式',rg_amb:'氛围与休息',rg_vol:'氛围音量',rg_pause:'休息',rg_keys:'快捷键',rg_kgen:'任何地方',rg_kimm:'全屏时',k_cmd:'搜索或启动',k_kibo:'打开 Kibo',k_tab:'前往标签页',k_space:'开始或暂停',k_arr:'上一个或下一个地点',k_f:'全屏',k_esc:'关闭或退出'},
 ja:{rg_search:'設定を検索',rg_none:'一致する設定はありません。',rg_kibo:'Kibo',rg_kmode:'標準の手伝い方',rg_amb:'環境音と休憩',rg_vol:'環境音の音量',rg_pause:'休憩',rg_keys:'ショートカット',rg_kgen:'どこでも',rg_kimm:'全画面のとき',k_cmd:'検索・起動',k_kibo:'Kiboを開く',k_tab:'タブへ移動',k_space:'開始・一時停止',k_arr:'前・次の場所',k_f:'全画面',k_esc:'閉じる・終了'}
};
for(const k in LRG)if(L[k])Object.assign(L[k],LRG[k]);
ICN.kbd='<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6 10h.01M9.5 10h.01M13 10h.01M16.5 10h.01M7.5 14h9"/>';

/* ---------- nouvelles sections (même mécanique que les autres) ---------- */
const rgMk=(k,ic,lbl)=>{const nav=$('setNav'),C=$('setC'),b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.id='st_'+k;b.setAttribute('aria-controls','sp_'+k);b.dataset.s=k;b.setAttribute('aria-selected','false');b.tabIndex=-1;
  b.innerHTML=`<svg class="i" viewBox="0 0 24 24">${ic}</svg><span></span>`;b.dataset.rl=lbl;const pr=k==='amb'?$('st_timer'):null;pr?pr.after(b):nav.append(b);
  const p=document.createElement('section');p.className='setp';p.setAttribute('role','tabpanel');p.id='sp_'+k;p.setAttribute('aria-labelledby','st_'+k);p.dataset.s=k;p.hidden=true;const pp=k==='amb'?$('sp_timer'):null;pp?pp.after(p):C.append(p);return p};
if(!$('sp_amb'))rgMk('amb',ICN.head,'rg_amb');
if(!$('sp_keys'))rgMk('keys',ICN.kbd,'rg_keys');
{const ia=$('sp_ia');if(ia&&!$('rgKibo')){const d=document.createElement('div');d.id='rgKibo';ia.append(d)}}

const rgDraw=()=>{
  document.querySelectorAll('#setNav [data-rl]').forEach(b=>b.querySelector('span').textContent=t(b.dataset.rl));
  /* un vrai titre en haut de chaque page */
  document.querySelectorAll('#setC .setp').forEach(p=>{let h=p.querySelector(':scope>.spt');if(!h){h=document.createElement('h2');h.className='spt';p.prepend(h)}
    const nb=$('st_'+p.dataset.s);h.textContent=nb?nb.querySelector('span').textContent.trim():''});
  /* Kibo, dans IA */
  const kb=$('rgKibo');if(kb)kb.innerHTML=`<h3>${esc(t('rg_kibo'))}</h3><div class="gl2 rgrows">
    <div class="rgrow"><span>${esc(t('rg_kmode'))}</span><div class="seg rgseg" role="radiogroup" aria-label="${esc(t('rg_kmode'))}">${['n','t','s'].map(m=>`<button type="button" role="radio" data-rgk="${m}" aria-checked="${KB10.mode===m}">${esc(t('kb10_'+m))}</button>`).join('')}</div></div>
    <label class="rgrow"><span>${esc(t('kb10_plan'))}</span><input type="checkbox" class="rgsw" id="rgPlan" ${KB10.plan?'checked':''}></label></div>`;
  /* Ambiance et pauses */
  const am=$('sp_amb');if(am)am.innerHTML=`<h2 class="spt">${esc(t('rg_amb'))}</h2><h3>${esc(t('t_amb'))}</h3><div class="gl2 rgrows">
    <label class="rgrow"><span>${esc(t('rg_vol'))}</span><input type="range" id="rgVol" min="0" max="1" step="0.01" value="${A.vol}"></label>
    <label class="rgrow"><span>${esc(t('only_work'))}</span><input type="checkbox" class="rgsw" id="rgLink" ${A.link?'checked':''}></label></div>
    <h3>${esc(t('rg_pause'))}</h3><div class="gl2 rgrows"><label class="rgrow"><span>${esc(t('wb_brk'))}</span><input type="checkbox" class="rgsw" id="rgBrk" ${WB.brk?'checked':''}></label></div>`;
  /* Raccourcis */
  const ks=$('sp_keys'),M=isMac?'⌘':'Ctrl',kk=a=>a.map(x=>`<kbd>${esc(x)}</kbd>`).join('<i>+</i>');
  if(ks)ks.innerHTML=`<h2 class="spt">${esc(t('rg_keys'))}</h2><h3>${esc(t('rg_kgen'))}</h3><div class="gl2 rgrows rgkeys">
    ${[[[M,'K'],'k_cmd'],[[M,'J'],'k_kibo'],[[M,'1…7'],'k_tab'],[['Esc'],'k_esc']].map(([k,l])=>`<div class="rgrow"><span>${esc(t(l))}</span><span class="rgk">${kk(k)}</span></div>`).join('')}</div>
    <h3>${esc(t('rg_kimm'))}</h3><div class="gl2 rgrows rgkeys">
    ${[[['Espace'.replace('Espace',lang==='fr'?'Espace':'Space')],'k_space'],[['←','→'],'k_arr'],[['F'],'k_f'],[['Esc'],'k_esc']].map(([k,l])=>`<div class="rgrow"><span>${esc(t(l))}</span><span class="rgk">${kk(k)}</span></div>`).join('')}</div>`;
  const si=$('rgQ');if(si){si.placeholder=t('rg_search');si.setAttribute('aria-label',t('rg_search'))}
  const no=$('rgNone');if(no)no.textContent=t('rg_none')};

/* ---------- recherche ---------- */
{const sh=document.querySelector('#set .sh');if(sh&&!$('rgQ')){const w=document.createElement('label');w.className='rgq';w.innerHTML=`<svg class="i" viewBox="0 0 24 24">${ICN.search}</svg><input id="rgQ" type="search" autocomplete="off" spellcheck="false">`;$('setH').after(w)}
 const n=document.createElement('p');n.id='rgNone';n.className='rgnone';n.hidden=true;$('setC').prepend(n)}
const rgFold=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const rgFilter=()=>{const q=rgFold($('rgQ').value.trim()),C=$('setC');
  C.querySelectorAll('.rgx').forEach(x=>x.classList.remove('rgx'));document.querySelectorAll('#setNav .rgdim').forEach(x=>x.classList.remove('rgdim'));
  if(!q){C.classList.remove('srch');$('rgNone').hidden=true;setTab(setTabK);return}
  C.classList.add('srch');let any=0;
  C.querySelectorAll('.setp').forEach(p=>{let hit=rgFold((p.querySelector('.spt')||{}).textContent).includes(q);const kids=[...p.children].filter(x=>!x.classList.contains('spt'));
    /* un groupe = un titre h3 et ce qui le suit jusqu'au prochain titre */
    const groups=[];kids.forEach(x=>{if(x.tagName==='H3'||x.id==='rgKibo'||!groups.length)groups.push([x]);else groups.at(-1).push(x)});
    let some=false;groups.forEach(g=>{const m=hit||g.some(x=>rgFold(x.textContent).includes(q));if(m)some=true;else g.forEach(x=>x.classList.add('rgx'))});
    p.hidden=!some;if(some)any++;const nb=$('st_'+p.dataset.s);if(nb)nb.classList.toggle('rgdim',!some)});
  $('rgNone').hidden=!!any};
$('rgQ').addEventListener('input',rgFilter);
$('rgQ').addEventListener('keydown',e=>{if(e.key==='Escape'&&e.target.value){e.preventDefault();e.stopPropagation();e.target.value='';rgFilter()}});
$('setNav').addEventListener('click',()=>{if($('rgQ').value){$('rgQ').value='';rgFilter()}},true);

/* ---------- actions des nouveaux réglages ---------- */
$('setC').addEventListener('click',e=>{const b=e.target.closest('[data-rgk]');if(!b)return;KB10.mode=b.dataset.rgk;store.set('kbmode',KB10.mode);try{kb10ui()}catch(x){}rgDraw()});
$('setC').addEventListener('change',e=>{const x=e.target;
  if(x.id==='rgPlan'){KB10.plan=x.checked;store.set('kbplan',KB10.plan);try{kb10ui()}catch(y){}}
  if(x.id==='rgLink'){A.link=x.checked;store.set('ambLink',A.link);const al=$('aLink');if(al)al.checked=A.link}
  if(x.id==='rgBrk'){WB.brk=x.checked;wbSave()}});
$('setC').addEventListener('input',e=>{if(e.target.id==='rgVol'){A.vol=+e.target.value;store.set('ambVol2',A.vol);const av=$('aVol');if(av)av.value=A.vol}});
/* à chaque ouverture : valeurs à jour, recherche vide */
new MutationObserver(()=>{if($('set').classList.contains('open')){rgDraw();if($('rgQ').value){$('rgQ').value='';rgFilter()}}}).observe($('set'),{attributes:true,attributeFilter:['class']});
new MutationObserver(rgDraw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
rgDraw();
CMDX.push({ic:'kbd',label:()=>t('rg_keys'),key:'raccourcis clavier shortcuts',run:()=>{$('openSet').click();setTimeout(()=>setTab('keys'),50)}});
/* sur téléphone, les sections défilent : l'onglet actif reste visible */
const rgSeen=()=>{const b=document.querySelector('#setNav [role=tab][aria-selected="true"]');if(b&&$('setNav').scrollWidth>$('setNav').clientWidth)b.scrollIntoView({inline:'center',block:'nearest',behavior:MV.rm.matches?'auto':'smooth'})};
new MutationObserver(rgSeen).observe($('setNav'),{attributes:true,subtree:true,attributeFilter:['aria-selected']});
