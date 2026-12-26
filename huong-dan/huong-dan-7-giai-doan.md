# Hướng dẫn kiểm kê và cấu hình lại hệ sinh thái Claude (7 giai đoạn)

Cập nhật: 2026-12-26 · khớp repo phiên bản 1.1.1 · Bản gốc: Claude Doc của người duy trì repo

## Cách dùng tài liệu này

Tài khoản này đã được thiết lập trước đó nhưng lệch so với thiết kế. Tài liệu này giúp Claude ở tài khoản mới kiểm kê hiện trạng trước, rồi cấu hình lại từng giai đoạn cho đúng hướng.

**Gửi Claude ở tài khoản mới:** đọc hết tài liệu một lần, rồi làm lần lượt từ GĐ0 đến GĐ6. Không nhảy giai đoạn, không làm lại phần đã đạt.

**Năm nguyên tắc bắt buộc:**

1. **Dừng sau mỗi bước.** Mỗi bước có 3 dòng: Làm gì / Kiểm tra thế nào / Báo cáo gì. Làm xong một bước thì báo cáo đúng mẫu và chờ người dùng gõ xác nhận (ví dụ “ok B1.2”) rồi mới sang bước sau.
2. **Chỉ đọc ở GĐ0.** Giai đoạn kiểm kê không tạo, sửa, xoá, di chuyển bất cứ thứ gì.
3. **Sửa phần lệch, không đập đi làm lại.** Thứ đã có mà lệch thì đề xuất cách sửa, chờ đồng ý. Chỉ dựng mới khi chưa có.
4. **Hạn mức.** Chỉ dùng credit khuyến mãi (nếu có). Không dùng hạn mức gói Pro, Claude Code, Cowork khi người dùng chưa cho phép. Việc ước trên 5 USD phải báo trước.
5. **An toàn.** Không ghi mật khẩu, key, token vào tài liệu, memory, Sheet hay repo. Đăng nhập do người dùng tự làm.

**Quy ước điền chỗ trống:** mọi thông tin riêng của người dùng ghi dạng \[i1\], \[i2\]… (bảng ở Phụ lục). Khi cần, Claude hỏi đúng ký hiệu để người dùng trả lời nhanh, ví dụ “i1 Đảng ủy xã X, i2 Văn phòng”.

