# Phụ lục và bảng phân công

> **META** · cap_nhat: 2026-10-14 · nguon_su_that: quy ước thể thức văn bản hành chính của xã {{co_quan.dia_danh}}; người dùng chốt 14/10/2026 (bảng không tô màu, căn đều, gộp mục trùng) · ra_soat_lai: 2027-04-14 · rui_ro: trung

> **Code:** biên bản và phụ lục dùng `bangDuLieu()` (`templates/partials/bang-du-lieu.js`), thông số ở `BANG_DU_LIEU` trong `config/config.js`, không tự viết code bảng.

## Khổ giấy phụ lục — tự chọn NGANG / DỌC (chốt 06/10/2026)

`partials/phu-luc.js` → `phuLuc({...})` tự chuyển **khổ NGANG** (section riêng, số trang RESET về 1, trang đầu phụ lục ẩn số) khi:
số cột > 4, HOẶC (số dòng dữ liệu > 4 VÀ có ô dài hơn 120 ký tự). Ngưỡng ở `PHU_LUC` trong config; ép tay bằng `huong:'ngang'|'doc'`.
Bề rộng bảng ngang = 16838 − lề trái − lề phải (lề vẫn theo NĐ 30, không để lề dưới ≈ 0).

**Dòng nhóm (nhóm theo đơn vị chủ trì):** phần tử của `hang` dạng `{ nhom: 'Tên đơn vị' }` → 1 dòng gộp hết cột, KHÔNG nền, chữ đậm, căn trái. STT đánh liên tục toàn bảng.
**MỌI BẢNG KHÔNG TÔ MÀU (người dùng chốt 14/10/2026)** — tiêu đề cột, dòng nhóm, dữ liệu; phân biệt bằng chữ đậm. Không có công tắc bật màu (tham số `coMau` đã bỏ). Cột STT cần tỉ lệ ≥ 900/15500 để "STT" không vỡ dòng.
**Bề rộng:** bảng trong THÂN văn bản bằng đúng `contentWidth(loai)`, không thụt, không nới. `noiRong` chỉ cho PHỤ LỤC nhiều cột số và phải kèm `phuLucNhieuCotSo: true` (thiếu → `bangDuLieu()` ném lỗi). Bảng chật thì chỉnh `tiLeCot` hoặc rút gọn chữ trong ô.

**Dòng cuối bảng (chốt 06/10/2026):** MỌI phụ lục bảng luôn có dòng chữ đậm "ỦY BAN NHÂN DÂN {{co_quan.ban_hanh_dong2}}" ngay dưới bảng, căn phải (`PHU_LUC.dongCuoi`; `phuLuc()` tự thêm, không cần truyền).

## Tiêu đề phụ lục

```
"PHỤ LỤC"                           ← đậm, 14pt, căn giữa
"BẢNG PHÂN CÔNG CHI TIẾT..."        ← đậm, 13pt (26), căn giữa
"(Ban hành kèm theo Kế hoạch số..." ← nghiêng, 12pt (24), căn giữa
"của {{co_quan.ten_day_du}})" ← nghiêng, 12pt (24), căn giữa
```

---

## Bảng phân công — quy tắc định dạng

### Màu sắc và cỡ chữ (người dùng chốt 14/10/2026: không tô màu, cột nội dung căn đều)

| Hàng | Nền | Chữ | Cỡ | Ghi chú |
|---|---|---|---|---|
| Header (tiêu đề cột) | Không nền | Đen, đậm | 13pt (26) | Căn giữa |
| Group row (nhóm nhiệm vụ) | Không nền | Đen, đậm | 13pt (26) | Căn trái |
| Dữ liệu — cột STT | Không nền | Đen thường | 13pt (26) | Căn giữa |
| Dữ liệu — cột nội dung | Không nền | Đen thường | 13pt (26) | **Căn đều 2 bên (JUSTIFIED)** |

### Spacing nội dung ô bảng

```javascript
// Tất cả ô dữ liệu: Before=0pt, After=0pt, Line=Single, KHÔNG indent
spacing: { before: 0, after: 0, line: 240 }
// Không dùng indent (Special: none)

// Cột nội dung: căn đều 2 bên
alignment: AlignmentType.JUSTIFIED

// Cột STT: căn giữa
alignment: AlignmentType.CENTER
```

> **Nguồn:** Paragraph settings — Before/After: 0pt, Line: Single, Special: (none).

### Border và margin

```javascript
const solidBorder = { style: BorderStyle.SINGLE, size: 4, color: "000000" };
margins: { top: 60, bottom: 60, left: 100, right: 100 }
```

### Code

KHÔNG tự viết code bảng — gọi `bangDuLieu()` (`templates/partials/bang-du-lieu.js`); mọi thông số ở `BANG_DU_LIEU` trong config.

### Cấu trúc cột chuẩn (Kế hoạch UBND xã)

**Gợi ý columnWidths (DXA, tổng phải bằng `contentWidth(loai)`):**
```javascript
const colW = [360, 2400, 1200, 1700, 1500, 900, 966];
// STT | Tên nhiệm vụ | Cơ quan chủ trì | Cơ quan phối hợp | Kết quả/Sản phẩm | Thời gian | Ghi chú
```

