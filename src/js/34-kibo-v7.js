/* ================= v7 : Kibo — supprimer un message, schémas plus lisibles ================= */
const LKB7={
  fr:{kb_del:'Supprimer ce message',kb_deld:'Message supprimé.'},
  en:{kb_del:'Delete this message',kb_deld:'Message deleted.'},
  it:{kb_del:'Elimina questo messaggio',kb_deld:'Messaggio eliminato.'},
  ar:{kb_del:'حذف هذه الرسالة',kb_deld:'تم حذف الرسالة.'},
  ru:{kb_del:'Удалить сообщение',kb_deld:'Сообщение удалено.'},
  zh:{kb_del:'删除这条消息',kb_deld:'消息已删除。'},
  ja:{kb_del:'このメッセージを削除',kb_deld:'メッセージを削除しました。'}
};
for(const k in LKB7)if(L[k])Object.assign(L[k],LKB7[k]);

/* une couleur par branche, lisible en clair comme en sombre */
const KV_COL=['#4F7DF3','#E8833A','#2EA66B','#D9475B','#8E5BD8','#1F9BB8','#C9A227','#D45FA0'];
const kvS=v=>esc(String(v==null?'':v)).slice(0,160);
const kvTitle=j=>j.t?`<div class="kvt">${kvS(j.t)}</div>`:'';
const kvKids=n=>Array.isArray(n&&n.c)?n.c.filter(x=>x&&x.t):[];

/* carte mentale : idée centrale, puis une colonne colorée par grande partie */
const kvTree=j=>{const br=kvKids(j).slice(0,8);if(!br.length)return'';
  return`<figure class="kv kvmap">${j.t?`<div class="kvroot">${kvS(j.t)}</div>`:''}<div class="kvbr" style="--n:${Math.min(br.length,4)}">${br.map((b,i)=>{const c=KV_COL[i%KV_COL.length],k=kvKids(b).slice(0,8);
    return`<section style="--c:${c}"><h4>${kvS(b.t)}</h4>${k.length?`<ul>${k.map(x=>{const g=kvKids(x).slice(0,6);return`<li><span>${kvS(x.t)}</span>${g.length?`<small>${g.map(y=>kvS(y.t)).join(' · ')}</small>`:''}</li>`}).join('')}</ul>`:''}</section>`}).join('')}</div></figure>`};

/* étapes : pastilles numérotées reliées par un fil */
const kvFlow=j=>{const st=(Array.isArray(j.steps)?j.steps:[]).filter(Boolean).slice(0,12);if(!st.length)return'';
  return`<figure class="kv kvflow2">${kvTitle(j)}<ol>${st.map((s,i)=>`<li style="--c:${KV_COL[i%KV_COL.length]}"><i>${i+1}</i><span>${kvS(typeof s==='object'?s.t:s)}</span></li>`).join('')}</ol></figure>`};

/* comparaison : tableau à colonnes colorées */
const kvCmp=j=>{const cols=(Array.isArray(j.cols)?j.cols:[]).slice(0,4),rows=(Array.isArray(j.rows)?j.rows:[]).filter(Array.isArray).slice(0,8);if(cols.length<2||!rows.length)return'';
  return`<figure class="kv kvcmp">${kvTitle(j)}<div class="kvscroll"><table><thead><tr><th></th>${cols.map((c,i)=>`<th style="--c:${KV_COL[i%KV_COL.length]}">${kvS(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${kvS(r[0])}</th>${cols.map((_,i)=>`<td>${kvS(r[i+1])}</td>`).join('')}</tr>`).join('')}</tbody></table></div></figure>`};

/* cycle : étapes posées sur un anneau fléché */
const kvCycle=j=>{const st=(Array.isArray(j.steps)?j.steps:[]).filter(Boolean).slice(0,8);if(st.length<2)return'';const n=st.length;
  const ring=`<svg class="kvring" viewBox="0 0 200 200" aria-hidden="true"><defs><marker id="kvar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="currentColor"/></marker></defs>${st.map((_,i)=>{const a0=(i/n)*Math.PI*2-Math.PI/2+.32,a1=((i+1)/n)*Math.PI*2-Math.PI/2-.32,r=72,x0=100+r*Math.cos(a0),y0=100+r*Math.sin(a0),x1=100+r*Math.cos(a1),y1=100+r*Math.sin(a1);return`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" marker-end="url(#kvar)"/>`}).join('')}</svg>`;
  return`<figure class="kv kvcyc">${kvTitle(j)}<div class="kvcw">${ring}${st.map((s,i)=>{const a=(i/n)*Math.PI*2-Math.PI/2;return`<span style="--c:${KV_COL[i%KV_COL.length]};left:${(50+38*Math.cos(a)).toFixed(1)}%;top:${(50+38*Math.sin(a)).toFixed(1)}%"><i>${i+1}</i>${kvS(typeof s==='object'?s.t:s)}</span>`}).join('')}</div></figure>`};

/* frise chronologique */
const kvTime=j=>{const it=(Array.isArray(j.items)?j.items:[]).filter(x=>x&&(x.t||x.d)).slice(0,12);if(!it.length)return'';
  return`<figure class="kv kvtime">${kvTitle(j)}<ol>${it.map((x,i)=>`<li style="--c:${KV_COL[i%KV_COL.length]}"><b>${kvS(x.d)}</b><span>${kvS(x.t)}</span></li>`).join('')}</ol></figure>`};

window.__kbSchema=j=>{if(!j||typeof j!=='object')return'';try{
  if(j.type==='flow')return kvFlow(j);if(j.type==='compare')return kvCmp(j);if(j.type==='cycle')return kvCycle(j);if(j.type==='timeline')return kvTime(j);
  return kvTree(j)}catch(e){return''}};
