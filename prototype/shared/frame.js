/*
 * KHUNG DÙNG CHUNG CHO A / B / C
 * ------------------------------------------------------------------
 * Luồng chung (giống hệt ở cả 3 option):
 *   context (17:06, tin nhắn)  → [chụp màn hình]
 *   t1      (17:06)            → opt.t1(api)   ← ĐIỂM KHÁC BIỆT #1
 *   travel  (chuyển cảnh 20:00)
 *   t2      (20:00, màn hình khoá) → opt.t2(api) ← ĐIỂM KHÁC BIỆT #2
 *   end     (kết thúc, sang option tiếp theo)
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

  /* ---------------- ảnh chụp màn hình (render HTML) ---------------- */
  function renderParts(parts, hl) {
    return parts.map((p) => (p.key && hl.includes(p.key) ? `<mark class="hl">${esc(p.text)}</mark>` : esc(p.text))).join("");
  }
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
      sinceStart: Math.round((Date.now() - t0) / 1000), label: String(label).slice(0, 80),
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
    log(`Sửa “${f.dataset.label || f.name || "trường"}” → ${f.value}`);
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
          <div class="statusbar"><span class="sb-time">17:06</span><span>📶 🔋</span></div>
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

  function setSide(key, onCta, extraHtml = "") {
    const s = F.scenes[key];
    side.innerHTML = `
      <div class="sd-clock">${esc(s.clock)}</div>
      <div class="sd-title">${esc(s.title)}</div>
      <p class="sd-text">${esc(s.text)}</p>
      <div class="sd-actions"><button class="btn btn-primary" id="sd-cta">${esc(s.cta)}</button>${extraHtml}</div>`;
    side.querySelector("#sd-cta").onclick = onCta;
  }
  function setClock(t, dark = false) { sbTime.textContent = t; statusbar.classList.toggle("dark", dark); }
  function clearLayer() { layer.innerHTML = ""; }
  function enter(name) { scene = name; log(`— vào cảnh: ${name}`); }

  /* ---------------- màn hình hệ thống dùng chung ---------------- */
  function chatApp({ withLater = false } = {}) {
    const s = F.shots.task;
    const later = withLater ? `<div class="sc-divider">— ${F.laterMessages.length} tin nhắn mới —</div>${renderMessages(F.laterMessages, [])}` : "";
    app.innerHTML = `<div class="shot-chat" style="min-height:calc(100% + 40px);margin-top:-40px">
      <div class="sc-head"><div class="sc-back">‹</div><div><b>${esc(s.group)}</b><small>${esc(s.members)}</small></div></div>
      <div class="sc-body">${renderMessages(s.messages, [])}${later}</div></div>`;
    if (withLater) app.scrollTop = app.scrollHeight;
  }

  function openGallery({ onBack } = {}) {
    const ids = Object.keys(F.shots).sort((a, b) => F.shots[b].takenAt.localeCompare(F.shots[a].takenAt));
    const filler = Array.from({ length: 9 }, (_, i) => `<div class="g-tile" style="background:hsl(${(i * 47) % 360},18%,${78 - (i % 3) * 6}%)"></div>`).join("");
    app.innerHTML = `
      <div class="app-head">${onBack ? `<button class="ah-back" data-log="Ảnh: quay lại">‹</button>` : ""}
        <div><div class="ah-title">Ảnh chụp màn hình</div><div class="ah-sub">${ids.length} ảnh hôm nay</div></div></div>
      <div class="gallery">
        ${ids.map((id) => `<button class="g-tile" data-id="${id}" data-log="Ảnh: mở ảnh ${id} (${F.shots[id].takenAt})">${shot(id, { scale: 121 / 366 })}<span class="g-time">${F.shots[id].takenAt}</span></button>`).join("")}
        ${filler}
      </div>`;
    if (onBack) app.querySelector(".ah-back").onclick = onBack;
    app.querySelectorAll(".g-tile[data-id]").forEach((b) => {
      b.onclick = () => viewShot(b.dataset.id, { onBack: () => openGallery({ onBack }) });
    });
  }

  function viewShot(id, { onBack, highlight = [] } = {}) {
    const s = F.shots[id];
    app.innerHTML = `
      <div class="app-head"><button class="ah-back" data-log="Xem ảnh: quay lại">‹</button>
        <div><div class="ah-title">Hôm nay ${esc(s.takenAt)}</div><div class="ah-sub">Ảnh chụp màn hình · ${esc(s.app)}</div></div></div>
      ${shot(id, { highlight })}`;
    app.querySelector(".ah-back").onclick = onBack || (() => openGallery());
  }

  function lockScreen() {
    setClock("", true);
    app.innerHTML = `<div class="lock">
      <div class="lock-date">${esc(F.day.today)}</div>
      <div class="lock-clock">20:00</div>
      <div class="lock-list"></div>
      <button class="lock-unlock" data-log="Mở khoá màn hình">Mở khoá</button></div>`;
    app.querySelector(".lock-unlock").onclick = home;
  }

  function home() {
    setClock("20:00", true);
    app.innerHTML = `<div class="home"><div class="home-grid">
      <button class="home-app" data-app="photos" data-log="Home: mở Ảnh"><i>🖼️</i>Ảnh</button>
      <button class="home-app" data-app="chat" data-log="Home: mở Zalo"><i>💬</i>Zalo</button>
      <button class="home-app" data-log="Home: mở Lịch"><i>📅</i>Lịch</button>
      <button class="home-app" data-log="Home: mở Nhắc"><i>⏰</i>Nhắc</button>
      <button class="home-app" data-log="Home: mở TikTok"><i>🎵</i>TikTok</button>
      <button class="home-app" data-log="Home: mở Ngân hàng"><i>🏦</i>Ngân hàng</button>
    </div></div>`;
    const back = () => home();
    app.querySelector('[data-app="photos"]').onclick = () => { setClock("20:00"); openGallery({ onBack: back }); };
    app.querySelector('[data-app="chat"]').onclick = () => {
      setClock("20:00");
      chatApp({ withLater: true });
      const h = app.querySelector(".sc-back");
      h.style.cursor = "pointer"; h.dataset.log = "Zalo: quay lại"; h.onclick = back;
    };
  }

  function addLockNotification({ app: appName = "Ảnh", icon = "🖼️", time = "bây giờ", title, body, onOpen, log: lg }) {
    const list = app.querySelector(".lock-list");
    if (!list) return null;
    const n = el(`<button class="notif" data-log="${esc(lg || "Thông báo: " + title)}">
      <div class="nf-top"><span>${icon} ${esc(appName)}</span><span>${esc(time)}</span></div>
      <div class="nf-title">${esc(title)}</div><div class="nf-body">${body}</div></button>`);
    if (onOpen) n.onclick = () => { setClock("20:00"); onOpen(); };
    list.appendChild(n);
    return n;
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
  function banner({ app: appName = "Ảnh", icon = "🖼️", title, body, onOpen, ms = 6000 }) {
    const n = el(`<button class="notif notif-banner" data-log="Banner: ${esc(title)}">
      <div class="nf-top"><span>${icon} ${esc(appName)}</span><span>bây giờ</span></div>
      <div class="nf-title">${esc(title)}</div><div class="nf-body">${body}</div></button>`);
    n.onclick = () => { n.remove(); onOpen && onOpen(); };
    layer.appendChild(n);
    if (ms) setTimeout(() => n.remove(), ms);
    return n;
  }

  /* ---------------- các cảnh ---------------- */
  const state = {};
  let thumbEl = null;

  function sceneContext() {
    enter("context");
    setClock("17:06");
    chatApp();
    clearLayer();
    setSide("context", () => {
      flashEl.classList.remove("go"); void flashEl.offsetWidth; flashEl.classList.add("go");
      sceneT1();
    });
  }

  function sceneT1() {
    enter("t1");
    thumbEl = el(`<div class="thumb-float" data-log="Bấm ảnh thu nhỏ vừa chụp">${shot("task", { scale: 0.26 })}</div>`);
    thumbEl.onclick = () => { if (OPT.onThumbClick) OPT.onThumbClick(api); };
    layer.appendChild(thumbEl);
    setSide("t1", sceneTravel);
    OPT.t1 && OPT.t1(api);
  }

  function sceneTravel() {
    enter("travel");
    clearLayer();
    app.innerHTML = `<div style="height:100%;margin-top:-40px;background:#000"></div>`;
    setClock("", true);
    setSide("travel", sceneT2);
  }

  function sceneT2() {
    enter("t2");
    clearLayer();
    lockScreen();
    setSide("t2", sceneEnd);
    OPT.t2 && OPT.t2(api);
  }

  function sceneEnd() {
    enter("end");
    clearLayer();
    setClock("20:00");
    const last = IDX >= 2;
    app.innerHTML = `<div class="done"><div><div class="big">✓</div>
      <h2>Xong phương án ${esc(OPT.option)}</h2>
      <p class="muted">${last ? "Bạn đã thử đủ cả 3 phương án." : "Chuyển sang phương án tiếp theo khi bạn sẵn sàng."}</p></div></div>`;
    side.innerHTML = `
      <div class="sd-title">Kết thúc phương án ${esc(OPT.option)}</div>
      <p class="sd-text">${last ? "Cảm ơn bạn! Hãy quay lại trò chuyện với người điều phối." : `Tiếp theo: Phương án ${ORDER[IDX + 1]} · ${esc(F.optionNames[ORDER[IDX + 1]])}`}</p>
      <div class="sd-actions">
        ${last ? `<a class="btn btn-primary" href="index.html">⌂ Về trang đầu</a>`
               : `<a class="btn btn-primary" href="${nextUrl(IDX + 1)}">Sang phương án ${ORDER[IDX + 1]} →</a>`}
      </div>`;
  }

  /* ---------------- API cho từng option ---------------- */
  const api = {
    F, state, esc, el,
    get app() { return app; },
    get layer() { return layer; },
    get thumb() { return thumbEl; },
    /** Tên cảnh hiện tại: "context" | "t1" | "travel" | "t2" | "end". Dùng để chặn setTimeout chạy sai cảnh. */
    get scene() { return scene; },
    shot, quote, viewShot, openGallery, chatApp, lockScreen, home,
    addLockNotification, sheet, closeSheet, toast, banner, log,
    setClock,
    hideThumb() { if (thumbEl) thumbEl.remove(); thumbEl = null; },
    /** Cho phép option thêm nút phụ ở cột lời dẫn (hiếm khi cần). */
    sideNote(html) { side.querySelector(".sd-actions").insertAdjacentHTML("beforeend", html); },
  };

  /* ---------------- bảng ghi chú điều phối (Shift + F) ---------------- */
  function renderFacPanel() {
    const notes = NOTES_HTML;
    const rows = readLog();
    let prev = null;
    const tr = rows.map((r) => {
      const gap = prev ? Math.round((r.ms - prev.ms) / 1000) : 0;
      prev = r;
      return `<tr class="${gap >= 3 ? "gap" : ""}"><td>${esc(r.clock)}</td><td>+${gap}s</td><td>${esc(r.tester)}/${esc(r.option)}</td><td>${esc(r.scene)}</td><td>${esc(r.label)}</td></tr>`;
    }).join("");
    facPanel.innerHTML = `
      <div class="row"><b>Ghi chú điều phối · Phương án ${esc(OPT.option)}</b><span class="spacer"></span>
        <button class="btn btn-sm" id="fp-close">Đóng (Shift+F)</button></div>
      ${notes}
      <h3>Nhật ký thao tác · Người thử ${esc(TESTER)}</h3>
      <p class="small muted">Dòng tô vàng: người thử dừng ≥ 3 giây trước thao tác đó (gợi ý điểm do dự, cần đối chiếu với quan sát trực tiếp).</p>
      <div class="row" style="margin-bottom:8px">
        <button class="btn btn-sm" id="fp-copy">Sao chép nhật ký (TSV)</button>
        <button class="btn btn-sm" id="fp-clear">Xoá nhật ký</button>
      </div>
      <table><tr><th>Giờ</th><th>Δ</th><th>Người/PA</th><th>Cảnh</th><th>Thao tác</th></tr>${tr}</table>`;
    facPanel.querySelector("#fp-close").onclick = () => (facPanel.hidden = true);
    facPanel.querySelector("#fp-copy").onclick = () => {
      const tsv = ["clock\ttester\toption\tscene\tlabel", ...rows.map((r) => [r.clock, r.tester, r.option, r.scene, r.label].join("\t"))].join("\n");
      navigator.clipboard.writeText(tsv).then(() => alert("Đã sao chép nhật ký."));
    };
    facPanel.querySelector("#fp-clear").onclick = () => {
      if (confirm("Xoá toàn bộ nhật ký thao tác của phiên này?")) { sessionStorage.removeItem(LOG_KEY); renderFacPanel(); }
    };
  }
  document.addEventListener("keydown", (e) => {
    if (e.shiftKey && (e.key === "F" || e.key === "f") && facPanel) {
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
