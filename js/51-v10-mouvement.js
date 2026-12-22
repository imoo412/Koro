/* ================= v10 · mouvement : petites animations qui disent ce qui se passe =================
   - Dock : un repère glisse vers l'onglet choisi.
   - Session : le bouton central respire doucement tant qu'une session tourne ailleurs.
   - Notes et examens blancs : le nombre défile jusqu'à sa valeur la première fois qu'il s'affiche.
   - Écrans v10 : les cartes entrent en léger décalé à l'ouverture (pas à chaque mise à jour).
   - Humeur : le visage choisi rebondit ; barres de progression des partiels : elles avancent depuis l'ancienne valeur.
   Tout s'arrête avec « réduire les animations ». */
const MV={rm:matchMedia('(prefers-reduced-motion:reduce)'),seen:new Set()};

/* ---------- repère du dock ---------- */
{const i=document.createElement('i');i.className='d10ind';i.setAttribute('aria-hidden','true');$('nav').prepend(i)}
const mvDock=(instant)=>{const nav=$('nav'),ind=nav.querySelector('.d10ind'),b=nav.querySelector('.nb[aria-selected="true"]');if(!ind)return;
  if(!nav.contains(ind))nav.prepend(ind);
  if(!b||document.body.classList.contains('n9s')){ind.style.opacity='0';return}
  if(instant)ind.style.transition='none';ind.style.opacity='1';ind.style.width=b.offsetWidth+'px';ind.style.height=b.offsetHeight+'px';ind.style.transform=`translate(${b.offsetLeft}px,${b.offsetTop}px)`;
  if(instant){ind.offsetWidth;ind.style.transition=''}};
window.__bs=(f=>()=>{f&&f();const nav=$('nav');if(!nav.querySelector('.d10ind')){const i=document.createElement('i');i.className='d10ind';i.setAttribute('aria-hidden','true');nav.prepend(i)}requestAnimationFrame(()=>mvDock(true))})(window.__bs);
window.__orgShow=(f=>v=>{f&&f(v);requestAnimationFrame(()=>mvDock(false))})(window.__orgShow);
addEventListener('resize',()=>mvDock(true));
document.fonts&&document.fonts.ready.then(()=>mvDock(true));

/* ---------- bouton Session : il respire quand une session tourne ---------- */
setInterval(()=>{const s=document.querySelector('.d10ses');if(s)s.classList.toggle('run',!!(typeof n9run==='function'&&n9run()))},1000);

/* ---------- nombres qui défilent ---------- */
const mvCount=(el,to,fmtF)=>{if(!el)return;if(MV.rm.matches){el.firstChild.nodeValue=fmtF(to);return}const t0=performance.now(),d=700;
  const step=now=>{const p=Math.min(1,(now-t0)/d),e=1-Math.pow(1-p,3);el.firstChild.nodeValue=fmtF(to*e);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
new MutationObserver(()=>{const r=document.querySelector('#mock .mkres .mkbig');if(r&&MK.res&&!MV.seen.has(MK.res)){MV.seen.add(MK.res);
    const sc=MK.res.score,f=v=>t('mk_score',{s:String(Math.round(v*10)/10).replace('.',lang==='en'?'.':',')});r.textContent=f(0);mvCount(r,sc,f)}}).observe($('mock'),{childList:true});
{let lastGen=null;new MutationObserver(()=>{const b=document.querySelector('#grades .grgen b');if(!b)return;const g=grGen();if(g==null||g===lastGen)return;const from=lastGen;lastGen=g;
  if(from==null&&!MV.rm.matches){const sm=b.querySelector('small');b.textContent='0';if(sm)b.append(sm);mvCount(b,g,v=>n2(v))}}).observe($('grades'),{childList:true})}

/* ---------- entrée des cartes à l'ouverture d'un écran v10 ---------- */
window.__orgShow=(f=>v=>{f&&f(v);if(!['mock','exams','grades','well','home','revs'].includes(v)||MV.rm.matches)return;const s=$(v);if(!s)return;
  s.classList.remove('mvin');void s.offsetWidth;s.classList.add('mvin');clearTimeout(s._mv);s._mv=setTimeout(()=>s.classList.remove('mvin'),900)})(window.__orgShow);

/* ---------- humeur : le visage choisi rebondit ---------- */
document.addEventListener('click',e=>{const m=e.target.closest('[data-wbm]');if(!m||MV.rm.matches)return;const v=m.dataset.wbm;
  setTimeout(()=>document.querySelectorAll(`[data-wbm="${v}"]`).forEach(x=>{x.classList.remove('mvpop');void x.offsetWidth;x.classList.add('mvpop')}),0)},true);

/* ---------- partiels : la barre avance depuis l'ancienne valeur ---------- */
{const prev={};new MutationObserver(()=>{document.querySelectorAll('#exams .plbar').forEach(b=>{const card=b.closest('.plc'),id=card&&card.querySelector('[data-plc]')?.dataset.plc,i=b.querySelector('i');if(!id||!i)return;
  const now=i.style.width;if(prev[id]!=null&&prev[id]!==now&&!MV.rm.matches){i.style.transition='none';i.style.width=prev[id];i.offsetWidth;i.style.transition='';requestAnimationFrame(()=>{i.style.width=now})}prev[id]=now})}).observe($('exams'),{childList:true})}
