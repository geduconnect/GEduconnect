import { useEffect, useState } from "react";
import api from "../api/api";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const BASE_URL = API_BASE.replace("/api", "");

export default function About({ variant = "home" }) {
  const [about, setAbout] = useState(null);

  useEffect(() => {
    fetchAbout();
  }, []);

  const fetchAbout = async () => {
    try {
      const res = await api.get("/public/home");
      setAbout(res.data.about);
    } catch (err) {
      console.error("Error loading about section:", err);
    }
  };

  if (!about) return null;
  if (Number(about.is_active) !== 1) return null;

  const getImageUrl = (path) =>
    `${BASE_URL}${path?.startsWith("/") ? "" : "/"}${path}`;

  return (
    <>
      {/* ================= PAGE BANNER (ONLY FOR FULL PAGE) ================= */}
      {variant === "page" && about.home_image_url && (
        <section
          className="about-new"
          style={{
            backgroundImage: `url(${getImageUrl(
              about.home_image_url
            )})`,


          }}
        >

          <div className="about-new-head">
            <h1 style={{
              color: "#ffffff",

            }}>{about.heading}</h1>
            <h3> Partnering with 750+ consultants and 25+ <br />universities to build a
              smarter, scalable education network <br />for the future.</h3>
          </div>
        </section>
      )
      }

      {/* ================= MAIN ABOUT SECTION ================= */}
      <section className="row-section">
        <div className="container">
          <div className="about-us">

            <div className="about-content">
              {/* Show heading only on home OR if no banner */}
              {(variant === "home" || !about.home_image_url) && (
                <>
                  <h2>{about.heading}</h2>
                  {about.subheading && <span>{about.subheading}</span>}
                </>
              )}

              {about.paragraph1 && <p>{about.paragraph1}</p>}
            </div>

            <div className="about-img">
              {about.image_url && (
                <img
                  src={getImageUrl(about.image_url)}
                  alt="About G Educonnect"
                />
              )}
            </div>

          </div>
        </div>
      </section>

      {/* ================= EXTRA SECTIONS ONLY ON FULL PAGE ================= */}
      {
        variant === "page" && (
          <>
            {/* Founder */}
            {(about.founder_message || about.founder_image_url) && (
              <section className="row-section bg-light">
                <div className="container">
                  <div className="about-us">

                    <div className="about-img">
                      {about.founder_image_url && (
                        <img
                          src={getImageUrl(about.founder_image_url)}
                          alt={about.founder_name || "Founder"}
                        />
                      )}
                    </div>

                    <div className="about-content">
                      <h2>From Our Founder</h2>
                      {about.founder_message && (
                        <p>{about.founder_message}</p>
                      )}
                      {about.founder_name && (
                        <span>— {about.founder_name}</span>
                      )}
                    </div>

                  </div>
                </div>
              </section>
            )}

            {/* Mission & Vision */}
            {(about.mission || about.vision) && (
              <section className="row-section">
                <div className="container">
                  <div className="about-us">

                    <div className="about-content">
                      <h2>Our Mission & Vision</h2>

                      {about.mission && (
                        <>
                          <span>Our Mission</span>
                          <p>{about.mission}</p>
                        </>
                      )}

                      {about.vision && (
                        <>
                          <span>Our Vision</span>
                          <p>{about.vision}</p>
                        </>
                      )}
                    </div>

                  </div>
                </div>
              </section>
            )}
          </>
        )
      }
    </>
  );
}
