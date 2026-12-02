(function(){
  var hub = document.getElementById('hub'); if (!hub) return;
  var css = document.createElement('style');
  css.textContent = [
    '#hubList{position:absolute;left:0;top:820px;width:1024px;height:716px;overflow:hidden}',
    '#hubIn{position:absolute;left:0;top:0;width:1024px;will-change:transform}',
    '#hub #hubIn .hc{top:16px!important}',
    '#hub #hubIn .hc:nth-child(n+3){top:340px!important}#hub #hubIn .hc:nth-child(n+5){top:664px!important}#hub #hubIn .hc:nth-child(n+7){top:988px!important}',
    '#hub #hubIn .hc:nth-child(odd){left:520px!important}#hub #hubIn .hc:nth-child(even){left:24px!important}',
    '#hub .hc.soon{filter:grayscale(.7);opacity:.75}#hub .hc.soon em{display:none}',
    '#hub #hcR{background-image:url(assets/g_scrub.jpg);background-position:40% 30%}','#hub #hcH{background-image:url(assets/m_work.jpg);background-position:50% 30%}','#hub #hcA{background-image:url(assets/h_foam.jpg);background-position:60% 35%}',
    '#hubMore{position:absolute;left:0;right:0;bottom:0;height:150px;background:linear-gradient(rgba(248,239,224,0),#f8efe0 75%);pointer-events:none;display:flex;align-items:flex-end;justify-content:center;padding-bottom:14px;transition:opacity .3s}',
    '#hubMore svg{width:70px;height:70px;animation:hmb 1.2s ease-in-out infinite}',
    '@keyframes hmb{0%,100%{transform:translateY(0)}50%{transform:translateY(12px)}}'
  ].join('\n');
  document.head.appendChild(css);
  var list = document.createElement('div'); list.id = 'hubList'; var inn = document.createElement('div'); inn.id = 'hubIn'; list.appendChild(inn);
  ['hcD','hcP','hcT','hcM'].forEach(function(id){ var el = document.getElementById(id); if (el) inn.appendChild(el); });
  inn.insertAdjacentHTML('beforeend', '<button class="hc" id="hcA"><em><svg viewBox="0 0 40 40"><path d="M13 8 L32 20 L13 32 Z" fill="#3a2e22" stroke="#3a2e22" stroke-width="4" stroke-linejoin="round"/></svg></em><span>ניקוי יט״א<small>סוללת קירור · 8 שלבים</small></span></button>');
  inn.querySelector('#hcA').addEventListener('click', function(){ if (window.KBahu) window.KBahu(); });
  inn.insertAdjacentHTML('beforeend', '<button class="hc" id="hcR"><em><svg viewBox="0 0 40 40"><path d="M13 8 L32 20 L13 32 Z" fill="#3a2e22" stroke="#3a2e22" stroke-width="4" stroke-linejoin="round"/></svg></em><span>מחסן מזון<small>רצפה ומסועים · 7 שלבים</small></span></button>');
  inn.querySelector('#hcR').addEventListener('click', function(){ if (window.KBtara) window.KBtara(); });
  inn.insertAdjacentHTML('beforeend', '<button class="hc" id="hcH"><em><svg viewBox="0 0 40 40"><path d="M13 8 L32 20 L13 32 Z" fill="#3a2e22" stroke="#3a2e22" stroke-width="4" stroke-linejoin="round"/></svg></em><span>מכונת הלחץ והדוד<small>הונדה ודוד חימום · 6 שלבים</small></span></button>');
  inn.querySelector('#hcH').addEventListener('click', function(){ if (window.KBhonda) window.KBhonda(); });
  list.insertAdjacentHTML('beforeend', '<div id="hubMore"><svg viewBox="0 0 70 70"><circle cx="35" cy="35" r="31" fill="#ffca1e" stroke="#3a2e22" stroke-width="5"/><path d="M22 29 L35 43 L48 29" fill="none" stroke="#3a2e22" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg></div>');
  hub.appendChild(list);
  var more = document.getElementById('hubMore'), y = 0, d = null, moved = false, stage = document.getElementById('stage');
  function maxY(){ var rows = Math.ceil(inn.querySelectorAll('.hc').length/2); return Math.max(0, rows*324 + 40 - 716); }
  function set(v){ y = Math.max(0, Math.min(maxY(), v)); inn.style.transform = 'translateY(' + (-y) + 'px)'; more.style.opacity = y < maxY()-8 ? 1 : 0; }
  function sc(){ return stage.getBoundingClientRect().width/1024; }
  list.addEventListener('pointerdown', function(e){ d = { y0:e.clientY, s:y }; moved = false; });
  window.addEventListener('pointermove', function(e){ if (!d) return; var dy = (e.clientY-d.y0)/sc(); if (Math.abs(dy) > 14) moved = true; if (moved) set(d.s-dy); });
  window.addEventListener('pointerup', function(){ d = null; }); window.addEventListener('pointercancel', function(){ d = null; });
  list.addEventListener('click', function(e){ if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  list.addEventListener('wheel', function(e){ set(y + e.deltaY); e.preventDefault(); }, { passive:false });
  set(0); window.KBhubList = { set:set, max:maxY };
})();
