// 在线状态（三个游戏共用）
// 每个打开牌桌网页的人，每 30 秒在数据库里记一次“我还在”（文档 rooms/<房间号>_on，内容是 { 用户id: 时间 }）。
// 判断离线：
//   · 记录的时间已经超过 3 分钟（比如昨天忘了离座的人），一打开网页就算离线；
//   · 或者从本机开始观察起，超过 100 秒没看到他更新（刚关网页、手机锁屏太久等）。
// 只有自己写入成功过（说明数据库允许）才会判断别人离线，避免数据库出问题时把所有人都当成离线。
window.Presence = (() => {
  const BEAT = 30e3, LOST = 100e3, OLD = 180e3, MAX_KEYS = 30;
  function create({ db, doc, setDoc, onSnapshot, rooms, getUid, beatRooms }) {
    const data = {}, changed = {}, since = {};
    let wroteOk = false;
    const ref = (r) => doc(db, 'rooms', r + '_on');
    for (const r of rooms) {
      data[r] = {}; changed[r] = {}; since[r] = null;
      onSnapshot(ref(r), (snap) => {
        const d = snap.exists() ? snap.data() : {};
        const now = Date.now();
        if (since[r] == null) since[r] = now;
        for (const [u, ts] of Object.entries(d)) {
          if (data[r][u] !== ts) changed[r][u] = now;
        }
        data[r] = d;
      }, () => {});
    }
    async function beat() {
      const uid = getUid();
      if (!uid) return;
      const now = Date.now();
      for (const r of beatRooms()) {
        try {
          const d = data[r] || {};
          if (Object.keys(d).length > MAX_KEYS) {
            // 清理：只留一天内出现过的人
            const keep = {};
            for (const [u, ts] of Object.entries(d)) if (typeof ts === 'number' && now - ts < 864e5) keep[u] = ts;
            keep[uid] = now;
            await setDoc(ref(r), keep);
          } else {
            await setDoc(ref(r), { [uid]: now }, { merge: true });
          }
          wroteOk = true;
        } catch (e) { /* 数据库不允许写：不显示离线，投票请离照常可用 */ }
      }
    }
    setInterval(beat, BEAT);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') beat(); });
    function offline(r, u) {
      if (!u || u === getUid() || !wroteOk || since[r] == null) return false;
      const now = Date.now(), ts = (data[r] || {})[u];
      if (typeof ts === 'number' && now - ts > OLD) return true;
      const last = changed[r][u] != null ? changed[r][u] : since[r];
      return now - last > LOST;
    }
    return { beat, offline };
  }
  return { create };
})();
