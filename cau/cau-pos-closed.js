/* Bảng từ đóng / từ chức năng do Hanzi AI tự soạn (không sao chép từ kho dữ liệu nào).
   Gồm các lớp từ có số lượng hữu hạn mà ngữ pháp tiếng Trung phổ thông phân loại ổn định: đại từ, số từ, lượng từ,
   giới từ, liên từ, phương vị từ, trợ từ, một số phó từ rất thường gặp, từ chỉ thời gian.
   TRẠNG THÁI: tự soạn, CHƯA đối chiếu với nguồn công bố nào; giao diện luôn đánh dấu †.
   Mục bổ sung 2026-12-12 theo yêu cầu của chủ dự án: v = 聊 (động từ, nghĩa "trò chuyện"); chủ dự án tự xác nhận, CHƯA đối chiếu nguồn công bố, vẫn đánh dấu † / "Tham khảo – chưa đối chiếu".
   Không gán từ loại cho từ ngoài bảng này bằng suy đoán. Từ có nhiều từ loại ghi nhiều mã (cách nhau dấu cách). */
window.CAU_POS_CLOSED=(function(){
  const T={
    r:'我 你 他 她 它 我们 你们 他们 她们 它们 咱们 自己 大家 这 那 哪 这儿 那儿 哪儿 这里 那里 哪里 谁 什么 怎么 怎样 怎么样 多少 这样 那样 这么 那么 每 别人 人家 几',
    m:'零 一 二 两 三 四 五 六 七 八 九 十 百 千 万 亿 半 几',
    q:'个 本 杯 张 件 条 只 位 口 双 瓶 块 些 点儿 次 遍 辆 家 台 支 种 层 岁 元 斤 公斤 米 公里 份 套 场 副 首 句 段 页 顿 趟 幅 棵 朵 座 所 门 节 对 群 批 项 篇 封 部 角',
    p:'在 从 对 向 往 给 跟 和 与 比 离 为 为了 关于 除了 根据 按照 通过 由 朝 替 对于',
    c:'和 跟 与 或者 还是 但是 可是 不过 因为 所以 如果 虽然 而且 然后 并且 那么 要是 只要 只有 即使 除非 不管 无论 既然 否则 于是 或 而 以及 及 并 然而 不仅 不但 因此 因而 假如 尽管',
    f:'上 下 里 外 前 后 左 右 中 内 旁边 上面 下面 里面 外面 前面 后面 左边 右边 对面 中间 附近 上边 下边 前边 后边 里边 外边 东 南 西 北',
    t:'今天 明天 昨天 前天 后天 现在 以前 以后 早上 上午 中午 下午 晚上 今年 明年 去年 每天 最近 平时 周末 刚才',
    u:'的 得 地 着 过 了',
    y:'吗 吧 呢 啊 呀 啦 嘛 哦',
    v:'聊',
    d:'不 没 别 很 太 也 都 就 才 还 又 再 最 更 非常 特别 比较 已经 正在 刚 常常 经常 一直 一起 没有 马上 总是 几乎 只 一定 大概 终于 先 突然 当然 其实 十分 真 挺 一共 曾经 将'
  };
  const out={};
  for(const code in T)for(const w of T[code].split(' ')){if(!w)continue;(out[w]??=[]);if(out[w].indexOf(code)<0)out[w].push(code)}
  return out;
})();
