import Link from "next/link";

export default function ExperienceCard({
  date,
  title,
  organization,
  slug,
}) {
  return (
    <Link href={`/experience/${slug}`} className="experience-card">
      <span className="experience-date">{date}</span>
      <h2 className="experience-organization">{organization}</h2>
      <h2 className="experience-role">{title}</h2>
      <span className="experience-link">View Activities</span>
    </Link>
  );
}