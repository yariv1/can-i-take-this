// DESIGN SYSTEM 8.11 - wide tables: sticky header + scroll arrows (one shared script, every page type).
// Attaches by itself to every <table> that has a <thead> and sits inside a horizontally scrolling wrapper
// (overflow-x auto/scroll) or is tall enough to scroll past. No markup changes needed on pages.
// - Sticky header: a copy of the header stays at the top of the screen while the table is on screen and moves sideways with the table.
// - Arrows: same chevron + fade as the tab row (.tabs-arrow), on the header. Desktop: on hover. Touch: always visible. Only when the table really overflows.
// - The header copy and the arrows never catch touches/clicks (except the arrows themselves), so swiping works anywhere on the table.
(function () {
  var css = '.tn-fh{position:fixed;top:0;z-index:60;overflow:hidden;display:none;pointer-events:none;border:1px solid var(--line);border-top:0;border-radius:0 0 12px 12px;box-shadow:0 6px 16px rgba(0,0,0,.3)}'
    + '.tn-fh table{table-layout:fixed;width:auto;margin:0}.tn-fh th,.tn-fh td{box-sizing:border-box;border-bottom:0}'
    + '.tn-al{position:fixed;z-index:70;display:none;pointer-events:none}.tn-al.show{display:block}'
    + '.tn-ar{position:absolute;top:0;bottom:0;width:44px;border:0;padding:0;cursor:pointer;display:none;align-items:center;color:var(--text);pointer-events:auto}'
    + '.tn-ar svg{width:18px;height:18px;flex:none}'
    + '.tn-ar.l{left:1px;justify-content:flex-start;padding-left:6px}.tn-ar.r{right:1px;justify-content:flex-end;padding-right:6px}'
    + '.tn-ar.on{display:flex;opacity:0}.tn-al.hov .tn-ar.on,.tn-ar.on:hover,.tn-ar.on:focus-visible{opacity:1}'
    + '@media (hover:none){.tn-ar.on{opacity:1}}.tn-ar:hover{color:var(--accent)}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function scroller(t) {
    for (var e = t.parentElement; e && e !== document.body; e = e.parentElement) {
      var o = getComputedStyle(e).overflowX;
      if (o === 'auto' || o === 'scroll') return e;
    }
    return null;
  }
  function solid(el) {
    for (var e = el; e; e = e.parentElement) {
      var c = getComputedStyle(e).backgroundColor;
      if (c && c !== 'transparent' && !/rgba\(\s*\d+,\s*\d+,\s*\d+,\s*0\s*\)/.test(c)) return c;
    }
    return getComputedStyle(document.body).backgroundColor;
  }
  function svg(d) {
    var q = String.fromCharCode(39);
    var a = function (n, v) { return ' ' + n + '=' + q + v + q; };
    return '<svg' + a('viewBox', '0 0 24 24') + a('fill', 'none') + a('stroke', 'currentColor') + a('stroke-width', '2.2') + a('stroke-linecap', 'round') + a('stroke-linejoin', 'round') + '><path' + a('d', d) + '/></svg>';
  }

  var TP = ['boxSizing', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'lineHeight', 'letterSpacing', 'textTransform', 'textAlign', 'verticalAlign', 'color', 'whiteSpace', 'wordBreak', 'borderLeft', 'borderRight', 'borderTop', 'backgroundColor'];
  function copyStyles(t, ct, th, cth) {
    // the copy lives outside the table's wrapper, so wrapper-scoped CSS does not reach it: copy what the real header cells look like
    var cs = getComputedStyle(t), i, j;
    ct.style.minWidth = '0'; ct.style.maxWidth = 'none'; ct.style.margin = '0';
    ct.style.borderCollapse = cs.borderCollapse; ct.style.borderSpacing = cs.borderSpacing;
    ct.style.fontFamily = cs.fontFamily; ct.style.fontSize = cs.fontSize; ct.style.lineHeight = cs.lineHeight;
    var a = th.querySelectorAll('th,td'), b = cth.querySelectorAll('th,td');
    for (i = 0; i < a.length && i < b.length; i++) {
      var c = getComputedStyle(a[i]);
      for (j = 0; j < TP.length; j++) b[i].style[TP[j]] = c[TP[j]];
      b[i].style.borderBottom = '0';
      b[i].style.boxSizing = 'border-box'; b[i].style.minWidth = '0'; b[i].style.maxWidth = 'none';
    }
  }
  function wd(el) { return el.getBoundingClientRect().width + 'px'; } // fractional width: a rounded-down width can wrap text the real header keeps on one line
  function attach(t) {
    if (t.getAttribute('data-tn')) return;
    t.setAttribute('data-tn', '1');
    var th = t.tHead, w = scroller(t), scrolls = !!w; if (!w) w = t;
    var fh = document.createElement('div'); fh.className = 'tn-fh'; fh.setAttribute('aria-hidden', 'true');
    var ct = document.createElement('table'); ct.className = t.className; ct.appendChild(th.cloneNode(true)); fh.appendChild(ct);
    var al = document.createElement('div'); al.className = 'tn-al';
    function mk(c, d, lab) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'tn-ar ' + c; b.setAttribute('aria-label', lab);
      b.innerHTML = svg(d); al.appendChild(b); return b;
    }
    var L = mk('l', 'M15 6l-6 6 6 6', 'Scroll table left'), R = mk('r', 'M9 6l6 6-6 6', 'Scroll table right');
    var host = (scrolls ? w : t).parentNode; host.insertBefore(fh, scrolls ? w : t); host.insertBefore(al, fh);
    L.onclick = function () { w.scrollBy({ left: -w.clientWidth * 0.7, behavior: 'smooth' }); };
    R.onclick = function () { w.scrollBy({ left: w.clientWidth * 0.7, behavior: 'smooth' }); };

    function paint() {
      copyStyles(t, ct, th, ct.tHead);
      var bg = solid(th.rows[0].cells[0]);
      fh.style.background = bg;
      L.style.background = 'linear-gradient(90deg,' + bg + ' 55%,transparent)';
      R.style.background = 'linear-gradient(270deg,' + bg + ' 55%,transparent)';
    }
    function size() {
      paint();
      ct.style.width = t.offsetWidth + 'px';
      sync(true);
      pos();
    }
    function sync(force) {
      var a = th.querySelectorAll('th,td'), b = ct.tHead.querySelectorAll('th,td'), i, dirty = !!force;
      for (i = 0; i < a.length && i < b.length && !dirty; i++) if (b[i].style.width !== wd(a[i])) dirty = true;
      if (!dirty) return;
      ct.style.width = wd(t);
      for (i = 0; i < a.length && i < b.length; i++) b[i].style.width = wd(a[i]);
    }
    function pos() {
      var hh = th.offsetHeight;
      if (!hh) { fh.style.display = 'none'; al.classList.remove('show'); return; }
      var r = w.getBoundingClientRect(), over = scrolls && w.scrollWidth > w.clientWidth + 4;
      var stuck = r.top < 0 && r.bottom > hh + 60;
      fh.style.display = stuck ? 'block' : 'none';
      if (stuck) {
        sync(false);
        fh.style.left = (r.left + 1) + 'px'; fh.style.width = (r.width - 2) + 'px';
        ct.style.transform = 'translateX(' + (-w.scrollLeft) + 'px)';
      }
      var vis = over && r.bottom > hh + 20 && r.top < innerHeight - hh;
      al.classList.toggle('show', vis);
      if (vis) {
        al.style.left = (r.left + 1) + 'px'; al.style.width = (r.width - 2) + 'px';
        al.style.top = (stuck ? 0 : r.top + 1) + 'px'; al.style.height = (hh - 3) + 'px';
      }
      L.classList.toggle('on', w.scrollLeft > 4);
      R.classList.toggle('on', w.scrollLeft + w.clientWidth < w.scrollWidth - 4);
    }
    if (scrolls) w.addEventListener('scroll', pos, { passive: true });
    window.addEventListener('scroll', pos, { passive: true });
    window.addEventListener('resize', size);
    w.addEventListener('mouseenter', function () { al.classList.add('hov'); });
    w.addEventListener('mouseleave', function () { al.classList.remove('hov'); });
    new MutationObserver(function () { setTimeout(paint, 60); setTimeout(paint, 500); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    if (window.ResizeObserver) { var ro = new ResizeObserver(size); ro.observe(t); var cells = th.querySelectorAll('th,td'); for (var k = 0; k < cells.length; k++) ro.observe(cells[k]); }
    size();
  }

  function run() {
    var ts = document.querySelectorAll('table');
    for (var i = 0; i < ts.length; i++) if (ts[i].tHead && ts[i].tHead.rows.length && !ts[i].closest('.tn-fh')) attach(ts[i]);
  }
  run();
  window.addEventListener('load', run);
})();
