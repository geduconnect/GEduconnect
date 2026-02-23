import { useEffect, useState } from "react";
import api from "../api/api";

const IMAGE_BASE =
  import.meta.env.VITE_API_BASE_URL?.replace("/api", "") ||
  "http://localhost:5000";

export default function HomeCarousel() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchHome();
  }, []);

  const fetchHome = async () => {
    try {
      const res = await api.get("/public/home");
      setData(res.data);
    } catch (err) {
      console.error("Error loading home:", err);
    }
  };

  if (!data) return null;

  const { hero } = data;

  const getImage = (path) =>
    path
      ? `${IMAGE_BASE}${path.startsWith("/") ? "" : "/"}${path}`
      : "";

  return (
    <section className="bg-light row-section">
      <div className="container">
        <div className="banner-wrap">
          <div className="banner-left">
            <div className="banner-content">
              <h1>{hero?.title}</h1>
              <h3>{hero?.subtitle}</h3>
            </div>

            <div className="cta">
              {hero?.primary_cta_text && (
                <a
                  href={hero.primary_cta_link}
                  className="first"
                >
                  {hero.primary_cta_text}
                </a>
              )}

              {hero?.secondary_cta_text && (
                <a href={hero.secondary_cta_link}>
                  {hero.secondary_cta_text}
                </a>
              )}
            </div>
          </div>

          <div className="banner-right">
            {hero?.images?.length > 0 && (
              <img
                src={getImage(hero.images[0].image_url)}
                alt="Hero Visual"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
