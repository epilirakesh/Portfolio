import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import { ABOUT_SUMMARY, ABOUT_HIGHLIGHTS, INTERESTS } from "../data/about";
import { fadeUp, staggerContainer, viewport } from "../utils/motion";

export default function About() {
  return (
    <section id="about" className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="About"
        title="A little about me"
        description="The short version of a story still being written."
      />

      <div className="grid lg:grid-cols-[1fr_1fr] gap-14">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
          className="space-y-5"
        >
          {ABOUT_SUMMARY.map((line, i) => (
            <motion.p key={i} variants={fadeUp} className="text-[var(--color-muted)] leading-relaxed text-lg">
              {line}
            </motion.p>
          ))}

          <motion.div variants={fadeUp} className="flex flex-wrap gap-2 pt-2">
            {INTERESTS.map((interest) => (
              <span
                key={interest}
                className="text-xs font-mono px-3 py-1.5 rounded-full border border-[var(--color-border)] text-[var(--color-primary)]"
              >
                {interest}
              </span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
          className="grid gap-5"
        >
          {ABOUT_HIGHLIGHTS.map((item, i) => (
            <motion.div key={item.title} variants={fadeUp} custom={i * 0.1}>
              <GlassCard>
                <h3 className="font-display font-semibold text-lg text-[var(--color-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--color-muted)] leading-relaxed">
                  {item.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
