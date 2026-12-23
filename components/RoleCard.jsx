import Link from "next/link";
import Image from "next/image";

export default function RoleCard({
  title,
  description,
  icon,
  slug,
  image,
  projectCount,
  featured = false,
}) {
  return (
    <Link
      href={`/roles/${slug}`}
      className={`role-card${featured ? " role-card--featured" : ""}`}
    >
      <div className="role-card-topline">
        <span className={`role-card-icon role-card-icon--${slug}`} aria-hidden="true">
          {icon}
        </span>
        <span className="role-card-count">{projectCount} projects</span>
        <span className="role-card-arrow" aria-hidden="true">↗</span>
      </div>

      <div className="role-card-copy">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <div className="role-card-preview">
        <Image
          src={image}
          alt=""
          fill
          sizes={featured ? "(max-width: 900px) 100vw, 58vw" : "(max-width: 900px) 100vw, 42vw"}
        />
      </div>
    </Link>
  );
}