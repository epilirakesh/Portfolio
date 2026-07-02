import { motion } from "framer-motion";

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  icon,
  className = "",
  as = "a",
}) {
  const base =
    "focus-ring inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300";
  const styles = {
    primary:
      "bg-[var(--color-primary)] text-[#0F172A] hover:shadow-[0_0_28px_-2px_var(--color-primary)]",
    secondary:
      "border border-[var(--color-primary)]/40 text-[var(--color-text)] hover:border-[var(--color-primary)] hover:shadow-[0_0_20px_-4px_var(--color-primary)]",
    ghost: "text-[var(--color-muted)] hover:text-[var(--color-primary)]",
  };

  const Comp = as === "a" ? motion.a : motion.button;

  return (
    <Comp
      href={as === "a" ? href : undefined}
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      whileHover={{ scale: 1.01 }}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {children}
      {icon}
    </Comp>
  );
}
