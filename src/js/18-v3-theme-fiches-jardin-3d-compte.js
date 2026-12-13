/* ================= v3 : thème, fiches, jardin 3D, compte ================= */
let THM=store.get('thm','dark');
const thmCS=()=>THM==='auto'?'light dark':THM;
const drawThm=()=>{document.querySelectorAll('#thmSeg button').forEach(b=>b.classList.toggle('on',b.dataset.t===THM));const m=document.querySelector('meta[name=theme-color]');if(m)m.content=(THM==='light'||(THM==='auto'&&matchMedia('(prefers-color-scheme: light)').matches))?'#f4f4f3':'#000000'};
$('thmSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;THM=b.dataset.t;window.__koroThm=THM;store.set('thm',THM);paint();drawThm();if(G3.r)g3Theme()};

/* ---------- fiches (boîtes de Leitner) ---------- */
const KIV=[0,1,3,7,16];
const K=Object.assign({c:[]},store.get('cards',{}));
const kSave=()=>store.set('cards',K);
const KS={mode:'rev',sub:'',q:[],cur:null,t0:0,n:0,good:0,edit:null};
const kDueN=()=>{const n=Date.now();return K.c.filter(c=>c.due<=n).length};
const kSubName=id=>{const x=SUBJ.list.find(s=>s.id===id);return x?x.n:t('k_gen')};
const kSubCol=id=>{const x=SUBJ.list.find(s=>s.id===id);return x?x.c:'var(--mid)'};
const kBoxes=b=>`<span class="kbox" aria-label="${b}/5">${[1,2,3,4,5].map(i=>`<i class="${i<=b?'on':''}"></i>`).join('')}</span>`;
const kQueue=()=>{const n=Date.now();KS.q=K.c.filter(c=>c.due<=n&&(!KS.sub||c.sub===KS.sub)).sort((a,b)=>a.b-b.b||a.due-b.due).map(c=>c.id)};
const kNext=()=>{KS.cur=KS.q.length?K.c.find(c=>c.id===KS.q[0])||null:null;$('kCard').classList.remove('flip');drawRev()};
const kFinish=()=>{if(!KS.n)return;const el=Math.round((Date.now()-KS.t0)/1000);
  if(el>=60){addSess({s:KS.t0,d:el,ok:true,rv:true,note:t('k_sess',{n:KS.n})});plant();toast(t('k_done_t',{n:KS.n,g:KS.good}))}
  else toast(t('k_done_s',{n:KS.n,g:KS.good}));
  KS.n=0;KS.good=0;KS.t0=0};
const kAnswer=good=>{const c=KS.cur;if(!c||!$('kCard').classList.contains('flip'))return;
  if(!KS.t0)KS.t0=Date.now();KS.n++;if(good)KS.good++;
  KS.q.shift();
  if(good){c.b=Math.min(5,c.b+1);c.due=+dayStart(new Date())+KIV[c.b-1]*864e5;if(c.b===1)c.due=Date.now()}
  else{c.b=1;c.due=Date.now();KS.q.push(c.id)}
  c.m=Date.now();kSave();buildNav();
  if(!KS.q.length)kFinish();
  kNext()};
const drawStats=()=>{const n=Date.now(),due=K.c.filter(c=>c.due<=n).length,ms=K.c.filter(c=>c.b>=5).length;
  $('kStats').innerHTML=`<span class="due"><b>${due}</b>${esc(t('k_due'))}</span><span><b>${ms}</b>${esc(t('k_mast'))}</span><span><b>${K.c.length}</b>${esc(t('k_tot'))}</span>`};
const drawRev=()=>{drawStats();
  const n=Date.now(),subs=SUBJ.list.filter(s=>K.c.some(c=>c.sub===s.id));
  const cnt=id=>K.c.filter(c=>c.due<=n&&(!id||c.sub===id)).length;
  $('kSub').innerHTML=K.c.length?[`<button class="gh sm${!KS.sub?' on':''}" data-s="">${esc(t('all'))} · ${cnt('')}</button>`].concat(subs.map(s=>`<button class="gh sm sc${KS.sub===s.id?' on':''}" data-s="${s.id}" style="--c:${s.c}"><i></i>${esc(s.n)} · ${cnt(s.id)}</button>`)).join(''):'';
  const c=KS.cur,has=!!c;
  $('kCard').hidden=!has;$('kBtns').hidden=!has;$('kEmpty').hidden=has;
  if(has){$('kQ').textContent=c.q;$('kA').textContent=c.a;
    const tag=`<i style="width:8px;height:8px;border-radius:50%;background:${kSubCol(c.sub)}"></i>${esc(kSubName(c.sub))} · ${kBoxes(c.b)}`;
    $('kfS').innerHTML=tag;$('kbS').innerHTML=tag;
    $('kBtns').classList.toggle('wait',!$('kCard').classList.contains('flip'));
    $('kProg').textContent=t('k_left',{n:KS.q.length})}
  else{$('kProg').textContent='';
    const nx=K.c.filter(x=>!KS.sub||x.sub===KS.sub).reduce((m,x)=>Math.min(m,x.due),Infinity);
    const ic='<svg class="i" viewBox="0 0 24 24"><rect x="3" y="7" width="14" height="13" rx="2.5"/><path d="M7 4h11.5A2.5 2.5 0 0 1 21 6.5V16"/></svg>';
    $('kEmpty').innerHTML=K.c.length?`${ic}<h2>${esc(t('k_none'))}</h2><p>${esc(nx<Infinity?t('k_next',{d:DF.sday.format(new Date(nx))}):'')}</p><button class="gh" data-go="all">${esc(t('k_new'))}</button>`
      :`${ic}<h2>${esc(t('k_first'))}</h2><p>${esc(t('k_why'))}</p><button class="go" data-go="all">${esc(t('k_new'))}</button>`}
};
const drawList=()=>{const q=$('kFind').value.trim().toLowerCase();
  const l=K.c.filter(c=>!q||(c.q+' '+c.a).toLowerCase().includes(q)).sort((a,b)=>b.c-a.c);
  $('kList').innerHTML=l.length?l.map(c=>`<div class="kit" data-id="${c.id}" role="button" tabindex="0"><b>${esc(c.q)}</b><span>${esc(c.a)}</span><div class="kr"><span class="stag" style="--c:${kSubCol(c.sub)}">${esc(kSubName(c.sub))}</span>${kBoxes(c.b)}<button class="icb" data-x="${c.id}" aria-label="${esc(t('k_del'))}"><svg class="i" viewBox="0 0 24 24"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg></button></div></div>`).join('')
    :`<p class="lbl" style="text-align:center">${esc(K.c.length?t('k_nores'):t('k_first'))}</p>`};
const kForm=()=>{const cur=KS.edit?K.c.find(c=>c.id===KS.edit):null;
  $('kfSub').innerHTML=`<option value="">${esc(t('k_gen'))}</option>`+SUBJ.list.map(s=>`<option value="${s.id}">${esc(s.n)}</option>`).join('');
  $('kfSub').value=cur?cur.sub:(KS.sub||SUBJ.cur||'');
  $('kfQ').placeholder=t('k_q');$('kfA').placeholder=t('k_a');$('kFind').placeholder=t('k_find');
  $('kfQ').value=cur?cur.q:'';$('kfA').value=cur?cur.a:'';
  $('kfGo').textContent=cur?t('k_save'):t('k_add');$('kfCancel').hidden=!cur;$('kfCancel').textContent=t('cancel')};
const drawCards=()=>{document.querySelectorAll('#kMode button').forEach(b=>b.classList.toggle('on',b.dataset.k===KS.mode));
  $('kRev').hidden=KS.mode!=='rev';$('kAll').hidden=KS.mode!=='all';
  if(KS.mode==='rev'){if(!KS.cur||!KS.q.includes(KS.cur.id)){kQueue();kNext()}else drawRev()}
  else{drawStats();kForm();drawList()}};
$('kMode').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(KS.mode==='rev'&&b.dataset.k!=='rev'&&KS.n)kFinish();KS.mode=b.dataset.k;KS.edit=null;drawCards()};
$('kSub').onclick=e=>{const b=e.target.closest('button');if(!b)return;KS.sub=b.dataset.s;kQueue();kNext()};
$('kEmpty').onclick=e=>{const b=e.target.closest('[data-go]');if(!b)return;KS.mode='all';drawCards();$('kfQ').focus()};
$('kCard').onclick=()=>{$('kCard').classList.toggle('flip');$('kBtns').classList.toggle('wait',!$('kCard').classList.contains('flip'))};
$('kNo').onclick=()=>kAnswer(false);$('kYes').onclick=()=>kAnswer(true);
$('kForm').onsubmit=e=>{e.preventDefault();const q=$('kfQ').value.trim(),a=$('kfA').value.trim();if(!q||!a)return;
  const sub=$('kfSub').value,now=Date.now();
  if(KS.edit){const c=K.c.find(x=>x.id===KS.edit);if(c){c.q=q;c.a=a;c.sub=sub;c.m=now}KS.edit=null;toast(t('k_saved'))}
  else{K.c.push({id:now.toString(36)+Math.random().toString(36).slice(2,6),q,a,sub,b:1,due:now,c:now,m:now});toast(t('k_added'))}
  kSave();buildNav();kForm();drawStats();drawList();$('kfQ').focus()};
