# Ôn Thi HSK7-9

Web đọc giáo trình cá nhân. Mở `index.html` là chạy, không cần cài đặt.

## Đưa lên GitHub Pages
1. Tạo repo mới (ví dụ `giaotrinh`) → Upload toàn bộ thư mục này (giữ nguyên cấu trúc).
2. Settings → Pages → Source: *Deploy from a branch* → Branch `main` / `(root)` → Save.
3. Sau 1–2 phút mở: `https://<tài-khoản>.github.io/giaotrinh/`
4. Trên iPhone/iPad: Safari → Chia sẻ → *Thêm vào MH chính* để mở như app.

## Cấu trúc
- `index.html` — đọc sách · `tuvung.html` — thẻ từ vựng 词汇 7–9 (dùng chung dữ liệu, màu, sao lưu)
- `data/vocab.js` — ~6.800 từ HSK 6 + 速记手册 7–9 (thêm từ mới cho app thẻ: sửa file này)
- `data/books.js` — danh mục sách & bài
- `data/<sách>/<bài>.js` — nội dung từng bài
- `data/hsk3.js` — đề cương HSK 3.0 (11.000 từ)
- `audio/<sách>/<bài>/` — giọng 晓晓 (mp3 24 kbps) + `dur.js` (thời lượng). Chỉ bài có `audio: true` trong books.js mới dùng; bài khác dùng giọng có sẵn của máy.
- `fonts/` — 霞鹜文楷 (OFL) + Be Vietnam Pro (OFL)
- `vendor/pinyin-pro.js` — sinh pinyin

## Đồng bộ
Cài đặt → Đồng bộ (GitHub): dán token có quyền **gist** trên mỗi máy → dữ liệu học lưu trong 1 Gist bí mật.

## Đánh dấu & ghi chú
- Chuột: giữ & kéo qua chữ · Apple Pencil: rê bút qua chữ · Ngón tay: chạm 1 từ → chọn màu trong popup
- Thả ra → mở bảng ghi chú: viết tay (bút/ngón tay/chuột, có tẩy, hoàn tác) + gõ chữ
- Kiểu đánh dấu mặc định: nút 🖍 trên thanh tiêu đề · Toàn màn hình: nút ⛶ (Esc để thoát)
