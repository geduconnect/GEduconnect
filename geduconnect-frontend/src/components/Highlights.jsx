import { useEffect, useState, useRef } from "react";
import api from "../api/api";

/* Optimized Counter */
function Counter({ target }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          startCounting();
        }
      },
      { threshold: 0.3 } // trigger earlier (faster feel)
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  const startCounting = () => {
    let startTimestamp = null;
    const duration = 1000; // 🔥 faster (1 second)

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = timestamp - startTimestamp;
      const percentage = Math.min(progress / duration, 1);

      // Smooth ease-out animation
      const eased = 1 - Math.pow(1 - percentage, 3);

      setCount(Math.floor(eased * target));

      if (progress < duration) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(step);
  };

  return <h2 ref={ref}>{count.toLocaleString()}+</h2>;
}

export default function Highlights() {
  const [highlights, setHighlights] = useState([]);

  useEffect(() => {
    const fetchHighlights = async () => {
      try {
        const res = await api.get("/public/highlights");
        setHighlights(res.data || []);
      } catch (err) {
        console.error("Error loading highlights:", err);
      }
    };

    fetchHighlights();
  }, []);

  if (!highlights.length) return null;

  return (
    <section className="row-section bg-light">
      <div className="container">
        <div className="highlights">

          <div className="high-head">
            <h2>Highlights</h2>
            <span>
              Education Through People, Partnerships & Purpose
            </span>
          </div>

          <div className="high-content">
            {highlights.map((item, index) => (
              <div className="high-child" key={index}>
                <Counter target={Number(item.value)} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}