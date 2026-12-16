(function(){
  var stage = document.getElementById('stage');
  var css = document.createElement('style');
  css.textContent = [
    '#fm{position:absolute;inset:0;display:none;background:#f3ebdd;z-index:10;direction:rtl;touch-action:none;overflow:hidden}',
    '#fmCv{position:absolute;left:0;top:0}',
    '#fmLab{position:absolute;right:130px;top:40px;height:56px;padding:0 26px;border-radius:28px;background:rgba(58,46,34,.82);color:#fbf6ec;font-size:34px;font-weight:700;line-height:56px}',
    '#fmHint{position:absolute;left:60px;right:60px;top:612px;height:76px;border-radius:38px;background:#ffca1e;border:5px solid #3a2e22;color:#3a2e22;font-size:36px;font-weight:700;line-height:66px;text-align:center;pointer-events:none;display:none}',
    '#fmGd{position:absolute;left:130px;top:22px;height:92px;padding:0 30px;border-radius:46px;border:4px solid #3a2e22;background:rgba(251,246,236,.92);font:700 32px Heebo,sans-serif;color:#3a2e22;cursor:pointer}',
    '#fmGd.on{background:#ffca1e}',
    '#fmMenu{position:absolute;inset:0;background:#f3ebdd;z-index:3}',
    '#fmMenu h2{margin:150px 0 6px;text-align:center;font-size:64px;font-weight:700;color:#3a2e22}',
    '#fmMenu p{margin:0 60px;text-align:center;font-size:36px;font-weight:500;color:#4d4d4d;line-height:1.3}',
    '#fmVeil{position:absolute;inset:0;background:rgba(43,39,35,.55);display:none;align-items:center;justify-content:center;z-index:5}',
    '#fmVeil.on{display:flex;animation:vfade .3s ease-out}',
    '#fmVeil.scene{background:#2a2622;align-items:flex-end;overflow:hidden}',
    '#stage #fmVeil .scimg{left:0;top:0;width:1024px;height:1536px;object-fit:cover;animation:scz 9s ease-out both}',
    '#fmVeil .scbar{position:relative;width:100%;padding:150px 40px 54px;background:linear-gradient(transparent,rgba(42,38,34,.88) 45%);display:flex;align-items:center;justify-content:center;gap:22px;direction:rtl;animation:scup .6s .9s ease-out both}',
    '#fmVeil .scbar svg.ok{width:92px;height:92px;flex:none}',
    '#fmVeil .scbar b{font-size:42px;line-height:1.2;font-weight:700;color:#fbf6ec;margin-left:auto;text-align:right}',
    '#fmVeil .scbar button{height:104px;padding:0 40px;border-radius:52px;border:5px solid #fbf6ec;background:transparent;font:700 42px Heebo,sans-serif;color:#fbf6ec;cursor:pointer;flex:none}',
    '#fmVeil .scbar button.n{background:#ffca1e;border-color:#ffca1e;color:#3a2e22}',
    '#fmVeil .q button{width:230px;margin:0 8px;font:700 46px Heebo,sans-serif;color:#fbf6ec}',
    // hub: four cards in a 2x2 grid
    '#hub .hc{width:480px!important;height:302px!important;top:836px!important}',
    '#hub .hc span{font-size:38px!important;padding:12px 8px 14px!important}#hub .hc small{font-size:24px!important}',
    '#hub #hcD{left:520px!important}#hub #hcP{left:24px!important}#hub #hcT{left:520px!important;top:1160px!important}#hub #hcM{left:24px;top:1160px!important;background-image:url(assets/m_grille.jpg);background-position:50% 30%;animation-delay:.24s}'
  ].join('\n');
  document.head.appendChild(css);

  var HOME = '<svg viewBox="0 0 50 50"><path d="M8 24 L25 9 L42 24 M13 21 L13 40 L37 40 L37 21" fill="none" stroke="#3a2e22" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var BACK = '<svg viewBox="0 0 50 50"><path d="M20 10 L35 25 L20 40" fill="none" stroke="#3a2e22" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var REDO = '<svg viewBox="0 0 60 60"><path d="M46 30 A16 16 0 1 1 38 16" fill="none" stroke="#3a2e22" stroke-width="7" stroke-linecap="round"/><path d="M33 7 L40 16 L30 22" fill="none" stroke="#3a2e22" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var PLAY = '<svg viewBox="0 0 40 40"><path d="M13 8 L32 20 L13 32 Z" fill="#3a2e22" stroke="#3a2e22" stroke-width="4" stroke-linejoin="round"/></svg>';
  var OKSVG = '<svg class="ok" viewBox="0 0 150 150"><circle cx="75" cy="75" r="62" fill="#5f9a4a" stroke="#fbf6ec" stroke-width="7"/><path d="M45 77 L67 100 L107 54" fill="none" stroke="#fbf6ec" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  stage.insertAdjacentHTML('beforeend',
    '<div id="fm"><canvas id="fmCv" width="1024" height="1536"></canvas><div id="fmLab"></div><div id="fmHint"></div>' +
    '<button class="tbtn" id="fmHome" style="right:22px;top:22px" aria-label="תפריט השלבים">' + HOME + '</button><button class="tbtn" id="fmRe" style="left:22px;top:22px" aria-label="התחל מחדש">' + REDO + '</button><button id="fmGd">הדרכה</button>' +
    '<div id="fmMenu"><button class="tbtn" id="fmBack" style="right:22px;top:22px" aria-label="חזרה">' + BACK + '</button><h2>מד ספיקת אוויר</h2><p>מודדים את הפתח, מזינים שטח, ומקבלים CFM.</p><div id="fmLs"></div></div>' +
    '<div id="fmVeil"></div></div>');
  var hub = document.getElementById('hub');
  if (hub) hub.insertAdjacentHTML('beforeend', '<button class="hc" id="hcM"><em>' + PLAY + '</em><span>מד ספיקה<small>שטח ו-CFM · 8 שלבים</small></span></button>');

  var $ = function(id){ return document.getElementById(id); };
  var fm = $('fm'), cv = $('fmCv'), g = cv.getContext('2d'), veil = $('fmVeil'), hint = $('fmHint');
  function pt(e){ var r = stage.getBoundingClientRect(), s = r.width/1024; return { x:(e.clientX-r.left)/s, y:(e.clientY-r.top)/s }; }
  var actx = null;
  function beep(f, d, type, vol){ try { actx = actx || new (window.AudioContext||window.webkitAudioContext)(); var o = actx.createOscillator(), e = actx.createGain(); o.type = type||'sine'; o.frequency.value = f; e.gain.value = vol||0.08; e.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime+d); o.connect(e); e.connect(actx.destination); o.start(); o.stop(actx.currentTime+d); } catch(e){} }

  var ST = [
    { name:'מהירות בנקודה אחת', sub:'מצמידים את השבשבת מול הזרימה, ומחכים לקריאה יציבה.', need:'vel', shape:'rect', L:0.6, W:0.6, cols:1, rows:1, v:2.4, img:'m_grille', sc:'n_signal' },
    { name:'גריל ריבועי ל-CFM', sub:'מזינים אורך ורוחב במטרים, והמד מחשב ספיקה.', need:'flow', shape:'rect', L:0.6, W:0.6, cols:1, rows:1, v:2.4, img:'m_diffuser', sc:'sc_hall' },
    { name:'גריל מלבני', sub:'סנטימטרים הופכים למטרים: 100 ס״מ הם 1.00 מ׳.', need:'flow', shape:'rect', L:1.0, W:0.4, cols:1, rows:1, v:3.1, img:'m_grille', sc:'d5' },
    { name:'מפזר עגול', sub:'בפתח עגול מזינים קוטר, לא אורך ורוחב.', need:'flow', shape:'round', D:0.35, cols:1, rows:1, v:3.6, img:'m_diffuser', sc:'sc_lift' },
    { name:'ממוצע של 6 נקודות', sub:'ריבוע אחרי ריבוע לפי המסקנטייפ, ומאשרים כל אחד.', need:'avg', shape:'rect', L:1.2, W:0.6, cols:3, rows:2, v:2.2, img:'m_grille', sc:'n_ready' },
    { name:'גריל ארוך', sub:'206 על 36 ס״מ, שש נקודות בשורה אחת.', need:'avg', shape:'rect', L:2.06, W:0.36, cols:6, rows:1, v:1.9, img:'m_grille', sc:'sc_sunrise' },
    { name:'מול נתוני היצרן', sub:'תשע נקודות, ואז משווים ללוחית של היחידה.', need:'avg', shape:'rect', L:0.9, W:0.9, cols:3, rows:3, v:1.6, plate:4000, img:'m_diffuser', sc:'d6' },
    { name:'לפני ואחרי', sub:'אותו גריל, אותו שטח, אותן נקודות.', need:'avg', shape:'rect', L:1.2, W:0.6, cols:3, rows:2, v:0.9, v2:2.0, two:true, img:'m_grille', sc:'d8' }
  ];
  var N = ST.length, DONE = {}, GUIDE = true;
  try { DONE = JSON.parse(localStorage.getItem('karberFDone') || '{}') || {}; GUIDE = localStorage.getItem('karberTGuide') !== '0'; } catch(e){}
  var I = -1, S = null, M = null, raf = 0;
  var VU = [['m/s',1],['km/h',3.6],['fpm',196.85]], FU = [['m³/h',3600],['CFM',2118.88],['m³/s',1]], SH = ['rect','round','area'];

  function stop(){ if (raf) cancelAnimationFrame(raf); raf = 0; }
  function clearVeil(){ veil.classList.remove('on','scene'); veil.innerHTML = ''; }
  var EP = 0;
  function showMenu(){ EP++;
    if (window.KBbriefHide) KBbriefHide(); stop(); clearVeil(); S = null;
    var h = ''; ST.forEach(function(s, i){ h += '<button class="lv' + (DONE[i] ? ' done' : '') + '" data-i="' + i + '" style="left:' + (i%2 ? 72 : 532) + 'px;top:' + (400 + Math.floor(i/2)*218) + 'px"><b>' + (i+1) + '</b><span>' + s.name + '</span></button>'; });
    $('fmLs').innerHTML = h;
    Array.prototype.forEach.call($('fmLs').querySelectorAll('.lv'), function(b){ b.addEventListener('click', function(){ start(+b.getAttribute('data-i')); }); });
    if (hub) hub.style.display = 'none'; $('home').style.display = 'none'; fm.style.display = 'block'; $('fmMenu').style.display = 'block';
  }
  function cells(){ var s = ST[I]; return s.cols*s.rows; }
  function trueArea(){ var s = ST[I]; return s.shape === 'round' ? Math.PI*s.D*s.D/4 : s.L*s.W; }
  function entArea(){ var k = M.lenU === 'ft' ? 0.3048 : 1; if (M.shape === 'round') return Math.PI*Math.pow(M.D*k,2)/4; if (M.shape === 'area') return M.A*k*k; return M.L*k*M.W*k; }
  function areaOk(){ return Math.abs(entArea()-trueArea())/trueArea() < 0.02; }
  function cellV(i){ var s = ST[I], f = Math.sin((i+1)*12.9898 + I*7.1)*43758.5453; f -= Math.floor(f); return (S.pass === 2 ? s.v2 : s.v)*(0.85+0.3*f); }
  function start(i){ EP++;
    I = i; var s = ST[i]; clearVeil(); stop(); $('fmMenu').style.display = 'none';
    $('fmLab').textContent = (i+1) + '/' + N + '  ' + s.name; $('fmGd').classList.toggle('on', GUIDE);
    S = { over:false, last:performance.now(), now:0, probe:{ x:940, y:360 }, drag:false, cell:-1, onT:0, read:0, pass:1, before:0, busy:0 };
    M = { on:false, mode:'vel', vu:0, fu:0, hold:false, holdV:0, shape:'rect', lenU:'m', L:0, W:0, D:0, A:0, edit:null, count:5, pts:[], used:{}, done:false, avg:0, showA:false };
    raf = requestAnimationFrame(loop);
    if (window.KBbrief) KBbrief({ key:'f'+i, img:'assets/'+s.img+'.jpg', n:(i+1)+' / '+N, title:s.name, sub:s.sub }, null);
  }
  function fail(msg){
    if (!S || S.over) return; S.over = true; var p = msg.split('|'), i = I, ep = EP; beep(110,.22,'sawtooth',.14); try { if (navigator.vibrate) navigator.vibrate(120); } catch(e){}
    setTimeout(function(){ if (I !== i || EP !== ep) return; veil.classList.remove('scene');
      veil.innerHTML = '<div class="card"><div class="bar"></div><svg class="ico" viewBox="0 0 150 150"><path d="M75 16 L138 128 L12 128 Z" fill="#ffca1e" stroke="#3a2e22" stroke-width="7" stroke-linejoin="round"/><path d="M75 56 L75 94" stroke="#3a2e22" stroke-width="11" stroke-linecap="round"/><circle cx="75" cy="111" r="6.5" fill="#3a2e22"/></svg><p>' + p[0] + '</p><div class="fix"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="#5f9a4a"/><path d="M18 31 L27 40 L43 21" fill="none" stroke="#fbf6ec" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' + p[1] + '</span></div><button class="retry"><span>נסה שוב</span></button></div>';
      veil.classList.add('on'); veil.querySelector('button').onclick = function(){ start(i); }; }, 450);
  }
  function win(txt){
    if (!S || S.over) return; S.over = true; var ep = EP, i = I, s = ST[i]; DONE[i] = 1; try { localStorage.setItem('karberFDone', JSON.stringify(DONE)); } catch(e){}
    [660,880,1320].forEach(function(f, k){ setTimeout(function(){ beep(f,.22,'triangle',.12); }, k*130); });
    setTimeout(function(){ if (I !== i || EP !== ep) return; hint.style.display = 'none'; veil.classList.add('scene');
      veil.innerHTML = '<img class="scimg" src="assets/' + s.sc + '.jpg" alt=""><div class="scbar">' + OKSVG + '<b>' + txt + '</b><button data-k="r">שוב</button>' + (i < N-1 ? '<button class="n" data-k="n">הבא</button>' : '<button class="n" data-k="m">סיום</button>') + '</div>';
      veil.classList.add('on'); veil.querySelector('[data-k=r]').onclick = function(){ start(i); };
      var nb = veil.querySelector('[data-k=n]'); if (nb) nb.onclick = function(){ start(i+1); };
      var mb = veil.querySelector('[data-k=m]'); if (mb) mb.onclick = showMenu; }, 700);
  }
  function fmt(n){ return Math.round(n).toLocaleString('en-US'); }

  // ---- the meter
  function stable(){ return S.cell >= 0 && S.onT > 1600; }
  function flowNow(){ return S.read*entArea()*FU[M.fu][1]; }
  function digits(v){ var n = Math.round(v*100); return [Math.floor(n/100)%10, Math.floor(n/10)%10, n%10]; }
  function fromDigs(d){ return d[0] + d[1]/10 + d[2]/100; }
  function press(k){
    if (!S || S.over || S.busy) return; beep(k === 'on' ? 520 : 380, .05, 'square', .04);
    if (k === 'on') { M.on = !M.on; if (M.on) { M.mode = 'vel'; M.edit = null; M.hold = false; } return; }
    if (!M.on) return; var e = M.edit;
    if (k === 'func') { if (e) return; M.mode = M.mode === 'vel' ? 'flow' : (M.mode === 'flow' ? 'avg' : 'vel'); M.hold = false; M.pts = []; M.used = {}; M.done = false; return; }
    if (k === 'unit' || k === 'mode') { var up = k === 'unit';
      if (e && e.phase === 'dig') { e.digs[e.idx] = (e.digs[e.idx] + (up ? 1 : 9)) % 10; return; }
      if (e && e.phase === 'count') { M.count = Math.max(1, Math.min(20, M.count + (up ? 1 : -1))); return; }
      if (e) return;
      if (up) { if (M.mode === 'vel') M.vu = (M.vu+1) % 3; else M.fu = (M.fu+1) % 3; } else { M.hold = !M.hold; M.holdV = S.read; M.holdOk = stable(); }
      return; }
    if (k === 'set') { if (M.mode === 'vel') return;
      if (!e) { if (M.mode === 'flow') M.edit = { phase:'shape' }; else if (!M.pts.length || M.done) M.edit = { phase:'count' }; return; }
      if (e.phase === 'shape') M.shape = SH[(SH.indexOf(M.shape)+1) % 3]; else if (e.phase === 'units') M.lenU = M.lenU === 'm' ? 'ft' : 'm'; return; }
    if (k === 'sq') {
      if (e) {
        if (e.phase === 'shape') { e.phase = 'units'; return; }
        if (e.phase === 'units') { e.phase = 'dig'; e.field = M.shape === 'rect' ? 'L' : (M.shape === 'round' ? 'D' : 'A'); e.idx = 0; e.digs = digits(M[e.field]); return; }
        if (e.phase === 'dig') { if (e.idx < 2) { e.idx++; return; } M[e.field] = fromDigs(e.digs); if (e.field === 'L') { e.field = 'W'; e.idx = 0; e.digs = digits(M.W); return; } M.edit = null; return; }
        if (e.phase === 'count') { M.edit = null; M.pts = []; M.used = {}; M.done = false; if (M.count !== cells()) fail('המד מוגדר ל־' + M.count + ' נקודות, ועל הגריל ' + cells() + ' ריבועים.|מספר הנקודות במד שווה למספר הריבועים של המסקנטייפ.'); return; }
        return; }
      if (M.mode === 'flow') { M.showA = !M.showA; return; }
      if (M.mode === 'avg') {
        if (M.done) { M.pts = []; M.used = {}; M.done = false; return; }
        if (S.cell < 0) return;
        if (!stable()) return fail('אישרת לפני שהקריאה התייצבה.|מחזיקים את השבשבת במקום עד שהמספר מפסיק לזוז, ורק אז מאשרים.');
        if (M.used[S.cell]) return fail('מדדת את אותו ריבוע פעמיים.|כל ריבוע של המסקנטייפ נמדד פעם אחת, לפי הסדר.');
        M.used[S.cell] = 1; M.pts.push(cellV(S.cell)); beep(700,.08,'triangle',.09);
        if (M.pts.length >= M.count) { M.done = true; M.avg = M.pts.reduce(function(a,b){ return a+b; }, 0)/M.pts.length; }
      }
    }
  }
  function shoot(){
    if (!S || S.over || S.busy) return; var s = ST[I]; beep(900,.05,'square',.05);
    if (!M.on) return fail('המד כבוי.|מדליקים את המד לפני שמודדים.');
    if (M.edit) return fail('המד עדיין במצב הגדרה.|מסיימים להזין ומאשרים, ורק אז מודדים ומצלמים.');
    if (s.need === 'vel') {
      if (M.mode !== 'vel') return fail('המד לא במצב מהירות.|בשלב הזה מודדים מהירות אוויר במטר לשנייה.');
      if (M.vu !== 0) return fail('היחידות אינן מטר לשנייה.|לוחצים UNIT עד שמופיע m/s.');
      if (M.hold && !M.holdOk) return fail('הקפאת קריאה שלא נמדדה על הגריל.|מצמידים את השבשבת לגריל, מחכים שהמספר יתייצב, ורק אז לוחצים HOLD.');
      if (!M.hold && !stable()) return fail('הקריאה עוד לא יציבה.|מצמידים את השבשבת לגריל ומחכים שהמספר יתייצב.');
      return win((M.hold ? M.holdV : S.read).toFixed(1) + ' מ׳ לשנייה');
    }
    if (s.need === 'flow' && M.mode !== 'flow') return fail('המד לא במצב ספיקה.|לוחצים FUNC עד למצב ספיקת אוויר.');
    if (s.need === 'avg' && M.mode !== 'avg') return fail('המד לא במצב ממוצע רב־נקודות.|אחרי הזנת השטח לוחצים FUNC פעם נוספת.');
    if (FU[M.fu][0] !== 'CFM') return fail('היחידות אינן CFM.|לוחצים UNIT עד שמופיע CFM. כך משווים ללוחית היצרן.');
    if (!areaOk()) { var a = entArea(), t = trueArea(); return fail(a === 0 ? 'לא הוזן שטח הפתח.|בלי שטח אין ספיקה. לוחצים SET ומזינים את מידות הפתח.' : 'השטח שהוזן הוא ' + a.toFixed(2) + ' מ״ר, והפתח הוא ' + t.toFixed(2) + ' מ״ר.|ה־CFM יוצא שגוי פי ' + (a/t).toFixed(1) + '. מודדים את הפתח ומזינים במטרים.'); }
    var cfm;
    if (s.need === 'flow') { if (M.hold && !M.holdOk) return fail('הקפאת קריאה שלא נמדדה על הפתח.|מצמידים את השבשבת לפתח, מחכים שהמספר יתייצב, ורק אז לוחצים HOLD.'); if (!M.hold && !stable()) return fail('הקריאה עוד לא יציבה.|מצמידים את השבשבת לפתח ומחכים שהמספר יתייצב.'); cfm = (M.hold ? M.holdV : S.read)*entArea()*2118.88; return win(fmt(cfm) + ' CFM'); }
    if (M.count !== cells()) return fail('המד מוגדר ל־' + M.count + ' נקודות, ועל הגריל ' + cells() + ' ריבועים.|מספר הנקודות במד שווה למספר הריבועים של המסקנטייפ.');
    if (!M.done) return fail('לא נמדדו כל הנקודות.|עוברים על כל הריבועים, ומצלמים רק כשמופיע הממוצע.');
    cfm = M.avg*entArea()*2118.88;
    if (s.plate) return ask(cfm, s.plate);
    if (s.two && S.pass === 1) { S.before = cfm; S.busy = S.now; S.pass = 2; M.pts = []; M.used = {}; M.done = false; M.hold = false; beep(700,.1,'triangle',.1); return; }
    if (s.two) return win('לפני ' + fmt(S.before) + ' · אחרי ' + fmt(cfm) + ' CFM (+' + Math.round((cfm/S.before-1)*100) + '%)');
    win('ממוצע ' + fmt(cfm) + ' CFM');
  }
  function ask(cfm, plate){
    S.busy = 1; var pct = Math.round(cfm/plate*100), opts = [pct, 100-pct, Math.round(plate/cfm*100)], i = I; opts.sort(function(a,b){ return a-b; });
    veil.classList.remove('scene'); veil.innerHTML = '<div class="card q"><div class="bar" style="background:#ffca1e"></div><p>נמדד: ' + fmt(cfm) + ' CFM<br>לפי היצרן: ' + fmt(plate) + ' CFM<br>כמה מהנומינלי נותנת היחידה?</p><div class="row">' + opts.map(function(o){ return '<button data-o="' + o + '">' + o + '%</button>'; }).join('') + '</div></div>';
    veil.classList.add('on');
    Array.prototype.forEach.call(veil.querySelectorAll('button'), function(b){ b.onclick = function(){ S.busy = 0; clearVeil(); if (+b.getAttribute('data-o') === pct) win(fmt(cfm) + ' מתוך ' + fmt(plate) + ' CFM (' + pct + '%)'); else fail('החישוב לא נכון.|מחלקים את מה שנמדד במה שהיצרן רשם: ' + fmt(cfm) + ' חלקי ' + fmt(plate) + ' = ' + pct + '%.'); }; });
  }

  // ---- what to do next (guided mode)
  function next(){
    var s = ST[I], e = M.edit; if (S.busy) return null; if (!M.on) return 'on';
    if (s.need === 'vel') { if (M.mode !== 'vel') return 'func'; if (M.vu !== 0) return 'unit'; if (S.cell !== 0) return 'c0'; return stable() ? 'cam' : 'wait'; }
    if (e) {
      if (e.phase === 'shape') return M.shape !== s.shape ? 'set' : 'sq';
      if (e.phase === 'units') return M.lenU !== 'm' ? 'set' : 'sq';
      if (e.phase === 'dig') { var want = digits(s.shape === 'round' ? s.D : s[e.field])[e.idx], cur = e.digs[e.idx]; if (cur === want) return 'sq'; return ((want-cur+10)%10) <= 5 ? 'unit' : 'mode'; }
      if (e.phase === 'count') return M.count < cells() ? 'unit' : (M.count > cells() ? 'mode' : 'sq');
    }
    if (!areaOk()) return M.mode === 'flow' ? 'set' : 'func';
    if (FU[M.fu][0] !== 'CFM') return M.mode === 'vel' ? 'func' : 'unit';
    if (s.need === 'flow') { if (M.mode !== 'flow') return 'func'; if (S.cell !== 0) return 'c0'; return stable() ? 'cam' : 'wait'; }
    if (M.mode !== 'avg') return 'func';
    if (M.done) return (s.two && S.pass === 2 && S.before && !S.second) ? 'sq' : 'cam';
    if (!M.pts.length && M.count !== cells()) return 'set';
    var nx = 0; while (M.used[nx]) nx++;
    if (S.cell !== nx) return 'c' + nx; return stable() ? 'sq' : 'wait';
  }
  var HT = { on:'מדליקים את המד', func:'FUNC: מחליפים מצב מדידה', unit:'UNIT ▲', mode:'MODE ▼', set:'SELECT / SET', sq:'SQUARE ↵ לאישור', cam:'מצלמים את המסך', wait:'מחכים שהקריאה תתייצב' };

  // ---- drawing
  var GB = { cx:440, cy:350, w:640, h:270 }, KEYS = {}, CAM = { x:896, y:1170, r:74 };
  function grect(){ var s = ST[I]; if (s.shape === 'round') return { x:GB.cx-150, y:GB.cy-150, w:300, h:300 }; var k = Math.min(GB.w/s.L, GB.h/s.W), w = s.L*k, h = s.W*k; h = Math.max(h, 110); return { x:GB.cx-w/2, y:GB.cy-h/2+18, w:w, h:h }; }
  function cellRect(i){ var s = ST[I], r = grect(), c = i % s.cols, q = Math.floor(i/s.cols); return { x:r.x+c*r.w/s.cols, y:r.y+q*r.h/s.rows, w:r.w/s.cols, h:r.h/s.rows }; }
  function rr(x, y, w, h, r){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); }
  function ringAt(x, y, r){ var pu = 0.5+0.5*Math.sin(S.now/160); g.strokeStyle = 'rgba(58,46,34,.5)'; g.lineWidth = 12; g.beginPath(); g.arc(x, y, r+4*pu, 0, 6.3); g.stroke(); g.strokeStyle = '#5f9a4a'; g.lineWidth = 7; g.stroke(); }
  function draw(){
    var s = ST[I], r = grect(), i, nx = GUIDE && !S.over ? next() : null;
    g.clearRect(0,0,1024,1536); g.fillStyle = '#efe6d5'; g.fillRect(0,0,1024,1536); g.fillStyle = '#e4d9c4'; g.fillRect(0,130,1024,470);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if (s.shape === 'round') { g.fillStyle = '#f7f5f0'; g.strokeStyle = '#3a2e22'; g.lineWidth = 6; g.beginPath(); g.arc(GB.cx, GB.cy, 150, 0, 6.3); g.fill(); g.stroke(); g.lineWidth = 3; for (i=1;i<5;i++){ g.beginPath(); g.arc(GB.cx, GB.cy, i*30, 0, 6.3); g.stroke(); }
      g.strokeStyle = '#c9553b'; g.lineWidth = 5; g.beginPath(); g.moveTo(GB.cx-150, GB.cy+180); g.lineTo(GB.cx+150, GB.cy+180); g.moveTo(GB.cx-150, GB.cy+168); g.lineTo(GB.cx-150, GB.cy+192); g.moveTo(GB.cx+150, GB.cy+168); g.lineTo(GB.cx+150, GB.cy+192); g.stroke();
      g.fillStyle = '#3a2e22'; g.font = '700 34px Heebo, sans-serif'; g.fillText('Ø ' + Math.round(s.D*100) + ' ס״מ', GB.cx, GB.cy+214); }
    else {
      g.fillStyle = '#f7f5f0'; g.strokeStyle = '#3a2e22'; g.lineWidth = 6; rr(r.x, r.y, r.w, r.h, 8); g.fill(); g.stroke();
      g.strokeStyle = 'rgba(58,46,34,.35)'; g.lineWidth = 3; var nl = Math.max(4, Math.round(r.h/22)); for (i=1;i<nl;i++){ g.beginPath(); g.moveTo(r.x+8, r.y+i*r.h/nl); g.lineTo(r.x+r.w-8, r.y+i*r.h/nl); g.stroke(); }
      if (cells() > 1) { g.fillStyle = '#3f7fd0'; g.fillRect(r.x-40, r.y-40, r.w+40, 36); g.fillRect(r.x-40, r.y-4, 36, r.h+4);
        g.strokeStyle = '#fbf6ec'; g.lineWidth = 3; g.fillStyle = '#fbf6ec'; g.font = '700 26px Heebo, sans-serif';
        for (i=0;i<s.cols;i++){ g.fillText('ABCDEF'[i], r.x+(i+0.5)*r.w/s.cols, r.y-21); if (i) { g.beginPath(); g.moveTo(r.x+i*r.w/s.cols, r.y-40); g.lineTo(r.x+i*r.w/s.cols, r.y-4); g.stroke(); } }
        for (i=0;i<s.rows;i++){ g.fillText(String(i+1), r.x-22, r.y+(i+0.5)*r.h/s.rows); if (i) { g.beginPath(); g.moveTo(r.x-40, r.y+i*r.h/s.rows); g.lineTo(r.x-4, r.y+i*r.h/s.rows); g.stroke(); } }
        g.strokeStyle = 'rgba(63,127,208,.5)'; g.lineWidth = 3; g.setLineDash([10,8]); for (i=1;i<s.cols;i++){ g.beginPath(); g.moveTo(r.x+i*r.w/s.cols, r.y); g.lineTo(r.x+i*r.w/s.cols, r.y+r.h); g.stroke(); } for (i=1;i<s.rows;i++){ g.beginPath(); g.moveTo(r.x, r.y+i*r.h/s.rows); g.lineTo(r.x+r.w, r.y+i*r.h/s.rows); g.stroke(); } g.setLineDash([]);
        for (i=0;i<cells();i++) if (M.used[i]) { var c = cellRect(i); g.fillStyle = 'rgba(95,154,74,.3)'; g.fillRect(c.x, c.y, c.w, c.h); g.strokeStyle = '#5f9a4a'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(c.x+c.w/2-16, c.y+c.h/2); g.lineTo(c.x+c.w/2-5, c.y+c.h/2+12); g.lineTo(c.x+c.w/2+17, c.y+c.h/2-13); g.stroke(); } }
      g.strokeStyle = '#c9553b'; g.lineWidth = 5; g.beginPath(); g.moveTo(r.x, r.y+r.h+24); g.lineTo(r.x+r.w, r.y+r.h+24); g.moveTo(r.x, r.y+r.h+12); g.lineTo(r.x, r.y+r.h+36); g.moveTo(r.x+r.w, r.y+r.h+12); g.lineTo(r.x+r.w, r.y+r.h+36); g.moveTo(r.x+r.w+24, r.y); g.lineTo(r.x+r.w+24, r.y+r.h); g.moveTo(r.x+r.w+12, r.y); g.lineTo(r.x+r.w+36, r.y); g.moveTo(r.x+r.w+12, r.y+r.h); g.lineTo(r.x+r.w+36, r.y+r.h); g.stroke();
      g.fillStyle = '#3a2e22'; g.font = '700 32px Heebo, sans-serif'; g.fillText(Math.round(s.L*100) + ' ס״מ', r.x+r.w/2, r.y+r.h+56); g.save(); g.translate(r.x+r.w+60, r.y+r.h/2); g.rotate(Math.PI/2); g.fillText(Math.round(s.W*100) + ' ס״מ', 0, 0); g.restore(); }
    if (s.plate) { g.fillStyle = '#3a2e22'; rr(40, 150, 300, 60, 12); g.fill(); g.fillStyle = '#fbf6ec'; g.font = '700 30px Heebo, sans-serif'; g.fillText('יצרן: ' + fmt(s.plate) + ' CFM', 190, 181); }
    if (s.two) { g.fillStyle = S.pass === 1 ? '#c9553b' : '#5f9a4a'; rr(40, 150, 200, 60, 12); g.fill(); g.fillStyle = '#fbf6ec'; g.font = '700 32px Heebo, sans-serif'; g.fillText(S.pass === 1 ? 'לפני' : 'אחרי', 140, 181); }
    if (nx && nx[0] === 'c') { var cr = cells() > 1 || s.shape !== 'round' ? cellRect(+nx.slice(1)) : { x:GB.cx-60, y:GB.cy-60, w:120, h:120 }; ringAt(cr.x+cr.w/2, cr.y+cr.h/2, 58); }
    // probe: the vane head of the meter
    var p = S.probe, sp = S.read*0.5; g.save(); g.translate(p.x, p.y); g.fillStyle = 'rgba(40,30,20,.2)'; g.beginPath(); g.arc(6, 9, 64, 0, 6.3); g.fill();
    g.fillStyle = '#2f3b52'; g.strokeStyle = '#1d2433'; g.lineWidth = 6; g.beginPath(); g.arc(0, 0, 62, 0, 6.3); g.fill(); g.stroke(); g.fillStyle = '#e9edf2'; g.beginPath(); g.arc(0, 0, 46, 0, 6.3); g.fill();
    g.rotate(S.spin); g.fillStyle = '#1d2433'; for (i=0;i<6;i++){ g.rotate(Math.PI/3); g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(26,-10,40,-22); g.quadraticCurveTo(22,8,0,0); g.fill(); } g.beginPath(); g.arc(0,0,8,0,6.3); g.fillStyle = '#d9a93a'; g.fill(); g.restore();
    // meter body
    g.fillStyle = 'rgba(40,30,20,.2)'; rr(250, 712, 524, 800, 70); g.fill(); g.fillStyle = '#2f3b52'; g.strokeStyle = '#1d2433'; g.lineWidth = 7; rr(240, 700, 524, 800, 70); g.fill(); g.stroke();
    g.fillStyle = '#f2a735'; rr(274, 734, 456, 700, 44); g.fill(); g.stroke();
    g.fillStyle = M.on ? '#cfd8c6' : '#9aa391'; g.lineWidth = 6; rr(312, 772, 380, 300, 16); g.fill(); g.stroke();
    if (M.on) lcd();
    var kd = [['unit','UNIT','▲'],['func','FUNC',''],['mode','MODE','▼'],['set','SELECT','SET'],['on','ON/OFF',''],['sq','SQUARE','↵']];
    kd.forEach(function(k, j){ var x = 304+(j%3)*134, y = 1118+Math.floor(j/3)*146, w = 122, h = 116; KEYS[k[0]] = { x:x, y:y, w:w, h:h };
      g.fillStyle = '#1d2433'; rr(x, y+6, w, h, 22); g.fill(); g.fillStyle = k[0] === 'on' ? '#59606e' : '#4a5263'; rr(x, y, w, h, 22); g.fill();
      g.fillStyle = '#f4f1ea'; g.font = '700 23px Arial, sans-serif'; g.fillText(k[1], x+w/2, y+(k[2] ? 42 : 58)); if (k[2]) { g.font = '700 24px Arial, sans-serif'; g.fillText(k[2], x+w/2, y+80); }
      if (nx === k[0]) ringAt(x+w/2, y+h/2, 74); });
    // camera
    g.fillStyle = '#3a2e22'; g.beginPath(); g.arc(CAM.x, CAM.y+7, CAM.r, 0, 6.3); g.fill(); g.fillStyle = '#fbf6ec'; g.strokeStyle = '#3a2e22'; g.lineWidth = 6; g.beginPath(); g.arc(CAM.x, CAM.y, CAM.r, 0, 6.3); g.fill(); g.stroke();
    g.fillStyle = '#3a2e22'; rr(CAM.x-36, CAM.y-22, 72, 50, 10); g.fill(); rr(CAM.x-14, CAM.y-34, 28, 16, 5); g.fill(); g.fillStyle = '#fbf6ec'; g.beginPath(); g.arc(CAM.x, CAM.y+3, 15, 0, 6.3); g.fill();
    if (nx === 'cam') ringAt(CAM.x, CAM.y, CAM.r+10);
    if (S.busy > 1) { g.fillStyle = 'rgba(42,38,34,.78)'; g.fillRect(0,130,1024,470); g.fillStyle = '#fbf6ec'; g.font = '700 54px Heebo, sans-serif'; g.fillText('מנקים את הסוללה…', 512, 365); }
    if (GUIDE && !S.over && nx && HT[nx]) { hint.style.display = 'block'; if (hint.textContent !== HT[nx]) hint.textContent = HT[nx]; }
    else if (GUIDE && !S.over && nx && nx[0] === 'c') { hint.style.display = 'block'; var tx = cells() > 1 ? 'שבשבת לריבוע ' + 'ABCDEF'[+nx.slice(1) % ST[I].cols] + (Math.floor(+nx.slice(1)/ST[I].cols)+1) : 'מצמידים את השבשבת לפתח'; if (hint.textContent !== tx) hint.textContent = tx; }
    else hint.style.display = 'none';
  }
  function lcd(){
    var e = M.edit, bl = Math.floor(S.now/350) % 2, top = '', unit = '', bot = '', bu = '', flags = [], shp = '';
    if (e && e.phase === 'shape') { top = '----'; shp = M.shape; if (!bl) shp = ''; }
    else if (e && e.phase === 'units') { top = '----'; shp = M.shape; unit = bl ? M.lenU : ''; }
    else if (e && e.phase === 'dig') { var d = e.digs.slice(); top = (bl || e.idx !== 0 ? d[0] : ' ') + '.' + (bl || e.idx !== 1 ? d[1] : ' ') + (bl || e.idx !== 2 ? d[2] : ' '); unit = M.lenU + (e.field === 'A' ? '²' : ''); shp = M.shape; bot = e.field; }
    else if (e && e.phase === 'count') { top = bl ? String(M.count) : ''; bot = 'pts'; }
    else if (M.mode === 'vel') { top = ((M.hold ? M.holdV : S.read)*VU[M.vu][1]).toFixed(M.vu === 2 ? 0 : 1); unit = VU[M.vu][0]; bot = '24.5'; bu = '°C'; }
    else { shp = M.shape; unit = FU[M.fu][0]; var v = M.mode === 'avg' && M.done ? M.avg : (M.hold ? M.holdV : S.read), f = v*entArea()*FU[M.fu][1]; top = M.fu === 2 ? f.toFixed(2) : String(Math.round(f));
      if (M.mode === 'avg') { bot = String(M.done ? M.pts.length : Math.min(M.count, M.pts.length+1)); bu = 'pt'; if (M.done) flags.push('AVG'); } else if (M.showA) { bot = entArea().toFixed(2); bu = 'm²'; } else { bot = '24.5'; bu = '°C'; } }
    if (M.hold) flags.push('HOLD');
    g.fillStyle = '#1f2a1c'; g.textAlign = 'left'; g.font = '700 22px Arial, sans-serif'; flags.forEach(function(f, i){ g.fillText(f, 330+i*86, 796); });
    g.textAlign = 'right'; g.font = '700 104px "Courier New", monospace'; g.fillText(top, 610, 876); g.textAlign = 'left'; g.font = '700 28px Arial, sans-serif'; g.fillText(unit, 620, 892);
    g.font = '700 26px Arial, sans-serif'; g.fillText(shp === 'rect' ? '▭ L×W' : (shp === 'round' ? 'Ø' : (shp === 'area' ? 'Square' : '')), 330, 954);
    g.textAlign = 'right'; g.font = '700 70px "Courier New", monospace'; g.fillText(bot, 610, 1018); g.textAlign = 'left'; g.font = '700 26px Arial, sans-serif'; g.fillText(bu, 620, 1028); g.textAlign = 'center';
  }
  function loop(now){
    raf = requestAnimationFrame(loop); if (!S) return; var dt = Math.min(60, now-S.last); S.last = now; S.now = now;
    var s = ST[I], c = -1, i; if (s.shape === 'round') { if (Math.hypot(S.probe.x-GB.cx, S.probe.y-GB.cy) < 150) c = 0; } else for (i=0;i<cells();i++){ var r = cellRect(i); if (S.probe.x >= r.x && S.probe.x < r.x+r.w && S.probe.y >= r.y && S.probe.y < r.y+r.h) c = i; }
    if (c !== S.cell || S.drag) { if (c !== S.cell) S.onT = 0; S.cell = c; } if (c >= 0 && !S.drag) S.onT += dt; else if (S.drag) S.onT = 0;
    var tg = c >= 0 ? cellV(c) : 0; S.read += (tg-S.read)*Math.min(1, dt/420); if (stable()) S.read = tg; S.spin = (S.spin || 0) + S.read*dt/120;
    if (S.busy > 1 && now-S.busy > 1700) { S.busy = 0; S.read = 0; S.onT = 0; S.second = false; }
    if (!(window.KBbriefOn && KBbriefOn())) draw();
  }
  cv.addEventListener('pointerdown', function(e){ if (!S || S.over) return; var p = pt(e), k; try { cv.setPointerCapture(e.pointerId); } catch(x){}
    if (Math.hypot(p.x-CAM.x, p.y-CAM.y) < CAM.r+12) return shoot();
    for (k in KEYS) { var r = KEYS[k]; if (p.x >= r.x-6 && p.x <= r.x+r.w+6 && p.y >= r.y-6 && p.y <= r.y+r.h+10) { if (k === 'sq' && ST[I].two && S.pass === 2 && M.done) S.second = true; return press(k); } }
    if (p.y < 610 && p.y > 130) { S.drag = true; S.probe = { x:p.x, y:p.y }; } });
  cv.addEventListener('pointermove', function(e){ if (!S || !S.drag || S.over) return; var p = pt(e); S.probe = { x:Math.max(40, Math.min(984, p.x)), y:Math.max(150, Math.min(590, p.y)) }; });
  function up(){ if (S) S.drag = false; } cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);

  $('fmHome').addEventListener('click', showMenu); $('fmRe').addEventListener('click', function(){ if (I >= 0) start(I); });
  $('fmBack').addEventListener('click', function(){ if (window.KBbriefHide) KBbriefHide(); stop(); fm.style.display = 'none'; if (window.KBhub) window.KBhub(); });
  $('fmGd').addEventListener('click', function(){ GUIDE = !GUIDE; try { localStorage.setItem('karberTGuide', GUIDE ? '1' : '0'); } catch(e){} $('fmGd').classList.toggle('on', GUIDE); });
  var hm = $('hcM'); if (hm) hm.addEventListener('click', showMenu);
  window.__F = { S:function(){ return S; }, M:function(){ return M; }, next:function(){ return next(); }, press:function(k){ if (k === 'sq' && ST[I].two && S.pass === 2 && M.done) S.second = true; press(k); }, shoot:shoot,
    probe:function(i){ var r = ST[I].shape === 'round' ? { x:GB.cx-10, y:GB.cy-10, w:20, h:20 } : cellRect(i); S.probe = { x:r.x+r.w/2, y:r.y+r.h/2 }; S.drag = false; } };
  var m = /^#f(\d)?$/.exec(location.hash);
  if (m) { showMenu(); if (m[1]) start(+m[1]-1); }
})();
