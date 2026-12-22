"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { href: "#education", label: "Education" },
  { href: "#work", label: "Projects" },
  { href: "#experience", label: "Organization & Volunteer" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar" aria-label="Main">
      <Link href="/" className="logo">
        <span className="logo-mark" aria-hidden="true">DN</span>
        Desti Nur Irawati
      </Link>

      <div className="nav-links">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>

      <a href="#contact" className="nav-cta">
        Let&apos;s talk
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>

      <button
        type="button"
        className="menu-button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div id="mobile-menu" className="mobile-menu">
          {[...links, { href: "#contact", label: "Contact" }].map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
