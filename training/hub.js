(function(){
  var hub = document.getElementById('hub'); if (!hub) return;
  var css = document.createElement('style');
  css.textContent = [
    'html,body{background:#1f1f1f!important}',
    '#hub{background:#1f1f1f}',
    '#stage #hub .hero{left:0;top:132px;width:1024px;height:560px;object-fit:cover;object-position:50% 62%;-webkit-mask-image:none;mask-image:none;filter:saturate(.72) brightness(.82);animation:none;transform:none}',
    '#hub .badge{left:0;top:132px;width:1024px;height:562px;border:0;border-radius:0;box-shadow:none;background:linear-gradient(rgba(31,31,31,.15) 0%,rgba(31,31,31,0) 30%,rgba(31,31,31,.55) 68%,#1f1f1f 100%)}',
    '#stage #hub .hl{left:auto;right:44px;top:22px;width:auto;height:92px;background:none;border:0;border-radius:0;box-shadow:none;padding:0}',
    '#hub .hk{position:absolute;left:48px;top:50px;font-size:30px;font-weight:500;letter-spacing:.04em;color:#bdbdbd}',
    '#hub .hs{top:556px;left:48px;right:48px;text-align:right;font-size:68px;font-weight:800;color:#fff;letter-spacing:-.01em}',
    '#hub .hs i{width:96px;height:6px;border-radius:0;margin:20px 0 0 auto}',
    '#hubList{position:absolute;left:0;top:728px;width:1024px;height:808px;overflow:hidden}',
    '#hubIn{position:absolute;left:0;top:0;width:1024px;will-change:transform}',
    '#hub #hubIn .hc{top:12px!important;width:476px;height:316px;border:0;border-radius:6px;box-shadow:none;background-color:#2b2b2b;outline:1px solid rgba(255,255,255,.1);outline-offset:-1px}',
    '#hub #hubIn .hc:nth-child(n+3){top:348px!important}#hub #hubIn .hc:nth-child(n+5){top:684px!important}#hub #hubIn .hc:nth-child(n+7){top:1020px!important}#hub #hubIn .hc:nth-child(n+9){top:1356px!important}',
    '#hub #hubIn .hc:nth-child(odd){left:524px!important}#hub #hubIn .hc:nth-child(even){left:24px!important}',
    '#hub #hubIn .hc:active{transform:scale(.985);box-shadow:none}',
    '#hub #hubIn .hc span{padding:96px 26px 22px;border:0;text-align:right;font-size:40px;font-weight:700;color:#fff;background:linear-gradient(rgba(20,20,20,0),rgba(20,20,20,.82) 52%,rgba(20,20,20,.94))}',
    '#hub #hubIn .hc small{font-size:24px;font-weight:400;color:#c4c4c4;margin-top:4px}',
    '#hub #hubIn .hc em{right:auto;left:22px;top:auto;bottom:26px;width:52px;height:52px;border:0;background:#ffca1e;z-index:2}',
    '#hub #hubIn .hc em svg{width:28px;height:28px}',
    '#hub .hc.soon{filter:grayscale(.7);opacity:.75}#hub .hc.soon em{display:none}',
    '#hub #hcH{background-image:url(assets/m_hub.jpg);background-position:50% 30%}','#hub #hcR{background-image:url(assets/g_scrub.jpg);background-position:40% 30%}','#hub #hcA{background-image:url(assets/h_foam.jpg);background-position:60% 35%}',
    '#hubMore{position:absolute;left:0;right:0;bottom:-4px;height:156px;background:linear-gradient(rgba(31,31,31,0),#1f1f1f 78%);pointer-events:none;display:flex;align-items:flex-end;justify-content:center;padding-bottom:16px;transition:opacity .3s}',
    '#hubMore svg{width:60px;height:60px;animation:hmb 1.2s ease-in-out infinite}',
    '@keyframes hmb{0%,100%{transform:translateY(0)}50%{transform:translateY(10px)}}'
  ].join('\n');
  document.head.appendChild(css);
  var hl = hub.querySelector('.hl'); if (hl) hl.src = 'assets/logo-kb-light.png';
  hub.insertAdjacentHTML('beforeend', '<div class="hk">אימון טכנאים</div>');
  var list = document.createElement('div'); list.id = 'hubList'; var inn = document.createElement('div'); inn.id = 'hubIn'; list.appendChild(inn);
  ['hcD','hcP','hcT','hcM'].forEach(function(id){ var el = document.getElementById(id); if (el) inn.appendChild(el); });
  inn.insertAdjacentHTML('beforeend', '<button class="hc" id="hcA"><em><svg viewBox="0 0 40 40"><path d="M13 8 L32 20 L13 32 Z" fill="#3a2e22" stroke="#3a2e22" stroke-width="4" stroke-linejoin="round"/></svg></em><span>ניקוי יט״א<small>סוללת קירור · 8 שלבים</small></span></button>');
  inn.querySelector('#hcA').addEventListener('click', function(){ if (window.KBahu) window.KBahu(); });
  inn.insertAdjacentHTML('beforeend', '<button class="hc" id="hcR"><em><svg viewBox="0 0 40 40"><path d="M13 8 L32 20 L13 32 Z" fill="#3a2e22" stroke="#3a2e22" stroke-width="4" stroke-linejoin="round"/></svg></em><span>מחסן מזון<small>רצפה ומסועים · 7 שלבים</small></span></button>');
  inn.querySelector('#hcR').addEventListener('click', function(){ if (window.KBtara) window.KBtara(); });
  inn.insertAdjacentHTML('beforeend', '<button class="hc" id="hcH"><em><svg viewBox="0 0 40 40"><path d="M13 8 L32 20 L13 32 Z" fill="#3a2e22" stroke="#3a2e22" stroke-width="4" stroke-linejoin="round"/></svg></em><span>מכונת הלחץ והדוד<small>הונדה ודוד חימום · 6 שלבים</small></span></button>');
  inn.querySelector('#hcH').addEventListener('click', function(){ if (window.KBhonda) window.KBhonda(); });
  list.insertAdjacentHTML('beforeend', '<div id="hubMore"><svg viewBox="0 0 60 60"><path d="M16 23 L30 38 L44 23" fill="none" stroke="#ffca1e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>');
  hub.appendChild(list);
  var more = document.getElementById('hubMore'), y = 0, d = null, moved = false, stage = document.getElementById('stage');
  function maxY(){ var rows = Math.ceil(inn.querySelectorAll('.hc').length/2); return Math.max(0, rows*336 + 30 - 808); }
  function set(v){ y = Math.max(0, Math.min(maxY(), v)); inn.style.transform = 'translateY(' + (-y) + 'px)'; more.style.opacity = y < maxY()-8 ? 1 : 0; }
  function sc(){ return stage.getBoundingClientRect().width/1024; }
  list.addEventListener('pointerdown', function(e){ d = { y0:e.clientY, s:y }; moved = false; });
  window.addEventListener('pointermove', function(e){ if (!d) return; var dy = (e.clientY-d.y0)/sc(); if (Math.abs(dy) > 14) moved = true; if (moved) set(d.s-dy); });
  window.addEventListener('pointerup', function(){ d = null; }); window.addEventListener('pointercancel', function(){ d = null; });
  list.addEventListener('click', function(e){ if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  list.addEventListener('wheel', function(e){ set(y + e.deltaY); e.preventDefault(); }, { passive:false });
  set(0); window.KBhubList = { set:set, max:maxY };
  // Phone Back / iPhone edge swipe: inside a module it does nothing (the Home button leaves a stage); on the hub it behaves normally.
  try {
    var inMod = function(){ return hub.style.display !== 'block'; };
    var arm = function(){ if (inMod() && !(history.state && history.state.kb === 'mod')) history.pushState({ kb:'mod' }, ''); };
    history.replaceState({ kb:'hub' }, '');
    hub.addEventListener('click', function(){ setTimeout(arm, 0); }, false);
    setTimeout(arm, 400);
    window.addEventListener('popstate', function(){ if (inMod()) history.pushState({ kb:'mod' }, ''); });
  } catch (e) {}
  // Card buttons ("נסה שוב", "הבא"): work while another finger rests on the screen, and ignore a press that began before the card appeared.
  try {
    var downBtn = {}, lastBtn = null, lastAt = 0;
    var cardBtn = function(t){ var b = t && t.closest ? t.closest('button') : null; return b && b.closest('[id$="eil"]') ? b : null; };
    document.addEventListener('pointerdown', function(e){ downBtn[e.pointerId] = cardBtn(e.target); }, true);
    document.addEventListener('pointerup', function(e){ var b = cardBtn(document.elementFromPoint(e.clientX, e.clientY)), d = downBtn[e.pointerId]; delete downBtn[e.pointerId];
      if (b && b === d) { lastBtn = b; lastAt = Date.now(); b.click(); } }, true);
    document.addEventListener('pointercancel', function(e){ delete downBtn[e.pointerId]; }, true);
    document.addEventListener('click', function(e){ if (!e.isTrusted || e.detail === 0) return; var b = cardBtn(e.target); if (!b) return;
      if (Date.now() - lastAt < 800) { e.stopPropagation(); e.preventDefault(); return; }
      e.stopPropagation(); e.preventDefault(); }, true);
  } catch (e) {}
})();
