/* ================= sieste ================= */
const N=Object.assign({mode:'in',mins:20,at:'15:00',run:false,start:0,end:0,last:0},store.get('nap',{}));
if(N.run&&N.end<Date.now()-60e3)N.run=false;
if(typeof N.last!=='number')N.last=0;
const saveN=()=>store.set('nap',N);
const naps=[10,20,30,45,60,90];
$('nIn').innerHTML=naps.map(m=>`<button class="gh" data-m="${m}"><b>${m}</b></button>`).join('');
$('nTime').value=N.at;
const napTarget=()=>{if(N.mode==='in')return Date.now()+N.mins*60e3;const[h,m]=N.at.split(':').map(Number),d=new Date();d.setHours(h,m,0,0);if(d<=new Date())d.setDate(d.getDate()+1);return+d};
const drawN=()=>{
  const now=Date.now();
  $('nCfg').hidden=N.run;$('nSlept').hidden=!N.run;$('nap').querySelector('.stage').classList.toggle('busy',N.run);
  $('nGo').textContent=N.run?t('nap_x'):t('nap_go');
  if(N.run){roll($('nT'),fmt((N.end-now)/1000));$('nLbl').textContent=t('wake_in');$('nAt').textContent=t('at',{t:hm(new Date(N.end))});roll($('nC'),fmtUp((now-N.start)/1000));setShape(SV.nap,lit((N.end-now)/1000,(N.end-N.start)/1000),frac((N.end-now)/1000,(N.end-N.start)/1000),true)}
  else{const e=napTarget(),l=(e-now)/1000;roll($('nT'),fmt(l));$('nLbl').textContent=N.last?t('slept',{n:N.last}):t('napl');$('nAt').textContent=t('wake_at',{t:hm(new Date(e))});setShape(SV.nap,lit(l,l),frac(l,l),false)}
  document.querySelectorAll('#nMode button').forEach(b=>b.classList.toggle('on',b.dataset.n===N.mode));
  $('nIn').hidden=N.mode!=='in';$('nAtBox').hidden=N.mode!=='at';
  document.querySelectorAll('#nIn button').forEach(b=>b.classList.toggle('on',+b.dataset.m===N.mins));
};
document.querySelectorAll('#nMode button').forEach(b=>b.onclick=()=>{N.mode=b.dataset.n;saveN();drawN()});
$('nIn').onclick=e=>{const b=e.target.closest('button');if(!b)return;N.mins=+b.dataset.m;saveN();drawN()};
$('nTime').oninput=e=>{if(e.target.value){N.at=e.target.value;saveN();drawN()}};
const napEnd=()=>{N.last=Math.round((Date.now()-N.start)/60000);N.run=false;saveN();drawN()};
$('nGo').onclick=()=>{unlock();if(N.run){N.run=false;N.last=0}else{N.start=Date.now();N.end=napTarget();N.run=true;N.last=0}saveN();drawN()};

