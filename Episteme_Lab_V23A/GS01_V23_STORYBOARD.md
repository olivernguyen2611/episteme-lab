# GS-01 V2.3 — Flexural Rigidity
Nguồn giới hạn: chap1.pdf PDF 5–6 (Structural Properties, Fig 1-4), bảng 1-2 PDF 9 chỉ hàng EI, E, stiffness, strength và đơn vị; không tuyên bố bao phủ Basic Mechanical Concepts. Phần Euler–Bernoulli và tích phân dải là diễn giải mở rộng, không gán cho sách nếu không có trong đó. Mục tiêu: nhớ chính xác I và EI, đơn vị, trục; giải thích y²; tính và kiểm tra giả định; không suy diễn toàn cấu hình implant. 20–30 phút dự kiến.

| Step | Câu hỏi / media | Hoạt động và feedback | KU / nguồn |
|---|---|---|---|
| B01 | Hai thanh 12×4 giống nhau, xoay 90°, cùng tải/nhịp (V4) | lưu dự đoán và lý do trước khi xem biến dạng, không tiết lộ 9× | B-ROT, PDF 5–6 |
| B02 | Mặt cắt vuông góc x, y đo từ trục z (V4) | kéo chọn dải, đọc y và dA; trục trung hòa không phải cạnh | B-I, PDF 5 |
| B03 | Vì sao xa trục quan trọng? (V5) | dải đều N=8/16/32, midpoint contribution b·dy·y², tổng và sai số so I chính xác; biểu đồ cột đồng bộ. Ứng suất tuyến tính M y/I trong mô hình đàn hồi; không là FEA | B-I, B-EI, PDF 5 + diễn giải |
| B04 | Dẫn xuất tích phân b∫ y²dy | học viên điền giới hạn ±t/2, công thức, đơn vị mm⁴; giải mẫu 12×4 rồi completion t=6 | B-EI, PDF 5,9 |
| B05 | Thử từng biến b,t,E và trục (V6) | khóa lời giải đến sau dự đoán; so cùng tải, nhịp, BC; giải thích thay đổi rồi free exploration | B-SCALE, B-ROT, PDF 5–6 |
| B06 | Tròn đặc/rỗng (V5/6) | chọn d/D; dự đoán vật liệu bỏ và EI còn; hiện bảng A,I và mô hình; không đồng nhất độ bền | B-TUBE, PDF 5–6 |
| B07 | Dầm uốn và giới hạn (V5) | simply supported, tải điểm giữa; biến dạng phóng đại ghi scale; nếu võng lớn cảnh báo; phản biện lỗ vít, contact, working length, bone quality | B-LIMIT, PDF 5–6,9 + evidence |
| B08 | Tự nhớ & transfer | nhập biểu thức, đơn vị, số liệu mới; giải thích không nhìn nguồn; D1/D7 câu khác, lưu từng attempt | B-I đến B-LIMIT |

## Model contract / kiểm tra
I_rect=b*t³/12; I_solid=πD⁴/64; I_hollow=π(D⁴-d⁴)/64; E N/mm² = GPa×1000; EI N·mm²; δ=FL³/(48EI), k=48EI/L³, σ_max=(FL/4)c/I. Chỉ dầm lăng trụ, homogeneous/isotropic, linear elastic, small deflection, ideal simple supports. t theo hướng y. Đổi trục bằng đổi b/t. Không áp dụng shear deformation hoặc dầm ngắn. F>0, E>0, L>0, D>0, 0≤d<D; cảnh báo L/max(b,t,D)<10 hoặc δ/L>0.02 là heuristic bài học, không ngưỡng an toàn. Khi F=0 nếu cho phép thì δ=0 và k tính giải tích, không F/δ.

Chuẩn số: b12 t4 E110 GPa → I64, EI7.04e6. t8→512, EI56.32e6. b24→128. xoay 90°→576, tỷ số 9. d/D=.5→ A/A0=.75, I/I0=.9375, cùng D,E. Bảng sai biệt sách: 10×4 ghi I640; tính 53.333; giữ nguyên ghi chú nguồn. Fig1-4C chú thích thành 2mm và tăng 82%; cần xem hình trực tiếp và kiểm tra từng giả định trước khi kết luận. Không đánh đồng thành ống cố định với d/D cố định. Bảng 1-2 E titanium ví dụ 100 GPa không đồng nhất giá trị bảng 1-1 110 GPa; coi là giá trị minh họa, không mác implant.

## Assessment blueprint
B-I: free recall công thức, trục/đơn vị, giải thích dải xa trục; B-EI: đổi đơn vị và phép tính; B-SCALE/B-ROT: t tăng 50% (3.375), b12 t4 xoay (9); B-TUBE: d/D=0.6 → giữ I 0.8704, A .64; B-LIMIT: phân biệt EI, độ cứng hệ, strength; đánh dấu lỗi trọng yếu nhầm I mm², trục, ngoại suy lâm sàng. D1 biến thể b10 t5, D7 so diện tích bằng nhau b12 t4 với b8 t6 (I64/144, 2.25); không lặp câu nguyên dạng. Rubric tự luận 0 sai, 1 có kết luận nhưng thiếu cơ chế, 2 đúng cơ chế và đơn vị/điều kiện, 3 giải thích giới hạn và kiểm tra đối chứng; lưu self/expert riêng. Không chứng nhận retention khi chỉ lên lịch.