$('kfCancel').onclick=()=>{KS.edit=null;kForm()};
$('kFind').oninput=drawList;
$('kList').onclick=e=>{const x=e.target.closest('[data-x]');
  if(x){const c=K.c.find(k=>k.id===x.dataset.x);if(c)ask(t('k_delq')+'\n\n'+c.q,t('del')).then(ok=>{if(!ok)return;K.c=K.c.filter(k=>k!==c);if(KS.edit===c.id)KS.edit=null;kSave();buildNav();kForm();drawStats();drawList()});return}
  const it=e.target.closest('.kit');if(it){KS.edit=it.dataset.id;kForm();$('kfQ').focus();scrollTo({top:0,behavior:'smooth'})}};
document.addEventListener('keydown',e=>{if(view!=='cards'||KS.mode!=='rev'||!KS.cur||e.target.closest('input,textarea,select,dialog,button')||e.metaKey||e.ctrlKey)return;
  if(e.code==='Space'||e.key==='Enter'){e.preventDefault();$('kCard').click()}
  else if(e.key==='1'||e.key==='ArrowLeft')kAnswer(false);
  else if(e.key==='2'||e.key==='ArrowRight')kAnswer(true)});

/* ---------- jardin 3D (three.js, chargé à la demande) ---------- */
const G3={on:store.get('g3d',true),lib:null,fail:false,r:null,list:[],raf:0,yaw:.75,pitch:.42,dist:12,vy:0,drag:null,idle:0,t0:0,trees:[]};
const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
const g3Vis=()=>view==='garden'&&G3.on&&!G3.fail&&!document.hidden;
const g3Btn=()=>{const b=$('g3t');b.hidden=G3.fail;b.textContent=G3.on?t('v2d'):t('v3d');$('isl').parentNode.classList.toggle('d3',G3.on&&!G3.fail);$('g3h').textContent=t('g3_hint')};
$('g3t').onclick=()=>{G3.on=!G3.on;store.set('g3d',G3.on);g3Btn();if(G3.on)g3Draw(G3.list);else g3Stop()};
const g3Theme=()=>{const R=G3.r;if(!R)return;const light=getComputedStyle(document.documentElement).colorScheme.startsWith('light')&&!matchMedia('(prefers-color-scheme: dark)').matches&&THM!=='dark';
  R.hemi.intensity=light?1.5:.85;R.sun.intensity=light?2.4:1.5;R.sun.color.set(light?'#fff4df':'#ffe2b0');R.fly.material.opacity=light?.0:.95};
