/* ================= ambiance sonore ================= */
const IC={rain:'<path d="M7 15a4 4 0 1 1 1-7.9A5 5 0 0 1 17.6 9 3.5 3.5 0 0 1 17 16H7"/><path d="M8 19l-1 2M12 19l-1 2M16 19l-1 2"/>',storm:'<path d="M7 15a4 4 0 1 1 1-7.9A5 5 0 0 1 17.6 9 3.5 3.5 0 0 1 17 16"/><path d="M13 13l-3 4h4l-3 4"/>',waves:'<path d="M2 9c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0M2 15c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0"/>',drop:'<path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z"/><path d="M9 15a3 3 0 0 0 3 3"/>',wind:'<path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7"/>',bird:'<path d="M16 7h.01M3 20c6 0 11-3 13-9l1-3 4-1-3-2c-2-1-5 0-6 3l-3 6c-1 2-3 4-6 6z"/>',moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',fire:'<path d="M12 21c-4 0-6-2.5-6-6 0-4 4-6 4-10 3 2 4 4 4 6 1-1 1.5-2 1.5-3 2 2 2.5 4.5 2.5 7 0 3.5-2 6-6 6z"/>',cup:'<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3c0 2 2 2 2 4M12 3c0 2 2 2 2 4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',fan:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="1"/><path d="M12 11c0-3 1-5 3-5s.5 3.5-3 5zM13 12c3 0 5 1 5 3s-3.5.5-5-3zM12 13c0 3-1 5-3 5s-.5-3.5 3-5zM11 12c-3 0-5-1-5-3s3.5-.5 5 3z"/>',plane:'<path d="M21 15.5v-2L13 9V4a1.5 1.5 0 0 0-3 0v5l-8 4.5v2l8-2.5v5l-2 1.5V21l3.5-1 3.5 1v-1.5L13 18v-5z"/>',train:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 10h14M8 21l2-4M16 21l-2-4M9 14h.01M15 14h.01"/>',bub:'<circle cx="8" cy="16" r="3"/><circle cx="15" cy="10" r="2"/><circle cx="11" cy="5" r="1.2"/><circle cx="17" cy="17" r="1.5"/>',note:'<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',bowl:'<path d="M3 11h18a9 9 0 0 1-18 0zM8 21h8M12 3v4M7.5 4.5l1.5 3M16.5 4.5l-1.5 3"/>',phones:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>',brown:'<path d="M2 12h3l2-4 3 9 3-11 3 8 2-2h4"/>',pink:'<path d="M2 12h2l1.5-3 2 6 2-8 2 9 2-7 2 5 1.5-2H22"/>',white:'<path d="M2 12l1-4 1 8 1-10 1 9 1-7 1 8 1-9 1 10 1-8 1 7 1-9 1 8 1-6 1 7 1-8 1 6 1-4"/>'};
let mix=null,an=null;const bufs={};
const ensure=()=>{unlock();if(!mix){mix=ac.createGain();mix.gain.value=0;mix._t=-1;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=6500;const cp=ac.createDynamicsCompressor();cp.threshold.value=-22;cp.ratio.value=3;cp.attack.value=.05;cp.release.value=.4;an=ac.createAnalyser();an.fftSize=256;an.smoothingTimeConstant=.85;mix.connect(lp);lp.connect(cp);cp.connect(an);an.connect(ac.destination)}};
const noise=ty=>{
  if(bufs[ty])return bufs[ty];
  const n=ac.sampleRate*8,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);
  let l=0,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
  for(let i=0;i<n;i++){const w=Math.random()*2-1;
    if(ty==='white')d[i]=w*.5;
    else if(ty==='brown'){l=(l+.02*w)/1.02;d[i]=l*3.5}
    else{b0=.99886*b0+w*.0555179;b1=.99332*b1+w*.0750759;b2=.969*b2+w*.153852;b3=.8665*b3+w*.3104856;b4=.55*b4+w*.5329522;b5=-.7616*b5-w*.016898;d[i]=(b0+b1+b2+b3+b4+b5+b6+w*.5362)*.11;b6=w*.115926}}
  const f=2048;for(let i=0;i<f;i++){const k=i/f;d[n-f+i]=d[n-f+i]*(1-k)+d[i]*k}
  return bufs[ty]=b;
};
const src=(ty,k)=>{const s=ac.createBufferSource();s.buffer=noise(ty);s.loop=true;s.loopStart=2048/ac.sampleRate;s.start(0,rnd(.1,6));k.push(s);return s};
const filt=(type,f,q)=>{const x=ac.createBiquadFilter();x.type=type;x.frequency.value=f;if(q)x.Q.value=q;return x};
const gn=v=>{const g=ac.createGain();g.gain.value=v;return g};
const chain=(...n)=>{for(let i=0;i<n.length-1;i++)n[i].connect(n[i+1]);return n[n.length-1]};
const lfo=(rate,depth,param,k)=>{const o=ac.createOscillator(),g=gn(depth);o.frequency.value=rate;o.connect(g);g.connect(param);o.start();k.push(o)};
const every=(ms,fn,k)=>{const id=setInterval(()=>{if(ac.state==='running')fn()},ms);k.push({stop:()=>clearInterval(id)})};
const pan=(o,v)=>{const p=ac.createStereoPanner();p.pan.value=v;p.connect(o);return p};
const chirp=(o,tt,f0,f1,d,v,type)=>{const x=ac.createOscillator(),g=ac.createGain();x.type=type||'sine';x.frequency.setValueAtTime(f0,tt);x.frequency.exponentialRampToValueAtTime(f1,tt+d);g.gain.setValueAtTime(.0001,tt);g.gain.exponentialRampToValueAtTime(v,tt+d*.3);g.gain.exponentialRampToValueAtTime(.0001,tt+d);x.connect(g);g.connect(o);x.start(tt);x.stop(tt+d+.02)};
const burst=(o,tt,dur,type,f,v,q,att)=>{const s=ac.createBufferSource();s.buffer=noise('pink');const fl=filt(type,f,q||1),g=ac.createGain();g.gain.setValueAtTime(.0001,tt);g.gain.exponentialRampToValueAtTime(v,tt+(att||.004));g.gain.exponentialRampToValueAtTime(.0001,tt+dur);chain(s,fl,g,o);s.start(tt,rnd(.1,6));s.stop(tt+dur+.05)};
const ring=(o,tt,f,dec,v)=>{[[1,1],[2.71,.35],[5.15,.12]].forEach(([m,a])=>[0,.7].forEach(dt=>{const x=ac.createOscillator(),g=ac.createGain();x.frequency.value=f*m+dt;g.gain.setValueAtTime(.0001,tt);g.gain.exponentialRampToValueAtTime(v*a,tt+.03);g.gain.exponentialRampToValueAtTime(.0001,tt+dec/m**.5);x.connect(g);g.connect(o);x.start(tt);x.stop(tt+dec+.1)}))};
const padNote=(o,tt,f,dur,v)=>{const g=ac.createGain(),lp=filt('lowpass',900);g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(v,tt+3.5);g.gain.setValueAtTime(v,tt+dur-4.5);g.gain.linearRampToValueAtTime(0,tt+dur);chain(g,lp,o);[-5,5].forEach(c=>{const x=ac.createOscillator();x.type='triangle';x.frequency.value=f;x.detune.value=c;x.connect(g);x.start(tt);x.stop(tt+dur+.1)})};
const CHORDS=[[130.81,196,246.94,329.63],[110,164.81,196,261.63],[87.31,174.61,220,329.63],[98,146.83,246.94,293.66]];
const TR={
  pluie:{g:0,i:'rain',sc:'rain',b:(o,k)=>{chain(src('pink',k),filt('bandpass',1100,.45),gn(.5),o);chain(src('white',k),filt('highpass',2500),filt('lowpass',5000),gn(.025),o);every(40,()=>{if(Math.random()<.5){const f=rnd(1800,4200);chirp(pan(o,rnd(-.8,.8)),ac.currentTime+rnd(0,.04),f,f*.6,rnd(.012,.03),rnd(.004,.012))}},k)}},
  orage:{g:0,i:'storm',sc:'storm',b:(o,k)=>{chain(src('pink',k),filt('bandpass',900,.5),gn(.35),o);chain(src('brown',k),filt('lowpass',130),gn(.35),o);const th=()=>burst(o,ac.currentTime+.1,rnd(4,6.5),'lowpass',rnd(80,130),rnd(.25,.45),.8,.7);setTimeout(th,3000);every(16000,()=>{if(Math.random()<.7)th()},k)}},
  vagues:{g:0,i:'waves',sc:'ocean',b:(o,k)=>{const g=gn(.2);chain(src('pink',k),filt('lowpass',650),g,o);lfo(.075,.18,g.gain,k);const g2=gn(.12);chain(src('brown',k),filt('lowpass',380),g2,o);lfo(.053,.1,g2.gain,k);const g3=gn(.012);chain(src('pink',k),filt('bandpass',2500,.7),g3,o);lfo(.075,.011,g3.gain,k)}},
  ruisseau:{g:0,i:'drop',sc:'stream',b:(o,k)=>{chain(src('pink',k),filt('bandpass',900,.6),gn(.28),o);every(35,()=>{if(Math.random()<.55){const f=rnd(350,1100);chirp(pan(o,rnd(-.6,.6)),ac.currentTime+rnd(0,.03),f,f*rnd(1.3,1.8),rnd(.03,.07),rnd(.006,.018))}},k)}},
  vent:{g:0,i:'wind',sc:'wind',b:(o,k)=>{const f=filt('bandpass',420,1.2),g=gn(.4);chain(src('pink',k),f,g,o);lfo(.06,180,f.frequency,k);lfo(.11,80,f.frequency,k);lfo(.045,.25,g.gain,k)}},
  oiseaux:{g:0,i:'bird',sc:'forest',b:(o,k)=>{chain(src('pink',k),filt('lowpass',500),gn(.08),o);every(650,()=>{if(Math.random()<.32){const p=pan(o,rnd(-.9,.9)),tt=ac.currentTime+.05,b=rnd(2200,3800),n=Math.floor(rnd(2,6)),up=Math.random()<.5,v=rnd(.008,.02);for(let j=0;j<n;j++){const f=b*rnd(.92,1.08);chirp(p,tt+j*rnd(.08,.15),f,up?f*rnd(1.2,1.5):f*rnd(.65,.8),rnd(.05,.11),v)}}},k)}},
  grillons:{g:0,i:'moon',sc:'night',b:(o,k)=>{chain(src('brown',k),filt('lowpass',220),gn(.14),o);[[4300,-.5,820],[4650,.5,1010],[3900,.1,1330]].forEach(([f,pn,ms])=>{const p=pan(o,pn);every(ms,()=>{if(Math.random()<.85){const tt=ac.currentTime+rnd(0,.1);for(let j=0;j<3;j++)chirp(p,tt+j*.055,f,f*1.01,.03,.004)}},k)})}},
  feu:{g:1,i:'fire',sc:'fire',b:(o,k)=>{chain(src('brown',k),filt('lowpass',280),gn(.55),o);every(55,()=>{if(Math.random()<.22)burst(pan(o,rnd(-.4,.4)),ac.currentTime+rnd(0,.05),rnd(.004,.014),'bandpass',rnd(1800,3200),rnd(.02,.09),1.2)},k)}},
  cafe:{g:1,i:'cup',sc:'cafe',b:(o,k)=>{const g=gn(.3);chain(src('pink',k),filt('bandpass',420,1.3),g,o);lfo(.8,.06,g.gain,k);const g2=gn(.06);chain(src('pink',k),filt('bandpass',950,2),g2,o);lfo(1.3,.03,g2.gain,k);chain(src('brown',k),filt('lowpass',150),gn(.18),o);every(2500,()=>{if(Math.random()<.45)ring(pan(o,rnd(-.7,.7)),ac.currentTime+.05,rnd(2300,3200),.5,.006)},k)}},
  tictac:{g:1,i:'clock',sc:'study',b:(o,k)=>{chain(src('brown',k),filt('lowpass',200),gn(.06),o);let a=0;every(1000,()=>{a^=1;burst(o,ac.currentTime+.02,.018,'bandpass',a?2100:1650,.05,5)},k)}},
  ventilo:{g:1,i:'fan',sc:'fan',b:(o,k)=>{chain(src('pink',k),filt('lowpass',700),gn(.45),o);chain(src('brown',k),filt('lowpass',180),gn(.3),o)}},
  avion:{g:2,i:'plane',sc:'sky',b:(o,k)=>{const f=filt('lowpass',340);chain(src('brown',k),f,gn(.85),o);lfo(.04,40,f.frequency,k);chain(src('pink',k),filt('lowpass',550),gn(.14),o)}},
  train:{g:2,i:'train',sc:'train',b:(o,k)=>{const f=filt('lowpass',480);chain(src('brown',k),f,gn(.75),o);lfo(.18,80,f.frequency,k);every(1300,()=>{const tt=ac.currentTime+.05;[0,.15].forEach(x=>burst(o,tt+x,.22,'lowpass',120,.18,.8,.01))},k)}},
  sousleau:{g:2,i:'bub',sc:'under',b:(o,k)=>{const g=gn(.6);chain(src('brown',k),filt('lowpass',170),g,o);lfo(.07,.12,g.gain,k);every(220,()=>{if(Math.random()<.12){const tt=ac.currentTime+.03,n=Math.floor(rnd(1,4)),p=pan(o,rnd(-.6,.6));for(let j=0;j<n;j++){const f=rnd(220,480);chirp(p,tt+j*.09,f,f*2,rnd(.06,.1),.012)}}},k)}},
  nappe:{g:3,i:'note',sc:'aurora',b:(o,k)=>{let c=0;const go=()=>{const tt=ac.currentTime+.05;CHORDS[c++%4].forEach(f=>padNote(o,tt,f,13,.018))};go();every(9000,go,k)}},
  bol:{g:3,i:'bowl',sc:'bowl',b:(o,k)=>{const hit=()=>ring(o,ac.currentTime+.05,[196,220,174.61][Math.floor(rnd(0,3))],9,.045);hit();every(11000,hit,k)}},
  alpha:{g:3,i:'phones',sc:'alpha',b:(o,k)=>{const m=ac.createChannelMerger(2);[180,190].forEach((f,i)=>{const x=ac.createOscillator();x.frequency.value=f;const g=gn(.035);x.connect(g);g.connect(m,0,i);x.start();k.push(x)});m.connect(o)}},
  brun:{g:4,i:'brown',sc:'brown',b:(o,k)=>{chain(src('brown',k),filt('lowpass',420),gn(.55),o)}},
  rose:{g:4,i:'pink',sc:'pink',b:(o,k)=>{chain(src('pink',k),filt('lowpass',2200),gn(.3),o)}},
  blanc:{g:4,i:'white',sc:'white',b:(o,k)=>{chain(src('white',k),filt('lowpass',1800),gn(.07),o)}}
};
const TRK=Object.keys(TR);
const A={lv:Object.assign({},store.get('ambLv2',{})),vol:store.get('ambVol2',.5),link:store.get('ambLink',false),live:{},order:[]};
const pickScene=()=>applyScene(A.order.length?TR[A.order[A.order.length-1]].sc:'');
const startTr=k=>{ensure();const o=gn(0);o.connect(mix);const ks=[];TR[k].b(o,ks);o.gain.setTargetAtTime(A.lv[k]??.5,ac.currentTime,1.2);A.live[k]={o,ks};A.order=A.order.filter(x=>x!==k);A.order.push(k)};
const stopTr=k=>{const Lv=A.live[k];if(!Lv)return;delete A.live[k];A.order=A.order.filter(x=>x!==k);Lv.o.gain.setTargetAtTime(0,ac.currentTime,.5);setTimeout(()=>{Lv.ks.forEach(n=>{try{n.stop()}catch(e){}});Lv.o.disconnect()},2500)};
const buildSounds=()=>{$('aGroups').innerHTML=[5,0,1,2,3,4].filter(g=>TRK.some(k=>TR[k].g===g)).map(g=>`<div class="grp"><h3>${ta('grp',g)}</h3><div class="grid">${TRK.filter(k=>TR[k].g===g).map(k=>`<div class="snd${A.live[k]?' on':''}" data-k="${k}"><button class="tg" aria-pressed="${!!A.live[k]}"><svg class="i" viewBox="0 0 24 24">${IC[TR[k].i]}</svg><span>${ta('snd',TRK.indexOf(k))}</span></button><input type="range" min="0" max="1" step="0.01" value="${A.lv[k]??.5}" aria-label="${esc(ta('snd',TRK.indexOf(k)))}"></div>`).join('')}</div></div>`).join('');
  document.querySelectorAll('.snd').forEach(c=>{const k=c.dataset.k;
    c.querySelector('.tg').onclick=()=>{A.live[k]?stopTr(k):startTr(k);drawA()};
    c.querySelector('input').oninput=e=>{A.lv[k]=+e.target.value;store.set('ambLv2',A.lv);if(A.live[k])A.live[k].o.gain.setTargetAtTime(A.lv[k],ac.currentTime,.15)}})};
