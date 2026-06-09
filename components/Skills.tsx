"use client";

import { motion } from "framer-motion";
import { Bot, Brain, Database, Cloud, Code2 } from "lucide-react";

const groups = [
  {
    icon: Brain,
    title: "LLM & Gen AI",
    items: ["LangChain", "LangGraph", "CrewAI", "GPT-4o", "Claude", "Gemini", "Llama", "Hugging Face"],
    span: "md:col-span-2 md:row-span-2"
  },
  {
    icon: Bot,
    title: "Agentic AI",
    items: ["Multi-Agent Orchestration", "Tool Calling", "MCP Protocol", "ReAct", "Agent Memory"],
    span: "md:col-span-2"
  },
  {
    icon: Database,
    title: "RAG & Knowledge",
    items: ["Pinecone", "FAISS", "ChromaDB", "Hybrid Retrieval", "Semantic Search"],
    span: ""
  },
  {
    icon: Code2,
    title: "ML & Backend",
    items: ["Python", "PyTorch", "FastAPI", "PostgreSQL", "Redis", "Scikit-learn"],
    span: ""
  },
  {
    icon: Cloud,
    title: "Cloud & MLOps",
    items: ["AWS", "Docker", "MLflow", "LangSmith", "CI/CD"],
    span: "md:col-span-2"
  }
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-sm font-mono text-accent mb-3">// Skills</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            The <span className="gradient-text">stack</span> I ship with.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[180px]">
          {groups.map((g, i) => {
            const Icon = g.icon;
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`relative glass rounded-2xl p-6 card-hover overflow-hidden ${g.span}`}
              >
                <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-accent/10 blur-3xl" />
                <div className="relative flex flex-col h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br from-accent/30 to-accent2/30 border border-white/10">
                      <Icon size={18} className="text-white" />
                    </div>
                    <h3 className="font-semibold text-lg">{g.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {g.items.map((it) => (
                      <span
                        key={it}
                        className="px-2.5 py-1 text-xs rounded-md bg-white/5 border border-white/5 text-white/80"
                      >
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
