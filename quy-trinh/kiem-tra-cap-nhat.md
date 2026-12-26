# Kiểm tra và đề xuất cập nhật (cho AI ở tài khoản nhân bản)

**Khi nào:** mỗi tháng một lần (ngày đầu tháng hoặc phiên làm việc đầu tiên trong tháng), và bất cứ khi nào người dùng hỏi "có bản mới không / kiểm tra cập nhật".

**Các bước (chỉ đọc cho tới bước 5):**
1. Đọc `phien_ban_repo_cong_khai` trong `quy-tac-chung/cau-hinh/khai-bao.json` của người dùng.
2. Đọc `VERSION` và `CHANGELOG.md` mới nhất trên nhánh `main` của repo công khai.
3. Bằng nhau → báo một dòng "đang dùng bản mới nhất x.y.z". Dừng.
4. Khác → liệt kê các mục CHANGELOG mới hơn: phiên bản, ngày, phần sửa, file khai báo có phải sửa không (đổi số đầu x).
5. Đề xuất cách áp dụng từng mục (thay file skill nào, có ghi đè chỗ người dùng đã tự sửa không). **Chỉ áp dụng khi người dùng đồng ý**, từng mục.
6. Sau khi áp dụng: cập nhật `phien_ban_repo_cong_khai`, ghi một dòng nhật ký (ngày, phiên bản, mục đã áp/bỏ qua).

**Không bao giờ:** tự ghi đè `khai-bao.json`, kho nhân sự của địa phương, hoặc dữ liệu riêng; đưa dữ liệu riêng của người dùng lên repo công khai.

# Quy trình cho người duy trì repo (khi sửa skill gốc)
1. Người duy trì báo "đã sửa skill X" (hoặc AI so định kỳ bản đang chạy với repo riêng).
2. AI phân tích phần sửa: thuộc phần dùng chung (quy trình, thể thức, mẫu trống, khung) hay dữ liệu riêng.
3. Phần dùng chung: thay tên người/cơ quan/ID bằng biến, quét không còn dữ liệu riêng (SĐT di động, ID kho, token).
4. Mở PR (đề nghị gộp) vào repo công khai: sửa file + tăng `VERSION` + thêm mục `CHANGELOG.md`. Người duy trì duyệt rồi mới gộp.
