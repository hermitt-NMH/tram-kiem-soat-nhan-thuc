export type IgnoranceCategory = 'vincible' | 'invincible' | 'affected';
export type DossierGroup = 'academic' | 'life';

export interface EvidenceItem {
  id: string;
  number: string;
  code: string;
  dossier: DossierGroup;
  dossierLabel: string;
  title: string;
  subtitle: string;
  setting: string;
  hudSignal: string;
  cast: string[];
  ignoranceType: IgnoranceCategory;
  ignoranceName: string;
  ignoranceBadgeVi: string;
  blindState: {
    behaviorSummary: string;
    dialogueExcerpt: {
      speaker: string;
      line: string;
    }[];
    keeperSpeaker: string;
    keeperVerdict: string;
    consequence: string;
  };
  rewindState: {
    priorityShift: string;
    newBehaviorSummary: string;
    rewoundDialogue: {
      speaker: string;
      line: string;
    }[];
    outcome: string;
  };
}

export interface FilmChapter {
  timeRange: string;
  title: string;
  format: string;
  summary: string;
}

export function toVideoEmbedUrl(url: string): string | null {
  if (!url) return null;
  if (url.includes('youtube.com/embed/')) return url;
  const ytShort = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (ytShort) return `https://www.youtube.com/embed/${ytShort[1]}`;
  const ytWatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  if (ytWatch) return `https://www.youtube.com/embed/${ytWatch[1]}`;

  if (url.includes('drive.google.com')) {
    const drivePathMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (drivePathMatch) {
      return `https://drive.google.com/file/d/${drivePathMatch[1]}/preview`;
    }
    const driveQueryMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (driveQueryMatch) {
      return `https://drive.google.com/file/d/${driveQueryMatch[1]}/preview`;
    }
  }
  return null;
}

export const filmChapters: FilmChapter[] = [
  {
    timeRange: '0:00 – 0:45',
    title: 'Mở đầu: Trạm Kiểm Soát Nhận Thức',
    format: 'Video dựng bằng AI tông điện ảnh tối giản + Đồ họa UI quét dữ liệu & Lồng tiếng',
    summary:
      'Người Gác Trạm 1 mở hồ sơ 6 vật chứng — 6 khoảnh khắc người trẻ tự khóa chặt cánh cửa tri thức giữa kỷ nguyên chỉ mất 0,3 giây để tra cứu thông tin.',
  },
  {
    timeRange: '0:45 – 4:30',
    title: 'Part 1: Sáu vật chứng từ sự thiếu hiểu biết',
    format: 'Hoạt họa/Video dựng bằng AI kết hợp đồ họa trạng thái & 8 thành viên lồng tiếng',
    summary:
      'Tái hiện 3 vật chứng thuộc Hồ sơ Học tập (giảng đường, thuyết trình Q&A, thư viện) và 3 vật chứng thuộc Hồ sơ Đời sống (tin giả MXH, hợp đồng đa cấp, buổi tiệc mất cảnh giác).',
  },
  {
    timeRange: '4:30 – 6:45',
    title: 'Part 2: Tổng hợp Vox-pop & Giải mã bản chất Ignorance',
    format: 'Tái hiện khảo sát sinh viên (Vox-pop) bằng Video AI + Motion Graphic & Lồng tiếng',
    summary:
      'Đối chiếu ý kiến khảo sát thực tế của sinh viên với 3 tầng nhận thức (Helen Keller, tàu con thoi Challenger, ngành thuốc lá) cùng cơ chế Dunning-Kruger và buồng vang mạng xã hội.',
  },
  {
    timeRange: '6:45 – 9:28',
    title: 'Part 3 & Kết: Tua ngược quyết định & Thông điệp cốt lõi',
    format: 'Hiệu ứng Rewind trên Video AI nhịp độ nhanh + Lồng tiếng kết của 8 thành viên',
    summary:
      'Các nhân vật đặt lại thứ tự ưu tiên, tự tay sửa lại cả 6 quyết định và cùng khẳng định thông điệp nâng cấp nhận thức qua giọng thu âm của cả 8 thành viên.',
  },
];

