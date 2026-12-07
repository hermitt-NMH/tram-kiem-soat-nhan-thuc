export interface IgnoranceLayer {
  id: string;
  tierLabel: string;
  englishTerm: string;
  vietnameseTerm: string;
  tone: 'invincible' | 'vincible' | 'affected';
  definition: string;
  attitudeCore: string;
  historicalCase: {
    title: string;
    period: string;
    story: string;
    takeaway: string;
  };
  linkedEvidenceCodes: string[];
  canBeChangedHow: string;
}

export interface RootCauseItem {
  id: string;
  group: 'internal' | 'external';
  name: string;
  mechanism: string;
  realExampleInStudentLife: string;
}

export interface SurveyIndicator {
  id: string;
  questionTopic: string;
  relatedEvidence: string;
  percentage: number;
  unitLabel: string;
  note: string;
}

export interface VoxPopQuote {
  id: string;
  context: string;
  question: string;
  studentResponse: string;
  observation: string;
}

export const ignoranceLayers: IgnoranceLayer[] = [
  {
    id: 'invincible',
    tierLabel: 'Tầng nhận thức 01',
    englishTerm: 'Invincible Ignorance',
    vietnameseTerm: 'Sự thiếu hiểu biết khách quan',
    tone: 'invincible',
    definition:
      'Trạng thái chưa biết do chưa từng có cơ hội, điều kiện thực tế hoặc phương pháp phù hợp để tiếp cận nguồn tri thức đó tại thời điểm hiện tại.',
    attitudeCore: 'Giới hạn xuất phát điểm khách quan — không phải lỗi của sự lười biếng.',
    historicalCase: {
      title: 'Nhà văn Helen Keller & Cô giáo Anne Sullivan',
      period: 'Cuối thế kỷ 19',
      story:
        'Mất cả thị giác lẫn thính giác khi mới 19 tháng tuổi, Helen Keller hoàn toàn không thể chạm tới ngôn ngữ theo cách thông thường — cho đến khi cô giáo Anne Sullivan kiên trì dùng phương pháp đánh vần từng chữ cái vào lòng bàn tay, mở ra cánh cửa tri thức thế giới cho bà.',
      takeaway:
        'Invincible Ignorance được hóa giải bằng sự cầu thị, phương pháp giáo dục đúng đắn và cơ hội tiếp cận tri thức mới.',
    },
    linkedEvidenceCodes: ['VC-02'],
    canBeChangedHow:
      'Thẳng thắn thừa nhận ranh giới kiến thức hiện tại, chủ động tìm người hướng dẫn và mở rộng lộ trình học tập từng bước.',
  },
  {
    id: 'vincible',
    tierLabel: 'Tầng nhận thức 02',
    englishTerm: 'Vincible Ignorance',
    vietnameseTerm: 'Sự thiếu hiểu biết có thể vượt qua',
    tone: 'vincible',
    definition:
      'Trạng thái hoàn toàn có đủ công cụ, thời gian và nguồn lực để tìm hiểu, kiểm chứng sự thật ngay trước mắt nhưng lại bỏ qua vì ngại hỏi, chủ quan hoặc lười đối chiếu.',
    attitudeCore: 'Có thể biết rõ sự thật nhưng không chủ động kiểm chứng.',
    historicalCase: {
      title: 'Thảm họa tàu con thoi Challenger',
      period: 'Năm 1986',
      story:
        'Trước giờ phóng, các kỹ sư đã đưa ra cảnh báo kỹ thuật về nguy cơ hỏng vòng đệm cao su O-ring trong điều kiện thời tiết giá lạnh. Tuy nhiên, cấp quản lý đã phớt lờ, không điều tra kiểm chứng thấu đáo để kịp lịch phóng, dẫn tới bi kịch lịch sử chỉ sau 73 giây cất cánh.',
      takeaway:
        'Khi phương tiện kiểm chứng nằm trong tầm tay mà bị bỏ qua vì áp lực tiến độ hay tâm lý chủ quan, cái giá phải trả luôn vượt xa dự tính.',
    },
    linkedEvidenceCodes: ['VC-01', 'VC-04', 'VC-05', 'VC-06'],
    canBeChangedHow:
      'Thiết lập phản xạ dừng lại 30 giây trước mỗi quyết định: đặt câu hỏi ngay khi chưa hiểu, kiểm tra nguồn chính thống, đọc kỹ pháp lý hợp đồng và giữ kỷ luật an toàn cá nhân.',
  },
  {
    id: 'affected',
    tierLabel: 'Tầng nhận thức 03',
    englishTerm: 'Affected Ignorance',
    vietnameseTerm: 'Sự thiếu hiểu biết có chủ đích',
    tone: 'affected',
    definition:
      'Trạng thái đã lờ mờ biết hoặc biết rất rõ nguy cơ sai lệch, nhưng cố tình nhắm mắt làm ngơ, né tránh kiểm tra vì sợ mất mặt, ngại vất vả hoặc vì bảo vệ lợi ích trước mắt.',
    attitudeCore: 'Biết có thể sai nhưng cố tình chọn không biết để né trách nhiệm.',
    historicalCase: {
      title: 'Chiến dịch che giấu của ngành công nghiệp thuốc lá',
      period: 'Thế kỷ 20',
      story:
        'Các tài liệu nội bộ cho thấy những tập đoàn thuốc lá đã sớm nắm được bằng chứng khoa học về mối liên hệ giữa thuốc lá và bệnh ung thư, nhưng suốt nhiều thập kỷ vẫn cố tình phủ nhận và gieo rắc sự hoài nghi giả tạo nhằm duy trì doanh số khổng lồ.',
      takeaway:
        'Affected Ignorance là tầng nguy hiểm nhất vì người trong cuộc tự dùng hai chữ "không để ý" làm tấm khiên trốn tránh đạo đức và trách nhiệm.',
    },
    linkedEvidenceCodes: ['VC-03'],
    canBeChangedHow:
      'Đảo ngược thứ tự ưu tiên cá nhân: đặt tính liêm chính và trách nhiệm dài hạn lên trên sự tiện lợi nhất thời.',
  },
];

