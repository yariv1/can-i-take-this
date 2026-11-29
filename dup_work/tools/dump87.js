const fs = require('fs'), vm = require('vm');
const s = fs.readFileSync('canitakethis.html', 'utf8');
const a = s.indexOf('/*MED_VER_V1*/');
const m = s.indexOf('var MED_AUTH={');
const tail = s.slice(m);
// end of the MED_AUTH object: first line that is exactly "};"
const e = m + tail.search(/\n\};/) + 3;
const ctx = {};
vm.createContext(ctx);
vm.runInContext(s.slice(a, e), ctx);
const ver = {};
for (const c in ctx.MED_VER) ver[c] = Object.keys(ctx.MED_VER[c]);
process.stdout.write(JSON.stringify({ ver, note: ctx.MED_NOTE, auth: ctx.MED_AUTH }));
