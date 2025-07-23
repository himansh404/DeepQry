"use client";
import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import Navbar from "@/components/Navbar";
import { GridBackground } from "@/components/ui/GridBackground";
import UserInput from "@/components/ui/deep research/UserInput";
import QnA from "@/components/ui/deep research/QnA";

export default function GeneratePage() {
  return (
    <>
      <GridBackground />
      <Navbar />
      <SignedIn>
        <main className="min-h-screen w-full flex flex-col items-center justify-start gap-8 py-16">
          <div className="flex flex-col items-center gap-4">
            <h1
              className="text-5xl sm:text-8xl font-bold font-dancing-script italic
                text-[#f3f4f6] drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]"
            >
              Deep Research
            </h1>
            <p
              className="text-lg sm:text-xl font-medium text-[#e5e7eb] text-center max-w-[90vw] sm:max-w-[50vw] drop-shadow-[0_1px_4px_rgba(0,0,0,0.18)]"
            >
              Enter a topic and answer a few questions to generate a comprehensive research report.
            </p>
          </div>
          <UserInput />
          <QnA />
        </main>
      </SignedIn>
      <SignedOut>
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
            to access the generator.
          </div>
        </div>
      </SignedOut>
    </>
  );
}