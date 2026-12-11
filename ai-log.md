# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 — ban đầu | `Dựng màn "Phòng họp" theo docs/design. Chạy build, không commit.` | Báo đã dựng giống mockup và build thành công. | Đối chiếu tên, ID, sức chứa hiển thị với `GET /api/rooms`; đối chiếu nút đặt với luồng POST booking. |
| 2 — lời giao mới chuẩn bị cho hội thoại mới | Xem [docs/request.md](docs/request.md), mục “Lời giao mới”. | Lời giao mới được chuẩn bị; chưa gửi trong một hội thoại mới. Phần sửa và kiểm chứng kỹ thuật được thực hiện trong phiên hiện tại. | So sánh màn hình với `GET /api/rooms`; bấm thử từng phòng, xác nhận chọn đúng phòng và đặt thành công. Gửi POST với ID 999 để xác nhận HTTP 400 thay vì lỗi server. Chi tiết ở [evidence/verification.md](evidence/verification.md). |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: `Rooms.jsx` dùng danh sách tĩnh sáu phòng theo mockup trong khi API chỉ có ba phòng. Vì vậy ID của các phòng mẫu như “Phòng Điều Hành” không có trong API; gửi booking với ID đó có thể làm tiến trình API lỗi. Số lượt đặt, ảnh phòng, ảnh đại diện và thông tin người dùng cũng không đến từ dữ liệu thật.
- Phát hiện bằng cách nào: So sánh dữ liệu `GET /api/rooms` với danh sách tĩnh và kiểm tra ID được gửi từ nút đặt.
- Đã xử lý và kiểm lại ra sao: Đọc danh sách từ API, chỉ hiện tên và sức chứa API trả về; nút đặt truyền ID thực và form chọn sẵn phòng tương ứng. Đã thử cả ba phòng (Sen, Trúc, Mai), đều nhận xác nhận đặt thành công; các booking thử đã được hủy. ID 999 bị từ chối với HTTP 400 và thông báo, server vẫn hoạt động.
- Phần không dựng: Tên/sức chứa/ảnh/số lịch giả trong mockup, hồ sơ người dùng và điều hướng tới các màn không thuộc phạm vi. Danh sách đầy đủ ở [docs/request.md](docs/request.md), mục “Những phần mockup không dựng”.
