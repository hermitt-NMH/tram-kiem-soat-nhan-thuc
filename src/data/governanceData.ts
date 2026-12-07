export interface GalleryPhoto {
  id: string;
  category: 'team' | 'member' | 'bts';
  categoryLabel: string;
  title: string;
  dateLabel: string;
  contextNote: string;
  imagePath: string; // Đường dẫn file ảnh thật khi nhóm bổ sung vào public/assets/gallery/
  aspectRatio: '16/10' | '4/3' | '4/5';
}

export const charterData = {
  documentTitle: 'HỢP ĐỒNG & BIÊN BẢN THÀNH LẬP NHÓM',
  effectiveDate: 'Học kỳ thực hiện đồ án Kỹ năng mềm (2026 – 2027)',
  purposeStatement:
    'Văn bản xác lập nguyên tắc phối hợp, kế hoạch giao tiếp, cơ chế thưởng – phạt và thang đánh giá chéo được thống nhất bởi 8 thành viên nhóm YÊU KHOA HỌC CHỌN TỰ NHIÊN ngay từ buổi họp thành lập đầu tiên.',
  rulesMustDo: [
    'Tham gia đầy đủ, đúng giờ các buổi họp định kỳ hàng tuần, các phiên thu âm lồng tiếng và duyệt bản dựng video AI theo lịch đã chốt.',
    'Phản hồi xác nhận mọi thông báo công việc của Nhóm trưởng hoặc điều phối viên trong vòng tối đa 24 giờ kể từ khi tin nhắn/email được gửi.',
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
    scheduleAndVenue: 'Họp trực tiếp tại khu tự học khuôn viên trường hoặc họp trực tuyến qua Google Meet tối cuối tuần.',
    primaryChannels: [
      {
        channel: 'Nhóm chat điều hành nhanh (Zalo / Messenger)',
        usage: 'Thông báo khẩn, nhắc lịch họp trước 24h, cập nhật nhanh tiến độ thu âm lồng tiếng / dựng video AI và điểm danh phản hồi.',
        sla: 'Phản hồi xác nhận trong vòng 24 giờ (tin khẩn trong đợt tổng hợp âm thanh & xuất bản video phản hồi trong 2 giờ).',
      },
      {
        channel: 'Email trường & Lịch nhóm (Google Calendar)',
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
        usage: 'Lưu trữ toàn bộ biểu mẫu, kịch bản V5, dữ liệu khảo sát, file thu âm lồng tiếng, phân cảnh video AI, file thiết kế, mã nguồn web và minh chứng.',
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
    access: 'Toàn bộ 8 thành viên xem; Nhóm trưởng & Thư ký quản trị chuẩn hóa.',
  },
  {
    folder: '02_NghienCuu_KhaoSat_VoxPop',
    description: 'Tài liệu lý thuyết 3 tầng Ignorance, biểu mẫu câu hỏi Google Forms, bảng số liệu thống kê và ghi chú khảo sát ý kiến sinh viên.',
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
    access: 'Tổ dựng video AI, thu âm & đồ họa chỉnh sửa; cả nhóm xem duyệt bản nháp.',
  },
  {
    folder: '05_NhanDien_Logo_Poster_TheDeo',
    description: 'File thiết kế gốc (AI/PSD/Canva) và bản xuất chất lượng cao của Logo nhóm, Poster đồ án và Thẻ đeo thành viên.',
    access: 'Tổ thiết kế cập nhật; Tổ Website & Báo cáo lấy file xuất chuẩn.',
  },
  {
    folder: '06_Website_CuonBaoCaoCuoiKy',
    description: 'Mã nguồn Website báo cáo đồ án, bộ ảnh nhóm/thành viên đã chọn lọc và bản thảo Cuốn báo cáo tổng kết cuối kỳ.',
    access: 'Phụ trách Website & Ban biên tập báo cáo tổng hợp.',
  },
];

export const projectRoadmap = [
  {
    phase: 'Giai đoạn 01',
    title: 'Thành lập nhóm & Chốt đề tài nghiên cứu',
    owner: 'Cả nhóm (DDHuy điều phối, NNDThy thư ký)',
    deliverables: 'Ký Hợp đồng thành lập nhóm (Biểu mẫu 1), chọn Đề tài số 3 về Ignorance, thống nhất kế hoạch giao tiếp & kho Drive.',
    verification: 'Biên bản họp tuần 1 & link thư mục lưu trữ chung.',
    status: 'Đã hoàn thành',
  },
  {
    phase: 'Giai đoạn 02',
    title: 'Nghiên cứu học thuật & Phát triển Kịch bản V5',
    owner: 'DDHuy, NTHHuy, GOAT, LNTHuy, NNDThy',
    deliverables: 'Hệ thống hóa 3 tầng Ignorance, xây dựng 6 vật chứng thực tiễn và hoàn thiện Kịch bản V5 "Bảo Tàng Của Những Lựa Chọn Mù Quáng".',
    verification: 'Báo cáo ý tưởng, sơ đồ tư duy & văn bản Kịch bản V5 hoàn chỉnh.',
    status: 'Đã hoàn thành',
  },
  {
    phase: 'Giai đoạn 03',
    title: 'Khảo sát sinh viên, Thu âm lồng tiếng & Dựng 6 tình huống bằng Video AI',
    owner: 'PKHung, HPThe, PMHung, GOAT cùng toàn bộ 8 thành viên lồng tiếng',
    deliverables: 'Tổ chức khảo sát sinh viên, thu thập ý kiến Vox-pop, thu âm đầy đủ lời thoại nhân vật và tạo dựng các phân cảnh học tập – đời sống – tua ngược bằng công cụ AI.',
    verification: 'File thu âm lồng tiếng, bộ phân cảnh video AI, ảnh hậu trường thu âm & dữ liệu khảo sát.',
    status: 'Đang triển khai trọng tâm',
  },
  {
    phase: 'Giai đoạn 04',
    title: 'Hòa âm lồng tiếng, Đồ họa Motion Graphic, Thiết kế Ấn phẩm & Dựng Website',
    owner: 'PMHung (Web/Dựng AI & Âm thanh), NTHHuy (Đồ họa), HPThe & Tổ thiết kế (Logo, Poster, Thẻ đeo)',
    deliverables: 'Hoàn thiện Video AI 8–9 phút khớp lời thoại 8 thành viên, bộ Logo + Thẻ đeo + Poster chính thức và Website tích hợp Chế độ Trình chiếu.',
    verification: 'Link Website hoạt động trực tuyến, bản xuất Video & ấn phẩm đồ họa.',
    status: 'Đang hoàn thiện đồng bộ',
  },
  {
    phase: 'Giai đoạn 05',
    title: 'Hoàn chỉnh Cuốn báo cáo cuối kỳ & Thuyết trình tổng kết',
    owner: 'Toàn bộ 8 thành viên',
    deliverables: 'Đóng quyển Cuốn báo cáo cuối kỳ đầy đủ phụ lục 4 biểu mẫu, đánh giá chéo thành viên và báo cáo trực tiếp trên lớp.',
    verification: 'Cuốn báo cáo hoàn chỉnh, Slide/Website trình chiếu & bảng điểm đánh giá chéo.',
    status: 'Chuẩn bị tổng duyệt',
  },
];

export const brandIdentitySpecs = {
  logoConcept: {
    statusNote: 'Khung trưng bày đã sẵn sàng — tự động hiển thị file thiết kế chính thức ngay khi tổ thiết kế bổ sung vào public/assets/logo/.',
    symbolism: [
      {
        element: 'Biểu tượng cốt lõi (Ống kính kiểm chứng & Ngọn hải đăng tri thức)',
        meaning:
          'Kết hợp hình ảnh thấu kính quan sát khoa học với vạch quét của Trạm Kiểm Soát Nhận Thức — đại diện cho việc nhìn xuyên qua lớp sương mù của cảm tính để chạm tới bản chất sự thật.',
      },
      {
        element: 'Tinh thần tên nhóm "Yêu Khoa Học Chọn Tự Nhiên"',
        meaning:
          'Đề cao phương pháp tư duy thực chứng tự nhiên: nghi vấn lành mạnh, đối chiếu nguồn gốc và tôn trọng quy luật khách quan trong cả học tập lẫn đời sống.',
      },
      {
        element: 'Bảng màu nhận diện',
        meaning:
          'Xanh Hải Quân Khoa Học (#124E5B) biểu trưng cho lý trí và sự chuẩn xác; Đỏ Niêm Phong (#B83324) cảnh báo những lựa chọn mù quáng; Xanh Lục Kiểm Chứng (#16694A) đại diện cho quyết định đúng đắn sau khi nâng cấp nhận thức.',
      },
    ],
  },
  badgeSpec: {
    dimensions: 'Chuẩn thẻ dọc sự kiện / sản xuất dự án 54 × 86 mm (hoặc 70 × 100 mm kèm dây đeo)',
    frontElements: [
      'Logo & Tên nhóm YÊU KHOA HỌC CHỌN TỰ NHIÊN',
      'Định danh dự án: TRẠM KIỂM SOÁT NHẬN THỨC — CREW PASS',
      'Ảnh chân dung thành viên, Họ và tên, MSSV',
      'Vai trò kép: Chức danh quản trị nhóm & Vai lồng tiếng / Dựng video AI',
      'Mã QR dẫn trực tiếp tới trang hồ sơ cá nhân của thành viên trên Website',
    ],
    backElements: [
      'Thông điệp cốt lõi của dự án & Slogan nhóm',
      '3 Quy tắc vàng khi họp nhóm, thu âm lồng tiếng & dựng video AI',
      'Thông tin liên hệ điều phối của nhóm khi thực hiện khảo sát ý kiến sinh viên (Vox-pop) tại trường',
    ],
  },
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: 'gal-team-01',
    category: 'team',
    categoryLabel: 'Ảnh tập thể',
    title: 'Đội hình 8 thành viên nhóm Yêu Khoa Học Chọn Tự Nhiên',
    dateLabel: 'Cập nhật ảnh chụp tập thể chính thức',
    contextNote: 'Đặt file ảnh tại public/assets/gallery/anh-tap-the-chinh.jpg để hiển thị tự động.',
    imagePath: './assets/gallery/anh-tap-the-chinh.jpg',
    aspectRatio: '16/10',
  },
  {
    id: 'gal-bts-01',
    category: 'bts',
    categoryLabel: 'Họp nhóm & Kịch bản',
    title: 'Buổi họp thảo luận đề tài số 3 & chốt Kịch bản V5',
    dateLabel: 'Minh chứng hoạt động nhóm',
    contextNote: 'Đặt file ảnh tại public/assets/gallery/bts-hop-kich-ban.jpg.',
    imagePath: './assets/gallery/bts-hop-kich-ban.jpg',
    aspectRatio: '4/3',
  },
  {
    id: 'gal-bts-02',
    category: 'bts',
    categoryLabel: 'Hậu trường thu âm',
    title: 'Thu âm lồng tiếng & dựng phân cảnh AI cụm Hồ sơ Học tập (VC-01, 02, 03)',
    dateLabel: 'Minh chứng thu âm & dựng video AI',
    contextNote: 'Đặt file ảnh tại public/assets/gallery/bts-thu-am-hoc-tap.jpg.',
    imagePath: './assets/gallery/bts-thu-am-hoc-tap.jpg',
    aspectRatio: '4/3',
  },
  {
    id: 'gal-bts-03',
    category: 'bts',
    categoryLabel: 'Khảo sát & Vox-pop',
    title: 'Thu thập khảo sát & ý kiến nhanh (Vox-pop) sinh viên tại khuôn viên trường (Part 2)',
    dateLabel: 'Minh chứng khảo sát thực tế',
    contextNote: 'Đặt file ảnh tại public/assets/gallery/bts-vox-pop.jpg.',
    imagePath: './assets/gallery/bts-vox-pop.jpg',
    aspectRatio: '4/3',
  },
  {
    id: 'gal-bts-04',
    category: 'bts',
    categoryLabel: 'Hậu trường dựng AI',
    title: 'Thu âm lồng tiếng cụm Hồ sơ Đời sống & dựng phân cảnh AI Tua Ngược Quyết Định',
    dateLabel: 'Minh chứng thu âm & dựng video AI',
    contextNote: 'Đặt file ảnh tại public/assets/gallery/bts-dung-video-ai.jpg.',
    imagePath: './assets/gallery/bts-dung-video-ai.jpg',
    aspectRatio: '4/3',
  },
  {
    id: 'gal-bts-05',
    category: 'bts',
    categoryLabel: 'Hậu kỳ & Đồ họa',
    title: 'Ghép video AI, đồng bộ lời thoại lồng tiếng, Motion Graphic 3 tầng Ignorance & hoàn thiện Website',
    dateLabel: 'Minh chứng hậu kỳ & kỹ thuật',
    contextNote: 'Đặt file ảnh tại public/assets/gallery/bts-hau-ky.jpg.',
    imagePath: './assets/gallery/bts-hau-ky.jpg',
    aspectRatio: '4/3',
  },
];
