import { useEffect, useState } from "react";
import api from "../api/api";

export default function HomeTestimonials() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/public/testimonials").then(res => {
      setData(res.data.slice(0, 4)); // show only 4 on home
    });
  }, []);

  return (
    <section className="row-section bg-light">
      <div className="container">
        <div className="testimonial">
          <div className="test-head">
            <h2>Testimonials</h2>
            <span>We think our clients say it best.</span>
          </div>

          <div className="test-body">
            {data.map((t) => (
              <div className="test-card" key={t.id}>
                <div className="tp-quote">“</div>
                <div className="test-mid">
                  <p>{t.message}</p>
                  <div className="alg-lt">
                    <h4>{t.name}</h4>
                    <span>{t.designation}</span>
                    <span>{t.organization}</span>
                  </div>
                </div>
                <div className="btm-quote">“</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
