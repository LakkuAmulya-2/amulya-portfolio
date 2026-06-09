"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github, MapPin } from "lucide-react";

const links = [
  {
    icon: Mail,
    label: "Email",
    value: "lakkuamulya22@gmail.com",
    href: "mailto:lakkuamulya22@gmail.com"
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/amulya-lakku",
    href: "https://linkedin.com/in/amulya-lakku"
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/LakkuAmulya-2",
    href: "https://github.com/LakkuAmulya-2"
  }
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-mono text-accent mb-3">// Contact</p>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            Let&apos;s build <span className="gradient-text">something.</span>
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto mb-3">
            Open to AI Engineer roles, freelance agentic projects, and research
            collaborations.
          </p>
          <p className="inline-flex items-center gap-2 text-sm text-muted mb-12">
            <MapPin size={14} className="text-accent" />
            Bengaluru, India
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-4">
          {links.map((l, i) => {
            const Icon = l.icon;
            return (
              <motion.a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group glass rounded-2xl p-6 card-hover text-left"
              >
                <div className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br from-accent/30 to-accent2/30 border border-white/10 mb-4">
                  <Icon size={18} className="text-white" />
                </div>
                <p className="text-xs uppercase tracking-wider text-muted mb-1">
                  {l.label}
                </p>
                <p className="text-sm font-medium group-hover:text-accent transition break-all">
                  {l.value}
                </p>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
