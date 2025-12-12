import React from "react";

const variantMap = {
  accent: "bg-[rgba(var(--gradient-1),0.18)] text-[var(--text)] border border-[rgba(var(--gradient-1),0.45)]",
  subtle: "bg-white/5 text-[var(--text)] border border-white/10",
  outline: "bg-transparent text-[var(--text)] border border-white/40",
};

export default function Badge({
  as: Component = "span",
  variant = "accent",
  className = "",
  children,
  icon = null,
  iconPosition = "left",
  pill = true,
  ...rest
}) {
  const composedClass = [
    "inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase px-3 py-1",
    pill ? "rounded-full" : "rounded-xl",
    variantMap[variant] ?? variantMap.accent,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component className={composedClass} {...rest}>
      {icon && iconPosition === "left" ? <span aria-hidden="true">{icon}</span> : null}
      <span>{children}</span>
      {icon && iconPosition === "right" ? <span aria-hidden="true">{icon}</span> : null}
    </Component>
  );
}
