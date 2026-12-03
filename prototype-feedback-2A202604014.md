# Prototype Feedback Note — Trần Trung Kiên (`2A202604014`)

- **Họ tên người phỏng vấn:** Trần Trung Kiên (`2A202604014`)
- **Tester / Bối cảnh:** `P03` *(đã phỏng vấn ở Lab Ngày 17 — vừa học vừa làm dự án; chụp màn hình để đối chiếu tỷ giá, chuyển khoản và chống trôi yêu cầu khách hàng trong nhóm chat; việc có hạn thì viết giấy dán lên màn hình máy tính)*.
- **Thứ tự thử nghiệm:** `C → A → B` *(Người thử 3 — lưu ý: trong bản ghi âm `11:34`, cuộc gọi trao đổi qua phần có nút Nhắc lại / Xong việc / Duyệt-Bỏ qua trước khi sang Option C; phần Option A có thao tác đầu tiên bấm “Ghim việc” do Kiên ghi nhận bổ sung ngoài đoạn ghi âm)*
- **Ngày & Thời lượng bản ghi:** `03/12/2026` · `11 phút 34 giây` *(bản ghi kết thúc sớm ở `11:15` do máy người điều phối hết pin; phần lựa chọn và một số thao tác bổ sung được ghi nhận từ phản hồi của người thử sau phiên)*
- **Ghi chú bối cảnh mở đầu (0–2 phút):** Không thực hiện / không có câu trả lời bối cảnh mở đầu trong phiên *(đối chiếu Ngày 17, `P03` chưa từng gặp sự cố quên ảnh chụp có hạn vì thường viết giấy note dán lên màn hình)*.
- **Nhật ký thao tác (`Shift + F` TSV):** Không thu được tệp TSV do người thử chạy trực tiếp trên máy cá nhân (`sessionStorage` chỉ lưu tạm trên tab trình duyệt của người thử và không gửi về máy điều phối); dữ kiện hiện tại được tổng hợp từ bản ghi âm `11:34` và ghi nhận trực tiếp của Kiên từ phản hồi sau phiên của `P03`.

> **Lưu ý trung thực dữ liệu:** Bản ghi âm `11:34` chỉ thu được micro của người điều phối (giọng phía người thử qua cuộc gọi không thu được rõ). Mọi mốc `[mm:ss]` dưới đây chỉ ghi nhận thao tác, phản ứng và câu xác nhận lại trực tiếp của người điều phối nghe được từ băng; **không** tự suy diễn hay bịa lời người thử. Những đoạn người điều phối giải thích hộ hoặc hỏi gợi ý sửa lỗi được tách riêng ở Mục 2 để không tính làm bằng chứng tự vận hành độc lập. Các phần chưa quan sát được sẽ được Kiên bổ sung từ tin nhắn feedback của người thử.

---

## 1. Quan sát hành vi thực tế (Fact-First)

