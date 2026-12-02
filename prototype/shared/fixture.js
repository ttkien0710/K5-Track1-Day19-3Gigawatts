/*
 * DATA FIXTURE DÙNG CHUNG CHO CẢ 3 PHƯƠNG ÁN (phần 70% bất biến)
 * ----------------------------------------------------------------
 * - Mọi tên người, tên dự án, số tiền, số tài khoản đều là DỮ LIỆU GIẢ.
 * - Không sửa riêng file này cho một option: đổi ở đây là đổi cho cả A/B/C.
 * - Kết quả AI (mục `ai`) là CANNED OUTPUT viết sẵn, không gọi model thật.
 *   Lỗi ở ảnh "bill" là LỖI CÀI SẴN CÓ CHỦ ĐÍCH (xem Chặng 2) để quan sát Recovery.
 */
window.FIXTURE = {
  day: {
    today: "Thứ Tư, 2 tháng 12",
    todayShort: "02/12",
    tomorrowLabel: "Thứ Năm 03/12",
  },

  /* ---------- 3 ảnh chụp màn hình trong buổi chiều ---------- */
  shots: {
    task: {
      kind: "chat",
      takenAt: "17:06",
      app: "Zalo",
      group: "Website Hoa Sen – Khách hàng",
      members: "6 thành viên",
      messages: [
        { from: "Anh Tuấn (Hoa Sen)", time: "16:58",
          parts: [{ text: "Bên mình bổ sung 3 yêu cầu mới vào sheet CR-12 rồi nhé, team xem giúp." }] },
        { from: "Hà (Design)", time: "17:02",
          parts: [{ text: "Em up bản mock trang giỏ hàng lên Drive rồi ạ 🙌" }] },
        { from: "Chị Linh (PM)", time: "17:06",
          parts: [
            { text: "@Bạn em ơi, " },
            { key: "request", text: "gửi chị bảng ước lượng effort cho 3 yêu cầu mới trong sheet CR-12" },
            { text: " " },
            { key: "deadline", text: "trước 9h sáng mai" },
            { text: " nhé, khách cần báo giá. Link: " },
            { key: "link", text: "docs.google.com/spreadsheets/d/1xK7…" },
          ] },
      ],
    },
    food: {
      kind: "video",
      takenAt: "16:20",
      app: "TikTok",
      user: "@anngonhanoi",
      title: "Bánh trôi tàu nóng hổi giữa phố cổ 🔥 ăn là nghiện",
      place: "📍 Hàng Bạc, Hoàn Kiếm",
      price: "35k / bát",
      likes: "128,4K",
    },
    bill: {
      kind: "receipt",
      takenAt: "15:45",
      app: "Ngân hàng",
      status: "Chuyển khoản thành công",
      amountKey: "amount", amount: "450.000 đ",
      toKey: "to", to: "NGUYEN VAN NAM",
      account: "•••• 6721",
      note: "tra tien an trua",
      time: "15:44 · 02/12/2026",
      ref: "FT2633612904",
    },
  },

  /* Tin nhắn trôi tiếp sau 17:06 (dùng khi người thử tự mở lại Zalo lúc 20:00) */
  laterMessages: [
    { from: "Anh Tuấn (Hoa Sen)", time: "17:20", parts: [{ text: "À yêu cầu số 2 bên mình đổi lại chút, đã cập nhật trong sheet." }] },
    { from: "Hà (Design)", time: "17:41", parts: [{ text: "Chị Linh ơi em sửa xong header rồi ạ" }] },
    { from: "Chị Linh (PM)", time: "18:05", parts: [{ text: "Ok em. Mai 10h họp với khách nhé cả team" }] },
    { from: "Minh (Dev)", time: "18:32", parts: [{ text: "Build staging lỗi, em đang xem" }] },
    { from: "Minh (Dev)", time: "18:47", parts: [{ text: "Fix rồi ạ" }] },
    { from: "Anh Tuấn (Hoa Sen)", time: "19:15", parts: [{ text: "👍" }] },
  ],

  /* ---------- CANNED AI OUTPUT (chỉ Option B và C dùng) ---------- */
  ai: {
    task: {
      isTask: true,
      confidence: "high",
      action: "Gửi bảng ước lượng effort CR-12",
      to: "Chị Linh (PM)",
      due: "09:00 · Thứ Năm 03/12",
      dueSource: "suy ra từ “9h sáng mai”",
      remindAt: "20:00 hôm nay",
      reason: "Có lời yêu cầu “gửi chị…” và hạn chót “9h sáng mai”.",
      warnings: ["Không đọc được đầy đủ link: link trong ảnh bị cắt."],
      highlight: ["request", "deadline", "link"],
    },
    food: {
      isTask: false,
      confidence: "high",
      label: "Review quán ăn",
      reason: "Không có lời yêu cầu hay hạn chót nào.",
      highlight: [],
    },
    bill: {
      /* LỖI CÀI SẴN: thực tế đây là giao dịch ĐÃ XONG, không phải việc cần làm */
      isTask: true,
      confidence: "low",
      action: "Thanh toán 450.000 đ?",
      to: "NGUYEN VAN NAM",
      due: "Không rõ",
      dueSource: "không tìm thấy ngày giờ trong ảnh",
      remindAt: "20:00 hôm nay",
      reason: "Có số tiền và tên người nhận, nhưng có thể là giao dịch đã hoàn tất.",
      warnings: ["Độ tự tin thấp: AI không chắc đây là việc cần làm."],
      highlight: ["amount", "to"],
    },
  },

  /* ---------- Lựa chọn thủ công (chỉ Option A dùng; không có AI) ---------- */
  manual: {
    taskTypes: ["Gửi file", "Trả lời", "Thanh toán"],
    remindTimes: ["Tối nay 20:00", "Sau 1 giờ", "Sáng mai 07:30"],
  },

  /* ---------- Lời dẫn bên ngoài điện thoại (giống hệt ở A/B/C) ---------- */
  scenes: {
    context: {
      clock: "17:06",
      title: "Bạn đang vội rời chỗ làm",
      text: "Nhóm chat dự án vừa có tin nhắn mới gắn tên bạn. Vài phút nữa bạn phải đi. Bạn muốn giữ lại tin nhắn này để tối về làm.",
      cta: "📸 Chụp màn hình",
    },
    t1: {
      clock: "17:06",
      title: "Bạn vừa chụp màn hình",
      text: "Bạn sắp phải đi. Khi sẵn sàng, cất điện thoại và về nhà.",
      cta: "🚶 Cất điện thoại, đi về nhà",
    },
    travel: {
      clock: "20:00",
      title: "Ba tiếng sau…",
      text: "Bạn đã về đến nhà và ăn tối xong. Điện thoại đang để trên bàn.",
      cta: "📱 Cầm điện thoại lên",
    },
    t2: {
      clock: "20:00",
      title: "Ở nhà",
      text: "Hãy bắt tay vào việc mà bạn đã định làm lúc chiều.",
      cta: "✓ Tôi đã biết mình cần làm gì",
    },
  },

  /* Thứ tự luân phiên cho 3 người thử (Latin square) */
  rotation: { 1: "ABC", 2: "BCA", 3: "CAB" },
  optionNames: { A: "Tự ghim việc", B: "Thẻ gợi ý việc", C: "Bản tin việc buổi tối" },
};
