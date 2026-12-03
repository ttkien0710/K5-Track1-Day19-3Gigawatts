# K5-Track1-Day19-3Gigawatts

Bài nộp nhóm **3Gigawatts** — **Lab Ngày 19: Ba Human–AI Micro-prototype, kiểm thử A/B/C và một Next Change**.

> **Trạng thái:** đang hoàn thiện. Ba phiên kiểm thử chỉ dùng để phát hiện lỗi tương tác và định hướng vòng sau, **không** dùng để kết luận giải pháp đã được kiểm chứng.

## Cấu trúc repo

| File | Nội dung |
| :--- | :--- |
| [TEAM.md](./TEAM.md) | Tên nhóm, họ tên và mã học viên |
| [three-option-design-sheet.md](./three-option-design-sheet.md) | Chặng 1–5: Hypothesis Problem, Comparison Contract, Distance Check, Human–AI Decision Table, phạm vi prototype và kịch bản thử |
| [prototype-link.md](./prototype-link.md) | Link vào 3 micro-prototype A/B/C |
| [prototype/](./prototype/) | Mã nguồn micro-prototype (HTML/CSS/JS, xem [prototype/README.md](./prototype/README.md)) |
| [prototype-feedback-2A202603779.md](./prototype-feedback-2A202603779.md) | Phiếu ghi phiên thử do Đào Ngọc Hân điều phối |
| `prototype-feedback-2A202603515.md` | Phiếu ghi phiên thử do Vũ Quốc Đạt điều phối *(chờ Đạt cập nhật)* |
| [prototype-feedback-2A202604014.md](./prototype-feedback-2A202604014.md) | Phiếu ghi phiên thử do Trần Trung Kiên điều phối |
| [group-feedback-synthesis.md](./group-feedback-synthesis.md) | Tổng hợp 3 phiên và quyết định Next Change |
| [ai-support-log.md](./ai-support-log.md) | Nhật ký dùng AI của cả nhóm |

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

Link chạy thử: xem [prototype-link.md](./prototype-link.md). Comparison Contract, Distance Check và Human–AI Decision Table: [three-option-design-sheet.md](./three-option-design-sheet.md).

## 4. Đóng góp của từng thành viên

- **Đào Ngọc Hân (`2A202603779`):** Phụ trách **Option A — Tự ghim việc** ([option-a.html](./prototype/option-a.html)); cùng nhóm rà soát giả thuyết từ dữ kiện `P01` Ngày 17 và hoàn thiện **Human–AI Decision Table (Chặng 3)** (nhất là ranh giới không dùng AI của Option A và quy tắc bỏ qua ảnh nhạy cảm như tài khoản, mật khẩu). Trực tiếp điều phối phiên thử `A → B → C` với `P01` (`13:39`), đối chiếu băng ghi âm để hoàn thiện [prototype-feedback-2A202603779.md](./prototype-feedback-2A202603779.md), lập [prototype-link.md](./prototype-link.md) và khung [group-feedback-synthesis.md](./group-feedback-synthesis.md) (phần `P01`), đồng thời phối hợp với Đạt và Kiên tổng hợp Chặng 6.
- **Vũ Quốc Đạt (`2A202603515`):** *(tự điền)*
- **Trần Trung Kiên (`2A202604014`):** Phụ trách **Option C — Bản tin việc buổi tối** ([option-c.html](./prototype/option-c.html)); cùng nhóm xây dựng khung dùng chung ([prototype/shared/](./prototype/shared/), `db0e67c`, `88e76b6`) và hoàn thiện **Human–AI Decision Table (Chặng 3)** (áp dụng *mixed-initiative* cho C: AI tự đặt nhắc khi đủ tự tin, xếp biên lai độ tự tin thấp vào *Cần bạn xác nhận*, mở nhóm *Không phải việc* để giảm rủi ro bỏ sót, giữ nguyên lời nhắc người dùng đã tự sửa giờ khi *Hoàn tác tất cả*). Trực tiếp điều phối phiên thử với `P03` (`11:34` ghi âm trước khi hết pin), soạn [facilitator-script-2A202604014.md](./facilitator-script-2A202604014.md), đối chiếu ghi âm và phản hồi sau phiên để hoàn thiện [prototype-feedback-2A202604014.md](./prototype-feedback-2A202604014.md), đồng thời phối hợp với Hân và Đạt rà soát luồng prototype và tổng hợp Chặng 6.

## 5. Dữ liệu kiểm thử & Bài học

