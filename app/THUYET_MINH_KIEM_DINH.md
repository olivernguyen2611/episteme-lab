# EPISTEME LAB — Hồ sơ trình chuyên gia kiểm định

**Phiên bản:** V2.2 / ứng viên nghiệm thu nội bộ — 29/12/2026  
**Đối tượng:** bác sĩ nội trú Chấn thương chỉnh hình; có kiến thức giải phẫu, vật lý và bệnh học cơ sở.  
**Trạng thái:** prototype học thử, chưa được hội đồng nghiệm thu, không phải công cụ chỉ định điều trị.

## 1. Thư mời phản biện

Kính gửi Hội đồng chuyên gia,

Episteme Lab hướng tới chuyển đổi giáo trình và nghiên cứu khoa học thành bài học tương tác mà không đánh mất chiều sâu hoặc khả năng truy xuất nguồn. Hai bài mẫu được trình lần này kiểm chứng hai dạng bài khác nhau: nguyên lý định lượng (GS-01) và bệnh học kết hợp phẫu thuật (GS-02). Xin Hội đồng đánh giá chất lượng học thuật, thiết kế sư phạm, hiệu quả đa phương tiện, khả năng ghi nhớ, chuyển giao kiến thức và tính an toàn; đề nghị phân biệt các lỗi phải sửa trước khi học thử với các cải tiến có thể trì hoãn.

## 2. Hướng dẫn mở gói

Giải nén toàn bộ ZIP vào một thư mục riêng, chẳng hạn `D:\Study_Web\Episteme_Lab\Review_V22`. Mở `index.html` bằng Chrome hoặc Edge; chọn một trong hai bài. Không cần cài thư viện hoặc chạy máy chủ cho các tương tác chính. Nếu trình duyệt hạn chế PDF/localStorage từ file://, có thể dùng Python 3: `python -m http.server 8765 --bind 127.0.0.1` tại thư mục gói rồi mở http://127.0.0.1:8765. Không có dịch vụ mạng nội bộ từ xa, không cần tài khoản. Các liên kết tham khảo ngoài cần Internet. Chọn PDF nguồn hợp pháp từ máy cá nhân; gói không phân phối lại PDF sách.

| Thành phần | Đường dẫn |
|---|---|
| Trang chọn bài | `index.html` |
| GS-01 – Flexural Rigidity | `GS01/index.html` |
| GS-02 – Tibial Plateau Fractures | `GS02/index.html` |
| Hồ sơ này | `THUYET_MINH_KIEM_DINH.md` |
| Kết quả kiểm thử | `TEST_REPORT.txt` |

GS-01 được giữ nguyên từng byte so với bản V2.2 trước. GS-02 được xây mới trên HTML/CSS/JavaScript và SVG tương thích với định hướng local-first. Đây chưa phải kiến trúc Astro/React/Three.js hoàn chỉnh.

## 3. Triết lý và các quyết định thiết kế

Năm trụ cột: **Fidelity** (bảo toàn nguồn), **Comprehension** (hiểu bản chất), **Retention** (ghi nhớ), **Transfer** (vận dụng), **Currency** (kiểm chứng với bằng chứng hiện hành). Mỗi bài có nguồn/diễn giải, mục tiêu, hoạt động quan sát hoặc dự đoán, giải thích, thực nghiệm, luyện tập, tự nhớ, chuyển giao và chú thích bằng chứng. Dữ liệu cục bộ, không gửi câu trả lời lên mạng. Chế độ đọc Giáo trình/Bằng chứng/Tích hợp lọc các khối được đánh dấu, không phải ba bản dịch toàn văn độc lập. Mô hình SVG là hình tự dựng minh họa khái niệm; chỉ sử dụng 3D khi có lợi ích học tập và nguồn giải phẫu đã kiểm định.

## 4. Phạm vi và bản đồ nguồn

### GS-01 — nguyên lý định lượng

Nguồn: `chap1.pdf`, Bottlang và cộng sự, *Biomechanics of Fractures and Fracture Fixation*, phần Structural Properties (PDF 5–6, bảng liên quan PDF 9). Chỉ lát cắt flexural rigidity, không phải toàn chương. Mục tiêu: phân biệt E và I; tính I, EI; giải thích hiệu ứng chiều dày/trục uốn; phân biệt độ cứng với độ bền và độ cứng toàn cấu hình. Mô phỏng dầm lý tưởng theo điều kiện biên công bố trong bài, không phải FEA. Kiểm tra lại hai bất nhất: I nẹp 10×4 mm và chiều dày ống ở Hình 1-4C. Không sửa âm thầm nguồn gốc.

