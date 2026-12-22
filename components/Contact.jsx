import { ArrowUpRight } from "lucide-react";

const links = [
  { label: "Email", value: "destinuriarawati06@gmail.com", href: "mailto:destinuriarawati06@gmail.com" },
  { label: "LinkedIn", value: "Desti Nur Irawati", href: "https://www.linkedin.com/in/desti-nur-irawati-498319333/", external: true },
  { label: "GitHub", value: "@desssti06", href: "https://github.com/desssti06", external: true },
];

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-bento">
        <div className="contact-intro">
          <p className="section-kicker">Contact</p>
          <h2>Let&apos;s Build Something Together</h2>
          <p>
            I&apos;m open to opportunities, collaborations, and interesting projects in AI, Machine Learning, and Software Engineering.
          </p>
        </div>

        <ul className="contact-list">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="contact-row"
                {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                <span className="flex flex-col gap-1 min-w-0">
                  <span className="contact-row-label">{link.label}</span>
                  <span className="contact-row-value">{link.value}</span>
                </span>
                <ArrowUpRight size={22} aria-hidden="true" className="shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
