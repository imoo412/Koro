/* ================= v4 : accueil, agenda, cours PDF, IA, Pro ================= */
ICN.home='<path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>';
ICN.cal='<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M7.5 14h3v3h-3z"/>';
ICN.docs='<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/><path d="M9 13l2.2 2.2L15.5 11"/>';
const D4={doc:null,pdf:null,zoom:store.get('dzoom',1),tool:'read',col:0,undo:[],ink:{},pen:false,obs:null,q:null};
const PDF_URL='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs';
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fmtD=(d,o)=>d.toLocaleDateString(lang==='zh'?'zh-CN':lang,o);

/* ---------- IndexedDB (PDF, encre, vignettes) ---------- */
const IDB={db:null,
  open(){if(this.db)return Promise.resolve(this.db);return new Promise((ok,ko)=>{const r=indexedDB.open('koro',1);r.onupgradeneeded=()=>{['pdf','ink','thumb'].forEach(s=>{if(!r.result.objectStoreNames.contains(s))r.result.createObjectStore(s)})};r.onsuccess=()=>{this.db=r.result;ok(this.db)};r.onerror=()=>ko(r.error)})},
  async tx(s,m,f){const db=await this.open();return new Promise((ok,ko)=>{const x=db.transaction(s,m),q=f(x.objectStore(s));x.oncomplete=()=>ok(q&&q.result);x.onerror=()=>ko(x.error)})},
  get(s,k){return this.tx(s,'readonly',o=>o.get(k))},put(s,k,v){return this.tx(s,'readwrite',o=>o.put(v,k))},del(s,k){return this.tx(s,'readwrite',o=>o.delete(k))}};
let pdfjs=null;
const pdfLoad=async()=>{if(pdfjs)return pdfjs;const m=await import(PDF_URL);m.GlobalWorkerOptions.workerSrc=PDF_URL.replace('pdf.min.mjs','pdf.worker.min.mjs');return pdfjs=m};

/* ---------- données ---------- */
const DOCS=Object.assign({d:[]},store.get('docs',{}));const dSave=()=>store.set('docs',DOCS);
const QZ=Object.assign({q:[]},store.get('quiz',{}));const qSave=()=>store.set('quiz',QZ);
const CAL=Object.assign({ev:[],src:null},store.get('cal',{}));const cSave=()=>store.set('cal',CAL);
const docById=id=>DOCS.d.find(d=>d.id===id);
const docStats=id=>{const c=K.c.filter(k=>k.doc===id),q=QZ.q.filter(x=>x.doc===id),okC=c.filter(k=>k.b>=3).length,okQ=q.filter(x=>x.last===1).length,n=c.length+q.length;return{c:c.length,q:q.length,okC,okQ,p:n?Math.round((okC+okQ)/n*100):0,due:c.filter(k=>k.due<=Date.now()).length}};

/* ---------- Accueil ---------- */
const ringSvg=(f,R=34,w=7)=>{const C=2*Math.PI*R;return`<svg class="ring" viewBox="0 0 ${2*R+w*2} ${2*R+w*2}"><circle cx="${R+w}" cy="${R+w}" r="${R}" fill="none" stroke="var(--fill)" stroke-width="${w}"/>${f>0?`<circle cx="${R+w}" cy="${R+w}" r="${R}" fill="none" stroke="var(--ink)" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${C*Math.min(1,f)} ${C}" transform="rotate(-90 ${R+w} ${R+w})"/>`:''}</svg>`};
const drawHome=()=>{const now=new Date(),h=now.getHours();
  $('hmDate').textContent=fmtD(now,{weekday:'long',day:'numeric',month:'long'});
  $('hmHi').textContent=t(h<5||h>=18?'hi_e':h<12?'hi_m':'hi_a');
  // maintenant
  const a=dayStart(now),occ=calOcc(a,new Date(+a+864e5)).filter(o=>o.e>now),cur=occ.find(o=>o.s<=now),nx=occ.find(o=>o.s>now);
  const tm=calOcc(new Date(+a+864e5),new Date(+a+2*864e5))[0];
  const row=o=>`<li style="--c:${ECOL[o.ev.k||0]}"><time>${hm(o.s)}</time><div><b>${esc(o.ev.t)}</b>${window.__evSub?window.__evSub(o.ev):''}${o.ev.l?`<small>${esc(o.ev.l)}</small>`:''}</div></li>`;
  let big='';
  if(cur)big=`<p class="nw"><span>${t('n_now')}</span><b>${esc(cur.ev.t)}</b><small>${t('n_until',{h:hm(cur.e)})}</small></p>`;
  else if(nx){const m=Math.round((nx.s-now)/6e4);big=`<p class="nw"><span>${t('n_next')}</span><b>${esc(nx.ev.t)}</b><small>${m<=90?t('n_in',{n:m}):t('n_at',{h:hm(nx.s)})}${nx.ev.l?' · '+esc(nx.ev.l):''}</small></p>`}
  else big=`<p class="nw nw0"><small>${t(CAL.ev.length?'w_free':'w_noev')}</small>${tm?`<small>${t('n_tom',{t:esc(tm.ev.t),h:hm(tm.s)})}</small>`:''}</p>`;
  const rest=occ.filter(o=>o!==cur&&o!==nx).slice(0,3);
  $('wNow').innerHTML=`<h4>${t('n_t')}</h4>${big}${rest.length?`<ul class="evl">${rest.map(row).join('')}</ul>`:''}<div class="row2"><button class="go sm" data-go="pomo">${t('n_focus')}</button><button class="gh sm" data-go="cal">${t(CAL.ev.length?'cal':'c_imp')}</button></div>`;
  // objectif
  const m=dayMap()[ymd(now)]||0,st=streak();
  $('wGoal').innerHTML=`<h4>${t('w_goal')}</h4><div class="gw">${ringSvg(m/(GOAL*60))}<div><b class="big2">${fmtDur(m)}</b><small>${t('goal_of',{a:'',b:fmtDur(GOAL*60)}).replace(/^\s*/,'')}</small>${st?`<small>${t('streak',{n:st})}</small>`:''}</div></div>`;
  // réviser
  const due=kDueN(),qn=QZ.q.filter(x=>x.last!==1).length,tot=K.c.length+QZ.q.length,okAll=K.c.filter(k=>k.b>=3).length+QZ.q.filter(x=>x.last===1).length,p=tot?Math.round(okAll/tot*100):0;
  $('wRev').innerHTML=`<h4>${t('w_rev')}</h4>`+(tot?`<p class="nw"><b>${due+qn}</b><small>${t('r_left',{c:due,q:qn})}</small></p><span class="pb"><i style="width:${p}%"></i></span><small class="lbl">${t('r_mast',{p})}</small><div class="row2">${due||!qn?`<button class="go sm" data-go="cards"${due?'':' disabled'}>${t('w_revgo')}</button>`:''}${QZ.q.length?`<button class="${due||!qn?'gh':'go'} sm" data-go="quiz">${t('quiz')}</button>`:''}</div>`:`<p class="wempty">${t('r_none')}</p><div class="row2"><button class="go sm" data-go="docs">${t('d_up')}</button><button class="gh sm" data-go="cards">${t('k_new')}</button></div>`);
  // matières
  const sj=SUBJ.list.slice(0,6);
  $('wSubj').innerHTML=`<h4>${t('subj_t')}<button class="lnk" data-go="subj">${t('see_all')}</button></h4>`+(sj.length?`<div class="sjc">${sj.map(s=>{const x=sjStats(s);return`<button data-sj="${s.id}" style="--c:${s.c}"><i></i><b>${esc(s.n)}</b><small>${x.docs?t('sj_docs',{n:x.docs})+' · ':''}${t('sj_cards',{n:x.cards})}</small><span class="pb"><i style="width:${x.p}%"></i></span></button>`}).join('')}</div>`:`<p class="wempty">${t('sj_none')}</p><button class="gh sm" data-go="subj">${t('sj_add')}</button>`);;if(window.__home6)window.__home6()
};
$('home').addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){show(g.dataset.go);return}
  const d=e.target.closest('[data-doc]');if(d){show('docs');dOpen(d.dataset.doc);return}
  if(e.target.closest('[data-up]')){show('docs');$('dFile').click();return}
  const q=e.target.closest('[data-quiz]');if(q){show('docs');qStart(q.dataset.quiz)}});
$('wGoal').onclick=()=>show('hist');$('hmSet').onclick=()=>openSet(true);

/* ---------- Agenda ---------- */
const CALS={w:0,sel:null};
const pDT=v=>{const m=v.match(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z)?)?/);if(!m)return null;const[,Y,M,D,h='0',mi='0',s='0',z]=m;return z?new Date(Date.UTC(+Y,M-1,+D,+h,+mi,+s)):new Date(+Y,M-1,+D,+h,+mi,+s)};
const loc=d=>ymd(d)+'T'+hm(d);
const parseICS=txt=>{const lines=txt.replace(/\r\n[ \t]/g,'').replace(/\n[ \t]/g,'').split(/\r?\n/),out=[];let ev=null;
  const un=s=>s.replace(/\\n/gi,' ').replace(/\\([,;\\])/g,'$1').trim();
  for(const ln of lines){if(ln==='BEGIN:VEVENT'){ev={ex:[]};continue}if(ln==='END:VEVENT'){if(ev&&ev.s)out.push(ev);ev=null;continue}if(!ev)continue;
    const i=ln.indexOf(':');if(i<0)continue;const k=ln.slice(0,i).split(';')[0].toUpperCase(),v=ln.slice(i+1),dt=k.startsWith('DT')||k==='EXDATE';
    if(k==='SUMMARY')ev.t=un(v);else if(k==='LOCATION')ev.l=un(v);else if(k==='UID')ev.uid=v;else if(k==='DTSTART'){ev.s=pDT(v);ev.allDay=!/T/.test(v)}else if(k==='DTEND')ev.e=pDT(v);else if(k==='RRULE')ev.rr=Object.fromEntries(v.split(';').map(p=>p.split('=')));else if(k==='EXDATE')v.split(',').forEach(x=>{const d=pDT(x);if(d)ev.ex.push(ymd(d))});else if(k==='STATUS'&&v==='CANCELLED')ev.cancel=1;void dt}
  const res=[],BD={SU:0,MO:1,TU:2,WE:3,TH:4,FR:5,SA:6};
  out.forEach(o=>{if(o.cancel||o.allDay)return;const dur=(o.e?o.e-o.s:3600e3);const base={t:o.t||'—',l:o.l||'',k:0,src:'ics',ex:o.ex};
    const r=o.rr;
    if(r&&r.FREQ==='WEEKLY'){const iv=+(r.INTERVAL||1);let until=r.UNTIL?pDT(r.UNTIL):null;if(!until&&r.COUNT){until=new Date(+o.s+(+r.COUNT)*7*iv*864e5)}
      const days=r.BYDAY?r.BYDAY.split(',').map(x=>BD[x.slice(-2)]).filter(x=>x!=null):[o.s.getDay()];
      days.forEach(dw=>{const s=new Date(o.s);s.setDate(s.getDate()+((dw-s.getDay()+7)%7));res.push({...base,id:nid(),s:loc(s),e:loc(new Date(+s+dur)),r:'w',iv,u:until?ymd(until):''})})}
    else if(r&&(r.FREQ==='DAILY'||r.FREQ==='MONTHLY')){const n=Math.min(+(r.COUNT||(r.FREQ==='DAILY'?120:24)),366),u=r.UNTIL?pDT(r.UNTIL):null;
      for(let i=0;i<n;i++){const s=new Date(o.s);if(r.FREQ==='DAILY')s.setDate(s.getDate()+i*(+(r.INTERVAL||1)));else s.setMonth(s.getMonth()+i*(+(r.INTERVAL||1)));if(u&&s>u)break;if(o.ex.includes(ymd(s)))continue;res.push({...base,id:nid(),s:loc(s),e:loc(new Date(+s+dur)),r:''})}}
    else res.push({...base,id:nid(),s:loc(o.s),e:loc(new Date(+o.s+dur)),r:''})});
  return res};
const calOcc=(a,b)=>{const out=[];CAL.ev.forEach(ev=>{const s0=new Date(ev.s),dur=new Date(ev.e)-s0;
  if(ev.r==='w'){const step=7*864e5*(ev.iv||1);let k=Math.max(0,Math.floor((a-s0)/step));for(;;k++){const s=new Date(s0);s.setDate(s.getDate()+k*7*(ev.iv||1));if(s>=b)break;if(ev.u&&ymd(s)>ev.u)break;if(new Date(+s+dur)<=a||(ev.ex||[]).includes(ymd(s)))continue;out.push({ev,s,e:new Date(+s+dur)})}}
  else if(s0<b&&new Date(+s0+dur)>a)out.push({ev,s:s0,e:new Date(+s0+dur)})});return out.sort((x,y)=>x.s-y.s)};
