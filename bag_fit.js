// Bag-fit checker ("Will my bag fit?"): button + panel on the airline baggage page. Design: dup_work/mockups/MOCKUP_bag_fit_checker_lufthansa_v2.html (user-approved 2026-12-28).
// Result is a normal .pass card built from the same tags as the Carry-on card. Units follow the site unit switch (units.js), currency follows currency.js.
const DATA = require('./bag_fit_data.js');
const CSS = '<style>' + ".bfit .bfit-h{font-family:'Space Grotesk',sans-serif;font-size:1.6rem;margin:0 0 4px}\n.bfit .sub{color:var(--muted);margin:0 0 20px}\n.bfit h3{font-family:'Space Grotesk',sans-serif;font-size:1.05rem;margin:22px 0 10px}\n.bfit .step{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--accent);color:#08111f;font-size:13px;font-weight:700;margin-right:8px}\n.bfit .chips{display:flex;flex-wrap:wrap;gap:8px}\n.bfit .opt{background:var(--surface);border:1px solid var(--line);color:var(--text);border-radius:12px;padding:10px 14px;font:500 14px Inter,sans-serif;cursor:pointer;text-align:left}\n.bfit .opt.on{background:var(--sel-bg);color:var(--sel-text);border-color:var(--sel-bg);font-weight:600}\n.bfit .opt:focus-visible,.bfit input:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.bfit .bags{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}\n.bfit .bag{display:flex;gap:10px;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:10px 12px;cursor:pointer;color:var(--text);text-align:left;font-family:Inter,sans-serif}\n.bfit .bag.on{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent) inset}\n.bfit .bag svg{width:30px;height:30px;flex:none;color:var(--accent)}\n.bfit{--bfsub:#BAC4DE}[data-theme=\"light\"] .bfit{--bfsub:#454D60}.bfit .bag b{display:block;font-size:15px;margin-bottom:5px}.bfit .bag span{font-size:13.6px;color:var(--bfsub)}.bfit .bag.ovr span{color:#6C7794;text-decoration:line-through}[data-theme=\"light\"] .bfit .bag.ovr span{color:#9AA1B2}.bfit .sub,.bfit .hint{color:var(--bfsub)}\n.bfit .exact{margin-top:12px;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:14px}\n.bfit .exact summary{cursor:pointer;font-weight:600;font-size:14px}\n.bfit .dims{display:flex;gap:8px;align-items:end;flex-wrap:wrap;margin-top:12px}\n.bfit .dims label{font-size:12px;color:var(--muted);display:block;margin-bottom:3px}\n.bfit .dims .inwrap{width:104px}.bfit .dims .tinput{padding:11px 36px 11px 12px;border-radius:10px;background:var(--bg)}.bfit .dims .tclear{width:28px;height:28px;right:4px}\n.bfit .hint{font-size:13px;color:var(--muted);margin:10px 0 0}\n.bfit th{color:var(--card-muted);font-weight:600}\n.bfit a{color:var(--accent)}\n@media(max-width:720px){.bfit .bags{display:flex;overflow-x:auto;scroll-snap-type:x proximity;gap:10px;margin-right:-18px;padding:0 18px 8px 0;scrollbar-width:none}.bfit .bags::-webkit-scrollbar{display:none}.bfit .bag{flex:0 0 40%;flex-direction:column;align-items:flex-start;scroll-snap-align:start;padding:14px 12px}.bfit .bag svg{width:38px;height:38px}}\n.bfit .inwrap{position:relative;display:flex}.bfit .tinput{flex:1;min-width:0;width:100%;box-sizing:border-box;background:var(--bg);border:1px solid var(--line);border-radius:10px;color:var(--text);font-family:Inter,sans-serif;font-size:16px;padding:11px 36px 11px 12px}.bfit .tinput:focus{outline:none;border-color:var(--accent)}\n.bfit .tclear{position:absolute;right:4px;top:50%;transform:translateY(-50%);width:28px;height:28px;border:0;border-radius:8px;background:none;color:var(--muted);cursor:pointer;display:none;align-items:center;justify-content:center;padding:0}.bfit .tclear:hover{color:var(--text)}.bfit .tclear:focus-visible{outline:2px solid var(--accent)}\n.bfit .inwrap:focus-within .tclear.on{display:flex}\n.bfit .callout{display:flex;gap:.85em;background:var(--surface);border:1px solid var(--line);border-left:3px solid var(--accent);border-radius:0 12px 12px 0;padding:1em 1.1em;margin:18px 0 28px;font-size:16px;line-height:1.55;color:var(--text)}.bfit .callout-icon{font-size:1.2rem;flex:none;line-height:1.4}.bfit .callout strong{font-weight:700}\n.bfit .dims label{font-size:15px;font-weight:600;color:var(--bfsub);margin-bottom:6px}\n.bfit .tclear.on{display:none}.bfit .inwrap:focus-within .tclear.on{display:flex}\n.bfit-cta{display:flex;align-items:center;gap:14px;width:100%;margin:6px 0 18px;padding:16px 18px;border-radius:16px;border:1px solid var(--line);background:var(--surface);color:var(--text);cursor:pointer;text-align:left;font-family:Inter,sans-serif}\n.bfit-cta svg.i{width:34px;height:34px;flex:none;color:var(--accent)}\n.bfit-cta b{display:block;font-family:'Space Grotesk',sans-serif;font-size:1.1rem}\n.bfit-cta span.t{display:block;font-size:14px;color:var(--bfsub,#BAC4DE);margin-top:3px}\n.bfit-cta .ch{margin-left:auto;width:20px;height:20px;flex:none;transition:transform .18s}\n.bfit-cta[aria-expanded=true]{background:var(--sel-bg);color:var(--sel-text);border-color:var(--sel-bg)}.bfit-cta[aria-expanded=true] span.t,.bfit-cta[aria-expanded=true] svg.i{color:var(--sel-text)}.bfit-cta[aria-expanded=true] .ch{transform:rotate(180deg)}\n.bfit-cta:focus-visible{outline:2px solid var(--accent);outline-offset:2px}\n.bfit-panel{margin:0 0 24px}.bfit-panel[hidden]{display:none}\n" + '</style>';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const HASFEES = sl => { try { return !!require('./airline_baggage_fees.js').PAGES[sl]; } catch (e) { return false; } };
const BAGS = [
  { k: 'bp', n: 'Small backpack', d: [40, 30, 15], i: '<path d="M8 6a4 4 0 0 1 8 0"/><rect x="5" y="6" width="14" height="15" rx="4"/><path d="M9 14h6"/>' },
  { k: 'tr', n: 'Cabin trolley', d: [55, 40, 20], i: '<rect x="6" y="6" width="12" height="13" rx="2"/><path d="M9 6V3h6v3M9 19v2M15 19v2M10 10v5M14 10v5"/>' },
  { k: 'tl', n: 'Large cabin bag', d: [56, 45, 25], i: '<rect x="6" y="6" width="12" height="13" rx="2"/><path d="M9 6V3h6v3M9 19v2M15 19v2M10 10v5M14 10v5"/>' },
  { k: 'du', n: 'Duffel / sports bag', d: [55, 30, 30], i: '<rect x="3" y="8" width="18" height="10" rx="4"/><path d="M8 8a4 4 0 0 1 8 0"/>' },
  { k: 'md', n: 'Medium suitcase', d: [68, 45, 27], i: '<rect x="5" y="5" width="14" height="15" rx="2"/><path d="M9 5V2h6v3M9 20v2M15 20v2M9 9v7M15 9v7"/>' },
  { k: 'lg', n: 'Large suitcase', d: [78, 50, 30], i: '<rect x="5" y="5" width="14" height="15" rx="2"/><path d="M9 5V2h6v3M9 20v2M15 20v2M9 9v7M15 9v7"/>' }
];
const X = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const svg = p => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>';

