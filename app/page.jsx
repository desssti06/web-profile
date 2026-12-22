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

      <section id="education" className="info-page">
        <header className="info-header">
          <p className="section-kicker">Background</p>
          <h1>Education</h1>
        </header>

        <div className="education-timeline">
          {education.map((item) => (
            <div key={item.date} className="education-item">
              <div className="timeline-date">{item.date}</div>
              <div className="education-institution">{item.institution}</div>

              <div className="timeline-card">
                <h2>{item.title}</h2>
              </div>
            </div>
          ))}
        </div>
      </section>

      <RoleCards />

      <section id="experience" className="info-page">
        <header className="info-header">
          <p className="section-kicker">Beyond the code</p>
          <h1>Organization &amp; Volunteer</h1>
        </header>

        <div className="experience-grid">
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
