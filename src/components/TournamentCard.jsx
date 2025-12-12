import React from "react";
import { Link } from "react-router-dom";

function TournamentCard({
  title,
  sport,
  image,
  alt = title,
  tags = [],
  stats = [],
  description,
  ctaLabel = "Register",
  ctaLink = "/contact",
  className = "",
  variant = "default",
}) {
  const variantStyles = {
    default: { card: "h-full min-h-[28rem] md:min-h-[30rem]", image: "h-56" },
    medium: { card: "h-full min-h-[24rem]", image: "h-52" },
    compact: { card: "h-full", image: "h-48" },
  };

  const styles = variantStyles[variant] || variantStyles.default;

  return (
    <div
      className={`glass gradient-border overflow-hidden hover-glow flex flex-col ${styles.card} ${className}`}
    >
      {image && (
        <div className={`${styles.image} w-full overflow-hidden`}>
          <img
            src={image}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
      )}
      <div className="p-5 space-y-4 flex-1 flex flex-col">
        <div className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden="true">
            🏅
          </span>
          <div>
            <h3 className="text-xl font-bold">{title}</h3>
            {sport && <p className="text-sm text-[var(--muted)]">{sport}</p>}
          </div>
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 text-xs mt-1">
            {tags.map((tag, index) => (
              <span
                key={`${tag.text}-${index}`}
                className={
                  tag.className ||
                  "px-3 py-1 rounded-full bg-white/10 border border-white/10 inline-flex items-center gap-2"
                }
              >
                {tag.icon && <span aria-hidden="true">{tag.icon}</span>}
                {tag.text}
              </span>
            ))}
          </div>
        )}

        {description && <p className="text-sm text-[var(--muted)] line-clamp-3">{description}</p>}

        {stats.length > 0 && (
          <div className="grid grid-cols-2 gap-3 text-sm text-[var(--muted)]">
            {stats.map((stat, index) => (
              <div key={`${stat.text}-${index}`} className="flex items-center gap-2">
                {stat.icon && <span aria-hidden="true">{stat.icon}</span>}
                <span>{stat.text}</span>
              </div>
            ))}
          </div>
        )}

        {ctaLabel && (
          <div className="pt-2 mt-auto">
            <Link to={ctaLink} className="btn w-full justify-center">
              {ctaLabel}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default React.memo(TournamentCard);
