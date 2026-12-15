# 03 · Kiến trúc tổng quan hệ thống

## 1. Sơ đồ kiến trúc 4 lớp

OnniDesign được thiết kế theo kiến trúc desktop cục bộ (local-first) gồm 4 lớp tách biệt rõ trách nhiệm:

```mermaid
flowchart TB
  subgraph L1["Lớp 1 · Giao diện (React + TypeScript + Vite)"]
    UI_Canvas["Canvas Engine\n(Konva hoặc tldraw)"]
    UI_Panels["Panels\n(Cây lớp, Thuộc tính, Thành phần, Token)"]
    UI_Chat["Khung Chat Agent\n(Tái dùng mẫu OnniCode/DocMap)"]
    UI_Preview["Xem trước\n(iframe React + Tailwind)"]
  end

  subgraph L2["Lớp 2 · Dữ liệu (Document Store)"]
    DocTree["Cây JSON thiết kế\n(@onnidesign/schema v1)"]
    Store["Zustand + Yjs\n(State + Transaction Undo/Redo)"]
    Yoga["Yoga WASM\n(Auto Layout Flexbox)"]
    Exporter["Bộ xuất\n(React+Tailwind, PNG/SVG, Mermaid)"]
  end

  subgraph L3["Lớp 3 · Lõi Desktop (Tauri 2 Rust) + MCP Sidecar (TypeScript)"]
    TauriCore["Lõi Tauri (Rust)\n(Tệp dự án, SQLite, Quản lý tiến trình Agent)"]
    MCPServer["MCP Server Sidecar\n(@onnidesign/mcp-server)"]
    Capture["Bộ chụp ảnh\n(html-to-image)"]
  end

  subgraph L4["Lớp 4 · Agent thương mại (CLI của người dùng)"]
    Claude["Claude Code CLI"]
    Codex["Codex CLI"]
    Gemini["Gemini CLI / Adapter khác"]
  end

  L1 <-->|"Đọc / ghi qua Store"| L2
  L2 <-->|"Cầu nối nội bộ (Localhost WS / Tauri IPC)"| L3
  L3 <-->|"MCP (stdio hoặc HTTP cục bộ)"| L4
```

---

## 2. Cấu trúc Monorepo hiện tại

Dự án sử dụng **pnpm workspaces** để tách rõ ứng dụng desktop và các gói lõi dùng chung:

```text
OnniDesign/
├── apps/
│   └── desktop/                  # Ứng dụng Tauri 2 + React + TypeScript + Vite
│       ├── src/                  # Giao diện 6 vùng, Zustand+Yjs store, theme tokens
│       └── src-tauri/            # Lõi Rust: tệp dự án, SQLite, tiến trình con agent
├── packages/
│   ├── schema/                   # @onnidesign/schema: Cây JSON thiết kế v1 (Zod + TS)
│   ├── mcp-server/               # @onnidesign/mcp-server: MCP Server sidecar dùng chung
│   └── agent-bridge/             # @onnidesign/agent-bridge: Adapter cho Claude/Codex/Gemini
├── benchmarks/
│   └── sketches/                 # Bộ phác thảo mẫu chuẩn (5 -> 20 mẫu)
└── docs/                         # Toàn bộ tài liệu kế hoạch và kỹ thuật
```

---

## 3. Bảng công nghệ chuẩn (Tech Stack)

| Thành phần | Công nghệ lựa chọn | Lý do & Ghi chú |
| :--- | :--- | :--- |
| **Vỏ ứng dụng** | Tauri 2 + React 19 + TypeScript + Vite | Nhẹ, hiệu năng cao, đồng nhất nền tảng với OnniCode để tái dùng lớp nhúng agent và khung chat. |
| **Canvas** | Konva / React-Konva **hoặc** tldraw SDK | Chốt ở GĐ 0 qua `ADR-001`. Konva giấy phép MIT; tldraw nhiều tính năng sẵn nhưng cần thẩm định giấy phép thương mại. |
| **Quản lý trạng thái** | Zustand + Yjs | Zustand cho phản ứng UI mượt; Yjs cho hoàn tác/làm lại theo giao dịch (1 lượt agent = 1 bước undo) và mở đường cho cộng tác sau này. |
| **Auto Layout** | Yoga (bản WASM) | Dùng cùng mô hình Flexbox với web CSS, đảm bảo giao diện trên canvas khớp với code xuất ra. |
| **Xuất code & Preview** | React + Tailwind CSS, iframe | Mỗi node ánh xạ trực tiếp sang JSX + Tailwind utility class; token chuyển thành CSS variables / Tailwind config. |
| **Chụp ảnh kiểm tra** | `html-to-image` | Chụp khung thiết kế và bản xem trước gửi cho agent so sánh trực quan với phác thảo. |
| **UML** | Mermaid (nhập/xuất) + ELK.js (auto layout) | Nhẹ, phổ biến, không cần Java runtime như PlantUML. |
| **MCP Sidecar** | `@modelcontextprotocol/sdk` (TypeScript) | Một MCP server duy nhất dùng chung cho mọi CLI agent. |
| **Lưu trữ cục bộ** | SQLite + Thư mục dự án (`design.json`) | SQLite lưu danh sách dự án, lịch sử, cài đặt; mỗi dự án là 1 thư mục rõ ràng, dễ đưa vào Git. |

---

## 4. Luồng giao tiếp giữa Agent, MCP Sidecar và Document Store

1. Người dùng nhập yêu cầu trong khung chat (có thể gắn `@node_id`) và chọn agent (`Claude Code`, `Codex`, hoặc `Gemini CLI`).
2. Lõi Tauri (Rust) khởi chạy hoặc gửi prompt tới tiến trình CLI của agent, kèm cấu hình trỏ MCP server về `@onnidesign/mcp-server`.
3. Agent phân tích yêu cầu và gọi các công cụ MCP (ví dụ `canvas.get_tree`, `nodes.update`, `tokens.apply`).
4. MCP server xác thực đầu vào bằng `@onnidesign/schema`, kiểm tra chế độ quyền (`read-only` vs `edit`), rồi chuyển lệnh tới Document Store qua cầu nối nội bộ (Localhost WebSocket / Tauri IPC).
5. Document Store thực thi các thay đổi trong **một giao dịch Yjs gắn nhãn lượt agent**, cập nhật Canvas tức thì và trả JSON gọn lại cho MCP server.
6. Khi agent hoàn tất, khung chat hiển thị danh sách công cụ đã gọi, giải thích thay đổi và cho phép người dùng hoàn tác chỉ bằng một lần `Ctrl+Z`.