const g3Init=T=>{const el=$('g3'),W=el.clientWidth||600,H=el.clientHeight||400;
  const rd=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
  rd.setPixelRatio(Math.min(devicePixelRatio||1,2));rd.setSize(W,H);rd.shadowMap.enabled=true;rd.shadowMap.type=T.PCFSoftShadowMap;rd.outputColorSpace=T.SRGBColorSpace;
  el.appendChild(rd.domElement);
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(34,W/H,.1,200);
  const hemi=new T.HemisphereLight('#cfeedd','#1b2a20',.85);sc.add(hemi);
  const sun=new T.DirectionalLight('#ffe2b0',1.5);sun.position.set(6,11,5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0008;
  const sh=sun.shadow.camera;sh.left=sh.bottom=-9;sh.right=sh.top=9;sh.near=1;sh.far=40;sc.add(sun);
  const rim=new T.DirectionalLight('#ffffff',.3);rim.position.set(-6,3,-6);sc.add(rim);
  const world=new T.Group();sc.add(world);
  const N=60,pos=new Float32Array(N*3),seed=[];for(let i=0;i<N;i++){seed.push([Math.random()*6.28,Math.random()*6.28,.6+Math.random()*1.4]);pos.set([0,0,0],i*3)}
  const fg=new T.BufferGeometry();fg.setAttribute('position',new T.BufferAttribute(pos,3));
  const fly=new T.Points(fg,new T.PointsMaterial({color:'#d8f59a',size:.09,transparent:true,opacity:.95,depthWrite:false,blending:T.AdditiveBlending}));sc.add(fly);
  const ro=new ResizeObserver(()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;rd.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()});ro.observe(el);
  const P=e=>({x:e.clientX,y:e.clientY});const pts=new Map();
  el.addEventListener('pointerdown',e=>{el.setPointerCapture(e.pointerId);pts.set(e.pointerId,P(e));G3.idle=performance.now();G3.vy=0});
  el.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const p=pts.get(e.pointerId),q=P(e);
    if(pts.size===1){G3.vy=(q.x-p.x)*-.006;G3.yaw+=G3.vy;G3.pitch=clamp(G3.pitch+(q.y-p.y)*.004,.22,1.15)}
    else{const o=[...pts.values()].find(v=>v!==p);if(o){const d0=Math.hypot(p.x-o.x,p.y-o.y),d1=Math.hypot(q.x-o.x,q.y-o.y);G3.dist=clamp(G3.dist*(d0/d1||1),G3.dmin,G3.dmax)}}
    pts.set(e.pointerId,q);G3.idle=performance.now()});
  const up=e=>{pts.delete(e.pointerId)};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('wheel',e=>{e.preventDefault();G3.dist=clamp(G3.dist*(1+e.deltaY*.0012),G3.dmin,G3.dmax);G3.idle=performance.now()},{passive:false});
  G3.r={T,rd,sc,cam,hemi,sun,world,fly,seed};g3Theme()};
const MAT={};const mt=(T,c)=>MAT[c]||(MAT[c]=new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.92,metalness:0}));
const GEO={};const gm=(k,f)=>GEO[k]||(GEO[k]=f());
const g3Tree=(T,sp)=>{const g=new T.Group(),add=(geo,c,x,y,z,s)=>{const m=new T.Mesh(geo,mt(T,c));m.position.set(x,y,z);if(s)m.scale.set(...s);m.castShadow=true;m.receiveShadow=true;g.add(m);return m};
  const trunk=(h,c='#7a4e33',r=.07)=>add(gm('tr'+h+r,()=>new T.CylinderGeometry(r*.75,r,h,6)),c,0,h/2,0);
  const ico=(r,d=0)=>gm('ic'+r+d,()=>new T.IcosahedronGeometry(r,d));
  const cone=(r,h)=>gm('co'+r+h,()=>new T.ConeGeometry(r,h,7));
  switch(sp){
    case'sprout':trunk(.22,'#5b8c3a',.025);add(ico(.09),'#7ccf68',-.07,.22,0,[1,.45,.7]);add(ico(.1),'#9be083',.08,.27,0,[1,.45,.7]);break;
    case'bush':add(ico(.2),'#3e9b57',-.13,.16,0);add(ico(.2),'#3e9b57',.13,.16,.03);add(ico(.24),'#4fb46a',0,.27,-.02);break;
    case'tree':trunk(.42);add(ico(.34),'#3aa05a',0,.66,0);add(ico(.2),'#2f8a4c',.16,.56,.12);add(ico(.14),'#6ccb86',-.12,.86,.05);break;
    case'pine':trunk(.25);add(cone(.38,.62),'#237247',0,.52,0);add(cone(.29,.5),'#2f8a57',0,.83,0);add(cone(.17,.34),'#4fae7b',0,1.08,0);break;
    case'blossom':trunk(.45,'#7a4a3a');add(ico(.25),'#f4a3c0',-.17,.66,0);add(ico(.25),'#f19ab8',.17,.66,.04);add(ico(.27),'#f7bad0',0,.86,-.03);break;
    case'maple':trunk(.42,'#7a4a32');add(ico(.25),'#e4572e',-.17,.64,0);add(ico(.25),'#f0803c',.17,.64,.04);add(ico(.27),'#f4a259',0,.84,-.03);break;
    case'oak':trunk(.42,'#7a4e2c',.09);add(ico(.27),'#e0a526',-.2,.64,0);add(ico(.27),'#d4951c',.2,.64,.05);add(ico(.31),'#f2c14e',0,.86,-.03);break;
    case'cactus':add(gm('ca',()=>new T.CapsuleGeometry(.09,.55,3,7)),'#3f9b5a',0,.36,0);add(gm('cb',()=>new T.CapsuleGeometry(.055,.22,3,6)),'#4fb46a',-.16,.38,0);add(gm('cb',()=>0),'#4fb46a',.16,.48,0);add(ico(.05),'#ff6fa4',0,.72,0);break;
    case'bamboo':[[-.09,.95],[.03,1.15],[.13,.8]].forEach(([x,h])=>{add(gm('bm'+h,()=>new T.CylinderGeometry(.035,.04,h,5)),'#8cc63f',x,h/2,0);add(ico(.08),'#a6d96a',x+.07,h-.05,0,[1.4,.35,.7])});break;
    case'palm':{const tk=add(gm('pt',()=>new T.CylinderGeometry(.05,.08,.95,6)),'#9b6b43',0,.47,0);tk.rotation.z=.12;for(let i=0;i<6;i++){const l=add(gm('pl',()=>new T.BoxGeometry(.5,.02,.12)),'#2fa36b',-.06,.95,0);l.rotation.y=i*1.05;l.rotation.z=-.35;l.geometry.translate&&0;l.position.x+=Math.cos(i*1.05)*.2;l.position.z-=Math.sin(i*1.05)*.2}add(ico(.05),'#7a4a2a',-.05,.9,0);break}
    case'dead':{trunk(.5,'#8a7461',.05);const b1=add(gm('db',()=>new T.CylinderGeometry(.02,.03,.28,5)),'#8a7461',-.08,.38,0);b1.rotation.z=.8;const b2=add(gm('db',()=>0),'#8a7461',.08,.45,0);b2.rotation.z=-.8;break}
    default:trunk(.42);add(ico(.34),'#3aa05a',0,.66,0)}
  return g};
