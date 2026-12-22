/* ================= v10 · grande refonte : dock flottant, barre du haut, palette ⌘K =================
   Plus de barre latérale : les 5 espaces vivent dans un dock flottant en bas (ordinateur et téléphone),
   avec la Session au milieu. Une barre du haut garde Kibo, la recherche et les réglages.
   ⌘K (Ctrl+K) ouvre une palette pour aller partout et tout lancer. Les autres modules v10
   y ajoutent leurs actions avec CMDX.push({...}). Aucune donnée n'est déplacée. */
const L10={
 fr:{v10_search:'Rechercher ou lancer…',v10_kibo:'Kibo',v10_more:'Plus',v10_set:'Réglages',cmd_ph:'Aller à, lancer, chercher un cours…',cmd_go:'Aller à',cmd_act:'Actions',cmd_doc:'Cours',cmd_none:'Rien trouvé pour « {q} »',cmd_hint:'↑↓ pour choisir · Entrée pour ouvrir · Échap pour fermer',a_kibo:'Demander à Kibo',a_theme:'Changer de thème clair ou sombre',v10_dock:'Navigation principale'},
 en:{v10_search:'Search or run…',v10_kibo:'Kibo',v10_more:'More',v10_set:'Settings',cmd_ph:'Go to, run, find a course…',cmd_go:'Go to',cmd_act:'Actions',cmd_doc:'Courses',cmd_none:'Nothing found for “{q}”',cmd_hint:'↑↓ to choose · Enter to open · Esc to close',a_kibo:'Ask Kibo',a_theme:'Switch light or dark theme',v10_dock:'Main navigation'},
 it:{v10_search:'Cerca o avvia…',v10_kibo:'Kibo',v10_more:'Altro',v10_set:'Impostazioni',cmd_ph:'Vai a, avvia, cerca un corso…',cmd_go:'Vai a',cmd_act:'Azioni',cmd_doc:'Corsi',cmd_none:'Nessun risultato per «{q}»',cmd_hint:'↑↓ per scegliere · Invio per aprire · Esc per chiudere',a_kibo:'Chiedi a Kibo',a_theme:'Tema chiaro o scuro',v10_dock:'Navigazione principale'},
 ar:{v10_search:'ابحث أو شغّل…',v10_kibo:'كيبو',v10_more:'المزيد',v10_set:'الإعدادات',cmd_ph:'انتقل، شغّل، ابحث عن درس…',cmd_go:'انتقل إلى',cmd_act:'إجراءات',cmd_doc:'الدروس',cmd_none:'لا نتائج لـ «{q}»',cmd_hint:'↑↓ للاختيار · Enter للفتح · Esc للإغلاق',a_kibo:'اسأل كيبو',a_theme:'تبديل الوضع الفاتح أو الداكن',v10_dock:'التنقل الرئيسي'},
 ru:{v10_search:'Найти или запустить…',v10_kibo:'Кибо',v10_more:'Ещё',v10_set:'Настройки',cmd_ph:'Перейти, запустить, найти курс…',cmd_go:'Перейти',cmd_act:'Действия',cmd_doc:'Курсы',cmd_none:'Ничего не найдено по «{q}»',cmd_hint:'↑↓ — выбор · Enter — открыть · Esc — закрыть',a_kibo:'Спросить Кибо',a_theme:'Светлая или тёмная тема',v10_dock:'Основная навигация'},
 zh:{v10_search:'搜索或启动…',v10_kibo:'Kibo',v10_more:'更多',v10_set:'设置',cmd_ph:'前往、启动、查找课程…',cmd_go:'前往',cmd_act:'操作',cmd_doc:'课程',cmd_none:'没有找到“{q}”',cmd_hint:'↑↓ 选择 · Enter 打开 · Esc 关闭',a_kibo:'问 Kibo',a_theme:'切换浅色或深色',v10_dock:'主导航'},
 ja:{v10_search:'検索・起動…',v10_kibo:'Kibo',v10_more:'その他',v10_set:'設定',cmd_ph:'移動、起動、授業を探す…',cmd_go:'移動',cmd_act:'操作',cmd_doc:'授業',cmd_none:'「{q}」は見つかりません',cmd_hint:'↑↓で選択 · Enterで開く · Escで閉じる',a_kibo:'Kiboに聞く',a_theme:'ライト／ダークを切り替え',v10_dock:'メインナビゲーション'}
};
for(const k in L10)if(L[k])Object.assign(L[k],L10[k]);

/* ---------- même navigation partout : 5 espaces (Tâches vit dans Agenda) ---------- */
N9_DESK.splice(0,N9_DESK.length,...N9_MOB.map(g=>[g[0],g[1].slice()]));
const v10groups=(fn)=>[N9_DESK,N9_MOB].forEach(G=>fn(G));
n9set();

const CMDX=[];
const v10ic=(k,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24">${ICN[k]||''}</svg>`;
ICN.search='<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>';
ICN.gear='<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>';
ICN.dots='<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>';
ICN.moon='<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>';
ICN.dl='<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>';
const isMac=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent);

