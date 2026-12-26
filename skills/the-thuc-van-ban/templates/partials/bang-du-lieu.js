/**
 * partials/bang-du-lieu.js - BẢNG DỮ LIỆU (biên bản, phụ lục)
 * ==============================================================
 * Định dạng theo references/phu-luc-bang.md; mọi thông số lấy từ BANG_DU_LIEU
 * trong config/config.js (nguồn duy nhất).
 *   - Header: KHÔNG tô màu (người dùng chốt 14/10/2026), chữ đen đậm, căn giữa, spacing 120/120
 *   - Dữ liệu: 13pt, spacing 0/0 line 240 (AUTO), cột STT căn giữa,
 *     cột nội dung căn đều 2 bên
 */

const {
  Table, TableRow, TableCell, WidthType, AlignmentType, Paragraph,
  VerticalAlign,
} = require('docx');
const { r, runsCoLink, solidBorders } = require('./base');
const { BANG_DU_LIEU, contentWidth } = require('../config/config');

const CAN = {
  giua: AlignmentType.CENTER,
  deu: AlignmentType.JUSTIFIED,
  trai: AlignmentType.LEFT,
};

/**
 * @param {object} o
 * @param {string}   [o.loai]     - loại VB để lấy bề rộng thân trang (mặc định MAC_DINH)
 * @param {string[]} o.tieuDe     - tiêu đề các cột
 * @param {number[]} o.tiLeCot    - tỉ lệ bề rộng các cột (tự quy về contentWidth)
 * @param {string[]} [o.canCot]   - 'giua' | 'deu' | 'trai' cho từng cột (mặc định: cột 1 giữa, còn lại đều)
 * @param {string[][]} o.hang     - các hàng dữ liệu (mảng chuỗi, đúng số cột)
 * (Tham số coMau ĐÃ BỎ 14/10/2026 — bảng luôn không tô màu; truyền coMau sẽ bị bỏ qua kèm cảnh báo.)
 * @param {boolean}  [o.hangCuoiDam=false] - true: hàng cuối (Tổng cộng) in đậm
 * @param {number}   [o.noiRong=0] - nới bảng ra ngoài lề mỗi bên (DXA). CHỈ cho PHỤ LỤC nhiều cột số, phải kèm
 *                                 phuLucNhieuCotSo:true. Bảng trong THÂN văn bản cấm nới (lỗi 14/10/2026: bảng tràn lề).
 * @param {boolean}  [o.phuLucNhieuCotSo=false] - xác nhận bảng là phụ lục nhiều cột số (mới được dùng noiRong)
 * @param {number}   [o.rongTong]  - ghi đè tổng bề rộng bảng (DXA) — dùng cho phụ lục khổ ngang (partials/phu-luc.js)
 * HÀNG NHÓM: phần tử của `hang` dạng { nhom: 'Tên đơn vị' } → 1 dòng gộp hết cột (không nền, chữ đậm).
 */
function bangDuLieu({ loai = 'MAC_DINH', tieuDe, tiLeCot, canCot, hang, coMau, hangCuoiDam = false, noiRong = 0, phuLucNhieuCotSo = false, rongTong }) {
  const B = BANG_DU_LIEU;
  if (coMau !== undefined) console.warn('[the-thuc-van-ban] bangDuLieu: tham số coMau đã bỏ — bảng LUÔN không tô màu (người dùng chốt 14/10/2026).');
  if (noiRong && !phuLucNhieuCotSo) {
    throw new Error('[the-thuc-van-ban] bangDuLieu: noiRong chỉ dùng cho PHỤ LỤC nhiều cột số (truyền thêm phuLucNhieuCotSo: true). ' +
      'Bảng trong thân văn bản phải nằm trong lề — chỉnh tiLeCot hoặc rút gọn nội dung ô.');
  }
  const W = rongTong || (contentWidth(loai) + noiRong * 2);
  const tong = tiLeCot.reduce((a, b) => a + b, 0);
  const colW = tiLeCot.map((t) => Math.round((W * t) / tong));
  colW[colW.length - 1] += W - colW.reduce((a, b) => a + b, 0);
  const can = (canCot || tieuDe.map((_, i) => (i === 0 ? 'giua' : B.canNoiDung))).map((c) => CAN[c]);

  const cell = (text, i, isHead, dam = false) => new TableCell({
    borders: solidBorders,
    verticalAlign: VerticalAlign.CENTER,
    width: { size: colW[i], type: WidthType.DXA },
    margins: B.margins,
    children: [new Paragraph({
      alignment: isHead ? AlignmentType.CENTER : can[i],
      spacing: isHead ? B.spacingTieuDe : B.spacingDuLieu,
      // Ô dữ liệu: hỗ trợ [số](url)/ký-hiệu để gắn link vào số ký hiệu; ô tiêu đề giữ nguyên run thường (có màu)
      children: isHead ? [r(text, { size: B.size, bold: true })]
                       : runsCoLink(text, { size: B.size, bold: dam }),
    })],
  });

  const head = new TableRow({ tableHeader: true, children: tieuDe.map((t, i) => cell(t, i, true)) });
  const nhomRow = (text) => new TableRow({ cantSplit: true, children: [new TableCell({
    columnSpan: tieuDe.length, borders: solidBorders, verticalAlign: VerticalAlign.CENTER,
    width: { size: W, type: WidthType.DXA }, margins: B.margins,
    children: [new Paragraph({ alignment: AlignmentType.LEFT, keepNext: true, spacing: B.spacingDuLieu, children: [r(text, { size: B.size, bold: true })] })],
  })] });
  const body = hang.map((h, k) => (h && h.nhom !== undefined)
    ? nhomRow(h.nhom)
    : new TableRow({ cantSplit: true, children: h.map((t, i) => cell(String(t), i, false, hangCuoiDam && k === hang.length - 1)) }));
  return new Table({
    width: { size: W, type: WidthType.DXA },
    indent: noiRong ? { size: -noiRong, type: WidthType.DXA } : undefined,
    columnWidths: colW,
    borders: solidBorders,
    rows: [head, ...body],
  });
}

module.exports = { bangDuLieu };
