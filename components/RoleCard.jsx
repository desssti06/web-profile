import Link from "next/link";
import { BrainCircuit, ChartNoAxesCombined, CodeXml } from "lucide-react";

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

export default function RoleCard({ title, description, slug }) {
  const Icon = icons[slug] ?? CodeXml;

  return (
    <Link href={`/roles/${slug}`} className="role-card">
      <span className="role-icon" aria-hidden="true">
        <Icon size={24} />
      </span>

      <h3>{displayTitles[slug] ?? title}</h3>

      <p>{description}</p>

      <span className="role-link">View Projects</span>
    </Link>
  );
}
