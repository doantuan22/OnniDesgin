# 05 · Mô hình Dữ liệu Thiết kế (Schema v1)

## 1. Triết lý "Một nguồn dữ liệu duy nhất"

Mọi thực thể trên canvas đều được biểu diễn bằng một **cây node JSON** duy nhất (định nghĩa bằng Zod + TypeScript trong gói [`@onnidesign/schema`](../packages/schema/src/index.ts)). Đây là ngôn ngữ chung giữa:
- Trình vẽ Canvas (đọc để render, ghi khi người dùng kéo thả),
- Panel thuộc tính (đọc/ghi style và layout),
- MCP Server (đọc/ghi thay mặt agent),
- Bộ xuất code (dịch cây node sang React + Tailwind hoặc Mermaid).

---

## 2. Cấu trúc thư mục dự án

Mỗi dự án OnniDesign là một thư mục phẳng, dễ kiểm soát phiên bản bằng Git:

```text
my-booking-app.onnidesign/
├── design.json          # Cây thiết kế chính (schemaVersion: 1)
├── tokens.json          # Bộ Design Tokens tùy biến (light, dark, brand...)
├── assets/              # Ảnh, SVG, icon người dùng nhập vào
└── snapshots/           # Ảnh chụp phục vụ vòng tự kiểm tra & lịch sử phiên bản
```

---

## 3. Danh sách loại Node (Schema v1)

| Loại node (`type`) | Mục đích sử dụng |
| :--- | :--- |
| `page` | Trang chứa nhiều khung màn hình hoặc sơ đồ |
| `frame` | Màn hình hoặc khối container hỗ trợ Auto Layout (Yoga Flexbox) |
| `rect`, `ellipse`, `text`, `image` | Các đối tượng hình học, văn bản và hình ảnh cơ bản |
| `component` / `instance` | Thành phần mẫu dùng lại (Nút, Ô nhập, Thẻ…) và bản thể của nó |
| `sketch` | Nét bút phác thảo thô (`strokes`), kèm màu chủ đạo và nhãn chữ |
| `uml.class`, `uml.edge` | Phần tử sơ đồ UML (mở rộng thêm `uml.lifeline`, `uml.actor` ở GĐ 4) |

### Ví dụ một Node chuẩn

```json
{
  "id": "btn_login",
  "type": "instance",
  "component": "Button/Primary",
  "parent": "frame_login",
  "children": [],
  "layout": {
    "w": 184,
    "h": 34,
    "auto": {
      "dir": "row",
      "gap": 8,
      "pad": [12, 20],
      "align": "center",
      "justify": "center"
    }
  },
  "style": {
    "fill": "token:primary/600",
    "radius": "token:radius/md"
  },
  "text": {
    "value": "Đăng nhập",
    "font": "Inter",
    "weight": 600,
    "size": 12,
    "color": "token:on-primary"
  },
  "meta": {
    "fromSketch": "sk_05",
    "createdBy": "agent:claude-code"
  }
}
```

---

## 4. Ba quy tắc kỹ thuật cốt lõi của mô hình dữ liệu

### 4.1. Token trước, giá trị sau (Token-First Styling)
Màu sắc, bo góc và khoảng cách ưu tiên tham chiếu theo cú pháp `token:<nhóm>/<tên>` (ví dụ `token:primary/600`, `token:radius/md`) thay vì mã hex cứng. Nhờ đó:
- Đổi tông màu hoặc **"Tạo bản tối" (Dark mode)** chỉ cần hoán đổi bộ `tokens` mà không cần sửa từng node.
- Bộ xuất code ánh xạ trực tiếp sang CSS variables hoặc Tailwind theme config.

### 4.2. Dấu vết nguồn gốc (`meta.fromSketch`)
Mỗi node được agent dựng từ nét phác thảo sẽ lưu `meta.fromSketch` trỏ về ID vùng phác thảo gốc (ví dụ `"sk_05"`). Dấu vết này giúp:
- Tính toán chính xác độ khớp bố cục/màu sắc trong bước `render.compare`.
- Agent xác định đúng node cần chỉnh khi người dùng sửa lại nét phác thảo.

### 4.3. Giao dịch Yjs theo lượt (Atomic Turn Transactions)
Mọi thay đổi của agent trong một lượt chat đều được bọc trong một giao dịch `ydoc.transact(..., origin)`. Nhờ cơ chế `Y.UndoManager`:
- Dù agent gọi 15 lệnh MCP liên tiếp trong 1 lượt, người dùng chỉ cần nhấn **`Ctrl+Z` một lần duy nhất** để khôi phục trạng thái trước lượt đó.

---

## 5. Quản lý phiên bản Schema
- Tệp `design.json` bắt buộc có trường `schemaVersion: 1`.
- Mọi thay đổi phá vỡ cấu trúc (breaking change) trong tương lai phải tăng `schemaVersion` và đi kèm hàm migration tự động khi mở dự án cũ.
