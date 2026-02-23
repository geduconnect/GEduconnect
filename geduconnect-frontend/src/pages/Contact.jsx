import React, { useState, useRef, useEffect } from "react";
import api from "../api/api";
import contactBg from "../assets/contact.jpg";
export const Contact = () => {
  const contactForm = useRef();

  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState("");
  const [charCount, setCharCount] = useState(0);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const maxMessageLength = 500;

  /* ================= FETCH SERVICES ================= */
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

  /* ================= SUBMIT ================= */
  const formSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setStatus("Submitting...");

    const formData = new FormData(contactForm.current);

    const payload = {
      name: formData.get("from_name")?.trim(),
      email: formData.get("email")?.trim(),
      phone: formData.get("mobile")?.trim(),
      service_id: selectedService || null,
      message: formData.get("message")?.trim()
    };

    try {
      await api.post("/enquiries", payload);

      setStatus("Enquiry submitted successfully!");
      contactForm.current.reset();
      setSelectedService("");
      setCharCount(0);

    } catch (err) {
      console.error("Enquiry Error:", err);
      setStatus("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* HERO */}
      <div
        className="about-new contact-bg"
        style={{ backgroundImage: `url(${contactBg})` }}
      >
        <div className="about-new-head">
          <h1>Contact Us</h1>
        </div>
      </div>

      <section className="row-section">
        <div className="container">
          <div className="about-us">

            {/* LEFT SIDE */}
            <div className="about-content">
              <h2>Contact Details</h2>

              <div className="Address mr-70">
                <span>Jaipur</span>

                <p>
                  📞 <a href="tel:+919251925827">+91 925-192-5827</a>
                </p>

                <p>
                  ✉️ <a href="mailto:admin@geduconnect.com">
                    admin@geduconnect.com
                  </a>
                </p>

                <p>
                  📍 B-3, Shivam Apartment, Anand Puri,
                  Adarsh Nagar, Jaipur, Rajasthan 302004
                </p>
              </div>
            </div>

            {/* RIGHT SIDE MAP */}
            <div className="address-img">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.1427576235515!2d75.8232835!3d26.8989641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db6beffedf2ef%3A0x108fbcacbf1a545!2sG%20Educonnect%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1749793539524!5m2!1sen!2sin"
                style={{ border: "1px solid #ddd", width: "100%", height: "350px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map"
              />
            </div>

          </div>
          {/* CONTACT DETAILS */}


        </div>
      </section >
    </>
  );
};
