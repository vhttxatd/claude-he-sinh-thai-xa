# Nơi nhận và chữ ký

> **META** · cap_nhat: 2026-10-14 · nguon_su_that: quy ước thể thức văn bản hành chính của xã {{co_quan.dia_danh}}; người dùng chốt 14/10/2026 (mỗi dòng 1 đơn vị, không tách trang) · ra_soat_lai: 2027-04-14 · rui_ro: trung

## Bảng 2 cột không viền

```
Tỉ lệ: 52% (trái — Nơi nhận) / 48% (phải — Chữ ký)
colSL = Math.round(contentW * 0.52)
colSR = contentW - colSL
(contentW = contentWidth(loai) — đã áp sẵn trong partials/signature.js)
Toàn bộ dùng sp0 = { before: 0, after: 0, line: 240, lineRule: LineRuleType.AUTO }  // AUTO, KHÔNG EXACT
```

---

## Cột trái — Nơi nhận

```
"Nơi nhận:"  — nghiêng đậm, 12pt (24 half-points), sp0
Các dòng     — 12pt, sp0, THỤT TREO: dòng đầu tại 120 DXA, dòng tràn tại 300 DXA (NOI_NHAN_DONG trong config)
Mỗi dòng bắt đầu bằng "- " và chỉ MỘT cơ quan/đơn vị (KHÔNG gộp "- A; B; C;" — signatureBlock() ném lỗi)
```

**Không cắt đôi khối chữ ký (người dùng chốt 14/10/2026):** hàng bảng Nơi nhận + chữ ký có `cantSplit`, khối này
không bị chia qua 2 trang. KHÔNG ép đoạn kết dính với chữ ký và KHÔNG ngắt trang trước đoạn kết
(cơ chế `keepNext` + `dongDemKy()` đã bỏ cùng ngày theo người dùng). `kiem-tra-dinh-dang.py` mục 9, 10 bắt lỗi Nơi nhận.

### NƠI NHẬN VĂN BẢN DO UBND XÃ BAN HÀNH — QUY TẮC CHỐT 07/10/2026 (áp dụng mọi loại VB của UBND)

Dòng cố định, theo đúng thứ tự (code: `noiNhanUBND()` trong `partials/signature.js`; chữ lấy từ `NOI_NHAN_UBND` trong config):

| # | Dòng | Quy tắc |
|---|---|---|
| 1 | `- Như trên;` | VB có "Kính gửi" ở đầu (CV, TTr...). VB KHÔNG có "Kính gửi" → **đơn vị yêu cầu thực hiện VB này**, vd BC do Sở KHCN yêu cầu: `- Sở Khoa học và Công nghệ Thành phố (để b/c);` (thống nhất viết "(để b/c)" cho mọi đơn vị, mọi văn bản - người dùng chốt 21/10/2026). VB chủ động, không ai yêu cầu → bỏ dòng 1 |
| 2-3 | `- Thường trực Ủy ban nhân dân xã;` + cơ quan/đơn vị khác | Lãnh đạo UBND: mặc định "Thường trực Ủy ban nhân dân xã" (người dùng chốt 21/10/2026, theo Văn phòng sửa); chỉ khi người dùng yêu cầu mới ghi `- Chủ tịch, các PCT UBND xã;` (`lanhDao: 'chuTichPCT'`). Lãnh đạo UBND và các đơn vị khác được **tự xếp theo bảng THỨ TỰ ĐƠN VỊ** bên dưới (Đảng ủy, HĐND đứng TRƯỚC lãnh đạo UBND — người dùng chốt 14/10/2026) |
| 4 | `- Phòng Văn hóa - Xã hội;` | Đơn vị tham mưu; đổi theo đơn vị tham mưu thực tế |
| 3a | Ghi chú mục đích (người dùng chốt 21/10/2026) | Báo cáo: `(để b/c)`. **Công văn** tùy hình thức với từng đơn vị: thực hiện → `(để t/h)`, phối hợp → `(để p/h)`. Code: `coQuanKhac: [{ ten: 'Công an xã', muc: 'ph' }]` |
| 5 | `- VP: CVP, P.CVP;` | BẮT BUỘC, ngay trên dòng Lưu (người dùng chốt 21/10/2026) |
| 6 | `- Lưu: VT, VHXH-người dùng.` | Luôn là dòng CUỐI (ký hiệu đơn vị soạn + người soạn) |

