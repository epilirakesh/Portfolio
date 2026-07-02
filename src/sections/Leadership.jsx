import { motion } from "framer-motion";
import { Users } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import { LEADERSHIP_ROLES, EVENT_VOLUNTEERING } from "../data/leadership";
import { fadeUp, staggerContainer, viewport } from "../utils/motion";

export default function Leadership() {
  return (
    <section id="leadership" className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Leadership"
        title="Leadership & campus experience"
        description="Roles where I learned to manage people, not just projects."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={staggerContainer}
        className="grid md:grid-cols-2 gap-6 mb-10"
      >
        {LEADERSHIP_ROLES.map((role, i) => (
          <motion.div key={role.title} variants={fadeUp} custom={i * 0.1}>
            <GlassCard className="h-full">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-10 w-10 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)]">
                  <Users size={18} />
                </span>
                <div>
                  <h3 className="font-display font-semibold text-lg">{role.title}</h3>
                  {role.subtitle && <p className="text-xs text-[var(--color-muted)]">{role.subtitle}</p>}
                </div>
              </div>
              <ul className="space-y-2">
                {role.points.map((point, idx) => (
                  <li key={idx} className="text-sm text-[var(--color-muted)] flex gap-2">
                    <span className="text-[var(--color-secondary)] mt-1">›</span>
                    {point}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      <h3 className="font-display font-semibold text-xl mb-6">Event Volunteering</h3>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={staggerContainer}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        {EVENT_VOLUNTEERING.map((ev, i) => (
          <motion.div key={ev.event} variants={fadeUp} custom={i * 0.08}>
            <GlassCard className="h-full">
              <h4 className="font-display font-semibold">{ev.event}</h4>
              {ev.subtitle && <p className="text-xs text-[var(--color-muted)] mb-2">{ev.subtitle}</p>}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {ev.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono px-2 py-1 rounded-full border border-[var(--color-border)] text-[var(--color-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
