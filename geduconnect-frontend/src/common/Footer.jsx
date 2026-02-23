import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";
import "./Footer.css";

import logo from "../assets/Gedu_logo_2.png";
import whatsappimg from "../assets/whatsapp.png";
import facebookIcon from "../assets/facebook.png";
import twitterIcon from "../assets/twitter.png";
import instagramIcon from "../assets/instagram.png";
import linkedinIcon from "../assets/linkedin.png";
import Faqs from "../components/Faqs";

export const Footer = () => {
  const [services, setServices] = useState([]);
  const [loadingServices, setLoadingServices] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get("/public/services");
        setServices(res.data.services || res.data || []);
      } catch (err) {
        console.error("Failed to load services", err);
      } finally {
        setLoadingServices(false);
      }
    };

    fetchServices();
  }, []);

  const getServiceLink = (service) => {
    return `/services/${service.slug || service.page_link || service.id}`;
  };

  return (
    <>
      {/* FAQ Section Above Footer */}
      <Faqs />

      {/* ================= FOOTER ================= */}
      <footer className="row-section border-top">
        <div className="container">
          <div className="footer-top">

            {/* LEFT SIDE */}
            <div className="foot-left">
              <div className="foot-logo">
                <Link to="/">
                  <img src={logo} alt="G Educonnect Logo" />
                </Link>
              </div>

              <p>
                G Educonnect partners with 750+ consultants and 25+
                universities across India, offering admission,
                publishing, and tech solutions.
              </p>

              <div className="social">
                <a
                  href="https://www.facebook.com/geduconnectpvtltd/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={facebookIcon} alt="Facebook" />
                </a>

                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={twitterIcon} alt="Twitter" />
                </a>

                <a
                  href="https://www.instagram.com/geduconnect/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={instagramIcon} alt="Instagram" />
                </a>

                <a
                  href="https://www.linkedin.com/company/geduconnect/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={linkedinIcon} alt="LinkedIn" />
                </a>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="foot-right">

              {/* SERVICES (Dynamic) */}
              <div className="list">
                <h3>Services</h3>
                <ul>
                  {loadingServices && <li>Loading...</li>}

                  {!loadingServices && services.length === 0 && (
                    <li>No services available</li>
                  )}

                  {services.map(service => (
                    <li key={service.id}>
                      <Link to={getServiceLink(service)}>
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* QUICK LINKS */}
              <div className="list">
                <h3>Quick Links</h3>
                <ul>
                  <li><Link to="/about">About Us</Link></li>
                  <li><Link to="/clients">Clients & Partners</Link></li>
                  <li><Link to="/contact">Contact Us</Link></li>
                  <li><Link to="/testimonial">Testimonials</Link></li>
                  <li><Link to="/gallery">Gallery</Link></li>
                  <li><Link to="/careerpage">Careers</Link></li>
                </ul>
              </div>

              {/* CONTACTS */}
              <div className="list">
                <h3>Contacts</h3>
                <ul>
                  <li>
                    <a href="tel:+919251925827">
                      📞 +91 925-192-5827
                    </a>
                  </li>

                  <li>
                    <a href="mailto:admin@geduconnect.com">
                      ✉️ admin@geduconnect.com
                    </a>
                  </li>

                  <li>
                    <a
                      href="https://www.google.com/maps?q=B-3,+Shivam+Apartment,+Adarsh+Nagar,+Jaipur,+Rajasthan+302004"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      📍 B-3, Shivam Apartment, Adarsh Nagar,
                      Jaipur, Rajasthan 302004
                    </a>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </footer>

      {/* ================= FOOTER BOTTOM ================= */}
      <div className="footer-botm border-top">
        <span>
          © {new Date().getFullYear()} G EDUCONNECT PRIVATE LIMITED
        </span>

        <span className="font">
          <Link to="/termsandconditions">
            Terms & Conditions
          </Link>{" "}
          |{" "}
          <Link to="/privacypolicy">
            Privacy Policy
          </Link>
        </span>
      </div>

      {/* ================= WHATSAPP FLOAT ================= */}
      <a
        href="https://wa.me/919251925827"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src={whatsappimg} alt="WhatsApp" />
      </a>
    </>
  );
};