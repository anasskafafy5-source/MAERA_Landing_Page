import Link from "next/link";

const variantClasses = {
  primary:
    "border-surface bg-surface text-foreground hover:border-background-secondary hover:bg-background-secondary",
  outline:
    "border-surface/70 bg-transparent text-surface hover:border-surface hover:bg-surface/10",
};

export default function CTA({
  href,
  children,
  variant = "primary",
  className = "",
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center border px-6 py-3 text-center text-[0.68rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-surface ${variantClasses[variant] ?? variantClasses.primary} ${className}`}
    >
      {children}
    </Link>
  );
}
