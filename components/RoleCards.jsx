import RoleCard from "./RoleCard";
import { roles } from "@/data/projects";

export default function RoleCards() {
  return (
    <section id="work" className="roles-section">

      <div className="section-heading">
        <p className="section-kicker">Projects</p>

        <h2 className="section-title">
          Explore My Work
        </h2>

        <p className="section-description">
          Choose a path to see my selected projects in each field.
        </p>
      </div>

      <div className="roles-grid">

        <RoleCard
          title={roles["ai-engineer"].shortTitle}
          description={roles["ai-engineer"].description}
          slug="ai-engineer"
        />

        <RoleCard
          title={roles["data-scientist"].shortTitle}
          description={roles["data-scientist"].description}
          slug="data-scientist"
        />

        <RoleCard
          title={roles["frontend-engineer"].shortTitle}
          description={roles["frontend-engineer"].description}
          slug="frontend-engineer"
        />

      </div>

    </section>
  );
}
