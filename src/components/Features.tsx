"use client";
import { motion } from "framer-motion";

const features = [
  {
    title: "Instant Deep Research",
    desc: "Get comprehensive, multi-source research reports in seconds.",
    icon: "⚡️",
  },
  {
    title: "Smart Extraction",
    desc: "AI extracts, summarizes, and analyzes the most relevant information.",
    icon: "🧠",
  },
  {
    title: "Save & Retrieve",
    desc: "Store your reports securely and access them anytime.",
    icon: "💾",
  },
  {
    title: "Customizable",
    desc: "Tailor your research scope, depth, and focus with simple controls.",
    icon: "🎛️",
  },
];

export default function Features() {
  return (
    <section id="features" style={{ maxWidth: 1000, margin: "64px auto", zIndex: 2, position: "relative" }}>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        style={{
          color: "#fff",
          fontSize: 36,
          fontWeight: 800,
          textAlign: "center",
          marginBottom: 32,
          letterSpacing: "-1px",
          textShadow: "0 2px 16px #0006",
        }}
      >
        Features
      </motion.h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 32,
        }}
      >
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            viewport={{ once: true }}
            style={{
              background: "linear-gradient(135deg, #23232b 80%, #6366f1 100%)",
              borderRadius: 16,
              padding: 32,
              boxShadow: "0 2px 8px #0002",
              textAlign: "center",
              color: "#fff",
              border: "1.5px solid #23272f",
              minHeight: 220,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{
              fontSize: 40,
              marginBottom: 16,
              background: "linear-gradient(90deg,#818cf8,#facc15)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "inline-block",
            }}>{f.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 22, marginBottom: 8 }}>{f.title}</div>
            <div style={{ color: "#c7d2fe", fontSize: 16 }}>{f.desc}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}