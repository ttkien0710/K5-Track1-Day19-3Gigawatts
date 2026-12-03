# Group Feedback Synthesis — Nhóm 3Gigawatts (Chặng 6)

> **Trạng thái:** Đã điền dữ liệu phiên 1 (`P01` — Đào Ngọc Hân). Chờ bổ sung dữ liệu độc lập từ phiên 2 (`P02` — Vũ Quốc Đạt) và phiên 3 (`P03` — Trần Trung Kiên) để cả nhóm đối chiếu, rút ra quy luật lặp lại và chốt đúng **1 Next Change** duy nhất.
> **Lưu ý phương pháp:** Không dùng 3 phiên thử ngắn để kết luận thống kê hay tuyên bố giải pháp đã sẵn sàng thương mại hoá.

## 1. Bảng đối chiếu 3 phiên kiểm thử

| Nội dung đối chiếu | Feedback 1 (`P01` · Hân dẫn · `A → B → C`) | Feedback 2 (`P02` · Đạt dẫn · `B → C → A`) | Feedback 3 (`P03` · Kiên dẫn · `C → A → B`) | Quy luật lặp lại (Pattern) hoặc Điểm đối lập |
| :--- | :--- | :--- | :--- | :--- |
| **Phiếu gốc** | [`prototype-feedback-2A202603779.md`](./prototype-feedback-2A202603779.md) | `prototype-feedback-2A202603515.md` *(chờ Đạt nộp)* | [`prototype-feedback-2A202604014.md`](./prototype-feedback-2A202604014.md) | — |
| **First Action** *(Điểm chạm đầu tiên)* | **A:** tự bấm *Ghim việc*, đổi sang nhắc sau 1 giờ (`18:07`). **B:** đọc nhãn *Độ tự tin cao* và cảnh báo link trước khi bấm *Duyệt*. **C:** đọc thông báo nhỏ `20:00`, cất máy nhưng lập tức hỏi *"không có ghim à?"*. | *(Đạt điền từ phiên `P02`)* | **C:** ở `t₁` cố bấm vào ảnh vừa chụp thay vì cất máy (`02:32–02:48`). **A:** bấm nút **Ghim việc**. **B:** có thao tác *Nhắc lại* (`8:00 → 8:30`), *Xong việc* và *Duyệt / Bỏ qua* (`00:53`, `09:59`). | *(Cả nhóm đối chiếu sau khi đủ 3 phiếu)* |
| **Major Breakdown** *(Điểm tắc nghẽn lớn nhất)* | **B:** không rõ căn cứ *Độ tự tin*, hỏi về thông tin nhạy cảm (`04:43`), bất ngờ khi thẻ biên lai `15:45` bật nối tiếp (`05:08`) rồi **bấm Duyệt cả thẻ lỗi** (`07:46`). **C:** thấy ảnh review đồ ăn bị xếp vào *Không phải việc* nên lo AI bỏ sót (`10:15–10:46`). **A:** 3 nút loại việc chưa đủ trường hợp & không rõ nút *Nhắc lại* (`00:09`, `01:18`). Có 9 lần hỏi điều phối. | *(Đạt điền từ phiên `P02`)* | **C:** không bấm được vào ảnh ở `t₁`; nhận xét câu chữ giải thích của AI chưa tự nhiên (`03:49`); thắc mắc về ảnh **camera thường** (`09:34`); tưởng không có thông báo khi hẹn sang `21:05` (`10:49`). **B:** thắc mắc phạm vi việc của app sau khi bấm *Xong việc* (`01:12–01:40`); phản ánh lúc bận không kịp setup và pop-up gây ức chế khi chơi game. *(Cuộc gọi dừng lúc `11:15` do hết pin).* | *(Cả nhóm đối chiếu sau khi đủ 3 phiếu)* |
| **Control Taken** *(Cách lấy lại quyền kiểm soát)* | Chưa tự bấm *Bỏ qua* với thẻ biên lai lỗi ở B (bấm *Duyệt* ở `07:46`); ở C có mở xem nhóm *Không phải việc* nhưng chưa tự bấm *"Đây là việc"* trước khi được nhắc (`10:48`). | *(Đạt điền từ phiên `P02`)* | Ở **C**, xử lý ảnh biên lai lỗi `450.000 đ` bằng cách bấm **“Không phải việc”**; xem nút *Sửa* (tiêu đề, giờ nhắc `21:05`) và nút *Đây là việc* (`04:42`, `06:44`). Ở **B**, dùng *Nhắc lại*, *Xong việc* và *Duyệt / Bỏ qua*. Ở **A**, bấm *Ghim việc*. | *(Cả nhóm đối chiếu sau khi đủ 3 phiếu)* |
| **Selected Option** *(Phương án được chọn)* | **Option B — Thẻ gợi ý việc** (`12:16`) | Option `...` *(chờ Đạt điền)* | **Option B — Thẻ gợi ý việc** *(phản hồi sau phiên của `P03`)* | *(Cả nhóm tổng hợp, giải thích lý do hành vi chứ không chỉ đếm phiếu)* |
| **Key Trade-off** *(Sự đánh đổi then chốt)* | Chấp nhận thao tác duyệt ngay lúc chụp ở **B** để tránh rủi ro AI tự lọc gây bỏ sót ở **C** (*"dễ bỏ qua công việc"*) và tránh nhập tay chậm ở **A** (*"không nhanh bằng B"*); đồng thời nêu rõ giải pháp chỉ đáp ứng một phần vì chụp màn hình cho nhiều mục đích ngoài công việc (`12:47`). | *(Đạt điền từ phiên `P02`)* | Chọn **B** vì giao diện khoa học và nhiều không gian thao tác hơn, nhưng đánh đổi là sự làm phiền ở `t₁`: lúc đang bận không thể setup kịp khi pop-up bật lên, và chụp màn hình khi làm việc khác (như chơi game) mà hiện pop-up sẽ gây ức chế. | *(Cả nhóm tổng hợp sau khi đủ 3 phiếu)* |

