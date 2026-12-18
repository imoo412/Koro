/* ================= régler les minutes ================= */
const busy=id=>id==='pomo'?P.run:id==='timer'?T.run:N.run;
const setMin=(id,m)=>{
  if(id==='pomo'){if(P.began)return;cfg[P.mode]=clamp(m,1,180);$(ids[P.mode]).value=cfg[P.mode];store.set('cfg',cfg);setMode(P.mode)}
  else if(id==='timer')setT(clamp(m,1,1439)*60);
  else{N.mode='in';N.mins=clamp(m,1,600);N.last=0;saveN();drawN()}
};
const adjust=(id,d)=>{
  if(busy(id))return;
  if(id==='pomo')setMin(id,cfg[P.mode]+d);
  else if(id==='timer')setT(clamp(T.total+d*60,60,86340));
  else if(N.mode==='at'){const[h,m]=N.at.split(':').map(Number),x=((h*60+m+d)%1440+1440)%1440;N.at=pad(Math.floor(x/60))+':'+pad(x%60);$('nTime').value=N.at;N.last=0;saveN();drawN()}
  else setMin(id,N.mins+d);
};
let rep;const stopRep=()=>{clearTimeout(rep);clearInterval(rep)};
document.querySelectorAll('.adj button').forEach(b=>{
  const id=b.closest('section').id,d=+b.dataset.d;
  b.onpointerdown=e=>{e.preventDefault();adjust(id,d);stopRep();rep=setTimeout(()=>{rep=setInterval(()=>adjust(id,d),85)},420)};
  b.onpointerup=b.onpointerleave=b.onpointercancel=stopRep;
  b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();adjust(id,d)}};
});
['pomo','timer','nap'].forEach(id=>{
  const st=$(id).querySelector('.stage'),svg=st.querySelector('.shape');let drag=false,acc=0;
  svg.onpointerdown=e=>{if(busy(id))return;drag=true;svg.setPointerCapture(e.pointerId);setMin(id,pos2min(svg,e))};
  svg.onpointermove=e=>{if(drag)setMin(id,pos2min(svg,e))};
  svg.onpointerup=svg.onpointercancel=()=>{drag=false};
  st.addEventListener('wheel',e=>{if(busy(id))return;e.preventDefault();acc+=e.deltaY;if(Math.abs(acc)>=40){adjust(id,acc<0?1:-1);acc=0}},{passive:false});
});

