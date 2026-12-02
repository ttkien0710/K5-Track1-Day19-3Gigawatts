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
context 17:06 ──[📸 Chụp màn hình]──► t1 17:06 ──[🚶 Cất điện thoại]──► travel ──► t2 20:00 ──[✓ Tôi đã biết cần làm gì]──► end
                                       ▲ opt.t1(api)                                  ▲ opt.t2(api)
                                       └─ chỉ 2 chỗ này khác nhau giữa A/B/C ─────────┘
```

Người thử luôn có thể bấm nút ở cột trái để đi tiếp, nên **bỏ qua cũng là một hành vi được ghi lại**.

## Mỗi thành viên chỉ viết trong file option của mình

```js
Frame.init({
  option: "A",
  onThumbClick(api) { /* bấm ảnh thu nhỏ vừa chụp */ },
  t1(api) { /* 17:06 — ngay sau khi chụp */ },
  t2(api) { /* 20:00 — màn hình khoá đã có sẵn */ },
});
```

### `api` có gì

| Hàm / thuộc tính | Dùng để |
| :--- | :--- |
| `api.F` | Toàn bộ fixture (`F.shots`, `F.ai`, `F.manual`, `F.day`) |
| `api.state` | Object chia sẻ giữa t1 và t2 (vd. `api.state.pinned = {...}`) |
| `api.app`, `api.layer` | Vùng nội dung điện thoại / lớp phủ phía trên |
| `api.shot(id, {scale, highlight})` | HTML của ảnh `task` / `food` / `bill`, có thể tô sáng `["request","deadline","link"]` hoặc `["amount","to"]` |
| `api.viewShot(id, {onBack, highlight})` | Mở ảnh toàn màn hình |
| `api.openGallery({onBack})` | Mở thư viện ảnh chụp màn hình |
| `api.chatApp({withLater})` | Mở lại nhóm chat (có `withLater` = tin nhắn đã trôi tới 20:00) |
| `api.lockScreen()`, `api.home()` | Màn hình khoá / màn hình chính (có app Ảnh, Zalo) |
| `api.addLockNotification({title, body, onOpen})` | Thêm thông báo lên màn hình khoá (dùng ở t2) |
| `api.banner({title, body, onOpen})` | Thông báo trượt xuống từ trên (dùng ở t1 nếu cần) |
| `api.sheet(html, {onClose})`, `api.closeSheet()` | Bottom sheet |
| `api.toast(text, {undo, ms})` | Thông báo ngắn, có nút Hoàn tác nếu truyền `undo` |
| `api.hideThumb()`, `api.thumb` | Ẩn / truy cập ảnh thu nhỏ nổi |
| `api.log(label)` | Ghi thêm một dòng vào nhật ký thao tác (các nút bấm đã tự ghi) |

### Class CSS dùng chung (không tự tạo màu / kiểu riêng)

`btn btn-primary btn-ghost btn-sm btn-block` · `chips chip chip.on` · `card card.warn card-title` · `kv` (bảng nhãn–giá trị) · `badge badge-high badge-low badge-muted` · `warn-line` · `section-label` · `app-head ah-back ah-title ah-sub` · `row spacer pad muted small`

Nhãn nút bấm nên rõ nghĩa vì nhật ký tự ghi theo chữ trên nút. Có thể đặt `data-log="..."` để ghi nhãn khác.

## Dành cho người điều phối

- **Shift + F**: mở ghi chú điều phối (We expect / Watch for / Do not explain) và **nhật ký thao tác** có giờ, khoảng dừng ≥ 3 giây được tô vàng. Không mở khi người thử đang nhìn.
- Nhật ký là **dữ kiện hỗ trợ**, không thay cho quan sát trực tiếp. Đối chiếu trước khi chép vào Feedback Note.
- Sao chép nhật ký (TSV) trước khi đổi người thử; đổi người thử ở trang đầu sẽ xoá nhật ký cũ.
- **Reset**: nút “↺ Làm lại phương án này” hoặc “⌂ Trang đầu” ở thanh trên.

## Đưa lên link công khai (GitHub Pages)

Repo → Settings → Pages → Source: `Deploy from a branch` → Branch `main`, thư mục `/ (root)`. Link sẽ là `https://<github-user>.github.io/K5-Track1-Day19-3Gigawatts/prototype/`. Ghi link vào `prototype-link.md`.
