import Link from "next/link";

export default function RoleCard({ title, description, slug }) {
  return (
    <Link href={`/roles/${slug}`} className="role-card">
      <h3>{title}</h3>

      <p>{description}</p>

      <span className="role-link">
        View Projects
      </span>

    </Link>
  );
}