---

## 2. Quyết định hành động tiếp theo của cả nhóm *(chốt sau khi đủ 3 phiếu)*

- **Đúng MỘT Next Change duy nhất nhóm thống nhất chốt cho vòng tiếp theo:**
  > *(Chờ họp tổng hợp 20 phút giữa Hân, Đạt và Kiên sau khi đủ 3 phiếu. Đề xuất đầu vào từ phiên `P01`: ở Option B, tại `t₁` chỉ hiển thị đúng thẻ của ảnh vừa chụp — đưa thẻ ảnh cũ độ tự tin thấp sang danh sách chờ riêng để tránh bấm nhầm thẻ lỗi; đổi nhãn "Hạn: Không rõ" thành "Chưa thấy hạn chót"; thêm dòng ngắn nêu căn cứ độ tự tin và cam kết không đọc mật khẩu/OTP ngay trên thẻ.)*
- **Dữ kiện thực tế cụ thể từ 3 cuộc thử nghiệm dẫn dắt quyết định này:**
  > *(Cả nhóm tổng hợp bằng chứng hành vi cụ thể từ `P01`, `P02`, `P03`.)*
- **Điều quan trọng vẫn CHƯA THỂ CHỨNG MINH ĐƯỢC (Still Unproven) sau 3 phiên test:**
  > - *(Bắt buộc giữ từ Chặng 1)* Tần suất quên việc khi chuyển bối cảnh ngoài đời thực (mới có 1 ca ở `P02` Ngày 17).
  > - *(Từ phiên `P01`)* Khả năng tự vận hành hoàn toàn không cần trợ giúp chưa được kiểm chứng sạch do phiên `P01` có nhiều đoạn điều phối giải thích trực tiếp; đồng thời hành vi dừng lại duyệt thẻ lúc đang vội thật ngoài đời chưa thể khẳng định qua môi trường mô phỏng.
  > - *(Từ phiên `P03`)* Không có dữ liệu câu hỏi bối cảnh mở đầu, chưa ghi nhận chi tiết các bước sau nút *Ghim việc* ở Option A, và người thử không phản hồi câu phân quyền chi tiết (*muốn tự làm khâu nào vs. giao AI khâu nào*); ngoài ra nhiều thao tác trong bản ghi âm có hướng dẫn của người điều phối.
  > - *(Bổ sung thêm từ phiên `P02` sau khi Đạt nộp.)*
