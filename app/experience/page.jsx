"use client";

import Link from "next/link";
import ExperienceCard from "@/components/ExperienceCard";
import { experiences } from "@/data/experience";

export default function ExperiencePage() {
  return (
    <main className="info-page">
      <Link href="/" className="back-button">
        Back to Home
      </Link>

      <header className="info-header">
        <h1>Organization &amp; Volunteer</h1>
      </header>

      <section className="experience-grid">
        {experiences.map((item) => (
          <ExperienceCard
            key={item.slug}
            date={item.date}
            title={item.title}
            organization={item.organization}
            slug={item.slug}
          />
        ))}
      </section>
    </main>
  );
}
