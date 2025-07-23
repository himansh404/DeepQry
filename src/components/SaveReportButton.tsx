"use client";
import { useState } from "react";

export default function SaveReportButton({ topic, clarifications, report }: { topic: string, clarifications: string[], report: string }) {
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    const res = await fetch("/api/reports/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, clarifications, report }),
    });
    setLoading(false);
    if (res.ok) setSaved(true);
  };

  if (saved) return <div style={{ color: "#22c55e", fontWeight: 700, marginTop: 16 }}>Report Saved!</div>;

  return (
    <button
      onClick={handleSave}
      disabled={loading}
      style={{
        background: "#6366f1",
        color: "#fff",
        border: "none",
        borderRadius: 8,
        padding: "10px 28px",
        fontWeight: 700,
        fontSize: 18,
        cursor: "pointer",
        marginTop: 16,
        opacity: loading ? 0.7 : 1,
      }}
    >
      {loading ? "Saving..." : "Save Report"}
    </button>
  );
}