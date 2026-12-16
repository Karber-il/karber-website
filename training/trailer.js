(function(){
  var stage = document.getElementById('stage');
  var css = document.createElement('style');
  css.textContent = [
    '#hub,#tp{position:absolute;inset:0;display:none;background:#f3ebdd;z-index:10;direction:rtl;touch-action:none}',
    '#hub{background:#f8efe0}',
    '#stage #hub .hero{left:0;top:-30px;width:1024px;height:1024px;-webkit-mask-image:linear-gradient(#000 62%,transparent 80%);mask-image:linear-gradient(#000 62%,transparent 80%);animation:hz 14s ease-out both}',
    '@keyframes hz{from{transform:scale(1.08)}to{transform:scale(1)}}',
    '#hub .badge{position:absolute;left:372px;top:40px;width:280px;height:200px;border-radius:32px;background:rgba(251,246,236,.93);border:5px solid #3a2e22;box-shadow:0 10px 0 rgba(58,46,34,.18)}',
    '#stage #hub .hl{left:412px;top:62px;width:200px}',
    '#hub .hs{position:absolute;left:0;right:0;top:706px;text-align:center;font-size:58px;font-weight:700;color:#3a2e22}',
    '#hub .hs i{display:block;width:120px;height:10px;border-radius:5px;background:#ffca1e;margin:12px auto 0}',
    '.hc{position:absolute;top:836px;width:310px;height:630px;border-radius:36px;border:6px solid #3a2e22;overflow:hidden;cursor:pointer;padding:0;background:#e6d9c3 center/cover no-repeat;font-family:inherit;box-shadow:0 14px 0 rgba(58,46,34,.2);animation:hup .5s cubic-bezier(.2,.9,.3,1.2) both}',
    '#hcD{left:690px;background-image:url(assets/finale.jpg);background-position:58% 30%}#hcP{left:357px;background-image:url(assets/p_packed.jpg);background-position:70% 50%;animation-delay:.08s}#hcT{left:24px;background-image:url(assets/rig.jpg);background-position:46% 50%;animation-delay:.16s}',
    '@keyframes hup{from{opacity:0;transform:translateY(60px)}}',
    '.hc:active{transform:translateY(8px);box-shadow:0 6px 0 rgba(58,46,34,.2)}',
    '.hc span{position:absolute;left:0;right:0;bottom:0;padding:18px 8px 22px;background:rgba(251,246,236,.96);border-top:6px solid #3a2e22;font-size:42px;font-weight:700;color:#3a2e22;line-height:1.15}',
    '.hc small{display:block;font-size:25px;font-weight:500;color:#4d4d4d;margin-top:6px}',
    '.hc em{position:absolute;right:16px;top:16px;width:70px;height:70px;border-radius:50%;background:#ffca1e;border:5px solid #3a2e22;display:flex;align-items:center;justify-content:center}',
    '.hc em svg{width:40px;height:40px}',
    '#tcv{position:absolute;left:0;top:0}',
    '.tbtn{position:absolute;width:92px;height:92px;border-radius:50%;border:4px solid #3a2e22;background:rgba(251,246,236,.92);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}',
    '.tbtn svg{width:50px;height:50px}',
    '#tHome{right:22px;top:22px}#tRe{left:22px;top:22px}#homeBack{left:36px;top:66px;z-index:2}',
    '#tLab{position:absolute;right:130px;top:40px;height:56px;padding:0 26px;border-radius:28px;background:rgba(58,46,34,.78);color:#fbf6ec;font-size:34px;font-weight:700;line-height:56px}',
    '#tTip{position:absolute;left:60px;right:60px;top:820px;padding:18px 24px;border-radius:22px;background:rgba(251,246,236,.95);border:4px solid #3a2e22;font-size:38px;font-weight:700;line-height:1.3;color:#3a2e22;text-align:center;transition:opacity .5s;pointer-events:none}',
    '#tWarn{position:absolute;left:200px;right:200px;top:1000px;padding:12px;border-radius:20px;background:#c9553b;color:#fbf6ec;font-size:38px;font-weight:700;text-align:center;opacity:0;transition:opacity .2s;pointer-events:none}',
    '#wheelHit,#leverHit{position:absolute;top:1096px;height:440px;cursor:grab}#wheelHit{left:20px;width:470px}#leverHit{left:600px;width:400px}',
    '#tmenu{position:absolute;inset:0;background:#f3ebdd;z-index:3}',
    '#tmenu h2{margin:150px 0 6px;text-align:center;font-size:64px;font-weight:700;color:#3a2e22}',
    '#tmenu p{margin:0 60px 30px;text-align:center;font-size:36px;font-weight:500;color:#4d4d4d;line-height:1.3}',
    '.lv{position:absolute;width:420px;height:196px;border-radius:28px;border:5px solid #3a2e22;background:#fbf6ec;cursor:pointer;font-family:inherit;padding:0;text-align:center}',
    '.lv b{display:block;width:70px;height:70px;margin:14px auto 6px;border-radius:50%;background:#ffca1e;border:5px solid #3a2e22;font:700 40px/60px Heebo,sans-serif;color:#3a2e22}',
    '.lv.done b{background:#5f9a4a;color:#fbf6ec}',
    '.lv span{font-size:38px;font-weight:700;color:#3a2e22;line-height:1.2;display:block;padding:0 14px}',
    '.lv:active{transform:scale(.97)}',
    '#tHint{position:absolute;left:90px;right:90px;top:984px;height:92px;border-radius:46px;background:#ffca1e;border:5px solid #3a2e22;color:#3a2e22;font-size:46px;font-weight:700;line-height:82px;direction:rtl;text-align:center;pointer-events:none;display:none}',
    '#tHint.go{background:#5f9a4a;color:#fbf6ec}',
    '#gsw{position:absolute;left:162px;top:1300px;width:700px;height:104px;border-radius:52px;border:5px solid #3a2e22;background:#fbf6ec;overflow:hidden;display:flex;direction:rtl}',
    '#gsw button{flex:1;border:0;background:transparent;font:700 38px Heebo,sans-serif;color:#3a2e22;cursor:pointer}',
    '#gsw button.on{background:#ffca1e}',
    '#tveil.scene{background:#2a2622;align-items:flex-end;overflow:hidden}',
    '#stage #tveil .scimg{left:0;top:0;width:1024px;height:1536px;object-fit:cover;animation:scz 9s ease-out both}',
    '@keyframes scz{from{transform:scale(1.35)}to{transform:scale(1)}}',
    '#tveil .scbar{position:relative;width:100%;padding:150px 40px 54px;background:linear-gradient(transparent,rgba(42,38,34,.88) 45%);display:flex;align-items:center;justify-content:center;gap:24px;direction:rtl;animation:scup .6s .9s ease-out both}',
    '@keyframes scup{from{opacity:0;transform:translateY(60px)}}',
    '#tveil .scbar svg.ok{width:96px;height:96px;flex:none}',
    '#tveil .scbar b{font-size:50px;font-weight:700;color:#fbf6ec;margin-left:auto}',
    '#tveil .scbar button{height:104px;padding:0 44px;border-radius:52px;border:5px solid #fbf6ec;background:transparent;font:700 42px Heebo,sans-serif;color:#fbf6ec;cursor:pointer}',
    '#tveil .scbar button.n{background:#ffca1e;border-color:#ffca1e;color:#3a2e22}',
    '#tveil{position:absolute;inset:0;background:rgba(43,39,35,.55);display:none;align-items:center;justify-content:center;z-index:5}',
    '#tveil.on{display:flex;animation:vfade .3s ease-out}'
  ].join('\n');
  document.head.appendChild(css);

  var HOME = '<svg viewBox="0 0 50 50"><path d="M8 24 L25 9 L42 24 M13 21 L13 40 L37 40 L37 21" fill="none" stroke="#3a2e22" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var BACK = '<svg viewBox="0 0 50 50"><path d="M20 10 L35 25 L20 40" fill="none" stroke="#3a2e22" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var REDO = '<svg viewBox="0 0 60 60"><path d="M46 30 A16 16 0 1 1 38 16" fill="none" stroke="#3a2e22" stroke-width="7" stroke-linecap="round"/><path d="M33 7 L40 16 L30 22" fill="none" stroke="#3a2e22" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var PLAY = '<svg viewBox="0 0 40 40"><path d="M13 8 L32 20 L13 32 Z" fill="#3a2e22" stroke="#3a2e22" stroke-width="4" stroke-linejoin="round"/></svg>';
  var RIG = '<svg viewBox="0 0 880 290"><rect width="880" height="290" fill="#e9dfcc"/><g stroke="#3a2e22" stroke-width="5" stroke-linejoin="round"><rect x="110" y="100" width="230" height="92" rx="16" fill="#f7f5f0"/><rect x="262" y="108" width="52" height="76" rx="8" fill="#3b4650"/><path d="M110 146 L60 146" /><path d="M60 146 L-10 120 L-10 172 Z" fill="#b9bbb8" transform="translate(480 0) scale(-1 1) translate(-110 0)"/></g><g stroke="#3a2e22" stroke-width="5" stroke-linejoin="round"><path d="M340 146 L430 146" stroke-width="8"/><rect x="430" y="98" width="250" height="96" rx="6" fill="#b9bbb8"/><rect x="455" y="112" width="160" height="68" rx="6" fill="#ffca1e"/></g><path d="M720 146 L820 146 M790 120 L820 146 L790 172" fill="none" stroke="#c9553b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  stage.insertAdjacentHTML('beforeend',
    '<div id="hub"><img class="hero" src="assets/hero.jpg" alt=""><div class="badge"></div><img class="hl" src="assets/logo.webp" alt="KARBER"><div class="hs">מה מתרגלים היום?<i></i></div>' +
    '<button class="hc" id="hcT"><em>' + PLAY + '</em><span>עגלה<small>רוורס · 8 תרגילים</small></span></button>' +
    '<button class="hc" id="hcD"><em>' + PLAY + '</em><span>קרח יבש<small>חיבור והפעלה · 8 שלבים</small></span></button>' +
    '<button class="hc" id="hcP"><em>' + PLAY + '</em><span>ניתוק וקיפול<small>עד ההעמסה · 9 שלבים</small></span></button></div>' +
    '<div id="tp"><canvas id="tcv" width="1024" height="1536"></canvas>' +
    '<div id="tLab"></div><div id="tTip"></div><div id="tHint"></div><div id="tWarn">עצור. סע קדימה ליישר</div>' +
    '<div id="wheelHit"></div><div id="leverHit"></div>' +
    '<button class="tbtn" id="tHome" aria-label="תפריט התרגילים">' + HOME + '</button><button class="tbtn" id="tRe" aria-label="התחל מחדש">' + REDO + '</button>' +
    '<div id="tmenu"><button class="tbtn" id="tBack" style="right:22px;top:22px" aria-label="חזרה">' + BACK + '</button><h2>רוורס וחניה עם העגלה</h2><p>אגודל שמאל מסובב את ההגה. אגודל ימין: למעלה קדימה, למטה רוורס.</p><div id="lvs"></div><div id="gsw"><button data-g="1">עם הדרכה</button><button data-g="0">בלי הדרכה</button></div></div>' +
    '<div id="tveil"></div></div>');
  var home = document.getElementById('home');
  home.insertAdjacentHTML('beforeend', '<button class="tbtn" id="homeBack" aria-label="חזרה">' + BACK + '</button>');

  var $ = function(id){ return document.getElementById(id); };
  var hub = $('hub'), tp = $('tp'), cv = $('tcv'), g = cv.getContext('2d'), tveil = $('tveil');
  function pt(e){ var r = stage.getBoundingClientRect(), s = r.width/1024; return { x:(e.clientX-r.left)/s, y:(e.clientY-r.top)/s }; }

  // ---- geometry (metres). Van: Fiat Scudo-class panel van; trailer: tandem-axle flatbed. Approximate, see notes.
  var WB = 3.275, HITCH = 1.05, LT = 3.3, DMAX = 35*Math.PI/180, WHEELMAX = 270;
  var VAN = { x0:-0.80, x1:4.16, hw:0.96 }, TR = { x0:-5.0, x1:-1.3, hw:0.95 };
  var PPM = 36, WM = 1024/PPM, HM = 1090/PPM, UP = -Math.PI/2;
  // critical hitch angle: tan(dmax) = WB*sin(g) / (LT + HITCH*cos(g))
  var GJ = (function(){ var lo = 0, hi = Math.PI/2; for (var i=0;i<40;i++){ var m = (lo+hi)/2; if (WB*Math.sin(m)/(LT+HITCH*Math.cos(m)) < Math.tan(DMAX)) lo = m; else hi = m; } return lo; })();
  var GFAIL = 82*Math.PI/180;

  function cones(x, y0, y1, step){ var a = []; for (var y=y0; y<=y1+0.01; y+=step) a.push({ t:'c', x:x, y:y }); return a; }
  function hc(y, x0, x1, step){ var a = []; for (var x=x0; x<=x1+0.01; x+=step) a.push({ t:'c', x:x, y:y }); return a; }
  var LEVELS = [
    { name:'רוורס ישר', tip:'תיקונים קטנים בהגה, ומיד חזרה למרכז.', start:[14,8.5,UP,UP], bay:[14,25.6,3.3,6.4,0],
      obs: cones(11.6,15,29,2.8).concat(cones(16.4,15,29,2.8)) },
    { name:'ישר, מסלול צר', tip:'העגלה בורחת לצד? סובבו את ההגה לצד שבו היא נראית, והיא תתיישר.', start:[14,8.0,UP,UP+0.06], bay:[14,25.8,3.0,6.2,0],
      obs: cones(11.9,15.5,29,2.25).concat(cones(16.1,15.5,29,2.25)) },
    { name:'הסטה לצד', tip:'כדי שהעגלה תפנה ימינה, מסובבים את ההגה שמאלה. ולהפך.', start:[11.5,8.0,UP,UP], bay:[17,25.6,3.7,6.4,0], ld:5.5,
      obs: cones(14.5,23.6,29,1.8).concat(cones(19.5,23.6,29,1.8)) },
    { name:'90° לשמאל', phT:0, tip:'כשהעגלה התחילה לפנות, מיישרים את ההגה ורודפים אחריה.', start:[19,8.5,UP,UP], bay:[4.2,22,6.8,3.4,0],
      obs: hc(19.9,1.2,7.2,2).concat(hc(24.1,1.2,7.2,2)) },
    { name:'90° לימין', phT:Math.PI, tip:'צד ימין הוא הצד העיוור של הנהג. לאט יותר.', start:[9,8.5,UP,UP], bay:[23.8,22,6.8,3.4,0],
      obs: hc(19.9,20.8,26.8,2).concat(hc(24.1,20.8,26.8,2)) },
    { name:'שער צר', tip:'קודם מיישרים רכב ועגלה מול השער, ורק אז נכנסים.', start:[11,8.0,UP,UP], bay:[14,26.4,3.7,6.2,0], ld:3.5,
      obs: [{ t:'r', x:5.75, y:21, w:11.5, h:0.5, a:0 }, { t:'r', x:22.45, y:21, w:11.9, h:0.5, a:0 }] },
    { name:'בין שני רכבים', tip:'לא יצא? נוסעים קדימה, מיישרים, ומנסים שוב. זה חלק מהתמרון.', start:[20.5,8.0,UP,UP], bay:[13,26,3.6,6.4,0],
      obs: [{ t:'v', x:9.3, y:26.4, w:2.0, h:5.0, a:0 }, { t:'v', x:16.7, y:26.4, w:2.0, h:5.0, a:0 }, { t:'v', x:19.8, y:26.4, w:2.0, h:5.0, a:0 }] },
    { name:'חצר לקוח', phT:0, ld:2.75, tip:'מתכננים את המסלול לפני שמתחילים לזוז.', start:[14,7.5,UP,UP], bay:[4.4,25,6.8,3.4,0],
      obs: [{ t:'r', x:5.2, y:14, w:10.4, h:0.5, a:0 }, { t:'r', x:22.9, y:14, w:10.2, h:0.5, a:0 }, { t:'v', x:22.5, y:24, w:2.0, h:5.0, a:0.25 }, { t:'r', x:4.4, y:28.2, w:7.6, h:0.5, a:0 }].concat(hc(22.6,1.2,7.6,2.1)) }
  ];

  var DONE = {}; try { DONE = JSON.parse(localStorage.getItem('karberTDone') || '{}') || {}; } catch(e){}
  var L = null, S = null, raf = 0, actx = null, GUIDE = true, HW = 0;
  try { GUIDE = localStorage.getItem('karberTGuide') !== '0'; } catch(e){}
  function wrap(a){ while (a > Math.PI) a -= 2*Math.PI; while (a < -Math.PI) a += 2*Math.PI; return a; }
  function clamp(v, m){ return Math.max(-m, Math.min(m, v)); }
  function setGuide(v){ GUIDE = v; try { localStorage.setItem('karberTGuide', v ? '1' : '0'); } catch(e){} Array.prototype.forEach.call(document.querySelectorAll('#gsw button'), function(b){ b.classList.toggle('on', (b.getAttribute('data-g') === '1') === GUIDE); }); }
  var HP = { ld:5, kg:1.5, kw:1200, gm:0.6, wm:270, hy:60, tol:30, st:90 }, G = { lvl:0, rec:false };
  function rawWheel(){ var b = L.bay, phT = L.phT === undefined ? UP : L.phT, e = Math.cos(phT)*(S.ay-b[1]) - Math.sin(phT)*(S.ax-b[0]); var gd = clamp(HP.kg*wrap(phT + Math.atan(e/(L.ld||HP.ld)) - S.ph), HP.gm); return clamp(-HP.kw*(gamma()-gd), HP.wm); }
  function hintWheel(){ var r = rawWheel(); if (Math.abs(r-G.lvl) > HP.hy) G.lvl = Math.round(r/HP.st)*HP.st; return G.lvl; }
  // guided mode: decide what the driver must do now, and whether the current input matches it
  function guide(){ var gm = Math.abs(gamma()), o = { pk:parked() };
    var now = S.t;
    if (!G.rec) { if (gm > GJ*0.85) { G.rec = true; G.why = 1; G.x0 = S.x; G.y0 = S.y; } else if (!o.pk && now - G.tp > 400) { G.tp = now; if (!predict()) { G.rec = true; G.why = 2; G.x0 = S.x; G.y0 = S.y; } } }
    else if (gm < 0.12) { var fd = Math.hypot(S.x-G.x0, S.y-G.y0), nx = S.x+5.6*Math.cos(S.th), ny = S.y+5.6*Math.sin(S.th), edge = nx < 0.3 || nx > WM-0.3 || ny < 0.3 || ny > HM-0.3;
      if (edge || fd > 9 || (fd > 1.5 && now - G.tp > 250 && (G.tp = now, predict()))) { G.rec = false; G.tp = now; } }
    if (o.pk) { o.ok = false; o.txt = 'בפנים. שחרר את הידית'; o.go = true; o.hw = S.wheel; return o; }
    if (G.rec) { o.hw = 0; o.dir = 1; } else { o.hw = hintWheel(); o.dir = -1; }
    var df = o.hw - S.wheel, wOk = Math.abs(df) <= HP.tol, side = o.hw === 0 ? 'יישר את ההגה למרכז' : ('סובב הגה ' + (df > 0 ? 'ימינה ↻' : 'שמאלה ↺') + ' עד סוף החץ');
    if (!wOk) { o.txt = (S.u !== 0 ? 'עצרנו. ' : '') + side; o.ok = false; }
    else if (o.dir < 0 && S.u > 0) { o.txt = 'לא קדימה. ידית למטה: רוורס ▼'; o.ok = false; }
    else if (o.dir > 0 && S.u < 0) { o.txt = (G.why === 1 ? 'זווית חדה מדי. ' : 'מכאן לא נכנסים. ') + 'קדימה ▲'; o.ok = false; }
    else if (S.u === 0) { o.txt = o.dir < 0 ? 'ההגה במקום. עכשיו רוורס ▼' : (G.why === 1 ? 'זווית חדה מדי. קדימה ▲ ליישר' : 'מכאן לא נכנסים. קדימה ▲ ליישר'); o.ok = false; o.go = true; }
    else { o.txt = o.dir < 0 ? 'מצוין, המשך ברוורס' : 'קדימה עד קו ישר'; o.ok = true; o.go = true; }
    return o; }

  function hintWheel(){ var b = L.bay, phT = L.phT === undefined ? UP : L.phT, e = Math.cos(phT)*(S.ay-b[1]) - Math.sin(phT)*(S.ax-b[0]); var gd = clamp(HP.kg*wrap(phT + Math.atan(e/(L.ld||HP.ld)) - S.ph), HP.gm); return clamp(-HP.kw*(gamma()-gd), HP.wm); }
  function beep(f, d, type, vol){ try { actx = actx || new (window.AudioContext||window.webkitAudioContext)(); var o = actx.createOscillator(), e = actx.createGain(); o.type = type||'sine'; o.frequency.value = f; e.gain.value = vol||0.1; e.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime+d); o.connect(e); e.connect(actx.destination); o.start(); o.stop(actx.currentTime+d); } catch(e){} }

  window.KBhub = function(){ showHub(); };
  function showHub(){ if (window.KBbriefHide) KBbriefHide(); stopLoop(); tp.style.display = 'none'; home.style.display = 'none'; var pkk = document.getElementById('pk'); if (pkk) pkk.style.display = 'none'; var fmm = document.getElementById('fm'); if (fmm) fmm.style.display = 'none'; var ahh = document.getElementById('ah'); if (ahh) ahh.style.display = 'none'; var taa = document.getElementById('ta'); if (taa) taa.style.display = 'none'; var hdd = document.getElementById('hd'); if (hdd) hdd.style.display = 'none'; hub.style.display = 'block'; }
  var TEP = 0;
  function showMenu(){ TEP++;
    if (window.KBbriefHide) KBbriefHide(); stopLoop(); tveil.classList.remove('on','scene'); tveil.innerHTML = '';
    var h = ''; LEVELS.forEach(function(l, i){ h += '<button class="lv' + (DONE[i] ? ' done' : '') + '" data-i="' + i + '" style="left:' + (i%2 ? 72 : 532) + 'px;top:' + (400 + Math.floor(i/2)*218) + 'px"><b>' + (i+1) + '</b><span>' + l.name + '</span></button>'; });
    $('lvs').innerHTML = h;
    Array.prototype.forEach.call(document.querySelectorAll('.lv'), function(b){ b.addEventListener('click', function(){ startLevel(+b.getAttribute('data-i')); }); });
    setGuide(GUIDE); hub.style.display = 'none'; tp.style.display = 'block'; $('tmenu').style.display = 'block';
  }
  function startLevel(i){ TEP++;
    L = LEVELS[i]; L.i = i; G.lvl = 0; G.rec = false; G.tp = 0; G.why = 0; var s = L.start, hx = s[0]-HITCH*Math.cos(s[2]), hy = s[1]-HITCH*Math.sin(s[2]);
    S = { x:s[0], y:s[1], th:s[2], ax:hx-LT*Math.cos(s[3]), ay:hy-LT*Math.sin(s[3]), ph:s[3], v:0, u:0, wheel:0, still:0, over:false, moved:false, ue:undefined, t:1000, last:performance.now(), wd:null };
    $('tmenu').style.display = 'none'; tveil.classList.remove('on','scene'); tveil.innerHTML = '';
    $('tLab').textContent = (i+1) + '/8  ' + L.name; $('tTip').textContent = L.tip; $('tTip').style.opacity = 1; $('tWarn').style.opacity = 0; $('tHint').style.display = GUIDE ? 'block' : 'none';
    stopLoop(); raf = requestAnimationFrame(loop);
    var TI = ['n_mirror','sc_road','rig','n_aerial','hero','n_gate','n_spotter','n_yard'];
    if (window.KBbrief && KBbrief({ key:'t'+i, img:'assets/'+TI[i]+'.jpg', n:(i+1)+' / 8', title:L.name, sub:L.tip })) $('tTip').style.opacity = 0;
  }
  function stopLoop(){ if (raf) cancelAnimationFrame(raf); raf = 0; }

  function corners(ox, oy, a, b){ var c = Math.cos(a), s = Math.sin(a); return [[b.x0,-b.hw],[b.x1,-b.hw],[b.x1,b.hw],[b.x0,b.hw]].map(function(p){ return { x:ox+p[0]*c-p[1]*s, y:oy+p[0]*s+p[1]*c }; }); }
  function outline(cs){ var o = []; for (var i=0;i<4;i++){ var p = cs[i], q = cs[(i+1)%4]; for (var k=0;k<6;k++) o.push({ x:p.x+(q.x-p.x)*k/6, y:p.y+(q.y-p.y)*k/6 }); } return o; }
  function inRect(p, r, pad){ var c = Math.cos(-r.a), s = Math.sin(-r.a), dx = p.x-r.x, dy = p.y-r.y, lx = dx*c-dy*s, ly = dx*s+dy*c; return Math.abs(lx) <= r.w/2+(pad||0) && Math.abs(ly) <= r.h/2+(pad||0); }
  function local(p, ox, oy, a){ var c = Math.cos(-a), s = Math.sin(-a), dx = p.x-ox, dy = p.y-oy; return { x:dx*c-dy*s, y:dx*s+dy*c }; }
  function hitch(){ return { x:S.x-HITCH*Math.cos(S.th), y:S.y-HITCH*Math.sin(S.th) }; }
  function gamma(){ var d = S.ph-S.th; while (d > Math.PI) d -= 2*Math.PI; while (d < -Math.PI) d += 2*Math.PI; return d; }
  function collide(){
    var h = hitch(), bodies = [{ ox:S.x, oy:S.y, a:S.th, b:VAN }, { ox:h.x, oy:h.y, a:S.ph, b:TR }];
    for (var bi=0; bi<2; bi++){ var B = bodies[bi], cs = corners(B.ox, B.oy, B.a, B.b), pts = outline(cs);
      for (var i=0;i<4;i++) if (cs[i].x < 0 || cs[i].x > WM || cs[i].y < 0 || cs[i].y > HM) return 'out';
      for (var k=0; k<L.obs.length; k++){ var o = L.obs[k];
        if (o.t === 'c') { var q = local(o, B.ox, B.oy, B.a); if (q.x > B.b.x0-0.22 && q.x < B.b.x1+0.22 && Math.abs(q.y) < B.b.hw+0.22) return 'hit'; }
        else { for (var j=0;j<pts.length;j++) if (inRect(pts[j], o)) return 'hit';
          var oc = corners(o.x, o.y, o.a, { x0:-o.w/2, x1:o.w/2, hw:o.h/2 });
          for (var m=0;m<4;m++){ var lq = local(oc[m], B.ox, B.oy, B.a); if (lq.x > B.b.x0 && lq.x < B.b.x1 && Math.abs(lq.y) < B.b.hw) return 'hit'; } }
      } }
    return null;
  }
  function parked(){ var h = hitch(), cs = corners(h.x, h.y, S.ph, TR), b = { x:L.bay[0], y:L.bay[1], w:L.bay[2], h:L.bay[3], a:L.bay[4] }; for (var i=0;i<4;i++) if (!inRect(cs[i], b, 0.05)) return false; return true; }

  function kin(ds, delta){ S.th += ds/WB*Math.tan(delta); S.x += ds*Math.cos(S.th); S.y += ds*Math.sin(S.th);
    var h = hitch(), dx = h.x-S.ax, dy = h.y-S.ay, d = Math.hypot(dx,dy) || 1; S.ax = h.x-LT*dx/d; S.ay = h.y-LT*dy/d; S.ph = Math.atan2(dy, dx); }
  // would an ideal reverse from the current position reach the bay? (used by the guided mode to decide on "pull forward")
  function predict(){ var k, sv = {}, keys = ['x','y','th','ax','ay','ph'], lv = G.lvl, ok = false; for (k=0;k<6;k++) sv[keys[k]] = S[keys[k]];
    for (var n=0; n<1400; n++){ if (parked()) { ok = true; break; } var w = hintWheel(); kin(-0.07, w/WHEELMAX*DMAX); if (Math.abs(gamma()) > GJ*0.85) break; if (n%2 === 0 && collide()) break; }
    for (k=0;k<6;k++) S[keys[k]] = sv[keys[k]]; G.lvl = lv; return ok; }
  function step(dt){
    S.t += dt*1000;
    var uu = S.ue === undefined ? S.u : S.ue; var target = uu > 0 ? uu*2.2 : uu*1.3; if (S.ue === 0 && GUIDE) S.v *= 0.5; S.v += (target-S.v)*Math.min(1, dt*5);
    if (Math.abs(S.v) < 0.01 && uu === 0) S.v = 0;
    var delta = S.wheel/WHEELMAX*DMAX, n = 4, ds = S.v*dt/n;
    for (var i=0;i<n;i++) kin(ds, delta);
  }
  function loop(now){
    raf = requestAnimationFrame(loop); if (!S) return;
    var dt = Math.min(0.05, (now-S.last)/1000); S.last = now;
    if (!S.over) {
      if (GUIDE) { var gi = guide(); S.ue = gi.ok ? S.u : 0; HW = gi.hw; var th = $('tHint'); if (th.textContent !== gi.txt) th.textContent = gi.txt; th.classList.toggle('go', !!gi.go); } else S.ue = undefined;
      if (window.KBbriefOn && KBbriefOn()) { S.u = 0; draw(); return; }
      step(dt);
      if (Math.abs(S.v) > 0.05 && !S.moved) { S.moved = true; $('tTip').style.opacity = 0; }
      var gm = Math.abs(gamma()), c = collide();
      var jk = gm > GJ && S.v < -0.02; $('tWarn').style.opacity = jk ? 1 : 0;
      if (GUIDE) $('tHint').style.visibility = jk ? 'hidden' : 'visible';
      if (gm > GFAIL) fail('העגלה התקפלה על הרכב (מספריים).|כשהמד מגיע לאדום: עוצרים, נוסעים קדימה עד שהרכב והעגלה בקו אחד, ומתחילים שוב.');
      else if (c === 'hit') fail('פגעת במכשול.|לאט, ותיקונים קטנים בהגה. כשהזווית בורחת, עוצרים ונוסעים קדימה ליישר.');
      else if (c === 'out') fail('יצאת מגבולות השטח.|מתכננים את המסלול מראש, ומשאירים מקום לחזית הרכב שסוטה לצד.');
      else if (parked() && Math.abs(S.v) < 0.05) { S.still += dt; if (S.still > 0.7) win(); } else S.still = 0;
    }
    draw();
  }
  function card(html){ S.over = true; S.u = 0; S.v = 0; tveil.innerHTML = html; tveil.classList.add('on'); $('tWarn').style.opacity = 0; }
  function fail(msg){ tveil.classList.remove('scene');
    var p = msg.split('|'); beep(110,.22,'sawtooth',.16); try { if (navigator.vibrate) navigator.vibrate(120); } catch(e){}
    var i = L.i, ep = TEP;
    setTimeout(function(){ if (ep !== TEP) return; card('<div class="card"><div class="bar"></div><svg class="ico" viewBox="0 0 150 150"><path d="M75 16 L138 128 L12 128 Z" fill="#ffca1e" stroke="#3a2e22" stroke-width="7" stroke-linejoin="round"/><path d="M75 56 L75 94" stroke="#3a2e22" stroke-width="11" stroke-linecap="round"/><circle cx="75" cy="111" r="6.5" fill="#3a2e22"/></svg><p>' + p[0] + '</p><div class="fix"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="#5f9a4a"/><path d="M18 31 L27 40 L43 21" fill="none" stroke="#fbf6ec" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg><span>' + p[1] + '</span></div><button class="retry"><span>נסה שוב</span></button></div>');
      tveil.querySelector('button').onclick = function(){ startLevel(i); }; }, 500);
    S.over = true; S.u = 0; S.v = 0;
  }
  function win(){
    var i = L.i, ep = TEP; DONE[i] = 1; try { localStorage.setItem('karberTDone', JSON.stringify(DONE)); } catch(e){}
    [660,880,1320].forEach(function(f, k){ setTimeout(function(){ beep(f,.22,'triangle',.12); }, k*130); });
    var SC = ['sc_sunrise','sc_road','sc_hall','sc_lift','sc_walk','sc_ice','hero','sc_sunset'];
    S.over = true; S.u = 0; S.v = 0; $('tWarn').style.opacity = 0; $('tHint').style.display = 'none';
    setTimeout(function(){ if (!L || L.i !== i || ep !== TEP) return; tveil.classList.add('scene');
      card('<img class="scimg" src="assets/' + SC[i] + '.jpg" alt=""><div class="scbar"><svg class="ok" viewBox="0 0 150 150"><circle cx="75" cy="75" r="62" fill="#5f9a4a" stroke="#fbf6ec" stroke-width="7"/><path d="M45 77 L67 100 L107 54" fill="none" stroke="#fbf6ec" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></svg><b>העגלה בחניה</b><button data-k="r">שוב</button>' + (i < 7 ? '<button class="n" data-k="n">הבא</button>' : '<button class="n" data-k="m">סיום</button>') + '</div>');
      tveil.querySelector('[data-k=r]').onclick = function(){ startLevel(i); };
      var nb = tveil.querySelector('[data-k=n]'); if (nb) nb.onclick = function(){ startLevel(i+1); };
      var mb = tveil.querySelector('[data-k=m]'); if (mb) mb.onclick = showMenu; }, 700);
  }

  // ---- drawing
  function rr(x, y, w, h, r){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); }
  function wheel(x, y, a){ g.save(); g.translate(x,y); g.rotate(a||0); g.fillStyle = '#2a2622'; rr(-0.34,-0.13,0.68,0.26,0.07); g.fill(); g.restore(); }
  function drawVan(ghost){
    g.save(); g.translate(S.x*PPM, S.y*PPM); g.rotate(S.th); g.scale(PPM, PPM); g.lineWidth = 0.07; g.strokeStyle = '#3a2e22';
    var d = S.wheel/WHEELMAX*DMAX; wheel(0,-0.9); wheel(0,0.9); wheel(WB,-0.9,d); wheel(WB,0.9,d);
    g.fillStyle = '#f7f5f0'; rr(VAN.x0,-VAN.hw,VAN.x1-VAN.x0,VAN.hw*2,0.28); g.fill(); g.stroke();
    g.fillStyle = '#3b4650'; rr(2.55,-0.8,0.85,1.6,0.16); g.fill(); g.stroke();
    g.fillStyle = '#e4e1d8'; rr(-0.6,-0.78,3.0,1.56,0.1); g.fill(); g.lineWidth = 0.04; g.stroke();
    g.fillStyle = '#3a2e22'; rr(2.5,-1.18,0.3,0.2,0.05); g.fill(); rr(2.5,0.98,0.3,0.2,0.05); g.fill();
    g.fillStyle = '#c9553b'; g.fillRect(-0.8,-0.9,0.1,0.3); g.fillRect(-0.8,0.6,0.1,0.3);
    g.lineWidth = 0.1; g.beginPath(); g.moveTo(-0.8,0); g.lineTo(-HITCH,0); g.stroke();
    g.restore();
  }
  function drawTrailer(){
    var h = hitch(); g.save(); g.translate(h.x*PPM, h.y*PPM); g.rotate(S.ph); g.scale(PPM, PPM); g.strokeStyle = '#3a2e22'; g.lineWidth = 0.07;
    wheel(-2.92,-1.02); wheel(-2.92,1.02); wheel(-3.68,-1.02); wheel(-3.68,1.02);
    g.fillStyle = '#8f918d'; g.beginPath(); g.moveTo(0,0); g.lineTo(-1.3,-0.55); g.lineTo(-1.3,0.55); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#b9bbb8'; rr(TR.x0,-TR.hw,TR.x1-TR.x0,TR.hw*2,0.08); g.fill(); g.stroke();
    g.fillStyle = '#ffca1e'; rr(-4.2,-0.62,2.3,1.24,0.1); g.fill(); g.stroke();
    g.fillStyle = '#3b3632'; rr(-4.2,-0.62,0.5,1.24,0.06); g.fill();
    g.fillStyle = '#c9553b'; g.fillRect(-5.0,-0.9,0.1,0.3); g.fillRect(-5.0,0.6,0.1,0.3);
    g.fillStyle = '#d9a93a'; g.beginPath(); g.arc(0,0,0.14,0,6.3); g.fill(); g.stroke();
    g.restore();
  }
  function draw(){
    g.clearRect(0,0,1024,1536); g.fillStyle = '#e9dfcc'; g.fillRect(0,0,1024,1090);
    g.strokeStyle = 'rgba(58,46,34,.07)'; g.lineWidth = 2; for (var gx=0; gx<1024; gx+=PPM*4){ g.beginPath(); g.moveTo(gx,0); g.lineTo(gx,1090); g.stroke(); } for (var gy=0; gy<1090; gy+=PPM*4){ g.beginPath(); g.moveTo(0,gy); g.lineTo(1024,gy); g.stroke(); }
    var b = L.bay, ok = parked();
    g.save(); g.translate(b[0]*PPM, b[1]*PPM); g.rotate(b[4]); g.fillStyle = ok ? 'rgba(95,154,74,.35)' : 'rgba(255,202,30,.3)'; g.fillRect(-b[2]*PPM/2,-b[3]*PPM/2,b[2]*PPM,b[3]*PPM);
    g.strokeStyle = ok ? '#5f9a4a' : '#d9a400'; g.lineWidth = 6; g.setLineDash([18,12]); g.strokeRect(-b[2]*PPM/2,-b[3]*PPM/2,b[2]*PPM,b[3]*PPM); g.setLineDash([]);
    g.fillStyle = ok ? '#5f9a4a' : '#d9a400'; g.font = '700 54px Heebo, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', 0, 0); g.restore();
    L.obs.forEach(function(o){
      if (o.t === 'c') { g.fillStyle = '#e8762c'; g.strokeStyle = '#3a2e22'; g.lineWidth = 3; g.beginPath(); g.arc(o.x*PPM,o.y*PPM,0.24*PPM,0,6.3); g.fill(); g.stroke(); g.fillStyle = '#fbf6ec'; g.beginPath(); g.arc(o.x*PPM,o.y*PPM,0.1*PPM,0,6.3); g.fill(); }
      else { g.save(); g.translate(o.x*PPM,o.y*PPM); g.rotate(o.a); g.strokeStyle = '#3a2e22'; g.lineWidth = 3;
        if (o.t === 'v') { g.fillStyle = '#9fb0bd'; rr(-o.w*PPM/2,-o.h*PPM/2,o.w*PPM,o.h*PPM,12); g.fill(); g.stroke(); g.fillStyle = '#3b4650'; rr(-o.w*PPM/2+7,-o.h*PPM/2+34,o.w*PPM-14,34,6); g.fill(); rr(-o.w*PPM/2+7,o.h*PPM/2-58,o.w*PPM-14,28,6); g.fill(); }
        else { g.fillStyle = '#6b655c'; g.fillRect(-o.w*PPM/2,-o.h*PPM/2,o.w*PPM,o.h*PPM); g.strokeRect(-o.w*PPM/2,-o.h*PPM/2,o.w*PPM,o.h*PPM); }
        g.restore(); }
    });
    if (GUIDE && !S.over && !G.rec) { var sv = { x:S.x, y:S.y, th:S.th, ax:S.ax, ay:S.ay, ph:S.ph, v:S.v, u:S.u }; g.fillStyle = 'rgba(58,46,34,.45)';
      S.v = -1; S.u = -1; for (var pi=0; pi<16; pi++){ var dl = S.wheel/WHEELMAX*DMAX; for (var pj=0; pj<5; pj++){ S.th += -0.1/WB*Math.tan(dl); S.x -= 0.1*Math.cos(S.th); S.y -= 0.1*Math.sin(S.th); var hh = hitch(), ddx = hh.x-S.ax, ddy = hh.y-S.ay, dd = Math.hypot(ddx,ddy)||1; S.ax = hh.x-LT*ddx/dd; S.ay = hh.y-LT*ddy/dd; S.ph = Math.atan2(ddy,ddx); }
        var hq = hitch(); g.beginPath(); g.arc((hq.x-5.0*Math.cos(S.ph))*PPM, (hq.y-5.0*Math.sin(S.ph))*PPM, 5, 0, 6.3); g.fill(); }
      for (var k in sv) S[k] = sv[k]; }
    drawTrailer(); drawVan();
    // hitch-angle gauge
    var gm = gamma(), cx = 215, cy = 118, R = 78; g.lineWidth = 16; g.lineCap = 'butt';
    function arc(a0, a1, col){ g.strokeStyle = col; g.beginPath(); g.arc(cx, cy, R, -Math.PI/2+a0, -Math.PI/2+a1); g.stroke(); }
    g.fillStyle = 'rgba(251,246,236,.92)'; g.beginPath(); g.arc(cx,cy,R+16,Math.PI,0); g.lineTo(cx+R+16,cy+18); g.lineTo(cx-R-16,cy+18); g.closePath(); g.fill();
    arc(-GFAIL,-GJ,'#c9553b'); arc(-GJ,-GJ*0.55,'#ffca1e'); arc(-GJ*0.55,GJ*0.55,'#5f9a4a'); arc(GJ*0.55,GJ,'#ffca1e'); arc(GJ,GFAIL,'#c9553b');
    g.save(); g.translate(cx,cy); g.rotate(Math.max(-GFAIL, Math.min(GFAIL, gm))); g.strokeStyle = '#3a2e22'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(0,6); g.lineTo(0,-R-6); g.stroke(); g.restore();
    g.fillStyle = '#3a2e22'; g.beginPath(); g.arc(cx,cy,10,0,6.3); g.fill();
    // controls
    g.fillStyle = '#3a2e22'; g.fillRect(0,1090,1024,446); g.fillStyle = '#2a2622'; g.fillRect(0,1090,1024,8);
    var wx = 255, wy = 1316; g.save(); g.translate(wx,wy); g.rotate(S.wheel*Math.PI/180);
    g.strokeStyle = '#fbf6ec'; g.lineWidth = 30; g.beginPath(); g.arc(0,0,160,0,6.3); g.stroke();
    g.lineWidth = 22; g.beginPath(); g.moveTo(-150,0); g.lineTo(150,0); g.moveTo(0,0); g.lineTo(0,150); g.stroke();
    g.fillStyle = '#ffca1e'; g.beginPath(); g.arc(0,-160,20,0,6.3); g.fill(); g.fillStyle = '#fbf6ec'; g.beginPath(); g.arc(0,0,40,0,6.3); g.fill(); g.restore();
    if (GUIDE && !S.over && Math.abs(HW-S.wheel) > HP.tol) { var a0 = (S.wheel-90)*Math.PI/180, a1 = (HW-90)*Math.PI/180, cw = HW > S.wheel, RR = 196;
      g.strokeStyle = '#7fc264'; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.arc(wx, wy, RR, a0, a1, !cw); g.stroke();
      var ex = wx+RR*Math.cos(a1), ey = wy+RR*Math.sin(a1), ta = a1 + (cw ? Math.PI/2 : -Math.PI/2);
      g.fillStyle = '#7fc264'; g.beginPath(); g.moveTo(ex+30*Math.cos(ta), ey+30*Math.sin(ta)); g.lineTo(ex+22*Math.cos(ta+2.3), ey+22*Math.sin(ta+2.3)); g.lineTo(ex+22*Math.cos(ta-2.3), ey+22*Math.sin(ta-2.3)); g.closePath(); g.fill(); g.lineCap = 'butt'; }
    if (GUIDE && !S.over) { var okw = Math.abs(HW-S.wheel) <= HP.tol; g.save(); g.translate(wx,wy); g.rotate(S.wheel*Math.PI/180); g.fillStyle = okw ? '#5f9a4a' : '#ffca1e'; g.strokeStyle = '#3a2e22'; g.lineWidth = 5; g.beginPath(); g.arc(0,-160,26,0,6.3); g.fill(); g.stroke(); g.restore(); }
    g.fillStyle = Math.abs(S.wheel) < 6 ? '#5f9a4a' : '#6b655c'; g.beginPath(); g.moveTo(wx-16,1108); g.lineTo(wx+16,1108); g.lineTo(wx,1130); g.closePath(); g.fill();
    var lx = 800, ly = 1316; g.fillStyle = '#2a2622'; rr(lx-52,ly-190,104,380,52); g.fill();
    g.fillStyle = 'rgba(251,246,236,.5)'; g.font = '700 46px Heebo, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('D', lx+118, ly-120); g.fillText('R', lx+118, ly+124); g.fillText('▼', lx-118, ly+124); g.fillText('▲', lx-118, ly-120);
    var ky = ly - S.u*140; g.fillStyle = S.u > 0.05 ? '#5f9a4a' : (S.u < -0.05 ? '#c9553b' : '#fbf6ec'); g.strokeStyle = '#fbf6ec'; g.lineWidth = 6; g.beginPath(); g.arc(lx,ky,62,0,6.3); g.fill(); g.stroke();
  }

  // ---- controls
  var wh = $('wheelHit'), lh = $('leverHit');
  function wAng(e){ var p = pt(e); return Math.atan2(p.y-1316, p.x-255)*180/Math.PI; }
  wh.addEventListener('pointerdown', function(e){ if (!S || S.over) return; $('tTip').style.opacity = 0; wh.setPointerCapture(e.pointerId); S.wd = wAng(e); });
  wh.addEventListener('pointermove', function(e){ if (!S || S.wd === null || S.over) return; var a = wAng(e), d = a-S.wd; if (d > 180) d -= 360; if (d < -180) d += 360; S.wd = a; S.wheel = Math.max(-WHEELMAX, Math.min(WHEELMAX, S.wheel+d)); });
  function wUp(){ if (S) S.wd = null; } wh.addEventListener('pointerup', wUp); wh.addEventListener('pointercancel', wUp);
  function lSet(e){ var p = pt(e); S.u = Math.max(-1, Math.min(1, (1316-p.y)/140)); if (Math.abs(S.u) < 0.12) S.u = 0; }
  lh.addEventListener('pointerdown', function(e){ if (!S || S.over) return; $('tTip').style.opacity = 0; lh.setPointerCapture(e.pointerId); S.ld = true; lSet(e); });
  lh.addEventListener('pointermove', function(e){ if (!S || !S.ld || S.over) return; lSet(e); });
  function lUp(){ if (S) { S.ld = false; S.u = 0; } } lh.addEventListener('pointerup', lUp); lh.addEventListener('pointercancel', lUp);

  Array.prototype.forEach.call(document.querySelectorAll('#gsw button'), function(b){ b.addEventListener('click', function(){ setGuide(b.getAttribute('data-g') === '1'); }); });
  $('hcT').addEventListener('click', showMenu);
  $('hcD').addEventListener('click', function(){ hub.style.display = 'none'; if (window.KB) window.KB.home(); else home.style.display = 'block'; });
  $('tBack').addEventListener('click', showHub); $('homeBack').addEventListener('click', showHub);
  $('tHome').addEventListener('click', showMenu); $('tRe').addEventListener('click', function(){ if (L) startLevel(L.i); });
  window.__T = { g:guide, HP:HP, L:LEVELS, auto:function(i, off){ startLevel(i); stopLoop(); var mg = 0, st = 0, o = 0, last = null, fr = 0; for (var n=0; n<9000; n++){ var gi = guide(); if (gi.pk) { S.ue = 0; } else { if (gi.hw !== last) { last = gi.hw; o = off === 'r' ? (Math.random()*2-1)*HP.tol*0.9 : (off||0); } S.wheel = clamp(gi.hw + o, WHEELMAX); S.u = gi.dir; gi = guide(); S.ue = gi.ok ? S.u : 0; if (!gi.ok) fr++; } step(0.03); mg = Math.max(mg, Math.abs(gamma())); var c = collide(); if (c) return { i:i+1, fail:c, n:n }; if (gi.pk && Math.abs(S.v) < 0.05) { st++; if (st > 20) return { i:i+1, ok:true, n:n, maxG:Math.round(mg*57.3) }; } } return { i:i+1, fail:'timeout', fr:fr, maxG:Math.round(mg*57.3) }; }, state:function(){ return S; }, gj:GJ, parked:function(){ return S && L ? parked() : false; } };
  var m = /^#t(\d)?$/.exec(location.hash);
  if (m) { home.style.display = 'none'; showMenu(); if (m[1]) startLevel(+m[1]-1); }
  else if (home.style.display === 'block') showHub();
})();
