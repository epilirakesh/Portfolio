import { motion } from "framer-motion";
import { Satellite, Droplet } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import Button from "../components/Button";
import { PROJECTS } from "../data/projects";
import { fadeUp, viewport } from "../utils/motion";

export default function Projects() {
  const [sar, bloodlives] = PROJECTS;

  return (
    <section id="projects" className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
      <SectionHeading eyebrow="MAJOR PROJECTS" title="" />

      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8">
        <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp}>
          <ProjectCard className="h-full">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-11 w-11 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)]">
                <Satellite size={20} />
              </span>
              <span className="text-xs font-mono text-[var(--color-muted)] uppercase tracking-wide">
                {sar.type}
              </span>
            </div>

            <h3 className="font-display text-2xl font-bold leading-snug">{sar.title}</h3>

            <div className="flex flex-wrap gap-2 mt-4 mb-6">
              {sar.software.map((s) => (
                <span key={s} className="text-xs font-mono px-3 py-1 rounded-full border border-[var(--color-border)]">
                  {s}
                </span>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-5 text-sm">
              <Detail label="Overview" text={sar.overview} />
              <Detail label="Methodology" text={sar.methodology} />
              <Detail label="Processing Workflow" text={sar.workflow} />
              <Detail label="Results" text={sar.results} />
              <Detail label="Challenges" text={sar.challenges} />
              <Detail label="Learning Outcomes" text={sar.outcomes} />
            </div>

            <div className="mt-7">
              <Button as="a" href={sar.pdfLink || "#"} target="_blank" rel="noopener noreferrer" variant="secondary">
                {sar.cta}
              </Button>
            </div>
          </ProjectCard>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp} custom={0.1}>
          <ProjectCard className="h-full flex flex-col">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-11 w-11 rounded-xl bg-[var(--color-secondary)]/10 flex items-center justify-center text-[var(--color-secondary)]">
                <Droplet size={20} />
              </span>
            </div>

            <h3 className="font-display text-2xl font-bold">{bloodlives.title}</h3>
            <p className="text-sm text-[var(--color-muted)] mt-1">{bloodlives.subtitle}</p>

            <p className="mt-4 text-sm text-[var(--color-muted)] leading-relaxed">
              {bloodlives.description}
            </p>

            <div className="flex flex-wrap gap-2 my-5">
              {bloodlives.stack.map((s) => (
                <span key={s} className="text-xs font-mono px-3 py-1 rounded-full border border-[var(--color-border)]">
                  {s}
                </span>
              ))}
            </div>

            {bloodlives.features && (
              <div className="mt-4">
                <span className="text-[var(--color-secondary)] font-mono text-xs uppercase tracking-wide">Key Features</span>
                <ul className="mt-2 space-y-1">
                  {bloodlives.features.map((feature, i) => (
                    <li key={i} className="text-xs text-[var(--color-muted)] flex items-start gap-2">
                      <span className="text-[var(--color-primary)]">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {bloodlives.highlights && (
              <div className="mt-4">
                <span className="text-[var(--color-secondary)] font-mono text-xs uppercase tracking-wide">Highlights</span>
                <ul className="mt-2 space-y-1">
                  {bloodlives.highlights.map((highlight, i) => (
                    <li key={i} className="text-xs text-[var(--color-muted)] flex items-start gap-2">
                      <span className="text-[var(--color-primary)]">•</span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex gap-3 mt-auto">
              <Button as="a" href={bloodlives.liveDemo} target="_blank" rel="noopener noreferrer" variant="primary" className="!px-5 !py-2.5 text-xs">
                Live Demo
              </Button>
              <Button as="a" href={bloodlives.Github} target="_blank" rel="noopener noreferrer" variant="secondary" className="!px-5 !py-2.5 text-xs">
                Github Link
              </Button>
            </div>
          </ProjectCard>
        </motion.div>
      </div>
    </section>
  );
}

function Detail({ label, text }) {
  return (
    <div>
      <span className="text-[var(--color-secondary)] font-mono text-xs uppercase tracking-wide">{label}</span>
      <p className="text-[var(--color-muted)] mt-1 leading-relaxed">{text}</p>
    </div>
  );
}
