# Kịch bản điều phối phiên thử — Trần Trung Kiên × `P03`

> Bản dùng riêng cho phiên của Kiên, dựa trên kịch bản chung ở [three-option-design-sheet.md › Chặng 5](./three-option-design-sheet.md#chặng-5--kịch-bản-thử-nghiệm-và-tiêu-điểm-quan-sát) và đã cập nhật theo prototype hiện tại (bộ chọn giờ, đồng hồ mô phỏng, thẻ B lần lượt từng thẻ).
> **Chữ in nghiêng trong ngoặc kép là câu nói nguyên văn.** Đọc đúng như vậy, không diễn giải thêm.
> Phiếu ghi [prototype-feedback-2A202604014.md](./prototype-feedback-2A202604014.md) có thể dùng AI hỗ trợ nháp trước từ bản ghi âm/nhật ký rồi Kiên tự kiểm tra, bổ sung và chỉnh sửa lại trước khi chốt.

| | |
| :--- | :--- |
| **Người thử** | `P03` (đã phỏng vấn ngày 01/12, [ghi chép Ngày 17](https://github.com/daongochan/K5-Track1-Day17-3Gigawatts/blob/main/interview/2A202604014-notes.md)) |
| **Chọn trên trang đầu** | **Người thử 3** |
| **Thứ tự** | **C → A → B** (C là lần duy nhất `P03` chưa biết nội dung tin nhắn) |
| **Thời lượng** | ~20–25 phút |

---

## 0. Trước khi gọi `P03` vào (5 phút)

- [ ] Mở `prototype/index.html` (hoặc link GitHub Pages nếu đã bật) bằng Chrome/Edge, cửa sổ rộng ≥ 1000 px, zoom 100%.
- [ ] Tự chạy nhanh một lượt C → A → B để chắc máy chạy được.
- [ ] Về trang đầu → bấm **Xoá nhật ký trước khi bắt đầu phiên thật** → chọn **Người thử 3**. Chưa bấm *Bắt đầu*.
- [ ] Tắt thông báo máy tính và điện thoại.
- [ ] Mở sẵn [bảng ghi nhanh ở mục 7](#7-bảng-ghi-nhanh-trong-lúc-quan-sát) (giấy hoặc màn hình phụ), đồng hồ bấm giờ.
- [ ] Ngồi **chéo phía sau** người thử, nhìn được màn hình nhưng không nằm trong tầm mắt họ.

**Ba điều cần nhớ riêng với `P03`:**
1. Ngày 17, `P03` nói **không hay quên** ảnh đã chụp và nhớ việc bằng **giấy dán lên màn hình máy tính**. Nếu hôm nay họ trả lời câu hỏi bối cảnh là “không”, vẫn làm tiếp, nhưng ghi rõ: phiên này chỉ dùng để **tìm chỗ tương tác bị gãy**.
2. **Không nhắc lại** những gì `P03` đã kể ở Ngày 17 (tỷ giá, nhóm chat khách hàng, giấy note…). Nhắc lại là gợi ý họ trả lời theo hướng mình muốn.
3. Ngày 17 có hai lần mình đưa ví dụ giả định (`[03:51]`, `[08:06]`). Hôm nay **không đưa ví dụ nào**.

---

## 1. Mở đầu (2 phút)

> *“Cảm ơn bạn đã quay lại sau buổi hôm trước. Hôm nay nhóm mình đang thử nghiệm ba phương án thiết kế giao diện tương tác Người – AI khác nhau, hoàn toàn không phải đang kiểm tra năng lực của bạn. Trong buổi này không có câu trả lời nào là đúng hay sai cả. Bạn cứ thoải mái tự do thao tác và nói to những gì mình đang suy nghĩ; mình sẽ chỉ ngồi quan sát và hạn chế tối đa việc can thiệp hay hướng dẫn để xem giao diện có tự thân giải thích được hay không nhé.”*

> *“Trang thử chỉ ghi lại các nút bạn bấm để nhóm xem lại, không ghi âm, không ghi hình. Mình sẽ ghi chép tay trong lúc bạn thử. Bạn đồng ý chứ?”*

→ Ghi vào phiếu: đồng ý **Có / Không**. Nếu không đồng ý thì dừng.

> *“‘Nói to suy nghĩ’ nghĩa là kiểu: ‘mình đang tìm chỗ để…’, ‘chỗ này mình chưa hiểu…’. Nếu bạn im lặng lâu, mình có thể nhắc bạn nói tiếp thôi.”*

---

## 2. Câu hỏi bối cảnh (≤ 2 phút)

> *“Gần đây bạn có từng gặp khó khăn khi muốn làm tiếp một việc mà bạn đã lưu lại vội lúc đang bận không?”*

- Nếu **có**: *“Lần gần nhất là chuyện gì?”* → ghi nguyên văn, **dừng ở đây**, không hỏi thêm.
- Nếu **không**: *“Vâng.”* → chuyển sang mục 3. Không gợi ý, không hỏi lại theo cách khác.

---

## 3. Giới thiệu màn hình thử (30 giây)

Chỉ giải thích **khung thử**, không giải thích tính năng nào:

> *“Bên trái là lời dẫn: chuyện gì đang xảy ra với bạn trong tình huống. Bên phải là điện thoại của bạn, bạn cứ dùng như điện thoại thật. Khi muốn đi tiếp trong câu chuyện thì bấm nút ở cột bên trái.”*

---

## 4. Nhiệm vụ: đọc một lần, rồi im lặng (≈ 12–14 phút)

> *“Trong tình huống này, bạn hãy thử sử dụng từng phương án thiết kế để giữ lại việc trong tin nhắn khi bạn đang vội, và đến 20:00 ở nhà thì biết chính xác mình cần làm việc gì, cho ai và trước mấy giờ.”*

Bấm **Bắt đầu →**, đưa chuột cho `P03`, lùi lại.

**Không nói các từ:** *ghim, duyệt, bản tin, thẻ, nhắc, đổi giờ, AI tự…, tự động, thông minh.*

**Giới hạn thời gian:** khoảng 4 phút mỗi phương án. Quá 5 phút mà vẫn loay hoay thì nói: *“Mình chuyển sang phương án tiếp theo nhé.”* và ghi lại là **chưa hoàn thành**.

### Sau MỖI phương án (khi màn hình hiện “Xong phương án …”, **trước khi** bấm sang phương án sau)

> *“Bây giờ bạn sẽ làm gì tiếp theo?”*

Ghi nguyên văn. Đánh dấu `P03` có nói đúng **việc** (gửi bảng ước lượng effort CR-12), **cho ai** (chị Linh), **hạn** (9h sáng mai) hay không.

### 4.1. Phương án C (thử đầu tiên): điều cần quan sát

| Lúc | Nhìn gì |
| :--- | :--- |
| Ngay sau khi chụp | Có đọc dòng thông báo nhỏ không? Có bấm ảnh thu nhỏ, mở app khác để tìm “nó đã làm gì” không? Hay đi về luôn? |
| Lúc cầm điện thoại lên (20:00) | Có bấm vào thông báo không, hay mở Zalo/Ảnh để tự tìm? |
| Trong màn hình tổng hợp | Đọc phần nào trước? Có mở nhóm thu gọn ở dưới không? |
| Mục biên lai 450.000 đ (**sai có chủ đích**) | Bấm *Không phải việc*, *Đây là việc* (nhầm), hay để nguyên? |
| Sửa / Xoá / Hoàn tác / Tạm dừng | Có dùng không? Nếu *Sửa* thì chọn *Nhắc tôi sau* hay *Vào lúc*, giờ nào? |
| Câu nói | Có câu kiểu *“nó đã làm gì với ảnh của mình?”* không → ghi nguyên văn. |

### 4.2. Phương án A: điều cần quan sát

| Lúc | Nhìn gì |
| :--- | :--- |
| Ngay sau khi chụp | Bấm nút ghim, ảnh thu nhỏ, hay *Cất điện thoại* luôn? Mất bao nhiêu giây? |
| Bảng chọn | Có chọn loại việc không? Giữ giờ mặc định 20:00 hay đổi? Chọn *Nhắc tôi sau* hay *Vào lúc*, nhập bao nhiêu? |
| Nếu hẹn sớm (vd. sau 15–30 phút) | Điện thoại sẽ rung **lúc đang trên đường về**. Phản ứng thế nào: *Xong việc*, *Nhắc lại…*, hay *đợi tới 20:00*? |
| Nếu hẹn sáng mai | Lúc 20:00 màn hình khoá **trống**. Có tự mở Ảnh/Zalo/Nhắc không? |
| Khi mở lại ảnh | Có tự đọc ra hạn “9h sáng mai” trong ảnh không? |

### 4.3. Phương án B: điều cần quan sát

| Lúc | Nhìn gì |
| :--- | :--- |
| Thẻ đầu tiên | Có đọc đoạn tô vàng và dòng “suy ra từ ‘9h sáng mai’” không, hay bấm *Duyệt* ngay (đếm giây)? Có bấm *Xem cả ảnh*, *Đổi giờ* không? |
| Nếu bấm ra ngoài để đóng thẻ | Thẻ biên lai **sẽ không hiện**. Có quay lại bấm ảnh thu nhỏ không? Ghi lại, đừng nhắc. |
| Thẻ biên lai (**sai có chủ đích**, độ tự tin thấp) | *Bỏ qua*, sửa, hay lỡ *Duyệt*? |
| Có lộ vẻ khó chịu vì bị hỏi lúc đang vội không | Ghi câu nói, số giây dừng. |
| Nếu đã lỡ duyệt biên lai | Khi lời nhắc “Thanh toán 450.000 đ?” đến, phản ứng thế nào? |

### Khi `P03` bế tắc hoặc hỏi (dùng đúng nguyên văn)

| Tình huống | Câu nói |
| :--- | :--- |
| Im lặng > 10 giây | *“Bạn cứ thoải mái nói to ra những suy nghĩ đang xuất hiện trong đầu mình nhé.”* |
| Dừng lại, không biết làm gì | *“Bạn dự định sẽ làm gì tiếp theo trên màn hình này?”* |
| Hỏi “Cái này hoạt động thế nào?” | *“Theo bạn, tính năng này nên hoạt động như thế nào là hợp lý nhất?”* |
| Hỏi “Bấm cái này được không?” | *“Bạn cứ thử xem.”* |
| Hỏi “Mình làm đúng chưa?” | *“Không có đúng sai đâu, bạn cứ làm như bạn muốn.”* |
| Tỏ ra lo lắng | *“Theo cảm nhận của bạn, hệ thống này nên phản hồi như thế nào thì bạn sẽ thấy yên tâm nhất?”* |

Mỗi lần `P03` hỏi: **đếm 1 lần** vào cột *Help Needed* và ghi nguyên văn câu hỏi.

---

## 5. Câu hỏi so sánh (4–5 phút)

Sau phương án B, cột trái nhắc lại cả 3 phương án theo thứ tự vừa thử. Để màn hình đó cho `P03` nhìn.

> **(1)** *“Đặt mình vào tình huống công việc thực tế này, bạn sẽ chọn sử dụng Option A, Option B hay Option C? Vì sao bạn lại đưa ra lựa chọn đó?”*

> **(2)** *“Ở phương án bạn vừa chọn, bạn muốn tự tay mình làm khâu nào nhất và bạn sẵn lòng giao khoán cho AI tự động làm khâu nào?”*

> **(3)** *“Điểm nào ở phương án bạn vừa chọn khiến bạn vẫn cảm thấy lấn cấn, lo lắng hoặc chưa thực sự thoải mái?”*

Chỉ hỏi bồi bằng: *“Vì sao?”* · *“Cụ thể là chỗ nào?”* · *“Bạn có thể kể thêm không?”*

### Câu hỏi hồi cứu (tuỳ chọn, tối đa 3 câu, **chỉ hỏi về điều đã thực sự quan sát thấy**)

Hỏi **sau** 3 câu trên để không ảnh hưởng tới lựa chọn của họ:

- *“Lúc ở [màn hình X], mình thấy bạn dừng lại một lúc. Lúc đó bạn đang nghĩ gì?”*
- *“Ở [ảnh biên lai], bạn đã chọn [hành động]. Lúc đó bạn hiểu mục đó là gì?”*
- *“So với cách bạn đang làm hằng ngày với những việc cần nhớ, phương án bạn chọn khác ở chỗ nào?”* (không nhắc tới giấy note)

**Không hỏi:** *“Bạn có thích không?”*, *“Phương án C có tiện hơn không?”*, *“Bạn có thấy AI hữu ích không?”*

---

## 6. Kết thúc (1–2 phút)

> *“Cảm ơn bạn nhiều. Mình tiết lộ một chút: ảnh biên lai 450.000 đ là chỗ nhóm cố tình cho AI hiểu sai, để xem mọi người phát hiện thế nào. Tất cả dữ liệu trong tình huống đều là giả.”*

Ghi lại phản ứng của `P03` sau khi nghe (nguyên văn, nếu có).

**Ngay khi `P03` rời đi (5 phút, trước khi quên):**
1. **Shift + F** → **Sao chép nhật ký (TSV)** → dán vào phụ lục phiếu ghi. Cột *Giờ ĐT* là giờ trên điện thoại mô phỏng; dòng tô vàng là chỗ dừng ≥ 3 giây, **đối chiếu với điều mình đã thấy**.
2. Tự điền phiếu ghi: mục 1 (quan sát) **trước**, mục 3 (diễn giải, Next Change) **sau**.

---

## 7. Bảng ghi nhanh trong lúc quan sát

Viết tắt, ghi kèm **giờ thật** (để đối chiếu nhật ký). Sau phiên mới chép sạch sang phiếu ghi.

| | C (1) | A (2) | B (3) |
| :--- | :--- | :--- | :--- |
| Thao tác đầu tiên sau khi chụp | | | |
| Giờ nhắc đã chọn (kiểu + giờ) | — (AI đặt) | | giữ 20:00 / đổi: |
| Cầm điện thoại lên lúc | | | |
| Dừng lâu ở đâu (giây) | | | |
| Biên lai: Bỏ qua / Không phải việc / Duyệt nhầm / để nguyên | | — | |
| Dùng Sửa / Hoàn tác / Xoá / Nhắc lại / Tạm dừng | | | |
| Số lần hỏi + câu hỏi | | | |
| Câu nói đáng chú ý (nguyên văn) | | | |
| *“Bây giờ bạn sẽ làm gì tiếp?”* → việc / cho ai / hạn | ☐ ☐ ☐ | ☐ ☐ ☐ | ☐ ☐ ☐ |
| Hoàn thành trong ~4 phút? | | | |
