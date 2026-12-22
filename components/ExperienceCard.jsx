import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ExperienceCard({ date, title, organization, slug }) {
  return (
    <Link href={`/experience/${slug}`} className="exp-row">
      <span className="exp-date">{date}</span>
      <span className="exp-main">
        <span className="exp-org">{organization}</span>
        <span className="exp-role">{title}</span>
      </span>
      <span className="exp-arrow" aria-hidden="true">
        <ArrowUpRight size={20} />
      </span>
    </Link>
  );
}
