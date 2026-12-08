export interface TeamMember {
  id: string;
  order: number;
  codeName: string;
  fullName: string;
  studentId: string;
  email: string;
  teamRole: string;
  isLeader?: boolean;
  filmRole: string;
  scriptSegments: string;
  scenesAppeared: string[];
  strengths: string[];
  responsibilities: string[];
  personalPerspective: string;
  avatarPath: string; // Đường dẫn ảnh trong public/assets/members/
}

export const projectMeta = {
  teamName: 'YÊU KHOA HỌC CHỌN TỰ NHIÊN',
  teamCode: 'YKH-CTN-2026',
  institution: 'Trường Đại học Khoa học Tự nhiên — ĐHQG TP.HCM (HCMUS)',
  faculty: 'Khoa Công nghệ Thông tin (CLC)',
  courseName: 'Kỹ năng mềm',
  academicYear: '2026 – 2027',
  topicCode: 'Đề tài số 03',
  topicTitleEn: 'Ignorance – Can it be Changed? How?',
  topicTitleVi: 'Sự thiếu hiểu biết — Liệu có thể thay đổi được không? Bằng cách nào?',
  filmTitle: 'Bảo Tàng Của Những Lựa Chọn Mù Quáng',
  filmSetting: 'Trạm Kiểm Soát Nhận Thức',
  filmVersion:
    'Kịch bản V5 — Video dựng bằng công cụ AI kết hợp Đồ họa (Motion Graphic) & 8 thành viên thu âm lồng tiếng',
  filmDuration: '8 – 9 phút',
  openingHook:
    'Ở thế kỷ 21, nhân loại chỉ mất 0,3 giây để tra cứu cả kho tri thức thế giới, nhưng lại mất cả tương lai chỉ vì một quyết định thiếu hiểu biết.',
  coreMessage:
    'Chưa biết không đáng sợ — ngại hỏi, lười kiểm chứng và cố tình làm ngơ mới là cái bẫy. Hãy nâng cấp nhận thức trước khi bấm nút chọn cuộc đời mình!',
  teamSlogan: 'Kiểm chứng trước khi tin — Hiểu rõ trước khi chọn.',
  teamIntroduction:
    'Nhóm "Yêu Khoa Học Chọn Tự Nhiên" gồm 8 sinh viên Khoa Công nghệ Thông tin — Trường ĐH Khoa học Tự nhiên (HCMUS) cùng chung tinh thần thực chứng: đặt câu hỏi trước những điều chưa rõ, kiểm chứng dữ liệu thực tế (N = 33 sinh viên) và truyền tải thông điệp qua video dựng bằng AI kết hợp đồ họa chuyển động cùng phần thu âm lồng tiếng trực tiếp từ cả nhóm.',
  nameOrigin:
    'Cái tên "Yêu Khoa Học Chọn Tự Nhiên" vừa gửi gắm tình yêu dành cho mái trường Đại học Khoa học Tự nhiên (HCMUS), vừa thể hiện thái độ tôn trọng phương pháp tư duy khoa học — quan sát, đặt nghi vấn, đối chiếu bằng chứng khách quan — thay vì chọn lối sống cảm tính hay nhắm mắt chạy theo đám đông.',
  links: {
    googleDriveFolder: '', // Dán link thư mục Google Drive chung của nhóm tại đây
    youtubeVideoUrl: '', // Dán link YouTube embed hoặc link video MP4 sản phẩm tại đây
    finalReportPdf: './assets/docs/cuon-bao-cao-cuoi-ky.pdf',
    charterPdf: './assets/docs/hop-dong-thanh-lap-nhom.pdf',
  },
  brandAssets: {
    logoLight: './assets/logo/logo-light.png',
    logoDark: './assets/logo/logo-dark.png',
    logoOriginal: './assets/logo/logo-dark.jpg',
    posterImage: './assets/poster/poster-chinh-thuc.jpg',
    badgeFrontImage: './assets/badges/the-deo-mat-truoc.png',
    badgeBackImage: './assets/badges/the-deo-mat-sau.png',
    teamHeroPhoto: './assets/gallery/anh-tap-the-chinh.jpg',
    teamIllustration: './assets/gallery/minh-hoa-doi-hinh-chibi.jpg',
    campusIllustration: './assets/gallery/hcmus-truong-khtn.jpg',
  },
};

