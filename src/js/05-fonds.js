/* ================= fonds ================= */
const SC={
  rain:['#2c3846','#10161e','#e4ecf5','#9ccbff','rain'],storm:['#1f252f','#090c11','#e2e8f0','#c3ccff','storm'],
  ocean:['#16566e','#05202b','#e3f4f7','#7fe0e8','waves'],stream:['#215346','#0a221d','#e4f3ee','#8fe3c8','ripples'],
  wind:['#e8eef3','#c8d3dd','#1d2833','#3d6e99','leaves','light'],forest:['#3d5c34','#122014','#eef3e2','#f2d47a','motes'],
  night:['#1b2a3c','#050a10','#e8eef5','#d8f27a','night'],fire:['#6a3016','#150c07','#f7e6d4','#ffad5c','embers','dark','r'],
  cafe:['#4d372a','#1b130e','#f3e6d8','#e3aa6c','steam','dark','r'],sky:['#0c1938','#46507c','#eef2ff','#ffd6a0','clouds'],
  train:['#2e2342','#0f0b1a','#f1eaff','#ffc36b','lights'],fan:['#eef0f2','#d8dde2','#1f2328','#4a6378','dust','light'],
  under:['#0b5583','#021226','#e2f2ff','#6fd3ff','bubbles'],aurora:['#0b1428','#03060d','#eaf2ff','#7cf0c5','aurora'],
  bowl:['#5c4531','#1c140c','#f6ead9','#ffd08a','ripples','dark','r'],study:['#332d27','#13100d','#efe8df','#d9b77e','motes'],
  brown:['#35291f','#120d09','#f0e6dc','#c79a6b','dust'],pink:['#352b3c','#120e15','#f3e9f2','#e6a8c8','dust'],
  white:['#f3f3f3','#d9d9d9','#1d1d1d','#5b5b5b','dust','light'],alpha:['#10303a','#040d10','#e3f5f3','#7fe3d3','aurora']
};
const GR=[['#fbe3d6','#f2b8c6','#2b1b22','#c2456b','light'],['#123250','#070e1a','#e8f0f8','#7cc4ff'],['#1f4a35','#0a1711','#e6f2ea','#86d9a6'],['#33264d','#110c1c','#efe8fb','#c9a7ff'],['#f3ead8','#dcc8a6','#2a2418','#a0752d','light'],['#1a1a1a','#000000','#f2f2f2','#ffffff']];
const BG=Object.assign({m:'auto',g:1,dim:.35},store.get('bg',{}));
let bgImg=store.get('bgimg',null);
let scene='',layer=0,lastLayer='',fxOn=store.get('fxOn',true),fxCol='#888';
const readCol=()=>{fxCol=getComputedStyle($('probe')).color};
const setLayer=bg=>{const still=stillNext;stillNext=false;if(bg===lastLayer)return;lastLayer=bg;const nx=1-layer;$('bg'+nx).style.background=bg;$('bg'+nx).classList.toggle('still',still);$('bg'+nx).classList.add('on');$('bg'+layer).classList.remove('on');layer=nx};
const setVars=(top,bot,ink,acc,sch,kind,img)=>{const st=document.documentElement.style,m=(p,b)=>`color-mix(in srgb,${ink} ${p}%,${b||bot})`;
  st.setProperty('--bg',bot);st.setProperty('--ink',ink);st.setProperty('--acc',acc);st.setProperty('--mid',m(64));st.setProperty('--soft',m(24));st.setProperty('--line',m(16,'transparent'));st.setProperty('--card',m(img?12:8,'transparent'));st.setProperty('--fill',m(14,'transparent'));st.colorScheme=sch||'dark';
  setLayer(img||(kind==='r'?`radial-gradient(120% 85% at 50% 108%,${top} 0,${bot} 70%)`:`linear-gradient(180deg,${top} 0,${bot} 100%)`))};
/* ambiances « clairière » : la scène 3D est calculée une seule fois en image fixe,
   puis libérée. Pendant le minuteur, rien ne tourne : seule l'image dérive très lentement (CSS). */
/* chaque son a sa scène : forêt (moteur clairière) ou scène dédiée « s: » (koro-scenes) */
const STILL_OF={forest:'dawn',wind:'mist',stream:'dusk',rain:'rain',storm:'storm',night:'night',ocean:'s:sea',fire:'s:fire',cafe:'s:cafe',sky:'s:plane',train:'s:train',
  fan:'s:room',under:'s:under',aurora:'s:aurora',bowl:'s:temple',study:'s:study',brown:'s:dunes',pink:'s:pink',white:'s:snow',alpha:'s:cosmos'};
