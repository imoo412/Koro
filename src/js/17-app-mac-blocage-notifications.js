/* ================= app Mac : blocage, notifications ================= */
let D=null;
const FX={on:store.get('fOn',false),apps:store.get('fApps',null),dnd:store.get('fDnd',false),strict:store.get('fStrict',false),a:'Koro ON',b:'Koro OFF',all:[],perm:{},sc:null,active:false,inst:'unavailable',q:''};
const DEF=/^(Discord|WhatsApp|Messages|Telegram|Messenger|Signal|Instagram|TikTok|Snapchat|Facebook|Twitter|X|Reddit|Netflix|Prime Video|Disney\+|Steam|Epic Games Launcher|Battle\.net|Riot Client|League of Legends|Minecraft|Roblox|Roblox Player|FaceTime|Twitch|YouTube)$/i;
const isApp=()=>!!(D&&D.fs);
const isFull=()=>isApp()&&FX.perm['full-access']==='granted';
const drawIcon=()=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.translate(48,48);g.scale(416/64,416/64);
  const gr=g.createLinearGradient(0,0,64,64);gr.addColorStop(0,"#3a3a3c");gr.addColorStop(1,"#000");g.fillStyle=gr;g.fill(new Path2D(rr(0,0,64,64,15)));
  g.lineCap='round';g.lineWidth=3.2;g.strokeStyle='rgba(255,255,255,.22)';g.beginPath();g.arc(32,31,19,0,7);g.stroke();
  g.strokeStyle='#fff';g.stroke(new Path2D('M32 12A19 19 0 1 1 13 31'));g.fillStyle="#fff";g.beginPath();g.arc(13,31,2.8,0,7);g.fill();
  g.lineWidth=2.4;g.stroke(new Path2D('M32 41V28M25 41.5H39'));g.fillStyle="#c7c7cc";g.fill(new Path2D('M32 34C25.5 34 22 29.5 22 24C28 24 32 28 32 34Z'));g.fillStyle='#fff';g.fill(new Path2D('M32 30C32 24 35.5 20 42 20C42 26 38 30 32 30Z'));
  return c.toDataURL('image/png')};
const loadApps=async()=>{const set=new Set();for(const dir of['/Applications','/System/Applications','~/Applications','/Applications/Utilities'])try{(await D.fs.readdir(dir)).forEach(e=>{if(e.name.endsWith('.app'))set.add(e.name.slice(0,-4))})}catch(e){}
  FX.all=[...set].sort((a,b)=>a.localeCompare(b));if(!FX.apps){FX.apps=FX.all.filter(n=>DEF.test(n));store.set('fApps',FX.apps)}await checkSc()};
const checkSc=async()=>{try{const r=await D.childProcess.exec('shortcuts list');const l=r.stdout.split('\n').map(x=>x.trim());FX.sc=l.includes(FX.a)&&l.includes(FX.b)}catch(e){FX.sc=null}};
const desk=async()=>{try{D=window.claude?.use?await window.claude.use('desktop'):null}catch(e){D=null}
  if(D?.fs){body.classList.add('app');D.app.dock.setIcon(drawIcon()).catch(()=>{});D.window.setOptions({titleBarStyle:'hiddenInset',dragHeight:30,minWidth:420,minHeight:560}).catch(()=>{});
    try{FX.perm=await D.permissions.state()}catch(e){FX.perm={}}
    if(FX.perm['full-access']==='granted')await loadApps()}
  else if(D?.install){try{FX.inst=await D.install.state()}catch(e){}}
  const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),standalone=navigator.standalone||matchMedia("(display-mode: standalone)").matches;
  if(ios&&!standalone&&!isApp()){const ib=$("instBtn");ib.hidden=false;ib.querySelector("span").textContent=t("install");ib.onclick=()=>$("iosDlg").showModal()}
  const ib=$("instBtn");if(!isApp()&&(FX.inst==="available"||FX.inst==="installed")){ib.hidden=false;ib.querySelector("span").textContent=FX.inst==="installed"?t("open"):t("install");ib.onclick=doInstall}
  drawFocus();buildFSet()};
