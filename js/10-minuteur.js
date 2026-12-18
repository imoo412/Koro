/* ================= minuteur ================= */
const T={total:300,left:300,run:false,end:0};
const presets=[60,180,300,600,900,1800,3600];
const buildTPre=()=>{$('tPre').innerHTML=presets.map(s=>`<button class="gh" data-p="${s}">${s<3600?s/60+' '+t('min'):'1 '+t('h')}</button>`).join('');document.querySelectorAll('#tPre button').forEach(b=>b.classList.toggle('on',+b.dataset.p===T.total))};
const readT=()=>{const s=(+$('tH').value||0)*3600+(+$('tM').value||0)*60+(+$('tS').value||0);T.total=T.left=Math.max(1,s);T.run=false;drawT()};
const setT=s=>{$('tH').value=Math.floor(s/3600);$('tM').value=Math.floor(s%3600/60);$('tS').value=s%60;readT()};
const drawT=()=>{
  roll($('tT'),fmt(T.left));setShape(SV.timer,lit(T.left,T.total),frac(T.left,T.total),T.run);$('timer').querySelector('.stage').classList.toggle('busy',T.run);
  $('tGo').textContent=T.run?t('pause'):(T.left<T.total&&T.left>0?t('resume'):t('start'));
  $('tEnd').innerHTML=T.run?esc(t('ends',{t:hm(new Date(T.end))})):'&nbsp;';
  document.querySelectorAll('#tPre button').forEach(b=>b.classList.toggle('on',+b.dataset.p===T.total));
};
['tH','tM','tS'].forEach(id=>$(id).oninput=readT);
$('tPre').onclick=e=>{const b=e.target.closest('button');if(b)setT(+b.dataset.p)};
$('tGo').onclick=()=>{unlock();if(T.left<=0)readT();if(T.run){T.left=(T.end-Date.now())/1000;T.run=false}else{T.end=Date.now()+T.left*1000;T.run=true}drawT()};
$('tReset').onclick=readT;