const STILLS={},stillBusy={};let stillNext=false;
const stillFor=k=>{const m=STILL_OF[k];if(!m)return null;if(STILLS[m])return STILLS[m];
  if(!stillBusy[m]&&window.__k3d){stillBusy[m]=1;const r=Math.min(devicePixelRatio||1,2);
    const w=Math.round(Math.min(2400,innerWidth*r)),h=Math.round(Math.min(1600,innerHeight*r));
    window.__k3d().then(K=>m.startsWith('s:')?K.renderScene({width:w,height:h,scene:m.slice(2)}):K.renderStill({width:w,height:h,mode:m})).then(u=>{STILLS[m]=u;if(STILL_OF[scene]===m)paint()}).catch(()=>{stillBusy[m]=2})}
  return null};
window.__bgRepaint=()=>{if(STILL_OF[scene])paint()};
const paint=()=>{const s=SC[scene],st=document.documentElement.style;
  if(BG.m==='img'&&bgImg)setVars('#000','#0b0b0b','#f6f6f6',s?s[3]:'#ffffff','dark','',`linear-gradient(rgba(0,0,0,${BG.dim}),rgba(0,0,0,${BG.dim})),url(${bgImg}) center/cover no-repeat`);
  else if(BG.m==='grad'){const g=GR[BG.g]||GR[1];setVars(g[0],g[1],g[2],s?s[3]:g[3],g[4],'')}
  else if(s){const im=stillFor(scene);if(im){stillNext=true;setVars(s[0],s[1],'#eef1ea',s[3],'dark','',`linear-gradient(180deg,rgba(10,14,12,.16),rgba(10,14,12,.52)),url(${im}) center/cover no-repeat`)}else setVars(s[0],s[1],s[2],s[3],s[5],s[6])}
  else{['bg','ink','acc','mid','soft','line','card','fill'].forEach(x=>st.removeProperty('--'+x));st.colorScheme=(window.__koroThm==='auto'?'light dark':(window.__koroThm||'dark'));setLayer('transparent')}
  fxSet(s?s[4]:'');setTimeout(readCol,60);setTimeout(readCol,1400);drawBgUI()};
const applyScene=k=>{if(k===scene)return;scene=k;paint()};
const drawBgUI=()=>{document.querySelectorAll('#bgMode button').forEach(b=>b.classList.toggle('on',b.dataset.b===BG.m));$('bgSw').hidden=BG.m!=='grad';$('bgImgBox').hidden=BG.m!=='img';$('bgRm').hidden=!bgImg;document.querySelectorAll('#bgSw button').forEach((b,i)=>b.classList.toggle('on',i===BG.g))};
$('bgSw').innerHTML=GR.map((g,i)=>`<button style="background:linear-gradient(135deg,${g[0]},${g[1]})" aria-label="${i+1}"></button>`).join('');
$('bgSw').onclick=e=>{const b=e.target.closest('button');if(!b)return;BG.g=[...$('bgSw').children].indexOf(b);store.set('bg',BG);lastLayer='';paint()};
$('bgMode').onclick=e=>{const b=e.target.closest('button');if(!b)return;BG.m=b.dataset.b;store.set('bg',BG);paint()};
$('bgDim').value=BG.dim;$('bgDim').oninput=e=>{BG.dim=+e.target.value;store.set('bg',BG);paint()};
$('bgRm').onclick=()=>{bgImg=null;try{localStorage.removeItem('pomo.bgimg')}catch(e){}BG.m='auto';store.set('bg',BG);paint()};
$('bgFile').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1920/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);let q=.82,u=c.toDataURL('image/jpeg',q);while(u.length>2.6e6&&q>.4){q-=.12;u=c.toDataURL('image/jpeg',q)}if(!store.set('bgimg',u)){toast(t('img_big'));return}bgImg=u;BG.m='img';store.set('bg',BG);paint()};im.src=r.result};r.readAsDataURL(f);e.target.value=''};
$('calmOn').checked=calm.matches;$('calmOn').onchange=e=>{store.set('calm',e.target.checked);body.classList.toggle('calm',e.target.checked)};$('fxOn').checked=fxOn;$('fxOn').onchange=e=>{fxOn=e.target.checked;store.set('fxOn',fxOn)};