- Cơ quan/đơn vị nêu ở "Kính gửi" được **ưu tiên** ở đầu Nơi nhận qua dòng "Như trên" — không liệt kê lại từng đơn vị.
- Dùng code: `signatureBlock({ ..., noiNhan: [] })` (mặc định) hoặc `noiNhan: { donViYeuCau, lanhDao: 'thuongTruc', coQuanKhac: [...], thamMuu }`. Template tự truyền `ubnd` và `coKinhGui`.
- VB do Phòng/đơn vị trực thuộc ban hành (có `donViBanHanh`) KHÔNG áp bảng này, giữ quy ước riêng.

### THỨ TỰ ĐƠN VỊ — DÙNG CHUNG CHO KÍNH GỬI VÀ NƠI NHẬN (người dùng chốt 14/10/2026)

| TT | Nhóm | Ví dụ |
|---|---|---|
| 1 | Cấp trên, đơn vị yêu cầu | Sở Khoa học và Công nghệ (để b/c); Cục, Bộ, UBND Thành phố |
| 2 | Đảng ủy | Thường trực Đảng ủy xã; Ban Chỉ đạo xã |
| 3 | Hội đồng nhân dân | Thường trực Hội đồng nhân dân xã |
| 4 | Lãnh đạo UBND | Thường trực Ủy ban nhân dân xã (mặc định); Chủ tịch, các PCT UBND xã |
| 5 | Ủy ban MTTQ Việt Nam | Ủy ban MTTQ Việt Nam xã |
| 6 | Các tổ chức Chính trị - Xã hội | Các tổ chức Chính trị - Xã hội xã; Đoàn Thanh niên; các Hội |
| 7 | Các cơ quan chuyên môn | Các cơ quan chuyên môn (gộp 4 đơn vị) |
| 8 | Đơn vị sự nghiệp | Trung tâm Phục vụ hành chính công; Trung tâm Cung ứng dịch vụ công; Trạm Y tế xã |
| 9 | Lực lượng vũ trang | Công an xã; Ban Chỉ huy Quân sự xã |
| 10 | Trường học | Trường Trung học cơ sở Lý Nhơn; Các trường học trên địa bàn |
| 11 | Cấp ấp | Trưởng các ấp; Tổ Công nghệ số cộng đồng |
| 12 | Ngoài hệ thống | Doanh nghiệp, đơn vị đồng hành, ngân hàng, bưu điện |

- Nơi nhận văn bản UBND: "Như trên" (nếu có) đứng đầu; 3 dòng cố định cuối giữ nguyên: đơn vị tham mưu → `VP: CVP, P.CVP` → `Lưu`.
- Trong cùng nhóm: giữ thứ tự người soạn truyền vào.
- **Code tự xếp** (`kinhGuiBlock()`, `signatureBlock()` gọi `partials/thu-tu-don-vi.js`); bảng nhóm + mẫu nhận diện ở `templates/config/thu-tu-don-vi.json` (nguồn duy nhất, script Python cũng đọc).
- Đơn vị chưa nhận diện được → build ném lỗi: bổ sung mẫu vào đúng nhóm trong file JSON, không tự đoán vị trí. `kiem-tra-dinh-dang.py` mục 14 bắt sai thứ tự trên file đã xuất.
- Mục "Thứ tự nơi nhận cũ" và mẫu nơi nhận Kế hoạch cũ (gộp nhiều đơn vị một dòng, thứ tự khác) đã bỏ 14/10/2026.

---

## Cột phải — Chữ ký theo thẩm quyền

### UBND xã — Chủ tịch ký trực tiếp
```
TM. ỦY BAN NHÂN DÂN XÃ   ← đậm, 14pt, căn giữa, sp0
CHỦ TỊCH                  ← đậm, 14pt, căn giữa, sp0
[4 dòng trống]             ← sp0
{{lanh_dao.chuTich}}             ← đậm, 14pt, căn giữa, sp0
```

### UBND xã — Phó Chủ tịch ký thay (KT.)
```
KT. CHỦ TỊCH              ← đậm, 14pt, căn giữa, sp0
PHÓ CHỦ TỊCH              ← đậm, 14pt, căn giữa, sp0
[4 dòng trống]
{{lanh_dao.pctVHXH}}           ← đậm, 14pt (hoặc {{lanh_dao.pctKinhTe}} tùy lĩnh vực)
```
⚠️ KHÔNG dùng "TL." (thừa lệnh) cho văn bản kế hoạch của UBND xã.

