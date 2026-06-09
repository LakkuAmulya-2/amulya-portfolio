"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const roles = [
  {
    role: "AI Engineer (Stealth Mode Startup)",
    company: "Admita AI",
    period: "Aug 2025 – Present",
    bullets: [
      "Built agentic AI systems using LangChain and LangGraph",
      "Designed RAG pipelines with 95% semantic search precision",
      "Developed FastAPI backends with agent memory management"
    ]
  },
  {
    role: "Software Development Engineer I",
    company: "Amadeus Labs",
    period: "Jul 2024 – Aug 2025",
    bullets: [
      "Built FareXpert AI assistant using GPT-4 + RAG, reducing query resolution time by 25%",
      "Developed document ingestion and semantic retrieval pipelines"
    ]
  },
  {
    role: "Software Developer Intern",
    company: "Amadeus Labs",
    period: "Feb 2024 – Jul 2024",
    bullets: ["Built carbon footprint tracking platform processing 10M+ metrics/day"]
  },
  {
    role: "Data Analytics Trainee",
    company: "PwC India",
    period: "Jun 2023 – Dec 2023",
    bullets: ["Built ML forecasting models with 88% accuracy"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-sm font-mono text-accent mb-3">// Experience</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Where I&apos;ve <span className="gradient-text">built</span>.
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent2 to-transparent md:-translate-x-1/2" />

          {roles.map((r, i) => (
            <motion.div
              key={r.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative mb-10 md:w-1/2 ${
                i % 2 === 0 ? "md:pr-10" : "md:ml-auto md:pl-10"
              } pl-12 md:pl-10`}
            >
              <div className="absolute left-4 md:left-auto md:right-auto top-4 -translate-x-1/2 md:translate-x-0 w-3 h-3 rounded-full bg-accent ring-4 ring-accent/20 z-10"
                   style={{ left: "1rem" }} />

              <div className="glass rounded-2xl p-6 card-hover">
                <div className="flex items-center gap-2 text-xs text-accent font-mono mb-2">
                  <Briefcase size={12} />
                  {r.period}
                </div>
                <h3 className="font-semibold text-lg leading-snug">{r.role}</h3>
                <p className="text-accent2 text-sm font-medium mb-3">{r.company}</p>
                <ul className="space-y-1.5">
                  {r.bullets.map((b) => (
                    <li key={b} className="text-sm text-muted flex gap-2">
                      <span className="text-accent mt-0.5">▸</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
