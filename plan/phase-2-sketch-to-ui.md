# Phase 2 · Phác thảo thành Giao diện (Tính năng Chủ lực)

- **Quy mô:** `L` (Lớn)
- **Trạng thái:** `Chưa bắt đầu`
- **Điều kiện tiên quyết (Entry Gate):** Hoàn thành 100% DoD của [Phase 1](./phase-1-mvp-canvas-and-chat.md).
- **Tài liệu liên quan:**
  - [07-sketch-to-ui-pipeline.md](../docs/07-sketch-to-ui-pipeline.md)
  - [06-mcp-protocol-and-tool-spec.md](../docs/06-mcp-protocol-and-tool-spec.md)

---

## 1. Mục tiêu
Hiện thực hóa điểm khác biệt cốt lõi của OnniDesign: người dùng phác thảo thô bằng bút vẽ, khối màu và nhãn chữ; agent đọc phác thảo, dựng giao diện hoàn chỉnh bằng thành phần & design token thật, rồi **tự chụp ảnh kiểm tra và tự sửa** trước khi báo xong.

---

## 2. Danh sách công việc chi tiết

### Luồng A · Công cụ Phác thảo (`sketch` node)
- [ ] **P2-T1:** Triển khai công cụ **Bút phác thảo (`P`)**, khối tô màu nhanh và gắn nhãn chữ ngắn (`"email"`, `"nút xanh to"`, `"logo"`).
- [ ] **P2-T2:** Lưu nét vẽ (`strokes`), màu chủ đạo và nhãn vào node `type: "sketch"` trong Schema v1.
- [ ] **P2-T3:** Thuật toán gom cụm (region clustering) gom các nét vẽ gần nhau thành các vùng hộp bao có thứ tự trên–dưới / trái–phải, kèm màu chủ đạo và nhãn liên kết.

### Luồng B · Thư viện Thành phần & Design Tokens Mặc định
- [ ] **P2-T4:** Xây dựng bộ **Thành phần mặc định (Default Component Library)**: Nút (`Button/Primary`, `Button/Secondary`, `Button/Ghost`), Ô nhập (`Input/Text`, `Input/Password`), Thẻ (`Card`), Thanh điều hướng (`Navbar`, `Sidebar`), Danh sách (`List`), Bảng (`Table`).
- [ ] **P2-T5:** Hiển thị thư viện thành phần kéo-thả trong `LeftPanel` và bảng quản lý Design Tokens trong `PropertiesPanel`.
- [ ] **P2-T6:** Hoàn thiện cơ chế tham chiếu token (`token:primary/600`, `token:radius/md`, `token:space/3`) khi render Canvas.

### Luồng C · Bộ Công cụ MCP Giai đoạn 2 & Chụp ảnh Kiểm tra
- [ ] **P2-T7:** Triển khai `canvas.read_sketch` (trả danh sách vùng, thứ tự, màu chủ đạo, nhãn và ảnh chụp phác thảo đã tối ưu kích thước).
- [ ] **P2-T8:** Triển khai nhóm **Thành phần:** `components.list`, `components.insert`, `components.create_from_node`.
- [ ] **P2-T9:** Triển khai nhóm **Token:** `tokens.list`, `tokens.define`, `tokens.apply`.
- [ ] **P2-T10:** Tích hợp `html-to-image` xây dựng `render.screenshot` (chụp khung theo ID, nén kích thước vừa đủ để tiết kiệm token).
- [ ] **P2-T11:** Triển khai `render.compare` tính điểm khớp định lượng:
  - Độ khớp bố cục (hộp bao tương đối, thứ tự trên–dưới, tỉ lệ kích thước qua `meta.fromSketch`),
  - Độ khớp màu sắc (khoảng cách màu vùng phác thảo vs token được gắn),
  - Đủ phần tử (mọi vùng có nhãn đều có node tương ứng).

### Luồng D · Prompt Hệ thống & Vòng Tự Kiểm tra
- [ ] **P2-T12:** Soạn System Prompt & hướng dẫn sử dụng công cụ MCP tối ưu cho từng agent (Claude Code, Codex, Gemini CLI).
- [ ] **P2-T13:** Ràng buộc quy tắc: mọi node sinh từ phác thảo phải gắn `meta.fromSketch`; mọi phần tử agent tự bổ sung (như nút Google) phải được nêu rõ trong chat; giới hạn cứng tối đa **2–3 vòng tự sửa**.

### Luồng E · Bộ Benchmark 15–20 Phác thảo Mẫu
- [ ] **P2-T14:** Mở rộng `benchmarks/sketches/` từ 5 mẫu lên **15–20 phác thảo mẫu** (đăng nhập, danh sách, bảng điều khiển, trang chi tiết, biểu mẫu nhiều bước, cài đặt, giỏ hàng…).
- [ ] **P2-T15:** Viết script chấm điểm tự động đo: tỉ lệ thành công, số vòng sửa trung bình, thời gian xử lý và lượng token tiêu tốn cho từng agent.

---

## 3. Sản phẩm bàn giao (Deliverables)
1. Luồng Phác thảo → Giao diện hoàn chỉnh chạy mượt trên **ít nhất 2 agent** (ví dụ Claude Code và Codex).
2. Thư viện thành phần & bộ Design Token mặc định.
3. Bộ 15–20 phác thảo mẫu cùng báo cáo điểm benchmark chi tiết.

---

## 4. Kịch bản kiểm thử & Tiêu chí hoàn thành (DoD — Gate sang Phase 3)
- [ ] Chạy toàn bộ bộ 15–20 phác thảo mẫu: **70–80% mẫu** cho kết quả người dùng chấp nhận được mà không phải sửa tay nhiều.
- [ ] 100% node do agent dựng có `meta.fromSketch` hợp lệ hoặc được agent giải thích rõ trong khung chat nếu là phần tử tự bổ sung.
- [ ] Vòng tự kiểm tra dừng đúng giới hạn số vòng (không lặp vô hạn) và toàn bộ lượt dựng vẫn hoàn tác được bằng 1 lần `Ctrl+Z`.

---

## 5. Rủi ro trọng tâm của Phase
- **Agent dựng thiếu ổn định hoặc tốn quá nhiều token:** Giới hạn độ sâu JSON trả về, nén ảnh chụp ở độ phân giải vừa đủ (ví dụ bề ngang tối đa 768–1024px) và tinh chỉnh prompt dựa trên kết quả benchmark định kỳ.
