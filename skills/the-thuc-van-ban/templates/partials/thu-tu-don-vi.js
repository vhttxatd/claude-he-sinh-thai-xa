/**
 * partials/thu-tu-don-vi.js - SẮP XẾP THỨ TỰ ĐƠN VỊ (Kính gửi, Nơi nhận)
 * ======================================================================
 * người dùng chốt 14/10/2026: Kính gửi và Nơi nhận xếp đơn vị theo CÙNG một thứ tự nhóm:
 *   cấp trên/đơn vị yêu cầu → Đảng ủy → HĐND → lãnh đạo UBND → MTTQ → đoàn thể
 *   → các cơ quan chuyên môn → đơn vị sự nghiệp → lực lượng vũ trang → trường học → cấp ấp → ngoài hệ thống.
 * Bảng nhóm + mẫu nhận diện: config/thu-tu-don-vi.json (NGUỒN DUY NHẤT, script Python cũng đọc file này).
 * Đơn vị không khớp nhóm nào → ném lỗi (bổ sung mẫu vào JSON, không tự đoán vị trí).
 */

const { THU_TU_DON_VI } = require('../config/config');

const NHOM = THU_TU_DON_VI.nhom.map((n, i) => ({ ...n, i, re: n.mau.map((m) => new RegExp(m, 'i')) }));

/** Bỏ "- " đầu dòng và dấu ";" "." cuối dòng để nhận diện. */
const lamSach = (s) => String(s).trim().replace(/^-\s*/, '').replace(/[;.,]+$/, '').trim();

/** Chỉ số nhóm của một đơn vị (0 = đầu tiên), hoặc -1 nếu không nhận diện được. */
function nhomDonVi(s) {
  const t = lamSach(s);
  const n = NHOM.find((g) => g.re.some((r) => r.test(t)));
  return n ? n.i : -1;
}

/**
 * Sắp xếp ổn định theo nhóm (giữ thứ tự gốc trong cùng nhóm).
 * Dòng giữ chỗ chứa "[" (vd "[Các đơn vị thực hiện]") được để cuối, không báo lỗi.
 * @param {string[]} ds
 * @param {string} viTri - 'Kính gửi' | 'Nơi nhận' (để báo lỗi rõ)
 */
function xepDonVi(ds, viTri = 'Nơi nhận') {
  const coSo = ds.map((s, k) => {
    if (/\[/.test(s)) return { s, k, n: 999 };
    const n = nhomDonVi(s);
    if (n < 0) {
      throw new Error(
        `[the-thuc-van-ban] ${viTri}: không xác định được nhóm thứ tự của "${lamSach(s)}".\n` +
        '   → Bổ sung mẫu nhận diện vào đúng nhóm trong templates/config/thu-tu-don-vi.json (người dùng chốt thứ tự 14/10/2026).'
      );
    }
    return { s, k, n };
  });
  return coSo.sort((a, b) => a.n - b.n || a.k - b.k).map((x) => x.s);
}

module.exports = { nhomDonVi, xepDonVi, lamSach };
