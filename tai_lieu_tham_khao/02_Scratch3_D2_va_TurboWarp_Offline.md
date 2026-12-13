# TÀI LIỆU 02: KỸ THUẬT SCRATCH 3 CHUẨN THI BẢNG D2 & ĐÓNG GÓI TURBOWARP OFFLINE

- **Nguồn tham khảo đã kiểm chứng:**
  - *Coding Games in Scratch* (Jon Woodcock, NXB DK): https://www.dk.com/us/book/9781465477330-coding-games-in-scratch/
  - *Lập trình với Scratch 3* (Bùi Việt Hà — kiến trúc dự án ứng dụng học đường & quản lý trạng thái)
  - Scratch Wiki chính thức: [Broadcast](https://en.scratch-wiki.info/wiki/Broadcast) | [List](https://en.scratch-wiki.info/wiki/List) | [My Blocks](https://en.scratch-wiki.info/wiki/My_Blocks)
  - TurboWarp Packager & Docs Offline: https://packager.turbowarp.org/ | https://docs.turbowarp.org/packager | https://docs.turbowarp.org/packager/offline | https://desktop.turbowarp.org/
  - Văn bản thể lệ chính thức: *Kế hoạch 6073/KH-UBND ngày 09/12/2026 của UBND phường Hải Châu*.

---

## I. 4 Kỹ thuật lập trình Scratch 3 bắt buộc để đạt điểm tối đa Bảng D2

### 1. Quản lý trạng thái màn hình sạch bằng `Broadcast` (Tránh dùng `forever` chồng chéo)
*(Kế thừa từ Jon Woodcock & Bùi Việt Hà)*
- **Lỗi thường gặp làm mất điểm "Tính nghiêm túc, bài bản":** Để nhiều vòng lặp `forever` chạy ngầm ở mọi màn hình khiến nút ẩn vẫn bị kích hoạt nhầm hoặc giật lag.
- **Kiến trúc chuẩn 4 màn hình của dự án:**
  - `mo_Menu`: Hiện màn hình chính, nút chọn chế độ, ẩn toàn bộ nhân vật trò chơi/tổng kết.
  - `mo_HuongDan`: Hiện luật chơi ngắn gọn, cách nhập mã thẻ vật lý `C01–C20` và quy tắc an toàn "2 Phải – 4 Không".
  - `mo_Game` / `mo_AI`: Khởi chạy lõi tình huống Game Offline (hoặc lõi kiểm định AI Online), reset biến đếm, hiển thị thanh tiến trình.
  - `mo_TongKet`: Ẩn nhân vật màn chơi, hiện tổng điểm, phiếu đánh giá năng lực phòng vệ số, thống kê số câu đúng và nút "Chơi lại".
- **Mẹo an toàn:** Khi nhân vật nhận tin nhắn chuyển màn hình khác, gọi `stop [other scripts in sprite]` trước khi `hide` để dừng sạch mọi vòng lặp thừa.

### 2. Tổ chức dữ liệu khoa học bằng Danh sách song song (`Lists`)
- Dùng **4 danh sách song song** cùng chỉ số dòng `i` (từ `1` đến `length of ds_CauHoi`):
  - `ds_MaThe`: Mã 20 thẻ vật lý `C01` đến `C20` *(quy ước tách biệt hoàn toàn với mã Test Set `TS01–TS30` để tránh nhầm lẫn! Phân bổ đều 3 nhãn: 6 `An_toan`, 7 `Lua_dao_Tai_chinh`, 7 `Lua_dao_Game_Link`)*.
  - `ds_CauHoi`: Nội dung tình huống song ngữ Việt–Anh của 20 thẻ bài (và kho câu mở rộng).
  - `ds_NhanDung`: Đáp án chuẩn (`An_toan`, `Lua_dao_Tai_chinh`, `Lua_dao_Game_Link`).
  - `ds_GiaiThich`: Lời khuyên ngắn 1–2 dòng giải thích vì sao an toàn hay lừa đảo.
- **Lợi ích khi thi Bảng D2 (150 phút):** Có thể nhập nhanh 15–20 mục từ file `.txt` vào List (click chuột phải vào List trên sân khấu → `import`), **không làm phá vỡ mã nguồn**.

### 3. Đóng gói thuật toán bằng Hàm con (`My Blocks`)
- Tách các đoạn lệnh lặp lại thành khối tự định nghĩa có tiền tố `ham_`:
  - `ham_ResetHeThong`: Đặt lại điểm = 0, lượt = 1, xóa danh sách lịch sử tạm (`ds_LichSu`), ẩn biến kỹ thuật.
  - `ham_KiemTraRong (chuoi)`: Kiểm tra chuỗi rỗng **và** chuỗi chỉ toàn khoảng trắng `"   "` (bật *Run without screen refresh* để duyệt từng ký tự cực nhanh).
  - `ham_HienCauHoi (chiSo)`: Hiển thị câu hỏi thứ `chiSo` và đồng bộ âm thanh/hình ảnh.
  - `ham_ChamDiem (luaChon) (dapAn)`: Cộng điểm, phát âm thanh Đúng/Sai, cập nhật chuỗi thắng (`combo`).

### 4. Kiểm soát lỗi đầu vào & chống phá dữ liệu gốc (Defensive Scratch)
*(Trực tiếp ăn điểm tiêu chí "Tính đúng và hoàn thiện" & "Tính nghiêm túc, bài bản" trong KH 6073)*
1. **Chặn cả đầu vào rỗng lẫn chuỗi toàn dấu cách bằng `ham_KiemTraRong`:**
   ```text
   định nghĩa ham_KiemTraRong (chuoi)   [Bật: Run without screen refresh]
       đặt [bien_HopLe] thành [0]
       đặt [bien_i] thành [1]
       lặp lại (độ dài của (chuoi)) lần
           nếu <không phải <(ký tự thứ (bien_i) của (chuoi)) = [ ]>> thì
               đặt [bien_HopLe] thành [1]
           hết
           thay đổi [bien_i] một lượng (1)
       hết

   // Khi hỏi người chơi:
   đặt [bien_HopLe] thành [0]
   lặp lại cho đến khi <(bien_HopLe) = [1]>
       hỏi [Nhập tin nhắn cần kiểm tra (hoặc mã thẻ C01–C20):] và đợi
       ham_KiemTraRong (trả lời)
       nếu <(bien_HopLe) = [0]> thì
           nói [Bạn chưa nhập nội dung hợp lệ! Vui lòng gõ tin nhắn hoặc mã thẻ C01–C20.] trong (2) giây
       hết
   hết
   ```
2. **Chặn bấm nút liên tiếp (Debounce):** Dùng biến cờ `bien_DangXuLy` (`0` = sẵn sàng, `1` = đang chạy hiệu ứng). Khi bấm nút mà `bien_DangXuLy = 1` thì bỏ qua, tránh cộng điểm 2 lần hoặc nhảy cóc 2 câu.
3. **Không xóa/sửa danh sách gốc:** Không dùng `delete (1) of ds_CauHoi` trực tiếp trên danh sách gốc; hãy tạo danh sách chỉ số tạm `ds_ThuTu` hoặc biến `bien_ChiSo` để bấm "Chơi lại" lần 2, lần 3 vẫn nguyên vẹn 100% dữ liệu (đúng yêu cầu *"không làm thay đổi hoặc phá vỡ dữ liệu gốc"* trong KH 6073).

---

## II. Hướng dẫn đóng gói `.sb3` thành `.html` chạy Offline bằng TurboWarp Packager

*(Bắt buộc cho mốc nộp **Bản lõi STEM ngày 08/01/2027** để BGK Vòng loại 08–12/01 chỉ cần bấm đúp file `.html` là chạy ngay không cần mạng, không cần cài Scratch!)*

### Cách 1: Đóng gói nhanh trên web (khi có mạng ở nhà/trường)
1. Lưu dự án Scratch 3 bản Offline về máy: `ChanDoanLuaDao_Offline_v1.sb3` (đảm bảo chế độ Game Offline + mã thẻ `C01–C20` hoạt động 100% không gọi máy chủ ML4K bên ngoài).
2. Truy cập https://packager.turbowarp.org/.
3. Tại **Select Project**: chọn **File** → **Choose File** → chọn file `.sb3`.
4. Thiết lập khuyến nghị:
   - **Page Title:** `Công Cụ Chẩn Đoán Tin Nhắn Lừa Đảo - THCS Lê Hồng Phong`
   - **Loading Screen:** Bật thanh tiến trình, ghi phụ đề *"Đang nạp Công Cụ Chẩn Đoán Tin Nhắn Lừa Đảo (Chạy 100% Offline)..."*
   - **Controls:** Bật nút **Green Flag** và **Fullscreen** để BGK dễ phóng to toàn màn hình.
   - **Stage Size:** Giữ chuẩn `480 × 360` và bật co giãn vừa màn hình.
   - **Environment:** Chọn **`Plain HTML (standalone, works anywhere)`**.
5. Bấm **Package** → tải file `.html` về máy.
6. **Kiểm chứng bắt buộc (Ngắt mạng 100%):** Tắt Wi-Fi / rút dây mạng → bấm đúp mở file `.html` trên cả Chrome và Edge → test 30 giây theo Tem hướng dẫn (Menu → Hướng dẫn → Nhập thẻ C01 → Trả lời → Thử gõ toàn dấu cách → Tổng kết → Chơi lại).

### Cách 2: Đóng gói không cần Internet (TurboWarp Desktop)
- Tải trước **TurboWarp Desktop** tại https://desktop.turbowarp.org/ (bản Windows).
- Trong ứng dụng chọn **File → Package project** — chạy hoàn toàn cục bộ khi ngắt mạng.

### Cách 3 (Bản Chung kết V2.0 • 15/02 → 27/02): Đưa lên điện thoại iPhone & Android dạng Web App (PWA — 0 đồng)
*(Giữ nguyên 100% mã nguồn Scratch 3.0 — KHÔNG cần học ngôn ngữ mới, cài được trên cả iPhone lẫn Android!)*
1. Trong Scratch 3.0, làm các nút bấm đủ to dễ chạm bằng ngón tay (`≥ 44px` tương đương trên màn hình điện thoại) và đảm bảo mọi tương tác đều dùng được bằng chạm màn hình (không phụ thuộc phím mũi tên bàn phím).
2. Đóng gói bằng **TurboWarp Packager**: bật nút **Fullscreen** + **High quality pen** + xuất file **`index.html`** (chế độ `Plain HTML`).
3. Tạo 1 kho lưu trữ công khai miễn phí trên **GitHub Pages** (hoặc Netlify Drop), tải file `index.html` lên để nhận đường link HTTPS cố định (VD: `https://<ten-nhom>.github.io/chan-doan-lua-dao/`).
4. Tạo **Mã QR** trỏ tới link trên, in đặt ngay tại bàn trưng bày Ngày hội STEM `27/02`:
   - **Trên iPhone (Safari):** Quét QR → bấm nút **Chia sẻ (Share)** → chọn **"Thêm vào màn hình chính (Add to Home Screen)"** → hiện Icon App riêng mở toàn màn hình!
   - **Trên Android (Chrome):** Quét QR → bấm dấu **3 chấm** → chọn **"Thêm vào màn hình chính / Cài đặt ứng dụng"** → mở chạy mượt y như App thật!
5. **Tách vai trò thông minh trên điện thoại:** Bản đóng gói chạy **Offline 100%** (bộ lọc Dấu hiệu đỏ + 20 Hồ sơ C01–C20 + đọc cảnh báo TTS), đồng thời đặt 1 mã QR/nút mở nhanh **Trạm AI ML4K trên trình duyệt điện thoại** khi cần quét tin nhắn khó có kết nối 4G/Wi-Fi.

---

## III. 4 Tiêu chí chấm điểm Bảng D2 theo Kế hoạch 6073/KH-UBND

Theo **Kế hoạch số 6073/KH-UBND ngày 09/12/2026 của UBND phường Hải Châu** (trang 3), thời gian thi Bảng D2 là **150 phút** (ngắt kết nối mạng tại THCS Nguyễn Huệ), khuyến khích sử dụng Scratch, đánh giá theo 4 tiêu chí chung *(ghi chú: khung quy đổi `35 – 25 – 25 – 15 = 100 điểm` bên dưới là thang tự chấm luyện tập để học sinh phân bổ thời gian hợp lý; tỷ trọng điểm chính thức do Hội đồng Giám khảo quyết định)*:

| STT | Tiêu chí chính thức (KH 6073) | Khung tự chấm (100đ) | Điểm cần đạt để nổi bật |
|---|---|---|---|
| 1 | **Tính đúng và hoàn thiện** | **35 điểm** | Đủ mọi yêu cầu đề bài; chạy ổn định, không treo; dễ dùng; chặn được đầu vào rỗng/khoảng trắng & bấm nhầm. |
| 2 | **Tính sáng tạo** | **25 điểm** | Có giải pháp/tính năng mới vượt yêu cầu gốc; thuật toán gọn thông minh; bổ sung âm thanh, đồ họa, thống kê hữu ích. |
| 3 | **Tính nghiêm túc, bài bản** | **25 điểm** | Cấu trúc màn hình rõ ràng (`Broadcast`); đặt tên biến/List/hàm hợp lý (`ds_`, `ham_`, `bien_`); lệnh gọn không dư thừa; **không phá vỡ dữ liệu gốc**. |
| 4 | **Tính thẩm mĩ** | **15 điểm** | Giao diện trực quan, chữ rõ dễ đọc, bố cục cân đối, màu sắc hài hòa, không rườm rà gây rối mắt người dùng. |
