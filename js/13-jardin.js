/* ================= jardin ================= */
const SPK=['sprout','bush','tree','pine','blossom','dead'];
const TREE={
 sprout:'<path d="M0 0V-12" stroke="#5b8c3a" stroke-width="2.4" stroke-linecap="round"/><path d="M0 -7C-7 -7 -10 -12 -10 -16C-4 -16 0 -12 0 -7Z" fill="#7ccf68"/><path d="M0 -10C0 -16 4 -19 10 -19C10 -13 6 -10 0 -10Z" fill="#9be083"/>',
 bush:'<circle cx="-8" cy="-9" r="9" fill="#3e9b57"/><circle cx="8" cy="-9" r="9" fill="#3e9b57"/><circle cx="0" cy="-16" r="10" fill="#4fb46a"/><circle cx="-3" cy="-19" r="3" fill="#8fe0a5" opacity=".7"/>',
 tree:'<rect x="-3" y="-18" width="6" height="18" rx="2" fill="#8b5a3c"/><circle cx="0" cy="-30" r="15" fill="#3aa05a"/><circle cx="5" cy="-26" r="9" fill="#2f8a4c"/><circle cx="-5" cy="-35" r="6" fill="#6ccb86" opacity=".85"/>',
 pine:'<rect x="-3" y="-12" width="6" height="12" rx="2" fill="#7a4e33"/><path d="M0 -54L-13 -28H13Z" fill="#2f8a57"/><path d="M0 -42L-17 -12H17Z" fill="#237247"/><path d="M0 -54L-6 -42L0 -44Z" fill="#4fae7b"/>',
 blossom:'<rect x="-3" y="-20" width="6" height="20" rx="2" fill="#7a4a3a"/><circle cx="-9" cy="-30" r="11" fill="#f4a3c0"/><circle cx="9" cy="-30" r="11" fill="#f19ab8"/><circle cx="0" cy="-40" r="12" fill="#f7bad0"/><circle cx="-4" cy="-43" r="2" fill="#fff"/><circle cx="7" cy="-33" r="2" fill="#fff"/><circle cx="-10" cy="-28" r="1.6" fill="#fff"/>',
 maple:'<rect x="-3" y="-18" width="6" height="18" rx="2" fill="#7a4a32"/><circle cx="-9" cy="-28" r="11" fill="#e4572e"/><circle cx="9" cy="-28" r="11" fill="#f0803c"/><circle cx="0" cy="-38" r="12" fill="#f4a259"/><circle cx="-4" cy="-41" r="3" fill="#ffd29d" opacity=".8"/>',
 cactus:'<rect x="-5" y="-40" width="10" height="40" rx="5" fill="#3f9b5a"/><path d="M-5 -16H-12V-27" stroke="#3f9b5a" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M5 -22H12V-33" stroke="#4fb46a" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="0" cy="-42" r="3.2" fill="#ff6fa4"/>',
 bamboo:'<path d="M-6 0V-44M2 0V-52M9 0V-38" stroke="#8cc63f" stroke-width="4" stroke-linecap="round"/><path d="M-8 -16h4M0 -24h4M7 -14h4M-8 -32h4M0 -40h4" stroke="#5e8f24" stroke-width="2"/><path d="M2 -46c6-4 10-3 12 0c-5 2-9 2-12 0ZM-6 -38c-6-4-10-3-12 0c5 2 9 2 12 0Z" fill="#a6d96a"/>',
 palm:'<path d="M0 0C-2 -14 -1 -28 3 -40" stroke="#9b6b43" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M3 -40C-6 -48 -16 -46 -20 -38C-11 -42 -4 -41 3 -40ZM3 -40C10 -50 20 -49 23 -41C15 -44 9 -43 3 -40ZM3 -40C2 -51 -4 -56 -10 -55C-4 -51 0 -46 3 -40ZM3 -40C8 -50 14 -54 19 -52C12 -49 7 -45 3 -40Z" fill="#2fa36b"/><circle cx="1" cy="-38" r="2.5" fill="#7a4a2a"/><circle cx="5" cy="-37" r="2.5" fill="#7a4a2a"/>',
 oak:'<rect x="-4" y="-18" width="8" height="18" rx="2" fill="#7a4e2c"/><circle cx="-11" cy="-27" r="11" fill="#e0a526"/><circle cx="11" cy="-27" r="11" fill="#d4951c"/><circle cx="0" cy="-37" r="14" fill="#f2c14e"/><circle cx="-5" cy="-42" r="4" fill="#fff3c4" opacity=".8"/>',
 dead:'<path d="M0 0V-24M0 -12L-9 -20M0 -17L8 -26M-9 -20L-12 -26" stroke="#8a7461" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="9" cy="-2" r="2.5" fill="#b99c7a"/>'
};
const spOf=s=>!s.ok?'dead':s.d<900?'sprout':s.d<1500?'bush':(s.sp&&TREE[s.sp])?s.sp:s.d<2700?'tree':s.d<4500?'pine':'blossom';
const G={p:store.get('gp','day'),o:0};
const range=(p,o)=>{const n=new Date();
  if(p==='day'){const a=dayStart(n);a.setDate(a.getDate()+o);const b=new Date(a);b.setDate(b.getDate()+1);return[a,b,DF.long.format(a)]}
  if(p==='week'){const a=weekStart(n);a.setDate(a.getDate()+7*o);const b=new Date(a);b.setDate(b.getDate()+7);return[a,b,DF.short.format(a)+' – '+DF.short.format(new Date(b-1))]}
  if(p==='month'){const a=new Date(n.getFullYear(),n.getMonth()+o,1),b=new Date(a.getFullYear(),a.getMonth()+1,1);return[a,b,DF.month.format(a)]}
  return[new Date(0),new Date(8.64e15),t('all')]};