export const evidenceItems: EvidenceItem[] = [
  {
    id: 'vat-chung-01',
    number: '01',
    code: 'VC-01',
    dossier: 'academic',
    dossierLabel: 'Hồ sơ Học tập',
    title: 'Chiếc bút đóng nắp',
    subtitle: 'Sợ phát biểu sai nên ngại hỏi giảng viên ngay trên lớp',
    setting: 'Giảng đường đại học giờ chuyên ngành',
    hudSignal: 'Nỗi sợ bị đánh giá: 95%',
    cast: ['Giảng viên (Phạm Khánh Hưng)', 'Minh – Sinh viên A (Lương Ngọc Thành Huy)', 'Nam – Sinh viên B (Nguyễn Ngọc Đan Thy)'],
    ignoranceType: 'vincible',
    ignoranceName: 'Vincible Ignorance',
    ignoranceBadgeVi: 'Thiếu hiểu biết có thể vượt qua',
    blindState: {
      behaviorSummary:
        'Không hiểu công thức trọng tâm cho kỳ thi giữa kỳ, được giảng viên mở lời hỏi trực tiếp nhưng chọn im lặng vì sợ hỏi ngô nghê bị cả lớp cười.',
      dialogueExcerpt: [
        {
          speaker: 'Giảng viên',
          line: 'Công thức này rất quan trọng cho bài thi giữa kỳ. Có bạn nào chưa hiểu không? Giơ tay hỏi thầy giải thích nhé.',
        },
        {
          speaker: 'Minh (thì thầm)',
          line: 'Thôi ngại lắm! Lỡ hỏi ngô nghê cả lớp cười cho thì quê chết. Im lặng cho qua vậy.',
        },
      ],
      keeperSpeaker: 'Người Gác Trạm 1 (Đặng Đức Huy)',
      keeperVerdict:
        'Giải pháp nằm ngay trước mặt, nhưng cái tôi sợ mất mặt đã biến một lỗ hổng nhỏ thành điểm liệt cuối kỳ.',
      consequence: 'Mất gốc kiến thức nền tảng và đối mặt nguy cơ học lại môn học.',
    },
    rewindState: {
      priorityShift: 'Đặt việc hiểu bài thực chất lên trên nỗi sợ quê tạm thời',
      newBehaviorSummary:
        'Chủ động giơ tay nhờ giảng viên giải thích lại ngay tại lớp khi kiến thức vừa mới xuất hiện khúc mắc.',
      rewoundDialogue: [
        {
          speaker: 'Minh (giơ tay)',
          line: 'Thưa thầy, đoạn công thức này em chưa hiểu rõ, thầy giảng lại giúp em được không ạ? Thà quê một giây trên lớp để hiểu bài ngay, còn hơn im lặng rồi rớt môn phải đóng tiền học lại!',
        },
      ],
      outcome: 'Tháo gỡ ngay điểm nghẽn kiến thức tại giảng đường và nắm chắc bài thi giữa kỳ.',
    },
  },
  {
    id: 'vat-chung-02',
    number: '02',
    code: 'VC-02',
    dossier: 'academic',
    dossierLabel: 'Hồ sơ Học tập',
    title: 'Câu hỏi vượt vùng phủ sóng',
    subtitle: 'Phản biện thuyết trình chạm tới giới hạn kiến thức chưa từng được đào tạo',
    setting: 'Lớp học đại cương — Phiên hỏi đáp (Q&A) sau thuyết trình',
    hudSignal: '404 Not Found — Chưa được đào tạo',
    cast: ['Minh – Sinh viên A (Lương Ngọc Thành Huy)', 'Nam – Sinh viên B (Nguyễn Ngọc Đan Thy)'],
    ignoranceType: 'invincible',
    ignoranceName: 'Invincible Ignorance',
    ignoranceBadgeVi: 'Thiếu hiểu biết khách quan',
    blindState: {
      behaviorSummary:
        'Trả lời tốt câu hỏi trong phạm vi môn học, nhưng rơi vào lúng túng tự trách khi gặp câu hỏi đòi hỏi mô hình toán định lượng chuyên sâu bậc cao học đối với sinh viên năm nhất.',
      dialogueExcerpt: [
        {
          speaker: 'Nam',
          line: 'Nếu áp dụng mô hình toán học định lượng chuyên sâu bậc cao học để đo lường biến số này trong môi trường dữ liệu phi tuyến tính thì thuật toán sẽ xử lý sai số ra sao?',
        },
        {
          speaker: 'Minh (lúng túng)',
          line: 'À... phần mô hình định lượng chuyên sâu bậc cao học này tụi mình chưa từng được học ở chương trình đại cương nên thật sự mình không biết cách trả lời...',
        },
      ],
      keeperSpeaker: 'Người Gác Trạm 1 (Đặng Đức Huy)',
      keeperVerdict:
        'Khoan phán xét! Câu hỏi đòi hỏi tri thức bậc cao học mà sinh viên năm nhất chưa từng có cơ hội tiếp cận. Đây không phải lỗi lười biếng, mà là giới hạn điều kiện khách quan.',
      consequence: 'Nếu không phân biệt rõ giới hạn khách quan, người học dễ tự ti hoặc trả lời liều lĩnh sai kiến thức.',
    },
    rewindState: {
      priorityShift: 'Thẳng thắn nhìn nhận giới hạn hiện tại và mở lộ trình tìm hiểu tiếp',
      newBehaviorSummary:
        'Bình tĩnh xác định phạm vi kiến thức đại cương hiện có, ghi nhận câu hỏi chuyên sâu một cách cầu thị để tra cứu tài liệu chuyên ngành và phản hồi sau.',
      rewoundDialogue: [
        {
          speaker: 'Minh',
          line: 'Câu hỏi số 2 của bạn vượt ngoài phạm vi kiến thức đại cương hiện tại của nhóm. Mình xin ghi nhận để tìm hiểu thêm tài liệu chuyên ngành và phản hồi bạn sau nhé!',
        },
        {
          speaker: 'Nam',
          line: 'Cảm ơn tinh thần cầu thị của nhóm bạn, tụi mình sẽ cùng trao đổi thêm tài liệu sau giờ học.',
        },
      ],
      outcome: 'Giữ vững sự trung thực học thuật và biến câu hỏi khó thành động lực mở rộng vùng hiểu biết.',
    },
  },
  {
    id: 'vat-chung-03',
    number: '03',
    code: 'VC-03',
    dossier: 'academic',
    dossierLabel: 'Hồ sơ Học tập',
    title: 'Phím tắt Ctrl+V mù quáng',
    subtitle: 'Biết rõ AI có thể bịa nguồn trích dẫn nhưng cố tình phớt lờ vì tiện lợi',
    setting: 'Bàn tự học thư viện đêm muộn trước hạn nộp tiểu luận',
    hudSignal: 'Cảnh báo đỏ: Dữ liệu AI có thể bịa đặt (Đã bấm Bỏ qua)',
    cast: ['Minh – Sinh viên A (Lương Ngọc Thành Huy)', 'Nam – Sinh viên B (Nguyễn Ngọc Đan Thy)'],
    ignoranceType: 'affected',
    ignoranceName: 'Affected Ignorance',
    ignoranceBadgeVi: 'Cố tình làm ngơ trước sự thật',
    blindState: {
      behaviorSummary:
        'Nhận thức rõ công cụ AI thường xuyên tạo thông tin ảo (hallucination) và bịa nguồn tham khảo, nhưng vẫn sao chép nguyên văn vào tiểu luận cho kịp hạn nộp.',
      dialogueExcerpt: [
        {
          speaker: 'Nam',
          line: 'Tiểu luận mai nộp rồi mà mày gõ lệnh AI xong copy-paste thẳng vào file luôn hả? Không kiểm tra xem nó có bịa nguồn không à?',
        },
        {
          speaker: 'Minh',
          line: 'Tao biết thừa AI hay bịa kiến thức đấy. Nhưng kiểm tra từng dòng mệt lắm, tốn thời gian. Văn nó viết mượt thế này chắc thầy không để ý đâu!',
        },
      ],
      keeperSpeaker: 'Người Gác Trạm 1 (Đặng Đức Huy)',
      keeperVerdict:
        'Biết rõ có thể sai nhưng cố tình nhắm mắt làm ngơ vì sự tiện lợi — đó chính là Affected Ignorance, sự thiếu hiểu biết có chủ đích.',
      consequence: 'Vi phạm liêm chính học thuật và đánh mất năng lực tự tư duy, kiểm chứng dữ liệu.',
    },
    rewindState: {
      priorityShift: 'Đặt trách nhiệm học thuật lên trên sự tiện lợi nhất thời',
      newBehaviorSummary:
        'Giới hạn AI ở vai trò gợi ý khung dàn ý, sau đó tự đọc đối chiếu giáo trình và nguồn học thuật uy tín cho từng luận điểm, số liệu.',
      rewoundDialogue: [
        {
          speaker: 'Minh',
          line: 'Mình chỉ dùng AI gợi ý dàn ý thôi, còn lại phải tự đọc chéo giáo trình và nguồn uy tín để kiểm chứng từng số liệu. AI là công cụ, mình mới là người chịu trách nhiệm.',
        },
      ],
      outcome: 'Làm chủ công cụ công nghệ thay vì để sự lười biếng làm rỗng tư duy cá nhân.',
    },
  },
  {
    id: 'vat-chung-04',
    number: '04',
    code: 'VC-04',
    dossier: 'life',
    dossierLabel: 'Hồ sơ Đời sống',
    title: 'Nút "Chia sẻ" không phanh',
    subtitle: 'Phát tán clip giật gân trên mạng xã hội mà không đối chiếu báo chí chính thống',
    setting: 'Ghế đá sân trường đại học',
    hudSignal: 'Mạng nhện đỏ phát tán tin chưa kiểm chứng',
    cast: ['Bạn A – Người dùng MXH (Huỳnh Phương Thế)', 'Bạn B – Người bạn tỉnh táo (Phương Mạnh Hùng)'],
    ignoranceType: 'vincible',
    ignoranceName: 'Vincible Ignorance',
    ignoranceBadgeVi: 'Thiếu hiểu biết có thể vượt qua',
    blindState: {
      behaviorSummary:
        'Bắt gặp đoạn clip khóc lóc câu view tự dàn dựng về vụ bắt cóc trên xe buýt, lập tức bấm chia sẻ công khai bất chấp lời nhắc kiểm tra nguồn báo chính thống từ bạn học.',
      dialogueExcerpt: [
        {
          speaker: 'Bạn B',
          line: 'Khoan, mày đọc từ báo chính thống hay chỉ là clip giật gân câu view trên mạng vậy?',
        },
        {
          speaker: 'Bạn A',
          line: 'Thấy chia sẻ rầm rộ, quay clip khóc lóc chân thật lắm, cần gì kiểm tra nữa!',
        },
      ],
      keeperSpeaker: 'Người Gác Trạm 2 (Nguyễn Tân Hải Huy)',
      keeperVerdict:
        'Thực tế cơ quan công an xác nhận đó chỉ là màn kịch tự dàn dựng để đòi tiền gia đình và câu view. Một cú chạm thiếu đối chiếu nguồn tin đã biến người xem thành công cụ phát tán Vincible Ignorance.',
      consequence: 'Gây hoang mang dư luận và đối diện nguy cơ vi phạm quy định pháp luật về thông tin sai sự thật.',
    },
    rewindState: {
      priorityShift: 'Kiểm chứng nguồn tin chính thống trước mọi phản xạ cảm xúc',
      newBehaviorSummary:
        'Dừng tay trước nút Share, tra cứu thông tin xác nhận từ cổng thông tin cơ quan chức năng và báo chí chính thống.',
      rewoundDialogue: [
        {
          speaker: 'Bạn A',
          line: 'Khoan chia sẻ vội! Để mình kiểm tra xem báo chính thống có đưa tin chưa. Một nút "Share" thiếu kiểm chứng có thể gây hoang mang dư luận và vi phạm pháp luật.',
        },
      ],
      outcome: 'Chặn đứng mắt xích lan truyền tin giả ngay từ ngón tay của chính mình.',
    },
  },
  {
    id: 'vat-chung-05',
    number: '05',
    code: 'VC-05',
    dossier: 'life',
    dossierLabel: 'Hồ sơ Đời sống',
    title: 'Bản hợp đồng mù mờ',
    subtitle: 'Sập bẫy khóa học ngoại ngữ biến tướng đa cấp vì tâm lý sợ mất ưu đãi',
    setting: 'Quán cà phê tư vấn & Văn phòng lôi kéo đa cấp',
    hudSignal: 'Cấu trúc kim tự tháp hoa hồng ảo — Áp lực FOMO giảm 70%',
    cast: ['Người tìm khóa học (Phạm Khánh Hưng)', 'Kẻ mồi chào đa cấp (Huỳnh Phương Thế)'],
    ignoranceType: 'vincible',
    ignoranceName: 'Vincible Ignorance',
    ignoranceBadgeVi: 'Thiếu hiểu biết có thể vượt qua',
    blindState: {
      behaviorSummary:
        'Vì nôn nóng lấy bằng ra trường sớm và bị hấp dẫn bởi lời hứa giảm 70% học phí kèm hoa hồng chục triệu khi rủ thêm người, nạn nhân ký hợp đồng chuyển khoản ngay mà không tra cứu giấy phép hay đọc kỹ điều khoản.',
      dialogueExcerpt: [
        {
          speaker: 'Kẻ mồi chào',
          line: 'Chỉ cần đóng cọc giữ suất rồi giới thiệu bạn bè vào học là vừa học miễn phí, vừa có hoa hồng chục triệu mỗi tháng! Chần chừ là hết suất liền!',
        },
        {
          speaker: 'Người tìm khóa học',
          line: 'Dạ em chuyển khoản liền... (Vài tuần sau) Ủa anh ơi, sao vào đây không dạy tiếng Anh mà toàn bắt em lôi kéo người thân mua gói học giá trên trời vậy?',
        },
      ],
      keeperSpeaker: 'Người Gác Trạm 2 (Nguyễn Tân Hải Huy)',
      keeperVerdict:
        'Tin vào lời mật ngọt mà bỏ qua bước kiểm tra pháp lý, đánh giá độc lập và nội dung hợp đồng — một cái giá đắt khác của Vincible Ignorance.',
      consequence: 'Thiệt hại tài chính, mắc kẹt ràng buộc hợp đồng và tổn thương uy tín với người thân, bạn bè.',
    },
    rewindState: {
      priorityShift: 'Đặt kiểm tra pháp lý và tính minh bạch lên trên món hời bất thường',
      newBehaviorSummary:
        'Từ chối chuyển tiền gấp dưới áp lực hối thúc, chủ động về kiểm tra giấy phép đào tạo, đánh giá độc lập và từng điều khoản hợp đồng.',
      rewoundDialogue: [
        {
          speaker: 'Người tìm khóa học',
          line: 'Em sẽ về kiểm tra giấy phép hoạt động, đọc đánh giá độc lập và xem kỹ hợp đồng trước khi đóng tiền. Không có bữa trưa nào miễn phí cả!',
        },
      ],
      outcome: 'Bảo vệ an toàn tài chính cá nhân và tránh tiếp tay cho mô hình lôi kéo biến tướng.',
    },
  },
  {
    id: 'vat-chung-06',
    number: '06',
    code: 'VC-06',
    dossier: 'life',
    dossierLabel: 'Hồ sơ Đời sống',
    title: 'Ly nước rời tầm mắt',
    subtitle: 'Chủ quan buông lỏng cảnh giác trong cuộc vui và hệ lụy pháp lý nghiêm trọng',
    setting: 'Phòng tiệc tối ánh đèn mờ',
    hudSignal: 'Cảnh báo an toàn cá nhân: Đồ uống đã rời khỏi tầm kiểm soát',
    cast: ['Kẻ xấu (Phương Mạnh Hùng)', 'Nạn nhân (Phạm Khánh Hưng / Phương Mạnh Hùng ở Part 3B)'],
    ignoranceType: 'vincible',
    ignoranceName: 'Vincible Ignorance',
    ignoranceBadgeVi: 'Thiếu hiểu biết do chủ quan mất cảnh giác',
    blindState: {
      behaviorSummary:
        'Tin tưởng mù quáng vào đám đông tụ tập, uống cạn ly nước đã rời khỏi tầm mắt và bị kẻ xấu lén pha chất cấm, dẫn đến hậu quả nghiêm trọng khi lực lượng chức năng kiểm tra.',
      dialogueExcerpt: [
        {
          speaker: 'Nạn nhân',
          line: 'Cảm ơn mày! Toàn anh em bạn bè, có gì đâu mà lo, uống hết luôn! ... Các anh ơi em không biết gì hết, em chỉ uống nước ngọt thôi mà!',
        },
      ],
      keeperSpeaker: 'Người Gác Trạm 2 (Nguyễn Tân Hải Huy)',
      keeperVerdict:
        'Khoảnh khắc bị bỏ chất cấm bề ngoài giống Invincible Ignorance, nhưng đi chơi mà buông bỏ hoàn toàn sự cảnh giác với môi trường xung quanh chính là sự chủ quan của Vincible Ignorance. Pháp luật không miễn trừ trách nhiệm chỉ vì hai chữ "không biết".',
      consequence: 'Tổn hại trực tiếp sức khỏe, danh dự và đối mặt rủi ro pháp lý nặng nề.',
    },
    rewindState: {
      priorityShift: 'Đặt nguyên tắc an toàn bản thân lên trên sự cả nể trong cuộc vui',
      newBehaviorSummary:
        'Luôn chọn lọc môi trường và bạn đồng hành đáng tin cậy, tuyệt đối từ chối sử dụng đồ uống hay vật phẩm đã rời khỏi tầm quan sát của bản thân.',
      rewoundDialogue: [
        {
          speaker: 'Nhân vật tỉnh táo (Part 3B)',
          line: 'Đi chơi vui nhưng phải luôn giữ cảnh giác: chỉ đi cùng người đáng tin và không uống ly nước đã rời khỏi tầm mắt. Không thể lấy lý do "không biết" để mặc định mọi thứ đều an toàn.',
        },
      ],
      outcome: 'Chủ động dựng rào chắn bảo vệ sức khỏe và tương lai của chính mình.',
    },
  },
];
