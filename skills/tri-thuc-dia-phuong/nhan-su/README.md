# Kho nhân sự theo thời gian

Mỗi địa phương một file `<ma-xa>.json`. Trường `kho_nhan_su` trong `quy-tac-chung/cau-hinh/khai-bao.json` trỏ về file của mình.

| Khối | Dùng cho | Ghi chú |
|---|---|---|
| `chuc_danh_ky` | Người ký văn bản theo khoá (`chuTich`, `truongPhongVHXH`, `chuTriChiBoVHXH`...) | Code thể thức đọc khối này |
| `don_vi` | Đơn vị ban hành VB, có hiệu lực theo ngày | Đơn vị giải thể: điền `den_ngay`, không xoá |
| `can_bo` | Lãnh đạo, trưởng/phó đơn vị, hiệu trưởng, trưởng ấp | Tra cứu khi soạn Kính gửi, Nơi nhận, phân công |
| `nguoi_phat_ngon` | Theo quy chế phát ngôn | Mặc định Chủ tịch UBND xã; luôn nhắc người dùng cung cấp văn bản chính thức để xác nhận |

## Quy tắc
- `tu_ngay` / `den_ngay`: `YYYY-MM-DD`, `null` = chưa rõ (mở). Chọn theo ngày ký/ban hành VB.
- Trùng hoặc thiếu người cho một chức danh tại một ngày → hỏi người dùng, không tự chọn.
- Một người có thể có nhiều dòng (chuyển đơn vị): giữ cả dòng cũ có `den_ngay`.
- **Chỉ ghi SĐT/email công vụ**. Không ghi số di động cá nhân, CCCD, ngày sinh.

## Cập nhật từ Nexus (nếu dùng Nexus/Supabase)
```sql
select p.ho_ten, p.chuc_vu, d.ma_don_vi, p.mail_cv      -- KHÔNG lấy p.dien_thoai
from profiles p left join don_vi d on d.id = p.don_vi_id
where coalesce(p.is_demo,false) = false and p.trang_thai = 'dang_hoat_dong'
  and (p.chuc_vu ilike any (array['%trưởng%','%phó%','%chủ tịch%','%bí thư%','%giám đốc%','%hiệu trưởng%','%chánh%']))
order by d.thu_tu nulls last, p.ho_ten;
```
So kết quả với file: người mới → thêm dòng `tu_ngay` = ngày quyết định; người thôi → điền `den_ngay`. Đưa bảng thay đổi cho người dùng duyệt trước khi ghi.
