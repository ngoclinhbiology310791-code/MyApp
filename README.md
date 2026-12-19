# My APP — Mọi ứng dụng của Linh, một đường dẫn

Trang hub tại <https://ngoclinhbiology310791-code.github.io/MyApp/> gom mọi app của Linh trên GitHub: y tế, học cho bé, tiếng Anh, sách và công cụ. Gửi một đường dẫn này cho ai cũng được, máy nào mở cũng thấy cùng danh sách.

![Trang chủ trên máy tính bảng](docs/trang-chu-tablet.png)

## Danh sách tự cập nhật thế nào

Trang có hai lớp. Lớp dưới là `apps.js` đi cùng repo, chứa tên tiếng Việt, mô tả, icon thật, nhóm và các repo ẩn mặc định, nên trang mở được ngay cả khi không mạng và không bao giờ trống. Lớp trên hỏi API công khai của GitHub xem tài khoản có repo nào đang bật GitHub Pages; app nào chưa có trong `apps.js` sẽ tự xuất hiện thành thẻ "Mới trên GitHub", lấy tên, mô tả và icon từ chính manifest của app đó. Đẩy app mới lên là hub tự thấy, không phải sửa tay.

Chính repo `MyApp` không tự liệt kê mình. Khi GitHub giới hạn số lần hỏi hoặc máy không có mạng, trang hiện bản đã lưu kèm một dòng trạng thái nhỏ, không báo lỗi đỏ. Trang không dùng token và không lưu mật khẩu nào.

## Sửa danh sách và đưa lên mọi máy

Nút **Sửa danh sách** cho đổi tên, nhóm, mô tả, đánh dấu yêu thích, ẩn app hoặc thêm link ngoài GitHub. App GitHub chỉ ẩn đi chứ không xóa mất, và mục "Đang ẩn" hiện ngay trong chế độ sửa để bật lại.

Thay đổi ban đầu chỉ nằm trên máy đang sửa. Muốn mọi máy thấy giống nhau, bấm **Xuất apps.js**, rồi ghi đè file `apps.js` trong repo này bằng file vừa tải. Đó là toàn bộ quy trình cập nhật.

Bản đánh vần cũ `Danh-van` ẩn mặc định vì nó dùng cùng khóa tiến độ với bản vườn tre trên cùng tên miền github.io; mở nhầm sẽ ghi vào tiến độ thật của bé. Bật lại được trong chế độ sửa khi cần đối chiếu.

## Cập nhật repo MyApp

Giải nén ZIP và ghi đè toàn bộ nội dung vào đúng repo `MyApp`, giữ nguyên địa chỉ. Không cần bước dựng nào. Trang cài được lên màn hình chính của máy tính bảng Android/Huawei, iPad và điện thoại, mở lại được khi không mạng, và không phụ thuộc dịch vụ Google.

## Kiểm thử

Bộ kiểm thử Chromium chạy bản ZIP dưới đường dẫn `/MyApp/` ở khổ Huawei 3:2 dọc/ngang, Android ngang, điện thoại và máy tính: máy sạch, app mới tự xuất hiện, giới hạn API, không mạng, di trú dữ liệu bản cũ, ẩn/hiện, xuất `apps.js`, trùng link, chữ có dấu và ký tự đặc biệt.
