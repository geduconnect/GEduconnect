import { useEffect, useState } from "react";
import api from "../api/api";
import BlogCard from "./BlogCard";

const BlogsCarousel = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ================= FETCH BLOGS ================= */
  const fetchBlogs = async () => {
    try {
      setLoading(true);

      const res = await api.get("/public/blogs");

      const filtered = (res.data || [])
        .filter(
          (b) =>
            b.is_active === 1 &&
            b.status === "published"
        )
        .sort((a, b) => {
          // Featured first
          if (b.featured !== a.featured) {
            return b.featured - a.featured;
          }

          // Then sort_order
          return (a.sort_order || 0) - (b.sort_order || 0);
        });

      setBlogs(filtered);
      setError(null);
    } catch (err) {
      console.error("Error loading blogs:", err);
      setError("Failed to load blogs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  if (loading) {
    return (
      <section className="row-section blog-section">
        <div className="container">
          <p>Loading blogs...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="row-section blog-section">
        <div className="container">
          <p>{error}</p>
        </div>
      </section>
    );
  }

  if (!blogs.length) return null;

  return (
    <section className="row-section blog-section">
      <div className="container">
        <div className="blog-wrapper">

          <div className="section-header">
            <h2 className="page-title">Our Blog & Insights</h2>
            <p>Latest updates from G Educonnect</p>
          </div>

          <div className="blog-grid">
            {blogs.slice(0, 3).map((blog) => (
              <BlogCard
                key={blog.id}
                title={blog.title}
                slug={blog.slug}
                excerpt={blog.excerpt}
                image_url={blog.image_url}
                category={blog.category}
                reading_time={blog.reading_time}
                author_name={blog.author_name}
                published_at={blog.published_at}
                created_at={blog.created_at}
                featured={blog.featured}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default BlogsCarousel;
