# 02 · Lộ trình phát triển và Kế hoạch thực thi

Kế hoạch phát triển được chia thành **6 giai đoạn tuần tự (GĐ 0 → GĐ 5)**, đánh giá theo độ lớn tương đối (`S`: nhỏ, `M`: vừa, `L`: lớn). **Nguyên tắc cổng kiểm duyệt (Stage Gate):** chỉ chuyển sang giai đoạn tiếp theo khi giai đoạn hiện tại đạt đủ tiêu chí hoàn thành (Definition of Done).

---

## 1. Tổng quan lộ trình

```mermaid
flowchart LR
  P0["GĐ 0 · Nền móng (S)"] --> P1["GĐ 1 · MVP Canvas + Chat (L)"]
  P1 --> P2["GĐ 2 · Phác thảo -> UI (L)"]
  P2 --> P3["GĐ 3 · Xem trước & Xuất code (M)"]
  P3 --> P4["GĐ 4 · UML (L)"]
  P4 --> P5["GĐ 5 · Hoàn thiện & Phát hành (M)"]
```

---

## 2. Chi tiết từng giai đoạn

### GĐ 0 · Nền móng và kiểm chứng kỹ thuật (`S`)
- **Mục tiêu:** Gỡ bỏ các rủi ro kỹ thuật lớn nhất trước khi viết nhiều code sản phẩm.
- **Việc chính:**
  1. Dựng repo khung Tauri 2 + React + TypeScript + MCP sidecar.
  2. Benchmark nhanh **Konva/React-Konva** vs **tldraw SDK** với bài test 1.000 node (kéo thả, zoom/pan) và rà soát giấy phép thương mại của tldraw; viết ADR chốt thư viện.
  3. Tách lớp nhúng agent và khung chat từ OnniCode/DocMap thành gói dùng chung (`@onnidesign/agent-bridge`).
  4. Dựng MCP server bản "hello" với `canvas.get_tree` chạy thành công với Claude Code và Codex.
  5. Chốt Schema cây JSON v1 (`@onnidesign/schema`) và cấu trúc thư mục dự án.
  6. Chuẩn bị 5 phác thảo mẫu đầu tiên làm thước đo cho GĐ 2.
- **Bàn giao:** Repo khung Tauri + React, `ADR-001` cho canvas, Schema v1, MCP hello server.
- **Tiêu chí xong (DoD):** Agent đọc được cây node của dự án mẫu qua MCP; thư viện canvas được chọn chạy mượt ở ngưỡng 1.000 node.

### GĐ 1 · MVP: Canvas + Khung chat agent (`L`)
- **Mục tiêu:** Đạt bố cục 6 vùng như mockup, vẽ tay mượt và agent sửa được canvas thật.
- **Việc chính:**
  - Bố cục 6 vùng, chuyển đổi 2 tông màu (Trắng tinh / Trắng xanh nhạt) bằng CSS variables.
  - Công cụ vẽ cơ bản: chọn, khung, hình chữ nhật, tròn, chữ, ảnh; cây lớp; panel thuộc tính; zoom/pan; lưu/mở dự án.
  - Store `Zustand + Yjs`, hoàn tác/làm lại theo giao dịch; Auto Layout cơ bản với **Yoga WASM**.
  - Khung chat agent: chọn agent, hiển thị nhật ký lệnh công cụ MCP đã gọi, gắn `@lớp` vào tin nhắn.
  - Hoàn thiện MCP tool nhóm: Đọc, Sửa node, Khung/bố cục, Lịch sử.
- **Bàn giao:** Bản chạy ổn định trên Windows, dự án mẫu, bảng phím tắt cơ bản.
- **Tiêu chí xong (DoD):** Người dùng tự vẽ được màn hình đăng nhập; nhắn *"đổi nút thành màu xanh, bo 9px"* thì agent sửa đúng node và hoàn tác trọn vẹn bằng 1 lần `Ctrl+Z`.

### GĐ 2 · Phác thảo thành giao diện — Tính năng chủ lực (`L`)
- **Mục tiêu:** Từ phác thảo thô, agent dựng giao diện hoàn chỉnh và tự kiểm tra độ khớp.
- **Việc chính:**
  - Bút phác thảo, khối màu, nhãn chữ; node `sketch` lưu nét vẽ và màu sắc.
  - Thư viện thành phần mặc định (nút, ô nhập, thẻ, thanh điều hướng, danh sách, bảng…) và bộ Design Token mặc định.
  - MCP tool: `canvas.read_sketch`, `components.*`, `tokens.*`, `render.screenshot`, `render.compare`.
  - Prompt hệ thống và hướng dẫn công cụ cho từng agent; cơ chế giới hạn số vòng tự sửa.
  - Bộ 15–20 phác thảo mẫu chuẩn và script chấm điểm tự động.
- **Bàn giao:** Luồng phác thảo hoạt động trên ít nhất 2 agent, báo cáo điểm trên bộ mẫu chuẩn.
- **Tiêu chí xong (DoD):** 70–80% phác thảo mẫu đạt kết quả chấp nhận được mà ít phải sửa tay; mọi phần tử agent tự bổ sung đều được giải thích rõ trong khung chat.

