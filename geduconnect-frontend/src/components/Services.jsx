import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import { ServiceCard } from "./ServiceCard";

/* ================= BASE URL ================= */
const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const BASE_URL = API_BASE.replace("/api", "");

export const Services = () => {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await api.get("/public/services");
      setServices(res.data || []);
    } catch (err) {
      console.error("Error loading services:", err);
    }
  };

  const getImageUrl = (path) => {
    if (!path) return null;
    return `${BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
  };

  const handleCardClick = (slug) => {
    navigate(`/services/${slug}`);
  };

  if (!services.length) return null;

  return (
    <section className="row-section">
      <div className="container">
        <div className="service-head text-center">
          <h2>Check our Services</h2>
          <p>At G Educonnect, we offer end-to-end solutions to help universities and education consultants grow faster and smarter. From powering admissions through our nationwide consultant network and marketing support to publishing academic materials and providing tailored ERP/CRM tools — we simplify operations and enable seamless expansion in today’s education landscape.</p>
        </div>

        <div className="card-parent">
          {services.map((service) => (
            <ServiceCard
              key={service.slug}
              service={{
                title: service.title,
                subtitle:
                  service.subtitle?.slice(0, 120) + "...",
                icon: getImageUrl(service.icon_url),
              }}
              onClick={() => handleCardClick(service.slug)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
