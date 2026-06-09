"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Admita AI RAG System",
    description:
      "Agentic RAG pipeline for educational opportunity discovery with 95% semantic search precision.",
    stack: ["LangChain", "LangGraph", "FAISS", "Pinecone", "FastAPI"],
    tags: ["Agentic AI", "RAG", "LLM"],
    gradient: "from-purple-500/30 to-blue-500/30"
  },
  {
    title: "FareXpert AI Assistant",
    description:
      "AI-powered flight pricing assistant at Amadeus, reducing query resolution time by 25%.",
    stack: ["GPT-4", "LangChain", "ChromaDB", "FastAPI", "Redis"],
    tags: ["RAG", "NLP", "Enterprise AI"],
    gradient: "from-blue-500/30 to-cyan-500/30"
  },
  {
    title: "Carbon Footprint Tracker",
    description:
      "Real-time carbon tracking platform processing 10M+ metrics/day at 99.9% accuracy.",
    stack: ["Python", "Carbon Aware SDK", "AWS"],
    tags: ["MLOps", "Cloud", "Python"],
    gradient: "from-emerald-500/30 to-teal-500/30"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-sm font-mono text-accent mb-3">// Projects</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Selected <span className="gradient-text">work</span>.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative glass rounded-2xl p-6 card-hover overflow-hidden flex flex-col"
            >
              <div
                className={`absolute -top-20 -right-20 w-48 h-48 rounded-full bg-gradient-to-br ${p.gradient} blur-3xl`}
              />
              <div className="relative flex flex-col h-full">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-accent/30 text-accent/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                <p className="text-sm text-muted leading-relaxed mb-5">
                  {p.description}
                </p>

                <div className="mt-auto">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="text-xs px-2 py-0.5 rounded-md bg-white/5 border border-white/5"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                    <a
                      href="https://github.com/LakkuAmulya-2"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-white transition"
                    >
                      <Github size={14} /> Code
                    </a>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-white transition"
                    >
                      <ExternalLink size={14} /> Details
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
