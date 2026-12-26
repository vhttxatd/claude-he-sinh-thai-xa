# Bộ chấm điểm khớp và mẫu xử lý văn bản đến (NexusWork)

Phiên bản hệ thống: xem file `VERSION`. Lịch sử thay đổi: `CHANGELOG.md`.

Tài liệu này dành cho AI (Claude hoặc AI khác) ở tài khoản mới, hoặc AI đang dùng bản cũ, cần thiết lập và vận hành bộ chấm điểm khớp cho văn bản (VB) đến của một phòng chuyên môn cấp xã. Tài liệu chỉ chứa quy tắc, công thức, ngưỡng, quy trình và mẫu trống. Không chứa số VB, tên người, đường link Drive hay dữ liệu của địa phương.

## 1. Bộ chấm điểm dùng để làm gì

Mỗi VB đến được xếp vào một **nhóm quy tắc** (mã `QT-...`, mục 6). Mỗi nhóm có 2 điểm:

- **Điểm khớp lưu trữ:** VB đã được lưu đủ và đúng chỗ chưa.
- **Điểm khớp xử lý:** việc xử lý VB (phiếu trình, công văn, báo cáo, kế hoạch trả lời) có đáp ứng đúng yêu cầu của VB đến không.

Điểm nhóm cao và đủ bằng chứng thì AI được tự xử lý các VB mới cùng nhóm, theo ngưỡng ở mục 4. Dưới ngưỡng thì AI chỉ đề xuất, người dùng quyết định.

## 2. Ba lớp lưu trữ

| Lớp | Nơi lưu | Nội dung | Phiên bản |
|---|---|---|---|
| 1. Đang làm | Artifact NexusWork + Google Sheet quản lý VB | Kết quả rà soát từng thẻ, điểm, bảng xác nhận chuỗi | Cập nhật hằng ngày; chỉ ghi số phiên bản hệ thống đang áp dụng ở đầu Sheet và trong NexusWork |
| 2. Mẫu xử lý hoàn chỉnh | Repo riêng tư Brain2, thư mục `10-Tri-thuc` | Mỗi mẫu 1 file `.md` | Mỗi mẫu có `phien_ban`, ngày chốt |
| 3. Hệ thống đánh giá | Repo này, thư mục `nexus-work/diem-khop/` | Công thức, ngưỡng, quy trình, mẫu trống | `VERSION` + `CHANGELOG.md` + tag Git |

**Điều kiện đưa mẫu lên lớp 2 (Brain2):** nhóm đạt điểm khớp xử lý từ 80, có ít nhất 3 chuỗi người dùng đánh "Đúng", và người dùng duyệt. File mẫu ghi frontmatter: `ai: claude`, `trang_thai: hieu-luc`, `phien_ban`, `ngay_chot`, `chuoi_nguon`, `diem_luc_chot`. Ghi qua nhánh mới + PR (đề nghị gộp), không ghi thẳng nhánh chính.

## 3. Công thức chấm điểm

### 3.1. Điểm khớp lưu trữ của một thẻ (0-100)

- Có file trên Drive: 35.
- Có dòng trong Notion (sổ quản lý VB): 35. Miễn điểm này (tính đủ 35) cho VB từ ngày Notion ngừng ghi, cho giấy mời và VB nội bộ.
- Lưu đúng cấp kho dữ liệu Nexus như quy tắc nhóm kỳ vọng: 30.

### 3.2. Điểm khớp xử lý của một thẻ (0-100)

Lấy mức cao nhất mà thẻ đạt:

| Điểm | Căn cứ |
|---|---|
| 100 | Người dùng xác nhận chuỗi Đúng; hoặc kết quả nhiệm vụ Nexus ghi số VB; hoặc VB đã gắn minh chứng/giao mục Nexus |
| 0-100 | Chấm theo nội dung (mục 5): đọc VB đến và VB trả lời, so yêu cầu với đáp ứng |
| 50 | VB đi khớp mạnh 1-1 (số, ngày, trích yếu), chưa xác nhận |
| 25 | VB đi ghép chung cho nhiều VB đến, hoặc chỉ gợi ý theo chủ đề |
| 0 | Cặp tự ghép với chính nó; chưa thấy chuỗi (phương án 1); người dùng đánh Sai |

