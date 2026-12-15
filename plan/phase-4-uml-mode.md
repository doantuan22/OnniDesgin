# Phase 4 · Chế độ UML Chuyên nghiệp

- **Quy mô:** `L` (Lớn)
- **Trạng thái:** `Chưa bắt đầu`
- **Điều kiện tiên quyết (Entry Gate):** Hoàn thành 100% DoD của [Phase 3](./phase-3-preview-and-export.md).
- **Tài liệu liên quan:**
  - [08-uml-and-code-export-spec.md](../docs/08-uml-and-code-export-spec.md)
  - [04-ui-ux-and-design-system.md](../docs/04-ui-ux-and-design-system.md)
  - [06-mcp-protocol-and-tool-spec.md](../docs/06-mcp-protocol-and-tool-spec.md)

---

## 1. Mục tiêu
Mở rộng OnniDesign sang mảng vẽ sơ đồ UML chuyên nghiệp ngay trên cùng bố cục 6 vùng, Document Store và khung chat agent — cho phép người dùng vẽ tay hoặc yêu cầu agent dựng sơ đồ lớp từ mô tả/mã nguồn rồi chỉnh sửa tay linh hoạt.

---

## 2. Danh sách công việc chi tiết

### Luồng A · Sơ đồ Lớp (Class Diagram — Ưu tiên 1)
- [ ] **P4-T1:** Kích hoạt đầy đủ công tắc `Giao diện / UML` trên TopBar và nhóm công cụ UML trên ToolRail (Lớp, Đường nối, Thành phần).
- [ ] **P4-T2:** Render khối `uml.class` chuẩn UML (tên lớp, stereotype `«interface»`, khu vực thuộc tính có tầm vực `+ - # ~`, khu vực phương thức) và cho phép chỉnh trực tiếp trong `PropertiesPanel`.
- [ ] **P4-T3:** Render cạnh `uml.edge` hỗ trợ đầy đủ các quan hệ: Kế thừa (`inheritance`), Kết hợp (`association`), Thành phần (`composition`), Tụ hợp (`aggregation`), Phụ thuộc (`dependency`), kèm bội số (`1`, `0..*`) và nhãn stereotype.
- [ ] **P4-T4:** Cài đặt cơ chế **đường nối tự bám neo (anchor snapping)** cập nhật mượt khi kéo thả khối lớp.

### Luồng B · Tự sắp Bố cục (`ELK.js`) & Đồng bộ Mermaid
- [ ] **P4-T5:** Tích hợp **ELK.js** (thuật toán `layered` + orthogonal routing) tự động sắp xếp sơ đồ UML gọn gàng, giảm đường cắt chéo.
- [ ] **P4-T6:** Xây dựng bộ nhập/xuất hai chiều **Mermaid** (`classDiagram` trước, sau đó `sequenceDiagram`) giữ nguyên thuộc tính, phương thức và bội số quan hệ.
- [ ] **P4-T7:** Hỗ trợ xuất sơ đồ UML ra **PNG / SVG / Mermaid**.

### Luồng C · Mở rộng các loại Sơ đồ UML khác
- [ ] **P4-T8:** Mở rộng Schema & Canvas cho **Sơ đồ Tuần tự (Sequence Diagram)** (lifeline, activation bar, message đồng bộ/bất đồng bộ).
- [ ] **P4-T9:** Mở rộng cho **Sơ đồ Use Case** (actor, use case, include/extend) và **Sơ đồ Hoạt động (Activity Diagram)**.

### Luồng D · Bộ Công cụ MCP Nhóm UML
- [ ] **P4-T10:** Triển khai `uml.create_class`, `uml.add_relation`, `uml.from_mermaid`, `uml.to_mermaid`, `uml.auto_layout`.
- [ ] **P4-T11:** Bổ sung prompt hướng dẫn agent dựng sơ đồ lớp từ **mô tả nghiệp vụ** hoặc đọc **thư mục source code** người dùng chỉ định.

---

## 3. Sản phẩm bàn giao (Deliverables)
1. Sơ đồ lớp và sơ đồ tuần tự đạt chuẩn dùng được cho đồ án/dự án thật.
2. Nhập/xuất Mermaid 2 chiều + tự sắp bố cục bằng ELK.js + xuất PNG/SVG.
3. Nhóm công cụ MCP `uml.*` hoạt động ổn định với các CLI agent.

---

## 4. Kịch bản kiểm thử & Tiêu chí hoàn thành (DoD — Gate sang Phase 5)
- [ ] **Test dựng sơ đồ từ chat:** Yêu cầu agent dựng sơ đồ lớp cho một hệ thống thực tế (ví dụ hệ thống đặt phòng: `NguoiDung`, `DatPhong`, `Phong` kèm bội số và stereotype) chỉ bằng chat → sơ đồ hiển thị đẹp, không chồng chéo.
- [ ] **Test chỉnh tay sau khi agent dựng:** Kéo thả khối lớp → đường nối tự bám mượt; sửa thuộc tính/phương thức trong panel thuộc tính → xuất ra Mermaid đúng 100%.
- [ ] **Test đọc từ code:** Chỉ định một thư mục mã nguồn thật → agent phân tích và sinh sơ đồ lớp tương ứng lên Canvas.

---

## 5. Rủi ro trọng tâm của Phase
- **Phạm vi UML phình to:** Ưu tiên hoàn thành xuất sắc **Sơ đồ lớp** (P4-T1 → P4-T7) trước khi mở rộng sang Tuần tự, Use Case và Hoạt động; không thêm PlantUML ở giai đoạn này.
