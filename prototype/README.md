# Micro-prototype A/B/C — khung dùng chung

Mở `index.html` bằng trình duyệt (không cần cài gì, không có backend). Chọn người thử → prototype tự chạy theo thứ tự luân phiên.

| Người thử | Thứ tự |
| :---: | :---: |
| 1 | A → B → C |
| 2 | B → C → A |
| 3 | C → A → B |

## Cấu trúc

```
prototype/
├── index.html        Trang đầu: tình huống, nhiệm vụ, chọn người thử
├── option-a.html     Option A · Tự ghim việc        (phụ trách: Đào Ngọc Hân)
├── option-b.html     Option B · Thẻ gợi ý việc      (phụ trách: Vũ Quốc Đạt)
├── option-c.html     Option C · Bản tin việc buổi tối (phụ trách: Trần Trung Kiên)
└── shared/           ← PHẦN 70% DÙNG CHUNG — sửa ở đây là sửa cho cả 3
    ├── fixture.js    Dữ liệu mẫu: 3 ảnh chụp, kết quả AI dựng sẵn, lời dẫn từng cảnh
    ├── frame.js      Luồng cảnh, điện thoại, thư viện ảnh, màn hình khoá, nhật ký thao tác
    └── style.css     Bộ linh kiện giao diện (nút, thẻ, nhãn độ tự tin, tô sáng, sheet, toast)
```

## Luồng chung (giống hệt ở A/B/C)

```
context 17:06 ──[📸 Chụp màn hình]──► t1 (từ 17:06) ──[🚶 Cất điện thoại]──► travel ──[📱 Cầm điện thoại lên]──► t2 ──[✓ Tôi đã biết cần làm gì]──► end
                                       ▲ opt.t1(api)                       ▲                                     │ ▲ opt.t2(api)
                                                                           └──[⏭ Cất điện thoại, đợi tới …]──────┘
```

Người thử luôn có thể bấm nút ở cột trái để đi tiếp, nên **bỏ qua cũng là một hành vi được ghi lại**.

### Thời gian mô phỏng

- Đồng hồ điện thoại bắt đầu ở **17:06** và **chạy theo giây thật** khi điện thoại đang trên tay (t1, t2). Ở context, travel, end thì đứng yên.
- Khi bấm **Cất điện thoại**, thời gian nhảy thẳng tới **lời nhắc gần nhất** người thử (hoặc AI) đã đặt. Nếu không có lời nhắc nào sớm hơn thì nhảy tới **20:00** (về đến nhà). Ví dụ: lúc 17:07 đặt *Nhắc tôi sau 17 phút* → cầm điện thoại lên lúc **17:24**, trên đường về nhà.
- Ở t2, nếu còn lời nhắc phía sau (hoặc chưa tới 20:00), cột trái có thêm nút **⏭ Cất điện thoại, đợi tới …** để đi tiếp tới mốc đó. Lời dẫn đổi theo giờ: trên đường về (trước 18:30), ở nhà, đêm muộn, sáng hôm sau…
- Lời nhắc đến giờ khi điện thoại đang trên tay thì hiện banner; khi cầm điện thoại lên thì nằm sẵn trên màn hình khoá. **Thông báo đã mở thì rời khỏi màn hình khoá** như điện thoại thật (vẫn còn trong app Nhắc); dời giờ thì sẽ báo lại vào giờ mới.

### Bộ chọn giờ dùng chung

Mọi chỗ hẹn giờ ở A/B/C đều dùng chung một bộ chọn: **Nhắc tôi sau** (nhập giờ + phút, vd. 17 phút, 1 giờ 43 phút) hoặc **Vào lúc** (nhập giờ : phút + chọn ngày trong 14 ngày tới, vd. 08:37 ngày mai). Có nút chọn nhanh (15 phút / 30 phút / 1 giờ / 3 giờ; Tối nay 20:00 / Sáng mai 07:30). Dòng xem trước luôn ghi rõ *“Sẽ nhắc lúc 17:24 hôm nay (sau 17 phút)”*; thời điểm đã qua hoặc ít hơn 1 phút bị chặn kèm lời giải thích.

| Option | Chỗ dùng bộ chọn giờ |
| :---: | :--- |
| A | Bảng *Ghim việc* (mặc định *Vào lúc 20:00 hôm nay*), nút *⏰ Nhắc lại…*, nút *✎ Sửa* |
| B | Nút *Đổi giờ* trên thẻ gợi ý (mặc định giờ AI đề xuất 20:00), nút *⏰ Nhắc lại…* |
| C | *✎ Sửa* trong bản tin: đổi sang giờ khác 20:00 thì có thêm thông báo riêng đúng giờ đó |

### Điện thoại mô phỏng: mọi nút đều bấm được

Màn hình chính có ô **🔔 thông báo** và 6 app: **Ảnh** (3 ảnh chụp hôm nay + ảnh cũ), **Zalo** (danh sách chat, nhóm dự án hiện thêm tin mới theo giờ mô phỏng), **Lịch**, **Nhắc** (mọi lời nhắc: đã đến giờ / sắp tới / đã xong), **TikTok**, **Ngân hàng** (lịch sử giao dịch → biên lai). Mọi màn hình đều có nút quay lại. Ở A/B/C, *✓ Xong việc* đổi trạng thái thật (có *Hoàn tác* và *↺ Chưa xong*), *⏰ Nhắc lại…* dời lời nhắc tới giờ mới.

## Mỗi thành viên chỉ viết trong file option của mình

```js
Frame.init({
  option: "A",
  onThumbClick(api) { /* bấm ảnh thu nhỏ vừa chụp */ },
  t1(api) { /* ngay sau khi chụp (17:06) */ },
  t2(api) { /* mỗi lần cầm điện thoại lên — màn hình khoá và thông báo đã có sẵn */ },
});
```

