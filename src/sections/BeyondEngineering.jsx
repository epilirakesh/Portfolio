import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { BEYOND_ENGINEERING } from "../data/misc";
import { fadeUp, staggerContainer, viewport } from "../utils/motion";

export default function BeyondEngineering() {
  return (
    <section id="beyond" className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Beyond Engineering"
        title="Life outside the syllabus"
        description="A few of the things that keep the rest of the picture interesting."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={staggerContainer}
        className="[column-count:1] sm:[column-count:2] lg:[column-count:4] gap-5 [column-gap:1.25rem]"
      >
        {BEYOND_ENGINEERING.map((item, i) => (
          <motion.div
            key={item.title}
            variants={fadeUp}
            custom={i * 0.07}
            className="mb-5 break-inside-avoid"
          >
            <div
              className={`relative rounded-2xl overflow-hidden glass min-h-[280px] flex flex-col justify-end p-5 group cursor-default`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="relative z-10">
                <h3 className="font-display font-semibold text-lg text-white">{item.title}</h3>
                <p className="text-sm text-white/90 mt-1">{item.caption}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
