import React from "react";

const variantClasses = {
  primary:
    "bg-gradient-to-r from-[rgb(var(--gradient-1))] to-[rgb(var(--gradient-2))] text-white shadow-[0_18px_40px_rgba(15,23,42,0.55)] hover:shadow-[0_25px_45px_rgba(15,23,42,0.45)]",
  secondary:
    "bg-[var(--surface)] text-[var(--text)] border border-white/10 hover:border-white/30",
  ghost:
    "bg-transparent text-[var(--text)] border border-white/10 hover:bg-white/5",
  outline:
    "bg-transparent text-white border border-white/40 hover:bg-white/10",
};

const sizeClasses = {
  sm: "px-4 py-2 text-sm rounded-xl",
  md: "px-6 py-3 text-base rounded-2xl",
  lg: "px-8 py-4 text-lg rounded-[2.5rem]",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  className = "",
  loading = false,
  icon = null,
  iconPosition = "left",
  children,
  ...rest
}) {
  const baseClass =
    "inline-flex items-center justify-center gap-2 font-semibold tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed";

  const composedClass = [baseClass, variantClasses[variant] ?? variantClasses.primary, sizeClasses[size] ?? sizeClasses.md, className]
    .filter(Boolean)
    .join(" ");

  return (
    <Component className={composedClass} aria-busy={loading} {...rest}>
      {loading && <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" aria-hidden="true" />}
      {!loading && icon && iconPosition === "left" ? <span className="inline-flex" aria-hidden="true">{icon}</span> : null}
      <span>{children}</span>
      {!loading && icon && iconPosition === "right" ? <span className="inline-flex" aria-hidden="true">{icon}</span> : null}
    </Component>
  );
}
