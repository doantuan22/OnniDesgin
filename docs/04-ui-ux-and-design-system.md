# 04 · Đặc tả Giao diện (UI/UX) và Hệ thống Thiết kế

## 1. Bố cục 6 vùng cố định

Giao diện làm việc của OnniDesign giữ nguyên cấu trúc **6 vùng** xuyên suốt cả chế độ **Giao diện (UI)** và **UML** để người dùng không phải học lại thao tác khi chuyển chế độ:

| # | Vùng giao diện | Chức năng chính |
| :---: | :--- | :--- |
| **1** | **Thanh trên (TopBar)** | Tên tệp/dự án, công tắc chế độ `Giao diện / UML`, công tắc tông màu `Trắng tinh / Trắng xanh`, nút `Xem trước`, nút `Xuất`. |
| **2** | **Thanh công cụ dọc (ToolRail)** | Nhóm UI: Chọn (`V`), Khung (`F`), Hình chữ nhật (`R`), Tròn (`O`), Chữ (`T`), Bút phác thảo (`P`), Ảnh (`I`). Nhóm UML: Lớp, Đường nối, Thành phần. |
| **3** | **Panel trái (LeftPanel)** | Tab `Lớp / Trang / Tài nguyên` hiển thị cây phân cấp lớp và thư viện Thành phần (Nút, Ô nhập, Thẻ, Thanh điều hướng…). |
| **4** | **Canvas trung tâm** | Không gian làm việc vô hạn có lưới chấm, hỗ trợ đặt song song Phác thảo (trái) và Kết quả agent dựng (phải); thanh zoom (`-`, `%`, `+`, `Vừa màn hình`) ở đáy. |
| **5** | **Panel thuộc tính (Properties)** | Hiển thị và chỉnh sửa Bố cục (Auto Layout), Kích thước, Màu sắc, Chữ và danh sách Design Tokens của lớp đang chọn. |
| **6** | **Khung chat Agent** | Chọn agent (Claude Code / Codex / Gemini CLI), đèn trạng thái kết nối MCP, nhật ký lệnh công cụ đã gọi, nút gợi ý bước tiếp (`Tạo bản tối`, `Xuất React`), ô nhắn hỗ trợ gắn `@lớp`. |

---

## 2. Hệ thống 2 tông màu bằng CSS Variables

Hai tông màu chỉ khác nhau bộ biến CSS, cho phép chuyển đổi tức thì không cần tải lại giao diện. Cả hai tông dùng chung màu nhấn thương hiệu `#2563EB`.

| Biến CSS | Tông **Trắng tinh** (`pure-white`) | Tông **Trắng xanh nhạt** (`ice-blue`) | Mục đích |
| :--- | :---: | :---: | :--- |
| `--bg-app` | `#FFFFFF` | `#F3F8FD` | Nền tổng thể ứng dụng |
| `--bg-panel` | `#FFFFFF` | `#FAFCFF` | Nền các panel và thanh công cụ |
| `--bg-canvas` | `#F6F6F7` | `#EAF2FA` | Nền vùng vẽ canvas |
| `--border-default` | `#E8E8EC` | `#DCE6F1` | Viền phân cách giữa các vùng |
| `--text-primary` | `#18181B` | `#13213A` | Màu chữ chính |
| `--accent` | `#2563EB` | `#2563EB` | Màu nhấn nút chính, viền chọn lớp |

> Triển khai thực tế tại [tokens.css](../apps/desktop/src/styles/tokens.css).

---

## 3. Chế độ Giao diện vs Chế độ UML

- **Chế độ Giao diện (`ui`):**
  - Canvas hiển thị các khung màn hình (artboard), lớp phác thảo (`sketch`) và các thành phần giao diện thật.
  - Panel thuộc tính ưu tiên hiển thị Auto Layout, màu token, bo góc, typography.
- **Chế độ UML (`uml`):**
  - Canvas hiển thị các khối lớp UML (tên lớp, thuộc tính, phương thức), đường quan hệ có bội số (`1`, `0..*`) và nhãn stereotype (`«đánh giá»`).
  - Lớp đang chọn có viền màu nhấn `--accent`.
  - Khung chat vẫn giữ nguyên nhưng ưu tiên nhóm công cụ `uml.*`.

---

## 4. Phím tắt chuẩn (GĐ 1)

| Phím tắt | Hành động |
| :--- | :--- |
| `V` / `F` / `R` / `O` / `T` / `P` / `I` | Chuyển nhanh công cụ Chọn / Khung / Hình chữ nhật / Tròn / Chữ / Bút phác thảo / Ảnh |
| `Ctrl + Z` / `Ctrl + Shift + Z` | Hoàn tác / Làm lại (bao gồm hoàn tác trọn vẹn 1 lượt agent) |
| `Space + Kéo chuột` | Di chuyển vùng nhìn (Pan canvas) |
| `Ctrl + Cuộn chuột` | Phóng to / Thu nhỏ (Zoom) |
| `Ctrl + 0` | Vừa màn hình (Fit to screen) |
| `Delete` / `Backspace` | Xóa lớp đang chọn |
| `@` trong ô chat | Mở gợi ý chọn lớp/khung trên canvas để đính kèm ngữ cảnh |
