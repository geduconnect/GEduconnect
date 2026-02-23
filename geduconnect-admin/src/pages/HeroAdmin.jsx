import { useEffect, useState } from "react";
import api from "../api";
import Modal from "../components/Modal";

const emptyForm = {
  title: "",
  subtitle: "",
  primary_cta_text: "",
  primary_cta_link: "",
  secondary_cta_text: "",
  secondary_cta_link: "",
  images: null
};
const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const BASE_URL = API_BASE.replace("/api", "");
export default function HeroAdmin() {
  const [data, setData] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  /* ================= FETCH ================= */
  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await api.get("/admin/hero");
      setData(res.data || {});
    } catch (err) {
      console.error(err);
      alert("Failed to load hero section");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ================= CLEANUP IMAGE URL OBJECTS ================= */
  useEffect(() => {
    return () => {
      if (form.images) {
        Array.from(form.images).forEach(file =>
          URL.revokeObjectURL(file)
        );
      }
    };
  }, [form.images]);

  /* ================= OPEN EDIT ================= */
  const openEdit = () => {
    if (!data) return;

    setForm({
      title: data.title || "",
      subtitle: data.subtitle || "",
      primary_cta_text: data.primary_cta_text || "",
      primary_cta_link: data.primary_cta_link || "",
      secondary_cta_text: data.secondary_cta_text || "",
      secondary_cta_link: data.secondary_cta_link || "",
      images: null
    });

    setOpen(true);
  };

  /* ================= SAVE ================= */
  const save = async () => {
    if (!form.title.trim()) {
      alert("Title is required");
      return;
    }

    try {
      setSaving(true);

      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("subtitle", form.subtitle);
      fd.append("primary_cta_text", form.primary_cta_text);
      fd.append("primary_cta_link", form.primary_cta_link);
      fd.append("secondary_cta_text", form.secondary_cta_text);
      fd.append("secondary_cta_link", form.secondary_cta_link);

      if (form.images) {
        Array.from(form.images).forEach(img => {
          if (img.size > 2 * 1024 * 1024) {
            throw new Error("Each image must be under 2MB");
          }
          fd.append("images", img);
        });
      }

      await api.put("/admin/hero", fd);

      setOpen(false);
      fetchData();
    } catch (err) {
      console.error(err);
      alert(err.message || "Failed to update hero");
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return <div className="admin-card">Loading hero section...</div>;

  if (!data)
    return <div className="admin-card">No hero data found.</div>;

  /* Safe image URL */
  const getImageUrl = (url) => {
    if (!url) return "";
    if (url.startsWith("http")) return url;
    return `${api.defaults.baseURL}${url}`;
  };

  return (
    <div className="highlight-admin">
      <div className="page-header">
        <h2>Hero Section</h2>
        <button className="btn primary" onClick={openEdit}>
          Edit Hero
        </button>
      </div>

      {/* ================= PREVIEW ================= */}
      <div className="admin-card">
        <h3>{data.title}</h3>
        <p>{data.subtitle}</p>

        <p>
          <strong>Primary CTA:</strong>{" "}
          {data.primary_cta_text} → {data.primary_cta_link}
        </p>

        <p>
          <strong>Secondary CTA:</strong>{" "}
          {data.secondary_cta_text} → {data.secondary_cta_link}
        </p>

        {data.images && data.images.length > 0 && (
          <div style={{ display: "flex", gap: 10, marginTop: 15, flexWrap: "wrap" }}>
            {data.images.map((img, i) => (
              <img
                key={i}
                src={`${BASE_URL}${img.image_url}`}
                alt="hero-bg"
                style={{
                  width: 120,
                  height: 80,
                  objectFit: "cover",
                  borderRadius: 6
                }}
              />

            ))}
          </div>
        )}
      </div>

      {/* ================= MODAL ================= */}
      <Modal
        open={open}
        title="Edit Hero Section"
        onClose={() => !saving && setOpen(false)}
        footer={
          <>
            <button
              className="btn"
              disabled={saving}
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>
            <button
              className="btn primary"
              disabled={saving}
              onClick={save}
            >
              {saving ? "Saving..." : "Save"}
            </button>
          </>
        }
      >
        {/* Upload Images */}
        <div className="form-group">
          <label>Background Images (Max 2MB each)</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={e =>
              setForm({ ...form, images: e.target.files })
            }
          />

          {form.images && (
            <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
              {Array.from(form.images).map((img, i) => (
                <img
                  key={i}
                  src={URL.createObjectURL(img)}
                  alt="preview"
                  style={{
                    width: 100,
                    height: 70,
                    objectFit: "cover",
                    borderRadius: 6
                  }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="form-group">
          <label>Title *</label>
          <input
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Subtitle</label>
          <textarea
            value={form.subtitle}
            onChange={e => setForm({ ...form, subtitle: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Primary CTA Text</label>
          <input
            value={form.primary_cta_text}
            onChange={e =>
              setForm({ ...form, primary_cta_text: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Primary CTA Link</label>
          <input
            value={form.primary_cta_link}
            onChange={e =>
              setForm({ ...form, primary_cta_link: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Secondary CTA Text</label>
          <input
            value={form.secondary_cta_text}
            onChange={e =>
              setForm({ ...form, secondary_cta_text: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Secondary CTA Link</label>
          <input
            value={form.secondary_cta_link}
            onChange={e =>
              setForm({ ...form, secondary_cta_link: e.target.value })
            }
          />
        </div>
      </Modal>
    </div>
  );
}
