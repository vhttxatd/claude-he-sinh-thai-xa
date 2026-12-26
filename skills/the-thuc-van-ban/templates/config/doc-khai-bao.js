/**
 * doc-khai-bao.js - ĐỌC FILE KHAI BÁO NGƯỜI DÙNG + KHO NHÂN SỰ THEO THỜI GIAN
 * Đường dẫn: KHAI_BAO_PATH / NHAN_SU_PATH, hoặc tự tìm trong <gốc>/cau-hinh, <skill>/cau-hinh.
 * Quy tắc chọn người: theo ngày ký/ngày ban hành VB; trùng hoặc thiếu → báo lỗi, AI hỏi người dùng.
 */
const fs = require('fs');
const path = require('path');

// Gốc chứa các skill: repo claude-skills (khi chạy từ repo) hoặc thư mục skill đã cài (vd /mnt/skills/...)
const GOC = path.resolve(__dirname, '../../..');
const SKILL = path.resolve(__dirname, '../..');

function timFile(dsUngVien, tenFile) {
  const co = dsUngVien.filter(Boolean).find((p) => fs.existsSync(p));
  if (!co) {
    throw new Error(`[khai-bao] Chưa có ${tenFile}. Đã tìm: ${dsUngVien.filter(Boolean).join(' | ')}. ` +
      'Sao từ cau-hinh/mau.json rồi điền thông tin đơn vị (xem cau-hinh/README.md).');
  }
  return co;
}

// Thứ tự tìm: biến môi trường → <gốc>/quy-tac-chung/cau-hinh → <gốc>/cau-hinh → <skill>/cau-hinh (khi skill cài lẻ, chép kèm thư mục cau-hinh)
const KHAI_BAO_PATH = timFile([
  process.env.KHAI_BAO_PATH,
  path.join(GOC, 'quy-tac-chung', 'cau-hinh', 'khai-bao.json'),
  path.join(GOC, 'cau-hinh', 'khai-bao.json'),
  path.join(SKILL, 'cau-hinh', 'khai-bao.json'),
], 'file khai báo khai-bao.json');
const KHAI_BAO = JSON.parse(fs.readFileSync(KHAI_BAO_PATH, 'utf8'));

const tuongDoi = KHAI_BAO.kho_nhan_su || '';
const NHAN_SU_PATH = timFile([
  process.env.NHAN_SU_PATH,
  path.isAbsolute(tuongDoi) ? tuongDoi : null,
  path.join(path.dirname(KHAI_BAO_PATH), '..', tuongDoi),
  path.join(GOC, tuongDoi),
  path.join(path.dirname(KHAI_BAO_PATH), path.basename(tuongDoi)),
], `kho nhân sự (${tuongDoi})`);
const NHAN_SU = JSON.parse(fs.readFileSync(NHAN_SU_PATH, 'utf8'));

/** 'YYYY-MM-DD' | Date | undefined → 'YYYY-MM-DD' (mặc định hôm nay) */
function chuanNgay(ngay) {
  if (!ngay) ngay = new Date();
  if (ngay instanceof Date) {
    const p = (n) => String(n).padStart(2, '0');
    return `${ngay.getFullYear()}-${p(ngay.getMonth() + 1)}-${p(ngay.getDate())}`;
  }
  const m = String(ngay).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);   // dd/mm/yyyy
  if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  return String(ngay);
}

const trongKhoang = (x, ngay) => (!x.tu_ngay || x.tu_ngay <= ngay) && (!x.den_ngay || ngay <= x.den_ngay);

/** Chọn 1 bản ghi hiệu lực tại ngày; trùng/thiếu → throw để AI hỏi người dùng. */
function chonTheoNgay(ds, ngay, moTa) {
  const n = chuanNgay(ngay);
  const hop = (ds || []).filter((x) => trongKhoang(x, n));
  if (hop.length === 1) return hop[0];
  if (hop.length === 0) throw new Error(`[khai-bao] Không có ${moTa} hiệu lực ngày ${n}. Hỏi người dùng hoặc lấy người ký thực tế.`);
  throw new Error(`[khai-bao] Trùng ${moTa} ngày ${n}: ${hop.map((x) => x.ho_ten || x.ma).join(', ')}. Hỏi người dùng.`);
}

/** LANHDAO tại một ngày: { key: { hoTen, chucDanh, chucDanhDay, tieuDeYKien } } — key thiếu người thì bỏ qua. */
function lanhDaoTheoNgay(ngay) {
  const kq = {};
  for (const [key, cd] of Object.entries(NHAN_SU.chuc_danh_ky || {})) {
    let ng;
    try { ng = chonTheoNgay(cd.nguoi, ngay, `người giữ "${key}"`); } catch (e) { continue; }
    kq[key] = { hoTen: ng.ho_ten, chucDanh: cd.chucDanh, chucDanhDay: cd.chucDanhDay ?? null };
    if (cd.tieuDeYKien) kq[key].tieuDeYKien = cd.tieuDeYKien;
  }
  return kq;
}

/** Lấy 1 lãnh đạo; báo lỗi rõ khi trùng/thiếu (không im lặng bỏ qua). */
function layLanhDao(key, ngay) {
  const cd = (NHAN_SU.chuc_danh_ky || {})[key];
  if (!cd) throw new Error(`[khai-bao] Chức danh "${key}" không có trong kho nhân sự.`);
  const ng = chonTheoNgay(cd.nguoi, ngay, `người giữ "${key}"`);
  const kq = { hoTen: ng.ho_ten, chucDanh: cd.chucDanh, chucDanhDay: cd.chucDanhDay ?? null };
  if (ng.chuc_danh_ky) kq.chucDanhNguoi = ng.chuc_danh_ky;   // chức danh riêng của người đó (vd BÍ THƯ / THAY BÍ THƯ)
  if (cd.tieuDeYKien) kq.tieuDeYKien = cd.tieuDeYKien;
  return kq;
}

/** Đơn vị trực thuộc còn hiệu lực tại ngày (mặc định hôm nay). */
function donViTheoNgay(ngay) {
  const n = chuanNgay(ngay);
  return (NHAN_SU.don_vi || []).filter((x) => trongKhoang(x, n));
}

module.exports = { KHAI_BAO_PATH, NHAN_SU_PATH, KHAI_BAO, NHAN_SU, chuanNgay, chonTheoNgay, lanhDaoTheoNgay, layLanhDao, donViTheoNgay };
