# TÀI LIỆU 01: HỌC MÁY TRÊN SCRATCH 3 (ML4K) & TÓM TẮT SÁCH DALE LANE

- **Nguồn chính thức đã kiểm chứng:**
  - Machine Learning for Kids: https://machinelearningforkids.co.uk/ | Phiếu bài tập: https://machinelearningforkids.co.uk/#!/worksheets
  - Sách *Machine Learning for Kids: A Project-Based Introduction to Artificial Intelligence* — Dale Lane (No Starch Press / Penguin Random House): https://www.penguinrandomhouse.com/books/653412/machine-learning-for-kids-by-dale-lane/
  - Tài liệu PDF mở đã tải lưu cục bộ: `pdf_mo/ML4K_worksheet-smartclassroom.pdf` (Text + Confidence trên Scratch 3), `pdf_mo/ML4K_worksheet-makemehappy.pdf` (Text khởi đầu trên Scratch 3), `pdf_mo/ML4K_worksheet-phishing.pdf` (khái niệm Phishing & phân tích URL — bản gốc dùng Numbers + Python, nhóm tham khảo để mở rộng sang Text trên Scratch 3).

---

## I. Quy trình 4 bước chuẩn tạo dự án phân loại văn bản (`Text`) trên ML4K

### Bước 1: Tạo dự án & Chọn cơ chế lưu trữ (`Add a new project`)
1. Truy cập https://machinelearningforkids.co.uk/ → chọn **Get started**.
2. **Lưu ý kỹ thuật cực kỳ quan trọng về 2 chế độ lưu trữ trên ML4K:**
   - **Tùy chọn A — Lưu trực tiếp trên trình duyệt (`in your web browser`, khuyến nghị cho HS THCS):** Không cần đăng ký IBM Cloud / Watson API key, huấn luyện Text miễn phí ngay trên máy tính mang đi thi. *Cảnh báo bắt buộc:* Tuyệt đối **không xóa dữ liệu/cache trình duyệt** trước ngày 27/02/2027, luôn dùng đúng 1 hồ sơ Chrome cố định trên laptop thi đấu và lưu dự phòng toàn bộ câu dữ liệu ra file `.txt` (từ Tab 3) để có thể dựng lại mô hình trong 10 phút nếu đổi máy.
   - **Tùy chọn B — Tài khoản lớp học lưu đám mây (`in the cloud`):** Cần GVHD tạo tài khoản lớp và cấu hình API key (IBM Watson Assistant / Cloud) theo hướng dẫn của ML4K; ưu điểm là đăng nhập được từ nhiều máy khác nhau.
3. Vào **Projects** → bấm **+ Add a new project**:
   - **Project Name:** `ChanDoanLuaDao_AI`
   - **Recognising:** chọn **`text`**
   - **Storage:** chọn **`in your web browser`** (hoặc `in the cloud` nếu GVHD đã cấu hình API key).
   - **Language:** chọn nhất quán (`English` hoặc `Vietnamese`; với tùy chọn lưu trên trình duyệt mô hình tách từ hoạt động tốt cho cả mẫu tiếng Việt và tiếng Anh khi nạp tách từng câu riêng).
4. Bấm **Create**.

### Bước 2: Gán nhãn & Nạp dữ liệu huấn luyện (`Train`)
1. Mở dự án → bấm **Train** → bấm **+ Add new label** tạo đúng **3 nhãn** không dấu, không khoảng trắng:
   - `An_toan`
   - `Lua_dao_Tai_chinh`
   - `Lua_dao_Game_Link`
2. **Quy tắc nạp dữ liệu song ngữ đúng kỹ thuật (rất quan trọng):**
   - Trong ML4K, ô **`+ Add example`** chỉ nhập **1 câu mỗi lần** (không dán cùng lúc 30 dòng).
   - **Tuyệt đối không ghép `VN | EN` vào chung 1 dòng** khi nạp ML4K! Hãy nạp **mỗi câu tiếng Việt là 1 ví dụ riêng** và **mỗi câu tiếng Anh là 1 ví dụ riêng** (hoặc nạp toàn bộ 30 câu VN cho bản tiếng Việt và 30 câu EN cho bản tiếng Anh / cả 2 phiên bản tách dòng = 60 mẫu/nhãn) để khi người dùng gõ **chỉ tiếng Việt** hoặc **chỉ tiếng Anh**, mô hình đều đạt `confidence` cao!
   - **Mốc Vòng loại (08/01/2027):** tối thiểu **30 câu/nhãn** (90 câu song ngữ gốc, có thể nạp riêng VN & EN).
   - **Mốc Chung kết (27/02/2027):** nâng cấp lên **50 câu/nhãn** (150 câu song ngữ gốc).

### Bước 3: Huấn luyện & Kiểm thử độc lập (`Learn & Test`)
1. Bấm **< Back to project** → chọn **Learn & Test**.
2. Bấm **Train new machine learning model** (chờ 30–60 giây).
3. Kiểm thử bằng **30 câu Test Set độc lập (`TS01–TS30`)** chưa từng có trong tập Train để ghi nhận:
   - **Nhãn dự đoán** (`An_toan` / `Lua_dao_Tai_chinh` / `Lua_dao_Game_Link`).
   - **Điểm độ tin cậy (`confidence`)** từ `0%` đến `100%`.

### Bước 4: Tích hợp vào Scratch 3 (`Make` → `Scratch 3`)
1. Bấm **< Back to project** → chọn **Make** → **Scratch 3** → **Open in Scratch 3**.
2. Nhóm lệnh mở rộng (`ChanDoanLuaDao_AI`) cung cấp 2 khối cảm biến cốt lõi:
   - **`recognise text [văn bản] (label)`**: Trả về nhãn AI dự đoán.
   - **`recognise text [văn bản] (confidence)`**: Trả về số nguyên `0–100` biểu thị độ tự tin.
   - Các khối nhãn hằng số: `An_toan`, `Lua_dao_Tai_chinh`, `Lua_dao_Game_Link` để kéo thả vào khối so sánh `=`, tránh gõ sai chính tả.

