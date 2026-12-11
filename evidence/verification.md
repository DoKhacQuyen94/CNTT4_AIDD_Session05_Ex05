# Bằng chứng kiểm thử

Ngày chạy: 2026-12-11. Ảnh danh sách: [rooms.png](rooms.png). Ảnh form sau khi bấm từng phòng: [booking-room-1.png](booking-room-1.png), [booking-room-2.png](booking-room-2.png), [booking-room-3.png](booking-room-3.png).

## GET /api/rooms

```json
[
  {"id": 1, "name": "Phòng Sen", "capacity": 6},
  {"id": 2, "name": "Phòng Trúc", "capacity": 10},
  {"id": 3, "name": "Phòng Mai", "capacity": 20}
]
```

## Đối chiếu và đặt thử

| STT | Điều cần kiểm | Đang thấy | Phải là | Bằng chứng |
|---|---|---|---|---|
| 1 | Tên phòng | Phòng Họp Sao Mai | Phòng Sen (từ dữ liệu) | Ảnh [rooms.png](rooms.png), `GET /api/rooms` |
| 2 | Tên các phòng còn lại | Titan, Sáng Tạo, Điều Hành, Họp Nhanh, Tập Huấn | Phòng Trúc, Phòng Mai | Ảnh [rooms.png](rooms.png), `GET /api/rooms` |
| 3 | Sức chứa | Số mẫu theo mockup | 6, 10, 20 (từ API) | Ảnh [rooms.png](rooms.png), `GET /api/rooms` |
| 4 | Chọn phòng khi đặt | ID mockup không có trong API | Bấm Sen/Trúc/Mai chọn đúng phòng trong form; cả ba booking trả thành công | Ảnh form [1](booking-room-1.png), [2](booking-room-2.png), [3](booking-room-3.png); booking ID 4–6 |
| 5 | ID phòng không tồn tại | Có thể gây lỗi cơ sở dữ liệu | HTTP 400, `{"error":"Phòng họp không tồn tại"}` | POST thử với ID 999; API vẫn hoạt động |

Ba booking kiểm thử thành công (ID 4–6) đã được hủy sau khi xác nhận để không làm bẩn lịch đang hoạt động.

## Không dựng theo mockup

Không dùng ảnh phòng, số lượt đặt mẫu, ảnh đại diện, tên/chức danh mẫu hoặc điều hướng tới các màn không thuộc phạm vi. Danh sách phòng chỉ có ba bản ghi API.
