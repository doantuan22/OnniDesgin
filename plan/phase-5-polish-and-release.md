# Phase 5 · Hoàn thiện và Phát hành (Production Release)

- **Quy mô:** `M` (Vừa)
- **Trạng thái:** `Chưa bắt đầu`
- **Điều kiện tiên quyết (Entry Gate):** Hoàn thành 100% DoD của [Phase 4](./phase-4-uml-mode.md).
- **Tài liệu liên quan:**
  - [02-roadmap-and-execution-plan.md](../docs/02-roadmap-and-execution-plan.md)
  - [09-agent-integration-and-security.md](../docs/09-agent-integration-and-security.md)

---

## 1. Mục tiêu
Đưa OnniDesign đạt độ ổn định cao cho công việc thiết kế thực tế hàng ngày, không mất dữ liệu, dễ cài đặt với người dùng mới và sẵn sàng phát hành rộng rãi (Windows trước, macOS sau).

---

## 2. Danh sách công việc chi tiết

### Luồng A · Hiệu năng & Độ tin cậy Dữ liệu
- [ ] **P5-T1:** Tối ưu hiệu năng Canvas với dự án lớn (viewport culling, batching render, lazy-load ảnh) để giữ thao tác mượt trên nhiều trang và hàng nghìn node.
- [ ] **P5-T2:** Triển khai **Tự động lưu (Autosave)** theo chu kỳ ngắn và cơ chế **Khôi phục sau sự cố (Crash Recovery)** từ bản lưu tạm an toàn.
- [ ] **P5-T3:** Xây dựng **Lịch sử phiên bản (Version History)** cho phép đặt mốc đặt tên, xem lại và khôi phục phiên bản trước.

### Luồng B · Quản lý Tài nguyên & Trải nghiệm Người mới
- [ ] **P5-T4:** Hoàn thiện tab **Tài nguyên (Assets)** trong `LeftPanel` quản lý tập trung ảnh, icon SVG và bộ font của dự án.
- [ ] **P5-T5:** Xây dựng luồng **Hướng dẫn lần đầu dùng (Onboarding)**: tự động phát hiện CLI agent đã cài trên máy (`claude`, `codex`, `gemini`), hướng dẫn kiểm tra kết nối MCP và chạy bài phác thảo mẫu đầu tiên.
- [ ] **P5-T6:** Hoàn thiện tài liệu công cụ MCP công khai cho người dùng muốn tự viết adapter thêm agent mới.

### Luồng C · Đóng gói, Tự cập nhật & Phát hành Đa nền tảng
- [ ] **P5-T7:** Cấu hình đóng gói bộ cài **Windows** (`.msi` / `.exe` NSIS) kèm icon chuẩn, ký số (nếu có) và nhúng gọn MCP sidecar.
- [ ] **P5-T8:** Tích hợp **Tauri Updater** (tự kiểm tra và cập nhật phiên bản mới).
- [ ] **P5-T9:** Mở rộng cấu hình build, kiểm thử và đóng gói bản **macOS** (`.dmg`) sau khi bản Windows ổn định.

---

## 3. Sản phẩm bàn giao (Deliverables)
1. Bộ cài Windows (`.exe`/`.msi`) và macOS (`.dmg`) hoàn chỉnh có tự cập nhật.
2. Hệ thống autosave, crash recovery, lịch sử phiên bản và quản lý tài nguyên.
3. Bộ tài liệu hướng dẫn người dùng mới & hướng dẫn tích hợp agent tùy biến.

---

## 4. Kịch bản kiểm thử & Tiêu chí hoàn thành (DoD — Release Sign-off)
- [ ] **Kiểm thử độ bền (Soak Test):** Sử dụng liên tục trong 1 ngày làm việc thực tế (vẽ UI, chạy agent, vẽ UML, xuất code) — **0 lần mất dữ liệu**, khôi phục nguyên vẹn khi giả lập tắt đột ngột.
- [ ] **Kiểm thử người dùng mới:** Một người mới cài đặt từ đầu trên máy sạch có thể tự cài app, kết nối CLI agent sẵn có và chạy thành công luồng Phác thảo → Giao diện chỉ bằng tài liệu hướng dẫn.
- [ ] Kiểm thử tự động hồi quy cho cả 3 CLI agent (`claude`, `codex`, `gemini`) vượt qua 100%.

---

## 5. Rủi ro trọng tâm của Phase
- **Đóng gói MCP sidecar trên Windows/macOS:** Đảm bảo đường dẫn binary/node runtime được giải quyết độc lập môi trường shell của người dùng; kiểm thử kỹ trên máy sạch không cài sẵn công cụ dev.
