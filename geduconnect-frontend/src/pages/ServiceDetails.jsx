import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/api";

/* ================= BASE URL ================= */
const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const BASE_URL = API_BASE.replace("/api", "");

export default function ServiceDetails() {
  const { slug } = useParams();
  const [service, setService] = useState(null);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const res = await api.get(`/public/services/${slug}`);
        setService(res.data);
      } catch (err) {
        console.error("Error loading service:", err);
      }
    };

    fetchService();
  }, [slug]);

  if (!service) return <div className="container">Loading...</div>;

  const getImageUrl = (path) => {
    if (!path) return null;
    return `${BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
  };

  return (
    <div className="service-page">

      {/* ================= HERO BANNER ================= */}
      {service.banners?.length > 0 && (
        <div
          className="about-new"
          style={{
            backgroundImage: `url(${getImageUrl(
              service.banners[0].image_url
            )})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="about-new-head">
            <h1>{service.title}</h1>
          </div>
        </div>
      )}

      {/* ================= SERVICE PARTS (Alternating Layout) ================= */}
      {service.parts?.map((part, index) => (
        <section
          key={part.id}
          className={`row-section ${index % 2 === 1 ? "bg-light" : ""}`}
        >
          <div className="container">
            <div className="about-us">

              {index % 2 === 1 ? (
                <>
                  {part.image_url && (
                    <div className="about-img od-2">
                      <img
                        src={getImageUrl(part.image_url)}
                        alt={part.heading}
                      />
                    </div>
                  )}

                  <div className="about-content ml-70 od-1">
                    <h2>{part.heading}</h2>
                    <div
                      dangerouslySetInnerHTML={{
                        __html: part.content || "",
                      }}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="about-content mr-70">
                    <h2>{part.heading}</h2>
                    <div
                      dangerouslySetInnerHTML={{
                        __html: part.content || "",
                      }}
                    />
                  </div>

                  {part.image_url && (
                    <div className="about-img">
                      <img
                        src={getImageUrl(part.image_url)}
                        alt={part.heading}
                      />
                    </div>
                  )}
                </>
              )}

            </div>
          </div>
        </section>
      ))}
      {/* ================= MAIN INTRO SECTION ================= */}
      {/* <section className="row-section">
        <div className="container">
          <div className="about-us">

            <div className="about-content mr-70">
              <h2>{service.title}</h2>

              <div
                dangerouslySetInnerHTML={{
                  __html: service.description || "",
                }}
              />
            </div>

            {service.image_url && (
              <div className="about-img">
                <img
                  src={getImageUrl(service.image_url)}
                  alt={service.title}
                />
              </div>
            )}

          </div>
        </div>
      </section> */}

      {/* ================= FEATURES ================= */}
      {service.features?.length > 0 && (
        <section className="row-section ">
          <div className="container">

            <div className="service-head text-center">
              <h2>Features of a Consultant Network</h2>
              <p>We are offering the manpower to meet your needs.</p>
            </div>

            <div className="card-parent">

              {service.features.map((feature) => (
                <div key={feature.id} className="cards">
                  <div className="card-img-wrap">
                    {feature.icon_url && (
                      <img
                        src={getImageUrl(feature.icon_url)}
                        alt={feature.title}
                        style={{ width: "100%", marginBottom: 15 }}
                      />
                    )}
                  </div>
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>

                </div>
              ))}

            </div>
          </div>
        </section>
      )}


      {/* ================= FAQ SECTION ================= */}
     

    </div>
  );
}
