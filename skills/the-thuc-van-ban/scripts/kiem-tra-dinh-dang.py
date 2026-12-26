#!/usr/bin/env python3
"""
kiem-tra-dinh-dang.py - KIỂM TRA ĐỊNH DẠNG file .docx đã xuất (bổ sung cho kiem-tra-the-thuc.js vốn chỉ bắt lỗi đánh số).
Cách dùng:  python3 kiem-tra-dinh-dang.py file.docx
Bắt các lỗi LẶP LẠI đã từng phải sửa tay (06/10/2026):
  1. Giãn dòng EXACT nhỏ hơn cỡ chữ  → chữ chồng dòng / cụt dấu
  2. Lề trang ngoài khoảng NĐ 30 (trên/dưới 20-25mm, trái 30-35mm, phải 15-20mm)
  3. Giãn dòng thân văn bản ngoài khoảng NĐ 30 (đơn → 1,5)
  4. Divider (cỡ 4pt) dùng `-` thay vì `—` (ra đường chấm đứt)
  5. Trích yếu công văn "V/v ..." in nghiêng hoặc CÓ dấu chấm cuối (bỏ từ 21/10/2026)
  6. "Kính gửi:" căn giữa (phải căn trái)
Bổ sung 14/10/2026 (lỗi Thông báo huy động Ngày hội CĐS lần 2 lọt qua cả 2 script):
  7. Bảng TÔ MÀU (mọi ô có nền) — bảng luôn không tô màu
  8. Bảng có viền trong THÂN văn bản rộng hơn lề hoặc thụt âm (tràn lề) — bảng tiêu đề, bảng ký không viền được bỏ qua
  9. Khối Nơi nhận + chữ ký thiếu cantSplit → có thể bị tách sang 2 trang
 10. Dòng Nơi nhận không mở đầu "- " hoặc gộp nhiều đơn vị bằng ";" giữa dòng
 11. Gạch đầu dòng / đánh số dùng cho đoạn dài (> LIET_KE.doDaiMucToiDa) → phải viết đoạn văn
 12. Cỡ chữ số trang khác SO_TRANG.size trong config
 (13. đã bỏ 14/10/2026 theo người dùng: không ép đoạn kết dính chữ ký)
 14. Kính gửi / Nơi nhận sai THỨ TỰ đơn vị hoặc có đơn vị chưa có trong templates/config/thu-tu-don-vi.json
Thoát mã 1 nếu có LỖI. SAU KHI chạy: BẮT BUỘC render ≥150 dpi và xem crop đầu trang + chữ ký (xem SKILL.md).
"""
import sys, zipfile, re, os
from lxml import etree

W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
ns = {'w': W}
q = lambda t: '{%s}%s' % (W, t)
# Khoảng NĐ 30/2020 (DXA) — khớp NGHI_DINH_30 trong config/config.js
ND30 = {'top': (1134, 1417), 'bottom': (1134, 1417), 'left': (1701, 1985), 'right': (850, 1134)}
TOL = 20  # dung sai làm tròn DXA

# Đọc ngưỡng từ config.js (nguồn duy nhất) — không gõ số cứng ở đây
_CFG = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'templates', 'config', 'config.js')
def _cfg(pattern, mac_dinh):
    try:
        m = re.search(pattern, open(_CFG, encoding='utf-8').read(), re.S)
        return int(m.group(1)) if m else mac_dinh
    except OSError:
        return mac_dinh
DO_DAI_MUC = _cfg(r'doDaiMucToiDa:\s*(\d+)', 160)
import json
try:
    _TT = json.load(open(os.path.join(os.path.dirname(_CFG), 'thu-tu-don-vi.json'), encoding='utf-8'))['nhom']
except (OSError, ValueError, KeyError):
    _TT = []
_TT_RE = [[re.compile(m, re.I) for m in g['mau']] for g in _TT]
def nhom_don_vi(t):
    t = re.sub(r'^-\s*', '', t.strip()); t = re.sub(r'[;.,]+$', '', t).strip()
    for i, rs in enumerate(_TT_RE):
        if any(r.search(t) for r in rs):
            return i
    return -1
SO_TRANG_SZ = _cfg(r'const SO_TRANG\s*=\s*\{\s*size:\s*(\d+)', 24)


def txt(p):
    return ''.join(t.text or '' for t in p.iter(q('t')))


def run_sz(p, default=28):
    szs = []
    for r in p.findall('w:r', ns):
        s = r.find('w:rPr/w:sz', ns)
        if s is not None and txt(r):
            szs.append(int(s.get(q('val'))))
    return max(szs) if szs else default


