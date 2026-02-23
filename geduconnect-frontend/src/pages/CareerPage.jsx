import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import api from "../api/api";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export default function CareerPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    api
      .get("/careers/public")
      .then(res => {
        setData(res.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div id="pageLoader">Loading...</div>;
  if (!data) return <div>No Data Found</div>;

  const { page, jobs, faqs } = data;

  return (
    <>
      {/* ================= SEO ================= */}
      <Helmet>
        <title>{page?.meta_title || "Careers - G Educonnect"}</title>
        <meta
          name="description"
          content={
            page?.meta_description ||
            "Explore exciting career opportunities at G Educonnect."
          }
        />
      </Helmet>

      {/* ================= HERO ================= */}
      <div
        className="about-new"
        style={
          page?.hero_image
            ? {
                backgroundImage: `url(${BASE_URL}${page.hero_image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat"
              }
            : {}
        }
      >
        <div className="about-new-head">
          <h1>{page?.hero_title}</h1>
        </div>
      </div>

      {/* ================= JOIN SECTION ================= */}
      <section className="row-section">
        <div className="container">
          <div className="about-us">
            <div className="about-content mr-70">
              <h2>{page?.join_title}</h2>
              <p>{page?.join_description}</p>

              {page?.resume_email && (
                <span>
                  Send your resume to{" "}
                  <a
                    href={`mailto:${page.resume_email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {page.resume_email}
                  </a>
                </span>
              )}
            </div>

            {page?.join_image && (
              <div className="about-img">
                <img
                  src={`${BASE_URL}${page.join_image}`}
                  alt="Join G Educonnect Team"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= JOB TABLE ================= */}
      {jobs?.length > 0 && (
        <section className="row-section bg-light">
          <div className="container">
            <div className="hiring">
              <h2>We Are Hiring</h2>

              <div className="job-table">
                <table>
                  <thead>
                    <tr>
                      <th>Position</th>
                      <th>Location</th>
                      <th>Experience</th>
                      <th>Salary</th>
                      <th>Apply</th>
                    </tr>
                  </thead>

                  <tbody>
                    {jobs.map(job => (
                      <tr key={job.id}>
                        <td>{job.position}</td>
                        <td>{job.location}</td>
                        <td>{job.experience}</td>
                        <td>{job.salary_range}</td>
                        <td>
                          {job.is_active === 1 ? (
                            <a
                              href={`mailto:${page.resume_email}?subject=${encodeURIComponent(
                                `Application for ${job.position}`
                              )}`}
                              className="apply-btn"
                            >
                              Apply Now
                            </a>
                          ) : (
                            "Closed"
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

     
    </>
  );
}