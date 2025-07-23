export default function Footer() {
  return (
    <footer
      style={{
        width: "100%",
        padding: "32px 0",
        textAlign: "center",
        color: "#c7d2fe",
        background: "rgba(17,24,39,0.85)",
        borderTop: "1px solid #23272f",
        marginTop: 64,
        fontSize: 16,
        zIndex: 10,
        position: "relative",
      }}
    >
      &copy; {new Date().getFullYear()} DeepQry &mdash; AI Deep Research Agent. All rights reserved.
    </footer>
  );
}