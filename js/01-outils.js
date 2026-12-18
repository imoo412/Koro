
{
const $=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,'0');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=s=>{s=Math.max(0,Math.ceil(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':'+pad(m):pad(m))+':'+pad(x)};
const fmtUp=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/3600)+':'+pad(Math.floor(s%3600/60))+':'+pad(s%60)};
const hm=d=>pad(d.getHours())+':'+pad(d.getMinutes());
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const store={get(k,d){try{const v=localStorage.getItem('pomo.'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('pomo.'+k,JSON.stringify(v));window.__koroDirty&&window.__koroDirty(k);return true}catch(e){return false}}};
const calm={get matches(){return store.get('calm',false)}};
const body=document.body;body.classList.toggle('calm',calm.matches);
window.__koroThm=store.get('thm','dark');

