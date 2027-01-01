// Guard: DESIGN_SYSTEM 8.11 - tablenav.js exists and every generated page template loads it next to track.js
const fs = require('fs');
let bad = [];
if (!fs.existsSync('tablenav.js')) bad.push('tablenav.js missing');
const b = fs.readFileSync('build.js', 'utf8');
const tr = (b.match(/\/track\.js" defer/g) || []).length, tn = (b.match(/\/tablenav\.js" defer/g) || []).length;
if (tn < tr) bad.push('build.js: ' + tr + ' track.js includes but only ' + tn + ' tablenav.js');
if (/pbx-fh|pbx-al\b|pbx-top/.test(b)) bad.push('article-specific table nav copy found (use tablenav.js only)');
if (bad.length) { console.log('FAIL audit_tablenav', bad); process.exit(1); }
console.log('PASS audit_tablenav (' + tn + ' includes)');
