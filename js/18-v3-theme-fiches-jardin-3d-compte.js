/* ================= v3 : thème, fiches, jardin 3D, compte ================= */
let THM=store.get('thm','dark');
const thmCS=()=>THM==='auto'?'light dark':THM;
const drawThm=()=>{if(window.__drawPal)window.__drawPal();document.querySelectorAll('#thmSeg button').forEach(b=>b.classList.toggle('on',b.dataset.t===THM));const m=document.querySelector('meta[name=theme-color]');if(m)m.content=(THM==='light'||(THM==='auto'&&matchMedia('(prefers-color-scheme: light)').matches))?'#f4f4f3':'#000000'};
$('thmSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;THM=b.dataset.t;window.__koroThm=THM;store.set('thm',THM);paint();drawThm();g3Theme()};

/* ---------- fiches (boîtes de Leitner) ---------- */
const KIV=[0,1,3,7,16];
const K=Object.assign({c:[]},store.get('cards',{}));
const kSave=()=>store.set('cards',K);
const KS={mode:'rev',sub:'',q:[],cur:null,t0:0,n:0,good:0,edit:null};
const kDueN=()=>{const n=Date.now();return K.c.filter(c=>c.due<=n&&!c.fl).length};
const kSubName=id=>{const x=SUBJ.list.find(s=>s.id===id);return x?x.n:t('k_gen')};
const kSubCol=id=>{const x=SUBJ.list.find(s=>s.id===id);return x?x.c:'var(--mid)'};
const kBoxes=b=>`<span class="kbox" aria-label="${b}/5">${[1,2,3,4,5].map(i=>`<i class="${i<=b?'on':''}"></i>`).join('')}</span>`;
const kQueue=()=>{const n=Date.now();KS.q=K.c.filter(c=>c.due<=n&&!c.fl&&(!KS.eo||c.err)&&(!KS.sub||c.sub===KS.sub)).sort((a,b)=>a.b-b.b||a.due-b.due).map(c=>c.id)};
const kNext=()=>{KS.cur=KS.q.length?K.c.find(c=>c.id===KS.q[0])||null:null;$('kCard').classList.remove('flip');drawRev()};
const kFinish=()=>{if(!KS.n)return;const el=Math.round((Date.now()-KS.t0)/1000);
  if(el>=60){addSess({s:KS.t0,d:el,ok:true,rv:true,note:t('k_sess',{n:KS.n})});plant();toast(t('k_done_t',{n:KS.n,g:KS.good}))}
  else toast(t('k_done_s',{n:KS.n,g:KS.good}));
  KS.n=0;KS.good=0;KS.t0=0};
const kAnswer=good=>{const c=KS.cur;if(!c||!$('kCard').classList.contains('flip'))return;
  const gr=good===true?3:good===false?1:+good;if(!KS.t0)KS.t0=Date.now();KS.n++;if(gr>1)KS.good++;
  KS.q.shift();if(window.speechSynthesis)speechSynthesis.cancel();
  if(window.__fsrs){if(window.__fsrs(c,gr))KS.q.push(c.id)}
  else if(gr>1){c.b=Math.min(5,c.b+1);c.due=+dayStart(new Date())+KIV[c.b-1]*864e5;if(c.b===1)c.due=Date.now()}
  else{c.b=1;c.due=Date.now();KS.q.push(c.id)}
  c.m=Date.now();kSave();buildNav();
  if(!KS.q.length)kFinish();
  kNext()};
const drawStats=()=>{const n=Date.now(),due=K.c.filter(c=>c.due<=n).length,ms=K.c.filter(c=>c.b>=5).length;
  $('kStats').innerHTML=`<span class="due"><b>${due}</b>${esc(t('k_due'))}</span><span><b>${ms}</b>${esc(t('k_mast'))}</span><span><b>${K.c.length}</b>${esc(t('k_tot'))}</span>`};
const drawRev=()=>{drawStats();
  const n=Date.now(),subs=SUBJ.list.filter(s=>K.c.some(c=>c.sub===s.id));
  const cnt=id=>K.c.filter(c=>c.due<=n&&(!id||c.sub===id)).length;
  $('kSub').innerHTML=K.c.length?[`<button class="gh sm${!KS.sub?' on':''}" data-s="">${esc(t('all'))} · ${cnt('')}</button>`].concat(subs.map(s=>`<button class="gh sm sc${KS.sub===s.id?' on':''}" data-s="${s.id}" style="--c:${s.c}"><i></i>${esc(s.n)} · ${cnt(s.id)}</button>`)).join(''):'';
  const c=KS.cur,has=!!c;
  $('kCard').hidden=!has;$('kBtns').hidden=!has;$('kEmpty').hidden=has;
  if(has){$('kQ').textContent=c.q;$('kA').textContent=c.a;
    const tag=`<i style="width:8px;height:8px;border-radius:50%;background:${kSubCol(c.sub)}"></i>${esc(kSubName(c.sub))} · ${kBoxes(c.b)}`;
    $('kfS').innerHTML=tag;$('kbS').innerHTML=tag;if(window.__kCard)window.__kCard(c);
    $('kBtns').classList.toggle('wait',!$('kCard').classList.contains('flip'));
    $('kProg').textContent=t('k_left',{n:KS.q.length})}
  else{$('kProg').textContent='';
    const nx=K.c.filter(x=>!KS.sub||x.sub===KS.sub).reduce((m,x)=>Math.min(m,x.due),Infinity);
    const ic='<svg class="i" viewBox="0 0 24 24"><rect x="3" y="7" width="14" height="13" rx="2.5"/><path d="M7 4h11.5A2.5 2.5 0 0 1 21 6.5V16"/></svg>';
    $('kEmpty').innerHTML=K.c.length?`${ic}<h2>${esc(t('k_none'))}</h2><p>${esc(nx<Infinity?t('k_next',{d:DF.sday.format(new Date(nx))}):'')}</p><button class="gh" data-go="all">${esc(t('k_new'))}</button>`
      :`${ic}<h2>${esc(t('k_first'))}</h2><p>${esc(t('k_why'))}</p><button class="go" data-go="all">${esc(t('k_new'))}</button>`}
};
const drawList=()=>{const q=$('kFind').value.trim().toLowerCase();
  const l=K.c.filter(c=>!q||(c.q+' '+c.a).toLowerCase().includes(q)).sort((a,b)=>b.c-a.c);
  $('kList').innerHTML=l.length?l.map(c=>`<div class="kit" data-id="${c.id}" role="button" tabindex="0"><b>${esc(c.q)}</b><span>${esc(c.a)}</span><div class="kr"><span class="stag" style="--c:${kSubCol(c.sub)}">${esc(kSubName(c.sub))}</span>${kBoxes(c.b)}<button class="icb" data-x="${c.id}" aria-label="${esc(t('k_del'))}"><svg class="i" viewBox="0 0 24 24"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg></button></div></div>`).join('')
    :`<p class="lbl" style="text-align:center">${esc(K.c.length?t('k_nores'):t('k_first'))}</p>`};
const kForm=()=>{const cur=KS.edit?K.c.find(c=>c.id===KS.edit):null;
  $('kfSub').innerHTML=`<option value="">${esc(t('k_gen'))}</option>`+SUBJ.list.map(s=>`<option value="${s.id}">${esc(s.n)}</option>`).join('');
  $('kfSub').value=cur?cur.sub:(KS.sub||SUBJ.cur||'');
  $('kfQ').placeholder=t('k_q');$('kfA').placeholder=t('k_a');$('kFind').placeholder=t('k_find');
  $('kfQ').value=cur?cur.q:'';$('kfA').value=cur?cur.a:'';
  $('kfGo').textContent=cur?t('k_save'):t('k_add');$('kfCancel').hidden=!cur;$('kfCancel').textContent=t('cancel')};
const drawCards=()=>{document.querySelectorAll('#kMode button').forEach(b=>b.classList.toggle('on',b.dataset.k===KS.mode));
  $('kRev').hidden=KS.mode!=='rev';$('kAll').hidden=KS.mode!=='all';$('kErr').hidden=KS.mode!=='err';if(KS.mode!=='rev')KS.eo=false;
  if(KS.mode==='rev'){if(!KS.cur||!KS.q.includes(KS.cur.id)){kQueue();kNext()}else drawRev()}
  else if(KS.mode==='err'){drawStats();window.__kErr()}
  else{drawStats();kForm();drawList()}};
$('kMode').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(KS.mode==='rev'&&b.dataset.k!=='rev'&&KS.n)kFinish();KS.mode=b.dataset.k;KS.edit=null;drawCards()};
$('kSub').onclick=e=>{const b=e.target.closest('button');if(!b)return;KS.sub=b.dataset.s;kQueue();kNext()};
$('kEmpty').onclick=e=>{const b=e.target.closest('[data-go]');if(!b)return;KS.mode='all';drawCards();$('kfQ').focus()};
$('kCard').onclick=()=>{$('kCard').classList.toggle('flip');$('kBtns').classList.toggle('wait',!$('kCard').classList.contains('flip'))};
$('kBtns').onclick=e=>{const b=e.target.closest('[data-g]');if(b)kAnswer(+b.dataset.g)};
$('kForm').onsubmit=e=>{e.preventDefault();const q=$('kfQ').value.trim(),a=$('kfA').value.trim();if(!q||!a)return;
  const sub=$('kfSub').value,now=Date.now();
  if(KS.edit){const c=K.c.find(x=>x.id===KS.edit);if(c){c.q=q;c.a=a;c.sub=sub;c.m=now}KS.edit=null;toast(t('k_saved'))}
  else{K.c.push({id:now.toString(36)+Math.random().toString(36).slice(2,6),q,a,sub,b:1,due:now,c:now,m:now});toast(t('k_added'))}
  kSave();buildNav();kForm();drawStats();drawList();$('kfQ').focus()};
