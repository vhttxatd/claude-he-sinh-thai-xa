---
name: "phong-cach-lanh-dao"
description: "Hồ sơ phong cách soạn thảo cá nhân của từng lãnh đạo/cán bộ ký duyệt xã {{co_quan.dia_danh}} (cách hành văn, từ ngữ thường dùng, cách chia cấu trúc). Dùng khi người dùng soạn văn bản (công văn, phiếu trình, báo cáo, kế hoạch...) \"theo phong cách/văn phong của chị Như\", \"soạn cho [tên lãnh đạo] ký\", \"áp dụng văn phong Như\", hoặc khi người dùng gửi cặp bản soạn và bản lãnh đạo sửa để \"cập nhật phong cách\". CHỈ quy định văn phong; thể thức, font, lề do skill `the-thuc-van-ban` quy định.\n"
---

> **META** · cap_nhat: 2026-10-21 · nguon_su_that: quyết định của người dùng; cặp văn bản V1/V2 Công văn Ngày hội CĐS lần 2 (09/10/2026) · ra_soat_lai: 2027-04-12 · rui_ro: trung

# Skill: Phong cách soạn thảo theo lãnh đạo

Tuân theo 4 nguyên tắc vận hành trong tao-skill.

## PHẠM VI
- Skill này chỉ chứa **văn phong và cách chia ý** của từng người. KHÔNG chứa thể thức (font, lề, bảng, chữ ký) - việc đó thuộc `the-thuc-van-ban`. KHÔNG chứa quy tắc chống "giọng máy" chung - việc đó thuộc `quy-tac-chung/data/quy-tac-soan-thao.md` mục 4.
- Hồ sơ nằm ở `profiles/`, mỗi người 1 file. Chỉ đọc file của người liên quan, không đọc cả thư mục.

## MỤC LỤC HỒ SƠ
| Người | File | Chức danh | Số mẫu | Độ tin cậy |
|---|---|---|---|---|
| {{lanh_dao.phoPhongVHXH}} | `profiles/le-quynh-nhu.md` | Phó Trưởng phòng Văn hóa - Xã hội | 1 cặp | Thấp - trung bình |
| Thiện (họ đầy đủ chờ bổ sung) | `profiles/vp-thien.md` | Văn phòng HĐND và UBND xã, rà soát trước khi trình ký | 2 mẫu | Thấp |
| {{lanh_dao.pctVHXH}} | (chưa có) | Phó Chủ tịch UBND xã | 0 - BC tuần 13 xác định là Văn phòng sửa, ghi vào hồ sơ Thiện | - |

## BƯỚC 1 - SOẠN THEO PHONG CÁCH
1. Xác định ai là người duyệt/ký và loại văn bản. Chưa rõ thì hỏi.
2. Đọc đúng file hồ sơ của người đó. Chưa có hồ sơ thì nói rõ, soạn theo chuẩn chung, và gợi ý chạy Bước 2 sau khi có bản sửa.
3. Áp dụng quy tắc theo thứ tự: Kính gửi → Căn cứ → Cấu trúc → Từ ngữ → Kết/đầu mối.
4. Nếu quy tắc xung đột với thể thức mẫu (ví dụ Phiếu trình cố định "xem xét, ban hành"), **thể thức thắng**, báo người dùng 1 dòng.
5. Hồ sơ độ tin cậy thấp thì áp dụng vừa phải và nêu rõ "đã áp dụng quy tắc X, Y" để người dùng duyệt.

## BƯỚC 2 - CẬP NHẬT / LẬP HỒ SƠ MỚI (khi người dùng gửi cặp văn bản hoặc đổi lãnh đạo)
1. Nhận cặp: bản người dùng soạn và bản lãnh đạo sửa (cùng một văn bản).
2. So sánh theo khung 5 mục: Kính gửi - Căn cứ - Cấu trúc - Từ ngữ - Kết/đầu mối.
3. Tách **khác biệt có chủ đích** (phong cách) khỏi **lỗi sót** (lặp từ, thiếu đơn vị, lệch thời hạn, thiếu căn cứ). Chỉ phong cách mới ghi vào hồ sơ. Có điểm không chắc thì hỏi người dùng.
4. Mỗi quy tắc ghi kèm số mẫu đã thấy. Quy tắc lặp lại từ 3 mẫu trở lên mới coi là ổn định; dưới 3 mẫu ghi "giả thuyết".
5. Quy tắc nào lần sau không lặp lại thì chuyển sang mục "không còn áp dụng", không xóa lặng lẽ.
6. Cập nhật dòng `cap_nhat` và bảng MỤC LỤC ở trên.

## ĐẠT KHI (Definition of Done)
- Đã nêu rõ hồ sơ nào được áp dụng và các quy tắc đã dùng.
- Không ghi lỗi sót thành phong cách.
- Không chép thông số thể thức vào hồ sơ.
- Mỗi hồ sơ có dòng META và ghi số mẫu.

## TUYỆT ĐỐI KHÔNG
- Không suy diễn phong cách của người này sang người khác.
- Không viết lại nguyên văn bản của người dùng khi chỉ cần chỉnh một đoạn (nguyên tắc sửa như phẫu thuật).
- Không lưu nội dung hồ sơ vào bộ nhớ Claude; bộ nhớ chỉ giữ 1 dòng trỏ tới skill này.
