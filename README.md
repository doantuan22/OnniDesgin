# OnniDesign

Phần mềm desktop thiết kế giao diện (UI) và vẽ sơ đồ UML chuyên nghiệp, tích hợp sẵn các agent lập trình thương mại (**Claude Code**, **Codex**, **Gemini CLI…**) điều khiển trực tiếp canvas thông qua **MCP (Model Context Protocol)**.

> Toàn bộ tài liệu kế hoạch, kiến trúc và đặc tả kỹ thuật cốt lõi được lưu trong thư mục [`docs/`](./docs/README.md).
> Kế hoạch thực thi chi tiết theo từng phase làm việc (mỗi phase 1 tệp `.md`) được tổ chức trong thư mục [`plan/`](./plan/README.md).

## Cấu trúc dự án

```text
OnniDesign/
├── apps/desktop/             # Ứng dụng Tauri 2 + React + TypeScript + Vite
├── packages/
│   ├── schema/               # @onnidesign/schema — Cây JSON thiết kế v1 (Zod + TS)
│   ├── mcp-server/           # @onnidesign/mcp-server — MCP Server sidecar
│   └── agent-bridge/         # @onnidesign/agent-bridge — Adapter cho Claude/Codex/Gemini
├── benchmarks/sketches/      # Bộ phác thảo mẫu chuẩn (GĐ 0 -> GĐ 2)
├── plan/                     # Bộ phase làm việc chi tiết (Phase 0 -> Phase 5)
└── docs/                     # Bộ tài liệu kiến trúc và kỹ thuật cốt lõi
```

## Chạy nhanh (Development)

```powershell
# Cài đặt thư viện workspace
pnpm install

# Chạy giao diện web (Vite)
pnpm dev

# Chạy ứng dụng desktop Tauri 2
pnpm tauri:dev

# Chạy MCP Server sidecar (stdio)
pnpm mcp:dev

# Kiểm tra kiểu TypeScript & build toàn bộ monorepo
pnpm typecheck
pnpm build
```
