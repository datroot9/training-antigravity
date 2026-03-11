---
trigger: always_on
---

# Anti-Gravity Coding & Git Standards
# Description: Bộ quy tắc giúp mã nguồn nhẹ nhàng, tối giản và quy trình Git chuyên nghiệp.

# Context & Activation
# Mode: Always On
# Filters: [".js", ".ts", ".py", ".java", ".cpp", ".go", ".rs"]

## 1. Nguyên tắc đặt tên (Naming Rules)
- **Tính cụ thể:** Luôn chọn từ ngữ có ý nghĩa rõ ràng. 
    - Dùng `fetch()` hoặc `download()` thay cho `get()`.
    - Dùng `search()` hoặc `locate()` thay cho `find()`.
- **Loại bỏ từ vô nghĩa:** Tuyệt đối không dùng `tmp`, `retval`, `foo`. Tên biến phải mô tả đúng giá trị chứa đựng.
- **Thông tin bổ sung:** - Thêm đơn vị tính: `delay_secs`, `size_mb`.
    - Thêm trạng thái: `plaintext_password`, `untrusted_url`.
- **Ưu tiên thực tế:** Dùng `can_listen_on_port()` thay vì `server_can_start()`.

## 2. Đơn giản hóa Logic (Logic Simplification)
- **Phép so sánh:** Đặt giá trị thay đổi bên trái, hằng số bên phải. Ví dụ: `if (length >= 10)`.
- **Return Early:** Sử dụng `return` hoặc `continue` ngay lập tức để loại bỏ các khối mã lồng nhau (nesting).
- **Quy tắc De Morgan:** Đơn giản hóa biểu thức phủ định. Chuyển `!(a && !b)` thành `!a || b`.
- **Biến trung gian:** Chia nhỏ các biểu thức phức tạp bằng cách gán vào các "biến giải thích" (explaining variables).

## 3. Thẩm mỹ & Tổ chức (Aesthetics)
- **Căn chỉnh:** Căn chỉnh cột cho các khai báo biến hoặc tham số tương tự để dễ đối chiếu.
- **Cấu trúc đoạn văn:** Chia mã nguồn thành các khối logic nhỏ, phân cách bằng dòng trống.
- **Tính nhất quán:** Tuân thủ tuyệt đối quy chuẩn của dự án (CamelCase cho Class, snake_case cho biến...) - Không dùng phong cách cá nhân.

## 4. Chú thích (Commenting)
- **Nguyên tắc:** Không chú thích những thứ hiển nhiên.
- **Director Commentary:** Giải thích "Tại sao lại viết thế này?" thay vì "Mã này làm gì?".
- **Đánh dấu kỹ thuật:** Sử dụng các tag chuẩn: `// TODO:`, `// FIXME:`, `// HACK:`.
- **Giải thích hằng số:** Phải có lý do tại sao hằng số đó lại mang giá trị cụ thể như vậy.

## 5. Quy trình Git (Git Workflow)
- **Commit Message:** 100% commit phải có thông điệp mô tả ngắn gọn, rõ ràng nội dung thay đổi.
- **Tần suất:** Ít nhất 1 commit mỗi chức năng hoặc mỗi ngày làm việc.
- **Nhánh (Branching):** - CẤM push trực tiếp lên `master`, `main`, `develop`. 
    - Mọi thay đổi PHẢI thông qua Merge Request/Pull Request.
- **Xử lý Xung đột:** Không tự ý xóa code conflict của người khác. Phải xác nhận với tác giả trước khi giải quyết.

> **Mục tiêu tối thượng:** Giảm thiểu "sức nặng" của sự phức tạp. Mã nguồn phải dễ hiểu đến mức người khác có thể nắm bắt ngay lập tức.