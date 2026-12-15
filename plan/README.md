# Kế hoạch Thực thi theo Phase — OnniDesign

Thư mục `plan/` tổ chức chặt chẽ toàn bộ quá trình triển khai **OnniDesign** thành **6 Phase độc lập** (mỗi Phase 1 tệp `.md`), liên kết trực tiếp tới bộ đặc tả kỹ thuật trong [`docs/`](../docs/README.md).

---

## 1. Sơ đồ phụ thuộc giữa các Phase (Stage Gates)

```mermaid
flowchart LR
  P0["Phase 0 · Nền móng (S)"] --> P1["Phase 1 · MVP Canvas + Chat (L)"]
  P1 --> P2["Phase 2 · Phác thảo -> UI (L)"]
  P2 --> P3["Phase 3 · Xem trước & Xuất code (M)"]
  P3 --> P4["Phase 4 · Chế độ UML (L)"]
  P4 --> P5["Phase 5 · Hoàn thiện & Phát hành (M)"]
```

> **Quy tắc Cổng kiểm duyệt (Stage Gate):** Không bắt đầu code tính năng của Phase tiếp theo khi Phase hiện tại chưa vượt qua toàn bộ **Tiêu chí hoàn thành (DoD)** và kịch bản kiểm thử cuối Phase.

---

## 2. Bảng theo dõi tiến độ tổng thể

| Phase | Tệp kế hoạch | Quy mô | Trạng thái | Mục tiêu cốt lõi |
| :---: | :--- | :---: | :---: | :--- |
| **0** | [phase-0-foundation.md](./phase-0-foundation.md) | `S` | `Đang thực hiện` | Dựng khung, chốt Canvas (`ADR-001`), Schema v1, MCP hello, 5 mẫu phác thảo |
| **1** | [phase-1-mvp-canvas-and-chat.md](./phase-1-mvp-canvas-and-chat.md) | `L` | `Chưa bắt đầu` | Vẽ tay được trên bố cục 6 vùng, Yoga Auto Layout, agent sửa node & 1 lần `Ctrl+Z` |
| **2** | [phase-2-sketch-to-ui.md](./phase-2-sketch-to-ui.md) | `L` | `Chưa bắt đầu` | Luồng Phác thảo → UI có vòng tự kiểm tra, đạt 70–80% trên 15–20 mẫu chuẩn |
| **3** | [phase-3-preview-and-export.md](./phase-3-preview-and-export.md) | `M` | `Chưa bắt đầu` | Xuất React + Tailwind khớp canvas, xem trước iframe, xuất PNG/SVG & Dark mode |
| **4** | [phase-4-uml-mode.md](./phase-4-uml-mode.md) | `L` | `Chưa bắt đầu` | Sơ đồ lớp → tuần tự/use case/hoạt động, Mermaid 2 chiều, ELK.js, MCP `uml.*` |
| **5** | [phase-5-polish-and-release.md](./phase-5-polish-and-release.md) | `M` | `Chưa bắt đầu` | Tối ưu dự án lớn, autosave/khôi phục lỗi, lịch sử phiên bản, đóng gói Win/macOS |

---

## 3. Quy ước quản lý công việc
- **Mã task:** `P<phase>-T<số>` (ví dụ `P0-T1`, `P1-T4`) để dễ tham chiếu trong commit message, PR và báo cáo tiến độ.
- **Trạng thái checkbox:** `[x]` đã hoàn thành & kiểm chứng, `[-]` đang làm, `[ ]` chưa bắt đầu.
- **Tài liệu kỹ thuật gốc:** Mọi quyết định kỹ thuật phải đồng bộ với [`docs/`](../docs/README.md); khi chốt kiến trúc lớn (như chọn thư viện Canvas), cập nhật tương ứng trong [`docs/adr/`](../docs/adr/ADR-001-canvas-engine-selection.md).
