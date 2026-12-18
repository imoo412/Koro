/* ================= boucle ================= */
let lastSec=-1;
const redrawAll=()=>{drawP();drawC();drawT();drawN();lastSec=-1};
const tick=tm=>{
  const d=new Date(),now=+d,sec=d.getSeconds();
  if(sec!==lastSec){lastSec=sec;
    roll($('now'),hm(d)+':'+pad(sec));$('pDate').textContent=DF.sday.format(d);
    $('pill').classList.toggle('off',ckMode!=='pill'||view==='clock');
    document.querySelectorAll('.ck').forEach(e=>{e.textContent=ckMode==='ring'?t('it_is',{t:hm(d)}):'';e.hidden=ckMode!=='ring'});
    if(sec%3===0)readCol();
    persist();if(sec===0)drawDay();
    deskTick();
  }
  if(view==='clock'){roll($('kT'),hm(d));$('kS').textContent=pad(sec)+' s';$('date').textContent=DF.long.format(d);setShape(SV.clock,sec+1,(sec+1)/60,true);const n=inRange(dayStart(d),new Date(+dayStart(d)+864e5)).length;$('today').textContent=n?t('today_n',{n}):t('today_0')}
  if(P.run){P.left=(P.end-now)/1000;if(P.left<=0){P.left=0;play();flash($('pT'));next(true)}else drawP()}
  if(T.run){T.left=(T.end-now)/1000;if(T.left<=0){T.left=0;T.run=false;drawT();alarm(t('timeup'),t('timer_of',{t:fmt(T.total)}),'timer')}else drawT()}
  if(C.run)drawC();
  if(N.run){if(now>=N.end&&!ringT)alarm(t('up'),t('nap_of',{n:Math.round((now-N.start)/60000)}),'nap');drawN()}
  else if(view==='nap'&&N.mode==='at')drawN();
  if(ringT)roll($('ovT'),hm(d));
  checkDeep();if(view==="deep")drawD();exTick(now,sec);
  const want=DP.run||EX.run||(FX.on&&P.run&&P.mode==="work");if(want!==FX.active)want?startFocus():stopFocus();
  if(mix){const tg=A.vol*(A.link&&!(P.run&&P.mode==='work')?0:1);if(mix._t!==tg){mix._t=tg;mix.gain.setTargetAtTime(tg,ac.currentTime,.8)}}
  if(tm!=null){fxDraw(tm);if(view==='amb')drawViz(tm)}
};
mkDF();applyClk(clk);view=store.get('tab','home');if(!VIEWS.includes(view))view='home';
applyLang();drawCk();paint();show(view);readCol();
const loop=tm=>{tick(tm);requestAnimationFrame(loop)};
setInterval(()=>{if(document.hidden)tick()},1000);
requestAnimationFrame(loop);
document.addEventListener('keydown',e=>{
  if(e.code!=='Space'||e.target.closest('input,button,select'))return;
  const b={pomo:'pGo',chrono:'cGo',timer:'tGo'}[view];if(b){e.preventDefault();$(b).click()}
});
setTimeout(desk,50);
syStart();/*SW*/
}
