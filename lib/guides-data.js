const BASE_TOC = [
  { id: "intro", label: "1. Giới thiệu" },
  { id: "prep", label: "2. Chuẩn bị" },
  { id: "steps", label: "3. Các bước thực hiện" },
  { id: "mistakes", label: "4. Những sai lầm thường gặp" },
  { id: "faq", label: "5. Câu hỏi thường gặp" }
];

function makeGuide({
  id,
  category,
  title,
  excerpt,
  heroImage,
  intro,
  preparation,
  preparationList,
  expertTip,
  trainingSteps,
  product,
  mistakes,
  faq
}) {
  return {
    id,
    category,
    title,
    excerpt,
    author: "Dr. Mai Linh",
    publishedAt: "12 Tháng 10, 2023",
    readTime: "5 min read",
    authorAvatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuApCREAr3zmCKTRgdrYki0nXOh_72QI1KS7OiNqJy4xzObwCvXSI0xAXOKXRAc4er91Y7uQJhFmUszEKuZWRRFB4Vi0CcO5T60iN1TkDSCUIacQpwRKr3F5FYSfOEMFTpKiUOvfFdSUiBfASg9Z3RFI3KmXgv__FV4mnF0TIBm8DBKztPd-9tIU7r5zgJnC1FstERanS969k3jA4zfi4PxWzhmylvL8CDf3f9cx-AkTi3UsOMXwnoMKXC9KxWE09Iivv2cWDMrH_ac",
    heroImage,
    cardImage: heroImage,
    toc: BASE_TOC,
    intro,
    preparation,
    preparationList,
    expertTip,
    trainingSteps,
    recommendedProduct: product,
    mistakes,
    faq
  };
}