const g3Build=list=>{const R=G3.r,T=R.T;R.world.clear();G3.trees=[];
  const n=Math.min(list.length,400),M=Math.max(4,Math.ceil(Math.sqrt(n))),cs=1,half=(M-1)/2,Rad=M*cs*.66+.35;
  const top=new T.Mesh(new T.CylinderGeometry(Rad,Rad*.94,.42,Math.max(10,M*3),1),mt(T,'#67b46f'));top.position.y=-.21;top.receiveShadow=true;R.world.add(top);
  const dirt=new T.Mesh(new T.CylinderGeometry(Rad*.95,Rad*.9,.3,Math.max(10,M*3)),mt(T,'#7b5537'));dirt.position.y=-.55;R.world.add(dirt);
  const rock=new T.Mesh(new T.ConeGeometry(Rad*.9,Rad*1.15,Math.max(8,M*2),2),mt(T,'#4b3a2c'));rock.rotation.x=Math.PI;rock.position.y=-.7-Rad*.575;R.world.add(rock);
  for(let i=0;i<7;i++){const a=i/7*6.28+.4,s=.12+((i*37)%5)*.04,r=new T.Mesh(gm('rk'+i,()=>new T.DodecahedronGeometry(s,0)),mt(T,i%2?'#8d9a8f':'#6f7b72'));r.position.set(Math.cos(a)*(Rad-.35),.02,Math.sin(a)*(Rad-.35));r.castShadow=true;R.world.add(r)}
  const cells=[];for(let i=0;i<M;i++)for(let j=0;j<M;j++)cells.push([i,j,((i*7919+j*104729+i*j*31)%997)]);cells.sort((a,b)=>a[2]-b[2]);
  list.slice(0,n).forEach((x,k)=>{const[i,j]=cells[k],tr=g3Tree(T,spOf(x));const jx=((k*53)%7-3)*.035,jz=((k*31)%7-3)*.035;
    tr.position.set((i-half)*cs+jx,0,(j-half)*cs+jz);tr.rotation.y=(k*2.39)%6.28;tr.scale.setScalar(.0001);tr.userData={d:Math.min(k*45,900),s:1.25+((k*17)%5)*.09};R.world.add(tr);G3.trees.push(tr)});
  G3.dmin=Rad*1.8;G3.dmax=Rad*4.6;G3.dist=Rad*3.1;G3.rad=Rad;G3.t0=performance.now();
  const sh=R.sun.shadow.camera;sh.left=sh.bottom=-Rad-1;sh.right=sh.top=Rad+1;sh.updateProjectionMatrix();R.sun.position.set(Rad*.8,Rad*1.6,Rad*.6);
  R.seed.forEach(s=>s[2]=(.4+Math.random())*Rad*.8)};
const eob=x=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const g3Frame=tm=>{G3.raf=0;if(!g3Vis()||!G3.r)return;const R=G3.r,now=performance.now(),still=calm.matches;
  if(!G3.drag){if(Math.abs(G3.vy)>.0004){G3.yaw+=G3.vy;G3.vy*=.94}else if(!still&&now-G3.idle>2500)G3.yaw+=.0016}
  const e=(now-G3.t0);G3.trees.forEach(tr=>{const u=still?1:clamp((e-tr.userData.d)/650,0,1);tr.scale.setScalar(Math.max(.0001,eob(u))*tr.userData.s)});
  R.world.position.y=still?0:Math.sin(now/1600)*.06;
  const p=R.fly.geometry.attributes.position;R.seed.forEach((s,i)=>{const a=s[0]+now/5200*(i%2?1:-1),r=s[2];p.setXYZ(i,Math.cos(a)*r,.35+Math.abs(Math.sin(s[1]+now/1900))*1.4,Math.sin(a)*r)});p.needsUpdate=true;
  const d=G3.dist*(R.cam.aspect<1.2?Math.min(1.9,1.2/Math.max(.5,R.cam.aspect)):1),c=Math.cos(G3.pitch);R.cam.position.set(Math.sin(G3.yaw)*c*d,Math.sin(G3.pitch)*d+.4,Math.cos(G3.yaw)*c*d);R.cam.lookAt(0,-.15,0);
  R.rd.render(R.sc,R.cam);G3.raf=requestAnimationFrame(g3Frame)};
