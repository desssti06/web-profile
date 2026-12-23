import RoleCard from "./RoleCard";
import { projects, roles } from "@/data/projects";
import { BarChart3, BrainCircuit } from "lucide-react";

const roleCards = [
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    image: "/project-preview/foodsegmentation.png",
    icon: <BrainCircuit aria-hidden="true" />,
    featured: true,
  },
  {
    slug: "data-scientist",
    title: "Data Science",
    image: "/project-preview/recomendation.png",
    icon: <BarChart3 aria-hidden="true" />,
  },
  {
    slug: "frontend-engineer",
    title: "Frontend",
    image: "/project-preview/onlinetest.png",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="role-card-react-icon">
        <ellipse cx="12" cy="12" rx="10" ry="3.8" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
        <circle cx="12" cy="12" r="1.6" />
      </svg>
    ),
  },
];

export default function RoleCards() {
  return (
    <section id="work" className="roles-section">
      <div className="roles-content">
        <header className="roles-heading">
          <p className="roles-eyebrow"><span aria-hidden="true" /> Projects</p>
          <div className="roles-heading-main">
            <h2 className="section-title">Explore My Work</h2>
            <p className="section-description">
              Choose a path to see my selected projects in each field.
            </p>
          </div>
        </header>

        <div className="roles-grid">
          {roleCards.map(({ slug, title, image, icon, featured }) => {
            const role = roles[slug];
            const projectCount = projects.filter((project) => project.role === slug).length;

            return (
              <RoleCard
                key={slug}
                title={title}
                description={role.description}
                icon={icon}
                slug={slug}
                image={image}
                projectCount={projectCount}
                featured={featured}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}