const ECOL=['#8A8F86','#3F8F95','#6F86A0','#9A6A84','#C07A7A','#C0634A','#C08A2E','#C9A75A','#4E9A66','#8E9E45','#A08A64'];
const shade=k=>`--c:${ECOL[k||0]||ECOL[0]}`;
const drawCal=()=>{const ws=new Date(+weekStart(new Date())+CALS.w*7*864e5),we=new Date(+ws+7*864e5),occ=calOcc(ws,we),now=new Date();
  const last=new Date(+we-864e5);$('calLbl').textContent=fmtD(ws,{day:'numeric',month:'short'})+' – '+fmtD(last,{day:'numeric',month:'short',year:'numeric'});
  let h0=8,h1=19;occ.forEach(o=>{h0=Math.min(h0,o.s.getHours());h1=Math.max(h1,o.e.getHours()+(o.e.getMinutes()?1:0))});h0=Math.max(0,h0);h1=Math.min(24,Math.max(h1,h0+6));
  const H=h1-h0,days=[...Array(7)].map((_,i)=>new Date(+ws+i*864e5));
  let g=`<div class="cg" style="--h:${H}" data-h0="${h0}"><div class="ch"></div>${days.map(d=>`<div class="ch${ymd(d)===ymd(now)?' on':''}"><span>${fmtD(d,{weekday:'short'})}</span><b>${d.getDate()}</b></div>`).join('')}<div class="ct">${[...Array(H)].map((_,i)=>`<span>${pad(h0+i)}:00</span>`).join('')}</div>`;
  days.forEach(d=>{const ds=ymd(d);g+=`<div class="cd" data-d="${ds}">`+occ.filter(o=>ymd(o.s)===ds).map(o=>{const top=((o.s.getHours()+o.s.getMinutes()/60)-h0)/H*100,ht=Math.max(2.2,(o.e-o.s)/36e5/H*100);return`<button class="ce" data-e="${o.ev.id}" data-day="${ds}" style="top:${top}%;height:${ht}%;${shade(o.ev.k)}"><b>${esc(o.ev.t)}</b><small>${window.__evTag?window.__evTag(o.ev):''}${hm(o.s)}–${hm(o.e)}${o.ev.l?' · '+esc(o.ev.l):''}</small><i class="rz" aria-hidden="true"></i></button>`}).join('')+(ds===ymd(now)&&now.getHours()>=h0&&now.getHours()<h1?`<i class="cn" style="top:${((now.getHours()+now.getMinutes()/60)-h0)/H*100}%"></i>`:'')+`</div>`});
  $('calW').innerHTML=g+'</div><p class="lbl ctip">'+t('c_tip')+'</p>';
  $('calD').innerHTML=days.map(d=>{const ds=ymd(d),l=occ.filter(o=>ymd(o.s)===ds);return`<div class="card cdl${ds===ymd(now)?' on':''}"><h4>${fmtD(d,{weekday:'long',day:'numeric',month:'short'})}</h4>${l.length?l.map(o=>`<button class="cr" data-e="${o.ev.id}" data-day="${ds}" style="${shade(o.ev.k)}"><time>${hm(o.s)}<br>${hm(o.e)}</time><div><b>${esc(o.ev.t)}</b>${window.__evSub?window.__evSub(o.ev):''}${o.ev.l?`<small>${esc(o.ev.l)}</small>`:''}</div></button>`).join(''):`<p class="lbl">${t('c_none')}</p>`}</div>`}).join('');
  $('calSrc').textContent=CAL.src?t('c_src',{n:CAL.src.n,f:CAL.src.name}):'';
};
$('calNav').onclick=e=>{const b=e.target.closest('[data-o]');if(b){CALS.w+=+b.dataset.o;drawCal()}};
$('calToday').onclick=()=>{CALS.w=0;drawCal()};
$('calImp').onclick=()=>$('calFile').click();
$('calFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  try{const evs=parseICS(await f.text());if(!evs.length){toast(t('c_empty'));return}
    CAL.ev=CAL.ev.filter(x=>x.src!=='ics').concat(evs);CAL.src={name:f.name,n:evs.length,at:Date.now()};cSave();CALS.w=0;drawCal();toast(t('c_ok',{n:evs.length}))}
  catch(x){toast(t('c_bad'))}};
const evOpen=(id,day)=>{const ev=id?CAL.ev.find(x=>x.id===id):null,d=$('evDlg');CALS.sel=ev;CALS.day=day||null;
  const s=ev?new Date(ev.s):new Date(Math.ceil(Date.now()/36e5)*36e5),e=ev?new Date(ev.e):new Date(+s+36e5);
  $('evH').textContent=t(ev?'c_edit':'c_add');$('evT').value=ev?ev.t:'';$('evL').value=ev?ev.l:'';$('evD').value=day||ymd(s);$('evS').value=hm(s);$('evE').value=hm(e);$('evR').value=ev?ev.r:'';
  if(ev&&ev.r==='w')$('evD').value=ymd(s);if(ev&&ev.r==='w'&&day){CALS.occ=day}else CALS.occ=null;
  $('evK').innerHTML=ECOL.map((_,k)=>k).map(k=>`<button type="button" data-k="${k}" style="${shade(k)}" class="${(ev?ev.k:0)===k?'on':''}" aria-label="${k+1}"></button>`).join('');
  $('evDel').hidden=!ev;if(window.__evFill)window.__evFill(ev);d.showModal();$('evT').focus()};
$('evK').onclick=e=>{const b=e.target.closest('[data-k]');if(b)$('evK').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};
$('evNo').onclick=()=>$('evDlg').close();
$('evDel').onclick=()=>{const ev=CALS.sel;if(!ev)return;const one=CALS.occ;$('evDlg').close();ask(one?t('c_del1q',{t:ev.t,d:fmtD(new Date(one+'T12:00'),{weekday:'long',day:'numeric',month:'long'})}):t('c_delq')+'\n\n'+ev.t,t('c_del1')).then(ok=>{if(!ok)return;if(one){ev.ex=(ev.ex||[]).concat(one)}else CAL.ev=CAL.ev.filter(x=>x!==ev);cSave();drawCal();if(view==='home')drawHome();toast(t('c_deld'))})};
$('evF').onsubmit=e=>{e.preventDefault();const d=$('evD').value,s=$('evS').value,en=$('evE').value;if(!d||!s||!en)return;
  if(en<=s){toast(t('c_badt'));return}
  const k=+(($('evK').querySelector('.on')||{}).dataset||{}).k||0,o={t:$('evT').value.trim()||'—',l:$('evL').value.trim(),s:d+'T'+s,e:d+'T'+en,r:$('evR').value,k};if(window.__evExtra)Object.assign(o,window.__evExtra());
  const ev=CALS.sel;if(ev)Object.assign(ev,o);else CAL.ev.push({id:nid(),iv:1,ex:[],...o});cSave();$('evDlg').close();drawCal();if(window.__evAfter)window.__evAfter(ev||CAL.ev[CAL.ev.length-1],!ev)};
$('calAdd').onclick=()=>evOpen(null);
$('cal').addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(b){evOpen(b.dataset.e,b.dataset.day);return}
  const c=e.target.closest('.cd');if(c&&e.target===c&&matchMedia('(pointer:fine)').matches){const r=c.getBoundingClientRect(),cg=c.closest('.cg'),H=+getComputedStyle(cg).getPropertyValue('--h'),h0=+cg.querySelector('.ct span').textContent.slice(0,2),hh=Math.floor(h0+(e.clientY-r.top)/r.height*H);evOpen(null,c.dataset.d);$('evS').value=pad(hh)+':00';$('evE').value=pad(Math.min(23,hh+1))+':00'}});

/* ---------- Cours PDF : bibliothèque ---------- */
const drawDocs=()=>{if(D4.doc){return}
  $('dGrid').innerHTML=DOCS.d.length?[...DOCS.d].sort((a,b)=>(b.open||b.added)-(a.open||a.added)).map(d=>{const s=docStats(d.id);return`<div class="card dc" data-doc="${d.id}"><div class="th" data-open="1"><img alt="" data-th="${d.id}"></div><div class="dm"><b title="${esc(d.name)}">${esc(d.name)}</b><small>${t('d_pages',{n:d.pl?d.pl.length:d.pages})}${s.c+s.q?' · '+t('d_items',{n:s.c+s.q}):''}</small><span class="pb"><i style="width:${s.p}%"></i></span></div><div class="da"><button class="gh sm" data-open="1">${t('d_open')}</button>${s.q?`<button class="gh sm" data-quiz="${d.id}">${t('d_quiz')}</button>`:''}<button class="icb" data-del="1" aria-label="${t('c_del')}"><svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg></button></div></div>`}).join(''):`<div class="card dempty"><svg class="i" viewBox="0 0 24 24">${ICN.docs}</svg><b>${t('d_empty')}</b><p class="lbl">${t('d_empty2')}</p><button class="go sm" data-up="1">${t('d_up')}</button></div>`;
  $('dGrid').querySelectorAll('img[data-th]').forEach(async im=>{try{const u=await IDB.get('thumb',im.dataset.th);if(u)im.src=u}catch(e){}})};
const dAdd=async files=>{let n=0;for(const f of files){if(!/pdf$/i.test(f.type)&&!/\.pdf$/i.test(f.name))continue;if(typeof QL==="function"&&DOCS.d.length>=QL().docs){proOpen(t('q_docs',{n:QL().docs}));break}
    try{toast(t('d_adding',{f:f.name}));const buf=await f.arrayBuffer(),pj=await pdfLoad(),doc=await pj.getDocument({data:buf.slice(0)}).promise,id=nid();
      const pg=await doc.getPage(1),vp=pg.getViewport({scale:1}),sc=360/vp.width,v2=pg.getViewport({scale:sc}),cv=document.createElement('canvas');cv.width=v2.width;cv.height=v2.height;
      await pg.render({canvasContext:cv.getContext('2d'),viewport:v2}).promise;
      await IDB.put('pdf',id,new Blob([buf],{type:'application/pdf'}));await IDB.put('thumb',id,cv.toDataURL('image/jpeg',.7));
      DOCS.d.push({id,sub:D4.upSub||null,name:f.name.replace(/\.pdf$/i,''),pages:doc.numPages,added:Date.now(),open:0,page:1,sub:null});n++;doc.destroy()}
    catch(e){console.error(e);toast(t('d_bad',{f:f.name}))}}
  D4.upSub=null;if(n){dSave();drawDocs();if(view==='home')drawHome();toast(t('d_added',{n}))}};
$('dUp').onclick=()=>$('dFile').click();
$('dFile').onchange=e=>{const f=[...e.target.files];e.target.value='';dAdd(f)};
$('docs').addEventListener('dragover',e=>{if(!D4.doc){e.preventDefault();$('dLib').classList.add('drop')}});
$('docs').addEventListener('dragleave',()=>$('dLib').classList.remove('drop'));
$('docs').addEventListener('drop',e=>{$('dLib').classList.remove('drop');if(D4.doc)return;e.preventDefault();dAdd([...e.dataTransfer.files])});
$('dGrid').onclick=async e=>{if(e.target.closest('[data-up]')){$('dFile').click();return}
  const c=e.target.closest('[data-doc]');if(!c)return;const id=c.dataset.doc,d=docById(id);
  if(e.target.closest('[data-del]')){ask(t('d_delq')+'\n\n'+d.name,t('del')).then(ok=>{if(!ok)return;DOCS.d=DOCS.d.filter(x=>x!==d);dSave();['pdf','ink','thumb'].forEach(s=>IDB.del(s,id).catch(()=>{}));QZ.q=QZ.q.filter(x=>x.doc!==id);qSave();K.c.forEach(k=>{if(k.doc===id)delete k.doc});kSave();drawDocs()});return}
  if(e.target.closest('[data-quiz]')){qStart(id);return}
  if(e.target.closest('[data-open]'))dOpen(id)};

/* ---------- Lecteur + annotations (v6) ----------
   Pages (doc.pl : PDF, vierge, lignée, quadrillée, à points ; dupliquer, déplacer, supprimer),
   texte au clavier, gomme précise ou trait entier, historique unique annuler/rétablir (50 étapes),
   export PDF (pdf-lib, annotations incluses) et impression. Les annotations restent vectorielles :
   D4.ink[idPage] = [{c,w,h,p:[[x,y]…]} | {t:1,x,y,w,s,c,z,b}], coordonnées relatives à la page. */
