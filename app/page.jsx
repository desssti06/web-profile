"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RoleCards from "@/components/RoleCards";
import Contact from "@/components/Contact";
import ExperienceCard from "@/components/ExperienceCard";
import { experiences } from "@/data/experience";

export default function Home() {
  const education = [
    {
      date: "August 2022 - August 2026",
      institution: "Institut Teknologi Kalimantan",
      title: "Informatika",
    },
    {
      date: "July 2019 - May 2022",
      institution: "SMK Negeri 1 Balikpapan",
      title: "Rekayasa Perangkat Lunak",
    },
  ];

  return (
    <main>

      <Navbar />

      <Hero />

      <section className="skills-ticker" aria-label="Areas of expertise">
        <div className="skills-ticker-track">
          <div className="skills-ticker-group">
            <span>Computer Vision</span>
            <span>Generative AI</span>
            <span>RAG &amp; LLM</span>
            <span>Data Analysis</span>
            <span>Visualization</span>
            <span>React / Next.js</span>
          </div>
          <div className="skills-ticker-group" aria-hidden="true">
            <span>Computer Vision</span>
            <span>Generative AI</span>
            <span>RAG &amp; LLM</span>
            <span>Data Analysis</span>
            <span>Visualization</span>
            <span>React / Next.js</span>
          </div>
        </div>
      </section>

      <section id="education" className="info-page education-section">
        <header className="education-heading">
          <p className="education-eyebrow"><span aria-hidden="true" /> Background</p>
          <h1>Education</h1>
        </header>

        <div className="education-list">
          {education.map((item) => (
            <article key={item.date} className="education-entry">
              <div className="education-entry-heading">
                <h2>{item.institution}</h2>
                <p className="education-date">{item.date}</p>
              </div>
              <p className="education-degree">{item.title}</p>
            </article>
          ))}
        </div>
      </section>

      <RoleCards />

      <section id="experience" className="info-page experience-index">
        <header className="experience-index-intro">
          <span className="experience-index-eyebrow">Beyond the Code</span>
          <h1>Organization &amp; Volunteer</h1>
          <p>
            Leadership, committee work, and volunteering alongside my studies.
          </p>
        </header>

        <section
          className="experience-grid experience-index-list"
          aria-label="Organization and volunteer experience"
        >
          {experiences.map((item) => (
            <ExperienceCard
              key={item.slug}
              date={item.date}
              title={item.title}
              organization={item.organization}
              displayTitle={item.displayTitle}
              slug={item.slug}
              variant="list"
            />
          ))}
        </section>
      </section>

      <Contact />

    </main>
  );
}