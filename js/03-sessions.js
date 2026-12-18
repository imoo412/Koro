/* ================= sessions ================= */
let S=store.get('sess',[]);
const dayStart=d=>{d=new Date(d);d.setHours(0,0,0,0);return d};
const weekStart=d=>{d=dayStart(d);d.setDate(d.getDate()-(d.getDay()+6)%7);return d};
const wkey=d=>ymd(weekStart(d));
const inRange=(a,b)=>S.filter(s=>s.s>=+a&&s.s<+b);
const minsOf=list=>list.reduce((m,s)=>m+s.d/60,0);
const dayMap=()=>{const m={};S.forEach(s=>{const k=ymd(new Date(s.s));m[k]=(m[k]||0)+s.d/60});return m};
const SH5=["color-mix(in srgb,var(--green) 28%,#fff)","color-mix(in srgb,var(--green) 58%,#fff)","var(--green)","color-mix(in srgb,var(--green) 68%,#000)","color-mix(in srgb,var(--green) 42%,#000)"];
const shadeS=m=>SH5[m<15?0:m<30?1:m<45?2:m<60?3:4];
const shadeD=m=>m<=0?null:SH5[m<60?0:m<180?1:m<360?2:m<540?3:4];

