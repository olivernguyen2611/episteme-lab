# Nghiệm thu V2.3 — rubric đề xuất trước chấm
Chưa chấm điểm. Giữ trọng số 100. Chuyển sang 0–4, mức 3 đạt kỳ vọng cơ bản (75% trọng số), mức 4 đạt đầy đủ chuẩn Gold Standard (100%); mục tiêu ≥90 và mỗi tiêu chí ≥3, không có NE, không P0, mọi P1 chặn chuẩn đã đóng. Đây là thay đổi đề xuất cần chủ dự án và reviewer chốt trước chấm, không áp hồi tố V2.2. Mức 0 thiếu/sai, 1 thiếu trọng yếu, 2 đạt một phần nhưng cần sửa; NE chưa đủ bằng chứng, không tính tổng. Hai reviewer độc lập nếu khả thi; AI mô phỏng không phải chuyên gia người thật.

| Tiêu chí | Điểm | Mức 3 | Mức 4 |
|---|---:|---|---|
| Chính xác |25| không lỗi trọng yếu, công thức và kiến thức chính có kiểm chứng | toàn bộ claim trọng yếu, điều kiện/ngoại lệ, asset y khoa được chuyên gia xác nhận |
| Bảo toàn nguồn |20| inventory phạm vi và anchor truy xuất được | audit hai chiều toàn bộ mệnh đề thuộc phạm vi, quyền rõ, không bỏ sót |
| Diễn giải |15| mạch nguyên nhân và giải mẫu | người học giải thích cơ chế độc lập và sửa hiểu lầm trên biến thể |
| Ghi nhớ |15| active recall, rubric, câu song song và lưu attempt | có học thử tức thời và D1/D7, phân tích lỗi và sửa/retest |
| Media |10| phù hợp mục tiêu, fallback và giả định | cảnh guided hoạt động, kiểm định khoa học, chứng minh lợi ích qua học thử |
| Transfer |10| ca/bài mới có feedback và giới hạn | lập luận độc lập với ca mới, critical errors được đánh giá riêng |
| UX |5| thao tác chính keyboard/mobile/desktop | thiết bị thật, lưu bền, import/export, accessibility, offline được xác minh |

## Gates và test plan
- G0 quyền nguồn/asset, chuyên gia CTCH xác nhận hướng/cấu trúc/nguy cơ, nguồn bằng chứng; thiếu thì chặn Gold Standard và công bố. Không kết luận sạch P0 khi chưa kiểm.
- G1 science: test I, EI, δ, k, σ, đơn vị, b/t/E, hollow, invalid inputs, y² midpoint hội tụ, cùng output SVG/3D; số sai chặn phát hành. GS02 chỉ mô hình định tính không FEA.
- G2 interactions: prediction khóa feedback, guided next/back/pause/reset, free mode restore, labels, resize, touch/keyboard, reduced motion, lỗi fetch/context lost fallback, 20 mount/dispose; test state giữa hai bài.
- G3 data: PDF đúng/sai hash, page jump thật, đổi file revoke, reload/close reopen, export/import valid/invalid/oversize, không mất dữ liệu; D1/D7 với clock fixture, schedule != mastery; không network ngoài khi học offline.
- G4 UX/performance: ngân sách đề xuất trước test: cold local load HTML/core ≤2s desktop/≤4s mobile target; scene first interactive ≤3s/≤5s, JS vendor gzip ≤400KB, asset pilot ≤5MB mỗi scene, FPS median ≥30 khi orbit 10s, một context, không tăng bộ nhớ không giới hạn qua 20 lần chuyển. Đo trên Chrome/Edge Windows, Safari iPad/iPhone thật; ghi model/OS/browser, viewport, cache, network, FPS, heap nếu hỗ trợ, fallback; không giả số đo. Có 390×844, 768×1024, 1440×900; không overflow ngang, focus, contrast, target size. Ngân sách là đề xuất, chưa đo.
- G5 sư phạm: Tiến học thử một lần từng bài, ghi thời gian, lỗi, mức dễ hiểu, làm bài mới không xem đáp án; D1/D7 câu song song, không giả dữ liệu; sửa rồi retest. Một người học không chứng minh hiệu quả tổng quát.

Mức phát hành: design-ready ≠ prototype UX ≠ internal study ≠ Gold Standard. 2.3A chỉ design-ready một phần, chưa đủ gate. Không tự push/deploy.