### Đảng ủy xã
```
T/M BAN CHẤP HÀNH ĐẢNG ỦY
BÍ THƯ
[4 dòng trống]
{{lanh_dao.biThuDangUy}}
```

### Ban Chỉ đạo xã
```
T/M BAN CHỈ ĐẠO
TRƯỞNG BAN
[4 dòng trống]
{{lanh_dao.biThuDangUy}}
```

### Hội đồng nhân dân xã
```
TM. HỘI ĐỒNG NHÂN DÂN XÃ
CHỦ TỊCH
[4 dòng trống]
{{lanh_dao.biThuDangUy}}
```

---

## Phân công ký theo lĩnh vực

| Văn bản về lĩnh vực | Người ký thay (KT.) |
|---|---|
| Kinh tế, hạ tầng, hành chính công | {{lanh_dao.pctKinhTe}} |
| VH-XH, KH&CN, CĐS, giáo dục, y tế | {{lanh_dao.pctVHXH}} |
| Chủ tịch ký trực tiếp | {{lanh_dao.chuTich}} |

### Ký kế hoạch chuyên môn về KH&CN - ĐMST - CĐS

Các kế hoạch chuyên môn về lĩnh vực khoa học công nghệ, đổi mới sáng tạo và chuyển đổi số do **Phó Chủ tịch {{lanh_dao.pctVHXH}}** ký thay. Mẫu chữ ký:

```
KT. CHỦ TỊCH
PHÓ CHỦ TỊCH
[4 dòng trống]
{{lanh_dao.pctVHXH}}
```

> Không dùng "TM. ỦY BAN NHÂN DÂN XÃ / CHỦ TỊCH" cho các kế hoạch chuyên môn lĩnh vực này trừ khi có chỉ đạo khác.

---

## Chữ ký nhiều bên - vị trí cơ quan phát hành

> **QUY TẮC CỨNG (quyết định của người dùng, 30/9/2026): cơ quan phát hành văn bản
> LUÔN Ở CỘT PHẢI CUỐI, trong mọi tình huống.**

Áp dụng cho biên bản và mọi văn bản có khối ký từ 2 cột trở lên. Một người ký
(công văn, kế hoạch, quyết định...) đã đúng quy tắc vì chữ ký nằm cột phải.

**Thứ tự cột từ trái sang phải:**

| Cột | Nội dung | Ví dụ (biên bản bàn giao) |
|---|---|---|
| Đầu (nếu có) | Người lập | NGƯỜI LẬP BIÊN BẢN / CHUYÊN VIÊN |
| Giữa | Các bên ký nhận, theo thứ tự truyền vào | ĐẠI DIỆN BÊN NHẬN / TRƯỞNG PHÒNG |
| **Cuối, bên phải** | **Cơ quan phát hành** | ĐẠI DIỆN BÊN GIAO / TRƯỞNG PHÒNG |

```
NGƯỜI LẬP BIÊN BẢN     ĐẠI DIỆN BÊN NHẬN      ĐẠI DIỆN BÊN GIAO
CHUYÊN VIÊN            TRƯỞNG PHÒNG           TRƯỞNG PHÒNG
[4 dòng trống]         [4 dòng trống]         [4 dòng trống]
{{nguoi_dung.ho_ten}}        Nguyễn Thị Linh Phương {{lanh_dao.truongPhongVHXH}}
```

**Kỹ thuật (đã có sẵn, không viết lại):**
- Gọi `chuKyNhieuBen({ nguoiLap, cacBenKy, coQuanPhatHanh })` trong
  `templates/partials/signature.js`. Hàm tự xếp `coQuanPhatHanh` vào cột cuối,
  người gọi không đảo được thứ tự. Thiếu `coQuanPhatHanh` → hàm ném lỗi.
- Các cột chia đều bề rộng. Bảng được nới ra ngoài lề 2 bên
  (`CHU_KY_NHIEU_BEN.moRongMoiBen` trong `config/config.js`) để nhãn 14pt như
  "NGƯỜI LẬP BIÊN BẢN" không vỡ dòng.
- Nhãn các cột có số dòng khác nhau (vd "KT. GIÁM ĐỐC / PHÓ GIÁM ĐỐC" 3 dòng so
  với 2 dòng) được đệm để họ tên các cột thẳng hàng.
- Hợp đồng và biên bản với nhà thầu: cơ quan (chủ đầu tư, Bên A) ở cột phải,
  nhà thầu (Bên B) ở cột trái.
