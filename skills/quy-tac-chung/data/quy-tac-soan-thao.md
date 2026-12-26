# Quy tắc soạn thảo — chi tiết

> **META** · cap_nhat: 2026-10-12 · nguon_su_that: quy ước soạn thảo của người dùng + thể thức trong skill `the-thuc-van-ban` + trang Wikipedia "Signs of AI writing" (đối chiếu 06/10/2026, cho mục 4) · ra_soat_lai: 2027-04-12 · rui_ro: trung (mục 4 thêm 06/10/2026; mục 1.1 thêm 07/10/2026; mục 1-3 bổ sung META 01/9/2026, nội dung CHƯA rà)

> Đọc khi: soạn văn bản hành chính (kế hoạch, công văn, báo cáo, quyết định…).

---

## 1. DẪN CHIẾU VĂN BẢN — THÔNG TIN ĐẦY ĐỦ

Khi cần dẫn chiếu một văn bản mà thiếu bất kỳ thông tin nào trong 4 yếu tố:
**(1) Số/ký hiệu — (2) Ngày ban hành — (3) Cơ quan ban hành — (4) Trích yếu**

Dừng lại, hỏi người dùng ngay:
> "Văn bản [tên] thiếu [thông tin còn thiếu]. Anh/chị cung cấp để tôi điền vào luôn,
> hoặc tôi để trống với dấu [...] để cập nhật sau?"

KHÔNG được tự bịa hoặc để trống mà không báo.
Nếu người dùng chọn để sau: dùng ký hiệu `[...]` thay cho phần thiếu.

**Ví dụ đúng:**
- Đầy đủ: Công văn số 4800/SKHCN-KTSXHS ngày 15 tháng 10 năm 2025 của Sở Khoa học và Công nghệ về kiện toàn Tổ Công nghệ số cộng đồng.
- Thiếu ngày: Công văn số 4800/SKHCN-KTSXHS ngày [...] của Sở Khoa học và Công nghệ về kiện toàn Tổ Công nghệ số cộng đồng.

### 1.1 Link văn bản

Gắn hyperlink vào SỐ ký hiệu ở MỌI lần nhắc văn bản (màu 1F3864, không gạch chân), theo `the-thuc-van-ban/references/noi-dung.md` (người dùng chốt 07/10/2026). Lấy link từ trường `Link` của `Tbl_QLVB_{{co_quan.ma_ngan}}`; chưa có link thì để chữ thường và báo người dùng.

### 1.2 Lần nhắc thứ hai trở đi (người dùng chốt 12/10/2026)

- Lần đầu: ghi đủ 4 yếu tố (số/ký hiệu, ngày, cơ quan ban hành, trích yếu).
- Từ lần thứ hai trong cùng văn bản: ghi số/ký hiệu + ngày ban hành + cơ quan ban hành, bỏ trích yếu. Ví dụ: "Kế hoạch số 3942/KH-UBND ngày 14 tháng 08 năm 2026 của Ủy ban nhân dân xã".
- Nhiều văn bản cùng ngày, cùng cơ quan có thể gộp: "Kế hoạch số 2468/KH-UBND và Kế hoạch số 2469/KH-UBND cùng ngày 11 tháng 06 năm 2026".
- Không rút xuống chỉ còn số/ký hiệu, trừ cụm chung chung như "các Kế hoạch nêu trên".

### 1b. Tên xã trong văn bản (người dùng chốt 12/10/2026) - BẮT BUỘC

- Văn bản phát hành nội bộ trong xã (gửi các cơ quan, đơn vị trong xã): lọc bỏ MỌI cụm "{{co_quan.dia_danh}}" trong phần nội dung, chỉ ghi "xã". Áp dụng cho cơ quan ban hành văn bản dẫn chiếu, trích yếu văn bản dẫn chiếu, tên Ban Chỉ đạo, "trên địa bàn xã", "thuộc Ủy ban nhân dân xã".
- Chỉ giữ "{{co_quan.dia_danh}}" ở phần thể thức bắt buộc: tên cơ quan ở đầu văn bản ("{{co_quan.ban_hanh_dong2}}") và địa danh ("{{co_quan.dia_danh}}, ngày ... tháng ... năm ...").
- Văn bản gửi ra ngoài xã: ghi đủ "xã {{co_quan.dia_danh}}" (xem `TEN_XA` trong `the-thuc-van-ban/templates`).
- Trước khi giao file nội bộ: tìm chuỗi "Thới Đông" trong bản xuất (`pdftotext`), chỉ được còn đúng 2 chỗ thể thức nêu trên (tiêu đề in hoa có thể không khớp chữ thường).

---

## 2. CĂN CỨ BẮT BUỘC TRONG MỌI QUYẾT ĐỊNH

Tất cả Quyết định hành chính (QĐ phê duyệt NV&DT, QĐ phê duyệt KHLCNT, QĐ phê duyệt KQLCNT, và các QĐ khác) đều phải có căn cứ sau làm **căn cứ đầu tiên**:

> Căn cứ Luật Tổ chức chính quyền địa phương số 72/2025/QH16 ngày 15 tháng 6 năm 2025;

Đặt trước tất cả các căn cứ khác (Luật Ngân sách, Nghị định, Nghị quyết...).

---

## 3. QUY TẮC XUẤT FILE — CHI TIẾT

**Nguyên tắc bắt buộc — áp dụng mọi tình huống:**

1. **Chỉ xuất đúng nội dung vừa sửa** — không tự ý xuất thêm file khác
   - Sửa bảng phụ lục → chỉ xuất bảng phụ lục
   - Sửa nội dung kế hoạch → chỉ xuất kế hoạch
   - Sửa công văn → chỉ xuất công văn đó

2. **Hỏi trước khi xuất file lớn** — các trường hợp cần hỏi:
   - Xuất toàn bộ kế hoạch (file nhiều trang)
   - Xuất đồng thời nhiều file cùng lúc
   - Bất kỳ thao tác nào có thể tiêu tốn quota đáng kể

3. **Không tự ý xuất kèm** — ví dụ: sửa skill → không tự động xuất lại file docx; sửa nội dung nhỏ → không xuất lại toàn bộ kế hoạch

4. **Mặc định trao đổi inline** — chỉ tạo file `.docx` khi người dùng yêu cầu rõ ràng (xuất, lưu, tải về…). Khi đang nháp/thảo luận, hiển thị trong chat.

---

### 3.x Ngày tháng ban hành khi xuất bản thảo (người dùng chốt 12/10/2026) - BẮT BUỘC

- Điền sẵn THÁNG ban hành = tháng hiện tại (lấy ngày hệ thống, không đoán) và năm hiện tại.
- Để trống SỐ và NGÀY ban hành; chỉ điền khi văn bản được ký và vào sổ.
- Trong code docx-js: truyền `thang: 'MM'` (ví dụ `'10'`), `nam: 'YYYY'`, `so: ''`, `ngay: ''`.
- Văn bản có ngày ban hành đã định sẵn từ trước (ví dụ ký bổ sung, hồi tố) thì điền theo ngày đó.

---

## 4. VĂN PHONG - chống văn máy móc (khi soạn/sửa nội dung văn bản)

1. Không bịa số liệu, ngày, tên, số/ký hiệu, căn cứ. Thiếu thì làm theo mục 1: hỏi lại, nếu chưa có thì để `[...]`. Căn cứ chưa xác minh hiệu lực thì ghi `[CẦN KIỂM TRA HIỆU LỰC]`.
2. Nhận định phải có số đối chiếu (kỳ trước, cùng kỳ, chỉ tiêu); không có thì chỉ mô tả việc đã làm. Ý kiến, chỉ đạo nêu rõ chủ thể và mốc ("Tại cuộc họp ngày ..., ... thống nhất ...").
3. Vào thẳng việc: không mở bài bằng bối cảnh vĩ mô, không kết đoạn bằng câu tóm tắt lặp ý, không tự thêm mục "định hướng", "thách thức và triển vọng". Mỗi đoạn một thông tin kiểm chứng được (ai, việc gì, bao nhiêu, đến khi nào, vướng ở đâu).
4. Cấm: "nhìn chung / có thể thấy / tóm lại / điều này cho thấy / qua đó khẳng định"; "không chỉ ... mà còn", "không phải ... mà là"; "đóng vai trò quan trọng/then chốt/là", "được xem là" (dùng "là"); "góp phần nâng cao ..." cuối câu; "nhiều ý kiến cho rằng / theo đánh giá chung / dư luận đánh giá cao"; "kết quả đáng khích lệ", "còn một số khó khăn, hạn chế nhất định", "diện mạo khang trang, hiện đại", "giàu tiềm năng"; "trong bối cảnh cách mạng 4.0 ...", "như chúng ta đã biết"; "gắn với / liên quan đến" thay cho quan hệ cụ thể (ghi ai chủ trì, ai phối hợp).
5. Bộ ba tính từ hoặc ba ý song song: tối đa 1 chỗ mỗi văn bản, chỉ khi có đúng 3 ý thật. Thay tính từ bằng số đo ("kịp thời" thành "trong 03 ngày làm việc").
6. Bản giao cuối không có: Markdown, emoji, in đậm giữa câu, tiêu đề in đậm kèm dấu hai chấm, lời nói với người dùng ("Dưới đây là ...", "Hy vọng ..."), mẫu chưa điền, đường dẫn utm_source.
7. Giữ cụm khuôn mẫu hợp lệ ("Căn cứ ...", "Theo đề nghị của ...", "Nơi nhận") và từ giản dị ("là", "có", "có thể"). Không chèn câu cụt hay khẩu ngữ giả để "giống người".
8. Trước khi giao: đối chiếu số, ngày, tên với dữ liệu người dùng cung cấp; quét mục 3 đến 6; liệt kê các `[...]` còn lại. Mục tiêu là văn bản cụ thể, không phải qua mặt trình dò AI (trình dò không chính xác, báo nhầm cả văn người viết).