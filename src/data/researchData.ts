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

export interface SurveyQuestionOption {
  label: string;
  count: number;
  percentage: number;
  highlight?: boolean;
}

export interface SurveyQuestionDetail {
  id: string;
  numberLabel: string;
  shortTitle: string;
  questionText: string;
  validNote: string;
  keyTakeaway: string;
  options: SurveyQuestionOption[];
}

export interface SurveyFinding {
  id: string;
  metric: string;
  title: string;
  detail: string;
}

export interface ScriptMappingRow {
  surveyGroup: string;
  highlightResult: string;
  scriptApplication: string;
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
    name: 'Hiệu ứng Dunning-Kruger & Lối tắt tư duy (27.3%)',
    mechanism:
      'Bộ não ưa thích "đi đường tắt" nhận thức: khi mới tiếp xúc bề nổi thông tin hoặc ngại tốn năng lượng phân tích sâu đã vội tin rằng mình nắm trọn bản chất vấn đề.',
    realExampleInStudentLife:
      '94.0% sinh viên khảo sát (31/33) xác nhận tình trạng nghi ngờ AI tạo thông tin chưa chính xác nhưng vẫn sao chép thẳng vào bài vì văn phong mượt và kịp hạn nộp.',
  },
  {
    id: 'confirmation-bias',
    group: 'internal',
    name: 'Thiên kiến xác nhận (Confirmation Bias)',
    mechanism:
      'Xu hướng chỉ chọn đọc, tin tưởng và ghi nhớ những mẩu thông tin chiều theo cảm xúc hoặc định kiến sẵn có của bản thân (18.2% chỉ nhận phần hợp ý, 12.1% cố tìm lỗi bác bỏ).',
    realExampleInStudentLife:
      'Đang nôn nóng cần chứng chỉ ngoại ngữ gấp nên lập tức tin vào lời quảng cáo "cam kết đầu ra 3 tháng giảm 70% học phí".',
  },
  {
    id: 'ego-protection',
    group: 'internal',
    name: 'Cảm xúc, Thể diện & Sợ mất mặt (69.7% — Cao nhất)',
    mechanism:
      'Rào cản lớn nhất trong khảo sát thực tế (23/33 sinh viên chọn): đồng nhất việc đặt câu hỏi với sự kém cỏi, khiến cá nhân thà giấu dốt còn hơn đối diện ánh nhìn đánh giá.',
    realExampleInStudentLife:
      '39.4% sinh viên (13/33) biết mình chưa hiểu bài nhưng chọn im lặng vì mặc cảm, sợ bị chê kém cỏi ngay tại giảng đường.',
  },
  {
    id: 'algorithm-trap',
    group: 'external',
    name: 'Thuật toán tối ưu tương tác mạng xã hội',
    mechanism:
      'Các nền tảng ưu tiên phân phối nội dung giật gân, kích thích đọc lướt (42.4%) hoặc chia sẻ vì thấy thú vị/tiện lợi (21.2%) thay vì khuyến khích đọc chéo nguồn.',
    realExampleInStudentLife:
      'Chỉ 33.3% sinh viên (11/33) thực hiện đọc chéo nguồn (Lateral reading), còn lại 66.7% bỏ qua bước xác thực tin tức trên Facebook/TikTok.',
  },
  {
    id: 'echo-chamber',
    group: 'external',
    name: 'Buồng vang thông tin — Echo Chamber (30.3%)',
    mechanism:
      'Mạng xã hội liên tục gợi ý luồng tin hợp ý khiến người dùng ít tiếp xúc góc nhìn trái chiều (10/33 sinh viên chọn là rào cản hàng đầu).',
    realExampleInStudentLife:
      'Thấy nhiều hội nhóm sinh viên cùng đăng lại một tin đồn thất thiệt nên mặc định tin đó đã được kiểm chứng.',
  },
  {
    id: 'herd-pressure',
    group: 'external',
    name: 'Áp lực số đông — Herd Mentality (30.3%)',
    mechanism:
      'Sức ép hòa nhập với tập thể (10/33 sinh viên ghi nhận: thà nghe theo số đông còn hơn khác biệt để bị cô lập) làm tê liệt phản xạ phản biện và tự bảo vệ.',
    realExampleInStudentLife:
      'Cả nể uống cạn ly nước đã rời khỏi tầm mắt trong buổi tụ tập vì tâm lý "toàn anh em bạn bè, ngại gì".',
  },
];