export const GUIDES = [
  makeGuide({
    id: "day-cho-di-ve-sinh-7-ngay",
    category: "Huấn luyện",
    title: "Hướng dẫn dạy chó đi vệ sinh đúng chỗ trong 7 ngày",
    excerpt:
      "Phương pháp huấn luyện tích cực, không bạo lực giúp cún cưng hình thành thói quen tốt một cách nhanh chóng.",
    heroImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAiTvA5X64RPm63EQ9dPrP1FmurVb-FyW_m0MKAD5f8R7LyttiI5XilSS_uw1ntjHTx0mZu8jBrTU2n9RVJhBDw5-NeejnIZjFmmX2yt_NwCEU9zPANrKPA1y86mvt8CHlotx-F71R5ZTIFCPNfCnuPL8p3d8F0elNtX9xpHFHkH76GLHEQ2Fgity_xm9U8z4xI754C4zwl2fMUlrDC1pNWFmap-78F0WhRLCFX3DEER8wJN-yxyTcDZZ28u1ZGa1-0EOgvMfs2MRM",
    intro:
      "Việc dạy cún cưng đi vệ sinh đúng chỗ luôn là một trong những thử thách đầu tiên và quan trọng nhất mà bất kỳ người nuôi chó nào cũng phải đối mặt.",
    preparation:
      "Trước khi bắt đầu, bạn cần chuẩn bị một không gian cụ thể và các dụng cụ hỗ trợ cần thiết.",
    preparationList: [
      "Khay vệ sinh hoặc tã lót (Pads) cho chó.",
      "Xịt hướng dẫn đi vệ sinh.",
      "Phần thưởng loại nhỏ.",
      "Dung dịch khử mùi chuyên dụng."
    ],
    expertTip:
      '"Chìa khóa thành công nằm ở lịch trình cố định: sau ngủ dậy, sau ăn và sau khi chơi." - Dr. Mai Linh',
    trainingSteps: [
      { title: "Ngày 1-2: Thiết lập thói quen", content: "Quan sát sát sao và đưa bé vào đúng vị trí ngay khi có dấu hiệu." },
      { title: "Ngày 3-5: Duy trì kỷ luật", content: "Không phạt khi sai, chỉ dọn mùi kỹ và củng cố hành vi đúng bằng thưởng." },
      { title: "Ngày 6-7: Củng cố thành quả", content: "Giảm dần giám sát nhưng giữ các mốc giờ quan trọng." }
    ],
    product: {
      title: "Combo Huấn Luyện Vệ Sinh PetVibe",
      text: "Xịt hướng dẫn + tã lót siêu thấm hút giúp rút ngắn thời gian huấn luyện.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDoealblry4TKgqi3WiFvikznADXpMCAjFAKr8N-4gQcKWobhcahUjqA3-jHbdZkacZWRtdcpGIsSxwgxerRLiq1HZ9JxkyUrN4Mescalzz-FWyHac7P9BSFuOVTUS4ZtruoFfH4jXRoD1ab-UXFw9WCH6PpgLkKlgWjX67F0BIvv1GJR2lRtgzzGaOLY3rZy35a9VoXVYvpNdOcH9mSwpZkyiheEsnSLb1GCR5uE7wDMDtajvXYOL-xDrNQKD8fDjTbXiVqzbL3y0"
    },
    mistakes:
      "Sai lầm phổ biến nhất là thay đổi lịch sinh hoạt liên tục và phản ứng tiêu cực khi cún đi sai chỗ.",
    faq: [
      { q: "Nếu chó con đi sai chỗ liên tục thì sao?", a: "Tăng tần suất đưa bé đến khu vực vệ sinh theo mốc sau ăn, ngủ và chơi." },
      { q: "Bao lâu thì bỏ tã lót?", a: "Khi tỷ lệ đúng ổn định trong 1-2 tuần, giảm dần diện tích tã." }
    ]
  }),
  makeGuide({
    id: "che-do-an-raw-cho-meo",
    category: "Dinh dưỡng",
    title: "Chế độ ăn raw cho mèo: Lợi và hại",
    excerpt:
      "Tìm hiểu phương pháp nuôi mèo bằng thịt sống và các lưu ý an toàn từ bác sĩ thú y.",
    heroImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuABfKzOMjH8DZYWxVbkJj-KIJRmuuj15u4yJDnzhaaR7ntHgmaxFL-VuSmnhoMYEevG7NbI3Wu8dD-KLLo5eQABx5rB8FGrFsf3VRNsYW9p3D8Pp8nusXLk32lvBdSbrZIcKmrsy1wArpr-QSGLTBfXya2ZkPXXtIkdsySmfnfltlnPlJR7efWUkWE7PVnWkdsyevWQfN0n4ScL2qnuCHRc0z-Y8kg6iTPIANaOv8DbBnKcmHrZXhKGGI6LYsg4foieaGk42eiFyQY",
    intro: "Raw feeding có thể cải thiện độ ngon miệng nhưng đòi hỏi kiểm soát vệ sinh và cân bằng vi chất.",
    preparation: "Bạn cần nguồn thịt đáng tin cậy, công thức khẩu phần rõ ràng và kế hoạch theo dõi tiêu hóa.",
    preparationList: ["Nguồn protein sạch.", "Thực đơn có bổ sung khoáng/vitamin.", "Hộp bảo quản lạnh.", "Lịch theo dõi cân nặng."],
    expertTip: '"Không áp dụng kiểu "ước lượng". Raw cần công thức chuẩn và theo dõi định kỳ." - Dr. Mai Linh',
    trainingSteps: [
      { title: "Tuần 1: Chuyển đổi nhẹ", content: "Trộn một phần nhỏ raw vào khẩu phần hiện tại để đánh giá đáp ứng." },
      { title: "Tuần 2: Cân bằng thành phần", content: "Bổ sung nội tạng và vi chất theo tỉ lệ phù hợp." },
      { title: "Tuần 3: Ổn định dài hạn", content: "Giữ lịch kiểm tra phân, cân nặng và điều chỉnh theo thể trạng." }
    ],
    product: {
      title: "Combo Cân Bằng Dinh Dưỡng Mèo",
      text: "Giúp bạn xây khẩu phần đầy đủ vi chất khi chuyển sang raw feeding.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAsqMhVKXeFYGl55CrSJzs3Jr9xaZNGQN6FLZLK4ASao4kzOd-CPYCLMliKmMuXUNgd883blVn2IZo2uNxSrZB6xXNc395tLnCRLTtOb7eB_e9TU0jtkm6zRjFvG9cfUUnEdpPecCI9BJrICBP2jvQvHXOJZa23EzXzkleyiLDB4htkatdOo7KHCE2dflCf2zSgCBFhWnHAgI_EDI9dgSX19PU50gOxGfrf6AuEu-sGXMJ24KzXgZ2aPrC5as7BXlBGkrBrjYOEUHQ"
    },
    mistakes: "Chuyển đổi quá nhanh hoặc không bổ sung vi chất là hai lỗi gây rối loạn tiêu hóa phổ biến.",
    faq: [
      { q: "Mèo con có ăn raw ngay được không?", a: "Có thể, nhưng cần kế hoạch và giám sát kỹ hơn bởi bác sĩ thú y." },
      { q: "Có cần xét nghiệm định kỳ?", a: "Nên kiểm tra định kỳ để đảm bảo chế độ ăn phù hợp lâu dài." }
    ]
  }),
  makeGuide({
    id: "lich-tiem-phong-cho-cho-meo",
    category: "Sức khỏe",
    title: "Lịch tiêm phòng tiêu chuẩn cho chó mèo",
    excerpt: "Cập nhật lịch vaccine các mũi quan trọng để bảo vệ thú cưng khỏi bệnh truyền nhiễm.",
    heroImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCoaYOYRkCe48xcYGYsoclPikOD4DWG9wUhob6Vg4UXpDz8mm93--nRbfO1dCSQbzDlNG_lZuzlXTU8LaUTm65A38QHlQY6o2u80WJ6UYZ73GeIgvDmQF1QiXX2-oqf75DBLo2-cOkMdev8T1nH9l2F58R07-2fMF4n0BDrRHXPxTU5e3VJ6jVq9GeS5iOc4n4kfUod26rLslQVT3vWyv-n0l5wJdBKL9EQaNKyH27jY86CpCIWP91Kop9S2ZghlMRnxvrpMRkW5rQ",
    intro: "Tiêm phòng đúng lịch là hàng rào bảo vệ quan trọng nhất cho chó mèo trong năm đầu đời.",
    preparation: "Chuẩn bị hồ sơ sức khỏe, mốc tuổi và kế hoạch tái khám rõ ràng.",
    preparationList: ["Sổ tiêm chủng.", "Cân nặng hiện tại.", "Lịch tái khám.", "Tư vấn bác sĩ trước mũi nhắc."],
    expertTip: '"Không dồn nhiều mũi ngoài khuyến cáo. Ưu tiên lịch đều và theo đúng độ tuổi." - Dr. Mai Linh',
    trainingSteps: [
      { title: "Giai đoạn 6-12 tuần", content: "Hoàn tất các mũi nền theo chỉ định của bác sĩ." },
      { title: "Giai đoạn 3-6 tháng", content: "Theo dõi phản ứng sau tiêm và bổ sung mũi nhắc cần thiết." },
      { title: "Từ 1 năm trở đi", content: "Duy trì lịch nhắc hàng năm hoặc theo phác đồ từng loại vaccine." }
    ],
    product: {
      title: "Sổ Tiêm Chủng PetVibe",
      text: "Theo dõi toàn bộ lịch tiêm, nhắc mũi và phản ứng sau tiêm trong một nơi.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBStxasGPmU7gEZCE_lVaJNILFAU-DONt2IiLxmQjp2Psq4Xlj5E2YHO_UjkpotAJFBPUlq6tT43j0aY9x6VpRCFmQzFn_tRWIqzoSaepMz-ARNNwXFJ8RfA4dZ8vg1EiRpe8aOB231vC6CoSCLu3CJwJo2Rp07bvqdixvEUCGOrAMvvdyLKKrLjrwBYHRxJRGOt2O97ZIyu0YTwdaQZfQlQ5xNf9Js51eWnwefHgo5iEhrS-krjGaX0jvbJaVHbduATI5BQIp-RyE"
    },
    mistakes: "Bỏ lỡ mũi nhắc và tự ý đổi lịch là nguyên nhân khiến hiệu quả bảo vệ giảm rõ rệt.",
    faq: [
      { q: "Lỡ quên lịch tiêm thì sao?", a: "Đưa bé đi khám sớm để bác sĩ thiết kế lịch bù phù hợp." },
      { q: "Sau tiêm có cần kiêng vận động?", a: "Nên nghỉ ngơi nhẹ 24-48h và theo dõi phản ứng tại nhà." }
    ]
  }),
  makeGuide({
    id: "bi-quyet-chai-long-tai-nha",
    category: "Mẹo vặt",
    title: "Bí quyết chải lông tại nhà như spa",
    excerpt: "Kỹ thuật chải lông đúng cách để giảm rụng lông và giữ bộ lông thú cưng luôn bóng mượt.",
    heroImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBStxasGPmU7gEZCE_lVaJNILFAU-DONt2IiLxmQjp2Psq4Xlj5E2YHO_UjkpotAJFBPUlq6tT43j0aY9x6VpRCFmQzFn_tRWIqzoSaepMz-ARNNwXFJ8RfA4dZ8vg1EiRpe8aOB231vC6CoSCLu3CJwJo2Rp07bvqdixvEUCGOrAMvvdyLKKrLjrwBYHRxJRGOt2O97ZIyu0YTwdaQZfQlQ5xNf9Js51eWnwefHgo5iEhrS-krjGaX0jvbJaVHbduATI5BQIp-RyE",
    intro: "Chải lông đúng kỹ thuật giúp giảm búi rối, hạn chế rụng lông và tăng chất lượng da lông.",
    preparation: "Chọn bàn chải phù hợp theo loại lông, chuẩn bị không gian yên tĩnh và phần thưởng.",
    preparationList: ["Lược slicker hoặc pin brush.", "Xịt dưỡng lông.", "Khăn mềm.", "Snack thưởng."],
    expertTip: '"Thời lượng ngắn nhưng đều đặn mỗi ngày hiệu quả hơn một buổi chải dài mỗi tuần." - Dr. Mai Linh',
    trainingSteps: [
      { title: "Bước 1: Làm quen", content: "Cho thú cưng ngửi dụng cụ trước khi bắt đầu chải." },
      { title: "Bước 2: Chải theo lớp", content: "Chải từ ngoài vào trong, theo chiều lông và chia vùng nhỏ." },
      { title: "Bước 3: Củng cố", content: "Kết thúc bằng thưởng để tạo liên kết tích cực." }
    ],
    product: {
      title: "Bộ Grooming Cơ Bản PetVibe",
      text: "Bộ dụng cụ chải lông tại nhà phù hợp cho cả chó và mèo lông ngắn/lông dài.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAsqMhVKXeFYGl55CrSJzs3Jr9xaZNGQN6FLZLK4ASao4kzOd-CPYCLMliKmMuXUNgd883blVn2IZo2uNxSrZB6xXNc395tLnCRLTtOb7eB_e9TU0jtkm6zRjFvG9cfUUnEdpPecCI9BJrICBP2jvQvHXOJZa23EzXzkleyiLDB4htkatdOo7KHCE2dflCf2zSgCBFhWnHAgI_EDI9dgSX19PU50gOxGfrf6AuEu-sGXMJ24KzXgZ2aPrC5as7BXlBGkrBrjYOEUHQ"
    },
    mistakes: "Chải quá mạnh hoặc chải khi lông khô rối nặng dễ gây đau và tạo phản xạ né tránh.",
    faq: [
      { q: "Mỗi tuần chải bao nhiêu lần?", a: "Tùy loại lông, thường 3-7 lần/tuần với thời lượng ngắn." },
      { q: "Có cần tắm trước khi chải?", a: "Không bắt buộc, nhưng nên làm ẩm nhẹ hoặc xịt dưỡng khi lông quá khô." }
    ]
  })
];

export function getGuideById(id) {
  return GUIDES.find((guide) => guide.id === id) || null;
}
