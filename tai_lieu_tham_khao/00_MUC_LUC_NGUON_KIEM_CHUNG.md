# MỤC LỤC NGUỒN TÀI LIỆU ĐÃ KIỂM CHỨNG — DỰ ÁN "CÔNG CỤ CHẨN ĐOÁN TIN NHẮN LỪA ĐẢO" & LUYỆN THI BẢNG D2

- **Đơn vị thực hiện:** Nhóm học sinh THCS & GVHD — Trường THCS Lê Hồng Phong, phường Hải Châu, TP. Đà Nẵng.
- **Ngày kiểm chứng liên kết (HTTP 200 OK):** 12/12/2026.
- **Định hướng chuyên môn:** STEM – AI – Năng lực số (**CV 2368/KH-SGDĐT** ngày 22/5/2026; **CV 4135/UBND-PVHXH** ngày 09/9/2026), Tiếng Anh là ngôn ngữ thứ hai (**CV 734/PVHXH-GDĐT** ngày 16/9/2026), **KH 51/KH-THCSLHP** (07/10/2026), Thể lệ Cuộc thi làm sản phẩm STEM (**KH 132/KH-THCSLHP** ngày 27/11/2026), Quy trình 5 hoạt động STEM (CV 3089/BGDĐT-GDTrH), và Thể lệ Hội thi Tin học trẻ phường Hải Châu lần thứ II (**KH 6073/KH-UBND** ngày 09/12/2026).

---

## I. Tài liệu tóm tắt Markdown trong thư mục `tai_lieu_tham_khao/`

| STT | Tệp tài liệu | Nội dung trọng tâm |
|---|---|---|
| 1 | [01_ML4K_va_Sach_Dale_Lane.md](./01_ML4K_va_Sach_Dale_Lane.md) | Quy trình 4 bước Machine Learning for Kids (Text), lưu trữ trình duyệt vs Cloud API key, khối lệnh `recognise text` & `confidence`, tóm tắt sách Dale Lane (làm sạch dữ liệu, nạp riêng câu VN/EN, xử lý ngưỡng `< 60%`, Test Set độc lập `TS01–TS30`). |
| 2 | [02_Scratch3_D2_va_TurboWarp_Offline.md](./02_Scratch3_D2_va_TurboWarp_Offline.md) | Kỹ thuật Scratch 3 chuẩn thi Bảng D2 (Jon Woodcock & Bùi Việt Hà): `Broadcast`, `Lists`, `My Blocks`, hàm `ham_KiemTraRong` chặn rỗng & toàn dấu cách; hướng dẫn đóng gói TurboWarp `.sb3` → `.html` Offline; 4 tiêu chí chấm Bảng D2 theo KH 6073. |
| 3 | [03_An_Toan_Mang_Va_Bo_Du_Lieu_90_Cau.md](./03_An_Toan_Mang_Va_Bo_Du_Lieu_90_Cau.md) | Tổng hợp Cẩm nang phòng chống lừa đảo trực tuyến (Cục ATTT – Bộ TT&TT ban hành 2023; từ 03/2025 chức năng quản lý ATTT & cổng `tinnhiemmang.vn` chuyển về Bộ Công an – Cục A05) & tài liệu UNICEF Việt Nam; quy tắc gán nhãn chuẩn hóa + **90 câu song ngữ Việt–Anh** (30/nhãn, 0 trùng lặp) + **30 câu Test Set độc lập (`TS01–TS30`)**. |
| 4 | [04_Quy_Trinh_5_Hoat_Dong_STEM_va_PrePostTest.md](./04_Quy_Trinh_5_Hoat_Dong_STEM_va_PrePostTest.md) | Khung 5 hoạt động thiết kế kỹ thuật STEM (CV 3089/BGDĐT-GDTrH) phân tách rõ bản Vòng loại (08/01) vs Chung kết (27/02), bộ khảo sát Pre/Post-test 10 câu (trung lập, đủ 4 phương án A–D) và 5 câu hỏi xoáy BGK. |

---

## II. File PDF mở & Văn bản chính thức lưu cục bộ (`tai_lieu_tham_khao/pdf_mo/`)

1. **[132.KH.THCSLHP.27.11.2026.signed.signed.pdf](./pdf_mo/132.KH.THCSLHP.27.11.2026.signed.signed.pdf)** (6 trang, ký ngày 27/11/2026) — **Kế hoạch số 132/KH-THCSLHP của Trường THCS Lê Hồng Phong** về Cuộc thi làm sản phẩm STEM năm học 2026–2027 (4 lĩnh vực, 5 tiêu chí chấm `25–25–25–15–10%`, quy định 02 bản thuyết minh bấm góc, mốc `08/01`, `08–12/01`, `15/01–15/02`, Chung kết `27/02/2027`).
2. **[ML4K_worksheet-smartclassroom.pdf](./pdf_mo/ML4K_worksheet-smartclassroom.pdf)** (16 trang) — Hướng dẫn chính cốt lõi cho dự án: phân loại văn bản (`Text`), so sánh lập trình luật cứng với Học máy và xử lý ngưỡng độ tin cậy (`confidence score`) trong **Scratch 3**.
3. **[ML4K_worksheet-makemehappy.pdf](./pdf_mo/ML4K_worksheet-makemehappy.pdf)** (14 trang) — Hướng dẫn khởi đầu tạo dự án phân loại văn bản (`Text`), tạo nhãn, nạp ví dụ, bấm Train và dùng khối `recognise text ... (label)` trong **Scratch 3**.
4. **[ML4K_worksheet-phishing.pdf](./pdf_mo/ML4K_worksheet-phishing.pdf)** (15 trang, cập nhật 21/05/2024) — Tài liệu tham khảo khái niệm **Phishing** và cách phân tích cấu trúc URL giả mạo *(lưu ý: bản gốc dùng bài toán `Recognising numbers` + Decision Tree trên Python; nhóm kế thừa kiến thức nền an toàn mạng để chuyển sang bài toán phân loại văn bản `Text` song ngữ trên Scratch 3)*.

