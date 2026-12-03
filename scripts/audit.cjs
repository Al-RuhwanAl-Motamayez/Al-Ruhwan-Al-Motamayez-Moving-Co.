const fs = require('fs'), path = require('path');
function walk(d, out = []) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    const s = fs.statSync(p);
    if (s.isDirectory()) walk(p, out);
    else if (f === 'index.html') out.push(p);
  }
  return out;
}
const files = walk('dist');
const rows = [];
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  const h1 = ((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '').replace(/<[^>]+>/g, '').trim();
  const text = html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  rows.push({ f: f.replace(/\\/g, '/').replace(/^dist\/?/, ''), title, desc, h1, words });
}
console.log('total pages:', rows.length);
const tDup = {}, dDup = {}, hDup = {};
for (const r of rows) {
  tDup[r.title] = (tDup[r.title] || 0) + 1;
  dDup[r.desc] = (dDup[r.desc] || 0) + 1;
  hDup[r.h1] = (hDup[r.h1] || 0) + 1;
}
console.log('--- duplicate titles ---');
for (const [k, v] of Object.entries(tDup)) if (v > 1 && k) console.log(v, '|', k.slice(0, 80));
console.log('--- duplicate descriptions (count) ---');
console.log(Object.entries(dDup).filter(([k, v]) => v > 1 && k).length);
console.log('--- duplicate H1s ---');
for (const [k, v] of Object.entries(hDup)) if (v > 1 && k) console.log(v, '|', k.slice(0, 80));
console.log('--- issues: title>60 / desc>155 / words<200 ---');
for (const r of rows) {
  const tl = [...r.title].length;
  if (tl > 60 || r.desc.length > 155 || r.words < 200) {
    console.log(`${r.f} | title=${tl} desc=${r.desc.length} words=${r.words} | ${r.title.slice(0, 70)}`);
  }
}
console.log('--- word counts for key pages ---');
for (const r of rows) {
  if (/moving-to\/(dammam|khobar|qatif|jubail|al-ahsa|yanbu|riyadh|jeddah|makkah)\//.test(r.f) || /services|contact/.test(r.f) || r.f === 'index.html' || r.f === 'en/index.html' || r.f === 'moving-to/index.html' || r.f === 'en/moving-to/index.html') {
    console.log(`${r.f} | words=${r.words}`);
  }
}