/* particules */
const fx=$('fx'),g2=fx.getContext('2d');let parts=[],fxK='',W=0,H=0,extra={};
const fxSize=()=>{const r=devicePixelRatio||1;W=innerWidth;H=innerHeight;fx.width=W*r;fx.height=H*r;g2.setTransform(r,0,0,r,0,0)};
addEventListener('resize',()=>{fxSize();fxInit(fxK);vizSize()});fxSize();
const FXN={rain:140,storm:160,leaves:24,motes:40,night:130,embers:40,steam:22,clouds:9,lights:16,dust:40,bubbles:34,ripples:0,waves:0,aurora:0};
const spawn=(k,init)=>{
  const p={x:rnd(0,W),y:rnd(0,H),a:rnd(0,6.28)};
  if(k==='rain'||k==='storm'){p.v=rnd(8,14);p.l=rnd(10,22);if(!init)p.y=rnd(-60,-10)}
  else if(k==='leaves'){p.vx=rnd(.3,1.1);p.vy=rnd(.3,.9);p.r=rnd(3,6);p.rot=rnd(0,6);p.vr=rnd(-.04,.04);if(!init){p.x=rnd(-200,W*.6);p.y=-20}}
  else if(k==='motes'||k==='dust'){p.r=rnd(.6,k==='motes'?2.4:1.6);p.vx=rnd(-.08,.12);p.vy=rnd(-.18,-.03)}
  else if(k==='night'){p.st=Math.random()<.8;p.y=p.st?rnd(0,H*.6):rnd(H*.3,H);p.r=p.st?rnd(.3,1.3):rnd(1.2,2.4);p.s=rnd(.15,.45);p.tw=rnd(.4,1.6)}
  else if(k==='embers'){p.r=rnd(.8,2.2);p.vy=rnd(-.8,-.25);p.vx=rnd(-.2,.2);if(!init)p.y=H+rnd(5,40)}
  else if(k==='steam'){p.r=rnd(18,42);p.vy=rnd(-.5,-.2);if(!init)p.y=H+50}
  else if(k==='clouds'){p.r=rnd(70,190);p.vx=rnd(-.4,-.12);p.y=rnd(0,H*.85);if(!init)p.x=W+p.r*2}
  else if(k==='lights'){p.y=rnd(H*.3,H*.8);p.v=rnd(4,12);p.l=rnd(30,140);p.al=rnd(.12,.4);if(!init)p.x=W+rnd(0,300)}
  else if(k==='bubbles'){p.r=rnd(1.5,9);p.vy=rnd(-.9,-.25);if(!init)p.y=H+20}
  return p};