Thứ tự ưu tiên: dấu Đúng/Sai của người dùng > bằng chứng Nexus > điểm theo nội dung > khớp theo số, ngày, trích yếu.

Nhóm **tra cứu, chỉ lưu** (QT-V-A, QT-G, QT-L-C, QT-D, QT-R-C, QT-P) và CV của xã đề nghị, xin, cung cấp, báo cáo, góp ý gửi cơ quan khác (trong QT-X-B): điểm xử lý lấy bằng điểm lưu trữ.

### 3.3. Điểm nhóm

`điểm nhóm = 50 + (điểm trung bình các thẻ − 50) × min(1, n/10)`, với `n` = số thẻ đo được. Nhóm ít thẻ thì điểm kéo về 50.

Nhóm cần VB đi (C-A, C-B, C-C, V-B, R, R-A, N, T, M01): bỏ khỏi phép đo các thẻ của năm chưa có sổ VB đi mà chưa có bằng chứng.

Khóa mỗi thẻ theo **id thẻ**, không theo mã thẻ, vì mã thẻ có thể trùng.

## 4. Ngưỡng tự xử lý (quy tắc QT-NG01)

| Loại việc | Ngưỡng điểm khớp xử lý | Điều kiện kèm |
|---|---|---|
| Chỉ lưu + kết thúc trên hệ thống quản lý VB | ≥ 80 | Nhóm có ≥ 20 thẻ mẫu và ≥ 3 chuỗi người dùng đánh Đúng |
| Dự thảo VB, ghi kết quả nhiệm vụ/số liệu Nexus | ≥ 90 | Như trên; dự thảo vẫn chờ người dùng duyệt |

- Nhóm mới đạt ngưỡng: 10 VB đầu tiên báo thành bảng cuối ngày; gặp 1 lần Sai thì nhóm về "người dùng xem".
- Luôn hỏi người dùng, bất kể điểm: hạn dưới 3 ngày, lãnh đạo giao trực tiếp, VB khẩn hoặc mật.
- Điểm dưới 50: chỉ theo dõi. Từ 50 đến dưới ngưỡng: người dùng xem.

## 5. Chấm điểm theo nội dung chuỗi VB

Một chuỗi gồm VB đến → phiếu trình (PTr) → VB đi/BC/KH của xã → kết quả nhiệm vụ.

1. Đọc VB đến. Tóm tắt: việc gì, hạn, biểu mẫu, số liệu, nơi nhận, đơn vị ở xã phải làm.
2. Đọc VB trả lời. Ghi cấu trúc (các mục chính), yêu cầu nào đã đáp ứng, yêu cầu nào còn thiếu.
3. Chấm `khop_nd`:
   - 100: đáp ứng đủ, đúng việc, đúng nơi nhận, đúng biểu mẫu, đúng hạn.
   - 75: đúng việc nhưng thiếu một phần.
   - 50: liên quan một phần.
   - 25: chỉ cùng chủ đề.
   - 0: không liên quan.
4. Kết luận: Đúng cặp / Sai cặp / Không đọc được. Nếu ngược với dấu của người dùng thì ghi rõ lý do, nhưng điểm cuối vẫn theo người dùng.
5. Phân biệt 2 quan hệ:
   - `tien_than`: PTr trình ban hành chính VB đến (khi VB đến là VB của xã).
   - `xu_ly_tiep`: VB trả lời yêu cầu của VB đến.
6. Cách đọc tiết kiệm: mỗi nhóm đọc 3-5 chuỗi tốt nhất (ưu tiên chuỗi người dùng đã đánh Đúng), cộng các chuỗi đang ở mức 50-79. Không đọc toàn kho một lần. File chưa có trên Drive thì liệt kê để người dùng tải lên, không tự tải từ hệ thống quản lý VB.