### GĐ 3 · Xem trước và Xuất code (`M`)
- **Mục tiêu:** Thiết kế đi thẳng vào codebase của người dùng với sai lệch tối thiểu.
- **Việc chính:**
  - Bộ xuất **React + Tailwind**: ánh xạ node → JSX, auto layout (Yoga) → Flexbox Tailwind, token → CSS variables / Tailwind config.
  - Xem trước trực tiếp trong iframe; chụp ảnh bản xem trước để so sánh với ảnh canvas.
  - Xuất ảnh PNG/SVG theo khung; tính năng **"Tạo bản tối"** bằng cách hoán đổi bộ token.
  - MCP tool `export.*`, `preview.open`; cho phép agent ghi code vào thư mục dự án người dùng chỉ định.
- **Bàn giao:** Xuất toàn bộ màn hình trong bộ mẫu ra code chạy được.
- **Tiêu chí xong (DoD):** Ảnh bản xem trước gần như trùng khớp ảnh canvas; code xuất ra build không lỗi.

### GĐ 4 · Chế độ UML (`L`)
- **Mục tiêu:** Vẽ UML chuyên nghiệp trong cùng một ứng dụng, agent hỗ trợ dựng từ mô tả hoặc mã nguồn.
- **Việc chính:**
  - Công tắc Giao diện / UML; ưu tiên **Sơ đồ lớp** (lớp, thuộc tính, phương thức, kế thừa, kết hợp, phụ thuộc, bội số).
  - Mở rộng sang Sơ đồ tuần tự, Use Case, Hoạt động.
  - Nhập/xuất **Mermaid**; tự sắp bố cục bằng **ELK.js**; đường nối tự bám neo (anchor) khi kéo thả.
  - MCP tool nhóm `uml.*`; agent dựng sơ đồ lớp từ mô tả hoặc từ thư mục source code.
- **Bàn giao:** Sơ đồ lớp và tuần tự dùng được cho đồ án thật; xuất PNG/SVG/Mermaid.
- **Tiêu chí xong (DoD):** Vẽ lại được sơ đồ lớp của một hệ thống thực tế (ví dụ hệ thống đặt phòng) chỉ bằng chat, sau đó chỉnh sửa tay mượt mà.

### GĐ 5 · Hoàn thiện và Phát hành (`M`)
- **Mục tiêu:** Đủ độ tin cậy cho công việc hàng ngày và sẵn sàng phân phối.
- **Việc chính:**
  - Tối ưu hiệu năng canvas cho dự án lớn; tự động lưu (autosave) và khôi phục sau sự cố (crash recovery).
  - Lịch sử phiên bản; trang quản lý Tài nguyên (ảnh, icon, font).
  - Tài liệu hướng dẫn lần đầu dùng và đặc tả MCP cho người muốn tự thêm agent.
  - Đóng gói bộ cài, tự động cập nhật; mở rộng bản macOS sau Windows.
- **Tiêu chí xong (DoD):** Dùng liên tục một ngày làm việc không mất dữ liệu; người mới tự cài, kết nối agent và chạy thành công luồng phác thảo theo tài liệu.

---

## 3. Quản trị rủi ro (Risk Register)

| Rủi ro | Mức độ | Biện pháp giảm thiểu |
| :--- | :---: | :--- |
| Trình chỉnh sửa canvas tốn công nhất | **Cao** | Chốt thư viện ngay ở GĐ 0; giới hạn bộ công cụ GĐ 1 ở mức tối thiểu; chưa làm cộng tác realtime. |
| Agent dựng sai hoặc không ổn định | **Cao** | Thiết kế công cụ MCP nhỏ, rõ nghĩa; vòng tự kiểm tra có giới hạn; bộ mẫu benchmark chạy định kỳ; hoàn tác 1 bước. |
| Giấy phép thương mại của tldraw | **Vừa** | Đọc kỹ điều khoản tldraw ở GĐ 0; nếu vướng giấy phép thì chọn Konva (MIT). |
| Tốn token, phản hồi chậm | **Vừa** | Công cụ trả JSON gọn kèm tham số `depth`; ảnh chụp kích thước vừa đủ; giới hạn số vòng tự sửa. |
| CLI agent thay đổi cách gọi / cấu hình MCP | **Vừa** | Tách lớp adapter riêng cho từng agent (`@onnidesign/agent-bridge`); kiểm thử tự động khi CLI ra bản mới. |
| Code xuất ra bị lệch so với canvas | **Vừa** | Dùng cùng mô hình Flexbox (Yoga WASM) trên canvas và Tailwind Flex trên web; so ảnh preview vs canvas trong bộ test. |
| Phạm vi phình to (Scope Creep) | **Vừa** | Tuân thủ nghiêm thứ tự UI & Sketch trước, UML sau; chỉ mở GĐ mới khi đạt đủ DoD. |
| Agent sửa ngoài ý muốn | **Thấp** | Phân tách chế độ `read-only` / `edit`; sandbox công cụ chỉ chạm dự án đang mở; gom thay đổi vào 1 giao dịch Yjs. |
