import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { FaLinkedinIn, FaInstagram } from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import Button from "../components/Button";
import { CONTACT } from "../constants/config";
import { fadeUp, staggerContainer, viewport } from "../utils/motion";

const CONTACT_ITEMS = [
  { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Mail, label: "Outlook", value: CONTACT.outlook, href: `mailto:${CONTACT.outlook}` },
  { icon: Phone, label: "Phone", value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Location", value: CONTACT.location, href: null },
];

const SOCIALS = [
  { icon: FaLinkedinIn, href: CONTACT.linkedin, label: "LinkedIn" },
  { icon: FaInstagram, href: CONTACT.instagram, label: "Instagram" },
  { icon: Mail, href: `mailto:${CONTACT.email}`, label: "Email" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // EmailJS-ready placeholder — wire up emailjs.send() here with your service/template IDs.
    setStatus("sent");
    setTimeout(() => setStatus(null), 3000);
  };

  return (
    <section id="contact" className="py-16 px-6 lg:px-10 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Contact"
        title="Let's talk"
        description="Open to internships, collaborations, and interesting conversations."
      />

      <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={staggerContainer}
          className="space-y-4"
        >
          {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }, i) => (
            <motion.div key={label} variants={fadeUp} custom={i * 0.08}>
              <GlassCard hover={false} className="flex items-center gap-4 py-4">
                <span className="h-11 w-11 shrink-0 rounded-xl bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)]">
                  <Icon size={18} />
                </span>
                <div>
                  <p className="text-xs text-[var(--color-muted)] uppercase tracking-wide">{label}</p>
                  {href ? (
                    <a href={href} className="focus-ring text-sm font-medium hover:text-[var(--color-primary)]">
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium">{value}</p>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}

          <motion.div variants={fadeUp} custom={0.3} className="flex gap-3 pt-2">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="focus-ring h-11 w-11 rounded-full glass flex items-center justify-center hover:text-[var(--color-primary)] hover:-translate-y-1 transition-all"
              >
                <Icon size={17} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp}>
          <GlassCard hover={false}>
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
              <Field label="Name" name="name" value={form.name} onChange={handleChange} />
              <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} />
              <Field label="Subject" name="subject" value={form.subject} onChange={handleChange} full />
              <div className="sm:col-span-2">
                <label className="text-xs text-[var(--color-muted)] uppercase tracking-wide">Message</label>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="focus-ring mt-2 w-full rounded-xl bg-white/5 border border-[var(--color-border)] px-4 py-3 text-sm outline-none resize-none"
                  placeholder="What's on your mind?"
                />
              </div>
              <div className="sm:col-span-2 flex items-center gap-4">
                <Button as="button" variant="primary" icon={<Send size={15} />}>
                  {status === "sent" ? "Message Sent" : "Send Message"}
                </Button>
                {status === "sent" && (
                  <span className="text-xs text-[var(--color-secondary)]">Thanks — I'll get back to you soon.</span>
                )}
              </div>
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

function Field({ label, name, value, onChange, type = "text", full = false }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="text-xs text-[var(--color-muted)] uppercase tracking-wide">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="focus-ring mt-2 w-full rounded-xl bg-white/5 border border-[var(--color-border)] px-4 py-3 text-sm outline-none"
        placeholder={label}
      />
    </div>
  );
}
