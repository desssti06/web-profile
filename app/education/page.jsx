"use client";

import Link from "next/link";

export default function EducationPage() {
  const education = [
    { date: "August 2022 - Present", institution: "Institut Teknologi Kalimantan", title: "Informatika" },
    { date: "July 2019 - May 2022", institution: "SMK Negeri 1 Balikpapan", title: "Rekayasa Perangkat Lunak" },
  ];

  return (
    <main className="info-page">
      <Link href="/" className="back-button">
        Back to Home
      </Link>

      <header className="info-header">
        <h1>Education</h1>
      </header>

      <section className="education-timeline">
        {education.map((item) => (
          <div key={item.date} className="education-item">
            <div className="timeline-date">{item.date}</div>
            <div className="education-institution">{item.institution}</div>

            <div className="timeline-card">
              <h2>{item.title}</h2>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
