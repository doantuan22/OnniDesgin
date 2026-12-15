# 01 · Phân tích dự án và Tầm nhìn sản phẩm

## 1. Tóm tắt điều hành (Executive Summary)

**OnniDesign** là một ứng dụng desktop (xây dựng trên **Tauri 2 + React + TypeScript**) phục vụ đồng thời hai nhu cầu thiết kế cốt lõi của kỹ sư phần mềm và nhà thiết kế:
1. **Thiết kế giao diện (UI Design)** với đầy đủ khung (frame), hình khối, chữ, ảnh, thành phần tái sử dụng (component), Auto Layout (Flexbox qua Yoga) và Design Tokens.
2. **Vẽ sơ đồ UML** chuyên nghiệp (Sơ đồ lớp, Tuần tự, Use Case, Hoạt động) có hỗ trợ nhập/xuất Mermaid và tự sắp bố cục (ELK.js).

Điểm đột phá của OnniDesign là **nhúng trực tiếp các agent lập trình thương mại** của chính người dùng (**Claude Code, Codex, Gemini CLI…**) vào một khung chat tích hợp và cho phép agent **điều khiển thật trên canvas thông qua MCP (Model Context Protocol)** — tương tự mô hình nhúng agent của OnniCode và DocMap.

---

## 2. Bài toán giải quyết & Điểm khác biệt cốt lõi

Các công cụ AI sinh giao diện hiện nay thường gặp 3 điểm nghẽn lớn:
- Sinh ra **ảnh tĩnh** hoặc đoạn code rời rạc, không thể chỉnh sửa tiếp bằng công cụ thiết kế trực quan.
- **Khóa nhà cung cấp (vendor lock-in)**, buộc người dùng trả thêm phí token trung gian.
- **Sinh một lần (one-shot)** không có cơ chế tự nhìn lại kết quả để đối chiếu với ý định ban đầu của người dùng.

OnniDesign giải quyết triệt để qua 3 điểm khác biệt:

| Điểm khác biệt | Cách OnniDesign thực hiện | Giá trị mang lại |
| :--- | :--- | :--- |
| **Phác thảo thành giao diện (Sketch → UI)** | Người dùng vẽ thô bố cục, khối màu và nhãn chữ bằng bút phác thảo; agent đọc phác thảo qua `canvas.read_sketch` và dựng giao diện hoàn chỉnh. | Rút ngắn thời gian từ ý tưởng nháp đến bản thiết kế có cấu trúc chuẩn. |
| **Thao tác thật trên Canvas** | Agent gọi công cụ MCP (`nodes.*`, `components.*`, `tokens.*`) để tạo các lớp, thành phần và token thật trong cây JSON. | Mọi kết quả đều chỉnh sửa tay được 100% và xuất thẳng ra code React + Tailwind sạch. |
| **Vòng tự kiểm tra (Self-Verification)** | Agent tự chụp ảnh kết quả (`render.screenshot`), so sánh với bản phác thảo (`render.compare`) và tự sửa trong giới hạn số vòng trước khi báo xong. | Giảm mạnh lỗi lệch bố cục, thiếu phần tử hoặc sai tông màu. |

---

## 3. Bốn nguyên tắc thiết kế sản phẩm

Mọi quyết định kiến trúc và trải nghiệm người dùng đều phải tuân thủ 4 nguyên tắc bất biến sau:

1. **Người dùng luôn nắm quyền (Human-in-the-loop & Atomic Undo):**
   - Mỗi lượt agent chỉnh sửa trên canvas được gom vào **một giao dịch Yjs duy nhất**.
   - Người dùng có thể chấp nhận, nhấn `Ctrl+Z` một lần để hoàn tác toàn bộ lượt đó, hoặc gắn `@lớp` để yêu cầu sửa tiếp.
2. **Một nguồn dữ liệu duy nhất (Single Source of Truth):**
   - Canvas, panel thuộc tính, MCP server cho agent và bộ xuất code đều đọc/ghi trên **cùng một cây JSON thiết kế** có đánh số phiên bản schema.
3. **Mang agent của bạn (Bring Your Own Agent — BYOA):**
   - Không khóa vào một nhà cung cấp LLM. Agent chạy dưới dạng tiến trình con (CLI) trên máy người dùng và sử dụng tài khoản/hạn mức sẵn có của họ.
4. **Giao diện trước, UML sau (Phased Focus):**
   - Tập trung hoàn thiện xuất sắc trình thiết kế UI và luồng Phác thảo → Giao diện ở các giai đoạn đầu, sau đó mới mở rộng sang hệ sinh thái UML trên cùng nền tảng kiến trúc.

---

## 4. Phạm vi sản phẩm (Scope)

### Trong phạm vi (In-Scope)
- Ứng dụng desktop ưu tiên Windows trước, mở rộng macOS ở GĐ 5.
- Thiết kế UI: khung, hình cơ bản, chữ, ảnh, thành phần, auto layout, design token, 2 tông màu giao diện.
- Bút phác thảo và luồng Sketch → UI có chấm điểm tự kiểm tra.
- Xem trước trong iframe và xuất code React + Tailwind, ảnh PNG/SVG.
- Chế độ UML: sơ đồ lớp (ưu tiên 1), tuần tự, use case, hoạt động; nhập/xuất Mermaid; tự sắp bố cục ELK.js.
- Nhúng Claude Code, Codex, Gemini CLI qua lớp adapter chung + MCP sidecar.

### Ngoài phạm vi ở giai đoạn đầu (Out-of-Scope for MVP)
- Cộng tác thời gian thực đa người dùng qua server (đã chuẩn bị nền Yjs nhưng chưa làm sync server ở GĐ 0–GĐ 3).
- Xuất PlantUML (tùy chọn về sau do phụ thuộc Java/server riêng).
- Kho plugin bên thứ ba hoặc thiết kế vector nâng cao (boolean path phức tạp, animation timeline).