$('kfCancel').onclick=()=>{KS.edit=null;kForm()};
$('kFind').oninput=drawList;
$('kList').onclick=e=>{const x=e.target.closest('[data-x]');
  if(x){const c=K.c.find(k=>k.id===x.dataset.x);if(c)ask(t('k_delq')+'\n\n'+c.q,t('del')).then(ok=>{if(!ok)return;K.c=K.c.filter(k=>k!==c);if(KS.edit===c.id)KS.edit=null;kSave();buildNav();kForm();drawStats();drawList()});return}
  const it=e.target.closest('.kit');if(it){KS.edit=it.dataset.id;kForm();$('kfQ').focus();scrollTo({top:0,behavior:'smooth'})}};
document.addEventListener('keydown',e=>{if(view!=='cards'||KS.mode!=='rev'||!KS.cur||e.target.closest('input,textarea,select,dialog,button')||e.metaKey||e.ctrlKey)return;
  if(e.code==='Space'||e.key==='Enter'){e.preventDefault();$('kCard').click()}
  else if(/^[1-4]$/.test(e.key))kAnswer(+e.key);
  else if(e.key==='ArrowLeft')kAnswer(1);
  else if(e.key==='ArrowRight')kAnswer(3)});

/* ---------- jardin 3D (three.js, chargé à la demande) ---------- */
/* ---------- jardin 3D : la clairière (module partagé avec le site, src/3d/koro-forest.js) ---------- */
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
const SKY_URL='https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/objects/Sky.js';
const BGU_URL='https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/utils/BufferGeometryUtils.js';
/*@KORO3D*/
window.__k3d=KORO3D;setTimeout(()=>window.__bgRepaint&&window.__bgRepaint(),1200);
const LG3={
fr:{g3k_l:'Style',g3k_f:'Forêt',g3k_v:'Village',g3_hint:'Chaque session terminée fait pousser un arbre.',g3_hint_v:'Chaque session terminée ajoute une maison ou un arbre au village.'},
en:{g3k_l:'Style',g3k_f:'Forest',g3k_v:'Village',g3_hint:'Each finished session grows a tree.',g3_hint_v:'Each finished session adds a house or a tree to the village.'},
it:{g3k_l:'Stile',g3k_f:'Foresta',g3k_v:'Villaggio',g3_hint:'Ogni sessione completata fa crescere un albero.',g3_hint_v:'Ogni sessione completata aggiunge una casa o un albero al villaggio.'},
ar:{g3k_l:'النمط',g3k_f:'غابة',g3k_v:'قرية',g3_hint:'كل جلسة مكتملة تُنبت شجرة.',g3_hint_v:'كل جلسة مكتملة تضيف بيتًا أو شجرة إلى القرية.'},
ru:{g3k_l:'Стиль',g3k_f:'Лес',g3k_v:'Деревня',g3_hint:'Каждая завершённая сессия выращивает дерево.',g3_hint_v:'Каждая завершённая сессия добавляет в деревню дом или дерево.'},
zh:{g3k_l:'样式',g3k_f:'森林',g3k_v:'村庄',g3_hint:'每完成一次专注，就长出一棵树。',g3_hint_v:'每完成一次专注，村庄就多一座房子或一棵树。'},
ja:{g3k_l:'スタイル',g3k_f:'森',g3k_v:'村',g3_hint:'セッションを終えるたびに木が育ちます。',g3_hint_v:'セッションを終えるたびに、村に家か木が増えます。'}
};
for(const k in LG3)Object.assign(L[k],LG3[k]);
const G3={on:store.get('g3d',true),kind:store.get('g3k','forest'),fail:false,f:null,fk:'',list:[]};
const G3MAX=48;
const g3Vis=()=>view==='garden'&&G3.on&&!G3.fail;
/* clair → aube, sombre → crépuscule (suit le thème de l'app, et le système en « Auto ») */
const g3Mode=()=>{const cs=getComputedStyle(document.documentElement).colorScheme||'dark';
  const light=cs==='light'||(cs.includes('light')&&cs.includes('dark')&&!matchMedia('(prefers-color-scheme: dark)').matches);return light?'dawn':'dusk'};
