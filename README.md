# Trắc Nghiệm Tư Tưởng Hồ Chí Minh (682 câu)

Website học và ôn thi trắc nghiệm môn **Tư tưởng Hồ Chí Minh** (682 câu hỏi tổng hợp), chạy hoàn toàn trên trình duyệt không cần cài đặt hay build.

## Tính năng
- **Luyện tập:** Lọc theo 4 phần, câu đã làm sai, câu đánh dấu ⭐, câu chưa làm; hỗ trợ trộn câu, tự động chuyển câu, phím tắt (`A-D` / `1-4`, `←` / `→`), và mục lục nhảy nhanh.
- **Thi thử:** Đề ngẫu nhiên 40 / 60 / 100 câu có đồng hồ đếm ngược, chấm điểm thang 10 và xem lại chi tiết các câu sai.
- **Ôn nhanh & Tra cứu:** Tìm kiếm tức thì theo từ khóa và bật/tắt chế độ bôi vàng đáp án kèm giải thích trích từ Giáo trình Tư tưởng Hồ Chí Minh (2019).
- **Giải thích từ giáo trình:** Sau khi trả lời (Luyện tập, xem lại Thi thử, hoặc bật đáp án ở Ôn nhanh), hiển thị trích đoạn giải thích kèm số chương và số trang từ `Giáo trình Tư tưởng HCM.pdf`.
- **Lưu tiến độ tự động:** Tự lưu lịch sử làm bài và chế độ Sáng/Tối trong `localStorage`.

## Cách sử dụng
Mở trực tiếp file `index.html` bằng trình duyệt (Chrome, Edge, Firefox...) hoặc chạy server cục bộ:

```bash
python -m http.server 8080
```
Sau đó truy cập `http://localhost:8080`.

## Cập nhật dữ liệu câu hỏi
```bash
python scripts/extract_questions.py
```