export const teamMembers: TeamMember[] = [
  {
    id: 'ddhuy',
    order: 1,
    codeName: 'DDHuy',
    fullName: 'Đặng Đức Huy',
    studentId: '26127160',
    email: 'ddhuy2622@clc.fitus.edu.vn',
    teamRole: 'Phát triển nội dung học thuật & Lồng tiếng dẫn chuyện mở đầu',
    filmRole: 'Người Gác Trạm 1',
    scriptSegments:
      'Video dựng bằng AI + Đồ họa: Thu âm dẫn chuyện mở đầu Trạm Kiểm Soát Nhận Thức và phân tích trực tiếp Hồ sơ Học tập (Vật chứng 01, 02, 03).',
    scenesAppeared: ['Mở đầu (0:00 – 0:45)', 'Vật chứng 01', 'Vật chứng 02', 'Vật chứng 03', 'Thông điệp kết'],
    strengths: ['Tư duy hệ thống', 'Thu âm & dẫn chuyện mạch lạc', 'Phân tích lập luận', 'Xây dựng khung kịch bản'],
    responsibilities: [
      'Định hướng cấu trúc tổng thể của đề tài và mạch dẫn mở đầu Trạm Kiểm Soát Nhận Thức',
      'Trực tiếp thu âm lồng tiếng vai Người Gác Trạm 1, kết nối và phân tích 3 tình huống học đường',
      'Phối hợp hoàn thiện nội dung học thuật cho phần Hồ sơ Học tập và cuốn báo cáo',
    ],
    personalPerspective:
      'Ignorance nguy hiểm nhất không nằm ở chỗ ta chưa được học, mà nằm ở khoảnh khắc ta chọn giữ thể diện vài giây để rồi đánh đổi bằng lỗ hổng tri thức dài hạn.',
    avatarPath: './assets/members/ddhuy.jpg',
  },
  {
    id: 'nthhuy',
    order: 2,
    codeName: 'NTHHuy',
    fullName: 'Nguyễn Tân Hải Huy',
    studentId: '26127179',
    email: 'nthhuy2623@clc.fitus.edu.vn',
    teamRole: 'Nhóm trưởng · Điều phối chung, Nghiên cứu 3 tầng Ignorance & Lồng tiếng',
    isLeader: true,
    filmRole: 'Người Gác Trạm 2',
    scriptSegments:
      'Video dựng bằng AI + Motion Graphic: Thu âm lồng tiếng phân tích Hồ sơ Đời sống (Vật chứng 04, 05, 06) & giải mã 3 tầng Ignorance qua dẫn chứng Helen Keller, tàu Challenger và ngành thuốc lá.',
    scenesAppeared: ['Vật chứng 04', 'Vật chứng 05', 'Vật chứng 06', 'Giải mã 3 tầng Ignorance (Part 2)', 'Thông điệp kết'],
    strengths: ['Điều phối & quản lý tiến độ nhóm', 'Nghiên cứu học thuật', 'Thiết kế Motion Graphic', 'Tổng hợp dẫn chứng lịch sử'],
    responsibilities: [
      'Nhóm trưởng chịu trách nhiệm phân công công việc, giám sát tiến độ định kỳ và kết nối các tổ chuyên môn',
      'Hệ thống hóa cơ sở lý thuyết 3 phân loại Invincible, Vincible và Affected Ignorance cùng dẫn chứng lịch sử',
      'Phối hợp phân đoạn Motion Graphic giải mã 3 tầng nhận thức và thu âm lồng tiếng vai Người Gác Trạm 2',
    ],
    personalPerspective:
      'Khi hiểu rõ ranh giới giữa cái chưa thể biết và cái cố tình lờ đi, mỗi người sẽ tự hình thành bộ lọc phản biện vững vàng trước cám dỗ và tin giả.',
    avatarPath: './assets/members/nthhuy.jpg',
  },
  {
    id: 'goat',
    order: 3,
    codeName: 'GOAT',
    fullName: 'Nguyễn Minh Hoàng',
    studentId: '26127133',
    email: 'nmhoang2627@clc.fitus.edu.vn',
    teamRole: 'Phụ trách Website báo cáo, Khảo sát sinh viên (N = 33) & Lồng tiếng kết',
    filmRole: 'Người dẫn Vox-pop & Người Gác Trạm 3',
    scriptSegments:
      'Video dựng bằng AI + Đồ họa: Tổng hợp khảo sát thực tế (N = 33) và ý kiến sinh viên (Vox-pop), thu âm lồng tiếng giải thích nguyên nhân tâm lý – xã hội, mở quyền Tua Ngược và dẫn thông điệp kết.',
    scenesAppeared: ['Phóng sự Vox-pop (Part 2)', 'Giải mã Dunning-Kruger & Echo Chamber', 'Dẫn mở đầu Part 3', 'Thông điệp kết (8:30 – 9:00)'],
    strengths: ['Thiết kế & phát triển Website trình chiếu', 'Khảo sát & phân tích dữ liệu sinh viên', 'Thu âm truyền tải thông điệp'],
    responsibilities: [
      'Thiết kế, xây dựng và triển khai Website báo cáo đồ án trực quan tích hợp Chế độ Trình chiếu trên lớp',
      'Tổ chức khảo sát thực tế và chuyển hóa dữ liệu định lượng (N = 33) cùng ý kiến Vox-pop vào sản phẩm',
      'Thu âm lồng tiếng dẫn dắt cao trào Tua Ngược Quyết Định và đúc kết thông điệp cốt lõi cuối phim',
    ],
    personalPerspective:
      'Thuật toán mạng xã hội luôn chiều chuộng những gì ta muốn nghe; chỉ có thói quen chủ động đặt câu hỏi ngược lại mới kéo ta ra khỏi buồng vang thông tin.',
    avatarPath: './assets/members/goat.jpg',
  },
  {
    id: 'lnthuy',
    order: 4,
    codeName: 'LNTHuy',
    fullName: 'Lương Ngọc Thành Huy',
    studentId: '26127172',
    email: 'lnthuy2622@clc.fitus.edu.vn',
    teamRole: 'Lồng tiếng nhân vật trung tâm & Phát triển kịch bản tình huống',
    filmRole: 'Minh – Sinh viên A (Nhân vật trung tâm Học tập)',
    scriptSegments:
      'Video dựng bằng AI + Lồng tiếng: Thu âm lời thoại xuyên suốt 3 tình huống học tập (TH 1 ngại hỏi, TH 2 thuyết trình Q&A, TH 3 lạm dụng AI) và cảnh sửa sai ở Part 3A.',
    scenesAppeared: ['Vật chứng 01', 'Vật chứng 02', 'Vật chứng 03', 'Tua ngược Part 3A', 'Thông điệp kết'],
    strengths: ['Lồng tiếng biểu cảm tự nhiên', 'Xây dựng thoại sinh viên sát thực tế', 'Mô tả phân cảnh & prompt AI'],
    responsibilities: [
      'Trực tiếp thu âm lồng tiếng nhân vật Minh qua cả hai trạng thái: lựa chọn mù quáng và sau khi nâng cấp nhận thức',
      'Góp ý hoàn thiện lời thoại đời thường cho cụm bối cảnh giảng đường – thư viện',
      'Phối hợp mô tả chi tiết bối cảnh lớp học và thư viện để tạo hình video AI đồng bộ',
    ],
    personalPerspective:
      'Thu âm lời thoại cho nhân vật Minh giúp mình nhìn thấy chính hình ảnh quen thuộc của sinh viên tụi mình: đôi khi chỉ cần dám giơ tay hỏi ngay trên lớp là đã tháo gỡ được cả chuỗi áp lực về sau.',
    avatarPath: './assets/members/lnthuy.jpg',
  },
  {
    id: 'nndthy',
    order: 5,
    codeName: 'NNDThy',
    fullName: 'Nguyễn Ngọc Đan Thy',
    studentId: '26127450',
    email: 'nndthy2619@clc.fitus.edu.vn',
    teamRole: 'Thư ký biên bản, Quản lý hồ sơ & Lồng tiếng phản biện',
    filmRole: 'Nam – Sinh viên B (Bạn học / Người phản biện)',
    scriptSegments:
      'Video dựng bằng AI + Lồng tiếng: Thu âm vai bạn học thúc giục hỏi bài (TH1), người đặt 2 câu hỏi phân tầng kiến thức (TH2), người cảnh báo lạm dụng AI (TH3) & phân đoạn Part 3A.',
    scenesAppeared: ['Vật chứng 01', 'Vật chứng 02', 'Vật chứng 03', 'Tua ngược Part 3A', 'Thông điệp kết'],
    strengths: ['Tư duy phản biện', 'Soạn thảo biểu mẫu & biên bản', 'Quản lý tài liệu lưu trữ'],
    responsibilities: [
      'Thu âm lồng tiếng vai Nam tạo đối trọng phản biện trực tiếp trong cả 3 vật chứng học tập',
      'Tổng hợp biên bản họp nhóm định kỳ và chuẩn hóa hệ thống biểu mẫu quản trị',
      'Quản lý cây thư mục chia sẻ tài liệu trực tuyến của nhóm',
    ],
    personalPerspective:
      'Một người bạn học tốt không phải người gật đầu cho qua mọi sự đại khái, mà là người dám nhắc bạn kiểm tra lại nguồn trích dẫn trước khi nhấn nút nộp bài.',
    avatarPath: './assets/members/nndthy.jpg',
  },
  {
    id: 'pkhung',
    order: 6,
    codeName: 'PKHung',
    fullName: 'Phạm Khánh Hưng',
    studentId: '26127156',
    email: 'pkhung2632@clc.fitus.edu.vn',
    teamRole: 'Xây dựng prompt bối cảnh AI & Lồng tiếng đa tuyến nhân vật',
    filmRole: 'Giảng viên (TH1) · Sinh viên tìm khóa học (TH5) · Nạn nhân buổi tiệc (TH6)',
    scriptSegments:
      'Video dựng bằng AI + Lồng tiếng: Đảm nhận giọng lồng tiếng cho 3 tuyến nhân vật khác nhau ở TH1, TH5, TH6 và phân đoạn kiểm tra pháp lý hợp đồng ở Part 3B.',
    scenesAppeared: ['Vật chứng 01', 'Vật chứng 05', 'Vật chứng 06', 'Tua ngược Part 3B', 'Thông điệp kết'],
    strengths: ['Biến hóa đa dạng giọng lồng tiếng', 'Thiết kế prompt bối cảnh AI', 'Điều phối tiến độ phân cảnh'],
    responsibilities: [
      'Trực tiếp thu âm lồng tiếng 3 tuyến nhân vật có màu sắc tâm lý trái ngược ở cả học đường lẫn đời sống xã hội',
      'Xây dựng mô tả khung cảnh và prompt tạo hình đồng nhất cho giảng đường, quán cà phê và phòng tiệc bằng công cụ AI',
      'Phối hợp kiểm soát tiến độ dựng cảnh AI và thu âm khớp nhịp từng phân đoạn',
    ],
    personalPerspective:
      'Những chiếc bẫy hợp đồng mù mờ luôn đánh vào tâm lý nôn nóng muốn đi đường tắt; chậm lại một nhịp để đọc kỹ điều khoản chính là kỹ năng tự vệ thiết thực nhất.',
    avatarPath: './assets/members/pkhung.jpg',
  },
  {
    id: 'hpthe',
    order: 7,
    codeName: 'HPThe',
    fullName: 'Huỳnh Phương Thế',
    studentId: '26127430',
    email: 'hpthe2606@clc.fitus.edu.vn',
    teamRole: 'Thiết kế ấn phẩm truyền thông & Lồng tiếng tình huống xã hội',
    filmRole: 'Người dùng MXH chia sẻ tin giả (TH4) · Kẻ mồi chào đa cấp (TH5)',
    scriptSegments:
      'Video dựng bằng AI + Lồng tiếng: Thu âm thể hiện tâm lý hoảng hốt chia sẻ tin giả chưa kiểm chứng (TH4 & sửa sai ở Part 3B) và giọng kẻ mồi chào khóa học đa cấp (TH5).',
    scenesAppeared: ['Vật chứng 04', 'Vật chứng 05', 'Tua ngược Part 3B', 'Thông điệp kết'],
    strengths: ['Thiết kế nhận diện trực quan', 'Nắm bắt tâm lý mạng xã hội', 'Lồng tiếng đối kháng sắc nét'],
    responsibilities: [
      'Tham gia thiết kế bộ nhận diện trực quan (Logo, Poster, Biểu trưng đội hình & Thẻ đeo nhóm)',
      'Thu âm lồng tiếng thể hiện hai lát cắt điển hình của tin giả mạng xã hội và chiêu trò thao túng tâm lý FOMO',
      'Hỗ trợ căn chỉnh bố cục hình ảnh minh họa và khung hình cho báo cáo',
    ],
    personalPerspective:
      'Trên mạng xã hội, thiện chí muốn cảnh báo bạn bè nếu thiếu bước kiểm chứng nguồn tin chính thống cũng có thể vô tình tiếp tay cho tin giả lan rộng.',
    avatarPath: './assets/members/hpthe.jpg',
  },
  {
    id: 'pmhung',
    order: 8,
    codeName: 'PMHung',
    fullName: 'Phương Mạnh Hùng',
    studentId: '26127145',
    email: 'pmhung2631@clc.fitus.edu.vn',
    teamRole: 'Dựng Video AI, Xử lý Âm thanh Lồng tiếng & Hậu kỳ đồng bộ',
    filmRole: 'Người bạn tỉnh táo (TH4) · Kẻ xấu bỏ thuốc (TH6) · Nhân vật cảnh giác (Part 3B)',
    scriptSegments:
      'Video dựng bằng AI + Lồng tiếng: Thu âm vai người bạn đặt câu hỏi kiểm chứng nguồn báo chính thống (TH4), giọng phản diện cảnh báo hiểm họa (TH6) và thông điệp tự bảo vệ ở Part 3B.',
    scenesAppeared: ['Vật chứng 04', 'Vật chứng 06', 'Tua ngược Part 3B', 'Thông điệp kết'],
    strengths: ['Dựng video AI & hòa âm lồng tiếng', 'Xử lý kỹ xảo & đồng bộ phụ đề', 'Kỹ thuật sản xuất hậu kỳ'],
    responsibilities: [
      'Phối hợp dựng phân cảnh bằng công cụ AI, hòa âm khớp lời thoại thu âm của 8 thành viên và xuất bản video HD',
      'Hỗ trợ xử lý hiệu ứng âm thanh, căn chỉnh nhịp chuyển cảnh cho các phân đoạn Tua Ngược',
      'Thu âm lồng tiếng tuyến vai đối lập giữa sự tỉnh táo kiểm chứng (TH4) và tình huống cảnh giác an toàn cá nhân (TH6)',
    ],
    personalPerspective:
      'Công nghệ cho ta công cụ tìm kiếm sự thật trong tích tắc, nhưng chính ý thức cảnh giác và kỷ luật cá nhân mới quyết định sự an toàn của mỗi người.',
    avatarPath: './assets/members/pmhung.jpg',
  },
];
