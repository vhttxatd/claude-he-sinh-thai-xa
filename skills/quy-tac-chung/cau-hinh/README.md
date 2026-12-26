# Cấu hình người dùng — khai báo một chỗ, mọi skill dùng chung

| File | Nội dung | Công khai? |
|---|---|---|
| `mau.json` | Khung trống, chỉ tên trường | Có |
| `khai-bao.json` | Giá trị thật: người dùng, cơ quan, ID kho (Notion, Drive, Supabase) | **Không** — riêng từng tài khoản |
| `tri-thuc-dia-phuong/nhan-su/<ma-xa>.json` | Lãnh đạo, cán bộ, đơn vị theo thời gian | Có (chỉ SĐT/email công vụ) |

## Biến trong skill
Viết `{{nhom.truong}}`, vd `{{co_quan.ten_day_du}}`, `{{nguoi_dung.ho_ten}}`,
`{{kho.notion_qlvb}}`, `{{lanh_dao.truongPhongVHXH}}`. Code (thể thức văn bản) đọc
qua `the-thuc-van-ban/templates/config/doc-khai-bao.js`.

## Quy tắc giá trị theo thời gian
1. Mỗi người/đơn vị có `tu_ngay`, `den_ngay` (YYYY-MM-DD; `null` = chưa rõ/mở).
2. Chọn theo **ngày ký hoặc ngày ban hành văn bản**; không có ngày thì lấy hôm nay.
3. Không ai khớp, hoặc 2 người cùng khớp → **hỏi người dùng** hoặc lấy người ký thực tế;
   code báo lỗi `[khai-bao] ...`, không tự chọn.
4. Người thôi giữ chức: **điền `den_ngay`, không xoá** (giữ lịch sử để làm lại VB cũ).
5. Ví dụ: Trưởng phòng A từ 2026-07-01 đến 2026-09-30, Trưởng phòng B từ 2026-10-01 (den_ngay null).

## Tìm file khai báo (thứ tự)
`KHAI_BAO_PATH` → `<gốc skill>/quy-tac-chung/cau-hinh/khai-bao.json` → `<gốc>/cau-hinh/khai-bao.json`
→ `<skill>/cau-hinh/khai-bao.json`. Kho nhân sự: `NHAN_SU_PATH` hoặc đường dẫn `kho_nhan_su` tính từ gốc.

## Khi cài skill vào tài khoản Claude
Tải kèm `quy-tac-chung/cau-hinh/khai-bao.json` và `tri-thuc-dia-phuong/nhan-su/` cùng các
skill, cùng một thư mục gốc; thiếu file thì skill thể thức báo lỗi rõ ràng thay vì in sai tên.