| Tiêu điểm quan sát hành vi | Ghi chép chi tiết hành vi thực tế *(chỉ ghi sự kiện, thao tác và mốc thời gian — tách khỏi suy diễn)* |
| :--- | :--- |
| **First Action** *(Hành động đầu tiên)* | - **Option C (`02:18–02:55`):** Khi chuyển sang Option C, ở `t₁` người thử tìm cách bấm trực tiếp vào tấm ảnh vừa chụp thay vì chờ tới `20:00`, cho đến khi điều phối nhắc: *“Ở cái C này thì không bấm được vào ảnh đâu, bạn cất điện thoại đi thôi.”*<br>- **Option A:** Thao tác đầu tiên người thử thực hiện là bấm vào nút **Ghim việc** *(theo ghi nhận bổ sung của Kiên; các bước chọn giờ tiếp theo và `t₂` của A không có dữ kiện thêm)*.<br>- **Option B (`00:53`, `09:59`):** Có thao tác *Nhắc lại* (`8:00 → 8:30`), *Xong việc* (`01:16`) và đã *Duyệt* hoặc *Bỏ qua* hết các mục gợi ý cũ (`09:59`); thao tác chạm đầu tiên ngay lúc mới chụp *(không quan sát được trong ghi âm)*. |
| **Hesitation / Misunderstanding** *(Điểm do dự, dừng lại hoặc hiểu sai)* | - **Option C:**<br>  1. Khựng lại ở `t₁` vì tưởng bấm được vào ảnh chụp để xử lý ngay (`02:32–02:48`).<br>  2. Hiểu nhầm phạm vi dữ liệu đầu vào: thắc mắc về ảnh chụp từ **camera thường** (`09:34`: điều phối phải giải thích *“phần chụp cam thường là chưa có nhé, chưa phát triển nhé”*).<br>  3. Khi hẹn giờ nhắc sang `21:05`, người thử tưởng hệ thống không nhắc mình (`10:49`: *“Không nhắc mình cái gì? Có mà, có thông báo mà. Bạn có thể chạy lại mà xem”*).<br>- **Option A:** *(Không có thêm điểm ngập ngừng cụ thể sau bước bấm Ghim việc).*<br>- **Option B (`00:53–02:18`):** Dừng trao đổi sau khi bấm *Xong việc* vì kỳ vọng app làm thêm bước xử lý công việc thay vì chỉ nhắc nhớ (`01:12–01:40`: điều phối giải thích *“cái app này nó chỉ có nhiệm vụ là làm cho bạn nhớ ra là bạn cần phải làm thôi”*). |
| **Evidence Checking** *(Minh chứng được đọc hay bỏ qua)* | - **Option C (`03:02–03:49`, `06:44`):** Ở bản tin `t₂`, người thử **có lướt xuống** xem 2 ảnh chụp trước, **có đọc** phần AI giải thích *“Vì sao là việc”* (`03:40`) và nhận xét cách dùng từ của AI (điều phối xác nhận lại ở `03:49`: *“Nhận xét của bạn là AI nó dùng từ ‘ối giời ôi’ đúng không?”*); cũng lướt xuống phần *Ảnh AI đã bỏ qua* (`06:44`).<br>- **Option A / B:** *(Không quan sát được chi tiết việc đọc đoạn tô sáng từ bản ghi âm)*. |
| **Control & Recovery** *(Cách sửa sai hoặc lấy lại quyền kiểm soát)* | - **Option C (`04:33–06:26`, `06:44`, `08:59`, `10:21`):** Với **ảnh biên lai `450.000 đ`** (lỗi cài sẵn độ tự tin thấp), người thử đã bấm **“Không phải việc”** *(theo ghi nhận của Kiên)*. Ngoài ra, người thử xem nút *Sửa* (tiêu đề, giờ nhắc) sau khi được chỉ, xem nút *Đây là việc* ở nhóm ảnh AI bỏ qua (`06:44`), góp ý bỏ một nút trên giao diện (`08:59`), và thử đổi giờ nhắc sang `21:05` (`10:21`).<br>- **Option B (`00:53`, `01:16`, `09:59`):** Đã thử *Nhắc lại*, *Xong việc* và *Duyệt / Bỏ qua* hết các mục gợi ý cũ (`09:59`).<br>- **Help Needed:** Trong suốt `11:34`, người thử trao đổi, hỏi cách dùng hoặc góp ý nhiều lần (`01:35`, `02:32–02:48`, `05:25`, `07:02–07:45`, `08:59`, `09:34`, `10:49`) — lời hỏi nguyên văn *(không thu được tiếng trong bản ghi)*. |
| **Selected Option** | **Option B — Thẻ gợi ý việc** *(theo phản hồi bổ sung sau phiên của `P03`)* |
| **Trade-offs** *(Lý do chọn và sự đánh đổi chấp nhận)* | - **Lý do chọn Option B:** Thấy giao diện của Option B khoa học và có nhiều không gian thao tác hơn.<br>- **Điều lấn cấn / đánh đổi chấp nhận:** Khi đang bận thì không kịp thiết lập (*setup*) ngay lúc thẻ pop-up hiện lên; đồng thời nhiều lúc chụp ảnh màn hình trong bối cảnh khác (như khi chơi game) mà ứng dụng pop-up lên sẽ gây ức chế.<br>- **Câu phân quyền Người – AI (*muốn tự làm khâu nào, giao AI khâu nào*):** Người dùng **không phản hồi** nội dung này. |
| **Counter-evidence** *(Dữ kiện đi ngược kỳ vọng ban đầu của nhóm)* | 1. **Ở `t₁` của Option C, người thử vẫn tìm cách bấm trực tiếp vào ảnh (`02:32–02:48`):** Dù kỳ vọng của C là không cần thao tác gì lúc `17:06`, thông báo nhỏ tự biến mất chưa đủ rõ nên người thử vẫn thử mở ảnh.<br>2. **Câu chữ giải thích của AI ở C gây phản ứng thiếu tự nhiên (`03:49`):** Người thử nhận xét AI dùng từ kiểu *“ối giời ôi”* (theo câu xác nhận lại của điều phối).<br>3. **Người thử kỳ vọng app xử lý cả ảnh chụp từ camera thường (`09:34`) và lúng túng khi thử mốc hẹn `21:05` (`10:49`).**<br>4. **Pop-up ở Option B gây ức chế ngoài bối cảnh công việc:** Dù chọn B, `P03` chỉ ra nhược điểm rõ rệt là lúc bận không kịp setup trên pop-up, và nếu đang chơi game mà chụp màn hình bị pop-up bật lên sẽ khá khó chịu. |

