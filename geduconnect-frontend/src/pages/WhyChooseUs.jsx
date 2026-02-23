import { useEffect, useState } from "react";
import api from "../api/api";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const BASE_URL = API_BASE.replace("/api", "");

export default function WhyChooseUs() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSection();
  }, []);

  const fetchSection = async () => {
    try {
      const res = await api.get("/public/why-choose-us");
      setData(res.data);
    } catch (err) {
      console.error("Error loading Why Choose Us:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return null;
  if (!data || Number(data.is_active) !== 1) return null;

  const getImageUrl = (path) =>
    `${BASE_URL}${path?.startsWith("/") ? "" : "/"}${path}`;

  return (
    <section className="row-section bg-light">
      <div className="container">
        <div className="set-us">
          
          {/* LEFT CONTENT */}
          <div className="set-left">
            <div className="set-head">
              <h2>{data.heading}</h2>
              <p>{data.description}</p>
            </div>

            {data.offerings_title && (
              <div className="set-content">
                <h4>{data.offerings_title}</h4>

                {data.points?.length > 0 && (
                  <ul>
                    {data.points
                      .sort((a, b) => a.sort_order - b.sort_order)
                      .map((point) => (
                        <li key={point.id}>{point.point}</li>
                      ))}
                  </ul>
                )}
              </div>
            )}

            {data.cta_text && data.cta_link && (
              <div className="cta">
                <a href={data.cta_link}>{data.cta_text}</a>
              </div>
            )}
          </div>

          {/* RIGHT IMAGE */}
          <div className="set-right">
            {data.image_url ? (
              <img
                src={getImageUrl(data.image_url)}
                alt={data.heading}
              />
            ) : (
              <div className="no-image-placeholder">
                No Image
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
