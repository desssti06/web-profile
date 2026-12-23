"use client";

import ExperienceCard from "@/components/ExperienceCard";
import { experiences } from "@/data/experience";

export default function ExperiencePage() {
  return (
    <main className="info-page experience-index">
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
    </main>
  );
}
