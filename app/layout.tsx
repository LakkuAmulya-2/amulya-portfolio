import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amulya Lakku — AI Engineer | Agentic AI & LLM Specialist",
  description:
    "AI Engineer specializing in Agentic AI, LangChain, LangGraph, RAG pipelines, and LLM applications. Building intelligent autonomous systems at Admita AI.",
  keywords: [
    "Amulya Lakku",
    "AI Engineer",
    "Agentic AI",
    "LangChain",
    "LangGraph",
    "LLM Engineer",
    "RAG",
    "GPT-4",
    "Machine Learning",
    "Bengaluru"
  ],
  authors: [{ name: "Amulya Lakku" }],
  openGraph: {
    title: "Amulya Lakku — AI Engineer",
    description:
      "Building intelligent systems with LangChain, LangGraph & GPT-4. Agentic AI, RAG, LLM specialist.",
    url: "https://amulya-lakku.vercel.app",
    siteName: "Amulya Lakku Portfolio",
    images: [{ url: "/profile.jpg", width: 537, height: 537, alt: "Amulya Lakku" }],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Amulya Lakku — AI Engineer",
    description: "Agentic AI & LLM Specialist building autonomous systems.",
    images: ["/profile.jpg"]
  },
  icons: { icon: "/profile.jpg" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
