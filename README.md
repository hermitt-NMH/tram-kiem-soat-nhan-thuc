# Website Báo Cáo Đồ Án Kỹ Năng Mềm (2026 – 2027)
**Nhóm:** YÊU KHOA HỌC CHỌN TỰ NHIÊN (8 thành viên)  
**Đề tài số 03:** *Ignorance – Can it be Changed? How?*  
**Tác phẩm trung tâm:** *Bảo Tàng Của Những Lựa Chọn Mù Quáng (Trạm Kiểm Soát Nhận Thức)* — Video dựng bằng công cụ AI kết hợp Đồ họa chuyển động (Motion Graphic) & 8 thành viên trực tiếp thu âm lồng tiếng

---

## 1. Cách mở và chạy Website trên máy tính

Mở Terminal / PowerShell tại thư mục dự án và chạy:

```bash
npm install
npm run dev
```

Để đóng gói bản xuất bản chính thức (`dist/`) phục vụ đưa lên mạng (Vercel / Netlify / GitHub Pages):

```bash
npm run build
npm run preview
```

---

## 2. Hướng dẫn lắp ghép tài nguyên từ các thành viên khác (Chỉ mất 1–2 phút)

Khi các bạn phụ trách **Logo, Poster, Thẻ đeo, Chụp ảnh nhóm và Tổng hợp Khảo sát** hoàn thành phần việc của mình, bạn chỉ cần chép file đúng tên dưới đây (Website sẽ **tự động nhận diện và hiển thị ngay**, không cần sửa code giao diện):

### A. Thêm Logo, Poster & Thẻ đeo (`public/assets/`)
* **Logo nền sáng:** `public/assets/logo/logo-light.png`
* **Logo nền tối:** `public/assets/logo/logo-dark.png`
* **Poster chính thức:** `public/assets/poster/poster-chinh-thuc.jpg`
* **Thẻ đeo mặt trước:** `public/assets/badges/the-deo-mat-truoc.png`
* **Thẻ đeo mặt sau:** `public/assets/badges/the-deo-mat-sau.png`

### B. Thêm Ảnh tập thể, Ảnh 8 thành viên & Ảnh hậu trường
* **Ảnh tập thể nhóm:** `public/assets/gallery/anh-tap-the-chinh.jpg`
* **Ảnh chân dung 8 thành viên (`public/assets/members/`):**
  * `ddhuy.jpg`, `nthhuy.jpg`, `goat.jpg`, `lnthuy.jpg`, `nndthy.jpg`, `pkhung.jpg`, `hpthe.jpg`, `pmhung.jpg`
* **Ảnh hậu trường họp nhóm, thu âm lồng tiếng & dựng video AI (`public/assets/gallery/`):**
  * `bts-hop-kich-ban.jpg`, `bts-thu-am-hoc-tap.jpg`, `bts-vox-pop.jpg`, `bts-dung-video-ai.jpg`, `bts-hau-ky.jpg`

### C. Cập nhật thông tin chữ, Link Video & Số liệu Khảo sát (`src/data/`)
1. **`src/data/teamData.ts`:**
   * Điền Họ tên đầy đủ, MSSV, Email của 8 thành viên.
   * Dán link YouTube (hoặc MP4) của video dựng bằng AI + lồng tiếng vào `youtubeVideoUrl` để phát trực tiếp trong trang *6 Vật chứng & Phim*.
   * Dán link thư mục Google Drive chung vào `googleDriveFolder`.
2. **`src/data/researchData.ts`:**
   * Trong `surveyDataset`, đổi `isPendingOfficialNumbers` thành `false`, điền cỡ mẫu thật vào `sampleSizeLabel` và thay các con số `%` thực tế từ Google Forms của nhóm.
3. **`src/data/governanceData.ts`:**
   * Điều chỉnh chi tiết lịch họp, quy tắc hoặc tiến độ nếu nhóm có cập nhật mới.

---

## 3. Mẹo sử dụng khi Thuyết trình Báo cáo trên Lớp

* Bấm nút **`Trình chiếu`** góc trên bên phải (hoặc nhấn phím **`P`** trên bàn phím) để bật **Chế độ Trình chiếu 7 Trạm** tối ưu riêng cho máy chiếu giảng đường.
* Dùng phím mũi tên **`←` / `→`** (hoặc bút trình chiếu Slide Clicker) để chuyển trạm tuần tự.
* Tại **Trạm 05 (6 Vật chứng)** hoặc trang **`6 Vật chứng & Phim`**, bấm trực tiếp nút **`Tua Ngược Quyết Định`** để minh họa sống động sự thay đổi giữa Part 1 và Part 3 của bộ phim.
* Nhấn **`Esc`** bất kỳ lúc nào để quay lại giao diện Website đầy đủ khi giảng viên muốn kiểm tra 8 trang cá nhân thành viên hoặc 4 Biểu mẫu Quản trị nhóm.
