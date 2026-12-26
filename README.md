# claude-he-sinh-thai-xa

Bộ skill Claude dùng chung cho cán bộ cấp xã: thể thức văn bản hành chính, quy trình xử lý văn bản đến, báo cáo, mua sắm, chuyển đổi số, cùng khung kho nhân sự theo thời gian.

**Nguyên tắc:** mọi thông tin về người dùng, cơ quan, lãnh đạo, kho dữ liệu đều là biến `{{...}}`, khai báo một chỗ trong `skills/quy-tac-chung/cau-hinh/khai-bao.json` (riêng tư, mẫu `mau.json`). Lãnh đạo chọn theo ngày ký văn bản.

| Thư mục | Nội dung |
|---|---|
| `skills/` | Các skill (thể thức: `the-thuc-van-ban`, quy tắc chung: `quy-tac-chung`, ...) |
| `skills/quy-tac-chung/cau-hinh/` | File khai báo mẫu + quy tắc biến theo thời gian |
| `quy-trinh/` | Kiểm tra cập nhật hằng tháng, quy trình đưa bản sửa lên repo |
| `dia-phuong/` | Danh sách dữ liệu địa phương mỗi xã tự điền |
| `schema/` | Cấu trúc kho dữ liệu (không có dữ liệu) |
| `huong-dan/` | Hướng dẫn nhân bản |
| `VERSION`, `CHANGELOG.md` | Phiên bản và nhật ký thay đổi |

Bắt đầu: `huong-dan/README.md`.
