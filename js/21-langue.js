/* ================= langue ================= */
const applyLang=()=>{mkDF();const h=document.documentElement;h.lang=lang;h.dir=lang==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
  buildNav();buildStyles();buildAlarm();buildTPre();buildSounds();buildPre();buildDPre();buildFSet();drawFocus();drawD();buildSubj();buildSubjEd();buildExPre();drawEx();drawDay();buildMore();
  $('lang').value=lang;drawThm();drawAcc();g3Btn();if(view==='cards')drawCards();v4Lang();redrawAll();if(view==='garden')drawGarden();if(view==='hist')drawHist();};
$("iosOk").onclick=()=>$("iosDlg").close();
$('lang').onchange=e=>{lang=e.target.value;store.set('lang',lang);applyLang()};

