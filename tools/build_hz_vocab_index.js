#!/usr/bin/env node
/* Tạo hz-vocab-index.js: chỉ mục nhẹ gồm chữ Hán và danh sách từ của MỌI gói topic-*.js.
   Không đưa nội dung bài học (ví dụ, nghĩa, ghi chú) vào chỉ mục; chỉ có: chữ, từ, pinyin, mã gói.
   Chạy:  node tools/build_hz_vocab_index.js
   Sinh lại mỗi khi thêm hoặc sửa một file topic-*.js. Không sửa tay. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const files = fs.readdirSync(ROOT).filter(f => /^topic-.+\.js$/.test(f)).sort();
const isHan = c => /[㐀-䶿一-鿿]/.test(c); // cùng dải với HZH trong index.html
const chars = new Set(), seen = new Set(), words = [], packs = [];
for (const f of files) {
  const ctx = { window: {} }; ctx.window = ctx; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  for (const id of Object.keys(ctx.TOPIC_DATA || {})) {
    const entries = ctx.TOPIC_DATA[id].entries || [];
    packs.push({ file: f, id, entries: entries.length });
    for (const e of entries) {
      const w = String(e.word || '').trim();
      if (!w) continue;
      for (const c of w) if (isHan(c)) chars.add(c);
      if (!seen.has(w)) { seen.add(w); words.push([w, String(e.pinyin || ''), id]); }
    }
  }
}
const idx = { v: 1, packs, chars: [...chars].sort().join(''), words };
const out = `/* Chỉ mục Chiết tự: chữ Hán và từ của các gói chủ đề (topic-*.js). Sinh bởi tools/build_hz_vocab_index.js; không sửa tay.
   Chỉ chứa chữ, từ, pinyin và mã gói, không chứa nội dung bài học. */
window.HZ_VOCAB_IDX=${JSON.stringify(idx)};
`;
fs.writeFileSync(path.join(ROOT, 'hz-vocab-index.js'), out);
console.log(`hz-vocab-index.js: ${files.length} file topic, ${words.length} từ, ${chars.size} chữ Hán, ${out.length} byte`);