const g3Stop=()=>{if(G3.raf)cancelAnimationFrame(G3.raf);G3.raf=0};
const g3Draw=list=>{G3.list=list;g3Btn();if(!G3.on||G3.fail)return;
  (G3.lib?Promise.resolve(G3.lib):import(THREE_URL)).then(T=>{G3.lib=T;if(!G3.r)g3Init(T);g3Build(list);g3Stop();if(g3Vis())G3.raf=requestAnimationFrame(g3Frame)})
  .catch(()=>{G3.fail=true;g3Btn()})};
document.addEventListener('visibilitychange',()=>{if(g3Vis()&&G3.r&&!G3.raf)G3.raf=requestAnimationFrame(g3Frame)});

/* ---------- compte et synchronisation (Supabase) ---------- */
const CFG=window.KORO_CFG||{};
const SY={on:!!(CFG.supabaseUrl&&CFG.supabaseAnonKey),sb:null,user:null,st:'',last:+(localStorage.getItem('koro.sync.last')||0),dirty:localStorage.getItem('koro.sync.dirty')==='1',tm:0,view:'up',msg:''};
const NOSYNC=new Set(['run','tab','bgimg','g3d','docs','dzoom']);
window.__koroDirty=k=>{if(NOSYNC.has(k)||SY.applying)return;SY.dirty=true;localStorage.setItem('koro.sync.dirty','1');if(SY.user){clearTimeout(SY.tm);SY.tm=setTimeout(syPush,4000)}};
const SB_URL='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.1/+esm';
const syLoad=async()=>{if(SY.sb)return SY.sb;const m=await import(SB_URL);SY.sb=m.createClient(CFG.supabaseUrl,CFG.supabaseAnonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:'koro.auth'}});return SY.sb};
const snap=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('pomo.')&&!NOSYNC.has(k.slice(5)))o[k.slice(5)]=localStorage.getItem(k)}return o};
const J=s=>{try{return JSON.parse(s)}catch(e){return null}};
const syMerge=rem=>{let ch=false;const loc=snap();
  for(const k in rem){const r=rem[k],l=loc[k];if(r==null||r===l)continue;let v=r;
    if(k==='sess'){const a=J(l)||[],b=J(r)||[],m=new Map();a.concat(b).forEach(x=>{if(x&&!m.has(x.s))m.set(x.s,x)});v=JSON.stringify([...m.values()].sort((x,y)=>x.s-y.s))}
    else if(k==='cards'){const a=(J(l)||{}).c||[],b=(J(r)||{}).c||[],m=new Map();a.concat(b).forEach(x=>{const o=m.get(x.id);if(!o||(x.m||0)>(o.m||0))m.set(x.id,x)});v=JSON.stringify(Object.assign({},J(r)||{},J(l)||{},{c:[...m.values()]}))}
    else if(l!=null&&SY.dirty)continue;
    if(v!==l){SY.applying=true;localStorage.setItem('pomo.'+k,v);SY.applying=false;ch=true}}
  return ch};
const syPull=async(first)=>{if(!SY.user)return;SY.st='busy';drawAcc();
  try{const{data,error}=await SY.sb.from('progress').select('data,updated_at').eq('user_id',SY.user.id).maybeSingle();if(error)throw error;
    if(data&&data.data){const ch=syMerge(data.data);if(ch){await syPush(true);sessionStorage.setItem('koro.synced','1');location.reload();return}}
    await syPush(true)}catch(e){SY.st='err';SY.msg=String(e.message||e);drawAcc()}};
const syPush=async(force)=>{if(!SY.user||(!SY.dirty&&!force))return;clearTimeout(SY.tm);SY.st='busy';drawAcc();
  try{const{error}=await SY.sb.from('progress').upsert({user_id:SY.user.id,data:snap(),updated_at:new Date().toISOString()});if(error)throw error;
    SY.dirty=false;localStorage.setItem('koro.sync.dirty','0');SY.last=Date.now();localStorage.setItem('koro.sync.last',String(SY.last));SY.st='ok'}
  catch(e){SY.st='err';SY.msg=String(e.message||e)}drawAcc()};
const ini=u=>((u&&u.email)||'?').slice(0,1).toUpperCase();
const ago=ts=>{if(!ts)return t('acc_never');const m=Math.round((Date.now()-ts)/60000);return m<1?t('acc_now'):m<60?t('acc_min',{n:m}):hm(new Date(ts))};
const drawAcc=()=>{const u=SY.user;
  $('accAv').textContent=u?ini(u):'';$('accAv').innerHTML=u?ini(u):'<svg class="i" viewBox="0 0 24 24" style="width:14px;height:14px"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
  $('accTx').textContent=u?t('acc'):t('acc_in');
  $('syncDot').className='sdot'+(u?(' '+(SY.st||'ok')):'');
  $('accSet').innerHTML=u?`<div class="who"><span class="av">${esc(ini(u))}</span><div><b>${esc(u.email)}</b><small>${esc(t('acc_synced',{t:ago(SY.last)}))}</small></div></div><button class="gh sm" data-a="open">${esc(t('acc'))}</button>`
    :`<p class="lbl" style="margin:0;text-align:start">${esc(SY.on?t('acc_why'):t('acc_off'))}</p><button class="gh sm" data-a="open">${esc(t('acc_in'))}</button>`;
  if($('accDlg').open)drawAccDlg()};
