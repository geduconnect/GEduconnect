import { useEffect, useState } from "react";
import api from "../api";
import Modal from "../components/Modal";

/* ================= BASE URL FIX ================= */
const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const BASE_URL = API_BASE.replace("/api", "");

const getImageUrl = (path) => {
  if (!path) return "";
  return `${BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
};

/* ================= DEFAULT STATES ================= */
const emptyForm = {
  name: "",
  description: "",
  type: "partner",
  mode: "online",
  sort_order: 1,
  is_active: 1,
  logo: null,
  logo_url: null
};

const emptyPageContent = {
  hero_title: "",
  hero_subtitle: "",
  section_title: "",
  section_description: "",
  hero_image: null,
  section_image: null,
  hero_image_url: null,
  section_image_url: null,
  is_active: 1
};

export default function ClientsAdmin() {
  const [data, setData] = useState([]);
  const [pageContent, setPageContent] = useState(emptyPageContent);

  const [clientModalOpen, setClientModalOpen] = useState(false);
  const [pageModalOpen, setPageModalOpen] = useState(false);

  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  /* ================= FETCH ================= */
  const fetchData = async () => {
    try {
      setLoading(true);

      const [clientsRes, pageRes] = await Promise.all([
        api.get("/admin/clients"),
        api.get("/admin/clients-page")
      ]);

      setData(clientsRes.data || []);
      setPageContent(pageRes.data || emptyPageContent);
    } catch (err) {
      console.error("Load error:", err);
      alert("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ================= SAVE PAGE CONTENT ================= */
  const savePageContent = async () => {
    try {
      setSaving(true);

      const fd = new FormData();
      fd.append("hero_title", pageContent.hero_title || "");
      fd.append("hero_subtitle", pageContent.hero_subtitle || "");
      fd.append("section_title", pageContent.section_title || "");
      fd.append("section_description", pageContent.section_description || "");
      fd.append("is_active", Number(pageContent.is_active));

      if (pageContent.hero_image)
        fd.append("hero_image", pageContent.hero_image);

      if (pageContent.section_image)
        fd.append("section_image", pageContent.section_image);

      await api.put("/admin/clients-page", fd);

      setPageModalOpen(false);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Failed to update page content");
    } finally {
      setSaving(false);
    }
  };

  /* ================= CLIENT CRUD ================= */

  const openAdd = () => {
    setForm(emptyForm);
    setEditingId(null);
    setClientModalOpen(true);
  };

  const openEdit = (row) => {
    setForm({ ...row, logo: null });
    setEditingId(row.id);
    setClientModalOpen(true);
  };

  const saveClient = async () => {
    if (!form.name.trim()) {
      alert("Name is required");
      return;
    }

    try {
      setSaving(true);

      const fd = new FormData();
      fd.append("name", form.name || "");
      fd.append("description", form.description || "");
      fd.append("type", form.type || "client");
      fd.append("sort_order", Number(form.sort_order));
      fd.append("is_active", Number(form.is_active));
      fd.append("mode", form.mode || "online");
      if (form.logo) fd.append("logo", form.logo);

      if (editingId) {
        await api.put(`/admin/clients/${editingId}`, fd);
      } else {
        await api.post("/admin/clients", fd);
      }

      setClientModalOpen(false);
      fetchData();
    } catch (err) {
      console.error(err);
      alert("Failed to save client");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    await api.delete(`/admin/clients/${id}`);
    fetchData();
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="highlight-admin">

      {/* ================= HEADER ================= */}
      <div className="page-header">
        <h2>Clients & Partners</h2>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn" onClick={() => setPageModalOpen(true)}>
            Edit Page Content
          </button>
          <button className="btn primary" onClick={openAdd}>
            + Add Client
          </button>
        </div>
      </div>

      {/* ================= TABLE ================= */}
      <table className="admin-table">
        <thead>
          <tr>
            <th>Logo</th>
            <th>Name</th>
            <th>Type</th>
            <th>Status</th>
            <th>Order</th>
            <th width="150">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map(c => (
            <tr key={c.id}>
              <td>
                {c.logo_url && (
                  <img
                    src={getImageUrl(c.logo_url)}
                    style={{ width: 60 }}
                    alt=""
                  />
                )}
              </td>
              <td>{c.name}</td>
              <td>{c.type}</td>
              <td>{c.is_active ? "Active" : "Inactive"}</td>
              <td>{c.sort_order}</td>
              <td>
                <button onClick={() => openEdit(c)}>Edit</button>
                <button onClick={() => remove(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ================= CLIENT MODAL ================= */}
      <Modal
        open={clientModalOpen}
        title={editingId ? "Edit Client" : "Add Client"}
        onClose={() => setClientModalOpen(false)}
        footer={
          <button className="btn primary" onClick={saveClient}>
            {saving ? "Saving..." : "Save"}
          </button>
        }
      >
        <div className="form-group">
          <label>Name</label>
          <input
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            value={form.description || ""}
            onChange={e => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Type</label>
          <select
            value={form.type}
            onChange={e => setForm({ ...form, type: e.target.value })}
          >
            <option value="client">Client</option>
            <option value="partner">Partner</option>
          </select>
        </div>
        <div className="form-group">
          <label>Mode</label>
          <select
            value={form.mode}
            onChange={e => setForm({ ...form, mode: e.target.value })}
          >
            <option value="online">Online</option>
            <option value="regular">Regular</option>
            <option value="distance">Distance</option>
          </select>
        </div>
        <div className="form-group">
          <label>Sort Order</label>
          <input
            type="number"
            value={form.sort_order}
            onChange={e =>
              setForm({ ...form, sort_order: Number(e.target.value) })
            }
          />
        </div>

        <div className="form-group">
          <label>Status</label>
          <select
            value={form.is_active}
            onChange={e =>
              setForm({ ...form, is_active: Number(e.target.value) })
            }
          >
            <option value={1}>Active</option>
            <option value={0}>Inactive</option>
          </select>
        </div>

        <div className="form-group">
          <label>Logo</label>

          {form.logo_url && !form.logo && (
            <img
              src={getImageUrl(form.logo_url)}
              alt="logo"
              style={{ width: 100, marginBottom: 10 }}
            />
          )}

          {form.logo && (
            <img
              src={URL.createObjectURL(form.logo)}
              alt="preview"
              style={{ width: 100, marginBottom: 10 }}
            />
          )}

          <input
            type="file"
            accept="image/*"
            onChange={e =>
              setForm({ ...form, logo: e.target.files[0] })
            }
          />
        </div>
      </Modal>

      {/* ================= PAGE CONTENT MODAL ================= */}
      <Modal
        open={pageModalOpen}
        title="Edit Clients Page Content"
        onClose={() => setPageModalOpen(false)}
        footer={
          <button className="btn primary" onClick={savePageContent}>
            {saving ? "Saving..." : "Save Page Content"}
          </button>
        }
      >
        <div className="form-group">
          <label>Hero Title</label>
          <input
            value={pageContent.hero_title || ""}
            onChange={e =>
              setPageContent({ ...pageContent, hero_title: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Hero Subtitle</label>
          <textarea
            value={pageContent.hero_subtitle || ""}
            onChange={e =>
              setPageContent({ ...pageContent, hero_subtitle: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Hero Image</label>

          {pageContent.hero_image_url && !pageContent.hero_image && (
            <img
              src={getImageUrl(pageContent.hero_image_url)}
              alt="hero"
              style={{ width: "100%", maxHeight: 200, objectFit: "cover", marginBottom: 10 }}
            />
          )}

          {pageContent.hero_image && (
            <img
              src={URL.createObjectURL(pageContent.hero_image)}
              alt="preview"
              style={{ width: "100%", maxHeight: 200, objectFit: "cover", marginBottom: 10 }}
            />
          )}

          <input
            type="file"
            accept="image/*"
            onChange={e =>
              setPageContent({ ...pageContent, hero_image: e.target.files[0] })
            }
          />
        </div>

        <hr style={{ margin: "20px 0" }} />

        <div className="form-group">
          <label>Section Title</label>
          <input
            value={pageContent.section_title || ""}
            onChange={e =>
              setPageContent({ ...pageContent, section_title: e.target.value })
            }
          />
        </div>

        <div className="form-group">
          <label>Section Description</label>
          <textarea
            value={pageContent.section_description || ""}
            onChange={e =>
              setPageContent({
                ...pageContent,
                section_description: e.target.value
              })
            }
          />
        </div>

        <div className="form-group">
          <label>Section Image</label>

          {pageContent.section_image_url && !pageContent.section_image && (
            <img
              src={getImageUrl(pageContent.section_image_url)}
              alt="section"
              style={{ width: "100%", maxHeight: 200, objectFit: "cover", marginBottom: 10 }}
            />
          )}

          {pageContent.section_image && (
            <img
              src={URL.createObjectURL(pageContent.section_image)}
              alt="preview"
              style={{ width: "100%", maxHeight: 200, objectFit: "cover", marginBottom: 10 }}
            />
          )}

          <input
            type="file"
            accept="image/*"
            onChange={e =>
              setPageContent({ ...pageContent, section_image: e.target.files[0] })
            }
          />
        </div>
      </Modal>

    </div>
  );
}