Kết quả ghi vào tab riêng của Sheet (mục 7), giữ nguyên các cột cũ.

## 6. Nhóm quy tắc

| Mã | Nhóm |
|---|---|
| QT-R, R-A, R-B, R-C | Báo cáo: của xã cùng khuôn kỳ trước; cấp trên yêu cầu báo cáo định kỳ; của cơ quan khác gửi để biết |
| QT-C, C-A, C-B, C-B2, C-C | CV sở, ngành yêu cầu báo cáo kết quả; đăng ký danh sách, tài khoản (B2: đăng ký cho toàn xã); rà soát, cung cấp số liệu |
| QT-V, V-A, V-B, V-C | CV triển khai của cấp trên: chỉ để biết; đề nghị triển khai, tuyên truyền, phối hợp; giao nhiệm vụ có hạn |
| QT-G | Giấy mời họp trong lĩnh vực của phòng |
| QT-P, P-A, P-B | Góp ý dự thảo: quá hạn hoặc không góp ý coi như thống nhất; có hạn góp ý |
| QT-H, H-A, H-B | KH Đảng ủy, Ban chỉ đạo: không giao phòng; có giao phòng |
| QT-K, K-A đến K-D | KH cấp trên: không giao xã; yêu cầu xã lập KH; có phụ lục chỉ tiêu; cả hai |
| QT-X, X-A, X-B | VB của UBND xã: KH, chương trình; CV, TB, tờ trình |
| QT-N | VB nội bộ phòng |
| QT-L, L-A đến L-D | Quy chế, NQ, QĐ, VB pháp luật (chủ yếu tra cứu); yêu cầu xã xây dựng quy chế |
| QT-T, T-A, T-B | TB kết luận chỉ đạo: có giao phòng; không giao |
| QT-D | CV, NQ của Đảng ủy xã |
| QT-M01, M01-A, M01-B | Hội nghị, tập huấn, đào tạo do cấp trên tổ chức |
| QT-NT01 | Nguyên tắc chung: chỉ xử lý việc giao cho phòng của người dùng |
| QT-NL01 | Ngoại lệ định dạng số ký hiệu VB Đảng trên hệ thống quản lý VB |
| QT-VP01 | Văn phong dự thảo học từ VB đã xử lý |
| QT-NG01 | Ngưỡng tự xử lý (mục 4) |

Tên đơn vị: Phòng Kinh tế đã giải thể từ 01/10/2026, thay bằng Phòng Tài chính - Kế hoạch và Phòng Hạ tầng. Mẫu hoặc VB cũ còn ghi "Phòng Kinh tế" thì AI tự sửa sang phòng mới đúng việc (kinh phí, dự toán → Phòng Tài chính - Kế hoạch; hạ tầng, đất đai, xây dựng → Phòng Hạ tầng), không hỏi lại. Tên đơn vị đầy đủ tra skill `quy-tac-chung`.

Bài học khi rà soát nội dung (v1.0.0): nhiều VB xếp "chỉ để biết" (V-A) thực tế có việc phải làm. Khi đọc thấy câu "đề nghị UBND xã ..." kèm hạn hoặc biểu mẫu thì chuyển sang V-B, V-C hoặc C-x.

## 7. Thiết lập cho tài khoản mới

1. **Google Sheet quản lý VB.** Tạo các tab:
   - `3_QuyTacXuLy`: mỗi dòng 1 quy tắc. Cột A-C: mã, tên, điều kiện nhận diện. Cột T-Y: điểm lưu trữ, căn cứ, điểm xử lý, căn cứ, loại việc/ngưỡng, trạng thái tự xử lý.
   - `5_XacNhanChuoi`: mỗi dòng 1 cặp VB đến → VB trả lời. Cột F là ô tick Đúng; cột G ghi Sai hoặc ghi chú; cột H là link Drive của VB trả lời. Trích yếu ghi đầy đủ, không cắt.
   - `6_KhopNoiDung`: kết quả chấm theo nội dung (mục 5), 12 cột.
   - Locale tiếng Việt: công thức dùng dấu `;` (vd `=HYPERLINK("url";"nhãn")`).
