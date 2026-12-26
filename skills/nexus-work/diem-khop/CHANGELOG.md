# CHANGELOG - Bộ chấm điểm khớp và mẫu xử lý

Mỗi mục: phiên bản, ngày, đổi gì, vì sao, AI đang dùng bản cũ cần làm gì.

## v1.0.0 - 2026-12-25

**Đổi gì**

- Công thức điểm khớp lưu trữ: Drive 35 + Notion 35 + cấp kho Nexus 30. Miễn Notion cho VB từ khi Notion ngừng ghi, cho giấy mời và VB nội bộ.
- Công thức điểm khớp xử lý theo bằng chứng (100/50/25/0). Chưa thấy chuỗi thì tính 0 (phương án 1).
- Điểm nhóm = 50 + (TB − 50) × min(1, n/10), bỏ sàn 50 của bản thử nghiệm.
- Ngưỡng tự xử lý QT-NG01: chỉ lưu ≥ 80, dự thảo ≥ 90; cần ≥ 20 thẻ và ≥ 3 chuỗi người dùng đánh Đúng; chạy thử 10 VB đầu.
- Dấu Đúng/Sai của người dùng ở tab `5_XacNhanChuoi` ưu tiên cao nhất. Khóa điểm thẻ theo id thẻ, vì có mã thẻ trùng.
- Bước chấm theo nội dung chuỗi (đọc VB đến và VB trả lời), ghi tab `6_KhopNoiDung`. Có quan hệ `tien_than` và `xu_ly_tiep`.
- Hồ sơ mẫu dự thảo theo nhóm (doc `lua_chon/ho_so_mau`) và quy trình dự thảo tự động.
- Mô hình 3 lớp lưu trữ: đang làm / Brain2 / repo này.
- Tên đơn vị: Phòng Kinh tế giải thể từ 01/10/2026, thay bằng Phòng Tài chính - Kế hoạch và Phòng Hạ tầng; mẫu cũ ghi "Phòng Kinh tế" thì tự sửa, không hỏi lại.

**Vì sao**

- Bản thử nghiệm chấm theo số, ngày và trích yếu cắt 80 ký tự, nên ghép sai nhiều.
- Đợt đọc nội dung đầu tiên (44 chuỗi, 21 nhóm) cho thấy 18/41 cặp ghép sai, và nhiều VB xếp "chỉ để biết" thực tế có việc phải làm.

**AI đang dùng bản cũ cần làm gì**

1. Thay công thức cũ ("50 + min(1,n/10) × 45 × tỷ lệ thẻ có chuỗi") bằng công thức mục 3 README. Giữ lại điểm cũ ở trường `diem_cu_*` để đối chiếu.
2. Đổi khóa `diem_the_khop` từ mã thẻ sang id thẻ.
3. Thêm tab `6_KhopNoiDung` và doc `ho_so_mau`.
4. Ghi số phiên bản hệ thống `1.0.0` ở đầu Sheet và trong NexusWork.
5. Rà các hồ sơ mẫu đang có, đổi "Phòng Kinh tế" sang phòng mới đúng việc.
6. Chưa đưa mẫu nào lên Brain2 cho đến khi có nhóm đạt điều kiện mục 2 README.
