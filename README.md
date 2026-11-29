# Bản sửa thông báo nhắc hạn bằng tiếng Việt

## Những điểm đã sửa
- Thông báo đẩy chạy nền gửi nội dung tiếng Việt cho cả **Công văn** và **Công việc**.
- Bỏ điều kiện lọc riêng vai trò `Người dùng`. Trước đây tài khoản quản trị có vai trò `Quản trị` nên bị loại khỏi danh sách nhận thông báo nền. Nay mọi tài khoản đang hoạt động đã đăng ký nhận thông báo đều được kiểm tra.
- Nội dung thông báo quá hạn nêu rõ loại việc, số/ký hiệu (đối với công văn), nội dung, hạn xử lý và yêu cầu xử lý ngay.
- Khi ứng dụng đang mở, trình duyệt đọc lời nhắc với ngôn ngữ `vi-VN` và ưu tiên giọng tiếng Việt nếu thiết bị có cài giọng đó.

## Bật thông báo khi không mở trang phần mềm
1. Triển khai mã nguồn mới lên GitHub/Render.
2. Trên Render, bảo đảm có **Cron Job** tên `quanly-vanban-reminders`, lịch chạy `* * * * *` (mỗi phút), lệnh `python reminder_worker.py`.
3. Cấu hình đủ 3 biến môi trường giống nhau ở cả dịch vụ Web và Cron:
   - `VAPID_PUBLIC_KEY`
   - `VAPID_PRIVATE_KEY`
   - `VAPID_EMAIL` (ví dụ `mailto:admin@ten-mien-cua-don-vi.vn`)
4. Đăng nhập phần mềm bằng từng trình duyệt/thiết bị cần nhận tin, vào **Cài đặt nhắc hạn** → **Bật thông báo khi đóng ứng dụng** → cho phép thông báo của trình duyệt.
5. Kiểm tra hệ điều hành/trình duyệt không chặn thông báo; trên Windows cần bật thông báo cho Chrome/Edge và tắt chế độ Không làm phiền nếu muốn thấy thông báo.
6. Thử bằng cách tạo một công việc/công văn chưa hoàn thành có hạn trong quá khứ. Đợi tối đa khoảng 1–2 phút để Cron Job chạy.

## Giới hạn về lời nói
- Khi trang phần mềm đang mở, trình duyệt có thể đọc lời nhắc bằng giọng tiếng Việt (`vi-VN`) nếu thiết bị có giọng tiếng Việt.
- Khi đã đóng trang hoặc đóng hẳn trình duyệt, ứng dụng web **không thể tự phát âm thanh/lời nói**. Khi đó máy chủ chỉ gửi **thông báo đẩy dạng chữ tiếng Việt** tới hệ điều hành. Muốn máy tính/điện thoại đọc thông báo thành tiếng, phải bật tính năng đọc thông báo/trợ năng của chính hệ điều hành hoặc thiết bị.
- Thông báo nền phụ thuộc vào Cron Job Render đang hoạt động, khóa VAPID hợp lệ, thiết bị đã đăng ký Push và người dùng đã cấp quyền thông báo. File mã nguồn không thể tự xác nhận các thiết lập trên tài khoản Render thực tế.

## Lưu ý
- Không xóa hoặc tạo lại cơ sở dữ liệu khi triển khai.
- Sao lưu PostgreSQL trước khi cập nhật.


## Bổ sung mục Độ mật (bản cập nhật)
- Thêm lựa chọn Độ mật khi thêm/sửa văn bản: **Thường (không mật), Mật, Tối mật, Tuyệt mật**.
- Hiển thị Độ mật trong danh sách văn bản và cho phép tìm kiếm theo Độ mật.
- Khi sửa văn bản, giá trị Độ mật hiện có được nạp lại vào biểu mẫu.
- Cơ sở dữ liệu chỉ được cập nhật theo kiểu **bổ sung cột nếu còn thiếu**; không xóa bảng, không tạo lại cơ sở dữ liệu, không xóa hoặc ghi đè các bản ghi đã nhập.
- Khi triển khai, giữ nguyên PostgreSQL/DATABASE_URL hoặc thư mục dữ liệu SQLite đang sử dụng. Không xóa dịch vụ Database trên Render và không thay DATABASE_URL.
- Khuyến nghị sao lưu Database trước khi triển khai bất kỳ bản cập nhật nào.
