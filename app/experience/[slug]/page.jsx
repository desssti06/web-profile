"use client";

import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { use, useRef } from "react";
import { experiences } from "@/data/experience";

export default function ExperienceDetailPage({ params }) {
  const { slug } = use(params);
  const galleryRef = useRef(null);
  const experience = experiences.find((item) => item.slug === slug);

  if (!experience) {
    notFound();
  }

  const isLeadershipLayout = experience.layout === "leadership";
  const galleryItems = isLeadershipLayout
    ? experience.gallery.slice(0, 3)
    : experience.gallery;
  const galleryHeroImage = experience.gallery.find((item) => item.image);

  function scrollGallery(direction) {
    galleryRef.current?.scrollBy({
      left: direction * galleryRef.current.clientWidth * 0.82,
      behavior: "smooth",
    });
  }

  return (
    <main className={`experience-detail${isLeadershipLayout ? " experience-detail--leadership" : ""}`}>
      {isLeadershipLayout ? (
        <>
          <Link href="/#experience" className="back-button">
            ← BACK TO EXPERIENCE
          </Link>

          <section className="leadership-header">
            <div className="leadership-header-grid">
              <div className="leadership-intro">
                <h1>{experience.displayTitle}</h1>
                <div className="leadership-meta">
                  <span>{experience.date}</span>
                  <span>{experience.location}</span>
                  <span className="leadership-badge">{experience.category}</span>
                </div>
                <h2>{experience.title}</h2>
                <p>{experience.overview}</p>
                <div className="leadership-metrics">
                  {experience.metrics.map((metric) => (
                    <span key={metric.label}>
                      <strong>{metric.value}</strong> {metric.label}
                    </span>
                  ))}
                </div>
                <p className="leadership-team-note">{experience.teamDescription}</p>
              </div>

              <div className="leadership-hero-image">
                <Image
                  src={experience.heroImage}
                  alt="Anggota HMIF ITK dalam kegiatan departemen"
                  fill
                  sizes="(max-width: 768px) 100vw, 34vw"
                  priority
                />
              </div>
            </div>
          </section>

          <div className="leadership-highlights">
            <section className="leadership-highlight">
              <h2>Tanggung Jawab</h2>
              <ul className="contribution-list">
                {experience.responsibilities.map((responsibility) => (
                  <li key={responsibility.title}>
                    <strong>{responsibility.title}</strong>
                    {" – "}
                    {responsibility.description}
                  </li>
                ))}
              </ul>
            </section>

            <section className="leadership-highlight">
              <h2>Pencapaian Utama</h2>
              <ul className="contribution-list">
                {experience.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            </section>
          </div>

        </>
      ) : (
        <>
          <Link href="/#experience" className="back-button">
            ← BACK TO EXPERIENCE
          </Link>

          <section className="experience-hero">
            <div className="experience-hero-content">
              <span className="project-category">{experience.organization}</span>
              {experience.category && (
                <span className="experience-category">{experience.category}</span>
              )}
              <h1>{experience.title}</h1>
              <span className="experience-hero-date">{experience.date}</span>
              <p>{experience.description}</p>
            </div>

            {galleryHeroImage ? (
              <div className="experience-hero-visual experience-hero-visual--image">
                <Image
                  src={galleryHeroImage.image}
                  alt={galleryHeroImage.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 35vw"
                  className="experience-hero-image"
                  priority
                />
              </div>
            ) : (
              <div className="experience-hero-visual">
                <strong>{experience.gallery.length}</strong>
                <small>Activity Gallery</small>
              </div>
            )}
          </section>

          {experience.metrics && (
            <section className="experience-metrics" aria-label="Leadership highlights">
              {experience.metrics.map((metric) => (
                <div className="experience-metric" key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </section>
          )}

          <section className="experience-detail-grid">
            <aside className="experience-sidebar">
              <div>
                <span>Role</span>
                <p>{experience.title}</p>
              </div>
              <div>
                <span>Organization</span>
                <p>{experience.organization}</p>
              </div>
              {experience.institution && (
                <div>
                  <span>Institution</span>
                  <p>{experience.institution}</p>
                </div>
              )}
              <div>
                <span>Date</span>
                <p>{experience.date}</p>
              </div>
              {experience.location && (
                <div>
                  <span>Location</span>
                  <p>{experience.location}</p>
                </div>
              )}
            </aside>

            <div className="experience-main">
              {experience.overview && (
                <section className="experience-detail-section">
                  <span className="detail-number">01</span>
                  <h2>Organization Overview</h2>
                  <p className="experience-overview">{experience.overview}</p>
                  {experience.teamDescription && (
                    <p className="experience-team-description">
                      {experience.teamDescription}
                    </p>
                  )}
                </section>
              )}

              <section className="experience-detail-section">
                <span className="detail-number">{experience.overview ? "02" : "01"}</span>
                <h2>My Responsibilities</h2>
                <ul className="contribution-list">
                  {experience.responsibilities.map((responsibility) => (
                    <li
                      key={
                        typeof responsibility === "string"
                          ? responsibility
                          : responsibility.title
                      }
                    >
                      {typeof responsibility === "string" ? (
                        responsibility
                      ) : (
                        <>
                          <strong>{responsibility.title}</strong>
                          {" – "}
                          {responsibility.description}
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </section>

              {experience.achievements && (
                <section className="experience-detail-section">
                  <span className="detail-number">{experience.overview ? "03" : "02"}</span>
                  <h2>Key Achievements</h2>
                  <ul className="contribution-list">
                    {experience.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                </section>
              )}

              {experience.programs && (
                <section className="experience-detail-section">
                  <span className="detail-number">{experience.overview ? "04" : "03"}</span>
                  <h2>Programs &amp; Activities</h2>
                  <ol className="experience-program-list">
                    {experience.programs.map((program, index) => (
                      <li key={program.title}>
                        <span className="experience-program-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <strong>{program.title}</strong>
                          <p>{program.description}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              )}
            </div>
          </section>
        </>
      )}

      {isLeadershipLayout ? (
        <section className="leadership-documentation">
          <h2>Dokumentasi</h2>
          <div className="leadership-gallery">
            {galleryItems.map((item, index) => (
              <article key={item.label} className="leadership-gallery-item">
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                )}
                <span>{item.title}</span>
                <i aria-hidden="true">0{index + 1}</i>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {isLeadershipLayout && (
        <section className="leadership-skills">
          <h2>Keahlian yang Dikembangkan</h2>
          <div>
            {experience.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>
      )}

      {isLeadershipLayout ? (
        <details className="leadership-programs">
          <summary>
            Program &amp; Kegiatan <span>{experience.programs.length} program</span>
          </summary>
          <ol>
            {experience.programs.map((program, index) => (
              <li key={program.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <strong>{program.title}</strong>
                  <p>{program.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </details>
      ) : (
        <section className="experience-gallery-section">
          <div className="experience-gallery-frame">
            <button type="button" className="gallery-arrow gallery-arrow-left" onClick={() => scrollGallery(-1)} aria-label="Previous activity">
              &#8592;
            </button>

            <div ref={galleryRef} className="experience-gallery" tabIndex="0">
              {galleryItems.map((item, index) => (
                <article key={item.label} className={`experience-gallery-item gallery-tone-${index + 1}`}>
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 86vw, 30vw"
                      className="experience-gallery-image"
                    />
                  )}
                  <span>{item.label}</span>
                  <strong>{item.title}</strong>
                  <i aria-hidden="true">0{index + 1}</i>
                </article>
              ))}
            </div>

            <button type="button" className="gallery-arrow gallery-arrow-right" onClick={() => scrollGallery(1)} aria-label="Next activity">
              &#8594;
            </button>
          </div>
        </section>
      )}
    </main>
  );
}