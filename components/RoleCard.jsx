import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BrainCircuit, ChartNoAxesCombined, CodeXml } from "lucide-react";

const icons = {
  "ai-engineer": BrainCircuit,
  "data-scientist": ChartNoAxesCombined,
  "frontend-engineer": CodeXml,
};

const displayTitles = {
  "ai-engineer": "AI Engineer",
  "data-scientist": "Data Science",
  "frontend-engineer": "Frontend",
};

export default function RoleCard({ title, description, slug, count, image, featured }) {
  const Icon = icons[slug] ?? CodeXml;
  const name = displayTitles[slug] ?? title;

  return (
    <Link
      href={`/roles/${slug}`}
      className={`role-tile${featured ? " role-tile-featured" : ""}`}
    >
      <div className="role-tile-top">
        <span className="role-icon" aria-hidden="true">
          <Icon size={22} />
        </span>
        <span className="role-count">{count} projects</span>
      </div>

      <div className="role-tile-body">
        <h3>{name}</h3>
        <p>{description}</p>
      </div>

      {image && (
        <div className="role-preview">
          <Image
            src={image}
            alt={`Preview of a ${name} project`}
            fill
            sizes={featured ? "(min-width: 900px) 640px, 100vw" : "(min-width: 900px) 460px, 100vw"}
          />
        </div>
      )}

      <span className="role-arrow" aria-hidden="true">
        <ArrowUpRight size={20} />
      </span>
      <span className="sr-only">View {name} projects</span>
    </Link>
  );
}
