import React from "react";
import { Link } from "react-router-dom";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

const BlogCard = ({
  title,
  slug,
  excerpt,
  image_url,

  published_at,
  created_at,

}) => {

  const getImageUrl = (url) => {
    if (!url) return "/default-blog.jpg";
    return `${BASE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  const getDisplayDate = () => {
    const date = published_at || created_at;
    if (!date) return "";
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="blog-card">
      <Link to={`/blog/${slug}`} className="blog-link">

        <div className="blog-image-wrapper">
          <img
            src={getImageUrl(image_url)}
            alt={title}
            className="blog-card-image"
          />

          {/* {Number(featured) === 1 && (
            <span className="featured-badge">
              Featured
            </span>
          )} */}
        </div>

        <div className="blog-card-content">

          {/* {category && (
            <span className="blog-category">
              {category}
            </span>
          )} */}

          <small className="blog-meta">
            {getDisplayDate()}
            {/* {reading_time && ` • ${reading_time}`} */}
          </small>

          {/* {author_name && (
            <div className="blog-author">
              By {author_name}
            </div>
          )} */}

          <h3>{title}</h3>

          {excerpt && <p>{excerpt}</p>}

          <span className="read-btn">
            Read More →
          </span>

        </div>

      </Link>
    </div>
  );
};

export default BlogCard;
