/* ================= concentration (blocage) ================= */
const DP=Object.assign({dur:45,run:false,start:0,end:0},store.get('deep',{}));
const saveD=()=>store.set('deep',DP);
const DPRE=[15,25,45,60,90,120];
const buildDPre=()=>{$('dPre').innerHTML=DPRE.map(m=>`<button class="gh" data-m="${m}">${fmtDur(m)}</button>`).join('')};
const drawD=()=>{const now=Date.now(),fin=spOf({d:DP.dur*60,ok:true});let left=DP.dur*60,f=0;
  if(DP.run){const tot=(DP.end-DP.start)/1000;left=Math.max(0,(DP.end-now)/1000);f=clamp(1-left/tot,0,1)}
  roll($('dT'),fmt(left));
  const seq=['sprout','bush','tree','pine','blossom'],fi=seq.indexOf(fin),sp=DP.run?seq[Math.min(fi,Math.floor(f*(fi+1)))]:fin,sc=DP.run?.55+.45*f:.9;
  const key=sp+'|'+sc.toFixed(2)+'|'+DP.run;
  if($('dTree')._k!==key){$('dTree')._k=key;$('dTree').innerHTML=`<ellipse cx="0" cy="4" rx="52" ry="10" fill="var(--fill)"/><g transform="scale(${(sc*2).toFixed(3)})" opacity="${DP.run?1:.35}">${TREE[sp]}</g>`}
  $('dSub').textContent=DP.run?t(window.__bkFull&&!window.__bkFull()?'bk_runw':'d_run',{t:hm(new Date(DP.end))}):t('d_idle');
  $('dCfg').hidden=DP.run;$('dGo').textContent=DP.run?t('d_giveup'):t('d_start');$('dGo').classList.toggle('quit',DP.run);
  $('dRange').value=DP.dur;document.querySelectorAll('#dPre button').forEach(b=>b.classList.toggle('on',+b.dataset.m===DP.dur));
  $('deep').querySelector('.dstage').classList.toggle('live',DP.run)};
$('dPre').onclick=e=>{const b=e.target.closest('button');if(!b)return;DP.dur=+b.dataset.m;saveD();drawD()};
$('dRange').oninput=e=>{DP.dur=+e.target.value;saveD();drawD()};
const failDeep=()=>{const el=Math.round((Date.now()-DP.start)/1000);DP.run=false;saveD();if(el>=60)addSess({s:DP.start,d:el,ok:false});toast(t('dead'));drawD()};
$('dGo').onclick=()=>{unlock();if(DP.run){ask(t('d_confirm')).then(o=>{if(o&&DP.run)failDeep()});return}DP.start=Date.now();DP.end=DP.start+DP.dur*60e3;DP.run=true;saveD();askPerms();drawD()};
const checkDeep=()=>{if(DP.run&&Date.now()>=DP.end){DP.run=false;saveD();addSess({s:DP.start,d:Math.round((DP.end-DP.start)/1000),ok:true});plant();toast(t('done'));notify(t('done'));drawD()}};

