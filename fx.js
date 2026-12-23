/* Karber — layered visuals and scroll effects. Pairs with fx.css.
   Sets two numbers and one class, nothing else:
     --fx-p  on each .fx-hero    0 at rest → 1 when the hero has scrolled away
     --fx-t  on each visible .fx-reveal / .fx-cutout    -1 (entering from below) → 1 (leaving at the top)
     .fx-in  on a .fx-reveal once it has scrolled into view
     --fx-mx / --fx-my  on each .fx-hero    mouse position, -1..1
     .on     on the open hot spot (.hs) inside a .fx-anno */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var heroes = Array.prototype.slice.call(document.querySelectorAll('.fx-hero'));
  var frames = Array.prototype.slice.call(document.querySelectorAll('.fx-reveal, .fx-cutout'));
  var visible = [];
  var queued = false;

  root.classList.add('fx-ready');

  function motionOff() {
    return reduced.matches || document.body.classList.contains('pause-animations');
  }

  function clamp(n, lo, hi) { return n < lo ? lo : n > hi ? hi : n; }

  /* A frame opens when it scrolls into view. Its lines wait for the photo (.fx-loaded).
     The frame must not wait for the photo: a lazy photo inside a closed frame never loads. */
  frames.forEach(function (el) {
    var img = el.querySelector('img');
    function done() { el.classList.add('fx-loaded'); }
    if (!img || (img.complete && img.naturalWidth)) done();
    else { img.addEventListener('load', done); img.addEventListener('error', done); }
  });

  function update() {
    queued = false;
    if (motionOff()) return;                      // fx.css holds everything still and open in this state
    var vh = window.innerHeight;
    var y = window.pageYOffset;
    var i, el, r, top, start;

    for (i = 0; i < heroes.length; i++) {
      el = heroes[i];
      r = el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) continue;
      top = r.top + y;                            // position in the document
      start = Math.max(0, top - vh);              // scroll offset at which it starts to show
      el.style.setProperty('--fx-p', clamp((y - start) / (r.height + Math.min(top, vh)), 0, 1).toFixed(4));
    }

    for (i = 0; i < visible.length; i++) {
      el = visible[i];
      r = el.getBoundingClientRect();
      if (r.top < vh * 0.88) el.classList.add('fx-in');
      el.style.setProperty('--fx-t',
        clamp((vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2), -1, 1).toFixed(3));
    }
  }

  function queue() {
    if (!queued) { queued = true; window.requestAnimationFrame(update); }
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var el = entry.target;
        var at = visible.indexOf(el);
        if (entry.isIntersecting && at === -1) visible.push(el);
        if (!entry.isIntersecting && at !== -1) visible.splice(at, 1);
      });
      queue();
    });
    frames.forEach(function (el) { io.observe(el); });
  } else {
    frames.forEach(function (el) { el.classList.add('fx-in'); });
  }

  /* Lines over the top photo start drawing once the photo has arrived. */
  Array.prototype.forEach.call(document.querySelectorAll('.fx-hero .fx-lines'), function (svg) {
    var img = svg.parentNode.querySelector('img');
    function go() { window.setTimeout(function () { svg.classList.add('on'); }, 250); }
    if (!img || (img.complete && img.naturalWidth)) go();
    else { img.addEventListener('load', go); img.addEventListener('error', go); }
  });

  /* Hot spots: one open at a time. Hover, keyboard focus, Enter/Space or tap. */
  Array.prototype.forEach.call(document.querySelectorAll('.fx-anno'), function (svg) {
    var spots = Array.prototype.slice.call(svg.querySelectorAll('.hs'));
    /* A label that would sit under the title, the text or a button steps aside (class .off). */
    var hero = svg.closest('.fx-hero');
    function textBox(el) {                         // the ink of the text, not the full-width block
      if (el.tagName === 'A' || !document.createRange) return el.getBoundingClientRect();
      var range = document.createRange();
      range.selectNodeContents(el);
      return range.getBoundingClientRect();
    }
    function fit() {
      if (!hero) return;
      var blocks = hero.querySelectorAll('.fx-hero-content h1 span, .fx-hero-content p, .fx-hero-content a');
      spots.forEach(function (g) {
        g.classList.remove('off');
        var r = g.getBoundingClientRect(), hit = false, i, b;
        if (!r.width) return;
        for (i = 0; i < blocks.length && !hit; i++) {
          b = textBox(blocks[i]);
          hit = r.left < b.right + 12 && r.right > b.left - 12 && r.top < b.bottom + 12 && r.bottom > b.top - 12;
        }
        if (hit) g.classList.add('off');
      });
    }
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('load', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

    function open(g) { spots.forEach(function (s) { if (!s.hasAttribute('data-open')) s.classList.toggle('on', s === g); }); }
    spots.forEach(function (g, n) {
      if (g.hasAttribute('data-open')) {            // fixed label: draws itself once, then stays
        window.setTimeout(function () { g.classList.add('on'); }, 500 + n * 450);
        return;
      }
      g.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') open(g); });
      g.addEventListener('focus', function () { open(g); });
      g.addEventListener('click', function () { open(g); });
      g.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(g); }
      });
    });
  });

  /* Mouse depth: --fx-mx / --fx-my on the hero, eased. Mouse only, off when motion is off. */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    heroes.forEach(function (el) {
      var tx = 0, ty = 0, cx = 0, cy = 0, running = false;
      function step() {
        cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
        el.style.setProperty('--fx-mx', cx.toFixed(3));
        el.style.setProperty('--fx-my', cy.toFixed(3));
        if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) window.requestAnimationFrame(step);
        else running = false;
      }
      function go() { if (!running) { running = true; window.requestAnimationFrame(step); } }
      el.addEventListener('pointermove', function (e) {
        if (motionOff()) { tx = 0; ty = 0; go(); return; }
        var r = el.getBoundingClientRect();
        tx = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1);
        ty = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1);
        go();
      });
      el.addEventListener('pointerleave', function () { tx = 0; ty = 0; go(); });
    });
  }

  // Column rules: mark every card that is not first in its row (.fx-col) and tell the
  // CSS where the middle of the gap is. Re-measured on resize, because the grids reflow.
  function markCols() {
    var seen = [];
    document.querySelectorAll('.fade-up.border-t').forEach(function (el) {
      var p = el.parentElement; if (!p || seen.indexOf(p) !== -1) return; seen.push(p);
      var cs = window.getComputedStyle(p); if (cs.display !== 'grid') return;
      var gap = parseFloat(cs.columnGap) || 0;
      var kids = [].filter.call(p.children, function (k) { return k.classList.contains('fade-up') && k.classList.contains('border-t'); });
      var rtl = cs.direction === 'rtl', rowTop = null, i = 0;
      kids.forEach(function (k) {
        var r = k.getBoundingClientRect();
        if (rowTop === null || Math.abs(r.top - rowTop) > 4) { rowTop = r.top; i = 0; } else { i++; }
        k.classList.toggle('fx-col', i > 0 && gap > 0);
        k.style.setProperty('--fx-i', i);
        k.style.setProperty('--fx-half', (gap / 2) + 'px');
      });
    });
  }
  markCols();
  window.addEventListener('resize', markCols);
  window.addEventListener('load', markCols);

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  queue();
})();
