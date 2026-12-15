export interface TeamMember {
  id: string;
  order: number;
  shortName: string;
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
  avatarPosition?: string; // Căn chỉnh khung ảnh ưu tiên giữ trọn khuôn mặt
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
    'Video dựng bằng công cụ AI kết hợp Đồ họa (Motion Graphic) & 8 thành viên thu âm lồng tiếng',
  filmDuration: '9 phút 28 giây',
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
    youtubeVideoUrl: 'https://drive.google.com/file/d/156sSZ-OjcgeXsS9Gi8iNms4rJyGnRPYu/view?usp=sharing',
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
    shortName: 'Đức Huy',
    fullName: 'Đặng Đức Huy',
    studentId: '26127160',
    email: 'ddhuy2622@clc.fitus.edu.vn',
    teamRole: 'Làm Poster báo cáo',
    filmRole: 'Người Gác Trạm 1 (Dẫn mở đầu & Phân tích Học tập)',
    scriptSegments:
      'Video dựng bằng AI + Đồ họa: Thu âm dẫn chuyện mở đầu Trạm Kiểm Soát Nhận Thức và phân tích trực tiếp Hồ sơ Học tập (Tình huống 1, 2, 3).',
    scenesAppeared: ['Mở đầu (0:00 – 0:45)', 'Vật chứng 01', 'Vật chứng 02', 'Vật chứng 03', 'Thông điệp kết'],
    strengths: ['Tổng hợp ý chính & số liệu nghiên cứu', 'Thiết kế bố cục Poster trực quan', 'Thu âm dẫn chuyện mạch lạc'],
    responsibilities: [
      'Phối hợp cùng Nguyễn Tân Hải Huy và Lương Ngọc Thành Huy tổng hợp ý chính, số liệu nổi bật từ bài nghiên cứu để thiết kế Poster báo cáo trực quan, màu sắc hài hòa, dễ đọc và chuẩn kích thước trình bày',
      'Trực tiếp thu âm lồng tiếng vai Người Gác Trạm 1 mở đầu Trạm Kiểm Soát Nhận Thức và phân tích 3 tình huống Hồ sơ Học tập (Vật chứng 01, 02, 03)',
      'Tham gia góp ý hoàn thiện cấu trúc truyền tải và thống nhất thông điệp đồ án cùng cả nhóm',
    ],
    personalPerspective:
      'Ignorance nguy hiểm nhất không nằm ở chỗ ta chưa được học, mà nằm ở khoảnh khắc ta chọn giữ thể diện vài giây để rồi đánh đổi bằng lỗ hổng tri thức dài hạn.',
    avatarPath: './assets/members/ddhuy.jpg',
    avatarPosition: '50% 22%',
  },
  {
    id: 'nthhuy',
    order: 2,
    shortName: 'Hải Huy',
    fullName: 'Nguyễn Tân Hải Huy',
    studentId: '26127179',
    email: 'nthhuy2623@clc.fitus.edu.vn',
    teamRole: 'Nhóm trưởng · Làm Poster báo cáo, Biên bản họp & Hoàn thiện bài báo cáo',
    isLeader: true,
    filmRole: 'Người Gác Trạm 2 (Phân tích Đời sống & 3 khái niệm Ignorance)',
    scriptSegments:
      'Video dựng bằng AI + Motion Graphic: Thu âm lồng tiếng phân tích Hồ sơ Đời sống (Tình huống 4, 5, 6) & giải mã 3 dạng Ignorance (Helen Keller, Challenger, Thuốc lá).',
    scenesAppeared: ['Vật chứng 04', 'Vật chứng 05', 'Vật chứng 06', 'Giải mã 3 tầng Ignorance (Part 2)', 'Thông điệp kết'],
    strengths: ['Điều phối tiến độ & phân công nhóm', 'Viết biên bản & rà soát báo cáo', 'Thiết kế Poster & tổng hợp số liệu'],
    responsibilities: [
      'Nhóm trưởng điều phối hoạt động chung, viết biên bản họp nhóm lần 5 tổng hợp nội dung buổi họp và phân công công việc cho các thành viên',
      'Phối hợp, hỗ trợ Nguyễn Ngọc Đan Thy rà soát, chỉnh sửa và hoàn thiện nội dung cuốn báo cáo đồ án cuối kỳ',
      'Cùng Lương Ngọc Thành Huy và Đặng Đức Huy tổng hợp ý chính, số liệu nổi bật để thiết kế Poster báo cáo; đồng thời thu âm lồng tiếng vai Người Gác Trạm 2 (TH 4, 5, 6 & 3 tầng Ignorance)',
    ],
    personalPerspective:
      'Khi hiểu rõ ranh giới giữa cái chưa thể biết và cái cố tình lờ đi, mỗi người sẽ tự hình thành bộ lọc phản biện vững vàng trước cám dỗ và tin giả.',
    avatarPath: './assets/members/nthhuy.jpg',
    avatarPosition: '48% 50%',
  },
  {
    id: 'goat',
    order: 3,
    shortName: 'Minh Hoàng',
    fullName: 'Nguyễn Minh Hoàng',
    studentId: '26127133',
    email: 'nmhoang2627@clc.fitus.edu.vn',
    teamRole: 'Làm Website báo cáo đồ án',
    filmRole: 'Phóng viên dẫn Vox-pop & Người Gác Trạm 3',
    scriptSegments:
      'Video dựng bằng AI + Đồ họa: Tổng hợp phỏng vấn nhanh (Vox-pop), phân tích nguyên nhân cá nhân/xã hội, dẫn tua ngược và thông điệp kết.',
    scenesAppeared: ['Phóng sự Vox-pop (Part 2)', 'Giải mã Dunning-Kruger & Echo Chamber', 'Dẫn mở đầu Part 3', 'Thông điệp kết (8:30 – 9:00)'],
    strengths: ['Thiết kế & xây dựng Website báo cáo', 'Trực quan hóa dữ liệu khảo sát & tương tác', 'Thu âm truyền tải thông điệp kết'],
    responsibilities: [
      'Thiết kế và xây dựng trang Web báo cáo đồ án trình bày trực quan nội dung nghiên cứu, kết quả khảo sát (N = 33) và sản phẩm của nhóm; đảm bảo giao diện gọn gàng, dễ thao tác khi thuyết trình',
      'Tích hợp đồng bộ ấn phẩm Logo, Poster, Thẻ đeo, Video AI và triển khai đường dẫn chạy online trên Vercel phục vụ báo cáo',
      'Thu âm lồng tiếng vai Phóng viên Vox-pop và Người Gác Trạm 3 phân tích nguyên nhân cá nhân/xã hội, mở quyền Tua Ngược và dẫn thông điệp kết',
    ],
    personalPerspective:
      'Thuật toán mạng xã hội luôn chiều chuộng những gì ta muốn nghe; chỉ có thói quen chủ động đặt câu hỏi ngược lại mới kéo ta ra khỏi buồng vang thông tin.',
    avatarPath: './assets/members/goat.jpg',
    avatarPosition: '55% 24%',
  },
  {
    id: 'lnthuy',
    order: 4,
    shortName: 'Thành Huy',
    fullName: 'Lương Ngọc Thành Huy',
    studentId: '26127172',
    email: 'lnthuy2622@clc.fitus.edu.vn',
    teamRole: 'Làm Poster báo cáo',
    filmRole: 'Minh – Sinh viên A (Nhân vật trung tâm Học tập)',
    scriptSegments:
      'Video dựng bằng AI + Lồng tiếng: Thu âm lời thoại xuyên suốt Hồ sơ Học tập (Tình huống 1 ngại hỏi, Tình huống 2 thuyết trình, Tình huống 3 lạm dụng AI) & cảnh tua ngược Part 3A.',
    scenesAppeared: ['Vật chứng 01', 'Vật chứng 02', 'Vật chứng 03', 'Tua ngược Part 3A', 'Thông điệp kết'],
    strengths: ['Tổng hợp ý chính & bố cục Poster', 'Lồng tiếng biểu cảm tự nhiên', 'Thể hiện lời thoại sinh viên sát thực tế'],
    responsibilities: [
      'Phối hợp cùng Nguyễn Tân Hải Huy và Đặng Đức Huy tổng hợp ý chính, số liệu nổi bật từ bài nghiên cứu; thiết kế bố cục Poster báo cáo trực quan, màu sắc hài hòa và dễ đọc',
      'Trực tiếp thu âm lồng tiếng nhân vật Minh – Sinh viên A xuyên suốt 3 tình huống học tập (TH 1, TH 2 thuyết trình, TH 3) và cảnh sửa sai ở Part 3A',
      'Phối hợp rà soát nội dung trình bày để đảm bảo sự nhất quán giữa Poster và mạch kịch bản phim',
    ],
    personalPerspective:
      'Thu âm lời thoại cho nhân vật Minh giúp mình nhìn thấy chính hình ảnh quen thuộc của sinh viên tụi mình: đôi khi chỉ cần dám giơ tay hỏi ngay trên lớp là đã tháo gỡ được cả chuỗi áp lực về sau.',
    avatarPath: './assets/members/lnthuy.jpg',
    avatarPosition: '56% 24%',
  },
  {
    id: 'nndthy',
    order: 5,
    shortName: 'Đan Thy',
    fullName: 'Nguyễn Ngọc Đan Thy',
    studentId: '26127450',
    email: 'nndthy2619@clc.fitus.edu.vn',
    teamRole: 'Làm Slide báo cáo & Rà soát hoàn thiện bài báo cáo',
    filmRole: 'Nam – Sinh viên B (Bạn học / Người phản biện)',
    scriptSegments:
      'Video dựng bằng AI + Lồng tiếng: Thu âm vai bạn học (TH 1), đặt 2 câu hỏi thuyết trình (TH 2), cảnh báo lạm dụng AI (TH 3) & cảnh tua ngược Part 3A.',
    scenesAppeared: ['Vật chứng 01', 'Vật chứng 02', 'Vật chứng 03', 'Tua ngược Part 3A', 'Thông điệp kết'],
    strengths: ['Chắt lọc nội dung & thiết kế Slide thuyết trình', 'Rà soát biên tập bài báo cáo đồ án', 'Lồng tiếng đối trọng phản biện'],
    responsibilities: [
      'Phối hợp cùng Phạm Khánh Hưng và Phương Mạnh Hùng chắt lọc nội dung trọng tâm từ đồ án, thiết kế bộ Slide thuyết trình mạch lạc, trực quan và đồng bộ phong cách',
      'Phối hợp trực tiếp cùng Nhóm trưởng Nguyễn Tân Hải Huy rà soát, chỉnh sửa và hoàn thiện nội dung bài báo cáo đồ án cuối kỳ',
      'Thu âm lồng tiếng vai Nam – Sinh viên B trong Hồ sơ Học tập (TH 1, TH 2 đặt 2 câu hỏi, TH 3 và cảnh tua ngược Part 3A)',
    ],
    personalPerspective:
      'Một người bạn học tốt không phải người gật đầu cho qua mọi sự đại khái, mà là người dám nhắc bạn kiểm tra lại nguồn trích dẫn trước khi nhấn nút nộp bài.',
    avatarPath: './assets/members/nndthy.jpg',
    avatarPosition: '55% 18%',
  },
  {
    id: 'pkhung',
    order: 6,
    shortName: 'Khánh Hưng',
    fullName: 'Phạm Khánh Hưng',
    studentId: '26127156',
    email: 'pkhung2632@clc.fitus.edu.vn',
    teamRole: 'Làm Slide báo cáo',
    filmRole: 'Giảng viên (TH1) · Người tìm khóa học (TH5) · Nạn nhân (TH6)',
    scriptSegments:
      'Video dựng bằng AI + Lồng tiếng: Đảm nhận giọng lồng tiếng cho Giảng viên (TH1), Người tìm khóa học (TH5), Nạn nhân (TH6) & cảnh tua ngược Part 3B.',
    scenesAppeared: ['Vật chứng 01', 'Vật chứng 05', 'Vật chứng 06', 'Tua ngược Part 3B', 'Thông điệp kết'],
    strengths: ['Chắt lọc nội dung & dàn trang Slide', 'Biến hóa đa dạng giọng lồng tiếng', 'Hỗ trợ chuẩn bị thuyết trình nhóm'],
    responsibilities: [
      'Phối hợp cùng Nguyễn Ngọc Đan Thy và Phương Mạnh Hùng chắt lọc nội dung trọng tâm từ đồ án, thiết kế bộ Slide thuyết trình mạch lạc, trực quan và đồng bộ phong cách',
      'Trực tiếp thu âm lồng tiếng 3 tuyến nhân vật khác nhau: Giảng viên (TH1), Người tìm khóa học tiếng Anh (TH5), Nạn nhân buổi tiệc (TH6) và cảnh kiểm tra pháp lý hợp đồng ở Part 3B',
      'Hỗ trợ rà soát tính mạch lạc giữa Slide báo cáo và mạch dẫn thuyết trình trên lớp',
    ],
    personalPerspective:
      'Những chiếc bẫy hợp đồng mù mờ luôn đánh vào tâm lý nôn nóng muốn đi đường tắt; chậm lại một nhịp để đọc kỹ điều khoản chính là kỹ năng tự vệ thiết thực nhất.',
    avatarPath: './assets/members/pkhung.jpg',
    avatarPosition: '50% 24%',
  },
  {
    id: 'hpthe',
    order: 7,
    shortName: 'Phương Thế',
    fullName: 'Huỳnh Phương Thế',
    studentId: '26127430',
    email: 'hpthe2606@clc.fitus.edu.vn',
    teamRole: 'Làm Video báo cáo đồ án (Video AI & Hậu kỳ)',
    filmRole: 'Người dùng MXH chia sẻ tin giả (TH4 & Part 3B) · Kẻ mồi chào đa cấp (TH5)',
    scriptSegments:
      'Video dựng bằng AI + Lồng tiếng: Thu âm vai Bạn A share tin giả (TH4 & Part 3B) và Kẻ mồi chào khóa học đa cấp (TH5), đồng thời trực tiếp dựng & hoàn thiện Video báo cáo.',
    scenesAppeared: ['Vật chứng 04', 'Vật chứng 05', 'Tua ngược Part 3B', 'Thông điệp kết'],
    strengths: ['Xây dựng kịch bản & dựng Video bằng AI', 'Hòa âm lồng tiếng & chỉnh sửa hậu kỳ', 'Lồng tiếng đối kháng sắc nét'],
    responsibilities: [
      'Phụ trách làm Video báo cáo đồ án: xây dựng kịch bản ngắn gọn, dựng video bằng công cụ AI và chỉnh sửa video minh họa nội dung nghiên cứu; đảm bảo âm thanh lồng tiếng, hình ảnh rõ nét và truyền tải đúng thông điệp của nhóm',
      'Tổng hợp các bản thu âm lồng tiếng của 8 thành viên và đồng bộ trọn vẹn vào bản xuất Video hoàn chỉnh',
      'Thu âm lồng tiếng hai nhân vật trọng tâm ở Hồ sơ Đời sống: Bạn A chia sẻ tin giả (TH4 & sửa sai ở Part 3B) và Kẻ mồi chào đa cấp (TH5)',
    ],
    personalPerspective:
      'Trên mạng xã hội, thiện chí muốn cảnh báo bạn bè nếu thiếu bước kiểm chứng nguồn tin chính thống cũng có thể vô tình tiếp tay cho tin giả lan rộng.',
    avatarPath: './assets/members/hpthe.jpg',
    avatarPosition: '50% 42%',
  },
  {
    id: 'pmhung',
    order: 8,
    shortName: 'Mạnh Hùng',
    fullName: 'Phương Mạnh Hùng',
    studentId: '26127145',
    email: 'pmhung2631@clc.fitus.edu.vn',
    teamRole: 'Làm Slide báo cáo',
    filmRole: 'Người bạn tỉnh táo (TH4) · Kẻ xấu bỏ thuốc (TH6) · Nạn nhân cảnh giác (Part 3B)',
    scriptSegments:
      'Video dựng bằng AI + Lồng tiếng: Thu âm vai Bạn B cảnh báo kiểm chứng (TH4), Kẻ xấu (TH6) & cảnh tua ngược giữ cảnh giác an toàn cá nhân ở Part 3B.',
    scenesAppeared: ['Vật chứng 04', 'Vật chứng 06', 'Tua ngược Part 3B', 'Thông điệp kết'],
    strengths: ['Thiết kế Slide thuyết trình trực quan', 'Chắt lọc luận điểm báo cáo', 'Lồng tiếng phân vai đối lập'],
    responsibilities: [
      'Phối hợp cùng Nguyễn Ngọc Đan Thy và Phạm Khánh Hưng chắt lọc nội dung trọng tâm từ đồ án, thiết kế bộ Slide thuyết trình mạch lạc, trực quan, đồng bộ phong cách và hỗ trợ tốt cho phần trình bày của nhóm',
      'Thu âm lồng tiếng vai Bạn B cảnh báo kiểm chứng nguồn tin (TH4), Kẻ xấu (TH6) và thông điệp cảnh giác tự bảo vệ ở Part 3B',
      'Phối hợp kiểm tra tính đồng nhất nội dung giữa Slide thuyết trình và Website báo cáo',
    ],
    personalPerspective:
      'Công nghệ cho ta công cụ tìm kiếm sự thật trong tích tắc, nhưng chính ý thức cảnh giác và kỷ luật cá nhân mới quyết định sự an toàn của mỗi người.',
    avatarPath: './assets/members/pmhung.png',
    avatarPosition: '50% 22%',
  },
];
