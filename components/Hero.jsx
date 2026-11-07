"use client";

import Image from "next/image";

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

        <h2>
          AI Engineer, Data Analyst &amp; Frontend Developer
        </h2>

        <p className="hero-description">
          I’m passionate about AI, data, and web development. I like exploring new technologies, working on real-world projects, and turning what I learn into something meaningful.
        </p>

        <a href="\CV_Desti Nur Irawati.pdf" target="_blank" rel="noreferrer" className="cv-button">
          View CV
        </a>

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