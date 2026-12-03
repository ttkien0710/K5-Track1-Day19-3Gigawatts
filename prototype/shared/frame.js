/*
 * KHUNG DÙNG CHUNG CHO A / B / C
 * ------------------------------------------------------------------
 * Luồng chung (giống hệt ở cả 3 option):
 *   context (17:06, tin nhắn)       → [chụp màn hình]
 *   t1      (từ 17:06, đồng hồ chạy) → opt.t1(api)   ← ĐIỂM KHÁC BIỆT #1
 *   travel  (cất điện thoại: thời gian nhảy tới LỜI NHẮC GẦN NHẤT, nếu không có thì tới 20:00)
 *   t2      (màn hình khoá đúng giờ đó) → opt.t2(api) ← ĐIỂM KHÁC BIỆT #2
 *           ↳ có thể "cất điện thoại, đợi tới <lời nhắc kế tiếp>" để quay lại travel
 *   end     (kết thúc, sang option tiếp theo)
 *
 * Thời gian mô phỏng:
 *   - Chạy theo giây thật khi điện thoại đang trên tay (t1, t2), đứng yên ở context/travel/end.
 *   - Lời nhắc được đăng ký qua api.setReminder(); khung tự hiện banner khi đến giờ, tự liệt kê
 *     trên màn hình khoá, trong app Nhắc, và tự tính điểm dừng của cảnh travel.
 *
 * Mỗi option chỉ cần gọi:
 *   Frame.init({ option: "A", t1(api) { ... }, t2(api) { ... } });
 *
 * Xem danh sách hàm của `api` ở prototype/README.md.
 * Phím tắt cho người điều phối: Shift + F  → mở ghi chú + nhật ký thao tác.
 */
