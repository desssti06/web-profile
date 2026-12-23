"use client";

import Image from "next/image";
import { ArrowDown, FileText, MapPin, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <p className="eyebrow">
          Hello, I am
        </p>

        <h1>
          DESTI
          <br />
          <span>NUR IRAWATI</span>
        </h1>

        <div className="hero-line" />

        <p className="hero-description">
          I’m passionate about AI, data, and web development. I like exploring new technologies, working on real-world projects, and turning what I learn into something meaningful.
        </p>

        <div className="hero-actions">
          <a href="/CV_Desti Nur Irawati.pdf" target="_blank" rel="noreferrer" className="cv-button">
            <FileText size={14} aria-hidden="true" />
            View CV
          </a>
          <a href="#work" className="hero-work-button">
            See my work
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="hero-facts">
          <div className="hero-fact hero-fact-opportunities">
            <Sparkles size={18} aria-hidden="true" />
            <div>
              <strong>Open to opportunities</strong>
              <span>AI, Machine Learning &amp; Software Engineering</span>
            </div>
          </div>
          <div className="hero-fact hero-fact-location">
            <MapPin size={18} aria-hidden="true" />
            <div>
              <span>Based in</span>
              <strong>Balikpapan, Indonesia</strong>
            </div>
          </div>
        </div>

      </div>

      <div className="hero-visual">

        <div className="hero-circle" />

        <Image
          src="/images/foto2.png"
          alt="Desti Nur Irawati"
          width={680}
          height={780}
          className="hero-photo"
        />

      </div>
    </section>
  );
}