---
name: Trạm Kiểm Soát Nhận Thức — Yêu Khoa Học Chọn Tự Nhiên
description: Hệ thống thiết kế Bảo Tàng Thực Chứng (Modern Science Archive) cho Website báo cáo đồ án Kỹ năng mềm 2026–2027
colors:
  primary: "#124E5B"
  primary-hover: "#0D3B45"
  surface-canvas: "#F7F5F0"
  surface-subtle: "#EEEAE0"
  surface-card: "#FFFFFF"
  surface-stage: "#161E26"
  text-primary: "#162028"
  text-secondary: "#3D4B56"
  state-blind: "#B83324"
  state-rewind: "#156849"
  state-invincible: "#8C5311"
typography:
  display: { fontFamily: "Be Vietnam Pro", fontSize: "2.75rem", fontWeight: 700, lineHeight: 1.14, letterSpacing: "-0.025em" }
  body:    { fontFamily: "Source Sans 3", fontSize: "1.0625rem", fontWeight: 400, lineHeight: 1.6 }
rounded: { sm: "6px", md: "10px", lg: "14px" }
spacing: { xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "48px", xxl: "80px" }
components:
  button-primary: { backgroundColor: "{colors.primary}", textColor: "#F7F5F0", rounded: "{rounded.sm}", padding: "12px 20px" }
---

# DESIGN.md — Bảo Tàng Thực Chứng

## Overview
**Creative North Star: "Hồ Sơ Bảo Tàng Thực Chứng (Modern Science Archive)"**

Hệ thống thị giác lấy cảm hứng từ không gian trưng bày của một bảo tàng khoa học đương đại kết hợp bàn lưu trữ hồ sơ vật chứng. Bề mặt giấy hồ sơ ngà ấm (`#F7F5F0`) giúp toàn bộ chữ viết, biểu đồ khảo sát và sơ đồ nghiên cứu hiển thị rõ ràng tuyệt đối trên máy chiếu giảng đường ban ngày mà không gây chói hay mất chi tiết như giao diện nền đen thuần túy.

Riêng khu vực chiếu phim ngắn và chế độ Trình chiếu cao trào sử dụng khối nền Than Đá Sâu (`#161E26`) cùng chữ màu cát sáng (`#F3EFE6`) nhằm tái hiện bầu không khí điện ảnh của *Trạm Kiểm Soát Nhận Thức*.

**Key Characteristics:**
- Độ tương phản chuẩn mực WCAG AA+ phục vụ đọc từ xa trong phòng học.
- Chuyển đổi trạng thái trực quan giữa *Lựa chọn mù quáng* (Đỏ Niêm Phong) và *Sau khi Tua Ngược* (Xanh Lục Kiểm Chứng).
- Bố cục lưới 12 cột cân xứng, tối đa 2 cấp khung chứa để thông tin luôn thoáng đãng.

## Colors
### Primary
- **Xanh Hải Quân Thực Chứng (`#124E5B`):** Dành riêng cho nút hành động chính, trạng thái điều hướng đang chọn và vòng tiêu điểm bàn phím.

### Secondary
- **Đỏ Niêm Phong Vật Chứng (`#B83324` trên nền `#FCECE9`):** Biểu thị lựa chọn mù quáng ban đầu và cảnh báo hệ lụy trong 6 vật chứng.
- **Xanh Lục Kiểm Chứng (`#156849` trên nền `#E6F5EE`):** Biểu thị quyết định đúng đắn sau khi bật quyền *Tua Ngược Quyết Định*.

### Tertiary
- **Vàng Đồng Khách Quan (`#8C5311` trên nền `#FDF3E4`):** Đánh dấu tầng *Invincible Ignorance* (giới hạn điều kiện khách quan).

### Neutral
- **Giấy Hồ Sơ Sáng (`#F7F5F0`):** Nền tổng thể của trang.
- **Đá Vôi Nhạt (`#EEEAE0`):** Phân tách nhịp điệu giữa các phân vùng lớn mà không cần đường kẻ ngang rối mắt.
- **Than Đá Điện Ảnh (`#161E26`):** Nền sân khấu chiếu phim ngắn và hộp thoại trình chiếu.

## Typography
- **Be Vietnam Pro:** Thiết kế chuyên biệt cho hệ thống dấu tiếng Việt, giữ vai trò tiêu đề lớn, tiêu đề mục và thanh điều hướng.
- **Source Sans 3:** Chữ nội dung có độ mở lớn, dễ đọc ở kích thước `17px` trên web và phóng đại mượt mà ở chế độ thuyết trình.
- **JetBrains Mono:** Chỉ dùng cho mã vật chứng (`VC-01` – `VC-06`), mốc thời lượng phim (`0:45 – 4:30`), MSSV và con số thống kê (`tabular-nums`).

### Hierarchy
- **Display:** `clamp(2rem, 3.6vw, 3.1rem)`, đậm `800`, cân bằng dòng tự động (`text-wrap: balance`).
- **Headline (`h2`):** `clamp(1.55rem, 2.4vw, 2.15rem)`, đậm `700`.
- **Title (`h3`):** `1.25rem`, đậm `700`.
- **Body:** `1.0625rem` (`17px`), cao dòng `1.6`, độ rộng dòng đọc `48–72ch`.
- **Label / Code:** `0.875rem`, căn số thẳng cột (`tabular-nums`).

## Layout
- Khung giới hạn `.wrap` đồng nhất `max-width: 1240px`, lề ngang `24px` trên máy tính và `16px` trên điện thoại.
- Thang khoảng cách chuẩn bội số 4 (`4, 8, 12, 16, 24, 32, 48, 64, 80px`).

## Elevation & Depth
- Phân tầng ưu tiên bằng sắc độ nền (`#F7F5F0` ↔ `#EEEAE0` ↔ `#FFFFFF`).
- Bóng đổ mềm có độ lệch thật: `0 8px 24px -8px rgba(22, 32, 40, 0.08)`.

## Shapes
- Bo góc điềm tĩnh kiểu hồ sơ lưu trữ: nút bấm `6px`, thẻ nội dung `10px`, khung sân khấu phim `14px`.
- Đường viền mảnh sắc nét `1px solid #DAD4C6`.

## Do's and Don'ts
- **The Projector Legibility Rule:** Luôn giữ tỷ lệ tương phản văn bản tối thiểu `4.5:1`; không đặt chữ xám nhạt trên nền màu hoặc nền tối.
- **The Two-Container Rule:** Không bao giờ lồng thẻ trong thẻ quá 2 lớp.
- **The Honest Slot Rule:** Các tài nguyên đang chờ đồng đội thiết kế (Logo, Poster, Thẻ đeo, Ảnh chụp) luôn hiển thị khung đồ họa vector sạch sẽ kèm hướng dẫn đường dẫn file, tuyệt đối không để ô trống vỡ ảnh.