function fxInit(k){fxK=k||'';parts=Array.from({length:FXN[fxK]||0},()=>spawn(fxK,true));extra={rings:[],flash:0}}
let fxT;const fxSet=k=>{if(k===fxK&&parts.length)return;clearTimeout(fxT);fx.style.opacity=0;fxT=setTimeout(()=>{fxInit(k);fx.style.opacity=1},650)};
const circ=(x,y,r,fill)=>{g2.beginPath();g2.arc(x,y,r,0,7);fill?g2.fill():g2.stroke()};
const fxDraw=tm=>{
  g2.clearRect(0,0,W,H);if(!fxK||!fxOn||calm.matches)return;
  g2.fillStyle=g2.strokeStyle=fxCol;g2.lineWidth=1;const k=fxK;
  parts.forEach((p,i)=>{
    if(k==='rain'||k==='storm'){p.y+=p.v;p.x+=p.v*.12;g2.globalAlpha=.2;g2.beginPath();g2.moveTo(p.x,p.y);g2.lineTo(p.x-p.l*.12,p.y-p.l);g2.stroke();if(p.y>H+30)parts[i]=spawn(k)}
    else if(k==='leaves'){p.x+=p.vx+Math.sin(tm/900+p.a)*.4;p.y+=p.vy;p.rot+=p.vr;g2.globalAlpha=.35;g2.beginPath();g2.ellipse(p.x,p.y,p.r,p.r*.45,p.rot,0,7);g2.fill();if(p.y>H+20||p.x>W+20)parts[i]=spawn(k)}
    else if(k==='motes'||k==='dust'){p.x+=p.vx;p.y+=p.vy;if(p.y<-5){p.y=H+5;p.x=rnd(0,W)}const al=.12+.3*Math.sin(tm/1100+p.a)**2;if(k==='motes'){g2.globalAlpha=al*.3;circ(p.x,p.y,p.r*3.5,1)}g2.globalAlpha=al;circ(p.x,p.y,p.r,1)}
    else if(k==='night'){if(p.st){g2.globalAlpha=.15+.7*Math.abs(Math.sin(tm/1000*p.tw+p.a));g2.fillRect(p.x,p.y,p.r,p.r)}else{p.a+=rnd(-.12,.12);p.x=(p.x+Math.cos(p.a)*p.s+W)%W;p.y=clamp(p.y+Math.sin(p.a)*p.s,H*.25,H);const al=.1+.7*Math.sin(tm/800+p.a*3)**2;g2.globalAlpha=al*.25;circ(p.x,p.y,p.r*4,1);g2.globalAlpha=al;circ(p.x,p.y,p.r,1)}}
    else if(k==='embers'){p.y+=p.vy;p.x+=p.vx+Math.sin(tm/600+p.a)*.3;g2.globalAlpha=clamp(p.y/H,0,1)*.7;circ(p.x,p.y,p.r,1);if(p.y<-10)parts[i]=spawn(k)}
    else if(k==='steam'){p.y+=p.vy;p.x+=Math.sin(tm/1400+p.a)*.4;g2.globalAlpha=clamp(p.y/H,0,1)*.05;circ(p.x,p.y,p.r,1);if(p.y<-50)parts[i]=spawn(k)}
    else if(k==='clouds'){p.x+=p.vx;g2.globalAlpha=.05;g2.beginPath();g2.ellipse(p.x,p.y,p.r*1.8,p.r*.5,0,0,7);g2.fill();g2.beginPath();g2.ellipse(p.x+p.r*.4,p.y-p.r*.2,p.r,p.r*.45,0,0,7);g2.fill();if(p.x<-p.r*2.5)parts[i]=spawn(k)}
    else if(k==='lights'){p.x-=p.v;g2.globalAlpha=p.al;g2.lineWidth=2;g2.beginPath();g2.moveTo(p.x,p.y);g2.lineTo(p.x+p.l,p.y);g2.stroke();g2.lineWidth=1;if(p.x<-p.l)parts[i]=spawn(k)}
    else if(k==='bubbles'){p.y+=p.vy;p.x+=Math.sin(tm/900+p.a)*.35;g2.globalAlpha=.3;circ(p.x,p.y,p.r);if(p.y<-20)parts[i]=spawn(k)}
  });
  if(k==='storm'){if(Math.random()<.0025)extra.flash=1;if(extra.flash>.01){g2.globalAlpha=extra.flash*.12;g2.fillRect(0,0,W,H);extra.flash*=.9}}
  if(k==='waves'){for(let j=0;j<5;j++){const y0=H*(.55+j*.09);g2.globalAlpha=.08+j*.04;g2.lineWidth=1.5;g2.beginPath();for(let x=0;x<=W+20;x+=16){const y=y0+Math.sin(x/(170+j*35)+tm/(1800-j*180)+j)*(8+j*4);x?g2.lineTo(x,y):g2.moveTo(x,y)}g2.stroke()}g2.lineWidth=1}
  if(k==='ripples'){if(Math.random()<.02)extra.rings.push({x:rnd(0,W),y:rnd(H*.3,H),r:0,m:rnd(40,120)});extra.rings=extra.rings.filter(r=>{r.r+=.35;g2.globalAlpha=(1-r.r/r.m)*.35;g2.beginPath();g2.ellipse(r.x,r.y,r.r,r.r*.35,0,0,7);g2.stroke();return r.r<r.m})}
  if(k==='bubbles'){for(let j=0;j<3;j++){const x=W*(.2+j*.3)+Math.sin(tm/3000+j)*60;g2.globalAlpha=.035;g2.beginPath();g2.moveTo(x-30,0);g2.lineTo(x+30,0);g2.lineTo(x+160,H);g2.lineTo(x-20,H);g2.fill()}}
  if(k==='aurora'){for(let j=0;j<3;j++){const gr=g2.createLinearGradient(0,H*.15,0,H*.6);gr.addColorStop(0,'transparent');gr.addColorStop(.5,fxCol);gr.addColorStop(1,'transparent');g2.fillStyle=gr;g2.globalAlpha=.07;g2.beginPath();g2.moveTo(0,H*.6);for(let x=0;x<=W+20;x+=20)g2.lineTo(x,H*(.25+j*.07)+Math.sin(x/(260+j*60)+tm/(5000+j*900)+j*2)*50);g2.lineTo(W,H*.6);g2.fill()}g2.fillStyle=fxCol}
  g2.globalAlpha=1;
};

