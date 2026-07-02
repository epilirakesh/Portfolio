import { motion } from "framer-motion";
import { fadeUp, viewport } from "../utils/motion";

export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={fadeUp}
      className={`mb-14 max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <span className="inline-block text-base font-mono tracking-widest uppercase text-[var(--color-primary)] mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">{title}</h2>
      {description && (
        <p className="mt-4 text-[var(--color-muted)] text-base leading-relaxed">{description}</p>
      )}
    </motion.div>
  );
}
