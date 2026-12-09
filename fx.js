/* Karber — layered visuals and scroll effects. Pairs with fx.css.
   Sets two numbers and one class, nothing else:
     --fx-p  on each .fx-hero    0 at rest → 1 when the hero has scrolled away
     --fx-t  on each visible .fx-reveal / .fx-cutout    -1 (entering from below) → 1 (leaving at the top)
     .fx-in  on a .fx-reveal once it has scrolled into view */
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

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  queue();
})();