export const surveyDataset = {
  isPendingOfficialNumbers: false,
  sampleSize: 33,
  sampleSizeLabel: 'N = 33 sinh viên (8 câu hỏi · 100% phiếu hợp lệ)',
  surveyPeriodLabel: 'Khảo sát thực tế đồ án Kỹ năng mềm 2026 – 2027',
  methodologyNote:
    'Khảo sát định lượng thực tế trên 33 sinh viên (8 câu hỏi bám sát 3 tầng Invincible, Vincible và Affected Ignorance) kết hợp tổng hợp góc nhìn Vox-pop để chuyển hóa trực tiếp thành 6 Vật chứng trong Kịch bản V5.',
  indicators: [
    {
      id: 'sv-ai-unverified',
      questionTopic:
        'Xác nhận tình trạng nghi ngờ dữ liệu AI sai nhưng vẫn sao chép thẳng khi chạy deadline (Câu 5)',
      relatedEvidence: 'Liên hệ Vật chứng 03 (Phím tắt Ctrl+V mù quáng)',
      percentage: 94.0,
      unitLabel: '31 / 33 sinh viên (48.5% rất phổ biến · 45.5% khi sát hạn)',
      note: 'Bằng chứng thực nghiệm mạnh nhất cho Affected Ignorance — ưu tiên sự tiện lợi nhất thời hơn tính xác thực',
    },
    {
      id: 'sv-face-barrier',
      questionTopic:
        'Xác định "Cảm xúc & Thể diện: sợ mất mặt, ngại bị đánh giá" là rào cản lớn nhất (Câu 3)',
      relatedEvidence: 'Liên hệ Vật chứng 01 (Chiếc bút đóng nắp)',
      percentage: 69.7,
      unitLabel: '23 / 33 sinh viên (cao gấp đôi Buồng vang & Áp lực số đông)',
      note: 'Rào cản đứng vị trí số 1 vượt xa Buồng vang thông tin (30.3%), Áp lực số đông (30.3%) và Lối tắt tư duy (27.3%)',
    },
    {
      id: 'sv-share-news',
      questionTopic:
        'Bỏ qua bước đọc chéo nguồn (Lateral reading) khi gặp tin giật gân trên mạng xã hội (Câu 2)',
      relatedEvidence: 'Liên hệ Vật chứng 04 (Nút "Chia sẻ" không phanh)',
      percentage: 66.7,
      unitLabel: '22 / 33 sinh viên (chỉ 33.3% chủ động đọc chéo báo uy tín)',
      note: 'Gồm 42.4% chỉ đọc lướt tiêu đề, 21.2% nghi ngờ sai vẫn chia sẻ/tin theo vì thú vị và 3.0% tin theo số đông',
    },
    {
      id: 'sv-ask-in-class',
      questionTopic:
        'Rơi vào trạng thái thụ động / né tránh khi gặp lỗ hổng kiến thức ngay trên giảng đường (Câu 1)',
      relatedEvidence: 'Liên hệ Vật chứng 01 (Chiếc bút đóng nắp)',
      percentage: 60.6,
      unitLabel: '20 / 33 sinh viên (39.4% ngại hỏi vì mặc cảm · 18.2% bỏ qua)',
      note: 'Trong khi 100% sinh viên tin Ignorance có thể thay đổi (Câu 6) và 66.7% tự nhận cởi mở (Câu 4) — bộc lộ khoảng cách Tư duy – Hành động',
    },
  ] as SurveyIndicator[],
  keyFindings: [
    {
      id: 'fd-1',
      metric: '69.7%',
      title: 'Rào cản "sợ mất mặt" thống trị tâm lý sinh viên',
      detail:
        '23/33 sinh viên chọn Cảm xúc & Thể diện là rào cản lớn nhất (gấp hơn 2 lần mọi nguyên nhân khác); 39.4% biết mình chưa hiểu bài nhưng chọn im lặng trên lớp vì mặc cảm.',
    },
    {
      id: 'fd-2',
      metric: '94.0%',
      title: 'Affected Ignorance phổ biến khi sử dụng công cụ AI',
      detail:
        '31/33 sinh viên xác nhận tình trạng nghi ngờ dữ liệu ChatGPT/Copilot sai nhưng vẫn chép thẳng vào bài (48.5% rất phổ biến + 45.5% khi sát deadline).',
    },
    {
      id: 'fd-3',
      metric: '66.7%',
      title: 'Đa số bỏ qua kỹ năng đọc chéo nguồn trên MXH',
      detail:
        'Chỉ 33.3% (11/33) chủ động đọc chéo nguồn uy tín khi gặp tin giật gân; 42.4% đọc lướt tiêu đề và 21.2% nghi ngờ sai nhưng vẫn tin hoặc chia sẻ vì tiện lợi.',
    },
    {
      id: 'fd-4',
      metric: '100%',
      title: 'Nghịch lý Tư duy cởi mở vs. Hành động né tránh',
      detail:
        '100% tin Ignorance thay đổi được (54.5% hoàn toàn · 45.5% một phần) và 66.7% tự nhận cởi mở, nhưng áp lực thực tế vẫn đẩy 60.6%–66.7% vào hành vi thụ động.',
    },
    {
      id: 'fd-5',
      metric: '39.4%',
      title: 'Nhu cầu giải thích cơ chế & dám đặt câu hỏi đứng đầu',
      detail:
        '39.4% (13/33) chọn "Giải thích cơ chế (Như thế nào)" là cách hiệu quả nhất và mong muốn được rèn kỹ năng phản biện, đặt câu hỏi trên lớp mà không sợ đánh giá.',
    },
  ] as SurveyFinding[],
  fullSurveyQuestions: [
    {
      id: 'q1',
      numberLabel: 'Câu 01',
      shortTitle: 'Phản ứng trên lớp',
      questionText:
        'Trong môi trường học tập, khi gặp một kiến thức mới hoặc chưa hiểu rõ, phản ứng thường gặp nhất của bạn là gì?',
      validNote: 'Tổng số phiếu hợp lệ: 33 / 33',
      keyTakeaway:
        '60.6% sinh viên rơi vào trạng thái thụ động hoặc né tránh khi gặp lỗ hổng kiến thức trên lớp (39.4% ngại hỏi + 18.2% bỏ qua + 3.0% chủ quan).',
      options: [
        { label: 'A. Chủ động đặt câu hỏi cho giảng viên/bạn bè hoặc tự tìm tài liệu kiểm chứng', count: 13, percentage: 39.4 },
        { label: 'B. Biết mình chưa rõ nhưng ngại phát biểu/ngại hỏi vì sợ bị chê kém cỏi (mặc cảm)', count: 13, percentage: 39.4, highlight: true },
        { label: 'C. Nghĩ rằng kiến thức đó không quá quan trọng nên bỏ qua, không tìm hiểu thêm', count: 6, percentage: 18.2 },
        { label: 'D. Tự tin cho rằng cách hiểu hiện tại của mình đã đủ đúng nên không cần kiểm tra lại', count: 1, percentage: 3.0 },
      ],
    },
    {
      id: 'q2',
      numberLabel: 'Câu 02',
      shortTitle: 'Tin giật gân MXH',
      questionText:
        'Trên không gian mạng (Facebook, TikTok,...), khi đọc được một thông tin giật gân hoặc tin tức mới, bạn thường xử lý thế nào?',
      validNote: 'Tổng số phiếu hợp lệ: 33 / 33',
      keyTakeaway:
        'Chỉ 33.3% (11/33) đọc chéo nguồn (Lateral reading); 66.7% còn lại bỏ qua bước xác thực tin tức.',
      options: [
        { label: 'D. Chỉ đọc lướt tiêu đề và không quan tâm tính xác thực', count: 14, percentage: 42.4, highlight: true },
        { label: 'A. Đọc chéo nguồn (Lateral reading): Tìm trên báo/nguồn uy tín khác xác nhận', count: 11, percentage: 33.3 },
        { label: 'C. Nghi ngờ thông tin có thể sai nhưng vẫn chia sẻ/tin theo vì thấy thú vị hoặc tiện lợi', count: 7, percentage: 21.2, highlight: true },
        { label: 'B. Tin tưởng ngay nếu thấy nhiều người/bạn bè cùng chia sẻ hoặc tương tác', count: 1, percentage: 3.0 },
      ],
    },
    {
      id: 'q3',
      numberLabel: 'Câu 03',
      shortTitle: 'Rào cản lớn nhất',
      questionText:
        'Theo bạn, đâu là rào cản LỚN NHẤT khiến sinh viên khó thừa nhận hoặc khó sửa chữa sự thiếu hiểu biết của bản thân?',
      validNote: 'Chọn tối đa 2 đáp án · Tổng 61 lượt chọn / 33 sinh viên',
      keyTakeaway:
        'Cảm xúc & Thể diện (69.7%) bỏ xa tất cả các rào cản khác hơn gấp đôi — tâm điểm trực tiếp cho Vật chứng 01.',
      options: [
        { label: 'Cảm xúc & Thể diện: Sợ mất mặt, ngại bị đánh giá, sợ dằn vặt khi biết mình sai', count: 23, percentage: 69.7, highlight: true },
        { label: 'Buồng vang thông tin: MXH liên tục gợi ý tin hợp ý, khó tiếp xúc góc nhìn mới', count: 10, percentage: 30.3 },
        { label: 'Áp lực số đông: Thà nghe theo số đông còn hơn khác biệt để rồi bị cô lập', count: 10, percentage: 30.3 },
        { label: 'Lối tắt tư duy: Ngại tốn thời gian/năng lượng để suy nghĩ phân tích sâu', count: 9, percentage: 27.3 },
        { label: 'Thiếu cơ hội/Công cụ: Thiếu nguồn tài liệu tin cậy hoặc chưa được hướng dẫn xác minh', count: 9, percentage: 27.3 },
      ],
    },
    {
      id: 'q4',
      numberLabel: 'Câu 04',
      shortTitle: 'Bằng chứng trái chiều',
      questionText:
        'Khi tiếp cận một thông tin/bằng chứng hoàn toàn TRÁI NGHỊCH với niềm tin hoặc quan điểm cá nhân sẵn có, bạn sẽ làm gì?',
      validNote: 'Tổng số phiếu hợp lệ: 33 / 33',
      keyTakeaway:
        '66.7% tự nhận cởi mở, nhưng vẫn có 33.3% có xu hướng phòng vệ cảm xúc (chọn lọc thông tin hợp ý, cố tìm lỗi bác bỏ hoặc né tránh).',
      options: [
        { label: 'A. Cởi mở xem xét bằng chứng mới và sẵn sàng thay đổi nếu thuyết phục', count: 22, percentage: 66.7 },
        { label: 'D. Chỉ chấp nhận những phần thông tin hợp ý mình, loại bỏ phần trái chiều', count: 6, percentage: 18.2, highlight: true },
        { label: 'B. Cảm thấy khó chịu, cố tìm lỗi sai của thông tin để bảo vệ ý kiến ban đầu', count: 4, percentage: 12.1 },
        { label: 'C. Cố tình ngó lơ, né tránh đọc tiếp vì không muốn đối diện việc mình có thể sai', count: 1, percentage: 3.0 },
      ],
    },
    {
      id: 'q5',
      numberLabel: 'Câu 05',
      shortTitle: 'Lạm dụng AI chạy hạn',
      questionText:
        'Đánh giá tình huống: "Sinh viên nghi ngờ thông tin do AI (ChatGPT, Copilot,...) đưa ra có thể chưa chính xác, nhưng vẫn chép thẳng vào bài luận để làm thật nhanh."',
      validNote: 'Tổng số phiếu hợp lệ: 33 / 33',
      keyTakeaway:
        '94.0% (31/33) xác nhận thực trạng Affected Ignorance này diễn ra phổ biến hoặc xuất hiện khi sát hạn nộp bài.',
      options: [
        { label: 'A. Rất phổ biến ở sinh viên hiện nay', count: 16, percentage: 48.5, highlight: true },
        { label: 'B. Thỉnh thoảng xuất hiện khi quá bận / gần sát hạn nộp bài', count: 15, percentage: 45.5, highlight: true },
        { label: 'C. Hiếm khi xảy ra, sinh viên luôn tự kiểm tra lại', count: 1, percentage: 3.0 },
        { label: 'D. Chưa từng thấy trường hợp này', count: 1, percentage: 3.0 },
      ],
    },
    {
      id: 'q6',
      numberLabel: 'Câu 06',
      shortTitle: 'Có thể thay đổi?',
      questionText:
        'Bạn cho rằng "Sự thiếu hiểu biết (Ignorance)" có thể thay đổi và khắc phục được không?',
      validNote: 'Tổng số phiếu hợp lệ: 33 / 33',
      keyTakeaway:
        '100% sinh viên đồng thuận Ignorance có thể thay đổi được (0.0% chọn rất khó thay đổi), khẳng định câu trả lời "CÓ" của đề tài.',
      options: [
        { label: 'A. Hoàn toàn có thể: Nếu có tri thức, phương pháp kiểm chứng và môi trường phù hợp', count: 18, percentage: 54.5, highlight: true },
        { label: 'B. Thay đổi được một phần: Thiếu kiến thức dễ sửa, nhưng niềm tin gắn cảm xúc khó đổi', count: 15, percentage: 45.5 },
        { label: 'C. Rất khó thay đổi: Con người luôn bảo vệ cái sai và ngại đổi thói quen', count: 0, percentage: 0.0 },
      ],
    },
    {
      id: 'q7',
      numberLabel: 'Câu 07',
      shortTitle: 'Phương pháp hiệu quả',
      questionText:
        'Phương pháp nào dưới đây theo bạn là HIỆU QUẢ NHẤT giúp sinh viên tự nhận ra "lỗ hổng kiến thức" của chính mình?',
      validNote: 'Tổng số phiếu hợp lệ: 33 / 33',
      keyTakeaway:
        '"Giải thích cơ chế (Như thế nào)" (39.4%) và "Đọc chéo nguồn & Tiêm phòng tâm lý" (27.3%) chiếm tới 66.7% tổng đồng thuận.',
      options: [
        { label: 'A. Giải thích cơ chế ("Như thế nào"): Giải thích chi tiết cách vận hành thay vì chỉ nêu lý do', count: 13, percentage: 39.4, highlight: true },
        { label: 'B. Đọc chéo nguồn & Tiêm phòng tâm lý: Rời trang tin để đối chiếu từ nhiều nguồn', count: 9, percentage: 27.3 },
        { label: 'D. Học tập chủ động: Tự thảo luận, tranh biện và làm dự án thực tế', count: 7, percentage: 21.2 },
        { label: 'C. Phản hồi đúng cách (Feedback): Góp ý tập trung vào bài làm thay vì chỉ trích cá nhân', count: 4, percentage: 12.1 },
      ],
    },
    {
      id: 'q8',
      numberLabel: 'Câu 08',
      shortTitle: 'Nhu cầu rèn kỹ năng',
      questionText:
        'Nếu nhà trường hoặc nhóm nghiên cứu tổ chức chuỗi hoạt động giúp khắc phục sự thiếu hiểu biết, bạn mong muốn tham gia nội dung nào nhất?',
      validNote: 'Tổng số phiếu hợp lệ: 33 / 33',
      keyTakeaway:
        'Nhu cầu rèn kỹ năng phản biện & dám đặt câu hỏi đứng đầu (39.4%), kế tiếp là xác thực tin số (24.2%) và đồng hạng 18.2% cho thoát buồng vang & dùng AI minh bạch.',
      options: [
        { label: 'B. Kỹ năng tư duy phản biện & Đặt câu hỏi trong lớp học mà không sợ bị đánh giá', count: 13, percentage: 39.4, highlight: true },
        { label: 'A. Kỹ năng xác thực thông tin số & Tránh bẫy tin giả/lừa đảo trực tuyến', count: 8, percentage: 24.2 },
        { label: 'C. Kỹ năng nhận biết và thoát khỏi định kiến cá nhân / buồng vang thông tin', count: 6, percentage: 18.2 },
        { label: 'D. Hướng dẫn sử dụng AI và công nghệ một cách an toàn, minh bạch', count: 6, percentage: 18.2 },
      ],
    },
  ] as SurveyQuestionDetail[],
  scriptMappingMatrix: [
    {
      surveyGroup: 'Câu 1 & Câu 3 (Phản ứng trên lớp & Rào cản sợ mất mặt)',
      highlightResult: '69.7% sợ mất mặt, ngại đánh giá; 39.4% ngại giơ tay hỏi bài (60.6% thụ động).',
      scriptApplication:
        'Mở màn Vật chứng 01 (Chiếc bút đóng nắp) với thanh đo "Nỗi sợ bị đánh giá: 95%" và tái khẳng định qua Vox-pop Part 2.',
    },
    {
      surveyGroup: 'Câu 5 (Lạm dụng AI thiếu kiểm chứng)',
      highlightResult: '94.0% (31/33) xác nhận tình trạng copy AI chạy deadline dù nghi ngờ sai.',
      scriptApplication:
        'Xây dựng Vật chứng 03 (Phím tắt Ctrl+V mù quáng) tại thư viện tối muộn, minh họa trực diện Affected Ignorance.',
    },
    {
      surveyGroup: 'Câu 2 (Xử lý tin giật gân trên MXH)',
      highlightResult: '66.7% (22/33) không đọc chéo nguồn khi gặp tin giật gân trên Facebook/TikTok.',
      scriptApplication:
        'Xây dựng Vật chứng 04 (Nút "Chia sẻ" không phanh) với tình huống chia sẻ clip bắt cóc dàn dựng chưa đối chiếu báo chính thống.',
    },
    {
      surveyGroup: 'Câu 4 & Câu 6 (Nghịch lý nhận thức & Niềm tin thay đổi)',
      highlightResult: '100% tin có thể thay đổi; 66.7% tự nhận cởi mở nhưng hành vi vẫn né tránh.',
      scriptApplication:
        'Thiết kế mô-típ Trạm Kiểm Soát & Tua Ngược (Part 3): đặt lại thứ tự ưu tiên giữa cái tôi với sự thật để nhân vật tự sửa lựa chọn.',
    },
    {
      surveyGroup: 'Câu 7 & Câu 8 (Phương pháp & Nhu cầu kỹ năng)',
      highlightResult:
        '39.4% cần kỹ năng đặt câu hỏi không sợ đánh giá; 24.2% xác thực tin số; 18.2% thoát buồng vang; 18.2% dùng AI minh bạch.',
      scriptApplication:
        'Chuyển hóa thành phần giải mã cơ chế buồng vang thông tin (Part 2) và 6 hành động sửa sai cụ thể, thực tiễn ở Part 3.',
    },
  ] as ScriptMappingRow[],
  voxPopQuotes: [
    {
      id: 'vp-01',
      context: 'Góc nhìn sinh viên — Chủ đề Học tập (Khớp 69.7% rào cản thể diện · Câu 1 & 3)',
      question: 'Đã bao giờ bạn chọn im lặng trên lớp dù không hiểu bài chưa?',
      studentResponse:
        'Có chứ, nhiều lúc muốn giơ tay lắm mà sợ câu hỏi cơ bản quá cả lớp quay xuống nhìn quê lắm, nên định bụng về tự xem sau rồi quên luôn.',
      observation: 'Phản ánh trực diện rào cản sợ mất mặt (69.7%) và tỷ lệ 39.4% chọn im lặng ở Vật chứng 01.',
    },
    {
      id: 'vp-02',
      context: 'Góc nhìn sinh viên — Chủ đề Mạng xã hội (Khớp 66.7% không đọc chéo nguồn · Câu 2)',
      question: 'Khi gặp một clip cảnh báo giật gân đang viral, bạn thường làm gì đầu tiên?',
      studentResponse:
        'Thấy bạn bè chia sẻ rầm rộ với clip quay chân thật thì mình cũng bấm share hoặc gửi vào nhóm chat nhắc người quen trước đã, ít khi tìm báo chính thống đọc lại.',
      observation: 'Minh họa hiệu ứng buồng vang thông tin (30.3%) và tỷ lệ 66.7% bỏ qua đọc chéo nguồn ở Vật chứng 04.',
    },
    {
      id: 'vp-03',
      context: 'Góc nhìn sinh viên — Chủ đề Sử dụng AI (Khớp 94.0% xác nhận ở Câu 5)',
      question: 'Khi sát hạn nộp bài, bạn có kiểm tra lại từng nguồn tài liệu mà công cụ AI trích dẫn không?',
      studentResponse:
        'Lúc còn nhiều thời gian thì có dò lại, chứ sát giờ nộp thấy đoạn văn viết trôi chảy hợp lý là mình đưa vào bài luôn cho kịp.',
      observation: 'Cho thấy sự chuyển dịch sang Affected Ignorance (94.0% ghi nhận) khi sự tiện lợi thắng thế trước trách nhiệm kiểm chứng.',
    },
  ] as VoxPopQuote[],
};

