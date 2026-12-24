// My APP 2.3 — CHỈ app có thật trên GitHub Pages của Linh.
// Danh sách tự load từ GitHub API: repo mới tự hiện, repo xoá tự biến mất.
// File này chỉ gắn tên/icon đẹp khi repo còn tồn tại; app chưa có repo không cho vào.
window.MYAPP_META = {
  "MyApp": {"name":"My APP","icon":"🧭","desc":"Chỉ app có trên GitHub"},
  "Kidup": {"name":"Trò Chơi Tư Duy Cho Bé","icon":"🧠","desc":"24 trò · đề văn · gấu trắng"},
  "Lichsu.Vietnam": {"name":"Lịch Sử Việt Nam","icon":"🏯","desc":"Từ sơ khai đến 1989 · v79"},
  "Ke-chuyen-co-tich": {"name":"Kể Chuyện Cổ Tích Cho Bé","icon":"🧚","desc":"120 truyện"},
  "SachNoi": {"name":"Nghe Sách Cùng Luna","icon":"🎧","desc":"Nghe sách tắt màn hình · 2.5"},
  "CardioPro": {"name":"CardioEnglish Pro","icon":"🫀","desc":"Tiếng Anh tim mạch 30 ngày"},
  "Giaotiep2": {"name":"Real English Level 1","icon":"🗣️","desc":"Giao tiếp A1–B1 · giọng máy"},
  "Giaotiep.Gau": {"name":"Cẩm Nang Giao Tiếp Cho Bé","icon":"🐻‍❄️","desc":"Tiếng Anh giao tiếp cho bé"},
  "Gau.Shadow": {"name":"Gấu Shadow Tiếng Anh","icon":"🐻‍❄️","desc":"Nói đuổi tiếng Anh cho bé"},
  "FriendsAndFamily": {"name":"Family and Friends 1-2-3","icon":"👨‍👩‍👧","desc":"Tiếng Anh cho bé theo cuốn"},
  "kham-pha-Bul": {"name":"Siêu Nhí Khám Phá","icon":"🔭","desc":"16 chủ đề · bản đồ 3D"},
  "Toan.TiengViet1": {"name":"Tiếng Việt và Toán Lớp 1","icon":"✏️","desc":"Đọc, chính tả, toán trong 100"},
  "400tu.Siro": {"name":"Học Tiếng Anh 400 Từ","icon":"🐻‍❄️","desc":"20 chủ đề · 400 từ"},
  "Be-tap-danh-van": {"name":"Bé Tập Đánh Vần","icon":"🔤","desc":"Đánh vần tiếng Việt cho bé"},
  "Medscore-VN.26": {"name":"MedScore VN","icon":"🩺","desc":"42 thang điểm lâm sàng"},
  "Chientuong": {"name":"Chiến Tướng Đại Quân","icon":"♟️","desc":"Cờ vua · cờ tướng · caro"}
};

// Dự phòng lần đầu mở / GitHub giới hạn lượt load: chỉ hiện tạm, load được GitHub là thay toàn bộ (repo xoá biến mất).
window.MYAPP_FALLBACK=["MyApp","Kidup","Lichsu.Vietnam","Ke-chuyen-co-tich","SachNoi","CardioPro","Giaotiep2","Giaotiep.Gau","FriendsAndFamily","kham-pha-Bul","Toan.TiengViet1","400tu.Siro","Be-tap-danh-van","Medscore-VN.26","Chientuong"];