const LC6={
fr:{dv_text:'Texte',dv_undo:'Annuler',dv_redo:'Rétablir',dv_pages:'Pages',dv_more:'Exporter ou imprimer',dv_add:'Page',dv_blank:'Page vierge',dv_lined:'Page lignée',dv_grid:'Page quadrillée',dv_dot:'Page à points',dv_dup:'Dupliquer',dv_up:'Monter',dv_down:'Descendre',dv_del:'Supprimer la page',dv_menu:'Options de la page {n}',dv_go:'Page {n}',dv_added:'Page ajoutée.',dv_deld:'Page supprimée. « Annuler » la remet.',dv_last:'Un cours garde au moins une page.',dv_box:'Zone de texte',dv_move:'Déplacer le texte',dv_wid:'Largeur du texte',dv_s0:'Petit texte',dv_s1:'Texte moyen',dv_s2:'Grand texte',dv_b:'Gras',dv_bk:'G',dv_epx:'Précise',dv_est:'Trait entier',dv_emode:'Type de gomme',dv_e0:'Gomme fine',dv_e1:'Gomme moyenne',dv_e2:'Gomme large',dv_pdf:'Exporter en PDF',dv_print:'Imprimer',dv_prep:'Préparation du document…',dv_done:'PDF prêt.',dv_err:'Ça n’a pas marché. Vérifie ta connexion puis réessaie.',dv_sfx:'annoté',dv_ink:'Noir,Bleu,Rouge,Rose',dv_hl:'Jaune,Bleu ciel,Rose,Lilas'},
en:{dv_text:'Text',dv_undo:'Undo',dv_redo:'Redo',dv_pages:'Pages',dv_more:'Export or print',dv_add:'Page',dv_blank:'Blank page',dv_lined:'Lined page',dv_grid:'Grid page',dv_dot:'Dotted page',dv_dup:'Duplicate',dv_up:'Move up',dv_down:'Move down',dv_del:'Delete page',dv_menu:'Page {n} options',dv_go:'Page {n}',dv_added:'Page added.',dv_deld:'Page deleted. “Undo” brings it back.',dv_last:'A course keeps at least one page.',dv_box:'Text box',dv_move:'Move text',dv_wid:'Text width',dv_s0:'Small text',dv_s1:'Medium text',dv_s2:'Large text',dv_b:'Bold',dv_bk:'B',dv_epx:'Precise',dv_est:'Whole stroke',dv_emode:'Eraser type',dv_e0:'Fine eraser',dv_e1:'Medium eraser',dv_e2:'Wide eraser',dv_pdf:'Export as PDF',dv_print:'Print',dv_prep:'Preparing the document…',dv_done:'PDF ready.',dv_err:'That didn’t work. Check your connection and try again.',dv_sfx:'annotated',dv_ink:'Black,Blue,Red,Pink',dv_hl:'Yellow,Sky blue,Pink,Lilac'},
it:{dv_text:'Testo',dv_undo:'Annulla',dv_redo:'Ripristina',dv_pages:'Pagine',dv_more:'Esporta o stampa',dv_add:'Pagina',dv_blank:'Pagina bianca',dv_lined:'Pagina a righe',dv_grid:'Pagina a quadretti',dv_dot:'Pagina a puntini',dv_dup:'Duplica',dv_up:'Sposta su',dv_down:'Sposta giù',dv_del:'Elimina pagina',dv_menu:'Opzioni pagina {n}',dv_go:'Pagina {n}',dv_added:'Pagina aggiunta.',dv_deld:'Pagina eliminata. «Annulla» la ripristina.',dv_last:'Un corso ha almeno una pagina.',dv_box:'Casella di testo',dv_move:'Sposta il testo',dv_wid:'Larghezza del testo',dv_s0:'Testo piccolo',dv_s1:'Testo medio',dv_s2:'Testo grande',dv_b:'Grassetto',dv_bk:'G',dv_epx:'Precisa',dv_est:'Tratto intero',dv_emode:'Tipo di gomma',dv_e0:'Gomma fine',dv_e1:'Gomma media',dv_e2:'Gomma larga',dv_pdf:'Esporta in PDF',dv_print:'Stampa',dv_prep:'Preparazione del documento…',dv_done:'PDF pronto.',dv_err:'Non ha funzionato. Controlla la connessione e riprova.',dv_sfx:'annotato',dv_ink:'Nero,Blu,Rosso,Rosa',dv_hl:'Giallo,Azzurro,Rosa,Lilla'},
ar:{dv_text:'نص',dv_undo:'تراجع',dv_redo:'إعادة',dv_pages:'الصفحات',dv_more:'تصدير أو طباعة',dv_add:'صفحة',dv_blank:'صفحة فارغة',dv_lined:'صفحة مسطّرة',dv_grid:'صفحة مربّعات',dv_dot:'صفحة منقّطة',dv_dup:'تكرار',dv_up:'نقل لأعلى',dv_down:'نقل لأسفل',dv_del:'حذف الصفحة',dv_menu:'خيارات الصفحة {n}',dv_go:'الصفحة {n}',dv_added:'أُضيفت الصفحة.',dv_deld:'حُذفت الصفحة. «تراجع» يعيدها.',dv_last:'يحتفظ الدرس بصفحة واحدة على الأقل.',dv_box:'مربع نص',dv_move:'نقل النص',dv_wid:'عرض النص',dv_s0:'نص صغير',dv_s1:'نص متوسط',dv_s2:'نص كبير',dv_b:'عريض',dv_bk:'ع',dv_epx:'دقيقة',dv_est:'الخط كاملًا',dv_emode:'نوع الممحاة',dv_e0:'ممحاة رفيعة',dv_e1:'ممحاة متوسطة',dv_e2:'ممحاة عريضة',dv_pdf:'تصدير PDF',dv_print:'طباعة',dv_prep:'جارٍ تجهيز المستند…',dv_done:'ملف PDF جاهز.',dv_err:'لم ينجح ذلك. تحقّق من اتصالك ثم أعد المحاولة.',dv_sfx:'مع التعليقات',dv_ink:'أسود,أزرق,أحمر,وردي',dv_hl:'أصفر,أزرق سماوي,وردي,ليلكي'},
ru:{dv_text:'Текст',dv_undo:'Отменить',dv_redo:'Повторить',dv_pages:'Страницы',dv_more:'Экспорт или печать',dv_add:'Страница',dv_blank:'Пустая страница',dv_lined:'Страница в линейку',dv_grid:'Страница в клетку',dv_dot:'Страница в точку',dv_dup:'Дублировать',dv_up:'Выше',dv_down:'Ниже',dv_del:'Удалить страницу',dv_menu:'Параметры страницы {n}',dv_go:'Страница {n}',dv_added:'Страница добавлена.',dv_deld:'Страница удалена. «Отменить» вернёт её.',dv_last:'В курсе остаётся хотя бы одна страница.',dv_box:'Текстовое поле',dv_move:'Переместить текст',dv_wid:'Ширина текста',dv_s0:'Мелкий текст',dv_s1:'Средний текст',dv_s2:'Крупный текст',dv_b:'Жирный',dv_bk:'Ж',dv_epx:'Точный',dv_est:'Весь штрих',dv_emode:'Тип ластика',dv_e0:'Тонкий ластик',dv_e1:'Средний ластик',dv_e2:'Широкий ластик',dv_pdf:'Экспорт в PDF',dv_print:'Печать',dv_prep:'Готовим документ…',dv_done:'PDF готов.',dv_err:'Не получилось. Проверь подключение и попробуй снова.',dv_sfx:'с пометками',dv_ink:'Чёрный,Синий,Красный,Розовый',dv_hl:'Жёлтый,Голубой,Розовый,Сиреневый'},
zh:{dv_text:'文字',dv_undo:'撤销',dv_redo:'重做',dv_pages:'页面',dv_more:'导出或打印',dv_add:'页面',dv_blank:'空白页',dv_lined:'横线页',dv_grid:'方格页',dv_dot:'点阵页',dv_dup:'复制',dv_up:'上移',dv_down:'下移',dv_del:'删除页面',dv_menu:'第 {n} 页选项',dv_go:'第 {n} 页',dv_added:'已添加页面。',dv_deld:'已删除页面。点「撤销」可恢复。',dv_last:'课程至少保留一页。',dv_box:'文本框',dv_move:'移动文字',dv_wid:'文字宽度',dv_s0:'小字',dv_s1:'中字',dv_s2:'大字',dv_b:'加粗',dv_bk:'B',dv_epx:'精确',dv_est:'整笔',dv_emode:'橡皮擦类型',dv_e0:'细橡皮擦',dv_e1:'中橡皮擦',dv_e2:'粗橡皮擦',dv_pdf:'导出为 PDF',dv_print:'打印',dv_prep:'正在准备文档…',dv_done:'PDF 已就绪。',dv_err:'没有成功。请检查网络后重试。',dv_sfx:'带批注',dv_ink:'黑,蓝,红,粉',dv_hl:'黄,天蓝,粉,淡紫'},
ja:{dv_text:'テキスト',dv_undo:'取り消す',dv_redo:'やり直す',dv_pages:'ページ',dv_more:'書き出し・印刷',dv_add:'ページ',dv_blank:'白紙ページ',dv_lined:'罫線ページ',dv_grid:'方眼ページ',dv_dot:'ドット方眼ページ',dv_dup:'複製',dv_up:'上へ移動',dv_down:'下へ移動',dv_del:'ページを削除',dv_menu:'{n}ページのオプション',dv_go:'{n}ページ',dv_added:'ページを追加しました。',dv_deld:'ページを削除しました。「取り消す」で戻せます。',dv_last:'講義には少なくとも1ページが必要です。',dv_box:'テキストボックス',dv_move:'テキストを移動',dv_wid:'テキストの幅',dv_s0:'小さい文字',dv_s1:'中くらいの文字',dv_s2:'大きい文字',dv_b:'太字',dv_bk:'B',dv_epx:'部分消し',dv_est:'ストローク全体',dv_emode:'消しゴムの種類',dv_e0:'細い消しゴム',dv_e1:'中くらいの消しゴム',dv_e2:'太い消しゴム',dv_pdf:'PDFで書き出す',dv_print:'印刷',dv_prep:'書類を準備しています…',dv_done:'PDFができました。',dv_err:'うまくいきませんでした。接続を確認してもう一度お試しください。',dv_sfx:'注釈付き',dv_ink:'黒,青,赤,ピンク',dv_hl:'黄,水色,ピンク,ライラック'}};
for(const k in LC6)if(L[k])Object.assign(L[k],LC6[k]);

const INKC=['#111111','#1f5eff','#e5383b','#ff8fab'],HLC=['#ffd60a','#7dd3fc','#ff8fab','#c4b5fd'];
const TXZ=[.018,.026,.038],ERR=[.008,.016,.03],HMAX=50,TPLS=['blank','lined','grid','dot'];
Object.assign(D4,{redo:[],ed:null,edT:0,skipClick:false,ratio:1.4142,busy:false,menuA:null,
  er:{m:store.get('dermode','px'),s:store.get('dersz',1)},tx:{z:store.get('dtxz',1),b:false},side:store.get('dside',innerWidth>900)});
let txfC='';const TXF=()=>txfC||(txfC=getComputedStyle(document.body).fontFamily||'sans-serif');
const r4=v=>+(+v).toFixed(4);

/* pages */
const plInit=d=>{if(!Array.isArray(d.pl)||!d.pl.length)d.pl=[...Array(Math.max(1,d.pages||1))].map((_,i)=>({id:String(i+1),src:i+1}))};
const pgAt=n=>D4.doc&&D4.doc.pl[n-1];
const inkOf=n=>{const p=pgAt(n);if(!p)return[];return D4.ink[p.id]||(D4.ink[p.id]=[])};
const pageEl=n=>$('dPages').querySelector(`[data-p="${n}"]`);
const posOf=id=>D4.doc?D4.doc.pl.findIndex(p=>p.id===id)+1:0;
const inView=el=>{const r=el.getBoundingClientRect();return r.bottom>60&&r.top<innerHeight-40};
const drawTpl=(cv,tpl)=>{const c=cv.getContext('2d'),W=cv.width,H=cv.height,lw=Math.max(1,W/900);c.fillStyle='#fff';c.fillRect(0,0,W,H);
  if(tpl==='lined'){const s=W/26;c.strokeStyle='#c6d3e0';c.lineWidth=lw;c.beginPath();for(let y=s*3;y<H-s*.5;y+=s){c.moveTo(0,y);c.lineTo(W,y)}c.stroke();c.strokeStyle='#e8bcb6';c.beginPath();c.moveTo(W*.11,0);c.lineTo(W*.11,H);c.stroke()}
  else if(tpl==='grid'){const s=W/42;c.strokeStyle='#dbe2e8';c.lineWidth=lw;c.beginPath();for(let x=s;x<W;x+=s){c.moveTo(x,0);c.lineTo(x,H)}for(let y=s;y<H;y+=s){c.moveTo(0,y);c.lineTo(W,y)}c.stroke()}
  else if(tpl==='dot'){const s=W/42,r=Math.max(1,W/650);c.fillStyle='#a9b3bc';c.beginPath();for(let x=s;x<W;x+=s)for(let y=s;y<H;y+=s){c.moveTo(x+r,y);c.arc(x,y,r,0,Math.PI*2)}c.fill()}};

/* dessin des annotations (traits + textes) */
const txLines=(c,s,max)=>{const out=[];String(s).split('\n').forEach(par=>{let line='';par.split(/(\s+)/).forEach(w=>{if(!w)return;const tst=line+w;if(line.trim()&&w.trim()&&c.measureText(tst).width>max){out.push(line.replace(/\s+$/,''));line=w}else line=tst});out.push(line)});return out};
let txCtx=null;const txH=(s,W,H)=>{const c=txCtx||(txCtx=document.createElement('canvas').getContext('2d'));const fs=s.z*W;c.font=`${s.b?700:400} ${fs}px ${TXF()}`;return txLines(c,s.s,s.w*W).length*fs*1.3/H};
const drawItems=(c,W,H,arr,skip)=>{(arr||[]).forEach(s=>{if(s===skip)return;c.save();
  if(s.t){const fs=s.z*W;c.font=`${s.b?700:400} ${fs}px ${TXF()}`;c.fillStyle=s.c;c.textBaseline='top';txLines(c,s.s,s.w*W).forEach((l,i)=>c.fillText(l,s.x*W,s.y*H+fs*.15+i*fs*1.3))}
  else{c.lineCap=c.lineJoin='round';c.strokeStyle=s.c;c.globalAlpha=s.h?.38:1;if(s.h)c.globalCompositeOperation='multiply';c.lineWidth=s.w*W;c.beginPath();s.p.forEach(([x,y],i)=>i?c.lineTo(x*W,y*H):c.moveTo(x*W,y*H));if(s.p.length===1)c.lineTo(s.p[0][0]*W+.1,s.p[0][1]*H);c.stroke()}
  c.restore()})};
const drawInk=(cv,n)=>{const c=cv.getContext('2d');c.clearRect(0,0,cv.width,cv.height);drawItems(c,cv.width,cv.height,inkOf(n),D4.ed&&D4.ed.item)};
const inkSave=(()=>{let tm;return()=>{clearTimeout(tm);const d=D4.doc;tm=setTimeout(()=>{if(d&&D4.doc===d)IDB.put('ink',d.id,D4.ink).catch(()=>{})},500)}})();
const redrawPage=n=>{const w=pageEl(n);if(w&&w.dataset.r==='1')drawInk(w.querySelector('.ik'),n);thumbDirty(n)};

