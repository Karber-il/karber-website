(function(){
  var stage = document.getElementById('stage');
  var css = document.createElement('style');
  css.textContent = [
    '#ah{position:absolute;inset:0;display:none;background:#2a2622;z-index:10;direction:rtl;touch-action:none;overflow:hidden}',
    '#stage #ah .av{left:0;top:0;width:1024px;height:1536px;object-fit:cover;transition:opacity .45s}',
    '#ahCv{position:absolute;left:0;top:0}',
    '#ahBar{position:absolute;left:0;right:0;top:1356px;display:none;justify-content:center;gap:26px;direction:ltr}',
    '#ahBar button{width:150px;height:150px;border-radius:50%;border:6px solid #fbf6ec;background:#3a2e22 center/cover no-repeat;cursor:pointer;padding:0;opacity:.75;box-shadow:0 8px 0 rgba(0,0,0,.3)}',
    '#ahBar button.on{border-color:#ffca1e;opacity:1;transform:scale(1.1)}',
    '#ahLab{position:absolute;right:130px;top:40px;height:56px;padding:0 26px;border-radius:28px;background:rgba(58,46,34,.82);color:#fbf6ec;font-size:34px;font-weight:700;line-height:56px}',
    '#ahHint{position:absolute;left:150px;right:150px;top:1452px;height:72px;border-radius:36px;background:#ffca1e;border:5px solid #3a2e22;color:#3a2e22;font-size:36px;font-weight:700;line-height:62px;text-align:center;pointer-events:none;display:none}',
    '#ahHint.go{background:#5f9a4a;color:#fbf6ec}',
    '#ahMenu{position:absolute;inset:0;background:#f3ebdd;z-index:3}',
    '#ahMenu h2{margin:150px 0 6px;text-align:center;font-size:64px;font-weight:700;color:#3a2e22}',
    '#ahMenu p{margin:0 60px;text-align:center;font-size:36px;font-weight:500;color:#4d4d4d;line-height:1.3}',
    '.al{position:absolute;width:290px;height:330px;border-radius:30px;border:5px solid #3a2e22;background:#e6d9c3 center/cover no-repeat;cursor:pointer;font-family:inherit;padding:0;overflow:hidden;box-shadow:0 10px 0 rgba(58,46,34,.18)}',
    '.al b{position:absolute;right:12px;top:12px;width:64px;height:64px;border-radius:50%;background:#ffca1e;border:5px solid #3a2e22;font:700 36px/54px Heebo,sans-serif;color:#3a2e22;text-align:center}',
    '.al.done b{background:#5f9a4a;color:#fbf6ec}',
    '.al span{position:absolute;left:0;right:0;bottom:0;padding:12px 8px 14px;background:rgba(251,246,236,.95);border-top:5px solid #3a2e22;font-size:31px;font-weight:700;color:#3a2e22;line-height:1.15;text-align:center}',
    '.al:active{transform:translateY(5px)}',
    '#ahVeil{position:absolute;inset:0;background:rgba(43,39,35,.55);display:none;align-items:center;justify-content:center;z-index:5}',
    '#ahVeil.on{display:flex;animation:vfade .3s ease-out}',
    '#ahVeil.scene{background:#2a2622;align-items:flex-end;overflow:hidden}',
    '#stage #ahVeil .scimg{left:0;top:0;width:1024px;height:1536px;object-fit:cover;animation:scz 9s ease-out both}',
    '#ahVeil .scbar{position:relative;width:100%;padding:150px 40px 54px;background:linear-gradient(transparent,rgba(42,38,34,.88) 45%);display:flex;align-items:center;justify-content:center;gap:22px;direction:rtl;animation:scup .6s .9s ease-out both}',
    '#ahVeil .scbar svg.ok{width:92px;height:92px;flex:none}',
    '#ahVeil .scbar b{font-size:44px;line-height:1.2;font-weight:700;color:#fbf6ec;margin-left:auto;text-align:right}',
    '#ahVeil .scbar button{height:104px;padding:0 40px;border-radius:52px;border:5px solid #fbf6ec;background:transparent;font:700 42px Heebo,sans-serif;color:#fbf6ec;cursor:pointer;flex:none}',
    '#ahVeil .scbar button.n{background:#ffca1e;border-color:#ffca1e;color:#3a2e22}'
  ].join('\n');
  document.head.appendChild(css);

  var HOME = '<svg viewBox="0 0 50 50"><path d="M8 24 L25 9 L42 24 M13 21 L13 40 L37 40 L37 21" fill="none" stroke="#3a2e22" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var BACK = '<svg viewBox="0 0 50 50"><path d="M20 10 L35 25 L20 40" fill="none" stroke="#3a2e22" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var REDO = '<svg viewBox="0 0 60 60"><path d="M46 30 A16 16 0 1 1 38 16" fill="none" stroke="#3a2e22" stroke-width="7" stroke-linecap="round"/><path d="M33 7 L40 16 L30 22" fill="none" stroke="#3a2e22" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var OKSVG = '<svg class="ok" viewBox="0 0 150 150"><circle cx="75" cy="75" r="62" fill="#5f9a4a" stroke="#fbf6ec" stroke-width="7"/><path d="M45 77 L67 100 L107 54" fill="none" stroke="#fbf6ec" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  stage.insertAdjacentHTML('beforeend',
    '<div id="ah"><img class="av" id="ahA" alt=""><img class="av" id="ahB" alt="" style="opacity:0"><canvas id="ahCv" width="1024" height="1536"></canvas><div id="ahBar"></div>' +
    '<div id="ahLab"></div><div id="ahHint"></div>' +
    '<button class="tbtn" id="ahHome" style="right:22px;top:22px" aria-label="תפריט השלבים">' + HOME + '</button><button class="tbtn" id="ahRe" style="left:22px;top:22px" aria-label="התחל מחדש">' + REDO + '</button>' +
    '<div id="ahMenu"><button class="tbtn" id="ahBack" style="right:22px;top:22px" aria-label="חזרה">' + BACK + '</button><h2>ניקוי יט״א</h2><p>מהמדידה הראשונה ועד המדידה שאחרי</p><div id="ahLs"></div></div>' +
    '<div id="ahVeil"></div></div>');

  var $ = function(id){ return document.getElementById(id); };
  var ah = $('ah'), cv = $('ahCv'), g = cv.getContext('2d'), veil = $('ahVeil'), hint = $('ahHint'), A = $('ahA'), B = $('ahB'), bar = $('ahBar');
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
    tape:'אין סימון על הגריל.|קודם מדביקים מסקנטייפ ומחלקים לריבועים. כך מודדים באותן נקודות גם אחרי הניקוי.',
    all:'לא נמדדו כל הנקודות.|מודדים בכל ריבוע שסומן, ורק אז מצלמים את התוצאה.',
    run:'היחידה עדיין עובדת.|משביתים במפסק, מחכים שהמפוח נעצר, ורק אז מוציאים פילטרים.',
    lay:'הצינור עוד מגולגל.|קודם פורסים את צינור המים עד הברז, בלי פיתולים.',
    hot:'יש כאן מים חמים.|מתחברים לברז החם. רק אם אין חמים, מתחברים לקרים.',
    size:'המתאם לא בגודל של הברז.|בודקים את גודל היציאה של הברז ולוקחים מתאם באותו גודל.',
    open:'הצינור עוד לא מחובר בשני הקצוות.|מחברים לברז ולגרניק, ורק אז פותחים מים.',
    up:'הברשת מלמטה למעלה.|מברישים מלמעלה למטה, ומרימים את המברשת בדרך חזרה. כך הלכלוך יורד ולא נדחף פנימה.',
    side:'הברשת לרוחב.|מברישים רק בכיוון הלמלות, מלמעלה למטה. הברשה לרוחב מקפלת אותן.',
    early:'מוקדם מדי.|נותנים לקצף לעבוד דקה עד שתיים, ואז מדיחים.',
    dry:'הקצף התייבש על הסוללה.|מדיחים אחרי דקה עד שתיים. לא נותנים לקצף להתייבש.',
    jet:'סילון צר מקפל למלות.|מדיחים רק במניפה רחבה.',
    close:'קרוב מדי לסוללה.|שומרים 30 עד 40 ס״מ, ניצב ללמלות. מקרוב הלחץ מקפל אותן.',
    tray:'קודם מנקים את המגש.|שואבים את הבוצה, בודקים שהניקוז פתוח, ובסוף שמים תמיסה.',
    nof:'הפילטרים עדיין בחוץ.|מחזירים פילטרים למקום, ורק אז מפעילים את היחידה.',
    off:'היחידה כבויה.|מפעילים, מחכים שהזרימה מתייצבת, ואז מודדים.',
    stab:'הזרימה עוד לא יציבה.|מחכים רגע אחרי ההפעלה, ואז מודדים באותן נקודות.'
  };
  function has(S, a){ return !a.some(function(k){ return !S.done[k]; }); }
  var CELLS = [], CN = ['A1','B1','C1','A2','B2','C2'];
  [466,622].forEach(function(y){ [244,512,780].forEach(function(x){ CELLS.push({ x:x, y:y }); }); });
  var FK = ['f1','f2','f3','f4'], FC = [{ x:381, y:558 },{ x:614, y:558 },{ x:381, y:832 },{ x:614, y:832 }], FR = [[282,430,199,256],[504,430,220,256],[282,704,199,256],[504,704,220,256]];
  var SZ = ['½״','¾״','1״'], ADX = [262,512,762];

  function cellSpots(S, v, need){ return CELLS.map(function(c, i){ return { v:v, k:'c'+i, x:c.x, y:c.y, r:76, t:'hold', ms:800, badge:1, need:need, prog:function(f){ if (Math.floor(f*4) !== S.tk) { S.tk = Math.floor(f*4); beep(900, .04, 'square', .03); } } }; }); }
  function camSpot(S, v){ return { v:v, k:'cam', x:512, y:940, r:92, t:'tap', icon:'cam', on:has(S, ['tT','tS']) || !!S.taped, need:function(){ return has(S, ['c0','c1','c2','c3','c4','c5']) ? null : MSG.all; }, fn:function(){ S.flash = S.now; beep(1400, .06, 'square', .08); } }; }

  var ST = [
    { name:'מדידה לפני', win:'נמדד וצולם, בכל הנקודות', sc:'h_roof', view:'a1', thumb:'h_meas', fan:1,
      spots:function(S){ var need = function(){ return has(S, ['tT','tS']) ? null : MSG.tape; };
        return [ { k:'tT', x:700, y:368, r:80, t:'pull', dist:170, dir:[-1,0] }, { k:'tS', x:934, y:470, r:80, t:'pull', dist:150, dir:[0,1] } ].concat(cellSpots(S, null, need), [camSpot(S)]); },
      draw:function(S){ tape(S, S.done.tT, S.done.tS); },
      end:function(S){ return S.done.cam && S.now-S.flash > 700; } },
    { name:'השבתה ופילטרים', win:'היחידה כבויה והפילטרים בחוץ', sc:'h_pool', view:'a2', thumb:'a2', fan:1, engine:true,
      spots:function(S){ var need = function(){ return S.done.sw && S.fanV < 0.05 ? null : MSG.run; };
        return [ { k:'sw', x:909, y:604, r:90, t:'turn', deg:75, fn:function(){ S.fanOff = S.now; engSet(false); } } ].concat(FK.map(function(k, i){ return { k:k, x:FC[i].x, y:FC[i].y, r:104, t:'pull', dist:150, dir:[0,1], need:need }; })); },
      draw:function(S){ FK.forEach(function(k, i){ if (S.done[k]) slot(S, i); }); },
      end:function(S){ return has(S, FK); } },
    { name:'חיבור למים', win:'מים זורמים לגרניק', sc:'sc_walk', view:'a3', thumb:'h_water',
      spots:function(S){ var lay = function(){ return S.done.hose ? null : MSG.lay; }, L = [
          { k:'hose', x:269, y:1165, r:125, t:'pull', dist:170, dir:[-0.3,-1] },
          { k:'tapH', x:264, y:316, r:92, t:'tap', need:lay },
          { k:'tapC', x:755, y:316, r:92, t:'tap', on:!S.done.tapH, need:function(){ return lay() || MSG.hot; } },
          { k:'couple', x:264, y:420, r:92, t:'turn', deg:140, badge:1, on:!!S.adOK },
          { k:'bosch', x:691, y:1178, r:92, t:'turn', deg:140, badge:1, on:!!S.done.hose, need:null },
          { k:'open', x:190, y:244, r:78, t:'turn', deg:70, on:!!S.adOK, need:function(){ return has(S, ['couple','bosch']) ? null : MSG.open; }, fn:function(){ S.flow = S.now; hissSet(0.05); } } ];
        if (S.done.tapH && !S.adOK) ADX.forEach(function(x, j){ L.push({ k:'ad'+j, x:x, y:650, r:98, t:'tap', need:function(){ return j === S.size ? null : MSG.size; }, fn:function(){ S.adOK = 1; } }); });
        return L; },
      draw:function(S){ water(S); },
      end:function(S){ return S.flow && S.now-S.flow > 1300; } },
    { name:'ניקוי יבש', win:'האבק ירד, המגש ריק', kind:'dry', sc:'h_road', view:'a_coil', thumb:'h_brush' },
    { name:'קצף והשהיה', win:'הקצף עבד בזמן הנכון', kind:'foam', sc:'h_van', view:'a_coil', thumb:'h_foam' },
    { name:'הדחה', win:'שני מחזורים, מלמעלה למטה', kind:'rinse', sc:'sc_sunset', view:'a_coil', thumb:'h_rinse' },
    { name:'מגש וניקוז', win:'מגש נקי, ניקוז פתוח', sc:'sc_sunrise', view:'a7', thumb:'a7',
      spots:function(S){ return [
        { k:'vac', x:440, y:600, r:150, t:'hold', ms:3200, hiss:0.08, prog:function(f){ S.cl = f; } },
        { k:'drain', x:888, y:781, r:88, t:'tap', badge:1, need:function(){ return S.done.vac ? null : MSG.tray; }, fn:function(){ S.dr = S.now; } },
        { k:'sol', x:865, y:1229, r:110, t:'pull', dist:170, dir:[-0.6,-1], need:function(){ return has(S, ['vac','drain']) ? null : MSG.tray; }, fn:function(){ S.pour = S.now; } } ]; },
      draw:function(S){ tray7(S); },
      end:function(S){ return S.pour && S.now-S.pour > 1300; } },
    { name:'הפעלה ומדידה אחרי', win:'אותן נקודות, לפני ואחרי', sc:'h_dining', view:'a2', thumb:'h_clean', bar:['a2','a1'], fan:1, fan0:0,
      spots:function(S){ var need = function(){ if (!S.done.sw) return MSG.off; return S.now-S.fanOn > 4200 ? null : MSG.stab; };
        return FK.map(function(k, i){ return { v:'a2', k:k, x:FC[i].x, y:FC[i].y, r:104, t:'tap' }; }).concat(
          [ { v:'a2', k:'sw', x:909, y:604, r:90, t:'turn', deg:75, need:function(){ return has(S, FK) ? null : MSG.nof; }, fn:function(){ S.fanOn = S.now; engSet(true); setTimeout(function(){ if (S === cur() && !S.over) setView(S, 'a1'); }, 1100); } } ],
          cellSpots(S, 'a1', need), [camSpot(S, 'a1')]); },
      draw:function(S){ if (S.view === 'a2') FK.forEach(function(k, i){ if (!S.done[k]) slot(S, i); }); else tape(S, 1, 1); },
      end:function(S){ return S.done.cam && S.now-S.flash > 700; } }
  ];
  var SUB = ['לפני שנוגעים במשהו. היחידה עובדת.', 'מפסק, מחכים שהמפוח נעצר, ואז פילטרים החוצה.', 'פורסים צינור, מתאם בגודל הברז, ומתחברים לגרניק. עדיף מים חמים.', 'מברשת בכיוון הלמלות, אוויר, ושואב.', 'מכסים הכול, ומחכים דקה עד שתיים.', 'מניפה רחבה, 30 עד 40 ס״מ, מלמעלה למטה.', 'שואבים, בודקים ניקוז, ותמיסה.', 'פילטרים, הפעלה, ומודדים באותן נקודות.'];
  var BI = ['h_meas','h_off','h_water','h_brush','h_foam','h_rinse','a7','h_clean'];
  var N = ST.length, DONE = {};
  try { DONE = JSON.parse(localStorage.getItem('karberADone') || '{}') || {}; } catch(e){}
  var I = -1, S = null, raf = 0;
  function cur(){ return S; }

  function stop(){ if (raf) cancelAnimationFrame(raf); raf = 0; quiet(); }
  function clearVeil(){ veil.classList.remove('on','scene'); veil.innerHTML = ''; }
  var EP = 0;
  function showMenu(){ EP++;
    if (window.KBbriefHide) KBbriefHide(); stop(); clearVeil(); S = null;
    var h = ''; ST.forEach(function(s, i){ h += '<button class="al' + (DONE[i] ? ' done' : '') + '" data-i="' + i + '" style="left:' + (1024-48-290-(i%3)*319) + 'px;top:' + (400 + Math.floor(i/3)*362) + 'px;background-image:url(assets/' + s.thumb + '.jpg)"><b>' + (i+1) + '</b><span>' + s.name + '</span></button>'; });
    $('ahLs').innerHTML = h;
    Array.prototype.forEach.call(document.querySelectorAll('.al'), function(b){ b.addEventListener('click', function(){ start(+b.getAttribute('data-i')); }); });
    ['hub','home','tp','pk','fm','ta','hd'].forEach(function(id){ var el = $(id); if (el) el.style.display = 'none'; });
    ah.style.display = 'block'; $('ahMenu').style.display = 'block';
  }
  function setView(S0, v, instant){
    if (S0.view === v && !instant) return; S0.view = v; S0.act = null;
    if (instant) { A.src = 'assets/' + v + '.jpg'; A.style.opacity = 1; B.style.opacity = 0; S0.top = A; }
    else { var nx = S0.top === A ? B : A, old = S0.top; nx.src = 'assets/' + v + '.jpg'; nx.style.opacity = 1; old.style.opacity = 0; S0.top = nx; beep(420, .08, 'triangle', .05); }
    Array.prototype.forEach.call(bar.children, function(b){ b.classList.toggle('on', b.getAttribute('data-v') === v); });
  }
  function start(i){ EP++;
    I = i; var s = ST[i]; clearVeil(); stop(); $('ahMenu').style.display = 'none';
    $('ahLab').textContent = (i+1) + '/' + N + '  ' + s.name;
    S = { done:{}, acc:{}, rot:{}, parts:[], badge:[], act:null, over:false, now:performance.now(), last:performance.now(), top:A, flash:0, fanV:s.fan0 === 0 ? 0 : 1, fanA:0, size:Math.floor(Math.random()*3), taped:i === 7 };
    hint.style.display = 'none'; hint.classList.remove('go'); bar.style.display = s.bar ? 'flex' : 'none';
    if (s.bar) { bar.innerHTML = s.bar.map(function(v){ return '<button data-v="' + v + '" style="background-image:url(assets/' + v + '.jpg)"></button>'; }).join('');
      Array.prototype.forEach.call(bar.children, function(b){ b.addEventListener('click', function(){ if (S && !S.over) setView(S, b.getAttribute('data-v')); }); }); }
    setView(S, s.view, true); if (s.kind) initCoil(s.kind);
    raf = requestAnimationFrame(loop);
    if (window.KBbrief) { KBbrief({ key:'a'+i, img:'assets/'+BI[i]+'.jpg', n:(i+1)+' / '+N, title:s.name, sub:SUB[i] }, null); if (s.engine) { if (KBbriefOn()) S.engWait = true; else engSet(true); } }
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
    if (!S || S.over) return; S.over = true; S.act = null; S.pp = null; quiet(); var ep = EP, i = I, s = ST[i]; DONE[i] = 1; try { localStorage.setItem('karberADone', JSON.stringify(DONE)); } catch(e){}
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

  function tape(S0, top, side){
    g.fillStyle = '#3f7fc4'; g.strokeStyle = 'rgba(30,50,90,.55)'; g.lineWidth = 3;
    if (top) { g.fillRect(100, 346, 826, 38); g.strokeRect(100, 346, 826, 38); ['A','B','C'].forEach(function(c, i){ text(c, CELLS[i].x, 366, 30, '#fbf6ec'); }); }
    if (side) { g.fillStyle = '#3f7fc4'; g.fillRect(918, 346, 38, 368); g.strokeRect(918, 346, 38, 368); ['1','2'].forEach(function(c, i){ text(c, 937, CELLS[i*3].y, 30, '#fbf6ec'); }); }
    if (top && side) { g.strokeStyle = 'rgba(63,127,196,.9)'; g.lineWidth = 5; g.setLineDash([14,12]); g.beginPath(); g.moveTo(378, 389); g.lineTo(378, 699); g.moveTo(646, 389); g.lineTo(646, 699); g.moveTo(110, 544); g.lineTo(914, 544); g.stroke(); g.setLineDash([]); }
    var f = (S0.now-S0.flash)/500; if (S0.flash && f < 1) { g.fillStyle = 'rgba(255,255,255,' + (1-f).toFixed(2) + ')'; g.fillRect(0,0,1024,1536); }
  }
  function slot(S0, i){ var r = FR[i]; g.fillStyle = '#26231f'; g.fillRect(r[0], r[1], r[2], r[3]); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(r[0], r[1], r[2], 26); g.strokeStyle = '#3a2e22'; g.lineWidth = 5; g.strokeRect(r[0], r[1], r[2], r[3]); }
  function water(S0){
    var t = S0.now/1000;
    if (S0.done.hose) { var e1 = S0.done.couple ? { x:264, y:392 } : { x:236, y:520 }; hose(bez({ x:120, y:1120 }, { x:20, y:760 }, e1), '#3f7fc4', 22); swivel(e1.x, e1.y, 26);
      var e2 = S0.done.bosch ? { x:691, y:1178 } : { x:600, y:1290 }; hose(bez({ x:300, y:1300 }, { x:470, y:1420 }, e2), '#3f7fc4', 22); swivel(e2.x, e2.y, 26); }
    if (S0.adOK) brass(264, 352, 30);
    if (S0.done.tapH && !S0.adOK) {
      g.fillStyle = 'rgba(251,246,236,.96)'; g.strokeStyle = '#3a2e22'; g.lineWidth = 6; rr(96, 500, 832, 300, 40); g.fill(); g.stroke();
      ADX.forEach(function(x, j){ brass(x, 630, 34+j*14); text(SZ[j], x, 742, 44, '#3a2e22'); });
      g.fillStyle = '#ffca1e'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; rr(344, 250, 150, 84, 42); g.fill(); g.stroke(); text(SZ[S0.size], 419, 294, 46, '#3a2e22');
      g.strokeStyle = '#3a2e22'; g.lineWidth = 5; g.beginPath(); g.moveTo(344, 300); g.lineTo(300, 322); g.stroke(); }
    if (S0.flow) { var f = Math.min(1, (S0.now-S0.flow)/1000); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 6; g.setLineDash([16,30]); g.lineDashOffset = -t*160; path(bez({ x:120, y:1120 }, { x:20, y:760 }, { x:264, y:392 })); g.stroke(); path(bez({ x:300, y:1300 }, { x:470, y:1420 }, { x:691, y:1178 })); g.stroke(); g.setLineDash([]); if (f >= 1) hissSet(0); }
  }
  function tray7(S0){
    var f = S0.cl || 0;
    if (f > 0) { g.save(); g.beginPath(); g.moveTo(0, 388); g.lineTo(978, 588); g.lineTo(950, 850); g.lineTo(0, 585); g.closePath(); g.clip();
      g.globalAlpha = Math.min(1, f*1.1); var gr = g.createLinearGradient(0, 430, 300, 860); gr.addColorStop(0, '#d3d6d4'); gr.addColorStop(0.5, '#b9bebd'); gr.addColorStop(1, '#a4aaaa'); g.fillStyle = gr; g.fillRect(0, 380, 1024, 520); g.fillStyle = 'rgba(255,255,255,.22)'; for (var i=0;i<4;i++){ g.beginPath(); g.moveTo(40+i*240, 470+i*52); g.lineTo(230+i*240, 512+i*52); g.lineTo(215+i*240, 590+i*52); g.lineTo(25+i*240, 540+i*52); g.fill(); } g.strokeStyle = 'rgba(58,46,34,.45)'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 388); g.lineTo(978, 588); g.lineTo(950, 850); g.lineTo(0, 585); g.stroke();
      g.globalAlpha = 1; g.restore();
      g.fillStyle = '#2f2c28'; g.strokeStyle = '#8f9492'; g.lineWidth = 10; g.globalAlpha = Math.min(1, f*1.1); g.beginPath(); g.ellipse(888, 781, 44, 30, 0, 0, 6.3); g.fill(); g.stroke(); g.globalAlpha = 1; }
    if (S0.dr) { var d = (S0.now-S0.dr)/1400; if (d < 1) { g.strokeStyle = 'rgba(120,170,210,' + (1-d).toFixed(2) + ')'; g.lineWidth = 7; for (var k=0;k<3;k++){ g.beginPath(); g.arc(888, 781, 30+k*26*(1-d)+10, d*9+k*2, d*9+k*2+3.6); g.stroke(); } } }
    if (S0.pour) { var p = Math.min(1, (S0.now-S0.pour)/1100); g.fillStyle = 'rgba(120,190,220,' + (0.45*p).toFixed(2) + ')'; g.beginPath(); g.ellipse(560, 660, 300*p, 80*p, 0.2, 0, 6.3); g.fill(); }
  }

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

  // ---- coil stages: dust, foam and water drawn over the coil picture
  var CR = { x:174, y:133, w:768, h:1050 }, GC = 12, GR = 10, CW = 64, CH = 105, TR = { x:120, y:1195, w:850, h:250 };
  function initCoil(kind){ S.d = []; S.f = []; S.nz = []; for (var i=0;i<GC*GR;i++){ S.d[i] = kind === 'dry' ? 1 : (kind === 'foam' ? 0.28 : 0.06); S.f[i] = kind === 'rinse' ? 1 : 0; var n = []; for (var k=0;k<14;k++) n.push(Math.random()); S.nz[i] = n; }
    S.ph = 0; S.tray = kind === 'dry' ? 0 : 0; S.hx = 0; S.hy = 0; S.pp = null; S.cyc = 1; S.noz = 0; S.dist = 8; S.closeT = 0; }
  function onCoil(p){ return p && p.x > CR.x-30 && p.x < CR.x+CR.w+30 && p.y > CR.y-30 && p.y < CR.y+CR.h+10; }
  function near(p, R, fn){ for (var r=0;r<GR;r++) for (var c=0;c<GC;c++){ var cx = CR.x+c*CW+CW/2, cy = CR.y+r*CH+CH/2; if (Math.hypot(cx-p.x, cy-p.y) < R) fn(r*GC+c, r, c); } }
  function avg(a){ var s = 0; a.forEach(function(v){ s += v; }); return s/a.length; }
  function chip(s, x, y, w){ g.fillStyle = 'rgba(251,246,236,.95)'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; rr(x-w/2, y-36, w, 72, 36); g.fill(); g.stroke(); text(s, x, y+2, 38, '#3a2e22', true); }
  function setHint(s, go){ if (hint.textContent !== s) hint.textContent = s; hint.classList.toggle('go', !!go); hint.style.display = S.over || (window.KBbriefOn && KBbriefOn()) ? 'none' : 'block'; }
  function drawCoil(dt){
    var s = ST[I], k = s.kind, t = S.now/1000, i, r, c; g.clearRect(0,0,1024,1536);
    for (r=0;r<GR;r++) for (c=0;c<GC;c++){ i = r*GC+c; var x = CR.x+c*CW, y = CR.y+r*CH, d = S.d[i], n = S.nz[i];
      if (d > 0.02) { g.fillStyle = 'rgba(104,90,72,' + (0.82*d).toFixed(2) + ')'; g.fillRect(x, y, CW, CH); g.fillStyle = 'rgba(70,58,44,' + (0.5*d).toFixed(2) + ')'; for (var j=0;j<3;j++){ g.beginPath(); g.ellipse(x+n[j*2]*CW, y+n[j*2+1]*CH, 9+n[j]*14, 14+n[j+3]*22, 0, 0, 6.3); g.fill(); } } }
    for (r=0;r<GR;r++) for (c=0;c<GC;c++){ i = r*GC+c; var f = S.f[i]; if (f < 0.03) continue; var x2 = CR.x+c*CW, y2 = CR.y+r*CH, n2 = S.nz[i];
      g.fillStyle = 'rgba(250,251,250,' + (0.93*f).toFixed(2) + ')'; g.fillRect(x2, y2, CW, CH);
      g.strokeStyle = 'rgba(150,170,185,' + (0.55*f).toFixed(2) + ')'; g.lineWidth = 2.5; for (var b=0;b<5;b++){ g.beginPath(); g.arc(x2+n2[b]*CW, y2+n2[b+5]*CH, 6+n2[b+8]*13, 0, 6.3); g.stroke(); } }
    if (k === 'dry') {
      var ta = S.tray; if (ta > 0.02) { g.fillStyle = 'rgba(104,90,72,' + (0.85*Math.min(1, ta)).toFixed(2) + ')'; for (i=0;i<9;i++){ var n3 = S.nz[i]; g.beginPath(); g.ellipse(215+i*76+n3[0]*24, 1330+n3[1]*40, 46+n3[2]*24, 22+n3[3]*14, 0, 0, 6.3); g.fill(); } }
      if (S.ph === 0) setHint('מברשת: מלמעלה למטה'); else if (S.ph === 1) setHint('אוויר: עוברים על כל הסוללה'); else setHint('שואב: מרוקנים את המגש');
      if (S.pp && !S.over) { var p = S.pp;
        if (S.ph === 1 && onCoil(p)) { hissSet(0.07); near(p, 135, function(ix){ S.d[ix] = Math.max(0, S.d[ix]-dt/260); }); for (i=0;i<2;i++) S.parts.push({ x:p.x+(Math.random()-0.5)*120, y:p.y+(Math.random()-0.5)*120, vx:(Math.random()-0.5)*5, vy:2+Math.random()*4, a:0.5, s:6+Math.random()*8, c:'120,104,84' }); S.tray = Math.min(1, S.tray+dt/5000);
          if (avg(S.d) < 0.02) { S.d = S.d.map(function(){ return 0; }); S.ph = 2; S.pp = null; hissSet(0); beep(700,.1,'triangle',.1); } }
        else if (S.ph === 2 && p.x > TR.x && p.x < TR.x+TR.w && p.y > TR.y && p.y < TR.y+TR.h) { hissSet(0.09); S.tray -= dt/2400; if (S.tray <= 0) { S.tray = 0; win(); } }
        else hissSet(0);
        tool(p, S.ph); }
    }
    else if (k === 'foam') {
      if (!S.t0) { setHint('מכסים את כל הסוללה בקצף');
        if (S.pp && onCoil(S.pp) && !S.over) { hissSet(0.05); near(S.pp, 155, function(ix){ S.f[ix] = Math.min(1, S.f[ix]+dt/110); }); for (i=0;i<2;i++) S.parts.push({ x:S.pp.x+(Math.random()-0.5)*140, y:S.pp.y+(Math.random()-0.5)*140, vx:(Math.random()-0.5)*2, vy:0.6, a:0.8, s:7+Math.random()*10, life:500 }); tool(S.pp, 3);
          if (!S.f.some(function(v){ return v < 0.9; })) { S.t0 = S.now; S.pp = null; hissSet(0); beep(700,.1,'triangle',.1); } } else hissSet(0); }
      else { var T = (S.now-S.t0)/1000*15, inW = T >= 60 && T <= 120; setHint(inW ? 'עכשיו מדיחים' : (T < 60 ? 'נותנים לקצף לעבוד…' : 'מהר, הקצף מתייבש'), inW);
        var cx = 558, cy = 520, R = 150, a0 = -Math.PI/2, sc = 6.283/150; g.fillStyle = 'rgba(251,246,236,.96)'; g.strokeStyle = '#3a2e22'; g.lineWidth = 7; g.beginPath(); g.arc(cx, cy, R+22, 0, 6.3); g.fill(); g.stroke();
        g.lineCap = 'butt'; g.strokeStyle = '#e6d9c3'; g.lineWidth = 24; g.beginPath(); g.arc(cx, cy, R-10, 0, 6.3); g.stroke(); g.strokeStyle = '#5f9a4a'; g.beginPath(); g.arc(cx, cy, R-10, a0+60*sc, a0+120*sc); g.stroke();
        var ha = a0+Math.min(150, T)*sc; g.strokeStyle = '#3a2e22'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx+(R-34)*Math.cos(ha), cy+(R-34)*Math.sin(ha)); g.stroke();
        g.fillStyle = 'rgba(251,246,236,.96)'; rr(cx-80, cy+36, 160, 62, 20); g.fill(); var m = Math.floor(T/60), ss = Math.floor(T%60); text(m + ':' + (ss < 10 ? '0' : '') + ss, cx, cy+68, 46, '#3a2e22');
        var pu = 0.5+0.5*Math.sin(t*5); g.fillStyle = inW ? '#5f9a4a' : '#ffca1e'; g.strokeStyle = '#3a2e22'; g.lineWidth = 7; g.beginPath(); g.arc(558, 900, 104+(inW ? 8*pu : 0), 0, 6.3); g.fill(); g.stroke();
        g.fillStyle = inW ? '#fbf6ec' : '#3a2e22'; g.beginPath(); g.moveTo(558, 846); g.quadraticCurveTo(606, 906, 590, 932); g.arc(558, 922, 34, 0.3, Math.PI-0.3); g.quadraticCurveTo(510, 906, 558, 846); g.fill();
        if (T > 150 && !S.over) fail(MSG.dry); }
    }
    else {
      chip('מחזור ' + S.cyc + ' מתוך 2', 318, 70, 320);
      if (S.refoam) { var rf = (S.now-S.refoam)/1100; S.f = S.f.map(function(){ return Math.min(1, rf); }); if (rf >= 1) S.refoam = 0; }
      if (!S.noz) { setHint('בוחרים דיזה');
        [330,720].forEach(function(x, j){ g.fillStyle = 'rgba(251,246,236,.97)'; g.strokeStyle = '#3a2e22'; g.lineWidth = 7; g.beginPath(); g.arc(x, 1318, 108, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = '#3a2e22'; rr(x-16, 1372, 32, 36, 6); g.fill();
          g.fillStyle = 'rgba(63,127,196,.75)'; g.beginPath(); if (j === 0) { g.moveTo(x, 1374); g.lineTo(x-80, 1262); g.lineTo(x+80, 1262); } else { g.moveTo(x-7, 1374); g.lineTo(x-9, 1236); g.lineTo(x+9, 1236); g.lineTo(x+7, 1374); } g.closePath(); g.fill(); }); }
      else { var ok = S.dist >= 27 && S.dist <= 43, sx = 220+(S.dist-5)/75*580;
        g.fillStyle = 'rgba(251,246,236,.97)'; g.strokeStyle = '#3a2e22'; g.lineWidth = 6; rr(150, 1232, 730, 190, 40); g.fill(); g.stroke();
        g.lineCap = 'round'; g.strokeStyle = '#d9cdb8'; g.lineWidth = 26; g.beginPath(); g.moveTo(220, 1350); g.lineTo(800, 1350); g.stroke(); g.strokeStyle = '#5f9a4a'; g.lineCap = 'butt'; g.beginPath(); g.moveTo(220+25/75*580-18, 1350); g.lineTo(220+35/75*580+18, 1350); g.stroke();
        text('30–40 ס״מ', 220+30/75*580, 1284, 36, '#2c5320', true);
        g.fillStyle = ok ? '#5f9a4a' : '#ffca1e'; g.strokeStyle = '#3a2e22'; g.lineWidth = 6; g.beginPath(); g.arc(sx, 1350, 46, 0, 6.3); g.fill(); g.stroke(); text(String(Math.round(S.dist)), sx, 1352, 34, ok ? '#fbf6ec' : '#3a2e22');
        var msg = ok ? 'מדיחים מלמעלה למטה' : 'קובעים מרחק מהסוללה', go = ok;
        if (S.far && S.now-S.far < 900) { msg = 'רחוק מדי, המים לא שוטפים'; go = false; } else if (S.tb && S.now-S.tb < 900) { msg = 'מלמעלה למטה'; go = false; }
        setHint(msg, go);
        if (S.pp && onCoil(S.pp) && !S.over && !S.refoam) { var p2 = S.pp, any = false, blocked = false; hissSet(0.09);
          if (S.dist < 27) { S.closeT += dt; if (S.closeT > 420) fail(MSG.close); }
          else if (S.dist > 43) S.far = S.now;
          else { near(p2, 145, function(ix, rw){ if (S.f[ix] < 0.03) return; if (rw === 0 || S.f[ix-GC] < 0.35) { S.f[ix] = Math.max(0, S.f[ix]-dt/100); any = true; } else blocked = true; }); if (blocked && !any) S.tb = S.now; }
          var sp = 60+S.dist*2.2; g.fillStyle = 'rgba(190,220,240,.35)'; g.beginPath(); g.moveTo(p2.x, Math.min(1500, p2.y+300)); g.lineTo(p2.x-sp, p2.y); g.lineTo(p2.x+sp, p2.y); g.closePath(); g.fill();
          for (i=0;i<3;i++) S.parts.push({ x:p2.x+(Math.random()-0.5)*sp*2, y:p2.y+(Math.random()-0.5)*30, vx:(Math.random()-0.5)*3, vy:3+Math.random()*4, gv:0.3, a:0.7, s:4+Math.random()*5, c:'200,228,245', life:600, grow:200 });
          if (!S.f.some(function(v){ return v > 0.03; })) { S.pp = null; hissSet(0); if (S.cyc === 1) { S.cyc = 2; S.refoam = S.now; beep(700,.1,'triangle',.1); } else win(); } }
        else hissSet(0); }
    }
    drawParts(dt);
  }
  function tool(p, kind){ g.save(); g.translate(p.x, p.y-70);
    if (kind === 0) { g.rotate(-0.25); g.fillStyle = '#2f6fb8'; g.strokeStyle = '#1d2f4a'; g.lineWidth = 5; rr(-17, -150, 34, 300, 12); g.fill(); g.stroke(); g.strokeStyle = '#1d2f4a'; g.lineWidth = 3; for (var y=-30;y<140;y+=14){ g.beginPath(); g.moveTo(17, y); g.lineTo(44, y+4); g.stroke(); } }
    else if (kind === 1) { g.fillStyle = '#8f9492'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; rr(-12, 0, 24, 110, 8); g.fill(); g.stroke(); rr(-30, 100, 60, 46, 12); g.fill(); g.stroke(); g.strokeStyle = '#c9553b'; g.lineWidth = 9; g.beginPath(); for (var q=0;q<6;q++){ g.arc(0, 168+q*16, 20, 0, Math.PI, q%2 === 0); } g.stroke(); }
    else if (kind === 2) { g.fillStyle = '#2f2c28'; g.strokeStyle = '#111'; g.lineWidth = 5; rr(-60, 40, 120, 34, 10); g.fill(); g.stroke(); g.strokeStyle = '#3a3835'; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 40); g.quadraticCurveTo(10, -80, 120, -140); g.stroke(); }
    else { g.strokeStyle = '#3a2e22'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 60); g.lineTo(90, 250); g.stroke(); g.fillStyle = '#ffca1e'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; g.beginPath(); g.arc(0, 60, 15, 0, 6.3); g.fill(); g.stroke(); }
    g.restore(); }

  function loop(now){
    raf = requestAnimationFrame(loop); if (!S) return; var dt = Math.min(60, now-S.last); S.last = now; S.now = now; var s = ST[I];
    if (S.engWait && !(window.KBbriefOn && KBbriefOn())) { S.engWait = false; if (!S.over) engSet(true); }
    if (S.t0 && window.KBbriefOn && KBbriefOn()) S.t0 = now;
    if (s.kind) drawCoil(dt); else drawPics(dt);
  }

  function ang(p, c){ return Math.atan2(p.y-c.y, p.x-c.x)*180/Math.PI; }
  function slide(p){ S.dist = Math.max(5, Math.min(80, 5+(p.x-220)/580*75)); }
  cv.addEventListener('pointerdown', function(e){ if (!S || S.over) return; var p = pt(e), s = ST[I]; try { cv.setPointerCapture(e.pointerId); } catch(x){}
    if (!s.kind) { var list = spots(), best = null, bd = 1e9; list.forEach(function(sp){ var d = Math.hypot(p.x-sp.x, p.y-sp.y)/sp.r; if (d < 1 && d < bd) { bd = d; best = sp; } });
      if (!best) return; var m = best.need ? best.need() : null; if (m) return fail(m);
      if (best.t === 'tap') return complete(best);
      S.act = { sp:best, p0:p, a:ang(p, best), off:{ x:0, y:0 } }; beep(240,.05,'square',.04); return; }
    if (s.kind === 'foam' && S.t0) { if (Math.hypot(p.x-558, p.y-900) < 125) { var T = (S.now-S.t0)/1000*15; if (T < 60) fail(MSG.early); else if (T <= 150) win(); else fail(MSG.dry); } return; }
    if (s.kind === 'rinse') { if (!S.noz) { if (Math.hypot(p.x-330, p.y-1318) < 120) { S.noz = 1; beep(700,.1,'triangle',.1); } else if (Math.hypot(p.x-720, p.y-1318) < 120) fail(MSG.jet); return; }
      if (p.y > 1232 && p.y < 1430 && p.x > 150 && p.x < 880) { S.sl = true; slide(p); return; } }
    S.pp = p; S.lp = p; S.hx = 0; S.hy = 0; S.up = 0; S.closeT = 0; });
  cv.addEventListener('pointermove', function(e){ if (!S || S.over) return; var p = pt(e), s = ST[I];
    if (!s.kind) { var a = S.act; if (!a) return; var sp = a.sp;
      if (sp.t === 'pull') { a.off = { x:p.x-a.p0.x, y:p.y-a.p0.y }; if (Math.hypot(a.off.x, a.off.y) >= (sp.dist || 170)) complete(sp); }
      else if (sp.t === 'turn') { var na = ang(p, sp), d = na-a.a; if (d > 180) d -= 360; if (d < -180) d += 360; a.a = na; S.rot[sp.k] = (S.rot[sp.k] || 0) + d; if (Math.abs(S.rot[sp.k]) >= sp.deg) complete(sp); }
      return; }
    if (S.sl) return slide(p);
    if (!S.pp) return;
    if (s.kind === 'dry' && S.ph === 0 && onCoil(p) && S.lp) { var dx = p.x-S.lp.x, dy = p.y-S.lp.y; S.hx += Math.abs(dx); S.hy += Math.abs(dy); if (dy < -1 && -dy >= Math.abs(dx)) { S.up = (S.up || 0) - dy; if (S.up > 320) { S.pp = p; S.up = 0; return fail(MSG.up); } }
      if (S.hx > 230 && S.hx > 2.2*S.hy) { S.pp = p; return fail(MSG.side); }
      if (S.hx+S.hy > 420) { S.hx *= 0.5; S.hy *= 0.5; }
      if (dy >= Math.abs(dx) && dy > 1) { var y0 = Math.min(S.lp.y, p.y), y1 = Math.max(S.lp.y, p.y), hit = false; for (var r=0;r<GR;r++) for (var c=0;c<GC;c++){ var cx = CR.x+c*CW+CW/2, cy = CR.y+r*CH+CH/2; if (Math.abs(cx-p.x) < 100 && cy > y0-60 && cy < y1+60) { var ix = r*GC+c; if (S.d[ix] > 0.45) { S.d[ix] = 0.42; hit = true; } } }
        if (hit) { S.tray = Math.min(0.6, S.tray+0.012); if (Math.random() < 0.5) S.parts.push({ x:p.x+(Math.random()-0.5)*120, y:p.y, vx:(Math.random()-0.5)*2, vy:3+Math.random()*3, a:0.6, s:5+Math.random()*7, c:'120,104,84' }); if (Math.random() < 0.15) beep(180+Math.random()*60, .04, 'sawtooth', .02); }
        if (!S.d.some(function(v){ return v > 0.45; })) { S.ph = 1; S.pp = null; beep(700,.1,'triangle',.1); return; } } }
    S.lp = p; S.pp = p; });
  function pUp(){ if (!S) return; S.pp = null; S.sl = false; S.act = null; hissSet(0); }
  cv.addEventListener('pointerup', pUp); cv.addEventListener('pointercancel', pUp);

  $('ahHome').addEventListener('click', showMenu); $('ahRe').addEventListener('click', function(){ if (I >= 0) start(I); });
  $('ahBack').addEventListener('click', function(){ if (window.KBbriefHide) KBbriefHide(); stop(); ah.style.display = 'none'; if (window.KBhub) window.KBhub(); });
  window.KBahu = showMenu;
  window.__A = { state:function(){ return S; }, i:function(){ return I; }, spots:function(){ return spots().map(function(sp){ return { k:sp.k, x:sp.x, y:sp.y, t:sp.t, r:sp.r, dir:sp.dir, dist:sp.dist, deg:sp.deg, ms:sp.ms, bad:!!(sp.need && sp.need()) }; }); }, start:start };
  var m = /^#a(\d)?$/.exec(location.hash);
  if (m) { showMenu(); if (m[1]) start(+m[1]-1); }
})();