- **Phiên 1 (`P01` — Đào Ngọc Hân dẫn, `A → B → C`, `13:39`):** Người thử chọn **Option B** vì thấy **C** *"dễ bỏ qua công việc"* (khi ảnh review quán ăn bị xếp vào *Không phải việc*) còn **A** phải nhập tay chậm hơn. Tuy vậy, `P01` vẫn **bấm Duyệt cả thẻ biên lai lỗi cài sẵn** (`07:46`) khi thẻ bật nối tiếp bất ngờ, hỏi về căn cứ *Độ tự tin* (`02:49`) và thông tin nhạy cảm (`04:43`), đồng thời nhận xét tính năng chỉ đáp ứng một phần vì ảnh chụp màn hình phục vụ nhiều mục đích ngoài công việc (`12:47`). Chi tiết và ghi chú tách lỗi điều phối xem tại [prototype-feedback-2A202603779.md](./prototype-feedback-2A202603779.md).
- **Phiên 2 (`P02` — Vũ Quốc Đạt dẫn, `B → C → A`):** *(Đạt cập nhật sau phiên thử).*
- **Phiên 3 (`P03` — Trần Trung Kiên dẫn, `C → A → B`, `11:34` ghi âm):** Người thử chọn **Option B** vì thấy giao diện khoa học và có nhiều không gian thao tác hơn, nhưng phản ánh lúc đang bận không thể setup kịp khi pop-up bật lên và chụp màn hình trong bối cảnh khác (như khi chơi game) mà ứng dụng pop-up lên sẽ gây ức chế. Trong quá trình thử, ở **Option A** thao tác đầu tiên là bấm *Ghim việc*; ở **Option C** tại `t₁` người thử cố bấm vào ảnh vừa chụp thay vì chờ tới `20:00`, ở `t₂` lướt đọc *“Vì sao là việc”* và *“Ảnh AI đã bỏ qua”*, bấm **“Không phải việc”** với ảnh biên lai lỗi `450.000 đ`, nhận xét câu chữ AI chưa tự nhiên, hỏi về ảnh camera thường và thắc mắc khi thử mốc `21:05` *(không có câu hỏi bối cảnh mở đầu và người thử không phản hồi câu phân quyền chi tiết Người – AI; cuộc gọi dừng ở `11:15` do hết pin)*. Chi tiết xem [prototype-feedback-2A202604014.md](./prototype-feedback-2A202604014.md).
- **Tổng hợp nhóm, 1 Next Change & Still Unproven:** xem [group-feedback-synthesis.md](./group-feedback-synthesis.md) *(cả nhóm chốt sau khi đủ 3 phiếu)*.

## 6. AI Support Log

Chi tiết đầy đủ xem tại [ai-support-log.md](./ai-support-log.md). Tóm tắt:

- **Trần Trung Kiên (`2A202604014`) dùng Claude Code (Claude Opus 5.5) và Antigravity (Gemini):** dùng Claude Code để hỗ trợ phản biện Socratic/first principles ở Chặng 1–3, biên tập `three-option-design-sheet.md` & mục 2–3 `README.md`, viết mã khung dùng chung và mã chạy được cho `prototype/option-c.html` (cùng bản nháp A/B và dữ liệu mẫu giả lập), nâng cấp bộ chọn giờ/đồng hồ mô phỏng và luồng thẻ ở B/C ngày 03/12 (`db0e67c`, `88e76b6`); dùng Antigravity (Gemini) để trích xuất bản ghi âm `11:34` thành transcript sạch, rồi **Kiên tự nhập toàn bộ dữ kiện quan sát và phản hồi của `P03` vào ô chat** để AI biên tập/định dạng lại vào [prototype-feedback-2A202604014.md](./prototype-feedback-2A202604014.md), cột `P03` của [group-feedback-synthesis.md](./group-feedback-synthesis.md) và mục cá nhân trong `README.md` dưới sự kiểm tra đối chiếu lại của Kiên.
- **Đào Ngọc Hân (`2A202603779`) dùng Antigravity (Gemini):** hỗ trợ rà soát kịch bản kiểm thử Chặng 5 để loại bỏ câu dẫn dắt; gỡ băng (Speech-to-Text), đối chiếu trích dẫn nguyên văn có mốc `[mm:ss]` và tách lỗi điều phối từ bản ghi âm `13:39` phiên `P01` do Hân trực tiếp phỏng vấn; dựng cấu trúc [prototype-link.md](./prototype-link.md), khung bảng [group-feedback-synthesis.md](./group-feedback-synthesis.md) (chừa trống `P02`/`P03`) và cập nhật link mục lục `README.md`.
- **Nguyên tắc kiểm soát của nhóm:** không dùng AI bịa trích dẫn/dữ liệu người thử và không để AI viết thay Feedback Note, phần đóng góp cá nhân (Mục 4), bài học rút ra (Mục 5) hay cột *"Phần nhóm đã tự chỉnh sửa / bác bỏ"* trong [ai-support-log.md](./ai-support-log.md) — các phần này do từng thành viên phụ trách tự rà, chỉnh sửa và điền trực tiếp.