const accHead=(h,p)=>`<div class="ah"><svg viewBox="0 0 64 64"><use href="#logo"/></svg><h2>${esc(h)}</h2>${p?`<p>${esc(p)}</p>`:''}</div>`;
const drawAccDlg=()=>{const u=SY.user,w=$('accW');
  if(!SY.on){w.innerHTML=accHead(t('acc'),t('acc_off'))+`<p class="note">${esc(t('acc_off2'))}</p><button class="go" data-a="close">${esc(t('ios_ok'))}</button>`;return}
  if(u){w.innerHTML=accHead(t('acc'))+`<div class="who"><span class="av">${esc(ini(u))}</span><div><b>${esc(u.email)}</b><small>${esc(SY.st==='err'?t('acc_err'):t('acc_synced',{t:ago(SY.last)}))}</small></div></div>`+
    `<button class="go" data-a="sync">${esc(t('acc_sync'))}</button><button class="lnk mid" data-a="out">${esc(t('acc_out'))}</button>`;return}
  const v=SY.view;
  if(v==='newpw'){w.innerHTML=accHead(t('acc_newpw'))+`<form data-f="newpw"><input type="password" name="pw" autocomplete="new-password" minlength="8" required placeholder="${esc(t('acc_pw'))}"><p class="err">${esc(SY.msg)}</p><button class="go">${esc(t('k_save'))}</button></form>`;return}
  if(v==='reset'){w.innerHTML=accHead(t('acc_forgot'),t('acc_reset'))+`<form data-f="reset"><input type="email" name="em" autocomplete="email" required value="${esc(SY.em||'')}" placeholder="${esc(t('acc_mail'))}"><p class="err">${esc(SY.msg)}</p><button class="go">${esc(t('acc_send'))}</button></form><button class="lnk mid" data-a="v:in">${esc(t('cancel'))}</button>`;return}
  if(v==='mail'){w.innerHTML=accHead(t('acc_check'),SY.msg)+`<button class="go" data-a="v:in">${esc(t('acc_in'))}</button>`;return}
  w.innerHTML=accHead(t('acc_wel'),t('acc_why'))+
    `<div class="seg"><button data-a="v:up" class="${v==='up'?'on':''}">${esc(t('acc_up'))}</button><button data-a="v:in" class="${v==='in'?'on':''}">${esc(t('acc_in'))}</button></div>`+
    `<form data-f="${v}"><input type="email" name="em" autocomplete="email" required value="${esc(SY.em||'')}" placeholder="${esc(t('acc_mail'))}"><input type="password" name="pw" autocomplete="${v==='up'?'new-password':'current-password'}" minlength="${v==='up'?8:1}" required placeholder="${esc(v==='up'?t('acc_pw8'):t('acc_pw'))}"><p class="err">${esc(SY.msg)}</p><button class="go">${esc(v==='up'?t('acc_up'):t('acc_in'))}</button></form>`+
    (v==='in'?`<button class="lnk" data-a="v:reset">${esc(t('acc_forgot'))}</button>`:'')+`<button class="lnk mid" data-a="skip">${esc(t('acc_skip'))}</button>`};
const errTx=e=>{const m=String((e&&e.message)||e);return/invalid login/i.test(m)?t('a_bad'):/already registered|already exists/i.test(m)?t('a_exists'):/password/i.test(m)?t('a_weak'):/fetch|network|load failed/i.test(m)?t('a_net'):/confirm/i.test(m)?t('a_conf'):m};
const openAcc=v=>{if(v)SY.view=v;SY.msg='';drawAccDlg();if(!$('accDlg').open)$('accDlg').showModal()};
$('accBtn').onclick=()=>openAcc();
$('accSet').onclick=e=>{if(e.target.closest('[data-a=open]')){openSet(false);openAcc()}};
$('accDlg').addEventListener('click',async e=>{if(e.target===$('accDlg')){$('accDlg').close();return}
  const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
  if(a==='close'||a==='skip'){localStorage.setItem('koro.welcomed','1');$('accDlg').close()}
  else if(a.startsWith('v:')){SY.view=a.slice(2);SY.msg='';drawAccDlg()}
  else if(a==='sync')syPull();
  else if(a==='out'){try{await SY.sb.auth.signOut()}catch(x){}SY.user=null;SY.st='';SY.view='in';drawAcc();drawAccDlg()}});
$('accDlg').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,fd=new FormData(f),em=String(fd.get('em')||'').trim(),pw=String(fd.get('pw')||''),kind=f.dataset.f,btn=f.querySelector('.go');
  btn.disabled=true;SY.msg='';if(em)SY.em=em;
  try{const sb=await syLoad(),red=location.origin+location.pathname;
    if(kind==='up'){const{data,error}=await sb.auth.signUp({email:em,password:pw,options:{emailRedirectTo:red}});if(error)throw error;
      if(!data.session){SY.view='mail';SY.msg=t('acc_conf',{e:em});drawAccDlg();return}}
    else if(kind==='in'){const{error}=await sb.auth.signInWithPassword({email:em,password:pw});if(error)throw error}
    else if(kind==='reset'){const{error}=await sb.auth.resetPasswordForEmail(em,{redirectTo:red});if(error)throw error;SY.view='mail';SY.msg=t('acc_rsent',{e:em});drawAccDlg();return}
    else if(kind==='newpw'){const{error}=await sb.auth.updateUser({password:pw});if(error)throw error;toast(t('a_ok'));SY.view='in'}
    localStorage.setItem('koro.welcomed','1');$('accDlg').close()}
  catch(x){SY.msg=errTx(x);drawAccDlg()}finally{btn.disabled=false}});
const syStart=async()=>{drawAcc();if(sessionStorage.getItem('koro.synced')){sessionStorage.removeItem('koro.synced');setTimeout(()=>toast(t('acc_done')),600)}
  if(!SY.on)return;
  try{const sb=await syLoad();
    sb.auth.onAuthStateChange((ev,s)=>{const nu=s?s.user:null,was=SY.user&&SY.user.id;SY.user=nu;
      if(ev==='PASSWORD_RECOVERY'){openAcc('newpw');return}
      drawAcc();if(nu&&nu.id!==was){setTimeout(()=>syPull(true),0);plLoad()}if(!nu){PL.plan='free';PL.loaded=false}});
    const{data}=await sb.auth.getSession();
    if(!data.session&&!localStorage.getItem('koro.welcomed'))openAcc('up')}
  catch(e){SY.st='err';SY.msg=String(e.message||e);drawAcc()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&SY.user&&SY.dirty)syPush()});
