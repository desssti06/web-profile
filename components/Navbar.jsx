"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link href="/" className="logo">
        DESTI NUR IRAWATI
      </Link>

      <div className="nav-links">
        <a href="#education">Education</a>
        <a href="#work">Projects</a>
        <a href="#experience">Organization &amp; Volunteer</a>
      </div>

      <div className="navbar-actions">
        <a href="#contact" className="navbar-cta">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </div>
    </nav>
  );
}