import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { JOURNEY } from "../data/journey";
import { fadeUp, viewport } from "../utils/motion";

export default function Journey() {
  return (
    <section id="journey" className="py-16 px-6 lg:px-10 max-w-5xl mx-auto">
      <SectionHeading
        eyebrow="Journey"
        title="How I got here"
        description="Every milestone plotted along the way — a signal, not just a timestamp."
        align="center"
      />

      <div className="relative pl-8 sm:pl-0">
        <div className="absolute left-8 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--color-primary)]/60 via-[var(--color-primary)]/20 to-transparent" />

        <div className="space-y-10">
          {JOURNEY.map((item, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              variants={fadeUp}
              custom={0.05}
              className="relative sm:grid sm:grid-cols-2 sm:gap-10"
            >
              <span className="absolute left-8 sm:left-1/2 -translate-x-1/2 top-1.5 h-3 w-3 rounded-full bg-[var(--color-primary)] shadow-[0_0_12px_var(--color-primary)]" />

              <div className={i % 2 === 0 ? "sm:text-right sm:pr-12" : "sm:pl-12 sm:col-start-2"}>
                <span className="font-mono text-xs text-[var(--color-secondary)]">{item.year}</span>
                <h3 className="font-display font-semibold text-lg mt-1">{item.title}</h3>
                {item.detail && <p className="text-sm text-[var(--color-muted)] mt-1">{item.detail}</p>}
                {item.place && <p className="text-sm text-[var(--color-muted)]">{item.place}</p>}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
