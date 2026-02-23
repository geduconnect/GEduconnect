import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

const emptyForm = {
  title: "",
  subtitle: "",
  slug: "",
  description: "",
  sort_order: 1,
  meta_title: "",
  meta_description: "",
  is_active: 1,
  icon: null,
  icon_url: null,
  image: null,
  image_url: null
};

const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const BASE_URL = API_BASE.replace("/api", "");

export default function ServiceForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState(emptyForm);
  const [features, setFeatures] = useState([]);
  const [sections, setSections] = useState([]);
   const [parts, setParts] = useState([]);
  const [activeTab, setActiveTab] = useState("general");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) loadAll();
  }, [id]);

  const loadAll = async () => {
    setLoading(true);
    await Promise.all([
      loadService(),
      loadFeatures(),
      loadSections(),
      loadParts(),
    ]);
    setLoading(false);
  };

  const loadService = async () => {
    const res = await api.get(`/admin/services/${id}`);
    setForm({ ...res.data, icon: null, image: null });
  };

  const loadFeatures = async () => {
    const res = await api.get(`/admin/service-features/${id}`);
    setFeatures(res.data || []);
  };

  const loadSections = async () => {
    const res = await api.get(`/admin/service-sections/${id}`);
    setSections(res.data || []);
  };

  const loadParts = async () => {
    const res = await api.get(`/admin/service-parts/${id}`);
    setParts(res.data || []);
  };
  const generateSlug = (text) =>
    text.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-");

  /* ================= SAVE SERVICE ================= */

  const saveService = async () => {
    if (!form.title.trim()) return alert("Title is required");

    const fd = new FormData();
    fd.append("title", form.title);
    fd.append("subtitle", form.subtitle || "");
    fd.append("slug", form.slug || generateSlug(form.title));
    fd.append("description", form.description || "");
    fd.append("sort_order", form.sort_order || 1);
    fd.append("meta_title", form.meta_title || "");
    fd.append("meta_description", form.meta_description || "");
    fd.append("is_active", form.is_active);

    if (form.icon) fd.append("icon", form.icon);
    if (form.image) fd.append("image", form.image);

    try {
      if (isEdit) {
        await api.put(`/admin/services/${id}`, fd);
        alert("Service Updated");
      } else {
        const res = await api.post(`/admin/services`, fd);
        alert("Service Created");
        navigate(`/admin/services/edit/${res.data.id}`);
      }
    } catch (err) {
      console.error(err);
      alert("Error saving service");
    }
  };

  /* ================= FEATURES ================= */

  const addFeature = async () => {
    if (!isEdit) return alert("Save service first");

    await api.post("/admin/service-features", {
      service_id: id,
      title: "New Feature",
      description: "",
      sort_order: features.length + 1,
      is_active: 1
    });

    loadFeatures();
  };

  const saveFeature = async (f) => {
    const fd = new FormData();
    fd.append("title", f.title);
    fd.append("description", f.description);
    fd.append("sort_order", f.sort_order || 1);
    fd.append("is_active", f.is_active ?? 1);

    if (f.icon) fd.append("image", f.icon);

    await api.put(`/admin/service-features/${f.id}`, fd);
    loadFeatures();
  };

  const deleteFeature = async (fid) => {
    if (!window.confirm("Delete feature?")) return;
    await api.delete(`/admin/service-features/${fid}`);
    loadFeatures();
  };

  /* ================= SERVICE PARTS ================= */

  const addPart = async () => {
    await api.post("/admin/service-parts", {
      service_id: id,
      heading: "New Section",
      content: "",
      sort_order: parts.length + 1,
      is_active: 1
    });
    loadParts();
  };

  const savePart = async (p) => {
    const fd = new FormData();
    fd.append("heading", p.heading);
    fd.append("content", p.content);
    if (p.image) fd.append("image", p.image);

    await api.put(`/admin/service-parts/${p.id}`, fd);
    loadParts();
  };

  const deletePart = async (pid) => {
    await api.delete(`/admin/service-parts/${pid}`);
    loadParts();
  };

  /* ================= SECTIONS ================= */

  const addSection = async (type = "content") => {
    if (!isEdit) return alert("Save service first");

    await api.post("/admin/service-sections", {
      service_id: id,
      section_type: type,
      title: "New Section",
      subtitle: "",
      content: "",
      sort_order: sections.length + 1,
      is_active: 1
    });

    loadSections();
  };

  const saveSection = async (s) => {
    const fd = new FormData();
    fd.append("section_type", s.section_type);
    fd.append("title", s.title);
    fd.append("subtitle", s.subtitle || "");
    fd.append("content", s.content);
    fd.append("sort_order", s.sort_order || 1);
    fd.append("is_active", s.is_active ?? 1);

    if (s.image) fd.append("image", s.image);

    await api.put(`/admin/service-sections/${s.id}`, fd);
    loadSections();
  };

  const deleteSection = async (sid) => {
    if (!window.confirm("Delete section?")) return;
    await api.delete(`/admin/service-sections/${sid}`);
    loadSections();
  };

  if (loading) return <div className="admin-page">Loading...</div>;

  return (
    <div className="admin-page">

      {/* HEADER */}
      <div className="page-header">
        <button onClick={() => navigate("/admin/services")}>
          ← Back
        </button>

        <h2>{isEdit ? "Edit Service" : "Create Service"}</h2>

        {isEdit && form.is_active === 1 && (
          <button
            className="btn info"
            onClick={() =>
              window.open(`/services/${form.slug}`, "_blank")
            }
          >
            View Page
          </button>
        )}

        <button className="btn primary" onClick={saveService}>
          Save Service
        </button>
      </div>

      {/* TABS */}
      <div className="tab-header">
        <button onClick={() => setActiveTab("general")}>General</button>
        {isEdit && (
          <>
            <button onClick={() => setActiveTab("features")}>Features</button>
            <button onClick={() => setActiveTab("sections")}>Page Builder</button>
            <button onClick={() => setActiveTab("parts")}>Service Parts</button>
          </>
        )}
      </div>

      {/* GENERAL TAB */}
      {activeTab === "general" && (
        <div className="card">
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
                slug: generateSlug(e.target.value)
              })
            }
          />

          <input
            placeholder="Subtitle"
            value={form.subtitle || ""}
            onChange={(e) =>
              setForm({ ...form, subtitle: e.target.value })
            }
          />

          <input
            placeholder="Slug"
            value={form.slug}
            onChange={(e) =>
              setForm({ ...form, slug: e.target.value })
            }
          />

          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
          />

          <input
            placeholder="Meta Title"
            value={form.meta_title}
            onChange={(e) =>
              setForm({ ...form, meta_title: e.target.value })
            }
          />

          <textarea
            placeholder="Meta Description"
            value={form.meta_description}
            onChange={(e) =>
              setForm({ ...form, meta_description: e.target.value })
            }
          />

          <input
            type="number"
            value={form.sort_order}
            onChange={(e) =>
              setForm({ ...form, sort_order: e.target.value })
            }
          />

          <label>
            <input
              type="checkbox"
              checked={form.is_active === 1}
              onChange={(e) =>
                setForm({
                  ...form,
                  is_active: e.target.checked ? 1 : 0
                })
              }
            />
            Active
          </label>

          {form.icon_url && (
            <img
              src={`${BASE_URL}${form.icon_url}`}
              alt=""
              style={{ width: 80 }}
            />
          )}

          <input
            type="file"
            onChange={(e) =>
              setForm({ ...form, icon: e.target.files[0] })
            }
          />

          {form.image_url && (
            <img
              src={`${BASE_URL}${form.image_url}`}
              alt=""
              style={{ width: 120 }}
            />
          )}

          <input
            type="file"
            onChange={(e) =>
              setForm({ ...form, image: e.target.files[0] })
            }
          />
        </div>
      )}

      {/* FEATURES TAB */}
      {activeTab === "features" && (
        <div className="card">
          <button onClick={addFeature}>+ Add Feature</button>

          {features.map((f) => (
            <div key={f.id} className="feature-card">
              <input
                value={f.title}
                onChange={(e) =>
                  setFeatures(
                    features.map((x) =>
                      x.id === f.id ? { ...x, title: e.target.value } : x
                    )
                  )
                }
              />

              <textarea
                value={f.description}
                onChange={(e) =>
                  setFeatures(
                    features.map((x) =>
                      x.id === f.id ? { ...x, description: e.target.value } : x
                    )
                  )
                }
              />

              {f.icon_url && (
                <img
                  src={`${BASE_URL}${f.icon_url}`}
                  alt=""
                  style={{ width: 60 }}
                />
              )}

              <input
                type="file"
                onChange={(e) =>
                  setFeatures(
                    features.map((x) =>
                      x.id === f.id ? { ...x, icon: e.target.files[0] } : x
                    )
                  )
                }
              />

              <button onClick={() => saveFeature(f)}>Save</button>
              <button onClick={() => deleteFeature(f.id)}>Delete</button>
            </div>
          ))}
        </div>
      )}
      {activeTab === "parts" && (
        <div className="card">
          <button onClick={addPart}>+ Add Part</button>

          {parts.map((p) => (
            <div key={p.id} className="section-card">
              <input
                value={p.heading}
                onChange={(e) =>
                  setParts(parts.map(x =>
                    x.id === p.id ? { ...x, heading: e.target.value } : x
                  ))
                }
              />

              <textarea
                value={p.content}
                onChange={(e) =>
                  setParts(parts.map(x =>
                    x.id === p.id ? { ...x, content: e.target.value } : x
                  ))
                }
              />

              {p.image_url && (
                <img
                  src={`${BASE_URL}${p.image_url}`}
                  style={{ width: 120 }}
                />
              )}

              <input
                type="file"
                onChange={(e) =>
                  setParts(parts.map(x =>
                    x.id === p.id ? { ...x, image: e.target.files[0] } : x
                  ))
                }
              />

              <button onClick={() => savePart(p)}>Save</button>
              <button onClick={() => deletePart(p.id)}>Delete</button>
            </div>
          ))}
        </div>
      )}

      {/* PAGE BUILDER TAB */}
      {activeTab === "sections" && (
        <div className="card">

          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => addSection("content")}>+ Content</button>
            <button onClick={() => addSection("faq")}>+ FAQ</button>
            <button onClick={() => addSection("cta")}>+ CTA</button>
            <button onClick={() => addSection("image")}>+ Image</button>
          </div>

          {sections.map((s) => (
            <div key={s.id} className="section-card">

              <select
                value={s.section_type}
                onChange={(e) =>
                  setSections(
                    sections.map((x) =>
                      x.id === s.id
                        ? { ...x, section_type: e.target.value }
                        : x
                    )
                  )
                }
              >
                <option value="content">Content</option>
                <option value="faq">FAQ</option>
                <option value="cta">CTA</option>
                <option value="image">Image</option>
              </select>

              {s.section_type !== "image" && (
                <>
                  <input
                    placeholder="Title"
                    value={s.title}
                    onChange={(e) =>
                      setSections(
                        sections.map((x) =>
                          x.id === s.id
                            ? { ...x, title: e.target.value }
                            : x
                        )
                      )
                    }
                  />

                  <input
                    placeholder="Subtitle"
                    value={s.subtitle || ""}
                    onChange={(e) =>
                      setSections(
                        sections.map((x) =>
                          x.id === s.id
                            ? { ...x, subtitle: e.target.value }
                            : x
                        )
                      )
                    }
                  />

                  <textarea
                    placeholder="Content"
                    value={s.content}
                    onChange={(e) =>
                      setSections(
                        sections.map((x) =>
                          x.id === s.id
                            ? { ...x, content: e.target.value }
                            : x
                        )
                      )
                    }
                  />
                </>
              )}

              {s.image_url && (
                <img
                  src={`${BASE_URL}${s.image_url}`}
                  alt=""
                  style={{ width: 120 }}
                />
              )}

              <input
                type="file"
                onChange={(e) =>
                  setSections(
                    sections.map((x) =>
                      x.id === s.id
                        ? { ...x, image: e.target.files[0] }
                        : x
                    )
                  )
                }
              />

              <button onClick={() => saveSection(s)}>Save</button>
              <button onClick={() => deleteSection(s.id)}>Delete</button>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}
