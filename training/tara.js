(function(){
  var stage = document.getElementById('stage');
  var css = document.createElement('style');
  css.textContent = [
    '#ta{position:absolute;inset:0;display:none;background:#2a2622;z-index:10;direction:rtl;touch-action:none;overflow:hidden}',
    '#stage #ta .tv{left:0;top:0;width:1024px;height:1536px;object-fit:cover;transition:opacity .45s}',
    '#taCv{position:absolute;left:0;top:0}',
    '#taBar{position:absolute;left:0;right:0;top:1356px;display:none;justify-content:center;gap:26px;direction:ltr}',
    '#taBar button{width:150px;height:150px;border-radius:50%;border:6px solid #fbf6ec;background:#3a2e22 center/cover no-repeat;cursor:pointer;padding:0;opacity:.75;box-shadow:0 8px 0 rgba(0,0,0,.3)}',
    '#taBar button.on{border-color:#ffca1e;opacity:1;transform:scale(1.1)}',
    '#taLab{position:absolute;right:130px;top:40px;height:56px;padding:0 26px;border-radius:28px;background:rgba(58,46,34,.82);color:#fbf6ec;font-size:34px;font-weight:700;line-height:56px}',
    '#taHint{position:absolute;left:150px;right:150px;top:1452px;height:72px;border-radius:36px;background:#ffca1e;border:5px solid #3a2e22;color:#3a2e22;font-size:36px;font-weight:700;line-height:62px;text-align:center;pointer-events:none;display:none}',
    '#taHint.go{background:#5f9a4a;color:#fbf6ec}',
    '#taMenu{position:absolute;inset:0;background:#f3ebdd;z-index:3}',
    '#taMenu h2{margin:150px 0 6px;text-align:center;font-size:64px;font-weight:700;color:#3a2e22}',
    '#taMenu p{margin:0 60px;text-align:center;font-size:36px;font-weight:500;color:#4d4d4d;line-height:1.3}',
    '.tl{position:absolute;width:290px;height:330px;border-radius:30px;border:5px solid #3a2e22;background:#e6d9c3 center/cover no-repeat;cursor:pointer;font-family:inherit;padding:0;overflow:hidden;box-shadow:0 10px 0 rgba(58,46,34,.18)}',
    '.tl b{position:absolute;right:12px;top:12px;width:64px;height:64px;border-radius:50%;background:#ffca1e;border:5px solid #3a2e22;font:700 36px/54px Heebo,sans-serif;color:#3a2e22;text-align:center}',
    '.tl.done b{background:#5f9a4a;color:#fbf6ec}',
    '.tl span{position:absolute;left:0;right:0;bottom:0;padding:12px 8px 14px;background:rgba(251,246,236,.95);border-top:5px solid #3a2e22;font-size:31px;font-weight:700;color:#3a2e22;line-height:1.15;text-align:center}',
    '.tl:active{transform:translateY(5px)}',
    '#taVeil{position:absolute;inset:0;background:rgba(43,39,35,.55);display:none;align-items:center;justify-content:center;z-index:5}',
    '#taVeil.on{display:flex;animation:vfade .3s ease-out}',
    '#taVeil.scene{background:#2a2622;align-items:flex-end;overflow:hidden}',
    '#stage #taVeil .scimg{left:0;top:0;width:1024px;height:1536px;object-fit:cover;animation:scz 9s ease-out both}',
    '#taVeil .scbar{position:relative;width:100%;padding:150px 40px 54px;background:linear-gradient(transparent,rgba(42,38,34,.88) 45%);display:flex;align-items:center;justify-content:center;gap:22px;direction:rtl;animation:scup .6s .9s ease-out both}',
    '#taVeil .scbar svg.ok{width:92px;height:92px;flex:none}',
    '#taVeil .scbar b{font-size:44px;line-height:1.2;font-weight:700;color:#fbf6ec;margin-left:auto;text-align:right}',
    '#taVeil .scbar button{height:104px;padding:0 40px;border-radius:52px;border:5px solid #fbf6ec;background:transparent;font:700 42px Heebo,sans-serif;color:#fbf6ec;cursor:pointer;flex:none}',
    '#taVeil .scbar button.n{background:#ffca1e;border-color:#ffca1e;color:#3a2e22}'
  ].join('\n');
  document.head.appendChild(css);

  var HOME = '<svg viewBox="0 0 50 50"><path d="M8 24 L25 9 L42 24 M13 21 L13 40 L37 40 L37 21" fill="none" stroke="#3a2e22" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var BACK = '<svg viewBox="0 0 50 50"><path d="M20 10 L35 25 L20 40" fill="none" stroke="#3a2e22" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var REDO = '<svg viewBox="0 0 60 60"><path d="M46 30 A16 16 0 1 1 38 16" fill="none" stroke="#3a2e22" stroke-width="7" stroke-linecap="round"/><path d="M33 7 L40 16 L30 22" fill="none" stroke="#3a2e22" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var OKSVG = '<svg class="ok" viewBox="0 0 150 150"><circle cx="75" cy="75" r="62" fill="#5f9a4a" stroke="#fbf6ec" stroke-width="7"/><path d="M45 77 L67 100 L107 54" fill="none" stroke="#fbf6ec" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  stage.insertAdjacentHTML('beforeend',
    '<div id="ta"><img class="tv" id="taA" alt=""><img class="tv" id="taB" alt="" style="opacity:0"><canvas id="taCv" width="1024" height="1536"></canvas><div id="taBar"></div>' +
    '<div id="taLab"></div><div id="taHint"></div>' +
    '<button class="tbtn" id="taHome" style="right:22px;top:22px" aria-label="תפריט השלבים">' + HOME + '</button><button class="tbtn" id="taRe" style="left:22px;top:22px" aria-label="התחל מחדש">' + REDO + '</button>' +
    '<div id="taMenu"><button class="tbtn" id="taBack" style="right:22px;top:22px" aria-label="חזרה">' + BACK + '</button><h2>ניקוי מחסן מזון</h2><p>מהגידור ועד המסירה ללקוח</p><div id="taLs"></div></div>' +
    '<div id="taVeil"></div></div>');

  var $ = function(id){ return document.getElementById(id); };
  var ah = $('ta'), cv = $('taCv'), g = cv.getContext('2d'), veil = $('taVeil'), hint = $('taHint'), A = $('taA'), B = $('taB'), bar = $('taBar');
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
    cones:'האזור לא מגודר.|קודם קונוסים בכניסה לרחוב. מלגזות עובדות במחסן.',
    junk:'יש עוד פסולת על הרצפה.|קודם אוספים פסולת גסה, ואז שואבים שאיבה יבשה.',
    ppe:'בלי כפפות ומשקפיים.|כפפות ארוכות ומשקפי מגן לפני שפותחים חומר, ועד סוף העבודה איתו.',
    water:'קודם מים, אחר כך חומר.|ממלאים מים בדלי, ורק אז מוסיפים את התרכיז. לא להפך.',
    much:'יותר מדי חומר.|3 עד 5 אחוז: לעשרה ליטר מים, 300 עד 500 מ״ל תרכיז.',
    mixing:'לא מערבבים שני חומרים.|כל חומר בכלי משלו. ערבוב חומרים מסוכן.',
    early:'מוקדם מדי.|נותנים לחומר 10 עד 15 דקות לעבוד. הכימיה מנקה, לא הלחץ.',
    dry:'הקצף התייבש על הרצפה.|מקציפים רק שטח שמספיקים להדיח בתוך רבע שעה.',
    jet:'סילון ממוקד מקלף את הציפוי השחוק.|מדיחים במניפה רחבה ובלחץ מבוקר.',
    debris:'יש פסולת אריזה תקועה במסוע.|קודם מוציאים קרטון וניילון מתחת לגלגלות.',
    noair:'אין אוויר למכונת הקרח.|מתחברים לקו האוויר, ורק אז מתיזים.',
    air:'קו האוויר של העמדה נשאר מנותק.|כל חיבור של המפעל שניתקנו חוזר למקומו לפני שעוזבים.',
    photo:'אין תיעוד ״אחרי״.|מצלמים את הרחוב מאותן זוויות של ה״לפני״, ואז מוסרים.',
    tour:'קודם סיור משותף.|עוברים על הרחוב עם נציג המפעל, ורק אז חתימה על המסירה.'
  };
  function has(S, a){ return !a.some(function(k){ return !S.done[k]; }); }
  var DEB = [{ x:171, y:815 },{ x:768, y:806 },{ x:800, y:864 },{ x:704, y:736 }], DK = ['d0','d1','d2','d3'], BK = ['b0','b1','b2','b3','b4'];
  function camIcon(sp){ return sp; }
  var ST = [
    { name:'גידור ופינוי', win:'הרחוב מגודר ונקי מפסולת', sc:'sc_sunrise', view:'t_aisle', thumb:'g_sweep',
      spots:function(S){ var nc = function(){ return has(S, ['c1','c2']) ? null : MSG.cones; };
        return [ { k:'c1', x:150, y:940, r:92, t:'tap' }, { k:'c2', x:874, y:940, r:92, t:'tap' } ].concat(DEB.map(function(d, i){ return { k:DK[i], x:d.x, y:d.y, r:74, t:'pull', dist:130, dir:[0,1], need:nc }; }),
          [ { k:'vac', x:512, y:700, r:120, t:'hold', ms:2600, hiss:0.08, need:function(){ return nc() || (has(S, DK) ? null : MSG.junk); }, prog:function(f){ S.vf = f; } } ]); },
      draw:function(S){ aisle(S); },
      end:function(S){ return S.done.vac; } },
    { name:'הכנת החומר', win:'מהול נכון, 3 עד 5 אחוז', sc:'sc_hall', view:'t_mix', thumb:'t_mix',
      spots:function(S){ var np = function(){ return S.done.ppe ? null : MSG.ppe; };
        return [ { k:'ppe', x:853, y:470, r:105, t:'tap', badge:1 },
          { k:'tapw', x:166, y:111, r:88, t:'hold', ms:2200, hiss:0.05, need:np, prog:function(f){ S.wl = f; } },
          { k:'blue', x:149, y:896, r:118, t:'hold', ms:5000, on:!S.mixOK, need:function(){ return np() || (S.done.tapw ? null : MSG.water); }, prog:function(f){ S.ml = f*900; if (S.ml > 520) fail(MSG.much); }, rel:function(){ if (S.ml >= 300 && S.ml <= 520) { S.mixOK = S.now; beep(700,.1,'triangle',.1); } } },
          { k:'red', x:870, y:917, r:112, t:'tap', on:!S.mixOK, need:function(){ return np() || MSG.mixing; } } ]; },
      draw:function(S){ mix(S); },
      end:function(S){ return S.mixOK && S.now-S.mixOK > 900; } },
    { name:'קצף והשהיה', win:'החומר עבד בזמן הנכון', kind:'ffoam', sc:'h_road', view:'t_floor', thumb:'g_foam' },
    { name:'שפשוף', win:'מכונה במרכז, מברשת בין העמודים', kind:'scrub', sc:'sc_lift', view:'t_floor', thumb:'g_scrub' },
    { name:'הדחה ואיסוף', win:'שתי הדחות, והרצפה יבשה', kind:'frinse', sc:'h_pool', view:'t_floor', thumb:'g_rinse' },
    { name:'מסועים בקרח יבש', win:'המסוע נקי, והעמדה מחוברת', sc:'sc_walk', view:'t_conv', thumb:'g_ice',
      spots:function(S){ var nd = function(){ return has(S, ['j1','j2']) ? (S.done.air ? null : MSG.noair) : MSG.debris; }, all = has(S, BK);
        return [ { k:'j1', x:192, y:917, r:100, t:'pull', dist:150, dir:[0,1] }, { k:'j2', x:853, y:853, r:95, t:'pull', dist:150, dir:[0,1] },
          { k:'air', x:320, y:277, r:80, t:'pull', dist:130, dir:[0.4,1] } ].concat(BK.map(function(k, i){ return { k:k, x:120+i*196, y:757, r:88, t:'hold', ms:900, hiss:0.1, need:nd, prog:function(){ for (var q=0;q<2;q++) S.parts.push({ x:120+i*196+(Math.random()-0.5)*150, y:757+(Math.random()-0.5)*90, vx:(Math.random()-0.5)*4, vy:-1-Math.random()*2, a:0.7, s:8+Math.random()*12 }); } }; }),
          [ { k:'back', x:320, y:277, r:80, t:'tap', on:all && !!S.done.air }, { k:'exit', x:875, y:384, r:110, t:'tap', on:all, need:function(){ return S.done.back ? null : MSG.air; } } ]); },
      draw:function(S){ conv(S); },
      end:function(S){ return S.done.exit; } },
    { name:'מסירה', win:'נמסר בסיור משותף ובחתימה', sc:'sc_sunset', view:'t_hand', thumb:'t_hand',
      spots:function(S){ var fl = function(){ S.flash = S.now; beep(1400, .06, 'square', .08); };
        return [ { k:'p1', x:512, y:1040, r:92, t:'tap', icon:'cam', fn:fl }, { k:'p2', x:512, y:650, r:84, t:'tap', icon:'cam', fn:fl },
          { k:'rep', x:853, y:500, r:120, t:'tap', badge:1, need:function(){ return has(S, ['p1','p2']) ? null : MSG.photo; } },
          { k:'sign', x:252, y:533, r:100, t:'hold', ms:1500, need:function(){ return S.done.rep ? null : MSG.tour; }, prog:function(f){ S.sg = f; } } ]; },
      draw:function(S){ hand(S); },
      end:function(S){ return S.done.sign; } }
  ];
  var SUB = ['קונוסים, פסולת גסה, ושאיבה יבשה.', 'מיגון, מים, ואז תרכיז. 3 עד 5 אחוז.', 'מהרחוק לקרוב, ומחכים 10 עד 15 דקות.', 'מכונה במרכז, מברשת בין העמודים.', 'מניפה רחבה לכיוון הניקוז. פעמיים.', 'מוציאים פסולת, מתיזים, ומחזירים את קו האוויר.', 'צילום, סיור עם נציג המפעל, וחתימה.'];
  var BI = ['g_sweep','t_mix','g_foam','g_scrub','g_rinse','g_ice','t_hand'];
  var N = ST.length, DONE = {};
  try { DONE = JSON.parse(localStorage.getItem('karberRDone') || '{}') || {}; } catch(e){}
  var I = -1, S = null, raf = 0;
  function cur(){ return S; }

  function stop(){ if (raf) cancelAnimationFrame(raf); raf = 0; quiet(); }
  function clearVeil(){ veil.classList.remove('on','scene'); veil.innerHTML = ''; }
  var EP = 0;
  function showMenu(){ EP++;
    if (window.KBbriefHide) KBbriefHide(); stop(); clearVeil(); S = null;
    var h = ''; ST.forEach(function(s, i){ h += '<button class="tl' + (DONE[i] ? ' done' : '') + '" data-i="' + i + '" style="left:' + (1024-48-290-(i%3)*319) + 'px;top:' + (400 + Math.floor(i/3)*362) + 'px;background-image:url(assets/' + s.thumb + '.jpg)"><b>' + (i+1) + '</b><span>' + s.name + '</span></button>'; });
    $('taLs').innerHTML = h;
    Array.prototype.forEach.call(document.querySelectorAll('.tl'), function(b){ b.addEventListener('click', function(){ start(+b.getAttribute('data-i')); }); });
    ['hub','home','tp','pk','fm','ah','hd'].forEach(function(id){ var el = $(id); if (el) el.style.display = 'none'; });
    ah.style.display = 'block'; $('taMenu').style.display = 'block';
  }
  function setView(S0, v, instant){
    if (S0.view === v && !instant) return; S0.view = v; S0.act = null;
    if (instant) { A.src = 'assets/' + v + '.jpg'; A.style.opacity = 1; B.style.opacity = 0; S0.top = A; }
    else { var nx = S0.top === A ? B : A, old = S0.top; nx.src = 'assets/' + v + '.jpg'; nx.style.opacity = 1; old.style.opacity = 0; S0.top = nx; beep(420, .08, 'triangle', .05); }
    Array.prototype.forEach.call(bar.children, function(b){ b.classList.toggle('on', b.getAttribute('data-v') === v); });
  }
  function start(i){ EP++;
    I = i; var s = ST[i]; clearVeil(); stop(); $('taMenu').style.display = 'none';
    $('taLab').textContent = (i+1) + '/' + N + '  ' + s.name;
    S = { done:{}, acc:{}, rot:{}, parts:[], badge:[], act:null, over:false, now:performance.now(), last:performance.now(), top:A, flash:0, fanV:s.fan0 === 0 ? 0 : 1, fanA:0, size:Math.floor(Math.random()*3), taped:i === 7 };
    hint.style.display = 'none'; hint.classList.remove('go'); bar.style.display = s.bar ? 'flex' : 'none';
    if (s.bar) { bar.innerHTML = s.bar.map(function(v){ return '<button data-v="' + v + '" style="background-image:url(assets/' + v + '.jpg)"></button>'; }).join('');
      Array.prototype.forEach.call(bar.children, function(b){ b.addEventListener('click', function(){ if (S && !S.over) setView(S, b.getAttribute('data-v')); }); }); }
    setView(S, s.view, true); if (s.kind) initCoil(s.kind);
    raf = requestAnimationFrame(loop);
    if (window.KBbrief) { KBbrief({ key:'r'+i, img:'assets/'+BI[i]+'.jpg', n:(i+1)+' / '+N, title:s.name, sub:SUB[i] }, null); if (s.engine) { if (KBbriefOn()) S.engWait = true; else engSet(true); } }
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
    if (!S || S.over) return; S.over = true; S.act = null; S.pp = null; quiet(); var ep = EP, i = I, s = ST[i]; DONE[i] = 1; try { localStorage.setItem('karberRDone', JSON.stringify(DONE)); } catch(e){}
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

  function cone(x, y){ g.fillStyle = 'rgba(40,30,20,.2)'; g.beginPath(); g.ellipse(x+8, y+62, 70, 20, 0, 0, 6.3); g.fill(); g.fillStyle = '#3a3835'; rr(x-62, y+44, 124, 24, 8); g.fill();
    g.fillStyle = '#e8762c'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; g.beginPath(); g.moveTo(x-46, y+46); g.lineTo(x-12, y-96); g.quadraticCurveTo(x, y-106, x+12, y-96); g.lineTo(x+46, y+46); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#fbf6ec'; g.beginPath(); g.moveTo(x-30, y-20); g.lineTo(x+30, y-20); g.lineTo(x+36, y+6); g.lineTo(x-36, y+6); g.closePath(); g.fill(); g.stroke(); }
  function aisle(S0){
    DEB.forEach(function(d, i){ if (!S0.done[DK[i]]) return; g.save(); g.beginPath(); g.ellipse(d.x, d.y, 74, 44, 0, 0, 6.3); g.clip(); imgPatch(d.x-92, 1010, 184, 116, d.x-92, d.y-58, 184, 116); g.fillStyle = 'rgba(120,112,98,.38)'; g.fillRect(d.x-92, d.y-58, 184, 116); g.restore(); });
    if (S0.vf) { g.save(); g.beginPath(); g.moveTo(96, 880); g.lineTo(440, 580); g.lineTo(584, 580); g.lineTo(928, 880); g.closePath(); g.clip(); g.fillStyle = 'rgba(236,230,216,' + (0.5*S0.vf).toFixed(2) + ')'; g.fillRect(0, 560, 1024, 340); g.restore(); }
    if (S0.done.c1) cone(150, 920); if (S0.done.c2) cone(874, 920);
  }
  function mix(S0){
    var wl = S0.wl || 0, ml = S0.ml || 0;
    if (wl > 0) { var top = 1060-wl*330; g.save(); g.beginPath(); g.moveTo(336, 660); g.lineTo(684, 660); g.lineTo(652, 1068); g.lineTo(366, 1068); g.closePath(); g.clip(); g.fillStyle = 'rgba(110,170,215,.5)'; g.fillRect(320, top, 380, 400); if (ml > 0) { g.fillStyle = 'rgba(240,215,90,' + Math.min(0.5, ml/1000).toFixed(2) + ')'; g.fillRect(320, top, 380, 400); } g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(320, top, 380, 7); g.restore(); }
    if (S0.act && S0.act.sp.k === 'tapw') { g.strokeStyle = 'rgba(140,190,225,.8)'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(280, 450); g.quadraticCurveTo(360, 520, 430, 700); g.stroke(); }
    if (S0.act && S0.act.sp.k === 'blue') { g.strokeStyle = 'rgba(235,205,70,.9)'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(215, 800); g.quadraticCurveTo(300, 620, 400, 700); g.stroke(); }
    if (S0.done.tapw && !S0.over) { var x = 500, y0 = 600, h = 330, ok = ml >= 300 && ml <= 520; g.fillStyle = 'rgba(251,246,236,.96)'; g.strokeStyle = '#3a2e22'; g.lineWidth = 6; rr(x-52, y0-h-96, 250, h+130, 30); g.fill(); g.stroke();
      g.fillStyle = '#e6d9c3'; rr(x-20, y0-h, 40, h, 12); g.fill(); g.fillStyle = '#5f9a4a'; g.fillRect(x-20, y0-h*500/800, 40, h*200/800); g.fillStyle = ok ? '#2c5320' : '#3a2e22'; var yy = y0-h*Math.min(800, ml)/800; g.fillRect(x-34, yy-5, 68, 10);
      text('300–500', x+110, y0-h*400/800, 30, '#2c5320'); text(Math.round(ml/10)*10 + ' מ״ל', x+72, y0-h-50, 38, '#3a2e22', true); }
  }
  function conv(S0){
    [[192,917],[853,853]].forEach(function(d, i){ if (!S0.done['j'+(i+1)]) return; g.save(); g.beginPath(); g.ellipse(d[0], d[1]+10, 100, 150, 0, 0, 6.3); g.clip(); imgPatch(390, d[1]-140, 200, 300, d[0]-100, d[1]-140, 200, 300); g.restore(); });
    BK.forEach(function(k, i){ if (!S0.done[k]) return; g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(22+i*196, 690, 196, 128); });
    if (S0.done.air && !S0.done.back) { var pu = 0.5+0.5*Math.sin(S0.now/250); g.strokeStyle = 'rgba(201,85,59,' + (0.6+0.4*pu) + ')'; g.lineWidth = 9; g.setLineDash([12,10]); g.beginPath(); g.arc(320, 277, 60, 0, 6.3); g.stroke(); g.setLineDash([]);
      hose(bez({ x:60, y:1536 }, { x:120, y:1000 }, { x:330, y:1120 }), '#ffca1e', 22); }
    if (S0.done.back) { g.fillStyle = '#5f9a4a'; g.strokeStyle = '#3a2e22'; g.lineWidth = 6; g.beginPath(); g.arc(320, 277, 34, 0, 6.3); g.fill(); g.stroke(); g.strokeStyle = '#fbf6ec'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(306, 278); g.lineTo(316, 289); g.lineTo(335, 267); g.stroke(); }
  }
  function hand(S0){
    var f = S0.sg || 0; if (f > 0) { g.strokeStyle = '#1d2f4a'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); for (var i=0;i<=Math.floor(f*40);i++){ var x = 205+i*2.6, y = 575+Math.sin(i*0.9)*14-(i%7 === 0 ? 10 : 0); if (i) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); }
    var fl = (S0.now-S0.flash)/500; if (S0.flash && fl < 1) { g.fillStyle = 'rgba(255,255,255,' + (1-fl).toFixed(2) + ')'; g.fillRect(0,0,1024,1536); }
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

  // ---- floor stages: grime, foam and water drawn over the top-down floor picture
  var CR = { x:150, y:110, w:724, h:1210 }, GC = 8, GR = 10, CW = 90.5, CH = 121;
  function initCoil(kind){ S.d = []; S.f = []; S.w = []; S.nz = []; for (var i=0;i<GC*GR;i++){ S.d[i] = kind === 'frinse' ? 0.4 : 1; S.f[i] = kind === 'ffoam' ? 0 : 1; S.w[i] = 0; var n = []; for (var k=0;k<14;k++) n.push(Math.random()); S.nz[i] = n; }
    S.ph = 0; S.pp = null; S.cyc = 1; S.noz = 0; }
  function onCoil(p){ return p && p.x > CR.x-40 && p.x < CR.x+CR.w+40 && p.y > CR.y-40 && p.y < CR.y+CR.h+40; }
  function near(p, R, fn){ for (var r=0;r<GR;r++) for (var c=0;c<GC;c++){ var cx = CR.x+c*CW+CW/2, cy = CR.y+r*CH+CH/2; if (Math.hypot(cx-p.x, cy-p.y) < R) fn(r*GC+c, r, c); } }
  function chip(s, x, y, w){ g.fillStyle = 'rgba(251,246,236,.95)'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; rr(x-w/2, y-36, w, 72, 36); g.fill(); g.stroke(); text(s, x, y+2, 38, '#3a2e22', true); }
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
    if (s.kind === 'ffoam' && S.t0) { if (Math.hypot(p.x-512, p.y-900) < 125) { var T = (S.now-S.t0)/1000*1.7; if (T < 10) fail(MSG.early); else if (T <= 19) win(); else fail(MSG.dry); } return; }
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

  $('taHome').addEventListener('click', showMenu); $('taRe').addEventListener('click', function(){ if (I >= 0) start(I); });
  $('taBack').addEventListener('click', function(){ if (window.KBbriefHide) KBbriefHide(); stop(); ah.style.display = 'none'; if (window.KBhub) window.KBhub(); });
  window.KBtara = showMenu;
  window.__TA = { state:function(){ return S; }, i:function(){ return I; }, spots:function(){ return spots().map(function(sp){ return { k:sp.k, x:sp.x, y:sp.y, t:sp.t, r:sp.r, dir:sp.dir, dist:sp.dist, deg:sp.deg, ms:sp.ms, bad:!!(sp.need && sp.need()) }; }); }, start:start };
  var m = /^#r(\d)?$/.exec(location.hash);
  if (m) { showMenu(); if (m[1]) start(+m[1]-1); }
})();
