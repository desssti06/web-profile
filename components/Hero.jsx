import Image from "next/image";
import { ArrowDown, FileText } from "lucide-react";

const skills = [
  "Machine Learning",
  "Computer Vision",
  "Generative AI",
  "RAG & LLM",
  "Data Analysis",
  "Visualization",
  "React / Next.js",
  "UI / UX",
];

function SkillGroup({ hidden }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {skills.map((skill) => (
        <span key={skill} className="flex items-center gap-8">
          {skill}
          <i />
        </span>
      ))}
    </div>
  );
}

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Hello, I am
          </p>

          <h1>
            DESTI
            <br />
            <span>NUR IRAWATI</span>
          </h1>

          <h2>AI Engineer, Data Analyst &amp; Frontend Developer</h2>

          <p className="hero-description">
            I&apos;m passionate about AI, data, and web development. I like exploring new technologies, working on real-world projects, and turning what I learn into something meaningful.
          </p>

          <div className="hero-actions">
            <a href="/CV_Desti Nur Irawati.pdf" target="_blank" rel="noreferrer" className="cv-button">
              <FileText size={18} aria-hidden="true" />
              View CV
            </a>
            <a href="#work" className="hero-secondary">
              See my work
              <ArrowDown size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle" aria-hidden="true" />

          <Image
            src="/images/foto2.png"
            alt="Portrait of Desti Nur Irawati"
            width={680}
            height={780}
            priority
            className="hero-photo"
          />

          <div className="hero-badge hero-badge-top">
            <strong>Informatika</strong>
            <small>Institut Teknologi Kalimantan</small>
          </div>

          <div className="hero-badge hero-badge-bottom">
            <strong>AI · Data · Web</strong>
          </div>
        </div>
      </section>

      <div className="marquee" aria-label="Skills">
        <div className="marquee-track">
          <SkillGroup />
          <SkillGroup hidden />
        </div>
      </div>
    </>
  );
}
