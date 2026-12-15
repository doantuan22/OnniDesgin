# Phase 1 · MVP: Canvas + Khung Chat Agent

- **Quy mô:** `L` (Lớn)
- **Trạng thái:** `Chưa bắt đầu`
- **Điều kiện tiên quyết (Entry Gate):** Hoàn thành 100% DoD của [Phase 0](./phase-0-foundation.md) (đã chốt thư viện Canvas ở `ADR-001`).
- **Tài liệu liên quan:**
  - [04-ui-ux-and-design-system.md](../docs/04-ui-ux-and-design-system.md)
  - [06-mcp-protocol-and-tool-spec.md](../docs/06-mcp-protocol-and-tool-spec.md)
  - [09-agent-integration-and-security.md](../docs/09-agent-integration-and-security.md)

---

## 1. Mục tiêu
Hoàn thiện ứng dụng MVP chạy trên Windows với bố cục 6 vùng đúng mockup: người dùng vẽ tay được một màn hình giao diện hoàn chỉnh, và agent có thể chỉnh sửa thật trên canvas qua MCP với cơ chế hoàn tác nguyên tử (`Ctrl+Z` một lần).

---

## 2. Danh sách công việc chi tiết

### Luồng A · Trình chỉnh sửa Canvas & Công cụ Vẽ tay
- [ ] **P1-T1:** Tích hợp thư viện Canvas đã chốt từ `ADR-001` vào `CanvasViewport`, render chính xác cây node từ `documentStore`.
- [ ] **P1-T2:** Triển khai bộ công cụ cơ bản: Chọn (`V`), Khung (`F`), Hình chữ nhật (`R`), Hình tròn (`O`), Chữ (`T`), Ảnh (`I`).
- [ ] **P1-T3:** Hỗ trợ kéo thả, thay đổi kích thước (resize handles), chọn nhiều node (multi-select), Zoom/Pan mượt và phím tắt cơ bản.
- [ ] **P1-T4:** Đồng bộ hai chiều giữa Canvas, Cây lớp (`LeftPanel`) và Panel thuộc tính (`PropertiesPanel`: kích thước, màu, chữ, bo góc, bố cục).

### Luồng B · Document Store (`Zustand + Yjs`) & Auto Layout (`Yoga WASM`)
- [ ] **P1-T5:** Chuẩn hóa đồng bộ giữa `Y.Doc` (Yjs Map/Array) và Zustand selector để tránh re-render thừa.
- [ ] **P1-T6:** Tích hợp **Yoga WASM** tính toán vị trí/kích thước thực cho mọi `frame` bật `layout.auto` (`row`/`column`, `gap`, `pad`, `align`, `justify`).
- [ ] **P1-T7:** Hoàn thiện `Y.UndoManager` gom nhóm theo giao dịch (`origin`), đảm bảo thao tác tay và mỗi lượt agent đều hoàn tác/làm lại chính xác.

### Luồng C · Lưu trữ Dự án & Lõi Rust Tauri
- [ ] **P1-T8:** Triển khai lệnh Tauri đọc/ghi thư mục dự án (`design.json`, `tokens.json`, `assets/`), mở dự án mới/cũ qua hộp thoại hệ thống.
- [ ] **P1-T9:** Tích hợp **SQLite** trong `src-tauri/src/db/` lưu danh sách dự án gần đây và cài đặt người dùng (tông màu, agent mặc định).
- [ ] **P1-T10:** Xây dựng cầu nối nội bộ **Localhost WebSocket** (kèm token phiên ngẫu nhiên) giữa MCP sidecar và Document Store đang chạy trong ứng dụng.

### Luồng D · Khung Chat Agent & Quản lý Tiến trình CLI
- [ ] **P1-T11:** Triển khai trình quản lý tiến trình con trong `src-tauri/src/commands/agent.rs` (spawn, stream stdout/stderr, cancel/kill, dọn tiến trình khi thoát app).
- [ ] **P1-T12:** Hoàn thiện `AgentChatPanel`: chọn agent (`Claude Code`, `Codex`, `Gemini CLI`), hiển thị trạng thái MCP, log danh sách tool call đã chạy và chọn gắn `@lớp` vào tin nhắn.
- [ ] **P1-T13:** Áp dụng công tắc quyền `read-only` / `edit` để chặn lệnh ghi khi người dùng chỉ đặt câu hỏi.

### Luồng E · Bộ Công cụ MCP Giai đoạn 1
- [ ] **P1-T14:** Nhóm **Đọc:** `canvas.get_tree`, `canvas.get_node`, `canvas.get_selection`, `project.list_pages`.
- [ ] **P1-T15:** Nhóm **Sửa node:** `nodes.create`, `nodes.update`, `nodes.delete`, `nodes.move`, `nodes.group`.
- [ ] **P1-T16:** Nhóm **Khung & Bố cục:** `canvas.create_frame`, `layout.set_auto`, `layout.align`.
- [ ] **P1-T17:** Nhóm **Lịch sử:** `history.checkpoint`, `history.undo`.

---

## 3. Sản phẩm bàn giao (Deliverables)
1. Bản dựng ứng dụng Windows chạy ổn định đầy đủ 6 vùng và 2 tông màu.
2. Tệp dự án mẫu màn hình đăng nhập mở/lưu được từ ổ đĩa.
3. Bảng phím tắt cơ bản hoạt động đầy đủ.
4. MCP Server kết nối trực tiếp vào Document Store sống qua Localhost WebSocket.

---

## 4. Kịch bản kiểm thử & Tiêu chí hoàn thành (DoD — Gate sang Phase 2)
- [ ] **Test vẽ tay:** Người dùng tự tạo khung, vẽ đủ màn hình đăng nhập (Logo, Tiêu đề, 2 ô nhập, Nút đăng nhập), lưu dự án, đóng app và mở lại không mất thuộc tính nào.
- [ ] **Test agent sửa thật:** Gắn `@Nút đăng nhập` và nhắn *"đổi nút thành màu xanh, bo 9px"* → Agent gọi đúng tool MCP, canvas cập nhật tức thì đúng node.
- [ ] **Test hoàn tác nguyên tử:** Nhấn `Ctrl+Z` đúng **1 lần** → toàn bộ thay đổi của lượt agent vừa rồi được hoàn tác sạch sẽ.
- [ ] **Test an toàn:** Chuyển sang chế độ `read-only` → mọi lời gọi `nodes.update` bị MCP server từ chối rõ ràng.

---

## 5. Rủi ro trọng tâm của Phase
- **Độ phức tạp của Canvas editor:** Giữ chặt phạm vi GĐ 1 ở 6 công cụ vẽ cơ bản, không thêm vẽ vector nâng cao hay hiệu ứng phức tạp.
- **Rò rỉ tiến trình con (orphan CLI process):** Bắt buộc xử lý hook `on_window_event(CloseRequested)` trong Rust để kill sạch tiến trình agent và MCP sidecar.