export const rootCauses: RootCauseItem[] = [
  {
    id: 'dunning-kruger',
    group: 'internal',
    name: 'Hiệu ứng Dunning-Kruger',
    mechanism:
      'Bộ não ưa thích "đi đường tắt" nhận thức: khi mới tiếp xúc bề nổi thông tin đã vội tin rằng mình nắm trọn bản chất vấn đề.',
    realExampleInStudentLife:
      'Đọc lướt một bài tóm tắt ngắn hoặc một đoạn văn AI sinh ra mượt mà liền tin chắc đó là kiến thức chuẩn xác 100%.',
  },
  {
    id: 'confirmation-bias',
    group: 'internal',
    name: 'Thiên kiến xác nhận (Confirmation Bias)',
    mechanism:
      'Xu hướng chỉ chọn đọc, tin tưởng và ghi nhớ những mẩu thông tin chiều theo cảm xúc hoặc định kiến sẵn có của bản thân.',
    realExampleInStudentLife:
      'Đang nôn nóng cần chứng chỉ ngoại ngữ gấp nên lập tức tin vào lời quảng cáo "cam kết đầu ra 3 tháng giảm 70% học phí".',
  },
  {
    id: 'ego-protection',
    group: 'internal',
    name: 'Tâm lý sợ sai & Bảo vệ cái tôi',
    mechanism:
      'Đồng nhất việc "đặt câu hỏi" với sự "kém cỏi", khiến cá nhân thà giấu dốt còn hơn đối diện ánh nhìn của đám đông.',
    realExampleInStudentLife:
      'Ngồi im chịu trận suốt buổi giảng dù không hiểu công thức thi giữa kỳ vì sợ cả lớp quay lại nhìn.',
  },
  {
    id: 'algorithm-trap',
    group: 'external',
    name: 'Thuật toán tối ưu tương tác mạng xã hội',
    mechanism:
      'Các nền tảng ưu tiên phân phối nội dung gây sốc, đánh mạnh vào nỗi sợ hoặc sự phẫn nộ để giữ chân người xem và kích thích nút Share.',
    realExampleInStudentLife:
      'Clip dàn dựng kịch tính lan truyền hàng chục nghìn lượt chia sẻ chỉ trong vài giờ trước khi thông tin đính chính kịp xuất hiện.',
  },
  {
    id: 'echo-chamber',
    group: 'external',
    name: 'Buồng vang thông tin (Echo Chamber)',
    mechanism:
      'Môi trường số lặp đi lặp lại cùng một luồng quan điểm khiến người dùng lầm tưởng điều mình thấy liên tục chính là sự thật hiển nhiên.',
    realExampleInStudentLife:
      'Thấy nhiều hội nhóm sinh viên cùng đăng lại một tin đồn thất thiệt nên mặc định tin đó đã được kiểm chứng.',
  },
  {
    id: 'herd-pressure',
    group: 'external',
    name: 'Áp lực bầy đàn (Herd Mentality)',
    mechanism:
      'Sức ép hòa nhập với tập thể làm tê liệt khả năng nói "Không" và phản xạ tự bảo vệ trong các tình huống nhạy cảm.',
    realExampleInStudentLife:
      'Cả nể uống cạn ly nước đã rời khỏi tầm mắt trong buổi tụ tập vì tâm lý "toàn anh em bạn bè, ngại gì".',
  },
];

