# Tài liệu dự án OnniDesign

Chào mừng đến với bộ tài liệu chính thức của **OnniDesign** — phần mềm desktop thiết kế giao diện (UI) và vẽ sơ đồ UML chuyên nghiệp, tích hợp sẵn các agent lập trình thương mại (Claude Code, Codex, Gemini CLI…) thông qua **Model Context Protocol (MCP)**.

Bộ tài liệu này được phân tích và chuẩn hóa từ bản gốc [Roadmap-phan-mem-ve-giao-dien-UML.pdf](../Roadmap-phan-mem-ve-giao-dien-UML.pdf), bao phủ đầy đủ từ tầm nhìn sản phẩm, kế hoạch triển khai theo giai đoạn đến các đặc tả kỹ thuật cốt lõi.

## Danh mục tài liệu

### 1. Kế hoạch & Sản phẩm
| Tài liệu | Nội dung chính |
| :--- | :--- |
| [../plan/README.md](../plan/README.md) | **Thư mục `plan/`** — Bộ 6 phase làm việc chi tiết (mỗi phase 1 file `.md`, checklist task & Stage Gate) |
| [01-project-analysis-and-vision.md](./01-project-analysis-and-vision.md) | Phân tích dự án, tầm nhìn sản phẩm, điểm khác biệt cốt lõi và 4 nguyên tắc thiết kế |
| [02-roadmap-and-execution-plan.md](./02-roadmap-and-execution-plan.md) | Lộ trình 6 giai đoạn (GĐ 0 → GĐ 5), tiêu chí hoàn thành, quản trị rủi ro và việc làm ngay |
| [04-ui-ux-and-design-system.md](./04-ui-ux-and-design-system.md) | Đặc tả giao diện 6 vùng, 2 tông màu (Trắng tinh / Trắng xanh nhạt), chế độ Giao diện & UML |

### 2. Kiến trúc & Kỹ thuật cốt lõi
| Tài liệu | Nội dung chính |
| :--- | :--- |
| [03-system-architecture.md](./03-system-architecture.md) | Kiến trúc tổng quan 4 lớp (Tauri 2, React + TS, Zustand + Yjs + Yoga, MCP Sidecar, Agent CLI) |
| [05-data-model-and-schema-v1.md](./05-data-model-and-schema-v1.md) | Mô hình dữ liệu cây JSON Schema v1, Design Tokens, dấu vết phác thảo và giao dịch Yjs |
| [06-mcp-protocol-and-tool-spec.md](./06-mcp-protocol-and-tool-spec.md) | Đặc tả bộ công cụ MCP (`canvas.*`, `nodes.*`, `tokens.*`, `render.*`, `export.*`, `uml.*`, `history.*`) |
| [07-sketch-to-ui-pipeline.md](./07-sketch-to-ui-pipeline.md) | Kỹ thuật cốt lõi: Luồng Phác thảo → Giao diện, vòng tự kiểm tra và bộ benchmark 15–20 mẫu |
| [08-uml-and-code-export-spec.md](./08-uml-and-code-export-spec.md) | Kỹ thuật cốt lõi: Bộ xuất code React + Tailwind (Yoga), xem trước iframe, UML + Mermaid + ELK.js |
| [09-agent-integration-and-security.md](./09-agent-integration-and-security.md) | Lớp adapter nhúng agent thương mại (BYO-Agent), quản lý tiến trình con và quy tắc an toàn |

### 3. Quyết định kiến trúc (ADR)
| Tài liệu | Nội dung chính |
| :--- | :--- |
| [adr/ADR-001-canvas-engine-selection.md](./adr/ADR-001-canvas-engine-selection.md) | Đánh giá & tiêu chí chốt thư viện Canvas ở GĐ 0: Konva/React-Konva (MIT) vs tldraw SDK |

## Thứ tự đọc đề xuất
- **Quản lý sản phẩm / Tech Lead:** `01` → `02` → `03` → `ADR-001`
- **Frontend / Canvas Engineer:** `03` → `04` → `05` → `08` → `ADR-001`
- **AI / MCP / Rust Engineer:** `03` → `05` → `06` → `07` → `09`