function client(cfg) {
  /* runs in the browser; cfg is the airline's data plus the fee page url */
  var L = cfg, $ = function (i) { return document.getElementById(i); };
  var fare = L.fares[0].k, bag = 'tr', exact = false, IDS = ['bfl', 'bfw', 'bfh', 'bfk'];
  function mode() { return (window.cittUnits && window.cittUnits.get()) === 'met' ? 'met' : 'imp'; }
  function toCm(v) { v = parseFloat(String(v).replace(',', '.')); return isNaN(v) ? 0 : (mode() === 'imp' ? v * 2.54 : v); }
  function toKg(v) { v = parseFloat(String(v).replace(',', '.')); return isNaN(v) ? 0 : (mode() === 'imp' ? v / 2.2046226 : v); }
  function tol() { return mode() === 'imp' ? 0.13 : 0.01; } /* inches are shown to 0.1: a bag typed at the displayed limit must pass */
  function fits(d, l) { var a = d.slice().sort(function (x, y) { return y - x; }), b = l.slice().sort(function (x, y) { return y - x; }); return a[0] <= b[0] + tol() && a[1] <= b[1] + tol() && a[2] <= b[2] + tol(); }
  function r1(x) { return Math.round(x * 10) / 10; }
  function filled() { return !!($('bfl').value && $('bfw').value && $('bfh').value); }
  function anyv() { return !!($('bfl').value || $('bfw').value || $('bfh').value); }
  function labels() {
    var u = mode() === 'imp' ? 'in' : 'cm', w = mode() === 'imp' ? 'lb' : 'kg';
    $('bfl-l').textContent = 'Length (' + u + ')'; $('bfw-l').textContent = 'Width (' + u + ')'; $('bfh-l').textContent = 'Depth (' + u + ')'; $('bfk-l').textContent = 'Weight (' + w + ', optional)';
  }
  function draw() {
    var F = L.fares.filter(function (x) { return x.k === fare; })[0];
    document.querySelectorAll('[data-bff]').forEach(function (b) { b.classList.toggle('on', b.dataset.bff === fare); });
    var ov = exact && filled();
    document.querySelectorAll('[data-bfb]').forEach(function (b) { var on = b.dataset.bfb === bag; b.classList.toggle('on', on); b.classList.toggle('ovr', on && ov); });
    var d, kg = 0, name, sized = false;
    if (exact) {
      if (!filled()) { $('bfout').innerHTML = ''; return; }
      d = [toCm($('bfl').value), toCm($('bfw').value), toCm($('bfh').value)]; kg = toKg($('bfk').value);
      if (!(d[0] > 0 && d[1] > 0 && d[2] > 0)) { $('bfout').innerHTML = ''; return; }
      d = d.map(r1); name = 'Your bag'; sized = true;
    } else { var B = L.bags.filter(function (x) { return x.k === bag; })[0]; d = B.d; name = B.n; }
    var raw = d[0] + d[1] + d[2], sum = Math.round(raw), T3 = 3 * tol();
    var cKg = F.carryKg || L.carryKg, hkg = F.holdKg === undefined ? L.holdKg : F.holdKg;
    var fp = L.pers ? fits(d, L.pers) : false;
    var fc = !!(L.carry || L.carrySum); if (L.carry) fc = fc && fits(d, L.carry); if (L.carrySum) fc = fc && raw <= L.carrySum + T3;
    var fh = L.holdDims ? fits(d, L.holdDims) : ((F.holdSum || L.holdSum) ? raw <= (F.holdSum || L.holdSum) + T3 : true);
    var over = !fh && !!L.holdOver && (L.holdOver === 'open' || raw <= L.holdOver + T3);
    var carryTxt = (L.carry ? L.carry.join(' x ') + ' cm' : '') + (L.carry && L.carrySum ? ' and ' : '') + (L.carrySum ? (L.carry ? '' : 'no more than ') + L.carrySum + ' cm in total' : '');
    var holdTxt = L.holdDims ? L.holdDims.join(' x ') + ' cm' : (F.holdSum || L.holdSum) + ' cm (width + height + depth)';
    var cls, title, msg, cost = '', hold = false, nc = false;
    var heavy = !!(kg && cKg && kg > cKg + 0.02), tooHeavy = false, tagOver = '';
    if (fp) { cls = 'go'; title = 'Yes, free: personal item'; msg = 'Fits the ' + L.pers.join(' x ') + ' cm limit. ' + (L.persWhere || 'Put it under the seat in front.'); }
    else if (fc && F.carry > 0) {
      cls = 'go'; title = 'Yes, free: carry-on'; msg = 'Fits the carry-on size limit (' + carryTxt + ')' + (cKg ? ', up to ' + cKg + ' kg.' : '. ' + (L.carryNote || '')); if (L.kgNote) msg += ' ' + L.kgNote;
      if (heavy) { cls = 'warn'; title = 'Too heavy for carry-on'; msg = 'The size is fine, but ' + r1(kg) + ' kg is over the ' + cKg + ' kg limit.'; hold = true; }
    } else if (fc) { cls = 'warn'; title = L.noCarryTitle || 'Costs extra: no carry-on on this fare'; if (L.noCarryTag) tagOver = L.noCarryTag; msg = F.noCarryMsg || L.noCarryMsg || 'This fare includes only the small personal item, so this bag goes in the hold.'; hold = true; nc = true; }
    else if (fh) { hold = true; cls = 'warn'; title = 'Costs extra: too big for the cabin'; msg = 'It must be checked in the hold.' + ((F.holdSum || L.holdSum) || L.holdDims ? ' It is within the ' + holdTxt + ' hold limit.' : ''); }
    else if (over) { cls = 'warn'; title = 'Costs extra: oversize bag'; msg = 'It is over the ' + holdTxt + ' standard checked-bag size.' + (L.holdOver === 'open' ? ' ' + L.airline + ' can often take it for an oversize charge if there is space.' : ' It is accepted up to ' + L.holdOver + ' cm, for an oversize fee.'); cost = (L.overCost || 'Oversize bags pay an extra fee.') + ' '; tagOver = 'Costs extra'; }
    else { cls = 'stop'; title = 'Too big, even for the hold'; msg = L.holdDims ? 'It is over the ' + L.holdDims.join(' x ') + ' cm maximum size.' : 'Width + height + depth is ' + sum + ' cm, over the ' + (typeof L.holdOver === 'number' ? L.holdOver : (F.holdSum || L.holdSum)) + ' cm maximum.'; }
    if ((hold || title === 'Costs extra: oversize bag') && kg && kg > L.maxKg + 0.02) { cls = 'stop'; title = 'Too heavy for the hold'; msg = r1(kg) + ' kg is over the ' + L.maxKg + ' kg maximum. ' + (L.heavyNote || L.airline + ' says anything heavier can go as air cargo.'); tooHeavy = true; hold = false; }
    if (hold) {
      var why = (heavy && fc && F.carry > 0) ? 'It is too heavy for carry-on (' + cKg + ' kg), so it goes in the hold.' : (nc ? 'It goes in the hold on this fare.' : 'Too big for the cabin, so it goes in the hold.');
      if (F.checked === 'free') {
        if (hkg && kg && kg > hkg + 0.02) { cls = 'warn'; title = 'Costs extra: overweight'; msg = r1(kg) + ' kg is over the free ' + hkg + ' kg per checked bag (up to ' + L.maxKg + ' kg is accepted).'; cost = 'Overweight bags pay an extra fee. '; }
        else { cls = 'go'; title = 'Yes, free: checked bag'; msg = why + ' It fits your free checked bag' + (hkg ? ' (up to ' + hkg + ' kg' + ((F.holdSum || L.holdSum) ? ', ' + (F.holdSum || L.holdSum) + ' cm in total' : '') + ').' : '.'); }
      } else if (F.checked === 'paid') {
        if (!nc) msg = why + ' A checked bag costs extra on this fare.';
        cost = (nc && L.noCarryCost) ? L.noCarryCost + ' ' : (F.add ? 'Add the bag online before you fly for ' + F.add + '.' : 'A checked bag costs extra on this fare.') + (L.gate ? ' At the gate or check-in it is ' + L.gate + '.' : '') + ' ';
      } else {
        tagOver = 'Check your fare'; title = 'It goes in the hold: check your fare'; msg = why + ' Whether the first checked bag is free depends on your fare' + (L.varyRoute ? ' and route' : '') + '.';
        cost = 'Whether a checked bag is free depends on your fare' + (L.varyRoute ? ' and route' : '') + '.' + (L.gate ? ' At the gate or check-in a bag costs ' + L.gate + '.' : '') + ' ';
      }
    }
    if (hold && !nc && F.checked !== 'free' && hkg && kg && kg > hkg + 0.02 && L.overKgCost) cost += L.overKgCost + ' ';
    if (hold && !nc && cost && L.tooBigCost && !(heavy && fc)) cost += L.tooBigCost + ' ';
    var tagCls = { go: 'go', warn: 'warn', stop: 'stop' }, tagTxt = { go: 'Free', warn: 'Costs extra', stop: 'Too big' };
    if (title === 'Too heavy for carry-on') tagTxt.warn = 'Too heavy'; if (tagOver) tagTxt.warn = tagOver; if (tooHeavy) tagTxt.stop = 'Too heavy';
    var ic = { go: '<path d="M20 6 9 17l-5-5"/>', warn: '<path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/>', stop: '<path d="M6 6l12 12M18 6L6 18"/>' }[cls];
    var dim = d.join(' x ') + ' cm' + (sized ? '' : ' (typical size)') + (kg ? ', ' + r1(kg) + ' kg' : '');
    var h = '<div class="pass ' + cls + ' print"><div class="strip"><div class="badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + ic + '</svg></div><div><div class="verdict">' + title + '</div><div class="vsub">Your bag on ' + L.airline + '</div></div></div><div class="perf"></div><div class="body"><div class="route"><span>\u2708 <b>' + L.airline + '</b></span><span>PER PASSENGER</span></div><p class="headline">' + msg + '</p>' +
      '<div class="fsc"><div class="fsc-h"><span class="fsc-b fsc-' + tagCls[cls] + '">' + tagTxt[cls] + '</span><span>' + name + '</span></div><ul class="detail"><li>' + dim + '.</li>' + (hold && ((F.holdSum || L.holdSum) || L.holdDims) ? '<li>Checked bag limit: ' + holdTxt + '.</li>' : '') + '</ul></div>' +
      '<div class="fsc"><div class="fsc-h"><span class="fsc-b fsc-' + (F.carry > 0 ? 'go' : 'warn') + '">' + F.tag + '</span><span>Your fare: ' + F.n + '</span></div><ul class="detail"><li>' + F.rule + '</li></ul></div>' +
      (cost ? '<div class="fsc"><div class="fsc-h"><span>What it costs</span></div><ul class="detail"><li>' + cost + (L.feeUrl ? '<a href="' + L.feeUrl + '">See all ' + L.airline + ' baggage fees</a>' : '') + '</li></ul></div>' : '') +
      '<div class="help"><div class="help-h">Helpful sources</div>' + L.sources.map(function (s) { return '<a class="hitem" href="' + s[0] + '" target="_blank" rel="noopener"><span class="hi-ic">\uD83C\uDF10</span><span class="hi-l">' + s[1] + '<small>' + (L.unofficial ? 'Unofficial' : 'Official') + ' guidance</small></span><span class="hi-go">\u2197</span></a>'; }).join('') + '</div>' +
      L.srcHtml + '</div></div>';
    $('bfout').innerHTML = h;
  }
  function build() {
    $('bffares').innerHTML = L.fares.map(function (f) { return '<button type="button" class="opt" data-bff="' + f.k + '">' + f.n + '</button>'; }).join('');
    $('bfbags').innerHTML = L.bags.map(function (b) { return '<button type="button" class="bag" data-bfb="' + b.k + '">' + b.i + '<div><b>' + b.n + '</b><span>' + b.d.join(' x ') + ' cm</span></div></button>'; }).join('');
  }
  var cta = $('bfit-cta'), panel = $('bfit-panel');
  cta.addEventListener('click', function () {
    var o = panel.hidden; panel.hidden = !o; cta.setAttribute('aria-expanded', o);
    document.querySelectorAll('main .slab,main .cc-picker,main .cc').forEach(function (e) { e.style.display = o ? 'none' : ''; });
    if (o) { draw(); try { window.gtag && gtag('event', 'bagfit_open', { airline: L.airline }); } catch (e) {} }
  });
  document.addEventListener('click', function (e) {
    var f = e.target.closest('[data-bff]'), b = e.target.closest('[data-bfb]'), x = e.target.closest('[data-bfx]');
    if (f) { fare = f.dataset.bff; draw(); }
    if (b) { bag = b.dataset.bfb; exact = false; IDS.forEach(function (i) { $(i).value = ''; $(i).parentNode.querySelector('.tclear').classList.remove('on'); }); $('bfex').open = false; draw(); }
    if (x) { var i = x.dataset.bfx; $(i).value = ''; x.classList.remove('on'); exact = anyv(); draw(); $(i).focus(); }
  });
  IDS.forEach(function (i) {
    $(i).addEventListener('input', function () {
      var v = $(i).value.replace(',', '.').replace(/[^0-9.]/g, ''); if ($(i).value !== v) $(i).value = v;
      $(i).parentNode.querySelector('.tclear').classList.toggle('on', !!v); if (v) $(i).dataset.cn = String(i === 'bfk' ? toKg(v) : toCm(v)); exact = anyv(); draw();
    });
  });
  $('bfex').addEventListener('toggle', function () { exact = $('bfex').open ? anyv() : false; draw(); });
  window.addEventListener('citt-units-change', function (ev) {
    var from = window.__bfMode || (ev.detail === 'met' ? 'imp' : 'met'), to = ev.detail;
    if (from !== to) {
      IDS.forEach(function (i) { var v = parseFloat($(i).value); if (!isNaN(v)) { var cn = parseFloat($(i).dataset.cn); if (!isNaN(cn)) { var k0 = i === 'bfk' ? (to === 'imp' ? 2.2046226 : 1) : (to === 'imp' ? 1 / 2.54 : 1); $(i).value = String(Math.round(cn * k0 * 10) / 10); } else { var k = i === 'bfk' ? (to === 'imp' ? 2.2046226 : 1 / 2.2046226) : (to === 'imp' ? 1 / 2.54 : 2.54); $(i).value = String(Math.round(v * k * 10) / 10); } } });
    }
    window.__bfMode = to; labels(); draw();
  });
  window.__bfMode = mode(); build(); labels();
}

