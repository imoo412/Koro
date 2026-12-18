/* ================= v9 · ambiances « Lieux » =================
   Huit lieux enregistrés (nouvelles prises d'enregistrements du domaine public, faites avec earshot,
   libres d'usage) : app/sons/*.mp3, 45 s chacun, environ 540 Ko, même volume (-24 LUFS).
   Chaque lieu est une piste du mixeur d'ambiance comme les autres (volume, « seulement pendant le travail »,
   fond assorti). Lecture : la boucle se chevauche avec un fondu de 3 s, et deux cycles sont toujours
   programmés à l'avance sur l'horloge audio, pour que l'onglet en arrière-plan ne crée pas de trou. */
const LLX={
 fr:{grp5:'Lieux',lx:'Forêt sous la pluie|Lac au matin|Pluie à la fenêtre|Café|Bord de mer|Orage lointain|Feu de camp|Nuit d’été',lx_err:'Ce son n’a pas pu se charger. Vérifie ta connexion.'},
 en:{grp5:'Places',lx:'Rainy forest|Lake at dawn|Rain on the window|Café|Seaside|Distant storm|Campfire|Summer night',lx_err:'This sound couldn’t load. Check your connection.'},
 it:{grp5:'Luoghi',lx:'Bosco sotto la pioggia|Lago all’alba|Pioggia alla finestra|Caffè|Riva del mare|Temporale lontano|Fuoco da campo|Notte d’estate',lx_err:'Questo suono non si è caricato. Controlla la connessione.'},
 ar:{grp5:'أماكن',lx:'غابة تحت المطر|بحيرة في الصباح|مطر على النافذة|مقهى|شاطئ البحر|عاصفة بعيدة|نار المخيم|ليلة صيف',lx_err:'تعذّر تحميل هذا الصوت. تحقّق من اتصالك.'},
 ru:{grp5:'Места',lx:'Лес под дождём|Озеро на рассвете|Дождь за окном|Кафе|Берег моря|Далёкая гроза|Костёр|Летняя ночь',lx_err:'Не удалось загрузить звук. Проверь подключение.'},
 zh:{grp5:'地点',lx:'雨中森林|清晨湖畔|窗外的雨|咖啡馆|海边|远处的雷雨|篝火|夏夜',lx_err:'声音加载失败，请检查网络。'},
 ja:{grp5:'場所',lx:'雨の森|朝の湖|窓辺の雨|カフェ|海辺|遠くの雷雨|たき火|夏の夜'}
};
LLX.ja.lx_err='音を読み込めませんでした。接続を確認してください。';
/* les noms de sons sont lus par position (ta('snd',i)) : les lieux s'ajoutent à la suite des 20 sons existants */
for(const k in LLX)if(L[k]){L[k].lx_err=LLX[k].lx_err;if(L[k].grp&&L[k].grp.split('|').length===5)L[k].grp+='|'+LLX[k].grp5;if(L[k].snd&&L[k].snd.split('|').length===20)L[k].snd+='|'+LLX[k].lx}

const LX=[['l_foret','foret-pluie','rain','rain'],['l_lac','lac-matin','bird','forest'],['l_fenetre','pluie-fenetre','drop','rain'],['l_cafe','cafe','cup','cafe'],
  ['l_cote','cote','waves','ocean'],['l_orage','orage','storm','storm'],['l_feu','feu','fire','fire'],['l_nuit','nuit-ete','moon','night']];
const lxBuf={};
const lxLoad=f=>lxBuf[f]||(lxBuf[f]=fetch('sons/'+f+'.mp3').then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()})
  .then(b=>new Promise((ok,ko)=>ac.decodeAudioData(b,ok,ko))).catch(e=>{delete lxBuf[f];throw e}));
const lxPlay=f=>(o,ks)=>{const st={dead:false};ks.push({stop(){st.dead=true}});
  lxLoad(f).then(buf=>{if(st.dead)return;const X=3,P=Math.max(5,buf.duration-X);let next=ac.currentTime+.05;
    const at=t=>{const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf;
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+X);g.gain.setValueAtTime(1,t+buf.duration-X);g.gain.linearRampToValueAtTime(0,t+buf.duration);
      s.connect(g);g.connect(o);s.start(t);s.stop(t+buf.duration+.05);ks.push(s);s.onended=()=>{const i=ks.indexOf(s);if(i>=0)ks.splice(i,1);try{g.disconnect()}catch(e){}}};
    const pump=()=>{if(st.dead)return;while(next<ac.currentTime+2*P+1){at(next);next+=P}setTimeout(pump,15000)};pump()})
  .catch(()=>toast(t('lx_err')))};
LX.forEach(([k,f,i,sc])=>{TR[k]={g:5,i,sc,b:lxPlay(f)};TRK.push(k)});
