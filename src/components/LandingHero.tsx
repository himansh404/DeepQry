"use client";
import { motion } from "framer-motion";

export default function LandingHero() {
  return (
    <section
      style={{
        minHeight: "60vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        paddingTop: 80,
        position: "relative",
        zIndex: 2,
      }}
    >
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={{
          fontSize: 56,
          fontWeight: 900,
          color: "#6366f1",
          marginBottom: 24,
          textShadow: "0 2px 16px #0008",
          letterSpacing: "-1px",
        }}
      >
        <span style={{
          background: "linear-gradient(90deg,#6366f1,#a5b4fc,#facc15)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          display: "inline-block"
        }}>
          AI Deep Research Agent
        </span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        style={{
          fontSize: 22,
          color: "#a5b4fc",
          maxWidth: 700,
          margin: "0 auto 32px auto",
          textShadow: "0 1px 8px #0005",
        }}
      >
        Instantly generate, analyze, and store in-depth research reports on any topic with the power of AI.
      </motion.p>
      <motion.img
        src="/demn.png"
        alt="3D AI Research"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        style={{
          width: 700,
          height: 340,
          objectFit: "cover",
          margin: "0 auto",
          borderRadius: 32,
          boxShadow: "0 8px 48px #6366f1cc",
          border: "4px solid #6366f1",
          background: "#23272f",
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.1 }}
        style={{
          marginTop: 40,
          display: "flex",
          gap: 24,
          justifyContent: "center",
        }}
      >
        <a
          href="/generate"
          style={{
            background: "linear-gradient(90deg,#6366f1,#facc15)",
            color: "#18181b",
            fontWeight: 700,
            fontSize: 20,
            borderRadius: 12,
            padding: "16px 40px",
            boxShadow: "0 2px 16px #6366f1aa",
            textDecoration: "none",
            transition: "background 0.2s, color 0.2s",
          }}
        >
          Try Now
        </a>
        <a
          href="#features"
          style={{
            background: "rgba(99,102,241,0.08)",
            color: "#6366f1",
            fontWeight: 700,
            fontSize: 20,
            borderRadius: 12,
            padding: "16px 40px",
            border: "2px solid #6366f1",
            textDecoration: "none",
            transition: "background 0.2s, color 0.2s",
          }}
        >
          Learn More
        </a>
      </motion.div>
    </section>
  );
}