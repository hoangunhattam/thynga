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

## File nghe
Mọi file nghe nằm ở repo `thynga-audio` (`audio/<sách>/<bài>/…`). Sách mới: thêm id vào `AUDIO_HOST` trong `index.html`.
- `dingshi` (顶石中文), `chengyu` (成语故事): giọng 晓晓 cho 课文/故事
- `cc1`, `cc2` (成功之路 冲刺篇 1–2), `cg1`, `cg2` (成功之路 成功篇 1–2): giọng 晓晓 cho 课文. Đáp án: `cg1` theo sách, ba cuốn còn lại sách không có đáp án nên do Claude làm
- `tv`: giọng 晓晓 cho từng từ ở thẻ từ (tuvung.html), HSK6 + HSK7-9: `audio/tv/<từ>.mp3`, từ nhiều âm đọc thêm `_1`, `_2` theo TV_MULTI
- `sl1`, `sl2` (词汇速记速练手册 7–9 上, 下): không có file nghe. Từ vựng lấy từ `data/vocab.js` (cùng bộ thẻ từ); sách không có đáp án nên đáp án do Claude làm
- `h63` (中文水平考试HSK3.0六级 高分实战教程, 北大): không có file nghe trong web, nút "Nghe ở trang NXB" mở trang mã QR của sách; nguyên văn bài nghe để trong ô "听力材料". Đáp án theo sách; phần giải thích tiếng Anh của sách không đưa vào
- `cysc` (汉语成语学习手册, 北大, 519 thành ngữ A–Z): không có file nghe; chỉ lấy tiếng Trung, dấu ～ trong 例句 đã thay bằng thành ngữ. Kiểu khối `cyl`
- `mn1` (đề 北语): file nghe gốc của sách, cắt theo cụm câu (`t1`–`t7` = nghe, `k92`–`k98` = dịch nói + khẩu ngữ)
- `mn2` (đề 北大): sách không kèm file nghe, đọc bằng giọng 晓晓 · 云希 theo 听力材料

## Giao diện "Giá sách"
- Ba bậc: Giá sách (`#/`) → Mục lục một cuốn (`#/<sách>`) → Bài học (`#/<sách>/<bài>`). Nút lùi ở đầu trang luôn về bậc ngay trên; cuối bài có Bài trước / Bài sau.
- Thêm sách mới: khai 1 dòng trong `SHELF` (index.html): chữ nhỏ trên gáy, tên trên gáy, tên trên bìa, rộng, cao, cỡ chữ. Màu khai trong `PALS` (mỗi bộ màu một dòng). Chưa khai vẫn hiện được với tên và màu tạm.
- Chữ tiêu đề dùng `fonts/title/` (Noto Serif SC, OFL), chỉ chứa chữ có trong tên sách/bài. Thêm sách thì chạy lại `make_title_font.py` (cách chạy ghi trong file).
- Màu lưu ở `gt_skin`; mặc định `book` = theo từng cuốn.
