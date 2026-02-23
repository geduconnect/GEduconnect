import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import "./Navbar.css";
import logo from "../assets/Gedu_logo_2.png";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [resourceOpen, setResourceOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [services, setServices] = useState([]);

  /* ================= Sticky Scroll ================= */
  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ================= Fetch Services ================= */
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get("/public/services");
        setServices(res.data || []);
      } catch (err) {
        console.error("Failed to load services", err);
      }
    };

    fetchServices();
  }, []);

  const closeAll = () => {
    setMenuOpen(false);
    setServiceOpen(false);
    setResourceOpen(false);
  };

  return (
    <div className={`nav-bottom ${sticky ? "sticky" : ""}`}>

      {/* LOGO */}
      <div className="logo-wrap">
        <Link to="/" onClick={closeAll}>
          <img src={logo} alt="G Educonnect" />
        </Link>
      </div>

      {/* MOBILE TOGGLE */}
      <div
        id="menuToggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      {/* MENU */}
      <div className={`menu ${menuOpen ? "open" : ""}`}>
        <ul>

          <li>
            <Link to="/about" onClick={closeAll}>
              About Us
            </Link>
          </li>

          {/* ================= SERVICES (Dynamic) ================= */}
          <li className="has-submenu">
            <div
              className="d-flex"
              onClick={() => setServiceOpen(!serviceOpen)}
            >
              <span>Our Services</span>
              <span className="toggle-icon">
                {serviceOpen ? "−" : "+"}
              </span>
            </div>

            {serviceOpen && (
              <ul className="submenu">
                {services.length === 0 && (
                  <li style={{ padding: "8px 15px" }}>
                    Loading...
                  </li>
                )}

                {services.map(service => (
                  <li key={service.id}>
                    <Link
                      to={`services/${service.page_link || service.slug || service.id}`}
                      onClick={closeAll}
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>

          {/* ================= RESOURCES ================= */}
          <li className="has-submenu">
            <div
              className="d-flex"
              onClick={() => setResourceOpen(!resourceOpen)}
            >
              <span>Resources</span>
              <span className="toggle-icon">
                {resourceOpen ? "−" : "+"}
              </span>
            </div>

            {resourceOpen && (
              <ul className="submenu submenu-new">
               
                <li>
                  <Link to="/blog" onClick={closeAll}>
                    Blog
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" onClick={closeAll}>
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/clients" onClick={closeAll}>
                    Clients & Partners
                  </Link>
                </li>
                <li>
                  <Link to="/testimonial" onClick={closeAll}>
                    Testimonials
                  </Link>
                </li>
                <li>
                  <Link to="/careerpage" onClick={closeAll}>
                    Careers
                  </Link>
                </li>
              </ul>
            )}
          </li>

          <li>
            <Link to="/contact" onClick={closeAll}>
              Contact Us
            </Link>
          </li>
        </ul>

        {/* CTA */}
        <div className="cta">
          <a
            href="https://admissions.geduconnect.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire Now
          </a>
        </div>
      </div>
    </div>
  );
};
