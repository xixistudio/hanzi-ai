/* hz-canon-idb.js — B6: kho Canonical trên IndexedDB (không dùng localStorage cho kho lớn).
   Mô-đun THỤ ĐỘNG: ứng dụng không tự gọi; không đọc/ghi kho cũ (hanziai.*) ở bất kỳ đâu trong tệp này.
   Mỗi lần ghi là MỘT giao dịch IndexedDB (readwrite, mọi object store): lỗi giữa chừng → giao dịch hủy, bản đã lưu trước đó nguyên vẹn.
   Tên CSDL do người gọi chọn ("generation": B3.2-A 10.3) nên bản thử không bao giờ trùng kho thật. */
(function (root, factory) { if (typeof module === 'object' && module.exports) module.exports = factory(); else root.HZCanonIDB = factory(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const MAPS = ['registry', 'batches', 'rawLegacy', 'sourceRecords', 'cand', 'canon', 'review', 'seq', 'fp'];
  const ARRS = ['revision', 'provenance', 'fieldValues', 'lineage', 'quarantine', 'migLog'];
  const META = 'meta', VERSION = 2, PREFIX = 'hzcanon-';
  const idbOf = () => (typeof indexedDB !== 'undefined' ? indexedDB : (typeof globalThis !== 'undefined' && globalThis.indexedDB) || null);
  const req = r => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const done = tx => new Promise((res, rej) => { tx.oncomplete = () => res(true); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error || new Error('giao dịch bị hủy')); });
  const dbName = gen => PREFIX + String(gen);

  async function open(gen) {
    const f = idbOf(); if (!f) return { ok: false, code: 'noidb' };
    try {
      const db = await new Promise((res, rej) => {
        const r = f.open(dbName(gen), VERSION);
        r.onupgradeneeded = () => { const d = r.result; [META].concat(MAPS, ARRS).forEach(n => { if (!d.objectStoreNames.contains(n)) d.createObjectStore(n); }); };
        r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); r.onblocked = () => rej(new Error('blocked'));
      });
      return { ok: true, db, gen };
    } catch (e) { return { ok: false, code: 'open', error: String(e && e.message || e) }; }
  }
  const counts = st => { const c = {}; MAPS.forEach(k => { c[k] = Object.keys(st[k] || {}).length; }); ARRS.forEach(k => { c[k] = (st[k] || []).length; }); return c; };

  /* Ghi cả kho trong MỘT giao dịch. Trả {ok:true,counts} hoặc {ok:false,code}; khi lỗi, dữ liệu đã lưu trước đó không đổi. */
  async function save(h, st) {
    if (!h || !h.ok) return { ok: false, code: 'noopen' };
    const names = [META].concat(MAPS, ARRS); let tx;
    try {
      tx = h.db.transaction(names, 'readwrite'); const fin = done(tx); fin.catch(() => {});
      MAPS.concat(ARRS).forEach(n => tx.objectStore(n).clear()); tx.objectStore(META).clear();
      MAPS.forEach(n => { const os = tx.objectStore(n), m = st[n] || {}; for (const k of Object.keys(m)) os.put(m[k], k); });
      ARRS.forEach(n => { const os = tx.objectStore(n); (st[n] || []).forEach((v, i) => os.put(v, i)); });
      const c = counts(st); tx.objectStore(META).put({ v: st.v || 1, rev: st.rev || 0, counts: c, saved_at: new Date().toISOString() }, 'meta');
      await fin; return { ok: true, counts: c, rev: st.rev || 0 };
    } catch (e) {
      try { tx && tx.abort(); } catch (x) { /* đã hủy */ }
      const name = e && e.name; return { ok: false, code: name === 'QuotaExceededError' ? 'quota' : name === 'DataCloneError' ? 'dataclone' : 'write', error: String(e && e.message || e) };
    }
  }
  /* Đọc và kiểm tra số lượng so với meta (phát hiện kho dở dang/hỏng). */
  async function load(h) {
    if (!h || !h.ok) return { ok: false, code: 'noopen' };
    try {
      const tx = h.db.transaction([META].concat(MAPS, ARRS), 'readonly'), meta = await req(tx.objectStore(META).get('meta'));
      if (!meta) return { ok: true, empty: true };
      const st = { v: meta.v, rev: meta.rev };
      for (const n of MAPS) { const os = tx.objectStore(n), keys = await req(os.getAllKeys()), vals = await req(os.getAll()); st[n] = {}; keys.forEach((k, i) => { st[n][k] = vals[i]; }); }
      for (const n of ARRS) { const os = tx.objectStore(n), keys = await req(os.getAllKeys()), vals = await req(os.getAll()); const a = []; keys.forEach((k, i) => { a[k] = vals[i]; }); st[n] = a; }
      const c = counts(st), bad = Object.keys(meta.counts).filter(k => meta.counts[k] !== c[k]);
      if (bad.length) return { ok: false, code: 'corrupt', detail: bad };
      return { ok: true, store: st, rev: meta.rev, counts: c };
    } catch (e) { return { ok: false, code: 'read', error: String(e && e.message || e) }; }
  }
  async function info(h) { try { const m = await req(h.db.transaction(META).objectStore(META).get('meta')); return m || null; } catch (e) { return null; } }
  const close = h => { try { h && h.db && h.db.close(); } catch (e) { /* bỏ qua */ } };
  /* chỉ dùng cho bản thử: xóa CSDL có tiền tố hzcanon- do chính test tạo */
  function destroy(gen) { const f = idbOf(); return new Promise(res => { if (!f) return res(false); const r = f.deleteDatabase(dbName(gen)); r.onsuccess = () => res(true); r.onerror = () => res(false); r.onblocked = () => res(false); }); }
  return { open, save, load, info, close, destroy, MAPS, ARRS, dbName };
});
