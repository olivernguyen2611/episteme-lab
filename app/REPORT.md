# Phase 2.3B · Báo cáo triển khai
Bản sao hai bài V2.2, cập nhật vùng học 3D, liên kết, phiên bản và khóa lưu cục bộ. Giữ các phần đọc, bằng chứng và bài tập cũ. Chưa kiểm định lại mọi nội dung y khoa và câu hỏi. Không có triển khai từ xa.

## Kiến trúc
Mã nguồn ES modules, hai gói trình duyệt tạo bằng esbuild, Three.js 0.180.0 MIT. Dùng chung viewer, OrbitControls, bộ dựng cảnh, phép tính riêng trong core/science. Tệp GLB nhúng trong gói knee, kiểm SHA-256 khi Web Crypto khả dụng. Mô hình có 31.722 tam giác. Bản này chỉ dùng vùng gối của gói 010. SOURCE_010.md mô tả cả gói nguồn. Hình học tách và lún là các khối lý tưởng hóa. Không có kết quả FEA hay hướng dẫn phẫu thuật.
Tải gói theo bài, chỉ tạo WebGL khi vùng xem xuất hiện. Vẽ theo thay đổi, giới hạn DPR, không tự chạy chuyển động. Bỏ tài nguyên khi rời trang. Có điều khiển bằng nút và ảnh tĩnh từ cùng cảnh. Với file cục bộ không cần Node, Python hay Internet. Tái tạo gói trong app bằng npm ci và node build.mjs. Hash trong SHA256SUMS.

## Kiểm tra
- tests/unit.log ghi kiểm tra công thức. tests/run.log ghi Playwright Chromium, SwiftShader, mở trực tiếp từ tệp và mô phỏng mất context. Hai mươi lần đổi cảnh CT và sơ đồ trên một canvas. Chưa đo rò rỉ bộ nhớ GPU.
- tests/offline.log ghi thử localhost khi bật và tắt WebGL, kiểm tra tải ảnh, không có yêu cầu ra ngoài lúc mở vùng xem và không tràn ngang tại 390 px. Chưa thử thiết bị iOS/Windows thật. Đã xem render trước, trên, sơ đồ và dầm. Chưa xác nhận mẫu là gối bình thường.
- Chạy lại từ app bằng node tests/unit.mjs, python tests/browser.py, python tests/offline.py với Playwright và Chromium. Đặt EP_CHROMIUM nếu dùng trình duyệt riêng. tests/render.py tái tạo ảnh dự phòng.
- Phần hoàn thành theo kế hoạch B là viewer chung và thử hai bài. Hợp đồng sceneSpec đầy đủ, liên kết từng bước với câu hỏi, hệ thống reader, kiểm định lâm sàng và nghiệm thu thiết bị còn mở.
