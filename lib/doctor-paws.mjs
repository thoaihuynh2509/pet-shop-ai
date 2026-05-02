const EMERGENCY_PATTERNS = [
  "khó thở",
  "co giật",
  "bất tỉnh",
  "nôn ra máu",
  "đi ngoài ra máu",
  "sốt cao",
  "không đứng dậy",
  "liệt"
];

const RESPONSE_PRESETS = [
  {
    category: "appetite",
    keywords: ["bỏ ăn", "biếng ăn", "không ăn", "chán ăn"],
    summary:
      "Tình trạng bỏ ăn thường gặp khi bé bị stress, đổi món đột ngột hoặc khó chịu nhẹ ở tiêu hóa.",
    actions: [
      "Thử hâm ấm thức ăn ướt hoặc pate để tăng mùi hấp dẫn.",
      "Theo dõi lượng nước uống và đảm bảo bé vẫn đi tiểu bình thường.",
      "Không đổi liên tục nhiều loại thức ăn trong cùng một ngày."
    ],
    followUps: [
      "Bé bỏ ăn bao lâu rồi?",
      "Ngoài bỏ ăn, bé có nôn hoặc tiêu chảy không?",
      "Bạn muốn mình gợi ý khẩu phần dễ ăn cho 24 giờ tới không?"
    ]
  },
  {
    category: "cold-weather",
    keywords: ["lười vận động", "trời lạnh", "nằm nhiều", "uể oải", "mệt"],
    summary:
      "Nếu thời tiết lạnh hoặc mưa, nhiều bé sẽ giảm vận động và thích nằm yên hơn bình thường.",
    actions: [
      "Giữ chỗ ngủ ấm và khô, thêm mền mỏng hoặc đệm cách nền lạnh.",
      "Khuyến khích bé uống nước ấm nhẹ và vận động ngắn trong nhà.",
      "Theo dõi xem bé có run, bỏ ăn hoặc thở nhanh hơn bình thường không."
    ],
    followUps: [
      "Bé có còn ăn uống bình thường không?",
      "Bạn muốn mình gợi ý checklist theo dõi 1 ngày trời lạnh không?",
      "Có cần mình chuyển sang khuyến nghị bổ sung dinh dưỡng hỗ trợ không?"
    ]
  },
  {
    category: "digestive",
    keywords: ["tiêu chảy", "nôn", "ói", "phân lỏng", "đau bụng"],
    summary:
      "Rối loạn tiêu hóa nhẹ thường liên quan đến thức ăn mới, ăn quá nhanh hoặc đồ ăn không phù hợp.",
    actions: [
      "Tạm ngưng đồ ăn vặt và ưu tiên khẩu phần dễ tiêu trong 12-24 giờ.",
      "Chia nhỏ bữa và theo dõi mức độ mất nước qua lợi khô hoặc mệt lả.",
      "Nếu nôn lặp lại nhiều lần hoặc có máu, cần đưa đi khám sớm."
    ],
    followUps: [
      "Triệu chứng bắt đầu từ khi nào?",
      "Bé có uống nước được không?",
      "Bạn muốn mình gợi ý thực đơn hồi phục nhẹ cho đường ruột không?"
    ]
  },
  {
    category: "skin",
    keywords: ["ngứa", "rụng lông", "gãi", "mẩn đỏ", "da"],
    summary:
      "Các vấn đề da lông thường liên quan đến ký sinh trùng, độ ẩm cao hoặc sản phẩm vệ sinh chưa phù hợp.",
    actions: [
      "Kiểm tra vùng da đỏ, ve rận hoặc mảng ẩm quanh tai, cổ và kẽ chân.",
      "Tạm dừng sản phẩm mới nếu triệu chứng xuất hiện ngay sau khi dùng.",
      "Giữ lông và da khô thoáng, tránh tắm quá dày trong vài ngày."
    ],
    followUps: [
      "Bé có gãi nhiều ở một vị trí cố định không?",
      "Bạn có vừa đổi sữa tắm hoặc thức ăn mới không?",
      "Muốn mình gợi ý routine chăm da lông dịu nhẹ không?"
    ]
  },
  {
    category: "vaccination",
    keywords: ["tiêm", "vaccine", "nhắc lại", "phòng bệnh"],
    summary:
      "Lịch vaccine nên bám theo tuổi, môi trường sống và tiền sử tiêm trước đó của bé.",
    actions: [
      "Kiểm tra lại mũi gần nhất và thời điểm bác sĩ hẹn nhắc lại.",
      "Nếu bé vừa đổi phòng khám, nên tổng hợp lại sổ tiêm trước khi đặt lịch mới.",
      "Sau tiêm cần theo dõi ăn uống, chỗ tiêm và mức năng lượng trong 24 giờ."
    ],
    followUps: [
      "Bé là chó hay mèo, và đang ở độ tuổi nào?",
      "Bạn muốn mình gợi ý checklist trước ngày tiêm không?",
      "Có cần mình chuyển qua flow đặt lịch dịch vụ không?"
    ]
  }
];

function normalizeQuestion(question) {
  return String(question || "")
    .trim()
    .toLowerCase()
    .normalize("NFC");
}

function hasAnyKeyword(question, keywords) {
  return keywords.some((keyword) => question.includes(keyword));
}

function buildDefaultPreset() {
  return {
    category: "general",
    summary:
      "Mình có thể hỗ trợ theo dõi triệu chứng, dinh dưỡng, lịch tiêm và routine chăm sóc hằng ngày cho bé.",
    actions: [
      "Mô tả rõ hơn biểu hiện bạn đang thấy ở bé trong 24-48 giờ gần đây.",
      "Cho biết thêm độ tuổi, giống và việc ăn uống/vận động có thay đổi không.",
      "Nếu có dấu hiệu khẩn cấp, nên ưu tiên liên hệ bác sĩ thú y trực tiếp."
    ],
    followUps: [
      "Bé đang gặp vấn đề gì rõ nhất lúc này?",
      "Bạn muốn hỏi về sức khỏe, ăn uống hay hành vi?",
      "Có cần mình gợi ý bước theo dõi tại nhà trước không?"
    ]
  };
}

export function createDoctorPawsReply(question) {
  const normalized = normalizeQuestion(question);
  const preset =
    RESPONSE_PRESETS.find((item) => hasAnyKeyword(normalized, item.keywords)) ||
    buildDefaultPreset();
  const urgent = hasAnyKeyword(normalized, EMERGENCY_PATTERNS);

  const intro = urgent
    ? "Mình thấy trong mô tả có dấu hiệu cần ưu tiên an toàn trước."
    : "Mình đọc mô tả của bạn rồi, đây là hướng xử lý đầu tiên nên làm.";

  const answer = [
    intro,
    preset.summary,
    "Bạn có thể làm ngay:",
    ...preset.actions.map((item, index) => `${index + 1}. ${item}`),
    urgent
      ? "Nếu bé có khó thở, co giật, nôn ra máu hoặc không đứng dậy được, hãy đưa đi bác sĩ thú y ngay."
      : "Nếu triệu chứng nặng lên, kéo dài hơn 24-48 giờ hoặc kèm bỏ ăn rõ rệt, nên cho bé đi khám sớm."
  ].join("\n");

  return {
    category: preset.category,
    urgent,
    answer,
    followUps: preset.followUps,
    disclaimer:
      "Thông tin này chỉ để hỗ trợ theo dõi ban đầu, không thay thế chẩn đoán thú y trực tiếp."
  };
}
