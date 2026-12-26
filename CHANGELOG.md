# Nhật ký thay đổi

Mỗi lần cập nhật: tăng `VERSION` và thêm một mục ở đầu file. Định dạng: `## [phiên bản] - YYYY-MM-DD`, rồi các dòng `- Phần sửa: nội dung, ảnh hưởng gì cho người đang dùng`.
Quy ước số: `x.y.z` — x đổi cấu trúc file khai báo (phải sửa khai-bao.json), y thêm/sửa quy trình hoặc thể thức, z sửa lỗi nhỏ.

## [1.1.1] - 2026-12-26
- File khai báo mẫu: thêm `kho.drive_goc` (thư mục Drive gốc lưu văn bản) và `kho.sheet_the_vb` (Google Sheet kho thẻ văn bản), kèm ghi chú cách lấy ID. Người đang dùng: thêm 2 trường này vào `khai-bao.json` của mình nếu dùng 2 kho đó; không bắt buộc.
- Hướng dẫn 7 giai đoạn (B2.4): chỉ rõ ghi 2 ID vào 2 trường mới.

## [1.1.0] - 2026-12-26
- Hướng dẫn: thêm `huong-dan/huong-dan-7-giai-doan.md` (GĐ0 kiểm kê đến GĐ6 Nexus, mỗi giai đoạn có mục tiêu, bước Làm gì / Kiểm tra / Báo cáo, tiêu chí nghiệm thu). GĐ1-GĐ2 dùng `khai-bao.json` và kho nhân sự theo thời gian, không gắn cứng thông tin vào skill; thêm mục kiểm tra cập nhật phiên bản. Không phải sửa `khai-bao.json`.

## [1.0.1] - 2026-12-26
- xin-mail-cong-vu: thêm dòng văn phong, hướng dẫn đọc biến; hậu tố tên mail lấy từ biến mới `co_quan.hau_to_mail` (thêm trường này vào `khai-bao.json`, vd `atdong`).

## [1.0.0] - 2026-12-26
- Khởi tạo: 20 skill dùng biến `{{...}}` thay cho tên người dùng, cơ quan, lãnh đạo, ID kho.
- File khai báo mẫu `skills/quy-tac-chung/cau-hinh/mau.json`; quy tắc chọn người theo ngày ký (`cau-hinh/README.md`).
- Kho nhân sự theo thời gian `skills/tri-thuc-dia-phuong/nhan-su/` (mẫu của một xã, chỉ email công vụ).
- Thể thức văn bản: code docx đọc khai báo, chọn người ký theo ngày; script kiểm tra đọc địa danh từ khai báo.
- Cơ chế kiểm tra cập nhật hằng tháng: `quy-trinh/kiem-tra-cap-nhat.md`.
- Người phát ngôn: mặc định Chủ tịch UBND xã (`nguoi_phat_ngon.mac_dinh_khoa`), AI luôn nhắc người dùng cung cấp văn bản chính thức để xác nhận.
