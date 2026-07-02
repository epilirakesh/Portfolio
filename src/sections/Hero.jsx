import { motion } from "framer-motion";
import { PROFILE } from "../constants/config";
import TypingText from "../components/TypingText";
import ScanBackground from "../components/ScanBackground";
import Button from "../components/Button";
import { fadeUp, staggerContainer } from "../utils/motion";
import profileImage from "../assets/PROFILE!.jpg";

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      <ScanBackground />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 lg:px-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.span
            variants={fadeUp}
            className="inline-block font-mono text-sm tracking-widest uppercase text-[var(--color-primary)] mb-5"
          >
            Portfolio · {PROFILE.institute}
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg sm:text-xl text-[var(--color-muted)] max-w-xl"
          >
            {PROFILE.role}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-6 h-8 text-xl sm:text-2xl text-[var(--color-primary)]">
            <TypingText words={PROFILE.typingRoles} />
          </motion.div>

          <motion.p variants={fadeUp} className="mt-6 max-w-lg text-[var(--color-muted)] leading-relaxed">
            {PROFILE.tagline}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
            <Button as="button" onClick={() => scrollTo("journey")} variant="primary">
              Explore My Journey
            </Button>
            <Button as="button" onClick={() => scrollTo("contact")} variant="secondary">
              Contact Me
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto"
        >
          <div className="relative w-64 sm:w-80 mx-auto">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[var(--color-primary)]/30 to-[var(--color-secondary)]/20 blur-2xl" />
            <div className="relative rounded-[2rem] glass overflow-hidden">
              <img
                src={profileImage}
                alt="Profile"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo("about")}
        aria-label="Scroll to About section"
        className="focus-ring absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--color-muted)]"
      >
        ↓
      </motion.button>
    </section>
  );
}
