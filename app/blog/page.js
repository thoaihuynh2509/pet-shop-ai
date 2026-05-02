import Link from "next/link";
import { Search, Tag, Mail } from "lucide-react";
import { BLOG_POSTS } from "@/lib/blog-data";

export const metadata = {
  title: "Blog | PetVibe VN",
  description: "Blog review và hướng dẫn chăm sóc thú cưng tại Việt Nam."
};

export default function BlogIndexPage() {
  const featuredPost = BLOG_POSTS[0];
  const categories = ["Tất cả", ...new Set(BLOG_POSTS.map((post) => post.category))];
  const postCards = [
    ...BLOG_POSTS.map((post) => ({
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      image: post.coverImage,
      category: post.category,
      author: post.author,
      updatedAt: post.updatedAt
    })),
    ...featuredPost.products.map((product, index) => ({
      id: `${featuredPost.id}-product-${index}`,
      title: product.name,
      excerpt: product.summary,
      image: product.image,
      category: "Review sản phẩm",
      author: "Vet. Tuan",
      updatedAt: `Top ${index + 1}`
    })),
    ...featuredPost.sections.map((section, index) => ({
      id: `${featuredPost.id}-section-${index}`,
      title: section.heading,
      excerpt: section.paragraphs[0],
      image: featuredPost.coverImage,
      category: "Câu chuyện cộng đồng",
      author: featuredPost.author,
      updatedAt: featuredPost.updatedAt
    }))
  ].slice(0, 6);

  return (
    <main className="wrap blog-index-page">
      <section className="blog-top-grid">
        <article className="blog-featured">
          <img src={featuredPost.coverImage} alt={featuredPost.title} className="blog-featured-image" />
          <div className="blog-featured-overlay" />
          <div className="blog-featured-content">
            <span className="blog-chip is-featured">{featuredPost.category}</span>
            <h1>{featuredPost.title}</h1>
            <p>{featuredPost.excerpt}</p>
            <div className="blog-featured-meta">
              <span>{featuredPost.author}</span>
              <span>{featuredPost.updatedAt}</span>
            </div>
          </div>
        </article>

        <aside className="blog-top-side">
          <div className="blog-side-card">
            <h2>Tìm trong blog</h2>
            <div className="blog-search-wrap">
              <Search aria-hidden size={18} />
              <input type="text" placeholder="Search topics, breeds, advice..." />
            </div>
          </div>

          <div className="blog-side-card">
            <h3>Trending Now</h3>
            <ol className="blog-trending-list">
              {postCards.slice(0, 3).map((post, index) => (
                <li key={post.id}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <Link href={`/blog/${featuredPost.id}`}>{post.title}</Link>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </section>

      <section className="blog-filter-row" aria-label="Bộ lọc">
        {categories.map((category, index) => (
          <button key={category} className={`blog-filter-chip ${index === 0 ? "is-active" : ""}`} type="button">
            {category}
          </button>
        ))}
      </section>

      <section className="blog-main-grid">
        <div className="blog-post-grid" aria-label="Danh sách bài viết">
          {postCards.map((post) => (
            <article key={post.id} className="blog-post-card">
              <Link
                href={`/blog/${featuredPost.id}`}
                className="blog-post-image-link"
                aria-label={`Đọc bài: ${post.title}`}
              >
                <img src={post.image} alt={post.title} className="blog-post-image" />
              </Link>

              <div className="blog-post-body">
                <span className="blog-chip">{post.category}</span>
                <h3>
                  <Link href={`/blog/${featuredPost.id}`}>{post.title}</Link>
                </h3>
                <p>{post.excerpt}</p>
                <footer className="blog-post-footer">
                  <small>{post.author}</small>
                  <small>{post.updatedAt}</small>
                </footer>
              </div>
            </article>
          ))}
        </div>

        <aside className="blog-lower-side">
          <div className="blog-side-card">
            <h3>
              <Tag aria-hidden size={18} />
              Popular Tags
            </h3>
            <div className="blog-tags">
              {["#PetHealth", "#DogTraining", "#CatNutrition", "#PuppyCare", "#SeniorPets"].map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>

          <div className="blog-newsletter">
            <Mail aria-hidden size={34} />
            <h3>Join the Pack</h3>
            <p>Nhận tips chăm sóc thú cưng và cập nhật bài viết mới mỗi tuần.</p>
            <form>
              <input type="email" placeholder="Your email address" />
              <button type="button">Subscribe Now</button>
            </form>
          </div>
        </aside>
      </section>

      <div className="blog-load-more">
        <button type="button">Load More Posts</button>
      </div>
    </main>
  );
}
