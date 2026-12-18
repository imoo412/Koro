/* ================= alarmes ================= */
let ac,snd=store.get('snd','carillon');
const unlock=()=>{try{ac=ac||new AudioContext();ac.resume()}catch(e){}};
const tone=(f,tt,d,type,v,dest)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.value=f;o.connect(g);g.connect(dest||ac.destination);g.gain.setValueAtTime(.0001,tt);g.gain.exponentialRampToValueAtTime(v||.25,tt+.02);g.gain.exponentialRampToValueAtTime(.0001,tt+d);o.start(tt);o.stop(tt+d+.05)};
const SNDK=['carillon','bip','douce','cloche'];
const sounds={carillon:tt=>[523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(f,tt+i*.18,1.3)),bip:tt=>[0,.16,.32,.48].forEach(x=>tone(988,tt+x,.1,'square',.1)),douce:tt=>[392,493.88,587.33].forEach((f,i)=>tone(f,tt+i*.45,1.8,'sine',.18)),cloche:tt=>{tone(660,tt,2.4,'sine',.28);tone(1320,tt,1.2,'sine',.08);tone(1980,tt,.6,'sine',.04)}};
const play=()=>{try{ac=ac||new AudioContext();sounds[snd](ac.currentTime+.03)}catch(e){}};
const plant=()=>{try{unlock();const tt=ac.currentTime+.03;[659.25,783.99,987.77,1318.5].forEach((f,i)=>tone(f,tt+i*.09,.9,'sine',.12))}catch(e){}};
const flash=el=>{el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')};
const buildAlarm=()=>document.querySelectorAll('.sndc').forEach(c=>{c.innerHTML=SNDK.map((k,i)=>`<button class="gh${k===snd?' on':''}" data-s="${k}">${ta('al',i)}</button>`).join('')});
document.querySelectorAll('.sndc').forEach(c=>c.onclick=e=>{const b=e.target.closest('button');if(!b)return;unlock();snd=b.dataset.s;store.set('snd',snd);play();document.querySelectorAll('[data-s]').forEach(x=>x.classList.toggle('on',x.dataset.s===snd))});
let ringT=null,ovSrc='';
const alarm=(title,sub,src)=>{ovSrc=src;$('ovH').textContent=title;$('ovP').textContent=sub;$('ovSnooze').hidden=src!=='nap';$('ov').classList.add('show');play();clearInterval(ringT);ringT=setInterval(play,2800);notify(title+' · '+sub);$('ovStop').focus()};
const hush=()=>{clearInterval(ringT);ringT=null;$('ov').classList.remove('show')};
$('ovStop').onclick=()=>{hush();if(ovSrc==='nap')napEnd()};
$('ovSnooze').onclick=()=>{hush();N.end=Date.now()+5*60e3;saveN()};
let toastT;const toast=m=>{const e=$('toast');e.textContent=m;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('show'),3200)};