const drawA=()=>{document.querySelectorAll('.snd').forEach(c=>{const on=!!A.live[c.dataset.k];c.classList.toggle('on',on);c.querySelector('.tg').setAttribute('aria-pressed',on)});pickScene()};
const PRE=[['pluie','train'],['orage','feu'],['vent','ruisseau','oiseaux'],['vent','vagues'],['nappe','grillons'],['tictac','cafe'],['brun','avion'],['nappe','bol']];
const buildPre=()=>{$('aPre').innerHTML=PRE.map((_,i)=>`<button class="gh" data-p="${i}">${ta('pre',i)}</button>`).join('')};
$('aPre').onclick=e=>{const b=e.target.closest('button');if(!b)return;const want=PRE[+b.dataset.p];Object.keys(A.live).forEach(k=>{if(!want.includes(k))stopTr(k)});want.forEach(k=>{if(!A.live[k])startTr(k);else{A.order=A.order.filter(x=>x!==k);A.order.push(k)}});drawA()};
$('aStop').onclick=()=>{Object.keys(A.live).forEach(stopTr);drawA()};
$('aVol').value=A.vol;$('aVol').oninput=e=>{A.vol=+e.target.value;store.set('ambVol2',A.vol)};
$('aLink').checked=A.link;$('aLink').onchange=e=>{A.link=e.target.checked;store.set('ambLink',A.link)};
const viz=$('viz'),gv=viz.getContext('2d');let VW=0,VH=0;const fdat=new Uint8Array(128);
function vizSize(){const r=devicePixelRatio||1;VW=viz.clientWidth;VH=viz.clientHeight;if(!VW)return;viz.width=VW*r;viz.height=VH*r;gv.setTransform(r,0,0,r,0,0)}
const drawViz=tm=>{
  if(!VW)vizSize();gv.clearRect(0,0,VW,VH);gv.fillStyle=fxCol;
  const n=48,gap=VW/n,on=an&&A.order.length;if(on)an.getByteFrequencyData(fdat);
  for(let i=0;i<n;i++){const j=Math.abs(i-(n-1)/2)/((n-1)/2),bin=Math.floor(j*50);
    let v=on?Math.pow(fdat[bin]/255,1.4):0;v=Math.max(v,.03+.02*Math.sin(tm/700+i*.5));
    const h=Math.max(2,v*VH*.95),w=Math.max(2,gap*.45);gv.globalAlpha=on?.35+.65*v:.3;
    gv.beginPath();gv.roundRect?gv.roundRect(i*gap+(gap-w)/2,(VH-h)/2,w,h,w/2):gv.rect(i*gap+(gap-w)/2,(VH-h)/2,w,h);gv.fill()}
  gv.globalAlpha=1;
};

