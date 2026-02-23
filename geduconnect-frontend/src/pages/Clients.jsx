import { useEffect, useState } from "react";
import api from "../api/api";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const BASE_URL = API_BASE.replace("/api", "");

const getImageUrl = (path) => {
  if (!path) return "";
  return `${BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
};

export default function Clients() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const res = await api.get("/public/clients");
      setClients(res.data || []);
    } catch (err) {
      console.error("Error loading clients:", err);
    }
  };

  // If no active clients, don't render section
  if (!clients || clients.length === 0) return null;

  return (
    <section className="row-section">
      <div className="container">
        <div className="client-wrap">

          <div className="client-head">
            <h2>Universities Driving Student's Success</h2>
            <span>
              We work alongside a network of respected universities, strategic
              partners, and industry leaders who share our vision for impactful
              education.
            </span>
          </div>

          <div className="client">
            {clients.map((client) => (
              <div
                key={client.id}
                className={`client-card ${
                  client.transparent ? "bd-trans" : ""
                }`}
              >
                {client.logo_url ? (
                  <img
                    src={getImageUrl(client.logo_url)}
                    alt={client.name || "Client Logo"}
                    loading="lazy"
                  />
                ) : null}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}