export const actionFrameworkSteps = [
  {
    step: 'Bước 01',
    title: 'Giải thích cơ chế & Phân định tầng nhận thức (39.4%)',
    description:
      'Tách bạch rõ điều mình "chưa từng được học" (Invincible) để cầu thị hỏi thêm, với điều mình "đang lười kiểm tra" (Vincible) hoặc "cố tình lờ đi" (Affected), đồng thời tự giải thích cơ chế vận hành để lộ rõ lỗ hổng.',
  },
  {
    step: 'Bước 02',
    title: 'Đọc chéo nguồn & Kích hoạt quy tắc dừng 30 giây (27.3%)',
    description:
      'Trước khi im lặng cho qua, nhấn Ctrl+V từ AI, bấm nút Share hay ký hợp đồng — rời trang tin để đọc chéo nguồn chính thống, đối chiếu pháp lý và tự tiêm phòng tâm lý trước tin giật gân.',
  },
  {
    step: 'Bước 03',
    title: 'Đảo ngược thứ tự ưu tiên & Học tập chủ động (21.2%)',
    description:
      'Đặt Sự thật, Liêm chính học thuật và An toàn dài hạn lên trên Cái tôi sợ mất mặt (69.7%) và Sự tiện lợi ngắn hạn, rèn phản xạ đặt câu hỏi tự tin ngay trên giảng đường.',
  },
];
