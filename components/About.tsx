"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[auto,1fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent to-accent2 blur-2xl opacity-40 rounded-full" />
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border-2 border-white/10 glow">
            <Image
              src="/profile.jpg"
              alt="Amulya Lakku"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="text-sm font-mono text-accent mb-3">// About</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Engineering <span className="gradient-text">autonomous</span> AI.
          </h2>
          <p className="text-muted text-lg leading-relaxed mb-4">
            I&apos;m an{" "}
            <span className="text-white font-medium">AI Engineer</span> with 2+
            years of experience building Agentic AI systems, RAG pipelines, and
            LLM-powered applications.
          </p>
          <p className="text-muted text-lg leading-relaxed mb-4">
            Currently designing autonomous AI workflows at{" "}
            <span className="text-white font-medium">Admita AI</span>. Previously
            shipped enterprise AI at{" "}
            <span className="text-white font-medium">Amadeus Labs</span> and
            analytics solutions at{" "}
            <span className="text-white font-medium">PwC</span>.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            {["Agentic AI", "LangGraph", "RAG", "GPT-4o", "FastAPI"].map((t) => (
              <span
                key={t}
                className="px-3 py-1 text-xs rounded-full glass text-white/80"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