---

## II. Tóm tắt các chương trọng tâm từ sách Dale Lane (*Machine Learning for Kids*)

### 1. Vì sao Học máy (ML) vượt trội hơn lập trình "luật cứng" (Rule-based)?
*(Chương 1–3 & phiếu `ML4K_worksheet-smartclassroom.pdf`)*
- Nếu chỉ viết `if (answer contains "chuyển tiền")`, hệ thống dễ sập khi kẻ lừa đảo đổi từ ngữ (*"bắn khoản gấp"*, *"send OTP"*) hoặc báo nhầm câu an toàn (*"mẹ dặn con đừng chuyển tiền cho người lạ"*).
- Học có giám sát (*Supervised Learning*) giúp máy rút ra **mẫu ngôn ngữ (patterns)** từ tập ví dụ đa dạng.
- **Ứng dụng vào "Công Cụ Chẩn Đoán Tin Nhắn Lừa Đảo":** Song hành **2 chế độ** giúp học sinh trực tiếp so sánh *Chế độ Game Offline* (chạy 100% không cần mạng bằng danh sách tình huống + 20 thẻ vật lý `C01–C20`) với *Chế độ AI Online* (ML4K dự đoán tin nhắn mới hoàn toàn).

### 2. Nguyên tắc thu thập "Dữ liệu sạch, cân bằng & không rò rỉ từ khóa"
*(Chương 4–5 — Tránh Bias & Data Artifacts)*
1. **Cân bằng tuyệt đối giữa các nhãn:** 30–30–30 ở Vòng loại, 50–50–50 ở Chung kết.
2. **Không dùng ký tự định dạng lạ hay cụm từ "tự thú":** Loại bỏ hoàn toàn dấu backtick Markdown, không viết các cụm nhân tạo như *"web lậu này"*, *"link lạ này"* (ngoài đời kẻ lừa đảo luôn giả danh "cổng chính thức", "sự kiện tri ân").
3. **Đa dạng ngữ cảnh & có ví dụ phản chiếu (Contrastive examples):** Đưa vào `An_toan` những câu hợp lệ có chứa từ "link", "tiền", "OTP", "game" (VD: *"Thầy gửi link bài tập đuôi .edu.vn"*, *"Tuyệt đối không chia sẻ mã OTP"*) để AI học ngữ cảnh thực sự.

### 3. Xử lý ngưỡng tin cậy `confidence < 60%` (Handling Uncertainty)
*(Chương 6 & `ML4K_worksheet-smartclassroom.pdf` trang 13–16)*
- Mô hình phân loại luôn cố gắng ép **mọi** câu nhập vào (kể cả câu vô nghĩa như *"Hôm nay Đà Nẵng có mưa không?"*) vào 1 trong 3 nhãn.
- **Giải pháp kỹ thuật bắt buộc trong Scratch 3:**
  ```text
  đặt [bien_DoTinCay] thành (recognise text (bien_TinNhan) (confidence))
  đặt [bien_NhanAI]   thành (recognise text (bien_TinNhan) (label))

  nếu <(bien_DoTinCay) < [60]> thì
      nói [AI chưa đủ tin cậy (<60%)! Đừng vội bấm hay chuyển tiền — hãy hỏi thầy cô/phụ huynh và đối chiếu 20 Thẻ Hồ sơ Mẫu (C01–C20)!]
  nếu không thì
      nếu <(bien_NhanAI) = (An_toan)> thì ...
      nếu <(bien_NhanAI) = (Lua_dao_Tai_chinh)> thì ...
      nếu <(bien_NhanAI) = (Lua_dao_Game_Link)> thì ...
  ```
- **Cách bảo vệ ngưỡng 60% trước BGK:** Nhóm thử nghiệm 3 mức ngưỡng (`50%`, `60%`, `70%`) trên 30 câu Test Set độc lập: ở 50% AI dễ phán nhầm các câu mơ hồ; ở 70% AI cảnh báo quá nhiều câu đúng; mức **60%** cân bằng tốt nhất giữa độ an toàn (chặn phán bừa) và tỷ lệ trả lời hữu ích — thể hiện tư duy **AI có trách nhiệm (Human-in-the-loop)**.

### 4. Đánh giá khoa học bằng Tập kiểm thử độc lập (`TS01–TS30`)
*(Chương 7–8 — Measuring Accuracy & Tránh Overfitting)*
- Tuyệt đối không lấy chính câu trong tập Train để kiểm tra AI.
- Dùng đúng **30 câu Test Set độc lập (`TS01–TS30`)** chưa từng xuất hiện trong tập Train, ghi đủ **cả Nhãn dự đoán lẫn `% Confidence`** (thiếu `% Confidence` không được tính đạt!) theo công thức:
  $$\text{Độ chính xác chuẩn (Strict Accuracy)} = \frac{\text{Số câu AI dự đoán đúng nhãn VÀ có } \text{confidence} \ge 60\%}{\text{Tổng số câu đã kiểm thử đầy đủ}} \times 100\%$$
- Chạy **Vòng 1 (cuối Tuần 3)** với mô hình 90 câu để có số liệu thật đưa vào Bản thuyết minh Vòng loại (08/01), sau đó phân tích câu sai/yếu để nâng cấp lên 150 câu và chạy **Vòng 2 (Tuần 7)** cho Chung kết (27/02).
