/* ================= v10 · Ambiance : un onglet à part, des lieux, et un mode immersif plein écran =================
   - Ambiance devient un onglet du dock (elle n'est plus cachée dans la Session).
   - L'onglet montre les 14 lieux en vignettes ; les bruits et le mélange restent dessous, dans « Mélanger les sons ».
   - Toucher un lieu ouvre le mode immersif : le paysage 3D du lieu en plein écran (calculé une fois par le moteur
     Three.js de Kōro, puis animé par un lent mouvement de caméra), des effets vivants propres au lieu (pluie,
     gouttes sur la vitre, vapeur, braises, reflets, brume, lucioles, bulles) qui respirent avec le son, et le
     minuteur Pomodoro au centre. Les commandes s'effacent quand on ne bouge plus.
   - Nouveaux lieux (earshot, enregistrements du domaine public, libres d'usage, -24 LUFS) : ruisseau, vent dans
     les arbres, pluie sur la tente, pluie sur un toit de tôle, nuit tropicale, sous l'eau. */
const LSC={
 fr:{am_now:'En écoute',am_stop:'Arrêter',am_adv:'Mélange avancé',t_amb:'Ambiance',lx6:'Ruisseau|Vent dans les arbres|Pluie sur la tente|Pluie sur un toit de tôle|Nuit tropicale|Sous l’eau',am_places:'Lieux',am_mix:'Mélanger les sons',im_go:'Démarrer',im_pause:'Pause',im_reset:'Recommencer',im_skip:'Passer',im_fs:'Plein écran',im_exit:'Quitter',im_prev:'Lieu précédent',im_next:'Lieu suivant',im_vol:'Volume',im_open:'Ouvrir en plein écran'},
 en:{am_now:'Now playing',am_stop:'Stop',am_adv:'Advanced mix',t_amb:'Ambience',lx6:'Brook|Wind in the trees|Rain on the tent|Rain on a tin roof|Tropical night|Underwater',am_places:'Places',am_mix:'Mix sounds',im_go:'Start',im_pause:'Pause',im_reset:'Restart',im_skip:'Skip',im_fs:'Full screen',im_exit:'Leave',im_prev:'Previous place',im_next:'Next place',im_vol:'Volume',im_open:'Open full screen'},
 it:{am_now:'In ascolto',am_stop:'Ferma',am_adv:'Mix avanzato',t_amb:'Atmosfera',lx6:'Ruscello|Vento tra gli alberi|Pioggia sulla tenda|Pioggia su un tetto di lamiera|Notte tropicale|Sott’acqua',am_places:'Luoghi',am_mix:'Mescola i suoni',im_go:'Avvia',im_pause:'Pausa',im_reset:'Ricomincia',im_skip:'Salta',im_fs:'Schermo intero',im_exit:'Esci',im_prev:'Luogo precedente',im_next:'Luogo successivo',im_vol:'Volume',im_open:'Apri a schermo intero'},
 ar:{am_now:'يُعزف الآن',am_stop:'إيقاف',am_adv:'مزج متقدم',t_amb:'الأجواء',lx6:'جدول ماء|ريح بين الأشجار|مطر على الخيمة|مطر على سقف صفيح|ليلة استوائية|تحت الماء',am_places:'أماكن',am_mix:'امزج الأصوات',im_go:'ابدأ',im_pause:'إيقاف مؤقت',im_reset:'من جديد',im_skip:'تخطَّ',im_fs:'ملء الشاشة',im_exit:'خروج',im_prev:'المكان السابق',im_next:'المكان التالي',im_vol:'الصوت',im_open:'افتح بملء الشاشة'},
 ru:{am_now:'Сейчас звучит',am_stop:'Остановить',am_adv:'Расширенное смешивание',t_amb:'Атмосфера',lx6:'Ручей|Ветер в деревьях|Дождь по палатке|Дождь по жестяной крыше|Тропическая ночь|Под водой',am_places:'Места',am_mix:'Смешать звуки',im_go:'Старт',im_pause:'Пауза',im_reset:'Заново',im_skip:'Пропустить',im_fs:'Во весь экран',im_exit:'Выйти',im_prev:'Предыдущее место',im_next:'Следующее место',im_vol:'Громкость',im_open:'Открыть во весь экран'},
 zh:{am_now:'正在播放',am_stop:'停止',am_adv:'高级混音',t_amb:'氛围',lx6:'小溪|林间的风|帐篷上的雨|铁皮屋顶上的雨|热带之夜|水下',am_places:'地点',am_mix:'混合声音',im_go:'开始',im_pause:'暂停',im_reset:'重新开始',im_skip:'跳过',im_fs:'全屏',im_exit:'退出',im_prev:'上一个地点',im_next:'下一个地点',im_vol:'音量',im_open:'全屏打开'},
 ja:{am_now:'再生中',am_stop:'停止',am_adv:'詳細ミックス',t_amb:'環境音',lx6:'小川|木々を渡る風|テントに降る雨|トタン屋根の雨|熱帯の夜|水の中',am_places:'場所',am_mix:'音をミックス',im_go:'開始',im_pause:'一時停止',im_reset:'やり直す',im_skip:'スキップ',im_fs:'全画面',im_exit:'終了',im_prev:'前の場所',im_next:'次の場所',im_vol:'音量',im_open:'全画面で開く'}
};
for(const k in LSC)if(L[k]){const{lx6,...o}=LSC[k];Object.assign(L[k],o);if(L[k].snd&&L[k].snd.split('|').length===28)L[k].snd+='|'+lx6}
[['l_ruis','ruisseau','drop','stream'],['l_vent','vent-arbres','wind','wind'],['l_tente','pluie-tente','rain','rain'],['l_tole','pluie-tole','rain','rain'],['l_trop','nuit-tropicale','moon','night'],['l_eau','sous-l-eau','bub','under']]
  .forEach(([k,f,i,sc])=>{if(TR[k])return;TR[k]={g:5,i,sc,b:lxPlay(f)};TRK.push(k)});
