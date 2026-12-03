/*
 * DATA FIXTURE DÙNG CHUNG CHO CẢ 3 PHƯƠNG ÁN (phần 70% bất biến)
 * ----------------------------------------------------------------
 * - Mọi tên người, tên dự án, số tiền, số tài khoản đều là DỮ LIỆU GIẢ.
 * - Không sửa riêng file này cho một option: đổi ở đây là đổi cho cả A/B/C.
 * - Kết quả AI (mục `ai`) là CANNED OUTPUT viết sẵn, không gọi model thật.
 *   Lỗi ở ảnh "bill" là LỖI CÀI SẴN CÓ CHỦ ĐÍCH (xem Chặng 2) để quan sát Recovery.
 */
window.FIXTURE = {
  /* Đồng hồ mô phỏng bắt đầu lúc chụp màn hình và chạy theo giây thật khi điện thoại đang trên tay.
     Khi người thử "cất điện thoại", thời gian nhảy tới lời nhắc gần nhất (hoặc tới lúc về nhà nếu không có). */
  day: {
    start: "2026-12-02T17:06:00", // Thứ Tư 02/12/2026, ngay lúc tin nhắn đến
    homeAt: "20:00",              // giờ về đến nhà, ăn tối xong (mốc dừng mặc định khi không có lời nhắc)
  },

  /* Bộ chọn giờ dùng chung cho cả A/B/C: "Nhắc tôi sau" (giờ + phút) hoặc "Vào lúc" (giờ:phút + ngày).
     Các mốc dưới đây chỉ là nút chọn nhanh; người thử luôn nhập được chính xác đến từng phút. */
  timePresets: {
    after: [15, 30, 60, 180],                           // phút
    at: [
      { label: "Tối nay 20:00", dayOffset: 0, hm: "20:00" },
      { label: "Sáng mai 07:30", dayOffset: 1, hm: "07:30" },
    ],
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

  /* Tin nhắn trôi tiếp sau 17:06: chỉ hiện những tin có giờ ≤ giờ mô phỏng khi người thử mở lại Zalo */
  laterMessages: [
    { from: "Anh Tuấn (Hoa Sen)", time: "17:20", parts: [{ text: "À yêu cầu số 2 bên mình đổi lại chút, đã cập nhật trong sheet." }] },
    { from: "Hà (Design)", time: "17:41", parts: [{ text: "Chị Linh ơi em sửa xong header rồi ạ" }] },
    { from: "Chị Linh (PM)", time: "18:05", parts: [{ text: "Ok em. Mai 10h họp với khách nhé cả team" }] },
    { from: "Minh (Dev)", time: "18:32", parts: [{ text: "Build staging lỗi, em đang xem" }] },
    { from: "Minh (Dev)", time: "18:47", parts: [{ text: "Fix rồi ạ" }] },
    { from: "Anh Tuấn (Hoa Sen)", time: "19:15", parts: [{ text: "👍" }] },
  ],

  /* Các cuộc trò chuyện khác trong Zalo (chỉ để danh sách chat trông như thật, không liên quan nhiệm vụ) */
  otherChats: [
    { name: "Mẹ", last: "Tối nay con có về ăn cơm không?", time: "16:40" },
    { name: "Lớp K5 – Track 1", last: "Mai nhớ mang laptop nhé cả lớp", time: "15:12" },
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
      remindAt: { dayOffset: 0, hm: "20:00" }, // AI đề xuất: 20:00 cùng ngày chụp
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
      remindAt: { dayOffset: 0, hm: "20:00" },
      reason: "Có số tiền và tên người nhận, nhưng có thể là giao dịch đã hoàn tất.",
      warnings: ["Độ tự tin thấp: AI không chắc đây là việc cần làm."],
      highlight: ["amount", "to"],
    },
  },

  /* ---------- Lựa chọn thủ công (chỉ Option A dùng; không có AI) ---------- */
  manual: {
    taskTypes: ["Gửi file", "Trả lời", "Thanh toán"],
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
      title: "Bạn vừa chụp màn hình",
      text: "Bạn sắp phải đi. Khi sẵn sàng, cất điện thoại và về nhà.",
      cta: "🚶 Cất điện thoại, đi về nhà",
    },
    travel: {
      homeText: "Bạn đã về đến nhà và ăn tối xong. Điện thoại đang để trên bàn.", // dùng đúng lúc 20:00
      buzz: "Điện thoại vừa rung.",                                          // thêm vào khi có lời nhắc đến giờ
      cta: "📱 Cầm điện thoại lên",
    },
    t2: {
      text: "Hãy bắt tay vào việc mà bạn đã định làm khi chụp màn hình.",
      cta: "✓ Tôi đã biết mình cần làm gì",
      wait: "⏭ Cất điện thoại, đợi tới",
    },
  },

  /* Lời dẫn theo thời điểm người thử cầm điện thoại lên (frame.js › placeOf chọn theo giờ mô phỏng) */
  places: {
    commute: { title: "Trên đường về nhà", travel: "Bạn đang trên đường về nhà, điện thoại để trong túi.", t2: "Bạn đang trên đường về nhà." },
    home:    { title: "Ở nhà",             travel: "Bạn đã về đến nhà. Điện thoại đang để trên bàn." },
    late:    { title: "Đêm muộn",          travel: "Đã khuya, bạn chuẩn bị đi ngủ." },
    morning: { title: "Sáng hôm sau",      travel: "Đã sang sáng hôm sau, bạn vừa thức dậy." },
    nextday: { title: "Ngày hôm sau",      travel: "Đã sang ngày hôm sau." },
    later:   { title: "Vài ngày sau",      travel: "Đã qua vài ngày." },
  },

  /* Thứ tự luân phiên cho 3 người thử (Latin square) */
  rotation: { 1: "ABC", 2: "BCA", 3: "CAB" },
  optionNames: { A: "Tự ghim việc", B: "Thẻ gợi ý việc", C: "Bản tin việc buổi tối" },
  /* Mô tả trung tính, chỉ nêu cơ chế — hiện ở màn hình cuối để người thử nhớ lại khi trả lời câu hỏi so sánh */
  optionSummaries: {
    A: "Bạn tự ghim ảnh vừa chụp và chọn giờ nhắc. Không có AI.",
    B: "AI soạn thẻ việc ngay khi bạn chụp; bạn duyệt, sửa hoặc bỏ qua.",
    C: "AI tự xử lý ảnh và gửi một bản tin lúc 20:00; bạn xem lại.",
  },
};
