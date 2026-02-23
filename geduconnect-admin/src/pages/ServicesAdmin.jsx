import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const BASE_URL = API_BASE.replace("/api", "");

export default function ServicesAdmin() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const res = await api.get("/admin/services");
      setData(res.data || []);
    } catch (err) {
      console.error("Error fetching services", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const remove = async (id) => {
    if (!window.confirm("Delete this service?")) return;

    try {
      await api.delete(`/admin/services/${id}`);
      fetchData();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  return (
    <div className="highlight-admin">
      <div className="page-header">
        <h2>Services</h2>
        <button
          className="btn primary"
          onClick={() => navigate("/admin/services/new")}
        >
          + Add Service
        </button>
      </div>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Card Icon</th>
            <th>Title</th>
            <th>Slug</th>
            <th>Order</th>
            <th>Banners</th>
            <th>Status</th>
            <th width="320">Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((s) => {
            const bannerCount = s.banner_count || 0;

            return (
              <tr key={s.id}>
                {/* 🔵 Home Card Icon */}
                <td>
                  {s.icon_url ? (
                    <img
                      src={`${BASE_URL}${s.icon_url}`}
                      alt={s.title}
                      style={{
                        width: 60,
                        height: 60,
                        objectFit: "contain",
                        borderRadius: 8,
                        border: "1px solid #eee",
                        padding: 5,
                        background: "#fff"
                      }}
                    />
                  ) : (
                    <span style={{ color: "#999" }}>No Icon</span>
                  )}
                </td>

                <td>{s.title}</td>
                <td>{s.slug}</td>
                <td>{s.sort_order}</td>

                {/* Banner Count */}
                <td>
                  <span
                    style={{
                      background: bannerCount > 0 ? "#e6f4ea" : "#fdecea",
                      color: bannerCount > 0 ? "#137333" : "#c5221f",
                      padding: "4px 8px",
                      borderRadius: 20,
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    {bannerCount} Banner
                  </span>
                </td>

                {/* Status */}
                <td>
                  <span
                    className={
                      Number(s.is_active) === 1
                        ? "status active"
                        : "status inactive"
                    }
                  >
                    {Number(s.is_active) === 1
                      ? "Active"
                      : "Inactive"}
                  </span>
                </td>

                {/* Actions */}
                <td className="actions">
                  <button
                    className="btn info"
                    disabled={Number(s.is_active) !== 1}
                    style={{
                      opacity: Number(s.is_active) !== 1 ? 0.5 : 1,
                    }}
                    onClick={() =>
                      window.open(`/services/${s.slug}`, "_blank")
                    }
                  >
                    View
                  </button>

                  <button
                    className="btn success"
                    onClick={() =>
                      navigate(`/services/edit/${s.id}`)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="btn warning"
                    onClick={() =>
                      navigate(`/services/${s.id}/banners`)
                    }
                  >
                    Manage Banners
                  </button>

                  <button
                    className="btn danger"
                    onClick={() => remove(s.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