try{buildSounds();drawA()}catch(e){}

/* ---------- Ambiance quitte la Session et devient un onglet du dock ---------- */
[SESS,SESS_OPT].forEach(a=>{const i=a.indexOf('amb');if(i>=0)a.splice(i,1)});
v10groups(G=>{if(!G.some(g=>g[0]==='amb')){const i=G.findIndex(g=>g[0]==='cal');G.splice(i<0?G.length:i,0,['amb',['amb']])}});
n9set();TICN.amb=ICN.amb?'amb':'head';try{buildNav()}catch(e){}

/* chaque lieu : son paysage 3D (moteur Kōro) et ses effets vivants */
const IMP={l_foret:['rain','rain'],l_lac:['dawn','mist'],l_fenetre:['s:cafe','glass'],l_cafe:['s:cafe','steam'],l_cote:['s:sea','sea'],l_orage:['storm','storm'],
  l_feu:['s:fire','fire'],l_nuit:['night','night'],l_ruis:['dusk','mist'],l_vent:['mist','leaves'],l_tente:['mist','rain'],l_tole:['dusk','rain'],l_trop:['night','night'],l_eau:['s:under','under']};
const PLACES=Object.keys(IMP).filter(k=>TR[k]);
/* les autres sons du mélangeur ont aussi leur scène, d'après leur fond */
const SC2IM={rain:['rain','rain'],storm:['rain','storm'],ocean:['s:sea','sea'],stream:['dusk','mist'],wind:['mist','leaves'],forest:['dawn','mist'],night:['night','night'],fire:['s:fire','fire'],
  cafe:['s:cafe','steam'],sky:['s:plane','clouds'],train:['s:train','dust'],fan:['s:room','dust'],under:['s:under','under'],aurora:['s:aurora','aurora'],bowl:['s:temple','dust'],study:['s:study','dust'],
  brown:['s:dunes','dust'],pink:['s:pink','dust'],white:['s:snow','snow'],alpha:['s:cosmos','aurora']};
const imFor=k=>IMP[k]||SC2IM[TR[k]&&TR[k].sc]||['dawn','mist'];
/* paysages de nature : la forêt 3D vivante (arbres et herbes dans le vent) ; les autres : image animée */
const LIVE=new Set(['dawn','dusk','mist','rain','night']);
const ALLS=()=>PLACES.concat(TRK.filter(k=>!IMP[k]));
const pName=k=>ta('snd',TRK.indexOf(k));
const IMG={full:{},th:Object.assign({},store.get('ambth',{})),busy:{}};
const k3=(mode,w,h)=>window.__k3d?window.__k3d().then(K=>mode.startsWith('s:')?K.renderScene({width:w,height:h,scene:mode.slice(2)}):K.renderStill({width:w,height:h,mode})):Promise.reject(new Error('no3d'));
/* vignettes : calculées une à une, petites, gardées sur l'appareil */
const amKeys=c=>c==='lx'?PLACES:TRK.filter(k=>!IMP[k]&&TR[k].g===+c.slice(1));
const thumbQueue=()=>{const todo=[...new Set(amKeys(AMC.cat).map(k=>imFor(k)[0]))].filter(m=>IMG.th[m]===undefined);if(!todo.length||IMG.thBusy)return;IMG.thBusy=true;
  const m=todo[0];k3(m,360,240).then(u=>{IMG.th[m]=u;try{store.set('ambth',IMG.th)}catch(e){}document.querySelectorAll(`.amc[data-m="${m}"] .amth`).forEach(x=>x.style.backgroundImage=`url(${u})`)})
   .catch(()=>{IMG.th[m]='';}).finally(()=>{IMG.thBusy=false;if(view==='amb')setTimeout(thumbQueue,200)})};