/* barre d'outils */
const dTools=()=>{$('dTools').querySelectorAll('button').forEach(b=>{const on=b.dataset.tool===D4.tool;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  const tl=D4.tool;let h='';
  if(tl==='pen'||tl==='hl'||tl==='text'){const cs=tl==='hl'?HLC:INKC,nm=t(tl==='hl'?'dv_hl':'dv_ink').split(',');h=cs.map((x,i)=>`<button data-c="${i}" class="${i===D4.col?'on':''}" style="--c:${x}" aria-pressed="${i===D4.col}" aria-label="${esc(nm[i]||x)}"></button>`).join('')}
  if(tl==='text')h+=`<span class="dsep" aria-hidden="true"></span>`+TXZ.map((_,i)=>`<button class="tz${D4.tx.z===i?' on':''}" data-tz="${i}" aria-pressed="${D4.tx.z===i}" aria-label="${esc(t('dv_s'+i))}" style="font-size:${[11,14,18][i]}px">A</button>`).join('')+`<button class="tb${D4.tx.b?' on':''}" data-tb="1" aria-pressed="${D4.tx.b}" aria-label="${esc(t('dv_b'))}">${esc(t('dv_bk'))}</button>`;
  if(tl==='erase')h=`<div class="seg" role="group" aria-label="${esc(t('dv_emode'))}"><button data-em="px" class="${D4.er.m==='px'?'on':''}" aria-pressed="${D4.er.m==='px'}">${esc(t('dv_epx'))}</button><button data-em="st" class="${D4.er.m==='st'?'on':''}" aria-pressed="${D4.er.m==='st'}">${esc(t('dv_est'))}</button></div>`+ERR.map((_,i)=>`<button class="esz${D4.er.s===i?' on':''}" data-es="${i}" aria-pressed="${D4.er.s===i}" aria-label="${esc(t('dv_e'+i))}"><i style="--d:${[5,9,14][i]}px"></i></button>`).join('');
  $('dCol').hidden=!h;$('dCol').innerHTML=h;
  const P=$('dPages');P.classList.toggle('drawing',tl!=='read');P.classList.toggle('pen',D4.pen);P.classList.toggle('txt',tl==='text');P.classList.toggle('era',tl==='erase')};
$('dTools').onclick=e=>{const b=e.target.closest('[data-tool]');if(!b)return;edCommit();const pv=D4.tool;D4.tool=b.dataset.tool;if((pv==='hl')!==(D4.tool==='hl'))D4.col=0;dTools()};
$('dCol').addEventListener('mousedown',e=>{if(D4.ed)e.preventDefault()});
$('dCol').onclick=e=>{const b=e.target.closest('button');if(!b)return;const E=D4.ed;
  if(b.dataset.c!=null){D4.col=+b.dataset.c;if(E){E.o.c=INKC[D4.col];edStyle()}}
  else if(b.dataset.tz!=null){D4.tx.z=+b.dataset.tz;store.set('dtxz',D4.tx.z);if(E){E.o.z=TXZ[D4.tx.z];edStyle()}}
  else if(b.dataset.tb){D4.tx.b=!D4.tx.b;if(E){E.o.b=D4.tx.b?1:0;edStyle()}}
  else if(b.dataset.em){D4.er.m=b.dataset.em;store.set('dermode',D4.er.m)}
  else if(b.dataset.es!=null){D4.er.s=+b.dataset.es;store.set('dersz',D4.er.s)}
  dTools();const nb=$('dCol').querySelector(b.dataset.c!=null?`[data-c="${b.dataset.c}"]`:b.dataset.tz!=null?`[data-tz="${b.dataset.tz}"]`:b.dataset.tb?'[data-tb]':b.dataset.em?`[data-em="${b.dataset.em}"]`:`[data-es="${b.dataset.es}"]`);
  if(E)E.el.querySelector('textarea').focus({preventScroll:true});else if(nb)nb.focus()};
const dLabels=()=>{const S=(id,k)=>{const e=$(id);if(e){e.setAttribute('aria-label',t(k));e.title=t(k)}};S('dUndo','dv_undo');S('dRedo','dv_redo');S('dSideT','dv_pages');S('dMore','dv_more');$('dSide').setAttribute('aria-label',t('dv_pages'));$('dAddPg').textContent='+ '+t('dv_add')};

/* historique unique : traits, textes, pages */
const hBtns=()=>{$('dUndo').disabled=!D4.undo.length;$('dRedo').disabled=!D4.redo.length};
const hPush=op=>{D4.undo.push(op);if(D4.undo.length>HMAX)D4.undo.shift();D4.redo=[];hBtns()};
const arrRm=(a,x)=>{const i=a.indexOf(x);if(i>=0)a.splice(i,1)};
const hApply=(op,back)=>{if(!D4.doc)return;
  if(op.k==='ink'){const a=D4.ink[op.id]||(D4.ink[op.id]=[]);(back?op.add:op.rm).forEach(x=>arrRm(a,x));(back?op.rm:op.add).forEach(x=>a.push(x));inkSave();
    const n=posOf(op.id);if(n){redrawPage(n);const w=pageEl(n);if(w&&!inView(w))w.scrollIntoView({block:'center'})}}
  else if(op.k==='pl'){D4.doc.pl=(back?op.a:op.b).slice();dSave();D4.doc.page=clamp(op.at,1,D4.doc.pl.length);layoutPages(D4.doc.page)}};
const hUndo=()=>{edCommit();const op=D4.undo.pop();if(!op)return;hApply(op,true);D4.redo.push(op);hBtns()};
const hRedo=()=>{edCommit();const op=D4.redo.pop();if(!op)return;hApply(op,false);D4.undo.push(op);hBtns()};
$('dUndo').onclick=hUndo;$('dRedo').onclick=hRedo;

/* affichage des pages */
const renderPage=async n=>{const w=pageEl(n),pg=pgAt(n);if(!w||!pg||w.dataset.r==='1'||!D4.pdf)return;w.dataset.r='1';
  try{const cv=w.querySelector('canvas.pg'),ik=w.querySelector('canvas.ik'),cw=w.clientWidth,dpr=Math.min(2,devicePixelRatio||1);
    if(pg.src){const P=await D4.pdf.getPage(pg.src),vp0=P.getViewport({scale:1}),vp=P.getViewport({scale:cw/vp0.width*dpr});cv.width=ik.width=vp.width;cv.height=ik.height=vp.height;await P.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise}
    else{cv.width=ik.width=Math.round(cw*dpr);cv.height=ik.height=Math.round(cw*dpr*D4.ratio);drawTpl(cv,pg.tpl)}
    drawInk(ik,n)}catch(e){w.dataset.r='0'}};
const layoutPages=async at=>{const doc=D4.doc,p=D4.pdf;if(!p||!doc)return;edCommit();const first=await p.getPage(1),vp=first.getViewport({scale:1});D4.ratio=vp.height/vp.width;
  const box=$('dPages');box.style.setProperty('--z',D4.zoom);
  box.innerHTML=doc.pl.map((pg,i)=>`<div class="pw${pg.src?'':' tp'}" data-p="${i+1}" style="aspect-ratio:1/${D4.ratio}"><canvas class="pg"></canvas><canvas class="ik"></canvas><span class="pn">${i+1}</span></div>`).join('');
  if(D4.obs)D4.obs.disconnect();D4.obs=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)renderPage(+x.target.dataset.p)}),{root:null,rootMargin:'600px 0px'});
  box.querySelectorAll('.pw').forEach(el=>D4.obs.observe(el));drawThumbs();
  const go=at||doc.page;if(go>1)requestAnimationFrame(()=>{const el=pageEl(go);if(el)el.scrollIntoView({block:'start'})})};

/* vignettes */
let thObs=null;const thDirty=new Set();let thTm=0;
const renderThumb=async n=>{const T=$('dThumbs'),it=T&&T.querySelector(`.th1[data-n="${n}"]`),pg=pgAt(n);if(!it||!pg||!D4.pdf)return;
  try{const cv=it.querySelector('canvas'),W=Math.round(104*Math.min(2,devicePixelRatio||1));
    if(pg.src){const P=await D4.pdf.getPage(pg.src),v0=P.getViewport({scale:1}),vp=P.getViewport({scale:W/v0.width});cv.width=vp.width;cv.height=vp.height;await P.render({canvasContext:cv.getContext('2d'),viewport:vp}).promise}
    else{cv.width=W;cv.height=Math.round(W*D4.ratio);drawTpl(cv,pg.tpl)}
    drawItems(cv.getContext('2d'),cv.width,cv.height,inkOf(n),null)}catch(e){it.dataset.r='0'}};
function thumbDirty(n){thDirty.add(n);clearTimeout(thTm);thTm=setTimeout(()=>{const T=$('dThumbs');thDirty.forEach(k=>{const it=T&&T.querySelector(`.th1[data-n="${k}"]`);if(it&&it.dataset.r==='1')renderThumb(k)});thDirty.clear()},500)}
const thumbMark=()=>{const T=$('dThumbs');if(!T||!D4.doc)return;const c=D4.doc.page||1;
  T.querySelectorAll('.th1').forEach(x=>{const on=+x.dataset.n===c,b=x.querySelector('[data-go]');x.classList.toggle('on',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  const on=T.querySelector('.th1.on');if(!on||$('dSide').hidden)return;const r=on.getBoundingClientRect(),R=T.getBoundingClientRect();
  if(r.top<R.top)T.scrollTop+=r.top-R.top-8;else if(r.bottom>R.bottom)T.scrollTop+=r.bottom-R.bottom+8;if(r.left<R.left)T.scrollLeft+=r.left-R.left-8;else if(r.right>R.right)T.scrollLeft+=r.right-R.right+8};
const drawThumbs=()=>{const T=$('dThumbs');if(!T||!D4.doc)return;if(thObs)thObs.disconnect();if(!D4.side){T.innerHTML='';return}
  T.innerHTML=D4.doc.pl.map((p,i)=>`<div class="th1" role="listitem" data-n="${i+1}" draggable="true"><button class="thb" data-go="${i+1}" aria-label="${esc(t('dv_go',{n:i+1}))}"><canvas style="aspect-ratio:1/${D4.ratio}"></canvas></button><span class="thn" aria-hidden="true">${i+1}</span><button class="thm" data-m="${i+1}" aria-haspopup="menu" aria-label="${esc(t('dv_menu',{n:i+1}))}"><svg class="i" viewBox="0 0 24 24"><circle cx="5.5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18.5" cy="12" r="1.2"/></svg></button></div>`).join('');
  thObs=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting&&x.target.dataset.r!=='1'){x.target.dataset.r='1';renderThumb(+x.target.dataset.n)}}),{rootMargin:'300px'});
  T.querySelectorAll('.th1').forEach(x=>thObs.observe(x));thumbMark()};
const sideSet=v=>{D4.side=v;store.set('dside',v);$('dView').classList.toggle('wside',v);$('dSide').hidden=!v;$('dSideT').setAttribute('aria-pressed',v);drawThumbs()};
$('dSideT').onclick=()=>sideSet(!D4.side);
if(window.ResizeObserver)new ResizeObserver(()=>{const b=document.querySelector("#dView .dbar");if(b&&b.offsetHeight)$("dSide").style.top=(b.offsetTop>=0?b.offsetHeight+18:96)+"px"}).observe(document.querySelector("#dView .dbar"));
addEventListener('scroll',(()=>{let tm;return()=>{clearTimeout(tm);tm=setTimeout(()=>{if(D4.doc&&!$('dView').hidden&&D4.side)thumbMark()},320)}})(),{passive:true});

/* petit menu (pages, ajout, export) */
const menuClose=(back=true)=>{const m=$('dMenu');if(!m||m.hidden)return;m.hidden=true;const a=D4.menuA;D4.menuA=null;if(back&&a&&a.isConnected)a.focus({preventScroll:true})};
const menuOpenFor=a=>{const m=$('dMenu');if(m&&!m.hidden&&D4.menuA===a){menuClose();return true}return false};
const dMenu=(a,items)=>{let m=$('dMenu');
  if(!m){m=document.createElement('div');m.id='dMenu';m.className='dmenu';m.setAttribute('role','menu');m.hidden=true;document.body.append(m);
    m.addEventListener('click',e=>{const b=e.target.closest('[data-mi]');if(!b||b.disabled)return;const f=m._it[+b.dataset.mi];menuClose(false);if(f&&f.fn)f.fn()});
    m.addEventListener('keydown',e=>{const bs=[...m.querySelectorAll('button:not(:disabled)')],i=bs.indexOf(document.activeElement);
      if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const j=(i+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length;bs[j]&&bs[j].focus()}
      else if(e.key==='Home'||e.key==='End'){e.preventDefault();(e.key==='Home'?bs[0]:bs[bs.length-1]).focus()}
      else if(e.key==='Escape'){e.preventDefault();e.stopPropagation();menuClose()}else if(e.key==='Tab')menuClose()})}
  m._it=items;m.innerHTML=items.map((x,i)=>x.sep?'<hr>':`<button role="menuitem" data-mi="${i}"${x.danger?' class="dg"':''}${x.off?' disabled':''}>${esc(x.l)}</button>`).join('');
  m.hidden=false;D4.menuA=a;const r=a.getBoundingClientRect(),mw=m.offsetWidth,mh=m.offsetHeight;
  m.style.left=clamp(document.dir==='rtl'?r.right-mw:r.left,8,innerWidth-mw-8)+'px';m.style.top=(r.bottom+6+mh>innerHeight-8?Math.max(8,r.top-6-mh):r.bottom+6)+'px';
  const f=m.querySelector('button:not(:disabled)');if(f)f.focus({preventScroll:true})};
document.addEventListener('pointerdown',e=>{const m=$('dMenu');if(m&&!m.hidden&&!m.contains(e.target)&&!(D4.menuA&&D4.menuA.contains(e.target)))menuClose(false)},true);
addEventListener('resize',()=>menuClose(false));

/* opérations sur les pages (toutes annulables) */
const plSet=(b,at)=>{const d=D4.doc;if(!d)return;edCommit();const a=d.pl.slice();d.pl=b;d.page=clamp(at,1,b.length);hPush({k:'pl',a,b:b.slice(),at:d.page});dSave();layoutPages(d.page)};
const pgAdd=tpl=>{const d=D4.doc;if(!d)return;const at=clamp(d.page||1,1,d.pl.length),b=d.pl.slice();b.splice(at,0,{id:'x'+nid(),tpl});plSet(b,at+1);toast(t('dv_added'))};
const pgDup=n=>{const d=D4.doc,p=pgAt(n);if(!p)return;const id='x'+nid(),q={id};if(p.src)q.src=p.src;else q.tpl=p.tpl;D4.ink[id]=JSON.parse(JSON.stringify(inkOf(n)));inkSave();const b=d.pl.slice();b.splice(n,0,q);plSet(b,n+1)};
const pgDel=n=>{const d=D4.doc;if(!d||!pgAt(n))return;if(d.pl.length<2){toast(t('dv_last'));return}const b=d.pl.slice();b.splice(n-1,1);plSet(b,Math.min(n,b.length));toast(t('dv_deld'))};
const pgMove=(n,to)=>{const d=D4.doc;if(!d)return;to=clamp(to,1,d.pl.length);if(to===n)return;const b=d.pl.slice(),[p]=b.splice(n-1,1);b.splice(to-1,0,p);plSet(b,to)};
$('dAddPg').onclick=()=>{const a=$('dAddPg');if(menuOpenFor(a))return;dMenu(a,TPLS.map(k=>({l:t('dv_'+k),fn:()=>pgAdd(k)})))};
$('dThumbs').addEventListener('click',e=>{if(!D4.doc)return;const m=e.target.closest('[data-m]');
  if(m){const n=+m.dataset.m,len=D4.doc.pl.length;if(menuOpenFor(m))return;dMenu(m,[{l:t('dv_dup'),fn:()=>pgDup(n)},{l:t('dv_up'),fn:()=>pgMove(n,n-1),off:n<2},{l:t('dv_down'),fn:()=>pgMove(n,n+1),off:n>=len},{sep:1},{l:t('dv_del'),fn:()=>pgDel(n),danger:1,off:len<2}]);return}
  const g=e.target.closest('[data-go]');if(g){const n=+g.dataset.go,el=pageEl(n);if(el)el.scrollIntoView({block:'start',behavior:calm.matches?'auto':'smooth'});D4.doc.page=n;dSave();thumbMark()}});