---

## 2. Ghi chú trung thực về điều phối (tách dữ liệu bị ảnh hưởng)

Để giữ đúng chuẩn Fact-First và tránh lẫn bằng chứng tự vận hành với thao tác sau khi được hướng dẫn, Kiên tách riêng các đoạn can thiệp đã xảy ra trong bản ghi `11:34`:

- **Các đoạn người điều phối giải thích hộ hoặc chỉ nút bấm:**
  - `00:53–01:40`: Chỉ nút *Nhắc lại* (`8:00 → 8:30`), *Xong việc*, và giải thích phạm vi nhiệm vụ của app (*“chỉ có nhiệm vụ là làm cho bạn nhớ ra là bạn cần phải làm thôi”*).
  - `02:18–02:55` (Option C): Bảo người thử check tiếp phương án C; khi thấy người thử bấm vào ảnh, nói rõ *“ở cái C này thì không bấm được vào ảnh đâu, bạn cất điện thoại đi thôi… Bật điện thoại lên”*.
  - `03:15–03:40` (Option C): Hướng dẫn lướt xuống bản tin và giải thích phần *“Vì sao là việc”*.
  - `04:42–06:26` (Option C): Chỉ trực tiếp nút *Sửa* để đổi giờ nhắc và sửa tiêu đề.
  - `06:44–06:59` (Option C): Chỉ xuống phần *Ảnh AI đã bỏ qua* và giải thích nút *Đây là việc*.
  - `08:59–09:38`, `09:59–10:55`: Giải thích nút định bỏ khi hoàn thiện code (*“vibe code ra… deadline hơi vội”*), giải thích cam thường chưa phát triển, nhắc bấm mốc *đợi đến 21 giờ 05*, và dặn chạy lại xem thông báo.
- **Các câu hỏi trực tiếp xin góp ý sửa giao diện trong lúc đang thử (không phải phỏng vấn trung lập):**
  - `05:25–06:00`, `07:23–07:48`: Hỏi trực tiếp người thử chỉ ra chỗ *“không hay / khó dùng / cần sửa thế nào để tôi sửa lại”*.
- **Gián đoạn kỹ thuật:** Máy tính người điều phối hết pin ở `11:15`, buộc phải kết thúc cuộc gọi trước khi hoàn tất đủ 3 phương án và 3 câu hỏi so sánh cuối buổi.

---

## 3. Bóc tách 4 Tầng Tư Duy (The 4 Cognitive Layers)

### 1. OBSERVED *(Quan sát khách quan thuần túy — từ bản ghi âm `11:34` và ghi nhận bổ sung của Kiên)*
- Phiên không có phần trả lời câu hỏi bối cảnh mở đầu. Ở phần trao đổi đầu (`00:53–02:18`), sau khi bấm *Nhắc lại* và *Xong việc*, người thử đặt câu hỏi về việc ứng dụng chỉ dừng lại ở bước nhắc nhớ công việc; về sau có nhắc lại rằng người thử đã *Duyệt* hoặc *Bỏ qua* hết các mục cũ (`09:59`).
- Ở **Option A**, thao tác đầu tiên người thử thực hiện là bấm vào nút **Ghim việc**.
- Ở **Option C**, tại `t₁` (`02:32–02:48`) người thử tìm cách bấm vào ảnh vừa chụp thay vì bấm *Cất điện thoại*. Khi vào bản tin `t₂` (`03:02–03:49`), người thử lướt xem 2 ảnh trước, đọc phần *“Vì sao là việc”* và nhận xét câu chữ giải thích của AI; tiếp tục lướt xuống mục *Ảnh AI đã bỏ qua* (`06:44`), xử lý ảnh biên lai `450.000 đ` bằng nút **“Không phải việc”**, góp ý về một nút trên màn hình (`08:59`), hỏi về ảnh chụp từ **camera thường** (`09:34`), và khi thử hẹn sang `21:05` thì thắc mắc *“không nhắc mình cái gì?”* (`10:49`).
- Cuộc gọi dừng ở `11:15` do máy người điều phối hết pin. Ở phần phản hồi sau phiên, `P03` cho biết **chọn Option B** vì giao diện khoa học và có nhiều không gian thao tác hơn; đồng thời nêu điểm chưa ổn là khi đang bận không thể setup lúc pop-up hiện lên, và nhiều lúc chụp màn hình (như khi chơi game) mà ứng dụng pop-up lên sẽ khá gây ức chế. Người thử **không phản hồi** câu hỏi *“muốn tự làm khâu nào, giao AI khâu nào”*.