---

## III. Danh sách liên kết Internet đã kiểm chứng còn sống (HTTP 200 OK)

### Nhóm 1: Machine Learning for Kids (ML4K) & Sách Dale Lane
- Trang chủ ML4K chính thức: https://machinelearningforkids.co.uk/ *(HTTP 200)*
- Thư viện phiếu bài tập ML4K: https://machinelearningforkids.co.uk/#!/worksheets *(HTTP 200)*
- Kinh nghiệm triển khai & xử lý ngưỡng Confidence (Dale Lane): https://machinelearningforkids.co.uk/stories/ *(HTTP 200)*
- Kho tài liệu PDF mở chính thức trên GitHub: https://github.com/IBM/taxinomitis-docs/tree/master/project-worksheets/pdf *(HTTP 200)*
- Trang thông tin sách *Machine Learning for Kids* (Dale Lane, No Starch Press / Penguin Random House): https://www.penguinrandomhouse.com/books/653412/machine-learning-for-kids-by-dale-lane/ *(HTTP 200)*
- Blog kỹ thuật của tác giả Dale Lane: https://dalelane.co.uk/blog/ *(HTTP 200)*

### Nhóm 2: Scratch 3.0 & TurboWarp Packager Offline
- Nền tảng Scratch 3 chính thức (MIT): https://scratch.mit.edu/ *(HTTP 200)*
- Scratch Wiki — Khối phát tin `Broadcast`: https://en.scratch-wiki.info/wiki/Broadcast *(HTTP 200)*
- Scratch Wiki — Danh sách `List`: https://en.scratch-wiki.info/wiki/List *(HTTP 200)*
- Scratch Wiki — Hàm con `My Blocks`: https://en.scratch-wiki.info/wiki/My_Blocks *(HTTP 200)*
- Sách *Coding Games in Scratch* (Jon Woodcock, NXB DK): https://www.dk.com/us/book/9781465477330-coding-games-in-scratch/ *(HTTP 200)*
- Công cụ đóng gói TurboWarp Packager: https://packager.turbowarp.org/ *(HTTP 200)*
- Tài liệu chính thức TurboWarp Packager: https://docs.turbowarp.org/packager *(HTTP 200)*
- Hướng dẫn đóng gói & chạy Offline của TurboWarp: https://docs.turbowarp.org/packager/offline *(HTTP 200)*
- Bản cài đặt TurboWarp Desktop (dùng khi không có mạng): https://desktop.turbowarp.org/ *(HTTP 200)*

### Nhóm 3: An toàn mạng, Phòng chống lừa đảo & Bảo vệ trẻ em
- Cổng Tín nhiệm mạng (hệ thống ATTT quốc gia — từ 03/2025 thuộc Bộ Công an / Cục A05): https://tinnhiemmang.vn/ *(HTTP 200)*
- Công cụ tra cứu Website lừa đảo: https://tinnhiemmang.vn/website-lua-dao *(HTTP 200)*
- Trung tâm Ứng cứu khẩn cấp không gian mạng Việt Nam (VNCERT/CC): https://vncert.vn/ *(HTTP 200)*
- Cổng thông tin Bộ Công an (cảnh báo lừa đảo công nghệ cao): https://bocongan.gov.vn/ *(HTTP 200)*
- Dự án cộng đồng Chống Lừa Đảo Việt Nam: https://chongluadao.vn/ *(HTTP 200)*
- UNICEF Việt Nam (trang chủ tiếng Việt): https://www.unicef.org/vietnam/vi *(HTTP 200)*
- UNICEF Việt Nam — Chuyên mục Bảo vệ trẻ em (an toàn trên môi trường mạng): https://www.unicef.org/vietnam/vi/bao-ve-tre-em *(HTTP 200)*

### Nhóm 4: Văn bản pháp quy & Giáo dục STEM
- Cổng thông tin Bộ Giáo dục và Đào tạo (CT GDPT 2018 & CV 3089/BGDĐT-GDTrH): https://moet.gov.vn/ *(HTTP 200)*
- Văn bản nội bộ: *Kế hoạch số 6073/KH-UBND ngày 09/12/2026 của UBND phường Hải Châu về Tổ chức Hội thi Tin học trẻ phường Hải Châu lần thứ II, năm 2026*.
