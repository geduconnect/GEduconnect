import { useEffect, useState } from "react";
import api from "../api/api";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const BASE_URL = API_BASE.replace("/api", "");

export const ClientsPage = () => {
  const [clients, setClients] = useState([]);
  const [pageContent, setPageContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeMode, setActiveMode] = useState("online");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const [clientsRes, pageRes] = await Promise.all([
        api.get("/public/clients"),
        api.get("/public/clients-page")
      ]);

      setClients(clientsRes.data || []);
      setPageContent(pageRes.data || null);

    } catch (err) {
      console.error("Failed to load clients page:", err);
    } finally {
      setLoading(false);
    }
  };

  const getImageUrl = (path) =>
    `${BASE_URL}${path?.startsWith("/") ? "" : "/"}${path}`;

  /* ================= FILTER ================= */

  const modeClients = clients.filter(
    c => c.type === "client" && c.mode === activeMode
  );

  const partners = clients.filter(
    c => c.type === "partner"
  );

  /* ================= RENDER ================= */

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
      <section
        className="about-new"
        style={
          pageContent?.hero_image_url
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
          <h1>
            {pageContent?.hero_title || "Clients & Partners"}
          </h1>
          {pageContent?.hero_subtitle && (
            <p>{pageContent.hero_subtitle}</p>
          )}
        </div>
      </section>

      {/* ================= ABOUT / DESCRIPTION SECTION ================= */}
      {pageContent?.section_title && (
        <section className="row-section">
          <div className="container">
            <div className="about-us">
              <div className="about-content mr-70">
                <h2>{pageContent.section_title}</h2>
                {pageContent.section_description && (
                  <p>{pageContent.section_description}</p>
                )}
              </div>

              {pageContent.section_image_url && (
                <div className="about-img">
                  <img
                    src={getImageUrl(pageContent.section_image_url)}
                    alt="clients section"
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ================= CLIENTS SECTION (MODE BASED) ================= */}
      <section className="row-section bg-light">
        <div className="container">
          <div className="clients-head">
            <h2>Our Universities</h2>
            <span>
              Explore our partner universities by mode of study.
            </span>
          </div>

          {/* MODE TABS */}
          <div className="tab-container">
            <button
              className={`tab-button ${activeMode === "online" ? "active" : ""}`}
              onClick={() => setActiveMode("online")}
            >
              Online
            </button>
            <button
              className={`tab-button ${activeMode === "regular" ? "active" : ""}`}
              onClick={() => setActiveMode("regular")}
            >
              Regular
            </button>
            <button
              className={`tab-button ${activeMode === "distance" ? "active" : ""}`}
              onClick={() => setActiveMode("distance")}
            >
              Distance
            </button>
          </div>

          {modeClients.length === 0 ? (
            <div className="empty-state">
              No universities available.
            </div>
          ) : (
            <div className="clients-grid">
              {modeClients.map(client => (
                <div key={client.id} className="child-one">
                  {client.logo_url && (
                    <div className="child-logo">
                      <img
                        src={getImageUrl(client.logo_url)}
                        alt={client.name}
                      />
                    </div>
                  )}

                  <div className="child-detail">
                    <h3>{client.name}</h3>

                    {client.description && (
                      <p>{client.description}</p>
                    )}

                    {client.apply_link && (
                      <a
                        href={client.apply_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="apply-btn"
                      >
                        Apply Now
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= PARTNERS SECTION (NO MODE) ================= */}
      <section className="row-section">
        <div className="container">
          <div className="clients-wrap">
            <div className="clients-head">
              <h2>Our Global Partners</h2>
            </div>

            {partners.length === 0 ? (
              <div className="empty-state">
                No partners available.
              </div>
            ) : (
              <div className="partner-child">
                {partners.map(partner => (
                  <div key={partner.id} className="partner-one">
                    {partner.logo_url && (
                      <img
                        src={getImageUrl(partner.logo_url)}
                        alt={partner.name}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};