2. **Artifact NexusWork.** Có collection `de_xuat` (thẻ VB, cờ `la_the_mau`) và collection `lua_chon` gồm các doc:
   - `bo_diem_khop_xu_ly`: điểm nhóm.
   - `diem_the_khop`: điểm từng thẻ, khóa theo id thẻ.
   - `ho_so_mau`: hồ sơ mẫu dự thảo theo nhóm.
   - `huong_dan_quet`: quy trình quét VB.
3. **Ghi số phiên bản.** Ghi số phiên bản hệ thống ở ô đầu Sheet và trong `lua_chon/bo_diem_khop_xu_ly.phien_ban_he_thong`.
4. **Quyền ghi.** Không ghi Nexus, Notion, danh sách việc; không kết thúc VB trên hệ thống quản lý VB; không sửa file dự thảo khi chưa có xác nhận của người dùng.
5. **Chi phí.** Chỉ dùng credit được người dùng cho phép. Hết hạn mức thì dừng, chờ reset. Việc ước tính trên $5 phải báo và chờ đồng ý.

## 8. Hồ sơ mẫu dự thảo (mẫu trống)

Mỗi nhóm có 1 hồ sơ mẫu, dùng khi VB đến mới khớp nhóm:

```yaml
nhom: QT-...
loai_vb_tra_loi: PTr | CV | BC | KH | GM | chỉ lưu
vb_mau: <số VB trả lời tốt nhất, chỉ ghi ở lớp 1 hoặc 2>
khung:            # đầu mục theo thứ tự
  - Căn cứ (VB đến, VB cấp trên liên quan)
  - Nội dung chính theo từng yêu cầu của VB đến
  - Phân công / tổ chức thực hiện
  - Hạn, nơi nhận, đầu mối liên hệ
cau_chu_co_dinh: [câu mở đầu, câu kết thường dùng]
bien: [i1 ngày, i2 số liệu, i3 đơn vị nhận, ...]
tinh_huong_moi: >
  Khi VB đến có yêu cầu chưa có tiền lệ: dự thảo với những gì đang có,
  đánh chỗ trống i1, i2..., đề xuất nội dung cần bổ sung và xin ý kiến.
```

Quy trình dự thảo tự động:

1. VB đến mới: đọc file, tóm tắt yêu cầu.
2. Tìm hồ sơ mẫu cùng nhóm, so yêu cầu.
3. Khớp cao: lấy VB cũ làm khung, thay ngày, số liệu, căn cứ; dự thảo cho người dùng duyệt.
4. Trường hợp mới: dự thảo với những gì có, đánh chỗ trống i1, i2..., đề xuất phần còn thiếu.
5. Người dùng duyệt xong: chuỗi đó thành mẫu mới, điểm nhóm cập nhật.

Mẫu cụ thể có số VB, nội dung của địa phương: lưu ở lớp 1 (đang làm) hoặc lớp 2 (Brain2), không đưa vào repo này.

## 9. Quản lý phiên bản

Định dạng `vX.Y.Z`:

- **X:** đổi thang điểm hoặc công thức.
- **Y:** thêm, sửa quy tắc hoặc ngưỡng.
- **Z:** sửa chữ, ví dụ.

Mỗi lần lên số:

1. Sửa `VERSION`.
2. Thêm 1 mục trong `CHANGELOG.md` gồm: đổi gì, vì sao, AI đang dùng bản cũ cần làm gì.
3. Mở PR (đề nghị gộp). Người dùng duyệt và gộp.
4. Sau khi gộp, gắn tag `diem-khop-vX.Y.Z`.

AI đang dùng bản cũ: đọc `VERSION` trên GitHub. Nếu khác bản đang ghi ở Sheet hoặc NexusWork thì đọc các mục `CHANGELOG.md` từ bản đang dùng đến bản mới, làm theo phần "AI bản cũ cần làm", rồi cập nhật số phiên bản ở Sheet và NexusWork.