const askPerms=()=>{if(!isApp())return;const need=['notifications','menu-bar'].filter(p=>FX.perm[p]==='prompt');if(!need.length)return;D.permissions.request(need).then(p=>{FX.perm=p}).catch(()=>{})};
const allow=()=>{D.permissions.request(['full-access','notifications','menu-bar']).then(async p=>{FX.perm=p;if(p['full-access']==='granted')await loadApps();drawFocus();buildFSet()}).catch(e=>toast(String(e.message||e)))};
const doInstall=()=>{const f=FX.inst==='installed'&&D.install.open?D.install.open():D.install.request();f.then(s=>{if(s==='installed')FX.inst='installed';drawFocus();buildFSet()}).catch(()=>{})};
const notify=b=>{if(isApp()&&FX.perm.notifications==='granted')D.notification.show({body:String(b).slice(0,300)}).catch(()=>{})};
const runSc=n=>{try{const p=D.childProcess.spawn('shortcuts',['run',n]);p.on('error',()=>{})}catch(e){}};
let fTimer=null;const lastQ={};
const enforce=async()=>{if(!FX.active||!isFull())return;try{const r=await D.childProcess.exec('ps -axo comm=');for(const n of FX.apps||[]){if(/["\\]/.test(n))continue;if(r.stdout.includes('/'+n+'.app/Contents/MacOS/')){if(Date.now()-(lastQ[n]||0)<5000)continue;lastQ[n]=Date.now();const p=D.childProcess.spawn('osascript',['-e',`tell application "${n}" to quit`]);p.on('error',()=>{});toast(t('blocked',{a:n}))}}if(window.__siteEnforce)window.__siteEnforce(r.stdout)}catch(e){}};
const startFocus=()=>{FX.active=true;store.set('fLive',{dnd:!!(isFull()&&FX.dnd),at:Date.now()});if(isFull()){if(FX.dnd)runSc(FX.a);enforce();clearInterval(fTimer);fTimer=setInterval(enforce,2500)}drawFocus()};
const stopFocus=()=>{FX.active=false;store.set('fLive',null);clearInterval(fTimer);if(isFull()&&FX.dnd)runSc(FX.b);drawFocus()};
const drawFocus=()=>{$('fBox').classList.toggle('live',FX.active);const a=$('fAct');a.hidden=true;let s;
  const n=(FX.apps||[]).length;
  if(isFull())s=(FX.active?t('f_live',{n}):t('f_ready',{n}))+(FX.dnd?' · '+t('f_dnd'):'');
  else if(isApp()){s=t('f_allow');a.hidden=false;a.textContent=t('allow');a.onclick=allow}
  else{s="";if(FX.inst==='available'||FX.inst==='installed'){a.hidden=false;a.textContent=FX.inst==='installed'?t('open'):t('install');a.onclick=doInstall}}
  $('fStat').textContent=s;$("fBox").hidden=!isApp();if(window.__fAfter)window.__fAfter()};
const buildFSet=()=>{const box=$('fSet');let h='';
  if(isFull()){const q=FX.q.toLowerCase(),sel=new Set(FX.apps||[]);
    h+=`<b style="font-weight:600">${t('f_apps')} (${sel.size})</b><input id="fQ" placeholder="${esc(t('f_search'))}" value="${esc(FX.q)}"><div class="applist" id="fList">${FX.all.filter(n=>!q||n.toLowerCase().includes(q)).map(n=>`<label><input type="checkbox" data-a="${esc(n)}"${sel.has(n)?' checked':''}>${esc(n)}</label>`).join('')}</div>`;
    h+=`<label class="chk"><input type="checkbox" id="fDnd"${FX.dnd?' checked':''}><span>${t('f_notif')}</span></label><p class="how">${esc(t('f_how',{a:FX.a,b:FX.b}))}</p><div class="row"><button class="gh sm" id="fOpenSc">${t('f_open')}</button><button class="gh sm" id="fTest">${t('f_test')}</button><span class="${FX.sc?'ok':'ko'}">${FX.sc==null?'':FX.sc?t('f_ok'):t('f_miss')}</span></div>`}
  else if(isApp())h+=`<p class="how">${t('f_allow')}</p><button class="gh" id="fAllow" style="align-self:flex-start">${t('allow')}</button>`;
  else h+=(FX.inst==='available'||FX.inst==='installed'?`<button class="gh" id="fInst" style="align-self:flex-start">${FX.inst==='installed'?t('open'):t('install')}</button>`:'');
  h+=`<label class="chk"><input type="checkbox" id="fPomo"${FX.on?" checked":""}><span>${t("d_pomo")}</span></label>`;
  h+=`<label class="chk"><input type="checkbox" id="fStrict"${FX.strict?' checked':''}><span>${t('strict')}</span></label>`;
  box.innerHTML=h;
  $('fStrict').onchange=e=>{FX.strict=e.target.checked;store.set('fStrict',FX.strict)};
  $("fPomo").onchange=e=>{FX.on=e.target.checked;store.set("fOn",FX.on)};
  if($('fAllow'))$('fAllow').onclick=allow;
  if($('fInst'))$('fInst').onclick=doInstall;
  if(isFull()){$('fQ').oninput=e=>{FX.q=e.target.value;const pos=e.target.selectionStart;buildFSet();const q=$('fQ');q.focus();q.setSelectionRange(pos,pos)};
    $('fList').onchange=e=>{const n=e.target.dataset.a;if(!n)return;const s=new Set(FX.apps);e.target.checked?s.add(n):s.delete(n);FX.apps=[...s];store.set('fApps',FX.apps);drawFocus();box.querySelector('b').textContent=t('f_apps')+' ('+s.size+')'};
    $('fDnd').onchange=e=>{FX.dnd=e.target.checked;store.set('fDnd',FX.dnd);drawFocus()};
    $('fOpenSc').onclick=()=>{try{D.childProcess.spawn('open',['-a','Shortcuts']).on('error',()=>{})}catch(e){}};
    $('fTest').onclick=async()=>{await checkSc();buildFSet();if(FX.sc){runSc(FX.a);setTimeout(()=>runSc(FX.b),4000)}}}
  if(window.__fSetAfter)window.__fSetAfter(box)};
let away=null,awayN=0;
const leave=()=>{if(!(FX.strict&&(DP.run||(P.run&&P.mode==="work")))||away)return;awayN=15;away=setInterval(()=>{awayN-=5;if(awayN<=0){clearInterval(away);away=null;if(DP.run){failDeep();return}P.left=(P.end-Date.now())/1000;P.run=false;abandon();setMode('work')}else notify(t('strict_warn',{s:awayN}))},5000);notify(t('strict_warn',{s:15}))};
const back=()=>{if(away){clearInterval(away);away=null}};
document.addEventListener('visibilitychange',()=>document.hidden?leave():back());
let trayTx='',badge='';
const deskTick=()=>{if(!isApp())return;const dl=DP.run?(DP.end-Date.now())/1000:EX.run?(EX.end-Date.now())/1000:null,b=dl!=null?String(Math.ceil(dl/60)):P.run?String(Math.ceil(P.left/60)):"";if(b!==badge){badge=b;D.app.dock.setBadge(b).catch(()=>{})}
  if(FX.perm['menu-bar']==='granted'){const tx=dl!=null?fmt(dl)+" · "+t(DP.run?"deep":"exam"):P.run?fmt(P.left)+" · "+modeLbl(P.mode):"Kōro";if(tx!==trayTx){trayTx=tx;D.tray.set({title:tx,toolTip:modeLbl(P.mode),click:()=>D.window.show()}).catch(()=>{})}}};

/* ================= mise à jour 2 : matières, objectif, graines, épreuve blanche, menu ================= */
/* couleurs de matières tirées de la nature (ardoise, ocre, prune, argile, lac, sable doré, mousse, sable, pierre) */
const SCOL=['#6F86A0','#C08A2E','#9A6A84','#C0634A','#3F8F95','#C9A75A','#4E9A66','#A08A64','#8A8F86'];
const SCOL_OLD=['#0a84ff','#ff9f0a','#bf5af2','#ff375f','#64d2ff','#ffd60a','#30d158','#ac8e68','#8e8e93'];
const SUBJ=store.get('subj',null)||{list:ta('subj_def',0)?t('subj_def').split('|').map((n,i)=>({id:'s'+i,n,c:SCOL[i%SCOL.length]})):[],cur:null};
/* v6 : les anciennes couleurs vives deviennent leur équivalent nature */
SUBJ.list.forEach(s=>{const i=SCOL_OLD.indexOf(String(s.c).toLowerCase());if(i>=0)s.c=SCOL[i]});
const saveSubj=()=>store.set('subj',SUBJ);
let INT='';
const subOf=s=>SUBJ.list.find(x=>x.id===s.sub);
const subTag=s=>{const x=subOf(s);return x?`<span class="stag" style="--c:${x.c}">${esc(x.n)}</span>`:''};
const buildSubj=()=>document.querySelectorAll('.subj').forEach(box=>{
  box.innerHTML=`<div class="chips">${SUBJ.list.map(x=>`<button class="gh sm sc${SUBJ.cur===x.id?' on':''}" data-s="${x.id}" style="--c:${x.c}"><i></i>${esc(x.n)}</button>`).join('')}</div><input class="intent" maxlength="80" placeholder="${esc(t('intent'))}" value="${esc(INT)}">`;
  box.querySelector('.chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;SUBJ.cur=SUBJ.cur===b.dataset.s?null:b.dataset.s;saveSubj();buildSubj()};
  box.querySelector('.intent').oninput=e=>{INT=e.target.value;document.querySelectorAll('.intent').forEach(i=>{if(i!==e.target)i.value=INT})};
});
const buildSubjEd=()=>{const ed=$('subjEd');ed.innerHTML=SUBJ.list.map((x,i)=>`<div class="srow2"><button class="dot" data-i="${i}" style="background:${x.c}" aria-label="color"></button><input data-n="${i}" value="${esc(x.n)}" maxlength="24"><button class="icb" data-x="${i}" aria-label="×"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`).join('')+`<button class="gh sm" id="subjAdd" style="align-self:flex-start">+ ${esc(t('add'))}</button>`;
  ed.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.id==='subjAdd'){const used=SUBJ.list.length;SUBJ.list.push({id:'s'+Date.now().toString(36),n:t('subj'),c:SCOL[used%SCOL.length]})}
    else if(b.dataset.i!=null){const x=SUBJ.list[+b.dataset.i];x.c=SCOL[(SCOL.indexOf(x.c)+1)%SCOL.length]}
    else if(b.dataset.x!=null){const x=SUBJ.list.splice(+b.dataset.x,1)[0];if(SUBJ.cur===x.id)SUBJ.cur=null}
    saveSubj();buildSubjEd();buildSubj()};
  ed.onchange=e=>{const i=e.target.dataset.n;if(i==null)return;SUBJ.list[+i].n=e.target.value.trim()||t('subj');saveSubj();buildSubj()};
};

/* graines (portefeuille de concentration) */
const SEED=Object.assign({gift:'',gifts:0,spent:0,own:['def'],pick:'def'},store.get('seed',{}));
const saveSeed=()=>store.set('seed',SEED);
const SPC=[['def',0],['maple',150],['cactus',250],['bamboo',400],['palm',600],['oak',1000]];
const earned=()=>S.reduce((m,s)=>m+(s.ok?Math.floor(s.d/60):0),0)+SEED.gifts;
const bal=()=>Math.max(0,earned()-SEED.spent);
const tagSess=o=>{if(SUBJ.cur&&SUBJ.list.some(x=>x.id===SUBJ.cur))o.sub=SUBJ.cur;if(INT.trim())o.note=INT.trim().slice(0,80);if(o.ok&&SEED.pick!=='def')o.sp=SEED.pick;if(o.ok&&INT){INT='';buildSubj()}};
const drawWal=()=>{const b=bal(),today=ymd(new Date()),gift=SEED.gift!==today;
  $('wal').innerHTML=`<div class="wtop"><div><small>${t('seeds')}</small><b>${b}</b></div>${gift?`<button class="go sm" id="gift">${t('gift')} · +10</button>`:''}</div><p class="note" style="text-align:start">${t('seeds_how')}</p><h4>${t('shop')}</h4><div class="shop">${SPC.map(([k,c],i)=>{const own=SEED.own.includes(k),on=SEED.pick===k,ex=k==='def'?TREE.tree:TREE[k];
    return`<div class="sp${on?' on':''}"><svg viewBox="-28 -60 56 64">${ex}</svg><span>${esc(ta('sp2',i))}</span>${own?`<button class="gh sm${on?' on':''}" data-k="${k}"${on?' disabled':''}>${on?t('plant_now'):t('use')}</button>`:`<button class="gh sm" data-b="${k}" data-c="${c}"${b<c?' disabled':''}>${c} ${t('seeds').toLowerCase()}</button>`}</div>`}).join('')}</div>`;
  $('wal').onclick=e=>{const x=e.target.closest('button');if(!x||x.disabled)return;
    if(x.id==='gift'){SEED.gift=today;SEED.gifts+=10;toast(t('gift_ok',{n:10}));plant()}
    else if(x.dataset.k){SEED.pick=x.dataset.k}
    else if(x.dataset.b&&bal()>=+x.dataset.c){SEED.spent+=+x.dataset.c;SEED.own.push(x.dataset.b);SEED.pick=x.dataset.b;plant()}
    saveSeed();drawWal()}};

/* objectif du jour, série, compte à rebours du concours */
let GOAL=store.get('goal',4);const CONC=Object.assign({n:'',d:''},store.get('conc',{}));
const streak=()=>{const dm=dayMap(),d=dayStart(new Date());let n=0;if((dm[ymd(d)]||0)<25)d.setDate(d.getDate()-1);while((dm[ymd(d)]||0)>=25){n++;d.setDate(d.getDate()-1)}return n};
const jLeft=()=>{if(!CONC.d)return null;const[y,m,dd]=CONC.d.split('-').map(Number);return Math.round((new Date(y,m-1,dd)-dayStart(new Date()))/864e5)};
const jTxt=()=>{const j=jLeft();if(j==null||j<0)return'';return(j===0?t('c_today'):t('jx',{n:j}))+(CONC.n?' · '+esc(CONC.n):'')};
const drawDay=()=>{const m=dayMap()[ymd(new Date())]||0,g=GOAL*60,f=clamp(m/g,0,1),st=streak(),R=19,C2=2*Math.PI*R,j=jTxt();
  const h=`<svg class="ring" viewBox="0 0 48 48"><circle cx="24" cy="24" r="${R}" fill="none" stroke="var(--fill)" stroke-width="6"/>${f>0?`<circle cx="24" cy="24" r="${R}" fill="none" stroke="var(--green)" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(C2*f).toFixed(1)} ${C2.toFixed(1)}" transform="rotate(-90 24 24)"/>`:""}${f>=1?'<path d="M17 24l5 5 9-10" fill="none" stroke="var(--green)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>':''}</svg><div><small>${t('today')}</small><b>${t('goal_of',{a:fmtDur(m),b:fmtDur(g)})}</b><span>${st?`<svg class="i fl" viewBox="0 0 24 24"><path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-3 2-5 5-5 8 0 4 3 7 7 7z"/></svg>${t('streak',{n:st})}`:''}${st&&j?' · ':''}${j}</span></div>`;
  ['dayS','dayM'].forEach(id=>{const e=$(id);if(e._h!==h){e._h=h;e.innerHTML=h}})};
['dayS','dayM'].forEach(id=>$(id).onclick=()=>show('hist'));
$('sGoal').value=GOAL;$('sGoal').onchange=e=>{GOAL=clamp(+e.target.value||GOAL,0.5,16);e.target.value=GOAL;store.set('goal',GOAL);drawDay()};
$('cName').value=CONC.n;$('cDate').value=CONC.d;
$('cName').oninput=e=>{CONC.n=e.target.value.slice(0,30);store.set('conc',CONC);drawDay();drawEx()};
$('cDate').onchange=e=>{CONC.d=e.target.value;store.set('conc',CONC);drawDay();drawEx()};

/* stats par matière */
const drawBySub=(a,b)=>{const list=inRange(a,b),m={};list.forEach(s=>{const k=subOf(s)?s.sub:'_';m[k]=(m[k]||0)+s.d/60});
  const rows=Object.entries(m).sort((x,y)=>y[1]-x[1]),mx=Math.max(1,...rows.map(r=>r[1]));
  $('bySub').hidden=!rows.length;
  $('bySub').innerHTML=`<h4>${t('by_sub')}</h4>`+rows.map(([k,v])=>{const x=SUBJ.list.find(s=>s.id===k);return`<div class="bsr"><span>${esc(x?x.n:t('no_sub'))}</span><div class="bar"><i style="width:${(v/mx*100).toFixed(1)}%;background:${x?x.c:'var(--soft)'}"></i></div><b>${fmtDur(v)}</b></div>`}).join('')};

/* épreuve blanche */
const EX=Object.assign({dur:240,run:false,start:0,end:0,ann:[],ph:0},store.get('exam',{}));
const saveEx=()=>store.set('exam',EX);
const EXPRE=[60,120,180,240,300,360];
const phs=d=>{const r=d>=120?10:5,c=d>=120?15:10;return[r,d-r-c,c]};
const buildExPre=()=>{$('exPre').innerHTML=EXPRE.map(m=>`<button class="gh" data-m="${m}">${fmtDur(m)}</button>`).join('')};
$('exPre').onclick=e=>{const b=e.target.closest('button');if(!b||EX.run)return;EX.dur=+b.dataset.m;saveEx();drawEx()};
const phaseAt=(el,d)=>{const[r,w]=phs(d);return el<r*60?0:el<(r+w)*60?1:2};
const drawEx=()=>{const now=Date.now(),[r,w,c]=phs(EX.dur);let left=EX.dur*60,el=0;
  if(EX.run){left=Math.max(0,(EX.end-now)/1000);el=EX.dur*60-left}
  roll($('exT'),fmt(left));
  $('exPh').textContent=EX.run?ta('ph',phaseAt(el,EX.dur)):t('exam');
  $('exEnd').textContent=EX.run?t('ends',{t:hm(new Date(EX.end))}):ta('ph',0)+' '+fmtDur(r)+' · '+ta('ph',1)+' '+fmtDur(w)+' · '+ta('ph',2)+' '+fmtDur(c);
  $('exBar').innerHTML=`<span style="flex:${r}"></span><span style="flex:${w}"></span><span style="flex:${c}"></span><i style="inset-inline-start:${(el/(EX.dur*60)*100).toFixed(2)}%"></i>`;
  $('exBar').classList.toggle('live',EX.run);
  $('exJ').innerHTML=jTxt();
  $('exCfg').hidden=EX.run;$('exGo').textContent=EX.run?t('ex_end'):t('ex_go');$('exGo').classList.toggle('quit',EX.run);
  document.querySelectorAll('#exPre button').forEach(b=>b.classList.toggle('on',+b.dataset.m===EX.dur))};
const exFinish=early=>{const el=Math.round((Math.min(Date.now(),EX.end)-EX.start)/1000);EX.run=false;saveEx();if(el>=60){addSess({s:EX.start,d:el,ok:true,ex:true});plant();toast(t('ex_done'));if(!early)notify(t('ex_done'))}drawEx()};
$('exGo').onclick=()=>{unlock();if(EX.run){ask(t('ex_confirm')).then(o=>{if(o&&EX.run)exFinish(true)});return}EX.start=Date.now();EX.end=EX.start+EX.dur*60e3;EX.run=true;EX.ann=[];EX.ph=0;saveEx();askPerms();drawEx()};
const exTick=(now,sec)=>{if(!EX.run)return;const left=(EX.end-now)/1000;
  if(left<=0){play();exFinish(false);return}
  const ph=phaseAt(EX.dur*60-left,EX.dur);if(ph!==EX.ph){EX.ph=ph;saveEx();play();toast(ta('ph',ph));notify(ta('ph',ph))}
  for(const m of[30,15,5])if(left<=m*60&&EX.dur>m&&!EX.ann.includes(m)){EX.ann.push(m);saveEx();play();toast(t('ex_left',{n:m}));notify(t('ex_left',{n:m}))}
  if(view==='exam')drawEx()};

/* sauvegarde des minuteurs (fermer ou recharger l'app ne perd plus la session) */
let lastPersist='';
const persist=()=>{const o={p:{mode:P.mode,total:P.total,run:P.run,end:P.end,count:P.count,began:P.began,left:P.run?0:P.left},t:{total:T.total,run:T.run,end:T.end,left:T.run?0:T.left},c:{run:C.run,start:C.start,acc:C.acc,laps:C.laps}},s=JSON.stringify(o);if(s!==lastPersist){lastPersist=s;store.set('run',o)}};
addEventListener('pagehide',persist);
{const o=store.get('run',null);if(o){
  if(o.p&&cfg[o.p.mode]){Object.assign(P,o.p);if(P.run)P.left=(P.end-Date.now())/1000;if(!P.run&&!P.began)P.total=P.left=cfg[P.mode]*60}
  if(o.t&&o.t.total>0){Object.assign(T,o.t);if(T.run)T.left=(T.end-Date.now())/1000;if(!T.run){$('tH').value=Math.floor(T.total/3600);$('tM').value=Math.floor(T.total%3600/60);$('tS').value=T.total%60}}
  if(o.c){Object.assign(C,o.c);drawLaps()}}}

/* menu : téléphone (onglets en bas + « Plus »), raccourcis clavier sur Mac */
const buildMore=()=>{const sec=VIEWS.filter(k=>!PRI.includes(k));
  $('moreList').innerHTML=sec.map(k=>`<button class="mi" data-v="${k}"><svg class="i" viewBox="0 0 24 24">${ICN[k]}</svg><span>${esc(t(k))}</span></button>`).join('')+`<button class="mi" data-v="_set"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg><span>${esc(t('settings'))}</span></button>`+(!$('instBtn').hidden?`<button class="mi" data-v="_inst"><svg class="i" viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg><span>${esc(t('install'))}</span></button>`:'');
  $('moreBtn').querySelector('span').textContent=t('more');
  $('moreBtn').setAttribute('aria-selected',!PRI.includes(view))};
$('moreBtn').onclick=()=>{buildMore();$('moreDlg').showModal()};
$('moreList').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('moreDlg').close();if(b.dataset.v==='_set')openSet(true);else if(b.dataset.v==='_inst')$('instBtn').click();else show(b.dataset.v)};
$('moreDlg').onclick=e=>{if(e.target===$('moreDlg'))$('moreDlg').close()};
document.addEventListener('keydown',e=>{if(!(e.metaKey||e.ctrlKey)||e.altKey||e.shiftKey)return;
  if(/^[1-9]$/.test(e.key)&&NAV[+e.key-1]){e.preventDefault();show(NAV[+e.key-1][0])}
  else if(e.key===','){e.preventDefault();openSet(true)}});

const L4={
fr:{g_rev:'Réviser',cards:'Fiches',cards_s:'Fiches',k_rev:'Réviser',k_all:'Mes fiches',k_due:'à réviser',k_mast:'maîtrisées',k_tot:'au total',k_tap:'Touche pour retourner',k_no:'À revoir',k_yes:'Je savais',k_add:'Ajouter la fiche',k_save:'Enregistrer',k_saved:'Fiche modifiée',k_added:'Fiche ajoutée',k_q:'Question (recto)',k_a:'Réponse (verso)',k_find:'Chercher une fiche',k_none:'Tout est révisé pour aujourd’hui',k_first:'Crée ta première fiche',k_why:'Une question au recto, la réponse au verso. Kōro te la repropose juste avant que tu l’oublies.',k_new:'Nouvelle fiche',k_next:'Prochaine révision : {d}',k_left:'Encore {n} fiche(s)',k_gen:'Général',k_del:'Supprimer',k_delq:'Supprimer cette fiche ?',k_nores:'Aucune fiche ne correspond.',k_sess:'{n} fiches révisées',k_done_t:'Révision terminée : {g}/{n} sues. Un arbre a poussé !',k_done_s:'Révision terminée : {g}/{n} sues.',cancel:'Annuler',v3d:'Vue 3D',v2d:'Vue plan',g3_hint:'Fais glisser pour tourner, pince ou molette pour zoomer',thm:'Thème',thm_d:'Nuit',thm_l:'Jour',thm_a:'Auto',acc:'Mon compte',acc_in:'Se connecter',acc_up:'Créer un compte',acc_out:'Se déconnecter',acc_sync:'Synchroniser maintenant',acc_synced:'Synchronisé : {t}',acc_never:'jamais',acc_now:'à l’instant',acc_min:'il y a {n} min',acc_mail:'Adresse e-mail',acc_pw:'Mot de passe',acc_pw8:'Mot de passe (8 caractères min.)',acc_forgot:'Mot de passe oublié ?',acc_reset:'On t’envoie un lien pour en choisir un nouveau.',acc_send:'Envoyer le lien',acc_rsent:'Lien envoyé à {e}. Ouvre-le sur cet appareil.',acc_check:'Vérifie ta boîte mail',acc_conf:'On a envoyé un lien de confirmation à {e}. Clique dessus, puis connecte-toi.',acc_newpw:'Nouveau mot de passe',acc_skip:'Continuer sans compte',acc_wel:'Bienvenue sur Kōro',acc_why:'Crée ton compte pour retrouver ta progression sur Mac, iPad et iPhone.',acc_off:'La synchronisation n’est pas encore activée.',acc_off2:'Tes données restent sur cet appareil. Les comptes arrivent dès que le serveur Kōro est branché.',acc_err:'Synchronisation en attente (hors ligne ?)',acc_done:'Progression synchronisée',a_bad:'E-mail ou mot de passe incorrect.',a_exists:'Un compte existe déjà avec cet e-mail. Connecte-toi.',a_net:'Pas de connexion. Réessaie quand tu es en ligne.',a_weak:'Mot de passe trop faible : 8 caractères minimum.',a_conf:'Confirme d’abord ton e-mail avec le lien reçu.',a_ok:'Mot de passe mis à jour'},
en:{g_rev:'Revise',cards:'Flashcards',cards_s:'Cards',k_rev:'Review',k_all:'My cards',k_due:'due',k_mast:'mastered',k_tot:'total',k_tap:'Tap to flip',k_no:'Again',k_yes:'I knew it',k_add:'Add card',k_save:'Save',k_saved:'Card updated',k_added:'Card added',k_q:'Question (front)',k_a:'Answer (back)',k_find:'Search cards',k_none:'All caught up for today',k_first:'Create your first card',k_why:'A question on the front, the answer on the back. Kōro brings it back just before you forget it.',k_new:'New card',k_next:'Next review: {d}',k_left:'{n} card(s) left',k_gen:'General',k_del:'Delete',k_delq:'Delete this card?',k_nores:'No matching card.',k_sess:'{n} cards reviewed',k_done_t:'Review done: {g}/{n} known. A tree grew!',k_done_s:'Review done: {g}/{n} known.',cancel:'Cancel',v3d:'3D view',v2d:'Flat view',g3_hint:'Drag to rotate, pinch or scroll to zoom',thm:'Theme',thm_d:'Night',thm_l:'Day',thm_a:'Auto',acc:'My account',acc_in:'Sign in',acc_up:'Create account',acc_out:'Sign out',acc_sync:'Sync now',acc_synced:'Synced: {t}',acc_never:'never',acc_now:'just now',acc_min:'{n} min ago',acc_mail:'Email',acc_pw:'Password',acc_pw8:'Password (8+ characters)',acc_forgot:'Forgot password?',acc_reset:'We’ll send you a link to choose a new one.',acc_send:'Send link',acc_rsent:'Link sent to {e}. Open it on this device.',acc_check:'Check your inbox',acc_conf:'We sent a confirmation link to {e}. Click it, then sign in.',acc_newpw:'New password',acc_skip:'Continue without an account',acc_wel:'Welcome to Kōro',acc_why:'Create your account to find your progress on Mac, iPad and iPhone.',acc_off:'Sync isn’t switched on yet.',acc_off2:'Your data stays on this device. Accounts arrive as soon as the Kōro server is connected.',acc_err:'Sync pending (offline?)',acc_done:'Progress synced',a_bad:'Wrong email or password.',a_exists:'An account already uses this email. Sign in.',a_net:'No connection. Try again when you’re online.',a_weak:'Password too weak: 8 characters minimum.',a_conf:'Confirm your email first with the link you got.',a_ok:'Password updated'},
it:{g_rev:'Ripasso',cards:'Flashcard',cards_s:'Schede',k_rev:'Ripassa',k_all:'Le mie schede',k_due:'da ripassare',k_mast:'padroneggiate',k_tot:'in tutto',k_tap:'Tocca per girare',k_no:'Da rivedere',k_yes:'Lo sapevo',k_add:'Aggiungi scheda',k_save:'Salva',k_saved:'Scheda modificata',k_added:'Scheda aggiunta',k_q:'Domanda (fronte)',k_a:'Risposta (retro)',k_find:'Cerca una scheda',k_none:'Tutto ripassato per oggi',k_first:'Crea la tua prima scheda',k_why:'Una domanda sul fronte, la risposta sul retro. Kōro te la ripropone poco prima che tu la dimentichi.',k_new:'Nuova scheda',k_next:'Prossimo ripasso: {d}',k_left:'Ancora {n} scheda/e',k_gen:'Generale',k_del:'Elimina',k_delq:'Eliminare questa scheda?',k_nores:'Nessuna scheda corrisponde.',k_sess:'{n} schede ripassate',k_done_t:'Ripasso finito: {g}/{n} sapute. È cresciuto un albero!',k_done_s:'Ripasso finito: {g}/{n} sapute.',cancel:'Annulla',v3d:'Vista 3D',v2d:'Vista piana',g3_hint:'Trascina per ruotare, pizzica o scorri per zoomare',thm:'Tema',thm_d:'Notte',thm_l:'Giorno',thm_a:'Auto',acc:'Il mio account',acc_in:'Accedi',acc_up:'Crea un account',acc_out:'Esci',acc_sync:'Sincronizza ora',acc_synced:'Sincronizzato: {t}',acc_never:'mai',acc_now:'adesso',acc_min:'{n} min fa',acc_mail:'Email',acc_pw:'Password',acc_pw8:'Password (min. 8 caratteri)',acc_forgot:'Password dimenticata?',acc_reset:'Ti mandiamo un link per sceglierne una nuova.',acc_send:'Invia il link',acc_rsent:'Link inviato a {e}. Aprilo su questo dispositivo.',acc_check:'Controlla la posta',acc_conf:'Abbiamo inviato un link di conferma a {e}. Cliccalo, poi accedi.',acc_newpw:'Nuova password',acc_skip:'Continua senza account',acc_wel:'Benvenuto su Kōro',acc_why:'Crea il tuo account per ritrovare i progressi su Mac, iPad e iPhone.',acc_off:'La sincronizzazione non è ancora attiva.',acc_off2:'I dati restano su questo dispositivo. Gli account arrivano appena il server Kōro è collegato.',acc_err:'Sincronizzazione in attesa (offline?)',acc_done:'Progressi sincronizzati',a_bad:'Email o password errate.',a_exists:'Esiste già un account con questa email. Accedi.',a_net:'Nessuna connessione. Riprova quando sei online.',a_weak:'Password troppo debole: almeno 8 caratteri.',a_conf:'Conferma prima la tua email con il link ricevuto.',a_ok:'Password aggiornata'},
ar:{g_rev:'مراجعة',cards:'البطاقات',cards_s:'بطاقات',k_rev:'راجِع',k_all:'بطاقاتي',k_due:'للمراجعة',k_mast:'متقنة',k_tot:'المجموع',k_tap:'اضغط لقلب البطاقة',k_no:'أعِد لاحقًا',k_yes:'كنت أعرف',k_add:'أضف البطاقة',k_save:'حفظ',k_saved:'تم تعديل البطاقة',k_added:'تمت إضافة البطاقة',k_q:'السؤال (الوجه)',k_a:'الجواب (الظهر)',k_find:'ابحث عن بطاقة',k_none:'راجعت كل شيء لليوم',k_first:'أنشئ بطاقتك الأولى',k_why:'سؤال على الوجه والجواب على الظهر. يعيدها Kōro قبل أن تنساها.',k_new:'بطاقة جديدة',k_next:'المراجعة التالية: {d}',k_left:'بقيت {n} بطاقة',k_gen:'عام',k_del:'حذف',k_delq:'حذف هذه البطاقة؟',k_nores:'لا توجد بطاقة مطابقة.',k_sess:'تمت مراجعة {n} بطاقة',k_done_t:'انتهت المراجعة: {g}/{n} صحيحة. نمت شجرة!',k_done_s:'انتهت المراجعة: {g}/{n} صحيحة.',cancel:'إلغاء',v3d:'عرض ثلاثي الأبعاد',v2d:'عرض مسطّح',g3_hint:'اسحب للتدوير، واقرص أو مرّر للتكبير',thm:'المظهر',thm_d:'ليل',thm_l:'نهار',thm_a:'تلقائي',acc:'حسابي',acc_in:'تسجيل الدخول',acc_up:'إنشاء حساب',acc_out:'تسجيل الخروج',acc_sync:'زامِن الآن',acc_synced:'آخر مزامنة: {t}',acc_never:'أبدًا',acc_now:'الآن',acc_min:'منذ {n} د',acc_mail:'البريد الإلكتروني',acc_pw:'كلمة المرور',acc_pw8:'كلمة المرور (8 أحرف على الأقل)',acc_forgot:'نسيت كلمة المرور؟',acc_reset:'سنرسل لك رابطًا لاختيار كلمة جديدة.',acc_send:'أرسل الرابط',acc_rsent:'أُرسل الرابط إلى {e}. افتحه على هذا الجهاز.',acc_check:'تحقّق من بريدك',acc_conf:'أرسلنا رابط تأكيد إلى {e}. اضغطه ثم سجّل الدخول.',acc_newpw:'كلمة مرور جديدة',acc_skip:'المتابعة بلا حساب',acc_wel:'مرحبًا بك في Kōro',acc_why:'أنشئ حسابك لتجد تقدّمك على Mac وiPad وiPhone.',acc_off:'المزامنة غير مفعّلة بعد.',acc_off2:'تبقى بياناتك على هذا الجهاز. تتوفر الحسابات بمجرد ربط خادم Kōro.',acc_err:'المزامنة معلّقة (بلا اتصال؟)',acc_done:'تمت مزامنة تقدّمك',a_bad:'البريد أو كلمة المرور غير صحيحة.',a_exists:'يوجد حساب بهذا البريد. سجّل الدخول.',a_net:'لا يوجد اتصال. أعد المحاولة عند الاتصال.',a_weak:'كلمة المرور ضعيفة: 8 أحرف على الأقل.',a_conf:'أكّد بريدك أولًا عبر الرابط المرسل.',a_ok:'تم تحديث كلمة المرور'},
ru:{g_rev:'Повторение',cards:'Карточки',cards_s:'Карточки',k_rev:'Повторять',k_all:'Мои карточки',k_due:'к повторению',k_mast:'выучено',k_tot:'всего',k_tap:'Нажми, чтобы перевернуть',k_no:'Ещё раз',k_yes:'Знал(а)',k_add:'Добавить карточку',k_save:'Сохранить',k_saved:'Карточка изменена',k_added:'Карточка добавлена',k_q:'Вопрос (лицевая)',k_a:'Ответ (оборот)',k_find:'Найти карточку',k_none:'На сегодня всё повторено',k_first:'Создай первую карточку',k_why:'Вопрос на лицевой стороне, ответ на обороте. Kōro напомнит её прямо перед тем, как ты забудешь.',k_new:'Новая карточка',k_next:'Следующее повторение: {d}',k_left:'Осталось карточек: {n}',k_gen:'Общее',k_del:'Удалить',k_delq:'Удалить эту карточку?',k_nores:'Ничего не найдено.',k_sess:'Повторено карточек: {n}',k_done_t:'Повторение окончено: {g}/{n}. Выросло дерево!',k_done_s:'Повторение окончено: {g}/{n}.',cancel:'Отмена',v3d:'3D-вид',v2d:'Плоский вид',g3_hint:'Тяни, чтобы вращать; щипок или колесо — масштаб',thm:'Тема',thm_d:'Ночь',thm_l:'День',thm_a:'Авто',acc:'Мой аккаунт',acc_in:'Войти',acc_up:'Создать аккаунт',acc_out:'Выйти',acc_sync:'Синхронизировать',acc_synced:'Синхронизировано: {t}',acc_never:'никогда',acc_now:'только что',acc_min:'{n} мин назад',acc_mail:'Эл. почта',acc_pw:'Пароль',acc_pw8:'Пароль (от 8 символов)',acc_forgot:'Забыли пароль?',acc_reset:'Мы пришлём ссылку для нового пароля.',acc_send:'Отправить ссылку',acc_rsent:'Ссылка отправлена на {e}. Открой её на этом устройстве.',acc_check:'Проверь почту',acc_conf:'Мы отправили ссылку подтверждения на {e}. Перейди по ней и войди.',acc_newpw:'Новый пароль',acc_skip:'Продолжить без аккаунта',acc_wel:'Добро пожаловать в Kōro',acc_why:'Создай аккаунт, чтобы видеть прогресс на Mac, iPad и iPhone.',acc_off:'Синхронизация ещё не включена.',acc_off2:'Данные остаются на этом устройстве. Аккаунты появятся, как только подключат сервер Kōro.',acc_err:'Синхронизация ожидает (нет сети?)',acc_done:'Прогресс синхронизирован',a_bad:'Неверная почта или пароль.',a_exists:'Аккаунт с этой почтой уже есть. Войди.',a_net:'Нет соединения. Попробуй, когда будешь онлайн.',a_weak:'Слабый пароль: минимум 8 символов.',a_conf:'Сначала подтверди почту по ссылке из письма.',a_ok:'Пароль обновлён'},
zh:{g_rev:'复习',cards:'记忆卡',cards_s:'卡片',k_rev:'复习',k_all:'我的卡片',k_due:'待复习',k_mast:'已掌握',k_tot:'总计',k_tap:'点按翻面',k_no:'再看一次',k_yes:'我记得',k_add:'添加卡片',k_save:'保存',k_saved:'卡片已修改',k_added:'卡片已添加',k_q:'问题（正面）',k_a:'答案（背面）',k_find:'搜索卡片',k_none:'今天的复习都完成了',k_first:'创建你的第一张卡片',k_why:'正面写问题，背面写答案。Kōro 会在你快忘记时再提醒你。',k_new:'新卡片',k_next:'下次复习：{d}',k_left:'还剩 {n} 张',k_gen:'通用',k_del:'删除',k_delq:'删除这张卡片？',k_nores:'没有匹配的卡片。',k_sess:'复习了 {n} 张卡片',k_done_t:'复习完成：{g}/{n} 记得。长出了一棵树！',k_done_s:'复习完成：{g}/{n} 记得。',cancel:'取消',v3d:'3D 视图',v2d:'平面视图',g3_hint:'拖动旋转，双指或滚轮缩放',thm:'主题',thm_d:'夜间',thm_l:'日间',thm_a:'自动',acc:'我的账户',acc_in:'登录',acc_up:'创建账户',acc_out:'退出登录',acc_sync:'立即同步',acc_synced:'已同步：{t}',acc_never:'从未',acc_now:'刚刚',acc_min:'{n} 分钟前',acc_mail:'电子邮箱',acc_pw:'密码',acc_pw8:'密码（至少 8 位）',acc_forgot:'忘记密码？',acc_reset:'我们会发送一个设置新密码的链接。',acc_send:'发送链接',acc_rsent:'链接已发送至 {e}，请在此设备上打开。',acc_check:'请查看邮箱',acc_conf:'我们已向 {e} 发送确认链接。点击后再登录。',acc_newpw:'新密码',acc_skip:'不登录继续使用',acc_wel:'欢迎使用 Kōro',acc_why:'创建账户，在 Mac、iPad 和 iPhone 上同步你的进度。',acc_off:'同步尚未开启。',acc_off2:'你的数据保存在此设备上。Kōro 服务器接入后即可使用账户。',acc_err:'同步等待中（离线？）',acc_done:'进度已同步',a_bad:'邮箱或密码错误。',a_exists:'该邮箱已有账户，请登录。',a_net:'没有网络连接，请联网后重试。',a_weak:'密码太弱：至少 8 位。',a_conf:'请先通过收到的链接确认邮箱。',a_ok:'密码已更新'},
ja:{g_rev:'復習',cards:'単語カード',cards_s:'カード',k_rev:'復習する',k_all:'マイカード',k_due:'復習待ち',k_mast:'習得済み',k_tot:'合計',k_tap:'タップで裏返す',k_no:'もう一度',k_yes:'覚えていた',k_add:'カードを追加',k_save:'保存',k_saved:'カードを更新しました',k_added:'カードを追加しました',k_q:'問題（表）',k_a:'答え（裏）',k_find:'カードを検索',k_none:'今日の復習は完了です',k_first:'最初のカードを作ろう',k_why:'表に問題、裏に答え。忘れかけた頃に Kōro がもう一度出題します。',k_new:'新しいカード',k_next:'次の復習：{d}',k_left:'残り {n} 枚',k_gen:'一般',k_del:'削除',k_delq:'このカードを削除しますか？',k_nores:'一致するカードはありません。',k_sess:'{n} 枚を復習',k_done_t:'復習完了：{g}/{n} 正解。木が育ちました！',k_done_s:'復習完了：{g}/{n} 正解。',cancel:'キャンセル',v3d:'3D 表示',v2d:'平面表示',g3_hint:'ドラッグで回転、ピンチやスクロールでズーム',thm:'テーマ',thm_d:'夜',thm_l:'昼',thm_a:'自動',acc:'アカウント',acc_in:'ログイン',acc_up:'アカウント作成',acc_out:'ログアウト',acc_sync:'今すぐ同期',acc_synced:'同期：{t}',acc_never:'未同期',acc_now:'たった今',acc_min:'{n} 分前',acc_mail:'メールアドレス',acc_pw:'パスワード',acc_pw8:'パスワード（8文字以上）',acc_forgot:'パスワードをお忘れですか？',acc_reset:'新しいパスワードを設定するリンクを送ります。',acc_send:'リンクを送信',acc_rsent:'{e} にリンクを送りました。この端末で開いてください。',acc_check:'メールを確認してください',acc_conf:'{e} に確認リンクを送りました。クリックしてからログインしてください。',acc_newpw:'新しいパスワード',acc_skip:'アカウントなしで続ける',acc_wel:'Kōro へようこそ',acc_why:'アカウントを作ると Mac・iPad・iPhone で進み具合を共有できます。',acc_off:'同期はまだ有効になっていません。',acc_off2:'データはこの端末に保存されます。Kōro サーバーの接続後にアカウントが使えます。',acc_err:'同期待ち（オフライン？）',acc_done:'進み具合を同期しました',a_bad:'メールまたはパスワードが違います。',a_exists:'このメールのアカウントは既にあります。ログインしてください。',a_net:'接続がありません。オンラインで再試行してください。',a_weak:'パスワードが弱すぎます：8文字以上。',a_conf:'届いたリンクで先にメールを確認してください。',a_ok:'パスワードを更新しました'}
};
for(const k in L4)Object.assign(L[k],L4[k]);

