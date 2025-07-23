"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUser } from "@clerk/nextjs";
import { GridBackground } from "@/components/ui/GridBackground";

export default function MyReports() {
  const { isSignedIn } = useUser();
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSignedIn) return;
    setLoading(true);
    fetch("/api/reports")
      .then(res => res.json())
      .then(data => {
        setReports(data);
        setLoading(false);
      });
  }, [isSignedIn]);

  if (!isSignedIn) return null;

  return (
    <div style={{ position: "relative", minHeight: "80vh", zIndex: 1 }}>
      <GridBackground />
      <div style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: "48px 0",
        position: "relative",
        zIndex: 2,
      }}>
        <h1 style={{
          color: "#fff",
          fontSize: 36,
          fontWeight: 800,
          textAlign: "center",
          marginBottom: 32,
          letterSpacing: 1,
        }}>
          My Reports
        </h1>
        {loading && <div style={{ color: "#fff", textAlign: "center" }}>Loading...</div>}
        <AnimatePresence>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 32,
          }}>
            {reports.map((r, i) => (
              <motion.div
                key={r._id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                transition={{ delay: i * 0.05 }}
                style={{
                  background: "#18181b",
                  borderRadius: 16,
                  padding: 24,
                  boxShadow: "0 2px 8px #0002",
                  color: "#fff",
                  minHeight: 200,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 8 }}>{r.topic}</div>
                  <div style={{ color: "#a5b4fc", fontSize: 14, marginBottom: 8 }}>
                    {r.clarifications?.join(", ")}
                  </div>
                  <div style={{ fontSize: 15, margin: "12px 0", color: "#e5e7eb", whiteSpace: "pre-wrap" }}>
                    {r.report}
                  </div>
                </div>
                <div style={{ fontSize: 12, color: "#888", marginTop: 12 }}>
                  {new Date(r.createdAt).toLocaleString()}
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
        {!loading && reports.length === 0 && (
          <div style={{ color: "#fff", textAlign: "center", marginTop: 32 }}>
            No reports found.
          </div>
        )}
      </div>
    </div>
  );
}