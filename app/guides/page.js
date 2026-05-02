import Link from "next/link";
import {
  ArrowRight,
  Mail,
  TrendingUp
} from "lucide-react";
import { GUIDES } from "@/lib/guides-data";

export const metadata = {
  title: "Cẩm nang kiến thức | PetVibe VN",
  description: "Cẩm nang và kiến thức chăm sóc thú cưng được kiểm chứng bởi chuyên gia."
};

const TOPICS = ["#PateMèo", "#TẩyGiun", "#ChóCorgi", "#SpaThúCưng", "#DinhDưỡng"];

export default function GuidesPage() {
  const [featuredGuide, ...guideCards] = GUIDES;

  return (
    <main className="pvguides-page wrap">
      <section className="pvguides-hero">
        <h1>Cẩm nang &amp; Kiến thức chăm sóc thú cưng</h1>
        <p>Những lời khuyên hữu ích, được kiểm chứng bởi chuyên gia, giúp bạn mang lại cuộc sống tốt nhất cho người bạn nhỏ của mình.</p>
      </section>

      <section className="pvguides-featured">
        <img alt={featuredGuide.title} src={featuredGuide.heroImage} />
        <div className="pvguides-featured-copy">
          <span>Featured Guide</span>
          <h2>{featuredGuide.title}</h2>
          <p>{featuredGuide.excerpt}</p>
          <Link href={`/guides/${featuredGuide.id}`} className="pvguides-link">Read more <ArrowRight size={16} /></Link>
        </div>
      </section>

      <div className="pvguides-tabs">
        <button type="button" className="is-active">Tất cả</button>
        <button type="button">Dinh dưỡng</button>
        <button type="button">Huấn luyện</button>
        <button type="button">Sức khỏe</button>
        <button type="button">Mẹo vặt</button>
      </div>

      <section className="pvguides-layout">
        <div>
          <h3>Kiến thức mới nhất</h3>
          <div className="pvguides-grid">
            {guideCards.map((item) => (
              <article key={item.title} className="pvguides-card">
                <img alt={item.title} src={item.cardImage} />
                <div className="pvguides-card-copy">
                  <span>{item.category}</span>
                  <h4>{item.title}</h4>
                  <p>{item.excerpt}</p>
                  <Link href={`/guides/${item.id}`} className="pvguides-link">Read more <ArrowRight size={16} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="pvguides-sidebar">
          <div className="pvguides-panel">
            <h3><TrendingUp size={18} /> Chủ đề phổ biến</h3>
            <div className="pvguides-tags">
              {TOPICS.map((tag) => (
                <Link key={tag} href="/blog/">{tag}</Link>
              ))}
            </div>
          </div>

          <div className="pvguides-newsletter">
            <Mail size={38} />
            <h3>Nhận cẩm nang miễn phí</h3>
            <p>Đăng ký email để nhận ngay eBook "Cẩm nang chăm sóc thú cưng 365 ngày" từ chuyên gia.</p>
            <form action="/publish/">
              <input type="email" placeholder="Email của bạn..." />
              <button type="submit">Đăng ký ngay</button>
            </form>
          </div>

          <Link href="/shop/" className="pvguides-mini-banner">
            <img alt="Hạt Dinh Dưỡng Cao Cấp" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsqMhVKXeFYGl55CrSJzs3Jr9xaZNGQN6FLZLK4ASao4kzOd-CPYCLMliKmMuXUNgd883blVn2IZo2uNxSrZB6xXNc395tLnCRLTtOb7eB_e9TU0jtkm6zRjFvG9cfUUnEdpPecCI9BJrICBP2jvQvHXOJZa23EzXzkleyiLDB4htkatdOo7KHCE2dflCf2zSgCBFhWnHAgI_EDI9dgSX19PU50gOxGfrf6AuEu-sGXMJ24KzXgZ2aPrC5as7BXlBGkrBrjYOEUHQ" />
            <div className="pvguides-mini-copy">
              <span>Khuyên dùng</span>
              <h4>Hạt Dinh Dưỡng Cao Cấp</h4>
              <p>Bảo vệ hệ tiêu hóa, dưỡng lông bóng mượt.</p>
            </div>
          </Link>
        </aside>
      </section>

    </main>
  );
}
