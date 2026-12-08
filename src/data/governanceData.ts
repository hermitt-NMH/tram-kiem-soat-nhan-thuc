export interface GalleryPhoto {
  id: string;
  category: 'team' | 'member' | 'bts';
  categoryLabel: string;
  title: string;
  dateLabel: string;
  contextNote: string;
  imagePath: string; // Đường dẫn file ảnh thật trong public/assets/gallery/
  aspectRatio: '16/10' | '4/3' | '4/5';
}

export const charterData = {
  documentTitle: 'HỢP ĐỒNG & BIÊN BẢN THÀNH LẬP NHÓM',
  effectiveDate: 'Học kỳ thực hiện đồ án Kỹ năng mềm (2026 – 2027)',
  purposeStatement:
    'Văn bản xác lập nguyên tắc phối hợp, kế hoạch giao tiếp, cơ chế thưởng – phạt và thang đánh giá chéo được thống nhất bởi 8 thành viên nhóm YÊU KHOA HỌC CHỌN TỰ NHIÊN (Khoa CNTT – Trường ĐH Khoa học Tự nhiên, ĐHQG TP.HCM) ngay từ buổi họp thành lập đầu tiên.',
  rulesMustDo: [
    'Tham gia đầy đủ, đúng giờ các buổi họp định kỳ hàng tuần, các phiên thu âm lồng tiếng và duyệt bản dựng video AI theo lịch đã chốt.',
    'Phản hồi xác nhận mọi thông báo công việc của Nhóm trưởng Nguyễn Tân Hải Huy hoặc điều phối viên trong vòng tối đa 24 giờ kể từ khi tin nhắn/email được gửi.',
    'Hoàn thành đúng hạn và đảm bảo chất lượng từng hạng mục được phân công (kịch bản, khảo sát, thu âm lồng tiếng, dựng video AI, thiết kế, website, báo cáo).',
    'Chủ động lưu trữ và cập nhật đầy đủ sản phẩm, biên bản, minh chứng đúng thư mục quy định trên kho dữ liệu trực tuyến chung của nhóm.',
  ],
  rulesMustNotDo: [
    'Không tự ý bỏ bê nhiệm vụ, biến mất không lý do hoặc báo hủy sát giờ họp/thu âm lồng tiếng gây ảnh hưởng dây chuyền tới 7 thành viên còn lại.',
    'Không sao chép đạo văn, không bịa đặt số liệu khảo sát hoặc nộp sản phẩm sơ sài chưa qua kiểm tra chéo.',
    'Không công kích cá nhân, thiếu tôn trọng ý kiến đóng góp xây dựng hoặc giữ thái độ thờ ơ khi nhóm giải quyết vấn đề phát sinh.',
    'Không tự ý xóa, di chuyển hoặc chỉnh sửa tài liệu gốc của thành viên khác trên kho lưu trữ chung khi chưa trao đổi.',
  ],
  rulesShouldDo: [
    'Chủ động đề xuất prompt tạo hình video AI, ý tưởng đồ họa và ngữ điệu lồng tiếng sáng tạo giúp nâng tầm thông điệp bộ phim.',
    'Sẵn sàng hỗ trợ chéo đồng đội ở các khâu cao điểm như khảo sát sinh viên, tinh chỉnh prompt dựng video AI, rà soát âm thanh lồng tiếng và biên tập cuốn báo cáo cuối kỳ.',
    'Chia sẻ thẳng thắn khó khăn cá nhân sớm nhất có thể để nhóm kịp thời điều chỉnh phương án nhân sự dự phòng.',
    'Giữ không khí làm việc tích cực, hài hước đúng tinh thần "Yêu Khoa Học Chọn Tự Nhiên".',
  ],
  communicationPlan: {
    weeklyFrequency:
      'Định kỳ mỗi tuần 01 buổi chính thức (tăng cường họp ngắn 15–20 phút trước các đợt thu âm lồng tiếng, chốt bản dựng video AI và báo cáo tiến độ).',
    scheduleAndVenue: 'Họp trực tiếp tại khuôn viên Trường ĐH Khoa học Tự nhiên (HCMUS) hoặc họp trực tuyến qua Google Meet tối cuối tuần.',
    primaryChannels: [
      {
        channel: 'Nhóm chat điều hành nhanh (Zalo / Messenger)',
        usage: 'Thông báo khẩn, nhắc lịch họp trước 24h, cập nhật nhanh tiến độ thu âm lồng tiếng / dựng video AI và điểm danh phản hồi.',
        sla: 'Phản hồi xác nhận trong vòng 24 giờ (tin khẩn trong đợt tổng hợp âm thanh & xuất bản video phản hồi trong 2 giờ).',
      },
      {
        channel: 'Email trường (@clc.fitus.edu.vn) & Google Calendar',
        usage: 'Gửi biên bản họp chính thức, chốt mốc deadline lớn và gửi tài liệu tổng hợp.',
        sla: 'Thành viên nhấn phản hồi xác nhận đã đọc thông báo.',
      },
      {
        channel: 'Google Meet',
        usage: 'Họp rà soát tiến độ hàng tuần, duyệt bản dựng nháp (rough cut), duyệt thiết kế và tập dượt thuyết trình.',
        sla: 'Vào phòng họp trước giờ bắt đầu 5 phút.',
      },
      {
        channel: 'Kho lưu trữ tập trung (Google Drive)',
        usage: 'Lưu trữ toàn bộ biểu mẫu, kịch bản V5, dữ liệu khảo sát (N = 33), file thu âm lồng tiếng, phân cảnh video AI, file thiết kế, mã nguồn web và minh chứng.',
        sla: 'Cập nhật file ngay sau khi hoàn tất đầu việc trong tuần.',
      },
    ],
    escalationRule:
      'Thông báo họp được gửi tối thiểu trước 24 giờ. Nếu thành viên không phản hồi xác nhận trong vòng 24 giờ kể từ lúc gửi thông báo, Nhóm trưởng hoặc Thư ký sẽ thực hiện gọi điện thoại trực tiếp để xác minh và ghi nhận vào biên bản theo dõi tuần.',
  },
  rewardsAndPenalties: {
    rewards: [
      'Hoàn thành xuất sắc, vượt tiến độ các đầu việc trọng tâm: được ghi nhận cộng điểm đóng góp ưu tiên trong bảng đánh giá chéo cuối kỳ.',
      'Đóng góp ý tưởng đột phá (như cấu trúc 6 vật chứng & cơ chế Tua Ngược của Kịch bản V5) hoặc hỗ trợ đồng đội tháo gỡ khó khăn kỹ thuật: được tuyên dương trong biên bản họp và ghi nhận minh chứng nổi bật.',
      'Tham gia chuyên cần 100% các buổi họp, phiên thu âm lồng tiếng và kiểm duyệt sản phẩm: được đảm bảo mức điểm thái độ tối đa khi bình xét nội bộ.',
    ],
    penalties: [
      'Đi trễ quá 10 phút không có lý do chính đáng hoặc không báo trước: ghi nhận nhắc nhở vào biên bản họp và phụ trách công tác hậu cần/tổng hợp cho buổi tiếp theo.',
      'Nộp công việc trễ hạn làm chậm dây chuyền chung hoặc làm qua loa không đạt yêu cầu: buộc chỉnh sửa lại trong 24 giờ và trừ 1–2 điểm đánh giá tuần tương ứng.',
      'Không thực hiện nhiệm vụ được giao, né tránh giao tiếp nhiều lần dù đã gọi điện nhắc nhở: lập biên bản xác nhận tập thể, hạ khung điểm đánh giá cuối kỳ xuống mức 1–5 (hoặc 0 nếu bỏ nhóm hoàn toàn) trình giảng viên.',
    ],
  },
  peerEvaluationRubric: [
    {
      scoreBand: '10 điểm',
      criteria: 'Hoàn thành tốt mọi việc được giao, đúng hạn, chất lượng cao; chủ động, tích cực và nhiệt tình hỗ trợ thành viên khác.',
    },
    {
      scoreBand: '8 – 9 điểm',
      criteria: 'Làm tốt công việc được giao, đảm bảo đúng thời hạn và đạt chất lượng yêu cầu của nhóm.',
    },
    {
      scoreBand: '6 – 7 điểm',
      criteria: 'Hoàn thành công việc ở mức chấp nhận được nhưng còn trễ hạn nhẹ hoặc vi phạm một số điều lệ nhỏ của nhóm.',
    },
    {
      scoreBand: '1 – 5 điểm',
      criteria: 'Chưa hoàn thành trọn vẹn công việc được giao, thiếu chủ động và ít hợp tác trong quá trình làm đồ án.',
    },
    {
      scoreBand: '0 điểm',
      criteria: 'Không tham gia hoạt động nhóm hoặc bị khai trừ theo biên bản thống nhất của tập thể.',
    },
  ],
};

