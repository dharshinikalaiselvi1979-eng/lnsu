"use client";

import { useState } from "react";
import Link from "next/link";

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      style={{
        width: collapsed ? "60px" : "200px",
        padding: "1rem",
        background: "#f3f4f6",
        transition: "width 0.2s",
        minHeight: "calc(100vh - 120px)",
        boxSizing: "border-box",
      }}
    >
      <button
        onClick={() => setCollapsed((c) => !c)}
        id="sidebar-toggle-btn"
        style={{ cursor: "pointer", padding: "0.4rem 0.6rem", marginBottom: "1rem" }}
      >
        {collapsed ? "→" : "← Collapse"}
      </button>
      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
        }}
      >
        <Link href="/dashboard" id="nav-overview-link" style={{ textDecoration: "none", color: "#111827", fontWeight: 500 }}>
          {collapsed ? "📊" : "Overview"}
        </Link>
        <Link href="/dashboard/settings" id="nav-settings-link" style={{ textDecoration: "none", color: "#111827", fontWeight: 500 }}>
          {collapsed ? "⚙️" : "Settings"}
        </Link>
      </nav>
    </aside>
  );
}
