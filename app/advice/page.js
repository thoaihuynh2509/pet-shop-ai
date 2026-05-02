import Link from "next/link";
import AdvicePromptPanel from "./AdvicePromptPanel";
import { FiArrowRight } from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";
import { LuHeartPulse, LuMessagesSquare, LuPawPrint } from "react-icons/lu";
import { MdOutlineRestaurant, MdOutlineSchool } from "react-icons/md";

export const metadata = {
  title: "Góc Tư Vấn | PetVibe VN",
  description: "Hỏi Bác sĩ Paws, khám phá các chủ đề sức khỏe, dinh dưỡng và huấn luyện cho thú cưng tại Việt Nam."
};

const KNOWLEDGE_AREAS = [
  {
    title: "Dinh dưỡng",
    description: "Khẩu phần, treats và thực đơn cân bằng cho từng giai đoạn phát triển.",
    href: "/dinh-duong/",
    icon: MdOutlineRestaurant,
    tone: "is-warm"
  },
  {
    title: "Huấn luyện",
    description: "Thói quen tốt, xử lý hành vi và cách dạy pet nhẹ nhàng hơn mỗi ngày.",
    href: "/huan-luyen/",
    icon: MdOutlineSchool,
    tone: "is-cool"
  },
  {
    title: "Sức khỏe",
    description: "Dấu hiệu cần theo dõi, chăm sóc tại nhà và khi nào nên gặp bác sĩ thú y.",
    href: "/suc-khoe/",
    icon: LuHeartPulse,
    tone: "is-danger"
  },
  {
    title: "Phụ kiện",
    description: "Đồ dùng nên có, mẹo chọn mua và các thiết bị giúp pet sống thoải mái hơn.",
    href: "/phu-kien/",
    icon: LuPawPrint,
    tone: "is-earth"
  }
];

const COMMON_QUERIES = [
  {
    question: "Bao lâu nên tắm cho Golden Retriever?",
    answer:
      "Với Golden Retriever, khoảng 6 đến 8 tuần một lần thường là hợp lý nếu bé không quá bẩn. Quan trọng hơn là chải lông đều để tránh bết và rối."
  },
  {
    question: "Mèo nhà mình chê chiếc ổ mới mua khá đắt.",
    answer:
      "Đây là phản ứng rất thường gặp. Hãy đặt ổ ở nơi ấm, cao và quen mùi, hoặc thêm một chiếc áo cũ của bạn để mèo cảm thấy an toàn hơn."
  }
];

export default function AdvicePage() {
  return (
    <main className="wrap advice-page">
      <section className="advice-hero">
        <div className="advice-hero-shell">
          <div className="advice-hero-badge">
            <HiOutlineSparkles aria-hidden="true" />
            <span>AI-powered pet advice</span>
          </div>
          <h1>Góc Tư Vấn cùng Bác sĩ Paws</h1>
          <p>
            Nhận gợi ý nhanh, giàu ngữ cảnh cho thú cưng của bạn, rồi đi sâu hơn vào đúng chủ đề kiến thức đang cần:
            dinh dưỡng, huấn luyện, sức khỏe và phụ kiện.
          </p>
          <AdvicePromptPanel />
        </div>
      </section>

      <section className="advice-section">
        <div className="advice-section-head">
          <h2>Khám phá theo chủ đề</h2>
          <p>Đi thẳng tới đúng mảng kiến thức thay vì phải duyệt nội dung dàn trải.</p>
        </div>
        <div className="advice-grid">
          {KNOWLEDGE_AREAS.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.title} href={item.href} className="advice-topic-card">
                <div className={`advice-topic-icon ${item.tone}`}>
                  <Icon aria-hidden="true" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="advice-inline-link">
                  Xem chủ đề
                  <FiArrowRight aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="advice-section">
        <div className="advice-section-head">
          <h2>Câu hỏi phổ biến</h2>
          <p>Một vài tình huống quen thuộc để bạn hình dung cách Bác sĩ Paws phản hồi.</p>
        </div>
        <div className="advice-query-grid">
          {COMMON_QUERIES.map((item) => (
            <article key={item.question} className="advice-query-card">
              <div className="advice-query-row">
                <div className="advice-query-avatar is-user">
                  <LuMessagesSquare aria-hidden="true" />
                </div>
                <div className="advice-query-bubble is-user">
                  <p>{item.question}</p>
                </div>
              </div>
              <div className="advice-query-row is-reverse">
                <div className="advice-query-avatar is-ai">
                  <HiOutlineSparkles aria-hidden="true" />
                </div>
                <div className="advice-query-bubble is-ai">
                  <p>{item.answer}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="advice-resource-band">
        <div>
          <small>Đi sâu hơn sau bước tư vấn nhanh</small>
          <strong>Guides, blog và review vẫn được giữ nguyên để đào sâu sau khi bạn đã xác định đúng vấn đề.</strong>
        </div>
        <div className="advice-resource-links">
          {[
            { href: "/guides/", label: "Cẩm nang" },
            { href: "/blog/", label: "Blog" },
            { href: "/review/", label: "Review" }
          ].map((item) => (
            <Link key={item.href} href={item.href}>
              <span>{item.label}</span>
              <FiArrowRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