(()=>{const T=$('dThumbs');let from=0;const clean=()=>T.querySelectorAll('.drag,.dropb,.dropa').forEach(x=>x.classList.remove('drag','dropb','dropa'));
  T.addEventListener('dragstart',e=>{const it=e.target.closest('.th1');if(!it)return;from=+it.dataset.n;e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',String(from))}catch(x){}it.classList.add('drag')});
  T.addEventListener('dragover',e=>{if(!from)return;const it=e.target.closest('.th1');if(!it)return;e.preventDefault();T.querySelectorAll('.dropb,.dropa').forEach(x=>x.classList.remove('dropb','dropa'));
    const r=it.getBoundingClientRect(),row=getComputedStyle(T).flexDirection==='row',after=row?(e.clientX>r.left+r.width/2)!==(document.dir==='rtl'):e.clientY>r.top+r.height/2;it.classList.add(after?'dropa':'dropb')});
  T.addEventListener('drop',e=>{if(!from)return;e.preventDefault();const it=e.target.closest('.th1'),f=from,after=it&&it.classList.contains('dropa');from=0;clean();if(!it)return;let to=+it.dataset.n+(after?1:0);if(f<to)to--;pgMove(f,to)});
  T.addEventListener('dragend',()=>{from=0;clean()})})();

/* texte au clavier */
const edGrow=()=>{const ta=D4.ed&&D4.ed.el.querySelector('textarea');if(!ta)return;ta.style.height='auto';ta.style.height=ta.scrollHeight+'px'};
const edStyle=()=>{const E=D4.ed;if(!E)return;const {o,el}=E,W=el.parentNode.clientWidth,ta=el.querySelector('textarea');el.style.left=o.x*100+'%';el.style.top=o.y*100+'%';el.style.width=o.w*100+'%';
  ta.style.font=`${o.b?700:400} ${o.z*W}px/1.3 ${TXF()}`;ta.style.color=o.c;edGrow()};
const edCommit=()=>{const E=D4.ed;if(!E)return;D4.ed=null;D4.edT=performance.now();const {id,item,o,el}=E,ta=el.querySelector('textarea');
  o.s=ta.value.replace(/\s+$/,'');o.x=r4(o.x);o.y=r4(o.y);o.w=r4(o.w);if(E.ro)E.ro.disconnect();el.remove();
  const arr=D4.ink[id]||(D4.ink[id]=[]);let op=null;
  if(!o.s){if(item){arrRm(arr,item);op={k:'ink',id,rm:[item],add:[]}}}
  else if(!item){arr.push(o);op={k:'ink',id,rm:[],add:[o]}}
  else if(['x','y','w','s','c','z','b'].some(k=>item[k]!==o[k])){const i=arr.indexOf(item);if(i>=0)arr.splice(i,1,o);else arr.push(o);op={k:'ink',id,rm:[item],add:[o]}}
  if(op){hPush(op);inkSave()}const n=posOf(id);if(n)redrawPage(n)};
const edDrag=(h,w,fn)=>h.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const r=w.getBoundingClientRect(),sx=e.clientX,sy=e.clientY,st=fn.start();try{h.setPointerCapture(e.pointerId)}catch(x){}
  const mv=ev=>fn.move(st,(ev.clientX-sx)/r.width,(ev.clientY-sy)/r.height);
  const up=()=>{h.removeEventListener('pointermove',mv);h.removeEventListener('pointerup',up);h.removeEventListener('pointercancel',up);const ta=D4.ed&&D4.ed.el.querySelector('textarea');if(ta)ta.focus({preventScroll:true})};
  h.addEventListener('pointermove',mv);h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up)});
const edOpen=(n,item,p)=>{const w=pageEl(n),pg=pgAt(n);if(!w||!pg)return;edCommit();
  if(item){D4.tx.b=!!item.b;const zi=TXZ.indexOf(item.z);if(zi>=0)D4.tx.z=zi;const ci=INKC.indexOf(item.c);if(ci>=0)D4.col=ci}
  const x0=clamp(p[0],0,.94),o=item?{...item}:{t:1,x:x0,y:clamp(p[1]-TXZ[D4.tx.z]*.9/D4.ratio,0,.97),w:clamp(.45,.06,1-x0),s:'',c:INKC[D4.col]||INKC[0],z:TXZ[D4.tx.z],b:D4.tx.b?1:0};
  const el=document.createElement('div');el.className='tbox';
  el.innerHTML=`<span class="tgrip" role="button" tabindex="0" aria-label="${esc(t('dv_move'))}" title="${esc(t('dv_move'))}"></span><textarea rows="1" spellcheck="true" aria-label="${esc(t('dv_box'))}"></textarea><span class="trs" role="slider" tabindex="0" aria-label="${esc(t('dv_wid'))}" title="${esc(t('dv_wid'))}"></span>`;
  w.append(el);D4.ed={n,id:pg.id,item,o,el};const ta=el.querySelector('textarea');ta.value=o.s;edStyle();drawInk(w.querySelector('.ik'),n);dTools();
  ta.addEventListener('input',edGrow);if(window.ResizeObserver){D4.ed.ro=new ResizeObserver(edGrow);D4.ed.ro.observe(el)}
  const gr=el.querySelector('.tgrip'),rs=el.querySelector('.trs');
  edDrag(gr,w,{start:()=>[o.x,o.y],move:([ox,oy],dx,dy)=>{o.x=clamp(ox+dx,0,.97);o.y=clamp(oy+dy,0,.98);o.w=Math.min(o.w,1-o.x);edStyle()}});
  edDrag(rs,w,{start:()=>o.w,move:(ow,dx)=>{o.w=clamp(ow+dx,.05,1-o.x);edStyle()}});
  gr.addEventListener('keydown',e=>{const d={ArrowLeft:[-.01,0],ArrowRight:[.01,0],ArrowUp:[0,-.01],ArrowDown:[0,.01]}[e.key];if(!d)return;e.preventDefault();o.x=clamp(o.x+d[0],0,.97);o.y=clamp(o.y+d[1],0,.98);o.w=Math.min(o.w,1-o.x);edStyle()});
  rs.addEventListener('keydown',e=>{const d={ArrowLeft:-.02,ArrowRight:.02}[e.key];if(!d)return;e.preventDefault();o.w=clamp(o.w+d,.05,1-o.x);edStyle()});
  ta.focus({preventScroll:true});ta.setSelectionRange(ta.value.length,ta.value.length)};
const txHit=(n,[x,y])=>{const w=pageEl(n);if(!w)return null;const ik=w.querySelector('.ik'),W=ik.width||w.clientWidth,H=ik.height||w.clientHeight,arr=inkOf(n),m=.008;
  for(let i=arr.length-1;i>=0;i--){const s=arr[i];if(s.t&&x>=s.x-m&&x<=s.x+s.w+m&&y>=s.y-m&&y<=s.y+txH(s,W,H)+m)return s}return null};
document.addEventListener('pointerdown',e=>{D4.skipClick=false;if(D4.ed&&!e.target.closest('.tbox,#dCol,#dTools,#dMenu,#dUndo,#dRedo')){edCommit();D4.skipClick=true}},true);
$('dPages').addEventListener('click',e=>{const k=e.target;if(D4.tool!=='text'||!k.classList.contains('ik'))return;if(D4.skipClick){D4.skipClick=false;return}
  const r=k.getBoundingClientRect(),n=+k.parentNode.dataset.p,p=[clamp((e.clientX-r.left)/r.width,0,1),clamp((e.clientY-r.top)/r.height,0,1)];edOpen(n,txHit(n,p),p)});