export const driveFolderStructure = [
  {
    folder: '01_QuanTri_BienBan',
    description: 'Hợp đồng thành lập nhóm (BM1), Biên bản họp tuần (BM2), Bảng kế hoạch (BM3), Báo cáo tiến độ & Minh chứng (BM4).',
    access: 'Toàn bộ 8 thành viên xem; Nhóm trưởng (Nguyễn Tân Hải Huy) & Thư ký (Nguyễn Ngọc Đan Thy) quản trị chuẩn hóa.',
  },
  {
    folder: '02_NghienCuu_KhaoSat_VoxPop',
    description: 'Tài liệu lý thuyết 3 tầng Ignorance, kết quả khảo sát thực tế N = 33 sinh viên (8 câu hỏi), báo cáo phân tích và ghi chú Vox-pop.',
    access: 'Toàn bộ thành viên truy cập & đóng góp dữ liệu.',
  },
  {
    folder: '03_KichBan_PhanCanh',
    description: 'Các phiên bản phát triển kịch bản từ V1 đến bản chốt Kịch bản V5, bảng phân vai lồng tiếng 8 thành viên và bộ prompt phân cảnh AI.',
    access: 'Toàn bộ thành viên xem; Tổ kịch bản cập nhật phiên bản.',
  },
  {
    folder: '04_DungVideoAI_ThuAmLongTieng',
    description: 'Tài nguyên phân cảnh video dựng bằng công cụ AI cho 6 tình huống & Vox-pop, bản thu âm lồng tiếng gốc của 8 thành viên, đồ họa chuyển động (Motion Graphic) và bản xuất Video HD.',
    access: 'Huỳnh Phương Thế phụ trách dựng & chỉnh sửa video; cả nhóm đóng góp file thu âm & xem duyệt.',
  },
  {
    folder: '05_NhanDien_Logo_Poster_Slide',
    description: 'File thiết kế gốc và bản xuất chất lượng cao của Logo nhóm, Poster đồ án, bộ Slide thuyết trình và Thẻ đeo thành viên.',
    access: 'Tổ Poster (Nguyễn Tân Hải Huy, Lương Ngọc Thành Huy, Đặng Đức Huy) & Tổ Slide (Nguyễn Ngọc Đan Thy, Phạm Khánh Hưng, Phương Mạnh Hùng) cập nhật.',
  },
  {
    folder: '06_Website_CuonBaoCaoCuoiKy',
    description: 'Mã nguồn Website báo cáo đồ án (triển khai trên Vercel), bộ ảnh nhóm/thành viên và bản thảo Cuốn báo cáo tổng kết cuối kỳ.',
    access: 'Nguyễn Minh Hoàng phụ trách Website; Nguyễn Tân Hải Huy & Nguyễn Ngọc Đan Thy rà soát hoàn thiện báo cáo.',
  },
];