### GS-02 — bệnh học và phẫu thuật

Nguồn: `tibia.pdf`, Chapter 20, PDF 1–13 (trang sách 447–459), chỉ phần đại cương liên quan và gãy mâm chày; Hình 20.14 nằm tại PDF 13 dù đã sang phần thân chày. Không bao gồm gãy thân/đầu dưới. File không có đủ metadata ấn bản để khẳng định tác giả. Diễn giải tiếng Việt, không phải dịch toàn văn.

| KU cụm | Nguồn PDF | Hoạt động/đánh giá |
|---|---|---|
| T01–02 định hướng, giải phẫu, cơ chế | 1–2 | dự đoán, câu hỏi giải phẫu |
| T03 phân loại | 2–4, hình 20.2–4 | chọn Schatzker, sơ đồ mặt cắt ba cột và hai vùng sau |
| T04 khám, hình ảnh, xử trí ban đầu | 1–6, 12 | tình huống cấp cứu, câu hỏi X-quang/CT |
| T05 mục tiêu, điều trị | 6 | ví dụ có hướng dẫn, ca lập luận, chú thích ngưỡng 2/4 mm |
| T06 đường mổ | 6–8, hình 20.7–10 | 4 đường mổ × 4 lớp thông tin, vùng bộc lộ và nguy cơ |
| T07 cố định | 8–13, bảng 20.1, hình 20.11–14 | chọn raft/buttress/hai cột, giải thích chức năng |
| T08 biến chứng/phục hồi | 11–12 | hồi tưởng, đánh giá chịu lực |
| T09 chuyển giao | T02–08 | ca giả lập, rubric tự đối chiếu |

Phạm vi mới chỉ được lập bản đồ ở cấp cụm, chưa kiểm kê toàn bộ mệnh đề, chưa kiểm tra truy xuất hai chiều bằng người phản biện. Không tuyên bố đạt 100% coverage.

## 5. Living Evidence — phương pháp và danh mục

Tra cứu có mục đích đến 29/12/2026, ưu tiên PubMed, Cochrane, AO, các tạp chí chuyên ngành. Từ khóa: tibial plateau fracture minimally displaced operative nonoperative 4 mm; fixation methods Cochrane; posterolateral surgical approaches; immediate weight bearing RCT; current concepts; plate working length stiffness. Không phải systematic review, không có đăng ký protocol, chưa sàng lọc kép hoặc kiểm tra rút bài toàn diện. Chú thích là bản dự thảo, không phải khuyến cáo chính thức. Không tự gán GRADE; khi đề cập độ chắc chắn của Cochrane là thuật lại đánh giá của chính review.

### GS-02 (8 nguồn, 10 khối chú thích)

