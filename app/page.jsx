"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RoleCards from "@/components/RoleCards";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ExperienceCard from "@/components/ExperienceCard";
import { experiences } from "@/data/experience";

export default function Home() {
  const education = [
    {
      date: "August 2022 - Present",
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

      <section id="education" className="split-section">
        <header className="split-aside">
          <p className="section-kicker">Background</p>
          <h2 className="section-title">Education</h2>
        </header>

        <ol className="edu-list">
          {education.map((item) => (
            <li key={item.date} className="edu-row">
              <span className="edu-date">{item.date}</span>
              <span className="edu-school">{item.institution}</span>
              <span className="edu-major">{item.title}</span>
            </li>
          ))}
        </ol>
      </section>

      <RoleCards />

      <section id="experience" className="split-section">
        <header className="split-aside">
          <p className="section-kicker">Beyond the code</p>
          <h2 className="section-title">Organization &amp; Volunteer</h2>
          <p className="section-description">
            Leadership, committee work, and volunteering alongside my studies.
          </p>
        </header>

        <div className="exp-list">
          {experiences.map((item) => (
            <ExperienceCard
              key={item.slug}
              date={item.date}
              title={item.title}
              organization={item.organization}
              slug={item.slug}
            />
          ))}
        </div>
      </section>

      <Contact />

      <Footer />

    </main>
  );
}
