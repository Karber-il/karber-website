(function(){
  var stage = document.getElementById('stage'), css = document.createElement('style');
  css.textContent = [
    '#brief{position:absolute;inset:0;display:none;z-index:20;background:#f8efe0;overflow:hidden;cursor:pointer;direction:rtl;transition:transform .75s cubic-bezier(.5,0,.8,.4),opacity .75s ease-in}',
    '#brief.go{transform:scale(3);opacity:0;pointer-events:none}',
    '#stage #briefImg{left:0;top:0;width:1024px;height:1536px;object-fit:cover;animation:brz 7s ease-out both}',
    '@keyframes brz{from{transform:scale(1.3)}to{transform:scale(1)}}',
    '#briefTx{position:absolute;left:0;right:0;bottom:0;padding:210px 70px 300px;background:linear-gradient(rgba(248,239,224,0),rgba(248,239,224,.93) 38%,#f8efe0 70%);text-align:center;animation:brup .7s .5s ease-out both}',
    '@keyframes brup{from{opacity:0;transform:translateY(50px)}}',
    '#briefN{display:inline-block;font:700 28px/44px Heebo,sans-serif;color:#6b655c;letter-spacing:3px;direction:ltr}',
    '#briefT{font:700 66px/1.15 Heebo,sans-serif;color:#3a2e22;margin-top:2px}',
    '#briefT:after{content:"";display:block;width:110px;height:9px;border-radius:5px;background:#ffca1e;margin:18px auto 20px}',
    '#briefS{font:500 37px/1.35 Heebo,sans-serif;color:#4d4d4d}',
    '#briefGo{position:absolute;left:437px;top:1330px;width:150px;height:150px;border-radius:50%;background:#ffca1e;border:5px solid #3a2e22;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 0 rgba(58,46,34,.2);animation:nudge 1.1s ease-in-out infinite}',
    '#briefGo svg{width:70px;height:70px}'
  ].join('\n');
  document.head.appendChild(css);
  stage.insertAdjacentHTML('beforeend', '<div id="brief"><img id="briefImg" alt=""><div id="briefTx"><div id="briefN"></div><div id="briefT"></div><div id="briefS"></div></div><div id="briefGo"><svg viewBox="0 0 70 70"><path d="M24 14 L54 35 L24 56 Z" fill="#3a2e22" stroke="#3a2e22" stroke-width="6" stroke-linejoin="round"/></svg></div></div>');
  var el = document.getElementById('brief'), img = document.getElementById('briefImg'), cb = null, last = null, tm = 0;
  window.KBbrief = function(o, fn){
    if (o.key === last) { if (fn) fn(); return false; }
    last = o.key; clearTimeout(tm); cb = fn || null;
    img.style.animation = 'none'; img.src = o.img; void img.offsetWidth; img.style.animation = '';
    document.getElementById('briefN').textContent = o.n || ''; document.getElementById('briefT').textContent = o.title; document.getElementById('briefS').textContent = o.sub || '';
    el.style.transformOrigin = (o.ox || 512) + 'px ' + (o.oy || 620) + 'px'; el.classList.remove('go'); el.style.display = 'block'; return true;
  };
  window.KBbriefHide = function(){ last = null; cb = null; clearTimeout(tm); el.style.display = 'none'; el.classList.remove('go'); };
  window.KBbriefOn = function(){ return el.style.display === 'block' && !el.classList.contains('go'); };
  el.addEventListener('click', function(){ if (el.classList.contains('go')) return; var f = cb; cb = null; if (f) f(); void el.offsetWidth; el.classList.add('go'); tm = setTimeout(function(){ el.style.display = 'none'; el.classList.remove('go'); }, 750); });
})();
