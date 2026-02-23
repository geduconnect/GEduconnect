import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/api";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const SingleBlog = () => {
  const { slug } = useParams();

  const [blog, setBlog] = useState(null);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  /* ================= IMAGE HELPER ================= */
  const getImageUrl = (url) => {
    if (!url) return "/default-blog.jpg";
    return `${BASE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  /* ================= DATE HELPER ================= */
  const getDisplayDate = (b) => {
    const date = b.published_at || b.created_at;
    if (!date) return "";
    return new Date(date).toLocaleDateString();
  };

  /* ================= LOAD BLOG ================= */
  const fetchBlog = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/public/blogs/${slug}`);

      const blogData = res.data.blog || res.data;

      // Only allow published blogs
      if (
        blogData.status !== "published" ||
        blogData.is_active !== 1
      ) {
        setNotFound(true);
        return;
      }

      setBlog(blogData);
      setNotFound(false);
    } catch (err) {
      console.error("Error loading blog:", err);

      if (err.response?.status === 404) {
        setNotFound(true);
      }
    } finally {
      setLoading(false);
    }
  };

  /* ================= LOAD RECENT ================= */
  const fetchRecentBlogs = async () => {
    try {
      const res = await api.get("/public/blogs");

      const filtered = (res.data || [])
        .filter(
          (b) =>
            b.slug !== slug &&
            b.is_active === 1 &&
            b.status === "published"
        )
        .sort((a, b) => {
          if (b.featured !== a.featured) {
            return b.featured - a.featured;
          }
          return (a.sort_order || 0) - (b.sort_order || 0);
        });

      setRecentBlogs(filtered.slice(0, 3));
    } catch (err) {
      console.error("Error loading recent blogs:", err);
    }
  };

  useEffect(() => {
    fetchBlog();
    fetchRecentBlogs();
  }, [slug]);

  /* ================= STATES ================= */

  if (loading) {
    return (
      <div className="container" style={{ padding: "60px 0" }}>
        Loading...
      </div>
    );
  }

  if (notFound || !blog) {
    return (
      <div className="container" style={{ padding: "60px 0" }}>
        <h2>Blog Not Found</h2>
        <Link to="/blog" className="back-btn">
  ← Back to Blog
</Link>
      </div>
    );
  }

  /* ================= TEMPLATE ================= */

  return (
    <section className="row-section blog-section">
      <div className="container">
        <div className="blog-layout">

          {/* LEFT CONTENT */}
          <div className="blog-content">

            {/* HERO */}
            <div className="blog-hero">
              <img
                src={getImageUrl(blog.image_url)}
                alt={blog.title}
              />

              <div className="blog-hero-text">
                {blog.category && (
                  <span className="blog-category">
                    {blog.category}
                  </span>
                )}

                <h1>{blog.title}</h1>


              </div>
            </div>

            {/* ARTICLE */}
            <div className="blog-article">
              <small className="blog-meta">
                {getDisplayDate(blog)}
                {blog.reading_time && ` • ${blog.reading_time}`}
                {blog.author_name && ` • By ${blog.author_name}`}
              </small>
              {/* TAGS */}
              {blog.tags && (
                <div className="blog-tags">
                  {blog.tags.split(",").map((tag, index) => (
                    <span key={index} className="blog-tag">
                      {tag.trim()}
                    </span>
                  ))}
                </div>
              )}

              {/* CONTENT (HTML Supported) */}
              <div
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />

              {/* NAVIGATION */}
              <div className="blog-nav">
                <Link to="/blog" className="prev-post">
                  ← Back to Blog
                </Link>
              </div>

            </div>
          </div>

          {/* SIDEBAR */}
          <aside className="blog-sidebar">

            {recentBlogs.map((item) => (
              <div key={item.id} className="sidebar-card">

                <img
                  src={getImageUrl(item.image_url)}
                  alt={item.title}
                />

                <h4>{item.title}</h4>

                <small>
                  {getDisplayDate(item)}
                </small>

                <Link to={`/blogs/${item.slug}`}>
                  Read More →
                </Link>

              </div>
            ))}

          </aside>

        </div>
      </div>
    </section>
  );
};

export default SingleBlog;
