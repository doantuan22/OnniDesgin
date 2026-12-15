# Phase 0 · Nền móng và Kiểm chứng Kỹ thuật

- **Quy mô:** `S` (Nhỏ)
- **Trạng thái:** `Đang thực hiện`
- **Điều kiện tiên quyết (Entry Gate):** Đã có bản Roadmap chuẩn và môi trường máy đủ Node.js, pnpm, Rust/Cargo, MSVC, WebView2.
- **Tài liệu liên quan:**
  - [03-system-architecture.md](../docs/03-system-architecture.md)
  - [05-data-model-and-schema-v1.md](../docs/05-data-model-and-schema-v1.md)
  - [ADR-001-canvas-engine-selection.md](../docs/adr/ADR-001-canvas-engine-selection.md)

---

## 1. Mục tiêu
Gỡ bỏ toàn bộ các điểm bất định kỹ thuật lớn nhất (thư viện Canvas, giấy phép thương mại, cấu trúc Schema v1, khả năng kết nối MCP với CLI agent thật) trước khi viết code sản phẩm quy mô lớn ở Phase 1.

---

## 2. Danh sách công việc chi tiết

### Luồng A · Khung Monorepo & Tauri 2 Core
- [x] **P0-T1:** Khởi tạo pnpm workspace (`apps/desktop`, `packages/schema`, `packages/mcp-server`, `packages/agent-bridge`).
- [x] **P0-T2:** Dựng vỏ Tauri 2 + React 19 + TypeScript + Vite với giao diện khung 6 vùng & 2 tông màu (`Trắng tinh` / `Trắng xanh nhạt`).
- [x] **P0-T3:** Kiểm chứng `pnpm typecheck`, `pnpm build` và `cargo check` chạy sạch 0 lỗi trên Windows.

### Luồng B · Schema Cây JSON v1 & Cấu trúc Dự án
- [x] **P0-T4:** Định nghĩa Schema v1 bằng Zod + TypeScript trong `packages/schema` (`page`, `frame`, `rect`, `ellipse`, `text`, `image`, `component`, `instance`, `sketch`, `uml.*`, `tokens`).
- [x] **P0-T5:** Tạo dữ liệu dự án mẫu `createSampleDocument()` (màn hình đăng nhập + phác thảo 01).
- [ ] **P0-T6:** Viết unit test kiểm chứng parse/validate Schema v1 và kịch bản reject dữ liệu sai định dạng.

### Luồng C · Kiểm chứng Thư viện Canvas (`ADR-001`)
- [ ] **P0-T7:** Dựng màn hình thử nghiệm **Konva / React-Konva** với 1.000 node (kéo thả nhóm, zoom/pan, đo FPS).
- [ ] **P0-T8:** Dựng màn hình thử nghiệm **tldraw SDK** với cùng bộ 1.000 node và thử đồng bộ với Schema v1.
- [ ] **P0-T9:** Đọc kỹ điều khoản giấy phép thương mại của tldraw; cập nhật kết luận chính thức vào `docs/adr/ADR-001-canvas-engine-selection.md` và chốt **1 thư viện duy nhất**.

### Luồng D · MCP Server "Hello" & Lớp Nhúng Agent
- [x] **P0-T10:** Dựng `@onnidesign/mcp-server` với `canvas.get_tree`, `canvas.get_node`, `project.list_pages` và smoke test JSON-RPC qua `stdio`.
- [x] **P0-T11:** Tách hợp đồng adapter chung (`AGENT_REGISTRY`, `createMcpConfigPayload`) vào `packages/agent-bridge`.
- [ ] **P0-T12:** Kết nối thử `@onnidesign/mcp-server` với **Claude Code** và **Codex** thật trên máy, xác nhận cả 2 agent gọi được `canvas.get_tree` và hiểu đúng cấu trúc dự án mẫu.

### Luồng E · Chuẩn bị Bộ Mẫu Thử Khởi đầu
- [ ] **P0-T13:** Chuẩn bị 5 phác thảo mẫu đầu tiên trong `benchmarks/sketches/` (Đăng nhập, Danh sách, Bảng điều khiển, Trang chi tiết, Biểu mẫu nhiều bước) kèm mô tả kỳ vọng.

---

## 3. Sản phẩm bàn giao (Deliverables)
1. Repo khung Tauri 2 + React + TypeScript + MCP build sạch trên Windows.
2. `docs/adr/ADR-001-canvas-engine-selection.md` ở trạng thái **Đã chốt (Accepted)**.
3. `@onnidesign/schema` v1 ổn định kèm unit test.
4. `@onnidesign/mcp-server` chạy thành công với Claude Code và Codex.
5. 5 bộ phác thảo mẫu khởi đầu trong `benchmarks/sketches/`.

---

## 4. Tiêu chí hoàn thành (Definition of Done — Gate sang Phase 1)
- [ ] Thư viện canvas đã được chốt rõ ràng và chạy mượt (≥ 50–60 FPS) ở bài test 1.000 node.
- [ ] Cả **Claude Code** và **Codex** đều kết nối được MCP server cục bộ và đọc đúng cây node của dự án mẫu qua `canvas.get_tree`.
- [ ] Schema v1 pass toàn bộ unit test validation.

---

## 5. Rủi ro trọng tâm của Phase
- **Giấy phép tldraw không phù hợp mục tiêu thương mại:** Giảm thiểu bằng cách ưu tiên Konva (MIT) nếu có bất kỳ ràng buộc watermark/phí bản quyền nào.
- **Khác biệt cách khai báo MCP giữa Claude Code và Codex:** Ghi nhận rõ định dạng cấu hình từng CLI vào `packages/agent-bridge` ngay khi test ở `P0-T12`.
