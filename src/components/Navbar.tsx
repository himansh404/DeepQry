"use client";
import Link from "next/link";
import { UserButton, SignedIn, SignedOut, SignInButton, SignUpButton } from "@clerk/nextjs";

export default function Navbar() {
  return (
    <nav
      style={{
        width: "100%",
        padding: "0 2rem",
        height: 72,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "relative",
        zIndex: 10,
        background: "rgba(17,24,39,0.85)",
        borderBottom: "1px solid #23272f",
        backdropFilter: "blur(8px)",
      }}
    >
      {/* Left: Project Name */}
      <Link
        href="/"
        style={{
          fontFamily: "var(--font-dancing-script), cursive",
          fontWeight: 900,
          fontSize: 32,
          color: "#6366f1",
          letterSpacing: 2,
          textShadow: "0 2px 8px #0008",
          textDecoration: "none",
        }}
      >
        DeepQry
      </Link>

      {/* Right: Links and Profile/Auth */}
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        <Link
          href="/generate"
          style={{
            color: "#fff",
            fontWeight: 700,
            fontSize: 18,
            textDecoration: "none",
            letterSpacing: 1,
            borderBottom: "2px solid transparent",
            transition: "color 0.2s, border-bottom 0.2s",
          }}
        >
          Generate
        </Link>
        <Link
          href="/reports"
          style={{
            color: "#fff",
            fontWeight: 700,
            fontSize: 18,
            textDecoration: "none",
            letterSpacing: 1,
            borderBottom: "2px solid transparent",
            transition: "color 0.2s, border-bottom 0.2s",
          }}
        >
          Reports
        </Link>
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
        <SignedOut>
          <SignInButton mode="modal">
            <button
              style={{
                background: "#6366f1",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                padding: "8px 20px",
                fontWeight: 700,
                fontSize: 16,
                cursor: "pointer",
                marginRight: 8,
              }}
            >
              Sign In
            </button>
          </SignInButton>
        </SignedOut>
      </div>
    </nav>
  );
}