/* stylo, surligneur, gomme */
const dens=(p,st,ar)=>{const o=[p[0]];for(let i=1;i<p.length;i++){const [a,b]=p[i-1],[c,d]=p[i],k=Math.ceil(Math.hypot(c-a,(d-b)*ar)/st);for(let j=1;j<k;j++)o.push([a+(c-a)*j/k,b+(d-b)*j/k]);o.push(p[i])}return o};
(()=>{let cur=null,cv=null,n=0,pid='',g=null;const box=$('dPages');
  const ec=document.createElement('div');ec.className='ecur';ec.hidden=true;ec.setAttribute('aria-hidden','true');document.body.append(ec);
  const pt=e=>{const r=cv.getBoundingClientRect();return[clamp((e.clientX-r.left)/r.width,0,1),clamp((e.clientY-r.top)/r.height,0,1)]};
  const ecShow=e=>{const k=e.target;if(D4.tool!=='erase'||$('dView').hidden||!(k.classList&&k.classList.contains('ik'))||(D4.pen&&e.pointerType==='touch')){ec.hidden=true;return}
    const r=k.getBoundingClientRect(),d=Math.max(6,ERR[D4.er.s]*2*r.width);ec.style.width=ec.style.height=d+'px';ec.style.left=(e.clientX-d/2)+'px';ec.style.top=(e.clientY-d/2)+'px';ec.hidden=false};
  const rep=(arr,i,s,parts)=>{arr.splice(i,1,...parts);const j=g.add.indexOf(s);if(j>=0)g.add.splice(j,1);else g.rm.push(s);g.add.push(...parts)};
  const erase=([x,y])=>{const arr=inkOf(n),W=cv.width,H=cv.height,ar=H/W,rad=ERR[D4.er.s];let hit=false;
    for(let i=arr.length-1;i>=0;i--){const s=arr[i];
      if(s.t){const dx=Math.max(s.x-x,0,x-s.x-s.w),dy=Math.max(s.y-y,0,y-s.y-txH(s,W,H))*ar;if(Math.hypot(dx,dy)<rad){rep(arr,i,s,[]);hit=true}continue}
      const r2=rad+s.w/2,near=([a,b])=>Math.hypot(a-x,(b-y)*ar)<r2;if(!s.p.some(near))continue;hit=true;
      if(D4.er.m==='st'){rep(arr,i,s,[]);continue}
      const parts=[];let run=[];dens(s.p,rad/2,ar).forEach(q=>{if(near(q)){if(run.length>1)parts.push(run);run=[]}else run.push(q)});if(run.length>1)parts.push(run);
      rep(arr,i,s,parts.map(p=>({...s,p})))}
    if(hit)drawInk(cv,n)};
  box.addEventListener('pointerdown',e=>{if(e.pointerType==='pen'&&!D4.pen){D4.pen=true;dTools()}
    const k=e.target;if(D4.tool==='read'||D4.tool==='text'||!k.classList.contains('ik')||e.button>0)return;if(D4.pen&&e.pointerType==='touch')return;
    cv=k;n=+cv.parentNode.dataset.p;const pg=pgAt(n);if(!pg)return;pid=pg.id;try{cv.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault();
    if(D4.tool==='erase'){g={rm:[],add:[]};cur={erase:1};ecShow(e);erase(pt(e));return}
    const hl=D4.tool==='hl';cur={c:(hl?HLC:INKC)[D4.col]||INKC[0],w:hl?.022:(e.pointerType==='pen'?.0022+.0022*(e.pressure||.5):.003),h:hl?1:0,p:[pt(e)]};inkOf(n).push(cur);drawInk(cv,n)});
  box.addEventListener('pointermove',e=>{ecShow(e);if(!cur||!cv)return;e.preventDefault();const ce=e.getCoalescedEvents?e.getCoalescedEvents():[],evs=ce.length?ce:[e];
    if(cur.erase){evs.forEach(x=>erase(pt(x)));return}
    evs.forEach(x=>{const p=pt(x),l=cur.p[cur.p.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>.0015)cur.p.push(cur.h?[p[0],cur.p[0][1]+(p[1]-cur.p[0][1])*.15]:p)});drawInk(cv,n)});
  box.addEventListener('pointerleave',()=>{if(!cur)ec.hidden=true});
  const end=()=>{const rd=s=>{if(!s.t)s.p=s.p.map(([x,y])=>[r4(x),r4(y)])};
    if(cur&&!cur.erase){rd(cur);hPush({k:'ink',id:pid,rm:[],add:[cur]});inkSave();thumbDirty(n)}
    else if(cur&&g&&(g.rm.length||g.add.length)){g.add.forEach(rd);hPush({k:'ink',id:pid,rm:g.rm,add:g.add});inkSave();thumbDirty(n)}
    cur=null;g=null;if(!matchMedia('(hover:hover)').matches)ec.hidden=true};
  box.addEventListener('pointerup',end);box.addEventListener('pointercancel',end)})();

/* export PDF et impression */
const PDFLIB='https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js';let pdfLibP=null;
const pdfLib=()=>pdfLibP||(pdfLibP=new Promise((ok,ko)=>{if(window.PDFLib)return ok(window.PDFLib);const s=document.createElement('script');s.src=PDFLIB;s.crossOrigin='anonymous';
  s.onload=()=>window.PDFLib?ok(window.PDFLib):ko(new Error('pdf-lib'));s.onerror=()=>{pdfLibP=null;ko(new Error('pdf-lib'))};document.head.append(s)}));
const inkCanvas=(n,W,H,tpl)=>{const cv=document.createElement('canvas');cv.width=W;cv.height=H;if(tpl)drawTpl(cv,tpl);drawItems(cv.getContext('2d'),W,H,inkOf(n),null);return cv};
const cvBytes=(cv,type)=>new Promise((ok,ko)=>cv.toBlob(b=>b?b.arrayBuffer().then(ok,ko):ko(new Error('toBlob')),type,.9));
const dSaveFile=async(blob,name)=>{
  // App Mac (artefact Claude) : le fichier passe par la confirmation d'enregistrement de l'app
  if(window.claude&&typeof window.claude.use==='function'){const dl=await window.claude.use('downloads').catch(()=>null);
    if(dl){try{await dl.save({filename:name,data:blob});return}catch(e){if(e&&(e.code==='declined'))throw Object.assign(new Error('declined'),{quiet:1});throw e}}}
  try{const f=new File([blob],name,{type:blob.type});if(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.rel='noopener';document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},8000)};
const dExport=async()=>{const d=D4.doc;if(D4.busy||!d)return;edCommit();D4.busy=true;toast(t('dv_prep'));
  try{const Lb=await pdfLib(),blob=await IDB.get('pdf',d.id),src=await Lb.PDFDocument.load(await blob.arrayBuffer(),{ignoreEncryption:true}),out=await Lb.PDFDocument.create();
    const f0=src.getPage(0),c0=f0.getCropBox(),r0=((f0.getRotation().angle%360)+360)%360,fw=r0%180?c0.height:c0.width,fh=r0%180?c0.width:c0.height;
    const list=d.pl.filter(p=>p.src).map(p=>p.src-1),cps=list.length?await out.copyPages(src,list):[];let ci=0;
    for(let i=0;i<d.pl.length;i++){const p=d.pl[i],n=i+1,items=inkOf(n);
      if(p.src){const pg=cps[ci++];out.addPage(pg);if(!items.length)continue;
        const cb=pg.getCropBox(),rot=((pg.getRotation().angle%360)+360)%360,vw=rot%180?cb.height:cb.width,vh=rot%180?cb.width:cb.height,PX=1800;
        const img=await out.embedPng(await cvBytes(inkCanvas(n,PX,Math.round(PX*vh/vw)),'image/png')),o={width:vw,height:vh};
        if(rot===90)Object.assign(o,{x:cb.x+cb.width,y:cb.y,rotate:Lb.degrees(90)});else if(rot===180)Object.assign(o,{x:cb.x+cb.width,y:cb.y+cb.height,rotate:Lb.degrees(180)});else if(rot===270)Object.assign(o,{x:cb.x,y:cb.y+cb.height,rotate:Lb.degrees(270)});else Object.assign(o,{x:cb.x,y:cb.y});
        pg.drawImage(img,o)}
      else{const pg=out.addPage([fw,fh]),PX=1800,img=await out.embedPng(await cvBytes(inkCanvas(n,PX,Math.round(PX*fh/fw),p.tpl||'blank'),'image/png'));pg.drawImage(img,{x:0,y:0,width:fw,height:fh})}}
    out.setTitle(d.name||'Kōro');out.setCreator('Kōro');
    const bytes=await out.save(),name=(d.name||'Kōro').replace(/[\\/:*?"<>|]+/g,'-').slice(0,120)+' ('+t('dv_sfx')+').pdf';
    await dSaveFile(new Blob([bytes],{type:'application/pdf'}),name);toast(t('dv_done'))}
  catch(e){if(e&&e.quiet)return;console.error(e);toast(t('dv_err'))}finally{D4.busy=false}};
const dPrint=async()=>{const d=D4.doc;if(D4.busy||!d||!D4.pdf)return;edCommit();D4.busy=true;toast(t('dv_prep'));const old=$('dPrintBox');if(old)old.remove();
  const box=document.createElement('div');box.id='dPrintBox';box.setAttribute('aria-hidden','true');
  try{const PX=1400;for(let i=0;i<d.pl.length;i++){const p=d.pl[i],n=i+1;let cv;
      if(p.src){const P=await D4.pdf.getPage(p.src),v0=P.getViewport({scale:1}),vp=P.getViewport({scale:PX/v0.width});cv=document.createElement('canvas');cv.width=vp.width;cv.height=vp.height;const c=cv.getContext('2d');await P.render({canvasContext:c,viewport:vp}).promise;drawItems(c,cv.width,cv.height,inkOf(n),null)}
      else cv=inkCanvas(n,PX,Math.round(PX*D4.ratio),p.tpl||'blank');
      const im=new Image();im.alt='';im.src=cv.toDataURL('image/jpeg',.88);box.append(im);cv.width=cv.height=0}
    document.body.append(box);await Promise.all([...box.querySelectorAll('img')].map(im=>im.decode().catch(()=>{})));
    const done=()=>{document.body.classList.remove('printing');box.remove();removeEventListener('afterprint',done)};
    addEventListener('afterprint',done);document.body.classList.add('printing');D4.busy=false;setTimeout(()=>window.print(),60)}
  catch(e){console.error(e);toast(t('dv_err'));box.remove()}finally{D4.busy=false}};
$('dMore').onclick=()=>{const a=$('dMore');if(menuOpenFor(a))return;const sm=matchMedia('(max-width:720px)').matches?['dGen','dSheet','dAsk'].map(id=>$(id)).filter(b=>b&&!b.hidden).map(b=>({l:b.textContent.trim(),fn:()=>b.click()})):[];dMenu(a,[...sm,...(sm.length?[{sep:1}]:[]),{l:t('dv_pdf'),fn:dExport},{l:t('dv_print'),fn:dPrint}])};

/* raccourcis : ⌘Z / Ctrl+Z, ⇧⌘Z / ⌥⌘Z / Ctrl+Y, ⌘P */
document.addEventListener('keydown',e=>{if(view!=='docs'||!D4.doc||$('dView').hidden)return;
  if(e.key==='Escape'&&D4.ed){e.preventDefault();edCommit();return}
  if(!(e.metaKey||e.ctrlKey)||e.target.closest('input,textarea,select,[contenteditable="true"]')||document.querySelector('dialog[open]'))return;const k=e.key.toLowerCase();
  if(k==='z'&&!e.shiftKey&&!e.altKey){e.preventDefault();hUndo()}
  else if((k==='z'&&(e.shiftKey||e.altKey))||(k==='y'&&e.ctrlKey&&!e.metaKey)){e.preventDefault();hRedo()}
  else if(k==='p'&&!e.shiftKey&&!e.altKey){e.preventDefault();dPrint()}});

/* progression du cours */
const dProg=()=>{const d=D4.doc;if(!d)return;const s=docStats(d.id);
  $('dProg').innerHTML=s.c+s.q?`<span class="pb"><i style="width:${s.p}%"></i></span><span>${t('d_mast',{p:s.p})}</span>${s.c?`<button class="gh sm" data-rv="1">${t('d_cards',{n:s.c})}${s.due?` · ${t('d_due',{n:s.due})}`:''}</button>`:''}${s.q?`<button class="gh sm" data-quiz="${d.id}">${t('d_quiz')} (${s.q})</button>`:''}`:`<span class="lbl">${t('d_hint')}</span>`};
$('dProg').onclick=e=>{if(e.target.closest('[data-quiz]'))qStart(D4.doc.id);else if(e.target.closest('[data-rv]')){KS.sub=D4.doc.sub||'';dClose();show('cards')}};

/* ouvrir / fermer un cours */
const dOpen=async id=>{const d=docById(id);if(!d)return;edCommit();menuClose(false);D4.doc=d;d.open=Date.now();plInit(d);dSave();
  $('dLib').hidden=true;$('qView').hidden=true;$('dView').hidden=false;$('dTitle').textContent=d.name;$('dPages').innerHTML=`<p class="lbl">${t('loading')}</p>`;$('dThumbs').innerHTML='';
  D4.undo=[];D4.redo=[];hBtns();dLabels();dTools();dProg();scrollTo({top:0});$('dView').classList.toggle('wside',D4.side);$('dSide').hidden=!D4.side;$('dSideT').setAttribute('aria-pressed',D4.side);
  try{const [blob,ink]=await Promise.all([IDB.get('pdf',id),IDB.get('ink',id)]);if(!blob)throw new Error('missing');D4.ink=ink||{};
    const pj=await pdfLoad();if(D4.pdf)D4.pdf.destroy();D4.pdf=await pj.getDocument({data:await blob.arrayBuffer()}).promise;if(D4.doc!==d)return;
    const np=D4.pdf.numPages;if(d.pl.some(p=>p.src>np)){d.pl=d.pl.filter(p=>!p.src||p.src<=np);plInit(d);dSave()}
    const keep=new Set(d.pl.map(p=>p.id));for(const k in D4.ink)if(!keep.has(k))delete D4.ink[k];
    await layoutPages()}
  catch(e){console.error(e);$('dPages').innerHTML=`<p class="lbl">${t(String(e.message)==='missing'?'d_missing':'d_err')}</p>`}};
const dClose=()=>{edCommit();menuClose(false);D4.doc=null;if(D4.obs)D4.obs.disconnect();if(thObs)thObs.disconnect();if(D4.pdf){D4.pdf.destroy();D4.pdf=null}$('dView').hidden=true;$('qView').hidden=true;$('dLib').hidden=false;drawDocs()};
$('dBack').onclick=dClose;
const zoom=f=>{D4.zoom=clamp(Math.round(D4.zoom*f*100)/100,.6,2.4);store.set('dzoom',D4.zoom);const n=D4.doc&&D4.doc.page;layoutPages().then(()=>{const el=pageEl(n);if(el)el.scrollIntoView({block:'start'})})};
$('dZi').onclick=()=>zoom(1.2);$('dZo').onclick=()=>zoom(1/1.2);
addEventListener('scroll',(()=>{let tm;return()=>{clearTimeout(tm);tm=setTimeout(()=>{if(!D4.doc||$('dView').hidden)return;const mid=innerHeight*.4;let cur=1;$('dPages').querySelectorAll('.pw').forEach(w=>{if(w.getBoundingClientRect().top<mid)cur=+w.dataset.p});if(D4.doc.page!==cur){D4.doc.page=cur;dSave()}},250)}})(),{passive:true});
addEventListener('resize',(()=>{let tm;return()=>{clearTimeout(tm);tm=setTimeout(()=>{if(D4.doc&&!$('dView').hidden)$('dPages').querySelectorAll('.pw').forEach(w=>{w.dataset.r='0'});if(D4.obs&&D4.doc){D4.obs.disconnect();$('dPages').querySelectorAll('.pw').forEach(el=>D4.obs.observe(el))}},300)}})());

/* ---------- Abonnement Pro ---------- */
const LIM={free:5,plus:40,max:300};
const PL={plan:'free',used:0,lim:LIM.free,loaded:false,per:'y'};
const isPro=()=>PL.plan!=='free';const isMax=()=>PL.plan==='max';
const plLoad=async()=>{if(!SY.user||!SY.sb)return;try{const{data}=await SY.sb.from('profiles').select('plan,plan_until,ai_month,ai_month_used').eq('id',SY.user.id).maybeSingle();
  if(data){const ok=data.plan!=='free'&&(!data.plan_until||new Date(data.plan_until)>new Date());PL.plan=ok?(data.plan==='pro'?'plus':data.plan):'free';PL.used=data.ai_month===new Date().toISOString().slice(0,7)?data.ai_month_used||0:0}
  PL.lim=LIM[PL.plan]||LIM.free;PL.loaded=true;if($('genDlg').open)genDraw();if($('proDlg').open)proOpen()}catch(e){}};
const payUrl=u=>u+(u.includes('?')?'&':'?')+'client_reference_id='+encodeURIComponent(SY.user.id)+(SY.user.email?'&prefilled_email='+encodeURIComponent(SY.user.email):'');
const PLANS=()=>{const c=CFG;return[
  {id:'free',n:'Gratuit',p:{m:'0 €',y:'0 €'},f:['pl_f_all','q_f1','q_f2','q_f3']},
  {id:'plus',n:'Kōro Plus',p:{m:c.pricePlusMonthly||'5,99 €',y:c.pricePlusYearly||'49,99 €'},u:{m:c.stripePlusMonthly,y:c.stripePlusYearly},f:['q_p1','q_p2','q_p3','pl_f_plus3'],star:1},
  {id:'max',n:'Kōro Max',p:{m:c.priceMaxMonthly||'11,99 €',y:c.priceMaxYearly||'99,99 €'},u:{m:c.stripeMaxMonthly,y:c.stripeMaxYearly},f:['q_m1','q_m2','q_m3','q_m4']}]};
const proOpen=why=>{const w=$('proW'),c=CFG,per=PL.per;if(typeof why!=='string')why=PL.why||'';PL.why=why;
  const card=x=>{const mine=PL.plan===x.id,url=x.u&&x.u[per];
    const btn=mine?`<span class="pcur">${t('pl_cur')}</span>`:x.id==='free'?'':!SY.user?`<button class="gh sm" data-a="acc">${t('acc_in')}</button>`:isPro()&&c.stripePortal?`<a class="gh sm" href="${esc(c.stripePortal)}" target="_blank" rel="noopener">${t('pl_change')}</a>`:url?`<a class="${x.star?'go':'gh'} sm" href="${esc(payUrl(url))}" target="_blank" rel="noopener">${t('pl_take',{n:x.n})}</a>`:`<span class="lbl">${t('pro_soon')}</span>`;
    return`<div class="pln${x.star?' star':''}${mine?' mine':''}" data-id="${x.id}" tabindex="0">${x.star?`<em>${t('pl_pop')}</em>`:''}<h4>${x.n}</h4><p class="pr"><b>${esc(x.p[per])}</b><small>${x.id==='free'?t('pl_ever'):t(per==='y'?'pl_py':'pl_pm')}</small></p><ul>${x.f.map(f=>`<li>${t(f)}</li>`).join('')}</ul>${btn}</div>`};
  w.innerHTML=`<h3>${t('pl_t')}</h3>${why?`<p class="pwhy">${esc(why)}</p>`:''}<div class="bill"><button data-per="y" aria-selected="${per==='y'}">${t('pl_year')} <em>−30 %</em></button><button data-per="m" aria-selected="${per==='m'}">${t('pl_month')}</button></div><div class="plns">${PLANS().map(card).join('')}</div>`+
  (SY.on?`<p class="lbl">${t('q_now',{d:DOCS.d.length,dm:QL().docs===Infinity?'∞':QL().docs,a:QU.ai||0,am:QL().ai===Infinity?'∞':QL().ai})}</p>`:'')+
  (isPro()&&c.stripePortal?`<a class="gh sm" href="${esc(c.stripePortal)}" target="_blank" rel="noopener">${t('pro_manage')}</a>`:'')+
  (SY.user&&!isMax()?`<p class="lbl">${t('pro_after')}</p>`:'')+
  (/\/app\//.test(location.pathname)?`<p class="lbl k8legal">${t('k8_legal')} <a href="../cgv.html" target="_blank" rel="noopener">${t('k8_cgv')}</a> · <a href="../confidentialite.html" target="_blank" rel="noopener">${t('k8_conf')}</a></p>`:'')+
  `<div class="row2">${SY.user?`<button class="gh sm" data-a="refresh">${t('pro_refresh')}</button>`:''}<button class="gh" data-a="close">${t('close')}</button></div>`;
  if(!$('proDlg').open)$('proDlg').showModal()};
$('proW').onclick=async e=>{const p=e.target.closest('[data-per]');if(p){PL.per=p.dataset.per;proOpen();return}
  const a=e.target.closest('[data-a]');if(!a)return;if(a.dataset.a==='close'){PL.why='';$('proDlg').close()}if(a.dataset.a==='acc'){$('proDlg').close();openAcc('in')}if(a.dataset.a==='refresh'){await plLoad();proOpen();toast(t(isPro()?'pro_ok':'pro_wait'))}};

/* ---------- Génération IA ---------- */
const GEN={busy:false,from:1,to:0,n:{cards:15,qroc:8,qcm:10},sub:null,err:'',res:null};
const genDraw=()=>{if(CAI.on)return genDrawL();const w=$('genW'),d=D4.doc;if(!d)return;GEN.to=GEN.to&&GEN.to<=d.pages?GEN.to:d.pages;
  const head=`<h3>${t('g_t')}</h3><p class="lbl">${esc(d.name)}</p>`;
  if(!SY.on){w.innerHTML=head+`<p>${t('g_nosrv')}</p><button class="gh" data-a="close">${t('close')}</button>`;return}
  if(!SY.user){w.innerHTML=head+`<p>${t('g_login')}</p><button class="go" data-a="acc">${t('acc_in')}</button><button class="gh" data-a="close">${t('cancel')}</button>`;return}
  if(GEN.busy){w.innerHTML=head+`<div class="gbusy"><i></i><p>${t('g_busy')}</p><small class="lbl">${t('g_busy2')}</small></div>`;return}
  if(GEN.res){const r=GEN.res;w.innerHTML=head+`<div class="gres"><b>${t('g_done')}</b><p>${t('g_sum',{c:r.c,q:r.q,m:r.m})}</p></div><div class="row2"><button class="gh" data-a="close">${t('close')}</button>${r.q+r.m?`<button class="go" data-a="quiz">${t('d_quiz')}</button>`:''}</div>`;return}
  const left=isMax()?'':`<p class="gq">${PL.loaded?t('g_free',{n:Math.max(0,PL.lim-PL.used),m:PL.lim}):''} <button class="lnk" data-a="pro">${t('pl_see')}</button></p>`;
  const subs=SUBJ.list.map(s=>`<option value="${s.id}"${(GEN.sub||d.sub)===s.id?' selected':''}>${esc(s.n)}</option>`).join('');
  w.innerHTML=head+`<form id="genF"><div class="row2"><label><span>${t('g_from')}</span><input type="number" id="gF" min="1" max="${d.pages}" value="${GEN.from}"></label><label><span>${t('g_to')}</span><input type="number" id="gT" min="1" max="${d.pages}" value="${GEN.to}"></label></div>
  ${[['cards','g_cards'],['qroc','g_qroc'],['qcm','g_qcm']].map(([k,l])=>`<label class="gk"><span><b>${t(l)}</b><small>${t(l+'_s')}</small></span><select data-n="${k}">${[0,5,10,15,20,30].map(v=>`<option value="${v}"${GEN.n[k]===v?' selected':''}>${v||t('g_none')}</option>`).join('')}</select></label>`).join('')}
  ${subs?`<label><span>${t('g_sub')}</span><select id="gS"><option value="">—</option>${subs}</select></label>`:''}
  ${GEN.err?`<p class="gerr">${esc(GEN.err)}</p>`:''}${left}
  <div class="row2"><button type="button" class="gh" data-a="close">${t('cancel')}</button><button class="go">${t('g_go')}</button></div></form>`;
  $('genF').onsubmit=e=>{e.preventDefault();genRun()};
  w.querySelectorAll('select[data-n]').forEach(s=>s.onchange=()=>{GEN.n[s.dataset.n]=+s.value})};
const genOpen=()=>{if(!D4.doc)return;if(!CAI.on){keyOpen(t('ak_need'));return}GEN.err='';GEN.res=null;GEN.sub=D4.doc.sub;genDraw();$('genDlg').showModal();if(SY.user&&!PL.loaded)plLoad()};
$('dGen').onclick=genOpen;
$('genW').onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
  if(k==='close'&&!GEN.busy)$('genDlg').close();if(k==='acc'){$('genDlg').close();openAcc('in')}if(k==='pro'){$('genDlg').close();proOpen()}if(k==='quiz'){$('genDlg').close();qStart(D4.doc.id)}};
$('genDlg').addEventListener('cancel',e=>{if(GEN.busy)e.preventDefault()});$('genDlg').addEventListener('close',()=>{if(typeof GL!=='undefined'&&!GL.busy)GL.res=null});
const pdfText=async(from,to)=>{let out='';for(let i=from;i<=to;i++){const pg=await D4.pdf.getPage(i),tc=await pg.getTextContent();let s='';tc.items.forEach(it=>{s+=it.str+(it.hasEOL?'\n':' ')});out+=`\n\n[Page ${i}]\n`+s.replace(/[ \t]+/g,' ').trim()}return out.trim()};
const MAXCH=180000;const maxCh=()=>isMax()?400000:MAXCH;
const genRun=async()=>{if(CAI.on)return genRunL();const d=D4.doc;const f=clamp(+$('gF').value||1,1,d.pages),to=clamp(+$('gT').value||d.pages,f,d.pages);GEN.from=f;GEN.to=to;
  const gs=$('gS');if(gs){d.sub=gs.value||null;GEN.sub=d.sub;dSave()}
  if(!GEN.n.cards&&!GEN.n.qroc&&!GEN.n.qcm){GEN.err=t('g_pick');genDraw();return}
  GEN.err='';GEN.busy=true;genDraw();
  try{const txt=await pdfText(f,to);
    if(txt.replace(/\[Page \d+\]|\s/g,'').length<200)throw new Error(t('g_noText'));
    if(txt.length>maxCh())throw new Error(t('g_long',{n:Math.max(1,Math.floor((to-f+1)*maxCh()/txt.length))}));
    const{data,error}=await SY.sb.functions.invoke('generate',{body:{title:d.name,text:txt,counts:GEN.n,lang}});
    if(error){let m='';try{const j=await error.context.json();m=j.error||'';if(j.code==='quota'){PL.used=j.used;PL.lim=j.limit;GEN.busy=false;$('genDlg').close();proOpen(t('g_quota'));return}}catch(x){}throw new Error(m||t('g_fail'))}
    const now=Date.now(),sub=d.sub||null;let c=0,q=0,m=0;
    (data.cards||[]).forEach(x=>{K.c.push({id:nid(),q:x.q,a:x.a,sub,b:1,due:now,c:now,m:now,doc:d.id});c++});
    (data.qroc||[]).forEach(x=>{QZ.q.push({id:nid(),doc:d.id,type:'qroc',q:x.q,a:x.a,m:now});q++});
    (data.qcm||[]).forEach(x=>{if(Array.isArray(x.opts)&&x.opts.length>=2&&x.ans>=0&&x.ans<x.opts.length){QZ.q.push({id:nid(),doc:d.id,type:'qcm',q:x.q,opts:x.opts,ans:x.ans,exp:x.exp||'',m:now});m++}});
    kSave();qSave();buildNav();if(typeof data.used==='number')PL.used=data.used;
    d.gens=(d.gens||0)+1;dSave();GEN.res={c,q,m};dProg()}
  catch(e){GEN.err=String(e.message||e)}
  GEN.busy=false;genDraw()};

/* ---------- Quiz (QCM + QROC) ---------- */
const qStart=(id,mode='std')=>{let list;if(mode!=='std'&&window.__qBuild){list=window.__qBuild(id,mode);if(!list.length){toast(t('q_none'));return}}
  else{const pool=QZ.q.filter(x=>id==='*'||x.doc===id);if(!pool.length){toast(t('q_none'));return}
  const fresh=pool.filter(x=>x.last==null),wrong=pool.filter(x=>x.last===0),rest=pool.filter(x=>x.last===1);
  list=[...shuffle(wrong),...shuffle(fresh),...shuffle(rest)].slice(0,10)}
  D4.q={id,mode,list,i:0,ok:0,t0:Date.now(),done:false,ans:null,wr:[]};if(window.__qInit)window.__qInit(D4.q);const d=id==='*'?null:docById(id);
  if(D4.doc){if(D4.obs)D4.obs.disconnect();if(D4.pdf){D4.pdf.destroy();D4.pdf=null}D4.doc=null}
  $('dLib').hidden=true;$('dView').hidden=true;$('qView').hidden=false;$('qTitle').textContent=d?d.name:t('d_quiz');qDraw();scrollTo({top:0})};
const qMark=(x,good)=>{x.last=good?1:0;x.n=(x.n||0)+1;x.m=Date.now();qSave();if(!good&&window.__qWrong)window.__qWrong(x)};
const qDraw=()=>{const Q=D4.q,w=$('qCard');$('qCount').textContent=Q.done?'':`${Q.i+1} / ${Q.list.length}`;$('qBarI').style.width=(Q.done?100:Q.i/Q.list.length*100)+'%';if(Q.mode&&Q.mode!=='std'&&window.__qDraw&&window.__qDraw(Q,w))return;
  if(Q.done){const el=Math.round((Date.now()-Q.t0)/1000),p=Math.round(Q.ok/Q.list.length*100);
    w.innerHTML=`<div class="qend">${ringSvg(Q.ok/Q.list.length,40,8)}<b class="big2">${Q.ok} / ${Q.list.length}</b><p>${t(p>=80?'q_great':p>=50?'q_good':'q_keep')}</p><div class="row2"><button class="gh" data-a="back">${t('close')}</button><button class="go" data-a="again">${t('q_again')}</button></div></div>`;return}
  const x=Q.list[Q.i],A=Q.ans;
  if(x.type==='qcm'){w.innerHTML=`<small class="qt">${t('g_qcm')}</small><p class="qq">${esc(x.q)}</p><div class="qo">${x.opts.map((o,i)=>`<button data-o="${i}" class="${A==null?'':i===x.ans?'ok':i===A?'ko':'dim'}"${A==null?'':' disabled'}><i>${'ABCDEF'[i]}</i>${esc(o)}</button>`).join('')}</div>${A!=null?`${x.exp?`<p class="qx">${esc(x.exp)}</p>`:''}<button class="go" data-a="next">${t('q_next')}</button>`:''}`}
  else{w.innerHTML=`<small class="qt">${t('g_qroc')}</small><p class="qq">${esc(x.q)}</p>`+(A==null?`<textarea id="qIn" rows="3" placeholder="${esc(t('q_your'))}"></textarea><button class="go" data-a="show">${t('q_show')}</button>`:`${A.txt?`<div class="qy"><small>${t('q_you')}</small><p>${esc(A.txt)}</p></div>`:''}<div class="qy qa"><small>${t('q_ans')}</small><p>${esc(x.a)}</p></div>${A.g==null?`<div class="row2"><button class="gh" data-a="bad">${t('k_no')}</button><button class="go" data-a="good">${t('k_yes')}</button></div>`:`<button class="go" data-a="next">${t('q_next')}</button>`}`);
    const ta=$('qIn');if(ta)ta.focus()}};
const qNext=()=>{const Q=D4.q;Q.ans=null;Q.i++;if(Q.i>=Q.list.length){Q.done=true;const el=Math.round((Date.now()-Q.t0)/1000);if(el>=60){addSess({s:Q.t0,d:el,ok:true,rv:true,note:t('q_note',{a:Q.ok,b:Q.list.length})});plant();toast(t('q_tree'))}}qDraw()};
$('qCard').onclick=e=>{const Q=D4.q;if(!Q)return;const x=Q.list[Q.i],o=e.target.closest('[data-o]'),a=e.target.closest('[data-a]');
  if(o&&Q.ans==null){Q.ans=+o.dataset.o;const g=Q.ans===x.ans;if(g)Q.ok++;qMark(x,g);qDraw();return}
  if(!a)return;const k=a.dataset.a;
  if(k==='show'){Q.ans={txt:($('qIn').value||'').trim(),g:null};qDraw()}
  else if(k==='good'||k==='bad'){Q.ans.g=k==='good';if(Q.ans.g)Q.ok++;qMark(x,Q.ans.g);qNext()}
  else if(k==='next')qNext();else if(k==='again')qStart(Q.id,Q.mode);else if(k==='back')qBack()};
const qBack=()=>{const id=D4.q&&D4.q.id;D4.q=null;$('qView').hidden=true;if(id&&id!=='*'&&docById(id))dOpen(id);else{$('dLib').hidden=false;drawDocs()}};
$('qBack').onclick=qBack;
document.addEventListener('keydown',e=>{if(view!=='docs'||!D4.q||D4.q.done||$('qView').hidden||e.target.closest('input,textarea,select,dialog'))return;const x=D4.q.list[D4.q.i];
  if(x.type==='qcm'&&D4.q.ans==null&&/^[1-6]$/.test(e.key)&&+e.key<=x.opts.length){$('qCard').querySelector(`[data-o="${+e.key-1}"]`).click()}
  else if(e.key==='Enter'){const b=$('qCard').querySelector('[data-a="next"],[data-a="show"]');if(b){e.preventDefault();b.click()}}});

/* ---------- branchements ---------- */
const v4Show=v=>{if(v==='home')drawHome();if(v==='cal')drawCal();if(v==='docs'){if(!D4.doc&&!D4.q){$('dLib').hidden=false;$('dView').hidden=true;$('qView').hidden=true}drawDocs()}};
const v4Lang=()=>{if(view==='home')drawHome();if(view==='cal')drawCal();if(view==='docs'){drawDocs();if(D4.doc){dTools();dProg()}if(D4.q&&!$('qView').hidden)qDraw()}};
setInterval(()=>{if(document.hidden)return;if(view==='home')drawHome();if(view==='cal'&&CALS.w===0)drawCal()},60000);
if(location.hash==='#pro'){history.replaceState(null,'',location.pathname);setTimeout(proOpen,900)}

const L6={
fr:{t_home:'Accueil',t_subj:'Matières',t_rev:'Réviser',t_cal:'Agenda',t_focus:'Focus',t_prog:'Progrès',quiz:'Quiz',quiz_s:'Quiz',subj_t:'Matières',ok5:'OK',del:'Supprimer',see_all:'Tout voir',
n_t:'Maintenant',n_now:'En cours',n_next:'Prochain cours',n_until:'jusqu’à {h}',n_in:'dans {n} min',n_at:'à {h}',n_tom:'Demain : {t} à {h}',n_focus:'Lancer un Pomodoro',
r_left:'{c} fiches et {q} questions à revoir',r_mast:'{p} % maîtrisé',r_none:'Importe un cours PDF ou écris tes premières fiches pour commencer.',
sj_docs:'{n} cours',sj_cards:'{n} fiches',sj_none:'Ajoute tes matières pour tout ranger : cours, fiches et agenda.',sj_add:'Ajouter une matière',sj_edit:'Modifier',sj_next:'Prochain cours : {d} {h}',sj_nonext:'Pas de cours prévu',
sj_d:'cours',sj_c:'fiches',sj_q:'questions',sj_due:'à revoir',sj_rev:'Réviser ({n})',sj_focus:'Travailler cette matière',sj_prog:'Progression',sj_mast:'maîtrisé',sj_week:'cette semaine',sj_cls:'Prochains cours',sj_nocls:'Aucun cours dans l’agenda pour cette matière. Donne au cours le nom de la matière pour le relier.',sj_nodoc:'Aucun cours PDF dans cette matière.',
qz_all:'Tout mélanger',qz_n:'{n} questions dont {m} QCM',qz_go:'Lancer',qz_none:'Pas encore de quiz',qz_none2:'Ouvre un cours PDF et touche « Créer des fiches » pour obtenir des QCM et des QROC.',
c_del1:'Supprimer ce cours',c_del1q:'Supprimer « {t} » du {d} ? Les autres semaines ne bougent pas.',c_deld:'Cours supprimé',q_docs:'Tu as atteint la limite de {n} cours PDF de ton offre. Supprime un cours ou passe à l’offre au-dessus.',q_ai:'Tu as utilisé tes {n} créations IA du mois. Passe à l’offre au-dessus pour continuer.',q_kb:'Tu as envoyé tes {n} messages à Kibo aujourd’hui. Reviens demain, ou passe à l’offre au-dessus.',q_aileft:'{n} création(s) IA restante(s) sur {m} ce mois-ci',q_kbleft:'{n} message(s) restant(s) aujourd’hui',q_now:'Ton usage : {d} cours sur {dm} · {a} créations IA sur {am} ce mois-ci.',q_f1:'3 cours PDF',q_f2:'10 créations IA par mois',q_f3:'15 messages à Kibo par jour',q_p1:'30 cours PDF',q_p2:'100 créations IA par mois',q_p3:'100 messages à Kibo par jour',q_m1:'Cours PDF illimités',q_m2:'Créations IA illimitées',q_m3:'Kibo illimité',q_m4:'Fiche de synthèse et questions sur chaque cours, sans limite',ak_t:'Ta clé IA',ak_btn:'Clé IA (fiches, QCM, Kibo)',ak_why:'L’IA de Kōro passe par ta propre clé : elle reste sur cet appareil et c’est toi qui choisis le service. Avec Gemini, c’est gratuit (dans une limite d’usage par jour).',ak_need:'Pour créer des fiches et parler à Kibo, ajoute ta clé IA. Avec Gemini, c’est gratuit.',ak_free:'gratuit',ak_on:'Clé {p} active',ak_g1:'Ouvre Google AI Studio et connecte-toi avec ton compte Google.',ak_g2:'Clique sur « Create API key » (Créer une clé API).',ak_g3:'Copie la clé (elle commence par AIza) et colle-la ici.',ak_c1:'Ouvre la console Claude et connecte-toi.',ak_c2:'Ajoute quelques crédits dans Billing (c’est payant, environ 0,20 € par création).',ak_c3:'Dans API Keys, crée une clé (elle commence par sk-ant) et colle-la ici.',ak_gopen:'Obtenir une clé Gemini gratuite',ak_copen:'Ouvrir la console Claude',ak_priv:'Ta clé est gardée uniquement sur cet appareil. Elle n’est jamais envoyée à Kōro.',ak_save:'Vérifier et enregistrer',ak_test:'Vérification…',ak_del:'Retirer la clé',ak_empty:'Colle ta clé d’abord.',ak_ok:'Clé IA enregistrée : l’IA est prête !',ak_bad:'Cette clé ne marche pas. Vérifie que tu l’as copiée en entier.',ak_fail:'Le service n’a pas accepté la clé. Réessaie dans un moment.',ak_net:'Pas de connexion au service IA. Vérifie ton Internet.',ak_gone:'Clé retirée',ak_credit:'Plus de crédits sur ta clé Claude. Ajoute des crédits dans la console.',ak_ref:'L’IA a refusé de traiter ce contenu.',ak_with:'Avec ta clé {p}, directement depuis ton appareil.',kb_new:'Nouvelle',kb_ph:'Demande à Kibo…',kb_on:'Je lis « {n} »',kb_off:'Ton compagnon de révision',kb_hi:'Salut, moi c’est Kibo !',kb_hi2:'J’ai ton cours sous les yeux. Pose-moi une question, demande un schéma, des fiches ou un petit QCM.',kb_hi3:'Pose-moi une question sur n’importe quel cours. Ouvre un PDF dans Réviser et je m’appuierai dessus.',kb_s1:'Explique-moi ce cours simplement',kb_s2:'Fais-moi un schéma du cours',kb_s3:'Interroge-moi avec 5 QCM',kb_s4:'Crée 10 fiches sur les points clés',kb_draw:'Kibo dessine le schéma…',kb_make:'Kibo prépare les questions…',kb_bad:'Ce schéma n’a pas pu s’afficher.',kb_addc:'Ajouter {n} fiches',kb_addq:'Ajouter {n} QCM au quiz',kb_added:'{n} ajoutés',kb_login:'Connecte-toi pour parler à Kibo.',kb_nosrv:'Sur le site, Kibo a besoin du serveur Kōro (pas encore branché). Il marche déjà dans l’app Mac.',gl_sheet:'Fiche de révision',gl_sheet_s:'Une page claire : définitions, théorèmes, méthodes, pièges',gl_live:'Les fiches arrivent au fur et à mesure. Tu peux arrêter : ce qui est déjà créé est gardé.',gl_stop:'Arrêter',gl_stopped:'Arrêté',gl_claude:'Avec ton compte Claude, directement dans l’app.',gl_ng:'Autorise Kōro à utiliser Claude pour créer tes fiches.',gl_rl:'Limite d’utilisation de Claude atteinte. Réessaie un peu plus tard.',gl_big:'Ce passage est trop long. Choisis moins de pages.',gl_see_sheet:'Voir la fiche de révision',gl_cards_go:'Réviser les fiches',gl_ready:'Prête',gl_writing:'En cours d’écriture…',gl_wait:'Lecture du cours…',c_tip:'Glisse un cours pour le déplacer, tire son bord du bas pour changer l’heure de fin, ou glisse sur un créneau vide pour en créer un. Sur iPad : appui long puis glisse.',c_mvq:'Déplacer « {t} » :',c_rsq:'Changer l’horaire de « {t} » :',c_one:'Cette semaine',c_all:'Toutes les semaines',c_moved:'Cours déplacé',c_resized:'Horaire modifié',
d_sheet:'Synthèse',d_ask:'Demander',ai_busy:'Rédaction de la fiche de synthèse…',ai_sheet0:'Kōro lit tout le cours et en tire une fiche de synthèse : définitions, théorèmes, méthodes et pièges.',ai_make:'Créer la synthèse',ai_redo:'Refaire',ai_ask0:'Pose une question sur ce cours : Kōro répond à partir du cours seulement.',ai_ph:'Ex. : explique-moi la démonstration du théorème 2',ai_send:'Envoyer',ai_maxonly:'La fiche de synthèse et les questions au cours sont réservées à Kōro Max.',
pl_t:'Choisis ton offre',pl_year:'Annuel',pl_month:'Mensuel',pl_py:'par an',pl_pm:'par mois',pl_ever:'pour toujours',pl_pop:'Le plus choisi',pl_cur:'Ton offre',pl_take:'Prendre {n}',pl_change:'Changer d’offre',pl_see:'Voir les offres',pl_used:'Ce mois-ci : {n} création(s) IA sur {m}.',
pl_f_all:'Pomodoro, fiches, agenda, jardin, Kibo',pl_f_free:'5 créations IA par mois',pl_f_plus1:'40 créations IA par mois',pl_f_plus2:'Fiches, QROC et QCM depuis tes PDF',pl_f_plus3:'Progression par cours et par matière',
pl_f_max1:'Créations IA illimitées',pl_f_max2:'Fiche de synthèse de chaque cours',pl_f_max3:'Pose tes questions à ton cours',pl_f_max4:'Cours plus longs (jusqu’à 2× plus de pages)',
g_free:'{n} création(s) IA sur {m} restantes ce mois-ci.',g_quota:'Tu as utilisé toutes tes créations IA du mois. Passe à une offre supérieure pour continuer.'},
en:{t_home:'Home',t_subj:'Subjects',t_rev:'Study',t_cal:'Calendar',t_focus:'Focus',t_prog:'Progress',quiz:'Quiz',quiz_s:'Quiz',subj_t:'Subjects',ok5:'OK',del:'Delete',see_all:'See all',
n_t:'Now',n_now:'In class',n_next:'Next class',n_until:'until {h}',n_in:'in {n} min',n_at:'at {h}',n_tom:'Tomorrow: {t} at {h}',n_focus:'Start a Pomodoro',
r_left:'{c} cards and {q} questions to review',r_mast:'{p}% mastered',r_none:'Import a PDF course or write your first cards to get started.',
sj_docs:'{n} courses',sj_cards:'{n} cards',sj_none:'Add your subjects to keep courses, cards and classes together.',sj_add:'Add a subject',sj_edit:'Edit',sj_next:'Next class: {d} {h}',sj_nonext:'No class planned',
sj_d:'courses',sj_c:'cards',sj_q:'questions',sj_due:'due',sj_rev:'Review ({n})',sj_focus:'Study this subject',sj_prog:'Progress',sj_mast:'mastered',sj_week:'this week',sj_cls:'Next classes',sj_nocls:'No class for this subject in your calendar. Name the class after the subject to link it.',sj_nodoc:'No PDF course in this subject.',
qz_all:'Shuffle all',qz_n:'{n} questions, {m} multiple choice',qz_go:'Start',qz_none:'No quiz yet',qz_none2:'Open a PDF course and tap “Make cards” to get quiz questions.',
c_del1:'Delete this class',c_del1q:'Delete “{t}” on {d}? Other weeks stay as they are.',c_deld:'Class deleted',q_docs:'You’ve reached your plan’s limit of {n} PDF courses. Delete one or upgrade.',q_ai:'You’ve used your {n} AI runs this month. Upgrade to keep going.',q_kb:'You’ve sent your {n} messages to Kibo today. Come back tomorrow, or upgrade.',q_aileft:'{n} of {m} AI runs left this month',q_kbleft:'{n} messages left today',q_now:'Your usage: {d} of {dm} courses · {a} of {am} AI runs this month.',q_f1:'3 PDF courses',q_f2:'10 AI runs a month',q_f3:'15 Kibo messages a day',q_p1:'30 PDF courses',q_p2:'100 AI runs a month',q_p3:'100 Kibo messages a day',q_m1:'Unlimited PDF courses',q_m2:'Unlimited AI runs',q_m3:'Unlimited Kibo',q_m4:'Summary sheet and questions on every course, no limit',ak_t:'Your AI key',ak_btn:'AI key (cards, quizzes, Kibo)',ak_why:'Kōro’s AI runs on your own key: it stays on this device and you choose the service. With Gemini it’s free (within a daily limit).',ak_need:'To make cards and talk to Kibo, add your AI key. With Gemini it’s free.',ak_free:'free',ak_on:'{p} key active',ak_g1:'Open Google AI Studio and sign in with your Google account.',ak_g2:'Click “Create API key”.',ak_g3:'Copy the key (it starts with AIza) and paste it here.',ak_c1:'Open the Claude console and sign in.',ak_c2:'Add some credits in Billing (paid, about €0.20 per creation).',ak_c3:'In API Keys, create a key (it starts with sk-ant) and paste it here.',ak_gopen:'Get a free Gemini key',ak_copen:'Open the Claude console',ak_priv:'Your key is only kept on this device. It is never sent to Kōro.',ak_save:'Check and save',ak_test:'Checking…',ak_del:'Remove key',ak_empty:'Paste your key first.',ak_ok:'AI key saved: the AI is ready!',ak_bad:'This key doesn’t work. Check you copied all of it.',ak_fail:'The service didn’t accept the key. Try again in a moment.',ak_net:'Can’t reach the AI service. Check your connection.',ak_gone:'Key removed',ak_credit:'No credits left on your Claude key. Add credits in the console.',ak_ref:'The AI refused to process this content.',ak_with:'With your {p} key, straight from your device.',kb_new:'New',kb_ph:'Ask Kibo…',kb_on:'Reading “{n}”',kb_off:'Your study buddy',kb_hi:'Hi, I’m Kibo!',kb_hi2:'I have your course open. Ask me anything, or ask for a diagram, cards or a quick quiz.',kb_hi3:'Ask me about any course. Open a PDF in Review and I’ll use it.',kb_s1:'Explain this course simply',kb_s2:'Draw a diagram of the course',kb_s3:'Quiz me with 5 MCQs',kb_s4:'Make 10 cards on the key points',kb_draw:'Kibo is drawing…',kb_make:'Kibo is writing questions…',kb_bad:'This diagram couldn’t be shown.',kb_addc:'Add {n} cards',kb_addq:'Add {n} MCQs to the quiz',kb_added:'{n} added',kb_login:'Sign in to talk to Kibo.',kb_nosrv:'On the website, Kibo needs the Kōro server (not set up yet). It already works in the Mac app.',gl_sheet:'Revision sheet',gl_sheet_s:'One clear page: definitions, theorems, methods, traps',gl_live:'Items appear as they are written. You can stop: what is already made is kept.',gl_stop:'Stop',gl_stopped:'Stopped',gl_claude:'With your Claude account, right in the app.',gl_ng:'Allow Kōro to use Claude to make your cards.',gl_rl:'Claude usage limit reached. Try again a bit later.',gl_big:'This part is too long. Pick fewer pages.',gl_see_sheet:'See the revision sheet',gl_cards_go:'Review the cards',gl_ready:'Ready',gl_writing:'Writing…',gl_wait:'Reading the course…',c_tip:'Drag a class to move it, pull its bottom edge to change the end time, or drag over an empty slot to add one. On iPad: long-press, then drag.',c_mvq:'Move “{t}”:',c_rsq:'Change the time of “{t}”:',c_one:'This week',c_all:'Every week',c_moved:'Class moved',c_resized:'Time changed',
d_sheet:'Summary',d_ask:'Ask',ai_busy:'Writing the summary sheet…',ai_sheet0:'Kōro reads the whole course and writes a summary sheet: definitions, theorems, methods and traps.',ai_make:'Write the summary',ai_redo:'Redo',ai_ask0:'Ask a question about this course: Kōro answers from the course only.',ai_ph:'E.g. walk me through the proof of theorem 2',ai_send:'Send',ai_maxonly:'Summary sheets and questions to your course come with Kōro Max.',
pl_t:'Choose your plan',pl_year:'Yearly',pl_month:'Monthly',pl_py:'per year',pl_pm:'per month',pl_ever:'forever',pl_pop:'Most popular',pl_cur:'Your plan',pl_take:'Get {n}',pl_change:'Change plan',pl_see:'See plans',pl_used:'This month: {n} of {m} AI runs.',
pl_f_all:'Pomodoro, cards, calendar, garden, Kibo',pl_f_free:'5 AI runs a month',pl_f_plus1:'40 AI runs a month',pl_f_plus2:'Cards and quiz questions from your PDFs',pl_f_plus3:'Progress by course and subject',
pl_f_max1:'Unlimited AI runs',pl_f_max2:'A summary sheet for every course',pl_f_max3:'Ask your course questions',pl_f_max4:'Longer courses (up to 2× the pages)',
g_free:'{n} of {m} AI runs left this month.',g_quota:'You’ve used all your AI runs this month. Upgrade to keep going.'},
it:{t_home:'Home',t_subj:'Materie',t_rev:'Ripasso',t_cal:'Agenda',t_focus:'Focus',t_prog:'Progressi'},
ar:{t_home:'الرئيسية',t_subj:'المواد',t_rev:'مراجعة',t_cal:'التقويم',t_focus:'تركيز',t_prog:'التقدم'},
ru:{t_home:'Главная',t_subj:'Предметы',t_rev:'Учёба',t_cal:'Календарь',t_focus:'Фокус',t_prog:'Прогресс'},
zh:{t_home:'首页',t_subj:'科目',t_rev:'复习',t_cal:'日程',t_focus:'专注',t_prog:'进度'},
ja:{t_home:'ホーム',t_subj:'科目',t_rev:'復習',t_cal:'予定',t_focus:'集中',t_prog:'進捗'}
};
for(const k in L){Object.assign(L[k],k==='fr'||k==='en'?L6[k]:Object.assign({},L6.en,L6[k]||{}))}

