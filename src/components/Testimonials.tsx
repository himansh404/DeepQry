"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const testimonials = [
  {
    name: "Alex R.",
    text: "DeepQry saved me hours of research for my thesis. The reports are thorough and easy to understand.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    role: "Graduate Student",
  },
  {
    name: "Priya S.",
    text: "I love how I can store and revisit my research anytime. The AI is incredibly smart!",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    role: "Content Strategist",
  },
  {
    name: "Jordan M.",
    text: "The best tool for deep-dive research. The interface is beautiful and the results are top-notch.",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
    role: "Tech Journalist",
  },
];

export default function Testimonials() {
  return (
    <section style={{ maxWidth: 900, margin: "64px auto", zIndex: 2, position: "relative" }}>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        style={{
          color: "#6366f1", // theme blue
          fontSize: 36,
          fontWeight: 800,
          textAlign: "center",
          marginBottom: 32,
          letterSpacing: "-1px",
          textShadow: "0 2px 16px #0006",
        }}
      >
        What Users Say
      </motion.h2>
      <div
        style={{
          display: "flex",
          gap: 32,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            viewport={{ once: true }}
            style={{
              background: "linear-gradient(135deg, #23232b 80%, #6366f1 100%)",
              borderRadius: 16,
              padding: 32,
              boxShadow: "0 2px 8px #0002",
              color: "#e0e7ff",
              minWidth: 260,
              maxWidth: 320,
              textAlign: "center",
              border: "1.5px solid #23272f",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Image
              src={t.avatar}
              alt={t.name}
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                marginBottom: 16,
                objectFit: "cover",
                border: "3px solid #6366f1",
                boxShadow: "0 2px 8px #6366f1aa",
              }}
            />
            <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8, color: "#facc15" }}>{t.name}</div>
            <div style={{ color: "#a5b4fc", fontSize: 15, marginBottom: 4 }}>{t.role}</div>
            <div style={{ color: "#e0e7ff", fontSize: 15, fontStyle: "italic" }}>{t.text}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}