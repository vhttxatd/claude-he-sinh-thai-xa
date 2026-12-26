#!/usr/bin/env bash
# =============================================================================
# kiem-tra-truoc-giao.sh — CỔNG CHẶN CUỐI trước khi giao file .docx cho người dùng
# (người dùng chốt 14/10/2026, sau lỗi Thông báo huy động Ngày hội CĐS lần 2:
#  bước xem ảnh bị làm ở 80 dpi, bước 4/4b bị bỏ, script không chạy lại sau lần sửa cuối.)
#
# Cách dùng:
#   bash kiem-tra-truoc-giao.sh <file1.docx> [file2.docx ...] [--ngoai] [--cho-phep-thieu-link]
#     --ngoai               : văn bản gửi ra ngoài xã (thân VB phải ghi "xã <địa danh>")
#     --cho-phep-thieu-link : CHỈ dùng khi đã tra bảng quản lý VB mà văn bản dẫn chiếu không có file,
#                             và PHẢI báo người dùng văn bản nào thiếu link
#
# Việc script làm, theo đúng thứ tự, cho TỪNG file:
#   1. kiem-tra-the-thuc.js   (đánh số, gạch đầu dòng, link dẫn chiếu, footnote)
#   2. kiem-tra-dinh-dang.py  (lề, giãn dòng, divider, bảng tô màu/tràn lề, Nơi nhận, chữ ký tách trang, số trang)
#   3. Chuyển PDF, đếm trang, render MỌI trang ở 150 dpi vào thư mục kt-anh/
#   4. Quét chuỗi địa danh (co_quan.dia_danh) trong thân (VB nội bộ chỉ được ở tiêu đề + địa danh) và dấu gạch dài
# Thoát mã 1 nếu BẤT KỲ bước nào có LỖI → KHÔNG được giao file.
# Thoát mã 0 → vẫn PHẢI dùng Read xem TỪNG ảnh trong danh sách in ra (script không thay được mắt người).
# =============================================================================
set -u
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
NODE_PATH="${NODE_PATH:-/home/claude/.npm-global/lib/node_modules:$(npm root -g 2>/dev/null)}"
export NODE_PATH
DIA_DANH="$(node -e "process.stdout.write(require('$DIR/../templates/config/doc-khai-bao').KHAI_BAO.co_quan.dia_danh)")" || { echo "✗ Chưa đọc được cau-hinh/khai-bao.json"; exit 1; }

CO=(); FILES=()
for a in "$@"; do
  case "$a" in
    --ngoai|--cho-phep-thieu-link) CO+=("$a") ;;
    *) FILES+=("$a") ;;
  esac
done
[ ${#FILES[@]} -eq 0 ] && { echo "Cách dùng: bash kiem-tra-truoc-giao.sh <file.docx> ... [--ngoai] [--cho-phep-thieu-link]"; exit 2; }

TONG_LOI=0
for f in "${FILES[@]}"; do
  echo "=================================================================="
  echo "FILE: $f"
  [ -f "$f" ] || { echo "  ✗ Không thấy file"; TONG_LOI=$((TONG_LOI+1)); continue; }
  co_ngoai=""; co_link=""
  for c in "${CO[@]:-}"; do [ "$c" = "--ngoai" ] && co_ngoai="--ngoai"; [ "$c" = "--cho-phep-thieu-link" ] && co_link="--cho-phep-thieu-link"; done

  node "$DIR/kiem-tra-the-thuc.js" "$f" $co_ngoai $co_link || TONG_LOI=$((TONG_LOI+1))
  python3 "$DIR/kiem-tra-dinh-dang.py" "$f" || TONG_LOI=$((TONG_LOI+1))

  out="$(dirname "$f")/kt-anh"; mkdir -p "$out"
  ten="$(basename "$f" .docx)"
  soffice --headless --convert-to pdf --outdir "$out" "$f" >/dev/null 2>&1
  pdf="$out/$ten.pdf"
  if [ -f "$pdf" ]; then
    trang=$(pdfinfo "$pdf" | awk '/^Pages:/{print $2}')
    echo "  Số trang: $trang"
    rm -f "$out/$ten"-*.png
    pdftoppm -r 150 -png "$pdf" "$out/$ten"
    if [ -z "$co_ngoai" ]; then
      n=$(pdftotext "$pdf" - | grep -c "$DIA_DANH")
      [ "$n" -gt 2 ] && { echo "  ✗ VB nội bộ: \"$DIA_DANH\" xuất hiện $n lần (chỉ được ở tiêu đề + địa danh)"; TONG_LOI=$((TONG_LOI+1)); }
    fi
    # bỏ các dòng chỉ gồm "—" (divider do divider() sinh ra) rồi mới tìm gạch dài
    if pdftotext "$pdf" - | python3 -c "import sys,re; sys.exit(0 if any(re.search('[\u2013\u2014]', l) and not re.fullmatch(r'\s*\u2014+\s*', l) for l in sys.stdin) else 1)"; then
      echo "  ✗ Có dấu gạch dài (– hoặc —) trong nội dung"; TONG_LOI=$((TONG_LOI+1))
    fi
    echo "  BẮT BUỘC dùng Read xem TỪNG ảnh (150 dpi) — tối thiểu đầu trang 1, trang có chữ ký, trang phụ lục:"
    ls "$out/$ten"-*.png | sed 's/^/    /'
  else
    echo "  ✗ Không chuyển được PDF"; TONG_LOI=$((TONG_LOI+1))
  fi
done

echo "=================================================================="
if [ "$TONG_LOI" -gt 0 ]; then
  echo "✗ CỔNG CHẶN: $TONG_LOI nhóm lỗi → KHÔNG GIAO FILE. Sửa trong config/partials hoặc nội dung, xuất lại, chạy lại script này."
  exit 1
fi
echo "✓ CỔNG CHẶN: script sạch. Còn 2 việc trước khi giao: (1) xem từng ảnh ở trên, (2) đối chiếu nội dung theo bước 4b SKILL.md."
echo "  Khi báo người dùng: chỉ được viết 'đạt thể thức' sau khi làm đủ (1) và (2)."
exit 0
