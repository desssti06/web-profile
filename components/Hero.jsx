import Image from "next/image";
import { ArrowDown, FileText, MapPin, Sparkles } from "lucide-react";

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
    <section className="bento-hero" aria-label="Introduction">
      <div className="tile tile-intro">
        <p className="eyebrow">
          <span className="status-dot" aria-hidden="true" />
          Hello, I am
        </p>

        <h1 className="bento-name">
          Desti
          <br />
          <span>Nur Irawati</span>
        </h1>

        <div className="intro-bottom">
          <div className="flex flex-col gap-3">
            <h2 className="intro-role">AI Engineer, Data Analyst &amp; Frontend Developer</h2>
            <p className="intro-description">
              I&apos;m passionate about AI, data, and web development. I like exploring new technologies, working on real-world projects, and turning what I learn into something meaningful.
            </p>
          </div>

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
      </div>

      <div className="tile tile-photo">
        <Image
          src="/images/foto2.png"
          alt="Portrait of Desti Nur Irawati"
          width={680}
          height={780}
          priority
          className="tile-photo-img"
        />
        <span className="tile-photo-tag">AI · Data · Web</span>
      </div>

      <div className="tile tile-status">
        <Sparkles size={22} aria-hidden="true" />
        <div className="flex flex-col gap-1">
          <strong>Open to opportunities</strong>
          <span>AI, Machine Learning &amp; Software Engineering</span>
        </div>
      </div>

      <div className="tile tile-location">
        <MapPin size={22} aria-hidden="true" />
        <div className="flex flex-col gap-1">
          <span>Based in</span>
          <strong>Balikpapan, Indonesia</strong>
        </div>
      </div>

      <div className="tile tile-marquee" aria-label="Skills">
        <div className="marquee-track">
          <SkillGroup />
          <SkillGroup hidden />
        </div>
      </div>
    </section>
  );
}
