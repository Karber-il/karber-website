(function(){
  var stage = document.getElementById('stage');
  var css = document.createElement('style');
  css.textContent = [
    '#hd{position:absolute;inset:0;display:none;background:#2a2622;z-index:10;direction:rtl;touch-action:none;overflow:hidden}',
    '#stage #hd .hv{left:0;top:0;width:1024px;height:1536px;object-fit:cover;transition:opacity .45s}',
    '#hdCv{position:absolute;left:0;top:0}',
    '#hdBar{position:absolute;left:0;right:0;top:1356px;display:none;justify-content:center;gap:26px;direction:ltr}',
    '#hdBar button{width:150px;height:150px;border-radius:50%;border:6px solid #fbf6ec;background:#3a2e22 center/cover no-repeat;cursor:pointer;padding:0;opacity:.75;box-shadow:0 8px 0 rgba(0,0,0,.3)}',
    '#hdBar button.on{border-color:#ffca1e;opacity:1;transform:scale(1.1)}',
    '#hdLab{position:absolute;right:130px;top:40px;height:56px;padding:0 26px;border-radius:28px;background:rgba(58,46,34,.82);color:#fbf6ec;font-size:34px;font-weight:700;line-height:56px}',
    '#hdHint{position:absolute;left:150px;right:150px;top:1452px;height:72px;border-radius:36px;background:#ffca1e;border:5px solid #3a2e22;color:#3a2e22;font-size:36px;font-weight:700;line-height:62px;text-align:center;pointer-events:none;display:none}',
    '#hdHint.go{background:#5f9a4a;color:#fbf6ec}',
    '#hdMenu{position:absolute;inset:0;background:#f3ebdd;z-index:3}',
    '#hdMenu h2{margin:150px 0 6px;text-align:center;font-size:64px;font-weight:700;color:#3a2e22}',
    '#hdMenu p{margin:0 60px;text-align:center;font-size:36px;font-weight:500;color:#4d4d4d;line-height:1.3}',
    '.hl{position:absolute;width:290px;height:330px;border-radius:30px;border:5px solid #3a2e22;background:#e6d9c3 center/cover no-repeat;cursor:pointer;font-family:inherit;padding:0;overflow:hidden;box-shadow:0 10px 0 rgba(58,46,34,.18)}',
    '.hl b{position:absolute;right:12px;top:12px;width:64px;height:64px;border-radius:50%;background:#ffca1e;border:5px solid #3a2e22;font:700 36px/54px Heebo,sans-serif;color:#3a2e22;text-align:center}',
    '.hl.done b{background:#5f9a4a;color:#fbf6ec}',
    '.hl span{position:absolute;left:0;right:0;bottom:0;padding:12px 8px 14px;background:rgba(251,246,236,.95);border-top:5px solid #3a2e22;font-size:31px;font-weight:700;color:#3a2e22;line-height:1.15;text-align:center}',
    '.hl:active{transform:translateY(5px)}',
    '#hdVeil{position:absolute;inset:0;background:rgba(43,39,35,.55);display:none;align-items:center;justify-content:center;z-index:5}',
    '#hdVeil.on{display:flex;animation:vfade .3s ease-out}',
    '#hdVeil.scene{background:#2a2622;align-items:flex-end;overflow:hidden}',
    '#stage #hdVeil .scimg{left:0;top:0;width:1024px;height:1536px;object-fit:cover;animation:scz 9s ease-out both}',
    '#hdVeil .scbar{position:relative;width:100%;padding:150px 40px 54px;background:linear-gradient(transparent,rgba(42,38,34,.88) 45%);display:flex;align-items:center;justify-content:center;gap:22px;direction:rtl;animation:scup .6s .9s ease-out both}',
    '#hdVeil .scbar svg.ok{width:92px;height:92px;flex:none}',
    '#hdVeil .scbar b{font-size:44px;line-height:1.2;font-weight:700;color:#fbf6ec;margin-left:auto;text-align:right}',
    '#hdVeil .scbar button{height:104px;padding:0 40px;border-radius:52px;border:5px solid #fbf6ec;background:transparent;font:700 42px Heebo,sans-serif;color:#fbf6ec;cursor:pointer;flex:none}',
    '#hdVeil .scbar button.n{background:#ffca1e;border-color:#ffca1e;color:#3a2e22}'
  ].join('\n');
  document.head.appendChild(css);

  var HOME = '<svg viewBox="0 0 50 50"><path d="M8 24 L25 9 L42 24 M13 21 L13 40 L37 40 L37 21" fill="none" stroke="#3a2e22" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var BACK = '<svg viewBox="0 0 50 50"><path d="M20 10 L35 25 L20 40" fill="none" stroke="#3a2e22" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var REDO = '<svg viewBox="0 0 60 60"><path d="M46 30 A16 16 0 1 1 38 16" fill="none" stroke="#3a2e22" stroke-width="7" stroke-linecap="round"/><path d="M33 7 L40 16 L30 22" fill="none" stroke="#3a2e22" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var OKSVG = '<svg class="ok" viewBox="0 0 150 150"><circle cx="75" cy="75" r="62" fill="#5f9a4a" stroke="#fbf6ec" stroke-width="7"/><path d="M45 77 L67 100 L107 54" fill="none" stroke="#fbf6ec" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  stage.insertAdjacentHTML('beforeend',
    '<div id="hd"><img class="hv" id="hdA" alt=""><img class="hv" id="hdB" alt="" style="opacity:0"><canvas id="hdCv" width="1024" height="1536"></canvas><div id="hdBar"></div>' +
    '<div id="hdLab"></div><div id="hdHint"></div>' +
    '<button class="tbtn" id="hdHome" style="right:22px;top:22px" aria-label="תפריט השלבים">' + HOME + '</button><button class="tbtn" id="hdRe" style="left:22px;top:22px" aria-label="התחל מחדש">' + REDO + '</button>' +
    '<div id="hdMenu"><button class="tbtn" id="hdBack" style="right:22px;top:22px" aria-label="חזרה">' + BACK + '</button><h2>מכונת הלחץ והדוד</h2><p>סטאפ, הדלקה, עבודה וכיבוי</p><div id="hdLs"></div></div>' +
    '<div id="hdVeil"></div></div>');

  var $ = function(id){ return document.getElementById(id); };
  var ah = $('hd'), cv = $('hdCv'), g = cv.getContext('2d'), veil = $('hdVeil'), hint = $('hdHint'), A = $('hdA'), B = $('hdB'), bar = $('hdBar');
  function pt(e){ var r = stage.getBoundingClientRect(), s = r.width/1024; return { x:(e.clientX-r.left)/s, y:(e.clientY-r.top)/s }; }

  // ---- sound
  var actx = null, hiss = null, eng = null;
  function ac(){ try { actx = actx || new (window.AudioContext||window.webkitAudioContext)(); } catch(e){} return actx; }
  function beep(f, d, type, vol){ try { var c = ac(), o = c.createOscillator(), e = c.createGain(); o.type = type||'sine'; o.frequency.value = f; e.gain.value = vol||0.1; e.gain.exponentialRampToValueAtTime(0.0001, c.currentTime+d); o.connect(e); e.connect(c.destination); o.start(); o.stop(c.currentTime+d); } catch(e){} }
  function hissSet(v){ try { var c = ac(); if (!hiss) { var n = c.sampleRate, buf = c.createBuffer(1, n, n), dd = buf.getChannelData(0); for (var i=0;i<n;i++) dd[i] = Math.random()*2-1; var s = c.createBufferSource(); s.buffer = buf; s.loop = true; var f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1500; var gn = c.createGain(); gn.gain.value = 0; s.connect(f); f.connect(gn); gn.connect(c.destination); s.start(); hiss = gn; } hiss.gain.setTargetAtTime(v, c.currentTime, 0.06); } catch(e){} }
  function engSet(on){ try { var c = ac(); if (on && !eng) { var gn = c.createGain(); gn.gain.value = 0.009; var lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260; gn.connect(lp); lp.connect(c.destination); var o1 = c.createOscillator(), o2 = c.createOscillator(); o1.type = 'sawtooth'; o2.type = 'triangle'; o1.frequency.value = 58; o2.frequency.value = 117; o1.connect(gn); o2.connect(gn); o1.start(); o2.start(); eng = { g:gn, o:[o1,o2] }; }
      else if (!on && eng) { var e2 = eng; eng = null; e2.g.gain.setTargetAtTime(0, c.currentTime, 0.5); e2.o.forEach(function(o){ o.frequency.setTargetAtTime(10, c.currentTime, 0.6); o.stop(c.currentTime+2.2); }); } } catch(e){} }
  function quiet(){ hissSet(0); engSet(false); }

  var MSG = {
    filter:'המסנן לא נבדק.|לפני שמחברים מים, מציצים במסנן. מסנן סתום מרעיב את המשאבה.',
    coup:'זה מצמד של אוויר.|לכניסת המים מתחבר רק מצמד הפליז. המגולוון שייך לקו האוויר ולא ננעל.',
    nohose:'אין צינור על הכניסה.|קודם מחברים את צינור ההזנה למכונה, ורק אז פותחים ברז.',
    order:'הסדר הפוך.|מהמכונה לדוד, מהדוד חזרה למכונה, ומשם לגלגלת ולאקדח.',
    cable:'הכבל של הדוד לא מחובר.|בלי הכבל למכונה המבער לא יעבוד. מחברים אותו בסטאפ, לא באמצע העבודה.',
    line:'הקו עוד לא סגור.|מחברים את כל הצינורות והאקדח, ורק אז מוציאים אוויר.',
    dryfire:'הדוד נדלק בלי מים זורמים.|מבער על סליל ריק או עומד מרתיח את המים בפנים. קודם זרימה רציפה מהאקדח.',
    oil:'לא נבדק שמן.|בודקים שמן לפני כל התנעה. מנוע בלי שמן נהרס בדקות.',
    fuel:'ברז הדלק סגור.|פותחים ברז דלק ל-ON לפני שמסובבים מפתח.',
    choke:'מנוע קר בלי צ׳וק.|סוגרים צ׳וק, מתניעים, ופותחים אותו בהדרגה כשהמנוע מתחמם.',
    thr:'המצערת על מינימום.|לפני התנעה מעלים מצערת לשליש מהדרך.',
    thmin:'המצערת עוד פתוחה.|לפני כיבוי מורידים מצערת למינימום, ורק אז מפתח.',
    bypass:'מנוע רץ עם הדק סגור.|המשאבה מסתובבת במעקף ומתחממת. הפסקה של יותר מ-3 דקות: מכבים מנוע.',
    stopped:'המים נעצרו והדוד נשאר דולק.|כשהזרימה נעצרת, דבר ראשון מורידים את התרמוסטט לאפס.',
    boilfirst:'המנוע כבה לפני הדוד.|קודם מכבים את הדוד. המנוע הוא האחרון.',
    cool:'הדוד עוד חם.|אחרי כיבוי הדוד ממשיכים להתיז עד שהמים באקדח פושרים, ורק אז מכבים מנוע.',
    press:'נשאר לחץ בקו.|אחרי כיבוי המנוע לוחצים על ההדק עד שהלחץ יורד, ורק אז מפרקים.'
  };
  function has(S, a){ return !a.some(function(k){ return !S.done[k]; }); }
  var TH = { x:835, y:290 }, GUN = { x:880, y:1290 };
  var ST = [
    { name:'חיבור מים', win:'מים מגיעים למשאבה', sc:'sc_sunrise', view:'m_in', thumb:'m_in',
      spots:function(S){ return [ { k:'flt', x:775, y:505, r:105, t:'tap', badge:1 },
          { k:'brass', x:325, y:1245, r:105, t:'pull', dist:170, dir:[0.7,-1], need:function(){ return S.done.flt ? null : MSG.filter; } },
          { k:'zinc', x:650, y:1240, r:100, t:'tap', on:!S.done.brass, need:function(){ return MSG.coup; } },
          { k:'tap', x:130, y:110, r:105, t:'turn', deg:200, need:function(){ return S.done.brass ? null : MSG.nohose; } } ]; },
      draw:function(S){ inlet(S); },
      end:function(S){ return S.done.tap && S.now-S.tAt > 1100; } },
    { name:'קו הלחץ והכבל', win:'הכול מחובר לפי הסדר', sc:'sc_hall', view:'m_set', thumb:'m_set',
      spots:function(S){ var ord = function(k){ return function(){ return S.done[k] ? null : MSG.order; }; };
        return [ { k:'h1', x:490, y:400, r:92, t:'pull', dist:150, dir:[1,0.5] },
          { k:'h2', x:775, y:612, r:88, t:'pull', dist:150, dir:[-1,-0.3], need:ord('h1') },
          { k:'reel', x:400, y:1120, r:92, t:'pull', dist:150, dir:[0,-1], need:ord('h2') },
          { k:'gun', x:150, y:1320, r:105, t:'pull', dist:150, dir:[0.8,-0.6], need:ord('reel') },
          { k:'cab', x:895, y:320, r:92, t:'pull', dist:150, dir:[-1,0.1] } ]; },
      draw:function(S){ lines(S); },
      end:function(S){ return has(S, ['h1','h2','reel','gun','cab']); } },
    { name:'הוצאת אוויר', win:'זרימה רציפה, בלי אוויר בקו', sc:'h_pool', view:'m_boil', thumb:'m_boil',
      spots:function(S){ return [ { k:'air', x:GUN.x, y:GUN.y, r:125, t:'hold', ms:3600, hiss:0.06, prog:function(f){ S.af = f; spray(S, f < 0.7 && Math.sin(S.now/70) > 0 ? 0 : 1); } },
          { k:'thx', x:TH.x, y:TH.y, r:105, t:'tap', need:function(){ return MSG.dryfire; } } ]; },
      draw:function(S){ boil(S); if (S.af) chip(S.af < 0.7 ? 'יוצא אוויר…' : 'זרימה רציפה', 400, 1440, 380); },
      end:function(S){ return S.done.air; } },
    { name:'התנעת ההונדה', win:'המנוע רץ חלק', sc:'sc_walk', view:'m_eng', thumb:'m_eng',
      spots:function(S){ return [ { k:'oil', x:190, y:1100, r:100, t:'tap', badge:1 },
          { k:'fuel', x:120, y:692, r:80, t:'tap', badge:1 },
          { k:'chk', x:115, y:572, r:80, t:'pull', dist:110, dir:[1,0] },
          { k:'thr', x:600, y:590, r:88, t:'pull', dist:120, dir:[-1,0] },
          { k:'key', x:935, y:680, r:100, t:'turn', deg:70, need:function(){ return !S.done.oil ? MSG.oil : (!S.done.fuel ? MSG.fuel : (!S.done.chk ? MSG.choke : (!S.done.thr ? MSG.thr : null))); }, fn:function(){ S.kAt = S.now; engSet(true); } },
          { k:'chk2', x:115, y:572, r:80, t:'pull', dist:110, dir:[-1,0], on:!!S.done.key && S.now-S.kAt > 1400 } ]; },
      draw:function(S){ engine(S); },
      end:function(S){ return S.done.chk2; } },
    { name:'הדלקת הדוד ועבודה', win:'מים חמים, והציוד מוגן', sc:'m_work', view:'m_boil', thumb:'m_work', engine:1,
      spots:function(S){ return [ { k:'flow', x:GUN.x, y:GUN.y, r:125, t:'hold', ms:2200, hiss:0.08, prog:function(){ spray(S, 1); } },
          { k:'th', x:TH.x, y:TH.y, r:105, t:'turn', deg:90, need:function(){ return S.done.flow ? null : MSG.dryfire; }, fn:function(){ S.hAt = S.now; } },
          { k:'off', x:TH.x, y:TH.y, r:115, t:'tap', on:!!S.cut, fn:function(){ S.offAt = S.now; } },
          { k:'stopEng', x:300, y:1300, r:110, t:'tap', on:!!S.done.off && S.now-S.offAt > 900, fn:function(){ engSet(false); S.seAt = S.now; } },
          { k:'leave', x:700, y:1300, r:110, t:'tap', on:!!S.done.off && S.now-S.offAt > 900 && !S.done.stopEng, need:function(){ return MSG.bypass; } } ]; },
      draw:function(S){ boil(S);
        if (S.hAt && !S.cut) { spray(S, 1, 1); if (S.now-S.hAt > 3200) { S.cut = S.now; beep(180,.3,'sawtooth',.12); } }
        if (S.cut && !S.done.off) { var f = (S.now-S.cut)/4500; chip('המים נעצרו!', 512, 150, 420); g.strokeStyle = '#c9553b'; g.lineWidth = 16; g.lineCap = 'round'; g.beginPath(); g.arc(TH.x, TH.y, 128, -Math.PI/2, -Math.PI/2+Math.min(1, f)*6.283); g.stroke(); if (f >= 1) fail(MSG.stopped); }
        if (S.done.off && S.now-S.offAt > 900 && !S.done.stopEng) { chip('הפסקה של 10 דקות', 512, 150, 460); choice(300, 1300, 0); choice(700, 1300, 1); } },
      end:function(S){ return S.done.stopEng && S.now-S.seAt > 700; } },
    { name:'כיבוי תקין', win:'כבוי, קר, ובלי לחץ', sc:'sc_sunset', view:'m_boil', thumb:'m_set', engine:1, bar:['m_boil','m_eng'], hot:1,
      spots:function(S){ return [ { k:'toff', v:'m_boil', x:TH.x, y:TH.y, r:105, t:'turn', deg:90 },
          { k:'cool', v:'m_boil', x:GUN.x, y:GUN.y, r:125, t:'hold', ms:4200, hiss:0.08, on:!!S.done.toff, prog:function(f){ S.cf = f; spray(S, 1, f < 0.6); } },
          { k:'thm', v:'m_eng', x:600, y:590, r:88, t:'pull', dist:120, dir:[1,0] },
          { k:'koff', v:'m_eng', x:935, y:680, r:100, t:'turn', deg:70, need:function(){ return !S.done.toff ? MSG.boilfirst : (!S.done.cool ? MSG.cool : (S.done.thm ? null : MSG.thmin)); }, fn:function(){ engSet(false); } },
          { k:'rel', v:'m_boil', x:GUN.x, y:GUN.y, r:125, t:'hold', ms:1500, hiss:0.05, on:!!S.done.koff, prog:function(f){ S.rf = f; if (f < 0.8) spray(S, 1-f); } },
          { k:'fcl', v:'m_eng', x:120, y:692, r:80, t:'tap', on:!!S.done.koff, need:function(){ return S.done.rel ? null : MSG.press; } } ]; },
      draw:function(S){ if (S.view === 'm_boil') { boil(S); if (S.done.toff && !S.done.cool) chip(S.cf > 0.6 ? 'המים פושרים' : 'מתיזים עד שמתקרר…', 512, 190, 440); if (S.done.koff && !S.done.rel) chip('משחררים לחץ', 512, 190, 360); }
        else engine(S); },
      end:function(S){ return S.done.fcl; } }
  ];
  var SUB = ['מסנן, מצמד הפליז, ואז ברז.', 'מכונה, דוד, חזרה למכונה, גלגלת, אקדח. וכבל.', 'מנוע כבוי. לוחצים על ההדק עד זרימה רציפה.', 'שמן, דלק, צ׳וק, מצערת לשליש. מפתח עד 5 שניות, ואז מחכים 10.', 'קודם זרימה, אחר כך תרמוסטט. נעצרו המים? דוד לאפס.', 'דוד, מתיזים עד מים פושרים, מצערת, מפתח, לחץ, דלק.'];
  var BI = ['m_in','m_set','m_boil','m_eng','m_work','m_set'];
  var N = ST.length, DONE = {};
  try { DONE = JSON.parse(localStorage.getItem('karberHDone') || '{}') || {}; } catch(e){}
  var I = -1, S = null, raf = 0;
  function cur(){ return S; }

  function stop(){ if (raf) cancelAnimationFrame(raf); raf = 0; quiet(); }
  function clearVeil(){ veil.classList.remove('on','scene'); veil.innerHTML = ''; }
  var EP = 0;
  function showMenu(){ EP++;
    if (window.KBbriefHide) KBbriefHide(); stop(); clearVeil(); S = null;
    var h = ''; ST.forEach(function(s, i){ h += '<button class="hl' + (DONE[i] ? ' done' : '') + '" data-i="' + i + '" style="left:' + (1024-48-290-(i%3)*319) + 'px;top:' + (400 + Math.floor(i/3)*362) + 'px;background-image:url(assets/' + s.thumb + '.jpg)"><b>' + (i+1) + '</b><span>' + s.name + '</span></button>'; });
    $('hdLs').innerHTML = h;
    Array.prototype.forEach.call(document.querySelectorAll('.hl'), function(b){ b.addEventListener('click', function(){ start(+b.getAttribute('data-i')); }); });
    ['hub','home','tp','pk','fm','ah','hd'].forEach(function(id){ var el = $(id); if (el) el.style.display = 'none'; });
    ah.style.display = 'block'; $('hdMenu').style.display = 'block';
  }
  function setView(S0, v, instant){
    if (S0.view === v && !instant) return; S0.view = v; S0.act = null;
    if (instant) { A.src = 'assets/' + v + '.jpg'; A.style.opacity = 1; B.style.opacity = 0; S0.top = A; }
    else { var nx = S0.top === A ? B : A, old = S0.top; nx.src = 'assets/' + v + '.jpg'; nx.style.opacity = 1; old.style.opacity = 0; S0.top = nx; beep(420, .08, 'triangle', .05); }
    Array.prototype.forEach.call(bar.children, function(b){ b.classList.toggle('on', b.getAttribute('data-v') === v); });
  }
  function start(i){ EP++;
    I = i; var s = ST[i]; clearVeil(); stop(); $('hdMenu').style.display = 'none';
    $('hdLab').textContent = (i+1) + '/' + N + '  ' + s.name;
    S = { done:{}, acc:{}, rot:{}, parts:[], badge:[], act:null, over:false, now:performance.now(), last:performance.now(), top:A, flash:0, fanV:s.fan0 === 0 ? 0 : 1, fanA:0, size:Math.floor(Math.random()*3), taped:i === 7 };
    hint.style.display = 'none'; hint.classList.remove('go'); bar.style.display = s.bar ? 'flex' : 'none';
    if (s.bar) { bar.innerHTML = s.bar.map(function(v){ return '<button data-v="' + v + '" style="background-image:url(assets/' + v + '.jpg)"></button>'; }).join('');
      Array.prototype.forEach.call(bar.children, function(b){ b.addEventListener('click', function(){ if (S && !S.over) setView(S, b.getAttribute('data-v')); }); }); }
    setView(S, s.view, true); if (s.kind) initCoil(s.kind);
    raf = requestAnimationFrame(loop);
    if (window.KBbrief) { KBbrief({ key:'m'+i, img:'assets/'+BI[i]+'.jpg', n:(i+1)+' / '+N, title:s.name, sub:SUB[i] }, null); if (s.engine) { if (KBbriefOn()) S.engWait = true; else engSet(true); } }
    else if (s.engine) engSet(true);
  }
  function fail(msg){
    if (!S || S.over) return; S.over = true; S.act = null; S.pp = null; quiet(); var p = msg.split('|'), i = I, ep = EP;
    beep(110,.22,'sawtooth',.16); try { if (navigator.vibrate) navigator.vibrate(120); } catch(e){}
    setTimeout(function(){ if (I !== i || EP !== ep) return; hint.style.display = 'none'; veil.classList.remove('scene');
      veil.innerHTML = '<div class="card"><div class="bar"></div><svg class="ico" viewBox="0 0 150 150"><path d="M75 16 L138 128 L12 128 Z" fill="#ffca1e" stroke="#3a2e22" stroke-width="7" stroke-linejoin="round"/><path d="M75 56 L75 94" stroke="#3a2e22" stroke-width="11" stroke-linecap="round"/><circle cx="75" cy="111" r="6.5" fill="#3a2e22"/></svg><p>' + p[0] + '</p><div class="fix"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="#5f9a4a"/><path d="M18 31 L27 40 L43 21" fill="none" stroke="#fbf6ec" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' + p[1] + '</span></div><button class="retry"><span>נסה שוב</span></button></div>';
      veil.classList.add('on'); veil.querySelector('button').onclick = function(){ start(i); }; }, 450);
  }
  function win(){
    if (!S || S.over) return; S.over = true; S.act = null; S.pp = null; quiet(); var ep = EP, i = I, s = ST[i]; DONE[i] = 1; try { localStorage.setItem('karberHDone', JSON.stringify(DONE)); } catch(e){}
    [660,880,1320].forEach(function(f, k){ setTimeout(function(){ beep(f,.22,'triangle',.12); }, k*130); });
    setTimeout(function(){ if (I !== i || EP !== ep) return; hint.style.display = 'none'; veil.classList.add('scene');
      veil.innerHTML = '<img class="scimg" src="assets/' + s.sc + '.jpg" alt=""><div class="scbar">' + OKSVG + '<b>' + s.win + '</b><button data-k="r">שוב</button>' + (i < N-1 ? '<button class="n" data-k="n">הבא</button>' : '<button class="n" data-k="m">סיום</button>') + '</div>';
      veil.classList.add('on');
      veil.querySelector('[data-k=r]').onclick = function(){ start(i); };
      var nb = veil.querySelector('[data-k=n]'); if (nb) nb.onclick = function(){ start(i+1); };
      var mb = veil.querySelector('[data-k=m]'); if (mb) mb.onclick = showMenu; }, 900);
  }

  // ---- drawing helpers
  function rr(x, y, w, h, r){ g.beginPath(); g.moveTo(x+r, y); g.arcTo(x+w, y, x+w, y+h, r); g.arcTo(x+w, y+h, x, y+h, r); g.arcTo(x, y+h, x, y, r); g.arcTo(x, y, x+w, y, r); g.closePath(); }
  function text(s, x, y, size, col, rtl){ g.font = '700 ' + size + 'px Heebo, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = rtl ? 'rtl' : 'ltr'; g.fillStyle = col; g.fillText(s, x, y); }
  function arrow(x, y, dx, dy, len){ var L = Math.hypot(dx,dy) || 1; dx /= L; dy /= L; var ex = x+dx*len, ey = y+dy*len; g.beginPath(); g.moveTo(x,y); g.lineTo(ex,ey); g.moveTo(ex-dx*22-dy*16, ey-dy*22+dx*16); g.lineTo(ex,ey); g.lineTo(ex-dx*22+dy*16, ey-dy*22-dx*16); g.stroke(); }
  function imgPatch(sx, sy, sw, sh, dx, dy, dw, dh){ var im = S.top, k = (im.naturalWidth || 1024)/1024; try { g.drawImage(im, sx*k, sy*k, sw*k, sh*k, dx, dy, dw, dh); } catch(e){} }
  function path(pts){ g.beginPath(); pts.forEach(function(p, i){ if (i) g.lineTo(p.x,p.y); else g.moveTo(p.x,p.y); }); }
  function hose(pts, col, w){ g.lineCap = 'round'; g.lineJoin = 'round'; g.save(); g.translate(6, 9); g.strokeStyle = 'rgba(40,30,20,.2)'; g.lineWidth = w+8; path(pts); g.stroke(); g.restore();
    g.strokeStyle = '#2b3a52'; g.lineWidth = w+8; path(pts); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.stroke();
    g.save(); g.translate(-3,-4); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = w*0.22; path(pts); g.stroke(); g.restore(); }
  function bez(a, c, b){ var o = []; for (var i=0;i<=24;i++){ var t = i/24, u = 1-t; o.push({ x:u*u*a.x+2*u*t*c.x+t*t*b.x, y:u*u*a.y+2*u*t*c.y+t*t*b.y }); } return o; }
  function swivel(x, y, r){ g.fillStyle = '#c9cbc8'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; g.beginPath(); for (var i=0;i<6;i++){ var a = i*Math.PI/3; g.lineTo(x+r*Math.cos(a), y+r*Math.sin(a)); } g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#3a2e22'; g.beginPath(); g.arc(x, y, r*0.38, 0, 6.3); g.fill(); }
  function brass(x, y, r){ g.fillStyle = '#c9a14a'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; g.beginPath(); for (var i=0;i<6;i++){ var a = i*Math.PI/3+0.52; g.lineTo(x+r*Math.cos(a), y+r*Math.sin(a)); } g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#e5c877'; g.beginPath(); g.arc(x, y, r*0.68, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = '#3a2e22'; g.beginPath(); g.arc(x, y, r*0.42, 0, 6.3); g.fill(); }
  function fanIcon(x, y, ang, ok){ g.fillStyle = 'rgba(251,246,236,.95)'; g.strokeStyle = '#3a2e22'; g.lineWidth = 7; g.beginPath(); g.arc(x, y, 78, 0, 6.3); g.fill(); g.stroke();
    g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = ok ? '#5f9a4a' : '#3a2e22'; for (var i=0;i<3;i++){ g.rotate(2.094); g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(46,-30,56,6); g.quadraticCurveTo(30,22,0,0); g.fill(); } g.restore();
    g.fillStyle = '#ffca1e'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 13, 0, 6.3); g.fill(); g.stroke(); }

  function tick(x, y){ g.fillStyle = '#5f9a4a'; g.strokeStyle = '#3a2e22'; g.lineWidth = 6; g.beginPath(); g.arc(x, y, 30, 0, 6.3); g.fill(); g.stroke(); g.strokeStyle = '#fbf6ec'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(x-13, y+1); g.lineTo(x-4, y+11); g.lineTo(x+14, y-9); g.stroke(); }
  function spray(S0, a, hot){ if (!a) return; for (var i=0;i<3;i++) S0.parts.push({ x:130+(Math.random()-0.5)*40, y:1440+(Math.random()-0.5)*30, vx:-3-Math.random()*4, vy:(Math.random()-0.5)*5, a:0.7*a, s:6+Math.random()*8, c:hot ? '250,244,236' : '200,228,245', life:hot ? 900 : 500, grow:hot ? 14 : 60 }); }
  function inlet(S0){
    if (S0.done.brass) { g.save(); g.beginPath(); g.rect(0, 1130, 420, 200); g.clip(); imgPatch(430, 1330, 420, 200, 0, 1130, 420, 200); g.restore();
      hose(bez({ x:160, y:700 }, { x:420, y:1150 }, { x:775, y:770 }), 'rgba(226,232,236,.95)', 30); g.fillStyle = '#d2a64a'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; rr(745, 742, 60, 46, 10); g.fill(); g.stroke(); }
    if (S0.done.tap) { if (!S0.tAt) S0.tAt = S0.now; var w = Math.min(1, (S0.now-S0.tAt)/1000); g.strokeStyle = 'rgba(110,170,215,' + (0.55*w).toFixed(2) + ')'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); var p = bez({ x:160, y:700 }, { x:420, y:1150 }, { x:775, y:770 }), n = Math.floor(w*24); g.moveTo(p[0].x, p[0].y); for (var i=1;i<=n;i++) g.lineTo(p[i].x, p[i].y); g.stroke(); tick(130, 110); }
  }
  function lines(S0){ var B = '#2f6fb8';
    if (S0.done.h1) hose(bez({ x:505, y:395 }, { x:640, y:520 }, { x:700, y:590 }), B, 20);
    if (S0.done.h2) hose(bez({ x:775, y:612 }, { x:640, y:700 }, { x:500, y:440 }), B, 20);
    if (S0.done.reel) hose(bez({ x:400, y:1120 }, { x:300, y:800 }, { x:470, y:455 }), B, 20);
    if (S0.done.gun) hose(bez({ x:95, y:1345 }, { x:60, y:1150 }, { x:330, y:1060 }), B, 20);
    if (S0.done.cab) hose(bez({ x:895, y:340 }, { x:640, y:200 }, { x:300, y:300 }), '#2a2622', 12);
  }
  function knob(on){ g.save(); g.translate(TH.x, TH.y); g.fillStyle = '#2a2622'; g.strokeStyle = '#111'; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 44, 0, 6.3); g.fill(); g.stroke(); g.rotate(on ? 1.57 : 0); g.strokeStyle = '#fbf6ec'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -10); g.lineTo(0, -36); g.stroke(); g.restore(); }
  function boil(S0){ var s = ST[I], on = s.hot ? !S0.done.toff : (!!S0.done.th && !S0.done.off); knob(on);
    if (on) { var pu = 0.5+0.5*Math.sin(S0.now/200); g.fillStyle = 'rgba(232,118,44,' + (0.55+0.3*pu).toFixed(2) + ')'; g.beginPath(); g.ellipse(335, 1010, 40+8*pu, 28, 0, 0, 6.3); g.fill(); if (Math.random() < 0.3) S0.parts.push({ x:505+(Math.random()-0.5)*50, y:40, vx:(Math.random()-0.5), vy:-1.5, a:0.35, s:14, c:'120,112,104', life:1400, grow:20 }); }
  }
  function engine(S0){ var s = ST[I], off = !!s.hot;
    if (S0.done.chk && !S0.done.chk2 && !off) { g.fillStyle = '#b9bcbc'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; rr(150, 548, 120, 44, 14); g.fill(); g.stroke(); }
    if (S0.done.thr && !off) { g.fillStyle = '#b9bcbc'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; rr(400, 566, 150, 34, 12); g.fill(); g.stroke(); }
    var run = off ? !S0.done.koff : !!S0.done.key;
    if (run) { g.save(); g.translate((Math.random()-0.5)*5, (Math.random()-0.5)*5); g.strokeStyle = 'rgba(58,46,34,.35)'; g.lineWidth = 6; g.beginPath(); g.arc(610, 930, 250, 0, 6.3); g.stroke(); g.restore(); if (Math.random() < 0.25) S0.parts.push({ x:120, y:160, vx:-1, vy:-1.5, a:0.3, s:12, c:'120,112,104', life:1200, grow:22 }); }
    if (S0.done.key && !S0.done.chk2 && !off && S0.now-S0.kAt > 1400) chip('מחזירים צ׳וק', 512, 1440, 360);
  }
  function choice(x, y, run){ g.fillStyle = 'rgba(251,246,236,.97)'; g.strokeStyle = '#3a2e22'; g.lineWidth = 7; g.beginPath(); g.arc(x, y, 104, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = '#c9402f'; rr(x-52, y-30, 104, 74, 16); g.fill(); g.stroke(); g.fillStyle = '#efe9dc'; rr(x-36, y-62, 72, 36, 10); g.fill(); g.stroke();
    if (run) { g.strokeStyle = '#3a2e22'; g.lineWidth = 6; g.lineCap = 'round'; for (var i=0;i<3;i++){ g.beginPath(); g.arc(x+66, y-10+i*4, 16+i*13, -0.7, 0.7); g.stroke(); } text('רץ', x, y+74, 30, '#3a2e22', true); }
    else { g.strokeStyle = '#3a2e22'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(x-62, y-70); g.lineTo(x+62, y+54); g.stroke(); text('כבוי', x, y+74, 30, '#3a2e22', true); } }
  function chip(s, x, y, w){ g.fillStyle = 'rgba(251,246,236,.95)'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; rr(x-w/2, y-36, w, 72, 36); g.fill(); g.stroke(); text(s, x, y+2, 38, '#3a2e22', true); }

  // ---- picture stages: gestures on hot spots
  function spots(){ var s = ST[I]; return s.spots(S).filter(function(sp){ return (!sp.v || sp.v === S.view) && !S.done[sp.k] && sp.on !== false; }); }
  function complete(sp){ S.done[sp.k] = 1; S.act = null; hissSet(0); beep(700,.1,'triangle',.1); try { if (navigator.vibrate) navigator.vibrate(30); } catch(e){}
    if (sp.badge) S.badge.push({ x:sp.x, y:sp.y, v:sp.v || S.view }); if (sp.fn) sp.fn(); }
  function drawParts(dt){ for (var i=S.parts.length-1; i>=0; i--){ var q = S.parts[i]; q.x += q.vx*dt/16; q.y += q.vy*dt/16; q.vy += (q.gv || 0)*dt/16; q.a -= dt/(q.life || 900); q.s += dt/(q.grow || 40); if (q.a <= 0) { S.parts.splice(i,1); continue; } g.fillStyle = 'rgba(' + (q.c || '255,255,255') + ',' + q.a.toFixed(2) + ')'; g.beginPath(); g.arc(q.x, q.y, q.s, 0, 6.3); g.fill(); } }
  function drawPics(dt){
    var s = ST[I]; g.clearRect(0,0,1024,1536);
    if (s.fan) { var tv = 1; if (I === 1) tv = S.fanOff ? 0 : 1; if (I === 7) tv = S.fanOn ? 1 : 0; S.fanV += (tv-S.fanV)*Math.min(1, dt/700); S.fanA += S.fanV*dt/60; }
    if (s.draw) s.draw(S);
    var t = S.now/1000, list = S.over ? [] : spots();
    list.forEach(function(sp){ var r = sp.r, act = S.act && S.act.sp.k === sp.k, pu = 0.5+0.5*Math.sin(t*4);
      g.lineCap = 'round'; g.strokeStyle = 'rgba(58,46,34,.55)'; g.lineWidth = 12; g.beginPath(); g.arc(sp.x, sp.y, r*(0.82+0.06*pu), 0, 6.3); g.stroke();
      g.strokeStyle = 'rgba(255,202,30,' + (0.75+0.25*pu) + ')'; g.lineWidth = 7; g.stroke();
      g.strokeStyle = '#fbf6ec'; g.lineWidth = 7;
      if (sp.t === 'turn') { var a0 = t*2.2; g.beginPath(); g.arc(sp.x, sp.y, r*0.5, a0, a0+4.2); g.stroke(); var ex = sp.x+r*0.5*Math.cos(a0+4.2), ey = sp.y+r*0.5*Math.sin(a0+4.2); g.beginPath(); g.arc(ex, ey, 9, 0, 6.3); g.fillStyle = '#fbf6ec'; g.fill(); }
      else if (sp.t === 'pull') { if (!act) { var d = sp.dir || [0,1], o = 12*pu, L = Math.hypot(d[0],d[1]) || 1; g.strokeStyle = '#3a2e22'; g.lineWidth = 13; arrow(sp.x+d[0]/L*o-d[0]/L*r*0.25, sp.y+d[1]/L*o-d[1]/L*r*0.25, d[0], d[1], r*0.55); g.strokeStyle = '#fbf6ec'; g.lineWidth = 7; arrow(sp.x+d[0]/L*o-d[0]/L*r*0.25, sp.y+d[1]/L*o-d[1]/L*r*0.25, d[0], d[1], r*0.55); } }
      else if (sp.t === 'hold') { g.beginPath(); g.arc(sp.x, sp.y, r*0.2+5*pu, 0, 6.3); g.fillStyle = '#fbf6ec'; g.fill(); }
      else if (sp.icon === 'cam') { g.fillStyle = '#fbf6ec'; g.strokeStyle = '#3a2e22'; g.lineWidth = 6; g.beginPath(); g.arc(sp.x, sp.y, r*0.7, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = '#3a2e22'; rr(sp.x-36, sp.y-22, 72, 50, 10); g.fill(); g.fillRect(sp.x-14, sp.y-32, 28, 14); g.fillStyle = '#fbf6ec'; g.beginPath(); g.arc(sp.x, sp.y+3, 15, 0, 6.3); g.fill(); }
      else { g.beginPath(); g.arc(sp.x, sp.y, 12+4*pu, 0, 6.3); g.fillStyle = '#fbf6ec'; g.fill(); }
      var f = sp.t === 'hold' ? (S.acc[sp.k] || 0)/sp.ms : (sp.t === 'turn' ? Math.abs(S.rot[sp.k] || 0)/sp.deg : 0);
      if (f > 0) { g.strokeStyle = '#5f9a4a'; g.lineWidth = 14; g.beginPath(); g.arc(sp.x, sp.y, r*0.85, -Math.PI/2, -Math.PI/2+f*6.283); g.stroke(); } });
    if (S.act && S.act.sp.t === 'pull') { var sp = S.act.sp, o2 = S.act.off || { x:0, y:0 }, r2 = sp.r*0.8; g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 20; g.shadowOffsetY = 10; g.beginPath(); g.arc(sp.x+o2.x, sp.y+o2.y, r2, 0, 6.3); g.fillStyle = '#000'; g.fill(); g.restore();
      g.save(); g.beginPath(); g.arc(sp.x+o2.x, sp.y+o2.y, r2, 0, 6.3); g.clip(); imgPatch(sp.x-r2, sp.y-r2, r2*2, r2*2, sp.x+o2.x-r2, sp.y+o2.y-r2, r2*2, r2*2); g.restore(); g.strokeStyle = '#fbf6ec'; g.lineWidth = 6; g.beginPath(); g.arc(sp.x+o2.x, sp.y+o2.y, r2, 0, 6.3); g.stroke(); }
    S.badge.forEach(function(b){ if (b.v && b.v !== S.view) return; g.fillStyle = '#5f9a4a'; g.strokeStyle = '#3a2e22'; g.lineWidth = 6; g.beginPath(); g.arc(b.x, b.y, 34, 0, 6.3); g.fill(); g.stroke(); g.strokeStyle = '#fbf6ec'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(b.x-14, b.y+1); g.lineTo(b.x-4, b.y+12); g.lineTo(b.x+15, b.y-10); g.stroke(); });
    drawParts(dt);
    if (s.fan) { var ok = I === 1 ? (S.fanOff && S.fanV < 0.05) : (I === 7 ? (S.fanOn && S.now-S.fanOn > 4200) : false); fanIcon(118, 250, S.fanA, ok);
      if (I === 7 && S.fanOn && !ok) { g.strokeStyle = '#ffca1e'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.arc(118, 250, 92, -Math.PI/2, -Math.PI/2+Math.min(1, (S.now-S.fanOn)/4200)*6.283); g.stroke(); } }
    if (S.act && S.act.sp.t === 'hold') { var h = S.act.sp; S.acc[h.k] = (S.acc[h.k] || 0) + dt; var f2 = Math.min(1, S.acc[h.k]/h.ms); if (h.hiss) hissSet(h.hiss); if (h.prog) h.prog(f2); if (f2 >= 1) complete(h); }
    if (!S.over && s.end(S)) win();
  }

  // ---- floor stages: grime, foam and water drawn over the top-down floor picture
  var CR = { x:150, y:110, w:724, h:1210 }, GC = 8, GR = 10, CW = 90.5, CH = 121;
  function initCoil(kind){ S.d = []; S.f = []; S.w = []; S.nz = []; for (var i=0;i<GC*GR;i++){ S.d[i] = kind === 'frinse' ? 0.4 : 1; S.f[i] = kind === 'ffoam' ? 0 : 1; S.w[i] = 0; var n = []; for (var k=0;k<14;k++) n.push(Math.random()); S.nz[i] = n; }
    S.ph = 0; S.pp = null; S.cyc = 1; S.noz = 0; }
  function onCoil(p){ return p && p.x > CR.x-40 && p.x < CR.x+CR.w+40 && p.y > CR.y-40 && p.y < CR.y+CR.h+40; }
  function near(p, R, fn){ for (var r=0;r<GR;r++) for (var c=0;c<GC;c++){ var cx = CR.x+c*CW+CW/2, cy = CR.y+r*CH+CH/2; if (Math.hypot(cx-p.x, cy-p.y) < R) fn(r*GC+c, r, c); } }
  function setHint(s, go){ if (hint.textContent !== s) hint.textContent = s; hint.classList.toggle('go', !!go); hint.style.display = S.over || (window.KBbriefOn && KBbriefOn()) ? 'none' : 'block'; }
  function edge(c){ return c === 0 || c === GC-1; }
  function drawCoil(dt){
    var s = ST[I], k = s.kind, t = S.now/1000, i, r, c; g.clearRect(0,0,1024,1536);
    for (r=0;r<GR;r++) for (c=0;c<GC;c++){ i = r*GC+c; var x = CR.x+c*CW, y = CR.y+r*CH, d = S.d[i], n = S.nz[i]; if (d < 0.02) continue;
      g.fillStyle = 'rgba(96,78,56,' + (0.5*d).toFixed(2) + ')'; g.fillRect(x, y, CW+1, CH+1);
      g.fillStyle = 'rgba(70,54,38,' + (0.42*d).toFixed(2) + ')'; for (var j=0;j<3;j++){ g.beginPath(); g.ellipse(x+n[j*2]*CW, y+n[j*2+1]*CH, 12+n[j]*20, 10+n[j+3]*18, n[j+5]*3, 0, 6.3); g.fill(); }
      if (c === 2 || c === 5) { g.fillStyle = 'rgba(30,28,26,' + (0.6*d).toFixed(2) + ')'; g.fillRect(x+18+n[6]*10, y, 16, CH+1); g.fillRect(x+48+n[7]*10, y, 12, CH+1); } }
    for (r=0;r<GR;r++) for (c=0;c<GC;c++){ i = r*GC+c; var w = S.w[i]; if (w > 0.03) { g.fillStyle = 'rgba(120,165,200,' + (0.4*w).toFixed(2) + ')'; g.fillRect(CR.x+c*CW, CR.y+r*CH, CW+1, CH+1); g.fillStyle = 'rgba(255,255,255,' + (0.35*w).toFixed(2) + ')'; g.beginPath(); g.ellipse(CR.x+c*CW+S.nz[i][0]*CW, CR.y+r*CH+S.nz[i][1]*CH, 26, 9, 0.3, 0, 6.3); g.fill(); }
      var f = S.f[i]; if (f < 0.03) continue; var x2 = CR.x+c*CW, y2 = CR.y+r*CH, n2 = S.nz[i], grey = k !== 'ffoam' && S.d[i] < 0.9;
      g.fillStyle = (grey ? 'rgba(214,208,196,' : 'rgba(250,251,250,') + (0.92*f).toFixed(2) + ')'; g.fillRect(x2, y2, CW+1, CH+1);
      g.strokeStyle = 'rgba(150,165,178,' + (0.5*f).toFixed(2) + ')'; g.lineWidth = 2.5; for (var b=0;b<5;b++){ g.beginPath(); g.arc(x2+n2[b]*CW, y2+n2[b+5]*CH, 7+n2[b+8]*14, 0, 6.3); g.stroke(); } }
    if (k === 'ffoam') {
      if (!S.t0) { var msg = 'מקציפים מהרחוק לקרוב'; if (S.tb && S.now-S.tb < 900) msg = 'מתחילים מהקצה הרחוק';  setHint(msg, false);
        if (S.pp && onCoil(S.pp) && !S.over) { var any = false, bl = false; hissSet(0.05); near(S.pp, 150, function(ix, rw){ if (S.f[ix] >= 1) return; if (rw === 0 || S.f[ix-GC] > 0.5) { S.f[ix] = Math.min(1, S.f[ix]+dt/110); any = true; } else bl = true; }); if (bl && !any) S.tb = S.now;
          for (i=0;i<2;i++) S.parts.push({ x:S.pp.x+(Math.random()-0.5)*150, y:S.pp.y+(Math.random()-0.5)*150, vx:(Math.random()-0.5)*2, vy:0.4, a:0.8, s:8+Math.random()*10, life:500 }); tool(S.pp, 3);
          if (!S.f.some(function(v){ return v < 0.9; })) { S.t0 = S.now; S.pp = null; hissSet(0); beep(700,.1,'triangle',.1); } } else hissSet(0); }
      else { var T = (S.now-S.t0)/1000*1.7, inW = T >= 10 && T <= 15; setHint(inW ? 'עכשיו ממשיכים' : (T < 10 ? 'נותנים לחומר לעבוד…' : 'מהר, הקצף מתייבש'), inW);
        var cx = 512, cy = 520, R = 150, a0 = -Math.PI/2, sc = 6.283/20; g.fillStyle = 'rgba(251,246,236,.96)'; g.strokeStyle = '#3a2e22'; g.lineWidth = 7; g.beginPath(); g.arc(cx, cy, R+22, 0, 6.3); g.fill(); g.stroke();
        g.lineCap = 'butt'; g.strokeStyle = '#e6d9c3'; g.lineWidth = 24; g.beginPath(); g.arc(cx, cy, R-10, 0, 6.3); g.stroke(); g.strokeStyle = '#5f9a4a'; g.beginPath(); g.arc(cx, cy, R-10, a0+10*sc, a0+15*sc); g.stroke();
        var ha = a0+Math.min(20, T)*sc; g.strokeStyle = '#3a2e22'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx+(R-34)*Math.cos(ha), cy+(R-34)*Math.sin(ha)); g.stroke();
        g.fillStyle = 'rgba(251,246,236,.96)'; rr(cx-100, cy+36, 200, 62, 20); g.fill(); text(Math.floor(T) + ' דק׳', cx, cy+68, 44, '#3a2e22', true);
        var pu = 0.5+0.5*Math.sin(t*5); g.fillStyle = inW ? '#5f9a4a' : '#ffca1e'; g.strokeStyle = '#3a2e22'; g.lineWidth = 7; g.beginPath(); g.arc(512, 900, 104+(inW ? 8*pu : 0), 0, 6.3); g.fill(); g.stroke();
        g.fillStyle = inW ? '#fbf6ec' : '#3a2e22'; g.beginPath(); g.moveTo(482, 850); g.lineTo(562, 900); g.lineTo(482, 950); g.closePath(); g.fill();
        if (T > 19 && !S.over) fail(MSG.dry); }
    }
    else if (k === 'scrub') {
      var m2 = S.ph === 0 ? 'מכונה: עוברים על מרכז הרחוב' : 'מברשת: בין העמודים, בצדדים'; if (S.eb && S.now-S.eb < 1000) m2 = 'המכונה לא נכנסת בין העמודים'; setHint(m2, false);
      if (S.pp && onCoil(S.pp) && !S.over) { var p = S.pp, hitE = false, hit = false; hissSet(0.04);
        near(p, S.ph === 0 ? 125 : 105, function(ix, rw, cl){ if (S.d[ix] < 0.5) return; if (S.ph === 0) { if (edge(cl)) hitE = true; else { S.d[ix] = Math.max(0.4, S.d[ix]-dt/160); hit = true; } } else if (edge(cl)) { S.d[ix] = Math.max(0.4, S.d[ix]-dt/160); hit = true; } });
        if (S.ph === 0 && hitE && !hit) S.eb = S.now;
        tool(p, S.ph === 0 ? 4 : 0);
        var left = function(e){ for (var q=0;q<GC*GR;q++) if (edge(q%GC) === e && S.d[q] > 0.5) return true; return false; };
        if (S.ph === 0 && !left(false)) { S.ph = 1; S.pp = null; hissSet(0); beep(700,.1,'triangle',.1); } else if (S.ph === 1 && !left(true)) win(); }
      else hissSet(0);
    }
    else {
      if (S.ph < 2) chip('הדחה ' + S.cyc + ' מתוך 2', 512, 160, 300);
      if (!S.noz) { setHint('בוחרים דיזה');
        [330,700].forEach(function(x, j){ g.fillStyle = 'rgba(251,246,236,.97)'; g.strokeStyle = '#3a2e22'; g.lineWidth = 7; g.beginPath(); g.arc(x, 1318, 108, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = '#3a2e22'; rr(x-16, 1372, 32, 36, 6); g.fill();
          g.fillStyle = 'rgba(63,127,196,.75)'; g.beginPath(); if (j === 0) { g.moveTo(x, 1374); g.lineTo(x-80, 1262); g.lineTo(x+80, 1262); } else { g.moveTo(x-7, 1374); g.lineTo(x-9, 1236); g.lineTo(x+9, 1236); g.lineTo(x+7, 1374); } g.closePath(); g.fill(); }); }
      else { var sq = S.ph === 2, m3 = sq ? 'מגב: מושכים את המים לניקוז' : 'מדיחים מהרחוק אל הניקוז'; if (S.tb && S.now-S.tb < 900) m3 = 'מתחילים מהקצה הרחוק'; setHint(m3, false);
        if (S.pp && onCoil(S.pp) && !S.over) { var p2 = S.pp, any2 = false, bl2 = false, arr = sq ? S.w : S.f; hissSet(sq ? 0.02 : 0.08);
          near(p2, 150, function(ix, rw){ if (arr[ix] < 0.03) return; if (rw === 0 || arr[ix-GC] < 0.35) { arr[ix] = Math.max(0, arr[ix]-dt/100); if (!sq) { S.w[ix] = 1; S.d[ix] = S.cyc === 1 ? 0.15 : 0; } any2 = true; } else bl2 = true; });
          if (bl2 && !any2) S.tb = S.now;
          if (sq) tool(p2, 5); else { g.fillStyle = 'rgba(190,220,240,.35)'; g.beginPath(); g.moveTo(p2.x, Math.min(1500, p2.y+260)); g.lineTo(p2.x-150, p2.y); g.lineTo(p2.x+150, p2.y); g.closePath(); g.fill();
            for (i=0;i<3;i++) S.parts.push({ x:p2.x+(Math.random()-0.5)*300, y:p2.y+(Math.random()-0.5)*30, vx:(Math.random()-0.5)*3, vy:3+Math.random()*4, a:0.7, s:4+Math.random()*5, c:'200,228,245', life:600, grow:200 }); }
          if (!arr.some(function(v){ return v > 0.03; })) { S.pp = null; hissSet(0); beep(700,.1,'triangle',.1); if (sq) win(); else if (S.cyc === 1) { S.cyc = 2; S.f = S.f.map(function(){ return 0.55; }); } else S.ph = 2; } }
        else hissSet(0); }
    }
    drawParts(dt);
  }
  function tool(p, kind){ g.save(); g.translate(p.x, p.y-70);
    if (kind === 0) { g.rotate(-0.25); g.fillStyle = '#c9a26a'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; rr(-9, -40, 18, 250, 8); g.fill(); g.stroke(); g.fillStyle = '#2f6fb8'; rr(-70, -80, 140, 46, 10); g.fill(); g.stroke(); g.strokeStyle = '#1d2f4a'; g.lineWidth = 4; for (var x=-60;x<=60;x+=12){ g.beginPath(); g.moveTo(x, -80); g.lineTo(x, -104); g.stroke(); } }
    else if (kind === 4) { g.fillStyle = 'rgba(40,30,20,.25)'; g.beginPath(); g.ellipse(8, 30, 120, 150, 0, 0, 6.3); g.fill(); g.fillStyle = '#2f6fb8'; g.strokeStyle = '#1d2f4a'; g.lineWidth = 6; g.beginPath(); g.arc(0, -40, 104, 0, 6.3); g.fill(); g.stroke();
      g.fillStyle = '#8f9492'; g.strokeStyle = '#3a2e22'; rr(-78, -70, 156, 210, 34); g.fill(); g.stroke(); g.fillStyle = '#ffca1e'; rr(-52, -44, 104, 56, 16); g.fill(); g.stroke(); g.strokeStyle = '#3a2e22'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(-70, 168); g.lineTo(70, 168); g.stroke(); }
    else if (kind === 5) { g.strokeStyle = '#3a2e22'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 60); g.lineTo(40, 270); g.stroke(); g.fillStyle = '#2f2c28'; g.strokeStyle = '#111'; g.lineWidth = 5; rr(-150, 44, 300, 30, 10); g.fill(); g.stroke(); }
    else { g.strokeStyle = '#3a2e22'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 60); g.lineTo(90, 250); g.stroke(); g.fillStyle = '#ffca1e'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; g.beginPath(); g.arc(0, 60, 15, 0, 6.3); g.fill(); g.stroke(); }
    g.restore(); }

  function loop(now){
    raf = requestAnimationFrame(loop); if (!S) return; var dt = Math.min(60, now-S.last); S.last = now; S.now = now; var s = ST[I];
    if (S.engWait && !(window.KBbriefOn && KBbriefOn())) { S.engWait = false; if (!S.over) engSet(true); }
    if (S.t0 && window.KBbriefOn && KBbriefOn()) S.t0 = now;
    if (s.kind) drawCoil(dt); else drawPics(dt);
  }

  function ang(p, c){ return Math.atan2(p.y-c.y, p.x-c.x)*180/Math.PI; }
  cv.addEventListener('pointerdown', function(e){ if (!S || S.over) return; var p = pt(e), s = ST[I]; try { cv.setPointerCapture(e.pointerId); } catch(x){}
    if (!s.kind) { var list = spots(), best = null, bd = 1e9; list.forEach(function(sp){ var d = Math.hypot(p.x-sp.x, p.y-sp.y)/sp.r; if (d < 1 && d < bd) { bd = d; best = sp; } });
      if (!best) return; var m = best.need ? best.need() : null; if (m) return fail(m);
      if (best.t === 'tap') return complete(best);
      S.act = { sp:best, p0:p, a:ang(p, best), off:{ x:0, y:0 } }; beep(240,.05,'square',.04); return; }
    if (s.kind === 'ffoam' && S.t0) { if (Math.hypot(p.x-512, p.y-900) < 125) { var T = (S.now-S.t0)/1000*1.7; if (T < 10) fail(MSG.early); else if (T <= 15) win(); else fail(MSG.dry); } return; }
    if (s.kind === 'frinse' && !S.noz) { if (Math.hypot(p.x-330, p.y-1318) < 120) { S.noz = 1; beep(700,.1,'triangle',.1); } else if (Math.hypot(p.x-700, p.y-1318) < 120) fail(MSG.jet); return; }
    S.pp = p; });
  cv.addEventListener('pointermove', function(e){ if (!S || S.over) return; var p = pt(e), s = ST[I];
    if (!s.kind) { var a = S.act; if (!a) return; var sp = a.sp;
      if (sp.t === 'pull') { a.off = { x:p.x-a.p0.x, y:p.y-a.p0.y }; if (Math.hypot(a.off.x, a.off.y) >= (sp.dist || 170)) complete(sp); }
      else if (sp.t === 'turn') { var na = ang(p, sp), d = na-a.a; if (d > 180) d -= 360; if (d < -180) d += 360; a.a = na; S.rot[sp.k] = (S.rot[sp.k] || 0) + d; if (Math.abs(S.rot[sp.k]) >= sp.deg) complete(sp); }
      return; }
    if (S.pp) S.pp = p; });
  function pUp(){ if (!S) return; if (S.act && S.act.sp.rel && !S.over) S.act.sp.rel(); S.pp = null; S.act = null; hissSet(0); }
  cv.addEventListener('pointerup', pUp); cv.addEventListener('pointercancel', pUp);

  $('hdHome').addEventListener('click', showMenu); $('hdRe').addEventListener('click', function(){ if (I >= 0) start(I); });
  $('hdBack').addEventListener('click', function(){ if (window.KBbriefHide) KBbriefHide(); stop(); ah.style.display = 'none'; if (window.KBhub) window.KBhub(); });
  window.KBhonda = showMenu;
  window.__HD = { state:function(){ return S; }, i:function(){ return I; }, spots:function(){ return spots().map(function(sp){ return { k:sp.k, x:sp.x, y:sp.y, t:sp.t, r:sp.r, dir:sp.dir, dist:sp.dist, deg:sp.deg, ms:sp.ms, bad:!!(sp.need && sp.need()) }; }); }, start:start };
  var m = /^#m(\d)?$/.exec(location.hash);
  if (m) { showMenu(); if (m[1]) start(+m[1]-1); }
})();