const g3Btn=()=>{const b=$('g3t');b.hidden=G3.fail;b.textContent=G3.on?t('v2d'):t('v3d');$('isl').parentNode.classList.toggle('d3',G3.on&&!G3.fail);
  const k=$('g3k');k.hidden=!G3.on||G3.fail;k.setAttribute('aria-label',t('g3k_l'));
  k.innerHTML=['forest','village'].map(x=>`<button type="button" data-k="${x}" aria-pressed="${G3.kind===x}" class="${G3.kind===x?'on':''}">${esc(t(x==='forest'?'g3k_f':'g3k_v'))}</button>`).join('');
  $('g3h').textContent=t(G3.kind==='village'?'g3_hint_v':'g3_hint')};
/* libère la scène (mémoire du GPU) dès qu'on quitte l'écran Jardin */
const g3Stop=()=>{if(G3.f){G3.f.destroy();G3.f=null;G3.fk=''}};
window.g3Leave=g3Stop;
const g3Theme=()=>{if(G3.f)G3.f.setMode(g3Mode())};
const g3Draw=list=>{G3.list=list;g3Btn();if(!G3.on||G3.fail){g3Stop();return}
  KORO3D().then(K=>{if(!g3Vis())return;
    const variant=G3.kind==='village'?'village':'garden',key=variant+(calm.matches?'-calme':'');
    if(G3.f&&G3.fk!==key)g3Stop();
    if(!G3.f){G3.f=K.createForest($('g3'),{variant,mode:g3Mode(),reduced:calm.matches});G3.fk=key}
    G3.f.setTrees(Math.min(list.length,G3MAX))})
  .catch(()=>{G3.fail=true;g3Stop();g3Btn()})};
