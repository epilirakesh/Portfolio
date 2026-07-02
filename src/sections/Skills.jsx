import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import { SKILL_CATEGORIES, SOFT_SKILLS } from "../data/skills";
import { fadeUp, staggerContainer, viewport } from "../utils/motion";

export default function Skills() {
  return (
    <section id="skills" className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
      <SectionHeading eyebrow="Skills" title="What I work with" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={staggerContainer}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {SKILL_CATEGORIES.map((cat, i) => (
          <motion.div key={cat.category} variants={fadeUp} custom={i * 0.08}>
            <GlassCard className="h-full">
              <h3 className="font-display font-semibold text-[var(--color-primary)]">{cat.category}</h3>
              <div className="flex flex-wrap gap-2 mt-4">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono px-3 py-1.5 rounded-full bg-white/5 border border-[var(--color-border)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-10">
        <h3 className="font-display font-semibold text-xl mb-6">Soft Skills</h3>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
          className="flex flex-wrap gap-3"
        >
          {SOFT_SKILLS.map((skill, i) => (
            <motion.span
              key={skill}
              variants={fadeUp}
              custom={i * 0.04}
              className="text-sm px-4 py-2 rounded-full glass text-[var(--color-secondary)]"
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