const bagFitHtml = (a, slug) => {
  const d = DATA[a.name]; if (!d) return '';
  { const DT = require('./baggage_detail.js').DETAIL[a.name]; if (!d.sources) d.sources = DT ? DT.sources.slice(0, 3) : [];
    d.srcHtml = '<div class="src"><b class="src-ok">✓ OFFICIAL SOURCE</b> We always recommend confirming with the links above, as they are the source. From ' + a.name + '\'s own published baggage rules, checked ' + d.checked + '. Bag sizes by type are typical, not exact. Rules change, so confirm with the airline before you fly.</div>';
    if (DT && DT.unofficial) { d.unofficial = true; d.srcHtml = '<div class="src"><b class="src-un">⚠ UNOFFICIAL SOURCE</b> ' + DT.unofficial + ' Bag sizes by type are typical, not exact. Rules change, so confirm with the airline before you fly.</div>'; } }
  const cfg = Object.assign({ airline: a.name, feeUrl: HASFEES(slug) ? '/airline/' + slug + '/baggage-fees/' : '', bags: BAGS.map(b => ({ k: b.k, n: b.n, d: b.d, i: svg(b.i) })) }, d);
  const chev = '<svg class="ch" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  const inp = (id, lab) => '<div><label id="' + id + '-l" for="' + id + '">' + lab + '</label><div class="inwrap"><input class="tinput" id="' + id + '" type="text" inputmode="decimal" autocomplete="off"><button type="button" class="tclear" data-bfx="' + id + '" aria-label="Clear">' + X + '</button></div></div>';
  return CSS + '<div class="bfit"><button type="button" class="bfit-cta" id="bfit-cta" aria-expanded="false" aria-controls="bfit-panel">' + svg(BAGS[1].i).replace('<svg ', '<svg class="i" ') + '<div><b>Will my bag fit?</b><span class="t">Choose your bag and get a yes or no in 10 seconds</span></div>' + chev + '</button>' +
    '<div class="bfit-panel" id="bfit-panel" hidden><h2 class="bfit-h">Does my bag fit on ' + esc(a.name) + '?</h2><p class="sub">Pick your fare and bag. Takes 10 seconds, no tape measure needed.</p>' +
    '<h3><span class="step">1</span>Your fare and route</h3><div class="chips" id="bffares"></div>' +
    '<h3><span class="step">2</span>Your bag</h3><div class="bags" id="bfbags"></div>' +
    '<details class="exact" id="bfex"><summary>I know my bag\'s exact size</summary><div class="dims">' + inp('bfl', 'Length') + inp('bfw', 'Width') + inp('bfh', 'Depth') + inp('bfk', 'Weight (optional)') + '</div><p class="hint">Measure the outside, including wheels and handles. Any order works.</p></details>' +
    '<div class="callout"><div class="callout-icon">\uD83D\uDCA1</div><div><strong>Not sure of your size?</strong> Look for it on the bag\'s label, inside the lid, or on the shop page. If you pick a bag type, we use a typical size for it (our estimate), and bags vary, so check yours if it is close.</div></div>' +
    '<div id="bfout"></div></div></div><script>(' + client.toString() + ')(' + JSON.stringify(cfg).replace(/</g, '\\u003c') + ');</scr' + 'ipt>';
};
module.exports = { bagFitHtml, has: name => !!DATA[name] };