/* ---------- barre du haut ---------- */
{const tb=document.createElement('header');tb.id='tb10';tb.className='tb10';$('subnav').before(tb)}
const v10top=()=>{const tb=$('tb10');
  tb.innerHTML=`<a class="tb10b" href="#" data-t10="home" aria-label="Kōro"><svg aria-hidden="true"><use href="#logo"/></svg><b>kōro</b></a>
  <button type="button" class="tb10s" data-t10="cmd" aria-label="${esc(t('v10_search'))}" aria-keyshortcuts="${isMac?'Meta+K':'Control+K'}">${v10ic('search')}<span>${esc(t('v10_search'))}</span><kbd>${isMac?'⌘':'Ctrl'} K</kbd></button>
  <div class="tb10r">
   <button type="button" class="icb tb10ins" data-t10="inst" hidden title="${esc($('instBtn')?$('instBtn').textContent.trim():'')}">${v10ic('dl')}</button>
   <button type="button" class="tb10k" data-t10="kibo" aria-keyshortcuts="${isMac?'Meta+J':'Control+J'}"><i class="kbav">${KBFACE}</i><span>${esc(t('v10_kibo'))}</span></button>
   <button type="button" class="icb tb10acc" data-t10="acc" hidden></button>
   <button type="button" class="icb" data-t10="more" aria-label="${esc(t('v10_more'))}" title="${esc(t('v10_more'))}">${v10ic('dots')}</button>
   <button type="button" class="icb" data-t10="set" aria-label="${esc(t('v10_set'))}" title="${esc(t('v10_set'))}">${v10ic('gear')}</button>
  </div>`;v10sync()};
/* reflète l'état des boutons de l'ancienne barre latérale (installer, compte) */
const v10sync=()=>{const tb=$('tb10');if(!tb)return;const ib=$('instBtn'),ab=$('accBtn'),ti=tb.querySelector('.tb10ins'),ta=tb.querySelector('.tb10acc');
  if(ti&&ib){ti.hidden=ib.hidden;const s=ib.textContent.trim();ti.title=s;ti.setAttribute('aria-label',s)}
  if(ta&&ab){ta.hidden=ab.hidden||getComputedStyle(ab).display==='none';const av=$('accAv'),tx=$('accTx');ta.innerHTML=`<span class="av">${av?av.innerHTML:''}</span>`;const s=tx?tx.textContent.trim():'';ta.title=s;ta.setAttribute('aria-label',s||t('v10_set'))}};
$('tb10').addEventListener('click',e=>{const b=e.target.closest('[data-t10]');if(!b)return;e.preventDefault();const k=b.dataset.t10;
  if(k==='home')show('home');else if(k==='cmd')cmdOpen();else if(k==='kibo')kbOpen();
  else if(k==='set')$('openSet').click();else if(k==='more')$('moreBtn').click();else if(k==='inst')$('instBtn').click();else if(k==='acc')$('accBtn').click()});
['instBtn','accBtn','accAv','accTx'].forEach(id=>{const el=$(id);if(el)new MutationObserver(v10sync).observe(el,{attributes:true,childList:true,subtree:true,characterData:true})});

/* ---------- dock flottant : #nav quitte la barre latérale ---------- */
{const d=document.createElement('div');d.id='dock10';d.className='dock10';d.setAttribute('role','navigation');document.body.append(d);d.append($('nav'))}
const v10dock=()=>{const nav=$('nav');$('dock10').setAttribute('aria-label',t('v10_dock'));
  nav.querySelectorAll('.n9ses').forEach(x=>x.remove());
  let s=nav.querySelector('.d10ses');if(!s){s=document.createElement('button');s.type='button';s.className='d10ses';s.onclick=e=>{e.stopPropagation();n9open()}}
  s.innerHTML=`<span class="d10dot">${v10ic('play')}</span><span class="d10l">${esc(t('n9_ses'))}</span>`;s.setAttribute('aria-label',t('n9_go'));s.title=t('n9_go');
  const tabs=nav.querySelectorAll('.nb');if(tabs[2])tabs[2].after(s);else nav.append(s)};
window.__bs=(f=>()=>{f&&f();v10dock()})(window.__bs);

/* ---------- palette ⌘K ---------- */
{const d=document.createElement('dialog');d.id='cmd10';d.className='cmd10';
 d.innerHTML=`<div class="cmd10w"><label class="cmd10f">${v10ic('search')}<input id="cmdQ" type="text" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="cmdL" aria-autocomplete="list"><kbd>Esc</kbd></label><div id="cmdL" class="cmd10l" role="listbox"></div><p class="cmd10h" id="cmdH"></p></div>`;
 document.body.append(d)}
