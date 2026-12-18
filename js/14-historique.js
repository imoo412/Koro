/* ================= historique ================= */
const H5={v:'s',o:0};
const drawHist=()=>{document.querySelectorAll('#hPer button').forEach(x=>x.classList.toggle('on',x.dataset.h===H5.v));$('hS').hidden=H5.v!=='s';$('hB').hidden=H5.v==='s';
  const dm=dayMap(),today=dayStart(new Date());
  if(H5.v==='s'){
    const st=weekStart(today);st.setDate(st.getDate()-7*25);let h='';const end=new Date(weekStart(today));end.setDate(end.getDate()+7);
    for(let d=new Date(st);d<end;d.setDate(d.getDate()+1)){if(d>today){h+='<i style="visibility:hidden"></i>';continue}const m=dm[ymd(d)]||0,c=shadeD(m);h+=`<i title="${esc(DF.sday.format(d)+' · '+fmtDur(m))}"${c?` style="background:${c}"`:''}></i>`}
    $('heat').innerHTML=h;$('sw5').innerHTML=SH5.map(c=>`<i style="background:${c}"></i>`).join('');
    const rec=S.slice().sort((a,b)=>b.s-a.s).slice(0,60),grp={};rec.forEach(s=>{const k=ymd(new Date(s.s));(grp[k]=grp[k]||[]).push(s)});
    const mx=Math.max(60,...rec.map(s=>s.d/60));
    $('sList').innerHTML=rec.length?Object.values(grp).map(l=>`<div class="sday"><h4>${esc(DF.long.format(new Date(l[0].s)))} · ${fmtDur(minsOf(l))}</h4><div class="card">${l.map(s=>{const m=s.d/60;return`<div class="srow"${s.note?` title="${esc(s.note)}"`:''}><time>${hm(new Date(s.s))}</time><div class="sb" style="width:${Math.max(6,m/mx*100)}%;background:${s.ok?shadeS(m):'repeating-linear-gradient(45deg,var(--soft) 0 4px,transparent 4px 8px)'}"></div><b>${subTag(s)}<svg viewBox="-16 -56 32 60" width="16" height="20">${TREE[spOf(s)]}</svg>${fmtDur(m)}</b></div>`}).join('')}</div></div>`).join(''):`<p class="empty">${t('h_empty')}</p>`;
  }else{
    const n=new Date();let a,days,lb;
    if(H5.v==='w'){a=weekStart(n);a.setDate(a.getDate()+7*H5.o);days=7;const e=new Date(a);e.setDate(e.getDate()+6);lb=DF.short.format(a)+' – '+DF.short.format(e)}
    else{a=new Date(n.getFullYear(),n.getMonth()+H5.o,1);days=new Date(a.getFullYear(),a.getMonth()+1,0).getDate();lb=DF.month.format(a)}
    $('hLbl').textContent=lb;$('hNav').querySelector('[data-o="1"]').disabled=H5.o>=0;
    const vals=[],labs=[];for(let i=0;i<days;i++){const d=new Date(a);d.setDate(d.getDate()+i);vals.push(dm[ymd(d)]||0);labs.push(H5.v==='w'?DF.wd.format(d):(i%5===0||i===days-1?d.getDate():''))}
    const mx=Math.max(60,...vals);$('bars').classList.toggle('dense',days>7);
    $('bars').innerHTML=vals.map((v,i)=>`<div title="${esc(fmtDur(v))}"><i style="height:${Math.max(2,v/mx*100)}%;${v?'background:'+shadeD(v):''}">${v?'<b>'+fmtDur(v)+'</b>':''}</i><span>${labs[i]}</span></div>`).join('');
    const tot=vals.reduce((x,y)=>x+y,0),past=Math.max(1,Math.min(days,Math.floor((dayStart(n)-a)/864e5)+1)),bi=vals.indexOf(Math.max(...vals));
    const bd=new Date(a);bd.setDate(bd.getDate()+bi);
    $('kpis').innerHTML=`<div class="card"><small>${t('tot')}</small><b>${fmtDur(tot)}</b></div><div class="card"><small>${t('avg')}</small><b>${fmtDur(tot/past)}</b></div><div class="card"><small>${t('best')}</small><b>${tot?esc(DF.short.format(bd)):'—'}</b></div>`;{const e=new Date(a);e.setDate(e.getDate()+days);drawBySub(a,e)}
  }};
$('hPer').onclick=e=>{const b=e.target.closest('button');if(!b)return;H5.v=b.dataset.h;H5.o=0;drawHist()};
$('hNav').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;H5.o=Math.min(0,H5.o+ +b.dataset.o);drawHist()};