$('g3t').onclick=()=>{G3.on=!G3.on;store.set('g3d',G3.on);g3Btn();if(G3.on)g3Draw(G3.list);else g3Stop()};
$('g3k').onclick=e=>{const b=e.target.closest('[data-k]');if(!b||b.dataset.k===G3.kind)return;G3.kind=b.dataset.k;store.set('g3k',G3.kind);g3Draw(G3.list)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&g3Vis()&&!G3.f)g3Draw(G3.list)});

/* ---------- compte et synchronisation (Supabase) ---------- */
const CFG=window.KORO_CFG||{};
const SY={on:!!(CFG.supabaseUrl&&CFG.supabaseAnonKey),sb:null,user:null,st:'',last:+(localStorage.getItem('koro.sync.last')||0),dirty:localStorage.getItem('koro.sync.dirty')==='1',tm:0,view:'up',msg:''};
const NOSYNC=new Set(['run','tab','bgimg','g3d','docs','dzoom']);
window.__koroDirty=k=>{if(NOSYNC.has(k)||SY.applying)return;SY.dirty=true;localStorage.setItem('koro.sync.dirty','1');if(SY.user){clearTimeout(SY.tm);SY.tm=setTimeout(syPush,4000)}};
const SB_URL='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.1/+esm';
const syLoad=async()=>{if(SY.sb)return SY.sb;const m=await import(SB_URL);SY.sb=m.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:'koro.auth'}});return SY.sb};
const snap=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('pomo.')&&!NOSYNC.has(k.slice(5)))o[k.slice(5)]=localStorage.getItem(k)}return o};
const J=s=>{try{return JSON.parse(s)}catch(e){return null}};
const syMerge=rem=>{let ch=false;const loc=snap();
  for(const k in rem){const r=rem[k],l=loc[k];if(r==null||r===l)continue;let v=r;
    if(k==='sess'){const a=J(l)||[],b=J(r)||[],m=new Map();a.concat(b).forEach(x=>{if(x&&!m.has(x.s))m.set(x.s,x)});v=JSON.stringify([...m.values()].sort((x,y)=>x.s-y.s))}
    else if(k==='cards'){const a=(J(l)||{}).c||[],b=(J(r)||{}).c||[],m=new Map();a.concat(b).forEach(x=>{const o=m.get(x.id);if(!o||(x.m||0)>(o.m||0))m.set(x.id,x)});v=JSON.stringify(Object.assign({},J(r)||{},J(l)||{},{c:[...m.values()]}))}
    else if(l!=null&&SY.dirty)continue;
    if(v!==l){SY.applying=true;localStorage.setItem('pomo.'+k,v);SY.applying=false;ch=true}}
  return ch};
const syPull=async(first)=>{if(!SY.user)return;SY.st='busy';drawAcc();
  try{const{data,error}=await SY.sb.from('progress').select('data,updated_at').eq('user_id',SY.user.id).maybeSingle();if(error)throw error;
    if(data&&data.data){const ch=syMerge(data.data);if(ch){await syPush(true);sessionStorage.setItem('koro.synced','1');location.reload();return}}
    await syPush(true)}catch(e){SY.st='err';SY.msg=String(e.message||e);drawAcc()}};
const syPush=async(force)=>{if(!SY.user||(!SY.dirty&&!force))return;clearTimeout(SY.tm);SY.st='busy';drawAcc();
  try{const{error}=await SY.sb.from('progress').upsert({user_id:SY.user.id,data:snap(),updated_at:new Date().toISOString()});if(error)throw error;
    SY.dirty=false;localStorage.setItem('koro.sync.dirty','0');SY.last=Date.now();localStorage.setItem('koro.sync.last',String(SY.last));SY.st='ok'}
  catch(e){SY.st='err';SY.msg=String(e.message||e)}drawAcc()};