const CMD={items:[],sel:0};
const cmdFold=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const cmdAll=()=>{const out=[],seen=new Set();
  NAV.forEach(([g,vs])=>vs.forEach(v=>{if(seen.has(v))return;seen.add(v);const sub=vs.length>1&&v!==g;
    out.push({grp:'go',ic:ICN[v]?v:TICN[g],label:sub?`${t('t_'+g)} › ${t(v)}`:t('t_'+g),key:t('t_'+g)+' '+t(v),run:()=>show(v)})}));
  out.push({grp:'act',ic:'play',label:t('n9_go'),key:'session pomodoro focus',run:()=>n9open()});
  out.push({grp:'act',ic:'kibo',label:t('a_kibo'),key:'kibo ia ai',run:()=>kbOpen()});
  out.push({grp:'act',ic:'moon',label:t('a_theme'),key:'theme dark light sombre clair',run:()=>{const b=$('thmSeg')&&[...$('thmSeg').querySelectorAll('button[data-t]')].find(x=>x.dataset.t===(THM==='dark'?'light':'dark'));if(b)b.click()}});
  CMDX.forEach(x=>out.push({grp:'act',ic:x.ic,label:typeof x.label==='function'?x.label():x.label,key:x.key||'',run:x.run}));
  (DOCS.d||[]).slice().sort((a,b)=>(b.open||0)-(a.open||0)).forEach(d=>out.push({grp:'doc',ic:'book',label:d.name.replace(/\.pdf$/i,''),key:'',run:()=>{show('docs');if(typeof dOpen==='function')dOpen(d.id)}}));
  return out};
const cmdDraw=()=>{const q=cmdFold($('cmdQ').value.trim()),L=$('cmdL');
  let it=cmdAll();
  if(q){const ws=q.split(/\s+/);it=it.map(x=>{const h=cmdFold(x.label+' '+x.key);if(!ws.every(w=>h.includes(w)))return null;const l=cmdFold(x.label);return{...x,sc:(l.startsWith(q)?0:l.includes(q)?1:2)+(x.grp==='doc'?.5:0)}}).filter(Boolean).sort((a,b)=>a.sc-b.sc)}
  else it=it.filter(x=>x.grp!=='doc').concat(it.filter(x=>x.grp==='doc').slice(0,4));
  it=it.slice(0,40);CMD.items=it;CMD.sel=Math.min(CMD.sel,Math.max(0,it.length-1));
  if(!it.length){L.innerHTML=`<p class="cmd10n">${esc(t('cmd_none',{q:$('cmdQ').value.trim()}))}</p>`;return}
  let last='',h='';it.forEach((x,i)=>{if(x.grp!==last){h+=`<p class="cmd10g" role="presentation">${esc(t('cmd_'+x.grp))}</p>`;last=x.grp}
    h+=`<button type="button" role="option" id="cmdO${i}" data-ci="${i}" aria-selected="${i===CMD.sel}">${x.ic==='kibo'?`<i class="kbav">${KBFACE}</i>`:v10ic(x.ic)}<span>${esc(x.label)}</span></button>`});
  L.innerHTML=h;$('cmdQ').setAttribute('aria-activedescendant','cmdO'+CMD.sel);const s=L.querySelector('[aria-selected="true"]');s&&s.scrollIntoView({block:'nearest'})};
const cmdOpen=()=>{const d=$('cmd10');if(d.open)return;document.querySelectorAll('dialog[open]').forEach(x=>{if(x!==d)x.close()});
  $('cmdQ').placeholder=t('cmd_ph');$('cmdQ').setAttribute('aria-label',t('cmd_ph'));$('cmdH').textContent=t('cmd_hint');$('cmdQ').value='';CMD.sel=0;cmdDraw();d.showModal();$('cmdQ').focus()};
const cmdRun=i=>{const x=CMD.items[i];if(!x)return;$('cmd10').close();setTimeout(()=>x.run(),0)};
$('cmdQ').addEventListener('input',()=>{CMD.sel=0;cmdDraw()});
$('cmdQ').addEventListener('keydown',e=>{if(e.isComposing)return;const n=CMD.items.length;
  if(e.key==='ArrowDown'){e.preventDefault();CMD.sel=n?(CMD.sel+1)%n:0;cmdDraw()}
  else if(e.key==='ArrowUp'){e.preventDefault();CMD.sel=n?(CMD.sel-1+n)%n:0;cmdDraw()}
  else if(e.key==='Enter'){e.preventDefault();cmdRun(CMD.sel)}});
$('cmd10').addEventListener('click',e=>{if(e.target===$('cmd10')){$('cmd10').close();return}const b=e.target.closest('[data-ci]');if(b)cmdRun(+b.dataset.ci)});
document.addEventListener('keydown',e=>{if(!(e.metaKey||e.ctrlKey)||e.altKey||e.shiftKey||e.key.toLowerCase()!=='k')return;e.preventDefault();const d=$('cmd10');d.open?d.close():cmdOpen()});

/* ---------- mise en place ---------- */
const v10all=()=>{v10top();v10dock()};
document.body.classList.add('v10');
v10all();
new MutationObserver(v10all).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