export const projectRoadmap = [
  {
    phase: 'Giai đoạn 01',
    title: 'Thành lập nhóm & Chốt đề tài nghiên cứu',
    owner: 'Cả nhóm (Nhóm trưởng Nguyễn Tân Hải Huy điều phối, Nguyễn Ngọc Đan Thy thư ký)',
    deliverables: 'Ký Hợp đồng thành lập nhóm (Biểu mẫu 1), chọn Đề tài số 3 về Ignorance, thống nhất kế hoạch giao tiếp & kho Drive.',
    verification: 'Biên bản họp tuần 1 & danh sách 8 thành viên chuẩn MSSV.',
    status: 'Đã hoàn thành',
  },
  {
    phase: 'Giai đoạn 02',
    title: 'Nghiên cứu học thuật, Khảo sát thực tế (N = 33) & Chốt Kịch bản V5',
    owner: 'Nguyễn Tân Hải Huy, Đặng Đức Huy, Nguyễn Minh Hoàng, Lương Ngọc Thành Huy, Nguyễn Ngọc Đan Thy',
    deliverables: 'Hoàn tất khảo sát 33 sinh viên (8 câu hỏi, 100% phiếu hợp lệ), phân tích 5 phát hiện cốt lõi và chuyển hóa trực tiếp vào Kịch bản V5 "Trạm Kiểm Soát Nhận Thức".',
    verification: 'Báo cáo tổng kết khảo sát (N = 33), sơ đồ tư duy & văn bản Kịch bản V5 hoàn chỉnh.',
    status: 'Đã hoàn thành',
  },
  {
    phase: 'Giai đoạn 03',
    title: 'Thiết kế Poster, Slide báo cáo & Xây dựng Website trình chiếu',
    owner: 'Nguyễn Minh Hoàng (Web) · Nguyễn Tân Hải Huy, Lương Ngọc Thành Huy, Đặng Đức Huy (Poster) · Nguyễn Ngọc Đan Thy, Phạm Khánh Hưng, Phương Mạnh Hùng (Slide)',
    deliverables: 'Hoàn thiện bộ Logo chính thức, Poster "IGNORANCE — CAN I OVERCOME IT?", bộ Slide thuyết trình đồng bộ và triển khai Website báo cáo online trên Vercel.',
    verification: 'Link Website Vercel hoạt động trực tuyến, ấn phẩm Poster & bộ Slide thuyết trình.',
    status: 'Đã hoàn thành',
  },
  {
    phase: 'Giai đoạn 04',
    title: 'Chốt thu âm lồng tiếng 8 thành viên, Dựng Video AI & Bổ sung ảnh nhóm',
    owner: 'Huỳnh Phương Thế (Phụ trách Video AI & hậu kỳ) cùng toàn bộ 8 thành viên thu âm lồng tiếng',
    deliverables: 'Chốt lịch thu âm lồng tiếng đồng bộ cho 6 vật chứng + Vox-pop + kết thúc, dựng & xuất bản Video AI 8–9 phút rõ nét và bổ sung bộ ảnh tập thể, chân dung, hậu trường.',
    verification: 'Video AI 8–9 phút hoàn chỉnh & thư viện ảnh chụp thật của nhóm.',
    status: 'Đang hoàn thiện trọng tâm',
  },
  {
    phase: 'Giai đoạn 05',
    title: 'Biên bản họp, Hoàn thiện Cuốn báo cáo cuối kỳ & Thuyết trình tổng kết',
    owner: 'Nguyễn Tân Hải Huy (Nhóm trưởng – Biên bản & phối hợp rà soát) · Nguyễn Ngọc Đan Thy (Rà soát & hoàn thiện báo cáo) cùng cả nhóm',
    deliverables: 'Hoàn tất biên bản họp lần 5 & phân công công việc, rà soát chỉnh sửa cuốn báo cáo cuối kỳ đầy đủ 4 biểu mẫu, đồng nhất số liệu N = 33 và báo cáo trên lớp.',
    verification: 'Cuốn báo cáo hoàn chỉnh, Slide & Website trình chiếu cùng bảng điểm đánh giá chéo.',
    status: 'Chuẩn bị tổng duyệt',
  },
];