const island=list=>{const n=list.length,M=Math.max(4,Math.ceil(Math.sqrt(n))),TW=64,TH=32,D=24,Wd=M*TW,Hd=M*TH,ox=Wd/2+20,oy=70;
  let s=`<ellipse cx="${ox}" cy="${oy+Hd/2+D+18}" rx="${Wd*.55}" ry="${Hd*.32}" fill="#000" opacity=".08"/>`;
  s+=`<path d="M${ox-Wd/2} ${oy+Hd/2}L${ox} ${oy+Hd}L${ox} ${oy+Hd+D}L${ox-Wd/2} ${oy+Hd/2+D}Z" fill="#b5834f"/><path d="M${ox} ${oy+Hd}L${ox+Wd/2} ${oy+Hd/2}L${ox+Wd/2} ${oy+Hd/2+D}L${ox} ${oy+Hd+D}Z" fill="#94683d"/>`;
  s+=`<path d="M${ox-Wd/2} ${oy+Hd/2}L${ox} ${oy+Hd}L${ox+Wd/2} ${oy+Hd/2}" stroke="#6fb24f" stroke-width="5" fill="none"/>`;
  const cells=[];for(let i=0;i<M;i++)for(let j=0;j<M;j++){const x=ox+(i-j)*TW/2,y=oy+(i+j)*TH/2;s+=`<path d="M${x} ${y}l${TW/2} ${TH/2}l${-TW/2} ${TH/2}l${-TW/2} ${-TH/2}Z" fill="${(i+j)%2?'#93d46f':'#88ca64'}"/>`;cells.push([i,j,((i*7919+j*104729+i*j*31)%997)])}
  cells.sort((a,b)=>a[2]-b[2]);
  const pl=list.map((x,k)=>[cells[k][0],cells[k][1],x]).sort((a,b)=>(a[0]+a[1])-(b[0]+b[1]));
  pl.forEach(([i,j,x],k)=>{const cx=ox+(i-j)*TW/2,cy=oy+(i+j)*TH/2+TH/2;s+=`<g transform="translate(${cx} ${cy})"><ellipse rx="15" ry="5" fill="#000" opacity=".13"/><g class="tree" style="animation-delay:${Math.min(k*40,800)}ms">${TREE[spOf(x)]}</g></g>`});
  return[`0 ${oy-64} ${Wd+40} ${Hd+D+110}`,s]};
const LVT=[0,10,50,150,400,1000];
const drawGarden=()=>{const[a,b,lb]=range(G.p,G.o),list=inRange(a,b),m=minsOf(list),all=minsOf(S)/60;
  document.querySelectorAll('#gPer button').forEach(x=>x.classList.toggle('on',x.dataset.p===G.p));
  $('gNav').hidden=G.p==='all';$('gLbl').textContent=lb;$('gNav').querySelector('[data-o="1"]').disabled=G.o>=0;
  $('gBig').textContent=fmtDur(m);$('gBig').style.fontSize=Math.round(clamp(36+14*Math.log2(1+m/30),36,96))+'px';
  const dead=list.filter(s=>!s.ok).length;$('gSub').textContent=t('total')+' · '+t('trees',{n:list.length-dead})+(dead?' · '+t('withered',{n:dead}):'');
  const[vb,svg]=island(list);$('isl').setAttribute('viewBox',vb);$('isl').innerHTML=svg;if(window.__city&&window.__city(list))g3Stop();else g3Draw(list);$('gEmpty').hidden=list.length>0;
  let li=0;while(li<LVT.length-1&&all>=LVT[li+1])li++;
  $('lvName').textContent=ta('lv',li);$('lvTot').textContent=fmtDur(all*60);
  const nx=LVT[li+1];$('lvBar').style.width=(nx?((all-LVT[li])/(nx-LVT[li])*100):100)+'%';$('lvNext').textContent=nx?t('lv_next',{t:fmtDur((nx-all)*60),s:ta('lv',li+1)}):'';
  drawWal();$('gLeg').innerHTML=SPK.map((k,i)=>`<span><svg viewBox="-16 -56 32 60">${TREE[k]}</svg>${ta('sp',i)}</span>`).join('');if(window.__cityAfter)window.__cityAfter(list);
};
$('gPer').onclick=e=>{const b=e.target.closest('button');if(!b)return;G.p=b.dataset.p;G.o=0;store.set('gp',G.p);drawGarden()};
$('gNav').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;G.o=Math.min(0,G.o+ +b.dataset.o);drawGarden()};