addEventListener('online',()=>{if(SY.user)syPull()});


const L5={
fr:{home:'Accueil',home_s:'Accueil',cal:'Agenda',cal_s:'Agenda',docs:'Cours',docs_s:'Cours',g_home:'Kōro',g_org:'Organiser',g_rev:'Réviser',close:'Fermer',loading:'Chargement…',
hi_m:'Bonjour',hi_a:'Bon après-midi',hi_e:'Bonsoir',hm_go:'Lancer une séance',w_day:'Aujourd’hui',w_noev:'Ton emploi du temps n’est pas encore là.',w_free:'Plus rien au programme aujourd’hui.',w_goal:'Objectif du jour',w_rev:'À réviser',w_due:'fiches à revoir',w_qz:'questions à refaire',w_mast:'maîtrisé',w_revgo:'Réviser',w_quick:'Démarrer',w_week:'Cette semaine',w_docs:'Cours récents',w_nodoc:'Importe un cours en PDF pour le lire, l’annoter et en tirer des fiches.',
c_imp:'Importer .ics',c_add:'Ajouter',c_edit:'Modifier',c_title:'Intitulé',c_date:'Date',c_rep:'Répétition',c_once:'Une fois',c_weekly:'Chaque semaine',c_from:'Début',c_to:'Fin',c_where:'Lieu',c_del:'Supprimer',c_save:'Enregistrer',c_none:'Rien de prévu',c_src:'{n} cours importés depuis {f}',c_empty:'Aucun cours trouvé dans ce fichier.',c_ok:'{n} cours ajoutés à ton agenda',c_bad:'Ce fichier .ics est illisible.',c_delq:'Supprimer cet évènement (et ses répétitions) ?',c_badt:'L’heure de fin doit suivre l’heure de début.',
d_up:'Importer un PDF',d_sub:'Lis tes cours, annote-les au stylet et transforme-les en fiches, QROC et QCM.',d_pages:'{n} pages',d_items:'{n} questions',d_open:'Ouvrir',d_quiz:'Quiz',d_empty:'Aucun cours pour l’instant',d_empty2:'Glisse un PDF ici ou importe-le depuis tes fichiers.',d_adding:'Import de « {f} »…',d_added:'{n} cours ajouté(s)',d_bad:'Impossible de lire « {f} »',d_delq:'Supprimer ce cours, ses annotations et ses questions ?',d_read:'Lire',d_pen:'Stylo',d_hl:'Surligner',d_erase:'Gomme',d_gen:'Créer des fiches',d_mast:'{p} % maîtrisé',d_cards:'{n} fiches',d_due:'{n} à revoir',d_hint:'Crée des fiches, des QROC et des QCM à partir de ce cours.',d_missing:'Le PDF n’est pas sur cet appareil. Importe-le à nouveau.',d_err:'Impossible d’ouvrir ce PDF.',
g_t:'Créer des fiches avec l’IA',g_nosrv:'La création de fiches par IA a besoin du serveur Kōro (comptes). Il n’est pas encore configuré.',g_login:'Connecte-toi pour créer des fiches à partir de tes cours.',g_busy:'Lecture du cours et rédaction des questions…',g_busy2:'Compte 30 secondes à 2 minutes.',g_done:'C’est prêt !',g_sum:'{c} fiches, {q} QROC et {m} QCM ajoutés.',g_free:'{n} création(s) gratuite(s) sur {m} restantes.',g_from:'De la page',g_to:'à la page',g_cards:'Fiches',g_cards_s:'question au recto, réponse au verso',g_qroc:'QROC',g_qroc_s:'question à réponse ouverte courte',g_qcm:'QCM',g_qcm_s:'4 choix, une seule bonne réponse',g_none:'Aucune',g_sub:'Matière',g_go:'Créer',g_pick:'Choisis au moins un type de question.',g_noText:'Ce PDF ne contient pas de texte lisible (c’est sans doute un scan).',g_long:'Ce passage est trop long. Choisis environ {n} pages à la fois.',g_quota:'Tu as utilisé tes créations gratuites. Passe à Kōro Pro pour continuer.',g_fail:'La création a échoué. Réessaie dans un instant.',
q_none:'Pas encore de questions pour ce cours.',q_next:'Suivant',q_show:'Voir la correction',q_your:'Ta réponse (facultatif)',q_you:'Ta réponse',q_ans:'Correction',q_again:'Recommencer',q_great:'Excellent, c’est maîtrisé.',q_good:'Bien joué, encore un effort.',q_keep:'Continue : ces questions reviendront.',q_note:'Quiz : {a}/{b}',q_tree:'Quiz terminé. Un arbre a poussé !',
pro_t:'Kōro Pro',pro_on:'Tu es Kōro Pro',pro_f1:'Fiches, QROC et QCM créés par l’IA depuis tes PDF',pro_f2:'Jusqu’à 30 cours par mois',pro_f3:'Synchronisation sur tous tes appareils',pro_f4:'Tu soutiens un projet étudiant',pro_m:'Mensuel',pro_y:'Annuel',pro_ms:'sans engagement',pro_ys:'le plus avantageux',pro_after:'Après le paiement, reviens ici et touche « J’ai payé ».',pro_refresh:'J’ai payé',pro_login:'Connecte-toi d’abord pour t’abonner.',pro_soon:'L’abonnement ouvre bientôt.',pro_manage:'Gérer mon abonnement',pro_ok:'Bienvenue dans Kōro Pro !',pro_wait:'Paiement pas encore reçu. Réessaie dans une minute.'},
en:{home:'Home',home_s:'Home',cal:'Calendar',cal_s:'Calendar',docs:'Courses',docs_s:'Courses',g_home:'Kōro',g_org:'Plan',g_rev:'Revise',close:'Close',loading:'Loading…',
hi_m:'Good morning',hi_a:'Good afternoon',hi_e:'Good evening',hm_go:'Start a session',w_day:'Today',w_noev:'Your timetable isn’t here yet.',w_free:'Nothing left on today’s schedule.',w_goal:'Today’s goal',w_rev:'To revise',w_due:'cards due',w_qz:'questions to redo',w_mast:'mastered',w_revgo:'Revise',w_quick:'Start',w_week:'This week',w_docs:'Recent courses',w_nodoc:'Import a PDF course to read it, annotate it and turn it into cards.',
c_imp:'Import .ics',c_add:'Add',c_edit:'Edit',c_title:'Title',c_date:'Date',c_rep:'Repeat',c_once:'Once',c_weekly:'Every week',c_from:'Start',c_to:'End',c_where:'Place',c_del:'Delete',c_save:'Save',c_none:'Nothing planned',c_src:'{n} classes imported from {f}',c_empty:'No classes found in this file.',c_ok:'{n} classes added to your calendar',c_bad:'This .ics file can’t be read.',c_delq:'Delete this event (and its repeats)?',c_badt:'The end time must be after the start time.',
d_up:'Import a PDF',d_sub:'Read your courses, annotate them with a pen and turn them into cards, short-answer and multiple-choice questions.',d_pages:'{n} pages',d_items:'{n} questions',d_open:'Open',d_quiz:'Quiz',d_empty:'No courses yet',d_empty2:'Drop a PDF here or import it from your files.',d_adding:'Importing “{f}”…',d_added:'{n} course(s) added',d_bad:'Couldn’t read “{f}”',d_delq:'Delete this course, its notes and its questions?',d_read:'Read',d_pen:'Pen',d_hl:'Highlight',d_erase:'Eraser',d_gen:'Make cards',d_mast:'{p}% mastered',d_cards:'{n} cards',d_due:'{n} due',d_hint:'Make cards and questions from this course.',d_missing:'This PDF isn’t on this device. Import it again.',d_err:'Couldn’t open this PDF.',
g_t:'Make cards with AI',g_nosrv:'AI cards need the Kōro server (accounts), which isn’t set up yet.',g_login:'Sign in to make cards from your courses.',g_busy:'Reading the course and writing questions…',g_busy2:'This takes 30 seconds to 2 minutes.',g_done:'Ready!',g_sum:'{c} cards, {q} short-answer and {m} multiple-choice questions added.',g_free:'{n} of {m} free runs left.',g_from:'From page',g_to:'to page',g_cards:'Cards',g_cards_s:'question on the front, answer on the back',g_qroc:'Short answer',g_qroc_s:'open question, short answer',g_qcm:'Multiple choice',g_qcm_s:'4 options, one right answer',g_none:'None',g_sub:'Subject',g_go:'Create',g_pick:'Pick at least one question type.',g_noText:'This PDF has no readable text (it’s probably a scan).',g_long:'This part is too long. Pick about {n} pages at a time.',g_quota:'You’ve used your free runs. Upgrade to Kōro Pro to keep going.',g_fail:'Something went wrong. Try again in a moment.',
q_none:'No questions for this course yet.',q_next:'Next',q_show:'Show answer',q_your:'Your answer (optional)',q_you:'Your answer',q_ans:'Answer',q_again:'Try again',q_great:'Excellent, you’ve got it.',q_good:'Well done, keep going.',q_keep:'Keep at it: these will come back.',q_note:'Quiz: {a}/{b}',q_tree:'Quiz done. A tree has grown!',
pro_t:'Kōro Pro',pro_on:'You’re Kōro Pro',pro_f1:'AI cards and questions from your PDFs',pro_f2:'Up to 30 courses a month',pro_f3:'Sync across all your devices',pro_f4:'You support a student project',pro_m:'Monthly',pro_y:'Yearly',pro_ms:'cancel any time',pro_ys:'best value',pro_after:'After paying, come back and tap “I’ve paid”.',pro_refresh:'I’ve paid',pro_login:'Sign in first to subscribe.',pro_soon:'Subscriptions open soon.',pro_manage:'Manage my subscription',pro_ok:'Welcome to Kōro Pro!',pro_wait:'Payment not received yet. Try again in a minute.'},
it:{home:'Home',home_s:'Home',cal:'Agenda',cal_s:'Agenda',docs:'Corsi',docs_s:'Corsi',g_org:'Organizza',g_rev:'Ripassa',close:'Chiudi',hi_m:'Buongiorno',hi_a:'Buon pomeriggio',hi_e:'Buonasera'},
ar:{home:'الرئيسية',home_s:'الرئيسية',cal:'التقويم',cal_s:'التقويم',docs:'الدروس',docs_s:'الدروس',g_org:'تنظيم',g_rev:'مراجعة',close:'إغلاق',hi_m:'صباح الخير',hi_a:'مساء الخير',hi_e:'مساء الخير'},
ru:{home:'Главная',home_s:'Главная',cal:'Календарь',cal_s:'Календарь',docs:'Курсы',docs_s:'Курсы',g_org:'План',g_rev:'Повторение',close:'Закрыть',hi_m:'Доброе утро',hi_a:'Добрый день',hi_e:'Добрый вечер'},
zh:{home:'首页',home_s:'首页',cal:'日程',cal_s:'日程',docs:'课程',docs_s:'课程',g_org:'计划',g_rev:'复习',close:'关闭',hi_m:'早上好',hi_a:'下午好',hi_e:'晚上好'},
ja:{home:'ホーム',home_s:'ホーム',cal:'予定',cal_s:'予定',docs:'授業',docs_s:'授業',g_org:'計画',g_rev:'復習',close:'閉じる',hi_m:'おはよう',hi_a:'こんにちは',hi_e:'こんばんは'}
};
for(const k in L5){Object.assign(L[k],k==='fr'||k==='en'?L5[k]:Object.assign({},L5.en,L5[k]))}

L.fr.g_home=L.en.g_home='';for(const k in L)L[k].g_home='';
