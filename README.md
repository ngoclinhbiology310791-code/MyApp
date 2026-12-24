# My APP — 2.2 chỉ GitHub — 24/12/2026

Chỉ hiện app **có thật trên GitHub Pages** của Linh: https://ngoclinhbiology310791-code.github.io/MyApp/
App chưa có repo (PubMed Linh, Video Linh, Vua Tiếng Việt…) **không cho vào** nữa, bỏ hẳn thẻ APK/link tự thêm.

## Tự load cập nhật
- Mở app, quay lại thẻ, focus lại, có mạng lại, mỗi 5 phút và nút **↻ Làm mới** đều load lại GitHub API (`cache: no-store`).
- Repo mới có Pages tự hiện; **repo đã xoá tự biến mất**; repo không có GitHub Pages không hiện.
- Dòng trạng thái báo số app GitHub + **giờ cập nhật**; đồng bộ tay báo số repo mới/xoá.
- Service worker cache `my-app-v9`: không cache api.github.com; index/apps.js network-first.

## Giao diện
Xanh ngọc medical sáng, thẻ trắng, lưới 3 cột điện thoại, tìm không dấu, ghim ⭐/ẩn trên máy, không tab nhóm, không nút cài màn hình chính (nút cài trong 🛠️).

## Ghi đè GitHub
Ghi đè toàn bộ 7 file phẳng trong zip lên gốc repo **MyApp**, mở một lần, đóng hẳn, mở lại nhận cache `my-app-v9`.
