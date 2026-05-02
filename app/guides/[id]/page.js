import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Bookmark,
  ChevronRight,
  Lightbulb,
  Share2
} from "lucide-react";
import { getGuideById, GUIDES } from "@/lib/guides-data";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const guide = getGuideById(id);
  if (!guide) return {};
  return {
    title: `${guide.title} | PetVibe VN`,
    description: guide.excerpt
  };
}

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ id: guide.id }));
}

export default async function GuideDetailPage({ params }) {
  const { id } = await params;
  const guide = getGuideById(id);
  if (!guide) notFound();

  return (
    <main className="pvgd-page wrap">
      <nav className="pvgd-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Trang chủ</Link>
        <ChevronRight size={15} />
        <Link href="/guides/">Kiến thức</Link>
        <ChevronRight size={15} />
        <span>{guide.category}</span>
      </nav>

      <header className="pvgd-head">
        <h1>{guide.title}</h1>
        <div className="pvgd-author">
          <img alt={guide.author} src={guide.authorAvatar} />
          <div>
            <p>{guide.author}</p>
            <small>{guide.publishedAt} • {guide.readTime}</small>
          </div>
        </div>
      </header>

      <div className="pvgd-hero">
        <img alt={guide.title} src={guide.heroImage} />
      </div>

      <section className="pvgd-layout">
        <aside className="pvgd-side">
          <div className="pvgd-toc">
            <h3>Nội dung bài viết</h3>
            <nav>
              {guide.toc.map((entry) => (
                <a key={entry.id} href={`#${entry.id}`}>{entry.label}</a>
              ))}
            </nav>
          </div>
          <div className="pvgd-share">
            <button type="button" aria-label="Chia sẻ"><Share2 size={18} /></button>
            <button type="button" aria-label="Lưu bài"><Bookmark size={18} /></button>
          </div>
        </aside>

        <article className="pvgd-content">
          <h2 id="intro">1. Giới thiệu</h2>
          <p>{guide.intro}</p>

          <h2 id="prep">2. Chuẩn bị những gì?</h2>
          <p>{guide.preparation}</p>
          <ul>
            {guide.preparationList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="pvgd-tip">
            <div><Lightbulb size={18} /></div>
            <div>
              <h4>Lời khuyên từ Chuyên gia</h4>
              <p>{guide.expertTip}</p>
            </div>
          </div>

          <h2 id="steps">3. Lộ trình 7 ngày huấn luyện</h2>
          {guide.trainingSteps.map((step) => (
            <section key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.content}</p>
            </section>
          ))}

          <div className="pvgd-product">
            <img alt={guide.recommendedProduct.title} src={guide.recommendedProduct.image} />
            <div>
              <span>Sản phẩm khuyên dùng</span>
              <h4>{guide.recommendedProduct.title}</h4>
              <p>{guide.recommendedProduct.text}</p>
              <Link href="/shop/accessories/">Mua ngay</Link>
            </div>
          </div>

          <h2 id="mistakes">4. Những sai lầm thường gặp</h2>
          <p>{guide.mistakes}</p>

          <h2 id="faq">5. Câu hỏi thường gặp</h2>
          {guide.faq.map((item) => (
            <section key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </section>
          ))}
        </article>
      </section>
    </main>
  );
}
