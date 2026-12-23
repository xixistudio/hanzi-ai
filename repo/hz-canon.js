/* hz-canon.js — B5 WP-1: kiến trúc ba lớp Raw / Candidate / Canonical (theo B3.2-A, B4).
   Mô-đun THỤ ĐỘNG: ứng dụng không tự gọi. Không đọc hay ghi kho đang chạy trừ khi người dùng gọi tường minh.
   Không migration chính thức: dryRun chỉ ĐỌC ảnh chụp dữ liệu cũ và ghi vào kho mới (khóa riêng) khi persist=true.
   Dùng được trong trình duyệt (window.HZCanon) và Node (require). */
(function (root, factory) { if (typeof module === 'object' && module.exports) module.exports = factory(); else root.HZCanon = factory(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const STORE_KEY = 'hanziai.canon.v1';
  const TYPES = ['WORD', 'READING', 'POS', 'SENSE', 'USE', 'EXAMPLE', 'CLASSIFIER', 'RELATION', 'NOTE'];
  const PARENT_TYPE = { READING: 'WORD', POS: 'READING', SENSE: 'POS', EXAMPLE: 'SENSE', USE: 'READING' };
  const PSTATES = ['candidate', 'ready', 'promoted', 'rejected', 'superseded'];
  const QSTATES = ['proposed', 'reviewed', 'verified'];
  const ORIGINS = ['source', 'user', 'ai', 'system'];
  /* lớp giấy phép theo B4 mục 9 (chỉ phản ánh bảng đã chốt; U là mặc định cho nguồn lạ) */
  const SRC_CLASS = { 'cc-cedict': 'C', 'hsk30-list': 'U', mmah: 'U', unihan: 'U', 'cjkvi-ids': 'U', 'thieu-chuu-hv': 'U', hskd: 'U', 'wiktionary-kaikki': 'U', cow: 'U', cgw: 'N', 'listen-src': 'N', flores: 'C', tatoeba: 'C', 'ud-chinese-gsdsimp': 'C', 'tr-bank-src': 'U', 'ai-generated': 'U', 'ui-unsourced': 'U', 'everflow-mandarin': 'N', zdic: 'U', 'hanzi-writer': 'U', cvdict: 'U' };
  const RANK = { A: 0, C: 1, N: 2, U: 3, X: 4 };

  /* ---------- SHA-256 đồng bộ (cho capture_checksum, content_fingerprint, hash REVISION) ---------- */
  function sha256(str) {
    const b = new TextEncoder().encode(str), K = [], H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const isP = n => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
    for (let n = 2, c = 0; c < 64; n++) if (isP(n)) { K.push((Math.cbrt(n) % 1) * 4294967296 | 0); c++; }
    const L = b.length, tot = ((L + 9 + 63) >> 6) << 6, m = new Uint8Array(tot); m.set(b); m[L] = 0x80;
    const dv = new DataView(m.buffer); dv.setUint32(tot - 8, Math.floor(L / 536870912)); dv.setUint32(tot - 4, (L << 3) >>> 0);
    const w = new Int32Array(64), rr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let o = 0; o < tot; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getInt32(o + i * 4);
      for (let i = 16; i < 64; i++) { const a = w[i - 15], c = w[i - 2]; w[i] = (w[i - 16] + (rr(a, 7) ^ rr(a, 18) ^ (a >>> 3)) + w[i - 7] + (rr(c, 17) ^ rr(c, 19) ^ (c >>> 10))) | 0; }
      let [a, b2, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const t1 = (h + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0, t2 = ((rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & b2) ^ (a & c) ^ (b2 & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b2; b2 = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b2) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0; H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }
    return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
  const stable = v => JSON.stringify(v, (k, x) => (x && typeof x === 'object' && !Array.isArray(x)) ? Object.keys(x).sort().reduce((o, kk) => (o[kk] = x[kk], o), {}) : x);
  const hashOf = v => sha256(stable(v));
  const now = () => Date.now();

  /* ---------- kho ---------- */
  function newStore() {
    return { v: 1, rev: 0, seq: {}, registry: {}, batches: {}, rawLegacy: {}, sourceRecords: {}, cand: {}, canon: {}, review: {}, fp: {}, revision: [], provenance: [], fieldValues: [], lineage: [], quarantine: [], migLog: [] };
  }
  function nextId(st, type) {
    const k = type.toLowerCase(); st.seq[k] = (st.seq[k] || 0) + 1;
    const id = k + '_' + String(st.seq[k]).padStart(6, '0');
    if (st.registry[id]) throw new Error('V-ID: ID đã dùng ' + id);
    st.registry[id] = { type, reg_status: 'active' }; return id;
  }
  /* giao dịch: lỗi thì khôi phục nguyên trạng (V-REV-2) */
  let TXN_DEPTH = 0; /* giao dịch lồng nhau: chỉ giao dịch ngoài cùng chụp bản sao (tránh O(n²)); lỗi bên trong vẫn khôi phục toàn bộ ở giao dịch ngoài */
  function txn(st, fn) {
    if (TXN_DEPTH > 0) { const r = fn(); st.rev++; return r; }
    const bak = JSON.stringify(st); TXN_DEPTH++;
    try { const r = fn(); st.rev++; return r; } catch (e) { const o = JSON.parse(bak); Object.keys(st).forEach(k => delete st[k]); Object.assign(st, o); throw e; } finally { TXN_DEPTH--; }
  }

  /* ---------- Raw (bất biến, chỉ thêm) ---------- */
  function batch(st, name, input) {
    const input_checksum = hashOf(input);
    const dup = Object.values(st.batches).find(b => b.input_checksum === input_checksum && b.name === name);
    if (dup) return { id: dup.id, dup: true };
    const id = 'batch_' + String(Object.keys(st.batches).length + 1).padStart(6, '0');
    st.batches[id] = { id, name, input_checksum, at: now() }; return { id, dup: false };
  }
  /* RAW_LEGACY: địa chỉ chụp `store:key`; cùng nội dung → không thêm; khác nội dung → thêm phiên bản mới, giữ bản cũ */
  function captureLegacy(st, storeName, key, payload, batchId) {
    const addr = storeName + ':' + key, text = typeof payload === 'string' ? payload : stable(payload), sum = sha256(text);
    const list = st.rawLegacy[addr] = st.rawLegacy[addr] || [];
    if (list.length && list[list.length - 1].capture_checksum === sum) return list[list.length - 1];
    const rec = Object.freeze({ addr, version_no: list.length + 1, payload: text, capture_checksum: sum, batch_id: batchId, at: now() });
    list.push(rec); return rec;
  }
  function addSourceRecord(st, source_id, record_key, payload, batchId) {
    const fp = hashOf(payload), id = source_id + '|' + record_key;
    const list = st.sourceRecords[id] = st.sourceRecords[id] || [];
    if (list.length && list[list.length - 1].content_fingerprint === fp) return id + '#' + list.length;
    list.push(Object.freeze({ source_id, record_key, version_no: list.length + 1, payload: stable(payload), content_fingerprint: fp, batch_id: batchId, at: now() }));
    return id + '#' + list.length;
  }

  /* ---------- REVIEW; needs_review là cờ dẫn xuất ---------- */
  function openReview(st, target_id, target_type, reason, blocking) {
    const id = 'review_' + String(Object.keys(st.review).length + 1).padStart(6, '0');
    st.review[id] = { id, target_id, target_type, reason, blocking: !!blocking, status: 'open', opened_at: now() }; return id;
  }
  function closeReview(st, reviewId, actor) {
    const r = st.review[reviewId]; if (!r) throw new Error('REVIEW không có'); if (r.status === 'closed') throw new Error('Không mở lại/đóng lại REVIEW đã đóng');
    needHuman(actor); r.status = 'closed'; r.closed_by = actor.by; r.closed_at = now();
  }
  const needsReview = (st, id) => Object.values(st.review).some(r => r.target_id === id && r.status === 'open' && r.blocking);
  function needHuman(actor) { if (!actor || actor.kind !== 'human' || !actor.by) throw new Error('P-Q3: chỉ người duyệt (kind=human, có tên) được thực hiện thao tác này; AI và hệ thống thì không'); }

  /* ---------- Candidate ---------- */
  function propose(st, o) {
    if (!(TYPES.includes(o.target_type) || o.target_type === 'UNCLASSIFIED')) throw new Error('target_type không hợp lệ');
    if (!ORIGINS.includes(o.origin)) throw new Error('origin không hợp lệ');
    return txn(st, () => {
      const id = 'cand_' + String(Object.keys(st.cand).length + 1).padStart(6, '0');
      const par = o.parent_candidate_id ? st.cand[o.parent_candidate_id] : null;
      if (o.parent_candidate_id && !par) throw new Error('V-FK: Candidate cha không tồn tại');
      if (par && PARENT_TYPE[o.target_type] && par.target_type !== PARENT_TYPE[o.target_type] && !(o.target_type === 'EXAMPLE' && (par.target_type === 'USE' || par.target_type === 'CLASSIFIER')) && !(o.target_type === 'USE' && par.target_type === 'SENSE')) throw new Error('V-CAND-1: cha sai loại');
      const c = { id, target_type: o.target_type, origin: o.origin, promotion_state: 'candidate', source_record_id: o.source_record_id || null, parent_candidate_id: o.parent_candidate_id || null, group_key: JSON.stringify([o.target_type, par ? par.id : (o.data && o.data.headword) || null]), data: o.data || {}, created_at: now() };
      st.cand[id] = c;
      if (c.target_type === 'UNCLASSIFIED') openReview(st, id, 'CANDIDATE', o.review_reason || 'unclassified', true); /* V-UNC-1 */
      if (c.target_type === 'CLASSIFIER' && !scopeOk(c.data) && !c.parent_candidate_id) openReview(st, id, 'CANDIDATE', 'scope_unknown', true); /* P-Q1, V3-4 */
      return id;
    });
  }
  const scopeOk = d => ['scope_word_id', 'scope_reading_id', 'scope_sense_id'].filter(k => d[k]).length === 1;
  function setReady(st, candId, actor) {
    needHuman(actor); const c = st.cand[candId]; if (!c) throw new Error('Candidate không có');
    if (c.promotion_state !== 'candidate') throw new Error('Chỉ Candidate ở trạng thái candidate mới đặt ready');
    if (needsReview(st, candId)) throw new Error('Có REVIEW blocking mở: không đặt ready');
    c.promotion_state = 'ready'; c.decided_by = actor.by; c.decided_at = now();
  }
  function reject(st, candId, actor, reason) {
    needHuman(actor); const c = st.cand[candId]; if (!c || c.promotion_state === 'promoted') throw new Error('Không reject được'); if (!reason) throw new Error('Cần lý do');
    c.promotion_state = 'rejected'; c.decided_by = actor.by; c.decided_at = now(); c.reject_reason = reason;
  }
  const uiLabel = (st, candId) => { const c = st.cand[candId]; return c && c.origin === 'ai' && c.promotion_state === 'candidate' ? 'Đề xuất AI' : null; }; /* P-Q2 */

  /* ---------- Promote (một giao dịch, có REVISION) ---------- */
  function promote(st, candIds, actor) {
    needHuman(actor);
    return txn(st, () => {
      const out = [];
      for (const cid of candIds) {
        const c = st.cand[cid]; if (!c) throw new Error('Candidate không có ' + cid);
        if (c.promotion_state !== 'ready') throw new Error('P-Q3: Candidate phải ở trạng thái ready (' + cid + ')');
        if (!c.decided_by || !c.decided_at) throw new Error('P-Q3: thiếu decided_by/decided_at');
        if (c.target_type === 'UNCLASSIFIED') throw new Error('V-CAND-3: UNCLASSIFIED chưa gán loại đích, không promote');
        if (needsReview(st, cid)) throw new Error('P-Q3: REVIEW blocking đang mở (' + cid + ')');
        const par = c.parent_candidate_id ? st.cand[c.parent_candidate_id] : null;
        if (PARENT_TYPE[c.target_type] && !par) throw new Error('V-CAND-2: thiếu Candidate cha cho ' + c.target_type);
        if (par && par.promotion_state !== 'promoted') throw new Error('V-CAND-2: Candidate cha chưa promote (' + par.id + ')');
        const ent = buildEntity(st, c, par);
        validateEntity(st, ent, c);
        st.canon[ent.id] = ent; c.promotion_state = 'promoted'; c.promoted_id = ent.id;
        st.revision.push({ id: 'rev_' + (st.revision.length + 1), target_id: ent.id, version_no: 1, before_hash: null, after_hash: hashOf(ent), by: actor.by, at: now(), txn: st.rev + 1 });
        st.provenance.push({ target_id: ent.id, target_type: ent.type, source_record_id: c.source_record_id, origin: c.origin, candidate_id: c.id });
        for (const k of Object.keys(c.data)) st.fieldValues.push({ target_id: ent.id, field: k, value: c.data[k], value_hash: hashOf(c.data[k]), origin: c.origin, is_current: true, value_state: c.origin === 'source' ? 'proposed' : 'proposed' });
        out.push(ent.id);
      }
      return out;
    });
  }
  function buildEntity(st, c, par) {
    const type = c.target_type, id = nextId(st, type), d = c.data, e = { id, type, origin: c.origin, quality_state: 'proposed', created_at: now(), retired_at: null, fields: Object.assign({}, d) };
    const pe = par ? st.canon[par.promoted_id] : null;
    if (type === 'READING') { e.word_id = pe.id; if (!d.pinyin_state) e.fields.pinyin_state = 'unverified'; }
    if (type === 'POS') { e.reading_id = pe.id; e.word_id = pe.word_id; }
    if (type === 'SENSE') { e.pos_id = pe.id; e.reading_id = pe.reading_id; e.word_id = pe.word_id; }
    if (type === 'USE') { if (pe.type === 'SENSE') { e.reading_id = pe.reading_id; e.scope_sense_id = pe.id; } else e.reading_id = pe.id; e.word_id = pe.word_id; }
    if (type === 'NOTE' && pe) { e.word_id = pe.type === 'WORD' ? pe.id : pe.word_id; }
    if (type === 'EXAMPLE') { e.parent_sense_id = pe.type === 'SENSE' ? pe.id : null; e.parent_use_id = pe.type === 'USE' ? pe.id : null; e.parent_classifier_id = pe.type === 'CLASSIFIER' ? pe.id : null; e.word_id = pe.word_id; }
    if (type === 'CLASSIFIER') { ['scope_word_id', 'scope_reading_id', 'scope_sense_id'].forEach(k => { e[k] = d[k] || null; }); e.word_id = d.word_id;
      if (pe && !['scope_word_id', 'scope_reading_id', 'scope_sense_id'].some(k => d[k])) { if (pe.type === 'WORD') { e.scope_word_id = pe.id; e.word_id = pe.id; } else if (pe.type === 'READING') { e.scope_reading_id = pe.id; e.word_id = pe.word_id; } else if (pe.type === 'SENSE') { e.scope_sense_id = pe.id; e.word_id = pe.word_id; } } }
    if (type === 'RELATION' && pe) { e.word_id = pe.type === 'WORD' ? pe.id : pe.word_id; }
    return e;
  }
  function validateEntity(st, e, c) {
    if (e.type === 'WORD') { if (!e.fields.headword) throw new Error('WORD thiếu headword'); if (Object.values(st.canon).some(x => x.type === 'WORD' && !x.retired_at && x.fields.headword === e.fields.headword)) throw new Error('V-UNQ: headword đã có WORD'); }
    if (e.type === 'READING' && !(c.source_record_id || c.origin === 'user')) throw new Error('READING thiếu căn cứ identity (source_record hoặc origin=user)');
    if (e.type === 'EXAMPLE') {
      if ((e.parent_sense_id ? 1 : 0) + (e.parent_use_id ? 1 : 0) + (e.parent_classifier_id ? 1 : 0) !== 1) throw new Error('V-XENT-3: EXAMPLE cần đúng một cha');
      if (!(c.source_record_id || c.origin === 'user')) throw new Error('V-EX-2: EXAMPLE thiếu provenance');
      const pid = e.parent_sense_id || e.parent_use_id || e.parent_classifier_id, ord = e.fields.sense_order;
      if (ord !== undefined && Object.values(st.canon).some(x => x.type === 'EXAMPLE' && (x.parent_sense_id || x.parent_use_id || x.parent_classifier_id) === pid && x.fields.sense_order === ord && !x.retired_at)) throw new Error('V-EX-1: trùng sense_order');
    }
    if (e.type === 'CLASSIFIER') {
      if (!scopeOk(e)) throw new Error('V-XENT-4: CLASSIFIER cần đúng một scope');
      const sid = e.scope_word_id || e.scope_reading_id || e.scope_sense_id, t = st.canon[sid];
      if (!t || t.retired_at) throw new Error('V-XENT-4: scope không tồn tại');
      if ((t.type === 'WORD' ? t.id : t.word_id) !== e.word_id) throw new Error('V-XENT-4: scope khác word_id');
    }
    if (e.type === 'SENSE') { const p = st.canon[e.pos_id]; if (p.reading_id !== e.reading_id || p.word_id !== e.word_id) throw new Error('V-XENT-2'); }
    if (e.type === 'POS') { const r = st.canon[e.reading_id]; if (r.word_id !== e.word_id) throw new Error('V-XENT-1'); }
  }
  /* ---------- sửa Canonical: có REVISION; không xóa, chỉ retire ---------- */
  function edit(st, id, patch, actor) {
    needHuman(actor); return txn(st, () => {
      const e = st.canon[id]; if (!e || e.retired_at) throw new Error('Entity không có hoặc đã retire');
      const before = hashOf(e); Object.assign(e.fields, patch);
      const n = st.revision.filter(r => r.target_id === id).length + 1;
      st.revision.push({ id: 'rev_' + (st.revision.length + 1), target_id: id, version_no: n, before_hash: before, after_hash: hashOf(e), by: actor.by, at: now(), patch: JSON.stringify(patch) });
      for (const k of Object.keys(patch)) { st.fieldValues.filter(f => f.target_id === id && f.field === k).forEach(f => { f.is_current = false; }); st.fieldValues.push({ target_id: id, field: k, value: patch[k], value_hash: hashOf(patch[k]), origin: 'user', is_current: true, value_state: 'proposed' }); }
      return n;
    });
  }
  function retire(st, id, actor) {
    needHuman(actor); return txn(st, () => {
      const e = st.canon[id]; if (!e) throw new Error('Entity không có'); const kids = Object.values(st.canon).filter(x => !x.retired_at && [x.word_id, x.reading_id, x.pos_id, x.parent_sense_id, x.parent_use_id, x.parent_classifier_id, x.scope_sense_id].includes(id) && x.id !== id);
      if (kids.length) throw new Error('V-STATE-4: còn thực thể con chưa retire (' + kids.length + ')');
      const before = hashOf(e); e.retired_at = now(); st.registry[id].reg_status = 'retired';
      st.revision.push({ id: 'rev_' + (st.revision.length + 1), target_id: id, version_no: st.revision.filter(r => r.target_id === id).length + 1, before_hash: before, after_hash: hashOf(e), by: actor.by, at: now(), patch: 'retire' });
    });
  }
  function setQuality(st, id, to, actor) {
    needHuman(actor); const e = st.canon[id]; if (!e) throw new Error('Entity không có'); if (!QSTATES.includes(to)) throw new Error('quality_state không hợp lệ');
    if (to === 'verified' && e.quality_state !== 'reviewed') throw new Error('V-FLD-2: verified phải qua reviewed (origin ai không chuyển thẳng)');
    const before = hashOf(e); e.quality_state = to;
    st.revision.push({ id: 'rev_' + (st.revision.length + 1), target_id: id, version_no: st.revision.filter(r => r.target_id === id).length + 1, before_hash: before, after_hash: hashOf(e), by: actor.by, at: now(), patch: 'quality:' + to });
  }

  /* ---------- giấy phép hiệu lực (B4) ---------- */
  function effectiveClass(st, id) {
    const srcs = []; let personal = false;
    st.provenance.filter(p => p.target_id === id).forEach(p => {
      if (p.origin === 'user') personal = true;
      else if (p.origin === 'ai') srcs.push('ai-generated');
      else if (p.source_record_id) srcs.push(String(p.source_record_id).split('|')[0]);
      else srcs.push('ui-unsourced');
    });
    let cls = null; for (const s of srcs) { const k = SRC_CLASS[s] || 'U'; if (cls === null || RANK[k] > RANK[cls]) cls = k; }
    return { licence_class: cls, privacy_scope: personal ? 'personal' : null, sources: [...new Set(srcs)] };
  }

  /* ---------- validator toàn kho ---------- */
  function validate(st) {
    const v = [], push = (code, id, msg) => v.push({ code, id, msg });
    for (const [addr, list] of Object.entries(st.rawLegacy)) list.forEach(r => { if (sha256(r.payload) !== r.capture_checksum) push('V-RAW-1', addr, 'checksum lệch'); });
    for (const [k, list] of Object.entries(st.sourceRecords)) list.forEach(r => { if (hashOf(JSON.parse(r.payload)) !== r.content_fingerprint) push('V-SRC-1', k, 'fingerprint lệch'); });
    const ids = Object.keys(st.canon);
    for (const id of ids) {
      const e = st.canon[id], m = id.match(/^([a-z]+)_(\d{6})$/);
      if (!m) push('V-ID-1', id, 'định dạng'); else if (+m[2] > (st.seq[m[1]] || 0)) push('V-ID-3', id, 'seq vượt seq_next');
      if (e.quality_state && !QSTATES.includes(e.quality_state)) push('V-STATE-1', id, 'quality_state lạ: ' + e.quality_state);
      if ('needs_review' in e) push('V-STATE-3', id, 'needs_review không được lưu');
      const need = { READING: ['word_id'], POS: ['reading_id', 'word_id'], SENSE: ['pos_id', 'reading_id', 'word_id'], USE: ['reading_id', 'word_id'], EXAMPLE: ['word_id'] }[e.type] || [];
      need.forEach(k => { const t = st.canon[e[k]]; if (!t) push('V-FK-1', id, k + ' không tồn tại'); else if (!e.retired_at && t.retired_at) push('V-STATE-4', id, 'cha đã retire'); });
      if (e.type === 'POS' && st.canon[e.reading_id] && st.canon[e.reading_id].word_id !== e.word_id) push('V-XENT-1', id, 'word_id lệch');
      if (e.type === 'SENSE' && st.canon[e.pos_id] && (st.canon[e.pos_id].reading_id !== e.reading_id || st.canon[e.pos_id].word_id !== e.word_id)) push('V-XENT-2', id, 'lệch chuỗi FK');
      if (e.type === 'EXAMPLE') { const cnt = (e.parent_sense_id ? 1 : 0) + (e.parent_use_id ? 1 : 0) + (e.parent_classifier_id ? 1 : 0); if (cnt !== 1) push('V-XENT-3', id, 'cha'); }
      if (e.type === 'CLASSIFIER' && !scopeOk(e)) push('V-XENT-4', id, 'scope');
      const last = [...st.revision].reverse().find(r => r.target_id === id);
      if (!last) push('V-REV-1', id, 'không có REVISION'); else if (last.after_hash !== hashOf(e)) push('V-REV-1', id, 'hash lệch so với REVISION cuối');
      const cur = st.fieldValues.filter(f => f.target_id === id && f.is_current), seen = {};
      cur.forEach(f => { seen[f.field] = (seen[f.field] || 0) + 1; }); Object.keys(seen).forEach(f => { if (seen[f] > 1) push('V-FLD-1', id, 'nhiều giá trị hiện hành: ' + f); });
    }
    for (const c of Object.values(st.cand)) {
      if (!PSTATES.includes(c.promotion_state)) push('V-CAND', c.id, 'promotion_state lạ');
      if ('needs_review' in c) push('V-STATE-3', c.id, 'needs_review không được lưu');
      if (c.promotion_state === 'promoted' && !st.canon[c.promoted_id]) push('V-FK-1', c.id, 'promoted_id không có');
      if (c.promotion_state === 'ready' && (!c.decided_by || !c.decided_at)) push('P-Q3', c.id, 'ready thiếu decided_by');
      if (c.target_type === 'UNCLASSIFIED' && c.promotion_state === 'candidate' && !needsReview(st, c.id)) push('V-UNC-1', c.id, 'UNCLASSIFIED không có REVIEW blocking');
    }
    return v;
  }

  /* ---------- tiếp nhận kho cũ (dry-run, chỉ đọc ảnh chụp) ---------- */
  const isStr = x => typeof x === 'string' && x.trim() !== '';
  /* Dấu vân tay dữ liệu cũ của một từ (bản ghi CW + bản sửa CW.ov + mục S.words). Dùng để biết từ có bị sửa SAU khi dựng Canonical hay không. */
  const fpOf = (h, custom, sWords) => hashOf([(custom && custom.words && custom.words[h]) || null, (custom && custom.ov && custom.ov[h]) || null, (Array.isArray(sWords) ? sWords : []).filter(w => w && w.h === h)]);
  let FRESH = null; const setFreshness = fn => { FRESH = typeof fn === 'function' ? fn : null; };
  function dryRun(snapshot, opts) {
    opts = opts || {}; const st = opts.store || newStore();
    const b = batch(st, 'dry-run-legacy', snapshot);
    if (b.dup) return { store: st, report: { duplicate: true, batch: b.id } };
    const rep = { batch: b.id, keys: {}, candidates: 0, quarantined: 0, raw_only: 0 };
    txn(st, () => {
      const wordCand = {}, readCand = {};
      const wordSrc = {}, readSrc = {}; rep.by_type = {}; rep.duplicates = 0; const cnt = t => { rep.by_type[t] = (rep.by_type[t] || 0) + 1; };
      const ensureWord = (h, origin, srid) => { if (wordCand[h]) { if (wordSrc[h] !== srid) { rep.duplicates++; wordSrc[h] = srid; } return wordCand[h]; } const id = propose(st, { target_type: 'WORD', origin, source_record_id: srid, data: { headword: h } }); wordCand[h] = id; wordSrc[h] = srid; rep.candidates++; cnt('WORD'); return id; };
      const ensureReading = (h, p, origin, srid) => { const k = h + '|' + pyKey(p); if (readCand[k]) { if (readSrc[k] !== srid) { rep.duplicates++; readSrc[k] = srid; } return readCand[k]; } const w = ensureWord(h, origin, srid); const id = propose(st, { target_type: 'READING', origin, source_record_id: srid, parent_candidate_id: w, data: { headword: h, pinyin_raw: p } }); readCand[k] = id; readSrc[k] = srid; rep.candidates++; cnt('READING'); return id; };
      /* B6: tạo Candidate có khử trùng (cùng loại, cha, dữ liệu → dùng lại), đếm theo loại. Không tự promote. */
      const dedupe = {}, posReviewed = {};
      const P = o => { const k = JSON.stringify([o.target_type, o.parent_candidate_id || null, stable(o.data || {}), o.review_reason || null]); if (dedupe[k]) { rep.duplicates++; return dedupe[k]; }
        const id = propose(st, o); dedupe[k] = id; rep.candidates++; rep.by_type[o.target_type] = (rep.by_type[o.target_type] || 0) + 1; return id; };
      /* CW.words[h] (kho từ tự thêm): p/ps → READING; pos → POS (mã chưa ánh xạ: REVIEW chặn); vi/sen → SENSE (cần POS); ex/sen[].zh → EXAMPLE (giữ TOÀN BỘ); note → NOTE.
         Không đủ căn cứ gắn đúng cha → UNCLASSIFIED (không tự đoán). Trường khác (en, hsk, src, kind, added, updated) chỉ còn trong RAW_LEGACY. */

      /* B8: c.dict = cấu trúc đầy đủ của app (readings → pos[rid] → s → ex; cls/use có scope; syn/ant/col/rel). Dùng ĐÚNG liên kết có sẵn trong dict; không đoán. Nội dung phẳng (pos/vi/sen/ex) của cùng bản ghi chỉ còn ở Raw để không trùng. */
      const AIRE = /\bAI\b|ChatGPT|Claude|Gemini/;
      const mapDict = (h, c, srid, w, rids) => {
        const D = c.dict, recAi = AIRE.test(String((c.src && c.src.dict) || ''));
        const orig = x => (x && x.src ? AIRE.test(String(x.src)) : recAi) ? 'ai' : 'user';
        const un = (reason, data) => P({ target_type: 'UNCLASSIFIED', origin: orig(c), source_record_id: srid, review_reason: reason, data: Object.assign({ headword: h }, data) });
        const rmap = {}, rds = [];
        (Array.isArray(D.readings) ? D.readings : []).forEach(r => { if (r && isStr(r.p) && r.p.trim()) { const id = ensureReading(h, r.p.trim(), recAi ? 'ai' : 'user', srid); rmap[r.id] = id; if (!rds.includes(id)) rds.push(id); } });
        const only = rds.length ? (rds.length === 1 ? rds[0] : null) : (rids.length === 1 ? rids[0] : null);
        const readingOf = p => (p.rid ? (rmap[p.rid] || null) : only);
        const senseCand = {}, posCand = {};
        (D.pos || []).forEach(p => { if (!p || typeof p !== 'object') return; const rd = readingOf(p);
          if (!rd) { un('pos_reading_ambiguous', { field: 'dict.pos', value: stable(p) }); return; }
          const code = p.t === '其他' ? '其他' : posCodeOf(p.t), data = { headword: h, pos_label_raw: String(p.t || '') };
          if (code) { data.pos_code = code; if (code === '其他') data.pos_basis = 'unspecified'; }
          const pid = P({ target_type: 'POS', origin: recAi ? 'ai' : 'user', source_record_id: srid, parent_candidate_id: rd, data });
          if (!code && !posReviewed[pid]) { posReviewed[pid] = true; openReview(st, pid, 'CANDIDATE', 'pos_code_unmapped', true); }
          posCand[p.id] = pid;
          (p.s || []).forEach(s => { if (!s || !isStr(s.vi) || !s.vi.trim()) return;
            const d = { headword: h, sense_key: 'dict:' + s.id, gloss_vi: s.vi.trim(), dict_sourced: true };
            ['en', 'zhdef', 'expl', 'py', 'nuance', 'diff'].forEach(k => { if (isStr(s[k]) && s[k].trim()) d[k === 'py' ? 'py_note' : k] = s[k].trim(); }); if (s.unsure) d.unsure = true;
            const sid = P({ target_type: 'SENSE', origin: orig(s), source_record_id: srid, parent_candidate_id: pid, data: d }); senseCand[s.id] = sid;
            (s.ex || []).forEach((e, i) => { if (e && isStr(e.zh) && e.zh.trim()) P({ target_type: 'EXAMPLE', origin: orig(e), source_record_id: srid, parent_candidate_id: sid, data: { headword: h, sense_order: i + 1, zh: e.zh, py: e.py || '', vi: e.vi || '' } }); }); }); });
        (D.cls || []).forEach(x => { if (!x || !isStr(x.zh) || !x.zh.trim()) return; const sc = x.scope, par = (!sc || sc === 'word') ? w : (rmap[sc] || senseCand[sc] || null);
          if (!par) { un('classifier_scope_unknown', { field: 'dict.cls', value: stable(x) }); return; }
          const cl = P({ target_type: 'CLASSIFIER', origin: orig(x), source_record_id: srid, parent_candidate_id: par, data: { headword: h, zh: x.zh.trim(), py: x.py || '', vi: x.vi || '', nouns: x.nouns || '' } });
          (x.ex || []).forEach((e, i) => { if (e && isStr(e.zh) && e.zh.trim()) P({ target_type: 'EXAMPLE', origin: orig(e), source_record_id: srid, parent_candidate_id: cl, data: { headword: h, sense_order: i + 1, zh: e.zh, py: e.py || '', vi: e.vi || '' } }); }); });
        (D.use || []).forEach(u => { if (!u || !(isStr(u.title) || isStr(u.expl))) return; const sc = u.scope; let rd = null;
          if (!sc || sc === 'word') rd = rds.length ? (rds.length === 1 ? rds[0] : null) : only; else rd = rmap[sc] || senseCand[sc] || null;
          if (!rd) { un('use_scope_ambiguous', { field: 'dict.use', value: stable(u) }); return; }
          const uid = P({ target_type: 'USE', origin: orig(u), source_record_id: srid, parent_candidate_id: rd, data: { headword: h, kind: u.k === 'grammar' ? 'grammar' : 'usage', title: u.title || '', expl: u.expl || '' } });
          (u.ex || []).forEach((e, i) => { if (e && isStr(e.zh) && e.zh.trim()) P({ target_type: 'EXAMPLE', origin: orig(e), source_record_id: srid, parent_candidate_id: uid, data: { headword: h, sense_order: i + 1, zh: e.zh, py: e.py || '', vi: e.vi || '' } }); }); });
        [['syn', 'synonym'], ['ant', 'antonym'], ['col', 'collocation'], ['rel', 'related']].forEach(([k, t]) => (Array.isArray(D[k]) ? D[k] : []).forEach(v => { if (isStr(v) && v.trim()) P({ target_type: 'RELATION', origin: recAi ? 'ai' : 'user', source_record_id: srid, parent_candidate_id: w, data: { headword: h, relation_type: t, target_text: v.trim() } }); }));
      };
      const AIF = (c, f) => AIRE.test(String((c.src && c.src[f]) || '')) ? 'ai' : 'user';

      /* B8: CW.xw (từ người học thêm, bản ghi chuẩn syn) + CW.uv (nghĩa Việt/từ loại người học nhập theo id nghĩa) + CW.sv (nghĩa Việt AI theo id nghĩa) + CW.sx (ví dụ theo id nghĩa).
         Liên kết có sẵn trong nguồn: nghĩa.rd = cách đọc, nghĩa.p = từ loại của CHÍNH nghĩa đó. Chỉ nội dung của người dùng/AI mới vào Candidate; định nghĩa tiếng Anh/Trung của kho tham khảo (CC-CEDICT, COW, Wiktionary) KHÔNG nhập. */
      const SYNPOS = { noun: '名词', verb: '动词', adj: '形容词', adv: '副词', particle: '助词', prep: '介词', conj: '连词', pron: '代词', num: '数词', classifier: '量词', intj: '叹词', onom: '拟声词', name: '名词' }; /* L4: 专有名词 (tên riêng/họ) là tiểu loại của 名词 theo ngữ pháp tiếng Trung; nhãn gốc 'name' vẫn giữ ở pos_label_raw */
      const XW_SKIP = {};
      const xwHas = (B, s) => !!(B.uv && B.uv[s.id] && isStr(B.uv[s.id].v) && B.uv[s.id].v.trim()) || !!(B.sv && B.sv[s.id] && isStr(B.sv[s.id].vi) && B.sv[s.id].vi.trim());
      const mapXw = (h, B, srid, flatRd) => {
        const rec = B.xw.rec, w = ensureWord(h, 'user', srid), sx = B.sx || {};
        const un = (reason, data) => P({ target_type: 'UNCLASSIFIED', origin: 'user', source_record_id: srid, review_reason: reason, data: Object.assign({ headword: h }, data) });
        (rec.s || []).forEach(s => { if (!s || !isStr(s.id)) return; const u = (B.uv || {})[s.id], a = (B.sv || {})[s.id];
          const viU = u && isStr(u.v) && u.v.trim(), viA = a && isStr(a.vi) && a.vi.trim();
          if (!viU && !viA) { if (s.src === 'usr' && Array.isArray(s.ex)) s.ex.forEach(e => { if (e && isStr(e.zh) && e.zh.trim()) un('example_no_sense', { field: 'xw.ex', value: stable(e) }); }); return; }
          const rd = isStr(s.rd) && s.rd.trim() ? s.rd.trim() : (s.src === 'usr' ? (flatRd || '') : '');
          if (!rd) { un('sense_reading_unknown', { field: 'xw.sense', value: stable({ id: s.id, vi: viU || viA, p: s.p, uv: u || null, sv: a || null }) }); return; }
          let pc = s.p && s.p !== 'unk' && (s.src !== 'cow' || s.ps === 'w') ? s.p : '', pOrigin = 'system'; /* L4: p của COW chỉ được dùng khi có căn cứ HSK (ps='w'); dữ liệu cũ/nhãn WordNet thì không */ if (!pc && u && isStr(u.pos) && u.pos) { pc = u.pos; pOrigin = 'user'; } if (!pc && a && isStr(a.pos) && a.pos) { pc = a.pos; pOrigin = 'ai'; }
          if (!pc) { un('pos_unknown', { field: 'xw.sense', value: stable({ id: s.id, vi: viU || viA }) }); return; }
          const rdId = ensureReading(h, rd, 'user', srid), code = SYNPOS[pc], pd = { headword: h, pos_label_raw: pc, pos_basis: s.p && s.p !== 'unk' && (s.src !== 'cow' || s.ps === 'w') ? 'syn_source' : 'learner_or_ai' }; if (code) pd.pos_code = code;
          const pid = P({ target_type: 'POS', origin: pOrigin, source_record_id: srid, parent_candidate_id: rdId, data: pd }); if (!code && !posReviewed[pid]) { posReviewed[pid] = true; openReview(st, pid, 'CANDIDATE', 'pos_code_unmapped', true); }
          const sd = { headword: h, sense_key: 'xw:' + s.id, gloss_vi: viU || viA, dict_sourced: true, vi_src: viU ? 'user' : 'ai' }; if (isStr(s.en) && s.en.trim()) sd.en = s.en.trim();
          const sid = P({ target_type: 'SENSE', origin: viU ? 'user' : 'ai', source_record_id: srid, parent_candidate_id: pid, data: sd });
          const exs = s.src === 'usr' ? (s.ex || []).map(e => ({ e, o: e && e.s === 'ai' ? 'ai' : 'user' })) : (Array.isArray(sx[s.id]) ? sx[s.id] : []).map(e => ({ e, o: e && e.usr ? 'user' : 'ai' }));
          exs.forEach((q, i) => { const e = q.e; if (e && isStr(e.zh) && e.zh.trim()) P({ target_type: 'EXAMPLE', origin: q.o, source_record_id: srid, parent_candidate_id: sid, data: { headword: h, sense_order: i + 1, zh: e.zh, py: e.py || '', vi: e.vi || '' } }); }); });
      };
      const mapCustomWord = (h, c, srid) => {
        const origin = 'user', w = ensureWord(h, origin, srid), pins = [];
        const pfold = pyKey, pk = [];
        [c.p].concat(Array.isArray(c.ps) ? c.ps : []).forEach(p => { if (isStr(p) && p.trim() && !pk.includes(pfold(p))) { pk.push(pfold(p)); pins.push(p.trim()); } }); /* biến thể chỉ khác khoảng trắng/hoa thường = cùng một âm đọc */
        const rids = pins.map(p => ensureReading(h, p, origin, srid));
        const hasDict = !!(c.dict && typeof c.dict === 'object' && Array.isArray(c.dict.pos) && c.dict.pos.length);
        const skipFlat = !!XW_SKIP[h];
        if (skipFlat) { if (isStr(c.note)) P({ target_type: 'NOTE', origin: 'user', source_record_id: srid, parent_candidate_id: w, data: { headword: h, target_type: 'WORD', text: c.note.trim() } }); return; } /* nội dung phẳng đã chuyển thành mục nghĩa 'usr' trong CW.xw (xAttachLegacy) → ánh xạ từ CW.xw, không lặp */
        if (hasDict) { mapDict(h, c, srid, w, rids); if (isStr(c.note)) P({ target_type: 'NOTE', origin: 'user', source_record_id: srid, parent_candidate_id: w, data: { headword: h, target_type: 'WORD', text: c.note.trim() } }); return; }
        /* Bản ghi phẳng có nhiều âm đọc (p + ps) KHÔNG có căn cứ nói từ loại/nghĩa thuộc âm đọc nào → không gắn vào âm đầu tiên, đưa vào danh sách xem xét */
        let posId = null, readingId = rids.length === 1 ? rids[0] : null;
        if (isStr(c.pos)) {
          if (readingId) { posId = P({ target_type: 'POS', origin: AIF(c, 'pos'), source_record_id: srid, parent_candidate_id: readingId, data: { headword: h, pos_label_raw: c.pos.trim() } });
            if (!posReviewed[posId]) { posReviewed[posId] = true; openReview(st, posId, 'CANDIDATE', 'pos_code_unmapped', true); } }
          else P({ target_type: 'UNCLASSIFIED', origin, source_record_id: srid, review_reason: rids.length > 1 ? 'pos_reading_ambiguous' : 'pos_no_reading', data: { headword: h, field: 'pos', value: c.pos } });
        }
        const sensesOut = [];
        const addSense = (vi, key) => { if (!isStr(vi)) return null;
          if (!posId) { P({ target_type: 'UNCLASSIFIED', origin, source_record_id: srid, review_reason: 'ov_vi_no_sense', data: { headword: h, field: key === 's1' ? 'vi' : 'sen.' + key, value: vi } }); return null; }
          const id = P({ target_type: 'SENSE', origin: AIF(c, 'vi'), source_record_id: srid, parent_candidate_id: posId, data: { headword: h, sense_key: key, gloss_vi: vi.trim() } }); sensesOut.push(id); return id; };
        const s1 = addSense(c.vi, 's1');
        const ex = (arr, parent, field) => (Array.isArray(arr) ? arr : []).forEach((e, i) => { if (!e || typeof e !== 'object' || !(isStr(e.zh) || isStr(e.py) || isStr(e.vi))) return;
          if (!parent) { P({ target_type: 'UNCLASSIFIED', origin, source_record_id: srid, review_reason: 'example_no_sense', data: { headword: h, field, value: stable(e) } }); return; }
          P({ target_type: 'EXAMPLE', origin: AIF(c, 'ex'), source_record_id: srid, parent_candidate_id: parent, data: { headword: h, sense_order: i + 1, zh: e.zh || '', py: e.py || '', vi: e.vi || '' } }); });
        ex(c.ex, s1, 'ex');
        (Array.isArray(c.sen) ? c.sen : []).forEach((x, i) => { if (!x || typeof x !== 'object') return; const sid = addSense(x.vi, 's' + (i + 2));
          if (isStr(x.zh) || isStr(x.py) || isStr(x.evi)) ex([{ zh: x.zh, py: x.py, vi: x.evi }], sid, 'sen.' + (i + 2) + '.example'); });
        if (isStr(c.note)) P({ target_type: 'NOTE', origin, source_record_id: srid, parent_candidate_id: w, data: { headword: h, target_type: 'WORD', text: c.note.trim() } });
      };
      const quarantine = (key, reason, payload) => { st.quarantine.push({ key, reason, payload: stable(payload), batch: b.id }); rep.quarantined++; rep.keys[key].quarantined++; rep.keys[key].accounted++; };
      for (const key of Object.keys(snapshot).sort()) {
        const raw = snapshot[key]; captureLegacy(st, 'localStorage', key, raw, b.id);
        rep.keys[key] = { seen: 0, accounted: 0, candidates: 0, raw_only: 0, quarantined: 0 };
        let o; try { o = typeof raw === 'string' ? JSON.parse(raw) : raw; } catch (e) { rep.keys[key].seen++; quarantine(key, 'JSON hỏng', raw); continue; }
        const K = rep.keys[key], before = () => rep.candidates;
        if (key === 'hanziai.v1' && o && Array.isArray(o.words)) {
          o.words.forEach((w, i) => { K.seen++; if (!w || !isStr(w.h)) { quarantine(key, 'S.words[' + i + '] thiếu h', w); return; }
            const srid = addSourceRecord(st, 'user-input', 'S.words:' + (w.id || w.h), w, b.id), n0 = before();
            if (isStr(w.p)) ensureReading(w.h, w.p, 'user', srid); else ensureWord(w.h, 'user', srid);
            if (isStr(w.m)) { P({ target_type: 'UNCLASSIFIED', origin: w.mai ? 'ai' : 'user', source_record_id: srid, review_reason: 'meaning_no_sense', data: { headword: w.h, field: 'm', value: w.m } }); }
            K.candidates += before() - n0; K.accounted++; });
        } else if (key === 'hanziai.custom.v1' && o && o.words && typeof o.words === 'object') {
          for (const h of Object.keys(o.xw || {})) { const x = o.xw[h]; if (x && typeof x === 'object' && !x.sup && x.rec && Array.isArray(x.rec.s) && x.rec.s.some(z => z && z.src === 'usr' && xwHas({ uv: (o.uv || {})[h], sv: (o.sv || {})[h] }, z))) XW_SKIP[h] = 1; }
          for (const h of Object.keys(o.words)) { K.seen++; const c = o.words[h]; if (!c || typeof c !== 'object' || c.h !== h || !isStr(h)) { quarantine(key, 'custom.words[' + h + '] không hợp lệ', c); continue; }
            const srid = addSourceRecord(st, 'user-input', 'CW.words:' + h, c, b.id), n0 = before();
            mapCustomWord(h, c, srid);
            K.candidates += before() - n0; K.accounted++; }
          for (const h of Object.keys(o.xw || {})) { const x = o.xw[h]; if (!x || typeof x !== 'object' || x.sup || !x.rec || !Array.isArray(x.rec.s) || !isStr(h)) continue;
            const B = { xw: x, uv: (o.uv || {})[h] || null, sv: (o.sv || {})[h] || null, sx: (o.sx || {})[h] || null }; if (!x.rec.s.some(z => z && isStr(z.id) && (xwHas(B, z) || (z.src === 'usr' && Array.isArray(z.ex) && z.ex.length)))) continue;
            const srid = addSourceRecord(st, 'user-input', 'CW.xw:' + h, B, b.id), n0 = before(), cw = (o.words || {})[h] || {}, pk = [], pins = []; [cw.p].concat(Array.isArray(cw.ps) ? cw.ps : []).forEach(p => { if (isStr(p) && p.trim() && !pk.includes(pyKey(p))) { pk.push(pyKey(p)); pins.push(p.trim()); } });
            mapXw(h, B, srid, pins.length === 1 ? pins[0] : ''); K.candidates += before() - n0; }
          for (const h of Object.keys(o.ov || {})) { const ov = o.ov[h]; K.seen++; if (!ov || typeof ov !== 'object') { quarantine(key, 'custom.ov[' + h + '] không hợp lệ', ov); continue; }
            const srid = addSourceRecord(st, 'user-input', 'CW.ov:' + h, ov, b.id), n0 = before(); let raw1 = false;
            if (isStr(ov.p)) ensureReading(h, ov.p, 'user', srid);
            for (const f of Object.keys(ov)) { if (f === 'p' || !isStr(ov[f])) continue;
              if (f === 'topic' || f === 'more') { K.raw_only++; rep.raw_only++; raw1 = true; continue; } /* R-01, R-02: không vào schema; còn trong RAW_LEGACY */
              ensureWord(h, 'user', srid);
              P({ target_type: 'UNCLASSIFIED', origin: 'user', source_record_id: srid, review_reason: f === 'vi' ? 'ov_vi_no_sense' : 'ov_field_unmapped', data: { headword: h, field: f, value: ov[f] } }); }
            K.candidates += before() - n0; if (before() > n0 || raw1) K.accounted++; else { K.raw_only++; rep.raw_only++; K.accounted++; } }
        } else { K.seen++; K.accounted++; K.raw_only++; rep.raw_only++; }
      }
      st.migLog.push({ id: 'mig_' + (st.migLog.length + 1), batch: b.id, at: now(), kind: 'dry-run', candidates: rep.candidates, quarantined: rep.quarantined, raw_only: rep.raw_only });
    });
    st.fp = st.fp || {}; try { const cu = JSON.parse(snapshot['hanziai.custom.v1'] || 'null') || {}, sw = (JSON.parse(snapshot['hanziai.v1'] || 'null') || {}).words || [], hs = {};
      Object.values(st.cand).forEach(c => { if (c.data && c.data.headword) hs[c.data.headword] = 1; }); Object.keys(hs).forEach(h => { st.fp[h] = fpOf(h, cu, sw); }); } catch (e) { /* không dựng được dấu vân tay → từ sẽ hiển thị theo kho cũ */ }
    /* đối chiếu số lượng (10.5): mỗi bản ghi đọc được = tạo Candidate hoặc raw_only hoặc cách ly */
    rep.reconciled = Object.values(rep.keys).every(k => k.seen === k.accounted);
    return { store: st, report: rep };
  }
  /* trình duyệt: đọc mọi khóa hanzi*, không ghi khóa cũ. persist=true mới ghi khóa mới STORE_KEY */
  function dryRunFromStorage(storage, opts) {
    opts = opts || {}; const snap = {};
    for (let i = 0; i < storage.length; i++) { const k = storage.key(i); if (/^hanzi/.test(k) && k !== STORE_KEY) snap[k] = storage.getItem(k); }
    let st = null; try { const r = storage.getItem(STORE_KEY); if (r) st = JSON.parse(r); } catch (e) { st = null; }
    const res = dryRun(snap, { store: st || undefined });
    res.persisted = false;
    if (opts.persist) { try { storage.setItem(STORE_KEY, JSON.stringify(res.store)); res.persisted = true; } catch (e) { res.persist_error = 'quota'; } }
    return res;
  }
  /* ---------- WP-6: manifest bản xuất; phân biệt dữ liệu cá nhân (không bao giờ xuất công khai) và dữ liệu nguồn (theo lớp B4) ---------- */
  /* in_backup: theo đọc mã đường #exp (mục B5-WP6). 'not_in_backup' không có nghĩa là mất khi xóa: chỉ là chưa nằm trong file sao lưu. */
  const PERSONAL_KEYS = [
    ['hanziai.v1', 'yes'], ['hanziai.custom.v1', 'yes'], ['hanziai.lookup.v1', 'yes'], ['hanziai.listen.v1', 'yes'], ['hanziai.study.v1', 'yes'],
    ['hanziai.sets.v1', 'export_only_not_restorable'], ['hanzi.grammar.personal.v1', 'separate_file'], ['hanziai.translation.v1', 'yes'],
    ['hanziai.cau.progress.v1', 'yes'], ['hanziai.cau.history.v1', 'yes'], ['hanziai.translation.ai.v1', 'not_in_backup'], ['hanziai.copy.v1', 'not_in_backup'],
    ['hanziai.compare.v1', 'not_in_backup'], ['hanziai.grammar.progress.v1', 'not_in_backup'], ['hanziai.streak.v1', 'not_in_backup'], ['hanziai.hz.pending.v1', 'not_in_backup'],
    ['hanziai.hz.last', 'not_in_backup'], ['hanziai.viewsrc.v1', 'not_in_backup'], ['hanziai.theme', 'not_in_backup'], ['hanziai.auto.ai', 'not_in_backup'],
    ['hanziai.rename.v1', 'not_in_backup'], ['hanziai.canon.v1', 'regenerable']];
  const DATA_FILES = [
    ['cedict-zh.js', ['cc-cedict']], ['hsk-data.js', ['hsk30-list']], ['hsk-vi.js', ['ui-unsourced']], ['hsk-detail.js', ['hsk30-list', 'cc-cedict']],
    ['hz-data.js', ['cc-cedict', 'hsk30-list', 'zdic', 'ai-generated']], ['hz-mmah.js', ['mmah']], ['hz-unihan.js', ['unihan']], ['hz-ids.js', ['cjkvi-ids']],
    ['hz-hv.js', ['thieu-chuu-hv']], ['hz-hv-meta.js', ['thieu-chuu-hv']], ['kaikki-dict.js', ['wiktionary-kaikki']], ['cow-dict.js', ['cow']],
    ['tr-src-flores.js', ['flores']], ['tr-src-tatoeba.js', ['tatoeba']], ['listen-data.js', ['everflow-mandarin']],
    ['hsk-grammar.js', ['cgw', 'ai-generated']], ['hsk-grammar-official.js', ['cgw', 'ai-generated']], ['hsk-grammar-gen.js', ['cgw', 'ai-generated']], ['hsk-grammar-auth.js', ['cgw', 'ai-generated']],
    ['grammar-compare.js', ['ui-unsourced']], ['grammar-own.js', ['user-input']], ['cau/cau-pos-ud.js', ['ud-chinese-gsdsimp']]];
  /* tệp được nạp nhưng nguồn chưa được phân loại trong B4: không đoán; mặc định U và bị chặn khỏi bản xuất công khai */
  const UNCLASSIFIED = ['cau/cau-annot.js', 'cau/cau-content.js', 'cau/cau-lessons.js', 'cau/cau-module.js', 'cau/cau-parser.js', 'cau/cau-pos-closed.js', 'hsk-ai.js', 'hsk-check-data.js', 'hsk-check.js', 'hsk-exam.js', 'hsk-gloss-vi.js', 'hsk-t-hsk1.js', 'hz-course.js', 'hz-cur-content.js', 'hz-cur-engine.js', 'hz-extra.js', 'hz-liushu.js', 'hz-vi.js', 'hz-vocab-index.js', 'speak-theory.js', 'syn/syn-extra.js', 'syn/syn-py-display.js', 'syn/syn-x.js', 'topics-index.js', 'tr-bank.js', 'tr-meta.js'];
  const worst = ids => ids.reduce((c, id) => { if (id === 'user-input') return c; const k = SRC_CLASS[id] || 'U'; return c === null || RANK[k] > RANK[c] ? k : c; }, null);
  function manifest() {
    return {
      manifest_version: 1, note: 'Lớp giấy phép chỉ phản ánh bảng B4; không phải kết luận pháp lý. Giữ dữ liệu trong ứng dụng cá nhân không đồng nghĩa với xác nhận quyền phân phối.',
      personal_keys: PERSONAL_KEYS.map(([key, b]) => ({ key, privacy_scope: 'personal', public_export: 'never', in_backup: b })),
      data_files: DATA_FILES.map(([file, src]) => ({ file, source_ids: src, licence_class: worst(src), unverified_source: src.filter(x => (SRC_CLASS[x] || 'U') === 'U'), public_export: worst(src) === 'A' ? 'eligible' : 'blocked_until_reviewed' })),
      unclassified_files: UNCLASSIFIED.map(file => ({ file, licence_class: 'U', public_export: 'blocked_until_reviewed', reason: 'chưa phân loại nguồn' }))
    };
  }
  /* Cổng xuất công khai (B4 mục 5): chỉ áp dụng cho bản xuất do người dùng tạo; không chặn ứng dụng, không xóa dữ liệu. */
  function publicExportCheck(m) {
    m = m || manifest(); const blocked = [], allowed = [];
    m.personal_keys.forEach(k => blocked.push({ item: k.key, reason: 'privacy_scope=personal' }));
    m.data_files.forEach(f => (f.public_export === 'eligible' ? allowed : blocked).push(f.public_export === 'eligible' ? f.file : { item: f.file, reason: 'licence_class=' + f.licence_class + (f.licence_class === 'C' ? ' (cần kiểm tra điều kiện ghi công/chia sẻ tương tự)' : '') }));
    (m.unclassified_files || []).forEach(f => blocked.push({ item: f.file, reason: f.reason }));
    return { allowed, blocked };
  }
  /* ---------- B6: kho Canonical "đang chạy" (chỉ khi được gắn tường minh; mặc định KHÔNG có → liveRevision()=null, linkState()=null) ---------- */
  let LIVE = null;
  const attach = st => { LIVE = st || null; return !!LIVE; }, detach = () => { LIVE = null; };
  const liveRevision = () => (LIVE ? LIVE.rev : null);
  /* G2-8/G2-T4: trạng thái liên kết của tham chiếu văn bản (từ, cách đọc) của phiên học; chỉ ĐỌC, không đổi phiên.
     'retired_target' khi WORD/READING đích đã retire; 'merged' khi có LINEAGE kind=merge từ đích; null khi bình thường hoặc không xác định (không đoán). */
  function linkState(headword, pinyin) {
    if (!LIVE) return null;
    const ents = Object.values(LIVE.canon), w = ents.find(x => x.type === 'WORD' && x.fields.headword === headword && !x.retired_at) || ents.find(x => x.type === 'WORD' && x.fields.headword === headword);
    if (!w) return null;
    const merged = id => LIVE.lineage.some(l => l.from_id === id && l.kind === 'merge');
    if (w.retired_at) return merged(w.id) ? 'merged' : 'retired_target';
    if (pinyin) { const rs = ents.filter(x => x.type === 'READING' && x.word_id === w.id && x.fields.pinyin_raw === pinyin); if (rs.length && rs.every(r => r.retired_at)) return merged(rs[0].id) ? 'merged' : 'retired_target'; }
    return null;
  }

  /* =====================================================================
     B8 – chuẩn hóa theo QUY TẮC (có căn cứ) + hiển thị. Mọi thay đổi chỉ do NGƯỜI kích hoạt (actor human); không migration, không ghi kho cũ.
     Không chắc ⇒ giữ nguyên Candidate/Raw và để REVIEW mở. ===================================================== */
  const fold = x => String(x == null ? '' : x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase().replace(/[.\s]+/g, ' ').trim();
  /* Bảng đóng, lấy từ chính danh sách từ loại của app (POSL/POS_VI): khớp NGUYÊN nhãn mới được dùng; nhãn ghép ("danh từ, động từ") không khớp ⇒ giữ để xem xét */
  const POS_CODES = { 'danh tu': '名词', noun: '名词', n: '名词', '名词': '名词', 'dong tu': '动词', verb: '动词', v: '动词', '动词': '动词', 'tinh tu': '形容词', adj: '形容词', adjective: '形容词', '形容词': '形容词',
    'pho tu': '副词', adv: '副词', adverb: '副词', '副词': '副词', 'dai tu': '代词', pron: '代词', pronoun: '代词', '代词': '代词', 'luong tu': '量词', measure: '量词', classifier: '量词', '量词': '量词',
    'gioi tu': '介词', prep: '介词', preposition: '介词', '介词': '介词', 'lien tu': '连词', conj: '连词', conjunction: '连词', '连词': '连词', 'tro tu': '助词', particle: '助词', '助词': '助词',
    'than tu': '叹词', interj: '叹词', interjection: '叹词', '叹词': '叹词', 'so tu': '数词', num: '数词', numeral: '数词', '数词': '数词', 'tu tuong thanh': '拟声词', '拟声词': '拟声词' };
  const posCodeOf = label => POS_CODES[fold(label)] || null;
  /* B8: khóa so sánh Pinyin. Chỉ gộp khi CHẮC CHẮN cùng cách đọc: khác hoa/thường, khoảng trắng, dấu ' - ·, u:/v = ü, số thanh (ni3) = dấu thanh (nǐ). Khác thanh/âm tiết thì KHÔNG gộp. */
  const TONES = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', 'ü': 'ǖǘǚǜ' };
  const pyKey = p => { let s = String(p == null ? '' : p).normalize('NFC').toLowerCase().replace(/u:/g, 'ü').replace(/v/g, 'ü');
    s = s.replace(/([a-zü]+)([1-5])/g, (m, syl, t) => { if (t === '5') return syl; const v = syl.includes('a') ? 'a' : syl.includes('e') ? 'e' : syl.includes('ou') ? 'o' : [...syl].reverse().find(ch => 'aeiouü'.includes(ch)); if (!v) return syl; const i = syl.lastIndexOf(v); return syl.slice(0, i) + TONES[v][+t - 1] + syl.slice(i + 1); });
    return s.replace(/[\s'’·\-]+/g, '').normalize('NFC'); };
  const nGloss = x => String(x == null ? '' : x).normalize('NFC').replace(/\s+/g, ' ').trim().toLowerCase().replace(/[.;,。；，]+$/, '');
  const isHuman = a => a && a.kind === 'human' && a.by;
  const kidsOf = (st, id) => Object.values(st.cand).filter(c => c.parent_candidate_id === id);
  function recKind(c) { const m = String(c.source_record_id || '').match(/\|(S\.words|CW\.words|CW\.ov):/); return m ? m[1] : null; }
  function openRevOf(st, id, reason) { return Object.values(st.review).filter(r => r.target_id === id && r.status === 'open' && (!reason || r.reason === reason)); }
  /* chỉ đọc: đếm việc quy tắc sẽ làm và phần để lại xem xét */
  function normalizePlan(st) {
    const P = { pos_exact: 0, pos_left: 0, pos_left_labels: {}, sense_from_record: 0, ov_edit_primary: 0, unclassified_left: {}, dup_sense: 0, dup_example: 0, reading_format: 0 };
    const C = Object.values(st.cand), byWordReading = {};
    C.filter(c => c.target_type === 'READING' && c.promotion_state === 'candidate').forEach(c => { (byWordReading[c.data.headword] = byWordReading[c.data.headword] || []).push(c); });
    for (const c of C) {
      if (c.promotion_state !== 'candidate') continue;
      if (c.target_type === 'POS' && openRevOf(st, c.id, 'pos_code_unmapped').length) { if (posCodeOf(c.data.pos_label_raw)) P.pos_exact++; else { P.pos_left++; const k = String(c.data.pos_label_raw).slice(0, 30); P.pos_left_labels[k] = (P.pos_left_labels[k] || 0) + 1; } }
      if (c.target_type === 'READING' && c.data.pinyin_raw !== String(c.data.pinyin_raw).normalize('NFC').replace(/\s+/g, ' ').trim()) P.reading_format++;
      if (c.target_type === 'UNCLASSIFIED') { const r = (openRevOf(st, c.id)[0] || {}).reason, one = (byWordReading[c.data.headword] || []).length === 1;
        if ((r === 'meaning_no_sense' || r === 'ov_vi_no_sense') && one && c.data.field !== undefined) { if (recKind(c) === 'CW.ov') P.ov_edit_primary++; else P.sense_from_record++; } else P.unclassified_left[r || '?'] = (P.unclassified_left[r || '?'] || 0) + 1; }
    }
    const seen = {}; C.filter(c => c.target_type === 'SENSE' && c.promotion_state === 'candidate').forEach(c => { const k = c.parent_candidate_id + '|' + nGloss(c.data.gloss_vi); if (seen[k]) P.dup_sense++; else seen[k] = 1; });
    const seenE = {}; C.filter(c => c.target_type === 'EXAMPLE' && c.promotion_state === 'candidate').forEach(c => { const k = c.parent_candidate_id + '|' + c.data.zh + '|' + c.data.py; if (seenE[k]) P.dup_example++; else seenE[k] = 1; });
    return P;
  }
  /* NGƯỜI duyệt quy tắc rồi áp dụng (một giao dịch; lỗi ⇒ kho giữ nguyên). Không xóa: chỉ đổi trạng thái/bổ sung Candidate. */
  function normalizeApply(st, actor) {
    if (!isHuman(actor)) throw new Error('Chỉ người dùng (human) mới áp dụng quy tắc chuẩn hóa');
    const rep = { pos_coded: 0, reading_formatted: 0, sense_created: 0, ov_edited: 0, dup_sense_rejected: 0, dup_example_rejected: 0 };
    txn(st, () => {
      const C0 = Object.values(st.cand);
      for (const c of C0) if (c.promotion_state === 'candidate' && c.target_type === 'READING') { const f = String(c.data.pinyin_raw).normalize('NFC').replace(/\s+/g, ' ').trim(); if (f !== c.data.pinyin_raw) { c.data.pinyin_orig = c.data.pinyin_raw; c.data.pinyin_raw = f; c.data.normalized_by = 'R-RD-1'; rep.reading_formatted++; } }
      for (const c of C0) if (c.promotion_state === 'candidate' && c.target_type === 'POS') for (const r of openRevOf(st, c.id, 'pos_code_unmapped')) { const code = posCodeOf(c.data.pos_label_raw); if (!code) continue; c.data.pos_code = code; c.data.normalized_by = 'R-POS-1'; closeReview(st, r.id, actor); rep.pos_coded++; }
      const readingOf = {}; Object.values(st.cand).filter(c => c.target_type === 'READING' && c.promotion_state === 'candidate').forEach(c => { (readingOf[c.data.headword] = readingOf[c.data.headword] || []).push(c); });
      const posOf = rd => Object.values(st.cand).find(c => c.target_type === 'POS' && c.parent_candidate_id === rd.id && c.promotion_state === 'candidate');
      for (const c of C0) {
        if (c.promotion_state !== 'candidate' || c.target_type !== 'UNCLASSIFIED') continue;
        const rv = openRevOf(st, c.id)[0]; if (!rv || !['meaning_no_sense', 'ov_vi_no_sense'].includes(rv.reason) || typeof c.data.value !== 'string' || !c.data.value.trim()) continue;
        const rds = readingOf[c.data.headword] || []; if (rds.length !== 1) continue;
        if (Object.values(st.cand).some(x => x.target_type === 'SENSE' && x.data.dict_sourced && x.data.headword === c.data.headword && x.promotion_state !== 'rejected')) continue; /* từ đã có cấu trúc dict: không thêm POS 'Khác' từ trường phẳng */ const rd = rds[0], kind = recKind(c), val = c.data.value.trim();
        let pos = posOf(rd);
        if (kind === 'CW.ov') { /* giá trị người dùng đã sửa = giá trị chính; giá trị cũ giữ ở gloss_vi_source */
          const s1 = pos && Object.values(st.cand).find(x => x.target_type === 'SENSE' && x.parent_candidate_id === pos.id && x.data.sense_key === 's1' && x.promotion_state === 'candidate');
          if (s1) { if (nGloss(s1.data.gloss_vi) !== nGloss(val)) { s1.data.gloss_vi_source = s1.data.gloss_vi; s1.data.gloss_vi = val; s1.data.edited_by_user = true; s1.data.normalized_by = 'R-OV-1'; } }
          else if (!pos) { pos = propose(st, { target_type: 'POS', origin: 'system', source_record_id: c.source_record_id, parent_candidate_id: rd.id, data: { headword: c.data.headword, pos_code: '其他', pos_basis: 'unspecified', normalized_by: 'R-SENSE-1' } }); propose(st, { target_type: 'SENSE', origin: 'user', source_record_id: c.source_record_id, parent_candidate_id: pos, data: { headword: c.data.headword, sense_key: 's1', gloss_vi: val, edited_by_user: true, normalized_by: 'R-OV-1' } }); }
          else continue; rep.ov_edited++;
        } else {
          if (!pos) pos = propose(st, { target_type: 'POS', origin: 'system', source_record_id: c.source_record_id, parent_candidate_id: rd.id, data: { headword: c.data.headword, pos_code: '其他', pos_basis: 'unspecified', normalized_by: 'R-SENSE-1' } }); else pos = pos.id;
          propose(st, { target_type: 'SENSE', origin: c.origin === 'ai' ? 'ai' : 'user', source_record_id: c.source_record_id, parent_candidate_id: pos, data: { headword: c.data.headword, sense_key: 's1', gloss_vi: val, normalized_by: 'R-SENSE-1' } }); rep.sense_created++;
        }
        closeReview(st, rv.id, actor); c.promotion_state = 'superseded'; c.superseded_by_rule = kind === 'CW.ov' ? 'R-OV-1' : 'R-SENSE-1'; c.decided_by = actor.by; c.decided_at = now();
      }
      const seen = {}; Object.values(st.cand).filter(c => c.target_type === 'SENSE' && c.promotion_state === 'candidate').forEach(c => { const k = c.parent_candidate_id + '|' + nGloss(c.data.gloss_vi); if (seen[k]) { const keep = st.cand[seen[k]]; if (c.data.en && !String(keep.data.en || '').split('; ').includes(c.data.en)) keep.data.en = keep.data.en ? keep.data.en + '; ' + c.data.en : c.data.en; /* giữ phần tiếng Anh phân biệt; bản trùng vẫn còn ở trạng thái rejected, không xóa */ reject(st, c.id, actor, 'duplicate_of:' + seen[k]); rep.dup_sense_rejected++; } else seen[k] = c.id; });
      const seenE = {}; Object.values(st.cand).filter(c => c.target_type === 'EXAMPLE' && c.promotion_state === 'candidate').forEach(c => { const k = c.parent_candidate_id + '|' + c.data.zh + '|' + c.data.py; if (seenE[k]) { reject(st, c.id, actor, 'duplicate_of:' + seenE[k]); rep.dup_example_rejected++; } else seenE[k] = c.id; });
      st.migLog.push({ id: 'mig_' + (st.migLog.length + 1), kind: 'normalize-rules', by: actor.by, at: now(), rules: ['R-RD-1', 'R-POS-1', 'R-SENSE-1', 'R-OV-1', 'R-DUP-1'], rep });
    });
    return rep;
  }
  /* mục đủ điều kiện duyệt hàng loạt: không có REVIEW blocking mở, cha cũng đủ điều kiện (hoặc đã promote), không UNCLASSIFIED, POS phải có mã */
  function eligible(st) {
    const memo = {}, ok = id => { if (id in memo) return memo[id]; const c = st.cand[id]; memo[id] = false; if (!c) return false;
      if (c.promotion_state === 'promoted') return memo[id] = true;
      if (c.promotion_state !== 'candidate' && c.promotion_state !== 'ready') return false;
      if (c.target_type === 'UNCLASSIFIED' || c.origin === 'ai' || needsReview(st, id)) return false; if (c.target_type === 'POS' && !c.data.pos_code) return false;
      if (c.parent_candidate_id && !ok(c.parent_candidate_id)) return false; return memo[id] = true; };
    return Object.values(st.cand).filter(c => (c.promotion_state === 'candidate' || c.promotion_state === 'ready') && ok(c.id)).map(c => c.id);
  }
  function bulkPromote(st, actor) {
    if (!isHuman(actor)) throw new Error('Chỉ người dùng (human) mới duyệt hàng loạt');
    const ids = eligible(st), depth = id => { let d = 0, c = st.cand[id]; while (c && c.parent_candidate_id) { d++; c = st.cand[c.parent_candidate_id]; } return d; };
    ids.sort((a, b) => depth(a) - depth(b));
    return txn(st, () => { ids.forEach(id => { if (st.cand[id].promotion_state === 'candidate') setReady(st, id, actor); }); return promote(st, ids, actor); });
  }
  /* ---- hiển thị: mô hình D của renderer tra cứu (l2DictView), dựng từ Canonical đã duyệt; giá trị đã sửa (fields hiện tại) là giá trị chính ---- */
  let IDX = { rev: -1, w: {}, pend: {}, ok: {} };
  function index() { if (!LIVE) return {}; if (IDX.rev === LIVE.rev) return IDX.w; const w = {}, pend = {}; Object.values(LIVE.canon).forEach(e => { if (e.type === 'WORD' && !e.retired_at) w[e.fields.headword] = e.id; });
    Object.values(LIVE.cand).forEach(c => { if ((c.promotion_state === 'candidate' || c.promotion_state === 'ready') && c.data && c.data.headword) pend[c.data.headword] = (pend[c.data.headword] || 0) + 1; }); IDX = { rev: LIVE.rev, w, pend, ok: {} }; return w; }
  /* Chỉ dùng Canonical để hiển thị khi TỪ ĐÃ HOÀN TẤT: có nghĩa, và không còn Candidate nào của từ đó đang chờ (nếu còn, hiển thị kho cũ để không giấu thông tin); mọi cách đọc phải có từ loại+nghĩa */
  /* Từ đã bị sửa/thêm ở kho cũ sau khi dựng Canonical → hiển thị kho cũ (không che bản sửa của người dùng) */
  function fresh(h) { if (!FRESH) return true; const now = FRESH(h); if (LIVE.fp && h in LIVE.fp) return LIVE.fp[h] === now; return now === fpOf(h, null, null); }
  function hasWord(h) { if (!LIVE || !index()[h]) return false; if (IDX.pend[h]) return false; if (!fresh(h)) return false; if (!(h in IDX.ok)) { const d = toDict(h); IDX.ok[h] = !!(d && d.pos.length && d.readings.every(r => d.pos.some(p => p.rid === r.id))); } return IDX.ok[h]; }
  /* Độ phủ của một kho: bao nhiêu từ hiển thị đầy đủ từ Canonical (không đổi kho đang gắn). */
  function coverage(st) { const prevL = LIVE, prevF = FRESH; LIVE = st; FRESH = null; IDX = { rev: -1, w: {}, pend: {}, ok: {} };
    try { const ws = Object.values(st.canon).filter(e => e.type === 'WORD' && !e.retired_at).map(e => e.fields.headword); const heads = {}; Object.values(st.cand).forEach(c => { if (c.data && c.data.headword) heads[c.data.headword] = 1; });
      const complete = ws.filter(h => hasWord(h)).length; return { words: Object.keys(heads).length, canonWords: ws.length, complete, left: Object.keys(heads).length - complete, pending: Object.values(st.cand).filter(c => c.promotion_state === 'candidate').length, review: Object.values(st.review).filter(r => r.status === 'open').length };
    } finally { LIVE = prevL; FRESH = prevF; IDX = { rev: -1, w: {}, pend: {}, ok: {} }; } }
  /* Dựng kho Canonical từ ảnh chụp dữ liệu cũ (đọc, không ghi kho cũ): dựng Candidate → chuẩn hóa theo quy tắc → duyệt hàng loạt mục đủ điều kiện (không gồm AI/chưa phân loại/từ loại chưa rõ). actor phải là người. */
  function prepare(snapshot, actor) { const r = dryRun(snapshot); const st = r.store; normalizeApply(st, actor); bulkPromote(st, actor); const inv = validate(st); return { store: st, report: r.report, cov: coverage(st), invalid: inv.length }; }
  function toDict(h, st) {
    st = st || LIVE; if (!st) return null; const wid = (st === LIVE ? index() : Object.values(st.canon).reduce((a, e) => (e.type === 'WORD' && !e.retired_at && (a[e.fields.headword] = e.id), a), {}))[h]; if (!wid) return null;
    const E = Object.values(st.canon).filter(e => !e.retired_at && e.word_id === wid || e.id === wid).sort((a, b) => a.id < b.id ? -1 : 1);
    const D = { readings: [], pos: [], cls: [], use: [], syn: [], ant: [], col: [], rel: [] }, rid = {}, pid = {}, sid = {}; let note = '', minQ = 2; const Q = { proposed: 0, reviewed: 1, verified: 2 };
    E.forEach(e => { minQ = Math.min(minQ, Q[e.quality_state] == null ? 0 : Q[e.quality_state]); });
    E.filter(e => e.type === 'READING').forEach(e => { const p = String(e.fields.pinyin_raw || '').trim(); if (p && !D.readings.some(r => pyKey(r.p) === pyKey(p))) { rid[e.id] = 'r' + (D.readings.length + 1); D.readings.push({ id: rid[e.id], p }); } else if (p) { const x = D.readings.find(r => pyKey(r.p) === pyKey(p)); rid[e.id] = x.id; } });
    E.filter(e => e.type === 'POS').forEach(e => { if (!rid[e.reading_id]) return; const p = { id: 'p_' + e.id, t: e.fields.pos_code || '其他', rid: rid[e.reading_id], s: [] }; pid[e.id] = p; D.pos.push(p); });
    E.filter(e => e.type === 'SENSE').forEach(e => { const p = pid[e.pos_id]; const vi = String(e.fields.gloss_vi || '').trim(); const dup = p && p.s.find(x => nGloss(x.vi) === nGloss(vi)); if (dup) { if (e.fields.en && !String(dup.en || '').split('; ').includes(e.fields.en)) dup.en = dup.en ? dup.en + '; ' + e.fields.en : e.fields.en; return; } if (!p || !vi) return; const s = { id: 's_' + e.id, vi, ex: [] }; if (e.fields.gloss_vi_source) s.old = e.fields.gloss_vi_source;
      ['en', 'zhdef', 'expl', 'nuance', 'diff'].forEach(k => { if (e.fields[k]) s[k] = e.fields[k]; }); if (e.fields.py_note) s.py = e.fields.py_note; if (e.fields.unsure) s.unsure = 1; sid[e.id] = s; p.s.push(s); });
    const uid = {}, cid = {};
    E.filter(e => e.type === 'USE').forEach(e => { const u = { id: 'u_' + e.id, k: e.fields.kind === 'grammar' ? 'grammar' : 'usage', title: e.fields.title || '', expl: e.fields.expl || '', ex: [], scope: rid[e.reading_id] || 'word' };
      if (e.scope_sense_id) { if (!sid[e.scope_sense_id]) return; u.scope = sid[e.scope_sense_id].id; } else if (rid[e.reading_id] && D.readings.length === 1) u.scope = 'word'; uid[e.id] = u; D.use.push(u); });
    E.filter(e => e.type === 'CLASSIFIER' && e.fields.zh).forEach(e => { let sc = 'word'; if (e.scope_sense_id) { if (!sid[e.scope_sense_id]) return; sc = sid[e.scope_sense_id].id; } else if (e.scope_reading_id) { if (!rid[e.scope_reading_id]) return; sc = D.readings.length === 1 ? 'word' : rid[e.scope_reading_id]; }
      const x = { id: 'c_' + e.id, zh: e.fields.zh, py: e.fields.py || '', vi: e.fields.vi || '', nouns: e.fields.nouns || '', scope: sc, ex: [] }; cid[e.id] = x; D.cls.push(x); });
    E.filter(e => e.type === 'EXAMPLE').forEach(e => { const s = sid[e.parent_sense_id] || uid[e.parent_use_id] || cid[e.parent_classifier_id]; if (s && e.fields.zh && !s.ex.some(x => x.zh === e.fields.zh && x.py === (e.fields.py || ''))) s.ex.push({ zh: e.fields.zh, py: e.fields.py || '', vi: e.fields.vi || '' }); });
    E.filter(e => e.type === 'NOTE' && e.fields.text).forEach(e => { note = note ? note + '\n' + e.fields.text : e.fields.text; });
    const rmap = { synonym: 'syn', antonym: 'ant', collocation: 'col', related: 'rel' };
    E.filter(e => e.type === 'RELATION' && rmap[e.fields.relation_type] && e.fields.target_text).forEach(e => { const L = D[rmap[e.fields.relation_type]]; if (!L.includes(e.fields.target_text)) L.push(e.fields.target_text); });
    D.pos = D.pos.filter(p => p.s.length); D.note = note; D.quality = minQ === 2 ? 'verified' : minQ === 1 ? 'reviewed' : 'proposed';
    return D;
  }

  return { prepare, coverage, pyKey, fpOf, setFreshness, normalizePlan, normalizeApply, eligible, bulkPromote, toDict, hasWord, posCodeOf, attach, detach, linkState, manifest, publicExportCheck, STORE_KEY, TYPES, SRC_CLASS, sha256, newStore, batch, captureLegacy, addSourceRecord, openReview, closeReview, needsReview, propose, setReady, reject, uiLabel, promote, edit, retire, setQuality, effectiveClass, validate, dryRun, dryRunFromStorage, liveRevision };
});
