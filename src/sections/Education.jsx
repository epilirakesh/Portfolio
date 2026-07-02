import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import { EDUCATION } from "../data/education";
import { fadeUp, staggerContainer, viewport } from "../utils/motion";

export default function Education() {
  return (
    <section id="education" className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
      <SectionHeading eyebrow="Education" title="Academic record" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={staggerContainer}
        className="grid md:grid-cols-3 gap-6"
      >
        {EDUCATION.map((ed, i) => (
          <motion.div key={ed.degree + i} variants={fadeUp} custom={i * 0.1}>
            <GlassCard className="h-full flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs text-[var(--color-secondary)]">{ed.meta}</span>
                <h3 className="font-display text-xl font-bold mt-2">{ed.degree}</h3>
                <p className="text-sm text-[var(--color-muted)] mt-1">{ed.field}</p>
                <p className="text-sm text-[var(--color-muted)]">{ed.place}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[var(--color-border)]">
                <div className="font-display text-2xl font-bold text-gradient">{ed.score}</div>
                <div className="text-xs text-[var(--color-muted)] mt-1">{ed.scoreLabel}</div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
