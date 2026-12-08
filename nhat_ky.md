# Nhật ký giao việc: màn hình việc theo trạng thái

Ghi chú thực hiện: Codex triển khai A–C trong một phiên theo yêu cầu người dùng “đọc de_bai.md sau đó hoàn thành yêu cầu của bài tập này cho tôi”, không dùng Claude Code. Ba mục yêu cầu bên dưới là mô tả phân chia công việc do Codex ghi lại, không phải ba lời nhắn riêng của người học. Phần D đã được Codex hoàn thiện theo yêu cầu tiếp theo của người dùng; có dùng AI, không đáp ứng AI-0.

Kiểm tra bổ sung bằng `node -e`: trạng thái `' Done '`, undefined/null/số/không hợp lệ, done dạng chuỗi và số; now không hợp lệ; tên có khoảng trắng và hạn null; tiêu đề toàn khoảng trắng, 61 ký tự và trim. Tất cả đạt. Kết quả tự kiểm 12/15 là ghi nhận cũ. Hiện npm test đạt 14/14; script tự kiểm chưa xác nhận lại được do nhận diện đường dẫn repo trên Windows.

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `d2dde0f` | Tự nhận sửa file | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân `filterByStatus`; dùng `done === true`, chuẩn hóa chuỗi trạng thái và trả mảng mới. Test phần A cùng các test cũ qua. |
| 2 | B | `92efc95` | Tự nhận sửa file | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm kiểm tra `Date`, lấy ngày theo giờ máy của `now`, bỏ việc chưa có hạn/đã xong và chuẩn hóa người phụ trách. Hai test phần B cùng A và test cũ qua. |
| 3 | C | `3442dc6` | Tự nhận sửa file | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm kiểm tra kiểu/rỗng/độ dài tiêu đề, kiểm tra mã việc và map bất biến. Ba test phần C cùng A, B và test cũ qua; lỗi còn lại chỉ thuộc phần D. |

| 4 | D | `5afb4f0` | Codex (có dùng AI) | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Đúng thứ tự thẻ, chuẩn hóa current, đếm done === true; thử thêm giá trị không hợp lệ, mảng rỗng và dữ liệu đóng băng đều qua. Không đáp ứng AI-0. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Trong `src/filters.js`, hoàn thành `filterByStatus(tasks, status)`: chuẩn hóa status bằng cách bỏ khoảng trắng và không phân biệt hoa thường; `all` trả mảng mới gồm mọi việc, `active` chỉ việc có `done !== true`, `done` chỉ việc có `done === true`; giá trị status khác hoặc không truyền cũng lấy mọi việc, không làm đổi danh sách gốc.

### Lượt 2

Trong `src/report.js`, hoàn thành `countOverdueByAssignee(tasks, now)`: từ chối `now` không phải ngày hợp lệ bằng `Error('Thời điểm không hợp lệ')`; lấy ngày địa phương của `now`; chỉ đếm việc chưa xong (`done !== true`) có `due` hợp lệ dạng `YYYY-MM-DD` đứng trước ngày đó; tên người bỏ khoảng trắng, tên trống hoặc thiếu ghi `Chưa giao`; trả đối tượng đếm và không đổi danh sách.

### Lượt 3

Trong `src/tasks.js`, hoàn thành `renameTask(list, id, newTitle)`: kiểm tra `newTitle` là chuỗi không rỗng sau trim, dài tối đa 60 ký tự sau trim, báo đúng từng thông báo lỗi; nếu không có mã việc thì báo `Không có việc ${id}`; nếu hợp lệ trả danh sách mới, chỉ đổi `title` của việc có mã và giữ nguyên mọi trường khác cùng danh sách gốc.

### Lượt 4

Yêu cầu người dùng: “haonf thành phần còn lại cho tôi”.
