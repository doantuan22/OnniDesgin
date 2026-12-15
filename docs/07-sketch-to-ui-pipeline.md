# 07 · Kỹ thuật Cốt lõi: Luồng Phác thảo → Giao diện (Sketch-to-UI)

Đây là tính năng tạo nên lợi thế cạnh tranh lớn nhất của OnniDesign. Thay vì sinh một lần (one-shot) đầy may rủi, hệ thống được thiết kế thành **một vòng lặp kín có tự kiểm tra (Closed-loop Self-Verification)**.

---

## 1. Quy trình 6 bước

```mermaid
flowchart LR
  S1["1. Phác thảo\n(Bút vẽ, khối màu, nhãn chữ)"] --> S2["2. Đọc\n(canvas.read_sketch)"]
  S2 --> S3["3. Lập kế hoạch\n(Ánh xạ component & token)"]
  S3 --> S4["4. Dựng\n(Tạo frame, chèn component, Auto Layout)"]
  S4 --> S5["5. Tự kiểm tra\n(render.screenshot & render.compare)"]
  S5 -->|"Lệch & còn lượt sửa"| S4
  S5 -->|"Đạt ngưỡng / hết lượt"| S6["6. Người dùng duyệt\n(Chấp nhận / Ctrl+Z / @lớp sửa tiếp)"]
```

### Chi tiết từng bước
1. **Phác thảo (Người dùng):** Vẽ nhanh bằng bút phác thảo (node `sketch`), tô khối màu ước lượng và viết nhãn chữ ngắn gọn (ví dụ: `"logo"`, `"email"`, `"mật khẩu"`, `"nút xanh to"`, `"quên mật khẩu?"`).
2. **Đọc (`canvas.read_sketch`):**
   - Phân cụm nét vẽ thành các vùng hộp bao (bounding boxes).
   - Trích xuất thứ tự trên–dưới / trái–phải, màu chủ đạo của từng vùng, văn bản nhãn gắn kèm.
   - Đính kèm ảnh chụp khung phác thảo (kích thước tối ưu để tiết kiệm token).
3. **Lập kế hoạch (Agent):**
   - Ánh xạ từng vùng phác thảo sang thành phần chuẩn trong thư viện (`components.list`, ví dụ `"nút xanh to"` → `Button/Primary`).
   - Ánh xạ màu phác thảo sang Design Token gần nhất (`tokens.list`, ví dụ màu xanh dương → `token:primary/600`).
4. **Dựng trên Canvas:**
   - Gọi `canvas.create_frame`, `components.insert`, `layout.set_auto`, `tokens.apply`.
   - Bắt buộc gắn `meta.fromSketch = "<sketch_region_id>"` cho từng node sinh ra.
   - Nếu agent chủ động bổ sung phần tử hợp lý (ví dụ thêm nút *"Tiếp tục với Google"* vào khoảng trống bên dưới), agent **phải nêu rõ trong tin nhắn chat**.
5. **Tự kiểm tra (`render.screenshot` + `render.compare`):**
   - Chụp ảnh khung vừa dựng bằng `html-to-image`.
   - Tính điểm khớp định lượng và gửi cặp ảnh (phác thảo + kết quả) cho agent có năng lực nhìn ảnh (vision) tự nhận xét.
   - Nếu điểm khớp dưới ngưỡng hoặc có vùng lệch nghiêm trọng, agent tự gọi `nodes.update` / `layout.set_auto` để tinh chỉnh (giới hạn tối đa **2–3 vòng** nhằm tránh tốn token vô hạn).
6. **Người dùng duyệt:**
   - Chấp nhận kết quả, nhấn `Ctrl+Z` một lần để hoàn tác trọn bộ, hoặc gắn `@Nút đăng nhập` để yêu cầu chỉnh chi tiết.

---

## 2. Bộ tiêu chí đo "Độ khớp phác thảo" (`render.compare`)

Hàm `render.compare` kết hợp cả **đo đạc hình học/màu sắc tất định** và **nhận xét thị giác (vision)**:

| Tiêu chí | Cách đo | Mục tiêu |
| :--- | :--- | :--- |
| **Bố cục (Layout)** | So sánh hộp bao tương đối (tọa độ chuẩn hóa `[0..1]`), thứ tự trên–dưới / trái–phải và tỉ lệ kích thước giữa từng vùng `sketch` với node có `meta.fromSketch` tương ứng. | Không đảo thứ tự phần tử; độ lệch vị trí tương đối nằm trong ngưỡng cho phép. |
| **Màu sắc (Color)** | Tính khoảng cách màu (CIELAB Delta-E) giữa màu chủ đạo của vùng phác thảo và giá trị thực của Design Token được gắn. | Đúng họ màu chủ đạo (ví dụ vùng phác thảo xanh dương phải gắn `token:primary/*`). |
| **Đủ phần tử (Completeness)** | Kiểm tra 100% vùng phác thảo có nhãn đều có ít nhất 1 node liên kết qua `meta.fromSketch`. | Không bỏ sót phần tử người dùng đã ghi chú; mọi phần tử tự thêm phải được liệt kê. |
| **Thị giác (Vision)** | Gửi cặp ảnh `(sketch.png, rendered.png)` cho agent (Claude Code / Codex / Gemini CLI) tự phát hiện lỗi chồng chữ, mất cân đối hoặc khoảng trắng bất thường. | Giao diện sạch, cân đối, đạt tiêu chuẩn thẩm mỹ cơ bản. |

---

## 3. Bộ mẫu thử chuẩn (Benchmark Suite)

Để tránh hồi quy chất lượng khi thay đổi prompt, công cụ MCP hoặc mô hình AI:
- Duy trì bộ **15–20 phác thảo mẫu** tại [`benchmarks/sketches/`](../benchmarks/sketches/README.md) (khởi đầu với 5 mẫu ở GĐ 0: Đăng nhập, Danh sách, Bảng điều khiển, Trang chi tiết, Biểu mẫu nhiều bước).
- Chạy script chấm điểm tự động sau mỗi thay đổi lớn và ghi nhận 4 chỉ số cho từng agent:
  1. **Tỉ lệ thành công** (mục tiêu GĐ 2: **70–80%** đạt mức người dùng chấp nhận mà ít phải sửa tay).
  2. **Số vòng tự sửa trung bình**.
  3. **Tổng thời gian xử lý (giây)**.
  4. **Tổng lượng token tiêu tốn**.
