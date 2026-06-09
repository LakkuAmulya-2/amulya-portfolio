"use client";

import { motion } from "framer-motion";
import { Award, BookOpen } from "lucide-react";

const items = [
  {
    icon: Award,
    title: "Meta OpenENV Hackathon",
    detail: "Selected for the final round.",
    badge: "Finalist"
  },
  {
    icon: BookOpen,
    title: "Bitcoin Price Prediction",
    detail: "Published at ICACCCT 2022.",
    badge: "ICACCCT 2022"
  },
  {
    icon: BookOpen,
    title: "E-Health Records on Cloud",
    detail: "Published at IEEE ICESC 2023.",
    badge: "IEEE 2023"
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-sm font-mono text-accent mb-3">// Awards & Publications</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Recognized <span className="gradient-text">work</span>.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative glass rounded-2xl p-6 card-hover"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br from-accent/30 to-accent2/30 border border-white/10">
                    <Icon size={18} className="text-white" />
                  </div>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">
                    {it.badge}
                  </span>
                </div>
                <h3 className="font-semibold mb-1">{it.title}</h3>
                <p className="text-sm text-muted">{it.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