const ini=u=>((u&&u.email)||'?').slice(0,1).toUpperCase();
const ago=ts=>{if(!ts)return t('acc_never');const m=Math.round((Date.now()-ts)/60000);return m<1?t('acc_now'):m<60?t('acc_min',{n:m}):hm(new Date(ts))};
const drawAcc=()=>{const u=SY.user;
  $('accAv').textContent=u?ini(u):'';$('accAv').innerHTML=u?ini(u):'<svg class="i" viewBox="0 0 24 24" style="width:14px;height:14px"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
  $('accTx').textContent=u?t('acc'):t('acc_in');
  $('syncDot').className='sdot'+(u?(' '+(SY.st||'ok')):'');
  $('accSet').innerHTML=u?`<div class="who"><span class="av">${esc(ini(u))}</span><div><b>${esc(u.email)}</b><small>${esc(t('acc_synced',{t:ago(SY.last)}))}</small></div></div><button class="gh sm" data-a="open">${esc(t('acc'))}</button>`
    :`<p class="lbl" style="margin:0;text-align:start">${esc(SY.on?t('acc_why'):t('acc_off'))}</p><button class="gh sm" data-a="open">${esc(t('acc_in'))}</button>`;
  if($('accDlg').open)drawAccDlg()};
const accHead=(h,p)=>`<div class="ah"><svg viewBox="0 0 64 64"><use href="#logo"/></svg><h2>${esc(h)}</h2>${p?`<p>${esc(p)}</p>`:''}</div>`;
const drawAccDlg=()=>{const u=SY.user,w=$('accW');
  if(!SY.on){w.innerHTML=accHead(t('acc'),t('acc_off'))+`<p class="note">${esc(t('acc_off2'))}</p><button class="go" data-a="close">${esc(t('ios_ok'))}</button>`;return}
  if(u){w.innerHTML=accHead(t('acc'))+`<div class="who"><span class="av">${esc(ini(u))}</span><div><b>${esc(u.email)}</b><small>${esc(SY.st==='err'?t('acc_err'):t('acc_synced',{t:ago(SY.last)}))}</small></div></div>`+
    `<button class="go" data-a="sync">${esc(t('acc_sync'))}</button><button class="lnk mid" data-a="out">${esc(t('acc_out'))}</button>`;return}
  const v=SY.view;
  if(v==='newpw'){w.innerHTML=accHead(t('acc_newpw'))+`<form data-f="newpw"><input type="password" name="pw" autocomplete="new-password" minlength="8" required placeholder="${esc(t('acc_pw'))}"><p class="err">${esc(SY.msg)}</p><button class="go">${esc(t('k_save'))}</button></form>`;return}
  if(v==='reset'){w.innerHTML=accHead(t('acc_forgot'),t('acc_reset'))+`<form data-f="reset"><input type="email" name="em" autocomplete="email" required value="${esc(SY.em||'')}" placeholder="${esc(t('acc_mail'))}"><p class="err">${esc(SY.msg)}</p><button class="go">${esc(t('acc_send'))}</button></form><button class="lnk mid" data-a="v:in">${esc(t('cancel'))}</button>`;return}
  if(v==='mail'){w.innerHTML=accHead(t('acc_check'),SY.msg)+`<button class="go" data-a="v:in">${esc(t('acc_in'))}</button>`;return}
  w.innerHTML=accHead(t('acc_wel'),t('acc_why'))+(window.__oauthBtns?window.__oauthBtns():'')+
    `<div class="seg"><button data-a="v:up" class="${v==='up'?'on':''}">${esc(t('acc_up'))}</button><button data-a="v:in" class="${v==='in'?'on':''}">${esc(t('acc_in'))}</button></div>`+
    `<form data-f="${v}"><input type="email" name="em" autocomplete="email" required value="${esc(SY.em||'')}" placeholder="${esc(t('acc_mail'))}"><input type="password" name="pw" autocomplete="${v==='up'?'new-password':'current-password'}" minlength="${v==='up'?8:1}" required placeholder="${esc(v==='up'?t('acc_pw8'):t('acc_pw'))}"><p class="err">${esc(SY.msg)}</p><button class="go">${esc(v==='up'?t('acc_up'):t('acc_in'))}</button></form>`+
    (v==='in'?`<button class="lnk" data-a="v:reset">${esc(t('acc_forgot'))}</button>`:'')+`<button class="lnk mid" data-a="skip">${esc(t('acc_skip'))}</button>`};