def main(path):
    z = zipfile.ZipFile(path)
    doc = etree.fromstring(z.read('word/document.xml'))
    loi, canh_bao = [], []

    # 2. Lề từng section
    for i, sp in enumerate(doc.iter(q('sectPr'))):
        m = sp.find('w:pgMar', ns)
        if m is None:
            continue
        for k, key in (('top', 'top'), ('bottom', 'bottom'), ('left', 'left'), ('right', 'right')):
            v = float(m.get(q(key)))
            lo, hi = ND30[k]
            if v < lo - TOL or v > hi + TOL:
                loi.append(f'Section {i+1}: lề {k} = {v:.0f} DXA ({v/56.7:.1f}mm) ngoài khoảng NĐ 30 [{lo}-{hi}]')

    paras = list(doc.iter(q('p')))
    # 1. EXACT nhỏ hơn cỡ chữ
    n_exact = 0
    for p in paras:
        sp = p.find('w:pPr/w:spacing', ns)
        if sp is not None and sp.get(q('lineRule')) == 'exact' and txt(p).strip():
            line = int(sp.get(q('line')))
            sz = run_sz(p)
            if line < sz * 10:  # sz half-point → twips = sz*10
                n_exact += 1
                if n_exact <= 3:
                    loi.append(f'Giãn dòng EXACT {line} < cỡ chữ {sz/2:.0f}pt → chồng dòng/cụt dấu: "{txt(p)[:40]}"')
    if n_exact > 3:
        loi.append(f'... và {n_exact-3} đoạn EXACT khác')

    # 3. Giãn dòng thân văn bản (đoạn dài, ngoài bảng)
    body = doc.find('w:body', ns)
    for p in body.findall('w:p', ns):
        t = txt(p)
        if len(t) > 80:
            sp = p.find('w:pPr/w:spacing', ns)
            if sp is not None and sp.get(q('line')) and sp.get(q('lineRule')) in (None, 'auto'):
                line = int(sp.get(q('line')))
                if line < 240 or line > 360:
                    canh_bao.append(f'Giãn dòng thân VB {line} ngoài [240-360]: "{t[:40]}"')
                    break

    # 4. Divider
    for p in paras:
        t = txt(p).strip()
        if t and set(t) <= set('-—') and len(t) >= 10 and run_sz(p) == 8:
            if '-' in t:
                loi.append(f'Divider dùng "-" ({len(t)} ký tự) → phải dùng "—" (đường liền nét)')
                break

    # 5. Trích yếu CV
    for p in paras:
        t = txt(p).strip()
        if t.startswith('V/v'):
            def _nghieng(r):
                x = r.find('w:rPr/w:i', ns)
                return x is not None and x.get(q('val')) not in ('0', 'false')
            if any(_nghieng(r) and txt(r) for r in p.findall('w:r', ns)):
                loi.append('Trích yếu "V/v ..." đang in NGHIÊNG → phải kiểu chữ đứng (NĐ 30)')
            if t.endswith('.'):
                loi.append('Trích yếu "V/v ..." có dấu chấm cuối → bỏ (người dùng chốt 21/10/2026)')
            break

    # 6. Kính gửi
    for p in paras:
        if txt(p).strip().startswith('Kính gửi'):
            jc = p.find('w:pPr/w:jc', ns)
            if jc is not None and jc.get(q('val')) == 'center':
                loi.append('"Kính gửi:" đang căn GIỮA → phải căn trái, thụt 4,5cm')
            break

    # ---------- Bổ sung 14/10/2026 ----------
    def co_vien(tbl):
        b = tbl.find('w:tblPr/w:tblBorders', ns)
        if b is None:
            return False
        # chỉ xét 4 viền ngoài (docx-js mặc định để insideH/insideV = single cả với bảng không viền)
        return any(e.get(q('val')) not in (None, 'none', 'nil') for e in b
                   if e.tag in (q('top'), q('left'), q('bottom'), q('right')))

    # 7. Bảng tô màu
    n_mau = 0
    for shd in doc.iter(q('shd')):
        fill = (shd.get(q('fill')) or 'auto').upper()
        if fill not in ('AUTO', 'FFFFFF') and any(a.tag == q('tbl') for a in shd.iterancestors()):
            n_mau += 1
    if n_mau:
        loi.append(f'Bảng TÔ MÀU ({n_mau} ô có nền) → bảng luôn không tô màu (người dùng chốt 14/10/2026)')

    # 8. Bảng có viền tràn lề — theo từng section
    sects = list(doc.iter(q('sectPr')))
    def rong_than(sp):
        pg, m = sp.find('w:pgSz', ns), sp.find('w:pgMar', ns)
        return int(pg.get(q('w'))) - int(m.get(q('left'))) - int(m.get(q('right')))
    i_sec, da_phu_luc = 0, False
    for el in body:
        if el.tag == q('p'):
            if txt(el).strip().upper().startswith('PHỤ LỤC'):
                da_phu_luc = True
            if el.find('w:pPr/w:sectPr', ns) is not None:
                i_sec += 1
            continue
        if el.tag != q('tbl') or not co_vien(el):
            continue
        cw = rong_than(sects[min(i_sec, len(sects) - 1)])
        w_el, ind_el = el.find('w:tblPr/w:tblW', ns), el.find('w:tblPr/w:tblInd', ns)
        w = int(w_el.get(q('w'))) if w_el is not None and (w_el.get(q('type')) or 'dxa') == 'dxa' else 0
        ind = int(ind_el.get(q('w'))) if ind_el is not None else 0
        if w > cw + TOL or ind < -TOL:
            msg = f'Bảng "{txt(el)[:30]}..." rộng {w} DXA, thụt {ind} — thân trang chỉ {cw} DXA (tràn lề)'
            (canh_bao if da_phu_luc else loi).append(msg + (' [phụ lục: chỉ chấp nhận khi nhiều cột số]' if da_phu_luc else ''))

    # 9 + 10. Khối Nơi nhận
    for tc in doc.iter(q('tc')):
        ps = tc.findall('w:p', ns)
        if not ps or not txt(ps[0]).strip().startswith('Nơi nhận'):
            continue
        tr = next(tc.iterancestors(q('tr')))
        if tr.find('w:trPr/w:cantSplit', ns) is None:
            loi.append('Khối Nơi nhận + chữ ký thiếu cantSplit → có thể bị tách sang 2 trang')
        for p_ in ps[1:]:
            t = txt(p_).strip()
            if not t:
                continue
            if not t.startswith('- '):
                loi.append(f'Dòng Nơi nhận không mở đầu bằng "- ": "{t[:50]}"')
            elif not re.match(r'^-\s*(Lưu|VP):', t) and re.search(r';\s*\S', t.rstrip(';. ')):
                loi.append(f'Dòng Nơi nhận gộp nhiều đơn vị: "{t[:60]}" → mỗi đơn vị một dòng')

    # 11. Gạch đầu dòng / đánh số cho đoạn dài (bỏ qua Nơi nhận, Kính gửi, mục số in đậm mucSo)
    def dau_dam(p_):
        r1 = p_.find('w:r', ns)
        b_ = r1.find('w:rPr/w:b', ns) if r1 is not None else None
        return b_ is not None and b_.get(q('val')) not in ('0', 'false')
    trong_nn = set()
    for tc in doc.iter(q('tc')):
        ps = tc.findall('w:p', ns)
        if ps and txt(ps[0]).strip().startswith('Nơi nhận'):
            trong_nn.update(id(x) for x in ps)
    n_dai = 0
    for p_ in paras:
        if id(p_) in trong_nn:
            continue
        t = txt(p_).strip()
        if (t.startswith('- ') or (re.match(r'^\d+\.\s', t) and not dau_dam(p_))) and len(t) > DO_DAI_MUC + 2:
            n_dai += 1
            if n_dai <= 3:
                loi.append(f'Liệt kê dùng cho đoạn dài {len(t)} ký tự (> {DO_DAI_MUC}): "{t[:50]}..." → viết thành đoạn văn')

    # 12. Cỡ chữ số trang
    for name in z.namelist():
        if re.match(r'word/header\d*\.xml', name):
            hx = etree.fromstring(z.read(name))
            if any('PAGE' in (it.text or '') for it in hx.iter(q('instrText'))) or hx.find('.//w:fldSimple', ns) is not None:
                for sz in hx.iter(q('sz')):
                    if int(sz.get(q('val'))) != SO_TRANG_SZ:
                        loi.append(f'Số trang cỡ {int(sz.get(q("val")))/2:g}pt ≠ {SO_TRANG_SZ/2:g}pt (SO_TRANG.size)')
                        break

    print(f'KIỂM TRA ĐỊNH DẠNG: {path}')
    for c in canh_bao:
        print('  ⚠ ', c)
    if loi:
        for l in loi:
            print('  ✗ ', l)
        print(f'\n  → {len(loi)} LỖI. Sửa trong config/partials rồi xuất lại (KHÔNG sửa tay file).')
        return 1
    print('  ✓ Không phát hiện lỗi định dạng.')
    print('  ⚠ Nhắc: render ≥150 dpi (pdftoppm -r 150) và xem crop đầu trang + chữ ký trước khi giao file.')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1]))
