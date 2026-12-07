#!/usr/bin/env node
/* Tạo/bổ sung hz-extra.js cho các chữ đang thiếu dữ liệu Chiết tự.
   - Đọc dữ liệu hiện có trong repo (không ghi đè hz-data.js, hz-mmah.js, hz-unihan.js, hz-ids.js, hz-hv.js, hz-vi.js, hsk-data.js).
   - Xác định chữ thiếu = chữ trong HSK + chỉ mục topic (hz-vocab-index.js) mà không có dữ liệu ở nguồn nào.
   - Trích từ kho từ điển cục bộ (--dict). Mục đã có trong hz-extra.js được giữ nguyên, trừ khi dùng --chars.
   Cách dùng:
     node tools/build_hz_extra.js --dict <thư mục chứa Char-Component-Dict.tab và TudienThienChuu.tab>
     node tools/build_hz_extra.js --dict <...> --chars 撸韭   (trích lại các chữ chỉ định, kể cả đã có)
   Kho từ điển KHÔNG nằm trong repo (xem tools/README.md về giấy phép). */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const opt = k => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null };
const DICT = opt('--dict') || process.env.HZ_DICT_DIR;
if (!DICT) { console.error('Thiếu --dict <thư mục kho từ điển> (hoặc biến môi trường HZ_DICT_DIR).'); process.exit(1) }
const FORCE = opt('--chars') ? [...opt('--chars')] : null;

// 1. Nạp dữ liệu hiện có vào sandbox (chỉ để kiểm tra chữ thiếu)
const ctx = { window: {}, console }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ['hsk-data.js', 'hz-data.js', 'hz-mmah.js', 'hz-unihan.js', 'hz-ids.js', 'hz-hv.js', 'hz-vi.js', 'hz-vocab-index.js', 'hz-extra.js']) {
  const p = path.join(ROOT, f); if (!fs.existsSync(p)) continue;
  vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f, timeout: 60000 });
}
const isHan = c => /[㐀-䶿一-鿿]/.test(c);
const hasData = c => {
  const d = (ctx.HZ && ctx.HZ.c || {})[c]; if (d && Object.keys(d).length) return true;
  return ['HZ_MMAH', 'HZ_UNI', 'HZ_IDS', 'HZ_HV', 'HZ_TC', 'HZ_EXTRA'].some(n => !!((ctx[n] || {})[c]));
};
const vocab = new Set();
for (const lv in (ctx.HSK || {})) for (const r of ctx.HSK[lv]) for (const c of r[0]) if (isHan(c)) vocab.add(c);
for (const c of String((ctx.HZ_VOCAB_IDX || {}).chars || '')) if (isHan(c)) vocab.add(c);
const missing = [...vocab].filter(c => !hasData(c)).sort();
const targets = FORCE || missing;

// 2. Trích từ kho từ điển
const readLines = f => fs.readFileSync(path.join(DICT, f), 'utf8').split('\n');
const CC = readLines('Char-Component-Dict.tab'), TC = readLines('TudienThienChuu.tab');
const CIRC = /[①②③④⑤⑥⑦⑧⑨⑩]/, OPS = /^[⿰-⿿]$/, ARITY = { '⿲': 3, '⿳': 3 };
function ccEntry(c) {
  const line = CC.find(l => l.startsWith(c + '\t')); if (!line) return null;
  const parts = line.split('<br>').map(s => s.trim());
  const e = {};
  const py = (parts[0].split('\t')[1] || '').trim(); if (py) e.p = [py];
  const mi = parts.indexOf('<b>MEANING</b>');
  if (mi >= 0) {
    const items = parts[mi + 1].split(CIRC).map(s => s.trim()).filter(Boolean);
    if (items.length) e.en = items.join(' | ');
  }
  const di = parts.indexOf('<b>DECOMPOSITIONS</b>');
  const dstr = di >= 0 ? parts[di + 1].split('　').pop().trim() : '';
  const ti = parts.indexOf('<b>TREE</b>');
  const kids = ti >= 0 ? parts.slice(ti + 1).filter(l => /^[├└]── /.test(l)).map(l => l.replace(/^[├└]── /, '').split(' ')[0]) : [];
  if (dstr.length === 1) { e.ids = c; e.atom = true; }                  // một bộ đơn (vd. 韭 = rad. 179)
  else if (OPS.test(dstr[0]) && kids.length >= 2) {
    const n = ARITY[dstr[0]] || 2, ids = dstr[0] + kids.slice(0, n).join('');
    if (kids.length >= n) { e.ids = ids; if (ids !== dstr) e.idsRaw = dstr; }   // ghi chuỗi gốc khi khác cây
  }
  return e;
}
function tcEntry(c) {
  const line = TC.find(l => l.startsWith(c + '\t')); if (!line) return null;
  const parts = line.split('<br>').map(s => s.trim());
  const hv = parts[0].split('\t')[1].split('|').map(s => s.trim()).filter(Boolean);
  const d = parts.slice(1).map(s => s.replace(/^\d+\.\s*/, '').replace(/\s+/g, ' ').trim()).filter(Boolean);
  if (!d.length) return null;
  let s = d[0].split(/(?<=[.;])\s/)[0].replace(/[.;]\s*$/, '');
  if (s.length > 60) { const k = s.split(/[,;]\s/)[0]; s = k.length >= 3 && k.length <= 60 ? k : s.slice(0, 60).replace(/\s*\S*$/, '') + '…' }
  return { hv, tc: { s, d } };
}

// 3. Gộp với mục hiện có (giữ nguyên mục cũ, trừ khi nằm trong --chars)
const out = Object.assign({}, ctx.HZ_EXTRA || {});
const report = { targets: targets.length, resolved: [], unresolved: [] };
for (const c of targets) {
  const e = Object.assign({}, ccEntry(c)), t = tcEntry(c);
  if (t) { e.hv = t.hv; e.tc = t.tc }
  if (Object.keys(e).length) { out[c] = e; report.resolved.push(c) } else report.unresolved.push(c);
}
const header = `/* Hanzial – dữ liệu Chiết tự bổ sung cho chữ thiếu trong hz-data.js. Sinh bởi tools/build_hz_extra.js; không sửa tay.
   p, en, ids, atom, idsRaw: Cấu thành từ tiếng Trung (kho catusphan/dictionary, Char-Component-Dict). ids là cây thành phần cấp một; idsRaw là chuỗi gốc khi khác cây; chưa đối chiếu với nguồn thứ hai.
   hv, tc: Thiều Chửu, Hán Việt tự điển (1942), bản số hóa CC0 1.0. tc.s là nghĩa ngắn do script rút từ nghĩa đầu.
   en là nghĩa tiếng Anh, KHÔNG phải nghĩa tiếng Việt. Chữ không có trường nào trong nguồn thì không có mục. */
window.HZ_EXTRA=${JSON.stringify(out)};
`;
fs.writeFileSync(path.join(ROOT, 'hz-extra.js'), header);
console.log(`Chữ cần xử lý: ${report.targets}; có dữ liệu mới: ${report.resolved.length} (${report.resolved.join('')}); vẫn thiếu: ${report.unresolved.length} (${report.unresolved.join('')}); tổng mục hz-extra: ${Object.keys(out).length}`);
