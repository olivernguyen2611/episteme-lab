# Episteme Lab 2.3E · Báo cáo học thử ngày 30/12/2026

Bản nền là Episteme_Lab_Phase_2.3D(1).zip với ca 8 bước. Chỉ dùng học thử nội bộ. GS-01 có thể thử có điều kiện. GS-02 là mô hình giảng dạy chờ thẩm định. Chưa mở GS-03, chưa nghiệm thu Gold Standard, không phát hành lên GitHub.

## Chạy trên Windows

Giải nén vào thư mục riêng D:\Study_Web\2.3E. Mở app/index.html và chọn bài. Nếu có Python, có thể chạy app/start.bat để dùng localhost. Hai tệp Offline ở thư mục ngoài có thể mở riêng. Dùng nhất quán một cách mở và một trình duyệt để giữ tiến độ. Các liên kết thư viện giữa các trang cần giữ cấu trúc thư mục ZIP.

Chọn Đọc bản gốc, chọn mốc và nạp PDF cá nhân. Sau khi đọc, bấm Đến bài học. Chọn Thực nghiệm để thử mô hình. Đóng tài liệu trước khi vào Ôn cách quãng. Nộp D0, tự chấm theo ba ý và xuất bản sao JSON trong Nhật ký. Trở lại sau 24 và 168 giờ tính từ D0. Các bộ luyện cũ và lời nhắc cuối bài độc lập với lịch mới.

## Đối chiếu phản biện

| Phần | Đã triển khai | Giới hạn còn mở |
|---|---|---|
| E.1 · Reader | Hai manifest source.json có SHA-256, số trang, danh sách tham chiếu hình/bảng dò tự động và liên kết hai chiều. GS-01 có 7 mốc trong 51 trang. GS-02 có 12 mốc trong 28 trang, phần mâm chày đến trang PDF 12. | Danh sách tự động có thể chứa dẫn chiếu chéo hoặc sót hình. Chưa kiểm từng mệnh đề, chú thích và ngoại lệ. Chưa biết trang in GS-01. Chưa tái thẩm định toàn bộ Living Evidence. |
| E.2 · Recall | Mỗi bài có một câu tự luận mới mỗi mốc, khóa theo thời gian, ghi lần mở, lần nộp, hỗ trợ tự khai và tiêu chí tự chấm. Ghi sự kiện có ID, phiên bản và thời gian. | Dựa trên đồng hồ máy. Câu đã mở sẽ thành luyện lại. Không bảo mật đề thi. Chưa đo trí nhớ thực. Mẫu công thức cũ chỉ chấp nhận một số cách viết, đã bổ sung ². |
| E.3 · Vận dụng | GS-01 so sánh dải gần, xa và ống rỗng. GS-02 yêu cầu sửa câu trọng yếu, tách lịch sử sai khỏi kết quả hiện tại. Ghi dự đoán và lý do trước tải, nhận xét sau tải. Ca C/D là đề tự luận giả lập. | Không có ca CT gãy thật mới, chưa kiểm định đường mổ. Lab mô tả xu hướng định tính. |
| E.4 · Hình ảnh | GS-02 giữ lưới 010, nền xương màu ngà, thêm đường dẫn nhãn, hướng chiếu, điều khiển phím mũi tên khi chọn khung, câu hỏi trước lời giải. Trở lại bước sẽ đặt lại góc và biên độ. | Điểm nhãn là trung bình mẫu đỉnh vùng gần, có thể bị che. Hướng quy ước, chưa được chuyên gia xác nhận. Chưa hợp nhất toàn bộ vòng đời hai viewer. |

## Dữ liệu

Nhật ký mới xuất theo từng bài, nhập tối đa 5 MB, loại trùng theo ID, từ chối xung đột. Chỉ nhập tệp của mình. Có thể phục hồi ca GS-02 từ bản sao khi ca trống. Phần legacy còn lại chỉ kèm để đối chiếu, không tự ghi đè. Các nút xuất cũ cuối bài có phạm vi riêng. Không nhập định danh bệnh nhân. Xóa dữ liệu trình duyệt có thể làm mất lịch sử.

## Kiểm thử

Chromium 133 headless tại 390 × 844, hai HTML độc lập, Playwright. Xem qa.py và qa.log. Chạy qa.py trong môi trường thử riêng có Chromium tại /tmp/chromium, thư mục E và hai PDF riêng inputs/chap1.pdf, tibia.pdf. Script chỉ xóa localStorage của phiên thử mới tạo.

- Đã thử tệp đúng và sai, kiểm tra trạng thái xác minh. Chưa xác nhận trang PDF hiển thị thực tế trên từng trình duyệt.
- Đã tải lại và nhập trùng, mô phỏng D1 cả hai bài và D7 GS-02. Đã thử ba nút thí nghiệm GS-01.
- GS-02 đã thử sai bước đầu, khóa Next, sửa, đi hết ca, xuất và phục hồi ca trống. Kết quả hiện tại 8/8, lịch sử còn một lỗi trọng yếu.
- GS-02 hiển thị Three.js WebGL qua SwiftShader, thử bước tách–lún và quay lại từ tự do. Chưa đo FPS, GPU phần cứng, context loss hoặc Safari, iPad và iPhone thật.

## Trước khi nghiệm thu

Cần chuyên gia CTCH xác nhận hướng và bên, mốc giải phẫu, đáp án trọng yếu và phạm vi mô phỏng. Kiểm tra quyền từng tài sản trước phân phối. Dữ liệu 010 của Maximilian C. M. Fischer và dẫn xuất giữ CC BY-NC-SA 4.0 theo hồ sơ app/assets/SOURCE_010.md và DERIVED_23D.md. Bản E thay đổi lớp hiển thị, không sửa hình học nguồn. PDF không đóng gói. Không dùng học liệu này để ra quyết định điều trị.
