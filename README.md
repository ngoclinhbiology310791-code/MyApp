# My APP 2.3 — sửa load GitHub

Chỉ hiện app có thật trên GitHub Pages của Linh (`ngoclinhbiology310791-code`), xanh ngọc medical sáng, lưới 3 cột điện thoại, không tab nhóm, không nút cài ở màn hình chính.

## Vì sao bản cũ có lúc không load được
GitHub API không đăng nhập chỉ cho **60 lượt/giờ mỗi địa chỉ mạng**. Bản cũ gọi API mỗi lần mở app, quay lại thẻ, focus, có mạng lại và mỗi 5 phút, kèm dấu thời gian phá cache — test nhiều lần là chạm giới hạn, app lại im lặng nên trông như không load. Lần đầu mở mà lỗi thì danh sách trống.

## Bản 2.3 sửa
- Tự load tiết kiệm: tối thiểu 90 giây giữa hai lần tự load; quay lại thẻ/focus chỉ load khi dữ liệu cũ hơn 3 phút; vẫn tự load mỗi 5 phút và nút ↻ Làm mới.
- Gửi ETag (`If-None-Match`): GitHub trả 304 khi chưa đổi, không tốn lượt giới hạn.
- Timeout 12 giây, lỗi mạng tự thử lại một lần; lỗi giới hạn báo rõ giờ thử lại.
- Không bao giờ trống: lần đầu có danh sách dự phòng 15 app GitHub, sau đó dùng danh sách đã lưu; load được là thay toàn bộ, repo đã xoá biến mất.
- Lỗi chỉ một dòng trạng thái + nút ↻ Thử lại, không xếp chồng thông báo.
- Service worker cache `my-app-v10`, không cache api.github.com.

## Cài / ghi đè
- APK 2.3/versionCode 10 cài đè giữ ghim/ẩn.
- Web: ghi đè repo MyApp bằng toàn bộ 7 file zip, mở một lần, đóng hẳn, mở lại nhận cache v10.
