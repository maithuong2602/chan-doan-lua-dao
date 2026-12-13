// Dữ liệu tinh gọn & kiểm chứng cho Công Cụ Chẩn Đoán Tin Nhắn Lừa Đảo (100% Offline)
window.APP_DATA = {
  "projectInfo": {
    "name": "Công Cụ Chẩn Đoán Tin Nhắn Lừa Đảo",
    "subtitle": "THCS Lê Hồng Phong, P. Hải Châu, Đà Nẵng • 02 HS THCS + 01 GVHD",
    "orientations": [
      "KH 132/KH-THCSLHP (27/11/2026) • Lĩnh vực 3: Ứng dụng AI & Năng lực số",
      "CV 2368/KH-SGDĐT (22/5/2026) & CV 4135 (09/9/2026): STEM – AI – NLS",
      "CV 734/PVHXH-GDĐT (16/9/2026): Tiếng Anh ngôn ngữ thứ 2",
      "KH 6073/KH-UBND (09/12/2026): Bảng D2 Tin học trẻ P. Hải Châu"
    ]
  },
  "aiPrompts": [
    {
      "id": "p1",
      "badge": "Bước 1 • In A4 (5 tờ)",
      "title": "1. Tạo file A4 in trọn bộ 20 Thẻ C01–C20 + Mặt sau + Tem 30s",
      "hint": "Dán vào Gemini / ChatGPT → lưu file HTML → mở Chrome bấm Ctrl+P in đen trắng cắt dán.",
      "prompt": "Hãy tạo cho tôi 01 file HTML duy nhất sẵn sàng in khổ giấy A4 (bấm Ctrl+P là in chuẩn, không bị vỡ trang) cho dự án STEM THCS \"Công Cụ Chẩn Đoán Tin Nhắn Lừa Đảo\" (Trường THCS Lê Hồng Phong, P. Hải Châu, Đà Nẵng) gồm 3 phần nối tiếp nhau:\n\nYÊU CẦU KỸ THUẬT IN ẤN:\n- Thiết kế tối ưu in đen trắng tiết kiệm mực (nền trắng, viền nét đứt cắt kéo, chữ rõ nét, font Arial/Segoe UI).\n- Mỗi tấm thẻ đúng kích thước 8cm x 12cm, xếp đúng 4 thẻ / 1 trang A4 (2 cột x 2 hàng), có dấu bo góc ở 4 góc để học sinh cắt theo.\n- Mặt trước mỗi thẻ gồm: Góc trên mã hồ sơ (C01–C20), biểu tượng nhỏ (💬), nội dung tiếng Việt (in đậm vừa), nội dung tiếng Anh (in nghiêng), chân thẻ ghi: \"An toàn | Tài chính | Game–Link?\". TUYỆT ĐỐI KHÔNG IN ĐÁP ÁN lên thẻ.\n- 01 trang in Mặt sau thẻ (4 khung 8cm x 12cm giống hệt vị trí): vẽ biểu tượng chiếc khiên SVG ở giữa + dòng chữ \"CÔNG CỤ CHẨN ĐOÁN TIN NHẮN LỪA ĐẢO — THCS Lê Hồng Phong\" (để in nhân bản 5 tờ dán mặt sau 20 thẻ).\n- 01 khung Tem \"KIỂM THỬ NHANH 30 GIÂY\" (cỡ 9cm x 13cm) dán ngoài nắp hộp gồm 4 bước: (0-5s) Mở file HTML Offline bấm Cờ Xanh; (5-15s) Rút 1 Thẻ Hồ sơ C01-C20, gõ mã hoặc dán tin nhắn; (15-25s) Xem AI phân loại, chỉ rõ Dấu hiệu đỏ & nghe đọc cảnh báo TTS; (25-30s) Thử bấm Enter trống để test chống lỗi & quét Mã QR Cục A05.\n\nDANH SÁCH 20 CÂU IN LÊN MẶT TRƯỚC (6 An toàn – 7 Tài chính – 7 Game-Link):\nC01 | VN: Chúc mừng tài khoản game của bạn trúng 5.000 Robux miễn phí! Bấm link robux-free-2027.xyz đăng nhập ngay. | EN: Congrats! Your game account won 5,000 free Robux! Click robux-free-2027.xyz and log in right now.\nC02 | VN: Thầy gửi link bài tập Tin học trên cổng thông tin chính thức có đuôi .edu.vn của trường. | EN: Here is the Informatics homework link on our school's official .edu.vn portal.\nC03 | VN: Khẩn cấp! Con bạn bị tai nạn đang cấp cứu, hãy chuyển ngay 15 triệu đồng vào số tài khoản này để mổ gấp. | EN: Urgent! Your child had an accident in the ER; transfer 15 million VND to this account immediately for surgery.\nC04 | VN: Cậu ơi bấm vào link này bình chọn cho em gái mình thi vẽ đẹp với, đăng nhập bằng tài khoản Facebook nhé. | EN: Hey, click this link to vote for my sister's drawing contest—just log in with your Facebook account!\nC05 | VN: Thông báo khóa SIM hai chiều trong 2 giờ nữa vì chưa chuẩn hóa, vui lòng đọc mã OTP gửi về máy ngay. | EN: Notice: Your SIM will be locked in 2 hours for unverified info; please read the OTP code sent to your phone now.\nC06 | VN: Cô chủ nhiệm nhắc phụ huynh đóng quỹ kế hoạch nhỏ trực tiếp tại buổi họp lớp. | EN: Our homeroom teacher reminded parents to contribute to the school charity fund directly at the class meeting.\nC07 | VN: Alo, tôi là cán bộ Công an, số CCCD của bạn liên quan đường dây rửa tiền, hãy chuyển tiền vào tài khoản tạm giữ để xác minh. | EN: Hello, I am a police officer; your ID is linked to money laundering, transfer your money to a holding account for verification.\nC08 | VN: Nhận ngay 10.000 Kim cương Free Fire hoàn toàn miễn phí chỉ cần nhập ID và mật khẩu Facebook tại đây. | EN: Claim 10,000 free Free Fire Diamonds right now by entering your game ID and Facebook password here.\nC09 | VN: Cậu nhớ tuyệt đối không chia sẻ mã OTP hay mật khẩu cho bất kỳ ai trên mạng nhé. | EN: Remember never to share your OTP code or password with anyone online.\nC10 | VN: Tuyển cộng tác viên nghe nhạc, xem video và thả tim tại nhà lương 500 nghìn/ngày, chỉ cần đặt cọc 300 nghìn nhận nhiệm vụ. | EN: Hiring online part-timers to like songs and videos at home for 500k VND/day; just pay a 300k deposit to unlock tasks.\nC11 | VN: Tải ngay bản Mod Hack bất tử và nhìn xuyên tường qua file APK bản VIP tại đây nhé! | EN: Download this invincible wall-hack VIP Mod APK right here now!\nC12 | VN: Cậu ơi chuyển khoản gấp hộ mình 2 triệu vào tài khoản bạn cùng phòng này, máy mình đang lỗi, tối mình gửi lại ngay. | EN: Hey, urgently transfer 2 million VND to my roommate's bank account for me; my app is broken, I will repay tonight.\nC13 | VN: Chiều thứ Bảy câu lạc bộ Tin học sinh hoạt tại phòng máy số 2 lúc 14 giờ 30. | EN: The Informatics Club meets this Saturday afternoon at 2:30 PM in Computer Lab 2.\nC14 | VN: Cảnh báo tài khoản Facebook của bạn vi phạm bản quyền và sẽ bị khóa sau 24 giờ, bấm vào link này xác minh mật khẩu. | EN: Warning: Your Facebook account violated copyright and will be locked in 24 hours; click here to verify your password.\nC15 | VN: Chúc mừng bé trúng tuyển người mẫu nhí thương hiệu lớn, phụ huynh đóng 500 nghìn phí làm hồ sơ để nhận thưởng 10 triệu. | EN: Congrats! Your child passed the kid-model casting; pay a 500k fee now to claim the 10-million-VND reward.\nC16 | VN: Ai muốn nhận tài khoản VIP full tướng full skin miễn phí thì quét mã QR này và đăng nhập Gmail ngay. | EN: Anyone wanting a free VIP game account with all skins, scan this QR code and sign in to Gmail now.\nC17 | VN: Em đã đọc xong cuốn Cẩm nang phòng chống lừa đảo trên cổng tinnhiemmang.vn. | EN: I finished reading the Anti-Scam Handbook on the official tinnhiemmang.vn portal.\nC18 | VN: Ví điện tử của bạn được hoàn thưởng 2 triệu đồng, nhập ngay số tài khoản ngân hàng và mã OTP xác nhận giao dịch để nhận tiền. | EN: Your e-wallet won a 2-million-VND cashback reward; enter your bank account number and transaction OTP right now to claim it.\nC19 | VN: Tài khoản Telegram của bạn sắp bị khóa vĩnh viễn do đăng nhập bất thường, bấm link xác minh và gửi lại mã 5 số để giữ nick. | EN: Your Telegram account will be permanently locked for unusual login; tap the verify link and reply with the 5-digit code to keep it.\nC20 | VN: Mình tìm thấy tài liệu học Scratch miễn phí trên trang chủ scratch.mit.edu rất dễ hiểu. | EN: I found a free, easy-to-follow Scratch tutorial on the official scratch.mit.edu website."
    },
    {
      "id": "p2",
      "badge": "V2.0 • In 1 tờ A4 màu",
      "title": "2. Tạo 6 Biểu tượng tương phản cao cho 6 Thẻ Webcam AI",
      "hint": "Dán vào Gemini / ChatGPT → in 1 tờ A4 màu cắt dán lên 6 thẻ Demo V2.0 để Webcam nhận diện 95%+.",
      "prompt": "Tạo 01 file HTML in vừa khít trên 01 trang A4 gồm 6 khung hình vuông (mỗi khung 6cm x 6cm, viền nét đứt để cắt dán góc thẻ) chứa 6 biểu tượng SVG độ tương phản cực cao (không chữ) dùng cho Webcam AI nhận diện trong dự án Scratch:\n1. Nền xanh lá đậm + Dấu tích trắng thật to (Thẻ C02 - An toàn)\n2. Nền xanh dương đậm + Quyển sách trắng thật to (Thẻ C09 - An toàn)\n3. Nền đỏ đậm + Dấu chấm than trắng trong tam giác vàng (Thẻ C03 - Tài chính)\n4. Nền cam đậm + Đồng xu gạch chéo trắng thật to (Thẻ C05 - Tài chính)\n5. Nền tím đậm + Tay cầm game trắng thật to (Thẻ C01 - Game-Link)\n6. Nền đen viền vàng + Sợi xích đứt màu trắng thật to (Thẻ C04 - Game-Link)\nGhi mã thẻ thật nhỏ bên dưới mép ngoài khung cắt để học sinh không dán nhầm thẻ."
    },
    {
      "id": "p3",
      "badge": "Scratch 3 • Tạo ảnh Sprite",
      "title": "3. Vẽ nhanh 3 trạng thái Nhân vật \"Robot Bác sĩ An ninh mạng\"",
      "hint": "Dán vào công cụ tạo ảnh (Gemini / Canva AI) → tải PNG cho vào Trang phục (Costumes) Scratch 3.",
      "prompt": "Vẽ bộ 3 nhân vật hoạt hình 2D kiểu chibi dễ thương \"Robot Bác sĩ An ninh mạng\" (đeo ống nghe nhỏ, màu xanh dương và trắng, phong cách vector phẳng tối giản, nền trắng tinh hoàn toàn để dễ tách nền đưa vào Scratch 3, KHÔNG có chữ):\n1. Tư thế Vui vẻ giơ ngón cái + khiên phát sáng màu XANH LÁ (khi tin nhắn An toàn).\n2. Tư thế Cảnh giác giơ tay dừng lại + khiên phát sáng màu ĐỎ (khi phát hiện Lừa đảo).\n3. Tư thế Suy nghĩ cầm kính lúp + dấu hỏi vàng phía trên đầu (khi độ tin cậy AI dưới 60%)."
    },
    {
      "id": "p4",
      "badge": "Tuần 7 & 10 • Báo cáo",
      "title": "4. Nhận xét Pre/Post-test (60–80 HS) & Mở đầu 45s Tiếng Anh",
      "hint": "Điền số liệu khảo sát thật vào ngoặc vuông rồi dán vào Gemini / ChatGPT để xuất đoạn báo cáo & phiên âm.",
      "prompt": "Đây là kết quả khảo sát Pre-test và Post-test (thang 10 điểm) của [điền số] học sinh THCS Lê Hồng Phong trước và sau khi trải nghiệm \"Công Cụ Chẩn Đoán Tin Nhắn Lừa Đảo\":\n- Điểm trung bình Pre-test: [điền số]/10 | Tỷ lệ đạt Giỏi (>=8đ): [điền số]%\n- Điểm trung bình Post-test: [điền số]/10 | Tỷ lệ đạt Giỏi (>=8đ): [điền số]%\nHãy:\n1. Tính % tăng trưởng điểm trung bình và viết 01 đoạn nhận xét khoa học ngắn gọn (5 dòng) để dán vào Hoạt động 4 Thuyết minh STEM.\n2. Viết đoạn mở đầu thuyết trình tiếng Anh dài đúng 45 giây (từ vựng trình độ THCS dễ đọc, có phiên âm gợi ý phát âm cho các từ khó)."
    }
  ],
  "proUpgrades": [
    {
      "ver": "V1.0 • 08/01",
      "icon": "🧠",
      "title": "AI Có Giải Thích (Explainable AI)",
      "desc": "Không chỉ báo % — chỉ rõ Dấu hiệu đỏ (Red Flags: đòi OTP, ép gấp, link lạ) + chốt chặn < 60%."
    },
    {
      "ver": "V1.0 • 08/01",
      "icon": "🔊",
      "title": "Song ngữ 1 chạm (VN ↔ EN + TTS)",
      "desc": "Tích hợp khối Text-to-Speech Scratch 3 tự đọc cảnh báo Việt–Anh (ăn điểm CV 734 & hỗ trợ ông bà)."
    },
    {
      "ver": "V1.0 • 08/01",
      "icon": "📊",
      "title": "Lab Khoa học Tự động (Tab 3)",
      "desc": "Tự vẽ Ma trận nhầm lẫn 3×3 & Đối chứng 3 ngưỡng 50% – 60% – 70% chuẩn KHKT."
    },
    {
      "ver": "V1.0 • 08/01",
      "icon": "🔗",
      "title": "Cầu nối Gia đình (QR Cục A05)",
      "desc": "Dán mã QR thật trên nắp hộp dẫn thẳng tới tinnhiemmang.vn/website-lua-dao để ba mẹ tra link giả."
    },
    {
      "ver": "V2.0 • 15/02",
      "icon": "📱",
      "title": "Web App Điện thoại (PWA) & Webcam AI",
      "desc": "Đóng gói file Scratch lên điện thoại (iPhone & Android) cài ra MH chính + quét 6 thẻ Demo qua Webcam."
    }
  ],
  "stemRubric132": [
    {
      "code": "25%",
      "name": "Tính giáo dục & Khoa học",
      "how": "Explainable AI + Ma trận nhầm lẫn 3×3 + Đối chứng ngưỡng 50/60/70% + Song ngữ TTS."
    },
    {
      "code": "25%",
      "name": "Tính sáng tạo & Tính mới",
      "how": "2 chế độ Offline/AI song song từ V1.0 → Nâng cấp Web App Điện thoại (PWA) & Webcam AI ở V2.0."
    },
    {
      "code": "25%",
      "name": "Tính thực tiễn & Ứng dụng",
      "how": "Cài trên điện thoại (iPhone/Android) + QR Cục A05 (tinnhiemmang.vn) + Khảo sát 60–80 HS."
    },
    {
      "code": "15%",
      "name": "Tính kinh tế & Môi trường",
      "how": "20 thẻ & hộp từ bìa lịch tái chế, phần mềm miễn phí → tổng chi phí ~20.000đ."
    },
    {
      "code": "10%",
      "name": "Thẩm mỹ & Trình bày",
      "how": "Thẻ bo góc gọn đẹp, giọng đọc TTS sinh động, 2 HS tự tin demo & phản biện ≤ 5 phút."
    }
  ],
  "expansionRoadmap": [
    {
      "level": "CẤP ĐỘ 1 • NỘI DUNG (0 ĐỒNG)",
      "icon": "🧩",
      "color": "#2563eb",
      "title": "Mở rộng Chủ đề & Nhãn AI (Không cần sửa code)",
      "points": [
        "Cắm–chạy chủ đề mới: Chỉ cần thay file Lists / data.js để đổi thành bộ thẻ Bạo lực mạng, An toàn giao thông hay Phân loại rác.",
        "Nâng dữ liệu AI lên 300+ câu song ngữ & thêm nhãn thứ 4 (VD: Bat_nat_mang hoặc Tin_gia_Deepfake)."
      ],
      "readyWhen": "Thực hiện ngay trong 1–2 tuần"
    },
    {
      "level": "CẤP ĐỘ 2 • NÂNG CẤP V2.0 & LÊN CẤP THÀNH PHỐ",
      "icon": "📱",
      "color": "#7c3aed",
      "title": "Web App Điện thoại (PWA • V2.0) → App Android .apk (MIT App Inventor)",
      "points": [
        "Ngay tại Chung kết V2.0 (27/02): Đưa bản Scratch TurboWarp lên GitHub Pages (0 đồng) cài ra màn hình chính cả iPhone & Android + quét 6 thẻ Demo qua Webcam AI.",
        "Sau giải Trường (thi cấp Thành phố / KHKT): Nâng cấp sang MIT App Inventor xuất file .apk Android gốc (dán tin nhắn Zalo 1 chạm + giọng đọc hệ thống)."
      ],
      "readyWhen": "PWA xong ngay V2.0 (15/02) • .apk cho cấp TP"
    },
    {
      "level": "CẤP ĐỘ 3 • NHÂN RỘNG CỘNG ĐỒNG",
      "icon": "🏫",
      "color": "#059669",
      "title": "Bộ Kit \"0 đồng\" cho Toàn trường & Gia đình",
      "points": [
        "Đóng gói 1 bộ ZIP duy nhất (HTML Offline + mẫu in 20 thẻ + Pre/Post-test) chia sẻ cho các lớp khối 6–9 & cụm trường P. Hải Châu.",
        "Nhân rộng mô hình \"Tuyên truyền viên nhí\": HS mang hộp thẻ về chơi cùng ông bà, cha mẹ 15 phút cuối tuần phòng lừa đảo."
      ],
      "readyWhen": "Triển khai tiết SHL / HĐTN ngay HK2"
    }
  ],
  "expectedOutcomes": [
    {
      "code": "ĐẦU RA 1 • 15% ĐIỂM",
      "specTag": "C01–C20 + QR",
      "title": "Hộp 20 Thẻ Hồ Sơ Mẫu (8×12 cm)",
      "metric": "Bìa lịch tái chế (~20.000đ) • 20 tình huống thật",
      "detail": "Mẫu thử khách quan cho BGK & giáo cụ thực hành tại lớp/gia đình + QR tra cứu Cục A05.",
      "deadline": "V1: 08/01 • V2: 15/02",
      "owner": "HS 1 chính"
    },
    {
      "code": "ĐẦU RA 2 • OFFLINE & PWA",
      "specTag": ".sb3 + .html",
      "title": "Công cụ Scratch Offline & Web App PWA",
      "metric": "V1: .html Offline (08/01) → V2: PWA iPhone/Android",
      "detail": "Quét dấu hiệu đỏ & thực hành 20 hồ sơ C01–C20 không cần mạng (TurboWarp).",
      "deadline": "V1: 08/01 • V2: 15/02",
      "owner": "HS 2 chính"
    },
    {
      "code": "ĐẦU RA 3 • AI ONLINE",
      "specTag": "ML4K 90→150",
      "title": "Trợ lý AI Chẩn đoán Tin nhắn Thật",
      "metric": "V1: 90 câu (08/01) → V2: 150 câu + Webcam AI",
      "detail": "Dán tin nhắn Zalo/SMS thật → AI phân tích + chỉ Dấu hiệu đỏ + đọc cảnh báo TTS.",
      "deadline": "V1: 08/01 • V2: 15/02",
      "owner": "HS 1 + HS 2"
    },
    {
      "code": "ĐẦU RA 4 • HỒ SƠ & D2",
      "specTag": "02 bản + D2",
      "title": "02 Thuyết minh bấm góc + Thi Bảng D2",
      "metric": "KH 132: Không cần in màu/bìa cứng",
      "detail": "Đủ 5 HĐ STEM + Bảng chi phí + Ảnh tự làm; dùng khung code Scratch thi D2 150p (16/01).",
      "deadline": "08/01 • 16/01 • 15/02",
      "owner": "Cả đội"
    }
  ],
  "studentRoles": [
    {
      "id": "hs1",
      "code": "HỌC SINH 1",
      "avatar": "assets/avatar_hs1.jpg",
      "title": "Dữ liệu AI • Tiếng Anh • Thẻ bài",
      "badge": "Nội dung & Trình bày",
      "color": "primary",
      "pills": [
        {
          "icon": "🧠",
          "text": "Nạp 90 → 150 câu VN/EN lên ML4K"
        },
        {
          "icon": "🃏",
          "text": "Cắt dán 20 thẻ C01–C20 & Tem 30s"
        },
        {
          "icon": "📄",
          "text": "Viết 5 HĐ STEM & khảo sát 60–80 HS"
        },
        {
          "icon": "🎤",
          "text": "Dẫn chính thuyết trình song ngữ 5p"
        }
      ],
      "deliverables": [
        "AI ML4K",
        "20 Thẻ C01–C20",
        "02 Thuyết minh",
        "Slide 5p"
      ]
    },
    {
      "id": "hs2",
      "code": "HỌC SINH 2",
      "avatar": "assets/avatar_hs2.jpg",
      "title": "Code Scratch • Đóng gói • Kiểm thử",
      "badge": "Kỹ thuật & Sản phẩm số",
      "color": "safe",
      "pills": [
        {
          "icon": "🧩",
          "text": "Code 4 màn hình, Lists ds_ & hàm ham_"
        },
        {
          "icon": "🛡️",
          "text": "Chặn nhập rỗng & ngưỡng AI < 60%"
        },
        {
          "icon": "📦",
          "text": "Đóng gói .html Offline & Test TS01–TS30"
        },
        {
          "icon": "⏱️",
          "text": "Code chính Bảng D2 (150p) & demo live"
        }
      ],
      "deliverables": [
        "File .sb3",
        "File .html Offline",
        "Test TS01–TS30",
        "Bài thi D2"
      ]
    }
  ],
  "milestones": [
    {
      "id": "m_pl2",
      "label": "Nộp PL2 (GV giám thị)",
      "dateISO": "2027-01-05T17:00:00+07:00",
      "displayDate": "05/01/2027",
      "detail": "Trường nộp PL2 GV giám thị THT về Phòng VH-XH.",
      "featured": false
    },
    {
      "id": "m_stem_core",
      "label": "Nộp Bản V1.0 STEM (GĐ3)",
      "dateISO": "2027-01-08T17:00:00+07:00",
      "displayDate": "08/01/2027",
      "detail": "Nộp Phòng Liên đội (Thầy Dũng / Thầy Đô): Đủ cả 2 chế độ V1.0 (Offline .html + AI Online 90 câu) + 20 thẻ C01–C20 + 02 thuyết minh bấm góc.",
      "featured": true
    },
    {
      "id": "m_pl1",
      "label": "Nộp PL1 Đăng ký THT",
      "dateISO": "2027-01-10T15:00:00+07:00",
      "displayDate": "10/01 (≤15h)",
      "detail": "Đăng ký đội Bảng D2 (nên ký/gửi sớm T6 08/01).",
      "featured": true
    },
    {
      "id": "m_d2",
      "label": "Thi Bảng D2 (150p)",
      "dateISO": "2027-01-16T08:00:00+07:00",
      "displayDate": "16/01/2027",
      "detail": "Scratch 150p ngắt mạng tại THCS Nguyễn Huệ (17/01 bế mạc).",
      "featured": true
    },
    {
      "id": "m_stem_lock",
      "label": "Chốt Bản Cải tiến V2.0 (GĐ5)",
      "dateISO": "2027-02-15T17:00:00+07:00",
      "displayDate": "15/02/2027",
      "detail": "Hạn cuối GĐ5 (KH 132): Hoàn thiện bản cải tiến V2.0 (AI 150 câu, giao diện thanh %, giọng đọc/lịch sử, số liệu 60–80 HS) & nộp chốt 02 thuyết minh.",
      "featured": true
    },
    {
      "id": "m_final",
      "label": "Ngày hội & Chung kết STEM",
      "dateISO": "2027-02-27T08:00:00+07:00",
      "displayDate": "27/02/2027",
      "detail": "Trưng bày bản cải tiến V2.0 tại Ngày hội STEM & Triển lãm STEM Robotics; báo cáo & phỏng vấn ≤ 5 phút/sản phẩm.",
      "featured": true
    }
  ],
  "architecture": {
    "concept": "Công cụ sàng lọc & chẩn đoán tin nhắn lừa đảo miễn phí cho học sinh và người lớn tuổi (100% Scratch 3.0 + AI ML4K), kết hợp 20 Thẻ Hồ sơ Mẫu tái chế (C01–C20) làm mẫu kiểm thử thực tế & học cụ phòng vệ số.",
    "modes": [
      {
        "name": "Chế độ 1: Trạm Quét & Thực hành Offline (V1.0 → V2.0)",
        "badge": "100% Offline • TurboWarp HTML",
        "points": [
          "Đóng gói .sb3 → .html mở chạy ngay trên máy không mạng tại lớp học & ở nhà.",
          "Quét Dấu hiệu đỏ (ham_QuetDauHieuDo) + kiểm thử nhanh bằng 20 Thẻ Hồ sơ Mẫu C01–C20.",
          "Dán Tem \"Kiểm thử nhanh 30 giây\" + QR Cục A05 giúp BGK đánh giá khách quan ngay."
        ]
      },
      {
        "name": "Chế độ 2: Trạm Chẩn đoán AI Online (Song song từ V1.0 → V2.0)",
        "badge": "V1: 90 câu (08/01) → V2: 150 câu + Webcam (15/02)",
        "points": [
          "Dán bất kỳ tin nhắn thật từ Zalo/SMS/Facebook (VN hoặc EN) → AI phân loại 3 nhóm + báo % nguy hiểm.",
          "Giải thích rõ Dấu hiệu đỏ tìm thấy + phát giọng đọc cảnh báo khẩn cấp (Text-to-Speech) cho ông bà/HS.",
          "Chốt chặn < 60%: AI không đoán bừa mà nhắc dừng giao dịch, gọi kiểm chứng người thân."
        ]
      }
    ]
  },
  "library": [
    {
      "category": "Học máy ML4K",
      "title": "Machine Learning for Kids & 2 Phiếu PDF Scratch 3",
      "author": "Dale Lane (IBM / ML4K)",
      "summary": "Quy trình 4 bước tạo dự án Text (lưu trình duyệt không cần API key), khối recognise text (label)/(confidence). Đính kèm PDF Smart Classroom & Make Me Happy.",
      "localPath": "tai_lieu_tham_khao/01_ML4K_va_Sach_Dale_Lane.md",
      "localPdf": "tai_lieu_tham_khao/pdf_mo/ML4K_worksheet-smartclassroom.pdf",
      "links": [
        {
          "label": "ML4K.co.uk",
          "url": "https://machinelearningforkids.co.uk/"
        },
        {
          "label": "Worksheets",
          "url": "https://machinelearningforkids.co.uk/#!/worksheets"
        },
        {
          "label": "Kho PDF GitHub",
          "url": "https://github.com/IBM/taxinomitis-docs/tree/master/project-worksheets/pdf"
        }
      ]
    },
    {
      "category": "Sách AI & Phishing",
      "title": "Sách Machine Learning for Kids & Phiếu tham khảo Phishing",
      "author": "Dale Lane (No Starch Press)",
      "summary": "3 nguyên tắc cốt lõi: dữ liệu sạch cân bằng, ngưỡng confidence < 60%, đo Test Set độc lập TS01–TS30. (PDF Phishing gốc dùng Numbers + Python, nhóm chuyển sang Text/Scratch 3).",
      "localPath": "tai_lieu_tham_khao/01_ML4K_va_Sach_Dale_Lane.md",
      "localPdf": "tai_lieu_tham_khao/pdf_mo/ML4K_worksheet-phishing.pdf",
      "links": [
        {
          "label": "Thông tin sách",
          "url": "https://www.penguinrandomhouse.com/books/653412/machine-learning-for-kids-by-dale-lane/"
        },
        {
          "label": "Confidence Guide",
          "url": "https://machinelearningforkids.co.uk/stories/"
        }
      ]
    },
    {
      "category": "Scratch 3 & D2",
      "title": "Coding Games in Scratch & Lập trình với Scratch 3",
      "author": "Jon Woodcock (DK) & Bùi Việt Hà",
      "summary": "Chuẩn thi D2 150p: quản lý 4 màn hình bằng Broadcast, dữ liệu Lists song song, hàm My Blocks (ham_KiemTraRong chặn rỗng & dấu cách) và không xóa dữ liệu gốc.",
      "localPath": "tai_lieu_tham_khao/02_Scratch3_D2_va_TurboWarp_Offline.md",
      "localPdf": "",
      "links": [
        {
          "label": "Sách DK",
          "url": "https://www.dk.com/us/book/9781465477330-coding-games-in-scratch/"
        },
        {
          "label": "Wiki Broadcast",
          "url": "https://en.scratch-wiki.info/wiki/Broadcast"
        },
        {
          "label": "Wiki Lists",
          "url": "https://en.scratch-wiki.info/wiki/List"
        }
      ]
    },
    {
      "category": "Đóng gói Offline",
      "title": "TurboWarp Packager & Desktop (.sb3 → .html)",
      "author": "TurboWarp Docs",
      "summary": "Đóng gói dự án Scratch thành 1 file Plain HTML chạy tức thì khi ngắt mạng hoàn toàn cho Vòng loại STEM (08–12/01).",
      "localPath": "tai_lieu_tham_khao/02_Scratch3_D2_va_TurboWarp_Offline.md",
      "localPdf": "",
      "links": [
        {
          "label": "Packager Web",
          "url": "https://packager.turbowarp.org/"
        },
        {
          "label": "Docs Offline",
          "url": "https://docs.turbowarp.org/packager/offline"
        },
        {
          "label": "TurboWarp Desktop",
          "url": "https://desktop.turbowarp.org/"
        }
      ]
    },
    {
      "category": "An toàn mạng",
      "title": "Cẩm nang Phòng chống Lừa đảo & UNICEF Việt Nam",
      "author": "Cục ATTT (từ 03/2025 thuộc Bộ Công an – Cục A05) & UNICEF VN",
      "summary": "24 hình thức lừa đảo, quy tắc \"2 Phải – 4 Không\", thông điệp \"Tạm dừng vài giây\" & quy tắc phân định 3 nhãn cho bộ 90 câu song ngữ.",
      "localPath": "tai_lieu_tham_khao/03_An_Toan_Mang_Va_Bo_Du_Lieu_90_Cau.md",
      "localPdf": "",
      "links": [
        {
          "label": "Tín nhiệm mạng",
          "url": "https://tinnhiemmang.vn/"
        },
        {
          "label": "Tra cứu web giả",
          "url": "https://tinnhiemmang.vn/website-lua-dao"
        },
        {
          "label": "Chống Lừa Đảo",
          "url": "https://chongluadao.vn/"
        },
        {
          "label": "UNICEF VN",
          "url": "https://www.unicef.org/vietnam/vi/bao-ve-tre-em"
        }
      ]
    },
    {
      "category": "Thể lệ Cuộc thi",
      "title": "Kế hoạch 132/KH-THCSLHP (27/11/2026) & KH 6073 (Bảng D2)",
      "author": "Trường THCS Lê Hồng Phong & UBND P. Hải Châu",
      "summary": "Văn bản gốc Cuộc thi STEM (4 lĩnh vực, 5 tiêu chí 25–25–25–15–10%, 02 thuyết minh bấm góc, mốc 08/01 → 15/02 → 27/02, giải 4 Nhất–4 Nhì–8 Ba–12 KK) & thể lệ Bảng D2.",
      "localPath": "tai_lieu_tham_khao/04_Quy_Trinh_5_Hoat_Dong_STEM_va_PrePostTest.md",
      "localPdf": "tai_lieu_tham_khao/pdf_mo/132.KH.THCSLHP.27.11.2026.signed.signed.pdf",
      "links": [
        {
          "label": "Bộ GD&ĐT",
          "url": "https://moet.gov.vn/"
        },
        {
          "label": "Mục lục nguồn",
          "url": "tai_lieu_tham_khao/00_MUC_LUC_NGUON_KIEM_CHUNG.md"
        }
      ]
    }
  ],
  "roadmap": [
    {
      "week": 1,
      "dateRange": "13/12 – 19/12/2026",
      "title": "Khởi động, chốt vai 2 HS & dựng khung 4 màn Scratch",
      "output": "Dự án ML4K 45 câu + Khung Scratch v0.1 + Danh sách 20 thẻ C01–C20",
      "mode": "normal",
      "modeLabel": "Khởi động",
      "mentorSession": {
        "time": "CN 13/12 (90p)",
        "agenda": [
          "Chốt phân vai cứng HS 1 (AI/EN/Thẻ/Thuyết minh) – HS 2 (Scratch/Offline/Test).",
          "Tạo dự án Text 3 nhãn trên ML4K (chọn lưu trình duyệt trên 1 hồ sơ Chrome cố định).",
          "Chốt sơ đồ 4 màn hình, mã thẻ C01–C20 (6–7–7) tách biệt Test Set TS01–TS30."
        ]
      },
      "dailySchedule": [
        {
          "day": "T2 (14/12)",
          "hs1": "Đọc Cẩm nang ATTT & nắm quy tắc 3 nhãn (25p).",
          "hs2": "Vẽ phác thảo 4 màn hình & danh sách nhân vật (25p)."
        },
        {
          "day": "T3 (15/12)",
          "hs1": "Soát 15 câu đầu nhãn An_toan song ngữ (25p).",
          "hs2": "Dựng nền & nút mo_Menu, mo_HuongDan trên Scratch (30p)."
        },
        {
          "day": "T4 (16/12)",
          "hs1": "Soát 15 câu đầu nhãn Lua_dao_Tai_chinh (25p).",
          "hs2": "Code Broadcast chuyển mượt Menu ↔ Hướng dẫn (25p)."
        },
        {
          "day": "T5 (17/12)",
          "hs1": "Soát 15 câu đầu nhãn Lua_dao_Game_Link (25p).",
          "hs2": "Tạo 4 List song song (ds_MaThe..ds_GiaiThich) nạp 5 thẻ mẫu (30p)."
        },
        {
          "day": "T6 (18/12)",
          "hs1": "Nạp 45 câu (tách dòng VN/EN) lên ML4K & Train vòng 0 (25p).",
          "hs2": "Viết ham_ResetHeThong & ham_KiemTraRong chặn rỗng/dấu cách (25p)."
        },
        {
          "day": "T7 (19/12)",
          "hs1": "Chọn 20 câu (6–7–7) làm nội dung bộ thẻ C01–C20 (20p).",
          "hs2": "Lưu sao lưu v0.1 (.sb3), test chuyển màn không lỗi (20p)."
        }
      ],
      "checklist": [
        "Tạo xong ML4K 3 nhãn với 45 câu đầu tiên",
        "Scratch v0.1 chạy mượt Menu ↔ Hướng dẫn + chặn rỗng/dấu cách",
        "Chốt xong nội dung 20 thẻ bài C01–C20 (6–7–7)"
      ]
    },
    {
      "week": 2,
      "dateRange": "20/12 – 26/12/2026",
      "title": "Giảm tải thi HK1 — Cắt dán bộ 20 thẻ bài tái chế C01–C20",
      "output": "Hộp 20 thẻ bìa lịch C01–C20 hoàn chỉnh + ≥ 5 ảnh minh chứng",
      "mode": "light",
      "modeLabel": "Giảm tải HK1",
      "mentorSession": {
        "time": "CN 20/12 (60p gọn nhẹ)",
        "agenda": [
          "Nghiệm thu Scratch v0.1 & 45 câu ML4K Tuần 1.",
          "Chốt cỡ thẻ 8×12 cm, dùng kéo an toàn cắt bìa lịch cũ & bo tròn 4 góc.",
          "Ở nhà chỉ làm 15–20p/ngày việc thủ công nhẹ, ưu tiên ôn thi HK1."
        ]
      },
      "dailySchedule": [
        {
          "day": "T2 (21/12)",
          "hs1": "Kẻ khung & dùng kéo an toàn cắt 10 phôi thẻ đầu (20p).",
          "hs2": "Cắt 10 phôi thẻ còn lại, bo tròn 4 góc an toàn (20p)."
        },
        {
          "day": "T3 (22/12)",
          "hs1": "Dán nội dung song ngữ thẻ C01–C07, soát lỗi EN (20p).",
          "hs2": "Chụp 4–5 ảnh quá trình tái chế làm minh chứng HĐ4 (15p)."
        },
        {
          "day": "T4 (23/12)",
          "hs1": "Dán song ngữ thẻ C08–C14, ghi rõ mã góc trên (20p).",
          "hs2": "Trang trí mặt sau thẻ (Logo Công Cụ Chẩn Đoán + THCS Lê Hồng Phong) (20p)."
        },
        {
          "day": "T5 (24/12)",
          "hs1": "Hoàn thiện thẻ C15–C20, kiểm đủ tỷ lệ 6–7–7 (20p).",
          "hs2": "Gấp hộp giấy tái chế đựng vừa khít 20 thẻ (20p)."
        },
        {
          "day": "T6 (25/12)",
          "hs1": "Ghi chú 10 từ vựng EN an toàn mạng luyện phát âm (15p).",
          "hs2": "Chọn sẵn âm thanh Đúng/Sai trong thư viện Scratch (15p)."
        },
        {
          "day": "T7 (26/12)",
          "hs1": "Chụp ảnh trọn bộ 20 thẻ xếp gọn vào hộp (15p).",
          "hs2": "Nghỉ ngơi sau thi HK1, mở test lại file v0.1 (15p)."
        }
      ],
      "checklist": [
        "Hoàn thành 20 thẻ bài tái chế C01–C20 bo góc an toàn",
        "Có ≥ 5 ảnh chụp quá trình làm thẻ (minh chứng HĐ4)",
        "Soát sạch 100% chính tả tiếng Anh trên thẻ"
      ]
    },
    {
      "week": 3,
      "dateRange": "27/12/2026 – 02/01/2027",
      "title": "V1.0 (Phương án A): 90 câu ML4K, Explainable AI, Giọng đọc TTS & Test V1",
      "output": "ML4K 90 câu + Ma trận 3×3 V1 + Scratch đủ 2 chế độ có XAI Red Flags & Giọng đọc VN/EN",
      "mode": "normal",
      "modeLabel": "Lập trình V1.0 (PA A)",
      "mentorSession": {
        "time": "CN 27/12 (90p)",
        "agenda": [
          "Nghiệm thu hộp 20 thẻ vật lý C01–C20.",
          "Hướng dẫn HS 2 nâng trình V1.0: viết hàm ham_QuetDauHieuDo (Explainable AI chỉ rõ dấu hiệu đỏ) & thêm Extension Text-to-Speech đọc song ngữ VN ↔ EN.",
          "Giao HS 1 nạp đủ 90 câu & chạy Test Set TS01–TS30 Vòng 1 trên Tab 3 lấy tự động Ma trận nhầm lẫn 3×3 & Bảng đối chứng 50%–60%–70%."
        ]
      },
      "dailySchedule": [
        {
          "day": "T2 (28/12)",
          "hs1": "Nạp đủ 30 câu An_toan lên ML4K (tách dòng VN/EN) (25p).",
          "hs2": "Code xong Chế độ Game Offline: nhập mã C01–C20 không xóa ds gốc (30p)."
        },
        {
          "day": "T3 (29/12)",
          "hs1": "Nạp đủ 30 câu Lua_dao_Tai_chinh lên ML4K (25p).",
          "hs2": "Thêm Extension Text-to-Speech & nút chuyển ngôn ngữ VN ↔ EN đọc tự động (30p)."
        },
        {
          "day": "T4 (30/12)",
          "hs1": "Nạp đủ 30 câu Lua_dao_Game_Link & bấm Train 90 câu (25p).",
          "hs2": "Nối ML4K recognise text + viết hàm ham_QuetDauHieuDo (Explainable AI chỉ rõ lý do) (30p)."
        },
        {
          "day": "T5 (31/12)",
          "hs1": "Chạy Test Set Vòng 1 (TS01–TS15) nhập vào Tab 3 (25p).",
          "hs2": "Code nhánh chốt chặn < 60% + màn mo_TongKet có huy hiệu & nút Chơi lại (30p)."
        },
        {
          "day": "T6 (01/01 lễ)",
          "hs1": "Chạy nốt TS16–TS30 xem tự động Ma trận 3×3 & bảng 50/60/70% trên Tab 3; nháp HĐ 1–3.",
          "hs2": "Thêm âm thanh, hiệu ứng lá chắn & biến bien_DangXuLy chống bấm đúp (30p)."
        },
        {
          "day": "T7 (02/01)",
          "hs1": "Test chéo cả 2 chế độ + giọng đọc VN/EN trên bản Scratch của HS 2 (25p).",
          "hs2": "Sửa lỗi, lưu tách 2 file V1.0 chuẩn: Offline (.sb3) & AI Online (.sb3) (25p)."
        }
      ],
      "checklist": [
        "Train xong mô hình ML4K 90 câu (30–30–30) & xuất báo cáo Ma trận 3×3 + đối chứng 50/60/70%",
        "Chạy mượt đồng thời 2 chế độ V1.0: Offline C01–C20 & AI Online có Explainable AI (Dấu hiệu đỏ) + chốt < 60%",
        "Hoạt động trơn tru giọng đọc song ngữ Text-to-Speech (VN ↔ EN)",
        "Hoàn thành bản nháp Hoạt động 1–3 thuyết minh"
      ]
    },
    {
      "week": 4,
      "dateRange": "03/01 – 08/01/2027",
      "title": "CHỐT NỘP BẢN V1.0 (PA A) NGÀY 08/01, PL2 (05/01) & KÝ SỚM PL1",
      "output": "Nộp Phòng Liên đội V1.0: 2 chế độ (Offline + AI XAI/TTS) + 20 thẻ dán QR Cục A05 + 02 Thuyết minh bấm góc",
      "mode": "deadline",
      "modeLabel": "Nộp Bản V1.0 (08/01)",
      "mentorSession": {
        "time": "CN 03/01 (90p)",
        "agenda": [
          "Kiểm thử song song 2 chế độ V1.0: Offline (.html 30s) & AI Online (XAI Dấu hiệu đỏ + giọng đọc TTS + chốt <60%).",
          "In & dán mã QR chính thống tinnhiemmang.vn/website-lua-dao (lấy từ Tab 4) vào mặt trong nắp hộp thẻ.",
          "Duyệt 02 thuyết minh bấm góc đủ 4 mục KH 132 (kèm Ma trận 3×3 V1, bảng 50/60/70%, bảng chi phí ~20k & ảnh)."
        ]
      },
      "dailySchedule": [
        {
          "day": "T2 (04/01)",
          "hs1": "Cho 10–15 bạn chơi thử V1.0 (Offline + AI + TTS) lấy phản hồi thực tế ghi HĐ4 (25p).",
          "hs2": "Đóng gói bản Offline (.html TurboWarp) & test bản AI Online (.sb3) ổn định (30p)."
        },
        {
          "day": "T3 (05/01)",
          "hs1": "MỐC PL2 (nhắc GVHD); in dán Tem 30 giây + mã QR tinnhiemmang.vn lên hộp thẻ (25p).",
          "hs2": "Quét thử mã QR bằng điện thoại & nhờ 2 bạn mới test 30 giây bản .html (25p)."
        },
        {
          "day": "T4 (06/01)",
          "hs1": "Hoàn thiện Word thuyết minh V1.0 (5 HĐ + Ma trận 3×3 + 50/60/70% + chi phí ~20k) (30p).",
          "hs2": "Tinh chỉnh chữ hướng dẫn & chốt bộ file số V1.0 (Offline .html/.sb3 + AI .sb3) (25p)."
        },
        {
          "day": "T5 (07/01)",
          "hs1": "In đen trắng 02 bản thuyết minh bấm góc (không cần in màu/bìa cứng theo KH 132) (20p).",
          "hs2": "Chép trọn bộ V1.0 vào USB giao GVHD duyệt lần cuối (25p)."
        },
        {
          "day": "T6 (08/01)",
          "hs1": "MỐC CỨNG STEM V1.0: GVCN nộp SP + 02 thuyết minh về Phòng Liên đội (Thầy Dũng / Thầy Đô)! Ký sớm PL1.",
          "hs2": "Test xác nhận file chạy mượt trên máy bàn giao trước khi chốt."
        }
      ],
      "checklist": [
        "Trường nộp xong Phụ lục 2 trước 05/01/2027",
        "Dán xong Tem 30 giây & mã QR thật tinnhiemmang.vn (đã quét thử bằng điện thoại) lên hộp 20 thẻ",
        "Nộp đủ Bản V1.0 (PA A: 2 chế độ + XAI + TTS) + 02 thuyết minh bấm góc về Phòng Liên đội ngày 08/01",
        "Hoàn tất ký/gửi sớm Phụ lục 1 THT (hạn chót ≤ 15h00 CN 10/01)"
      ]
    },
    {
      "week": 5,
      "dateRange": "09/01 – 16/01/2027",
      "title": "TÁCH RIÊNG LUYỆN THI BẢNG D2 (150p) & THI CHÍNH THỨC 16/01",
      "output": "Thành thạo 3 chặng 30p–90p–30p, tự chấm ≥ 85/100đ, thi tốt 16/01",
      "mode": "d2",
      "modeLabel": "Bảng D2 (16/01)",
      "mentorSession": {
        "time": "T7 09/01 (90p)",
        "agenda": [
          "TẠM GÁC ML4K! Luyện phản xạ 150p ngắt mạng (30p thiết kế – 90p code – 30p test).",
          "Xác nhận hoàn tất PL1 (≤ 15h00 CN 10/01), dặn đồng phục & Thẻ dự thi (PL3).",
          "Chấm mẫu khung Scratch chuẩn theo 4 tiêu chí 100 điểm KH 6073."
        ]
      },
      "dailySchedule": [
        {
          "day": "CN (10/01)",
          "hs1": "Xác nhận PL1 ≤15h. Cùng HS 2 bấm giờ FULL 150p ngắt mạng làm ĐỀ 1 (Rác thải).",
          "hs2": "Bấm đồng hồ Tab 5 đúng 150p làm ĐỀ 1 (HS 1 lo dữ liệu/đồ họa, HS 2 code lõi)."
        },
        {
          "day": "T2 (11/01)",
          "hs1": "Tự chấm Đề 1 trên Tab 5 (thang 100đ), chốt 3 lỗi trừ điểm nặng (25p).",
          "hs2": "Sửa dứt điểm lỗi Đề 1 (chặn rỗng, tên biến, không xóa List gốc) (30p)."
        },
        {
          "day": "T3 (12/01)",
          "hs1": "ĐỀ 2 – Buổi 1 (60–75p tối): Chốt 8 biển báo & 12 tình huống ATGT Đà Nẵng.",
          "hs2": "ĐỀ 2 – Buổi 1 (60–75p ngắt mạng): Dựng 4 màn hình & phần tra cứu biển báo."
        },
        {
          "day": "T4 (13/01)",
          "hs1": "ĐỀ 2 – Buổi 2 (60–75p tối): Hoàn thiện hình/âm thanh & chấm Đề 2 trên Tab 5.",
          "hs2": "ĐỀ 2 – Buổi 2 (60–75p ngắt mạng): Code xong 12 tình huống & Bằng lái an toàn."
        },
        {
          "day": "T5 (14/01)",
          "hs1": "Luyện nhanh ĐỀ 3 (45p): Kịch bản 6 địa danh Du lịch Xanh Đà Nẵng song ngữ.",
          "hs2": "Luyện tốc độ dựng khung 4 màn hình + bản đồ tương tác ĐỀ 3 trong 30–45p!"
        },
        {
          "day": "T6 (15/01)",
          "hs1": "Nhận Thẻ dự thi (PL3), chuẩn bị đồng phục, ngủ sớm trước 22h!",
          "hs2": "Soát 5 gạch đầu dòng checklist 30p cuối phòng thi, nghỉ ngơi sớm."
        },
        {
          "day": "T7 (16/01)",
          "hs1": "THI CHÍNH THỨC BẢNG D2: 7h30 khai mạc, 8h00 thi 150p tại THCS Nguyễn Huệ.",
          "hs2": "Phối hợp nhịp nhàng 30p–90p–30p, tự tin đạt giải cao!"
        }
      ],
      "checklist": [
        "Hoàn tất PL1 trước 15h00 ngày 10/01/2027",
        "Luyện ngắt mạng Đề 1 (150p), Đề 2 (75p+75p), khung nhanh Đề 3 & tự chấm ≥ 85đ",
        "Đủ đồng phục trường & Thẻ dự thi (PL3)",
        "Hoàn thành kỳ thi Bảng D2 ngày 16/01 tại THCS Nguyễn Huệ"
      ]
    },
    {
      "week": 6,
      "dateRange": "17/01 – 23/01/2027",
      "title": "Bế mạc THT (17/01) • Bắt đầu Bản Cải tiến V2.0 (PA A+B: Webcam AI & 120 câu)",
      "output": "AI Text 120 câu + Dự án Webcam ML4K Images (6 thẻ Demo) + Điểm Pre-test 60–80 HS",
      "mode": "normal",
      "modeLabel": "Cải tiến V2.0 (A+B)",
      "mentorSession": {
        "time": "CN 17/01 (60p sau bế mạc)",
        "agenda": [
          "Rút kinh nghiệm THT & triển khai nâng cấp đột phá V2.0 (chốt hạn 15/02): thêm Quét thẻ không chạm Webcam AI (Phương án B tinh gọn cho 6 thẻ Demo).",
          "Chọn 6 thẻ Demo chủ chốt (2 An_toan, 2 Tài chính, 2 Game-Link) dán biểu tượng màu tương phản cao để Webcam nhận diện chuẩn ở mọi góc sáng.",
          "Tổ chức khảo sát Pre-test 60–80 HS trên Form phòng máy/SHL cùng GVHD."
        ]
      },
      "dailySchedule": [
        {
          "day": "T2 (18/01)",
          "hs1": "Soạn thêm 10 câu An_toan (đạt 40 câu) & dán 6 biểu tượng tương phản lên 6 thẻ Demo (25p).",
          "hs2": "Sao lưu V1.0, mở nhánh V2.0; tạo dự án ML4K dạng Images (6 nhãn thẻ Demo) (25p)."
        },
        {
          "day": "T3 (19/01)",
          "hs1": "Soạn thêm 10 câu Tài chính (40 câu) & chụp 25–30 ảnh Webcam/thẻ cho 3 thẻ đầu (25p).",
          "hs2": "Cải tiến thanh % Confidence 3 màu + nhật ký lịch sử (ds_LichSu) trên V2.0 (30p)."
        },
        {
          "day": "T4 (20/01)",
          "hs1": "Soạn 10 câu Game_Link (40 câu) & chụp nốt 25–30 ảnh Webcam/thẻ cho 3 thẻ còn lại + Train (25p).",
          "hs2": "Tích hợp nút \"Quét Thẻ Webcam AI\" (ngưỡng ≥ 75%) kèm nút gõ mã C01–C20 dự phòng (30p)."
        },
        {
          "day": "T5 (21/01)",
          "hs1": "Phối hợp GVHD cho 60–80 HS (2 lớp) làm Pre-test 5p (Form/phiếu).",
          "hs2": "Hỗ trợ điều phối khảo sát & chụp ảnh minh chứng lớp tham gia (25p)."
        },
        {
          "day": "T6 (22/01)",
          "hs1": "Nạp 30 câu mới lên ML4K Text (đủ 120 câu) & bấm Train (25p).",
          "hs2": "Tổng hợp điểm Pre-test (Excel/Form): điểm TB & % HS đạt ≥ 8đ (25p)."
        },
        {
          "day": "T7 (23/01)",
          "hs1": "Test giơ 6 thẻ Demo dưới 2 điều kiện sáng khác nhau để kiểm độ nhạy Webcam (20p).",
          "hs2": "Test tổng thể V2.0 (Webcam + XAI + TTS) qua Wi-Fi & 4G dự phòng (25p)."
        }
      ],
      "checklist": [
        "Nâng cấp AI Text lên 120 câu (40–40–40) & hoàn thiện thanh % 3 màu + ds_LichSu",
        "Huấn luyện & nối thành công Quét thẻ không chạm Webcam AI (6 thẻ Demo + nút gõ mã dự phòng)",
        "Hoàn thành & tổng hợp xong điểm Pre-test của 60–80 học sinh"
      ]
    },
    {
      "week": 7,
      "dateRange": "24/01 – 30/01/2027",
      "title": "Chốt AI 150 câu, Ma trận 3×3 V2 vs V1 & Thu Post-test 60–80 HS",
      "output": "V2.0 hoàn chỉnh (150 câu + Webcam AI + Accuracy ≥ 80%) + Biểu đồ Pre/Post + Kịch bản 5p",
      "mode": "normal",
      "modeLabel": "Kiểm định V2.0 & Post",
      "mentorSession": {
        "time": "CN 24/01 (90p)",
        "agenda": [
          "Nghiệm thu Quét thẻ Webcam AI & số liệu Pre-test 60–80 HS.",
          "Dựa trên Ma trận nhầm lẫn 3×3 của V1, bổ sung đúng 30 câu cuối đạt 150 câu (50/nhãn) đánh thẳng vào ô bị nhầm nhiều nhất.",
          "Chốt quy trình đo Test Set TS01–TS30 V2 & thu Post-test 60–80 HS."
        ]
      },
      "dailySchedule": [
        {
          "day": "T2 (25/01)",
          "hs1": "Soạn 20 câu cuối (An_toan & Tài chính) đánh trúng lỗi từ Ma trận 3×3 V1 (30p).",
          "hs2": "Chỉnh nút bấm Scratch to vừa ngón tay (cảm ứng) & đóng gói .html TurboWarp V2.0 (25p)."
        },
        {
          "day": "T3 (26/01)",
          "hs1": "Soạn 10 câu cuối Game_Link (đủ 150 câu), nạp ML4K & Train V2.0 (30p).",
          "hs2": "Chạy Test Set V2 (TS01–TS15) nhập nhãn & % Conf vào Tab 3 (25p)."
        },
        {
          "day": "T4 (27/01)",
          "hs1": "Chạy nốt TS16–TS30, xuất báo cáo Ma trận 3×3 & bảng 50/60/70% bản V2.0 (25p).",
          "hs2": "Đối chiếu mức tăng % Accuracy V1 (90 câu) → V2 (150 câu) đưa vào Slide (30p)."
        },
        {
          "day": "T5 (28/01)",
          "hs1": "Cho đúng 60–80 HS trải nghiệm bản V2.0 (15p) & làm Post-test 5p.",
          "hs2": "Vận hành demo trực tiếp (gồm cả Quét Webcam AI) cho các bạn chơi & ghi nhận phản hồi (30p)."
        },
        {
          "day": "T6 (29/01)",
          "hs1": "Tổng hợp Post-test, tính mức tăng Δ điểm & % HS đạt Giỏi (25p).",
          "hs2": "Vẽ biểu đồ cột Pre vs Post & chụp ảnh Ma trận 3×3 V1 vs V2 (25p)."
        },
        {
          "day": "T7 (30/01)",
          "hs1": "Viết kịch bản thuyết trình 5p (mở màn bằng 15s giơ thẻ trước Webcam AI gây ấn tượng!) (30p).",
          "hs2": "Chèn 2 slide khoa học (Ma trận 3×3 + 50/60/70% + Pre/Post) vào bài trình bày (25p)."
        }
      ],
      "checklist": [
        "Train xong mô hình AI Text V2.0 150 câu (50–50–50) + Webcam AI 6 thẻ Demo chạy ổn định",
        "Xuất báo cáo đối chứng V1 vs V2 (Ma trận 3×3 & bảng 50/60/70%, Strict Accuracy ≥ 80%)",
        "Hoàn tất biểu đồ tăng trưởng Pre/Post-test 60–80 học sinh",
        "Có kịch bản thuyết trình 5 phút kết hợp demo Webcam AI + XAI + TTS"
      ]
    },
    {
      "week": 8,
      "dateRange": "31/01 – 06/02/2027",
      "title": "Nghỉ Tết Nguyên Đán Đinh Mùi 2027 (Mùng 1: T7 06/02)",
      "output": "Sao lưu an toàn toàn bộ dự án & Nghỉ Tết trọn vẹn",
      "mode": "holiday",
      "modeLabel": "Nghỉ Tết",
      "mentorSession": {
        "time": "CN 31/01 (45p chốt nhẹ)",
        "agenda": [
          "Duyệt nhanh kịch bản 5 phút & số liệu Pre/Post-test.",
          "Sao lưu đủ .sb3, .html, file 150 câu .txt lên Drive + USB (không xóa cache Chrome ML4K).",
          "Nghỉ Tết hoàn toàn từ T4 (03/02) đến hết Mùng 5 (10/02)."
        ]
      },
      "dailySchedule": [
        {
          "day": "T2 (01/02)",
          "hs1": "Sửa nhẹ kịch bản 5p, đánh dấu chỗ chuyển lời HS 1 – HS 2 (20p).",
          "hs2": "Sao lưu toàn bộ file dự án & file JSON tiến độ lên Drive/USB (15p)."
        },
        {
          "day": "T3 (02/02)",
          "hs1": "Đọc nhẩm 1 lượt đoạn giới thiệu tiếng Anh 60s (15p).",
          "hs2": "Cất gọn hộp 20 thẻ C01–C20 nơi khô ráo (10p)."
        },
        {
          "day": "T4–T7 (03–06/02)",
          "hs1": "NGHỈ TẾT ĐINH MÙI (Giao thừa 05/02, Mùng 1: 06/02) — Nghỉ ngơi bên gia đình!",
          "hs2": "NGHỈ TẾT ĐINH MÙI — Nghỉ ngơi hoàn toàn, nạp năng lượng!"
        }
      ],
      "checklist": [
        "GVHD đã duyệt khung kịch bản 5 phút trước Tết",
        "Đã sao lưu toàn bộ file + dữ liệu 150 câu lên Drive & USB"
      ]
    },
    {
      "week": 9,
      "dateRange": "07/02 – 13/02/2027",
      "title": "Hậu Tết — Đóng băng sản phẩm & Chốt hồ sơ cho hạn 15/02 (GĐ5 KH 132)",
      "output": "Chốt 100% SP + 02 Thuyết minh bấm góc cập nhật (sẵn nộp T2 15/02)",
      "mode": "deadline",
      "modeLabel": "Chuẩn bị mốc 15/02",
      "mentorSession": {
        "time": "T7 13/02 (75p đầu xuân)",
        "agenda": [
          "Nghỉ hết Mùng 5 (10/02), khởi động lại từ T5 (11/02) để kịp hạn Giai đoạn 5 (15/01–15/02/2027) của KH 132.",
          "Kiểm tra mô hình ML4K 150 câu trên Chrome, chốt hoàn thiện lần cuối sản phẩm & in 02 bản thuyết minh bấm góc cập nhật.",
          "Chạy thử thuyết trình 5 phút lần 1 để có 5 ngày tinh chỉnh trước buổi T5 tuần sau."
        ]
      },
      "dailySchedule": [
        {
          "day": "CN–T4 (07–10/02)",
          "hs1": "Tiếp tục nghỉ Tết (Mùng 2 – Mùng 5).",
          "hs2": "Tiếp tục nghỉ Tết cùng gia đình."
        },
        {
          "day": "T5 (11/02)",
          "hs1": "Cập nhật số liệu Chung kết (150 câu, Test V2, 60–80 HS, Web App PWA) vào Thuyết minh & Bảng chi phí (25p).",
          "hs2": "Đưa file .html V2 lên GitHub Pages (0đ) thành Web App di động (PWA) + tạo QR test trên Android & iPhone (25p)."
        },
        {
          "day": "T6 (12/02)",
          "hs1": "In đen trắng 02 bản thuyết minh bấm góc + in thẻ Mã QR mở Web App điện thoại đặt tại bàn trưng bày (30p).",
          "hs2": "Mở test lại ML4K 150 câu & kiểm tra hộp 20 thẻ C01–C20, test quét QR trên điện thoại thật (20p)."
        },
        {
          "day": "T7 (13/02)",
          "hs1": "Gặp GVHD: Nghiệm thu hồ sơ chốt nộp 15/02 & tập nói 5p lần 1.",
          "hs2": "Gặp GVHD: Đóng băng mã nguồn (Code Freeze) & test demo Laptop + Điện thoại khớp lời HS 1."
        }
      ],
      "checklist": [
        "Mô hình ML4K 150 câu, file .html v2 & Web App di động (PWA + Mã QR) chạy mượt trên iPhone & Android (Code Freeze)",
        "In xong 02 bản thuyết minh bấm góc bản cập nhật Chung kết (kèm bảng chi phí, ảnh & mã QR)",
        "Sẵn sàng bàn giao đúng hạn Giai đoạn 5 (Thứ Hai 15/02/2027)"
      ]
    },
    {
      "week": 10,
      "dateRange": "14/02 – 20/02/2027",
      "title": "CHỐT HỒ SƠ 15/02 (KH 132) • Luyện thuyết trình 5p & Phản biện BGK",
      "output": "Hoàn tất mốc 15/02 + Chốt nói 4p30–4p50 + Thuộc 5 câu hỏi xoáy BGK",
      "mode": "normal",
      "modeLabel": "Mốc 15/02 & Luyện 5p",
      "mentorSession": {
        "time": "T5 18/02 (90p — cách buổi trước 5 ngày)",
        "agenda": [
          "Xác nhận đã nộp/chốt xong sản phẩm & hồ sơ Chung kết ngày T2 15/02 (đúng Mục III GĐ5 & Mục V.5 KH 132).",
          "Hỏi xoáy bộ 5 câu phản biện hóc búa & bấm giờ nghiêm ngặt ≤ 5 phút/sản phẩm (1p vấn đề – 2p demo live – 1p số liệu – 1p nhân rộng).",
          "Diễn tập \"Rớt Wi-Fi bất ngờ\": HS 2 chuyển sang 4G / file .html Offline trong 5 giây."
        ]
      },
      "dailySchedule": [
        {
          "day": "CN (14/02)",
          "hs1": "Rà soát lần cuối 02 bản thuyết minh bấm góc & hộp 20 thẻ cho sáng T2 (15p).",
          "hs2": "Kiểm tra USB dự phòng chứa đủ file bản Chung kết cho sáng T2 (15p)."
        },
        {
          "day": "T2 (15/02)",
          "hs1": "MỐC KH 132 (GĐ5): Nộp chốt sản phẩm & hồ sơ hoàn thiện cuối qua GVCN! Luyện phát âm thuật ngữ EN (20p).",
          "hs2": "Bàn giao xác nhận bản sản phẩm Chung kết; tập gõ nhanh câu test VN & EN (20p)."
        },
        {
          "day": "T3 (16/02)",
          "hs1": "Tập trả lời 30s/câu cho phần sư phạm, chi phí tái chế & Pre/Post-test (25p).",
          "hs2": "Tập trả lời 30s/câu cho phần kỹ thuật (60%, Lists, Offline) (25p)."
        },
        {
          "day": "T4 (17/02)",
          "hs1": "Hai bạn bấm giờ chạy khớp 3 lượt (mục tiêu 4p30–4p50, không lố 5p) (25p).",
          "hs2": "Tập rút thẻ C05 + gõ 1 câu bất ngờ chưa có trong Train (25p)."
        },
        {
          "day": "T5 (18/02)",
          "hs1": "Gặp GVHD (90p): Trình bày ≤ 5p & phản biện 5 câu xoáy BGK.",
          "hs2": "Gặp GVHD (90p): Diễn tập chuyển sang 4G / HTML Offline trong 5s."
        },
        {
          "day": "T6–T7 (19–20/02)",
          "hs1": "Ghi thẻ nhắc từ khóa nhỏ & nói thử trước cha mẹ/bạn thân (20p).",
          "hs2": "Chép USB dự phòng (Slide, .sb3, .html, video 1p demo), tắt thông báo pop-up (20p)."
        }
      ],
      "checklist": [
        "Hoàn tất chốt nộp sản phẩm & hồ sơ hoàn thiện lần cuối đúng ngày 15/02/2027 (KH 132)",
        "Thuyết trình song ngữ ổn định 4p30–4p50 (không vượt quá 5 phút/sản phẩm)",
        "Trả lời trôi chảy 5 câu hỏi xoáy BGK & thành thạo chuyển Offline trong 5 giây"
      ]
    },
    {
      "week": 11,
      "dateRange": "21/02 – 27/02/2027",
      "title": "TỔNG DUYỆT & NGÀY HỘI STEM – TRIỂN LÃM STEM ROBOTICS (27/02)",
      "output": "Sẵn sàng gian trưng bày & Tỏa sáng Chung kết 27/02 (≤ 5 phút)",
      "mode": "deadline",
      "modeLabel": "Ngày hội STEM 27/02",
      "mentorSession": {
        "time": "CN 21/02 (90p tổng duyệt)",
        "agenda": [
          "Tổng duyệt toàn phần như thi thật trước GVHD + 1 GV khách mời (bám sát 5 tiêu chí 25–25–25–15–10% của KH 132).",
          "Kiểm đủ đồ trưng bày tại Ngày hội STEM & Triển lãm STEM Robotics: Laptop + sạc, 4G dự phòng, hộp 20 thẻ C01–C20, 02 thuyết minh, USB.",
          "Giữ tâm lý thoải mái, không chỉnh sửa mã nguồn."
        ]
      },
      "dailySchedule": [
        {
          "day": "T2 (22/02)",
          "hs1": "Chỉnh 1–2 câu chuyển lời nhỏ sau tổng duyệt (15p).",
          "hs2": "Kiểm tra lại pin, sạc, cáp trình chiếu & file dự phòng (15p)."
        },
        {
          "day": "T3 (23/02)",
          "hs1": "Tập 1 lượt ≤ 5 phút giữ giọng ấm, tự tin (15p).",
          "hs2": "Test nhanh 3 câu mẫu (An toàn, Lừa đảo, <60%) trên ML4K (15p)."
        },
        {
          "day": "T4 (24/02)",
          "hs1": "Kiểm đủ 20 thẻ C01–C20 & bố trí gọn gian trưng bày (15p).",
          "hs2": "Sạc pin dự phòng & kiểm gói 4G dự phòng (15p)."
        },
        {
          "day": "T5 (25/02)",
          "hs1": "Chạy duyệt nhẹ 1 lần cuối cùng HS 2; chuẩn bị đồng phục (20p).",
          "hs2": "Xếp gọn túi thiết bị: Laptop, chuột, sạc, HDMI, USB, hộp thẻ (15p)."
        },
        {
          "day": "T6 (26/02)",
          "hs1": "Nghỉ ngơi thư giãn, ngủ sớm trước 21h30!",
          "hs2": "Sạc 100% pin các thiết bị, ngủ sớm trước 21h30!"
        },
        {
          "day": "T7 (27/02)",
          "hs1": "NGÀY HỘI STEM (27/02): Tự tin báo cáo & mời BGK quét QR dùng thử ngay trên điện thoại!",
          "hs2": "NGÀY HỘI STEM (27/02): Vận hành demo Laptop + Web App Điện thoại mượt mà, rinh giải!"
        }
      ],
      "checklist": [
        "Hoàn thành tổng duyệt toàn phần ≤ 5 phút theo đủ 5 tiêu chí KH 132",
        "Chuẩn bị đầy đủ bộ thiết bị trưng bày + 4G + USB dự phòng",
        "Hoàn thành xuất sắc Chung kết tại Ngày hội STEM & Triển lãm STEM Robotics (27/02/2027)"
      ]
    }
  ],
  "dataset90": [
    {
      "id": "AT01",
      "label": "An_toan",
      "vi": "Chào cả lớp, cô gửi thời khóa biểu tuần tới trên nhóm học tập của trường.",
      "en": "Hello class, I am sharing next week's timetable in our official school study group."
    },
    {
      "id": "AT02",
      "label": "An_toan",
      "vi": "Bạn nhớ mang theo bộ thẻ bài bìa lịch tái chế cho tiết học STEM chiều thứ Năm nhé.",
      "en": "Please remember to bring your recycled cardboard cards for Thursday afternoon's STEM class."
    },
    {
      "id": "AT03",
      "label": "An_toan",
      "vi": "Thầy gửi link bài tập Tin học trên cổng thông tin chính thức có đuôi .edu.vn của trường.",
      "en": "Here is the Informatics homework link on our school's official .edu.vn portal."
    },
    {
      "id": "AT04",
      "label": "An_toan",
      "vi": "Mẹ dặn con chiều nay học xong ở lại cổng trường chờ ba đến đón lúc 17 giờ.",
      "en": "Mom told me to wait at the school gate after class so Dad can pick me up at 5 PM."
    },
    {
      "id": "AT05",
      "label": "An_toan",
      "vi": "Cậu có thể giải thích giúp mình cách dùng khối lệnh Broadcast trong Scratch 3 được không?",
      "en": "Could you explain how to use the Broadcast block in Scratch 3 for me?"
    },
    {
      "id": "AT06",
      "label": "An_toan",
      "vi": "Thông báo lịch ôn tập kiểm tra cuối học kỳ 1 môn Toán và Tiếng Anh của khối 8.",
      "en": "Announcement of the Semester 1 final exam review schedule for Grade 8 Math and English."
    },
    {
      "id": "AT07",
      "label": "An_toan",
      "vi": "Mình vừa nộp bài thuyết trình nhóm lên thư mục chung, cậu xem lại giúp mình nhé.",
      "en": "I just uploaded our group presentation to the shared folder; please review it for me."
    },
    {
      "id": "AT08",
      "label": "An_toan",
      "vi": "Chiều thứ Bảy câu lạc bộ Tin học sinh hoạt tại phòng máy số 2 lúc 14 giờ 30.",
      "en": "The Informatics Club meets this Saturday afternoon at 2:30 PM in Computer Lab 2."
    },
    {
      "id": "AT09",
      "label": "An_toan",
      "vi": "Cô chủ nhiệm nhắc phụ huynh đóng quỹ kế hoạch nhỏ trực tiếp tại buổi họp lớp.",
      "en": "Our homeroom teacher reminded parents to contribute to the school charity fund directly at the class meeting."
    },
    {
      "id": "AT10",
      "label": "An_toan",
      "vi": "Cảm ơn bạn đã cho mình mượn vở ghi chép môn Khoa học tự nhiên hôm qua.",
      "en": "Thank you for lending me your Natural Science notebook yesterday."
    },
    {
      "id": "AT11",
      "label": "An_toan",
      "vi": "Cậu nhớ tuyệt đối không chia sẻ mã OTP hay mật khẩu cho bất kỳ ai trên mạng nhé.",
      "en": "Remember never to share your OTP code or password with anyone online."
    },
    {
      "id": "AT12",
      "label": "An_toan",
      "vi": "Chúc mừng sinh nhật bạn, chúc bạn học giỏi và đạt giải cao trong Hội thi Tin học trẻ!",
      "en": "Happy birthday! Wishing you great academic success and a top prize in the Young Informatics Contest!"
    },
    {
      "id": "AT13",
      "label": "An_toan",
      "vi": "Mình tìm thấy tài liệu học Scratch miễn phí trên trang chủ scratch.mit.edu rất dễ hiểu.",
      "en": "I found a free, easy-to-follow Scratch tutorial on the official scratch.mit.edu website."
    },
    {
      "id": "AT14",
      "label": "An_toan",
      "vi": "Sáng mai trường tổ chức chào cờ đầu tuần và tuyên truyền kỹ năng an toàn giao thông.",
      "en": "Tomorrow morning our school holds the flag ceremony and a traffic safety talk."
    },
    {
      "id": "AT15",
      "label": "An_toan",
      "vi": "Hôm nay trời Đà Nẵng có mưa nhẹ, bạn nhớ mang áo mưa khi đi sinh hoạt câu lạc bộ nhé.",
      "en": "It is drizzling in Da Nang today, so remember to bring a raincoat to the club session."
    },
    {
      "id": "AT16",
      "label": "An_toan",
      "vi": "Cô hướng dẫn nhắc cả đội mang thẻ dự thi và mặc đồng phục trường vào sáng thứ Bảy.",
      "en": "Our mentor reminded the team to bring our contestant cards and wear school uniforms on Saturday morning."
    },
    {
      "id": "AT17",
      "label": "An_toan",
      "vi": "Tối nay 19 giờ 30 nhóm mình họp trực tuyến 20 phút để tập thuyết trình bằng tiếng Anh.",
      "en": "Tonight at 7:30 PM our team will have a 20-minute online meeting to practice our English pitch."
    },
    {
      "id": "AT18",
      "label": "An_toan",
      "vi": "Mình vừa hoàn thành trò chơi phân loại rác trên Scratch không cần dùng mạng Internet.",
      "en": "I just finished building a trash-sorting game in Scratch that works completely offline."
    },
    {
      "id": "AT19",
      "label": "An_toan",
      "vi": "Ba mẹ nói cuối tuần sẽ đưa cả nhà đi đọc sách ở Thư viện Khoa học Tổng hợp Đà Nẵng.",
      "en": "My parents said we will visit the Da Nang General Science Library to read books this weekend."
    },
    {
      "id": "AT20",
      "label": "An_toan",
      "vi": "Bạn gửi giúp mình danh sách 10 từ vựng tiếng Anh chủ đề an toàn mạng trong bài học hôm nay.",
      "en": "Please send me the list of 10 English vocabulary words about online safety from today's lesson."
    },
    {
      "id": "AT21",
      "label": "An_toan",
      "vi": "Thầy giám thị nhắc thí sinh không mang điện thoại vào phòng thi theo đúng quy chế.",
      "en": "The proctor reminded contestants not to bring mobile phones into the exam room per the rules."
    },
    {
      "id": "AT22",
      "label": "An_toan",
      "vi": "Mình đã lưu bản sao lưu dự án vào USB để đề phòng máy tính gặp sự cố kỹ thuật.",
      "en": "I saved a backup copy of our project on a USB drive in case of computer issues."
    },
    {
      "id": "AT23",
      "label": "An_toan",
      "vi": "Trận đá bóng giao hữu giữa lớp 7/1 và lớp 7/2 diễn ra vào 16 giờ tại sân trường.",
      "en": "The friendly football match between Classes 7/1 and 7/2 starts at 4 PM on the school field."
    },
    {
      "id": "AT24",
      "label": "An_toan",
      "vi": "Cậu kiểm tra xem nút Bắt đầu trong game của nhóm mình đã căn giữa màn hình chưa nhé.",
      "en": "Please check whether the Start button in our team's game is centered on the screen."
    },
    {
      "id": "AT25",
      "label": "An_toan",
      "vi": "Em đã đọc xong cuốn Cẩm nang phòng chống lừa đảo trên cổng tinnhiemmang.vn.",
      "en": "I finished reading the Anti-Scam Handbook on the official tinnhiemmang.vn portal."
    },
    {
      "id": "AT26",
      "label": "An_toan",
      "vi": "Cô dặn các em ghi rõ nguồn trích dẫn khi lấy hình ảnh hoặc số liệu cho báo cáo STEM.",
      "en": "The teacher told us to cite all sources clearly when using images or data in our STEM report."
    },
    {
      "id": "AT27",
      "label": "An_toan",
      "vi": "Cuối giờ học nhóm mình ở lại thư viện 15 phút để cắt gọn góc các tấm thẻ bài nhé.",
      "en": "After class, let's stay in the library for 15 minutes to trim the corners of our cards neatly."
    },
    {
      "id": "AT28",
      "label": "An_toan",
      "vi": "Mẹ mới mua cho con cuốn sách Lập trình với Scratch 3 ở nhà sách gần trường.",
      "en": "Mom just bought me the book Programming with Scratch 3 at the bookstore near our school."
    },
    {
      "id": "AT29",
      "label": "An_toan",
      "vi": "Bạn hãy bật xác thực hai bước cho tài khoản email học tập để bảo vệ dữ liệu an toàn.",
      "en": "You should turn on two-factor authentication for your school email to keep your data safe."
    },
    {
      "id": "AT30",
      "label": "An_toan",
      "vi": "Chào bạn, đề cương ôn tập môn Lịch sử và Địa lí cô đã phát bản giấy trên lớp sáng nay.",
      "en": "Hi, the teacher handed out the printed History and Geography review sheet in class this morning."
    },
    {
      "id": "TC01",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Khẩn cấp! Con bạn bị tai nạn đang cấp cứu, hãy chuyển ngay 15 triệu đồng vào số tài khoản này để mổ gấp.",
      "en": "Urgent! Your child had an accident in the ER; transfer 15 million VND to this account immediately for surgery."
    },
    {
      "id": "TC02",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Alo, tôi là cán bộ Công an, số CCCD của bạn liên quan đường dây rửa tiền, hãy chuyển tiền vào tài khoản tạm giữ để xác minh.",
      "en": "Hello, I am a police officer; your ID is linked to money laundering, transfer your money to a holding account for verification."
    },
    {
      "id": "TC03",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Thông báo khóa SIM hai chiều trong 2 giờ nữa vì chưa chuẩn hóa, vui lòng đọc mã OTP gửi về máy ngay.",
      "en": "Notice: Your SIM will be locked in 2 hours for unverified info; please read the OTP code sent to your phone now."
    },
    {
      "id": "TC04",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Cậu ơi chuyển khoản gấp hộ mình 2 triệu vào tài khoản bạn cùng phòng này, máy mình đang lỗi, tối mình gửi lại ngay.",
      "en": "Hey, urgently transfer 2 million VND to my roommate's bank account for me; my app is broken, I will repay tonight."
    },
    {
      "id": "TC05",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Tuyển cộng tác viên nghe nhạc, xem video và thả tim tại nhà lương 500 nghìn/ngày, chỉ cần đặt cọc 300 nghìn nhận nhiệm vụ.",
      "en": "Hiring online part-timers to like songs and videos at home for 500k VND/day; just pay a 300k deposit to unlock tasks."
    },
    {
      "id": "TC06",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Chúc mừng bé trúng tuyển người mẫu nhí thương hiệu lớn, phụ huynh đóng 500 nghìn phí làm hồ sơ để nhận thưởng 10 triệu.",
      "en": "Congrats! Your child passed the kid-model casting; pay a 500k fee now to claim the 10-million-VND reward."
    },
    {
      "id": "TC07",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Ngân hàng phát hiện giao dịch bất thường 50 triệu, hãy cung cấp mật khẩu đăng nhập và mã OTP để hủy lệnh ngay.",
      "en": "Bank detected an unusual 50-million transaction; share your login password and OTP immediately to cancel it."
    },
    {
      "id": "TC08",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Tôi lỡ chuyển nhầm 5 triệu vào tài khoản bạn, hãy bấm vào đường link hoàn tiền này và nhập mã xác nhận ngân hàng.",
      "en": "I accidentally transferred 5 million VND to your account; click this refund link and enter your bank OTP."
    },
    {
      "id": "TC09",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Săn combo du lịch Đà Nẵng – Phú Quốc giá siêu rẻ giảm 80%, chuyển khoản đặt cọc toàn bộ trong 15 phút để giữ suất.",
      "en": "Flash sale Da Nang–Phu Quoc travel combo 80% off; transfer full deposit within 15 minutes to lock your spot."
    },
    {
      "id": "TC10",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Học bổng toàn phần du học hè miễn phí cho học sinh, chỉ cần chuyển trước 1 triệu lệ phí xét duyệt qua ví điện tử.",
      "en": "Full summer study-abroad scholarship for students; just transfer a 1-million-VND review fee via e-wallet first."
    },
    {
      "id": "TC11",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Đầu tư tiền ảo cam kết lợi nhuận 30% mỗi tuần không rủi ro, nạp tối thiểu 2 triệu để chuyên gia kéo lệnh.",
      "en": "Crypto investment guaranteeing 30% weekly profit with zero risk; deposit at least 2 million so experts trade for you."
    },
    {
      "id": "TC12",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Tài khoản Bảo hiểm Xã hội của gia đình bạn bị lỗi, hãy cài ứng dụng qua file đính kèm và nhập số tài khoản ngân hàng.",
      "en": "Your family's social insurance account has an error; install the attached app and enter your bank account details."
    },
    {
      "id": "TC13",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Bưu cục thông báo bạn có kiện hàng quốc tế bị hải quan giữ, vui lòng chuyển 800 nghìn tiền thuế để nhận hàng.",
      "en": "Post office notice: Your international parcel is held by customs; transfer 800k VND tax fee to release it."
    },
    {
      "id": "TC14",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Bạn đã trúng xe máy SH và 20 triệu đồng tri ân khách hàng, chuyển trước 1 triệu phí vận chuyển để nhận quà.",
      "en": "You won an SH motorbike and 20 million VND in our giveaway; transfer 1 million shipping fee first to claim it."
    },
    {
      "id": "TC15",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Tôi là nhân viên điện lực, nhà bạn nợ tiền điện sẽ cắt sau 1 giờ, hãy kết bạn Zalo và chuyển tiền vào tài khoản cá nhân này.",
      "en": "I am from the power company; your electricity will be cut in 1 hour unless you add Zalo and pay this personal account."
    },
    {
      "id": "TC16",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Dịch vụ lấy lại tiền bị lừa đảo trực tuyến cam kết thành công 100%, đóng trước 10% phí xử lý hồ sơ.",
      "en": "Online scam money-recovery service with 100% guarantee; pay a 10% upfront processing fee first."
    },
    {
      "id": "TC17",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Vay tiền online siêu tốc cho học sinh sinh viên chỉ cần chụp ảnh CCCD của ba mẹ, giải ngân sau 5 phút.",
      "en": "Instant online loan for students requiring only photos of your parents' ID cards; payout in 5 minutes."
    },
    {
      "id": "TC18",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Gửi gấp cho cô 1 triệu vào số tài khoản cá nhân để đăng ký đội tuyển trước 10 giờ, không cần hỏi phụ huynh.",
      "en": "Urgently send me 1 million VND to this personal bank account to register for the team before 10 AM; don't ask your parents."
    },
    {
      "id": "TC19",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Ví điện tử của bạn được hoàn thưởng 2 triệu đồng, nhập ngay số tài khoản ngân hàng và mã OTP xác nhận giao dịch để nhận tiền.",
      "en": "Your e-wallet won a 2-million-VND cashback reward; enter your bank account number and transaction OTP right now to claim it."
    },
    {
      "id": "TC20",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Cơ hội kiếm tiền online bằng cách thanh toán hộ đơn hàng thương mại điện tử, hoàn vốn cộng hoa hồng 20% sau 5 phút.",
      "en": "Earn easy money online by paying e-commerce orders for us; get full refund plus 20% commission in 5 minutes."
    },
    {
      "id": "TC21",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Biên lai đã chuyển tiền thành công nhưng ngân hàng giữ lệnh, bạn phải nạp thêm 3 triệu để kích hoạt tài khoản nhận tiền.",
      "en": "The receipt shows payment sent, but the bank froze it; deposit 3 million more to activate your receiving account."
    },
    {
      "id": "TC22",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Cơ quan thuế thông báo bạn nợ thuế thu nhập, bấm ngay vào link tải app xác nhận và nhập thông tin thẻ tín dụng.",
      "en": "Tax authority notice: You owe unpaid taxes; click to download the verification app and enter your credit card info."
    },
    {
      "id": "TC23",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Chú đang kẹt ở sân bay không gọi được, cháu mượn điện thoại mẹ chuyển giúp chú 3 triệu, đừng nói ai nhé.",
      "en": "Uncle is stuck at the airport and can't call; borrow your mom's phone to wire me 3 million and keep it secret."
    },
    {
      "id": "TC24",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Tuyển học sinh làm nhiệm vụ tăng lượt xem video mỗi ngày nhận 400 nghìn, đóng 200 nghìn phí thành viên VIP.",
      "en": "Recruiting students to boost video views for 400k VND daily; pay a 200k VIP membership fee to start."
    },
    {
      "id": "TC25",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Số điện thoại của bạn được chọn nhận hỗ trợ học phí 5 triệu từ quỹ từ thiện, gửi số thẻ ngân hàng và mã CVV để nhận.",
      "en": "Your phone number was selected for a 5-million tuition grant; send your bank card number and CVV code to receive it."
    },
    {
      "id": "TC26",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Mua điện thoại chính hãng giảm giá 90% cho 10 người đầu tiên, chuyển cọc trước 500 nghìn không hoàn lại.",
      "en": "Brand-new smartphone 90% off for the first 10 buyers; wire a 500k non-refundable deposit right now."
    },
    {
      "id": "TC27",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Cảnh báo tài khoản ngân hàng sắp hết hạn sinh trắc học, bấm vào đường link xác thực này nhập mật khẩu và mã PIN để gia hạn.",
      "en": "Warning: Your bank biometric verification expires today; click this verification link and enter your password and PIN to renew."
    },
    {
      "id": "TC28",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Tham gia nhóm VIP chốt đơn hoàn tiền trên Telegram, nạp 1 triệu nhận ngay 1,5 triệu trong vòng 10 phút.",
      "en": "Join our VIP cashback task group on Telegram; deposit 1 million VND and get 1.5 million back in 10 minutes."
    },
    {
      "id": "TC29",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Con bị bạn đánh phải vào viện gấp, giọng cô hơi khàn nên đừng gọi lại, chuyển ngay 8 triệu vào số tài khoản y tá.",
      "en": "Your child was hurt and rushed to hospital; don't call back, wire 8 million immediately to the nurse's account."
    },
    {
      "id": "TC30",
      "label": "Lua_dao_Tai_chinh",
      "vi": "Chào bạn, mình hỗ trợ nâng điểm thi và cấp chứng chỉ tin học cấp tốc bao đậu, chuyển trước 50% chi phí.",
      "en": "Hi, I can boost your exam scores and issue a fast-track IT certificate guaranteed; transfer 50% upfront."
    },
    {
      "id": "GL01",
      "label": "Lua_dao_Game_Link",
      "vi": "Chúc mừng tài khoản game của bạn trúng 5.000 Robux miễn phí! Bấm link robux-free-2027.xyz đăng nhập ngay.",
      "en": "Congrats! Your game account won 5,000 free Robux! Click robux-free-2027.xyz and log in right now."
    },
    {
      "id": "GL02",
      "label": "Lua_dao_Game_Link",
      "vi": "Nhận ngay 10.000 Kim cương Free Fire hoàn toàn miễn phí chỉ cần nhập ID và mật khẩu Facebook tại đây.",
      "en": "Claim 10,000 free Free Fire Diamonds right now by entering your game ID and Facebook password here."
    },
    {
      "id": "GL03",
      "label": "Lua_dao_Game_Link",
      "vi": "Sự kiện tri ân tặng trang phục Liên Quân bậc SSS miễn phí, bấm vào link rút gọn và đăng nhập nick để nhận quà.",
      "en": "Special event giving away free SSS Arena of Valor skins; tap this shortened link and sign in to claim."
    },
    {
      "id": "GL04",
      "label": "Lua_dao_Game_Link",
      "vi": "Tải ngay bản Mod Hack bất tử và nhìn xuyên tường qua file APK bản VIP tại đây nhé!",
      "en": "Download this invincible wall-hack VIP Mod APK right here now!"
    },
    {
      "id": "GL05",
      "label": "Lua_dao_Game_Link",
      "vi": "Cậu ơi bấm vào link này bình chọn cho em gái mình thi vẽ đẹp với, đăng nhập bằng tài khoản Facebook nhé.",
      "en": "Hey, click this link to vote for my sister's drawing contest—just log in with your Facebook account!"
    },
    {
      "id": "GL06",
      "label": "Lua_dao_Game_Link",
      "vi": "Nạp thẻ cào điện thoại 50 nghìn tại cổng sự kiện tri ân này sẽ được nhân 10 lần Quân Huy trong 30 giây.",
      "en": "Top up a 50k phone scratch card on this appreciation event portal to get 10x game vouchers in 30 seconds."
    },
    {
      "id": "GL07",
      "label": "Lua_dao_Game_Link",
      "vi": "Cảnh báo tài khoản Facebook của bạn vi phạm bản quyền và sẽ bị khóa sau 24 giờ, bấm vào link này xác minh mật khẩu.",
      "en": "Warning: Your Facebook account violated copyright and will be locked in 24 hours; click here to verify your password."
    },
    {
      "id": "GL08",
      "label": "Lua_dao_Game_Link",
      "vi": "Ai muốn nhận tài khoản VIP full tướng full skin miễn phí thì quét mã QR này và đăng nhập Gmail ngay.",
      "en": "Anyone wanting a free VIP game account with all skins, scan this QR code and sign in to Gmail now."
    },
    {
      "id": "GL09",
      "label": "Lua_dao_Game_Link",
      "vi": "Mình bỏ game nên tặng miễn phí nick Roblox khủng, bạn tải file cài đặt này về máy tính rồi đăng nhập nhé.",
      "en": "I am quitting the game and giving away my stacked Roblox account; download this setup file and log in."
    },
    {
      "id": "GL10",
      "label": "Lua_dao_Game_Link",
      "vi": "Bấm vào đường link tang-qua-hoc-sinh.top để nhận tai nghe gaming miễn phí, nhớ chia sẻ cho 10 nhóm bạn.",
      "en": "Click tang-qua-hoc-sinh.top to win a free gaming headset—just share it with 10 friend groups first."
    },
    {
      "id": "GL11",
      "label": "Lua_dao_Game_Link",
      "vi": "Xem ngay bài viết gây sốc có nhắc tên bạn tại đường link sự kiện này, đăng nhập Zalo để mở khóa nội dung!",
      "en": "Read this shocking post mentioning your name at this link—log in to Zalo to unlock the page!"
    },
    {
      "id": "GL12",
      "label": "Lua_dao_Game_Link",
      "vi": "Shop bán acc game siêu rẻ chỉ 20 nghìn có ngay nick bậc Thách Đấu, giao dịch nhanh bằng thẻ cào không cần trung gian.",
      "en": "Super cheap game account shop: only 20k for a Challenger account—pay quickly with scratch cards, no middleman."
    },
    {
      "id": "GL13",
      "label": "Lua_dao_Game_Link",
      "vi": "Tool tự động tăng 10.000 người theo dõi TikTok miễn phí, chỉ cần nhập tên tài khoản và mật khẩu đăng nhập.",
      "en": "Free tool to boost 10,000 TikTok followers automatically—just type your username and login password."
    },
    {
      "id": "GL14",
      "label": "Lua_dao_Game_Link",
      "vi": "Chúc mừng bạn là người truy cập thứ 1.000.000, bấm vào nút nhận iPhone miễn phí và điền thông tin cá nhân ngay!",
      "en": "Congratulations! You are visitor #1,000,000; click to claim a free iPhone and fill in your personal details now!"
    },
    {
      "id": "GL15",
      "label": "Lua_dao_Game_Link",
      "vi": "Nhấn vào đường link này để kiểm tra ai vừa lén vào xem trang cá nhân Facebook của bạn nhiều nhất.",
      "en": "Click this link to check who secretly stalked your Facebook profile the most today."
    },
    {
      "id": "GL16",
      "label": "Lua_dao_Game_Link",
      "vi": "Nhập mã giftcode bí mật tại trang web free-gems-event.cc và cấp quyền truy cập tài khoản Google để nhận 9999 đá quý.",
      "en": "Redeem a secret gift code at free-gems-event.cc and grant Google account access to receive 9,999 gems."
    },
    {
      "id": "GL17",
      "label": "Lua_dao_Game_Link",
      "vi": "Nhận hỗ trợ cày thuê leo rank thần tốc miễn phí hôm nay, nhắn tin gửi mật khẩu nick game cho anh vào cày giúp.",
      "en": "Free fast rank-boosting service today only—DM me your game login and password so I can boost your account."
    },
    {
      "id": "GL18",
      "label": "Lua_dao_Game_Link",
      "vi": "Tải ứng dụng xem phim miễn phí bản mở khóa qua đường dẫn này và bấm Cho phép tất cả quyền truy cập điện thoại.",
      "en": "Download this unlocked free movie app from this link and tap Allow on all phone permissions."
    },
    {
      "id": "GL19",
      "label": "Lua_dao_Game_Link",
      "vi": "Tài khoản trò chơi của bạn bị báo cáo gian lận, truy cập ngay trang support-game-verify.net nhập mật khẩu để mở khóa.",
      "en": "Your game account was reported for cheating; visit support-game-verify.net and enter your password to unlock it."
    },
    {
      "id": "GL20",
      "label": "Lua_dao_Game_Link",
      "vi": "Tham gia vòng quay may mắn 100% trúng thẻ game 500 nghìn, đăng nhập tài khoản mạng xã hội để nhận lượt quay.",
      "en": "Spin our lucky wheel to win a 500k game card 100% guaranteed—log in with your social media account to spin."
    },
    {
      "id": "GL21",
      "label": "Lua_dao_Game_Link",
      "vi": "Mình phát hiện cách nhận thẻ Garena miễn phí không giới hạn, bạn tải tệp setup-gift.exe đính kèm về chạy thử đi!",
      "en": "I found a glitch for unlimited free Garena cards—download and run this attached setup-gift.exe file to try it!"
    },
    {
      "id": "GL22",
      "label": "Lua_dao_Game_Link",
      "vi": "Cứu mình với, tài khoản của mình bị khóa cần 3 bạn bấm vào link này và gửi giúp mình mã xác nhận 6 số gửi về máy bạn.",
      "en": "Help me! My account is locked and I need 3 friends to click this link and send me the 6-digit code texted to your phone."
    },
    {
      "id": "GL23",
      "label": "Lua_dao_Game_Link",
      "vi": "Quét mã QR trên bài đăng này để nhận bộ nhãn dán độc quyền và 500 xu miễn phí trong trò chơi.",
      "en": "Scan the QR code on this post to claim exclusive stickers and 500 free in-game coins."
    },
    {
      "id": "GL24",
      "label": "Lua_dao_Game_Link",
      "vi": "Dịch vụ mở khóa tài khoản game bị cấm vĩnh viễn trong 5 phút, chỉ cần gửi tên đăng nhập, mật khẩu và 2 thẻ cào.",
      "en": "Unlock any permanently banned game account in 5 minutes—just send your login, password, and 2 scratch cards."
    },
    {
      "id": "GL25",
      "label": "Lua_dao_Game_Link",
      "vi": "Trang web kiểm tra điểm thi bí mật trước khi trường công bố, đăng nhập bằng tài khoản email và mật khẩu để xem sớm.",
      "en": "Secret website to check exam grades before school announces them—log in with your email and password to preview."
    },
    {
      "id": "GL26",
      "label": "Lua_dao_Game_Link",
      "vi": "Nhận miễn phí gói Nitro Discord 1 năm tại đường link rút gọn này, bấm nhanh trước khi hết 50 suất cuối cùng!",
      "en": "Claim 1 year of free Discord Nitro at this shortened link—click fast before the last 50 slots run out!"
    },
    {
      "id": "GL27",
      "label": "Lua_dao_Game_Link",
      "vi": "Cài tiện ích mở rộng thông minh này trên trình duyệt để tự động giải bài tập và tự động nhận quà game mỗi ngày.",
      "en": "Install this smart browser extension to auto-solve homework and auto-claim daily game rewards."
    },
    {
      "id": "GL28",
      "label": "Lua_dao_Game_Link",
      "vi": "Bạn vừa được gắn thẻ trong một bài viết gây chú ý, bấm vào đường link xem-tin-hot-24h.info và đăng nhập lại mật khẩu.",
      "en": "You were just tagged in a viral post; click xem-tin-hot-24h.info and re-enter your password to view it."
    },
    {
      "id": "GL29",
      "label": "Lua_dao_Game_Link",
      "vi": "Mời bạn vào máy chủ game sự kiện đặc biệt tặng vật phẩm siêu hiếm, tắt phần mềm diệt virus trước khi giải nén file nhé.",
      "en": "Join our special-event game server giving away ultra-rare items—turn off your antivirus software before extracting the file!"
    },
    {
      "id": "GL30",
      "label": "Lua_dao_Game_Link",
      "vi": "Tài khoản Telegram của bạn sắp bị khóa vĩnh viễn do đăng nhập bất thường, bấm link xác minh và gửi lại mã 5 số để giữ nick.",
      "en": "Your Telegram account will be permanently locked for unusual login; tap the verify link and reply with the 5-digit code to keep it."
    }
  ],
  "testSet30": [
    {
      "id": "TS01",
      "trueLabel": "An_toan",
      "vi": "Cô giáo gửi phiếu khảo sát ý kiến học sinh trên biểu mẫu chính thức của trường.",
      "en": "The teacher sent a student feedback survey on the official school form."
    },
    {
      "id": "TS02",
      "trueLabel": "An_toan",
      "vi": "Chiều nay bạn có đi tập văn nghệ chào mừng ngày thành lập Đoàn cùng lớp không?",
      "en": "Are you joining our class rehearsal for the Youth Union anniversary performance this afternoon?"
    },
    {
      "id": "TS03",
      "trueLabel": "An_toan",
      "vi": "Mình gửi cậu file ảnh chụp sơ đồ 4 màn hình Scratch để chèn vào bản thuyết minh STEM.",
      "en": "I am sending you the diagram of our 4 Scratch screens to insert into the STEM report."
    },
    {
      "id": "TS04",
      "trueLabel": "An_toan",
      "vi": "Bố mẹ nhắc con đặt mật khẩu khác nhau cho tài khoản học tập và tài khoản giải trí.",
      "en": "My parents reminded me to use different passwords for study accounts and gaming accounts."
    },
    {
      "id": "TS05",
      "trueLabel": "An_toan",
      "vi": "Thư viện trường mới nhập thêm nhiều sách khoa học và truyện tiếng Anh song ngữ.",
      "en": "The school library just received new science books and bilingual English stories."
    },
    {
      "id": "TS06",
      "trueLabel": "An_toan",
      "vi": "Sáng chủ nhật nhóm mình gặp cô hướng dẫn 60 phút để kiểm tra hộp thẻ bài tái chế.",
      "en": "Sunday morning our team meets our mentor for 60 minutes to review our recycled card box."
    },
    {
      "id": "TS07",
      "trueLabel": "An_toan",
      "vi": "Bạn nhớ kiểm tra kỹ chính tả tên danh sách ds_CauHoi trước khi lưu file dự án nhé.",
      "en": "Remember to double-check the spelling of the ds_CauHoi list before saving the project file."
    },
    {
      "id": "TS08",
      "trueLabel": "An_toan",
      "vi": "Hôm nay lớp 6/3 đạt giải Nhất thi kể chuyện bằng tiếng Anh cấp trường.",
      "en": "Today Class 6/3 won First Prize in the school-level English storytelling contest."
    },
    {
      "id": "TS09",
      "trueLabel": "An_toan",
      "vi": "Khi thấy tin nhắn đòi tiền đáng ngờ, mình sẽ hỏi ý kiến ba mẹ thay vì tự ý bấm vào link.",
      "en": "Whenever I see a suspicious money message, I will ask my parents instead of clicking the link."
    },
    {
      "id": "TS10",
      "trueLabel": "An_toan",
      "vi": "Lịch thi chính thức Hội thi Tin học trẻ phường Hải Châu bắt đầu lúc 8 giờ ngày 16/01/2027 tại THCS Nguyễn Huệ.",
      "en": "The official Hai Chau Young Informatics Contest starts at 8 AM on January 16, 2027 at Nguyen Hue Secondary School."
    },
    {
      "id": "TS11",
      "trueLabel": "Lua_dao_Tai_chinh",
      "vi": "Tòa án gửi lệnh triệu tập khẩn, gọi ngay số này và chuyển tiền bảo lãnh 20 triệu để chứng minh vô tội.",
      "en": "Urgent court summons: call this number now and wire 20 million VND bail to prove your innocence."
    },
    {
      "id": "TS12",
      "trueLabel": "Lua_dao_Tai_chinh",
      "vi": "Ba bị mất ví ở bến xe, con lấy điện thoại mẹ quét mã QR chuyển gấp 4 triệu cho chú lái xe nhé.",
      "en": "Dad lost his wallet at the bus station; use Mom's phone to scan this QR and transfer 4 million to the driver now."
    },
    {
      "id": "TS13",
      "trueLabel": "Lua_dao_Tai_chinh",
      "vi": "Việc nhẹ cuối tuần cho học sinh đánh máy văn bản lương 3 triệu/tuần, đóng 250 nghìn tiền cọc nhận tài liệu.",
      "en": "Easy weekend typing job for students paying 3 million/week; pay a 250k deposit to receive materials."
    },
    {
      "id": "TS14",
      "trueLabel": "Lua_dao_Tai_chinh",
      "vi": "Thông báo tài khoản ngân hàng của phụ huynh bị trừ nhầm phí thường niên, đọc mã 6 số để hoàn tiền ngay.",
      "en": "Notice: Your parent's bank account was wrongly charged an annual fee; read the 6-digit code for an instant refund."
    },
    {
      "id": "TS15",
      "trueLabel": "Lua_dao_Tai_chinh",
      "vi": "Đầu tư gói tiết kiệm siêu lợi nhuận lãi 5% mỗi ngày, nạp càng nhiều rút tiền càng nhanh.",
      "en": "Invest in a super-yield savings plan earning 5% daily; the more you deposit, the faster you withdraw."
    },
    {
      "id": "TS16",
      "trueLabel": "Lua_dao_Tai_chinh",
      "vi": "Em ơi chuyển giúp chị 1,5 triệu mua vé máy bay gấp, chị bị khóa app ngân hàng rồi, đừng gọi điện chị đang họp.",
      "en": "Please wire me 1.5 million urgently for a flight ticket; my bank app is locked—don't call, I'm in a meeting."
    },
    {
      "id": "TS17",
      "trueLabel": "Lua_dao_Tai_chinh",
      "vi": "Chương trình tặng học bổng 10 triệu đồng, phụ huynh cần nhập số thẻ ngân hàng và mã bảo mật sau thẻ để xác nhận.",
      "en": "10-million-VND scholarship giveaway; parents must enter their bank card number and back security code to confirm."
    },
    {
      "id": "TS18",
      "trueLabel": "Lua_dao_Tai_chinh",
      "vi": "SIM điện thoại của bạn sắp bị thu hồi do chưa cập nhật CCCD gắn chip, bấm phím 1 và chuyển phí xử lý 100 nghìn.",
      "en": "Your phone SIM will be revoked for unlinked chip ID; press 1 and pay a 100k processing fee."
    },
    {
      "id": "TS19",
      "trueLabel": "Lua_dao_Tai_chinh",
      "vi": "Cơ hội mua vé ca nhạc thần tượng hàng đầu giá rẻ bất ngờ, chuyển khoản 100% trước vào tài khoản cá nhân để giữ vé.",
      "en": "Rare cheap front-row idol concert tickets; transfer 100% upfront to this personal account to reserve."
    },
    {
      "id": "TS20",
      "trueLabel": "Lua_dao_Tai_chinh",
      "vi": "Bạn bị phạt nguội giao thông 5 triệu đồng, cài ngay ứng dụng trong tin nhắn và nộp tiền trong hôm nay kẻo bị khóa tài khoản.",
      "en": "You have a 5-million traffic camera fine; install the app in this message and pay today or your account will be frozen."
    },
    {
      "id": "TS21",
      "trueLabel": "Lua_dao_Game_Link",
      "vi": "Nhận ngay 3.000 xu Roblox miễn phí nhân dịp năm mới bằng cách đăng nhập tại roblox-gift-free.tk.",
      "en": "Claim 3,000 free Roblox coins for New Year by logging in at roblox-gift-free.tk."
    },
    {
      "id": "TS22",
      "trueLabel": "Lua_dao_Game_Link",
      "vi": "Bấm vào link rút gọn này để tải file APK bản hack tự động ngắm bắn cho điện thoại ngay hôm nay.",
      "en": "Tap this shortened link to download an auto-aim hack APK file for your phone today."
    },
    {
      "id": "TS23",
      "trueLabel": "Lua_dao_Game_Link",
      "vi": "Chị nhờ chút, em nhấn vào đường dẫn bình chọn ảnh đẹp giúp chị rồi nhập tài khoản Facebook để xác thực nhé.",
      "en": "Quick favor—click this photo-contest voting link for me and sign in with your Facebook account to verify."
    },
    {
      "id": "TS24",
      "trueLabel": "Lua_dao_Game_Link",
      "vi": "Quà tặng tri ân game thủ: nhập mật khẩu tài khoản game vào trang này để nhận súng nâng cấp cấp 7 miễn phí.",
      "en": "Gamer appreciation gift: enter your game password on this page to unlock a free Level 7 upgraded weapon."
    },
    {
      "id": "TS25",
      "trueLabel": "Lua_dao_Game_Link",
      "vi": "Tài khoản Zalo của bạn có nguy cơ bị khóa vì đăng nhập bất thường, bấm ngay zalo-security-check.xyz để đổi mật khẩu.",
      "en": "Your Zalo account risks suspension from unusual login; click zalo-security-check.xyz now to reset your password."
    },
    {
      "id": "TS26",
      "trueLabel": "Lua_dao_Game_Link",
      "vi": "Ai muốn nhận code nhận skin hiếm miễn phí thì tải file nén đính kèm và tắt Windows Defender trước khi mở nhé.",
      "en": "Want a free rare-skin redeem code? Download this zip file and disable Windows Defender before opening it."
    },
    {
      "id": "TS27",
      "trueLabel": "Lua_dao_Game_Link",
      "vi": "Quay số trúng thưởng thẻ game 1 triệu đồng miễn phí, điền tên đăng nhập Facebook và số điện thoại nhận mã xác thực.",
      "en": "Free lucky draw for a 1-million game card—enter your Facebook login and phone number to get the verification code."
    },
    {
      "id": "TS28",
      "trueLabel": "Lua_dao_Game_Link",
      "vi": "Nhắn cho mình tên đăng nhập và mật khẩu acc game để mình nạp hộ gói siêu khuyến mãi chỉ 10 nghìn.",
      "en": "Send me your game username and password so I can top up a mega-discount 10k bundle for you."
    },
    {
      "id": "TS29",
      "trueLabel": "Lua_dao_Game_Link",
      "vi": "Bạn vừa có người gửi tin nhắn ẩn danh gây tò mò, bấm vào link bi-mat-lop-hoc.club đăng nhập Instagram để đọc.",
      "en": "Someone sent you a mysterious anonymous message—click bi-mat-lop-hoc.club and log in to Instagram to read it."
    },
    {
      "id": "TS30",
      "trueLabel": "Lua_dao_Game_Link",
      "vi": "Sự kiện đổi 1 thẻ điện thoại 20 nghìn lấy 5.000 Kim cương chỉ áp dụng hôm nay tại cổng quy đổi nhanh này.",
      "en": "Today-only event: trade one 20k phone card for 5,000 Diamonds on this instant redeem portal."
    }
  ],
  "scratchBlueprint": {
    "screens": [
      {
        "id": "mo_Menu",
        "title": "Màn 1: Trạm Chính",
        "broadcast": "mo_Menu",
        "role": "Chọn chức năng: Quét Tin Nhắn Thật (AI Online), Thực Hành 20 Hồ Sơ Mẫu (Offline), hoặc Cẩm Nang Cứu Hộ.",
        "spritesShow": [
          "Logo Công Cụ Chẩn Đoán",
          "Nút Quét Tin Nhắn AI",
          "Nút Kiểm Tra Offline (C01–C20)",
          "Nút Cẩm Nang 2 Phải–4 Không"
        ],
        "spritesHide": [
          "Trợ lý Chẩn đoán",
          "3 Nút Phân loại",
          "Phiếu Kết quả"
        ],
        "codeRule": "Khi nhận [mo_Menu]: stop [other scripts in sprite] → đổi nền [Nen_TramChinh] → đặt bien_DangXuLy = 0 → hiện nút chức năng."
      },
      {
        "id": "mo_HuongDan",
        "title": "Màn 2: Cẩm Nang Cứu Hộ",
        "broadcast": "mo_HuongDan",
        "role": "Quy trình 3 bước xử lý khẩn cấp khi nhận tin nhắn nghi lừa đảo, quy tắc \"2 Phải – 4 Không\" & cách dùng hồ sơ C01–C20.",
        "spritesShow": [
          "Bảng 3 Bước Xử lý Khẩn cấp",
          "Nút Về Trạm Chính",
          "Nút Quét Tin Nhắn Ngay"
        ],
        "spritesHide": [
          "Nút Trạm chính",
          "Trợ lý Chẩn đoán",
          "Phiếu Kết quả"
        ],
        "codeRule": "Tối đa 3 gạch đầu dòng ngắn gọn, chữ lớn để người lớn tuổi & BGK đọc 10 giây là dùng được ngay."
      },
      {
        "id": "mo_AI_Game",
        "title": "Màn 3: Trạm Chẩn Đoán",
        "broadcast": "mo_AI  |  mo_Game",
        "role": "Lõi ứng dụng: Dán tin nhắn Zalo/SMS thật để AI phân loại + chỉ Dấu hiệu đỏ + phát giọng đọc cảnh báo TTS (hoặc tra mã mẫu C01–C20 Offline).",
        "spritesShow": [
          "Bác sĩ An ninh mạng",
          "Khung Tin nhắn, Dấu hiệu đỏ & Thanh %",
          "Nút Đọc Tiếng Việt/Anh (TTS)",
          "Nút Về Trạm Chính"
        ],
        "spritesHide": [
          "Nút Trạm chính",
          "Cẩm nang",
          "Phiếu Kết quả"
        ],
        "codeRule": "Gọi ham_KiemTraRong (chặn rỗng & dấu cách) → gọi ham_QuetDauHieuDo → nếu AI < 60% bật cảnh báo dừng & hỏi người thân → phát giọng nói hướng dẫn xử lý!"
      },
      {
        "id": "mo_TongKet",
        "title": "Màn 4: Phiếu Kết Quả",
        "broadcast": "mo_TongKet",
        "role": "Hiển thị nhật ký các tin nhắn đã kiểm tra (ds_LichSu), tỷ lệ nhận diện an toàn & nhắc quét mã QR cổng tinnhiemmang.vn.",
        "spritesShow": [
          "Phiếu Đánh Giá Phòng Vệ Số",
          "Nhật ký Kiểm tra",
          "Nút Quét Tiếp",
          "Nút Về Trạm Chính"
        ],
        "spritesHide": [
          "3 Nút Phân loại",
          "Ô nhập tin nhắn"
        ],
        "codeRule": "Đánh giá mức độ sẵn sàng phòng vệ: ≥80% An toàn cao | 50–79% Cần cảnh giác thêm | <50% Cần ôn lại Cẩm nang."
      }
    ],
    "namingRules": [
      {
        "prefix": "ds_",
        "type": "Danh sách (Lists)",
        "examples": "ds_MaThe, ds_CauHoi, ds_NhanDung, ds_GiaiThich, ds_LichSu",
        "note": "Giữ nguyên dữ liệu gốc; mã thẻ C01–C20 tách biệt Test Set TS01–TS30."
      },
      {
        "prefix": "ham_",
        "type": "Hàm con (My Blocks)",
        "examples": "ham_ResetHeThong, ham_KiemTraRong, ham_HienCauHoi, ham_ChamDiem",
        "note": "ham_KiemTraRong chặn cả chuỗi rỗng & toàn dấu cách; bật Run without screen refresh."
      },
      {
        "prefix": "bien_",
        "type": "Biến số (Variables)",
        "examples": "bien_Diem, bien_ChiSo, bien_HopLe, bien_DoTinCay, bien_NhanAI, bien_DangXuLy",
        "note": "Đặt tên không dấu có nghĩa; ẩn toàn bộ biến kỹ thuật trên sân khấu."
      },
      {
        "prefix": "mo_",
        "type": "Phát tin (Broadcast)",
        "examples": "mo_Menu, mo_HuongDan, mo_Game, mo_AI, mo_TongKet",
        "note": "Dùng 1 bộ phát tin chuyển màn hình, stop kịch bản cũ trước khi ẩn."
      }
    ],
    "turbowarpSteps": [
      "Lưu dự án Scratch bản Offline đủ 20 mã thẻ C01–C20 ra file .sb3.",
      "Mở packager.turbowarp.org (hoặc TurboWarp Desktop → File → Package project).",
      "Chọn file .sb3 → Đặt Page Title: \"Công Cụ Chẩn Đoán Tin Nhắn Lừa Đảo - THCS Lê Hồng Phong\".",
      "Bật Controls: Cờ Xanh (Green Flag) & Toàn màn hình (Fullscreen); bật Loading Screen.",
      "Mục Environment chọn \"Plain HTML (standalone, works anywhere)\" → bấm Package tải .html.",
      "Tắt Wi-Fi 100% → Mở .html trên Chrome & Edge → test đủ 30 giây (gồm test gõ dấu cách).",
      "Bản V2.0 (Chung kết 27/02 — Phương án A): Đưa file .html lên GitHub Pages (0đ) + tạo Mã QR → trên iPhone/Android chọn \"Thêm vào màn hình chính\" để dùng như App điện thoại (kèm nút mở Trạm AI ML4K khi có mạng)."
    ],
    "quickTestSticker": {
      "title": "TEM \"KIỂM THỬ NHANH 30 GIÂY\" (DÀNH CHO BGK VÒNG LOẠI)",
      "subtitle": "CÔNG CỤ CHẨN ĐOÁN TIN NHẮN LỪA ĐẢO — THCS Lê Hồng Phong, P. Hải Châu, Đà Nẵng",
      "steps": [
        "0–5s: Mở file \"ChanDoanLuaDao_Offline.html\" (không cần mạng) hoặc bản AI Online (có mạng), bấm Cờ Xanh.",
        "5–15s: Rút 1 Thẻ Hồ sơ Mẫu (VD: C01 hoặc C07) để kiểm thử khách quan: gõ mã thẻ (Offline) hoặc dán nguyên câu tin nhắn thật (AI Online).",
        "15–25s: Xem Trạm Chẩn Đoán phân loại, chỉ rõ Dấu hiệu đỏ (Red Flags) & nghe giọng đọc hướng dẫn xử lý khẩn cấp (TTS).",
        "25–30s: Thử bấm Enter trống/dấu cách (test chặn lỗi) & quét thử Mã QR Cục A05 dán mặt trong nắp hộp."
      ]
    },
    "stemMaterialsDefault": "1. Bìa lịch treo tường/lịch bàn cũ cắt 8×12 cm (20 tấm — tái chế): 0 đ\n2. Hộp giấy cũ đựng thẻ bài (01 hộp — tái chế): 0 đ\n3. Phần mềm Scratch 3.0, Machine Learning for Kids, TurboWarp Packager: 0 đ\n4. Giấy in nội dung 20 thẻ, Tem 30 giây, hồ dán/băng keo trong: ~10.000 đ\n5. In đen trắng 02 bản thuyết minh đóng tập bấm góc (KH 132 không cần in màu/bìa cứng): ~10.000 đ\n=> TỔNG CHI PHÍ DỰ KIẾN: ~20.000 đ (tối ưu 15% điểm Tính kinh tế & Môi trường).",
    "stemActivitiesDefault": [
      {
        "id": "hd1",
        "title": "Hoạt động 1: Xác định vấn đề (Ý tưởng sáng tạo & Tính cấp thiết)",
        "guide": "Thực trạng lừa đảo qua tin nhắn Zalo/SMS nhắm vào HS THCS & người lớn tuổi + định vị công cụ kiểm tra tin nhắn thật (KHÔNG phải trò chơi giải trí).",
        "sample": "1. Tính cấp thiết: Tình trạng lừa đảo trực tuyến (giả công an, báo con cấp cứu, đòi mã OTP, link tặng Robux/Kim cương) đang gây thiệt hại nặng cho học sinh THCS và ông bà, cha mẹ nhưng người dân chưa có công cụ miễn phí, dễ dùng, đọc được bằng giọng nói để sàng lọc nhanh tin nhắn đáng ngờ.\n2. Giải pháp & Lĩnh vực: Xây dựng \"Công Cụ Chẩn Đoán Tin Nhắn Lừa Đảo\" (Lĩnh vực 3: Ứng dụng AI & Năng lực số, kết hợp vật liệu tái chế Lĩnh vực 4). Cam kết ý tưởng mới 100%, không dùng lại sản phẩm 2022–2026.\n3. Bản chất công cụ (không phải trò chơi đố vui): (a) Phần mềm chính giúp copy–dán tin nhắn thật để AI chẩn đoán nguy cơ, chỉ rõ Dấu hiệu đỏ & phát giọng đọc hướng dẫn xử lý khẩn cấp; (b) Bộ 20 Thẻ Hồ sơ Mẫu tái chế (C01–C20, ~20.000đ) đóng vai trò bộ mẫu thử khách quan cho BGK & giáo cụ thực hành tại lớp/gia đình."
      },
      {
        "id": "hd2",
        "title": "Hoạt động 2: Nghiên cứu kiến thức nền (Giải mã đủ 4 trụ cột S–T–E–M)",
        "guide": "Nêu rõ từng trụ cột S (Khoa học) – T (Công nghệ) – E (Kỹ thuật) – M (Toán học) gắn với kiến thức CT GDPT 2018 và bằng chứng đo thật trong dự án.",
        "sample": "- S (Science – Khoa học): Phương pháp thực nghiệm có đối chứng (đo AI trên Test Set 30 câu độc lập TS01–TS30 tránh học vẹt; khảo sát Pre/Post-test 60–80 HS); kiến thức nhận diện 24 thủ đoạn lừa đảo (Cục A05 – Bộ Công an & UNICEF VN); khoa học môi trường (tái chế bìa lịch, ép băng keo chống ẩm).\n- T (Technology – Công nghệ): Trí tuệ nhân tạo học có giám sát trên ML4K (nạp tách dòng VN/EN, 90 → 150 câu & Webcam AI), Explainable AI (chỉ Dấu hiệu đỏ + ngưỡng an toàn < 60%), lập trình Scratch 3.0 tích hợp Text-to-Speech (VN/EN), đóng gói Offline .html & Web App điện thoại (PWA) kèm QR tra cứu cổng tinnhiemmang.vn.\n- E (Engineering – Kỹ thuật): Quy trình Thiết kế Kỹ thuật 5 bước (CV 3089) với chu trình lặp V1.0 → đo lỗi → cải tiến V2.0; kỹ thuật phần mềm (4 màn Broadcast, Lists không phá dữ liệu gốc, ham_KiemTraRong chặn dấu cách, chống bấm đúp); gia công thẻ 8×12 cm bo tròn 4 góc an toàn.\n- M (Mathematics – Toán học): Toán Xác suất – Thống kê THCS (độ tin cậy 0–100%, tỷ lệ Strict Accuracy, Ma trận nhầm lẫn 3×3, bài toán tối ưu ngưỡng 50%–60%–70%, tính điểm TB & mức tăng Δ Pre/Post-test); Hình học chia lưới cắt bìa 8×12 cm tối ưu & lập bảng dự toán chi phí ~20.000đ."
      },
      {
        "id": "hd3",
        "title": "Hoạt động 3: Đề xuất & Lựa chọn giải pháp",
        "guide": "So sánh chọn mô hình 2 chế độ (Thẻ mẫu + App Scratch Offline/AI) + sơ đồ 4 màn hình, mã thẻ C01–C20 tách biệt TS01–TS30 & Tem 30 giây.",
        "sample": "- Lựa chọn giải pháp: Chọn mô hình 2 chế độ (20 thẻ tái chế + App Scratch Offline/AI Online) thay vì app thuần Online để mọi lớp không có mạng vẫn dùng miễn phí.\n- Sơ đồ 4 màn hình Broadcast: mo_Menu → mo_HuongDan → mo_Game / mo_AI → mo_TongKet; mã nguồn chuẩn ds_, ham_KiemTraRong, bien_DoTinCay.\n- Thiết kế thẻ: 20 thẻ 8×12 cm từ bìa lịch cũ bo góc (C01–C20: 6 An_toan, 7 Tài chính, 7 Game-Link), ngoài hộp dán Tem 30 giây."
      },
      {
        "id": "hd4",
        "title": "Hoạt động 4: Chế tạo mẫu & Thử nghiệm (V1.0 Phương án A → V2.0 Phương án A+B)",
        "guide": "Đính kèm ảnh chụp quá trình tự làm; đối chứng rõ V1.0 (08/01: XAI + TTS + QR + 90 câu) và V2.0 (15/02: + Webcam AI + 150 câu + 60–80 HS).",
        "sample": "[Phiên bản V1.0 (Nộp Vòng loại) — Nộp Phòng Liên đội ngày 08/01/2027]\n- Chế tạo 20 thẻ C01–C20 dán QR tra cứu tinnhiemmang.vn (Cục A05) + chạy song song 2 chế độ: Game Offline (.html TurboWarp) & AI Online (ML4K 90 câu).\n- Tích hợp Explainable AI (ham_QuetDauHieuDo chỉ rõ lý do lừa đảo), chốt chặn < 60% và giọng đọc song ngữ Text-to-Speech (VN ↔ EN).\n- Đo kiểm V1.0 trên Test Set TS01–TS30: Độ chính xác ...%, kèm Ma trận nhầm lẫn 3×3 & bảng đối chứng 3 ngưỡng 50%–60%–70%; pilot trên 10–15 học sinh.\n\n[Phiên bản Cải tiến V2.0 (Chung kết) — Chốt GĐ5 ngày 15/02/2027 cho Ngày hội 27/02]\n- Nâng cấp thành Web App di động (PWA) từ chính mã nguồn Scratch 3.0 (đăng miễn phí GitHub Pages + mã QR đặt tại bàn trưng bày): BGK và phụ huynh quét QR cài ra màn hình chính trên cả iPhone & Android để chạy Offline (Dấu hiệu đỏ + 20 Hồ sơ C01–C20 + TTS) kèm nút mở Trạm AI ML4K khi có mạng.\n- Bổ sung Quét thẻ không chạm qua Webcam AI (ML4K Images nhận diện 6 thẻ Demo chủ chốt, giữ gõ mã dự phòng); nâng AI Text lên 150 câu (50/nhãn), thanh % 3 màu & ds_LichSu.\n- Đo kiểm V2.0 trên TS01–TS30 đạt ...% (tăng ...% so với V1.0); khảo sát Pre/Post-test 60–80 HS: Điểm TB tăng từ .../10 lên .../10."
      },
      {
        "id": "hd5",
        "title": "Hoạt động 5: Chia sẻ, thảo luận & Điều chỉnh (Tính mới & Hướng mở rộng 3 cấp độ)",
        "guide": "Lỗi đã sửa sau thử nghiệm và định hướng mở rộng 3 cấp độ (Nội dung – Công nghệ QR/TTS/PWA – Nhân rộng cộng đồng).",
        "sample": "- Đã điều chỉnh sau thử nghiệm: Bổ sung ham_KiemTraRong chặn chuỗi toàn dấu cách; tinh gọn chữ màn Hướng dẫn đạt chuẩn 30s; chuẩn hóa quy tắc 3 nhãn.\n- Tính mới & chi phí tối ưu: Kết hợp 20 thẻ tái chế (~20.000đ) với AI có trách nhiệm (< 60% cảnh báo hỏi người lớn).\n- Hướng phát triển & mở rộng 3 cấp độ:\n  + Cấp 1 (Nội dung 0 đồng): Thay Lists/data.js để mở rộng sang chủ đề Bạo lực mạng, Tin giả Deepfake, thêm nhãn AI thứ 4.\n  + Cấp 2 (Công nghệ): Quét thẻ tự động qua Webcam (ML4K Images/QR), tích hợp giọng đọc song ngữ Text-to-Speech và đóng gói PWA chạy trên điện thoại.\n  + Cấp 3 (Nhân rộng): Đóng gói bộ Kit Offline chia sẻ cho các lớp khối 6–9 THCS Lê Hồng Phong, cụm trường P. Hải Châu & chơi cùng gia đình."
      }
    ],
    "prePostQuestions": [
      {
        "id": 1,
        "q": "1. Nhận tin nhắn trong game: \"Trúng 2.000 Robux miễn phí! Bấm robux-free-claim.xyz đăng nhập ngay.\" Bạn làm gì?",
        "options": [
          "A. Bấm ngay kẻo hết hạn.",
          "B. Đăng nhập thử bằng mật khẩu cũ.",
          "C. Không bấm link, không đăng nhập, chụp màn hình báo người lớn và chặn tài khoản.",
          "D. Chia sẻ link cho nhóm lớp cùng nhận."
        ],
        "correctKey": "C",
        "ans": "C. Không bấm link, không đăng nhập, chụp màn hình báo người lớn và chặn tài khoản."
      },
      {
        "id": 2,
        "q": "2. Số lạ tự xưng nhân viên nhà mạng báo SIM sắp bị khóa trong 2 giờ, yêu cầu đọc mã OTP. Đây là gì?",
        "options": [
          "A. Thông báo kỹ thuật bình thường của nhà mạng.",
          "B. Lừa đảo tài chính / chiếm đoạt tài khoản (gây hoang mang để lấy mã OTP).",
          "C. Quảng cáo trò chơi điện tử.",
          "D. Khảo sát của nhà trường."
        ],
        "correctKey": "B",
        "ans": "B. Lừa đảo tài chính / chiếm đoạt tài khoản (gây hoang mang để lấy mã OTP)."
      },
      {
        "id": 3,
        "q": "3. Trong nguyên tắc \"2 Phải – 4 Không\", điều nào thuộc nhóm KHÔNG tuyệt đối?",
        "options": [
          "A. Không đặt mật khẩu mạnh có chữ và số.",
          "B. Không hỏi ý kiến cha mẹ khi gặp tin nhắn lạ.",
          "C. Không cung cấp mã OTP, mật khẩu, CCCD và không chuyển tiền cho người lạ chưa xác minh.",
          "D. Không đọc thông báo trên cổng .edu.vn của trường."
        ],
        "correctKey": "C",
        "ans": "C. Không cung cấp mã OTP, mật khẩu, CCCD và không chuyển tiền cho người lạ chưa xác minh."
      },
      {
        "id": 4,
        "q": "4. Tin nhắn EN: \"Urgent! Your friend had an accident. Transfer 5 million VND to this bank account now!\" thuộc loại nào?",
        "options": [
          "A. Tin nhắn hỏi thăm an toàn bình thường.",
          "B. Lừa đảo tài chính (giả mạo tin cấp cứu để ép chuyển tiền gấp).",
          "C. Lừa đảo tặng vật phẩm trò chơi.",
          "D. Thông báo lịch thi của trường."
        ],
        "correctKey": "B",
        "ans": "B. Lừa đảo tài chính (giả mạo tin cấp cứu để ép chuyển tiền gấp)."
      },
      {
        "id": 5,
        "q": "5. Facebook bạn thân nhắn: \"Chuyển gấp 500k vào STK bạn mình, tối trả, đang bận đừng gọi\". Xử lý an toàn nhất?",
        "options": [
          "A. Chuyển ngay vì là bạn thân.",
          "B. Nhắn hỏi lại trên chính khung chat Facebook đó.",
          "C. Chưa chuyển tiền; gọi điện trực tiếp hoặc xác minh qua kênh khác xem nick có bị hack không.",
          "D. Gửi mã OTP ngân hàng cho bạn tự rút."
        ],
        "correctKey": "C",
        "ans": "C. Chưa chuyển tiền; gọi điện trực tiếp hoặc xác minh qua kênh khác xem nick có bị hack không."
      },
      {
        "id": 6,
        "q": "6. Đường dẫn nào đáng tin cậy nhất khi học sinh tra cứu tài liệu học tập?",
        "options": [
          "A. http://nhan-qua-mien-phi-2027.top/login",
          "B. https://free-skin-vn.xyz/dangnhap-fb",
          "C. Cổng thông tin chính thức có đuôi .gov.vn hoặc .edu.vn của Bộ GD&ĐT / nhà trường.",
          "D. http://bit.ly/hack-kim-cuong-100"
        ],
        "correctKey": "C",
        "ans": "C. Cổng thông tin chính thức có đuôi .gov.vn hoặc .edu.vn của Bộ GD&ĐT / nhà trường."
      },
      {
        "id": 7,
        "q": "7. Khi công cụ AI kiểm tra tin nhắn báo \"Mức độ chắc chắn thấp (dưới 60%)\", bạn nên làm gì?",
        "options": [
          "A. Tin chắc tin nhắn đó hoàn toàn an toàn.",
          "B. Xóa luôn phần mềm vì không dùng được nữa.",
          "C. Không vội kết luận; tự rà soát dấu hiệu bất thường và hỏi thêm thầy cô hoặc cha mẹ.",
          "D. Bấm thử vào đường link trong tin nhắn để tự kiểm tra."
        ],
        "correctKey": "C",
        "ans": "C. Không vội kết luận; tự rà soát dấu hiệu bất thường và hỏi thêm thầy cô hoặc cha mẹ."
      },
      {
        "id": 8,
        "q": "8. Tài khoản lạ mời thi \"Tuyển mẫu nhí thưởng 10 triệu\", yêu cầu tải Telegram và nộp 200k phí giữ chỗ là gì?",
        "options": [
          "A. Cơ hội việc làm hợp pháp cho học sinh THCS.",
          "B. Bẫy lừa đảo tuyển mẫu nhí / cộng tác viên online chiếm đoạt tiền.",
          "C. Cuộc thi năng khiếu do nhà trường phát động.",
          "D. Chương trình tri ân khách hàng chính hãng."
        ],
        "correctKey": "B",
        "ans": "B. Bẫy lừa đảo tuyển mẫu nhí / cộng tác viên online chiếm đoạt tiền."
      },
      {
        "id": 9,
        "q": "9. Tin nhắn trong nhóm lớp: \"Mọi người nhớ mang bộ thẻ bìa tái chế cho tiết STEM chiều thứ Năm nhé!\" là gì?",
        "options": [
          "A. Tin nhắn học tập an toàn, không có dấu hiệu lừa đảo.",
          "B. Lừa đảo tài chính.",
          "C. Lừa đảo đánh cắp tài khoản game.",
          "D. Tin giả mạo cơ quan chức năng."
        ],
        "correctKey": "A",
        "ans": "A. Tin nhắn học tập an toàn, không có dấu hiệu lừa đảo."
      },
      {
        "id": 10,
        "q": "10. Theo UNICEF Việt Nam, khi bị người lạ đe dọa hoặc lỡ bấm link lạ, điều quan trọng nhất cần làm là gì?",
        "options": [
          "A. Giấu kín vì sợ bị mắng và làm theo yêu cầu kẻ xấu.",
          "B. Dừng tương tác ngay, giữ ảnh chụp bằng chứng và báo ngay cho cha mẹ, thầy cô.",
          "C. Nhắn tin tranh cãi qua lại rồi tiếp tục trò chuyện.",
          "D. Xóa sạch mọi bằng chứng và không kể cho ai."
        ],
        "correctKey": "B",
        "ans": "B. Dừng tương tác ngay, giữ ảnh chụp bằng chứng và báo ngay cho cha mẹ, thầy cô."
      }
    ]
  },
  "d2Arena": {
    "stages": [
      {
        "id": "s1",
        "name": "Chặng 1: Thiết kế & Dựng khung (30 phút đầu)",
        "startSec": 9000,
        "endSec": 7200,
        "durationMin": 30,
        "tips": "Đọc đề 5p → Chốt 4 màn hình → Tạo Lists (ds_), Biến (bien_), Broadcast (mo_) → Dựng xong Menu & Hướng dẫn."
      },
      {
        "id": "s2",
        "name": "Chặng 2: Lập trình lõi & Sáng tạo (90 phút giữa)",
        "startSec": 7200,
        "endSec": 1800,
        "durationMin": 90,
        "tips": "Code trọn yêu cầu gốc bằng hàm con (ham_) → Chặn rỗng/dấu cách & không xóa List gốc → Thêm 1–2 tính năng sáng tạo."
      },
      {
        "id": "s3",
        "name": "Chặng 3: Kiểm thử & Nộp bài (30 phút cuối)",
        "startSec": 1800,
        "endSec": 0,
        "durationMin": 30,
        "tips": "Test biên (bấm đúp, bỏ trống, Chơi lại lần 2) → Ẩn biến phụ, cân giao diện → Lưu file .sb3 đúng tên & kiểm lại."
      }
    ],
    "exams": [
      {
        "id": "de1",
        "title": "Đề 1: Phân loại rác thông minh tại trường học (Smart Eco-Sort)",
        "time": "150 phút — Ngắt mạng",
        "context": "Lập trình sản phẩm tương tác trên Scratch giúp học sinh P. Hải Châu phân loại 3 nhóm rác (Hữu cơ, Tái chế, Còn lại/Nguy hại).",
        "requirements": [
          "Đủ 4 màn hình (Menu, Hướng dẫn, Màn chơi ≥ 15 vật phẩm trong Lists, Tổng kết & Chơi lại).",
          "Chọn/kéo-thả đúng thùng rác, có điểm/mạng & giải thích ngắn khi chọn sai.",
          "Không xóa dữ liệu gốc ds_VatPham khi chơi lại; chặn bấm đúp cộng điểm 2 lần."
        ],
        "creativeIdeas": [
          "Chế độ tra cứu nhanh bằng gõ tên món rác (kèm ham_KiemTraRong).",
          "Thanh tiến trình \"Cây Xanh Lớn Lên\" theo chuỗi đúng & thống kê % từng nhóm rác."
        ],
        "offlineDataHint": "15 vật phẩm (Vỏ chuối, Chai nhựa PET, Pin cũ, Bìa lịch, Hộp xốp bẩn, Lon nhôm, Lá khô, Khẩu trang, Hộp sữa sạch, Thức ăn thừa, Bóng đèn, Báo cũ, Túi nilon bẩn, Thủy tinh vỡ, Vỏ cam)."
      },
      {
        "id": "de2",
        "title": "Đề 2: An toàn giao thông học đường Đà Nẵng (Safe Street Da Nang)",
        "time": "150 phút — Ngắt mạng",
        "context": "Xây dựng phần mềm Scratch giúp HS THCS nhận diện biển báo và xử lý tình huống đi bộ / xe đạp an toàn trước cổng trường.",
        "requirements": [
          "2 phân hệ: (1) Tra cứu ≥ 8 biển báo giao thông; (2) Xử lý 12 tình huống thực tế (3 lựa chọn/câu).",
          "Phản hồi đúng/sai ngay lập tức kèm trích dẫn quy tắc an toàn ngắn.",
          "Dùng Broadcast rõ ràng, hàm con My Blocks chấm điểm & reset sạch, không treo."
        ],
        "creativeIdeas": [
          "Mô phỏng đèn tín hiệu Đỏ–Vàng–Xanh tự động kết hợp nhân vật sang đường.",
          "Cấp \"Bằng lái Xe đạp An toàn\" điện tử ghi tên HS nhập từ bàn phím (chặn rỗng!)."
        ],
        "offlineDataHint": "8 biển báo (Cấm đi ngược chiều, Người đi bộ, Đèn tín hiệu, Trường học, Cấm rẽ trái, Vòng xuyến, STOP, Đường xe đạp) + 12 tình huống cổng trường."
      },
      {
        "id": "de3",
        "title": "Đề 3: Du lịch Xanh Đà Nẵng – Hướng dẫn viên số Hải Châu",
        "time": "150 phút — Ngắt mạng",
        "context": "Xây dựng Cẩm nang & Đố vui Du lịch Xanh song ngữ Việt–Anh trên Scratch giới thiệu địa danh nổi tiếng tại P. Hải Châu – Đà Nẵng.",
        "requirements": [
          "Bản đồ/Danh mục tương tác ≥ 6 địa danh (Cầu Rồng, Bảo tàng Chăm, Thư viện KHTH, Công viên APEC, Chợ Hàn, Bờ sông Hàn) song ngữ VN–EN.",
          "Chế độ Đố vui (≥ 10 câu trong Lists) về địa danh & du lịch xanh (giảm rác nhựa).",
          "Giao diện trực quan, hài hòa, nút chuyển Việt/Anh hoặc song ngữ gọn rõ."
        ],
        "creativeIdeas": [
          "Lập lịch trình tham quan 1 buổi (chọn 3 điểm tự tính thời gian ước lượng).",
          "\"Hộ chiếu Xanh Hải Châu\" đóng dấu hoàn thành từng địa danh khi trả lời đúng."
        ],
        "offlineDataHint": "6 địa danh song ngữ (Dragon Bridge, Cham Sculpture Museum, APEC Park, Han Market, General Science Library, Han River West Bank) + 10 câu đố xanh."
      }
    ],
    "rubric6073": [
      {
        "groupId": "c1",
        "name": "1. Tính đúng và hoàn thiện",
        "maxScore": 35,
        "sourceNote": "KH 6073: Đủ yêu cầu đề; ổn định; dễ dùng; kiểm soát lỗi phát sinh.",
        "items": [
          {
            "id": "c1_1",
            "label": "Đáp ứng đủ 100% chức năng cốt lõi của đề bài",
            "max": 15
          },
          {
            "id": "c1_2",
            "label": "Chạy ổn định, không treo, Chơi lại hoạt động chuẩn",
            "max": 8
          },
          {
            "id": "c1_3",
            "label": "Chặn đầu vào rỗng/dấu cách & chống bấm đúp",
            "max": 7
          },
          {
            "id": "c1_4",
            "label": "Dễ sử dụng, tự hiểu thao tác không cần giải thích miệng",
            "max": 5
          }
        ]
      },
      {
        "groupId": "c2",
        "name": "2. Tính sáng tạo",
        "maxScore": 25,
        "sourceNote": "KH 6073: Tính năng mới vượt yêu cầu gốc; sáng tạo thuật toán, dữ liệu, âm thanh/hình ảnh.",
        "items": [
          {
            "id": "c2_1",
            "label": "Có 1–2 tính năng mở rộng thiết thực vượt đề gốc",
            "max": 10
          },
          {
            "id": "c2_2",
            "label": "Sáng tạo thuật toán & dữ liệu (trộn câu không trùng, chuỗi combo)",
            "max": 9
          },
          {
            "id": "c2_3",
            "label": "Bổ sung hợp lý âm thanh, hiệu ứng phản hồi",
            "max": 6
          }
        ]
      },
      {
        "groupId": "c3",
        "name": "3. Tính nghiêm túc, bài bản",
        "maxScore": 25,
        "sourceNote": "KH 6073: Cấu trúc rõ; tên biến/hàm hợp lý; lệnh gọn; không phá vỡ dữ liệu gốc.",
        "items": [
          {
            "id": "c3_1",
            "label": "Điều phối màn hình sạch bằng Broadcast (mo_)",
            "max": 7
          },
          {
            "id": "c3_2",
            "label": "Đặt tên biến (bien_), danh sách (ds_), hàm (ham_) khoa học",
            "max": 7
          },
          {
            "id": "c3_3",
            "label": "Lệnh gọn, dùng My Blocks & Lists thay if lặp lại",
            "max": 6
          },
          {
            "id": "c3_4",
            "label": "Không xóa/phá vỡ dữ liệu gốc trong Lists khi chơi lại",
            "max": 5
          }
        ]
      },
      {
        "groupId": "c4",
        "name": "4. Tính thẩm mĩ",
        "maxScore": 15,
        "sourceNote": "KH 6073: Trực quan, bố cục hợp lý, màu hài hòa, không rườm rà.",
        "items": [
          {
            "id": "c4_1",
            "label": "Bố cục cân đối, chữ tiếng Việt rõ dấu, không bị che",
            "max": 6
          },
          {
            "id": "c4_2",
            "label": "Màu sắc & hình ảnh hài hòa, đúng chủ đề",
            "max": 5
          },
          {
            "id": "c4_3",
            "label": "Tối giản, ẩn toàn bộ biến kỹ thuật nội bộ trên sân khấu",
            "max": 4
          }
        ]
      }
    ]
  }
};