Muốn có thông báo ở t2 thì **đăng ký lời nhắc** bằng `api.setReminder(...)` (ở t1 hoặc bất cứ lúc nào). Khung tự lo banner, màn hình khoá, app Nhắc và điểm dừng của cảnh travel.

### `api` có gì

| Hàm / thuộc tính | Dùng để |
| :--- | :--- |
| `api.F` | Toàn bộ fixture (`F.shots`, `F.ai`, `F.manual`, `F.day`, `F.timePresets`) |
| `api.state` | Object chia sẻ giữa các cảnh |
| `api.app`, `api.layer` | Vùng nội dung điện thoại / lớp phủ phía trên |
| `api.scene`, `api.now` | Cảnh hiện tại; giờ mô phỏng hiện tại (ms) |
| `api.HOME_AT`, `api.atDay(hm, dayOffset)` | Mốc 20:00 hôm chụp; thời điểm `hh:mm` của ngày chụp + `dayOffset` |
| `api.fmtTime(t)`, `api.fmtWhen(t)`, `api.fmtDur(mins)`, `api.longDate(t)` | `17:24` · `17:24 hôm nay` / `07:30 ngày mai (Thứ Năm 03/12)` · `1 giờ 43 phút` · `Thứ Tư, 2 tháng 12` |
| `api.timePicker(host, {initial})` | Gắn bộ chọn giờ vào `host`. `initial`: `{mode:"after", mins}` hoặc `{mode:"at", at}`. Trả về `{get, flash}`; `get()` → `{ok, at, mins, label}` hoặc `{ok:false, err}` |
| `api.pickTime({title, sub, initial, confirm, onPick, onCancel})` | Mở bộ chọn giờ trong bottom sheet |
| `api.setReminder({key, at, title, body, icon, app, onOpen, status})` | Đăng ký / cập nhật lời nhắc (`status`: `"active"` hoặc `"done"`) |
| `api.updateReminder(key, patch)`, `api.removeReminder(key)`, `api.getReminder(key)`, `api.openReminder(key)` | Sửa (vd. dời giờ, đánh dấu xong) / xoá / đọc / mở lời nhắc |
| `api.shot(id, {scale, highlight})` | HTML của ảnh `task` / `food` / `bill`, có thể tô sáng `["request","deadline","link"]` hoặc `["amount","to"]` |
| `api.quote(id, highlight)` | Trích đoạn chữ gốc AI đã đọc (minh chứng) |
| `api.screen({title, sub, body, onBack, key})` | Một màn hình app chuẩn có nút quay lại; trả về phần tử gốc |
| `api.viewShot(id, {onBack, highlight})` | Mở ảnh toàn màn hình |
| `api.openGallery()`, `api.chatApp()`, `api.chatList()`, `api.remindersApp()` | Mở app Ảnh / nhóm chat / danh sách chat / app Nhắc |
| `api.lockScreen()`, `api.home()` | Màn hình khoá / màn hình chính |
| `api.banner({title, body, onOpen})` | Thông báo trượt xuống từ trên |
| `api.sheet(html, {onClose})`, `api.closeSheet()` | Bottom sheet |
| `api.toast(text, {undo, ms})` | Thông báo ngắn, có nút Hoàn tác nếu truyền `undo` |
| `api.hideThumb()`, `api.thumb` | Ẩn / truy cập ảnh thu nhỏ nổi |
| `api.log(label)` | Ghi thêm một dòng vào nhật ký thao tác (các nút bấm đã tự ghi) |

### Class CSS dùng chung (không tự tạo màu / kiểu riêng)

`btn btn-primary btn-ghost btn-sm btn-block` · `chips chip chip.on` · `card card.warn card-title` · `kv` (bảng nhãn–giá trị) · `badge badge-high badge-low badge-muted` · `warn-line` · `section-label` · `app-head ah-back ah-title ah-sub` · `row spacer pad muted small`

Nhãn nút bấm nên rõ nghĩa vì nhật ký tự ghi theo chữ trên nút. Có thể đặt `data-log="..."` để ghi nhãn khác.

## Dành cho người điều phối

- **Shift + F**: mở ghi chú điều phối (We expect / Watch for / Do not explain) và **nhật ký thao tác** có giờ thật, **giờ mô phỏng trên điện thoại** (cột *Giờ ĐT*), khoảng dừng ≥ 3 giây được tô vàng. Nhật ký cũng ghi các sự kiện `[Hệ thống]`: lời nhắc được đặt lúc mấy giờ, thông báo đến, thời gian trôi tới đâu. Không mở khi người thử đang nhìn.
- Nhật ký là **dữ kiện hỗ trợ**, không thay cho quan sát trực tiếp. Đối chiếu trước khi chép vào Feedback Note.
- Sao chép nhật ký (TSV) trước khi đổi người thử; đổi người thử ở trang đầu sẽ xoá nhật ký cũ.
- **Reset**: nút “↺ Làm lại phương án này” hoặc “⌂ Trang đầu” ở thanh trên. Trước phiên thật, ở trang đầu bấm “Xoá nhật ký trước khi bắt đầu phiên thật”.
- **Sau option cuối**, cột trái nhắc lại cả 3 option theo đúng thứ tự vừa thử (mô tả trung tính, chỉ nêu cơ chế) để người thử dễ trả lời câu hỏi so sánh.

## Đưa lên link công khai (GitHub Pages)

Repo → Settings → Pages → Source: `Deploy from a branch` → Branch `main`, thư mục `/ (root)`. Link sẽ là `https://<github-user>.github.io/K5-Track1-Day19-3Gigawatts/prototype/`. Ghi link vào `prototype-link.md`.
