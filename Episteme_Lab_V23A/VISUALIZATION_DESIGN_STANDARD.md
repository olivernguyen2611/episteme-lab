# Scientific Visualization Design Standard — V2.3
Trạng thái đặc tả, chưa có ảnh render thật. Áp dụng GS01/02; không phải thẩm định anatomy.

## Ngôn ngữ hình ảnh
| Token | Sáng | Tối | Ý nghĩa |
|---|---|---|---|
| background | #F4F6F8 | #111923 | nền trung tính |
| text | #172536 | #E8EEF4 | chữ |
| bone | #E9DCC2 | #E9DCC2 | xương, bề mặt matte |
| implant | #9AA9B7 | #9AA9B7 | kim loại |
| muscle | #AD635F | #AD635F | cơ |
| tendon | #D8CDAE | #D8CDAE | gân |
| artery / vein | #B94848 / #527AB5 | #E36B6B / #82A8E3 | động/tĩnh mạch |
| nerve | #E1B952 | #E1B952 | thần kinh |
| active | #167C80 | #69C8C6 | đối tượng trọng tâm |
| load / tension / compression | #7356B0 / #B94848 / #527AB5 | #B6A0EB / #E36B6B / #82A8E3 | ký hiệu mũi tên, nhãn và pattern riêng |

Studio key/fill/rim mềm, môi trường trung tính; mesh cơ học roughness 0.45–0.7, kim loại 0.6–0.8 metalness, không glow. Orthographic cho so sánh cùng tỉ lệ; perspective cho khám phá. Camera preset anterior/posterior/medial/lateral/superior, trục có nhãn; mesh chưa hiệu chuẩn không hiện mm. Với GS01 x dọc dầm, y theo chiều cao tiết diện, z theo bề rộng; trục uốn z. Với GS02 hướng bệnh nhân được ghi trong manifest, không mặc định trái/phải của CT. Luôn ghi mặt cắt và hướng nhìn, không dùng màu làm tín hiệu duy nhất. Nhãn HTML cạnh canvas hoặc leader line tránh che khuất; bảng mô tả thay thế. Text tương phản mục tiêu WCAG AA 4.5:1, UI 3:1; nút tối thiểu 44 CSS px, keyboard focus rõ. Kiểm bằng công cụ và thiết bị trước nghiệm thu.

## Media cấp V1–V6
V1 render tĩnh; V2 nhiều góc/mặt cắt; V3 viewer; V4 guided/animation; V5 định lượng; V6 prediction–experiment–explain–transfer. Chọn cấp theo mục tiêu, không cộng điểm vì WebGL. Mỗi scene có KU, nguồn, lý do, quyền, giả định, fallback, câu hỏi. Ảnh thật không đổi hướng hoặc làm mất metadata. Dầm biến dạng phóng đại ghi hệ số, màu kéo/nén định tính hoặc giá trị có công thức, không gọi FEA. Không tạo CT giả giả danh bệnh nhân. GS02 mesh hình thái lý tưởng hóa không phải atlas, chưa đo kích thước lâm sàng.

## Tương tác
Guided: dự đoán trước → camera preset → highlight → biến đổi → giải thích → recall; step trước/sau, pause, reset; không autoplay; reduced motion đặt tức thời. Free: orbit/zoom, bật tắt cấu trúc đã xác minh; trở về guided không mất bước. Fallback SVG/tĩnh + bảng số, vẫn học được mục tiêu. Canvas không chứa nút độc quyền. Ảnh tĩnh render cùng scene, DPR hợp lý, caption ghi revision, nguồn, hướng, giả định; ảnh trước/sau cùng nội dung và góc nhìn. Chưa tạo ảnh trước/sau hay mẫu render — VIS-02 chỉ hoàn thành thiết kế; nghiệm thu ở 2.3B–F.
