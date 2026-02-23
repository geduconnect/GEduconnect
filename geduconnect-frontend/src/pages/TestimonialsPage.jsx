import { useEffect, useState } from "react";
import api from "../api/api";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const BASE_URL = API_BASE.replace("/api", "");

const getImageUrl = (path) => {
  if (!path) return "";
  return `${BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
};

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState([]);
  const [pageContent, setPageContent] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const [testRes, pageRes] = await Promise.all([
        api.get("/public/testimonials"),
        api.get("/public/testimonials-page")
      ]);

      setTestimonials(testRes.data || []);
      setPageContent(pageRes.data || {});
    } catch (err) {
      console.error("Error loading testimonials page:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container text-center" style={{ padding: "80px 0" }}>
        Loading...
      </div>
    );
  }

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <div
        className="about-new"
        style={
          pageContent.hero_image_url
            ? {
                backgroundImage: `url(${getImageUrl(
                  pageContent.hero_image_url
                )})`,
                backgroundSize: "cover",
                backgroundPosition: "center"
              }
            : {}
        }
      >
        <div className="about-new-head">
          <h1>{pageContent.hero_title || "Testimonials"}</h1>
          {pageContent.hero_subtitle && (
            <p>{pageContent.hero_subtitle}</p>
          )}
        </div>
      </div>

      {/* ================= ABOUT SECTION ================= */}
      {(pageContent.about_title || pageContent.about_description) && (
        <section className="row-section">
          <div className="container">
            <div className="about-us">
              <div className="about-content mr-70">
                {pageContent.about_title && (
                  <h2>{pageContent.about_title}</h2>
                )}
                {pageContent.about_description && (
                  <p>{pageContent.about_description}</p>
                )}
              </div>

              {pageContent.about_image_url && (
                <div className="about-img">
                  <img
                    src={getImageUrl(
                      pageContent.about_image_url
                    )}
                    alt="About Testimonials"
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ================= TESTIMONIALS ================= */}
      <section className="row-section bg-light">
        <div className="container">
          <div className="testimonial">
            <div className="test-head">
              <h2>Testimonials</h2>
              <span>We think our clients say it best.</span>
            </div>

            <div className="test-body">
              {testimonials.length === 0 ? (
                <div className="empty-state">
                  No testimonials available.
                </div>
              ) : (
                testimonials.map((t) => (
                  <div className="test-card" key={t.id}>
                    <div className="tp-quote">“</div>

                    <div className="test-mid">
                      <p>{t.message}</p>

                      <div className="alg-lt">
                        {t.image_url && (
                          <img
                            src={getImageUrl(t.image_url)}
                            alt={t.name}
                            style={{
                              width: 60,
                              height: 60,
                              borderRadius: "50%",
                              objectFit: "cover",
                              marginBottom: 10
                            }}
                          />
                        )}

                        <h4>{t.name}</h4>
                        {t.designation && (
                          <span>{t.designation}</span>
                        )}
                        {t.organization && (
                          <span>{t.organization}</span>
                        )}
                      </div>
                    </div>

                    <div className="btm-quote">“</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}