const fullFor=m=>{if(IMG.full[m])return Promise.resolve(IMG.full[m]);if(typeof STILLS!=='undefined'&&STILLS[m])return Promise.resolve(STILLS[m]);
  if(IMG.busy[m])return IMG.busy[m];const r=Math.min(devicePixelRatio||1,2);
  return IMG.busy[m]=k3(m,Math.round(Math.min(2560,innerWidth*r)),Math.round(Math.min(1600,innerHeight*r))).then(u=>{IMG.full[m]=u;return u}).finally(()=>{delete IMG.busy[m]})};

/* ---------- l'onglet : galerie de lieux, puis le mélangeur ---------- */
{const amb=$('amb'),g=document.createElement('div');g.id='amGal';g.className='amgal';amb.prepend(g);
 const d=document.createElement('details');d.id='amAdv';d.className='amadv';d.innerHTML='<summary id="amAdvS"></summary><div class="amadvb"></div>';amb.append(d);
 const b=d.querySelector('.amadvb');[amb.querySelector('.amb-top'),$('aPre'),$('aGroups'),amb.querySelector('.note')].forEach(x=>x&&b.append(x))}
const AMC={cat:store.get('amcat','lx')};
const drawGal=()=>{const cats=[['lx',t('am_places')],...[0,1,2,3,4].filter(g=>TRK.some(k=>!IMP[k]&&TR[k].g===g)).map(g=>['g'+g,ta('grp',g)])];
  if(!cats.some(c=>c[0]===AMC.cat))AMC.cat='lx';const keys=amKeys(AMC.cat),now=A.order.slice();
  $('amGal').innerHTML=`<h2 class="amh">${esc(t('t_amb'))}</h2>
   ${now.length?`<div class="amnow" role="group" aria-label="${esc(t('am_now'))}"><i class="ameq" aria-hidden="true"><b></b><b></b><b></b></i><div class="amnowt"><small>${esc(t('am_now'))}</small><b>${esc(now.map(pName).join(' · '))}</b></div>
     <label class="amvol"><span class="sr">${esc(t('im_vol'))}</span><input type="range" id="amVol" min="0" max="1" step="0.01" value="${A.vol}"></label>
     <button type="button" class="go sm" data-am="open">${esc(t('im_fs'))}</button><button type="button" class="gh sm" data-am="stop">${esc(t('am_stop'))}</button></div>`:''}
   <div class="amtabs" role="tablist" aria-label="${esc(t('t_amb'))}">${cats.map(([c,l])=>`<button type="button" role="tab" data-amc="${c}" aria-selected="${c===AMC.cat}">${esc(l)}</button>`).join('')}</div>
   <div class="amgrid${AMC.cat==='lx'?'':' sm'}" role="tabpanel">${keys.map(k=>{const m=imFor(k)[0],sc=SC[TR[k].sc]||['#1b2a22','#0b110d'],u=IMG.th[m];
     return`<button type="button" class="amc${A.live[k]?' on':''}" data-amk="${k}" data-m="${m}" aria-pressed="${!!A.live[k]}"><span class="amth" style="background-image:${u?`url(${u})`:`linear-gradient(160deg,${sc[0]},${sc[1]})`}"></span>
       <span class="amic" aria-hidden="true"><svg class="i" viewBox="0 0 24 24">${IC[TR[k].i]||''}</svg></span><span class="amn">${esc(pName(k))}</span>${A.live[k]?'<i class="ameq" aria-hidden="true"><b></b><b></b><b></b></i>':''}</button>`}).join('')}</div>`;
  $('amAdvS').textContent=t('am_adv')};
$('amGal').addEventListener('click',e=>{const c=e.target.closest('[data-amk]');if(c){immOpen(c.dataset.amk);return}
  const t2=e.target.closest('[data-amc]');if(t2){AMC.cat=t2.dataset.amc;store.set('amcat',AMC.cat);drawGal();setTimeout(thumbQueue,100);const n=$('amGal').querySelector(`[data-amc="${AMC.cat}"]`);n&&n.focus();return}
  const b=e.target.closest('[data-am]');if(!b)return;if(b.dataset.am==='open'){const k=A.order.at(-1);k&&immOpen(k)}else if(b.dataset.am==='stop'){Object.keys(A.live).forEach(stopTr);drawA();drawGal()}});
