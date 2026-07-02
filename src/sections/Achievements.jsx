import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import Button from "../components/Button";
import StatCounter from "../components/StatCounter";
import { ACHIEVEMENTS, CURRENTLY_LEARNING, STATS } from "../data/misc";
import { fadeUp, staggerContainer, viewport } from "../utils/motion";

export default function Achievements() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? ACHIEVEMENTS : ACHIEVEMENTS.slice(0, 4);

  return (
    <section id="achievements" className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
      <SectionHeading eyebrow="Achievements" title="Milestones worth noting" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={staggerContainer}
        className="grid gap-4 sm:grid-cols-2 mb-8"
      >
        <AnimatePresence initial={false}>
          {visible.map((a) => (
            <motion.div key={a.label} variants={fadeUp} layout>
              <GlassCard className="flex items-center gap-4 py-4">
                <span className="h-9 w-9 shrink-0 rounded-lg bg-[var(--color-secondary)]/10 flex items-center justify-center text-[var(--color-secondary)]">
                  <Trophy size={16} />
                </span>
                <span className="text-sm font-medium">
                  {a.value ? `${a.label} — ${a.value}` : a.label}
                </span>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {ACHIEVEMENTS.length > 4 && (
        <div className="mb-20">
          <Button as="button" onClick={() => setShowAll((s) => !s)} variant="ghost">
            {showAll ? "Show Less" : "View More"}
          </Button>
        </div>
      )}

      <div className="rounded-3xl glass p-8 sm:p-12 mb-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
          {STATS.map((s) => (
            <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </div>

      <h3 className="font-display font-semibold text-xl mb-2">Currently Learning</h3>
      <p className="text-[var(--color-muted)] text-sm mb-8">Learning never stops.</p>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={staggerContainer}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {CURRENTLY_LEARNING.map((item, i) => (
          <motion.div key={item.title} variants={fadeUp} custom={i * 0.06}>
            <GlassCard>
              <h4 className="font-display font-semibold text-[var(--color-primary)]">{item.title}</h4>
              <p className="text-sm text-[var(--color-muted)] mt-1.5">{item.description}</p>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