- E01 Assink et al., CORR 2024: [PMID 38813973](https://pubmed.ncbi.nlm.nih.gov/38813973/). Nghiên cứu quan sát, 195 mổ/300 bảo tồn, di lệch ban đầu CT ≤4 mm. Không biến thành chỉ định tuyệt đối, không nhầm với di lệch tồn dư sau nắn.
- E02 Smith et al., Cochrane 2024: [PMID 39171616](https://pubmed.ncbi.nlm.nih.gov/39171616/), DOI 10.1002/14651858.CD009679.pub3. 15 thử nghiệm/948 người; phần lớn chứng cứ rất không chắc chắn; chưa xác lập cấu hình cố định hoặc vật liệu lấp khuyết tối ưu.
- E03 [AO trước ngoài và trước ngoài mở rộng](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-tibia/approach/anterolateral-and-extended-anterolateral-approach-to-proximal-tibia). Tham chiếu kỹ thuật; không đồng nhất với biến thể rạch giữa trong sách.
- E04 [AO trong và sau trong](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/proximal-tibia/approach/medial-and-posteromedial-approach-to-proximal-tibia). Tham chiếu vùng bộc lộ và giới hạn.
- E05 Alessio-Mazzola et al., EFORT Open Reviews 2025: [PMID 40459152](https://pubmed.ncbi.nlm.nih.gov/40459152/), DOI 10.1530/EOR-2025-0037. Tổng quan kỹ thuật/kinh nghiệm trung tâm; giới hạn đường trước ngoài với góc sau ngoài; chưa chứng minh một đường tối ưu cho mọi hình thái.
- E06 Ibrahim et al., J Biomech 2025: [PMID 40188679](https://pubmed.ncbi.nlm.nih.gov/40188679/), DOI 10.1016/j.jbiomech.2025.112668. RCT nhỏ, 29 người phân tích, Schatzker I–IV; không ngoại suy cho V–VI hoặc cấu hình không vững.
- E07 Spanish Orthopaedic Trauma Association review 2025: [PMID 40321462](https://pubmed.ncbi.nlm.nih.gov/40321462/), DOI 10.1097/OI9.0000000000000392. Tổng quan hội thảo về CT, điều trị theo giai đoạn và đường tiếp cận; không phải guideline có phân hạng chứng cứ.
- E08 Arras, Krause, Frosch 2026: [PMID 42044668](https://pubmed.ncbi.nlm.nih.gov/42044668/), DOI 10.1055/a-2832-3761. Review số tháng 10/2026, đối chiếu tóm tắt về mục tiêu tái tạo mặt khớp/trục/chiều dài/xoay, không suy diễn nội dung toàn văn.

Nguồn mới để Hội đồng cân nhắc ở vòng kế tiếp: [Articular Displacement in Tibial Plateau Fractures: Prognostic Value and Critical Appraisal of Treatment Thresholds—A Narrative Review, Medicina 2026](https://www.mdpi.com/1648-9144/62/12/2494), phân biệt giá trị tiên lượng và lợi ích của can thiệp sửa di lệch. Chưa tích hợp vào dữ liệu 8 nguồn của GS-02.

### GS-01 (giữ từ bản trước)

- [AO Basic principles of plating](https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/basic-technique/basic-principles-of-plating).
- [Journal of Orthopaedic Research, DOI 10.1002/jor.25968](https://doi.org/10.1002/jor.25968).
- [BMC Musculoskeletal Disorders, DOI 10.1186/s12891-026-09627-x](https://doi.org/10.1186/s12891-026-09627-x).

Yêu cầu chuyên gia xác nhận lại nội dung, phiên bản, DOI và phạm vi áp dụng của các chú thích GS-01. Không đánh đồng nghiên cứu cấu hình vít hoặc dầm với kết quả lâm sàng.

## 6. Các điểm cần phản biện chuyên môn trước tiên

**GS-01:** công thức và đơn vị, điều kiện biên, độ võng nhỏ, trục uốn, giới hạn đàn hồi, so sánh E/I/EI và độ cứng toàn cấu hình; chất lượng diễn giải bất nhất của sách.

**GS-02:** mô tả Schatzker/AO theo phiên bản nguồn; khái niệm ba cột so với phân vùng CT hiện đại; khám mạch thần kinh và dấu chèn ép khoang; mục tiêu phục hồi mặt khớp/trục; tính đúng của từng lớp giải phẫu và cấu trúc nguy cơ; khác biệt rạch giữa trong sách và AO; biến thể sau ngoài chuyên biệt chưa có atlas riêng; thuật ngữ posterolateral trong bảng 20.1 đối chiếu hình 20.14; nhận định vít raft không cần khóa không được tuyệt đối hóa; chịu lực sớm; tiên lượng thần kinh và tỷ lệ thay khớp không dùng như quy tắc cá nhân.

Sơ đồ đường mổ là sơ đồ định hướng bộc lộ, không phải atlas giải phẫu chính xác, không có dữ liệu DICOM, mesh giải phẫu, phẫu tích 3D, trajectory implant, mô phỏng ứng suất hoặc chứng minh an toàn phẫu thuật. Hình thái gãy giả lập không dùng để xác định đường mổ cho một bệnh nhân thực.

## 7. Ma trận kiểm định và rubric

| Tiêu chí | Trọng số | Nội dung cần đánh giá |
|---|---:|---|
| Chính xác học thuật | 25 | công thức, giải phẫu, phân loại, chỉ định, giới hạn bằng chứng |
| Bảo toàn & truy xuất nguồn | 20 | đúng vị trí, không bỏ sót trọng yếu, phân biệt nguồn/diễn giải/cập nhật |
| Chất lượng diễn giải | 15 | mạch nguyên nhân, ví dụ giải mẫu, nối các khái niệm |
| Ghi nhớ và đánh giá | 15 | nhớ tự do, câu hỏi/rubric, phản hồi, D1/D7 |
| Đa phương tiện | 10 | đúng kiến thức, giảm tải nhận thức, tương tác có mục đích |
| Chuyển giao | 10 | bài mới, ca giả lập, xử lý giới hạn và sai lầm |
| UX/khả năng truy cập | 5 | desktop/iPad/mobile, bàn phím, đọc lâu, lưu dữ liệu |

Mỗi tiêu chí chấm 0/1/2/3: 0 không đạt; 1 đạt một phần, cần sửa đáng kể; 2 đạt kỳ vọng, chỉ có lỗi nhỏ; 3 vượt kỳ vọng, có minh chứng. Điểm = tổng trọng số × mức/3. Chấm riêng hai bài. Mục tiêu ≥90/100 sau sửa, không thay thế điều kiện an toàn. Không tự cho điểm trước phản biện. Nếu tiêu chí không áp dụng, giải thích trước khi hiệu chỉnh mẫu số.

**P0 (chặn nghiệm thu):** lỗi học thuật có thể dẫn đến quyết định nguy hiểm, bỏ sót cấp cứu, sai công thức trọng yếu, nguồn bịa, xâm phạm quyền nguồn, lộ dữ liệu người bệnh, chức năng cốt lõi không hoạt động. **P1:** thiếu mục tiêu/nội dung trọng yếu, mô hình gây hiểu nhầm, rubric không đánh giá được năng lực. **P2:** thiếu tiện ích hoặc diễn giải chưa tối ưu. **P3:** thẩm mỹ và cải tiến nhỏ. P0 không được bù bằng điểm cao ở mục khác; P1 còn mở phải có quyết định rõ của chủ dự án.

## 8. Kiểm thử kỹ thuật và thử học thật

36 kiểm tra tự động Chromium đã đạt (xem TEST_REPORT.txt); bao gồm các nút phân loại, vùng, lớp đường mổ, cấu hình cố định, chế độ Evidence, bài kiểm tra, flashcard, mốc ôn, kích thước mobile, và smoke test GS-01. HTML được nạp trực tiếp, localStorage mô phỏng, PDF chỉ kiểm tra tạo blob URL và số trang; chưa xác nhận trình PDF thực tế hoặc lưu qua lần đóng/mở trình duyệt. Kiểm tra không tràn ngang không tương đương kiểm định UX/accessibility. Không có xác nhận Safari/iPad hoặc Windows vật lý. Không có kiểm thử người học độc lập. Không tạo dữ liệu kết quả học giả.

Đề nghị 2 lượt phản biện độc lập nếu khả thi: chuyên gia CTCH và chuyên gia sư phạm/đa phương tiện; bổ sung kỹ thuật viên nếu có. Học thử thực tế với bác sĩ nội trú: ghi nhận thời gian, điểm trước/sau, thao tác nhầm, mức tải nhận thức, tự luận và ca chuyển giao. Kiểm tra trì hoãn D1/D7 bằng câu khác cùng mục tiêu. Không tuyên bố hiệu quả học tập khi chưa có dữ liệu.

## 9. Đề nghị định dạng trả lời Hội đồng

Với mỗi phát hiện: `ID | GS-01/02 | cảnh/KU | P0–P3 | mô tả và căn cứ | sửa đề xuất | cách xác minh`. Sau đó chấm rubric từng bài, liệt kê P0/P1, đánh giá khả năng tái sử dụng lõi, quyết định: chưa đạt / đạt có điều kiện / đủ điều kiện pilot. Ưu tiên nhận xét nội dung nguồn, chiều sâu sư phạm, khả năng học thuộc, chất lượng mô hình trực quan và việc gắn bằng chứng đúng vị trí; không chỉ giao diện.

## 10. Giới hạn và quyết định chưa triển khai

Chưa có GS-03; chưa kiểm kê cấp mệnh đề, bản dịch toàn văn, atlas 3D đã xác minh, ngân hàng ca DICOM thực, backend, lịch nhắc nền, đồng bộ, hoặc tự động cập nhật chứng cứ. Hai bài là ứng viên prototype không phải chuẩn đã nghiệm thu. Chưa có chuyên gia người thật phê duyệt; chưa cài trên PC người dùng. Không push, không commit, không triển khai GitHub Pages. Chỉ mở rộng sau khi nhận phản biện và quyết định của Tiến.
