# TH01: Ứng dụng ghi chú

Ứng dụng ghi chú viết bằng React Native và Expo. Người dùng có thể xem, thêm, sửa, xóa và tìm ghi chú.

## Thông tin sinh viên

- Họ tên: Phạm Ngọc Hiếu
- MSSV: CDCNTT18B12
- Lớp: CDCNTT18B
- GitHub: https://github.com/PNH205/th01-notes

## Chức năng

- Xem danh sách ghi chú dạng hai cột, bấm vào để xem chi tiết.
- Thêm và sửa ghi chú, chọn một trong năm nhãn. Mỗi nhãn có màu riêng.
- Lọc ghi chú theo nhãn.
- Ghim ghi chú quan trọng lên đầu danh sách.
- Chuyển nền sáng hoặc tối. Lần đầu mở theo cài đặt của máy.
- Báo lỗi khi tiêu đề hoặc nội dung để trống hay chỉ có khoảng trắng.
- Hỏi lại trước khi xóa.
- Tìm theo tiêu đề và nội dung, gõ không dấu vẫn tìm được.

Ghi chú được lưu bằng `useState` nên sẽ trở về dữ liệu mẫu khi mở lại ứng dụng.

## Công nghệ

React Native, Expo SDK 58, React Hooks (`useState`, `useEffect`), `FlatList`, `TextInput`, `Pressable`, `Modal`, `Animated`, `Context`. Phông chữ Bricolage Grotesque và Be Vietnam Pro từ Google Fonts.

## Cấu trúc

```text
App.js                          Lưu danh sách ghi chú và chuyển màn hình
src/theme.js                    Màu sắc, phông chữ, nhãn, định dạng ngày
src/useAppFonts.js              Nạp phông chữ và biểu tượng, thử lại khi mạng yếu
src/screens/NotesListScreen.js  Màn hình danh sách
src/screens/NoteDetailScreen.js Màn hình chi tiết
src/screens/NoteFormScreen.js   Màn hình thêm và sửa
src/components/NoteCard.js      Thẻ ghi chú
src/components/SearchBox.js     Ô tìm kiếm
src/components/LabelPicker.js   Hàng chọn nhãn
src/components/FadeIn.js        Hiệu ứng xuất hiện
src/components/IconButton.js    Nút biểu tượng
src/components/ConfirmDialog.js Hộp thoại xác nhận xóa
```

## Cách chạy

Cần cài Node.js trước (bài này dùng Node.js 26).

```bash
git clone https://github.com/PNH205/th01-notes.git
cd th01-notes
npm install
npx expo start
```

- Xem trên máy tính: nhấn phím `w` để mở bằng trình duyệt.
- Xem trên điện thoại: cài ứng dụng Expo Go, cho điện thoại và máy tính dùng chung mạng Wi-Fi, rồi quét mã QR.
- Nếu điện thoại không kết nối được, chạy `npx expo start --tunnel ngrok`.

## Hình ảnh

### Danh sách ghi chú

<img src="images/01-danh-sach-ghi-chu.png" alt="Danh sách ghi chú" width="300">

### Chi tiết ghi chú

<img src="images/02-chi-tiet-ghi-chu.png" alt="Chi tiết ghi chú" width="300">

### Báo lỗi khi để trống

<img src="images/03-thong-bao-loi.png" alt="Báo lỗi khi để trống" width="300">

### Tạo ghi chú

<img src="images/04-tao-ghi-chu.png" alt="Tạo ghi chú" width="300">

### Sau khi thêm

<img src="images/05-sau-khi-them.png" alt="Sau khi thêm" width="300">

### Sửa ghi chú

<img src="images/06-chinh-sua-ghi-chu.png" alt="Sửa ghi chú" width="300">

### Xác nhận xóa

<img src="images/07-xac-nhan-xoa.png" alt="Xác nhận xóa" width="300">

### Nền tối

<img src="images/08-nen-toi.png" alt="Nền tối" width="300">

## Chạy trên iPhone bằng Expo Go

Nút bánh răng màu xanh trong ảnh là của Expo Go, không thuộc ứng dụng.

### Danh sách ghi chú (iPhone)

<img src="images/09-iphone-danh-sach.jpg" alt="Danh sách ghi chú trên iPhone" width="300">

### Lọc theo nhãn (iPhone)

<img src="images/10-iphone-loc-nhan.jpg" alt="Lọc theo nhãn trên iPhone" width="300">

### Tạo ghi chú (iPhone)

<img src="images/11-iphone-ghi-chu-moi.jpg" alt="Tạo ghi chú trên iPhone" width="300">

## Kết quả kiểm thử

Bảng dưới kiểm thử trên Expo Web, khung màn hình cỡ điện thoại 390 x 844. Ứng dụng cũng đã mở và chạy được trên iPhone (iOS 16) bằng Expo Go.

| Trường hợp | Kết quả |
| --- | --- |
| Lưu khi tiêu đề và nội dung để trống | Hiện hai thông báo lỗi, không lưu |
| Tiêu đề chỉ có khoảng trắng | Báo lỗi tiêu đề |
| Thêm ghi chú hợp lệ | Ghi chú mới nằm ngay sau các ghi chú đã ghim |
| Sửa rồi bấm hủy | Giữ nội dung cũ |
| Sửa rồi bấm lưu | Hiện nội dung mới |
| Xóa rồi chọn giữ lại | Ghi chú vẫn còn |
| Xóa và xác nhận | Ghi chú biến mất |
| Chọn nhãn "Công việc" | Chỉ còn ghi chú thuộc nhãn này |
| Ghim ghi chú | Ghi chú chuyển lên đầu, hiện thành thẻ lớn |
| Tìm "hoc react" | Ra ghi chú "Học React Native" |
| Xóa hết ghi chú | Hiện lời nhắc viết ghi chú đầu tiên |
