# 06 · Đặc tả Giao thức MCP và Bộ Công cụ cho Agent

## 1. Nguyên tắc thiết kế công cụ MCP

Agent lập trình thương mại **không bao giờ đọc/ghi trực tiếp tệp dự án** (`design.json`) mà chỉ tương tác thông qua **MCP Server sidecar** (`@onnidesign/mcp-server`).

Thiết kế bộ công cụ tuân theo 3 nguyên tắc:
1. **Tiết kiệm token (Compact JSON):** Mọi lệnh đọc (`canvas.get_tree`) mặc định chỉ trả về trường cốt lõi (`id`, `type`, `name`, `bounds`, `fill`, `children`) và hỗ trợ tham số `depth` để mở rộng khi cần.
2. **Rõ nghĩa & Hạt mịn (Fine-grained & Predictable):** Công cụ nhỏ, đầu vào được kiểm chứng chặt bằng Zod (`@onnidesign/schema`), thông báo lỗi rõ ràng để agent tự sửa.
3. **An toàn tuyệt đối:**
   - Hỗ trợ 2 chế độ quyền: `read-only` (chỉ trả lời câu hỏi, chặn toàn bộ lệnh ghi) và `edit` (khi người dùng giao việc sửa).
   - Sandbox phạm vi: chỉ thao tác trong dự án đang mở.
   - Gom thay đổi: mọi lệnh sửa trong 1 lượt chat nằm trong 1 giao dịch Yjs duy nhất.

---

## 2. Danh mục đầy đủ 10 nhóm công cụ MCP

| Nhóm | Tên công cụ | Mô tả chức năng | Giai đoạn | Quyền |
| :--- | :--- | :--- | :---: | :---: |
| **1. Đọc** | `canvas.get_tree`<br>`canvas.get_node`<br>`canvas.get_selection`<br>`project.list_pages` | Hiểu cấu trúc cây lớp (có `depth`), xem chi tiết 1 node, xem lớp đang chọn, liệt kê trang | GĐ 0–1 | Read |
| **2. Sửa node** | `nodes.create`<br>`nodes.update`<br>`nodes.delete`<br>`nodes.move`<br>`nodes.group` | Thêm, cập nhật thuộc tính, xóa, đổi cha/thứ tự, nhóm các node | GĐ 1 | Edit |
| **3. Khung & Bố cục** | `canvas.create_frame`<br>`layout.set_auto`<br>`layout.align` | Tạo màn hình/artboard, bật cấu hình Auto Layout (Yoga), căn lề/phân bố | GĐ 1 | Edit |
| **4. Lịch sử** | `history.checkpoint`<br>`history.undo` | Tạo mốc lưu trung gian trong một lượt làm việc dài, hoặc tự hoàn tác bước lỗi | GĐ 1 | Edit |
| **5. Phác thảo** | `canvas.read_sketch` | Đọc toàn bộ nét vẽ, vùng hộp bao, màu chủ đạo, nhãn chữ và ảnh chụp phác thảo | GĐ 2 | Read |
| **6. Thành phần** | `components.list`<br>`components.insert`<br>`components.create_from_node` | Liệt kê thư viện thành phần, chèn bản thể (`instance`), biến node thành `component` | GĐ 2 | Read / Edit |
| **7. Design Token** | `tokens.list`<br>`tokens.define`<br>`tokens.apply` | Xem bảng token, định nghĩa token mới, gắn token vào style của node | GĐ 2 | Read / Edit |
| **8. Kiểm tra trực quan** | `render.screenshot`<br>`render.compare` | Chụp ảnh khung hiện tại (Base64/file), so sánh với phác thảo trả về điểm khớp & danh sách vùng lệch | GĐ 2 | Read |
| **9. Xuất & Xem trước** | `export.react_tailwind`<br>`export.image`<br>`preview.open` | Sinh code JSX + Tailwind, xuất PNG/SVG, mở bản xem trước iframe | GĐ 3 | Read / Export |
| **10. UML** | `uml.create_class`<br>`uml.add_relation`<br>`uml.from_mermaid`<br>`uml.to_mermaid`<br>`uml.auto_layout` | Dựng lớp UML, thêm quan hệ + bội số, đồng bộ 2 chiều Mermaid, tự sắp bố cục bằng ELK.js | GĐ 4 | Edit / Read |

---

## 3. Đặc tả chi tiết công cụ GĐ 0 (Đã dựng khung)

Triển khai khởi đầu tại [`packages/mcp-server/src/index.ts`](../packages/mcp-server/src/index.ts):

### `canvas.get_tree`
- **Input:**
  - `rootId?: string` — ID node gốc (mặc định: `activePageId`).
  - `depth?: number` — Độ sâu duyệt cây (`1..10`, mặc định `3`).
- **Output:** JSON gọn chứa `projectId`, `mode`, `activePageId` và cấu trúc `tree`.

### `canvas.get_node`
- **Input:** `nodeId: string`
- **Output:** Toàn bộ JSON chi tiết của node (bao gồm `layout.auto`, `style`, `text`, `meta`, `strokes` hoặc thông tin UML).

### `project.list_pages`
- **Input:** `{}`
- **Output:** Danh sách `{ id, name, active }` của các trang trong dự án.

---

## 4. Chiến lược kết nối (Transport)

- **GĐ 0:** Giao tiếp qua `stdio` (`StdioServerTransport`), đọc `design.json` từ biến môi trường `ONNIDESIGN_PROJECT_DIR` (hoặc tài liệu mẫu mặc định).
- **GĐ 1+:** MCP sidecar giữ giao tiếp `stdio` với CLI agent và mở kết nối nội bộ **Localhost WebSocket** (kèm token xác thực phiên ngẫu nhiên) tới Tauri/Frontend Document Store để đồng bộ trực tiếp vào `Y.Doc`.
