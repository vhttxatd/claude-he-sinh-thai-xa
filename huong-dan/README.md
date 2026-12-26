# Hướng dẫn nhân bản

Bộ hướng dẫn đầy đủ: [`huong-dan-7-giai-doan.md`](huong-dan-7-giai-doan.md) (GĐ0 kiểm kê → GĐ6 Nexus, kèm kiểm tra cập nhật phiên bản). Claude ở tài khoản mới đọc file này trước, làm lần lượt, dừng xác nhận sau mỗi bước.

Tóm tắt cách bắt đầu:
1. Sao repo này về tài khoản/thư mục riêng của mình.
2. Sao `skills/quy-tac-chung/cau-hinh/mau.json` thành `khai-bao.json`, điền thông tin; tạo kho nhân sự `skills/tri-thuc-dia-phuong/nhan-su/<ma-xa>.json`.
3. Điền các file dữ liệu địa phương (`dia-phuong/README.md`).
4. Tải các skill trong `skills/` vào Claude (cùng thư mục gốc để skill thể thức tìm được file khai báo).
5. Ghi số `VERSION` đang dùng vào `phien_ban_repo_cong_khai`; AI sẽ kiểm tra cập nhật hằng tháng (`quy-trinh/kiem-tra-cap-nhat.md`).
