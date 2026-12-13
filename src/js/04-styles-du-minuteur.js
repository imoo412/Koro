/* ================= styles du minuteur ================= */
const CK={
  minimal:{fd:'"Geist Mono"',fw:200,cw:'.6em',sc:1,an:'roll',sh:'ring'},
  flip:{fd:'Oswald',fw:500,cw:'.64em',sc:.9,an:'flip',sh:'line',x:'cards'},
  nixie:{fd:'Quicksand',fw:400,cw:'.66em',sc:.95,an:'glow',sh:'bars',x:'nixie'},
  lcd:{fd:'"Share Tech Mono"',fw:400,cw:'.56em',sc:1.05,an:'none',sh:'battery',x:'ghost'},
  neon:{fd:'"Tilt Neon"',fw:400,cw:'.6em',sc:1,an:'flicker',sh:'frame',x:'glow'},
  serif:{fd:'"Instrument Serif"',fw:400,cw:'.5em',sc:1.3,an:'fade',sh:'glass'},
  rond:{fd:'Fredoka',fw:500,cw:'.6em',sc:1,an:'pop',sh:'liquid'},
  affiche:{fd:'Anton',fw:400,cw:'.5em',sc:1.2,an:'slide',sh:'box'},
  pixel:{fd:'Silkscreen',fw:400,cw:'.8em',sc:.72,an:'glitch',sh:'grid'},
  typo:{fd:'"Special Elite"',fw:400,cw:'.6em',sc:1,an:'type',sh:'gauge'}
};
const CKK=Object.keys(CK);
let clk=store.get('clk','minimal');
const OV=new Set(['ring','frame','box','liquid','gauge']);
const pt=(r,i)=>[100+r*Math.sin(i*Math.PI/30),100-r*Math.cos(i*Math.PI/30)].map(v=>+v.toFixed(2));
const pd=(r,deg)=>{const a=deg*Math.PI/180;return[+(100+r*Math.sin(a)).toFixed(2),+(100-r*Math.cos(a)).toFixed(2)]};
const rr=(x,y,w,h,r)=>{const cx=x+w/2,R=x+w,B=y+h;return`M${cx} ${y}H${R-r}A${r} ${r} 0 0 1 ${R} ${y+r}V${B-r}A${r} ${r} 0 0 1 ${R-r} ${B}H${x+r}A${r} ${r} 0 0 1 ${x} ${B-r}V${y+r}A${r} ${r} 0 0 1 ${x+r} ${y}Z`};
const GLASS='M24 16H96C96 62 66 80 62 100C66 120 96 138 96 184H24C24 138 54 120 58 100C54 80 24 62 24 16Z';
const WAVE=(()=>{let d='M-200 0';for(let x=-200;x<400;x+=50)d+=' q12.5 -8 25 0 t25 0';return d+' V240 H-200 Z'})();
let uid=0;
const buildShape=(s,type)=>{s._type=type;s._k=null;const id='cl'+(uid++);let h='',vb='0 0 200 200';
  if(type==='ring')h=Array.from({length:60},(_,i)=>{const maj=i%5===0,[a,b]=pt(maj?84:90,i),[c,d]=pt(97,i);return`<line class="m" x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`}).join('');
  else if(type==='frame'||type==='box'){const p=rr(8,8,184,184,type==='box'?2:48);h=(type==='box'?[[8,8],[192,8],[192,192],[8,192]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="var(--mid)"/>`).join(''):'')+`<path class="tr" d="${p}"/><path class="pg" d="${p}" pathLength="60" stroke-dasharray="0 60"/>`+(type==='frame'?'<circle class="hd" r="4.5" cx="100" cy="8"/>':'')}
  else if(type==='gauge'){const[a,b]=pd(86,-135),[c,d]=pd(86,135),p=`M${a} ${b}A86 86 0 1 1 ${c} ${d}`;
    h=Array.from({length:31},(_,i)=>{const deg=-135+i*9,maj=i%5===0,[x1,y1]=pd(maj?66:71,deg),[x2,y2]=pd(76,deg);return`<line class="mk" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${maj?'stroke-width="2.4"':''}/>`}).join('')+`<path class="tr" d="${p}"/><path class="pg" d="${p}" pathLength="60" stroke-dasharray="0 60"/><circle class="hd" r="6" cx="${a}" cy="${b}"/>`}
  else if(type==='liquid')h=`<defs><clipPath id="${id}"><rect x="14" y="14" width="172" height="172" rx="62"/></clipPath></defs><g clip-path="url(#${id})"><g class="lv" style="transform:translateY(186px)"><g class="wv b"><path class="w2" d="${WAVE}" transform="translate(0 -6)"/></g><g class="wv"><path class="w1" d="${WAVE}"/></g></g></g><rect class="ol" x="14" y="14" width="172" height="172" rx="62"/>`;
  else if(type==='glass'){vb='0 0 120 200';h=`<defs><clipPath id="${id}"><path d="${GLASS}"/></clipPath></defs><g clip-path="url(#${id})"><rect class="sand top" x="0" width="120" y="100" height="0"/><rect class="sand bot" x="0" width="120" y="184" height="0"/><line class="stream" x1="60" y1="100" x2="60" y2="184"/></g><path class="tr gl" d="${GLASS}"/><rect class="cap" x="14" y="6" width="92" height="10" rx="4"/><rect class="cap" x="14" y="184" width="92" height="10" rx="4"/>`}
  else if(type==='line'){vb='0 0 300 34';h=Array.from({length:13},(_,i)=>`<line class="mk" x1="${(8+i*23.67).toFixed(2)}" y1="24" x2="${(8+i*23.67).toFixed(2)}" y2="${i%3?28:31}"/>`).join('')+`<path class="tr" d="M8 10H292"/><path class="pg" d="M8 10H292" pathLength="60" stroke-dasharray="0 60"/><circle class="hd" r="6" cx="8" cy="10"/>`}
  else if(type==='bars'){vb='0 0 300 70';h=Array.from({length:30},(_,i)=>`<rect class="m" x="${i*10+2}" y="${4+(i%2?6:0)}" width="6" height="${62-(i%2?6:0)}" rx="3"/>`).join('')}
  else if(type==='battery'){vb='0 0 300 90';h=`<rect class="tr" x="4" y="8" width="276" height="74" rx="14"/><rect x="284" y="32" width="10" height="26" rx="4" fill="var(--soft)"/>`+Array.from({length:12},(_,i)=>`<rect class="m" x="${(14+i*22.2).toFixed(1)}" y="18" width="18" height="54" rx="4"/>`).join('')}
  else if(type==='grid'){vb='0 0 300 45';h=Array.from({length:60},(_,i)=>`<rect class="m" x="${(i%20)*15+1.5}" y="${Math.floor(i/20)*15+1.5}" width="12" height="12" rx="2"/>`).join('')}
  s.setAttribute('viewBox',vb);s.innerHTML=h;
  const st=s.parentNode;if(st&&st.classList.contains('stage')){st.classList.toggle('ov',OV.has(type));st.classList.toggle('stk',!OV.has(type));st.dataset.sh=type}
};
const setShape=(s,n,f,live)=>{n=clamp(n,0,60);f=clamp(f,0,1);const k=n+'|'+f.toFixed(3)+'|'+live;if(s._k===k)return;s._k=k;const ty=s._type;
  if(ty==='ring')[...s.children].forEach((l,i)=>{l.classList.toggle('on',i<n);l.classList.toggle('cur',i===n-1)});
  else if(ty==='frame'||ty==='box'||ty==='line'||ty==='gauge'){const pg=s.querySelector('.pg');pg.setAttribute('stroke-dasharray',(f*60).toFixed(2)+' 60');const hd=s.querySelector('.hd');if(hd){try{const p=pg.getPointAtLength(pg.getTotalLength()*f);hd.setAttribute('cx',p.x.toFixed(2));hd.setAttribute('cy',p.y.toFixed(2))}catch(e){}hd.style.opacity=f>0?1:0}}
  else if(ty==='bars'||ty==='battery'||ty==='grid'){const c=ty==='bars'?Math.ceil(n/2):ty==='battery'?Math.ceil(n/5):n;s.querySelectorAll('.m').forEach((e,i)=>{e.classList.toggle('on',i<c);e.classList.toggle('cur',i===c-1)})}
  else if(ty==='liquid')s.querySelector('.lv').style.transform=`translateY(${(14+172*(1-f)).toFixed(1)}px)`;
  else if(ty==='glass'){const a=84*f,b=84*(1-f),tp=s.querySelector('.top'),bt=s.querySelector('.bot');tp.setAttribute('y',(100-a).toFixed(1));tp.setAttribute('height',a.toFixed(1));bt.setAttribute('y',(184-b).toFixed(1));bt.setAttribute('height',b.toFixed(1));s.querySelector('.stream').classList.toggle('on',f>0&&f<1)}
  const st=s.closest('.stage');if(st)st.classList.toggle('live',!!live);
};
const pos2min=(s,e)=>{const b=s.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height,ty=s._type;
  if(ty==='ring'||ty==='frame'||ty==='box'){let a=Math.atan2(x-.5,-(y-.5));if(a<0)a+=2*Math.PI;return Math.round(a/(Math.PI/30))||60}
  if(ty==='gauge'){const a=clamp(Math.atan2(x-.5,-(y-.5))*180/Math.PI,-135,135);return Math.max(1,Math.round((a+135)/270*60))}
  if(ty==='liquid'||ty==='glass')return clamp(Math.round((1-y)*62),1,60);
  if(ty==='grid')return clamp(Math.floor(y*3),0,2)*20+clamp(Math.floor(x*20),0,19)+1;
  return clamp(Math.round(x*60),1,60)};
const lit=(left,total)=>Math.ceil(left/Math.max(total,3600)*60-1e-6);
const frac=(left,total)=>left/Math.max(total,3600);
const SV={};
const roll=(el,tx)=>{
  const p=el._t;if(p===tx)return;el._t=tx;el.dataset.l=tx.length;
  if(p==null||p.length!==tx.length||calm.matches){el.innerHTML=[...tx].map(c=>`<span class="s${/\d/.test(c)?'':' p'}"><span>${c}</span></span>`).join('');return}
  [...tx].forEach((c,i)=>{if(c!==p[i])el.children[i].innerHTML=`<span class="o">${p[i]}</span><span class="n">${c}</span>`});
};
const demo=()=>document.querySelectorAll('main .dig,#now').forEach(el=>{const tx=el._t;if(!tx||el.closest('[hidden]'))return;roll(el,tx.replace(/\d/g,d=>(+d+7)%10));setTimeout(()=>roll(el,tx),60)});
const applyClk=k=>{
  clk=CK[k]?k:'minimal';const c=CK[clk],st=document.documentElement.style;
  ['fd','fw','cw','sc'].forEach(x=>st.setProperty('--'+x,String(c[x])));
  body.dataset.an=c.an;body.dataset.x=c.x||'';
  ['pomo','chrono','timer','nap','clock'].forEach(id=>{const s=$(id).querySelector('.shape');SV[id]=s;buildShape(s,c.sh)});
  store.set('clk',clk);
  document.querySelectorAll('.sty').forEach(b=>b.classList.toggle('on',b.dataset.c===clk));
};
const buildStyles=()=>{$('styles').innerHTML=CKK.map((k,i)=>{const c=CK[k];return`<button class="sty" data-c="${k}"><svg class="shape"></svg><span class="dig" style="font-family:${c.fd};font-weight:${c.fw};font-size:${30*c.sc}px">25:00</span><b>${ta('sty',i)}</b></button>`}).join('');
  $('styles').querySelectorAll('.sty').forEach(b=>{const s=b.querySelector('svg');buildShape(s,CK[b.dataset.c].sh);setShape(s,40,40/60,false);b.classList.toggle('on',b.dataset.c===clk)})};
const TCOL=["","#ffffff","#1d1d1f","#ff453a","#ff9f0a","#ffd60a","#30d158","#64d2ff","#0a84ff","#bf5af2","#ff6b9d","#c8a27a"];
let tcol=store.get("tcol","");
const applyTc=()=>{const st=document.documentElement.style;tcol?(st.setProperty("--tc",tcol),st.setProperty("--green",tcol)):(st.removeProperty("--tc"),st.removeProperty("--green"));document.querySelectorAll("#tcSw button").forEach(b=>b.classList.toggle("on",b.dataset.c===tcol))};
$("tcSw").innerHTML=TCOL.map(c=>`<button data-c="${c}"${c?` style="background:${c}"`:` class="auto"`} aria-label="${c||"auto"}"></button>`).join("");
$("tcSw").onclick=e=>{const b=e.target.closest("button");if(!b)return;tcol=b.dataset.c;store.set("tcol",tcol);applyTc()};
applyTc();
$('styles').onclick=e=>{const b=e.target.closest('.sty');if(!b)return;applyClk(b.dataset.c);redrawAll();setTimeout(demo,80)};

