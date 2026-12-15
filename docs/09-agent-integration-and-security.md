# 09 · Tích hợp Agent Thương mại (BYOA) và Bảo mật

## 1. Mô hình "Bring Your Own Agent" (BYOA)

OnniDesign **không tích hợp khóa API riêng** và **không khóa người dùng vào một hãng AI**. Thay vào đó, ứng dụng nhúng trực tiếp các CLI agent mà người dùng đã cài và đăng nhập sẵn trên máy:
- **Claude Code** (`claude`)
- **Codex** (`codex`)
- **Gemini CLI** (`gemini`)
- Và bất kỳ agent nào hỗ trợ MCP trong tương lai thông qua lớp adapter chuẩn.

Cách tiếp cận này tương đồng với **OnniCode** và **DocMap**, cho phép tái sử dụng gói adapter dùng chung [`@onnidesign/agent-bridge`](../packages/agent-bridge/src/adapters.ts).

---

## 2. Lớp Adapter chung (`@onnidesign/agent-bridge`)

Vì mỗi CLI agent có thể thay đổi cờ dòng lệnh (CLI flags), định dạng stream hoặc cách khai báo tệp cấu hình MCP giữa các phiên bản, mọi logic đặc thù của từng hãng đều được cô lập trong lớp Adapter:

| Thành phần | Trách nhiệm |
| :--- | :--- |
| **Registry (`AGENT_REGISTRY`)** | Khai báo tên hiển thị, lệnh thực thi (`claude`, `codex`, `gemini`), khả năng hỗ trợ ảnh (vision). |
| **MCP Config Injector** | Sinh cấu hình MCP tạm thời trỏ tới `@onnidesign/mcp-server` kèm biến môi trường `ONNIDESIGN_PROJECT_DIR` và token phiên nội bộ. |
| **Stream Parser** | Chuẩn hóa đầu ra của các CLI khác nhau thành 1 định dạng sự kiện thống nhất cho Khung chat (`thinking`, `tool_call`, `tool_result`, `assistant_message`, `error`). |
| **Rust Process Manager (`apps/desktop/src-tauri/src/commands/agent.rs`)** | Khởi chạy tiến trình con, quản lý hủy tác vụ (Cancel/Kill) an toàn và dọn dẹp tiến trình mồ côi khi đóng app. |

---

## 3. Cơ chế An toàn & Kiểm soát Rủi ro

Để ngăn agent chỉnh sửa ngoài ý muốn hoặc truy cập vượt phạm vi, hệ thống áp dụng **4 lớp bảo vệ**:

1. **Phân tách chế độ quyền (`read-only` vs `edit`):**
   - Khi người dùng chỉ hỏi thông tin (ví dụ *"màn hình này có mấy nút?"*), khung chat chạy ở chế độ `read-only` — MCP server từ chối mọi công cụ ghi (`nodes.*`, `tokens.apply`, `uml.create_*`).
   - Chỉ khi người dùng giao việc chỉnh sửa, chế độ `edit` mới được kích hoạt.
2. **Sandbox phạm vi dự án:**
   - Mọi công cụ MCP chỉ được phép đọc/ghi trong thư mục dự án đang mở (`ONNIDESIGN_PROJECT_DIR`).
   - Riêng công cụ xuất code sang dự án ngoài (`export.react_tailwind`) ở GĐ 3 phải yêu cầu người dùng xác nhận rõ thư mục đích.
3. **Hoàn tác nguyên tử theo lượt (Single-Turn Atomic Undo):**
   - Toàn bộ các lệnh gọi MCP trong một lượt chat được gom vào một giao dịch Yjs duy nhất. Người dùng luôn có thể hoàn tác toàn bộ tác động của lượt agent đó chỉ bằng 1 lần `Ctrl+Z`.
4. **Giới hạn vòng lặp và ngân sách token:**
   - Vòng tự kiểm tra (self-verification) có trần số lần lặp cứng (mặc định tối đa 3 vòng).
   - Ảnh chụp gửi qua MCP được nén và giới hạn độ phân giải hợp lý để tránh phình ngữ cảnh và chậm phản hồi.
