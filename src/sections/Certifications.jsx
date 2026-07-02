import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import Button from "../components/Button";
import { CERTIFICATIONS } from "../data/misc";
import { fadeUp, viewport } from "../utils/motion";

export default function Certifications() {
  return (
    <section id="certifications" className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
      <SectionHeading eyebrow="Certifications" title="" />

      <div className="grid gap-6">
        {CERTIFICATIONS.map((cert, i) => (
          <motion.div key={cert.title} initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp} custom={i * 0.1}>
            <GlassCard className="sm:flex sm:items-start sm:gap-6">
              <span className="h-14 w-14 shrink-0 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)] mb-4 sm:mb-0">
                <Award size={24} />
              </span>
              <div className="flex-1">
                <h3 className="font-display text-xl font-bold">{cert.subject}</h3>
                <p className="text-sm text-[var(--color-muted)] mt-1">
                  {cert.title} · {cert.issuer}
                </p>
                {cert.instructor && <p className="text-sm text-[var(--color-muted)]">Instructor: {cert.instructor}</p>}
                <div className="flex flex-wrap gap-2 mt-4">
                  {cert.tags.map((tag) => (
                    <span key={tag} className="text-xs font-mono px-3 py-1 rounded-full border border-[var(--color-border)]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp} custom={CERTIFICATIONS.length * 0.1}>
        <Button
          as="a"
          href="https://drive.google.com/drive/folders/1CTBNqEEJ7nGyXbn3b1F0tS2aUYXya3jY?usp=drive_link"
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          icon={<ExternalLink size={16} />}
          className="w-full sm:w-auto"
        >
          View Certificates
        </Button>
      </motion.div>
    </section>
  );
}