---

## Viết tắt tên cơ quan trong bảng

**ĐƯỢC** viết tắt tên cơ quan; **KHÔNG ĐƯỢC** viết tắt các từ thông thường (cán bộ, công chức, thủ tục hành chính, cơ sở dữ liệu...).

| Tên đầy đủ | Viết tắt dùng trong bảng |
|---|---|
| Văn phòng Hội đồng nhân dân và Ủy ban nhân dân xã | VP HĐND-UBND |
| Phòng Văn hóa - Xã hội | Phòng VH-XH |
| Phòng Kinh tế | Phòng Kinh tế |
| Trung tâm Phục vụ hành chính công | TT PVHCC |
| Trung tâm Cung ứng dịch vụ công | TT CUDVC |
| Công an xã | Công an xã |
| Trạm Y tế xã | Trạm Y tế |
| Ủy ban Mặt trận Tổ quốc Việt Nam xã | UBMTTQ |
| Tổ Công nghệ số cộng đồng 12 ấp | Tổ CNSCĐ 12 ấp |
| Các đơn vị liên quan | **các đơn vị liên quan** (KHÔNG viết tắt LQ) |
| Các trường học trên địa bàn | Các trường học |
| Xã đoàn (Đoàn TNCS HCM xã) | Xã đoàn |

---

## Quy tắc phân công cơ quan — Kế hoạch UBND xã

> Xem chi tiết tại `quy-tac-chung/data/don-vi-chuc-nang.md`

**KHÔNG** đưa "UBND xã" vào cột phối hợp.
**Ngoại lệ:** "UBND xã" chủ trì khi nhiệm vụ mang tính chỉ đạo liên ngành.

**Thứ tự ưu tiên — Cơ quan chủ trì** (giữ lại từ bản trùng đã gộp 14/10/2026):
1. Phòng chuyên môn (Phòng VH-XH, VP HĐND-UBND...)
2. Đơn vị sự nghiệp (TT PVHCC, TT CUDVC, Trạm Y tế)
3. Công an xã — chủ trì Đề án 06 và ATTT/an ninh mạng
4. Các trường học — chủ trì STEM/STEAM

| Nhóm nhiệm vụ | Chủ trì | Phối hợp chính |
|---|---|---|
| Tuyên truyền, sự kiện đến người dân | TT CUDVC | Phòng VH-XH |
| Xây dựng kế hoạch, tham mưu, chỉ số CĐS | Phòng VH-XH | TT CUDVC |
| Dịch vụ công trực tuyến, số hóa hồ sơ, đơn giản hóa TTHC | TT PVHCC | TT CUDVC; các phòng |
| Hạ tầng viễn thông, kinh tế số, nông nghiệp số | Phòng Kinh tế | các đơn vị liên quan |
| Chữ ký số, nền tảng điều hành | VP HĐND-UBND | Các phòng; TT PVHCC |
| Đề án 06, VNeID, cơ sở dữ liệu dân cư | Công an xã | TT PVHCC; Tổ CNSCĐ 12 ấp |
| An toàn thông tin, an ninh mạng | Công an xã | Phòng VH-XH; VP HĐND-UBND |
| STEM/STEAM, Maker Space | Các trường học | Phòng VH-XH |
| Phổ cập công nghệ số cho người dân | TT CUDVC | Phòng VH-XH; UBMTTQ; Tổ CNSCĐ 12 ấp |
| Y tế số, hồ sơ sức khỏe điện tử | Trạm Y tế | Phòng VH-XH |


---

> Mục "Bảng phân công — quy tắc định dạng" và "Viết tắt tên cơ quan trong bảng" từng bị chép 2 lần với nội dung MÂU THUẪN (căn đều/căn trái; "các đơn vị liên quan"/"các đơn vị LQ"). Đã gộp 14/10/2026 — chỉ còn bản ở trên là chuẩn.

### QUY TẮC BẢNG PHỤ LỤC — CỘT ĐÁNH GIÁ

Trong cột "Đánh giá" của bảng phụ lục, TUYỆT ĐỐI KHÔNG dùng biểu tượng/emoji:
❌ SAI: ✅ 🟡 ⏳ 🟢 🔄 ⚪ 🔴 ...

✔ ĐÚNG: Dùng chữ thuần túy, cụ thể:

| Thay vì | Dùng |
|---|---|
| ✅ Hoàn thành | Hoàn thành |
| 🟡 Đang thực hiện | Đang thực hiện |
| ⏳ Tiếp tục duy trì | Tiếp tục duy trì |
| 🟢 Đạt | Đạt |
| 🔄 Tiếp tục thực hiện | Tiếp tục thực hiện |
| ⚪ Đang xây dựng | Đang xây dựng |
| 🔴 Chưa thực hiện | Chưa thực hiện |

Quy tắc này áp dụng cho MỌI bảng phụ lục trong tất cả loại báo cáo.
Trong phần thân văn bản (không phải bảng), không dùng emoji ở bất kỳ đâu.
