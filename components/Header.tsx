"use client";

import Link from "next/link";

export function Header() {
  return (
    <header
      style={{
        padding: "1rem 2rem",
        background: "linear-gradient(to right, #1e3a8a, #3b82f6)",
        color: "white",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ fontWeight: 700, fontSize: "1.25rem", letterSpacing: "0.05em" }}>✨ SAAS APP</div>
      <nav style={{ display: "flex", gap: "2rem" }}>
        <Link href="/" style={{ textDecoration: "none", color: "white", fontWeight: 500, transition: "opacity 0.2s" }} onMouseOver={(e) => e.currentTarget.style.opacity = '0.7'} onMouseOut={(e) => e.currentTarget.style.opacity = '1'}>
          Home
        </Link>
        <Link href="/about" style={{ textDecoration: "none", color: "white", fontWeight: 500, transition: "opacity 0.2s" }} onMouseOver={(e) => e.currentTarget.style.opacity = '0.7'} onMouseOut={(e) => e.currentTarget.style.opacity = '1'}>
          About
        </Link>
        <Link href="/dashboard" style={{ textDecoration: "none", color: "white", fontWeight: 500, transition: "opacity 0.2s" }} onMouseOver={(e) => e.currentTarget.style.opacity = '0.7'} onMouseOut={(e) => e.currentTarget.style.opacity = '1'}>
          Dashboard
        </Link>
      </nav>
    </header>
  );
}