export const surveyDataset = {
  /**
   * HƯỚNG DẪN CẬP NHẬT CHO NHÓM:
   * Khi nhóm tổng hợp xong Google Forms khảo sát thực tế:
   * 1. Đổi isPendingOfficialNumbers thành false
   * 2. Điền tổng số mẫu khảo sát thật vào sampleSize (ví dụ: 120)
   * 3. Cập nhật con số phần trăm thật cho từng mục trong indicators bên dưới
   */
  isPendingOfficialNumbers: true,
  sampleSizeLabel: 'Chờ điền cỡ mẫu chính thức (Google Forms của nhóm)',
  surveyPeriodLabel: 'Học kỳ thực hiện đồ án 2026 – 2027',
  methodologyNote:
    'Khảo sát trực tuyến kết hợp thu thập ý kiến nhanh (Vox-pop) của sinh viên xoay quanh 6 tình huống học tập và đời sống, sau đó tái hiện trực quan bằng video dựng từ AI kết hợp lời thoại lồng tiếng của nhóm.',
  indicators: [
    {
      id: 'sv-ask-in-class',
      questionTopic: 'Từng chọn im lặng trên lớp dù chưa hiểu bài vì ngại bị đánh giá',
      relatedEvidence: 'Liên hệ Vật chứng 01 (Chiếc bút đóng nắp)',
      percentage: 76,
      unitLabel: '% mẫu minh họa khung biểu đồ',
      note: 'Thay bằng % thực tế từ câu hỏi khảo sát thói quen hỏi bài trên giảng đường',
    },
    {
      id: 'sv-ai-unverified',
      questionTopic: 'Sử dụng nội dung do AI tạo ra mà chưa kiểm tra chéo nguồn trích dẫn gốc',
      relatedEvidence: 'Liên hệ Vật chứng 03 (Phím tắt Ctrl+V mù quáng)',
      percentage: 68,
      unitLabel: '% mẫu minh họa khung biểu đồ',
      note: 'Thay bằng % thực tế từ câu hỏi khảo sát việc dùng AI trong học tập',
    },
    {
      id: 'sv-share-news',
      questionTopic: 'Từng tin hoặc chia sẻ thông tin nóng trên MXH trước khi đối chiếu báo chính thống',
      relatedEvidence: 'Liên hệ Vật chứng 04 (Nút "Chia sẻ" không phanh)',
      percentage: 62,
      unitLabel: '% mẫu minh họa khung biểu đồ',
      note: 'Thay bằng % thực tế từ câu hỏi khảo sát tiếp nhận tin tức mạng xã hội',
    },
    {
      id: 'sv-contract-check',
      questionTopic: 'Chưa có thói quen tra cứu pháp lý / đọc kỹ toàn bộ hợp đồng trước các ưu đãi giảm giá sâu',
      relatedEvidence: 'Liên hệ Vật chứng 05 (Bản hợp đồng mù mờ)',
      percentage: 54,
      unitLabel: '% mẫu minh họa khung biểu đồ',
      note: 'Thay bằng % thực tế từ câu hỏi khảo sát kỹ năng kiểm chứng dịch vụ/khóa học',
    },
  ] as SurveyIndicator[],
  voxPopQuotes: [
    {
      id: 'vp-01',
      context: 'Ghi nhận khảo sát nhanh sinh viên (Vox-pop) — Chủ đề Học tập',
      question: 'Đã bao giờ bạn chọn im lặng trên lớp dù không hiểu bài chưa?',
      studentResponse: 'Có chứ, nhiều lúc muốn giơ tay lắm mà sợ câu hỏi cơ bản quá cả lớp quay xuống nhìn quê lắm, nên định bụng về tự xem sau rồi quên luôn.',
      observation: 'Phản ánh trực diện rào cản tâm lý sợ mất mặt (Vincible Ignorance) ở Vật chứng 01.',
    },
    {
      id: 'vp-02',
      context: 'Ghi nhận khảo sát nhanh sinh viên (Vox-pop) — Chủ đề Mạng xã hội',
      question: 'Khi gặp một clip cảnh báo giật gân đang viral, bạn thường làm gì đầu tiên?',
      studentResponse: 'Thấy bạn bè chia sẻ rầm rộ với clip quay chân thật thì mình cũng bấm share hoặc gửi vào nhóm chat nhắc người quen trước đã, ít khi tìm báo chính thống đọc lại.',
      observation: 'Minh họa hiệu ứng buồng vang thông tin và phản xạ chia sẻ cảm tính ở Vật chứng 04.',
    },
    {
      id: 'vp-03',
      context: 'Ghi nhận khảo sát nhanh sinh viên (Vox-pop) — Chủ đề Sử dụng AI',
      question: 'Khi sát hạn nộp bài, bạn có kiểm tra lại từng nguồn tài liệu mà công cụ AI trích dẫn không?',
      studentResponse: 'Lúc còn nhiều thời gian thì có dò lại, chứ sát giờ nộp thấy đoạn văn viết trôi chảy hợp lý là mình đưa vào bài luôn cho kịp.',
      observation: 'Cho thấy sự chuyển dịch sang Affected Ignorance khi sự tiện lợi thắng thế trước trách nhiệm kiểm chứng.',
    },
  ] as VoxPopQuote[],
};

export const actionFrameworkSteps = [
  {
    step: 'Bước 01',
    title: 'Phân định đúng tầng nhận thức',
    description:
      'Tách bạch rõ điều mình "chưa từng được học" (Invincible) để cầu thị hỏi thêm, với điều mình "đang lười kiểm tra" (Vincible) hoặc "cố tình lờ đi" (Affected).',
  },
  {
    step: 'Bước 02',
    title: 'Kích hoạt quy tắc dừng 30 giây kiểm chứng',
    description:
      'Trước khi im lặng cho qua, nhấn Ctrl+V, bấm nút Share, đặt bút ký hợp đồng hay nhận lời mời thiếu an toàn — dừng lại đối chiếu nguồn tin chính thống và hệ quả thực tế.',
  },
  {
    step: 'Bước 03',
    title: 'Đảo ngược thứ tự ưu tiên cá nhân',
    description:
      'Đặt Sự thật, Liêm chính học thuật và An toàn dài hạn lên trên Cái tôi sĩ diện nhất thời và Sự tiện lợi ngắn hạn.',
  },
];
