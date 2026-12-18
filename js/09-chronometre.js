/* ================= chronomètre ================= */
const C={run:false,start:0,acc:0,laps:[]};
const cNow=()=>C.acc+(C.run?Date.now()-C.start:0);
const fmtC=ms=>{const s=Math.floor(ms/1000),h=Math.floor(s/3600);return(h?h+':':'')+pad(Math.floor(s%3600/60))+':'+pad(s%60)};
const cs=ms=>'.'+pad(Math.floor(ms%1000/10));
const drawC=()=>{const tt=cNow();roll($('cT'),fmtC(tt));$('cCs').textContent=cs(tt);const sc=Math.floor(tt/1000)%60;setShape(SV.chrono,tt?sc+1:0,tt?(sc+1)/60:0,C.run);$('cGo').textContent=C.run?t('pause'):(C.acc?t('resume'):t('start'))};
const drawLaps=()=>{
  const d=C.laps.map((x,i)=>x-(C.laps[i-1]||0)),mn=Math.min(...d),mx=Math.max(...d);
  $('laps').innerHTML=d.map((x,i)=>`<li><span>${t('lapn',{n:i+1})}${d.length>2&&x===mn?'<em>'+t('fast')+'</em>':''}${d.length>2&&x===mx?'<em>'+t('slow')+'</em>':''}</span><span>${fmtC(x)+cs(x)}</span><span>${fmtC(C.laps[i])+cs(C.laps[i])}</span></li>`).reverse().join('');
};
$('cGo').onclick=()=>{if(C.run){C.acc=cNow();C.run=false}else{C.start=Date.now();C.run=true}drawC()};
$('cLap').onclick=()=>{if(!cNow())return;C.laps.push(cNow());drawLaps()};
$('cReset').onclick=()=>{C.run=false;C.acc=0;C.laps=[];drawLaps();drawC()};

