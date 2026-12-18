'use strict';
/* Khóa ổn định cho nghĩa Kaikki (kk1:…). Chỉ dựa trên NỘI DUNG (từ, POS nguồn, cách đọc, nghĩa gốc),
   không dựa vào #s<k> hay vị trí bản ghi. Hai nghĩa có nội dung giống hệt nhau sẽ có cùng khóa;
   build-syn.js gắn cờ kamb:1 cho các nhóm đó để không tự khẳng định là trùng. */
const crypto=require('crypto');
function kkStableKey(lemma,entry,sense){
  const payload=JSON.stringify([String(lemma||''),String(entry.pos||''),(entry.py||[]).join('\u0001'),(sense.g||[]).join('\u0001')]);
  return 'kk1:'+crypto.createHash('sha256').update(payload,'utf8').digest('hex').slice(0,16);
}
module.exports={kkStableKey};