const errTx=e=>{const m=String((e&&e.message)||e);return/invalid login/i.test(m)?t('a_bad'):/already registered|already exists/i.test(m)?t('a_exists'):/password/i.test(m)?t('a_weak'):/fetch|network|load failed/i.test(m)?t('a_net'):/confirm/i.test(m)?t('a_conf'):m};
const openAcc=v=>{if(v)SY.view=v;SY.msg='';drawAccDlg();if(!$('accDlg').open)$('accDlg').showModal()};
$('accBtn').onclick=()=>openAcc();
$('accSet').onclick=e=>{if(e.target.closest('[data-a=open]')){openSet(false);openAcc()}};
$('accDlg').addEventListener('click',async e=>{if(e.target===$('accDlg')){$('accDlg').close();return}
  const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
  if(a==='close'||a==='skip'){localStorage.setItem('koro.welcomed','1');$('accDlg').close()}
  else if(a.startsWith('v:')){SY.view=a.slice(2);SY.msg='';drawAccDlg()}
  else if(a==='sync')syPull();
  else if(a==='out'){try{await SY.sb.auth.signOut()}catch(x){}SY.user=null;SY.st='';SY.view='in';drawAcc();drawAccDlg()}});
$('accDlg').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,fd=new FormData(f),em=String(fd.get('em')||'').trim(),pw=String(fd.get('pw')||''),kind=f.dataset.f,btn=f.querySelector('.go');
  btn.disabled=true;SY.msg='';if(em)SY.em=em;
  try{const sb=await syLoad(),red=location.origin+location.pathname;
    if(kind==='up'){const{data,error}=await sb.auth.signUp({email:em,password:pw,options:{emailRedirectTo:red}});if(error)throw error;
      if(!data.session){SY.view='mail';SY.msg=t('acc_conf',{e:em});drawAccDlg();return}}
    else if(kind==='in'){const{error}=await sb.auth.signInWithPassword({email:em,password:pw});if(error)throw error}
    else if(kind==='reset'){const{error}=await sb.auth.resetPasswordForEmail(em,{redirectTo:red});if(error)throw error;SY.view='mail';SY.msg=t('acc_rsent',{e:em});drawAccDlg();return}
    else if(kind==='newpw'){const{error}=await sb.auth.updateUser({password:pw});if(error)throw error;toast(t('a_ok'));SY.view='in'}
    localStorage.setItem('koro.welcomed','1');$('accDlg').close()}
  catch(x){SY.msg=errTx(x);drawAccDlg()}finally{btn.disabled=false}});
const syStart=async()=>{drawAcc();if(sessionStorage.getItem('koro.synced')){sessionStorage.removeItem('koro.synced');setTimeout(()=>toast(t('acc_done')),600)}
  if(!SY.on)return;
  try{const sb=await syLoad();
    sb.auth.onAuthStateChange((ev,s)=>{const nu=s?s.user:null,was=SY.user&&SY.user.id;SY.user=nu;
      if(ev==='PASSWORD_RECOVERY'){openAcc('newpw');return}
      drawAcc();if(nu&&nu.id!==was){setTimeout(()=>syPull(true),0);plLoad()}if(!nu){PL.plan='free';PL.loaded=false}});
    const{data}=await sb.auth.getSession();
    if(!data.session&&!localStorage.getItem('koro.welcomed')&&!window.__obPending)openAcc('up')}
  catch(e){SY.st='err';SY.msg=String(e.message||e);drawAcc()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&SY.user&&SY.dirty)syPush()});
addEventListener('online',()=>{if(SY.user)syPull()});


