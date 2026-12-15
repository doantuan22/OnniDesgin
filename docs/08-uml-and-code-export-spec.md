# 08 · Kỹ thuật Cốt lõi: Bộ Xuất Code React + Tailwind & Động cơ UML

## 1. Bộ xuất Code React + Tailwind (GĐ 3)

Mục tiêu cốt lõi của GĐ 3 là **code xuất ra phải gần như trùng khớp 1:1 với những gì hiển thị trên Canvas** và có thể đưa thẳng vào dự án thật của người dùng mà build không lỗi.

### 1.1. Nguyên lý đồng nhất bố cục nhờ Yoga WASM
- Trên Canvas, mọi `frame` bật `layout.auto` được tính toán tọa độ thực bằng **Yoga (WASM)** — chính là động cơ Flexbox tiêu chuẩn.
- Khi xuất code, `layout.auto` ánh xạ trực tiếp sang các class Flexbox của Tailwind CSS:

| Thuộc tính Schema v1 | Class Tailwind tương ứng |
| :--- | :--- |
| `auto.dir: "row"` / `"column"` | `flex flex-row` / `flex flex-col` |
| `auto.gap: 8` | `gap-2` (hoặc `gap-[8px]` nếu ngoài thang chuẩn) |
| `auto.pad: [12, 20]` | `py-3 px-5` |
| `auto.align: "center"` | `items-center` |
| `auto.justify: "space-between"` | `justify-between` |
| `style.fill: "token:primary/600"` | `bg-[var(--token-primary-600)]` hoặc `bg-primary-600` |
| `style.radius: "token:radius/md"` | `rounded-[var(--token-radius-md)]` |

### 1.2. Xuất Design Token & Chế độ "Tạo bản tối"
- Toàn bộ bảng `tokens` trong `design.json` được xuất ra:
  - Một tệp `tokens.css` khai báo biến CSS cho `:root` (Light) và `[data-theme="dark"]` (Dark).
  - Hoặc đoạn cấu hình mở rộng `tailwind.config.ts`.
- Tính năng **"Tạo bản tối"** trong khung chat chỉ cần tạo bộ token `dark` tương ứng trong `document.tokens` mà không làm thay đổi cấu trúc cây node.

### 1.3. Xem trước trong iframe & Kiểm chứng trực quan
- Ứng dụng dựng code JSX + Tailwind đã xuất trong một **iframe cô lập (sandboxed)**.
- Bộ kiểm thử tự động chụp ảnh màn hình của **Canvas** và **iframe Preview** rồi so sánh độ sai lệch pixel/cấu trúc để phát hiện lỗi lệch font, lệch padding hoặc tràn khung.

---

## 2. Động cơ UML (GĐ 4)

Chế độ UML tái sử dụng chung Document Store, giao dịch Yjs, khung chat agent và bố cục 6 vùng, nhưng bổ sung các năng lực đặc thù cho sơ đồ kỹ thuật.

### 2.1. Thứ tự hỗ trợ sơ đồ
1. **Sơ đồ lớp (Class Diagram — ưu tiên 1):** Lớp (`uml.class`), thuộc tính (`- id: int`), phương thức (`+ dangNhap(): bool`), stereotype (`«interface»`, `«đánh giá»`), quan hệ (`association`, `inheritance`, `composition`, `aggregation`, `dependency`) và bội số (`1`, `0..*`).
2. **Mở rộng tiếp theo:** Sơ đồ tuần tự (Sequence), Use Case, Hoạt động (Activity).

### 2.2. Tự sắp bố cục với ELK.js & Đường nối tự bám
- **ELK.js (`layered` algorithm):** Tự động tính tọa độ các lớp và đường đi trực giao (orthogonal routing) để giảm thiểu đường cắt chéo khi agent sinh sơ đồ lớn từ mô tả hoặc source code.
- **Đường nối tự bám (Anchor snapping):** Khi người dùng kéo thả 1 khối lớp bằng tay, các cạnh `uml.edge` tự động tính lại điểm bám gần nhất trên cạnh của hình chữ nhật.

### 2.3. Đồng bộ hai chiều với Mermaid
- **`uml.from_mermaid`:** Parse mã Mermaid (`classDiagram`, `sequenceDiagram`) thành các node `uml.class` và `uml.edge` thật trên Canvas, sau đó chạy `uml.auto_layout` bằng ELK.js.
- **`uml.to_mermaid`:** Chuyển cây node UML hiện tại thành mã Mermaid sạch để dán vào tài liệu GitHub/Notion/Markdown.
- *Ghi chú:* PlantUML được để làm tùy chọn mở rộng về sau do yêu cầu Java runtime hoặc server render riêng.
