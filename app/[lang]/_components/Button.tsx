import Link from "next/link";
import type { ComponentProps } from "react";

const base = "state inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-center type-label transition-[border-radius] duration-200 active:rounded-xl disabled:opacity-60 disabled:cursor-wait";

const variants = {
  filled: "bg-primary-container text-on-primary-container",
  tonal: "bg-secondary-container text-on-secondary-container",
  outlined: "border border-outline text-on-surface",
  text: "px-4 text-primary",
};

export function buttonClass(variant: keyof typeof variants = "filled", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

export default function ButtonLink({
  variant,
  className,
  href,
  ...props
}: ComponentProps<"a"> & { href: string; variant?: keyof typeof variants }) {
  const classes = buttonClass(variant, className);
  if (href.startsWith("/") && !props.download) return <Link href={href} className={classes} {...props} />;
  const external = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <a href={href} className={classes} {...external} {...props} />;
}
