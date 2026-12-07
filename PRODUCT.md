# PRODUCT.md — Trạm Kiểm Soát Nhận Thức

## Platform
`web` (Responsive Desktop, Projector 16:9 Presentation View, Tablet & Mobile)

## Stack
React 19, TypeScript, Vite, Semantic CSS Custom Properties (OKLCH/Hex), Lucide SVG Icons.

## Users
1. **Giảng viên chấm điểm môn Kỹ năng mềm (2026–2027):** Kiểm tra đầy đủ 5 tiêu chí Website nhóm (10% điểm tổng kết), đối chiếu 4 biểu mẫu quản trị nhóm, xem trang chi tiết từng thành viên, đánh giá tính sáng tạo và sự gắn kết với sản phẩm phim ngắn dựng bằng AI + lồng tiếng và poster.
2. **Nhóm sinh viên "Yêu Khoa Học Chọn Tự Nhiên" (8 thành viên):** Sử dụng trực tiếp website trên máy chiếu giảng đường để báo cáo nội dung nghiên cứu đề tài *"Ignorance – Can it be Changed? How?"*, kết quả khảo sát, 6 vật chứng tình huống (với thao tác Tua Ngược Quyết Định trực tiếp) và trình chiếu sản phẩm phim ngắn dựng bằng công cụ AI kết hợp 8 thành viên thu âm lồng tiếng.
3. **Sinh viên theo dõi buổi thuyết trình:** Quan sát trực quan trên màn chiếu từ khoảng cách xa trong lớp học có ánh sáng ban ngày.

## Product Purpose
Kết hợp trọn vẹn một **công cụ báo cáo thuyết trình trực quan trên giảng đường** và một **hồ sơ Website nhóm học thuật hoàn chỉnh** cho tác phẩm phim ngắn dựng bằng công cụ AI kết hợp đồ họa chuyển động (Motion Graphic) và 8 thành viên trực tiếp thu âm lồng tiếng *"Bảo Tàng Của Những Lựa Chọn Mù Quáng"*.

## Operating Context
- Chiếu trực tiếp trên máy chiếu giảng đường đại học (đòi hỏi nền sáng dịu chống lóa, chữ sắc nét độ tương phản cao ≥ 4.5:1, thao tác bàn phím mũi tên/clicker nhanh gọn).
- Mở trên trình duyệt laptop/điện thoại của giảng viên khi chấm cuốn báo cáo cuối kỳ.
- Cho phép các thành viên phụ trách Logo, Poster, Thẻ đeo, Khảo sát và Ảnh chụp bổ sung tài nguyên độc lập chỉ bằng cách chép file vào `public/assets/` và cập nhật `src/data/`.

## Evidence on Hand
- Đề cương chính thức Đồ án cuối kỳ Kỹ năng mềm (2026–2027) & hệ thống 4 Biểu mẫu chuẩn.
- Kịch bản hoàn chỉnh V5: *"Bảo Tàng Của Những Lựa Chọn Mù Quáng (Ignorance)"* dựng video bằng công cụ AI kết hợp đồ họa chuyển động (Motion Graphic), phần lời thoại và dẫn chuyện do 8 thành viên trực tiếp thu âm lồng tiếng (`DDHuy`, `NTHHuy`, `GOAT`, `LNTHuy`, `NNDThy`, `PKHung`, `HPThe`, `PMHung`), 6 vật chứng chia 2 hồ sơ (Học tập & Đời sống), 3 tầng Ignorance (Helen Keller, Tàu con thoi Challenger 1986, Ngành công nghiệp thuốc lá), cơ chế tâm lý – xã hội và phần Tua Ngược Quyết Định.
- Các ấn phẩm đang được thành viên khác hoàn thiện song song: Logo nhóm, Poster chính thức, Thẻ đeo thành viên, số liệu khảo sát thực tế và bộ ảnh chụp nhóm.

## Product Principles
1. **Rõ ràng tức thì trên màn chiếu:** Mọi biểu đồ, thẻ vật chứng và sơ đồ nghiên cứu đều đọc rõ từ cuối lớp học, không dùng hiệu ứng tối mờ gây bệt màu máy chiếu.
2. **Tương tác phục vụ lập luận:** Mọi thao tác bấm (như công tắc *Lựa chọn ban đầu ↔ Tua Ngược Quyết Định* hay *Chế độ Trình chiếu*) đều giúp làm bật thông điệp nghiên cứu thay vì trang trí vô nghĩa.
3. **Trung thực học thuật:** Tách biệt rõ nội dung kịch bản đã chốt với các khung chờ tài nguyên (Logo, Poster, Thẻ đeo, Số liệu khảo sát thực tế) để không bịa đặt dữ liệu giả.
4. **Dễ dàng ghép nối công việc nhóm:** Toàn bộ dữ liệu tách biệt trong `src/data/` kèm hướng dẫn tiếng Việt chi tiết để bất kỳ thành viên nào cũng bổ sung được.
