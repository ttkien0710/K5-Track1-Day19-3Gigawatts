# K5-Track1-Day19-3Gigawatts

Bài nộp nhóm **3Gigawatts** — **Lab Ngày 19: Ba Human–AI Micro-prototype, kiểm thử A/B/C và một Next Change**.

> **Trạng thái:** đang hoàn thiện. Ba phiên kiểm thử chỉ dùng để phát hiện lỗi tương tác và định hướng vòng sau, **không** dùng để kết luận giải pháp đã được kiểm chứng.

## Cấu trúc repo

| File | Nội dung |
| :--- | :--- |
| [TEAM.md](./TEAM.md) | Tên nhóm, họ tên và mã học viên |
| `three-option-design-sheet.md` | Chặng 1–3: Hypothesis Problem, Comparison Contract, Distance Check, Human–AI Decision Table |
| `prototype-link.md` | Link vào 3 micro-prototype A/B/C |
| [prototype/](./prototype/) | Mã nguồn micro-prototype (HTML/CSS/JS, xem [prototype/README.md](./prototype/README.md)) |
| `prototype-feedback-2A202603779.md` | Phiếu ghi phiên thử do Đào Ngọc Hân điều phối |
| `prototype-feedback-2A202603515.md` | Phiếu ghi phiên thử do Vũ Quốc Đạt điều phối |
| `prototype-feedback-2A202604014.md` | Phiếu ghi phiên thử do Trần Trung Kiên điều phối |
| `group-feedback-synthesis.md` | Tổng hợp 3 phiên và quyết định Next Change |
| `ai-support-log.md` | Nhật ký dùng AI của cả nhóm |

## 1. Case của nhóm

**Làn mở — Thư viện ảnh điện thoại: Phân loại và đặt nhắc từ ảnh chụp màn hình** (giữ nguyên từ [Lab Ngày 17](https://github.com/daongochan/K5-Track1-Day17-3Gigawatts)). Danh sách thành viên ở [TEAM.md](./TEAM.md).

## 2. Hypothesis Problem

> Khi **đang bận việc hoặc đang học mà nhận được một thông tin cần làm sau, rồi chuyển sang một bối cảnh khác (rời chỗ làm, tan học về nhà)**, **người trẻ — học viên hoặc người đi làm — quen dùng ảnh chụp màn hình làm “bộ nhớ tạm”** gặp khó khi **nhớ ra và bắt tay vào làm đúng việc đã chụp khi đã ở bối cảnh mới**, bởi vì **tấm ảnh chỉ là dữ liệu tĩnh: nó không mang theo việc cần làm và không phát ra tín hiệu nào khi người dùng đã chuyển sang bối cảnh khác**, dẫn đến **việc bị bỏ dở cho tới khi có người khác nhắc, xử lý muộn hơn dự định và bị động trước người giao việc**.

- **Bằng chứng Ngày 17:** `P02` *“Nhưng mà lúc về xong mình quên vào mất”* `[01:17]`, đến tối quản lý nhắc mới làm; Insight 1: cả 3 người đều giữ việc quan trọng bằng kênh khác ngoài thư viện ảnh.
- **Ẩn số buổi thử cần trả lời:** lúc đang vội người dùng có chịu xác nhận việc cần làm không, khi lời nhắc đến họ có bắt tay vào việc không, và họ chấp nhận để AI tự quyết đến mức nào.
- **Still Unproven ngay từ đầu:** tần suất quên khi chuyển bối cảnh mới dựa trên 1 ca.

Chi tiết và cách lập luận: [three-option-design-sheet.md › Chặng 1](./three-option-design-sheet.md#chặng-1--khoá-giả-thuyết-từ-insight-summary).

## 3. Three Solution Options

Ba phương án khác nhau ở **ai quyết định “ảnh này là việc cần làm”, và quyết định vào lúc nào**. Cả ba dùng chung tình huống, nhiệm vụ và dữ liệu mẫu.

| Option | Cơ chế | Phổ tự trị | Prototype |
| :---: | :--- | :--- | :--- |
| **A — Tự ghim việc** | Ngay lúc chụp, người dùng tự ghim ảnh, chọn loại việc và giờ nhắc. Không dùng AI. | Thấp · User-led | `prototype/option-a.html` |
| **B — Thẻ gợi ý việc** | AI đọc ảnh vừa chụp và soạn thẻ việc (việc gì, hạn, người giao). Người dùng duyệt hoặc sửa ngay lúc đó. | Trung bình · AI hỏi, người duyệt | `prototype/option-b.html` |
| **C — Bản tin việc buổi tối** | AI âm thầm đọc ảnh và tự đặt nhắc khi đủ tự tin. Lúc 20:00 gửi bản tin để người dùng xem lại, sửa hoặc hoàn tác. | Cao · AI tự làm, người xem lại | `prototype/option-c.html` |

Link chạy thử: xem `prototype-link.md` *(đang bật GitHub Pages)*. Comparison Contract, Distance Check và Human–AI Decision Table: [three-option-design-sheet.md](./three-option-design-sheet.md).

## 4. Đóng góp của từng thành viên

*(mỗi thành viên tự viết phần của mình)*

## 5. Dữ liệu kiểm thử & Bài học

*(điền sau Chặng 6)*

## 6. AI Support Log

*(tóm tắt từ `ai-support-log.md`)*
