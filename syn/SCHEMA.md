# Hệ thống tra cứu từ vựng (syn/) — sơ đồ dữ liệu

Sinh bởi `node tools/build-syn.js`; kiểm tra bằng `node tools/verify-syn.js --mutate`. Không sửa tay các file `syn-*.js`.

Các lớp: L0 nguồn thô (`data-sources/`, `cedict-zh.js`, `kaikki-dict.js`, `cow-dict.js`; không bao giờ bị sửa) → L1 sổ nguồn (`syn-src.js`) → L2 bản ghi từ (`syn-w0..15.js`, chunk theo hàm băm `synChunk`) → L3 liên kết và bằng chứng (nằm trong L2: `vi[].cid/lk`, và `syn-c*.js`) → kho ứng viên (`syn-c0..15.js`, giao diện chính KHÔNG đọc) → L4 AI (trình duyệt: `CW.sv`/`CW.xv`; hàng đợi: `tools/syn-ai-queue.js`) → L5 dữ liệu người dùng (không đụng tới).

## Bản ghi từ (L2) `SYN_W[từ]`
- `t` chữ phồn thể (CC-CEDICT); `r` cách đọc (CC-CEDICT; `rh:1` = lấy từ danh sách HSK 3.0 khi CC-CEDICT trống)
- `pos` từ loại cấp từ: `{p, s:[nguồn], vf:'x'}`; `vf:'x'` = hai nguồn có dòng dõi khác nhau (HanziDrill đã khai gốc `hsk-official`, UD GSD) cùng ghi
- `cl` lượng từ (CC-CEDICT) theo cách đọc
- `s[]` các nghĩa. Mỗi nghĩa: `id`, `src` (`ced`|`kk`|`cow` — nguồn NỘI DUNG), `p` từ loại của chính nghĩa (`unk` nếu nguồn không ghi; không suy từ từ loại cấp từ), `rd` cách đọc nguồn ghi, `en`, `zh`, `ex[{zh,py?,trn?}]`, `vi[{v,s:'cvdict',cid,lk}]`, `rs` (COW m=0 được phục hồi: A1/A2/SANDHI); với nghĩa COW của từ đa âm: `rv:'wn'` (đã đối chiếu nội dung bằng lemma WordNet↔CC-CEDICT), `rv:'fix'` + `rdCow` (cách đọc đã sửa theo bằng chứng nội dung, COW ghi `rdCow`), `ru:1` (cách đọc theo COW, chưa đối chiếu được; không đổi)
- `lk`: `a` mỏ neo (số, viết tắt, chữ Hán trùng ở cả hai phía), `b` cầu nối (cặp 1:1 CC-CEDICT↔CVDICT của ≥2 từ KHÁC), `ab` cả hai. Đây là bằng chứng ghép, không phải nguồn nội dung.

## Quy tắc
- Nhãn nguồn chỉ tính từ `src`/`vi[].s`; `lk` là chip riêng. Mức tin cậy theo sổ nguồn (đỏ: CC-CEDICT, Thiều Chửu; xám: CVDICT, COW, Wiktionary, UD, HanziDrill; AI: nhãn riêng).
- Ghép Việt↔Anh chỉ khi có bằng chứng; không bao giờ theo thứ tự hay số lượng. Một dòng CVDICT chỉ gắn cho một nghĩa (tranh chấp → `st:'c'`, không gắn).
- Mã ứng viên `cvdict:L<dòng trong CVDICT.u8>:<chỉ số nghĩa>`; đúng một bản cho mỗi dòng-nghĩa nguồn.
- Trạng thái trường: có dữ liệu = có trong `s`; trống = không có khóa; `u` chưa ghép (ứng viên); `c` tranh chấp; `pending`/`na` chưa dùng (không có trường nào thuộc hai trạng thái này).
- Kaikki: giữ mục có cách đọc khớp một cách đọc đã biết của từ (m=1; m=0 nếu pinyin trùng/biến điệu; m=2 chỉ với từ một cách đọc). COW: m=1 có định nghĩa, cộng phục hồi m=0 theo `data-sources/cow/m0-restore-decisions.json`. Phần còn lại ở kho ứng viên kèm lý do.


## Từ loại của từng nghĩa (bổ sung)
- `s.p` = từ loại của nghĩa; `unk` = chưa rõ. Nguồn Wiktionary/COW ghi sẵn từ loại.
- `s.ps` = căn cứ khi nguồn KHÔNG ghi: `g` quy ước định nghĩa CC-CEDICT ("to …" = động từ, "classifier for" = lượng từ, "surname" = tên riêng); `w` danh sách HSK chỉ ghi đúng một từ loại cho cả từ (từ đa âm: chỉ nghĩa mang cách đọc đầu tiên; không áp dụng cho nghĩa tham chiếu variant of/see…). Giao diện luôn hiện căn cứ này ở từng nghĩa.
- `rec.pc` = các từ loại HSK của từ, chỉ có khi từ có ≥2 từ loại; dùng làm danh sách lựa chọn cho AI. AI chọn từ loại cho nghĩa `unk` được lưu ở `CW.sv[h][id].pos`, hiện nhãn "AI tạo · Chưa xác minh", không ghi vào dữ liệu nguồn.
- `s.cl` (Wiktionary) = lượng từ của chính nghĩa đó.

