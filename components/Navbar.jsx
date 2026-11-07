"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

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
        <a href="#contact">Contact</a>
      </div>

      <div className="navbar-actions">
        <button type="button" className="menu-button" aria-label="Open menu">
          <Menu size={20} />
        </button>
      </div>
    </nav>
  );
}