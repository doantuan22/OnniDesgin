# Phase 3 · Xem trước và Xuất Code (React + Tailwind)

- **Quy mô:** `M` (Vừa)
- **Trạng thái:** `Chưa bắt đầu`
- **Điều kiện tiên quyết (Entry Gate):** Hoàn thành 100% DoD của [Phase 2](./phase-2-sketch-to-ui.md).
- **Tài liệu liên quan:**
  - [08-uml-and-code-export-spec.md](../docs/08-uml-and-code-export-spec.md)
  - [05-data-model-and-schema-v1.md](../docs/05-data-model-and-schema-v1.md)

---

## 1. Mục tiêu
Đưa thiết kế từ Canvas đi thẳng vào codebase thật của người dùng dưới dạng code **React + Tailwind CSS** sạch, build không lỗi và gần như trùng khớp 1:1 với những gì hiển thị trên Canvas.

---

## 2. Danh sách công việc chi tiết

### Luồng A · Bộ biên dịch Cây JSON → React + Tailwind
- [ ] **P3-T1:** Xây dựng trình biên dịch ánh xạ từng loại node (`frame`, `rect`, `ellipse`, `text`, `image`, `instance`) sang mã **JSX + Tailwind CSS** sạch, có cấu trúc rõ ràng.
- [ ] **P3-T2:** Ánh xạ chính xác `layout.auto` (Yoga Flexbox) sang Tailwind Flex (`flex-row`/`flex-col`, `gap-*`, `px-* py-*`, `items-*`, `justify-*`).
- [ ] **P3-T3:** Xuất bảng `tokens` thành tệp `tokens.css` (CSS variables) và/hoặc đoạn mở rộng `tailwind.config.ts`.

### Luồng B · Xem trước (Iframe Preview) & Chế độ Bản tối (Dark Mode)
- [ ] **P3-T4:** Xây dựng cửa sổ / panel **Xem trước** dùng `iframe` cô lập chạy trực tiếp code React + Tailwind vừa sinh.
- [ ] **P3-T5:** Chụp ảnh bản xem trước trong iframe và so sánh trực quan với ảnh chụp khung trên Canvas để kiểm chứng độ khớp.
- [ ] **P3-T6:** Triển khai tính năng **"Tạo bản tối" (Dark Mode)** chỉ bằng cách sinh và hoán đổi bộ `tokens.dark` (không sửa cấu trúc node).

### Luồng C · Xuất Ảnh & Bộ Công cụ MCP Giai đoạn 3
- [ ] **P3-T7:** Hỗ trợ xuất ảnh **PNG** (1x, 2x) và **SVG** cho từng khung (artboard) được chọn.
- [ ] **P3-T8:** Triển khai công cụ MCP `export.react_tailwind`, `export.image`, `preview.open`.
- [ ] **P3-T9:** Cho phép agent ghi code xuất ra vào thư mục dự án bên ngoài do người dùng chỉ định — **bắt buộc có hộp thoại xác nhận quyền ghi thư mục đích từ người dùng**.

---

## 3. Sản phẩm bàn giao (Deliverables)
1. Bộ xuất React + Tailwind + CSS Variables hoạt động đầy đủ.
2. Chế độ Xem trước iframe + tính năng Tạo bản tối + xuất PNG/SVG.
3. Toàn bộ màn hình trong bộ benchmark Phase 2 được xuất thành công ra dự án React + Tailwind chạy được.

---

## 4. Kịch bản kiểm thử & Tiêu chí hoàn thành (DoD — Gate sang Phase 4)
- [ ] Xuất 15–20 màn hình trong bộ mẫu ra code React + Tailwind và chạy build (`tsc --noEmit && vite build`): **0 lỗi biên dịch**.
- [ ] Ảnh chụp bản xem trước (iframe) gần như trùng khớp ảnh chụp Canvas trên bộ mẫu (không vỡ layout, không lệch padding/font lớn).
- [ ] Nút "Tạo bản tối" đổi toàn bộ màn hình sang giao diện tối mượt mà qua bộ token.

---

## 5. Rủi ro trọng tâm của Phase
- **Code xuất ra lệch so với Canvas:** Tận dụng tối đa việc cả Canvas (Yoga) và Web (Tailwind) cùng dùng Flexbox; bổ sung bài test so ảnh Canvas vs Preview tự động để phát hiện sớm sai lệch font-size, line-height hoặc border-box.