## Bổ sung (2026-12-13): trường nghĩa, nội dung AI và cơ chế lô
- `S.gv` = {v, s:'gl'|'cvdict', ck, lm?, via?, du?} nghĩa Việt từ kho nội bộ (chưa rõ nguồn) hoặc cầu WordNet; `S.av` = {v, m, ss} nghĩa Việt do AI tạo.
- `S.p`/`S.ps`: ps = g (quy ước CC-CEDICT), w (HSK chỉ một từ loại), n (suy từ phủ định), ai (AI chọn trong `rec.pc`, `S.pm` = model).
- `S.ex[]` = {zh, py, vi, s:'hsx'|'ai', lk:'single'|'rd'|'vi', lc:'c'|'r', m}. lk='vi' là ghép theo trùng bản dịch: lc='c' chắc (nghĩa Việt có nguồn CVDICT độc lập, ≥2 từ nội dung trùng), lc='r' cần xem xét. Ghép bị loại (cách đọc lệch hoặc căn cứ yếu) vào `cand.ex`.
- `S.rv`: wn, fix (+rdCow), ex (+rdKk), rr (biến thể thanh nhẹ/nhi hoá, chọn dạng khớp cách đọc cấp từ; +rdKk), ai (AI chọn trong các cách đọc Wiktionary; +rdKk, rdm).
- `data-sources/ai/{vi,pos,rd,ex}-claude.json`: mỗi mục có model thật (`m`), thời điểm (`at` ISO, `t` ngày), mã lô (`b`), nội dung nguồn đầu vào (`src`) và băm đầu vào (`inp`; đổi nguồn thì mục bị coi là cũ và bỏ). `batches.json` = sổ lô.
- Cơ chế: `node tools/syn-ai-io.js status|next|export|import` (xem đầu tệp). Việc còn lại luôn tính lại từ dữ liệu nên chạy tiếp được; định nghĩa trùng nhau được điền một lần rồi nhân bản (`rep`). Lượng từ không do AI tạo.

## Bổ sung (2026-12-13): lớp mở rộng cho từ người học thêm (`syn/syn-x.js`, `CW.xw`)
- Từ chưa có trong kho nền được dựng NGAY TRONG TRÌNH DUYỆT thành bản ghi đúng schema `SYN_W` (`t`, `r`, `pos`, `s[]` với `id/src/p/rd/en/gv…`), cộng `xb` = {v, at, src[], grp:'flat'|'manual'}. `synRec(h)` trả bản kho nền trước, rồi `CW.xw[h].rec`; tra cứu dùng chung `synDetail` nên bố cục không đổi.
- Nguồn dùng được: CC-CEDICT bản nhẹ `cedict-zh.js` (đã gộp mọi nghĩa của một cách đọc nên mỗi cách đọc chỉ là MỘT mục nghĩa; `s.fl` = số định nghĩa gộp) và `HSK_GL` khi khớp ĐÚNG chuỗi nghĩa tiếng Anh (`gv.s:'gl'`, `ck:0`). Wiktionary/COW không có từ nào ngoài kho nền; CVDICT không có trong trình duyệt. Từ loại chỉ theo quy ước CC-CEDICT (`ps:'g'`) và chỉ khi mọi định nghĩa của mục cùng quy ước.
- Mục `src:'usr'` (`id = từ@usr:1`) = nội dung người học đã nhập bằng biểu mẫu cũ (nghĩa Việt, từ loại, ví dụ); không ghép vào mục CC-CEDICT nào.
- Lưu trong `hanziai.custom.v1` (bản build syn không bao giờ ghi vào đây): `CW.xw[h]` = {v, rec, added, updated, hist[{t,a,n}], sup?}; `CW.uv[h][id]` = {v?, pos?, t, inp} (người học nhập; `inp` = băm đầu vào, lệch thì bỏ qua nhưng giữ); `CW.sv[h][id]` = nghĩa Việt/từ loại AI như cũ, thêm `ext`, `b`, `src`, `at`, `ev` khi đến từ lô AI ngoài; `CW.sx[h][id][]` = ví dụ AI {zh,py,vi,m,t,at,b,inp}; `CW.aib[]` = sổ lô AI ngoài. Khi kho nền sau này có từ đó, `xRefresh` đặt `sup:1` (giữ bản ghi và lịch sử, không hiển thị, không tạo bản trùng).
- Sổ từ: `S.words[i].mai:1` = nghĩa Việt lấy từ AI (hiện nhãn "AI tạo · Chưa xác minh"); từ chưa có nghĩa Việt được đánh dấu chờ `CW.words[h].nb`.
- Kiểm tra: `node tools/test-syn-x.js`.
