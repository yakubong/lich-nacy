# Lịch lớp Group NA&CY — bản web chia sẻ

Trang lịch lớp kéo thả, chỉnh sửa, xuất ảnh PNG. Toàn bộ trang nằm trong 1 file `index.html` (không cần server, không cần cài thêm gì).

## Cách đưa lên GitHub Pages

1. Tạo repository mới trên GitHub (ví dụ đặt tên `lich-nacy`), chọn Public.
2. Upload 2 file trong thư mục này lên repository: `index.html` và `.nojekyll` (kèm `README.md` này nếu muốn).
   - Trên trang repo: **Add file → Upload files**, kéo thả file vào, bấm **Commit changes**.
   - Lưu ý: file `.nojekyll` là file ẩn, một số hệ điều hành không hiện — nếu không thấy/không up được thì bỏ qua, trang vẫn chạy bình thường.
3. Vào **Settings → Pages** của repo:
   - Mục **Build and deployment → Source**: chọn **Deploy from a branch**
   - Branch: `main`, thư mục: `/ (root)` → **Save**
4. Chờ khoảng 1–2 phút, GitHub sẽ cho link dạng:
   `https://<tên-github-của-bạn>.github.io/lich-nacy/`
   Mở link đó là dùng được, gửi link cho ai cũng mở được.

## Các tính năng chính

### 1. Tab Lịch lớp (Poster)
- **⚡ Tự động xếp lịch từ văn bản**: Bấm nút **⚡ Tự động xếp lịch** trên thanh công cụ để dán đoạn tin nhắn ghi chú lịch tập (ví dụ copy từ Zalo, Messenger). Hệ thống sẽ tự động phân tích:
  - Nhận diện các thứ trong tuần (`Sáng T7`, `T6`, `Thứ 5`, `T2`...).
  - Nhận diện tên lớp (`Bb`/`Flow BB`, `B&T`, `Boxing`, `Crunch Fif (dây)`, `Pilates`, `Dance Fit`...).
  - Nhận diện giờ bắt đầu & kết thúc (`7:30`, `8:45`, `7h30`...).
  - Nhận diện huấn luyện viên (`Leona`, `Harry`, `Candy`, `Brian`, `Daisy`, `Lucy`...).
  - Xem trước trực quan kết quả nhận diện theo từng ngày trước khi áp dụng.
  - Tùy chọn **Tự động đồng bộ khung giờ poster** (ví dụ chỉnh hàng giờ poster thành 07:30-08:30 và 08:45-09:45) và chế độ thay thế hoặc ghép thêm vào lịch hiện có.
- Nhấn vào 1 lớp để sửa tên lớp, huấn luyện viên, giờ hiển thị, màu/icon; trong form có ô chọn Thứ/Khung giờ để chuyển lớp sang ô khác.
- Kéo thả thẻ lớp giữa các ô (giờ lớp tự động đổi khớp theo khung giờ mới; ô đích có lớp sẽ hoán đổi).
- Ô trống: bấm nút thêm lớp. Có nút xóa và nhân bản lớp.
- Sửa tiêu đề, địa chỉ, số điện thoại ở mục **Thông tin poster**; đổi khung giờ ở mục **Khung giờ**; đổi tuần bằng nút tuần trước/tuần sau.
- Bấm nút **Mã QR** trên thanh công cụ (hoặc nhấn trực tiếp vào ô mã QR trên poster) để nhập link (Zalo, Fanpage, link đăng ký,...), mã QR sẽ được tạo tự động ngay lập tức; có thể chọn vị trí ở chân poster hoặc góc tiêu đề, tùy chỉnh tiêu đề/ghi chú hoặc tải riêng ảnh mã QR độc lập.
- Bấm nút **🔗 Chia sẻ lịch** để lấy đường link trực tiếp (hoặc mã `NACY1:...`) gửi cho người khác; người nhận mở link/dán mã là thấy ngay đúng lịch bạn đã xếp và có thể tự chỉnh sửa hoặc xuất PNG riêng trên máy họ.
- Bấm **Xuất ảnh PNG** để tải poster độ phân giải cao (Full HD 1920px) có đầy đủ lịch tập, thông tin liên hệ và mã QR để gửi Zalo/Facebook hoặc in ấn.

### 2. Tab Điểm danh & Thu tiền
- Chuyển sang tab **✅ Điểm danh & Thu tiền** ở thanh menu trên cùng.
- Chọn Thứ trong tuần (`Thứ Hai` → `Chủ Nhật`) hoặc lọc xem theo lớp riêng lẻ / bảng tổng hợp toàn bộ lớp trong ngày.
- **Tích ai tham gia**: Bấm nút dấu tích `✓` ở cột lớp tương ứng. Học viên học từ 2 lớp trở lên trong ngày sẽ được tự động tô nền vàng nổi bật (`🟨 = học cả hai lớp`), kèm dòng chú thích số lượng người học cả 2 lớp đúng như mẫu thực tế.
- **Tích ai đã đóng tiền**: Bấm nút ở cột *Đã đóng tiền* để chuyển đổi giữa `✓ Đã đóng` (xanh lá) và `Chưa đóng` (xám/đỏ). Có nút tích nhanh tất cả đã đóng hoặc đặt lại.
- **Thêm học viên**: Nhập tên vào ô trên bảng rồi nhấn Enter (có gợi ý danh bạ học viên đã lưu), hoặc bấm nút **📋 Nhập danh sách nhanh** để dán danh sách hàng loạt tên từ tin nhắn Zalo/Messenger.
- **Báo cáo & Xuất chia sẻ**:
  - Bấm **💬 Sao chép tin nhắn Zalo**: Tự động tạo bản tin nhắn tổng hợp danh sách điểm danh, thống kê sĩ số từng lớp và số người đã đóng tiền để dán gửi vào nhóm Zalo.
  - Bấm **Xuất ảnh danh sách (PNG)**: Xuất ra ảnh card đồ họa sắc nét chất lượng cao (giống hệt mẫu danh sách đăng ký) để gửi nhóm Zalo hoặc lưu trữ.
- Toàn bộ dữ liệu điểm danh, thanh toán và danh bạ học viên được tự động lưu trong trình duyệt (`localStorage`).