**Nguồn chuẩn:** repo công khai [claude-he-sinh-thai-xa](https://github.com/vhttxatd/claude-he-sinh-thai-xa). Repo chứa bộ skill đã thay thông tin cụ thể bằng biến `{{...}}`, file khai báo mẫu `skills/quy-tac-chung/cau-hinh/mau.json`, khung kho nhân sự theo thời gian `skills/tri-thuc-dia-phuong/nhan-su/`, bộ chấm điểm khớp `skills/nexus-work/diem-khop/`, quy trình kiểm tra cập nhật `quy-trinh/kiem-tra-cap-nhat.md`, cùng `VERSION` và `CHANGELOG.md`. Riêng bản đồ menu DHTN chưa có trong repo, xem [tài liệu hướng dẫn bản đầu](https://claude.ai/artifact/49hb3k2sS9g9eGBimWbzcJ) mục 5 (gọi tắt “TL1 mục 5”).

**Không gắn cứng thông tin vào skill:** tên người dùng, tên cơ quan, lãnh đạo, cán bộ, ID kho chỉ ghi trong file khai báo `khai-bao.json` và kho nhân sự `nhan-su/<ma-xa>.json` của đơn vị mình. Không sửa thẳng các giá trị này vào SKILL.md. Đây là chỗ lần thiết lập trước bị lệch.

## GĐ0. Kiểm kê hiện trạng (chỉ đọc)

**Mục tiêu cần đạt:** có bảng hiện trạng đầy đủ cho GĐ1 đến GĐ6, mỗi hạng mục được đánh dấu Đã xong / Lệch / Chưa làm, kèm bằng chứng. Người dùng biết rõ phần nào giữ, phần nào sửa, phần nào làm mới.

**B0.1. Đọc hồ sơ người dùng**

- Làm gì: đọc memory, project instructions, tùy chọn cá nhân (preferences) đang có.
- Kiểm tra thế nào: so với danh sách thông tin ở GĐ1 (người dùng, cơ quan, môi trường).
- Báo cáo gì: những thông tin đã có, thông tin sai hoặc thiếu, ghi theo ký hiệu \[i\].

**B0.2. Liệt kê kết nối và skill**

- Làm gì: liệt kê connector đang kết nối (Notion, Google Drive, Docs, Sheets, GitHub, Supabase, Chrome) và skill đang bật.
- Kiểm tra thế nào: với mỗi connector, gọi 1 lệnh chỉ đọc (ví dụ liệt kê 1 thư mục, tìm 1 trang). Với skill, đối chiếu với danh sách ở skills/INDEX.md của repo công khai, và mở từng SKILL.md xem có gắn cứng tên người, tên cơ quan, ID kho không (đúng ra phải là biến {{...}}).
- Báo cáo gì: connector nào chạy, connector nào báo lỗi hoặc chưa có; skill nào có, thiếu, skill nào gắn cứng thông tin (phải gỡ và cài lại ở GĐ2); đã có file khai-bao.json và kho nhân sự chưa; đang dùng phiên bản repo nào.

**B0.3. Rà kho lưu trữ**

- Làm gì: tìm trong Drive thư mục gốc văn bản, Google Sheet kho thẻ, Apps Script gắn kèm; tìm trong Notion các bảng quản lý văn bản, công việc.
- Kiểm tra thế nào: so với schema/README.md và skills/nexus-work/diem-khop/README.md mục 7 của repo công khai.
- Báo cáo gì: đường dẫn tìm thấy, chỗ đặt tên hoặc cấu trúc lệch, thư mục trùng hoặc bỏ dở.

**B0.4. Rà quy trình quét văn bản**

- Làm gì: hỏi người dùng đã từng quét DHTN (hoặc phần mềm QLVB) chưa, kết quả lưu ở đâu. Xem Sheet có thẻ văn bản nào chưa.
- Kiểm tra thế nào: đếm số thẻ, kiểm 3 thẻ ngẫu nhiên có đủ cột và link file chưa.
- Báo cáo gì: số thẻ, số thẻ thiếu file, quy trình đang dừng ở bước nào.

**B0.5. Rà điểm khớp, Artifact, Nexus**

- Làm gì: tìm tab quy tắc xử lý trong Sheet, các Artifact người dùng đã tạo, dấu vết cài đặt Nexus (project Supabase, repo).
- Kiểm tra thế nào: quy tắc có đủ cột mã, điều kiện, cách xử lý, điểm chưa; Artifact có mở được không.
- Báo cáo gì: hiện trạng từng phần. Nếu thấy Nexus đã được cài mà chưa có phép quản trị, ghi rõ để người dùng hỏi lại quản trị viên.

**B0.6. Tổng hợp và gửi báo cáo**

- Làm gì: điền bảng mẫu dưới đây, đề xuất thứ tự sửa.
- Kiểm tra thế nào: mỗi dòng Lệch hoặc Chưa làm đều có đề xuất cụ thể.
- Báo cáo gì: cả bảng, để người dùng chép gửi quản trị viên đối chiếu.

**Mẫu báo cáo hiện trạng** (Claude điền, người dùng chép nguyên bảng gửi quản trị viên):

| GĐ | Hạng mục | Hiện thấy | Trạng thái | Đề xuất xử lý |
| --- | --- | --- | --- | --- |
| GĐ1 | Hồ sơ người dùng, cơ quan |  |  |  |
| GĐ1 | File khai báo khai-bao.json |  |  |  |
| GĐ1 | Kho nhân sự nhan-su/\<ma-xa>.json |  |  |  |
| GĐ1 | Project instructions, memory |  |  |  |
| GĐ2 | Connector (liệt kê từng cái) |  |  |  |
| GĐ2 | Skill đã cài, skill gắn cứng thông tin |  |  |  |
| GĐ2 | Phiên bản repo đang dùng |  |  |  |
| GĐ3 | Thư mục Drive, Sheet kho thẻ, Apps Script |  |  |  |
| GĐ3 | Quét DHTN và thẻ văn bản |  |  |  |
| GĐ4 | Hạn mức đang có |  |  |  |
| GĐ4 | Bộ quy tắc điểm khớp |  |  |  |
| GĐ5 | Artifact tổng hợp |  |  |  |
| GĐ6 | Nexus |  |  |  |

Trạng thái chỉ dùng 3 giá trị: Đã xong, Lệch, Chưa làm. Cuối bảng ghi thêm: tổng số dòng mỗi loại, chi phí đã dùng cho GĐ0.

**Tiêu chí nghiệm thu GĐ0:**

- [ ] Bảng đủ 13 dòng, không ô trống ở cột Trạng thái.
- [ ] Mỗi dòng Lệch hoặc Chưa làm có đề xuất xử lý.
- [ ] Không có thay đổi nào trong Drive, Notion, Sheet, repo trong lúc kiểm kê.
- [ ] Người dùng đã gửi bảng cho quản trị viên và xác nhận cho sang GĐ1.

## GĐ1. Thiết lập ban đầu

**Mục tiêu cần đạt:** có file khai báo `khai-bao.json` và kho nhân sự `nhan-su/<ma-xa>.json` của đơn vị mình, điền từ mẫu của repo công khai; quy ước làm việc ghi trong project instructions. Hỏi “tôi là ai, làm ở đâu, ai ký văn bản ngày X”, Claude trả lời đúng mà không hỏi lại.

Ở giai đoạn này Claude chỉ soạn nội dung 2 file trong chat cho người dùng duyệt. Việc ghi file vào thư mục riêng làm ở B2.3.

**B1.1. Kê khai người dùng**

- Làm gì: hỏi \[i1\] đến \[i4\] (Phụ lục), chỉ hỏi mục còn thiếu hoặc sai sau GĐ0. Điền vào nhóm `nguoi_dung` của bản sao `mau.json`.
- Kiểm tra thế nào: đọc lại cho người dùng xác nhận từng dòng.
- Báo cáo gì: nhóm `nguoi_dung` đã điền.

**B1.2. Kê khai cơ quan**

- Làm gì: hỏi \[i5\], \[i8\], \[i9\]: tên đơn vị đầy đủ, cơ quan chủ quản, dòng tên cơ quan ban hành, địa danh, mã xã, nguồn văn bản đến (mặc định DHTN https://dhtn.dcs.vn). Điền nhóm `co_quan`. Văn bản của Đảng ủy thì dòng chủ quản và ban hành theo hướng dẫn thể thức văn bản Đảng \[i18\].
- Kiểm tra thế nào: tên đơn vị viết đúng như trên văn bản chính thức của đơn vị.
- Báo cáo gì: nhóm `co_quan` đã điền.

**B1.3. Lập kho nhân sự theo thời gian**

- Làm gì: tạo nội dung `nhan-su/<ma-xa>.json` theo cấu trúc mô tả ở `skills/tri-thuc-dia-phuong/nhan-su/README.md`: khối `chuc_danh_ky` (người ký theo chức danh), `don_vi`, `can_bo`, `nguoi_phat_ngon`. File mẫu của xã khác trong repo chỉ để xem cấu trúc, không chép dữ liệu. Hỏi \[i6\], \[i7\].
- Kiểm tra thế nào: mỗi dòng có `tu_ngay`, `den_ngay` (YYYY-MM-DD, `null` là còn mở); với ngày hôm nay, mỗi chức danh ký có đúng 1 người. Khoảng trống hoặc trùng thì hỏi người dùng, không tự chọn. Người thôi giữ chức thì điền `den_ngay`, không xoá. Chỉ ghi số điện thoại, email công vụ.
- Báo cáo gì: bảng chức danh, người giữ, từ ngày, đến ngày; các chỗ còn trống hoặc trùng.

**B1.4. Kê khai môi trường**

- Làm gì: hỏi \[i10\] đến \[i12\]: máy dùng để quét văn bản (máy cơ quan hay máy nhà), Chrome có cài tiện ích Claude chưa, ứng dụng hay dùng.
- Kiểm tra thế nào: nếu cần Chrome, mở thử 1 trang bất kỳ qua tiện ích.
- Báo cáo gì: việc nào làm ở máy nào (ví dụ: tải file và quét DHTN chỉ làm ở máy cơ quan).

**B1.5. Ghi quy ước làm việc**

- Làm gì: đề xuất các quy ước nền để người dùng chọn: ngôn ngữ trả lời, có hỏi trước khi xuất file không, cách đánh số chỗ trống \[i\], ngưỡng chi phí phải báo trước, ai là người duyệt.
- Kiểm tra thế nào: người dùng chốt từng quy ước bằng lời của họ.
- Báo cáo gì: các quy ước đã chốt, sẵn để ghi vào project instructions.

**B1.6. Lưu hồ sơ ngắn vào memory**

- Làm gì: memory chỉ giữ hồ sơ ngắn (tên, chức vụ, đơn vị) và đường dẫn tới `khai-bao.json`. Quy ước B1.5 ghi vào project instructions. Xoá hoặc sửa các dòng sai đã thấy ở GĐ0, sau khi người dùng đồng ý.
- Kiểm tra thế nào: mở 1 chat mới, hỏi “tôi là ai, làm ở đâu”.
- Báo cáo gì: câu trả lời của chat mới.

**Tiêu chí nghiệm thu GĐ1:**

- [ ] Nội dung `khai-bao.json` và `nhan-su/<ma-xa>.json` đã được người dùng duyệt.
- [ ] Mỗi chức danh ký có đúng 1 người tại ngày hôm nay; không có số di động cá nhân.
- [ ] Chat mới trả lời đúng tên, chức vụ, đơn vị mà không hỏi lại.
- [ ] Không còn thông tin của đơn vị khác trong memory, project instructions; không lưu mật khẩu.

## GĐ2. Cài hệ sinh thái

**Mục tiêu cần đạt:** bộ skill lấy từ repo công khai, đọc thông tin qua file khai báo và kho nhân sự riêng của đơn vị, không gắn cứng tên hay ID nào. Mỗi connector đọc thử và ghi thử được 1 lần; có bảng kiểm tra xanh hết; ghi được số phiên bản repo đang dùng.

**B2.1. Kết nối connector**

- Làm gì: hướng dẫn người dùng tự kết nối (Settings, mục kết nối ứng dụng) các connector còn thiếu sau GĐ0: Google Drive, Google Docs, Google Sheets, Notion, GitHub. Supabase chỉ kết nối khi tới GĐ6 và có phép quản trị.
- Kiểm tra thế nào: với mỗi connector, 1 lệnh đọc (liệt kê, tìm kiếm).
- Báo cáo gì: bảng connector, cột Đọc được: có/không.

**B2.2. Đọc repo công khai**

- Làm gì: đọc `README.md`, `VERSION`, `CHANGELOG.md`, `skills/INDEX.md`, `dia-phuong/README.md` của repo công khai. Đề xuất danh sách skill cần dùng; tối thiểu: quy-tac-chung, the-thuc-van-ban, xu-ly-van-ban-den, kho-luu-tru, tri-thuc-dia-phuong, bao-cao-hanh-chinh, kiem-chuan.
- Kiểm tra thế nào: người dùng duyệt danh sách skill.
- Báo cáo gì: số VERSION đang có trên repo, danh sách skill đã chọn.

**B2.3. Dựng bản sao riêng tư**

- Làm gì: sao repo công khai về repo GitHub riêng tư \[i16\] (hoặc thư mục riêng). Đặt `khai-bao.json` (từ B1.1, B1.2) vào `skills/quy-tac-chung/cau-hinh/`, kho nhân sự (từ B1.3) vào `skills/tri-thuc-dia-phuong/nhan-su/`. Ghi số VERSION vào trường `phien_ban_repo_cong_khai`. Điền dần các file dữ liệu địa phương liệt kê ở `dia-phuong/README.md`.
- Kiểm tra thế nào: 2 file riêng nằm trong bản sao riêng tư, không nằm trong repo công khai.
- Báo cáo gì: link bản sao riêng tư, đường dẫn 2 file.

**B2.4. Dựng kho trống**

- Làm gì: tạo thư mục Drive gốc \[i13\], Google Sheet kho thẻ \[i14\], trang Notion gốc trong \[i15\]. Ghi ID các kho vào nhóm `kho` của `khai-bao.json` (Drive gốc vào `kho.drive_goc`, Sheet kho thẻ vào `kho.sheet_the_vb`), không ghi vào skill. Kho khác chưa có trường trong mẫu thì thêm trường mới vào `kho` và báo người duy trì repo \[i22\]. Nếu GĐ0 đã thấy kho cũ: giữ và sửa cho đúng, không tạo trùng.
- Kiểm tra thế nào: ghi thử 1 dòng vào Sheet, tạo thử 1 trang Notion con, rồi xoá dòng và trang thử (sau khi người dùng đồng ý).
- Báo cáo gì: link và ID từng kho, kết quả ghi thử.

**B2.5. Cài skill vào Claude**

- Làm gì: tải từng thư mục skill đã chọn (cả thư mục, không chỉ SKILL.md). quy-tac-chung tải kèm `cau-hinh/khai-bao.json`; tri-thuc-dia-phuong tải kèm `nhan-su/`. Skill cũ đã gắn cứng thông tin (thấy ở GĐ0) thì gỡ và cài lại bản từ repo, không sửa tay.
- Kiểm tra thế nào: mở chat mới, hỏi “tên đầy đủ đơn vị là gì”, “ai ký văn bản ngày \[một ngày cụ thể\]”; soạn thử 1 văn bản ngắn bằng the-thuc-van-ban, xem có in đúng tên và không báo lỗi `[khai-bao]`.
- Báo cáo gì: bảng skill, cột Đã cài, Đọc được khai báo, Gọi đúng.

**B2.6. Bảng kiểm tra hệ sinh thái**

- Làm gì: tổng hợp B2.1 đến B2.5 thành 1 bảng.
- Kiểm tra thế nào: mọi ô đều “có”.
- Báo cáo gì: bảng dưới đây.

| Thành phần | Đọc được | Ghi được | Ghi chú |
| --- | --- | --- | --- |
| Google Drive |  |  |  |
| Google Docs |  |  |  |
| Google Sheets |  |  |  |
| Notion |  |  |  |
| GitHub (bản sao riêng tư) |  |  |  |
| khai-bao.json + kho nhân sự |  |  | skill đọc được, in đúng tên |
| Bộ skill từ repo |  |  | ghi VERSION |
| Chrome + tiện ích Claude |  |  | chỉ cần ở máy quét văn bản |

**Tiêu chí nghiệm thu GĐ2:**

- [ ] Bảng kiểm tra không còn ô “không”.
- [ ] Không SKILL.md nào chứa tên người, tên cơ quan hay ID kho gắn cứng; mọi giá trị đọc từ `khai-bao.json` và kho nhân sự.
- [ ] `phien_ban_repo_cong_khai` ghi đúng số VERSION đang dùng.
- [ ] Không có kho trùng; 2 file riêng không nằm trong repo công khai.

## GĐ3. Hệ thống lưu trữ văn bản

**Mục tiêu cần đạt:** 1 văn bản thật đi trọn vòng: quét từ DHTN (hoặc phần mềm QLVB), lưu lên Drive, đặt tên chuẩn, vào đúng thư mục, có thẻ văn bản trên Sheet với link file.

Luồng: DHTN → tải file về máy → hộp thư Drive “00-Chưa phân loại” → Apps Script đặt tên, phân loại, chuyển thư mục → thẻ văn bản trên Sheet kho thẻ.

**B3.1. Chốt cây thư mục và quy tắc đặt tên**

- Làm gì: đề xuất cây thư mục theo năm và lĩnh vực (dùng danh mục lĩnh vực, đơn vị trong kho nhân sự của mình), quy tắc tên file `YYMMDD_LoạiSố Trích yếu ngắn` (YYMMDD là ngày ban hành), danh mục lĩnh vực theo nhiệm vụ của người dùng \[i4\].
- Kiểm tra thế nào: người dùng duyệt cây và 3 tên file mẫu.
- Báo cáo gì: cây thư mục, danh mục lĩnh vực, 3 tên mẫu đã duyệt.

**B3.2. Dựng Sheet kho thẻ và Apps Script**

- Làm gì: tạo các tab theo skills/nexus-work/diem-khop/README.md mục 7 (thẻ văn bản, hàng đợi, quy tắc xử lý, đề xuất xử lý, Done, nhật ký). Viết Apps Script dò trùng (theo số ký hiệu + ngày), đặt tên, chuyển file vào thư mục đích, ghi link vào thẻ; chỉ chuyển dòng người dùng đã tick duyệt. Đưa script cho người dùng tự dán vào Sheet và chạy hàm cài trigger.
- Kiểm tra thế nào: tab nhật ký có dòng “Cài trigger”; Sheet không báo lỗi công thức (nếu báo #ERROR do định dạng vùng, đổi locale Sheet sang en\_US).
- Báo cáo gì: link Sheet, danh sách tab, kết quả chạy trigger.

**B3.3. Lập bản đồ DHTN**

- Làm gì: người dùng đăng nhập DHTN trên Chrome máy cơ quan (tự nhập mật khẩu). Claude đọc menu, cột danh sách văn bản đến, điền các chỗ \[D1\] đến \[D8\] ở TL1 mục 5.
- Kiểm tra thế nào: mở được danh sách văn bản đến, đọc đúng số ký hiệu, ngày, trích yếu của 3 văn bản đầu.
- Báo cáo gì: bản đồ menu đã điền, chỗ nào màn hình khác với TL1.

**B3.4. Chạy thử 1 văn bản**

- Làm gì: chọn 1 văn bản đến mới nhất, tải file về Drive hộp thư, tạo thẻ, để Apps Script đặt tên và chuyển thư mục sau khi người dùng tick duyệt.
- Kiểm tra thế nào: file nằm đúng thư mục, tên đúng quy tắc, thẻ có link mở được, không tạo bản trùng.
- Báo cáo gì: link thẻ, link file, chi phí lượt chạy.

**B3.5. Chạy thử 1 tháng**

- Làm gì: quét văn bản của tháng gần nhất \[i19\], mỗi văn bản 1 thẻ, nối văn bản liên quan (văn bản kèm theo, văn bản tham khảo).
- Kiểm tra thế nào: số thẻ bằng số văn bản DHTN hiển thị trong tháng; 5 thẻ ngẫu nhiên đủ cột.
- Báo cáo gì: số văn bản, số thẻ, số file chưa tải được, chi phí trung bình mỗi văn bản, ước tính chi phí quét toàn kho (dùng cho GĐ4).

**Tiêu chí nghiệm thu GĐ3:**

- [ ] 1 văn bản đi trọn vòng, đúng tên, đúng thư mục, thẻ có link.
- [ ] 1 tháng văn bản có đủ thẻ, không trùng.
- [ ] Apps Script chỉ chuyển dòng đã duyệt, không xoá file nào.
- [ ] Đã có con số chi phí mỗi văn bản để lập kế hoạch quét toàn kho.

## GĐ4. Đánh giá điểm khớp

**Mục tiêu cần đạt:** có bộ quy tắc điểm khớp đầu tiên; 1 chuỗi xử lý chạy đúng trên văn bản mới; văn bản điểm thấp được gắn cờ theo dõi. Toàn kho DHTN được quét hết trong giới hạn hạn mức cho phép.

Điểm khớp (0 đến 100) cho biết văn bản mới giống một quy tắc xử lý đã có đến đâu. Công thức, ngưỡng và nhóm quy tắc chi tiết ở skills/nexus-work/diem-khop/README.md (mục 3 đến 6).

| Điểm | Claude làm gì |
| --- | --- |
| Từ 80 | Đề xuất áp dụng cách xử lý của quy tắc; mọi lệnh ghi vẫn chờ xác nhận |
| 50 đến 79 | Đề xuất, người dùng xem trước khi làm |
| Dưới 50 | Gắn cờ “Theo dõi để bổ sung quy tắc”, chờ người dùng chỉ đạo; xử lý xong thì đánh giá lại để thêm quy tắc |

**B4.1. Kiểm tra hạn mức (bước bắt buộc đầu tiên)**

- Làm gì: nhờ người dùng mở Settings, mục Usage, cho biết có credit khuyến mãi không, còn bao nhiêu, hạn dùng, giới hạn theo 24 giờ (nếu có) \[i20\].
- Kiểm tra thế nào: số liệu do người dùng đọc trên màn hình, không đoán.
- Báo cáo gì: loại hạn mức đang có và trần chi mỗi ngày đề xuất. Có credit khuyến mãi: chỉ dùng credit đó. Không có: quét từng đợt nhỏ. Trong mọi trường hợp không dùng hạn mức gói Pro khi người dùng chưa cho phép.

**B4.2. Lập kế hoạch quét toàn kho**

- Làm gì: từ chi phí mỗi văn bản ở B3.5 và tổng số văn bản trên DHTN, chia các đợt quét (theo tháng, mới trước cũ sau). Văn bản cũ đã xử lý chỉ lấy thông tin, không đọc toàn văn; chỉ đọc file của văn bản mới.
- Kiểm tra thế nào: tổng chi phí dự kiến nằm trong hạn mức B4.1; mỗi đợt dưới trần ngày.
- Báo cáo gì: bảng đợt quét (phạm vi, số văn bản, chi phí ước). Chờ người dùng duyệt từng đợt trước khi chạy.

**B4.3. Lập bộ quy tắc đầu tiên**

- Làm gì: từ các văn bản đã xử lý và nơi chúng được lưu (Drive, Notion, Sheet), rút ra quy tắc: mã quy tắc, điều kiện nhận biết (cơ quan ban hành, loại văn bản, lĩnh vực, bộ phận được giao), cách xử lý, nơi lưu, điểm (diem-khop mục 3 và 6). Ghi vào tab quy tắc xử lý.
- Kiểm tra thế nào: người dùng duyệt từng quy tắc; quy tắc chỉ tạo việc cho văn bản giao bộ phận của người dùng, văn bản giao đơn vị khác chỉ lưu tra cứu.
- Báo cáo gì: danh sách quy tắc, số thẻ mỗi quy tắc phủ được.

**B4.4. Chạy chuỗi xử lý trên văn bản mới**

- Làm gì: với văn bản mới trong hộp thư, chấm điểm khớp, xếp vào tab đề xuất xử lý theo bảng ngưỡng trên. Người dùng xử lý xong thì thẻ chuyển sang tab Done.
- Kiểm tra thế nào: ít nhất 1 văn bản điểm từ 80 được xử lý đúng đề xuất; văn bản dưới 50 có cờ theo dõi.
- Báo cáo gì: số văn bản mỗi mức điểm, văn bản cần người dùng xem.

**B4.5. Hoàn thiện dần**

- Làm gì: mỗi khi người dùng xử lý xong văn bản có cờ theo dõi, đề xuất sửa quy tắc cũ hoặc thêm quy tắc mới; khi công việc phát sinh mảng mới, đề xuất chuỗi mới (diem-khop mục 5).
- Kiểm tra thế nào: tab nhật ký ghi mỗi lần sửa quy tắc, ai duyệt, ngày nào.
- Báo cáo gì: quy tắc đã thêm, sửa trong kỳ.

**Tiêu chí nghiệm thu GĐ4:**

- [ ] Đã biết loại hạn mức và trần chi mỗi ngày; không có lượt nào dùng hạn mức gói Pro khi chưa được phép.
- [ ] Bộ quy tắc đầu tiên được người dùng duyệt.
- [ ] 1 chuỗi xử lý chạy đúng trên văn bản mới, văn bản điểm thấp có cờ theo dõi.
- [ ] Có kế hoạch quét toàn kho theo đợt, đợt đầu đã chạy xong.

## GĐ5. Artifact tổng hợp

**Mục tiêu cần đạt:** 1 Artifact (trang web riêng tư trong Claude) mở được, đọc được dữ liệu thẻ văn bản, có thêm tab học tiếng Anh và tab học luật. Người dùng dùng nó hằng ngày thay cho việc mở nhiều nơi.

**B5.1. Chốt nội dung 3 tab**

- Làm gì: đề xuất nội dung để người dùng chọn. Tab Thẻ văn bản: danh sách thẻ, lọc theo trạng thái, lĩnh vực, điểm khớp, hạn xử lý. Tab Học tiếng Anh: từ vựng người dùng muốn luyện, ôn theo thẻ. Tab Học luật: văn bản pháp luật hay dùng, hiệu lực, điều khoản chính, câu hỏi ôn \[i21\].
- Kiểm tra thế nào: người dùng duyệt danh sách cột, bộ lọc của từng tab.
- Báo cáo gì: bản mô tả 3 tab đã chốt.

**B5.2. Chọn cách lấy dữ liệu**

- Làm gì: kiểm tra Artifact ở tài khoản này có đọc được connector (Google Sheets) hay không. Nếu được: đọc thẳng Sheet kho thẻ. Nếu không: Artifact giữ dữ liệu riêng và Claude đồng bộ từ Sheet sau mỗi lần cập nhật kho.
- Kiểm tra thế nào: thử đọc 5 thẻ từ nguồn đã chọn.
- Báo cáo gì: cách đã chọn, lý do, cách đồng bộ.

**B5.3. Dựng và chạy thử**

- Làm gì: dựng Artifact riêng tư (không chia sẻ công khai), nạp dữ liệu thử.
- Kiểm tra thế nào: mở trên máy tính và điện thoại; mỗi tab hiện dữ liệu, bộ lọc chạy; thêm 1 từ vựng, tải lại trang vẫn còn.
- Báo cáo gì: link Artifact, lỗi gặp phải nếu có.

**Tiêu chí nghiệm thu GĐ5:**

- [ ] Artifact mở được, ở chế độ riêng tư.
- [ ] Tab Thẻ văn bản hiện đúng số thẻ như Sheet kho thẻ.
- [ ] Tab tiếng Anh và tab luật có dữ liệu, lưu được thay đổi.
- [ ] Không có dữ liệu cá nhân hay văn bản mật trong Artifact.

## GĐ6. Nexus (chỉ giới thiệu)

**Mục tiêu cần đạt:** người dùng hiểu Nexus làm gì, gồm những module nào, và biết phải xin phép quản trị viên \[i22\] trước khi cài. Claude không tự cài, không tạo project Supabase, không sao chép mã nguồn.

Nexus là ứng dụng web quản lý công việc hành chính nhà nước, dữ liệu nằm trên cơ sở dữ liệu Supabase. Nó nối văn bản đến với nhiệm vụ, kết quả và số liệu báo cáo, để Claude tra cứu và tổng hợp nhanh.

| Module | Dùng để làm gì |
| --- | --- |
| Kho văn bản | Lưu thẻ văn bản đến, đi, liên kết văn bản liên quan |
| Nhiệm vụ và công việc | Giao, theo dõi hạn, trạng thái công việc của từng người |
| Kết quả nhiệm vụ | Ghi kết quả, minh chứng (link Drive) cho từng nhiệm vụ |
| Số liệu và chỉ tiêu | Lưu số liệu cộng dồn, phục vụ báo cáo định kỳ |
| Hồ sơ công việc | Gom văn bản, nhiệm vụ, kết quả của một việc vào một hồ sơ |
| Lĩnh vực dùng chung | Danh mục lĩnh vực thống nhất với cây thư mục Drive |
| Đánh giá, KPI | Theo dõi mức độ hoàn thành theo kỳ |

**B6.1. Giới thiệu khi người dùng hỏi**

- Làm gì: chỉ khi người dùng hỏi về Nexus, giải thích theo bảng trên, nói rõ GĐ3 và GĐ4 vẫn chạy đủ khi chưa có Nexus.
- Kiểm tra thế nào: người dùng nói được Nexus thêm gì so với Sheet kho thẻ.
- Báo cáo gì: câu hỏi của người dùng và phần đã giải thích.

**B6.2. Chuyển yêu cầu cài đặt cho quản trị viên**

- Làm gì: nếu người dùng muốn dùng Nexus, soạn sẵn 1 tin nhắn để người dùng tự gửi quản trị viên \[i22\]: đơn vị, nhu cầu, kết quả GĐ0 đến GĐ4. Nếu GĐ0 thấy Nexus đã được cài mà chưa có phép, ghi vào tin nhắn để quản trị viên xử lý.
- Kiểm tra thế nào: tin nhắn không chứa mật khẩu, key.
- Báo cáo gì: bản tin nhắn. Dừng tại đây cho đến khi quản trị viên cho phép.

**Tiêu chí nghiệm thu GĐ6:**

- [ ] Người dùng hiểu các module chính của Nexus.
- [ ] Người dùng biết cài đặt phải có phép quản trị viên.
- [ ] Claude không tạo, sửa bất cứ thứ gì liên quan đến Nexus khi chưa có phép.

## Kiểm tra cập nhật phiên bản (định kỳ)

**Mục tiêu cần đạt:** tài khoản luôn biết mình đang dùng phiên bản repo nào, thấy bản mới khi có, và chỉ áp dụng phần người dùng đồng ý. Quy trình gốc: `quy-trinh/kiem-tra-cap-nhat.md` của repo công khai.

**Khi nào:** mỗi tháng một lần (phiên làm việc đầu tiên trong tháng), và bất cứ khi nào người dùng hỏi “có bản mới không”.

**BC.1. So phiên bản (chỉ đọc)**

- Làm gì: đọc `phien_ban_repo_cong_khai` trong `khai-bao.json`, đọc `VERSION` và `CHANGELOG.md` trên nhánh main của repo công khai.
- Kiểm tra thế nào: hai số bằng nhau thì báo một dòng “đang dùng bản mới nhất x.y.z” và dừng.
- Báo cáo gì: nếu khác, liệt kê từng mục CHANGELOG mới hơn: phiên bản, ngày, phần sửa. Số đầu (x) đổi nghĩa là cấu trúc file khai báo đổi, phải sửa `khai-bao.json`.

**BC.2. Đề xuất áp dụng**

- Làm gì: với từng mục, nói rõ thay file skill nào, có đụng chỗ người dùng đã tự sửa không.
- Kiểm tra thế nào: người dùng đồng ý hoặc bỏ qua từng mục.
- Báo cáo gì: danh sách mục áp dụng, mục bỏ qua.

**BC.3. Áp dụng và ghi nhật ký**

- Làm gì: chỉ áp dụng mục đã được đồng ý vào bản sao riêng tư, tải lại skill đã đổi, cập nhật `phien_ban_repo_cong_khai`, ghi 1 dòng nhật ký (ngày, phiên bản, mục đã áp, mục bỏ qua).
- Kiểm tra thế nào: chạy lại phép thử ở B2.5.
- Báo cáo gì: phiên bản mới đang dùng, kết quả phép thử.

**Không bao giờ:** tự ghi đè `khai-bao.json`, kho nhân sự hay dữ liệu riêng; đưa dữ liệu riêng lên repo công khai. Thấy lỗi chung của skill thì báo người duy trì repo \[i22\], không tự sửa repo công khai.

**Tiêu chí nghiệm thu:**

- [ ] Lần kiểm tra gần nhất có ngày và kết quả trong nhật ký.
- [ ] `phien_ban_repo_cong_khai` khớp với phiên bản đã áp dụng thật.

## Phụ lục. Thông tin người dùng tự điền

Claude hỏi theo ký hiệu, chỉ hỏi mục còn thiếu sau GĐ0. Không ghi mật khẩu vào bất kỳ ô nào.

| Ký hiệu | Nội dung | Dùng ở |
| --- | --- | --- |
| i1 | Họ tên, cách xưng hô | GĐ1 |
| i2 | Chức vụ, bộ phận công tác | GĐ1, GĐ4 |
| i3 | Tên đăng nhập DHTN (không ghi mật khẩu) | GĐ1, GĐ3 |
| i4 | Lĩnh vực, nhiệm vụ được phân công | GĐ1, GĐ3 |
| i5 | Tên đơn vị đầy đủ như trên văn bản | GĐ1, GĐ2 |
| i6 | Lãnh đạo ký văn bản và thẩm quyền ký | GĐ1, GĐ2 |
| i7 | Các bộ phận trong đơn vị | GĐ1, GĐ4 |
| i8 | Địa bàn, cấp trên trực tiếp | GĐ1 |
| i9 | Nguồn văn bản đến (mặc định DHTN https://dhtn.dcs.vn) | GĐ1, GĐ3 |
| i10 | Máy dùng để quét và tải văn bản | GĐ1, GĐ3 |
| i11 | Chrome có tiện ích Claude chưa | GĐ1, GĐ2 |
| i12 | Ứng dụng Claude hay dùng | GĐ1 |
| i13 | Thư mục Drive gốc lưu văn bản | GĐ2, GĐ3 |
| i14 | Google Sheet kho thẻ văn bản | GĐ2, GĐ3, GĐ5 |
| i15 | Workspace Notion (nếu dùng) | GĐ2 |
| i16 | Repo GitHub riêng tư | GĐ2 |
| i17 | Project Supabase (chỉ khi quản trị viên cho phép) | GĐ6 |
| i18 | Văn bản hướng dẫn thể thức áp dụng cho đơn vị | GĐ2 (skill the-thuc-van-ban) |
| i19 | Tháng chạy thử quét đầu tiên | GĐ3 |
| i20 | Hạn mức đang có: credit khuyến mãi, số còn lại, hạn, giới hạn 24 giờ | GĐ4 |
| i21 | Danh sách văn bản pháp luật muốn học | GĐ5 |
| i22 | Cách liên hệ quản trị viên hệ thống | GĐ0, GĐ6 |

Nơi ghi từng ký hiệu: i1 đến i4 vào nhóm `nguoi_dung`, i5 và i8 vào nhóm `co_quan` của `khai-bao.json`; i6, i7 vào kho nhân sự `nhan-su/<ma-xa>.json`; i13 đến i17 vào nhóm `kho`. Các mục còn lại là quy ước làm việc, ghi vào project instructions.

Các chỗ \[D1\] đến \[D8\] (tên menu, cột màn hình DHTN) điền ở B3.3 theo TL1 mục 5.
