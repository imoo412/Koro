/* ================= pomodoro ================= */
const ids={work:'sWork',short:'sShort',long:'sLong',every:'sEvery'};
const cfg=Object.assign({work:25,short:5,long:15,every:4,auto:false},store.get('cfg',{}));
const P={mode:'work',left:cfg.work*60,total:cfg.work*60,run:false,end:0,count:0,began:false};
for(const k in ids){$(ids[k]).value=cfg[k];$(ids[k]).onchange=e=>{cfg[k]=clamp(+e.target.value||cfg[k],+e.target.min,+e.target.max);e.target.value=cfg[k];store.set('cfg',cfg);if(!P.run&&!P.began&&k!=='every')setMode(P.mode);drawP()}}
$('sAuto').checked=cfg.auto;$('sAuto').onchange=e=>{cfg.auto=e.target.checked;store.set('cfg',cfg)};
const modeLbl=m=>m==='work'?t('focus'):t(m);
const drawP=()=>{
  roll($('pT'),fmt(P.left));
  setShape(SV.pomo,lit(P.left,P.total),frac(P.left,P.total),P.run);$('pomo').querySelector('.stage').classList.toggle('busy',P.run);
  $('pGo').textContent=P.run?t('pause'):(P.left<P.total?t('resume'):t('start'));
  $('pLbl').textContent=modeLbl(P.mode);
  document.querySelectorAll('#modes button').forEach(b=>b.classList.toggle('on',b.dataset.m===P.mode));
  const n=P.count%cfg.every,d=Array.from({length:cfg.every},(_,i)=>`<span class="${i<n?'f':''}"></span>`).join('');
  if($('dots')._d!==d){$('dots').innerHTML=d;$('dots')._d=d}
  document.title=P.run?fmt(P.left)+' · '+modeLbl(P.mode):'Kōro';
};
const addSess=o=>{tagSess(o);S.push(o);drawDay();store.set('sess',S);buildNav();if(view==='garden')drawGarden();if(view==='hist')drawHist();};
const abandon=()=>{if(P.mode==='work'&&P.began){const el=Math.round(P.total-Math.max(0,P.left));if(el>=60){addSess({s:Date.now()-el*1000,d:el,ok:false});toast(t('dead'))}}};
const setMode=m=>{P.mode=m;P.total=P.left=cfg[m]*60;P.run=false;P.began=false;drawP()};
const okQuit=f=>{if(!(P.mode==='work'&&P.began&&P.total-P.left>=60))f();else ask(t('d_confirm')).then(o=>{if(o)f()})};
document.querySelectorAll('#modes button').forEach(b=>b.onclick=()=>{if(b.dataset.m===P.mode&&P.began)return;okQuit(()=>{abandon();setMode(b.dataset.m)})});
const next=natural=>{
  if(P.mode==='work'){if(natural){addSess({s:(P.end||Date.now())-P.total*1000,d:P.total,ok:true});plant();toast(t('done'));notify(t('done'))}P.count++;setMode(P.count%cfg.every===0?'long':'short')}
  else{if(natural)notify(t('back'));setMode('work')}
  $('pInfo').textContent=natural?(P.mode==='work'?t('back'):t('done')):'';
  if(natural&&cfg.auto){P.end=Date.now()+P.left*1000;P.run=true;P.began=true;drawP()}
};
$('pGo').onclick=()=>{unlock();if(P.run){P.left=(P.end-Date.now())/1000;P.run=false}else{P.end=Date.now()+P.left*1000;P.run=true;P.began=true;$('pInfo').textContent='';askPerms()}drawP()};
$('pReset').onclick=()=>okQuit(()=>{abandon();setMode(P.mode)});
$('pSkip').onclick=()=>okQuit(()=>{abandon();P.began=false;next(false)});