$('amGal').addEventListener('input',e=>{if(e.target.id==='amVol'){A.vol=+e.target.value;store.set('ambVol2',A.vol);const av=$('aVol');if(av)av.value=A.vol}});
window.__orgShow=(f=>v=>{f&&f(v);if(v==='amb'){drawGal();setTimeout(thumbQueue,400)}})(window.__orgShow);
$('aGroups').addEventListener('click',()=>setTimeout(()=>{if(view==='amb')drawGal()},30));
$('aStop').addEventListener('click',()=>setTimeout(()=>{if(view==='amb')drawGal()},30));

/* ---------- mode immersif ---------- */
{const d=document.createElement('dialog');d.id='imm';d.className='imm';
 d.innerHTML=`<div class="immlive" id="immLive"></div><canvas class="immbgc" id="immBgC" aria-hidden="true"></canvas><canvas id="immFx" aria-hidden="true"></canvas><div class="immvig"></div>
 <div class="immtop"><p class="immpl" id="immPl"></p><div><button type="button" class="immb" data-im="fs" id="immFs"></button><button type="button" class="immb" data-im="x" id="immX"></button></div></div>
 <div class="immmid"><p class="immph" id="immPh"></p><b class="immt" id="immT"></b>
  <div class="immctl"><button type="button" class="immb" data-im="reset" id="immR"></button><button type="button" class="immgo" data-im="go" id="immGo"></button><button type="button" class="immb" data-im="skip" id="immS"></button></div></div>
 <div class="immbot"><button type="button" class="immb" data-im="prev" id="immP"></button><span class="immnm" id="immNm"></span><button type="button" class="immb" data-im="next" id="immN"></button>
  <label class="immvol"><span class="sr" id="immVl"></span><input type="range" id="immV" min="0" max="1" step="0.01"></label></div>`;document.body.append(d)}
