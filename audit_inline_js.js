// Guard: every inline <script> in every built page must parse (2027-01-01: decorateIcons injected double quotes into the ounces calculator's JS strings and broke it on the live site)
const fs = require('fs'), path = require('path');
const bad = []; let pages = 0, scripts = 0;
function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    if (f.name.startsWith('.') || ['node_modules', 'dup_work', 'assets'].includes(f.name)) continue;
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name.endsWith('.html')) {
      const h = fs.readFileSync(p, 'utf8'); pages++;
      for (const m of h.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
        if (/\bsrc=/.test(m[1]) || /type="(application\/(ld\+)?json|text\/template|importmap)"/.test(m[1])) continue;
        scripts++;
        try { new Function(m[2]); } catch (e) { bad.push(p + ': ' + e.message); }
      }
    }
  }
}
walk('.');
if (bad.length) { console.log('FAIL audit_inline_js', bad.slice(0, 20)); process.exit(1); }
console.log('PASS audit_inline_js (' + scripts + ' inline scripts in ' + pages + ' pages)');
