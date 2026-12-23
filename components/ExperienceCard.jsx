import Link from "next/link";

export default function ExperienceCard({
  date,
  title,
  organization,
  displayTitle,
  slug,
  variant = "card",
}) {
  if (variant === "list") {
    return (
      <Link href={`/experience/${slug}`} className="experience-card">
        <span className="experience-date">{date}</span>
        <span className="experience-list-copy">
          <h2 className="experience-organization">
            {displayTitle || organization}
          </h2>
          <span className="experience-role">{title}</span>
        </span>
        <span className="experience-link" aria-hidden="true">
          ↗
        </span>
      </Link>
    );
  }

  return (
    <Link href={`/experience/${slug}`} className="experience-card">
      <span className="experience-date">{date}</span>
      <h2 className="experience-organization">{organization}</h2>
      <h2 className="experience-role">{title}</h2>
      <span className="experience-link">View Activities</span>
    </Link>
  );
}