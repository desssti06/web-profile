import RoleCard from "./RoleCard";
import { roles, projects } from "@/data/projects";

const order = ["ai-engineer", "data-scientist", "frontend-engineer"];

export default function RoleCards() {
  return (
    <section id="work" className="roles-section">
      <div className="split-heading">
        <div className="flex flex-col gap-3">
          <p className="section-kicker">Projects</p>
          <h2 className="section-title">Explore My Work</h2>
        </div>
        <p className="section-description">
          Choose a path to see my selected projects in each field.
        </p>
      </div>

      <div className="roles-bento">
        {order.map((slug, index) => {
          const roleProjects = projects.filter((project) => project.role === slug);

          return (
            <RoleCard
              key={slug}
              slug={slug}
              title={roles[slug].shortTitle}
              description={roles[slug].description}
              count={roleProjects.length}
              image={roleProjects[0]?.image}
              featured={index === 0}
            />
          );
        })}
      </div>
    </section>
  );
}