const L5={
fr:{home:'Accueil',home_s:'Accueil',cal:'Agenda',cal_s:'Agenda',docs:'Cours',docs_s:'Cours',g_home:'Kōro',g_org:'Organiser',g_rev:'Réviser',close:'Fermer',loading:'Chargement…',
hi_m:'Bonjour',hi_a:'Bon après-midi',hi_e:'Bonsoir',hm_go:'Lancer une séance',w_day:'Aujourd’hui',w_noev:'Ton emploi du temps n’est pas encore là.',w_free:'Plus rien au programme aujourd’hui.',w_goal:'Objectif du jour',w_rev:'À réviser',w_due:'fiches à revoir',w_qz:'questions à refaire',w_mast:'maîtrisé',w_revgo:'Réviser',w_quick:'Démarrer',w_week:'Cette semaine',w_docs:'Cours récents',w_nodoc:'Importe un cours en PDF pour le lire, l’annoter et en tirer des fiches.',
c_imp:'Importer .ics',c_add:'Ajouter',c_edit:'Modifier',c_title:'Intitulé',c_date:'Date',c_rep:'Répétition',c_once:'Une fois',c_weekly:'Chaque semaine',c_from:'Début',c_to:'Fin',c_where:'Lieu',c_del:'Supprimer',c_save:'Enregistrer',c_none:'Rien de prévu',c_src:'{n} cours importés depuis {f}',c_empty:'Aucun cours trouvé dans ce fichier.',c_ok:'{n} cours ajoutés à ton agenda',c_bad:'Ce fichier .ics est illisible.',c_delq:'Supprimer cet évènement (et ses répétitions) ?',c_badt:'L’heure de fin doit suivre l’heure de début.',
d_up:'Importer un PDF',d_sub:'Lis tes cours, annote-les au stylet et transforme-les en fiches, QROC et QCM.',d_pages:'{n} pages',d_items:'{n} questions',d_open:'Ouvrir',d_quiz:'Quiz',d_empty:'Aucun cours pour l’instant',d_empty2:'Glisse un PDF ici ou importe-le depuis tes fichiers.',d_adding:'Import de « {f} »…',d_added:'{n} cours ajouté(s)',d_bad:'Impossible de lire « {f} »',d_delq:'Supprimer ce cours, ses annotations et ses questions ?',d_read:'Lire',d_pen:'Stylo',d_hl:'Surligner',d_erase:'Gomme',d_gen:'Créer des fiches',d_mast:'{p} % maîtrisé',d_cards:'{n} fiches',d_due:'{n} à revoir',d_hint:'Crée des fiches, des QROC et des QCM à partir de ce cours.',d_missing:'Le PDF n’est pas sur cet appareil. Importe-le à nouveau.',d_err:'Impossible d’ouvrir ce PDF.',
g_t:'Créer des fiches avec l’IA',g_nosrv:'La création de fiches par IA a besoin du serveur Kōro (comptes). Il n’est pas encore configuré.',g_login:'Connecte-toi pour créer des fiches à partir de tes cours.',g_busy:'Lecture du cours et rédaction des questions…',g_busy2:'Compte 30 secondes à 2 minutes.',g_done:'C’est prêt !',g_sum:'{c} fiches, {q} QROC et {m} QCM ajoutés.',g_free:'{n} création(s) gratuite(s) sur {m} restantes.',g_from:'De la page',g_to:'à la page',g_cards:'Fiches',g_cards_s:'question au recto, réponse au verso',g_qroc:'QROC',g_qroc_s:'question à réponse ouverte courte',g_qcm:'QCM',g_qcm_s:'4 choix, une seule bonne réponse',g_none:'Aucune',g_sub:'Matière',g_go:'Créer',g_pick:'Choisis au moins un type de question.',g_noText:'Ce PDF ne contient pas de texte lisible (c’est sans doute un scan).',g_long:'Ce passage est trop long. Choisis environ {n} pages à la fois.',g_quota:'Tu as utilisé tes créations gratuites. Passe à Kōro Pro pour continuer.',g_fail:'La création a échoué. Réessaie dans un instant.',
q_none:'Pas encore de questions pour ce cours.',q_next:'Suivant',q_show:'Voir la correction',q_your:'Ta réponse (facultatif)',q_you:'Ta réponse',q_ans:'Correction',q_again:'Recommencer',q_great:'Excellent, c’est maîtrisé.',q_good:'Bien joué, encore un effort.',q_keep:'Continue : ces questions reviendront.',q_note:'Quiz : {a}/{b}',q_tree:'Quiz terminé. Un arbre a poussé !',
pro_t:'Kōro Pro',pro_on:'Tu es Kōro Pro',pro_f1:'Fiches, QROC et QCM créés par l’IA depuis tes PDF',pro_f2:'Jusqu’à 30 cours par mois',pro_f3:'Synchronisation sur tous tes appareils',pro_f4:'Tu soutiens un projet étudiant',pro_m:'Mensuel',pro_y:'Annuel',pro_ms:'sans engagement',pro_ys:'le plus avantageux',pro_after:'Après le paiement, reviens ici et touche « J’ai payé ».',pro_refresh:'J’ai payé',pro_login:'Connecte-toi d’abord pour t’abonner.',pro_soon:'L’abonnement ouvre bientôt.',pro_manage:'Gérer mon abonnement',pro_ok:'Bienvenue dans Kōro Pro !',pro_wait:'Paiement pas encore reçu. Réessaie dans une minute.'},
en:{home:'Home',home_s:'Home',cal:'Calendar',cal_s:'Calendar',docs:'Courses',docs_s:'Courses',g_home:'Kōro',g_org:'Plan',g_rev:'Revise',close:'Close',loading:'Loading…',
hi_m:'Good morning',hi_a:'Good afternoon',hi_e:'Good evening',hm_go:'Start a session',w_day:'Today',w_noev:'Your timetable isn’t here yet.',w_free:'Nothing left on today’s schedule.',w_goal:'Today’s goal',w_rev:'To revise',w_due:'cards due',w_qz:'questions to redo',w_mast:'mastered',w_revgo:'Revise',w_quick:'Start',w_week:'This week',w_docs:'Recent courses',w_nodoc:'Import a PDF course to read it, annotate it and turn it into cards.',
c_imp:'Import .ics',c_add:'Add',c_edit:'Edit',c_title:'Title',c_date:'Date',c_rep:'Repeat',c_once:'Once',c_weekly:'Every week',c_from:'Start',c_to:'End',c_where:'Place',c_del:'Delete',c_save:'Save',c_none:'Nothing planned',c_src:'{n} classes imported from {f}',c_empty:'No classes found in this file.',c_ok:'{n} classes added to your calendar',c_bad:'This .ics file can’t be read.',c_delq:'Delete this event (and its repeats)?',c_badt:'The end time must be after the start time.',
d_up:'Import a PDF',d_sub:'Read your courses, annotate them with a pen and turn them into cards, short-answer and multiple-choice questions.',d_pages:'{n} pages',d_items:'{n} questions',d_open:'Open',d_quiz:'Quiz',d_empty:'No courses yet',d_empty2:'Drop a PDF here or import it from your files.',d_adding:'Importing “{f}”…',d_added:'{n} course(s) added',d_bad:'Couldn’t read “{f}”',d_delq:'Delete this course, its notes and its questions?',d_read:'Read',d_pen:'Pen',d_hl:'Highlight',d_erase:'Eraser',d_gen:'Make cards',d_mast:'{p}% mastered',d_cards:'{n} cards',d_due:'{n} due',d_hint:'Make cards and questions from this course.',d_missing:'This PDF isn’t on this device. Import it again.',d_err:'Couldn’t open this PDF.',
g_t:'Make cards with AI',g_nosrv:'AI cards need the Kōro server (accounts), which isn’t set up yet.',g_login:'Sign in to make cards from your courses.',g_busy:'Reading the course and writing questions…',g_busy2:'This takes 30 seconds to 2 minutes.',g_done:'Ready!',g_sum:'{c} cards, {q} short-answer and {m} multiple-choice questions added.',g_free:'{n} of {m} free runs left.',g_from:'From page',g_to:'to page',g_cards:'Cards',g_cards_s:'question on the front, answer on the back',g_qroc:'Short answer',g_qroc_s:'open question, short answer',g_qcm:'Multiple choice',g_qcm_s:'4 options, one right answer',g_none:'None',g_sub:'Subject',g_go:'Create',g_pick:'Pick at least one question type.',g_noText:'This PDF has no readable text (it’s probably a scan).',g_long:'This part is too long. Pick about {n} pages at a time.',g_quota:'You’ve used your free runs. Upgrade to Kōro Pro to keep going.',g_fail:'Something went wrong. Try again in a moment.',
q_none:'No questions for this course yet.',q_next:'Next',q_show:'Show answer',q_your:'Your answer (optional)',q_you:'Your answer',q_ans:'Answer',q_again:'Try again',q_great:'Excellent, you’ve got it.',q_good:'Well done, keep going.',q_keep:'Keep at it: these will come back.',q_note:'Quiz: {a}/{b}',q_tree:'Quiz done. A tree has grown!',
pro_t:'Kōro Pro',pro_on:'You’re Kōro Pro',pro_f1:'AI cards and questions from your PDFs',pro_f2:'Up to 30 courses a month',pro_f3:'Sync across all your devices',pro_f4:'You support a student project',pro_m:'Monthly',pro_y:'Yearly',pro_ms:'cancel any time',pro_ys:'best value',pro_after:'After paying, come back and tap “I’ve paid”.',pro_refresh:'I’ve paid',pro_login:'Sign in first to subscribe.',pro_soon:'Subscriptions open soon.',pro_manage:'Manage my subscription',pro_ok:'Welcome to Kōro Pro!',pro_wait:'Payment not received yet. Try again in a minute.'},
it:{home:'Home',home_s:'Home',cal:'Agenda',cal_s:'Agenda',docs:'Corsi',docs_s:'Corsi',g_org:'Organizza',g_rev:'Ripassa',close:'Chiudi',hi_m:'Buongiorno',hi_a:'Buon pomeriggio',hi_e:'Buonasera'},
ar:{home:'الرئيسية',home_s:'الرئيسية',cal:'التقويم',cal_s:'التقويم',docs:'الدروس',docs_s:'الدروس',g_org:'تنظيم',g_rev:'مراجعة',close:'إغلاق',hi_m:'صباح الخير',hi_a:'مساء الخير',hi_e:'مساء الخير'},
ru:{home:'Главная',home_s:'Главная',cal:'Календарь',cal_s:'Календарь',docs:'Курсы',docs_s:'Курсы',g_org:'План',g_rev:'Повторение',close:'Закрыть',hi_m:'Доброе утро',hi_a:'Добрый день',hi_e:'Добрый вечер'},
zh:{home:'首页',home_s:'首页',cal:'日程',cal_s:'日程',docs:'课程',docs_s:'课程',g_org:'计划',g_rev:'复习',close:'关闭',hi_m:'早上好',hi_a:'下午好',hi_e:'晚上好'},
ja:{home:'ホーム',home_s:'ホーム',cal:'予定',cal_s:'予定',docs:'授業',docs_s:'授業',g_org:'計画',g_rev:'復習',close:'閉じる',hi_m:'おはよう',hi_a:'こんにちは',hi_e:'こんばんは'}
};
for(const k in L5){Object.assign(L[k],k==='fr'||k==='en'?L5[k]:Object.assign({},L5.en,L5[k]))}

L.fr.g_home=L.en.g_home='';for(const k in L)L[k].g_home='';
