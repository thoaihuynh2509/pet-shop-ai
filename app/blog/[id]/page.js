import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostById, BLOG_POSTS } from "@/lib/blog-data";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const post = getBlogPostById(id);
  if (!post) return {};
  return {
    title: `${post.title} | PetVibe VN`,
    description: post.excerpt
  };
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ id: post.id }));
}

function StarRow({ ratingText }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span style={{ color: "#c65f16", fontWeight: 700 }}>★ ★ ★ ★ ☆</span>
      <span style={{ color: "#5b6472", fontSize: 14 }}>{ratingText}</span>
    </div>
  );
}

export default async function BlogDetailPage({ params }) {
  const { id } = await params;
  const post = getBlogPostById(id);
  if (!post) notFound();

  return (
    <main className="wrap" style={{ paddingTop: 112, paddingBottom: 64 }}>
      <nav style={{ fontSize: 13, marginBottom: 16, color: "#5b6472" }} aria-label="Breadcrumb">
        <Link href="/">Trang chủ</Link> / <Link href="/blog">Blog</Link> / {post.title}
      </nav>

      <section className="card" style={{ marginBottom: 20 }}>
        <p className="kicker">{post.category}</p>
        <h1 style={{ marginTop: 0 }}>{post.title}</h1>
        <p>{post.excerpt}</p>
        <p style={{ marginBottom: 0 }}>
          <strong>{post.author}</strong> • {post.updatedAt}
        </p>
      </section>

      <section className="card" style={{ marginBottom: 20 }}>
        <h2 style={{ marginTop: 0 }}>Tóm tắt nhanh</h2>
        <ul style={{ marginBottom: 0 }}>
          {post.quickVerdict.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section style={{ display: "grid", gap: 16, marginBottom: 20 }}>
        {post.products.map((product) => (
          <article key={product.name} className="card">
            <p className="kicker">{product.rank}</p>
            <h3 style={{ marginTop: 0 }}>{product.name}</h3>
            <StarRow ratingText={`${product.rating} từ ${product.votes}`} />
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                borderRadius: 12,
                aspectRatio: "16 / 9",
                objectFit: "cover",
                marginTop: 12,
                marginBottom: 12
              }}
            />
            <p>{product.summary}</p>
            <p>
              <strong>Giá tham khảo:</strong> {product.price}
            </p>
            <p style={{ marginBottom: 4 }}><strong>Ưu điểm</strong></p>
            <ul>
              {product.pros.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p style={{ marginBottom: 4 }}><strong>Nhược điểm</strong></p>
            <ul style={{ marginBottom: 0 }}>
              {product.cons.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {post.sections.map((section) => (
        <section key={section.heading} className="card" style={{ marginBottom: 16 }}>
          <h2 style={{ marginTop: 0 }}>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      ))}
    </main>
  );
}
