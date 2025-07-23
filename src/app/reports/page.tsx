"use client";
import { useEffect, useRef, useState } from "react";
import { useUser, SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import Navbar from "@/components/Navbar";
import { GridBackground } from "@/components/ui/GridBackground";
import { Button } from "@/components/ui/button";
import { Trash2, Eye } from "lucide-react";
import { format } from "date-fns";
import gsap from "gsap";
import { Dialog } from "@radix-ui/react-dialog";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { nightOwl } from "react-syntax-highlighter/dist/esm/styles/prism";


type Report = {
  _id: string;
  topic: string;
  report: string;
  createdAt: string;
};

export default function ReportsPage() {

const { isSignedIn } = useUser();

  if (!isSignedIn) {
    return (
      <div
        style={{
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        <div>
          Please{" "}
          <SignInButton mode="modal">
            <button
              style={{
                background: "#6366f1",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                padding: "12px 32px",
                fontWeight: 700,
                fontSize: 20,
                cursor: "pointer",
              }}
            >
              Sign In
            </button>
          </SignInButton>{" "}
          to access your reports.
        </div>
      </div>
    );
  }


  const [reports, setReports] = useState<Report[]>([]);
  const [selected, setSelected] = useState<Report | null>(null);
  const [loading, setLoading] = useState(false);
  const tableRef = useRef<HTMLTableSectionElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/reports")
      .then((res) => res.json())
      .then((data) => setReports(data));
  }, []);

  // Animate table rows with GSAP
  useEffect(() => {
    if (tableRef.current) {
      gsap.fromTo(
        tableRef.current.querySelectorAll("tr"),
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, stagger: 0.07, duration: 0.7, ease: "power3.out" }
      );
    }
  }, [reports]);

  // Animate modal pop-in
  useEffect(() => {
    if (selected && modalRef.current) {
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, scale: 0.96, y: 40 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "power3.out" }
      );
    }
  }, [selected]);

  const handleDelete = async (id: string) => {
    setLoading(true);
    await fetch(`/api/reports/${id}`, { method: "DELETE" });
    setReports((prev) => prev.filter((r) => r._id !== id));
    setLoading(false);
    setSelected(null);
  };

  return (
    <div className="relative min-h-screen text-gray-100 overflow-x-hidden">
      {/* GridBackground always visible */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <GridBackground />
      </div>
      <Navbar />
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-16">
        <h1 className="text-5xl font-dancing-script font-bold text-[#6366f1] text-center mb-10 drop-shadow-lg">
          My Reports
        </h1>
        <div className="overflow-x-auto rounded-2xl shadow-2xl border border-[#6366f1]/40 bg-white/10 backdrop-blur-xl"
          style={{
            boxShadow: "0 8px 32px 0 rgba(99,102,241,0.25), 0 1.5px 8px 0 #23272f44",
            border: "1.5px solid #6366f1",
          }}
        >
          <table className="min-w-full text-left font-mono">
            <thead>
              <tr className="bg-[#23272f]/80 text-[#a5b4fc] text-lg">
                <th className="py-4 px-6 font-bold">Topic</th>
                <th className="py-4 px-6 font-bold">Created</th>
                <th className="py-4 px-6 font-bold">Actions</th>
              </tr>
            </thead>
            <tbody ref={tableRef}>
              {reports.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-8 text-center text-gray-400">
                    No reports found.
                  </td>
                </tr>
              )}
              {reports.map((r) => (
                <tr
                  key={r._id}
                  className="border-b border-[#23272f]/60 hover:bg-[#23272f]/60 transition group"
                >
                  <td className="py-4 px-6 max-w-xs truncate font-bold text-[#f3f4f6]">
                    {r.topic}
                  </td>
                  <td className="py-4 px-6 text-gray-400">
                    {format(new Date(r.createdAt), "PPpp")}
                  </td>
                  <td className="py-4 px-6 flex gap-2">
                    <Button
                      variant="outline"
                      className="flex items-center gap-2 border-[#6366f1] text-[#6366f1] hover:bg-[#6366f1] hover:text-white transition-all duration-200"
                      onClick={() => setSelected(r)}
                    >
                      <Eye className="w-4 h-4" /> View
                    </Button>
                    <Button
                      variant="destructive"
                      className="flex items-center gap-2"
                      onClick={() => handleDelete(r._id)}
                      disabled={loading}
                    >
                      <Trash2 className="w-4 h-4" /> Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal for viewing report */}
        <Dialog open={!!selected} onOpenChange={() => setSelected(null)}>
          <div
            className={`fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md transition-all duration-300 ${
              selected ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
            style={{ overscrollBehavior: "contain" }}
          >
            <div
              ref={modalRef}
              className="relative w-full max-w-6xl h-[90vh] bg-gradient-to-br from-[#23272f] to-[#181c2e] border-2 border-[#6366f1] rounded-3xl shadow-2xl p-12 flex flex-col animate-modal overflow-y-auto"
              style={{
                fontFamily: "var(--font-dancing-script), var(--font-mono), monospace",
                maxHeight: "90vh",
                boxShadow: "0 8px 32px 0 rgba(99,102,241,0.25), 0 1.5px 8px 0 #23272f44",
                border: "2.5px solid #6366f1",
                background: "linear-gradient(135deg, #23272f 80%, #6366f1 100%)",
              }}
            >
              <span className="absolute top-6 right-8 text-[#6366f1] hover:text-red-500 text-3xl font-bold cursor-pointer select-none"
                onClick={() => setSelected(null)}
                aria-label="Close"
              >
                ×
              </span>
              {selected && (
                <>
                  <h2 className="text-4xl font-bold text-[#6366f1] mb-2 break-words font-dancing-script">{selected.topic}</h2>
                  <div className="mb-4 text-xs text-gray-400">
                    {format(new Date(selected.createdAt), "PPpp")}
                  </div>
                  <div className="prose prose-invert max-w-none bg-[#181c2e]/80 rounded-xl p-8 shadow-inner border border-[#23272f] font-mono text-base overflow-x-auto"
                    style={{
                      boxShadow: "0 4px 24px 0 #23272f44",
                      border: "1.5px solid #23272f",
                    }}
                  >
                    <Markdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        code({ className, children, ...props }) {
                          const match = /language-(\w+)/.exec(className || "");
                          return match ? (
                            <SyntaxHighlighter
                              style={nightOwl}
                              language={match[1]}
                              PreTag="div"
                              customStyle={{
                                borderRadius: "0.5rem",
                                fontSize: "1em",
                                margin: 0,
                              }}
                            >
                              {String(children).replace(/\n$/, "")}
                            </SyntaxHighlighter>
                          ) : (
                            <code className={className} {...props}>
                              {children}
                            </code>
                          );
                        },
                      }}
                    >
                      {selected.report}
                    </Markdown>
                  </div>
                  <div className="flex justify-end mt-8">
                    <Button
                      variant="destructive"
                      className="flex items-center gap-2"
                      onClick={() => handleDelete(selected._id)}
                      disabled={loading}
                    >
                      <Trash2 className="w-4 h-4" /> Delete
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </Dialog>
      </div>
      <style jsx global>{`
        .animate-modal {
          animation: modalPop 0.5s cubic-bezier(0.23, 1, 0.32, 1);
        }
        @keyframes modalPop {
          from {
            opacity: 0;
            transform: scale(0.96) translateY(40px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </div>
  );
}