const IM={k:'',idle:0,raf:0,fx:null,last:0,lv:0,P:[],seed:3,flash:0,nf:0};
const IMIC={x:'<path d="M6 6l12 12M18 6L6 18"/>',fs:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',fsx:'<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',prev:'<path d="M15 6l-6 6 6 6"/>',next:'<path d="M9 6l6 6-6 6"/>',
  reset:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/>',skip:'<path d="M6 5.5v13l9-6.5z"/><path d="M18 5v14"/>',play:'<path d="M8 5.5v13l11-6.5z"/>',pause:'<rect x="7" y="5.5" width="3.6" height="13" rx="1"/><rect x="13.4" y="5.5" width="3.6" height="13" rx="1"/>'};
const icn=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IMIC[k]}</svg>`;
const fsQ=p=>{try{p&&p.catch&&p.catch(()=>{})}catch(e){}};
const immFsOn=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
const immLabels=()=>{[['immX','x','im_exit'],['immR','reset','im_reset'],['immS','skip','im_skip'],['immP','prev','im_prev'],['immN','next','im_next']].forEach(([id,ic,l])=>{const b=$(id);b.innerHTML=icn(ic);b.title=t(l);b.setAttribute('aria-label',t(l))});
  const fb=$('immFs');fb.innerHTML=icn(immFsOn()?'fsx':'fs');fb.title=t('im_fs');fb.setAttribute('aria-label',t('im_fs'));fb.hidden=!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);
  $('immVl').textContent=t('im_vol');$('immV').setAttribute('aria-label',t('im_vol'));$('imm').setAttribute('aria-label',t('t_amb'))};
const immTick=()=>{if(!$('imm').open)return;$('immT').textContent=hfVal('pomo');$('immPh').textContent=modeLbl(P.mode);
  const g=$('immGo');const run=!!P.run;if(g.dataset.run!==String(run)){g.dataset.run=run;g.innerHTML=icn(run?'pause':'play')+`<span>${esc(t(run?'im_pause':'im_go'))}</span>`}};
const immPlace=k=>{IM.k=k;const [m,fx]=imFor(k);
  if(TR[k].g===5)Object.keys(A.live).filter(x=>TR[x]&&TR[x].g===5&&x!==k).forEach(stopTr);
  if(!A.live[k])startTr(k);else{A.order=A.order.filter(x=>x!==k);A.order.push(k)}drawA();
  $('immPl').innerHTML=`<small>${esc(t('t_amb'))}</small>${esc(pName(k))}`;$('immNm').textContent=pName(k);
  const sc=SC[TR[k].sc]||['#16231B','#0B110D'];IM.grad=[sc[0],sc[1]];IM.img=null;IM.mode=m;
  if(LIVE.has(m)){$('imm').classList.add('live');immForest(m)}
  else{$('imm').classList.remove('live');fullFor(m).then(u=>{if(IM.k!==k)return;const im=new Image();im.onload=()=>{if(IM.k===k){IM.img=im;IM.imgT=performance.now()}};im.src=u}).catch(()=>{})}
  immFx(fx)};
/* la forêt 3D en temps réel : créée une fois à l'ouverture, libérée à la fermeture */
const immForest=m=>{if(IM.forest){IM.forest.setMode(m);return}if(IM.fBusy||!window.__k3d)return;IM.fBusy=true;
  window.__k3d().then(K=>{IM.fBusy=false;const want=imFor(IM.k)[0];if(!$('imm').open||!LIVE.has(want)||IM.forest)return;
    IM.forest=K.createForest($('immLive'),{variant:'hero',mode:want,progress:.3,reduced:MV.rm.matches})}).catch(()=>{IM.fBusy=false})};
const immForestOff=()=>{if(IM.forest){try{IM.forest.destroy()}catch(e){}IM.forest=null}$('immLive').innerHTML=''};
const immOpen=k=>{const d=$('imm');immLabels();if(!d.open)d.showModal();immBgSz();immPlace(k);$('immV').value=A.vol;immWake();immTick();
  try{const el=document.documentElement;fsQ((el.requestFullscreen||el.webkitRequestFullscreen||(()=>{})).call(el))}catch(e){}
  clearInterval(IM.ti);IM.ti=setInterval(immTick,250);cancelAnimationFrame(IM.raf);IM.last=0;IM.raf=requestAnimationFrame(immLoop);setTimeout(()=>$('immGo').focus(),60)};
const immClose=()=>{const d=$('imm');if(d.open)d.close()};
$('imm').addEventListener('close',()=>{immForestOff();clearInterval(IM.ti);cancelAnimationFrame(IM.raf);clearTimeout(IM.it);if(immFsOn())try{fsQ((document.exitFullscreen||document.webkitExitFullscreen).call(document))}catch(e){}if(view==='amb')drawGal()});
/* commandes qui s'effacent : la scène reste seule après 3,5 s sans bouger */
const immWake=()=>{const d=$('imm');d.classList.remove('idle');clearTimeout(IM.it);IM.it=setTimeout(()=>{if(!d.contains(document.activeElement)||document.activeElement===d||document.activeElement.tagName==='BUTTON')d.classList.add('idle')},3500)};
['pointermove','pointerdown','keydown','touchstart'].forEach(ev=>$('imm').addEventListener(ev,immWake,{passive:true}));
const immStep=d=>{const L=ALLS(),i=L.indexOf(IM.k),n=L[(i+d+L.length)%L.length];if(TR[IM.k]&&TR[IM.k].g!==5&&A.live[IM.k])stopTr(IM.k);immPlace(n)};
$('imm').addEventListener('click',e=>{const b=e.target.closest('[data-im]');if(!b)return;const k=b.dataset.im;
  if(k==='x')immClose();if(k==='go')$('pGo').click();if(k==='reset')$('pReset').click();if(k==='skip')$('pSkip').click();if(k==='prev')immStep(-1);if(k==='next')immStep(1);
  if(k==='fs'){try{fsQ(immFsOn()?(document.exitFullscreen||document.webkitExitFullscreen).call(document):(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen).call(document.documentElement))}catch(x){}}
  immTick()});
document.addEventListener('fullscreenchange',()=>{if($('imm').open)immLabels()});
$('imm').addEventListener('keydown',e=>{if(e.target.closest('input'))return;if(e.key===' '){e.preventDefault();$('pGo').click();immTick()}else if(e.key==='ArrowRight')immStep(1);else if(e.key==='ArrowLeft')immStep(-1);else if(e.key.toLowerCase()==='f')$('immFs').click()});
$('immV').addEventListener('input',e=>{A.vol=+e.target.value;store.set('ambVol2',A.vol);const av=$('aVol');if(av)av.value=A.vol});

/* ---------- effets vivants, dessinés par-dessus le paysage ---------- */
const IMFX={c:$('immFx'),g:null,w:0,h:0,kind:''};IMFX.g=IMFX.c.getContext('2d');
const fxR=()=>{IM.seed=(IM.seed*16807)%2147483647;return(IM.seed-1)/2147483646};
const fxSz=()=>{const r=Math.min(devicePixelRatio||1,2);IMFX.w=innerWidth;IMFX.h=innerHeight;IMFX.c.width=IMFX.w*r;IMFX.c.height=IMFX.h*r;IMFX.g.setTransform(r,0,0,r,0,0)};
addEventListener('resize',()=>{if($('imm').open){fxSz();immFx(IMFX.kind)}});
const immFx=k=>{fxSz();IMFX.kind=k;IM.seed=11;const n={rain:340,storm:420,glass:70,steam:60,sea:130,fire:90,night:220,mist:70,leaves:40,under:110,dust:80,snow:260,aurora:160}[k]||0,P=[];
  for(let i=0;i<n;i++)P.push({x:fxR(),y:fxR(),z:.15+fxR()*.85,a:fxR()*6.283,v:fxR(),s:fxR(),l:0});IM.P=P;IM.fog=[0,1,2,3].map(i=>({x:fxR(),y:(k==='clouds'?.25:.5)+i*.12,w:.7+fxR()*.6,v:((fxR()-.5)*.012+.008)*(k==='clouds'?4:1)}))};
const fxGlow=(x,y,r,col,a)=>{const g=IMFX.g,rg=g.createRadialGradient(x,y,0,x,y,r);rg.addColorStop(0,col.replace('A',a));rg.addColorStop(1,col.replace('A',0));g.fillStyle=rg;g.fillRect(x-r,y-r,r*2,r*2)};
const BGC={c:$('immBgC'),g:null};BGC.g=BGC.c.getContext('2d');
const immBgSz=()=>{const r=Math.min(devicePixelRatio||1,2);BGC.c.width=innerWidth*r;BGC.c.height=innerHeight*r;BGC.g.setTransform(r,0,0,r,0,0)};
const immBg=(t,fx)=>{const g=BGC.g,W=innerWidth,H=innerHeight,im=IM.img;
  if(!im||!IM.imgT||performance.now()-IM.imgT<1200){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,(IM.grad||[])[0]||'#16231B');gr.addColorStop(1,(IM.grad||[])[1]||'#0B110D');g.fillStyle=gr;g.fillRect(0,0,W,H);if(!im)return}
  g.globalAlpha=Math.min(1,(performance.now()-IM.imgT)/1200);
  const rm=MV.rm.matches,T=rm?0:t,s0=Math.max(W/im.width,H/im.height),s=s0*(1.09+.05*Math.sin(T*6.283/44)),dw=im.width*s,dh=im.height*s;
  const ox=(W-dw)/2+Math.sin(T*6.283/61)*W*.028,oy=(H-dh)/2+Math.cos(T*6.283/53)*H*.022;
  g.drawImage(im,ox,oy,dw,dh);
  if(!rm&&(fx==='sea'||fx==='under'||fx==='fire'||fx==='aurora'||fx==='glass')){const st=3,sh=st/s;const R={sea:[.5,1],under:[0,1],fire:[.28,.74],aurora:[0,.62],glass:[0,.62]}[fx];
    for(let y=Math.floor(H*R[0]);y<H*R[1];y+=st){const sy=(y-oy)/s;if(sy<0||sy+sh>im.height)continue;let dx=0;
      if(fx==='sea'){const d=(y-H*.5)/(H*.5);dx=Math.sin(y*.06*(1.25-d*.6)-t*1.3)*(1.2+d*8)+Math.sin(y*.012+t*.55)*d*7}
      else if(fx==='under'){dx=Math.sin(y*.017+t*.85)*5+Math.sin(y*.05-t*1.5)*2}
      else if(fx==='fire'){const c=Math.max(0,1-Math.abs((y/H-.52)/.22));dx=Math.sin(y*.16+t*7)*2.4*c}
      else if(fx==='glass'){dx=Math.sin(y*.03+t*.7)*1.6}
      else dx=Math.sin(y*.018+t*.5)*5;
      if(Math.abs(dx)>.15)g.drawImage(im,0,sy,im.width,sh,ox+dx,y,dw,st)}}
  g.globalAlpha=1};
addEventListener('resize',()=>{if($('imm').open)immBgSz()});
const immLoop=now=>{IM.raf=0;if(!$('imm').open)return;const g=IMFX.g,W=IMFX.w,H=IMFX.h,t=now/1000,dt=Math.min(.05,(now-(IM.last||now))/1000);IM.last=now;
  let lv=0;if(an&&A.order.length){const d=new Uint8Array(an.frequencyBinCount);an.getByteFrequencyData(d);let s=0;for(let i=0;i<d.length;i++)s+=d[i];lv=s/d.length/255}
  IM.lv+=(lv-IM.lv)*Math.min(1,dt*.5);const L=Math.min(1,IM.lv*3),k=IMFX.kind,rm=MV.rm.matches;g.clearRect(0,0,W,H);
  if($('imm').classList.contains('live')){if(IM.forest&&!rm)IM.forest.setProgress(.26+.2*Math.sin(t*6.283/90))}else immBg(t,k);
  if(k==='rain'||k==='storm'){if(k==='storm'){if(t>IM.nf){IM.flash=1;IM.nf=t+10+fxR()*14}IM.flash*=Math.pow(.015,dt);if(IM.flash>.02){g.fillStyle=`rgba(225,232,255,${IM.flash*.28})`;g.fillRect(0,0,W,H)}}
    g.strokeStyle='rgba(222,231,242,1)';g.lineCap='round';IM.P.forEach(p=>{p.y+=dt*(.55+p.v*.35)*(1+p.z)*(k==='storm'?1.25:1)*(.85+L*.4);if(p.y>1.05){p.y=-.05;p.x=fxR()}
      const x=p.x*W+(p.y*H)*.05,y=p.y*H,len=(10+p.z*26);g.globalAlpha=.08+p.z*.32;g.lineWidth=.6+p.z*1.1;g.beginPath();g.moveTo(x,y);g.lineTo(x-len*.05,y-len);g.stroke()});g.globalAlpha=1}
  else if(k==='glass'){/* gouttes posées sur la vitre ; de temps en temps l'une grossit et glisse en laissant une trace */
    IM.P.forEach(p=>{if(p.l>0){p.y+=dt*(.05+p.v*.08);p.x+=Math.sin(t*3+p.a)*.0003;p.l-=dt;if(p.y>1.05||p.l<=0){p.l=0;p.y=fxR()*.9;p.x=fxR()}}else if(fxR()<dt*.02)p.l=4+fxR()*6;
      const x=p.x*W,y=p.y*H,r=1.5+p.s*4.5+(p.l>0?2:0);
      if(p.l>0){g.strokeStyle='rgba(220,232,245,.16)';g.lineWidth=r*.7;g.beginPath();g.moveTo(x,y-r);g.lineTo(x,Math.max(0,y-60-p.v*80));g.stroke()}
      const rg=g.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);rg.addColorStop(0,'rgba(255,255,255,.55)');rg.addColorStop(.5,'rgba(200,215,235,.18)');rg.addColorStop(1,'rgba(20,30,45,.25)');g.fillStyle=rg;g.beginPath();g.arc(x,y,r,0,6.283);g.fill()})}
  else if(k==='steam'){const cx=W*.66,cy=H*.69;IM.P.forEach(p=>{p.l+=dt*(.08+p.v*.06);if(p.l>1){p.l=0;p.a=fxR()*6.283}const y=cy-p.l*H*.32,x=cx+Math.sin(p.l*5+p.a+t*.6)*W*.02*p.l*1.8;
      fxGlow(x,y,10+p.l*38,'rgba(255,248,240,A)',(1-p.l)*.06)})}
  else if(k==='sea'){fxGlow(W*.5,H*.47,H*(.36+L*.05),'rgba(255,240,210,A)',.10+.04*Math.sin(t*.3));
    IM.P.forEach(p=>{const yy=.52+p.y*.48,spread=(yy-.5)*1.1,x=W*(.5+(p.x-.5)*spread),y=H*yy,tw=Math.max(0,Math.sin(t*(1.2+p.v*2)+p.a));g.fillStyle=`rgba(255,246,225,${tw*tw*(.5+L*.3)*(1-p.y*.5)})`;g.fillRect(x,y,1.4+p.s*2.4*(yy-.4),1)})}
  else if(k==='fire'){const fl=.22+.07*Math.sin(t*7.3)+.05*Math.sin(t*13.1+1)+L*.12;fxGlow(W*.5,H*.66,H*.55,'rgba(255,140,60,A)',fl);
    IM.P.forEach(p=>{p.l+=dt*(.12+p.v*.12);if(p.l>1){p.l=0;p.x=fxR()}const x=W*(.44+p.x*.12)+Math.sin(p.l*6+p.a)*14,y=H*(.66-p.l*.5),life=1-p.l;g.globalAlpha=life*(.5+.5*Math.sin(t*12+p.a*9));
      g.fillStyle=p.v>.6?'#FFD08A':'#FF8A3D';g.beginPath();g.arc(x,y,.8+p.s*1.6,0,6.283);g.fill()});g.globalAlpha=1}
  else if(k==='night'){IM.P.forEach((p,i)=>{if(i<160){const tw=.35+.65*Math.max(0,Math.sin(t*(.4+p.v)+p.a));g.globalAlpha=tw*(.25+p.s*.6);g.fillStyle='#F4F6EE';g.beginPath();g.arc(p.x*W,p.y*H*.42,.5+p.s*1.1,0,6.283);g.fill()}
      else{p.x+=Math.sin(t*.25+p.a)*dt*.01;p.y+=Math.cos(t*.2+p.a)*dt*.006;const a=Math.max(0,Math.sin(t*(.5+p.v*.6)+p.a));fxGlow(p.x*W,H*(.6+p.y*.38),9+p.s*6,'rgba(220,245,140,A)',.55*a)}});g.globalAlpha=1}
  else if(k==='dust'){IM.P.forEach(p=>{p.x+=Math.sin(t*.12+p.a)*dt*.006;p.y-=dt*.006*(.2+p.v);if(p.y<-.02)p.y=1.02;const a=.25+.35*Math.sin(t*.7+p.a);fxGlow(p.x*W,p.y*H,1.5+p.z*4,'rgba(255,240,215,A)',.55*a)})}
  else if(k==='snow'){IM.P.forEach(p=>{p.y+=dt*(.02+p.z*.05);p.x+=Math.sin(t*.6+p.a)*dt*.01;if(p.y>1.02){p.y=-.02;p.x=fxR()}g.globalAlpha=.35+p.z*.55;g.fillStyle='#FFFFFF';g.beginPath();g.arc(p.x*W,p.y*H,.8+p.z*2.6,0,6.283);g.fill()});g.globalAlpha=1}
  else if(k==='aurora'){IM.P.forEach(p=>{const tw=.35+.65*Math.max(0,Math.sin(t*(.4+p.v)+p.a));g.globalAlpha=tw*(.2+p.s*.6);g.fillStyle='#F4F6EE';g.beginPath();g.arc(p.x*W,p.y*H*.5,.5+p.s,0,6.283);g.fill()});g.globalAlpha=1}
  else if(k==='mist'||k==='leaves'||k==='clouds'){IM.fog.forEach(f=>{f.x+=f.v*dt;if(f.x>1.4)f.x=-.6;const x=f.x*W,y=f.y*H,w=f.w*W;g.save();g.translate(x,y);g.scale(1,.2);fxGlow(0,0,w*.5,'rgba(238,242,238,A)',(k==='clouds'?.22:.14)+L*.06);g.restore()});
    if(k==='mist')IM.P.forEach(p=>{p.x+=Math.sin(t*.15+p.a)*dt*.004;p.y-=dt*.004*(.3+p.v);if(p.y<0)p.y=1;const a=.3+.4*Math.sin(t*.8+p.a);fxGlow(p.x*W,p.y*H,2+p.s*3,'rgba(255,245,215,A)',.5*a)});
    else IM.P.forEach(p=>{p.y+=dt*(.03+p.v*.04);p.x+=dt*(.02+.03*Math.sin(t*.4+p.a));p.a+=dt*(1+p.v);if(p.y>1.05||p.x>1.05){p.y=-.05;p.x=fxR()*.8}
      g.save();g.translate(p.x*W,p.y*H);g.rotate(p.a);g.scale(1,.35+.65*Math.abs(Math.cos(p.a)));g.globalAlpha=.55+p.z*.4;g.fillStyle=p.v>.5?'#5E7F4A':'#8C9B5A';g.beginPath();g.ellipse(0,0,3+p.z*6,1.6+p.z*3,0,0,6.283);g.fill();g.restore()});g.globalAlpha=1}
  else if(k==='under'){for(let i=0;i<6;i++){const x=W*(.1+i*.17)+Math.sin(t*.25+i*1.7)*W*.03,a=.05+.04*Math.sin(t*.4+i);const gr=g.createLinearGradient(x,0,x-W*.08,H);gr.addColorStop(0,`rgba(200,235,255,${a})`);gr.addColorStop(1,'rgba(200,235,255,0)');
      g.fillStyle=gr;g.beginPath();g.moveTo(x-W*.02,0);g.lineTo(x+W*.02,0);g.lineTo(x-W*.05,H);g.lineTo(x-W*.12,H);g.fill()}
    g.strokeStyle='rgba(225,242,255,.7)';g.lineWidth=1.1;IM.P.forEach(p=>{p.y-=dt*(.03+p.v*.05);p.x+=Math.sin(t*1.5+p.a)*dt*.004;if(p.y<-.03){p.y=1.03;p.x=fxR()}g.globalAlpha=.25+p.z*.5;g.beginPath();g.arc(p.x*W,p.y*H,1+p.z*3.2*p.s,0,6.283);g.stroke()});g.globalAlpha=1}
  if(!rm)IM.raf=requestAnimationFrame(immLoop)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&$('imm').open&&!IM.raf)IM.raf=requestAnimationFrame(immLoop)});
new MutationObserver(()=>{if(view==='amb')drawGal();if($('imm').open){immLabels();immPlace(IM.k)}try{buildSounds();drawA()}catch(e){}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

$('aPre').addEventListener('click',()=>setTimeout(()=>{if(view==='amb')drawGal()},40));
