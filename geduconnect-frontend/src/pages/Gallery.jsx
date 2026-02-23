import { useEffect, useState } from "react";
import api from "../api/api";

/* Fix base URL properly */
const API_BASE =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const BASE_URL = API_BASE.replace("/api", "");

const getImageUrl = (path) => {
  if (!path) return "";
  return `${BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
};

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);

  const fetchGallery = async () => {
    try {
      const res = await api.get("/public/gallery");
      setImages(res.data || []);
    } catch (err) {
      console.error("Error loading gallery:", err);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const closeLightbox = () => {
    setActiveIndex(null);
    document.body.style.overflow = "auto";
  };

  const openLightbox = (index) => {
    setActiveIndex(index);
    document.body.style.overflow = "hidden";
  };
  const nextImage = () => {
    setActiveIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setActiveIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };
  useEffect(() => {
    const handleKey = (e) => {
      if (activeIndex === null) return;

      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "Escape") closeLightbox();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, images]);
  return (
    <>
      {/* HERO */}
      <section className="gallery-hero">
        <div className="gallery-hero-content">
          <h1>Our Gallery</h1>
          <p>Moments, Milestones & Memories at G Educonnect</p>
        </div>
      </section>

      {/* GRID */}
      <section className="row-section gallery-page">
        <div className="container">
          <div className="gallery-grid">
            {images.map((img, index) => (
              <div
                key={img.id}
                className="gallery-card"
                onClick={() => openLightbox(index)}
              >
                <img
                  src={getImageUrl(img.image_url)}
                  alt={img.title}
                  loading="lazy"
                />

                <div className="gallery-overlay">
                  <span>👁 Preview</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      {activeIndex !== null && (
        <div className="gallery-modal">
          <span className="modal-close" onClick={closeLightbox}>
            ×
          </span>

          {/* PREV BUTTON */}
          {images.length > 1 && (
            <span className="modal-prev" onClick={prevImage}>
              ‹
            </span>
          )}

          <img
            src={getImageUrl(images[activeIndex].image_url)}
            alt={images[activeIndex].title}
            className="modal-image"
          />

          {/* NEXT BUTTON */}
          {images.length > 1 && (
            <span className="modal-next" onClick={nextImage}>
              ›
            </span>
          )}

          <div className="modal-info">

            {images[activeIndex].date && (
              <p>
                <strong>Date:</strong>{" "}
                {new Date(images[activeIndex].date).toLocaleDateString("en-IN")}
              </p>
            )}
            {images[activeIndex].location && (
              <p><strong>Location:</strong> {images[activeIndex].location}</p>
            )}



            {images[activeIndex].category && (
              <p>
                <strong>Category:</strong> {images[activeIndex].category}
              </p>
            )}
          </div>
          <div className="modal-info">
            <h3>{images[activeIndex].title}</h3>


          </div>
          <div className="modal-info">
            <p>{images[activeIndex].caption}</p>


          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;