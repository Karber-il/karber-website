(function(){
  var stage = document.getElementById('stage');
  var css = document.createElement('style');
  css.textContent = [
    '#pk{position:absolute;inset:0;display:none;background:#2a2622;z-index:10;direction:rtl;touch-action:none;overflow:hidden}',
    '#stage #pk .pv{left:0;top:0;width:1024px;height:1536px;object-fit:cover;transform-origin:0 0;transition:opacity .45s}',
    '#pkCv{position:absolute;left:0;top:0}',
    '#pkBar{position:absolute;left:0;right:0;top:1356px;display:none;justify-content:center;gap:26px;direction:ltr}',
    '#pkBar button{width:150px;height:150px;border-radius:50%;border:6px solid #fbf6ec;background:#3a2e22 center/cover no-repeat;cursor:pointer;padding:0;opacity:.75;box-shadow:0 8px 0 rgba(0,0,0,.3)}',
    '#pkBar button.on{border-color:#ffca1e;opacity:1;transform:scale(1.1)}',
    '#pkLab{position:absolute;right:130px;top:40px;height:56px;padding:0 26px;border-radius:28px;background:rgba(58,46,34,.82);color:#fbf6ec;font-size:34px;font-weight:700;line-height:56px}',
    '#pkHint{position:absolute;left:70px;right:70px;top:984px;height:92px;border-radius:46px;background:#ffca1e;border:5px solid #3a2e22;color:#3a2e22;font-size:42px;font-weight:700;line-height:82px;text-align:center;pointer-events:none;display:none}',
    '#pkHint.go{background:#5f9a4a;color:#fbf6ec}',
    '#pkG{position:absolute;left:26px;top:138px;width:190px;height:190px;display:none;pointer-events:none;filter:drop-shadow(0 8px 0 rgba(0,0,0,.25))}',
    '#pkGd{position:absolute;left:130px;top:22px;height:92px;padding:0 30px;border-radius:46px;border:4px solid #3a2e22;background:rgba(251,246,236,.92);font:700 32px Heebo,sans-serif;color:#3a2e22;cursor:pointer;display:none}',
    '#pkGd.on{background:#ffca1e}',
    '#pkMenu{position:absolute;inset:0;background:#f3ebdd;z-index:3}',
    '#pkMenu h2{margin:150px 0 6px;text-align:center;font-size:64px;font-weight:700;color:#3a2e22}',
    '#pkMenu p{margin:0 60px;text-align:center;font-size:36px;font-weight:500;color:#4d4d4d;line-height:1.3}',
    '.pl{position:absolute;width:290px;height:330px;border-radius:30px;border:5px solid #3a2e22;background:#e6d9c3 center/cover no-repeat;cursor:pointer;font-family:inherit;padding:0;overflow:hidden;box-shadow:0 10px 0 rgba(58,46,34,.18)}',
    '.pl b{position:absolute;right:12px;top:12px;width:64px;height:64px;border-radius:50%;background:#ffca1e;border:5px solid #3a2e22;font:700 36px/54px Heebo,sans-serif;color:#3a2e22;text-align:center}',
    '.pl.done b{background:#5f9a4a;color:#fbf6ec}',
    '.pl span{position:absolute;left:0;right:0;bottom:0;padding:12px 8px 14px;background:rgba(251,246,236,.95);border-top:5px solid #3a2e22;font-size:31px;font-weight:700;color:#3a2e22;line-height:1.15;text-align:center}',
    '.pl:active{transform:translateY(5px)}',
    '#pkVeil{position:absolute;inset:0;background:rgba(43,39,35,.55);display:none;align-items:center;justify-content:center;z-index:5}',
    '#pkVeil.on{display:flex;animation:vfade .3s ease-out}',
    '#pkVeil.scene{background:#2a2622;align-items:flex-end;overflow:hidden}',
    '#stage #pkVeil .scimg{left:0;top:0;width:1024px;height:1536px;object-fit:cover;animation:scz 9s ease-out both}',
    '#pkVeil .scbar{position:relative;width:100%;padding:150px 40px 54px;background:linear-gradient(transparent,rgba(42,38,34,.88) 45%);display:flex;align-items:center;justify-content:center;gap:22px;direction:rtl;animation:scup .6s .9s ease-out both}',
    '#pkVeil .scbar svg.ok{width:92px;height:92px;flex:none}',
    '#pkVeil .scbar b{font-size:44px;line-height:1.2;font-weight:700;color:#fbf6ec;margin-left:auto;text-align:right}',
    '#pkVeil .scbar button{height:104px;padding:0 40px;border-radius:52px;border:5px solid #fbf6ec;background:transparent;font:700 42px Heebo,sans-serif;color:#fbf6ec;cursor:pointer;flex:none}',
    '#pkVeil .scbar button.n{background:#ffca1e;border-color:#ffca1e;color:#3a2e22}'
  ].join('\n');
  document.head.appendChild(css);

  var HOME = '<svg viewBox="0 0 50 50"><path d="M8 24 L25 9 L42 24 M13 21 L13 40 L37 40 L37 21" fill="none" stroke="#3a2e22" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var BACK = '<svg viewBox="0 0 50 50"><path d="M20 10 L35 25 L20 40" fill="none" stroke="#3a2e22" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var REDO = '<svg viewBox="0 0 60 60"><path d="M46 30 A16 16 0 1 1 38 16" fill="none" stroke="#3a2e22" stroke-width="7" stroke-linecap="round"/><path d="M33 7 L40 16 L30 22" fill="none" stroke="#3a2e22" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var OKSVG = '<svg class="ok" viewBox="0 0 150 150"><circle cx="75" cy="75" r="62" fill="#5f9a4a" stroke="#fbf6ec" stroke-width="7"/><path d="M45 77 L67 100 L107 54" fill="none" stroke="#fbf6ec" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  stage.insertAdjacentHTML('beforeend',
    '<div id="pk"><img class="pv" id="pkA" alt=""><img class="pv" id="pkB" alt="" style="opacity:0"><canvas id="pkCv" width="1024" height="1536"></canvas><div id="pkBar"></div>' +
    '<svg id="pkG" viewBox="0 0 156 156"><circle cx="78" cy="78" r="72" fill="#fbf6ec" stroke="#3a2e22" stroke-width="8"/><path d="M30 110 A56 56 0 0 1 60 25" fill="none" stroke="#5f9a4a" stroke-width="10"/><path d="M60 25 A56 56 0 0 1 126 110" fill="none" stroke="#c9553b" stroke-width="10"/><g id="pkGn"><path d="M78 78 L78 30" stroke="#3a2e22" stroke-width="7" stroke-linecap="round"/></g><circle cx="78" cy="78" r="9" fill="#3a2e22"/><text x="78" y="128" text-anchor="middle" font-family="Heebo,sans-serif" font-weight="700" font-size="24" fill="#3a2e22">bar</text></svg>' +
    '<div id="pkLab"></div><div id="pkHint"></div>' +
    '<button class="tbtn" id="pkHome" style="right:22px;top:22px" aria-label="תפריט השלבים">' + HOME + '</button><button class="tbtn" id="pkRe" style="left:22px;top:22px" aria-label="התחל מחדש">' + REDO + '</button><button id="pkGd">הדרכה</button>' +
    '<div id="pkMenu"><button class="tbtn" id="pkBack" style="right:22px;top:22px" aria-label="חזרה">' + BACK + '</button><h2>ניתוק וקיפול</h2><p>מסוף ההתזה ועד שהציוד ברכב</p><div id="pkLs"></div></div>' +
    '<div id="pkVeil"></div></div>');

  var $ = function(id){ return document.getElementById(id); };
  var pk = $('pk'), cv = $('pkCv'), g = cv.getContext('2d'), veil = $('pkVeil'), hint = $('pkHint'), A = $('pkA'), B = $('pkB'), bar = $('pkBar');
  var floorImg = new Image(); floorImg.src = 'assets/k_floor.jpg';
  function pt(e){ var r = stage.getBoundingClientRect(), s = r.width/1024; return { x:(e.clientX-r.left)/s, y:(e.clientY-r.top)/s }; }

  // ---- sound
  var actx = null, hiss = null, eng = null;
  function ac(){ try { actx = actx || new (window.AudioContext||window.webkitAudioContext)(); } catch(e){} return actx; }
  function beep(f, d, type, vol){ try { var c = ac(), o = c.createOscillator(), e = c.createGain(); o.type = type||'sine'; o.frequency.value = f; e.gain.value = vol||0.1; e.gain.exponentialRampToValueAtTime(0.0001, c.currentTime+d); o.connect(e); e.connect(c.destination); o.start(); o.stop(c.currentTime+d); } catch(e){} }
  function hissSet(v){ try { var c = ac(); if (!hiss) { var n = c.sampleRate, buf = c.createBuffer(1, n, n), dd = buf.getChannelData(0); for (var i=0;i<n;i++) dd[i] = Math.random()*2-1; var s = c.createBufferSource(); s.buffer = buf; s.loop = true; var f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 1800; var gn = c.createGain(); gn.gain.value = 0; s.connect(f); f.connect(gn); gn.connect(c.destination); s.start(); hiss = gn; } hiss.gain.setTargetAtTime(v, c.currentTime, 0.06); } catch(e){} }
  function engSet(on){ try { var c = ac(); if (on && !eng) { var gn = c.createGain(); gn.gain.value = 0.012; var lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 220; gn.connect(lp); lp.connect(c.destination); var o1 = c.createOscillator(), o2 = c.createOscillator(); o1.type = 'sawtooth'; o2.type = 'square'; o1.frequency.value = 46; o2.frequency.value = 93; o1.connect(gn); o2.connect(gn); o1.start(); o2.start(); eng = { g:gn, o:[o1,o2] }; }
      else if (!on && eng) { var e2 = eng; eng = null; e2.g.gain.setTargetAtTime(0, c.currentTime, 0.35); e2.o.forEach(function(o){ o.frequency.setTargetAtTime(12, c.currentTime, 0.4); o.stop(c.currentTime+1.6); }); } } catch(e){} }
  function quiet(){ hissSet(0); engSet(false); }

  var MSG = {
    wet:'עוד יש קרח או לחות במכונה.|מתיזים עד שהקרח נגמר, וממשיכים באוויר בלבד כדקה.',
    airOpen:'האוויר עדיין פתוח.|קודם סוגרים את האוויר בקומפרסור, ואז מכבים את המכונה.',
    early:'מוקדם מדי לשחרר לחץ.|הסדר: סוגרים אוויר, מכבים מתג, ואז פותחים את ברז השחרור.',
    cables:'קודם כבלים.|מנתקים כבל חשמל וכבל בקרה, ורק אחר כך את הצינורות.',
    running:'המנוע עוד עובד.|קודם מכבים את הקומפרסור, ואז מרוקנים את הלחץ מהקו.',
    press:'יש לחץ בצינור.|מחכים ל־0 בר ומרוקנים את הקו. לא מנתקים צינור בלחץ.',
    hitched:'הדלתות לא נפתחות כשהעגלה מחוברת.|מנתקים קודם את העגלה מהרכב.',
    low:'השולחן נמוך מדי.|מרימים את שולחן ההרמה לגובה רצפת הרכב, ורק אז דוחפים.'
  };
  function has(S, a){ return !a.some(function(k){ return !S.done[k]; }); }

  var ST = [
    { name:'ריקון וייבוש', win:'המכונה ריקה ויבשה', sc:'sc_walk', view:'k1',
      spots:function(S){ return [
        { k:'trig', x:300, y:430, r:120, t:'hold', ms:7000, hiss:0.09, on:!S.done.look,
          prog:function(f){ var n = f < 0.6 ? 5 : 1; for (var i=0;i<n;i++) S.parts.push({ x:40+Math.random()*20, y:925, vx:-0.5+Math.random()*7, vy:1+Math.random()*5, a:f < 0.6 ? 0.9 : 0.35, s:f < 0.6 ? 8+Math.random()*16 : 5+Math.random()*8 }); } },
        { k:'look', x:794, y:294, r:105, t:'tap', need:function(){ return S.done.trig ? null : MSG.wet; }, fn:function(){ S.zm = { z:2, x:794, y:294 }; S.badge.push({ x:794, y:294 }); setTimeout(function(){ if (S.done.look && !S.over) S.zm = { z:2.1, x:330, y:410 }; }, 1300); } },
        { k:'safe', x:352, y:386, r:60, t:'pull', dist:60, dir:[1,-0.3], on:!!S.done.look } ]; },
      end:function(S){ return S.done.safe; } },
    { name:'סגירת אוויר וכיבוי', win:'אין לחץ במכונה', sc:'sc_hall', view:'k4', bar:['k4','k3f','k2'], gauge:7,
      spots:function(S){ return [
        { v:'k4', k:'valve', x:678, y:594, r:105, t:'turn', deg:70 },
        { v:'k3f', k:'sw', x:282, y:251, r:75, t:'tap', need:function(){ return S.done.valve ? null : MSG.airOpen; } },
        { v:'k2', k:'bleed', x:294, y:952, r:100, t:'turn', deg:70, need:function(){ return has(S, ['valve','sw']) ? null : MSG.early; }, fn:function(){ S.drop = S.now; } } ]; },
      draw:function(S){ if (S.done.sw && S.view === 'k3f') { [358,422].forEach(function(x){ var p = scr(S, { x:x, y:256 }); g.fillStyle = '#23201c'; g.beginPath(); g.arc(p.x, p.y, 17, 0, 6.3); g.fill(); }); }
        if (S.drop) { var f = Math.min(1, (S.now-S.drop)/2200); S.g = 7*(1-f); hissSet(f < 1 ? 0.1*(1-f) : 0); if (f < 1 && S.view === 'k2') for (var i=0;i<2;i++) S.parts.push({ x:300, y:960, vx:-6+Math.random()*3, vy:-2+Math.random()*4, a:0.5, s:6+Math.random()*10 }); if (f >= 1) S.gz = true; } },
      end:function(S){ return S.gz; } },
    { name:'ניתוק מהמכונה', win:'המכונה מנותקת', sc:'d5', view:'k2', bar:['k2','k3f'],
      spots:function(S){ var c = function(){ return has(S, ['pw','ctl']) ? null : MSG.cables; }; return [
        { v:'k2', k:'pw', x:712, y:960, r:85, t:'pull', badge:1 },
        { v:'k2', k:'air', x:474, y:934, r:95, t:'pull', badge:1, need:c },
        { v:'k3f', k:'ctl', x:653, y:742, r:75, t:'pull', badge:1 },
        { v:'k3f', k:'blast', x:358, y:717, r:100, t:'pull', badge:1, need:c } ]; },
      end:function(S){ return has(S, ['pw','air','ctl','blast']); } },
    { name:'כיבוי הקומפרסור', win:'הקומפרסור כבוי והצינור מנותק', sc:'d2', view:'k4', gauge:7, engine:true,
      spots:function(S){ return [
        { k:'key', x:609, y:353, r:90, t:'turn', deg:60, fn:function(){ engSet(false); } },
        { k:'drain', x:678, y:594, r:95, t:'hold', ms:2500, hiss:0.1, need:function(){ return S.done.key ? null : MSG.running; }, prog:function(f){ S.g = 7*(1-f); S.parts.push({ x:660, y:700, vx:-2+Math.random()*4, vy:2+Math.random()*4, a:0.45, s:6+Math.random()*10 }); } },
        { k:'claw', x:653, y:716, r:95, t:'turn', deg:70, badge:1, on:!!S.done.key || !S.done.key, need:function(){ return S.done.drain ? null : MSG.press; } } ]; },
      end:function(S){ return S.done.claw; } },
    { name:'יישור הצינור', win:'הצינור ישר, בלי פיתולים', kind:'straight', sc:'d4', thumb:'d4' },
    { name:'גלגול בשניים', win:'15 לולאות, בלי פיתול', kind:'coil', sc:'d3', thumb:'d3' },
    { name:'ניילון נצמד', win:'הסליל קשור', kind:'wrap', sc:'p_coil', thumb:'p_coil' },
    { name:'קיפול על המכונה', win:'המכונה ארוזה', sc:'sc_lift', view:'k8a',
      spots:function(S){ return [
        { k:'h1', x:215, y:1140, r:150, t:'drag', rect:[10,990,420,300], to:{ x:486, y:160, r:190 } },
        { k:'h2', x:560, y:1175, r:105, t:'drag', rect:[445,1070,230,215], to:{ x:740, y:420, r:180 } },
        { k:'h3', x:835, y:1170, r:130, t:'drag', rect:[668,1020,340,315], to:{ x:740, y:580, r:190 } } ]; },
      end:function(S){ if (has(S, ['h1','h2','h3']) && !S.fin) { S.fin = S.now; setView(S, 'k8b'); } return S.fin && S.now-S.fin > 1100; } },
    { name:'העמסה לרכב', win:'הציוד ברכב', sc:'p_load', view:'k9a',
      spots:function(S){ return [
        { v:'k9a', k:'un', x:626, y:716, r:105, t:'pull', dist:150, fn:function(){ setView(S, 'k9b'); } },
        { v:'k9a', k:'doorX', x:630, y:420, r:150, t:'tap', need:function(){ return MSG.hitched; } },
        { v:'k9b', k:'door', x:442, y:400, r:170, t:'pull', dist:110, dir:[1,0], fn:function(){ setView(S, 'k9c'); } },
        { v:'k9c', k:'pump', x:429, y:1130, r:150, t:'hold', ms:2600, dir:[0,-1], prog:function(f){ if (Math.floor(f*9) !== S.pp) { S.pp = Math.floor(f*9); beep(160+S.pp*18, .09, 'square', .05); } }, fn:function(){ setView(S, 'k9d'); } },
        { v:'k9c', k:'pushX', x:429, y:820, r:130, t:'tap', need:function(){ return MSG.low; } },
        { v:'k9d', k:'push', x:422, y:500, r:140, t:'pull', dist:110, dir:[0,-1], fn:function(){ setView(S, 'k9e'); } },
        { v:'k9e', k:'shut', x:410, y:430, r:230, t:'tap' } ]; },
      end:function(S){ return S.done.shut; } }
  ];
  var SUB = ["מתיזים עד שנגמר הקרח, ואז אוויר בלבד.", "אוויר, מתג, ברז שחרור. בסדר הזה.", "קודם כבלים, אחר כך צינורות.", "מכבים, מרוקנים את הקו, ורק אז מנתקים.", "מושכים את הקצה עד שאין פיתולים.", "לולאה, סיבוב. לולאה, סיבוב.", "שתי נקודות, אחת מול השנייה.", "כל דבר חוזר למקום שלו.", "העגלה מנותקת, והשולחן בגובה הרצפה."], BI = ['p1','p2','p3','p4','n_pull','n_coil','n_wrap','p_packed','sc_sunrise'];
  var N = ST.length, DONE = {}, GUIDE = true;
  try { DONE = JSON.parse(localStorage.getItem('karberPDone') || '{}') || {}; GUIDE = localStorage.getItem('karberTGuide') !== '0'; } catch(e){}
  var I = -1, S = null, raf = 0, LOOPS = 15;

  function stop(){ if (raf) cancelAnimationFrame(raf); raf = 0; quiet(); }
  function clearVeil(){ veil.classList.remove('on','scene'); veil.innerHTML = ''; }
  var EP = 0;
  function showMenu(){ EP++;
    if (window.KBbriefHide) KBbriefHide(); stop(); clearVeil(); S = null;
    var h = ''; ST.forEach(function(s, i){ h += '<button class="pl' + (DONE[i] ? ' done' : '') + '" data-i="' + i + '" style="left:' + (1024-48-290-(i%3)*319) + 'px;top:' + (400 + Math.floor(i/3)*362) + 'px;background-image:url(assets/' + (s.thumb || s.view) + '.jpg)"><b>' + (i+1) + '</b><span>' + s.name + '</span></button>'; });
    $('pkLs').innerHTML = h;
    Array.prototype.forEach.call(document.querySelectorAll('.pl'), function(b){ b.addEventListener('click', function(){ start(+b.getAttribute('data-i')); }); });
    var hub = $('hub'); if (hub) hub.style.display = 'none'; $('home').style.display = 'none';
    pk.style.display = 'block'; $('pkMenu').style.display = 'block';
  }
  function setView(S0, v, instant){
    if (S0.view === v && !instant) return; S0.view = v; S0.act = null;
    if (instant) { A.src = 'assets/' + v + '.jpg'; A.style.opacity = 1; B.style.opacity = 0; S0.top = A; }
    else { var nx = S0.top === A ? B : A, old = S0.top; nx.src = 'assets/' + v + '.jpg'; nx.style.opacity = 1; old.style.opacity = 0; S0.top = nx; beep(420, .08, 'triangle', .05); }
    Array.prototype.forEach.call(bar.children, function(b){ b.classList.toggle('on', b.getAttribute('data-v') === v); });
  }
  function start(i){ EP++;
    I = i; var s = ST[i]; clearVeil(); stop(); $('pkMenu').style.display = 'none';
    $('pkLab').textContent = (i+1) + '/' + N + '  ' + s.name;
    S = { done:{}, acc:{}, rot:{}, parts:[], badge:[], gone:[], act:null, g:s.gauge || 0, over:false, now:performance.now(), last:performance.now(), zm:{ z:1, x:512, y:768 }, zc:{ z:1, tx:0, ty:0 }, top:A };
    var canvas = !!s.kind; A.style.display = B.style.display = canvas ? 'none' : 'block';
    $('pkG').style.display = s.gauge !== undefined ? 'block' : 'none'; $('pkGd').style.display = s.kind === 'coil' ? 'block' : 'none'; $('pkGd').classList.toggle('on', GUIDE);
    hint.style.display = 'none'; bar.style.display = s.bar ? 'flex' : 'none';
    if (s.bar) { bar.innerHTML = s.bar.map(function(v){ return '<button data-v="' + v + '" style="background-image:url(assets/' + v + '.jpg)"></button>'; }).join('');
      Array.prototype.forEach.call(bar.children, function(b){ b.addEventListener('click', function(){ if (S && !S.over) setView(S, b.getAttribute('data-v')); }); }); }
    if (!canvas) { setView(S, s.view, true); if (s.engine) engSet(true); }
    else if (s.kind === 'straight') { S.h = { x:430, y:520 }; S.drag = false; }
    else if (s.kind === 'coil') { S.loops = 0; S.rotT = 0; S.padA = -90; S.knobA = -90; S.lastIn = 'l'; }
    else if (s.kind === 'wrap') { S.marks = []; }
    raf = requestAnimationFrame(loop);
    if (window.KBbrief) { var eg = s.engine; KBbrief({ key:'p'+i, img:'assets/'+BI[i]+'.jpg', n:(i+1)+' / '+N, title:s.name, sub:SUB[i] }, null); if (eg && KBbriefOn()) { engSet(false); S.engWait = true; } }
  }
  function fail(msg){
    if (!S || S.over) return; S.over = true; S.act = null; quiet(); var p = msg.split('|'), i = I, ep = EP;
    beep(110,.22,'sawtooth',.16); try { if (navigator.vibrate) navigator.vibrate(120); } catch(e){}
    setTimeout(function(){ if (I !== i || EP !== ep) return; veil.classList.remove('scene');
      veil.innerHTML = '<div class="card"><div class="bar"></div><svg class="ico" viewBox="0 0 150 150"><path d="M75 16 L138 128 L12 128 Z" fill="#ffca1e" stroke="#3a2e22" stroke-width="7" stroke-linejoin="round"/><path d="M75 56 L75 94" stroke="#3a2e22" stroke-width="11" stroke-linecap="round"/><circle cx="75" cy="111" r="6.5" fill="#3a2e22"/></svg><p>' + p[0] + '</p><div class="fix"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="#5f9a4a"/><path d="M18 31 L27 40 L43 21" fill="none" stroke="#fbf6ec" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' + p[1] + '</span></div><button class="retry"><span>נסה שוב</span></button></div>';
      veil.classList.add('on'); veil.querySelector('button').onclick = function(){ start(i); }; }, 450);
  }
  function win(){
    if (!S || S.over) return; S.over = true; S.act = null; quiet(); var ep = EP, i = I, s = ST[i]; DONE[i] = 1; try { localStorage.setItem('karberPDone', JSON.stringify(DONE)); } catch(e){}
    [660,880,1320].forEach(function(f, k){ setTimeout(function(){ beep(f,.22,'triangle',.12); }, k*130); });
    setTimeout(function(){ if (I !== i || EP !== ep) return; hint.style.display = 'none'; veil.classList.add('scene');
      veil.innerHTML = '<img class="scimg" src="assets/' + s.sc + '.jpg" alt=""><div class="scbar">' + OKSVG + '<b>' + s.win + '</b><button data-k="r">שוב</button>' + (i < N-1 ? '<button class="n" data-k="n">הבא</button>' : '<button class="n" data-k="m">סיום</button>') + '</div>';
      veil.classList.add('on');
      veil.querySelector('[data-k=r]').onclick = function(){ start(i); };
      var nb = veil.querySelector('[data-k=n]'); if (nb) nb.onclick = function(){ start(i+1); };
      var mb = veil.querySelector('[data-k=m]'); if (mb) mb.onclick = showMenu; }, 900);
  }

  // ---- illustrated stages: gestures on hot spots of the picture
  function scr(S0, p){ return { x:p.x*S0.zc.z+S0.zc.tx, y:p.y*S0.zc.z+S0.zc.ty }; }
  function spots(){ var s = ST[I]; return s.spots(S).filter(function(sp){ return (!sp.v || sp.v === S.view) && !S.done[sp.k] && sp.on !== false; }); }
  function complete(sp){ S.done[sp.k] = 1; S.act = null; hissSet(0); beep(700,.1,'triangle',.1); try { if (navigator.vibrate) navigator.vibrate(30); } catch(e){}
    if (sp.badge) S.badge.push({ x:sp.x, y:sp.y, v:S.view }); if (sp.t === 'drag') S.gone.push(sp); if (sp.fn) sp.fn(); }
  function imgPatch(sx, sy, sw, sh, dx, dy, dw, dh){ var im = S.top, k = (im.naturalWidth || 800)/1024; try { g.drawImage(im, sx*k, sy*k, sw*k, sh*k, dx, dy, dw, dh); } catch(e){} }
  function arrow(x, y, dx, dy, len){ var L = Math.hypot(dx,dy) || 1; dx /= L; dy /= L; var ex = x+dx*len, ey = y+dy*len; g.beginPath(); g.moveTo(x,y); g.lineTo(ex,ey); g.moveTo(ex-dx*22-dy*16, ey-dy*22+dx*16); g.lineTo(ex,ey); g.lineTo(ex-dx*22+dy*16, ey-dy*22-dx*16); g.stroke(); }
  function drawPics(dt){
    var s = ST[I], z = S.zc, tz = S.zm.z, ttx = tz === 1 ? 0 : Math.max(1024-1024*tz, Math.min(0, 512-S.zm.x*tz)), tty = tz === 1 ? 0 : Math.max(1536-1536*tz, Math.min(0, 700-S.zm.y*tz)), kk = Math.min(1, dt/260);
    z.z += (tz-z.z)*kk; z.tx += (ttx-z.tx)*kk; z.ty += (tty-z.ty)*kk; var tf = 'translate(' + z.tx.toFixed(1) + 'px,' + z.ty.toFixed(1) + 'px) scale(' + z.z.toFixed(3) + ')'; A.style.transform = tf; B.style.transform = tf;
    g.clearRect(0,0,1024,1536);
    // items already put away: cover their old place with clean floor
    S.gone.forEach(function(sp){ var r = sp.rect; g.save(); g.beginPath(); g.ellipse(r[0]+r[2]/2, r[1]+r[3]/2, r[2]/2, r[3]/2, 0, 0, 6.3); g.clip(); imgPatch(r[0], 1345, r[2], 185, r[0], r[1], r[2], r[3]); g.restore();
      g.strokeStyle = '#3a2e22'; g.lineWidth = 6; g.fillStyle = '#5f9a4a'; g.beginPath(); g.arc(sp.to.x, sp.to.y, 34, 0, 6.3); g.fill(); g.stroke(); g.strokeStyle = '#fbf6ec'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(sp.to.x-14, sp.to.y+1); g.lineTo(sp.to.x-4, sp.to.y+12); g.lineTo(sp.to.x+15, sp.to.y-11); g.stroke(); });
    if (s.draw) s.draw(S);
    var t = S.now/1000, list = S.over || S.fin ? [] : spots();
    list.forEach(function(sp){ var p = scr(S, sp), r = sp.r*z.z, act = S.act && S.act.sp.k === sp.k, pu = 0.5+0.5*Math.sin(t*4);
      if (sp.t === 'drag' && act) return;
      g.lineCap = 'round'; g.strokeStyle = 'rgba(58,46,34,.55)'; g.lineWidth = 12; g.beginPath(); g.arc(p.x, p.y, r*(0.82+0.06*pu), 0, 6.3); g.stroke();
      g.strokeStyle = 'rgba(255,202,30,' + (0.75+0.25*pu) + ')'; g.lineWidth = 7; g.stroke();
      g.strokeStyle = '#fbf6ec'; g.lineWidth = 7;
      if (sp.t === 'turn') { var a0 = t*2.2; g.beginPath(); g.arc(p.x, p.y, r*0.5, a0, a0+4.2); g.stroke(); var ex = p.x+r*0.5*Math.cos(a0+4.2), ey = p.y+r*0.5*Math.sin(a0+4.2); g.beginPath(); g.arc(ex, ey, 9, 0, 6.3); g.fillStyle = '#fbf6ec'; g.fill(); }
      else if (sp.t === 'pull' || sp.t === 'drag') { var d = sp.to ? [sp.to.x-sp.x, sp.to.y-sp.y] : (sp.dir || [0,1]), o = 12*pu; var L = Math.hypot(d[0],d[1]) || 1; arrow(p.x+d[0]/L*o, p.y+d[1]/L*o, d[0], d[1], r*0.55); }
      else if (sp.t === 'hold') { g.beginPath(); g.arc(p.x, p.y, r*0.22+6*pu, 0, 6.3); g.fillStyle = '#fbf6ec'; g.fill(); }
      else { g.beginPath(); g.arc(p.x, p.y, 12+4*pu, 0, 6.3); g.fillStyle = '#fbf6ec'; g.fill(); }
      var f = sp.t === 'hold' ? (S.acc[sp.k] || 0)/sp.ms : (sp.t === 'turn' ? Math.abs(S.rot[sp.k] || 0)/sp.deg : 0);
      if (f > 0) { g.strokeStyle = '#5f9a4a'; g.lineWidth = 14; g.beginPath(); g.arc(p.x, p.y, r*0.85, -Math.PI/2, -Math.PI/2+f*6.283); g.stroke(); } });
    // thing being pulled or dragged follows the finger
    if (S.act && (S.act.sp.t === 'pull' || S.act.sp.t === 'drag')) { var sp = S.act.sp, o2 = S.act.off || { x:0, y:0 };
      if (sp.t === 'drag') { var r2 = sp.rect; g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 24; g.shadowOffsetY = 14; g.beginPath(); g.ellipse(r2[0]+r2[2]/2+o2.x, r2[1]+r2[3]/2+o2.y, r2[2]/2, r2[3]/2, 0, 0, 6.3); g.fillStyle = 'rgba(0,0,0,.01)'; g.fill(); g.restore();
        g.save(); g.beginPath(); g.ellipse(r2[0]+r2[2]/2+o2.x, r2[1]+r2[3]/2+o2.y, r2[2]/2, r2[3]/2, 0, 0, 6.3); g.clip(); imgPatch(r2[0], r2[1], r2[2], r2[3], r2[0]+o2.x, r2[1]+o2.y, r2[2], r2[3]); g.restore();
        var tg = sp.to; g.strokeStyle = '#5f9a4a'; g.lineWidth = 9; g.setLineDash([18,14]); g.beginPath(); g.arc(tg.x, tg.y, 90, 0, 6.3); g.stroke(); g.setLineDash([]); }
      else { var p2 = scr(S, sp), rr = sp.r*z.z*0.8; g.save(); g.beginPath(); g.arc(p2.x+o2.x, p2.y+o2.y, rr, 0, 6.3); g.clip(); imgPatch(sp.x-sp.r*0.8, sp.y-sp.r*0.8, sp.r*1.6, sp.r*1.6, p2.x+o2.x-rr, p2.y+o2.y-rr, rr*2, rr*2); g.restore(); g.strokeStyle = '#fbf6ec'; g.lineWidth = 6; g.beginPath(); g.arc(p2.x+o2.x, p2.y+o2.y, rr, 0, 6.3); g.stroke(); } }
    S.badge.forEach(function(b){ if (b.v && b.v !== S.view) return; var p = scr(S, b); g.fillStyle = '#5f9a4a'; g.strokeStyle = '#3a2e22'; g.lineWidth = 6; g.beginPath(); g.arc(p.x, p.y, 38, 0, 6.3); g.fill(); g.stroke(); g.strokeStyle = '#fbf6ec'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(p.x-16, p.y+1); g.lineTo(p.x-5, p.y+13); g.lineTo(p.x+17, p.y-12); g.stroke(); });
    for (var i=S.parts.length-1; i>=0; i--){ var q = S.parts[i]; q.x += q.vx*dt/16; q.y += q.vy*dt/16; q.a -= dt/900; q.s += dt/40; if (q.a <= 0) { S.parts.splice(i,1); continue; } var pp = scr(S, q); g.fillStyle = 'rgba(255,255,255,' + q.a.toFixed(2) + ')'; g.beginPath(); g.arc(pp.x, pp.y, q.s*z.z, 0, 6.3); g.fill(); }
    if (S.act && S.act.sp.t === 'hold') { var h = S.act.sp; S.acc[h.k] = (S.acc[h.k] || 0) + dt; var f2 = Math.min(1, S.acc[h.k]/h.ms); if (h.hiss) hissSet(h.hiss); if (h.prog) h.prog(f2); if (f2 >= 1) complete(h); }
    if (s.gauge !== undefined) $('pkGn').setAttribute('transform', 'rotate(' + (-120 + Math.min(10, S.g)*24) + ' 78 78)');
    if (!S.over && s.end(S)) win();
  }

  // ---- top-down drawing for the hose stages
  function floor(){ g.clearRect(0,0,1024,1536); if (floorImg.complete && floorImg.naturalWidth) g.drawImage(floorImg, 0, 0, 1024, 1536); else { g.fillStyle = '#e9dfcc'; g.fillRect(0,0,1024,1536); } }
  function tech(x, y, a){ g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = 'rgba(40,30,20,.2)'; g.beginPath(); g.ellipse(10, 14, 84, 52, 0, 0, 6.3); g.fill();
    g.strokeStyle = '#2a2622'; g.lineWidth = 30; g.lineCap = 'round'; g.beginPath(); g.moveTo(-10,-46); g.lineTo(62,-26); g.moveTo(-10,46); g.lineTo(62,26); g.stroke(); g.strokeStyle = '#5b5852'; g.lineWidth = 20; g.stroke();
    g.fillStyle = '#2a2622'; g.beginPath(); g.arc(64,-26,13,0,6.3); g.arc(64,26,13,0,6.3); g.fill();
    g.fillStyle = '#4a4742'; g.strokeStyle = '#2a2622'; g.lineWidth = 5; g.beginPath(); g.ellipse(-8, 0, 40, 62, 0, 0, 6.3); g.fill(); g.stroke();
    g.fillStyle = '#ffca1e'; g.beginPath(); g.arc(-2,-34,13,0,6.3); g.arc(-2,34,13,0,6.3); g.fill(); g.stroke();
    g.fillStyle = '#f4f1ea'; g.beginPath(); g.arc(0, 0, 33, 0, 6.3); g.fill(); g.stroke(); g.strokeStyle = 'rgba(42,38,34,.35)'; g.lineWidth = 4; g.beginPath(); g.moveTo(-26,0); g.lineTo(28,0); g.stroke();
    g.restore(); }
  function path(pts){ g.beginPath(); pts.forEach(function(p, i){ if (i) g.lineTo(p.x,p.y); else g.moveTo(p.x,p.y); }); }
  function hose(pts, col, w){ g.lineCap = 'round'; g.lineJoin = 'round'; g.save(); g.translate(7, 10); g.strokeStyle = 'rgba(40,30,20,.2)'; g.lineWidth = w+10; path(pts); g.stroke(); g.restore();
    g.strokeStyle = '#3a2e22'; g.lineWidth = w+9; path(pts); g.stroke(); g.strokeStyle = col; g.lineWidth = w; g.stroke();
    g.save(); g.translate(-3,-4); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = w*0.22; path(pts); g.stroke(); g.restore(); }
  function ring(cx, cy, r, col, a0, a1){ var pts = []; for (var a=a0; a<=a1+0.001; a+=0.12) pts.push({ x:cx+r*Math.cos(a), y:cy+r*Math.sin(a) }); if (pts.length > 1) hose(pts, col, 20); }
  function claw(x, y){ g.fillStyle = '#b9bbb8'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 24, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = '#3a2e22'; g.beginPath(); g.arc(x, y, 9, 0, 6.3); g.fill(); }

  var P0 = { x:170, y:270 }, TG = { x:850, y:1200 };
  function drawStraight(){
    floor(); var L = Math.hypot(TG.x-P0.x, TG.y-P0.y), dx = S.h.x-P0.x, dy = S.h.y-P0.y, d = Math.hypot(dx,dy) || 1, slack = Math.max(0, 1-d/L), nx = -dy/d, ny = dx/d, pts = [], t = S.now/1000;
    g.strokeStyle = 'rgba(58,46,34,.5)'; g.lineWidth = 14; g.setLineDash([20,16]); g.beginPath(); g.arc(TG.x, TG.y, 78+5*Math.sin(t*4), 0, 6.3); g.stroke(); g.strokeStyle = '#5f9a4a'; g.lineWidth = 8; g.stroke(); g.setLineDash([]);
    for (var i=0;i<=70;i++){ var s = i/70, o = 180*slack*Math.sin(s*Math.PI*5)*Math.sin(s*Math.PI); pts.push({ x:P0.x+dx*s+nx*o, y:P0.y+dy*s+ny*o }); }
    hose(pts, '#ffca1e', 24);
    g.strokeStyle = '#3a2e22'; g.lineWidth = 4; g.beginPath(); for (i=0;i<=70;i++){ var q = pts[i], w = 9*Math.sin(i/70*Math.PI*2*slack*8); if (i) g.lineTo(q.x+nx*w, q.y+ny*w); else g.moveTo(q.x+nx*w, q.y+ny*w); } g.stroke();
    claw(P0.x, P0.y); tech(P0.x-70, P0.y-50, Math.atan2(50,70)); var a = Math.atan2(dy,dx); tech(S.h.x+78*Math.cos(a), S.h.y+78*Math.sin(a), a+Math.PI);
    g.fillStyle = S.drag ? '#5f9a4a' : '#ffca1e'; g.strokeStyle = '#3a2e22'; g.lineWidth = 6; g.beginPath(); g.arc(S.h.x, S.h.y, 30, 0, 6.3); g.fill(); g.stroke();
    if (!S.drag) { g.strokeStyle = '#fbf6ec'; g.lineWidth = 8; g.lineCap = 'round'; arrow(S.h.x+50+10*Math.sin(t*4), S.h.y+78+16*Math.sin(t*4), TG.x-S.h.x, TG.y-S.h.y, 80); }
  }

  var CC = { x:330, y:640 }, CR = 175, PAD = { x:255, y:1316 }, KNOB = { x:770, y:1316 };
  function twist(){ return S.loops - S.rotT; }
  function coilHint(){ var T = twist(); if (S.loops >= LOOPS && Math.abs(T) < 0.5) return ['מצוין', true]; if (T >= 1 || (S.loops >= LOOPS && T > 0)) return ['טכנאי ב׳: סובב את הקצה ↻', false]; return ['טכנאי א׳: עוד לולאה ↻', true]; }
  function drawCoil(){
    floor(); var T = twist(), aT = Math.abs(T), col = aT < 0.75 ? '#ffca1e' : (aT < 1.5 ? '#e8962c' : '#c9553b'), full = Math.floor(S.loops), fr = S.loops-full, i;
    var k = Math.min(1, S.loops/LOOPS), E = { x:900-(900-620)*k, y:210+(470-210)*k }, Q = { x:CC.x+CR, y:CC.y }, dx = E.x-Q.x, dy = E.y-Q.y, L = Math.hypot(dx,dy) || 1, nx = -dy/L, ny = dx/L, pts = [], wob = Math.min(26, aT*12);
    g.fillStyle = 'rgba(40,30,20,.16)'; g.beginPath(); g.ellipse(CC.x+10, CC.y+16, CR+26, CR+20, 0, 0, 6.3); g.fill();
    for (i=0;i<=40;i++){ var s = i/40, o = wob*Math.sin(s*Math.PI*Math.max(2, aT*3))*Math.sin(s*Math.PI); pts.push({ x:Q.x+dx*s+nx*o, y:Q.y+dy*s+ny*o }); }
    hose(pts, col, 24);
    g.strokeStyle = '#3a2e22'; g.lineWidth = 4; g.beginPath(); for (i=0;i<=40;i++){ var w = Math.abs(T) < 0.04 ? 0 : 9*Math.sin(i/40*T*1.6*2*Math.PI); if (i) g.lineTo(pts[i].x+nx*w, pts[i].y+ny*w); else g.moveTo(pts[i].x+nx*w, pts[i].y+ny*w); } g.stroke();
    for (i=0;i<full;i++) ring(CC.x+((i*37)%9-4), CC.y+((i*53)%9-4), CR-48+(i%6)*10, '#ffca1e', 0, 6.29);
    if (fr > 0.02) ring(CC.x, CC.y, CR, col, 0, fr*6.283);
    claw(E.x, E.y); tech(CC.x-30, CC.y+CR+92, -Math.PI/2); var a = Math.atan2(dy,dx); tech(E.x+80*Math.cos(a), E.y+80*Math.sin(a), a+Math.PI);
    g.fillStyle = 'rgba(251,246,236,.95)'; g.strokeStyle = '#3a2e22'; g.lineWidth = 6; g.beginPath(); g.arc(512, 150, 78, 0, 6.3); g.fill(); g.stroke();
    g.fillStyle = '#3a2e22'; g.font = '700 48px Heebo, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(Math.min(LOOPS, full) + '/' + LOOPS, 512, 154);
    g.fillStyle = '#3a2e22'; g.fillRect(0,1090,1024,446); g.fillStyle = '#2a2622'; g.fillRect(0,1090,1024,8);
    var hl = GUIDE ? coilHint() : null, actL = !hl || hl[0].indexOf('א׳') > 0, actK = !hl || hl[0].indexOf('ב׳') > 0;
    ctl(PAD, S.padA, actL, 150, 0); ctl(KNOB, S.knobA, actK, 120, 1);
  }
  function ctl(c, ang, active, R, kind){ g.globalAlpha = active ? 1 : 0.35; g.strokeStyle = active && GUIDE ? '#7fc264' : '#fbf6ec'; g.lineWidth = 26; g.beginPath(); g.arc(c.x, c.y, R, 0, 6.3); g.stroke();
    var a = ang*Math.PI/180; g.fillStyle = '#ffca1e'; g.strokeStyle = '#2a2622'; g.lineWidth = 5; g.beginPath(); g.arc(c.x+R*Math.cos(a), c.y+R*Math.sin(a), 30, 0, 6.3); g.fill(); g.stroke();
    g.lineCap = 'round'; if (kind === 0) { g.strokeStyle = '#2a2622'; g.lineWidth = 24; g.beginPath(); g.arc(c.x, c.y, 52, 0.5, 5.6); g.stroke(); g.strokeStyle = '#ffca1e'; g.lineWidth = 15; g.stroke(); }
    else { g.fillStyle = '#b9bbb8'; g.strokeStyle = '#2a2622'; g.lineWidth = 5; g.beginPath(); g.arc(c.x, c.y, 40, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = '#2a2622'; g.beginPath(); g.arc(c.x, c.y, 15, 0, 6.3); g.fill(); g.strokeStyle = '#fbf6ec'; g.lineWidth = 7; g.beginPath(); g.arc(c.x, c.y, 62, -2.2, 0.6); g.stroke(); arrow(c.x+62*Math.cos(0.6)-1, c.y+62*Math.sin(0.6)-1, -Math.sin(0.6), Math.cos(0.6), 1); }
    g.globalAlpha = 1; }
  function coilInput(which, d){
    if (!S || S.over) return; var T = twist();
    if (which === 'l') { if (d <= 0) return; if (GUIDE && T >= 1) return; var b = Math.floor(S.loops); S.loops = Math.min(LOOPS, S.loops + d/360); if (GUIDE && S.loops >= LOOPS && S.rotT > S.loops) S.rotT = S.loops; if (Math.floor(S.loops) > b) beep(520,.07,'triangle',.07); S.lastIn = 'l'; }
    else { if (GUIDE && (d < 0 || T <= 0.02)) return; S.rotT += d/360; S.lastIn = d < 0 ? 'kw' : 'k'; }
    T = twist();
    if (T > 2.2) fail(S.lastIn === 'kw' ? 'סובבת את הקצה לכיוון הלא נכון.|מסובבים עם כיוון הלולאות, סיבוב אחד לכל לולאה.' : 'הצינור התפתל והלולאה קפצה.|אחרי כל לולאה, הטכנאי בקצה השני מסובב את הצינור סיבוב אחד.');
    else if (T < -2.2) fail('סובבת יותר מדי.|סיבוב אחד לכל לולאה, לא יותר.');
    else if (S.loops >= LOOPS && Math.abs(T) < 0.5) win();
  }

  var WC = { x:512, y:640 };
  function drawWrap(){
    floor(); g.fillStyle = 'rgba(40,30,20,.16)'; g.beginPath(); g.ellipse(WC.x+12, WC.y+18, 340, 332, 0, 0, 6.3); g.fill();
    for (var i=0;i<7;i++) ring(WC.x+((i*37)%9-4), WC.y+((i*53)%9-4), 188+i*21, '#ffca1e', 0, 6.29);
    claw(WC.x+178, WC.y-20); claw(WC.x+330, WC.y+60);
    S.marks.forEach(function(a){ g.save(); g.translate(WC.x, WC.y); g.rotate(a); g.fillStyle = 'rgba(232,244,250,.88)'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; g.beginPath(); g.rect(166, -50, 182, 100); g.fill(); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 5; for (var k=-34;k<=34;k+=17){ g.beginPath(); g.moveTo(174, k); g.lineTo(340, k+6); g.stroke(); } g.restore(); });
    tech(150, 1180, -0.9); tech(880, 1180, -2.2);
    g.fillStyle = '#e8f4fa'; g.strokeStyle = '#3a2e22'; g.lineWidth = 6; g.beginPath(); g.ellipse(512, 1250, 70, 44, 0, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = '#8f918d'; g.beginPath(); g.ellipse(512, 1250, 24, 15, 0, 0, 6.3); g.fill(); g.stroke();
    if (S.marks.length < 2) { var t = S.now/1000; g.strokeStyle = 'rgba(255,202,30,' + (0.6+0.4*Math.sin(t*4)) + ')'; g.lineWidth = 8; g.setLineDash([16,14]); g.beginPath(); g.arc(WC.x, WC.y, 250, 0, 6.3); g.stroke(); g.setLineDash([]); }
  }

  function loop(now){
    raf = requestAnimationFrame(loop); if (!S) return; var dt = Math.min(60, now-S.last); S.last = now; S.now = now; var s = ST[I];
    if (S.engWait && !(window.KBbriefOn && KBbriefOn())) { S.engWait = false; if (!S.done.key && !S.over) engSet(true); }
    if (!s.kind) drawPics(dt);
    else if (s.kind === 'straight') drawStraight();
    else if (s.kind === 'coil') { drawCoil(); if (GUIDE) { var h = coilHint(); if (hint.textContent !== h[0]) hint.textContent = h[0]; hint.classList.toggle('go', h[1]); hint.style.display = S.over ? 'none' : 'block'; } else hint.style.display = 'none'; }
    else drawWrap();
  }

  function ang(p, c){ return Math.atan2(p.y-c.y, p.x-c.x)*180/Math.PI; }
  var ptrs = {};
  cv.addEventListener('pointerdown', function(e){ if (!S || S.over) return; var p = pt(e), s = ST[I]; try { cv.setPointerCapture(e.pointerId); } catch(x){}
    if (!s.kind) { if (S.fin) return; var list = spots(), best = null, bd = 1e9; list.forEach(function(sp){ var q = scr(S, sp), d = Math.hypot(p.x-q.x, p.y-q.y)/(sp.r*S.zc.z); if (d < 1 && d < bd) { bd = d; best = sp; } });
      if (!best) return; var m = best.need ? best.need() : null; if (m) return fail(m);
      if (best.t === 'tap') return complete(best);
      S.act = { sp:best, p0:p, a:ang(p, scr(S, best)), off:{ x:0, y:0 } }; beep(240,.05,'square',.04); }
    else if (s.kind === 'straight') { if (Math.hypot(p.x-S.h.x, p.y-S.h.y) < 120) S.drag = true; }
    else if (s.kind === 'coil') { if (p.y > 1090) ptrs[e.pointerId] = p.x < 512 ? { w:'l', a:ang(p, PAD) } : { w:'k', a:ang(p, KNOB) }; }
    else { var d2 = Math.hypot(p.x-WC.x, p.y-WC.y); if (d2 < 150 || d2 > 360) return; var a = Math.atan2(p.y-WC.y, p.x-WC.x);
      if (!S.marks.length) { S.marks.push(a); beep(700,.1,'triangle',.1); }
      else { var df = Math.abs(a-S.marks[0]); if (df > Math.PI) df = 2*Math.PI-df; S.marks.push(a); if (df >= 2.44) win(); else fail('שתי הנקודות קרובות מדי.|ניילון בשתי נקודות נגדיות, אחת מול השנייה, כדי שהסליל לא ייפתח.'); } } });
  cv.addEventListener('pointermove', function(e){ if (!S || S.over) return; var p = pt(e), s = ST[I];
    if (!s.kind) { var a = S.act; if (!a) return; var sp = a.sp;
      if (sp.t === 'pull') { a.off = { x:p.x-a.p0.x, y:p.y-a.p0.y }; if (Math.hypot(a.off.x, a.off.y) >= (sp.dist || 170)) complete(sp); }
      else if (sp.t === 'drag') { a.off = { x:p.x-a.p0.x, y:p.y-a.p0.y }; }
      else if (sp.t === 'turn') { var na = ang(p, scr(S, sp)), d = na-a.a; if (d > 180) d -= 360; if (d < -180) d += 360; a.a = na; S.rot[sp.k] = (S.rot[sp.k] || 0) + d; if (Math.abs(S.rot[sp.k]) >= sp.deg) complete(sp); } }
    else if (s.kind === 'straight' && S.drag) { S.h.x = Math.max(60, Math.min(964, p.x)); S.h.y = Math.max(60, Math.min(1476, p.y)); if (Math.hypot(S.h.x-TG.x, S.h.y-TG.y) < 78) { S.drag = false; win(); } }
    else if (s.kind === 'coil' && ptrs[e.pointerId]) { var o = ptrs[e.pointerId], c = o.w === 'l' ? PAD : KNOB, a2 = ang(p, c), dd = a2-o.a; if (dd > 180) dd -= 360; if (dd < -180) dd += 360; o.a = a2; if (o.w === 'l') S.padA = a2; else S.knobA = a2; coilInput(o.w, dd); } });
  function pUp(e){ delete ptrs[e.pointerId]; if (!S) return; S.drag = false; var a = S.act; if (a && !S.over) { var sp = a.sp; if (sp.t === 'drag') { var cx = sp.x+a.off.x, cy = sp.y+a.off.y; if (Math.hypot(cx-sp.to.x, cy-sp.to.y) < sp.to.r) complete(sp); } if (sp.hiss) hissSet(0); } S.act = null; }
  cv.addEventListener('pointerup', pUp); cv.addEventListener('pointercancel', pUp);

  $('pkHome').addEventListener('click', showMenu); $('pkRe').addEventListener('click', function(){ if (I >= 0) start(I); });
  $('pkBack').addEventListener('click', function(){ if (window.KBbriefHide) KBbriefHide(); stop(); pk.style.display = 'none'; if (window.KBhub) window.KBhub(); });
  $('pkGd').addEventListener('click', function(){ GUIDE = !GUIDE; try { localStorage.setItem('karberTGuide', GUIDE ? '1' : '0'); } catch(e){} $('pkGd').classList.toggle('on', GUIDE); });
  var hp = $('hcP'); if (hp) hp.addEventListener('click', showMenu);
  window.__P = { state:function(){ return S; }, coil:coilInput, twist:function(){ return twist(); }, setGuide:function(v){ GUIDE = v; },
    spot:function(k){ var sp = ST[I].spots(S).filter(function(x){ return x.k === k; })[0], p = scr(S, sp); return { x:p.x, y:p.y, r:sp.r, to:sp.to }; } };
  var m = /^#p(\d)?$/.exec(location.hash);
  if (m) { showMenu(); if (m[1]) start(+m[1]-1); }
})();