(function () {
  "use strict";
  const F = window.FIXTURE;
  const params = new URLSearchParams(location.search);
  const ORDER = (params.get("order") || "ABC").toUpperCase();
  const IDX = Math.max(0, Math.min(2, parseInt(params.get("i") || "0", 10) || 0));
  const FILES = { A: "option-a.html", B: "option-b.html", C: "option-c.html" };
  const LOG_KEY = "proto-log";
  const TESTER = sessionStorage.getItem("proto-tester") || "?";

  /* ---------------- tiện ích ---------------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function el(html) {
    const t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  const nextUrl = (i) => `${FILES[ORDER[i]]}?order=${ORDER}&i=${i}`;
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  /* ================================================================
   * ĐỒNG HỒ MÔ PHỎNG
   * ================================================================ */
  const MIN = 60000;
  const START = new Date(F.day.start).getTime();
  const WD = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  const pad = (n) => String(n).padStart(2, "0");
  let simNow = START;
  let ticking = false;

  const midnight = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  /** Thời điểm hh:mm của ngày (ngày của `ref` + dayOffset). */
  function atDay(hm, dayOffset = 0, ref = START) {
    const [h, m] = String(hm).split(":").map(Number);
    const d = new Date(midnight(ref));
    d.setDate(d.getDate() + dayOffset);
    d.setHours(h, m, 0, 0);
    return d.getTime();
  }
  const HOME_AT = atDay(F.day.homeAt, 0, START);
  const dayDiff = (t, ref = simNow) => Math.round((midnight(t) - midnight(ref)) / 86400000);
  const fmtTime = (t) => { const d = new Date(t); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const fmtDate = (t) => { const d = new Date(t); return `${WD[d.getDay()]} ${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };
  const longDate = (t) => { const d = new Date(t); return `${WD[d.getDay()]}, ${d.getDate()} tháng ${d.getMonth() + 1}`; };
  /** "hôm nay" / "ngày mai" / "hôm qua" / "Thứ Sáu 04/12" so với giờ mô phỏng hiện tại. */
  function relDay(t, ref = simNow) {
    const k = dayDiff(t, ref);
    return k === 0 ? "hôm nay" : k === 1 ? "ngày mai" : k === -1 ? "hôm qua" : fmtDate(t);
  }
  /** "17:24 hôm nay" / "07:30 ngày mai (Thứ Năm 03/12)" / "20:00 Thứ Sáu 04/12" */
  function fmtWhen(t, ref = simNow) {
    const k = dayDiff(t, ref), hm = fmtTime(t);
    if (k === 0) return `${hm} hôm nay`;
    if (k === 1) return `${hm} ngày mai (${fmtDate(t)})`;
    if (k === -1) return `${hm} hôm qua`;
    return `${hm} ${fmtDate(t)}`;
  }
  /** 103 → "1 giờ 43 phút" */
  function fmtDur(mins) {
    mins = Math.round(mins);
    if (mins < 1) return "chưa tới 1 phút";
    const d = Math.floor(mins / 1440), h = Math.floor((mins % 1440) / 60), m = mins % 60;
    return [d && `${d} ngày`, h && `${h} giờ`, m && `${m} phút`].filter(Boolean).join(" ");
  }

  /* ---------------- nhật ký thao tác (cho Feedback Note, Fact-First) ---------------- */
  const t0 = Date.now();
  let scene = "init";
  function readLog() { try { return JSON.parse(sessionStorage.getItem(LOG_KEY) || "[]"); } catch { return []; } }
  function log(label) {
    const rows = readLog();
    const now = new Date();
    rows.push({
      tester: TESTER, option: OPT ? OPT.option : "?", scene,
      clock: now.toTimeString().slice(0, 8), ms: now.getTime(),
      sim: (dayDiff(simNow, START) ? fmtDate(simNow).split(" ").pop() + " " : "") + fmtTime(simNow),
      sinceStart: Math.round((Date.now() - t0) / 1000), label: String(label).slice(0, 90),
    });
    sessionStorage.setItem(LOG_KEY, JSON.stringify(rows));
    if (facPanel && !facPanel.hidden) renderFacPanel();
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest(".fac-panel")) return;
    const t = e.target.closest("button, a, [data-log], summary");
    if (t) log(t.dataset.log || t.textContent.trim().replace(/\s+/g, " "));
    else if (e.target.closest("input, select, textarea, label")) return; // ghi ở sự kiện change
    else if (e.target.closest(".screen")) log("(bấm vào vùng không phải nút)");
  }, true);
  document.addEventListener("change", (e) => {
    const f = e.target;
    if (!f.closest || f.closest(".fac-panel")) return;
    const v = f.tagName === "SELECT" ? f.options[f.selectedIndex].text : f.value;
    log(`Sửa “${f.dataset.label || f.name || "trường"}” → ${v}`);
  }, true);

  /* ---------------- dựng khung trang ---------------- */
  let OPT = null;
  let NOTES_HTML = "<p><i>Chưa có ghi chú cho option này.</i></p>";
  let app, layer, side, sbTime, statusbar, flashEl, facPanel;

  function buildShell() {
    const name = F.optionNames[OPT.option] || "";
    document.body.innerHTML = `
      <div class="topbar">
        <div class="tb-title"><b>Phương án ${esc(OPT.option)}</b> · ${esc(name)}<span class="tb-step">(${IDX + 1}/3)</span></div>
        <div class="tb-actions">
          <button class="btn btn-sm" data-log="[Làm lại phương án]" id="tb-restart">↺ Làm lại phương án này</button>
          <a class="btn btn-sm" data-log="[Về trang đầu]" href="index.html">⌂ Trang đầu</a>
        </div>
      </div>
      <div class="stage">
        <aside class="side"></aside>
        <div class="phone"><div class="screen">
          <div class="statusbar"><span class="sb-time"></span><span>📶 🔋</span></div>
          <div class="app"></div>
          <div class="layer"></div>
          <div class="flash"></div>
        </div></div>
      </div>
      <div class="fac-panel" hidden></div>`;
    app = document.querySelector(".app");
    layer = document.querySelector(".layer");
    side = document.querySelector(".side");
    sbTime = document.querySelector(".sb-time");
    statusbar = document.querySelector(".statusbar");
    flashEl = document.querySelector(".flash");
    facPanel = document.querySelector(".fac-panel");
    document.getElementById("tb-restart").onclick = () => location.reload();
  }

  /* ---------------- thanh trạng thái & đồng hồ ---------------- */
  let sbMode = { dark: false, hidden: false };
  let lastMinute = -1;
  /** dark: chữ trắng, nền trong suốt (màn hình khoá / chính); tint: màu nền riêng (vd. thanh xanh của Zalo). */
  function statusBar({ dark = false, hidden = false, tint = "" } = {}) {
    sbMode = { dark, hidden };
    statusbar.classList.toggle("dark", dark);
    statusbar.style.background = tint;
    renderClock(true);
  }
  /** Tương thích ngược: tham số giờ bị bỏ qua, giờ luôn lấy từ đồng hồ mô phỏng. */
  function setClock(_ignored, dark = false) { statusBar({ dark }); }
  function renderClock(force = false) {
    if (!statusbar) return;
    const minute = Math.floor(simNow / MIN);
    if (!force && minute === lastMinute) return;
    lastMinute = minute;
    sbTime.textContent = sbMode.hidden ? "" : fmtTime(simNow);
    const live = side && side.querySelector("[data-live-clock]");
    if (live) live.textContent = fmtTime(simNow);
    const lc = app && app.querySelector(".lock-clock");
    if (lc) lc.textContent = fmtTime(simNow);
    const ld = app && app.querySelector(".lock-date");
    if (ld) ld.textContent = longDate(simNow);
    const list = app && app.querySelector(".lock-list");
    if (list) renderLockList(list);
  }

  /* ================================================================
   * SỔ LỜI NHẮC (dùng chung; mỗi option chỉ đăng ký / sửa / xoá)
   * r = { key, at (ms), title, body, icon, app, onOpen, status: "active"|"done", fired, doneAt }
   * ================================================================ */
  const reminders = new Map();
  function setReminder(r) {
    const prev = reminders.get(r.key);
    const next = Object.assign({ icon: "⏰", app: "Nhắc việc", status: "active", fired: false, seen: false, body: "" }, prev || {}, r);
    // Đặt / dời giờ: nếu thời điểm mới đã qua thì coi như đã báo (không bật banner giả).
    if (!("fired" in r) && (!prev || prev.at !== next.at)) next.fired = next.at <= simNow;
    // Dời sang giờ mới: thông báo mới chưa được xem.
    if (!("seen" in r) && prev && prev.at !== next.at) next.seen = false;
    reminders.set(r.key, next);
    if (!prev || prev.at !== next.at || prev.status !== next.status) {
      log(`[Hệ thống] Lời nhắc “${next.title}”: ${next.status === "done" ? "đánh dấu xong" : "báo lúc " + fmtWhen(next.at)}`);
    }
    onRemindersChanged();
    return next;
  }
  function updateReminder(key, patch) {
    const r = reminders.get(key);
    if (!r) return null;
    const base = Object.assign({}, r);
    // Dời giờ: tính lại "đã báo" / "đã xem" cho thời điểm mới.
    if ("at" in patch && patch.at !== r.at) { delete base.fired; delete base.seen; }
    return setReminder(Object.assign(base, patch, { key }));
  }
  function removeReminder(key) {
    const r = reminders.get(key);
    if (!r) return;
    reminders.delete(key);
    log(`[Hệ thống] Xoá lời nhắc “${r.title}”`);
    onRemindersChanged();
  }
  const getReminder = (key) => reminders.get(key) || null;
  const activeReminders = () => [...reminders.values()].filter((r) => r.status === "active").sort((a, b) => a.at - b.at);
  const dueReminders = () => activeReminders().filter((r) => r.at <= simNow);
  /** Thông báo còn nằm trên màn hình khoá: đã đến giờ và người dùng chưa mở (mở rồi thì biến mất như điện thoại thật). */
  const notifReminders = () => dueReminders().filter((r) => !r.seen);

  /** Điểm dừng tiếp theo khi cất điện thoại: lời nhắc gần nhất, hoặc lúc về nhà (20:00) nếu còn sớm hơn. */
  function nextStop() {
    const ups = activeReminders().filter((r) => r.at > simNow).map((r) => r.at);
    if (simNow < HOME_AT) ups.push(HOME_AT);
    return ups.length ? Math.min(...ups) : null;
  }
  function checkDue() {
    let changed = false;
    activeReminders().forEach((r) => {
      if (r.fired || r.at > simNow) return;
      r.fired = true;
      changed = true;
      log(`[Hệ thống] Thông báo đến: ${r.title}`);
      if (!app.querySelector(".lock")) {
        banner({ app: r.app, icon: r.icon, title: r.title, body: r.body, onOpen: () => openReminder(r.key) });
      }
    });
    if (changed) onRemindersChanged();
  }
  function onRemindersChanged() {
    if (!app) return;
    if (scene === "t2") renderT2Side();
    const list = app.querySelector(".lock-list");
    if (list) renderLockList(list);
    const hn = app.querySelector(".home-notif");
    if (hn) hn.textContent = notifLabel();
  }
  function openReminder(key) {
    const r = reminders.get(key);
    layer.querySelectorAll(".notif-banner").forEach((n) => n.remove());
    if (!r) return remindersApp();
    // Mở thông báo đã đến giờ thì nó rời khỏi màn hình khoá (lời nhắc vẫn còn trong app Nhắc).
    if (r.at <= simNow && !r.seen) { r.seen = true; onRemindersChanged(); }
    statusBar({});
    if (r.onOpen) r.onOpen(r);
    else remindersApp();
  }

  setInterval(() => {
    if (!ticking) return;
    simNow += 1000;
    renderClock();
    checkDue();
    livePickers.forEach((p) => (p.root.isConnected ? p.update() : livePickers.delete(p)));
  }, 1000);

  /* ================================================================
   * ẢNH CHỤP MÀN HÌNH (render HTML)
   * ================================================================ */
  function renderParts(parts, hl) {
    return parts.map((p) => (p.key && hl.includes(p.key) ? `<mark class="hl">${esc(p.text)}</mark>` : esc(p.text))).join("");
  }
  const plainParts = (parts) => parts.map((p) => p.text).join("");
  function renderMessages(msgs, hl) {
    return msgs.map((m) => `
      <div class="sc-msg">
        <div class="sc-from">${esc(m.from)}</div>
        <div class="sc-bubble">${renderParts(m.parts, hl)}</div>
        <div class="sc-time">${esc(m.time)}</div>
      </div>`).join("");
  }
  function shotBody(id, hl = []) {
    const s = F.shots[id];
    const mk = (key, text) => (hl.includes(key) ? `<mark class="hl">${esc(text)}</mark>` : esc(text));
    if (s.kind === "chat") {
      return `<div class="shot shot-chat">
        <div class="sc-head"><div class="sc-back">‹</div><div><b>${esc(s.group)}</b><small>${esc(s.members)}</small></div></div>
        <div class="sc-body">${renderMessages(s.messages, hl)}</div></div>`;
    }
    if (s.kind === "video") {
      return `<div class="shot shot-video">
        <div class="sv-poster">🍡</div>
        <div class="sv-user">${esc(s.user)}</div>
        <div>${esc(s.title)}</div>
        <div class="sv-meta">${esc(s.place)} · ${esc(s.price)} · ♥ ${esc(s.likes)}</div></div>`;
    }
    if (s.kind === "receipt") {
      return `<div class="shot shot-receipt"><div class="sr-card">
        <div class="sr-ok">✓</div><div><b>${esc(s.status)}</b></div>
        <div class="sr-amount">${mk(s.amountKey, s.amount)}</div>
        <div class="sr-rows">
          <div><span>Người nhận</span><span>${mk(s.toKey, s.to)}</span></div>
          <div><span>Tài khoản</span><span>${esc(s.account)}</span></div>
          <div><span>Nội dung</span><span>${esc(s.note)}</span></div>
          <div><span>Thời gian</span><span>${esc(s.time)}</span></div>
          <div><span>Mã giao dịch</span><span>${esc(s.ref)}</span></div>
        </div></div></div>`;
    }
    return "";
  }
  /** HTML của một ảnh chụp màn hình, thu nhỏ theo `scale`, có thể tô sáng các đoạn `highlight`. */
  function shot(id, { scale = 1, highlight = [] } = {}) {
    return `<div class="shot-frame" data-shot="${id}" style="width:${366 * scale}px;height:${600 * scale}px">
      <div class="shot-scale" style="transform:scale(${scale})">${shotBody(id, highlight)}</div></div>`;
  }
  /** Trích đoạn chữ gốc trong ảnh mà AI đã đọc (minh chứng), có tô sáng. Chỉ B và C dùng. */
  function quote(id, highlight = []) {
    const s = F.shots[id];
    const mk = (key, text) => (highlight.includes(key) ? `<mark class="hl">${esc(text)}</mark>` : esc(text));
    if (s.kind === "chat") {
      const m = s.messages[s.messages.length - 1];
      return `<div class="quote"><div class="q-src">${esc(s.app)} · ${esc(s.group)} · ${esc(m.from)} ${esc(m.time)}</div>${renderParts(m.parts, highlight)}</div>`;
    }
    if (s.kind === "receipt") {
      return `<div class="quote"><div class="q-src">${esc(s.app)} · ảnh lúc ${esc(s.takenAt)}</div>${esc(s.status)}: ${mk(s.amountKey, s.amount)} → ${mk(s.toKey, s.to)}<div class="small muted">Nội dung: ${esc(s.note)} · ${esc(s.time)}</div></div>`;
    }
    return `<div class="quote"><div class="q-src">${esc(s.app)} · ảnh lúc ${esc(s.takenAt)}</div>${esc(s.title)}</div>`;
  }

  /* ================================================================
   * MÀN HÌNH HỆ THỐNG DÙNG CHUNG (mọi nút đều có tác dụng)
   * ================================================================ */
  function clearLayer() { layer.innerHTML = ""; }
  function enter(name) { scene = name; log(`— vào cảnh: ${name}`); }

  /** Một màn hình app chuẩn: thanh tiêu đề có nút quay lại + nội dung. Trả về phần tử gốc. */
  function screen({ title, sub = "", body = "", onBack, key = "" }) {
    statusBar({});
    app.innerHTML = `<div class="scr" data-screen="${esc(key)}">
      <div class="app-head"><button class="ah-back" data-log="${esc(title)}: quay lại">‹</button>
        <div><div class="ah-title">${esc(title)}</div>${sub ? `<div class="ah-sub">${esc(sub)}</div>` : ""}</div></div>
      ${body}</div>`;
    app.scrollTop = 0;
    app.querySelector(".ah-back").onclick = onBack || home;
    return app.firstElementChild;
  }

  /* ---- Zalo ---- */
  const visibleLater = () => F.laterMessages.filter((m) => atDay(m.time, 0, START) <= simNow);
  function chatView({ name, sub = "", messages, extra = "", onBack }) {
    statusBar({ dark: true, tint: "#0068ff" });
    app.innerHTML = `<div class="shot-chat sc-live" style="min-height:calc(100% + 40px);margin-top:-40px">
      <div class="sc-head"><button class="sc-back" data-log="Zalo: quay lại">‹</button><div><b>${esc(name)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</div></div>
      <div class="sc-body">${renderMessages(messages, [])}${extra}</div></div>`;
    app.querySelector(".sc-back").onclick = onBack;
  }
  /** Nhóm chat dự án. Tin nhắn mới chỉ hiện khi giờ mô phỏng đã qua giờ của tin đó. */
  function chatApp({ onBack } = {}) {
    const s = F.shots.task, later = visibleLater();
    chatView({
      name: s.group, sub: s.members, messages: s.messages,
      extra: later.length ? `<div class="sc-divider">— ${later.length} tin nhắn mới —</div>${renderMessages(later, [])}` : "",
      onBack: onBack || (() => chatList()),
    });
    app.scrollTop = later.length ? app.scrollHeight : 0;
  }
  function chatList({ onBack } = {}) {
    const s = F.shots.task, later = visibleLater();
    const last = later.length ? later[later.length - 1] : s.messages[s.messages.length - 1];
    const rows = [
      { k: "g", name: s.group, last: `${last.from}: ${plainParts(last.parts)}`, time: last.time, unread: later.length },
      ...F.otherChats.map((c, i) => ({ k: String(i), name: c.name, last: c.last, time: c.time })),
    ];
    const root = screen({
      title: "Zalo", sub: "Tin nhắn", key: "chats", onBack: onBack || home,
      body: `<div class="list">${rows.map((r) => `
        <button class="list-row" data-k="${r.k}" data-log="Zalo: mở ${esc(r.name)}">
          <div class="lr-main"><b>${esc(r.name)}</b><div class="small muted lr-sub">${esc(r.last)}</div></div>
          <div class="lr-side small muted">${esc(r.time)}${r.unread ? `<span class="lr-badge">${r.unread}</span>` : ""}</div>
        </button>`).join("")}</div>`,
    });
    const back = () => chatList({ onBack });
    root.querySelectorAll(".list-row").forEach((b) => (b.onclick = () => {
      if (b.dataset.k === "g") return chatApp({ onBack: back });
      const c = F.otherChats[+b.dataset.k];
      chatView({ name: c.name, messages: [{ from: c.name, time: c.time, parts: [{ text: c.last }] }], onBack: back });
    }));
  }

  /* ---- Ảnh ---- */
  const OLD = Array.from({ length: 9 }, (_, i) => `hsl(${(i * 47) % 360},18%,${78 - (i % 3) * 6}%)`);
  function openGallery({ onBack } = {}) {
    const ids = Object.keys(F.shots).sort((a, b) => F.shots[b].takenAt.localeCompare(F.shots[a].takenAt));
    const root = screen({
      title: "Ảnh chụp màn hình", sub: `${ids.length} ảnh ${relDay(START)}`, key: "gallery", onBack: onBack || home,
      body: `<div class="gallery">
          ${ids.map((id) => `<button class="g-tile" data-id="${id}" data-log="Ảnh: mở ảnh ${id} (${F.shots[id].takenAt})">${shot(id, { scale: 121 / 366 })}<span class="g-time">${F.shots[id].takenAt}</span></button>`).join("")}
        </div>
        <div class="section-label pad-x">Trước đó</div>
        <div class="gallery">
          ${OLD.map((c, i) => `<button class="g-tile" data-old="${i}" data-log="Ảnh: mở ảnh cũ ${i + 1}" style="background:${c}"></button>`).join("")}
        </div>`,
    });
    const back = () => openGallery({ onBack });
    root.querySelectorAll(".g-tile[data-id]").forEach((b) => (b.onclick = () => viewShot(b.dataset.id, { onBack: back })));
    root.querySelectorAll(".g-tile[data-old]").forEach((b) => (b.onclick = () => {
      const i = +b.dataset.old;
      screen({ title: "Ảnh cũ", sub: `Ảnh chụp màn hình · ${fmtDate(START - (i + 2) * 86400000)}`, key: "old", onBack: back,
        body: `<div class="old-shot" style="background:${OLD[i]}"></div>` });
    }));
  }
  function viewShot(id, { onBack, highlight = [] } = {}) {
    const s = F.shots[id];
    screen({
      title: `${cap(relDay(START))} ${s.takenAt}`, sub: `Ảnh chụp màn hình · ${s.app}`, key: "view",
      onBack: onBack || (() => openGallery()), body: shot(id, { highlight }),
    });
  }

  /* ---- Lịch, Nhắc, TikTok, Ngân hàng ---- */
  function calendarApp({ onBack } = {}) {
    const days = [0, 1, 2].map((k) => atDay("00:00", k, simNow));
    screen({
      title: "Lịch", sub: longDate(simNow), key: "calendar", onBack: onBack || home,
      body: days.map((d) => `<div class="section-label pad-x">${cap(relDay(d))} · ${fmtDate(d)}</div><div class="list-empty">Không có sự kiện</div>`).join(""),
    });
  }
  function remindersApp({ onBack } = {}) {
    const all = [...reminders.values()].sort((a, b) => a.at - b.at);
    const due = all.filter((r) => r.status === "active" && r.at <= simNow);
    const up = all.filter((r) => r.status === "active" && r.at > simNow);
    const done = all.filter((r) => r.status === "done");
    const row = (r) => `<button class="list-row" data-k="${esc(r.key)}" data-log="Nhắc: mở “${esc(r.title)}”">
        <span class="lr-icon">${r.icon}</span>
        <div class="lr-main"><b>${r.status === "done" ? "✓ " : ""}${esc(r.title)}</b>
          <div class="small muted">${esc(fmtWhen(r.at))}${r.status === "done" ? " · đã xong" : ""}</div></div>
        <span class="lr-side muted">›</span></button>`;
    const group = (label, list) => (list.length ? `<div class="section-label pad-x">${label} (${list.length})</div><div class="list">${list.map(row).join("")}</div>` : "");
    const root = screen({
      title: "Nhắc", sub: "Lời nhắc trên máy", key: "reminders", onBack: onBack || home,
      body: group("Đã đến giờ", due) + group("Sắp tới", up) + group("Đã xong", done) || `<p class="pad muted">Chưa có lời nhắc nào.</p>`,
    });
    root.querySelectorAll(".list-row").forEach((b) => (b.onclick = () => openReminder(b.dataset.k)));
  }
  function tiktokApp({ onBack } = {}) {
    screen({ title: "TikTok", sub: "Dành cho bạn", key: "tiktok", onBack: onBack || home, body: shot("food") });
  }
  function bankApp({ onBack } = {}) {
    const b = F.shots.bill;
    const root = screen({
      title: "Ngân hàng", sub: "Lịch sử giao dịch", key: "bank", onBack: onBack || home,
      body: `<div class="section-label pad-x">${esc(cap(relDay(START)))}</div>
        <div class="list"><button class="list-row" data-log="Ngân hàng: mở giao dịch ${esc(b.amount)}">
          <span class="lr-icon">↗</span>
          <div class="lr-main"><b>Chuyển tiền tới ${esc(b.to)}</b><div class="small muted">${esc(b.time)} · ${esc(b.note)}</div></div>
          <div class="lr-side"><b>−${esc(b.amount)}</b></div></button></div>`,
    });
    root.querySelector(".list-row").onclick = () => screen({
      title: "Chi tiết giao dịch", sub: b.ref, key: "bank-detail", onBack: () => bankApp({ onBack }), body: shot("bill"),
    });
  }

  /* ---- Màn hình khoá & màn hình chính ---- */
  const agoLabel = (t) => { const m = Math.floor((simNow - t) / MIN); return m < 1 ? "bây giờ" : m < 60 ? `${m} phút trước` : fmtTime(t); };
  function renderLockList(list) {
    const due = notifReminders().sort((a, b) => b.at - a.at);
    list.innerHTML = due.length ? "" : `<div class="lock-empty">Không có thông báo mới</div>`;
    due.forEach((r) => {
      const n = el(`<button class="notif" data-log="Thông báo: ${esc(r.title)}">
        <div class="nf-top"><span>${r.icon} ${esc(r.app)}</span><span>${esc(agoLabel(r.at))}</span></div>
        <div class="nf-title">${esc(r.title)}</div><div class="nf-body">${esc(r.body)}</div></button>`);
      n.onclick = () => openReminder(r.key);
      list.appendChild(n);
    });
  }
  function lockScreen() {
    statusBar({ dark: true, hidden: true });
    app.innerHTML = `<div class="lock">
      <div class="lock-date">${esc(longDate(simNow))}</div>
      <div class="lock-clock">${fmtTime(simNow)}</div>
      <div class="lock-list"></div>
      <button class="lock-unlock" data-log="Mở khoá màn hình">Mở khoá</button></div>`;
    renderLockList(app.querySelector(".lock-list"));
    app.querySelector(".lock-unlock").onclick = home;
  }
  function notifLabel() {
    const n = notifReminders().length;
    return n ? `🔔 ${n} thông báo` : "🔔 Không có thông báo mới";
  }
  const APPS = [
    { id: "photos", icon: "🖼️", name: "Ảnh", open: () => openGallery() },
    { id: "chat", icon: "💬", name: "Zalo", open: () => chatList() },
    { id: "calendar", icon: "📅", name: "Lịch", open: () => calendarApp() },
    { id: "reminders", icon: "⏰", name: "Nhắc", open: () => remindersApp() },
    { id: "tiktok", icon: "🎵", name: "TikTok", open: () => tiktokApp() },
    { id: "bank", icon: "🏦", name: "Ngân hàng", open: () => bankApp() },
  ];
  function home() {
    statusBar({ dark: true });
    app.innerHTML = `<div class="home">
      <button class="home-notif" data-log="Home: xem thông báo">${esc(notifLabel())}</button>
      <div class="home-grid">${APPS.map((a) => `<button class="home-app" data-app="${a.id}" data-log="Home: mở ${a.name}"><i>${a.icon}</i>${a.name}</button>`).join("")}</div></div>`;
    app.querySelector(".home-notif").onclick = lockScreen;
    APPS.forEach((a) => (app.querySelector(`[data-app="${a.id}"]`).onclick = a.open));
  }

  /* ---------------- sheet, toast, banner ---------------- */
  function sheet(html, { onClose, dismissable = true } = {}) {
    closeSheet();
    const bd = el(`<div class="sheet-backdrop" data-log="Đóng sheet (bấm ra ngoài)"></div>`);
    const sh = el(`<div class="sheet">${html}</div>`);
    if (dismissable) bd.onclick = () => { closeSheet(); onClose && onClose(); };
    layer.append(bd, sh);
    return sh;
  }
  function closeSheet() { layer.querySelectorAll(".sheet, .sheet-backdrop").forEach((n) => n.remove()); }

  let toastTimer = null;
  function toast(text, { undo, ms = 5000 } = {}) {
    layer.querySelectorAll(".toast").forEach((n) => n.remove());
    const t = el(`<div class="toast"><span>${esc(text)}</span>${undo ? `<button class="link-btn" data-log="Toast: Hoàn tác">Hoàn tác</button>` : ""}</div>`);
    if (undo) t.querySelector("button").onclick = () => { t.remove(); undo(); };
    layer.appendChild(t);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.remove(), ms);
    return t;
  }
  /** Thông báo trượt xuống từ trên. `body` là chữ thường (được escape). */
  function banner({ app: appName = "Ảnh", icon = "🖼️", title, body = "", onOpen, ms = 7000 }) {
    layer.querySelectorAll(".notif-banner").forEach((n) => n.remove());
    const n = el(`<button class="notif notif-banner" data-log="Banner: ${esc(title)}">
      <div class="nf-top"><span>${icon} ${esc(appName)}</span><span>bây giờ</span></div>
      <div class="nf-title">${esc(title)}</div><div class="nf-body">${esc(body)}</div></button>`);
    n.onclick = () => { n.remove(); onOpen && onOpen(); };
    layer.appendChild(n);
    if (ms) setTimeout(() => n.remove(), ms);
    return n;
  }

  /* ================================================================
   * BỘ CHỌN GIỜ DÙNG CHUNG: "Nhắc tôi sau" (giờ + phút) | "Vào lúc" (giờ:phút + ngày)
   * ================================================================ */
  const livePickers = new Set();
  /**
   * Gắn bộ chọn giờ vào `host`. initial: { mode:"after", mins } | { mode:"at", at }.
   * Trả về { root, get, update, flash }; get() → { ok, at, mins, mode, label } hoặc { ok:false, err }.
   */
  function timePicker(host, { initial } = {}) {
    let init = initial || { mode: "at", at: HOME_AT };
    if (init.mode === "at" && !(init.at > simNow + MIN)) init = { mode: "after", mins: 60 };
    let mode = init.mode;
    const aMins = init.mode === "after" ? init.mins : 60;
    let atInit = init.mode === "at" ? init.at : (HOME_AT > simNow + MIN ? HOME_AT : Math.ceil((simNow + 60 * MIN) / (5 * MIN)) * 5 * MIN);
    const atD = new Date(atInit);
    const atK = dayDiff(atInit, simNow);
    const dayOpts = Array.from({ length: 14 }, (_, k) => {
      const d = atDay("00:00", k, simNow);
      return `<option value="${k}" ${k === atK ? "selected" : ""}>${k === 0 ? "Hôm nay · " : k === 1 ? "Ngày mai · " : ""}${fmtDate(d)}</option>`;
    }).join("");
    const presetsAt = () => F.timePresets.at.filter((p) => atDay(p.hm, p.dayOffset, simNow) > simNow);
    const root = el(`<div class="tp">
      <div class="seg">
        <button type="button" class="seg-btn" data-mode="after" data-log="Hẹn giờ: chọn “Nhắc tôi sau”">Nhắc tôi sau</button>
        <button type="button" class="seg-btn" data-mode="at" data-log="Hẹn giờ: chọn “Vào lúc”">Vào lúc</button>
      </div>
      <div class="tp-pane" data-pane="after">
        <div class="chips">${F.timePresets.after.map((m) => `<button type="button" class="chip" data-mins="${m}" data-log="Hẹn giờ: sau ${fmtDur(m)}">${fmtDur(m)}</button>`).join("")}</div>
        <div class="tp-row">
          <input class="input tp-num" type="number" inputmode="numeric" min="0" max="168" step="1" name="tp-h" data-label="Nhắc sau (giờ)" value="${Math.floor(aMins / 60)}"><span>giờ</span>
          <input class="input tp-num" type="number" inputmode="numeric" min="0" max="59" step="1" name="tp-m" data-label="Nhắc sau (phút)" value="${aMins % 60}"><span>phút</span>
        </div>
      </div>
      <div class="tp-pane" data-pane="at">
        <div class="chips tp-presets"></div>
        <div class="tp-row">
          <input class="input tp-num" type="number" inputmode="numeric" min="0" max="23" step="1" name="tp-hh" data-label="Vào lúc (giờ)" value="${pad(atD.getHours())}"><b>:</b>
          <input class="input tp-num" type="number" inputmode="numeric" min="0" max="59" step="1" name="tp-mm" data-label="Vào lúc (phút)" value="${pad(atD.getMinutes())}">
          <select class="input tp-day" name="tp-day" data-label="Vào ngày">${dayOpts}</select>
        </div>
      </div>
      <div class="tp-preview" aria-live="polite"></div>
    </div>`);
    host.appendChild(root);
    const $ = (n) => root.querySelector(`[name="${n}"]`);
    const H = $("tp-h"), M = $("tp-m"), HH = $("tp-hh"), MM = $("tp-mm"), DAY = $("tp-day");
    const preview = root.querySelector(".tp-preview");
    const num = (v, blank) => (String(v).trim() === "" ? blank : /^\d{1,3}$/.test(String(v).trim()) ? parseInt(v, 10) : NaN);

    function get() {
      if (mode === "after") {
        const h = num(H.value, 0), m = num(M.value, 0);
        if (!(h >= 0 && h <= 168 && m >= 0 && m <= 59)) return { ok: false, err: "Nhập số giờ (0–168) và số phút (0–59)." };
        const mins = h * 60 + m;
        if (mins < 1) return { ok: false, err: "Hãy chọn ít nhất 1 phút." };
        return { ok: true, mode, mins, at: simNow + mins * MIN, label: `sau ${fmtDur(mins)}` };
      }
      const hh = num(HH.value, NaN), mm = num(MM.value, 0), k = +DAY.value;
      if (!(hh >= 0 && hh <= 23 && mm >= 0 && mm <= 59)) return { ok: false, err: "Nhập giờ (0–23) và phút (0–59)." };
      const at = atDay(`${hh}:${mm}`, k, simNow);
      if (at <= simNow) return { ok: false, err: `Thời điểm này đã qua. Hãy chọn sau ${fmtTime(simNow)} hôm nay.` };
      return { ok: true, mode, at, mins: Math.round((at - simNow) / MIN), label: `lúc ${fmtWhen(at)}` };
    }
    function renderPresets() {
      const box = root.querySelector(".tp-presets");
      const list = presetsAt();
      const key = list.map((p) => p.label).join("|");
      if (box.dataset.key === key) return;
      box.dataset.key = key;
      box.innerHTML = list.map((p, i) => `<button type="button" class="chip" data-i="${i}" data-log="Hẹn giờ: ${esc(p.label)}">${esc(p.label)}</button>`).join("");
      box.querySelectorAll(".chip").forEach((c) => (c.onclick = () => {
        const p = list[+c.dataset.i], at = atDay(p.hm, p.dayOffset, simNow), d = new Date(at);
        HH.value = pad(d.getHours()); MM.value = pad(d.getMinutes()); DAY.value = String(dayDiff(at, simNow));
        update();
      }));
    }
    function update() {
      root.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("on", b.dataset.mode === mode));
      root.querySelectorAll(".tp-pane").forEach((p) => (p.hidden = p.dataset.pane !== mode));
      renderPresets();
      const v = get();
      const curMins = num(H.value, 0) * 60 + num(M.value, 0);
      root.querySelectorAll("[data-mins]").forEach((c) => c.classList.toggle("on", +c.dataset.mins === curMins));
      root.querySelectorAll(".tp-presets .chip").forEach((c) => {
        const p = presetsAt()[+c.dataset.i];
        c.classList.toggle("on", !!p && v.ok && v.mode === "at" && v.at === atDay(p.hm, p.dayOffset, simNow));
      });
      preview.classList.toggle("err", !v.ok);
      preview.textContent = v.ok ? `→ Sẽ nhắc lúc ${fmtWhen(v.at)} (sau ${fmtDur(v.mins)})` : v.err;
    }
    function flash() {
      update();
      preview.classList.remove("shake"); void preview.offsetWidth; preview.classList.add("shake");
      log(`[Hệ thống] Giờ nhắc chưa hợp lệ: ${preview.textContent}`);
    }
    root.querySelectorAll(".seg-btn").forEach((b) => (b.onclick = () => { mode = b.dataset.mode; update(); }));
    root.querySelectorAll("[data-mins]").forEach((c) => (c.onclick = () => {
      const m = +c.dataset.mins; H.value = Math.floor(m / 60); M.value = m % 60; update();
    }));
    root.querySelectorAll("input, select").forEach((f) => f.addEventListener("input", update));
    update();
    const p = { root, get, update, flash };
    livePickers.add(p);
    return p;
  }
  /** Mở bộ chọn giờ trong một bottom sheet. onPick(v) nhận kết quả của timePicker.get(). */
  function pickTime({ title, sub = "", initial, confirm = "Đặt nhắc", onPick, onCancel }) {
    const sh = sheet(`
      <p class="card-title">${esc(title)}</p>
      ${sub ? `<p class="small muted" style="margin:0 0 10px">${esc(sub)}</p>` : ""}
      <div class="tp-host"></div>
      <div class="row" style="margin-top:14px">
        <button class="btn" data-pk="cancel">Huỷ</button><span class="spacer"></span>
        <button class="btn btn-primary" data-pk="ok">${esc(confirm)}</button>
      </div>`, { onClose: onCancel });
    const tp = timePicker(sh.querySelector(".tp-host"), { initial });
    sh.querySelector('[data-pk="cancel"]').onclick = () => { closeSheet(); onCancel && onCancel(); };
    sh.querySelector('[data-pk="ok"]').onclick = () => {
      const v = tp.get();
      if (!v.ok) return tp.flash();
      closeSheet();
      onPick(v);
    };
    return tp;
  }

  /* ================================================================
   * CÁC CẢNH
   * ================================================================ */
  const state = {};
  let thumbEl = null;

  /** Cột lời dẫn. actions = [{ label, onClick, id? }]; nút đầu là nút chính (#sd-cta). */
  function setSide({ clock, live = false, date = "", title, text, actions = [] }) {
    side.innerHTML = `
      <div class="sd-clock" ${live ? "data-live-clock" : ""}>${esc(live ? fmtTime(simNow) : clock)}</div>
      ${date ? `<div class="sd-date">${esc(date)}</div>` : ""}
      <div class="sd-title">${esc(title)}</div>
      <p class="sd-text">${esc(text)}</p>
      <div class="sd-actions">${actions.map((a, i) => `<button class="btn ${i === 0 ? "btn-primary" : ""}" id="${a.id || (i === 0 ? "sd-cta" : "sd-act-" + i)}">${esc(a.label)}</button>`).join("")}</div>`;
    const btns = side.querySelectorAll(".sd-actions button");
    actions.forEach((a, i) => (btns[i].onclick = a.onClick));
  }
  const dateTag = (t) => (dayDiff(t, START) ? fmtDate(t) : "");

  /** Lời dẫn theo thời điểm cầm điện thoại lên. */
  function placeOf(t) {
    const k = dayDiff(t, START), d = new Date(t), h = d.getHours() + d.getMinutes() / 60, P = F.places;
    if (k === 0) return h < 18.5 ? P.commute : h < 22.5 ? P.home : P.late;
    if (k === 1) return h < 5 ? P.late : h < 12 ? P.morning : P.nextday;
    return P.later;
  }

  function sceneContext() {
    enter("context");
    ticking = false;
    simNow = START;
    chatApp();
    clearLayer();
    const s = F.scenes.context;
    setSide({
      clock: s.clock, title: s.title, text: s.text,
      actions: [{ label: s.cta, onClick: () => {
        chatApp(); // luôn chụp đúng màn hình tin nhắn, kể cả khi người thử đã bấm sang màn khác
        flashEl.classList.remove("go"); void flashEl.offsetWidth; flashEl.classList.add("go");
        sceneT1();
      } }],
    });
  }

  function sceneT1() {
    enter("t1");
    ticking = true;
    thumbEl = el(`<div class="thumb-float" data-log="Bấm ảnh thu nhỏ vừa chụp">${shot("task", { scale: 0.26 })}</div>`);
    thumbEl.onclick = () => { if (OPT.onThumbClick) OPT.onThumbClick(api); };
    layer.appendChild(thumbEl);
    const s = F.scenes.t1;
    setSide({ live: true, title: s.title, text: s.text, actions: [{ label: s.cta, onClick: sceneTravel }] });
    OPT.t1 && OPT.t1(api);
  }

  /** Cất điện thoại: thời gian nhảy thẳng tới lời nhắc gần nhất (hoặc tới lúc về nhà). */
  function sceneTravel() {
    const target = nextStop();
    if (target == null) return sceneEnd();
    enter("travel");
    ticking = false;
    clearLayer();
    thumbEl = null;
    statusBar({ dark: true, hidden: true });
    app.innerHTML = `<div class="phone-off"></div>`;
    const mins = (target - simNow) / MIN;
    const ringing = activeReminders().some((r) => r.at > simNow && r.at <= target);
    const pl = placeOf(target);
    const text = target === HOME_AT ? F.scenes.travel.homeText : pl.travel;
    log(`[Hệ thống] Thời gian trôi tới ${fmtWhen(target)} (${fmtDur(mins)})${ringing ? " · có lời nhắc" : ""}`);
    setSide({
      clock: fmtTime(target), date: dateTag(target),
      title: mins < 1 ? "Một lát sau…" : `${fmtDur(mins)} sau…`,
      text: ringing ? `${text} ${F.scenes.travel.buzz}` : text,
      actions: [{ label: F.scenes.travel.cta, onClick: () => { simNow = target; sceneT2(); } }],
    });
  }

  function sceneT2() {
    enter("t2");
    ticking = true;
    dueReminders().forEach((r) => (r.fired = true)); // đã nằm sẵn trên màn hình khoá, không bật banner
    clearLayer();
    lockScreen();
    renderT2Side();
    OPT.t2 && OPT.t2(api);
  }
  function renderT2Side() {
    const s = F.scenes.t2, pl = placeOf(simNow), nx = nextStop();
    const actions = [{ label: s.cta, onClick: sceneEnd }];
    if (nx) actions.push({ id: "sd-wait", label: `${s.wait} ${fmtWhen(nx)}`, onClick: sceneTravel });
    setSide({ live: true, date: dateTag(simNow), title: pl.title, text: pl.t2 || s.text, actions });
  }

  function sceneEnd() {
    enter("end");
    ticking = false;
    clearLayer();
    statusBar({});
    const last = IDX >= 2;
    app.innerHTML = `<div class="done"><div><div class="big">✓</div>
      <h2>Xong phương án ${esc(OPT.option)}</h2>
      <p class="muted">${last ? "Bạn đã thử đủ cả 3 phương án." : "Chuyển sang phương án tiếp theo khi bạn sẵn sàng."}</p></div></div>`;
    // Sau phương án cuối: nhắc lại cả 3 theo đúng thứ tự đã thử, mô tả trung tính chỉ nêu cơ chế,
    // để người thử nhớ lại khi trả lời câu hỏi so sánh (không xếp hạng, không gợi ý phương án nào tốt hơn).
    const recap = last ? `
      <div class="section-label">Bạn đã thử theo thứ tự</div>
      ${ORDER.split("").map((o, i) => `
        <div class="card" style="padding:10px 12px">
          <b>${i + 1}. Phương án ${esc(o)} · ${esc(F.optionNames[o])}</b>
          <div class="small muted">${esc(F.optionSummaries[o])}</div>
        </div>`).join("")}` : "";
    side.innerHTML = `
      <div class="sd-title">Kết thúc phương án ${esc(OPT.option)}</div>
      <p class="sd-text">${last ? "Cảm ơn bạn! Hãy quay lại trò chuyện với người điều phối." : `Tiếp theo: Phương án ${ORDER[IDX + 1]} · ${esc(F.optionNames[ORDER[IDX + 1]])}`}</p>
      ${recap}
      <div class="sd-actions" ${last ? 'style="margin-top:14px"' : ""}>
        ${last ? `<a class="btn btn-primary" href="index.html">⌂ Về trang đầu</a>`
               : `<a class="btn btn-primary" href="${nextUrl(IDX + 1)}">Sang phương án ${ORDER[IDX + 1]} →</a>`}
      </div>`;
  }

  /* ---------------- API cho từng option ---------------- */
  const api = {
    F, state, esc, el, MIN, START, HOME_AT,
    get app() { return app; },
    get layer() { return layer; },
    get thumb() { return thumbEl; },
    /** Tên cảnh hiện tại: "context" | "t1" | "travel" | "t2" | "end". Dùng để chặn setTimeout chạy sai cảnh. */
    get scene() { return scene; },
    /** Giờ mô phỏng hiện tại (ms). */
    get now() { return simNow; },
    // thời gian
    atDay, fmtTime, fmtDate, fmtWhen, fmtDur, relDay, longDate,
    // màn hình
    shot, quote, viewShot, openGallery, chatApp, chatList, lockScreen, home, screen, remindersApp,
    // hẹn giờ & lời nhắc
    timePicker, pickTime, setReminder, updateReminder, removeReminder, getReminder, openReminder,
    // lớp phủ
    sheet, closeSheet, toast, banner, log, statusBar, setClock,
    hideThumb() { if (thumbEl) thumbEl.remove(); thumbEl = null; },
  };

  /* ---------------- bảng ghi chú điều phối (Shift + F) ---------------- */
  function renderFacPanel() {
    const rows = readLog();
    let prev = null;
    const tr = rows.map((r) => {
      const gap = prev ? Math.round((r.ms - prev.ms) / 1000) : 0;
      prev = r;
      return `<tr class="${gap >= 3 ? "gap" : ""}"><td>${esc(r.clock)}</td><td>+${gap}s</td><td>${esc(r.sim || "")}</td><td>${esc(r.tester)}/${esc(r.option)}</td><td>${esc(r.scene)}</td><td>${esc(r.label)}</td></tr>`;
    }).join("");
    facPanel.innerHTML = `
      <div class="row"><b>Ghi chú điều phối · Phương án ${esc(OPT.option)}</b><span class="spacer"></span>
        <button class="btn btn-sm" id="fp-close">Đóng (Shift+F)</button></div>
      ${NOTES_HTML}
      <h3>Nhật ký thao tác · Người thử ${esc(TESTER)}</h3>
      <p class="small muted">Dòng tô vàng: người thử dừng ≥ 3 giây trước thao tác đó (gợi ý điểm do dự, cần đối chiếu với quan sát trực tiếp). Cột “Giờ ĐT” là giờ mô phỏng trên điện thoại.</p>
      <div class="row" style="margin-bottom:8px">
        <button class="btn btn-sm" id="fp-copy">Sao chép nhật ký (TSV)</button>
        <button class="btn btn-sm" id="fp-clear">Xoá nhật ký</button>
      </div>
      <table><tr><th>Giờ thật</th><th>Δ</th><th>Giờ ĐT</th><th>Người/PA</th><th>Cảnh</th><th>Thao tác</th></tr>${tr}</table>`;
    facPanel.querySelector("#fp-close").onclick = () => (facPanel.hidden = true);
    facPanel.querySelector("#fp-copy").onclick = () => {
      const tsv = ["clock\tsim\ttester\toption\tscene\tlabel", ...rows.map((r) => [r.clock, r.sim || "", r.tester, r.option, r.scene, r.label].join("\t"))].join("\n");
      navigator.clipboard.writeText(tsv).then(() => alert("Đã sao chép nhật ký."));
    };
    facPanel.querySelector("#fp-clear").onclick = () => {
      if (confirm("Xoá toàn bộ nhật ký thao tác của phiên này?")) { sessionStorage.removeItem(LOG_KEY); renderFacPanel(); }
    };
  }
  document.addEventListener("keydown", (e) => {
    if (e.shiftKey && (e.key === "F" || e.key === "f") && facPanel) {
      const tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea") return; // đang gõ chữ hoa trong ô nhập
      facPanel.hidden = !facPanel.hidden;
      if (!facPanel.hidden) renderFacPanel();
    }
  });

  /* ---------------- khởi động ---------------- */
  window.Frame = {
    init(opt) {
      OPT = opt;
      const tpl = document.getElementById("facilitator-notes");
      NOTES_HTML = tpl ? tpl.innerHTML : NOTES_HTML;
      document.title = `Phương án ${opt.option} · ${F.optionNames[opt.option] || ""}`;
      buildShell();
      log(`=== BẮT ĐẦU phương án ${opt.option} (${IDX + 1}/3, thứ tự ${ORDER})`);
      sceneContext();
    },
  };
})();
