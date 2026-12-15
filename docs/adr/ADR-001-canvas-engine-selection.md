# ADR-001 · Lựa chọn Thư viện Canvas (Konva vs tldraw SDK)

- **Trạng thái:** Đang đánh giá (Chốt trong GĐ 0)
- **Người phụ trách:** doantuanIT
- **Bối cảnh:** Trình chỉnh sửa canvas là hạng mục tốn công sức kỹ thuật nhất của OnniDesign (rủi ro mức **Cao**). Cần chốt sớm thư viện canvas ngay ở GĐ 0 trước khi xây dựng MVP (GĐ 1).

---

## 1. Các phương án ứng viên

### Phương án A: Konva / React-Konva
- **Giấy phép:** MIT (tự do sử dụng thương mại, không watermark, không phí bản quyền).
- **Ưu điểm:**
  - Toàn quyền kiểm soát mô hình dữ liệu: đồng bộ trực tiếp 1:1 với cây JSON Schema v1 (`@onnidesign/schema`) và Yoga WASM Auto Layout.
  - Dễ tùy biến hệ thống snap, selection box, khung artboard kiểu Figma và khối UML chuyên biệt.
  - Nhẹ, ít phụ thuộc bên thứ ba.
- **Nhược điểm:**
  - Phải tự xây dựng nhiều tương tác cơ bản (marquee selection, resize handles, pan/zoom mượt, nét bút phác thảo freehand).

### Phương án B: tldraw SDK
- **Giấy phép:** Giấy phép thương mại đặc thù (yêu cầu watermark hoặc mua bản quyền thương mại nếu dùng trong sản phẩm kinh doanh). **Cần đọc kỹ điều khoản mới nhất trước khi chọn.**
- **Ưu điểm:**
  - Có sẵn trải nghiệm vẽ tay, bút phác thảo, pan/zoom, chọn nhóm, mũi tên nối bám neo rất mượt.
  - Rút ngắn thời gian đạt bản demo GĐ 1.
- **Nhược điểm:**
  - Ràng buộc giấy phép thương mại.
  - Phải duy trì lớp đồng bộ 2 chiều giữa store nội bộ của tldraw và cây JSON Schema v1 / Yoga Auto Layout của OnniDesign.

---

## 2. Bài kiểm chứng kỹ thuật GĐ 0 (Benchmark Plan)

Cả hai phương án sẽ được cài đặt thử trên cùng một bài kiểm thử chuẩn:
1. **Tải 1.000 node** (hỗn hợp `frame`, `rect`, `text`, `instance`) từ `@onnidesign/schema`.
2. **Đo FPS** khi pan/zoom liên tục và kéo thả nhóm 50 node cùng lúc.
3. **Thử nghiệm gắn Yoga WASM** tính toán Auto Layout cho 1 khung chứa 20 phần tử con.
4. **Rà soát pháp lý:** Kiểm tra điều khoản giấy phép hiện hành của tldraw cho ứng dụng desktop phân phối rộng rãi.

---

## 3. Tiêu chí ra quyết định

- **Chọn Konva / React-Konva** nếu điều khoản giấy phép tldraw không phù hợp mục tiêu sản phẩm, hoặc chi phí đồng bộ 2 chiều với Schema v1 + Yoga lớn hơn lợi ích có sẵn.
- **Chọn tldraw SDK** chỉ khi giấy phép hoàn toàn phù hợp kế hoạch phát hành VÀ bài test đồng bộ Schema v1 + Yoga cho thấy độ phức tạp chấp nhận được.