export const brandIdentitySpecs = {
  logoConcept: {
    statusNote: 'Logo chính thức của nhóm đã được tích hợp nguyên bản (bản gốc nền tối kèm bản thích ứng màu cho nền sáng, giữ nguyên 100% đường nét thiết kế).',
    symbolism: [
      {
        element: 'Số 8 cách điệu dạng dải vô cực (Infinity Loop)',
        meaning:
          'Tượng trưng cho sự gắn kết bền chặt của đúng 8 thành viên nhóm Yêu Khoa Học Chọn Tự Nhiên cùng vòng lặp học hỏi – phản biện – nâng cấp nhận thức không ngừng nghỉ.',
      },
      {
        element: 'Thẻ mã nguồn </>, Laptop & Đường mạch vi xử lý',
        meaning:
          'Khắc họa bản sắc sinh viên Khoa Công nghệ Thông tin — Trường ĐH Khoa học Tự nhiên (HCMUS), kết hợp tư duy logic lập trình và công cụ AI minh bạch vào nghiên cứu thực tiễn.',
      },
      {
        element: 'Hai phiên bản màu thích ứng bối cảnh sáng – tối',
        meaning:
          'Giữ trọn 100% hình khối và kiểu chữ gốc của Logo; bản nền tối dùng sắc xanh điện tử phát sáng đặc trưng của nhóm, bản nền sáng chuyển sắc xanh hải quân – coban đậm giúp sắc nét tuyệt đối trên giấy báo cáo và máy chiếu giảng đường.',
      },
    ],
  },
  badgeSpec: {
    dimensions: 'Thẻ dọc sự kiện / sản xuất dự án 54 × 86 mm (hoặc 70 × 100 mm kèm dây đeo)',
    frontElements: [
      'Logo chính thức & Tên nhóm YÊU KHOA HỌC CHỌN TỰ NHIÊN',
      'Định danh dự án: TRẠM KIỂM SOÁT NHẬN THỨC — CREW PASS',
      'Ảnh chân dung thành viên, Họ và tên đầy đủ, MSSV chuẩn HCMUS',
      'Vai trò kép: Chức danh quản trị nhóm & Vai lồng tiếng / Dựng video AI',
      'Mã QR dẫn trực tiếp tới trang hồ sơ cá nhân của thành viên trên Website',
    ],
    backElements: [
      'Thông điệp cốt lõi của dự án & Slogan nhóm',
      '3 Quy tắc vàng khi họp nhóm, thu âm lồng tiếng & dựng video AI',
      'Định danh đơn vị: Khoa CNTT — Trường ĐH Khoa học Tự nhiên (ĐHQG TP.HCM)',
    ],
  },
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'gal-team-chibi',
    category: 'team',
    categoryLabel: 'Biểu trưng đội hình',
    title: 'Biểu trưng minh họa 8 thành viên & Trợ lý AI — Yêu Khoa Học Chọn Tự Nhiên',
    dateLabel: 'Ấn phẩm minh họa chính thức của nhóm',
    contextNote: 'Hình minh họa chibi đầy đủ 8 thành viên (7 nam, 1 nữ) cùng robot trợ lý AI và thông điệp Prompt Engineering.',
    imagePath: './assets/gallery/minh-hoa-doi-hinh-chibi.jpg',
    aspectRatio: '16/10',
  },
  {
    id: 'gal-team-hcmus',
    category: 'team',
    categoryLabel: 'Dấu ấn HCMUS',
    title: 'Trường Đại học Khoa học Tự nhiên — ĐHQG TP.HCM (HCMUS)',
    dateLabel: 'Nguồn cảm hứng đặt tên nhóm Yêu Khoa Học Chọn Tự Nhiên',
    contextNote: 'Hình minh họa mái trường Đại học Khoa học Tự nhiên — nơi 8 thành viên cùng học tập và thực hiện đồ án.',
    imagePath: './assets/gallery/hcmus-truong-khtn.jpg',
    aspectRatio: '16/10',
  },
  {
    id: 'gal-team-01',
    category: 'team',
    categoryLabel: 'Ảnh tập thể',
    title: 'Ảnh chụp tập thể 8 thành viên nhóm Yêu Khoa Học Chọn Tự Nhiên',
    dateLabel: 'Đang chờ bổ sung ảnh chụp thực tế của nhóm',
    contextNote: 'Đặt file ảnh tại public/assets/gallery/anh-tap-the-chinh.jpg để hiển thị tự động.',
    imagePath: './assets/gallery/anh-tap-the-chinh.jpg',
    aspectRatio: '16/10',
  },
  {
    id: 'gal-bts-01',
    category: 'bts',
    categoryLabel: 'Họp nhóm & Kịch bản',
    title: 'Buổi họp thảo luận đề tài số 3 & chốt Kịch bản V5',
    dateLabel: 'Chờ bổ sung ảnh hậu trường họp nhóm',
    contextNote: 'Đặt file ảnh tại public/assets/gallery/bts-hop-kich-ban.jpg.',
    imagePath: './assets/gallery/bts-hop-kich-ban.jpg',
    aspectRatio: '4/3',
  },
  {
    id: 'gal-bts-02',
    category: 'bts',
    categoryLabel: 'Hậu trường thu âm',
    title: 'Thu âm lồng tiếng & dựng phân cảnh AI cụm Hồ sơ Học tập (VC-01, 02, 03)',
    dateLabel: 'Chờ bổ sung ảnh hậu trường thu âm',
    contextNote: 'Đặt file ảnh tại public/assets/gallery/bts-thu-am-hoc-tap.jpg.',
    imagePath: './assets/gallery/bts-thu-am-hoc-tap.jpg',
    aspectRatio: '4/3',
  },
  {
    id: 'gal-bts-03',
    category: 'bts',
    categoryLabel: 'Khảo sát N = 33',
    title: 'Tổng hợp khảo sát thực tế 33 sinh viên & ý kiến nhanh (Vox-pop)',
    dateLabel: 'Chờ bổ sung ảnh hậu trường khảo sát',
    contextNote: 'Đặt file ảnh tại public/assets/gallery/bts-vox-pop.jpg.',
    imagePath: './assets/gallery/bts-vox-pop.jpg',
    aspectRatio: '4/3',
  },
  {
    id: 'gal-bts-04',
    category: 'bts',
    categoryLabel: 'Hậu trường dựng AI',
    title: 'Thu âm lồng tiếng cụm Hồ sơ Đời sống & dựng phân cảnh AI Tua Ngược',
    dateLabel: 'Chờ bổ sung ảnh hậu trường dựng AI',
    contextNote: 'Đặt file ảnh tại public/assets/gallery/bts-dung-video-ai.jpg.',
    imagePath: './assets/gallery/bts-dung-video-ai.jpg',
    aspectRatio: '4/3',
  },
];