### 2. INTERPRETED *(Diễn giải nhận định của người làm sản phẩm)*
- **Xung đột cốt lõi ở `t₁` của Option B (làm chủ thao tác vs. bị làm phiền):** `P03` thích Option B vì giao diện khoa học và cho nhiều không gian thao tác, nhưng chính cơ chế tự bật pop-up mỗi lần chụp màn hình lại xung đột trực tiếp với tình huống thực tế (lúc đang bận không kịp setup, hoặc đang chơi game/làm việc khác cần chụp nhanh mà bị pop-up che ngang gây ức chế).
- **Thông báo nhỏ ở `t₁` của Option C chưa đủ mạnh để chặn quán tính thao tác ngay:** Dù thiết kế dự kiến người dùng không cần làm gì lúc `17:06`, thông báo nhỏ tự tắt khiến người thử vẫn theo phản xạ bấm vào ảnh mới chụp để kiểm tra hoặc đặt nhắc.
- **Kỳ vọng về phạm vi hiểu ảnh và cách diễn đạt của AI:** Người thử để ý ngay tới câu chữ giải thích của AI (`03:49`) và đặt câu hỏi về ảnh chụp từ camera thường (`09:34`), cho thấy phần *Expectation* cần nói rõ hơn cả phạm vi *“chỉ đọc ảnh chụp màn hình”* và chuốt lại lời giải thích cho tự nhiên.
- **Phản hồi khi hẹn lại giờ (`21:05`) chưa đủ rõ:** Khi người thử chuyển giờ nhắc sang `21:05`, họ không nhận ra thông báo mới đã được xếp lịch hoặc không thấy tín hiệu rõ trên luồng mô phỏng (`10:49`).

### 3. DECIDED — NEXT CHANGE *(Đề xuất hành động cụ thể cho vòng sau)*
- **Đề xuất từ phiên `P03`:** Giữ cấu trúc giao diện khoa học và không gian thao tác của **Option B**, nhưng **không bật pop-up chen ngang ở mọi lần chụp màn hình** (chỉ hiện nút/chỉ báo nhỏ không chặn màn hình khi đang bận hoặc chơi game, để người dùng chủ động chạm mở thẻ khi rảnh hoặc gom về cuối ngày như C); đồng thời làm rõ ở `t₁` của C (*“Không cần thao tác lúc này · bản tin lúc 20:00”*), ghi rõ giới hạn chỉ đọc ảnh chụp màn hình và chuốt lại câu chữ *“Vì sao là việc”*.

### 4. STILL UNPROVEN *(Điều vẫn chưa thể chứng minh sau phiên này)*
- **Bối cảnh mở đầu, các bước sau *Ghim việc* ở Option A và câu phân quyền Người – AI:** Phiên không ghi nhận câu hỏi bối cảnh mở đầu; ở Option A mới ghi nhận thao tác đầu tiên bấm *Ghim việc* (chưa rõ bước đặt giờ và xử lý ở `t₂`); người thử cũng không phản hồi về câu *“muốn tự làm khâu nào, giao AI khâu nào”*.
- **Tính tự vận hành (*self-guided*) và kết quả nắm đúng việc / người giao / hạn:** Phiên thử có nhiều đoạn điều phối giải thích trực tiếp nút bấm và xin góp ý sửa lỗi, nên chưa chứng minh được người thử tự đi trọn A/B/C và nắm đúng đầu việc nếu không có trợ giúp.
- **Ghi nhận thao tác chi tiết:** Không thu được nhật ký TSV riêng do người thử thao tác trên máy cá nhân; các mốc thời gian và phản ứng trên được tổng hợp từ bản ghi âm `11:34` và ghi nhận trực tiếp của Kiên sau phiên.

---

## Phụ lục — Nhật ký thao tác (`Shift + F` TSV)

*Không có tệp TSV (người thử chạy trên trình duyệt cá nhân nên `sessionStorage` không lưu trên máy điều phối).*
